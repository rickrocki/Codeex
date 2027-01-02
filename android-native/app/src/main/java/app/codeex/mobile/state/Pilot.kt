package app.codeex.mobile.state

import android.app.Application
import android.os.Build
import android.widget.Toast
import app.codeex.mobile.R
import app.codeex.mobile.ui.appWords
import androidx.compose.runtime.*
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import app.codeex.mobile.core.*
import app.codeex.mobile.storage.LocalStore
import app.codeex.mobile.files.IncomingShare
import app.codeex.mobile.files.attach
import app.codeex.mobile.storage.LegacyOutbox
import app.codeex.mobile.files.fetchFile
import app.codeex.mobile.files.mimeOf
import app.codeex.mobile.files.viewer
import java.io.File
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import org.json.JSONArray

internal class UserMessage(@androidx.annotation.StringRes val text: Int): java.io.IOException()

class Pilot(application: Application) : AndroidViewModel(application) {
    private val words get() = getApplication<Application>().appWords()
    val store = LocalStore(application)
    val options = Options(store.prefs)
    val disk = Dispatchers.IO.limitedParallelism(1)
    val devices = mutableStateListOf<Device>()
    val catalogs = mutableStateMapOf<String, Catalog>()
    val connections = mutableStateMapOf<String, Connection?>()
    val links = mutableStateMapOf<String,LinkStatus>()
    val errors = mutableStateMapOf<String, String>()
    val statuses = mutableStateMapOf<String, Json>()
    val chats: ChatStore = ChatStore(viewModelScope, disk, store, { id-> clients[id]?.takeIf {enabled(id)} },
        ::toast, ::refresh,::updateProjection,::delivered) { conversation }
    internal val boardJobs = mutableStateListOf<BoardJob>()
    internal var boardArrival by mutableStateOf<String?>(null)
    internal val clocks = TurnClocks()
    private val workspaceHistory = mutableMapOf<String,WorkspaceHistory>()
    private val submittedWorkspaces = linkedMapOf<String,Pair<String,Long>>()
    private var order = 128L
    private var restoreWorkspace = true
    private fun history(id: String) = workspaceHistory.getOrPut(id) { WorkspaceHistory(options.text("workspace-recent-$id")) }
    fun orderedWorkspaces(id: String): List<Workspace> {
        val ranks = WorkspaceHistory(options.text("workspace-recent-$id"))
        return ranks.ordered(catalogs[id]?.workspaces.orEmpty().filter { it.codex == codex })
    }
    fun chooseService(wanted: Boolean) {
        val rows = catalogs[owner]?.workspaces.orEmpty()
        val next = history(owner).forService(rows,wanted,options.text("project-$owner-$wanted")) ?: return
        workspaceRow?.let { options.set("project-$owner-${it.codex}", it.id) }
        choose(owner, next.id)
    }
    private fun recordSubmission(send: PendingSend, project: Workspace?, issued: Long) {
        if (project == null || send.key.device != project.device) return
        submittedWorkspaces[send.slot] = project.recentKey to issued
        if (submittedWorkspaces.size > 128) submittedWorkspaces.remove(submittedWorkspaces.keys.first())
    }
    private fun delivered(send: PendingSend) {
        val slot = submittedWorkspaces[send.slot]
        if (send.state == Delivery.Accepted && slot != null) {
            val history = history(send.key.device)
            if (history.record(slot.first,slot.second)) options.set("workspace-recent-${send.key.device}",history.encoded())
            submittedWorkspaces.remove(send.slot)
        }
        val i = boardJobs.indexOfFirst { it.id == send.id && it.device == send.key.device }
        if (i < 0) return
        if (send.state == Delivery.Rejected) {
            boardJobs.removeAt(i)
            toast(send.error.ifBlank { words(R.string.pilot_operation_failed) })
        } else if (send.state == Delivery.Accepted || send.state == Delivery.Uncertain) {
            if (boardJobs[i].sentAt == 0L) boardJobs[i] = boardJobs[i].copy(sentAt=System.currentTimeMillis())
            viewModelScope.launch { delay(15050); reconcileBoard(send.key.device) }
        }
    }
    private fun reconcileBoard(id: String) {
        val now = System.currentTimeMillis()
        val rows = catalogs[id]?.sessions.orEmpty()
        for (row in rows) {
            if (row.key == selected && chats.live.running && !row.running) continue
            clocks.observe(row,now,chat = if (row.key==selected) chats.live.startedAt else 0)
        }
        if (boardJobs.none { it.device==id }) return
        val index = rows.associateBy { it.key }
        for (i in boardJobs.indices.reversed()) {
            val job = boardJobs[i]
            if (job.device != id || job.session.isBlank()) continue
            val updated = job.update(index[job.key],now)
            if (updated == null) boardJobs.removeAt(i) else if (updated != job) boardJobs[i] = updated
        }
    }
    fun boardDescription(row: Conversation): String {
        val host = devices.find { it.id == row.key.device }
        val name = host?.name?.takeUnless { it.lowercase() in listOf("codex","dsh","deepseek") }
            ?: host?.host.orEmpty()
        return boardDetail(row,name,project(row))
    }
    fun turnStart(row: Conversation, now: Long): Long =
        clocks.observe(row,now,chat=if (row.key == selected && chats.live.running) chats.live.startedAt else 0)
    val favorites = mutableStateListOf<Favorite>()
    var artifacts by mutableStateOf<List<Artifact>>(emptyList())
    fun showArtifacts(items: List<Artifact>) {
        artifacts = uniqueArtifacts(items.filter { it.file.key == selected })
        panel = Panel.Artifacts
    }
    val favoriteRoot = FavoriteBackup.directory(application.filesDir)
    val favoriteBackup = FavoriteBackup(favoriteRoot)
    private val saving = mutableSetOf<String>()
    val drafts = mutableStateMapOf<String, String>()
    private val longDrafts = mutableStateMapOf<String,LongDraft>()
    internal fun longDraftFor(address: String) = longDrafts[address]
    val longDraft get() = longDraftFor(draftId)
    val composerText get() = longDraft?.outside(draft) ?: draft
    val models = mutableStateMapOf<String, Models>()
    val picks = mutableStateMapOf<String, ChatModel>()
    val permissions = mutableStateMapOf<String, String>()
    val info = mutableStateMapOf<ThreadKey,SessionInfo>()
    private val readingInfo = mutableMapOf<ThreadKey,Job>()
    private val settingPermission = mutableMapOf<ThreadKey,Job>()
    val teams = mutableStateMapOf<String, Boolean>()
    private val answering = mutableStateMapOf<String, Boolean>()
    private val answered = mutableStateMapOf<ThreadKey, String>()
    private val selectedModels = mutableMapOf<ThreadKey, Job>()
    private val forking = mutableSetOf<String>()
    private val modelRequests = mutableMapOf<String, Job>()
    private val optionLocks = mutableMapOf<String, Mutex>()
    val archives = mutableStateMapOf<String, List<Conversation>>()
    var archiveRevision by mutableIntStateOf(0)
    var drawerService by mutableStateOf<Boolean?>(null)
    var drawerDevice by mutableStateOf("")
    val pendingCard: Json? get() {
        val key = selected ?: return null
        val id = answered[key]
        return listOfNotNull(chats.live.pending, conversation?.pending).firstOrNull { card ->
            val rpc = card.str("rpcId")
            rpc.isNotEmpty() && rpc != chats.live.lastResolvedId && id != rpc &&
                card.str("sessionId", fallback = key.session) == key.session
        }
    }
    private val clients = mutableMapOf<String, MobileClient>()
    private val discovery=LanDiscovery(application,viewModelScope)
    private val network = Connectivity(application) { mobile,online ->
        discovery.reset()
        for ((id,api) in clients) {
            api.networkChanged(mobile,force = true)
            links[id] = LinkStatus(if (online) LinkPhase.Connecting else LinkPhase.Network)
            connections.remove(id)
            if (!online) {
                loops.remove(id)?.cancel()
                if (enabled(id)) errors[id]=words(R.string.pilot_network_missing)
            } else if (foreground && ready && enabled(id)) reconnect(id)
        }
        if (!online) chats.pause()
    }
    private val loops = mutableMapOf<String, Job>()
    private val locks = mutableMapOf<String, Mutex>()
    private val monitors = mutableMapOf<String, Map<ThreadKey, Conversation>>()
    private var widgetSnapshot: Map<ThreadKey,app.codeex.mobile.notify.LiveSession>? = null
    private val read = mutableMapOf<ThreadKey, Long>()
    private val selection = ChatSelection { run ->
        android.view.Choreographer.getInstance().postFrameCallback { run() }
    }
    private val draftSaves = mutableMapOf<String, Job>()
    private val stack = mutableStateListOf<Route>()
    private val saveLock = Mutex()
    var ready by mutableStateOf(false)
    var migrationIssue by mutableStateOf("")
    var foreground by mutableStateOf(true)
    // A pause and a resume can occur between two Compose frames.
    var gestureEpoch = 0L
        private set
    fun interruptGestures() { gestureEpoch++ }
    var route by mutableStateOf(Route.Home)
    var panel by mutableStateOf(Panel.None)
    var owner by mutableStateOf("")
    var workspace by mutableStateOf("")
    var target by mutableStateOf("")
    var action by mutableStateOf<Conversation?>(null)
    var draftMode by mutableStateOf(false)
    var tabletBoard by mutableStateOf(false)
    var tabletSidebar by mutableStateOf(true)
    var tabletFiles by mutableStateOf(false)
    var title by mutableStateOf("")
    var sending by mutableStateOf(false)
    var pairing by mutableStateOf(false)
    var pairError by mutableStateOf("")
    var pairResult by mutableStateOf<Device?>(null)
    var onboard by mutableIntStateOf(0)
    var findMessage by mutableStateOf<String?>(null)
    var focusDraft by mutableStateOf<String?>(null)
    var query by mutableStateOf<String?>(null)
    var boardOrigin by mutableStateOf<ThreadKey?>(null)
        private set
    private var originTitle = ""

