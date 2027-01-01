package app.codeex.mobile.notify

import android.app.Service
import android.content.Context
import android.content.Intent
import android.os.IBinder
import androidx.core.content.ContextCompat
import app.codeex.mobile.core.*
import app.codeex.mobile.storage.LocalStore
import app.codeex.mobile.state.Connectivity
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

class TaskMonitor : Service() {
    private val scope = CoroutineScope(Dispatchers.IO + SupervisorJob())
    private val previous = mutableMapOf<ThreadKey, Json>()
    private val publishLock = Mutex()
    private lateinit var network: Connectivity
    private val generation = MutableStateFlow(0L)
    private lateinit var store: LocalStore
    private var worker: Job? = null
    private var activeConfiguration: Pair<String?, Set<String>>? = null
    private lateinit var indicator: LiveIndicator
    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        store = LocalStore(applicationContext)
        indicator = LiveIndicator(this,store.prefs)
        network = Connectivity(this) { _,_ -> generation.value += 1 }
        Alerts.setup(this)
        startForeground(Alerts.MONITOR,Alerts.running(this,"Pilot","正在同步任务状态"))
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val configuration = store.prefs.getString("devices",null) to store.prefs.all
            .filter { it.key.startsWith("off-") && it.value == true }.keys
        if (worker?.isActive == true && configuration == activeConfiguration) return START_STICKY
        activeConfiguration = configuration
        val earlier = worker
        worker = scope.launch {
            earlier?.cancelAndJoin()
            val hosts = runCatching { store.devices() }.getOrDefault(emptyList())
                .filterNot { store.prefs.getBoolean("off-${it.id}",false) }
            if (hosts.isEmpty()) { stopSelf(startId); return@launch }
            val ids = hosts.map { it.id }.toSet()
            previous.keys.removeAll { it.device !in ids }
            generation.collectLatest {
                // Cancel old calls immediately on network handoff. Even a slow or
                // disconnected relay must not delay the other computers' notices.
                if (!network.online) {
                    indicator.update(scope,previous,true)
                    return@collectLatest
                }
                val unavailable = mutableSetOf<String>()
                coroutineScope {
                    for (device in hosts) launch {
                        MobileClient(device,network.cellular).use { api ->
                            val inbox = DshInbox(this,api,store::page,
                                { key -> store.pending().filter { it.key == key } },
                                { key,page -> store.cachePage(key,page,background=true) })
                            launch { DshInbox.submissions.collect { inbox.watch(it,tentative=true) } }
                            MonitorFeed().watch(fetch = { args -> api.get("/monitor",args) }) { data,offline ->
                                publishLock.withLock {
                                    ensureActive()
                                    if (offline) unavailable.add(device.id) else unavailable.remove(device.id)
                                    if (data != null) update(device.id,data,inbox,this)
                                    indicator.update(scope,previous,unavailable.size == hosts.size)
                                    if (data != null) runCatching {
                                        StatusWidget.publish(this@TaskMonitor,previous.mapValues { LiveSession.from(it.value) })
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        // Android can recreate a service evicted for memory without retaining its intent.
        // Host settings and the sent-notice ledger survive that restart.
        return START_STICKY
    }

    private fun update(owner: String, data: Json, inbox: DshInbox, deviceScope: CoroutineScope) {
        if (data.optBoolean("stale") || data.optJSONArray("items") == null) return
        val rules = TaskRules.parse(store.prefs.getString("alertRules",null))
        val activeIds = mutableSetOf<String>()
        for (row in data.rows("items")) {
            val key = ThreadKey(owner, row.str("sessionId"))
            if (key.session.isBlank()) continue
            activeIds += key.session
            val before = previous.put(key,row)
            val waiting = row.str("pendingInteraction")
            val ended = row.obj("lastTurn")
            val ledger = "monitor/${key.storage}"
            val oldStamp = store.prefs.getString(ledger,"").orEmpty()
            if (waiting.isEmpty() && (oldStamp.startsWith("pending/") && row.has("pendingCard") ||
                    ended.optLong("readAt") > 0 && ended.optLong("readAt") >= ended.optLong("endedAt"))) {
                Alerts.clear(this,key)
            }
            val signal = taskSignal(before,row)
            val reply = if (key.codex) null else {
                val running = row.optBoolean("running")
                val stopped = !running && before?.optBoolean("running") == true
                if (running) inbox.watch(key)
                if (!running && waiting.isEmpty() && (signal?.event == TaskEvent.Completed ||
                        stopped && ended.str("status") == "completed")) {
                    inbox.finish(Conversation.parse(owner,row,emptyList()))
                } else {
                    if (stopped && waiting.isEmpty()) inbox.forget(key)
                    null
                }
            }
            if (signal == null) {
                if (row.optBoolean("running") && waiting.isEmpty() && oldStamp.isNotEmpty())
                    store.prefs.edit().remove(ledger).apply()
                continue
            }
            if (oldStamp == signal.stamp) continue
            store.prefs.edit().putString(ledger,signal.stamp).apply()
            if (!rules.enabled(signal.event,key,row.str("workspaceId"),
                    store.prefs.getBoolean(signal.event.setting,true))) continue
            if (reply == null) Alerts.send(this,key,signal.text,waiting.isNotEmpty(),row)
            else deviceScope.launch {
                // Do not hold up another session's approval while a slow host
                // publishes the final page. Do not re-alert an already read turn.
                withTimeoutOrNull(2000) { reply.await() }
                publishLock.withLock {
                    val latest = previous[key] ?: return@withLock
                    val last = latest.obj("lastTurn")
                    if (store.prefs.getString(ledger,null) == signal.stamp &&
                        last.optLong("endedAt") == ended.optLong("endedAt") &&
                        (last.optLong("readAt") <= 0 || last.optLong("readAt") < last.optLong("endedAt")))
                        Alerts.send(this@TaskMonitor,key,signal.text,false,row)
                }
            }
        }
        for (key in previous.keys.toList()) if (key.device == owner && key.session !in activeIds) {
            previous.remove(key)
            inbox.forget(key)
            Alerts.clear(this,key)
        }
    }

    override fun onTimeout(startId: Int, fgsType: Int) { stopSelf(startId) }
    override fun onDestroy() {
        network.close()
        scope.cancel()
        store.close()
        super.onDestroy()
    }

    companion object {
        fun begin(context: Context): Boolean {
            val request = Intent(context, TaskMonitor::class.java)
            return runCatching { ContextCompat.startForegroundService(context,request) }.isSuccess
        }
        fun end(context: Context) {
            val service=Intent(context,TaskMonitor::class.java)
            context.stopService(service)
        }
    }
}
