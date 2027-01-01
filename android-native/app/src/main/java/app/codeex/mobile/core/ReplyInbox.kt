package app.codeex.mobile.core

import kotlinx.coroutines.*
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit

/** One per active pairing, owned by the monitor's network generation. No write
 * requests, read receipts or notification preferences belong to this reader. */
internal class ReplyInbox(
    private val scope: CoroutineScope,
    private val api: MobileClient,
    private val cached: (ThreadKey) -> Page?,
    private val outbox: (ThreadKey) -> List<PendingSend>,
    private val save: (ThreadKey, Page) -> Unit
) {
    companion object {
        // Start listening as soon as a phone submits, even from the board.
        // Other devices and service restarts are covered by the monitor snapshot.
        val submissions = MutableSharedFlow<ThreadKey>(extraBufferCapacity = 32)
    }

    private class Feed {
        val answer = MutableStateFlow(LiveMessage())
        val end = MutableStateFlow<Conversation?>(null)
        val saved = MutableStateFlow<Page?>(null)
        lateinit var job: Job
        var expiry: Job? = null
    }

    private val feeds = mutableMapOf<ThreadKey,Feed>()
    private val reads = Semaphore(2)

    @Synchronized
    fun watch(key: ThreadKey, tentative: Boolean = false) {
        if (key.device != api.device.id) return
        feeds[key]?.takeIf { it.job.isActive }?.let {
            if (!tentative) it.expiry?.cancel()
            return
        }
        feeds.entries.removeAll { !it.value.job.isActive }
        if (feeds.size >= 3) return // Other turns still get a completion read.
        val feed = Feed()
        feed.job = scope.launch {
            try {
                var live = LiveMessage(seq = cached(key)?.latest ?: 0)
                launch {
                    feed.answer.combine(feed.end) { answer, end -> answer.confirmEnd(end) }.collect { finished ->
                        if (finished.outcome != "completed" || finished.streamedAnswer == null) return@collect
                        try {
                            val page = cached(key) ?: Page()
                            val pending = if (!key.codex && finished.streamedQuestion == null) outbox(key) else emptyList()
                            val next = page.withStreamedReply(key,finished,pending) ?: return@collect
                            ensureActive()
                            save(key,next)
                            feed.saved.value = next
                        } catch (e: CancellationException) { throw e }
                        catch (_: Exception) { /* A cache error must not cancel the device monitor. */ }
                    }
                }
                var retry = 0
                while (isActive) {
                    try {
                        val args = key.params().put("lastSeq",live.seq).put("frameBatch",1)
                        api.stream("/session/stream",args) { _, frame ->
                            val old = live
                            live = old.reduce(frame,key.session)
                            if (live.streamedAnswer !== old.streamedAnswer || live.complete)
                                feed.answer.value = live
                            retry = 0
                        }
                    } catch (e: CancellationException) { throw e }
                    catch (_: Exception) { /* Resume after the last received sequence. */ }
                    delay(500L shl retry.coerceAtMost(4))
                    retry++
                }
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { /* Completion can still fetch an authoritative page. */ }
        }
        feeds[key] = feed
        if (tentative) feed.expiry = scope.launch { delay(45000); feed.job.cancel() }
    }

    @Synchronized
    fun forget(key: ThreadKey) { feeds.remove(key)?.let { it.expiry?.cancel(); it.job.cancel() } }

    /** Keep the live stream open while the completion snapshot catches up.
     * A short turn may finish entirely between two monitor responses. */
    @Synchronized
    fun finish(row: Conversation): Deferred<Boolean> {
        val key = row.key
        val feed = feeds.remove(key)
        feed?.expiry?.cancel()
        feed?.end?.value = row
        return scope.async {
            try {
                fun caughtUp() = cached(key)?.containsReply(row) == true
                if (caughtUp()) return@async true
                for (pause in listOf(0L,400L,1400L,3200L)) {
                    if (feed == null) delay(pause) else withTimeoutOrNull(pause + 200) {
                        feed.saved.first { it?.containsReply(row) == true }
                    }
                    if (caughtUp()) return@async true
                    val page = try {
                        reads.withPermit {
                            withTimeoutOrNull(5000) { Page.parse(key,api.history(key,fresh=true)) }
                        }
                    } catch (e: CancellationException) { throw e }
                    catch (_: Exception) { null }
                    if (page != null && page.containsReply(row)) {
                        ensureActive()
                        save(key,page)
                        return@async true
                    }
                }
                caughtUp()
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { false }
            finally { feed?.job?.cancel() }
        }
    }
}

internal fun Page.containsReply(row: Conversation): Boolean {
    val tail = historyTail() ?: return false
    if (tail.user || tail.status != "completed" || !tail.hasBody) return false
    val turn = row.endedTurn
    if (turn != null && tail.turn < turn) return false
    if (row.endedAt > 0) return timeMillis(tail.source.obj("turnLifecycle").optLong("endedAt")) >= row.endedAt
    return turn != null && tail.turn == turn
}
