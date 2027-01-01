package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.platform.*
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import kotlinx.coroutines.*

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.gestures.detectDragGesturesAfterLongPress
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.selected
import kotlin.math.roundToInt

internal val DrawerInset = 18.dp
internal fun drawerWidth(available: Dp) = minOf(available * .70f, 332.dp)

@Composable
internal fun DrawerOverlay(reveal: (() -> Float)? = null) {
    val options = P.options
    Scale(options.scale(if (options.contains("left")) "left" else "font")) {
        Sidebar(reveal = reveal)
    }
}

@OptIn(ExperimentalFoundationApi::class,ExperimentalLayoutApi::class)
@Composable
fun Sidebar(embedded:Boolean=false, reveal: (() -> Float)? = null) {
    val tr = LocalWords.current
    val p = P
    val c = C
    val shape = RoundedCornerShape(24.dp)
    val show = remember { Animatable(if (!embedded && reveal == null && p.options.enabled("motion")) 0f else 1f) }
    LaunchedEffect(Unit) { if (show.value < 1f) show.animateTo(1f, tween(210)) }
    val list = rememberLazyListState()
    val codex = p.drawerService ?: p.codex
    val devices = p.devices.filter { p.enabled(it.id) }.mapNotNull { device ->
        (p.catalogs[device.id] ?: Catalog()).forService(codex,device.codex)?.let { device to it }
    }
    val host = if (codex) {
        p.drawerDevice.takeIf { id -> devices.any { it.first.id == id } }
            ?: p.owner.takeIf { id -> devices.any { it.first.id == id } }
            ?: devices.firstOrNull()?.first?.id.orEmpty()
    } else ""
    val visible = devices.filter { host.isEmpty() || it.first.id == host }
    var expanded by remember(codex,host) { mutableStateOf(false) }
    val all = visible.flatMap { it.second.sessions }
    val mode = DrawerMode.from(p.options.text("groupMode"))
    val flat = mode == DrawerMode.Sessions
    val byTime = p.options.enabled("orderRecent")
    val picks = remember(codex,host) { PickRows() }
    val search=remember(codex,host) { DrawerSearch() }
    var filter by remember { mutableStateOf(false) }
    var tools by remember { mutableStateOf(false) }
    val expandedProjects = remember { mutableStateMapOf<String, Boolean>() }
    fun projectOpen(slot: String) = picks.enabled || (expandedProjects[slot] ?: p.options.enabled("open/$slot"))
    val fullProjects = remember { mutableStateMapOf<String, Boolean>() }
    var now by remember { mutableLongStateOf(System.currentTimeMillis()) }
    val recent = if (picks.enabled) emptyList() else recent(all, expanded, now)
    val canExpand = expanded || recent(all, true, now).size > recent.size
    LaunchedEffect(Unit) { while (true) { delay(60_000); now = System.currentTimeMillis() } }
    var choose by remember { mutableStateOf(false) }
    val collapsed = remember { mutableStateMapOf<String,Boolean>() }
    LaunchedEffect(mode,host,codex,picks.enabled) { list.scrollToItem(0) }
    androidx.activity.compose.BackHandler(choose || filter || tools || picks.enabled || search.editing) {
        when {
            choose -> choose = false
            filter -> filter = false
            tools -> tools = false
            search.editing -> search.close()
            else -> picks.clear()
        }
    }
    @Composable fun actions() {
        if (flat) Action(R.drawable.ic_newchatoutline16,tr(R.string.ui_misc_share_tab_new),16,box=27) {
            val firstHost = visible.firstOrNull()
            if (firstHost == null) p.show(Route.Pair)
            else p.newChat(firstHost.first.id,firstHost.second.workspaces.firstOrNull()?.id.orEmpty())
        }
        Action(R.drawable.ic_searchoutline14, tr(R.string.ui_browser_selection_search), 16, box = 27) {
            picks.clear();search.editing=true
        }
        Action(R.drawable.ic_slidersoutline16, tr(R.string.extra_group_by), 16, box = 28) {
            choose=false; tools=false; filter=true
        }
    }
    val dim=if(embedded) Modifier else Modifier.drawBehind {
        drawRect(Color(0x40223752), alpha = reveal?.invoke() ?: show.value)
    }.flatTap {p.panel=Panel.None}
    Box(Modifier.fillMaxSize().then(dim)) {
        BoxWithConstraints(Modifier.fillMaxHeight().pilotInsets(false).padding(start=DrawerInset,end=if(embedded) 18.dp else 0.dp,
            top=if(embedded) 18.dp else 6.dp,bottom=18.dp)) {
            val width = if(embedded) maxWidth else drawerWidth(maxWidth + DrawerInset)
            Box(Modifier.width(width).fillMaxHeight().graphicsLayer {
                translationX = (size.width + DrawerInset.toPx()) * ((reveal?.invoke() ?: show.value) - 1f)
            }
                .shadow(11.dp, shape, ambientColor = c.shadow, spotColor = c.shadow)
                .background(if(embedded) {if(c.dark)c.sidebar else Color(0xfff8fbfe)}
                    else if (c.dark) Color(0xe3232732) else Color(0xe8e4edf4))
                .border(.7.dp, c.border, shape).flatTap {}.pointerInput(embedded) {
                    var offset = 0f
                    detectHorizontalDragGestures(onDragStart = { offset = 0f },
                        onHorizontalDrag = { _, dx -> offset += dx },
                        onDragEnd = { if (offset < -44.dp.toPx()) {
                            if(embedded) p.tabletSidebar=false else p.panel=Panel.None
                        } })
                }) {
                Column(if(search.editing) Modifier.imePadding() else Modifier) {
                    if(search.editing) SearchHeader(search)
                    else Row(Modifier.fillMaxWidth().height(64.dp).padding(start = 12.dp, end = 8.dp),
                        verticalAlignment = Alignment.CenterVertically) {
                        Row(Modifier.widthIn(max = 164.dp).weight(1f, false)
                            .background(if (c.dark) Color(0x570a111f) else Color(0x296780a6), RoundedCornerShape(13.dp))
                            .padding(horizontal = 2.dp)) {
                            listOf(false, true).forEach { value ->
                                val label = if (value) "Codex" else "DeepSeek"
                                val active = codex == value
                                val tab = RoundedCornerShape(10.dp)
                                Box(Modifier.weight(1f).height(44.dp).semantics { selected = active }
                                    .combinedClickable(onClick = {
                                        if (active && codex && devices.size > 1) choose = true else {
                                            p.drawerService = value
                                            choose = false
                                        }
                                    }, onLongClick = { if (active && codex && devices.size > 1) choose = true }).padding(1.dp, 4.dp),
                                    contentAlignment = Alignment.Center) {
                                    Row(Modifier.fillMaxSize().then(if (active) Modifier.shadow(2.dp, tab)
                                        .background(c.card.copy(alpha = .90f)) else Modifier),
                                        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically) {
                                        Label(label, 13, c.text, if (active) FontWeight.SemiBold else FontWeight.Medium, lines = 1)
                                        if (active && codex && devices.size > 1) Glyph(R.drawable.ic_chevrondownoutline14, 10)
                                    }
                                }
                            }
                        }
                        if (!flat) {
                            Spacer(Modifier.width(20.dp))
                            actions()
                        }
                    }
                    if (flat && !search.editing) Row(Modifier.fillMaxWidth().height(31.dp).padding(end=8.dp),
                        horizontalArrangement=Arrangement.End,verticalAlignment=Alignment.CenterVertically) { actions() }
                    if (search.active) BodySearch(search,devices.flatMap { it.second.sessions })
                    else LazyColumn(Modifier.weight(1f).padding(horizontal = 10.dp), state = list,
                        contentPadding = PaddingValues(bottom = 66.dp)) {
                        if (visible.isEmpty()) item {
                            Box(Modifier.fillMaxWidth().padding(vertical = 30.dp), contentAlignment = Alignment.Center) {
                                TextButton(onClick = { p.show(Route.Pair) }) { Text(if (codex) tr(R.string.ui_onboarding_setup_install_title) else tr(R.string.ui_onboarding_setup_open_title)) }
                            }
                        }
                        if (recent.isNotEmpty()) {
                            item {
                                Row(Modifier.fillMaxWidth().padding(horizontal = 2.dp).height(32.dp), verticalAlignment = Alignment.CenterVertically) {
                                    Label(tr(R.string.pilot_recent), 14, c.text, FontWeight.SemiBold, Modifier.weight(1f))
                                    if (canExpand) Label(if (expanded) tr(R.string.ui_browser_devtools_panel_collapse) else tr(R.string.pilot_expand_all), 12, c.accent, FontWeight.Medium,
                                        Modifier.flatTap { expanded = !expanded }.padding(vertical = 6.dp))
                                }
                            }
                        }
                        items(recent, key = { "recent-${it.key.storage}" }) { SideConversation(it, true) }
                        for ((current,catalog) in visible) {
                            item("host-${current.id}") {
                                if (codex) WorkspaceHeader(current,collapsed[current.id]==true) {
                                    collapsed[current.id]=collapsed[current.id]!=true
                                } else HostDivider(current,false)
                            }
                            if (codex && collapsed[current.id]==true) continue
                            if (flat) {
                                val rows = catalog.sessions.filterNot { it.archived }.sortedWith(
                                    compareByDescending<Conversation> { it.pinned }.thenByDescending { it.updated })
                                val slot = "flat/${current.id}"
                                val full = fullProjects[slot] == true
                                items(if (full) rows else rows.take(5),key = { "flat-${it.key.storage}" }) { SideConversation(it,true) }
                                if (rows.size > 5) item(slot) {
                                    Row(Modifier.fillMaxWidth().height(34.dp).flatTap { fullProjects[slot] = !full },
                                        horizontalArrangement=Arrangement.Center, verticalAlignment=Alignment.CenterVertically) {
                                        Label(if (full) tr(R.string.ui_browser_devtools_panel_collapse) else tr(R.string.pilot_expand_all),12,c.sub)
                                    }
                                }
                                continue
                            }
                            val order = LocalOrder.read(p.options.text("order/${current.id}"))
                            val grouped = catalog.groups(mode,byTime,order)
                            for (group in grouped) {
                                if (group.parents.any { !projectOpen("${current.id}/$it") }) continue
                                val project = group.project
                                val slot = "${current.id}/${project.id}"
                                val sub = group.sessions
                                val open = projectOpen(slot)
                                val indent = (group.parents.size.coerceAtMost(5)*12).dp
                                item("project-$slot") {
                                    val enabled = picks.sessions.isEmpty()
                                    val pinned=project.id in order.pins
                                    val sorted=grouped.filter { it.parents==group.parents && (it.project.id in order.pins)==pinned }
                                        .map { it.project.id }
                                    Row(Modifier.fillMaxWidth().height(42.dp).padding(start=indent).alpha(if (enabled) 1f else .45f)
                                        .combinedClickable(enabled=enabled,onClick = {
                                            if (picks.enabled) picks.toggle(project)
                                            else { expandedProjects[slot] = !open; p.options.set("open/$slot",!open) }
                                        },onLongClick = if (byTime || picks.enabled) ({
                                            if (picks.enabled) picks.toggle(project)
                                            else { p.overrideWorkspace=project; p.panel = Panel.Options }
                                        }) else null)
                                        .drawerDrag(enabled && !picks.enabled && !byTime,project.id,sorted,
                                            { to -> p.options.set("order/${current.id}",order.move(null,sorted,project.id,to).encoded()) },
                                            { p.overrideWorkspace=project;p.panel=Panel.Options })
                                        .padding(horizontal=6.dp),verticalAlignment = Alignment.CenterVertically) {
                                        if (picks.enabled) { Tick(slot in picks.projects); Spacer(Modifier.width(7.dp)) }
                                        Glyph(if (pinned) R.drawable.ic_pinfill16 else if (open) R.drawable.ic_folderoutline18 else R.drawable.ic_folderclose16,16,if (pinned) c.accent else c.muted)
                                        Spacer(Modifier.width(5.dp))
                                        val tag = p.options.text("tag-project-$slot")
                                        Label(project.title,14,c.text,FontWeight.SemiBold,Modifier.weight(1f),1)
                                        if (tag.isNotBlank()) Label(tag,10,c.accent,modifier=Modifier.widthIn(max=60.dp),lines=1)
                                        if (sub.any { it.running || it.unread }) Box(Modifier.size(7.dp).background(c.success,CircleShape))
                                        if (!picks.enabled) {
                                            if(open) ProjectMore(project,order)
                                            Action(R.drawable.ic_newchatoutline16,tr(R.string.ui_misc_share_tab_new),15,c.sub,if(open) 20 else 31) {
                                                p.newChat(current.id,project.id)
                                            }
                                            if(open) Label(tr(R.string.extra_drawer_new_chat),12,c.sub,modifier=Modifier.flatTap { p.newChat(current.id,project.id) },lines=1)
                                        }
                                    }
                                }
                                if (open) {
                                    val full = fullProjects[slot] == true || picks.enabled
                                    items(if (full) sub else sub.take(5), key = { "$slot-${it.key.storage}" }) {
                                        Box(Modifier.padding(start=indent)) { SideConversation(it,false,picks,
                                            if(byTime) emptyList() else sub.filter { sibling -> sibling.pinned==it.pinned }.map { peer -> peer.key.session }) }
                                    }
                                    if (!picks.enabled && sub.size > 5) item("expand-$slot") {
                                        Row(Modifier.fillMaxWidth().height(34.dp).flatTap { fullProjects[slot] = !full },
                                            horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically) {
                                            Label(if (full) tr(R.string.ui_browser_devtools_panel_collapse) else tr(R.string.pilot_expand_all), 12, c.sub)
                                        }
                                    }
                                }
                            }
                        }
                    }
                    if(embedded) Line()
                    if (!search.editing || !WindowInsets.isImeVisible) {
                        Row(Modifier.fillMaxWidth().background(if (c.dark) Color(0xb323252b) else Color(0xb8fcfdff))
                            .navigationBarsPadding().padding(start = 14.dp, end = 6.dp, top = 4.dp, bottom = 8.dp)
                            .heightIn(min = 44.dp), verticalAlignment = Alignment.CenterVertically) {
                            val connectionHost = devices.firstOrNull { it.first.id==host }?.first
                            if (codex && connectionHost!=null) LinkSummary(connectionHost) {tools=!tools}
                            else Row(Modifier.weight(1f).flatTap {tools=!tools},verticalAlignment=Alignment.CenterVertically) {
                                if(p.options.text("brandLogo").isNotBlank()) {
                                    BrandMark(26)
                                    Spacer(Modifier.width(7.dp))
                                }
                                Label(p.options.text("brandName").ifBlank {"Pilot"},18,c.text,FontWeight.SemiBold,lines=1)
                            }
                            Action(if (c.dark) R.drawable.ic_sunoutline16 else R.drawable.ic_moonoutline16,
                                tr(R.string.pilot_theme_toggle), 18, c.accent, 44) { p.options.set("theme", if (c.dark) "light" else "dark") }
                            Action(R.drawable.ic_settingsoutline16, tr(R.string.ui_settings_title), 19, c.accent, 40) { p.show(Route.Settings) }
                        }
                    }
                    if (picks.enabled) PickBar(picks)
                }
                if (filter) DrawerOptions(mode,picks) { filter = false }
                if (tools) {
                    Box(Modifier.fillMaxSize().flatTap { tools = false })
                    Column(Modifier.align(Alignment.BottomStart).padding(start=12.dp,bottom=82.dp).width(190.dp)
                        .shadow(5.dp,RoundedCornerShape(14.dp)).background(c.menu).padding(5.dp)) {
                        RowItem(tr(R.string.extra_favorites_title),icon=R.drawable.ic_bookmarkoutline16) { p.show(Route.Bookmarks) }
                        RowItem(tr(R.string.ui_drawer_view_archived),icon=R.drawable.ic_archiveoutline16) {
                            p.target=host; p.drawerService=codex; p.picker="archive"; p.show(Route.Search)
                        }
                        RowItem(tr(R.string.ui_drawer_logo_stats),icon=R.drawable.ic_statsoutline16) {
                            p.target=host.ifEmpty { visible.firstOrNull()?.first?.id.orEmpty() }; p.show(Route.Statistics)
                        }
                        RowItem(tr(R.string.extra_web_browser),icon=R.drawable.ic_globeoutline18) {p.browse()}
                    }
                }
                if (choose) {
                    Box(Modifier.fillMaxSize().flatTap { choose=false })
                    Column(Modifier.padding(top = 64.dp, start = 9.dp, end = 9.dp)
                        .shadow(6.dp, RoundedCornerShape(16.dp)).background(c.menu).padding(6.dp)) {
                        devices.forEach { (computer,_) ->
                            RowItem(computer.name, trailing = {
                                if (computer.id == host) Glyph(R.drawable.ic_checkoutline16, 16, c.accent)
                            }) { p.drawerDevice = computer.id; choose = false }
                        }
                        RowItem(tr(R.string.pilot_add_device), color = c.accent) { p.show(Route.Pair) }
                    }
                }
            }
        }
    }
    if(search.choosing) ScopePicker(search,devices)
}