    fun openBoardFromChat() {
        val previous = selected ?: return
        val heading = title
        home()
        boardOrigin = previous
        originTitle = heading
    }

    fun returnFromBoard() {
        val key = boardOrigin ?: return
        boardOrigin = null
        if (key.device in clients && enabled(key.device)) open(key,originTitle)
    }
    var externalUrl by mutableStateOf("")
    private var browserMemory:app.codeex.mobile.web.BrowserData?=null
    private var browserWrite:Job?=null

    suspend fun browserData():app.codeex.mobile.web.BrowserData {
        browserMemory?.let {return it}
        val data=withContext(disk) {
            val raw=store.get("browser","data")
            runCatching {app.codeex.mobile.web.BrowserData.read(Json(raw?:"{}"))}
                .getOrDefault(app.codeex.mobile.web.BrowserData())
        }
        return browserMemory?:data
    }
    fun keepBrowser(data:app.codeex.mobile.web.BrowserData,now:Boolean=false) {
        browserMemory=data
        browserWrite?.cancel()
        browserWrite=viewModelScope.launch(disk) {
            if(!now) delay(500)
            runCatching {store.put("browser","data",data.saved().toString())}
        }
    }
    fun browse(url:String="") {
        val address=if(url.isBlank()) "" else app.codeex.mobile.web.webAddress(url)?:return toast(words(R.string.pilot_invalid_address))
        externalUrl=address
        show(Route.Browser)
    }
    var incoming by mutableStateOf<IncomingShare?>(null)
    var pendingTarget by mutableStateOf<ThreadKey?>(null)
    var picker by mutableStateOf("")
    var draftAttachments = mutableStateMapOf<String, List<Json>>()
    internal val progressByDraft = mutableStateMapOf<String,Float>()
    val attachmentProgress get() = progressByDraft[draftId]
    var transferOwner by mutableStateOf("")
    var overrideWorkspace by mutableStateOf<Workspace?>(null)
    var taskData by mutableStateOf<Json?>(null)
    var fileStart by mutableStateOf("")
    internal val draftPhotos = app.codeex.mobile.files.DraftPhotos(application.cacheDir)
    var draftToken by mutableStateOf<DraftToken?>(null)
    var insertedCaret: Pair<String,Int>? = null

    fun complete(token: DraftToken, value: String) {
        if (token.draft != draftId || token.source != composerText) return
        val (next,position) = token.apply(value)
        insertedCaret = draftId to position
        draftToken = null
        editComposer(next)
    }
    var syncImport by mutableStateOf(false)
    var returnDrawer by mutableStateOf(false)
    var answerFile by mutableStateOf<AnswerFile?>(null)
    val writtenFiles=mutableStateMapOf<Pair<ThreadKey,String>,RemoteFile>()
    var preview by mutableStateOf<RemoteFile?>(null)
        private set
    var gallery by mutableStateOf<List<RemoteFile>>(emptyList())
        private set
    internal val attachmentJobs = mutableMapOf<String,Job>()
    fun cancelUpload() { attachmentJobs[draftId]?.cancel() }

    fun visit(link: RemoteFile, group: List<RemoteFile> = emptyList()) {
        if (link.saved == null && (link.path.startsWith("https://", true) || link.path.startsWith("http://", true))) {
            browse(link.path)
        } else {
            gallery = if (link.image) imageGroup(link,group) else emptyList()
            preview = link
            panel = if (link.image) Panel.Image else Panel.File
        }
    }

    fun turnPhoto(step: Int) {
        if (panel != Panel.Image || step !in listOf(-1,1)) return
        val index = gallery.indexOf(preview)
        if (index >= 0) gallery.getOrNull(index+step)?.let { preview = it }
    }


    val selected get() = chats.selected
    val device get() = devices.firstOrNull { it.id == owner }
    val workspaceRow get() = catalogs[owner]?.workspaces?.firstOrNull { it.id == workspace }
    val rows get() = devices.filter { enabled(it.id) }.flatMap { catalogs[it.id]?.sessions.orEmpty() }
    val conversation get() = selected?.let { key -> catalogs[key.device]?.sessions?.firstOrNull { it.key == key }
        ?: archives[key.device]?.firstOrNull { it.key == key } }
    private fun isCodex(key: ThreadKey?) = key?.codex ?: workspace.takeIf { it.isNotBlank() }?.let(::isCodexWorkspace) ?: true
    val codex get() = isCodex(selected)
    internal fun draftIdFor(key: ThreadKey?) = key?.storage ?: "$owner/new/$workspace"
    val draftId get() = draftIdFor(selected)
    val draft get() = drafts[draftId].orEmpty()
    val attachments get() = draftAttachments[draftId].orEmpty()
    // The incoming board can read its own composer without changing the active chat.
    private fun modelsFor(key: ThreadKey?): Models? {
        return models[draftIdFor(key)] ?: models["$owner/service/${isCodex(key)}"]
    }
    internal fun modelFor(key: ThreadKey?) = picks[draftIdFor(key)]?.takeIf {
        (it.provider == "codex") == isCodex(key)
    } ?: modelsFor(key)?.selected
    internal fun permissionFor(key: ThreadKey?) = permissions[draftIdFor(key)] ?: info[key]?.permission ?: modelsFor(key)?.permissions.orEmpty()
    internal fun permissionChoicesFor(key: ThreadKey?) = when {
        key != null -> info[key]?.allowed.orEmpty()
        modelsFor(key)?.permissions.isNullOrEmpty() -> emptyList()
        else -> SessionInfo.defaults
    }
    val catalogModels get() = modelsFor(selected)
    val model get() = modelFor(selected)
    val permission get() = permissionFor(selected)
    val permissionChoices get() = permissionChoicesFor(selected)
    val teamAvailable get() = !codex && (info[selected]?.team != null ||
        statuses[owner]?.optBoolean("teamAvailable") == true)
    val needsSetup get() = devices.isEmpty() && !options.enabled("onboarded")
    val running get() = chats.current.isTurnRunning(chats.live, chats.activity, conversation)

