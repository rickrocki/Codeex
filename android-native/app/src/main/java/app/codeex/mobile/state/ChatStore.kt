package app.codeex.mobile.state

import androidx.compose.runtime.*
import app.codeex.mobile.core.*
import app.codeex.mobile.storage.LocalStore
import kotlinx.coroutines.*
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

class ChatStore(
    private val scope: CoroutineScope,
    private val disk: CoroutineDispatcher,
    private val store: LocalStore,
    private val lookup: (String) -> MobileClient?,
    private val report: (String) -> Unit,
    private val refresh: (String) -> Unit,
    private val projected: (ThreadKey,Json)->Unit,
    private val delivery: (PendingSend)->Unit = {},
    private val conversation: () -> Conversation? = { null }
) {
    data class Position(val message: String, val offset: Int)
    private val positions = object : LinkedHashMap<ThreadKey,Position>(4,.75f,true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<ThreadKey,Position>?) = size > 3
    }
    fun position(key: ThreadKey) = positions[key]
    fun rememberPosition(key: ThreadKey, position: Position?) {
        if (position == null) positions.remove(key) else positions[key] = position
    }
    var selected by mutableStateOf<ThreadKey?>(null)
        private set
    var current by mutableStateOf(Page())
        private set
    var activity by mutableStateOf(ActivityState())
        private set
    var live by mutableStateOf(LiveMessage())
        private set
    var loading by mutableStateOf(false)
        private set
    var loadingOlder by mutableStateOf(false)
        private set
    var historyFailed by mutableStateOf(false)
        private set
    var receiving by mutableStateOf(false)
        private set
    private val reconnectStream = Channel<Unit>(Channel.CONFLATED)
    fun repairStream() { reconnectStream.trySend(Unit) }
    val pending = mutableStateMapOf<String, PendingSend>()
    private val pages = object : LinkedHashMap<ThreadKey, Page>(6, .75f, true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<ThreadKey, Page>?) = size > 5
    }
    private var reader: Job? = null
    private var older: Job? = null
    private val activeSends = mutableMapOf<String, Job>()
    private val changed = mutableMapOf<ThreadKey,Long>()
    private var changeId = 0L
    private var generation = 0L
    private var wake = Channel<Unit>(Channel.CONFLATED)
    private var completion: CompletionRead? = null

    fun select(key: ThreadKey?) {
        if (selected == key && reader?.isActive == true) return
        reader?.cancel()
        older?.cancel()
        wake.close()
        generation++
        selected = key
        receiving = false
        current = key?.let(pages::get) ?: Page()
        activity = ActivityState()
        live = LiveMessage(seq = current.latest)
        loadingOlder = false
        loading = key != null && current.rows.isEmpty()
        historyFailed = false
        completion = null
        if (key != null) listen(key)
    }

    fun pause() {
        receiving = false
        reader?.cancel()
        older?.cancel()
        loadingOlder = false
    }

    fun resume() {
        val key = selected ?: return
        if (reader?.isActive != true) listen(key) else sync()
    }

    fun sync() { wake.trySend(Unit) }

    fun retryHistory() { selected?.let(::invalidate) }

    fun completed(key: ThreadKey, endedAt: Long = 0, sequence: Long = live.seq) {
        if (key != selected) return
        recoverReply(key)
        completion = CompletionRead(maxOf(sequence, completion?.sequence ?: 0L),
            maxOf(endedAt, completion?.endedAt ?: 0L))
        invalidate(key)
    }

    private fun recoverReply(key: ThreadKey) {
        val row = conversation()?.takeIf { it.key == key }
        val finished = live.confirmEnd(row)
        val next = current.withStreamedReply(key, finished, pending.values,saveBody=true) ?: return
        if (finished.complete) {
            live = finished.copy(draft = "", progress = "")
            activity = activity.copy(running = false, pending = false)
        }
        acceptStreamPage(key,next)
    }

    private fun acceptStreamPage(key: ThreadKey,next: Page) {
        current = next
        pages[key] = next
        loading = false
        historyFailed = false
        // Save the visible turn before removing the matching send from disk.
        scope.launch(disk) { runCatching { store.cachePage(key,next) } }
        clearDelivered(key,next)
    }

    private fun invalidate(key: ThreadKey) {
        changed[key] = ++changeId
        if (selected == key) sync()
    }

    private fun listen(key: ThreadKey) {
        val client = lookup(key.device) ?: return
        val changes = Channel<Unit>(Channel.CONFLATED)
        wake = changes
        val token = ++generation
        reader = scope.launch {
            supervisorScope {
                suspend fun readCache() {
                    val page = withContext(disk) { runCatching { store.page(key) }.getOrNull() } ?: return
                    if (token != generation || !page.canReplace(current)) return
                    if (page.latest == current.latest && !current.hasStreamedAnswer &&
                        current.historyTail()?.status == "completed") return
                    val next = page.merge(current)
                    current = next
                    loading = false
                    pages[key] = next
                    clearDelivered(key,next)
                    val tail = next.historyTail()
                    if (next.latest >= live.seq && tail?.status == "completed" && tail.turn >= live.turn) {
                        historyFailed = false
                        live = live.copy(seq = next.latest, turn = tail.turn, running = false,
                            draft = "", progress = "", needsHistory = false)
                    }
                }
                // A notification can open an already mounted chat before or
                // after the service commits its last page. Cover both orders.
                launch(start=CoroutineStart.UNDISPATCHED) {
                    LocalStore.updates.collect { if (it == key) readCache() }
                }
                val cached = launch { readCache() }
                val checkHead = Channel<Unit>(Channel.CONFLATED)
                launch {
                    var failures = 0
                    while (isActive && token == generation) {
                        val finishing = completion
                        try {
                            val previous = current
                            val canSkip = !live.running && !activity.running && !hasPending(key) &&
                                live.seq <= previous.latest && !live.needsHistory && !live.complete &&
                                previous.rows.lastOrNull()?.user == false &&
                                previous.rows.lastOrNull()?.status == "completed"
                            val revision = changed[key]
                            val page = withContext(Dispatchers.Default) {
                                client.synchronize(key, previous, canSkip, fresh = revision != null || finishing != null)
                            }
                            if (token != generation) break
                            if (revision != null && changed[key] == revision) changed.remove(key)
                            val next = if (previous === page || !page.canReplace(current)) current
                                else page.merge(current)
                            current = next
                            pages[key] = next
                            val closed = !next.isTurnRunning(live,activity,null)
                            if (page.latest >= live.seq && (closed || !live.running || page.historyTail()?.seq == live.seq)) {
                                live = live.copy(seq = maxOf(page.latest, live.seq), draft = "", needsHistory = false,
                                    complete = false, running = live.running && !closed)
                            } else if (closed && live.complete && next.historyTail()?.text == live.draft) {
                                live = live.copy(draft = "", needsHistory = false)
                            }
                            clearDelivered(key, next)
                            if (previous !== next) launch(disk) {
                                runCatching { store.cachePage(key,next) }
                            }
                            historyFailed = false
                            failures = 0
                        } catch (e: CancellationException) { throw e }
                        catch (_: Exception) {
                            if (token != generation) break
                            val row = conversation()?.takeIf { it.key == key }
                            val caughtUp = current.coversStream(live,row) && (live.running || !hasPending(key))
                            val receivingTurn = receiving && !live.complete &&
                                (live.running || live.streamedQuestion != null && live.outcome.isEmpty())
                            historyFailed = !caughtUp && !receivingTurn && failures > 0
                            failures++
                        } finally {
                            if (token == generation) loading = false
                        }
                        val retry = finishing?.takeIf { it === completion }?.retryDelay(current, hasPending(key))
                        if (retry == null && finishing === completion) completion = null
                        val wait = retry ?: when {
                            failures > 0 -> minOf(15_000L, 700L shl failures.coerceAtMost(5))
                            live.running || activity.running || hasPending(key) -> 2_800L
                            else -> 18_000L
                        }
                        withTimeoutOrNull(wait) { changes.receiveCatching() }
                    }
                }
                launch {
                    while (isActive && token == generation) {
                        try {
                            val before = live
                            val incoming = client.visibleActivity(key, !activity.running,current,activity)
                            if (token != generation) break
                            if (before.turn != live.turn || before.seq < live.seq && live.complete) continue
                            val closed = !key.codex && before.seq == live.seq && incoming.confirmsEnd(live,current) &&
                                (live.running || current.historyTail()?.status=="running")
                            if (closed || (activity.running && !incoming.running && !incoming.pending &&
                                    (key.codex || incoming.observedTurn != null))) {
                                completed(key, sequence = maxOf(before.seq, incoming.lastSeq))
                            } else if (activity.running != incoming.running || incoming.lastSeq > current.latest) sync()
                            if (closed) {
                                live = live.copy(running = false, needsHistory = true, complete = true, progress = "")
                                refresh(key.device)
                            } else if (key.codex && live.running && !incoming.running && incoming.lastSeq >= live.seq && incoming.lastSeq != 0L) {
                                live = live.copy(running = false, needsHistory = true)
                                sync()
                            }
                            activity = incoming
                        } catch (e: CancellationException) { throw e }
                        catch (_: Exception) { /* Older hosts may not have the activity projection. */ }
                        withTimeoutOrNull(if (activity.running || activity.pending) 1550L else 5900L) { checkHead.receive() }
                    }
                }
                launch {
                    // Subscribe from the local cursor without waiting for the first network read.
                    cached.join()
                    var reconnect = 0
                    while (isActive && token == generation) {
                        try {
                            val args = key.params().put("lastSeq", maxOf(live.seq, current.latest)).put("frameBatch",1)
                            client.stream("/session/stream", args,ready = {
                                launch(Dispatchers.Main.immediate) {
                                    if (token == generation) receiving = true
                                }
                            }) { _, frame ->
                                launch(Dispatchers.Main.immediate) {
                                    if (token != generation) return@launch
                                    reconnect = 0
                                    val old = live
                                    live = live.reduce(frame, key.session)
                                    if (old === live || live.turn != old.turn || !live.complete) {
                                        val revised = current.closeRecordedTurn(key,frame)
                                        if (revised !== current) acceptStreamPage(key,revised)
                                    }
                                    if (old === live) return@launch
                                    if (live.streamedAnswer != null && live.streamedAnswer !== old.streamedAnswer &&
                                        !live.complete) recoverReply(key)
                                    if (live.running) historyFailed = false
                                    if (old.projection !== live.projection) projected(key,live.projection)
                                    if (frame.str("type")=="session/resync-required") invalidate(key)
                                    else if (live.needsHistory) sync()
                                    if (live.complete || live.streamedAnswer !== old.streamedAnswer &&
                                        live.confirmEnd(conversation()).complete) {
                                        completed(key)
                                        activity = activity.copy(running = false, pending = false, prediction = "", turnId = "")
                                        refresh(key.device)
                                    } else if (!key.codex && live.running && live.draft.isNotBlank() &&
                                        live.needsHistory && live.pending == null) {
                                        val answer = live
                                        launch {
                                            delay(180)
                                            if (token == generation && live.seq == answer.seq && live.running && live.pending == null)
                                                checkHead.trySend(Unit)
                                        }
                                    }
                                }
                            }
                        } catch (e: CancellationException) { throw e }
                        catch (_: Exception) { /* The next read checks both the cursor and status. */ }
                        finally { if (token==generation) receiving=false }
                        sync()
                        withTimeoutOrNull((500L shl reconnect.coerceAtMost(5)).coerceAtMost(15000)) {
                            reconnectStream.receive()
                        }
                        reconnect++
                    }
                }
            }
        }
    }

    fun resolveCard(rpcId: String) {
        if (live.pending?.str("rpcId") == rpcId) live = live.copy(pending = null, lastResolvedId = rpcId)
    }

    fun loadOlder() {
        val key = selected ?: return
        val api = lookup(key.device) ?: return
        if (!current.more || current.oldest <= 0 || loadingOlder) return
        val token = generation
        val before = current.oldest
        loadingOlder = true
        older = scope.launch {
            try {
                val page = Page.parse(key, api.history(key, before))
                if (token == generation && current.oldest == before) {
                    current = if (page.rows.isEmpty()) current.copy(more = false) else page.merge(current, older = true)
                    pages[key] = current
                }
            } catch (e: CancellationException) { throw e }
            catch (e: Exception) { report(e.message ?: "读取历史消息失败") }
            finally { if (token == generation) loadingOlder = false }
        }
    }

    private fun hasPending(key: ThreadKey) = pending.values.any { it.key == key && it.state != Delivery.Rejected }

    private fun clearDelivered(key: ThreadKey, page: Page) {
        val delivered = deliveryMatches(key,page.rows,pending.values)
        if (delivered.isEmpty()) return
        val active = pending.values.filter { it.key == key }.sortedBy { it.created }
        var floor = 0L
        for (send in active) {
            val seq = delivered[send.id]
            if (seq != null) {
                delivery(send.copy(state=Delivery.Accepted))
                if (page.rows.any { it.seq == seq && it.clientId.isBlank() }) floor = maxOf(seq,floor)
                discard(send)
            } else if (floor > send.after) {
                // Do not let the next refresh claim the same id-less row twice.
                val updated = send.copy(after=floor)
                pending[send.slot] = updated
                scope.launch(disk) { store.pending(updated) }
            }
        }
    }

    fun discard(send: PendingSend) {
        activeSends.remove(send.slot)?.cancel()
        pending.remove(send.slot)
        scope.launch(disk) { store.removePending(send.slot) }
    }

    fun recover(rows: List<PendingSend>) {
        for (send in rows) {
            if (send.command) { discard(send); continue }
            pending[send.slot] = send
        }
        resumePending()
    }

    fun resumePending(host:String?=null) {
        for(send in pending.values.toList()) {
            if(host!=null && send.key.device!=host) continue
            if(send.state==Delivery.Checking || send.state==Delivery.Uncertain) submit(send.copy(state=Delivery.Checking))
        }
    }

    fun retry(send: PendingSend) {
        val client = lookup(send.key.device) ?: return
        if (send.review || activeSends[send.slot]?.isActive == true || pending[send.slot]!==send) return
        scope.launch {
            try {
                val confirmed=send.state!=Delivery.Rejected && HostDelivery(client).delivered(send.key,send.id)
                if(pending[send.slot]!==send || lookup(send.key.device)!==client) return@launch
                if(confirmed) {
                    val saved=send.copy(state=Delivery.Accepted)
                    delivery(saved)
                    pending[send.slot]=saved
                    withContext(disk) {store.pending(saved)}
                    invalidate(send.key)
                } else submit(send.copy(state = Delivery.Sending,error=""))
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { report("暂时无法确认送达状态，请连接电脑后重试") }
        }
    }

    fun submit(send: PendingSend, persisted: Boolean = false) {
        if(send.review && send.state==Delivery.Sending) return
        val api = lookup(send.key.device)
        if (api == null) {
            if (persisted) pending[send.slot] = send.copy(state = Delivery.Checking)
            return
        }
        if (activeSends[send.slot]?.isActive == true) return
        pending[send.slot] = send
        activeSends[send.slot] = scope.launch {
            try {
                if (!persisted) withContext(disk) { store.pending(send) }
                if (send.state == Delivery.Sending) ReplyInbox.submissions.tryEmit(send.key)
                val result = deliver(HostDelivery(api), send, { update ->
                    pending[send.slot]?.let { pending[send.slot] = update.copy(after = it.after) }
                })
                val outcome = result.copy(after=pending[send.slot]?.after ?: send.after,
                    error=if(send.review && result.state==Delivery.Uncertain)
                        "原消息需要核对，请编辑后再发送" else result.error)
                if (pending.containsKey(send.slot)) {
                    delivery(outcome)
                    if (outcome.command) {
                        pending.remove(send.slot)
                        withContext(disk) { store.removePending(send.slot) }
                    } else {
                        pending[send.slot] = outcome
                        withContext(disk) { store.pending(outcome) }
                    }
                    if (outcome.state == Delivery.Accepted) invalidate(send.key)
                    else if (selected == send.key) sync()
                    refresh(send.key.device)
                }
            } catch (e: CancellationException) { throw e }
            catch (e: Exception) {
                pending[send.slot] = send.copy(state = Delivery.Uncertain, error = "发送状态待确认")
                report(e.message ?: "消息暂时无法发送")
            } finally { activeSends.remove(send.slot) }
        }
    }

    fun forget(owner: String) {
        if (selected?.device == owner) select(null)
        pages.keys.removeAll { it.device == owner }
        changed.keys.removeAll { it.device == owner }
        positions.keys.removeAll { it.device == owner }
        pending.values.filter { it.key.device == owner }.forEach(::discard)
    }
}