@Composable
private fun HostDivider(host: Device, codex: Boolean) {
    val tr = LocalWords.current
    val p = P
    val conn = p.connections[host.id]
    val tint = if (conn == null) C.muted else C.success
    Line(color = C.divider.copy(alpha = .62f))
    Row(Modifier.fillMaxWidth().heightIn(min = 46.dp).padding(top = 7.dp).padding(start = 7.dp, end = 2.dp).flatTap {
        p.target = host.id
        p.show(Route.Network)
    }, verticalAlignment = Alignment.CenterVertically) {
        val icon = when (host.credentials.str("hostPlatform")) {
            "linux" -> R.drawable.ic_linux16
            "darwin" -> R.drawable.ic_apple16
            else -> R.drawable.ic_windows16
        }
        Glyph(icon, 13)
        Column(Modifier.weight(1f).padding(start = 6.dp)) {
            Label(host.name, 14, weight = FontWeight.SemiBold, lines = 1)
            Label(conn?.route?.label ?: if (p.errors[host.id] != null) tr(R.string.ui_devices_state_offline) else tr(R.string.ui_devices_network_cloudflare_connecting), 11, C.sub, lines = 1)
        }
        if (conn != null) Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Label("${conn.latencyMs} ms", 9)
            Row(horizontalArrangement = Arrangement.spacedBy(1.dp)) {
                repeat(12) { Box(Modifier.size(1.5.dp, 3.dp).background(tint)) }
            }
        }
        Spacer(Modifier.width(6.dp))
        Action(R.drawable.ic_projectaddoutline16, tr(R.string.ui_dir_add), 17, box = 31) {
            p.target = host.id
            p.drawerService = codex
            p.panel = if (codex) Panel.CreateWorkspace else Panel.PickDirectory
        }
    }
    Line(color = C.divider.copy(alpha = .62f))
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
internal fun SideConversation(row: Conversation, recent: Boolean,picks: PickRows? = null, siblings: List<String> = emptyList()) {
    val p = P
    val selected = row.key == p.selected
    val c = C
    val choosing = picks?.enabled == true
    val enabled = !choosing || picks?.projects?.isEmpty() == true
    val tag = p.options.text("tag-session-${row.key.storage}")
    val canDrag = enabled && !choosing && siblings.isNotEmpty()
    val tr=LocalWords.current
    fun actions() { p.action = row; p.panel = Panel.SessionActions }
    Row(Modifier.fillMaxWidth().heightIn(min = if (recent) 38.dp else 33.dp)
        .alpha(if (enabled) 1f else .45f).clip(RoundedCornerShape(7.dp))
        .background(if (selected) c.soft else Color.Transparent)
        .combinedClickable(enabled = enabled,onClick = {
            if (choosing) picks?.toggle(row) else p.openFromList(row.key,row.title)
        },onLongClick = if (canDrag) null else ({
            if (choosing) picks?.toggle(row) else actions()
        }))
        .drawerDrag(canDrag,row.key.session,siblings,{to ->
            val slot="order/${row.key.device}"
            val order=LocalOrder.read(p.options.text(slot))
            p.options.set(slot,order.move(row.workspace,siblings,row.key.session,to).encoded())
        },::actions)
        .padding(end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.width(28.dp), contentAlignment = Alignment.Center) {
            when {
                choosing -> Tick(picks?.sessions?.containsKey(row.key) == true)
                row.waiting.isNotEmpty() -> Glyph(R.drawable.ic_stateattentionfill16, 14, Color(0xffd39021))
                row.running -> CircularProgressIndicator(Modifier.size(10.dp), strokeWidth = 1.5.dp)
                row.unread -> Box(Modifier.size(7.dp).background(c.success, CircleShape))
                row.pinned -> Glyph(R.drawable.ic_pinfill16, 12)
            }
        }
        Column(Modifier.weight(1f)) {
            Label(row.title, 12.5, c.text, FontWeight.SemiBold, lines = 1, height = 17)
            if (recent) Label(if (p.devices.size > 1) p.detail(row) else p.project(row), 10, c.sub, lines = 1, height = 14)
        }
        if (tag.isNotBlank()) Label(tag,10,c.accent,modifier=Modifier.widthIn(max=54.dp).padding(end=5.dp),lines=1)
        if(selected && !recent && !choosing) {
            SessionMore(row)
            Action(if(row.pinned) R.drawable.ic_pinfill16 else R.drawable.ic_pinoutline16,
                tr(if(row.pinned) R.string.extra_session_unpin else R.string.extra_session_pin),14,c.sub,23) {
                p.togglePin(row)
            }
        } else RelativeTime(row, 10, true)
    }
}