    init {
        viewModelScope.launch {
            try {
                withContext(disk) {
                    if (!store.migrate()) migrationIssue = "有旧设备需要重新配对，原有记录已保留。"
                }
                val restored = withContext(disk) { store.pilotDevices() }
                options.reload()
                for (host in restored) addClient(host)
                val mapping = restored.filter { row -> row.phoneId != row.id && restored.count { it.phoneId==row.phoneId }==1 &&
                    restored.none { it.id==row.phoneId } }.associate { it.phoneId to it.id }
                if (mapping.isNotEmpty()) {
                    val active = store.prefs.getString("active", null)
                    if (active in mapping) options.set("active", mapping.getValue(active!!))
                    val old = store.prefs.getString("last", "").orEmpty()
                    val oldOwner = old.substringBefore('/')
                    if (oldOwner in mapping && '/' in old) options.set("last", "${mapping[oldOwner]}/${old.substringAfter('/')}")
                }
                val saved = options.text("active", store.prefs.getString("active","").orEmpty())
                owner = devices.firstOrNull { it.id == saved && enabled(saved) }?.id
                    ?: devices.firstOrNull { enabled(it.id) }?.id.orEmpty()
                for (host in restored) {
                    val old = withContext(disk) {
                        runCatching { store.catalog(host.id)?.let { Catalog.parse(host.id, it) } }.getOrNull()
                    }
                    if (old != null) catalogs[host.id] = old
                }
                workspace = history(owner).restore(catalogs[owner]?.workspaces.orEmpty(),options.text("workspace-$owner"))
                restoreWorkspace = workspace.isBlank()
                val state = withContext(disk) {
                    store.recoverBoardDrafts()
                    Triple(store.list("draft"), store.pending(), store.list("favorite"))
                }
                drafts.putAll(state.first)
                val spans = withContext(disk) { store.list("draft-span") }
                for ((id,span) in spans)
                    LongDraft.restore(drafts[id].orEmpty(),span)?.let { longDrafts[id] = it }
                val savedFiles = withContext(disk) { store.list("attachments") }
                for ((address,files) in savedFiles) {
                    if (address.substringBefore('/') in clients)
                        runCatching { JSONArray(files).objects() }.getOrNull()?.let { draftAttachments[address] = it }
                }
                val photoIndex = draftAttachments.toMap()
                scopeSave { draftPhotos.prune(photoIndex) }
                chats.recover(state.second)
                favorites.addAll(state.third.mapNotNull { runCatching { Favorite.restore(Json(it.second)) }.getOrNull() })
                val last = options.text("last", store.prefs.getString("last","").orEmpty())
                if (last.contains('/') && options.enabled("restore")) {
                    val key = ThreadKey(last.substringBefore('/'), last.substringAfter('/'))
                    if (clients.containsKey(key.device) && enabled(key.device)) open(key, options.text("lastTitle"))
                }
            } catch (e: Exception) {
                migrationIssue = "无法加载部分本机数据，请检查设备设置。原有记录已保留。"
            } finally {
                ready = true
                for (host in devices) start(host.id)
                pendingTarget?.let { if (enabled(it.device) && clients.containsKey(it.device)) open(it) }
            }
        }
    }

    fun toast(text: String) {
        Toast.makeText(getApplication(), text.take(190), Toast.LENGTH_SHORT).show()
    }

    fun launch(block: suspend () -> Unit) = viewModelScope.launch {
        try { block() }
        catch (e: CancellationException) { throw e }
        catch (e: Exception) { toast(message(e)) }
    }

    fun message(e: Exception) = when (e) {
        is UserMessage -> words(e.text)
        is HostError -> e.message ?: words(R.string.pilot_operation_failed)
        is java.net.SocketTimeoutException -> words(R.string.pilot_connection_timeout)
        is java.net.ConnectException, is java.net.UnknownHostException -> words(R.string.pilot_connection_error)
        else -> e.message?.takeIf { it.any { c -> c.code in 0x3400..0x9fff } } ?: words(R.string.pilot_operation_failed)
    }

    fun client(id: String = owner): MobileClient =
        clients[id]?.takeIf { enabled(id) } ?: error("请选择已启用的电脑")

    fun enabled(id: String) = !options.enabled("off-$id")
    fun hostName(id: String) = devices.firstOrNull { it.id == id }?.name.orEmpty()
    fun project(row: Conversation) = catalogs[row.key.device]?.workspaces?.find { it.id == row.workspace }?.title
        ?: row.cwd.trimEnd('/','\\').substringAfterLast('/').substringAfterLast('\\')
    fun detail(row: Conversation): String = listOfNotNull(
        hostName(row.key.device).takeIf { devices.size > 1 }, project(row).takeIf { it.isNotEmpty() },
        if (row.waiting.isNotEmpty()) row.pending?.rows("questions")?.firstOrNull()?.str("question")
        else row.progress.takeIf { row.running && it.isNotEmpty() }
    ).joinToString(" · ")

    fun show(page: Route) {
        selection.cancel()
        if (route == Route.Home) returnDrawer = panel == Panel.Drawer
        panel = Panel.None
        if (page == route) return
        if (page == Route.Pair) {
            pairResult = null
            pairError = ""
            onboard = 2
        }
        stack += route
        route = page
    }

    fun back(): Boolean {
        selection.cancel()
        when {
            incoming != null && !needsSetup -> incoming = null
            panel != Panel.None -> panel = Panel.None
            route == Route.Home && query != null -> query = null
            route == Route.Pair && pairing -> return true
            stack.isNotEmpty() -> {
                route = stack.removeAt(stack.lastIndex)
                if (route == Route.Home && returnDrawer) { panel = Panel.Drawer; returnDrawer = false }
            }
            route != Route.Home -> route = Route.Home
            needsSetup && onboard > 0 -> onboard--
            boardOrigin != null -> returnFromBoard()
            selected != null || draftMode -> home()
            else -> return false
        }
        return true
    }

    fun home() {
        selection.cancel()
        boardOrigin = null
        chats.select(null)
        route = Route.Home
        stack.clear()
        panel = Panel.None
        query = null
        draftMode = false
        tabletBoard=false
        tabletFiles=false
        title = ""
        picker = ""
        drawerService = null
        options.set("last", "")
        loadModels()
    }

    fun newChat(host: String, project: String) {
        if (!enabled(host)) return
        home()
        choose(host, project)
        draftMode = true
        title = words(R.string.pilot_new_chat)
    }

    fun choose(host: String, project: String? = null) {
        if (!enabled(host) || host !in clients) return
        if (host != owner) boardOrigin = null
        restoreWorkspace = false
        owner = host
        options.set("active", host)
        workspace = project ?: history(host).restore(catalogs[host]?.workspaces.orEmpty(),options.text("workspace-$host"))
        options.set("workspace-$host", workspace)
        workspaceRow?.let { options.set("project-$host-${it.codex}", it.id) }
        drawerService = null
        loadModels()
    }

    fun openFromList(key: ThreadKey, label: String, messageId: String? = null) {
        val from = route
        val surface = panel
        val service = clients[key.device] ?: return
        selection.pick {
            if (foreground && route == from && panel == surface && clients[key.device] === service)
                open(key,label,messageId)
        }
    }

    fun open(key: ThreadKey, label: String = "", messageId: String? = null) {
        selection.cancel()
        if (key.device !in clients || !enabled(key.device)) return
        boardOrigin = null
        val keep = panel == Panel.Drawer && !options.enabled("autoClose")
        if (!keep) panel = Panel.None
        query = null
        route = Route.Home
        stack.clear()
        owner = key.device
        val row = catalogs[owner]?.sessions?.firstOrNull { it.key == key }
        workspace = row?.workspace ?: archives[owner]?.firstOrNull { it.key == key }?.workspace
            ?: catalogs[owner]?.workspaces?.firstOrNull { it.codex == key.codex }?.id.orEmpty()
        drawerService = key.codex
        if (drawerDevice.isNotBlank() && drawerDevice != owner) drawerDevice = ""
        picker = ""
        draftMode = false
        tabletBoard=false
        title = label.ifBlank { row?.title ?: words(R.string.pilot_new_chat) }
        findMessage = messageId
        chats.select(key)
        options.set("last", key.storage)
        options.set("active", owner)
        options.set("lastTitle", title)
        markRead(key)
        loadModels()
        loadInfo(key)
    }