@Composable
fun HistorySearch() {
    val tr=LocalWords.current
    val p=P
    val hosts=p.devices.filter { p.enabled(it.id) && (p.target.isBlank() || p.target==it.id) }.map { it.id }
    val codex=p.drawerService
    var text by remember { mutableStateOf("") }
    var loading by remember { mutableStateOf(true) }
    var clearing by remember { mutableStateOf(false) }
    var confirm by remember { mutableStateOf("") }
    var failures by remember { mutableStateOf(emptyList<String>()) }
    var reload by remember { mutableIntStateOf(0) }
    LaunchedEffect(hosts,p.archiveRevision,reload) {
        loading=true
        failures=hosts.map { id -> async {
            try { p.loadArchived(id);null }
            catch(e:CancellationException) { throw e }
            catch(e:Exception) { p.hostName(id)+" · "+p.message(e) }
        } }.awaitAll().filterNotNull()
        loading=false
    }
    val rows=hosts.flatMap { p.archives[it].orEmpty() }.filter {
        it.archived && (codex==null || it.inService(codex))
    }
    val query=text.trim()
    val keys=rows.map { it.key }
    var hits by remember(query,keys) { mutableStateOf(emptyMap<ThreadKey,MessageMatch>()) }
    LaunchedEffect(query,keys) {
        if(query.isBlank()) return@LaunchedEffect
        delay(180)
        hits=withContext(Dispatchers.IO) { p.store.search(keys,query) }
    }
    Column(Modifier.fillMaxSize().background(C.background).pilotInsets().imePadding()) {
        Top(tr(R.string.ui_drawer_view_archived),trailing={
            Action(R.drawable.ic_reloadoutline16,tr(R.string.ui_common_refresh),18,C.accent) {
                if(!loading && !clearing) reload++
            }
        },back={p.picker="";p.back()})
        Entry(text,tr(R.string.extra_drawer_search),Modifier.padding(14.dp).fillMaxWidth(),true) { text=it }
        if(loading || clearing) LinearProgressIndicator(Modifier.fillMaxWidth())
        for(failure in failures) RowItem(failure,tr(R.string.ui_common_retry)) { reload++ }
        val filtered=rows.filter { it.title.contains(query,true) || p.detail(it).contains(query,true) ||
            p.options.text("tag-session-${it.key.storage}").contains(query,true) ||
            p.options.text("tag-project-${it.key.device}/${it.workspace}").contains(query,true) || it.key in hits }
        LazyColumn(Modifier.padding(horizontal=16.dp)) {
            if(filtered.isEmpty() && !loading && failures.isEmpty()) item {
                SectionTitle(tr(if(rows.isEmpty()) R.string.extra_archive_empty else R.string.extra_drawer_none))
            }
            for ((owner,group) in filtered.groupBy { it.key.device }) {
                item("host-$owner") {
                    Row(Modifier.fillMaxWidth().padding(top=8.dp),verticalAlignment=Alignment.CenterVertically) {
                        Label(p.hostName(owner),14,C.sub,FontWeight.SemiBold,Modifier.weight(1f))
                        if (query.isEmpty() && !loading && !clearing && failures.isEmpty() &&
                            group.all { !it.key.codex } && group.size==p.archives[owner]?.size)
                            Action(R.drawable.ic_trashoutline16,tr(R.string.extra_archive_clear),16,C.warn) {confirm=owner}
                    }
                }
                items(group.sortedWith(recentOrder),key={it.key.storage}) { row ->
                    val hit=hits[row.key]
                    Row(Modifier.fillMaxWidth().background(C.card,RoundedCornerShape(12.dp))
                        .clickable { p.openFromList(row.key,row.title,hit?.id) }.padding(12.dp),
                        verticalAlignment=Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Label(row.title,15,weight=FontWeight.Medium,lines=2)
                            Label(hit?.snippet ?: p.detail(row),12,C.sub,lines=2)
                        }
                        if(p.changing(row.key)) CircularProgressIndicator(Modifier.size(18.dp),strokeWidth=2.dp)
                        else Action(R.drawable.ic_unarchiveoutline16,tr(R.string.ui_drawer_action_unarchive),19,C.accent) {
                            p.mutate(row,"/workspace/unarchive-session")
                        }
                    }
                    Spacer(Modifier.height(7.dp))
                }
            }
        }
    }
    if(confirm.isNotBlank()) {
        val owner=confirm
        Confirm(tr(R.string.extra_archive_clear_title),p.hostName(owner)+"\n"+tr(R.string.extra_archive_clear_message),
            tr(R.string.ui_drawer_archived_clearconfirm),{confirm=""}) {
            confirm=""
            if (owner in hosts && !clearing) {
                clearing=true
                p.launch { try {p.clearArchived(owner)} finally {clearing=false} }
            }
        }
    }
}