    fun markRead(key: ThreadKey) {
        val cat = catalogs[key.device]
        val item = cat?.sessions?.firstOrNull { it.key == key }
        app.codeex.mobile.notify.Alerts.clear(getApplication(),key)
        read[key] = item?.updated ?: System.currentTimeMillis()
        if (item != null && item.unread) {
            catalogs[key.device] = cat.copy(sessions = cat.sessions.map { if (it.key == key) it.copy(unread = false) else it })
        }
        viewModelScope.launch { runCatching { client(key.device).post("/session/read", key.params()) } }
    }

    private fun addClient(host: Device) {
        val pos = devices.indexOfFirst { it.id == host.id }
        if (pos == -1) devices.add(host) else devices[pos] = host
        clients.put(host.id,MobileClient(host,network.cellular))?.close()
    }

    private suspend fun persist(host: Device) {
        saveLock.withLock {
            val next = devices.toMutableList()
            val i = next.indexOfFirst { it.id == host.id }
            if (i < 0) next.add(host) else next[i] = host
            withContext(disk) { store.saveDevices(next) }
            addClient(host)
        }
        start(host.id)
        if (selected?.device == host.id) { chats.pause(); chats.resume() }
    }

    fun editDevice(host: Device) = launch { persist(host) }

    private suspend fun rememberRoutes(id:String,service:MobileClient) {
        if (devices.firstOrNull { it.id==id } === service.currentDevice) return
        saveLock.withLock {
            if (clients[id] !== service) return
            val changed=service.currentDevice
            val index=devices.indexOfFirst { it.id==id }
            if (index<0 || devices[index]===changed) return
            val next=devices.toMutableList().apply { set(index,changed) }
            withContext(disk) { store.saveDevices(next) }
            devices[index]=changed
        }
    }
    fun enable(host: Device, value: Boolean) {
        options.set("off-${host.id}", !value)
        if (value) {
            start(host.id)
            chats.resumePending(host.id)
            if (owner.isEmpty()) choose(host.id)
        } else {
            discovery.cancel(host.id)
            if (boardOrigin?.device == host.id) boardOrigin = null
            attachmentJobs.filterKeys { it.substringBefore('/') == host.id }.values.forEach { it.cancel() }
            monitors.remove(host.id)
            boardJobs.removeAll { it.device == host.id }
            clients[host.id]?.pauseLink()
            links.remove(host.id)
            clocks.clear(host.id)
            updateWidget()
            loops.remove(host.id)?.cancel()
            connections.remove(host.id)
            if (owner == host.id) {
                home()
                owner = devices.firstOrNull { enabled(it.id) }?.id.orEmpty()
                if (owner.isNotEmpty()) choose(owner)
            }
        }
    }

    fun removeDevice(host: Device) = launch {
        saveLock.withLock {
            val next = devices.filterNot { it.id == host.id }
            withContext(disk) { store.saveDevices(next); store.clearCache(host.id) }
            enable(host, false)
            chats.forget(host.id)
            writtenFiles.keys.filter {it.first.device==host.id}.forEach {writtenFiles.remove(it)}
            if(answerFile?.thread?.device==host.id) answerFile=null
            clients.remove(host.id)?.close()
            catalogs.remove(host.id)
            archives.remove(host.id)
            info.keys.filter { it.device == host.id }.forEach { info.remove(it) }
            models.keys.filter { it == host.id || it.startsWith("${host.id}/") }.forEach { models.remove(it) }
            devices.removeAll { it.id == host.id }
            monitors.remove(host.id)
            options.set("off-${host.id}", false)
            updateWidget()
        }
    }

    private suspend fun pairDesktop(invite: Invite): Device {
        val host = pair(invite, json("name" to Build.MODEL, "platform" to "android",
            "model" to Build.MODEL, "osVersion" to Build.VERSION.RELEASE))
        return MobileClient(host, network.cellular).use { api ->
            check(api.check().optBoolean("pilotUnified")) { "请更新 Pilot Windows 并使用电脑端的统一配对二维码" }
            api.currentDevice.edit("pilotUnified" to true)
        }
    }

    suspend fun importEntry(card: Json) {
        val result = pairDesktop(Invite.migration(card))
        persist(result)
        options.set("onboarded", true)
        if (owner.isBlank()) choose(result.id)
    }

    fun connect(text: String) {
        if (pairing) return
        pairError = ""
        pairing = true
        launch {
            try {
                val invite = Invite.read(text)
                val result = pairDesktop(invite)
                persist(result)
                owner = result.id
                options.set("active", result.id)
                pairResult = result
                onboard = 3
                if (route == Route.Home) route = Route.Pair
            } catch (e: CancellationException) { throw e }
            catch (e: Exception) { pairError = message(e) }
            finally { pairing = false }
        }
    }

    fun paired() {
        val host = pairResult ?: return
        options.set("onboarded", true)
        pairResult = null
        pairError = ""
        home()
        choose(host.id)
    }

    fun onForeground(value: Boolean) {
        if (!value) interruptGestures()
        foreground = value
        if (value && ready) {
            for (host in devices) start(host.id)
            chats.resume()
        } else if (!value) {
            selection.cancel()
            discovery.reset()
            clients.values.forEach { it.pauseLink() }
            links.clear()
            loops.values.forEach { it.cancel() }
            loops.clear()
            chats.pause()
        }
    }

    override fun onCleared() {
        selection.cancel()
        discovery.reset()
        network.close()
        clients.values.forEach { it.close() }
        store.close()
    }

    private fun start(id: String) {
        loops.remove(id)?.cancel()
        if (!enabled(id) || !foreground) return
        val service = clients[id] ?: return
        fun rediscover() {
            if(network.cellular || !network.online || !foreground || !enabled(id)) return
            discovery.recover(service) {info->
                if(clients[id]!==service || !enabled(id) || !foreground) return@recover
                rememberRoutes(id,service)
                if(clients[id]!==service || !enabled(id) || !foreground) return@recover
                statuses[id]=info
                connections[id]=service.connected
                errors.remove(id)
                refresh(id)
                if(selected?.device==id) chats.sync()
            }
        }
        loops[id] = viewModelScope.launch {
            launch { watchConnection(service) }
            var ticks = 0
            while (isActive) {
                if (!network.online) {
                    connections.remove(id)
                    errors[id]=words(R.string.pilot_network_missing)
                    delay(2000)
                    continue
                }
                try {
                    if (ticks % 6 == 0 || connections[id] == null) {
                        val status = service.check()
                        rememberRoutes(id,service)
                        statuses[id] = status
                        connections[id] = service.connected
                        if(service.connected?.route?.relay==true) rediscover()
                    }
                    if (ticks % 3 == 0 || catalogs[id] == null) fetch(id)
                    val monitor = service.get("/monitor")
                    val previous = catalogs[id] ?: Catalog()
                    val observed = previous.mergeMonitor(monitor)
                    val updated = observed.copy(sessions = observed.sessions.map { row ->
                        if (row.key == selected && row.unread) {
                            if (previous.sessions.firstOrNull { it.key == row.key }?.running == true ||
                                row.updated > (read[row.key] ?: 0L)) markRead(row.key)
                            row.copy(unread = false)
                        } else row
                    })
                    observe(id, updated)
                    catalogs[id] = updated
                    reconcileBoard(id)
                    errors.remove(id)
                    if (owner == id && selected == null && models[draftId] == null &&
                        modelRequests[draftId]?.isActive != true) loadModels(id, null)
                    ticks++
                } catch (e: CancellationException) { throw e }
                catch (e: Exception) {
                    connections[id] = service.connected
                    errors[id] = message(e)
                    if(e !is HostError || e.status !in listOf(401,403)) rediscover()
                }
                val busy = catalogs[id]?.sessions?.any { it.running || it.pending != null } == true
                delay(when {
                    errors[id] != null -> 4200L
                    busy -> 1950L
                    else -> 5000L
                })
            }
        }
    }

    private suspend fun watchConnection(api: MobileClient) = coroutineScope {
        val device = api.device
        val id = device.id
        var health = LinkHealth()
        var misses = 0
        var status = 0
        var lastRepair = 0L
        fun publish() {
            if (clients[id] !== api || !enabled(id) || !foreground) return
            val receiving = selected?.device != id || chats.receiving
            val state = LinkStatus.calculate(device,network.online,api.freshLink,receiving,misses,api.hasEvidence,status,health)
            links[id] = state
            val now = android.os.SystemClock.elapsedRealtime()
            if (!receiving && api.freshLink != null && now-lastRepair >= 6000L) {
                lastRepair=now
                chats.repairStream()
                chats.sync()
            }
        }
        launch {
            while (isActive) {
                if (network.online) health = api.relayHealth()
                publish()
                delay(if (health.relay == false || health.computer == false) 3000L else 15000L)
            }
        }
        launch {
            while (isActive) {
                publish()
                delay(1000)
            }
        }
        // The catalog loop starts the first verified route race. Reuse it before
        // warming this pairing's long connection instead of dialing every candidate.
        delay(800)
        while (isActive) {
            try {
                val result = withTimeoutOrNull(6000L) { api.heartbeat() }
                if (result == null) misses++ else { misses = 0; status = 0 }
            } catch (e: CancellationException) { throw e }
            catch (error: Exception) {
                if (error is HostError) status=error.status
                misses++
            }
            publish()
            delay(if (misses == 0) 9000L else 3000L)
        }
    }

    private suspend fun fetch(id: String, fresh:Boolean=false) {
        locks.getOrPut(id) { Mutex() }.withLock {
            val service = client(id)
            val cat = service.catalog(catalogs[id] ?: Catalog(),fresh)
            if (service !== clients[id]) return@withLock
            val clean = cat.copy(sessions = cat.sessions.map { row ->
                if (row.unread && (row.key == selected || (read[row.key] ?: 0L) >= row.updated))
                    row.copy(unread = false) else row
            })
            catalogs[id] = clean
            if (id == owner && selected == null && clean.workspaces.isNotEmpty()) {
                if (restoreWorkspace || workspace.isBlank()) {
                    workspace = history(id).restore(clean.workspaces,options.text("workspace-$id"))
                    restoreWorkspace = false
                } else if (workspaceRow == null) {
                    history(id).forService(clean.workspaces,codex,options.text("project-$id-$codex"))?.let {
                        workspace = it.id
                    }
                }
            }
            connections[id] = service.connected
            scopeSave { store.saveCatalog(id, clean.source) }
        }
    }

    private fun observe(owner: String, catalog: Catalog) {
        if (!foreground) return
        val rows = catalog.sessions.associateBy { it.key }
        val previous = monitors.put(owner, rows)
        updateWidget()
        val key = selected
        if (key != null && key.device == owner && previous != null) {
            val row = rows[key]
            val older = previous[key]
            if (row != null && !row.running && (older?.running == true ||
                    row.endedAt > (older?.endedAt ?: 0L))) {
                chats.completed(key, row.endedAt)
                loadInfo(key)
            } else if (row?.running != older?.running || row?.interaction != older?.interaction ||
                row?.pending?.str("rpcId") != older?.pending?.str("rpcId")) {
                chats.sync()
                loadInfo(key)
            }
        }
    }

    fun updateWidget(force: Boolean = false) {
        val active = monitors.values.flatMap { it.values }.filter {
            enabled(it.key.device) && !it.archived && (it.running || it.waiting.isNotEmpty())
        }.associate { row ->
            row.key to app.codeex.mobile.notify.LiveSession(row.title,row.running,
                row.interaction.takeIf(String::isNotEmpty),false,null,0,null)
        }
        if (!force && widgetSnapshot == active) return
        widgetSnapshot = active
        scopeSave { app.codeex.mobile.notify.StatusWidget.publish(getApplication(),active) }
    }

    suspend fun refreshBoard(): Boolean = supervisorScope {
        val hosts = devices.filter { enabled(it.id) }
        if (!network.online || hosts.isEmpty()) return@supervisorScope false
        hosts.map { device ->
            async {
                try {
                    withTimeoutOrNull(15000) { fetch(device.id,true); true } == true
                } catch (e: CancellationException) { throw e }
                catch (e: Exception) { errors[device.id] = message(e); false }
            }
        }.awaitAll().all { it }
    }

    fun refresh(id: String = owner) {
        if (id.isBlank() || id !in clients || !enabled(id)) return
        viewModelScope.launch {
            runCatching { fetch(id) }.onFailure { if (it is Exception && it !is CancellationException) errors[id] = message(it) }
        }
    }

    fun reconnect(id: String = owner) {
        start(id)
        if (selected?.device == id) { chats.pause(); chats.resume() }
    }

    fun loadModels(id: String = owner, key: ThreadKey? = selected, fresh: Boolean = false) {
        val service = clients[id] ?: return
        if (!enabled(id) || key != null && key.device != id) return
        val draft = key == null
        if (draft && (id != owner || selected != null || workspaceRow == null)) return
        val wanted = isCodex(key)
        val project = workspace
        val index = draftIdFor(key)
        modelRequests.remove(index)?.cancel()
        modelRequests[index] = viewModelScope.launch {
            runCatching {
                val args = key?.params() ?: Json()
                if (draft) args.put("engine",if (wanted) "codex" else "deepseek")
                if (fresh) args.put("fresh",1)
                var parsed = Models.parse(service.get("/session/models", args))
                // A mixed desktop may supply only one service for the empty-session query.
                // Read the catalog of a matching session without changing that session.
                if (draft && (parsed.selected == null || (parsed.selected.provider == "codex") != wanted)) {
                    val sessions = catalogs[id]?.sessions.orEmpty().filter { it.inService(wanted) && !it.archived }
                    val sample = sessions.find { it.workspace == project } ?: sessions.firstOrNull()
                    if (sample == null) {
                        models.remove(index)
                        return@runCatching
                    }
                    val data = service.get("/session/models",sample.key.params())
                    val defaults = data.optJSONObject("defaultModel")
                    parsed = Models.parse(if (defaults != null) data.copyWith("current" to defaults) else data)
                }
                ensureActive()
                if (clients[id] === service) {
                    val matching = parsed.forService(wanted) ?: return@runCatching
                    if (draft) models["$id/service/$wanted"] = matching
                    models[index] = matching
                    val old = picks[index]
                    if (old != null && matching.choices.none { it.model == old.model && it.provider == old.provider }) picks.remove(index)
                }
            }
        }
    }

    private fun updateProjection(key:ThreadKey,values:Json) {
        if (key!=selected) return
        val item=SessionInfo.parse(json("projections" to values))
        val original=info[key]
        info[key]=if (original==null) item else original.copy(
            permission=if(values.has("permissions")) item.permission else original.permission,
            allowed=if(values.has("permissions")) item.allowed else original.allowed,
            team=if(values.has("agentTeam")) item.team else original.team,
            plan=if(values.has("planMode")) item.plan else original.plan,
            usage=if(values.has("tokenUsage")) item.usage else original.usage
        )
        if (item.team!=null) teams[key.storage]=item.team
        val name=values.str("title")
        if (name.isNotBlank() && conversation?.title!=name) {
            title=name
            options.set("lastTitle",name)
            val cat=catalogs[key.device] ?: return
            catalogs[key.device]=cat.copy(sessions=cat.sessions.map { if(it.key==key) it.copy(title=name) else it })
        }
    }

    fun loadInfo(key: ThreadKey) {
        val api = clients[key.device] ?: return
        if (!enabled(key.device)) return
        readingInfo.remove(key)?.cancel()
        readingInfo[key] = viewModelScope.launch {
            try {
                val value = api.sessionInfo(key)
                ensureActive()
                if (clients[key.device] !== api) return@launch
                info[key] = value
                permissions.remove(key.storage)
                if (value.team != null) teams[key.storage] = value.team
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { /* Keep the last confirmed session settings on a temporary disconnect. */ }
        }
    }

    fun setModelOption(option: ModelOption, next: String) {
        val provider = model?.provider ?: return
        if (option !in catalogModels?.optionsFor(provider).orEmpty() || option.value == next) return
        val id = owner
        val key = selected
        val service = client(id)
        launch {
            optionLocks.getOrPut(id) { Mutex() }.withLock {
                if (service !== clients[id] || !enabled(id)) return@withLock
                service.post("/session/model-option",option.request(key?.session.orEmpty(),provider,next))
                // A provider setting is shared by all sessions on this computer.
                for (index in models.keys.toList()) if (index == id || index.startsWith("$id/")) {
                    modelRequests.remove(index)?.cancel()
                    models[index]?.let { models[index] = it.changed(provider,option.id,next) }
                }
                loadModels(id,key,fresh = true)
            }
        }
    }

    suspend fun loadArchived(id: String) {
        val api = client(id)
        val rows = api.archived(catalogs[id]?.workspaces.orEmpty())
        if (api === clients[id] && enabled(id)) archives[id] = rows
    }

    fun setPermission(value: String) {
        panel = Panel.None
        val key = selected
        val old = draftId
        if (permissionChoices.none { it.value == value } || value == permission) return
        if (key == null) permissions[old] = value
        else {
            val previous = settingPermission[key]
            settingPermission[key] = launch {
                previous?.join()
                client(key.device).setPermission(key, value)
                permissions[old] = value
                loadInfo(key)
            }
        }
    }

    fun chooseModel(item: ChatModel) {
        if ((item.provider == "codex") != codex) return
        val address = draftId
        val old = picks[address]
        picks[address] = item
        val key = selected ?: return
        // Serialize selection changes so a late reply cannot overwrite a newer pick.
        val previous = selectedModels[key]
        selectedModels[key] = viewModelScope.launch {
            previous?.join()
            if (picks[address] != item) return@launch
            try {
                client(key.device).post("/session/select-model", item.asJson().put("sessionId", key.session))
                if (picks[address] == item) loadModels(key.device,key,fresh = true)
            } catch (cancel: CancellationException) { throw cancel }
            catch (error: Exception) {
                if (picks[address] == item) {
                    if (old == null) picks.remove(address) else picks[address] = old
                    toast(message(error))
                }
            }
        }
    }

    fun setTeam(value: Boolean) {
        val key = selected
        val address = draftId
        if (!teamAvailable) return
        launch {
            if (key != null) client(key.device).post("/session/team-mode",key.params().put("enabled", value))
            teams[address] = value
        }
    }

    fun updateQueue(id: String, kind: String, text: String? = null) {
        val key = selected ?: return
        val action = json("kind" to kind)
        if (kind == "edit") {
            if (text.isNullOrBlank()) return
            action.put("content",JSONArray(listOf(json("type" to "text","text" to text))))
        }
        launch {
            client(key.device).post("/session/queue/update",key.params().put("itemId",id).put("action",action))
            if (selected == key) chats.sync()
        }
    }

    fun updateGoal(goal: Json, kind: String, objective: String? = null) {
        val key = selected ?: return
        val ref = goal.optJSONObject("ref") ?: return
        launch {
            client(key.device).post("/session/goal",key.params().copyWith(
                "action" to kind, "ref" to ref, "objective" to objective))
            if (selected == key) chats.sync()
        }
    }

    private suspend fun MobileClient.setPermission(key: ThreadKey, value: String) {
        val content = listOf(json("type" to "text", "text" to "/permission $value"))
        post("/session/send", key.params().put("content", JSONArray(content)).put("clientMessageId", newId()))
    }

    fun editComposer(text: String) {
        val current = longDraft ?: return write(text)
        val (next,span) = current.editOutside(draft,text)
        saveDraft(draftId,next,span)
    }

    fun editLongDraft(address: String, expected: String, replacement: String) {
        if (draftId != address || draft != expected) return
        val current = longDraft ?: return
        val (next,span) = current.editBody(expected,replacement)
        saveDraft(address,next,span)
    }

    fun write(text: String, id: String = draftId) {
        val previous = drafts[id].orEmpty()
        val span = longDrafts[id]?.rebase(previous,text) ?: LongDraft.insertion(previous,text)
        saveDraft(id,text,span)
    }

    private fun saveDraft(id: String, text: String, block: LongDraft?) {
        if (block == null) longDrafts.remove(id) else longDrafts[id] = block
        drafts[id] = text
        draftSaves.remove(id)?.cancel()
        draftSaves[id] = viewModelScope.launch(disk) {
            if (text.isNotEmpty() && block == null) delay(180)
            store.draft(id, text, block)
        }
    }

    fun editPending(send:PendingSend) {
        if(selected!=send.key || chats.pending[send.slot]!==send) return
        if(attachmentProgress!=null) return toast(words(R.string.pilot_wait_upload))
        val context=getApplication<Application>()
        val uris=send.recoveredFiles.mapNotNull {LegacyOutbox.attachment(context,it)}
        val parts=send.payload.rows("content").filterNot {it.str("type")=="text" && !it.has("name")}
        val before=draft
        val restored=when {
            before.isEmpty()->send.text
            send.text.isEmpty() || before==send.text -> before
            else->before.trimEnd()+"\n"+send.text
        }
        if(restored.isNotBlank()) write(restored)
        if(parts.isNotEmpty()) setAttachments(draftId,attachments+parts)
        if(uris.isNotEmpty()) attach(context,uris,false)
        if(uris.size!=send.recoveredFiles.size) toast(words(R.string.pilot_missing_attachment))
        chats.discard(send)
        focusDraft=draftId
    }

    fun setAttachments(address: String, items: List<Json>) {
        val previous = draftAttachments[address].orEmpty()
        if (items.isEmpty()) draftAttachments.remove(address) else draftAttachments[address] = items
        scopeSave {
            store.put("attachments",address,if (items.isEmpty()) "" else JSONArray(items).toString())
            draftPhotos.removeMissing(address,previous,items)
        }
    }

    private fun scopeSave(block: () -> Unit) {
        viewModelScope.launch(disk) { runCatching { block() } }
    }

    fun acceptShared(text: String) {
        write(listOf(draft, text).filter { it.isNotEmpty() }.joinToString("\n"))
        incoming = null
        route = Route.Home
        stack.clear()
        panel = Panel.None
    }

    fun referenceFiles(host:String,project:String,entries:List<DirectoryEntry>) {
        if (entries.isEmpty() || !enabled(host) || host !in clients) return
        val paths=runCatching { WorkspaceFolder.references(entries,host) }.getOrElse {
            toast(words(R.string.pilot_path_invalid))
            return
        }
        val same=if(selected==null) draftMode && owner==host && workspace==project
            else selected?.device==host && conversation?.workspace==project
        if (!same) newChat(host,project)
        val prefix=if(draft.isEmpty() || draft.endsWith('\n')) "" else "\n"
        write(draft+prefix+paths+"\n")
        stack.clear()
        route=Route.Home
        panel=Panel.None
        focusDraft=draftId
    }

    fun send(steer: Boolean = running && !codex && options.enabled("steer")) {
        if (selected == null && !draftMode) sendBoard() else sendInput(steer,null)
    }

    private fun sendBoard() {
        val id = owner
        val address = draftId
        val original = draft
        val files = attachments.toList()
        if (attachmentProgress != null || (original.isBlank() && files.isEmpty())) return
        val api = clients[id]?.takeIf { enabled(id) } ?: return toast(words(R.string.pilot_first_connect))
        val project = workspaceRow ?: return toast(words(R.string.pilot_device_unavailable))
        val modelAtTap = model
        val picked = picks[address]?.takeIf { it == modelAtTap }
        val permission = permissions[address]
        val team = teams[address] == true && statuses[id]?.optBoolean("teamAvailable") == true
        val issued = ++order
        val token = "mobile-"+newId()
        val title = original.trim().replace(Regex("\\s+")," ").take(100).ifBlank {
            files.firstOrNull()?.str("name").orEmpty().ifBlank { words(R.string.extra_art_group_image) }
        }
        val task = BoardJob(token,id,project.id,title,System.currentTimeMillis())
        draftSaves.remove(address)?.cancel()
        drafts.remove(address)
        longDrafts.remove(address)
        draftAttachments.remove(address)
        draftToken = null
        query = null
        panel = Panel.None
        boardJobs.add(task)
        boardArrival = token
        viewModelScope.launch { delay(1200); if (boardArrival == token) boardArrival=null }
        launch {
            try {
                withContext(disk) { store.stageBoard(token,address,original,files) }
                val created = api.post("/session/new",json("workspaceId" to project.id,
                    "cwd" to project.path.takeIf(String::isNotBlank),"requestId" to token))
                val key = ThreadKey(id,created.getString("sessionId"))
                check(key.codex == project.codex) { "工作区服务已变化，请重新选择" }
                val index = boardJobs.indexOfFirst { it.id==token }
                if (index >= 0) boardJobs[index] = task.copy(session=key.session)
                if (clients[id] !== api || !enabled(id)) throw UserMessage(R.string.pilot_device_unavailable)
                if (permission != null) {
                    api.setPermission(key,permission)
                    permissions[key.storage] = permission
                }
                if (team && !key.codex) {
                    api.post("/session/team-mode",key.params().put("enabled",true))
                    teams[key.storage] = true
                }
                if (picked != null) api.post("/session/select-model",picked.asJson().put("sessionId",key.session))
                val mentions = files.filter { it.str("type")=="text" }.map { it.str("text") }
                    .filter(String::isNotEmpty).joinToString(" ") {
                        DraftToken.file(json("path" to it))?.value ?: throw UserMessage(R.string.pilot_path_invalid)
                    }
                val text = listOf(mentions,original.trim()).filter(String::isNotEmpty).joinToString("\n")
                val send = PendingSend.create(key,text,modelAtTap,ActivityState(),
                    files.filterNot { it.str("type")=="text" },clientId=token).copy(clockOffset=api.clockOffset)
                saveLock.withLock {
                    if (clients[id] !== api || !enabled(id)) throw UserMessage(R.string.pilot_device_unavailable)
                    withContext(disk) { store.finishBoard(token,send) }
                    if (modelAtTap != null) picks[key.storage]=modelAtTap
                    recordSubmission(send,project,issued)
                    chats.submit(send,persisted=true)
                }
                if (files.isNotEmpty()) {
                    val current = draftAttachments[address].orEmpty()
                    scopeSave { draftPhotos.removeMissing(address,files,current) }
                }
                refresh(id)
            } catch (e: CancellationException) { throw e }
            catch (e: Exception) {
                boardJobs.removeAll { it.id == token }
                val restored = listOf(drafts[address].orEmpty(),original).filter(String::isNotBlank).joinToString("\n")
                val parts = draftAttachments[address].orEmpty() + files
                write(restored,address)
                setAttachments(address,parts)
                val span=longDrafts[address]
                scopeSave {
                    store.draft(address,restored,span)
                    store.put("board-draft",token,"")
                }
                toast(message(e))
            }
        }
    }

    /** A submitted answer card owns its payload. Never include unrelated draft text or attachments. */
    fun submitCard(key:ThreadKey, payload:String) {
        if(key!=selected || key.device!=owner || !foreground || !payload.startsWith("[genui-action] ")) return
        sendInput(false,payload)
    }

    private fun sendInput(steer:Boolean,card:String?) {
        val key = selected
        val target = owner
        val draftKey = draftId
        val original = draft
        val text = card ?: original.trim().ifBlank { if (attachments.isEmpty() && !running) suggestion else "" }
        val selectedModel = model
        val extra = if(card==null) attachments else emptyList()
        if (text.isEmpty() && extra.isEmpty() || sending || attachmentProgress != null) return
        val workspaceAtTap = workspaceRow
        if (key == null && workspaceAtTap == null) return toast(words(R.string.pilot_device_unavailable))
        val project = workspaceAtTap?.id
        val issued = ++order
        val api = clients[target] ?: return toast(words(R.string.pilot_first_connect))
        val active = chats.activity
        val baseline = if (key == null) 0L else chats.current.latest
        val busy = running
        sending = true
        launch {
            try {
                val destination = key ?: run {
                    val result = api.post("/session/new", json("workspaceId" to project, "requestId" to newId()))
                    val created = ThreadKey(target, result.getString("sessionId"))
                    check(created.codex == workspaceAtTap?.codex) { "工作区服务已变化，请重新选择" }
                    if (!created.codex && teams[draftKey] == true && statuses[target]?.optBoolean("teamAvailable") == true) {
                        api.post("/session/team-mode",created.params().put("enabled",true))
                        teams[created.storage] = true
                    }
                    permissions[draftKey]?.let {
                        api.setPermission(created, it)
                        permissions[created.storage] = it
                    }
                    created
                }
                selectedModels[destination]?.join()
                settingPermission[destination]?.join()
                val live = if (busy && destination.codex) api.activity(destination, false) else active
                if (busy && destination.codex && (!live.running || active.turnId.isNotEmpty() && live.turnId != active.turnId)) {
                    chats.sync()
                    error("任务已切换，请核对当前对话再发送")
                }
                val send = PendingSend.create(destination, text, selectedModel, live, extra, steer)
                    .copy(after = baseline, clockOffset = api.clockOffset)
                saveLock.withLock {
                    if (clients[target] !== api || !enabled(target)) throw UserMessage(R.string.pilot_device_unavailable)
                    if (card == null) {
                        val consume = drafts[draftKey].orEmpty() == original
                        val tail = if (extra.isEmpty()) null else draftAttachments[draftKey].orEmpty().filterNot { it in extra }
                        if (consume) draftSaves.remove(draftKey)?.cancel()
                        try {
                            withContext(disk) { store.enqueue(send,draftKey,consume,tail) }
                        } catch (error: CancellationException) { throw error }
                        catch (error: Exception) {
                            if (consume && drafts[draftKey].orEmpty() == original)
                                saveDraft(draftKey,original,longDrafts[draftKey])
                            throw error
                        }
                        if (consume && drafts[draftKey].orEmpty() == original) {
                            drafts.remove(draftKey)
                            longDrafts.remove(draftKey)
                        }
                        if (tail != null) {
                            // The picker may have added more items while the transaction was in flight.
                            setAttachments(draftKey,draftAttachments[draftKey].orEmpty().filterNot { it in extra })
                        }
                    }
                    if (selectedModel != null) picks[destination.storage] = selectedModel
                    recordSubmission(send,workspaceAtTap,issued)
                    chats.submit(send,persisted = card == null)
                    if (route == Route.Home && draftId == draftKey) {
                        if (key == null) open(destination,text.take(45).ifBlank { words(R.string.pilot_new_chat) })
                        panel = Panel.None
                    }
                }
            } finally { sending = false }
        }
    }

    val suggestion: String get() {
        val state = chats.activity
        val last = chats.current.rows.lastOrNull()
        if (!options.enabled("prediction") || running || last == null || last.user || !draft.isBlank() ||
            state.predictionSeq != last.seq || (state.predictionId.isNotEmpty() && last.id.startsWith("codex-") &&
                state.predictionId != last.id) || chats.pending.values.any { it.key == selected }) return ""
        return state.prediction
    }

    fun stop() {
        val key = selected ?: return
        val visibleTurn = chats.activity.turnId
        launch {
            val api = client(key.device)
            val body = key.params()
            if (key.codex) {
                val check = api.activity(key, false)
                if (visibleTurn.isEmpty() || check.turnId != visibleTurn || !check.running) {
                    chats.sync()
                    error("任务已切换，请核对当前对话")
                }
                body.put("control", 1).put("expectedTurnId", visibleTurn)
            }
            api.post("/session/stop", body)
            chats.sync()
            refresh(key.device)
        }
    }

    fun saveWorkspace(id: String, value: String, name: String = "") = launch {
        val codex = drawerService ?: devices.find { it.id == id }?.codex ?: false
        val data = if (codex) json("service" to "codex", "name" to value.trim())
            else json("path" to value, "title" to name.ifBlank { value.substringAfterLast('/') })
        val result = client(id).post("/workspace/create", data)
        val key = result.obj("workspace").str("workspaceId")
        fetch(id)
        if (key.isNotEmpty()) newChat(id, key)
        panel = Panel.None
    }

    fun editProject(ws:Workspace, title:String?) = launch {
        val op=if (title==null) "delete" else "rename"
        client(ws.device).post("/workspace/$op",json("workspaceId" to ws.id,"title" to title))
        if (panel==Panel.Options && overrideWorkspace==ws) panel=Panel.None
        fetch(ws.device,true)
    }

    fun togglePin(row:Conversation) = mutate(row,if (row.pinned) "/workspace/unpin-session" else "/workspace/pin-session")

    private val changing = mutableStateMapOf<ThreadKey,String>()
    fun changing(key:ThreadKey) = changing.containsKey(key)

    suspend fun clearArchived(id:String) {
        val service=client(id)
        service.post("/workspace/clear-archived",json("confirm" to true,"requestId" to newId()))
        if (clients[id]!==service || !enabled(id)) return
        archives.remove(id)
        archiveRevision++
        fetch(id,true)
    }

    fun mutate(row: Conversation, path: String, vararg values: Pair<String, Any?>) = launch {
        val key = row.key
        if (changing.containsKey(key)) return@launch
        changing[key]=path
        try {
            val service=client(key.device)
            val body=key.params().copyWith(*values).put("requestId",newId())
            val result = service.post(path,body)
            if (service!==clients[key.device] || !enabled(key.device)) return@launch
            if (action?.key==key && panel in listOf(Panel.Rename,Panel.SessionActions)) panel=Panel.None
            if (path == "/workspace/archive-session" || path == "/workspace/unarchive-session") {
                archives[key.device] = archives[key.device].orEmpty().filterNot { it.key == key }
                archiveRevision++
            }
            if (path=="/session/rename" && selected==key) {
                title=body.str("title")
                options.set("lastTitle",title)
            }
            if (path == "/workspace/archive-session" && selected == key) home()
            if (path == "/session/fork" && result.str("sessionId").isNotBlank())
                open(ThreadKey(key.device,result.getString("sessionId")))
            fetch(key.device,true)
        } finally {
            changing.remove(key)
        }
    }

    fun forkAt(key: ThreadKey, seq: Long) {
        if (key != selected || seq < 0) return
        val identity = "${key.storage}/$seq"
        if (!forking.add(identity)) return
        launch {
            try {
                val result = client(key.device).post("/session/fork",key.params().copyWith(
                    "atSeq" to seq, "increaseTitle" to true, "requestId" to newId()))
                val child = ThreadKey(key.device,result.getString("sessionId"))
                refresh(key.device)
                if (selected == key && route == Route.Home) open(child,result.str("title",fallback=words(R.string.pilot_new_fork)))
            } finally { forking.remove(identity) }
        }
    }

    fun quote(text: String) {
        val quote = text.trim().lines().joinToString("\n") { "> $it" }
        write(listOf(draft.trimEnd(),quote).filter(String::isNotBlank).joinToString("\n\n") + "\n\n")
        focusDraft = draftId
    }

    fun favorite(message: Message,selection: String? = null,links: List<RemoteFile> = emptyList()) {
        val key = selected ?: return
        val id = if (selection == null) message.id else "${message.id}/selection-${selection.toByteArray().sha256()}"
        val before = favorites.find { it.key == key && it.id == id }
        if (before != null) {
            if (selection == null) removeFavorite(before)
            return
        }
        val entry = Favorite(key,id,conversation?.title ?: title,selection ?: message.text,
            System.currentTimeMillis(),message.user,message.id,seq=message.seq)
        if (!saving.add(entry.address)) return
        launch {
            try {
                val assets = mutableListOf<FavoriteAsset>()
                var unavailable = false
                for (link in links.distinctBy { it.identity }) {
                    if (link.key != key || link.path.startsWith("http",true)) continue
                    try {
                        val cached = fetchFile(link)
                        assets += withContext(disk) {
                            favoriteBackup.cache(cached,link.name,link.mime.ifBlank { mimeOf(link.name) })
                        }
                    } catch (e: CancellationException) { throw e }
                    catch (_: Exception) { unavailable = true }
                }
                if (unavailable && assets.isEmpty() && entry.text.isBlank()) error("附件无法读取，请重试")
                saveFavorite(entry.copy(assets=assets))
                if (unavailable) toast("已收藏正文，部分附件暂时无法保存")
            } finally { saving.remove(entry.address) }
        }
    }

    fun favoriteFile(source: RemoteFile, file: File) {
        val key = source.key
        val id = "file-${source.cacheKey}"
        val saved = favorites.firstOrNull { it.key == key && it.id == id }
        if (saved != null) {
            removeFavorite(saved)
            return
        }
        val caption = conversation?.takeIf { it.key == key }?.title ?: title
        val message = chats.current.rows.findLast {
            it.files.any { part -> part.str("path") == source.path } ||
                source.path.isNotEmpty() && it.text.contains(source.path) ||
                it.blocks.any { part -> RemoteFile.fromBlock(key,part).identity == source.identity }
        }
        if (!saving.add(id)) return
        launch {
            try {
                val asset = withContext(disk) { favoriteBackup.cache(file,source.name,source.mime.ifBlank { mimeOf(file.name) }) }
                saveFavorite(Favorite(key,id,caption,source.name,System.currentTimeMillis(),false,
                    message?.id.orEmpty(),kind=if (source.image) "image" else "file",assets=listOf(asset)))
            } finally { saving.remove(id) }
        }
    }

    fun importFavorites(uri: android.net.Uri) = launch {
        val known = favorites.mapTo(mutableSetOf()) { it.address }
        val imported = withContext(disk) {
            val items = getApplication<Application>().contentResolver.openInputStream(uri)?.use {
                favoriteBackup.read(it,known)
            } ?: error("无法读取备份")
            try {
                store.importFavorites(items)
                items
            } catch (e: Exception) {
                items.flatMap { it.assets }.distinctBy { it.relativePath }.forEach(favoriteBackup::remove)
                throw e
            }
        }
        val now = favorites.mapTo(mutableSetOf()) { it.address }
        favorites.addAll(0,imported.filterNot { it.address in now })
        toast(words(R.string.pilot_restored,imported.size))
    }

    fun exportFavorites(items: List<Favorite>,destination: android.net.Uri? = null) = launch {
        if (items.isEmpty()) return@launch
        val app = getApplication<Application>()
        val backup = withContext(disk) {
            val directory = File(app.cacheDir,"shared/bookmarks").apply { mkdirs() }
            val output = File(directory,"Pilot-${System.currentTimeMillis()}.zip")
            try {
                favoriteBackup.write(output,items)
                if (destination != null) {
                    app.contentResolver.openOutputStream(destination)?.use { dest ->
                        output.inputStream().use { it.copyTo(dest) }
                    } ?: error("无法保存备份")
                }
                output
            } catch (e: Exception) { output.delete(); throw e }
            finally { if (destination != null) output.delete() }
        }
        if (destination != null) toast(words(R.string.pilot_saved_backup))
        else app.viewer(backup,true)
    }

    fun saveFavorite(entry: Favorite) {
        favorites.removeAll { it.key == entry.key && it.id == entry.id }
        favorites.add(0,entry)
        scopeSave { store.put("favorite","${entry.key.storage}/${entry.id}",entry.saved().toString()) }
    }

    fun removeFavorite(entry: Favorite) {
        favorites.removeAll { it.key == entry.key && it.id == entry.id }
        val otherFiles = favorites.flatMap { it.assets }.mapTo(hashSetOf()) { it.relativePath }
        scopeSave {
            store.put("favorite",entry.address,"")
            for (item in entry.assets) if (item.relativePath !in otherFiles) favoriteBackup.remove(item)
        }
    }

    fun isAnswering(key:ThreadKey,rpcId:String)=answering["${key.storage}/$rpcId"]==true

    fun answer(card: Json, data: Json) {
        val key = selected ?: return
        val current=pendingCard ?: return
        val rpcId = card.str("rpcId")
        val operation = "${key.storage}/$rpcId"
        if (!foreground || answering[operation]==true || current.str("rpcId")!=rpcId ||
            !current.acceptsResponse(key,data)) return
        val approval=current.isToolRequest()
        answering[operation] = true
        launch {
            try {
                val value = data.copyWith("rpcId" to rpcId, "sessionId" to key.session)
                val receipt=client(key.device).post(if (approval) "/approval/respond" else "/question/respond", value)
                if(!receipt.optBoolean("accepted",true)) error("这张卡片已失效，请刷新任务")
                app.codeex.mobile.notify.Alerts.clearIfCurrent(getApplication(),key,rpcId)
                answered[key] = rpcId
                if (selected == key) {
                    chats.resolveCard(rpcId)
                    chats.sync()
                }
                refresh(key.device)
            } finally { answering.remove(operation) }
        }
    }
}
