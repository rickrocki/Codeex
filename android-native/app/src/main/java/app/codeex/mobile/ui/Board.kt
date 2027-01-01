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

import androidx.compose.animation.core.*
import androidx.compose.ui.layout.layout
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics

@Composable
fun PilotApp() {
    val p = P
    val c = C
    LaunchedEffect(p.migrationIssue) { if (p.migrationIssue.isNotEmpty()) p.toast(p.migrationIssue) }
    Box(Modifier.fillMaxSize().background(c.background)) {
        if (!p.ready) return@Box
        if ((p.needsSetup && p.route == Route.Home) || p.route == Route.Pair) Onboarding()
        else {
            when (p.route) {
                Route.Home -> AdaptiveHome()
                Route.Settings -> Scale(p.options.scale("font")) { Settings() }
                Route.Devices, Route.Network, Route.Personal, Route.Language, Route.Alerts,
                Route.Plugins, Route.Cleanup -> SettingsDetail()
                Route.Transfer -> Transfers()
                Route.Migration -> Migrate()
                Route.Search -> HistorySearch()
                Route.Bookmarks -> FavoritesPage()
                Route.Files, Route.Git, Route.Statistics, Route.Diagnostics -> WorkspaceTools()
                Route.Browser -> Browser()
                Route.Pair -> Unit
            }
            if (p.panel != Panel.None && p.panel != Panel.Drawer) Overlay()
            if (p.panel == Panel.Drawer && (p.route!=Route.Home || pilotWindowWidth()<600))
                Scale(p.options.scale(if (p.options.contains("left")) "left" else "font")) { Sidebar() }
        }
        if (!p.needsSetup && p.route != Route.Pair) p.incoming?.let { IncomingShareSheet(it) }
        if (!p.needsSetup && p.route != Route.Pair) NotificationGuide()
    }
}

@Composable
internal fun Home() {
    val p = P
    val tablet=LocalWideHome.current
    val board = p.selected == null && !p.draftMode
    val image=if(!board) brandBitmap("backgroundFile") else null
    val full=p.options.text("backgroundScope")=="page"
    val welcome=tablet && board && !p.tabletBoard
    val blur = if(tablet) 0.dp else when (p.panel) {
        Panel.Drawer, Panel.More, Panel.Outline -> 10.dp
        else -> 0.dp
    }
    val swipeEnabled = p.options.enabled("swipe") && !tablet
    Box(Modifier.fillMaxSize().then(if (blur > 0.dp) Modifier.blur(blur) else Modifier)) {
        BoardSwipe(board,swipeEnabled,preview = {
            BoardLight()
            Column(Modifier.fillMaxSize().pilotInsets().imePadding()) {
                Header(true)
                Box(Modifier.weight(1f)) { Board(preview=true) }
                ProjectSelectors()
                Spacer(Modifier.height(136.dp))
            }
        }) {
            if (board && !welcome && p.rows.isNotEmpty()) BoardLight()
            if(full && image!=null) Wallpaper(Modifier.matchParentSize(),image)
            Column(Modifier.fillMaxSize()
                .pilotInsets().padding(top=if(tablet) 12.dp else 0.dp).imePadding(),
                horizontalAlignment = Alignment.CenterHorizontally) {
                if (board && !welcome) BoardHeader() else Header(board)
                Box(Modifier.widthIn(max = if(tablet) Dp.Infinity else 900.dp).fillMaxWidth().weight(1f)) {
                    if(!full && image!=null) Wallpaper(Modifier.matchParentSize(),image)
                    if(welcome) WideWelcome() else if (board) Board() else ConversationPage()
                    val token = p.draftToken
                    if (p.panel == Panel.None && p.pendingCard == null && token != null &&
                        token.draft == p.draftId && token.source == p.composerText) {
                        DraftCompletions(token,Modifier.align(Alignment.BottomCenter))
                    }
                }
                CompositionLocalProvider(LocalChatImage provides image) { Composer() }
            }
        }
    }
}

@Composable
private fun Header(board: Boolean) {
    val tr = LocalWords.current
    val p = P
    val manager = LocalFocusManager.current
    val tablet=LocalWideHome.current
    val alpha = if (!tablet && board && p.rows.isNotEmpty()) .20f else 1f
    Box(Modifier.fillMaxWidth().height(44.dp).padding(horizontal = 14.dp).alpha(alpha),
        contentAlignment = Alignment.Center) {
        val menu=if(!tablet) R.drawable.ic_menuoutline18 else if(p.tabletSidebar) R.drawable.ic_sidebarhideoutline18
            else R.drawable.ic_sidebarshowoutline18
        val caption=when {
            !tablet -> R.string.ui_drawer_sidebar_open
            p.tabletSidebar -> R.string.extra_tablet_hide
            else -> R.string.extra_tablet_show
        }
        Action(menu,tr(caption),20,C.text,modifier = Modifier.align(Alignment.CenterStart)) {
            manager.clearFocus()
            if(tablet) p.tabletSidebar=!p.tabletSidebar else p.panel=Panel.Drawer
        }
        if (board && (!tablet || p.tabletBoard)) {
            Label("Pilot", 14, C.text, FontWeight.Medium)
            Action(R.drawable.ic_searchoutline14, tr(R.string.ui_chat_tool_title_sessionsearch), 20, modifier = Modifier.align(Alignment.CenterEnd)) {
                manager.clearFocus()
                p.query = if (p.query == null) "" else null
            }
        } else if (!board) {
            Row(Modifier.padding(horizontal = 58.dp).height(44.dp).flatTap {
                if (p.selected != null) { manager.clearFocus(); p.panel = Panel.Outline }
            }, verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center) {
                Label(p.conversation?.title ?: p.title, 16, C.text, FontWeight.SemiBold, Modifier.weight(1f, false), 1)
                if (p.selected != null) {
                    Spacer(Modifier.width(5.dp))
                    Glyph(R.drawable.ic_chevrondownoutline14, 13)
                }
            }
            Action(R.drawable.ic_ellipsisoutline16, tr(R.string.ui_edgerail_more), 18, C.text, modifier = Modifier.align(Alignment.CenterEnd)) {
                manager.clearFocus()
                p.panel = Panel.More
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun Board(preview:Boolean=false) {
    val tr = LocalWords.current
    val p = P
    var expanded by remember { mutableStateOf(false) }
    val query = p.query
    val active = query != null
    var refreshing by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    val list = rememberLazyListState()
    val clippedRow = remember(list) {
        derivedStateOf {
            val info = list.layoutInfo
            info.visibleItemsInfo.lastOrNull()?.takeIf {
                it.size <= info.viewportSize.height && it.offset + it.size > info.viewportEndOffset
            }?.key
        }
    }
    val rows = boardSessions(p.rows,p.boardJobs)
    val group = BoardRows.group(rows.filter { query.isNullOrBlank() || it.title.contains(query.trim(),true) ||
        p.boardDescription(it).contains(query.trim(),true) })
    val all = if (expanded || active) group.recent else group.recent.take(group.collapsedLimit)
    val canExpand = !active && group.recent.size > group.collapsedLimit
    val arrival = p.boardArrival.takeUnless { preview }
    val manager = LocalFocusManager.current
    val motion = p.options.enabled("motion") && !preview
    val search = boardTransition(active)
    var listBottom by remember { mutableFloatStateOf(0f) }
    LaunchedEffect(active) { list.scrollToItem(0) }
    LaunchedEffect(list.isScrollInProgress) { if (list.isScrollInProgress && !preview) manager.clearFocus() }
    LaunchedEffect(arrival) {
        val index=group.working.indexOfFirst { it.boardId==arrival }
        if (arrival != null && index>=0) {
            manager.clearFocus()
            withFrameNanos { }
            if (index > 0) list.scrollToItem(index+1,-(list.layoutInfo.viewportSize.height*.68f).toInt())
        }
    }
    val entrance = remember { Animatable(if (motion) 0f else 1f) }
    LaunchedEffect(Unit) { entrance.animateTo(1f, tween(285, easing = LinearOutSlowInEasing)) }
    Column(Modifier.fillMaxSize().graphicsLayer {
        alpha = entrance.value
        translationY = (1f - entrance.value) * 8.dp.toPx() + ((if (active) 1f else 0f)-search.value)*36.dp.toPx()
    }) {
        PullToRefreshBox(refreshing, {
            if (!refreshing && !preview) {
                refreshing = true
                scope.launch {
                    try { if (p.refreshBoard()) p.toast(tr(R.string.pilot_synced)) }
                    finally { refreshing = false }
                }
            }
        }, Modifier.fillMaxSize().onGloballyPositioned { listBottom=it.positionInRoot().y+it.size.height }) {
            LazyColumn(Modifier.fillMaxSize(), list, contentPadding = PaddingValues(start = 14.dp, end = 14.dp, bottom = 6.dp)) {
                if (active) item { Spacer(Modifier.height(10.dp)) } else if (rows.isNotEmpty()) item {
                    Label(tr(R.string.pilot_board), 24, C.text, FontWeight.Bold, Modifier.padding(start = 4.dp, top = 4.dp, bottom = 10.dp), height = 32)
                }
                items(group.working, key = { it.boardId.ifBlank { it.key.storage } }) { row ->
                    if (motion && row.boardId.isNotBlank()) {
                        ArrivalCell(arrival==row.boardId,listBottom) { BoardRow(row,false) }
                    } else BoardRow(row,false)
                }
                if (group.unread.isNotEmpty()) {
                    item("unread") {
                        Row(Modifier.fillMaxWidth().padding(horizontal = 4.dp).heightIn(min = if(active) 36.dp else 44.dp),
                            verticalAlignment = Alignment.CenterVertically) {
                            Label(tr(R.string.pilot_unread), 16, C.text, FontWeight.Bold, Modifier.weight(1f), height = 22)
                            if (!active) {
                                Label(tr(R.string.pilot_read_all), 13, C.accent, FontWeight.Medium,
                                    Modifier.flatTap { group.unread.forEach { p.markRead(it.key) } }.padding(vertical = 12.dp))
                            }
                        }
                    }
                    sessionRows(group.unread, clippedRow)
                }
                if (all.isNotEmpty()) {
                    item("recent") {
                        Row(Modifier.fillMaxWidth().padding(horizontal = 4.dp).heightIn(min = if(canExpand) 44.dp else 36.dp),
                            verticalAlignment = Alignment.CenterVertically) {
                            Label(tr(R.string.pilot_recent), 16, C.text, FontWeight.Bold, Modifier.weight(1f), height = 22)
                            if (canExpand) {
                                Label(if (expanded) tr(R.string.ui_browser_devtools_panel_collapse) else tr(R.string.pilot_expand_all), 13, C.accent, FontWeight.Medium,
                                    Modifier.flatTap { expanded = !expanded }.padding(vertical = 12.dp))
                            }
                        }
                    }
                    sessionRows(all, clippedRow)
                } else if (group.working.isEmpty() && group.unread.isEmpty()) {
                    item {
                        Column(Modifier.fillParentMaxSize(), horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.Center) {
                            if (active) Label(tr(R.string.ui_localagentchat_drawer_nomatchingchats), 14, C.muted)
                            else if (p.devices.isEmpty()) {
                                Image(painterResource(R.drawable.ic_launcher_foreground), "Pilot", Modifier.size(88.dp))
                                Label(tr(R.string.pilot_connect), 17, C.accent, FontWeight.SemiBold, Modifier.flatTap { p.show(Route.Pair) })
                            } else if (p.errors[p.owner] != null) {
                                Label(p.errors[p.owner].orEmpty(), 14, C.sub)
                                TextButton(onClick = { p.reconnect() }) { Text(tr(R.string.ui_common_resume_action)) }
                            }
                        }
                    }
                }
            }
        }
    }
}

private fun LazyListScope.sessionRows(rows: List<Conversation>, clippedRow: State<Any?>) {
    itemsIndexed(rows, key = { _, row -> row.key.storage }) { index, row ->
        val key = row.key.storage
        // Keep the full scroll range, but don't place a cut-off row above the composer.
        Box(Modifier.layout { measurable, constraints ->
            val item = measurable.measure(constraints)
            layout(item.width, item.height) {
                if (key != clippedRow.value) item.placeRelative(0, 0)
            }
        }) { BoardRow(row, index < rows.lastIndex) }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun BoardRow(row: Conversation, line: Boolean) {
    val p = P
    val c = C
    val detail = p.boardDescription(row)
    val words = LocalWords.current
    val waiting = when (row.interaction.ifEmpty { row.pending?.str("kind","type").orEmpty() }) {
        "question","question/requested" -> words(R.string.notice_ask)
        "plan-review" -> words(R.string.pilot_waiting_plan)
        "approval","approval/requested","approval/asked" -> words(R.string.notice_approval)
        else -> ""
    }
    val manager = LocalFocusManager.current
    val tap = Modifier.semantics(mergeDescendants = true) {
        contentDescription = listOf(waiting, row.title, detail).filter(String::isNotEmpty).joinToString(", ")
    }.combinedClickable(enabled=!row.submitting,onClick = { manager.clearFocus(); p.openFromList(row.key, row.title) },
        onLongClick = { p.action = row; p.panel = Panel.SessionActions })
    if (row.waiting.isNotEmpty()) {
        Box(Modifier.padding(bottom = 7.dp).shadow(6.dp, RoundedCornerShape(18.dp)).background(
            Brush.linearGradient(listOf(Color(0xff72eeff), Color.White, Color(0xffd6b9ff), Color(0xffffaccb)))
        ).padding(1.6.dp).background(if (c.dark) Color(0xff172239) else Color(0xffeff6ff), RoundedCornerShape(16.dp))) {
            Row(tap.fillMaxWidth().heightIn(min = 84.dp).padding(horizontal = 13.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f).padding(end = 10.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(Modifier.size(8.dp).border(2.dp, Color(0xfff8a308), CircleShape))
                        Label(waiting, 12, if (c.dark) Color(0xffffd585) else Color(0xff965100), FontWeight.SemiBold,
                            Modifier.padding(start = 6.dp),height=16)
                    }
                    Label(row.title, 17, weight = FontWeight.Bold, modifier = Modifier.padding(top = 4.dp,bottom=1.dp), lines = 2,height=23)
                    if (detail.isNotBlank()) Label(detail, 12, c.sub, lines = 1,height=16)
                }
                Box(Modifier.size(30.dp).background(c.blue, CircleShape), contentAlignment = Alignment.Center) {
                    Glyph(R.drawable.ic_arrowleftoutline18, 19, Color.White, modifier = Modifier.rotate(180f))
                }
            }
        }
        return
    }
    val shape = RoundedCornerShape(if (row.running) 14.dp else 10.dp)
    val bg = if (!row.running) Modifier else Modifier.padding(bottom = 6.dp).shadow(4.dp, shape)
        .background(if(c.dark) Color(0xff17263c) else Color(0xffedf5ff)).border(2.dp,
            Brush.linearGradient(listOf(Color(0xff72eeff), Color(0xffffaccb), Color.White)), shape).padding(start = 13.dp,end=5.dp,top=2.dp,bottom=2.dp)
    Row(bg.fillMaxWidth().clip(shape).then(tap).padding(end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        if (row.running) Wave() else Box(Modifier.width(20.dp), contentAlignment = Alignment.Center) {
            if (row.unread) Box(Modifier.size(7.dp).background(if (c.dark) Color(0xff63dc95) else Color(0xff23ac61), CircleShape))
        }
        Column(Modifier.weight(1f)) {
            Row(Modifier.heightIn(min = 48.dp).padding(vertical = 5.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f).padding(end = 6.dp)) {
                    Label(row.title, 14, c.text, FontWeight.SemiBold, lines = 1, height = 19)
                    if (detail.isNotEmpty()) Label(detail, 12, c.sub, modifier = Modifier.padding(top = 1.dp), lines = 1, height = 16)
                }
                RelativeTime(row, if(row.running) 14 else 12.5)
            }
            if (line) Box(Modifier.fillMaxWidth().height(1.dp/LocalDensity.current.density).background(if (c.dark) Color(0xff323b48) else Color(0xffcad9ec)))
        }
    }
}

@Composable
fun RelativeTime(row: Conversation, size: Number = 12.5, compact: Boolean = false) {
    val tr = LocalWords.current
    var now by remember { mutableLongStateOf(System.currentTimeMillis()) }
    LaunchedEffect(row.running) {
        while (isActive) { delay(if (row.running) 1000L else 60000L); now = System.currentTimeMillis() }
    }
    val text = if (row.running) turnTime(P.turnStart(row,now),now) else tr.relative(row.updated,now,compact)
    Label(text,size,if (row.running) C.accent else C.sub,
        if (row.running && !compact) FontWeight.SemiBold else FontWeight.Normal,lines=1)
}

@Composable
fun Wave() {
    Row(Modifier.padding(end = 8.dp), horizontalArrangement = Arrangement.spacedBy(1.5.dp),
        verticalAlignment = Alignment.CenterVertically) {
        for (h in listOf(4,10,16,8,4,12,7)) Box(Modifier.width(2.dp).height(h.dp).background(C.accent,CircleShape))
    }
}

@Composable
private fun boardTransition(searching: Boolean): State<Float> {
    val duration = if (!P.options.enabled("motion")) 0 else if (searching) 240 else 200
    return animateFloatAsState(if (searching) 1f else 0f,
        tween(duration,easing=CubicBezierEasing(.215f,.61f,.355f,1f)),label="Board search")
}

@Composable
private fun BoardHeader() {
    val p=P
    val c=C
    val tr=LocalWords.current
    val searching=p.query!=null
    val progress=boardTransition(searching)
    val focus=remember { FocusRequester() }
    val manager=LocalFocusManager.current
    fun close() { manager.clearFocus();p.query=null }
    Box(Modifier.fillMaxWidth().height(44.dp)) {
        if (!searching || progress.value < .5f) Box(Modifier.graphicsLayer {
            alpha=(1f-2*progress.value).coerceAtLeast(0f)
        }) { Header(true) }
        if (searching || progress.value>0f) {
            LaunchedEffect(searching) { if (searching) focus.requestFocus() }
            Row(Modifier.fillMaxSize().padding(start=16.dp,end=10.dp).graphicsLayer {
                alpha=progress.value
                translationX=(1-progress.value)*22.dp.toPx()
                scaleX=.94f+.06f*progress.value
                scaleY=scaleX
            },verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(6.dp)) {
                val shape=CircleShape
                Row(Modifier.weight(1f).height(36.dp)
                    .background(if(c.dark) Color(0xAD283752) else Color(0x6BFFFFFF),shape)
                    .border(1.dp,if(c.dark) Color(0x47DBE8FF) else Color(0xB8FFFFFF),shape)
                    .padding(horizontal=14.dp),verticalAlignment=Alignment.CenterVertically,
                    horizontalArrangement=Arrangement.spacedBy(7.dp)) {
                    Glyph(R.drawable.ic_searchoutline14,18,if(c.dark) Color(0xffabBEDD) else Color(0xff7089AE))
                    val hint=tr(R.string.pilot_search_threads)
                    BasicTextField(p.query.orEmpty(),{ if(p.query!=null) p.query=it },singleLine=true,enabled=searching,
                        modifier=Modifier.weight(1f).focusRequester(focus).semantics { contentDescription=hint },
                        textStyle=TextStyle(color=c.text,fontSize=14.sp),cursorBrush=SolidColor(c.accent),
                        keyboardOptions=KeyboardOptions(imeAction=ImeAction.Search),
                        decorationBox={ inner ->
                            Box(contentAlignment=Alignment.CenterStart) {
                                if (p.query.isNullOrEmpty()) Label(hint,14,if(c.dark) Color(0xffc0cde1) else Color(0xff4a5a74),lines=1)
                                inner()
                            }
                        })
                }
                Box(Modifier.sizeIn(minWidth=44.dp,minHeight=44.dp).flatTap {close()},contentAlignment=Alignment.Center) {
                    Label(tr(R.string.ui_common_cancel),14,c.accent,FontWeight.Medium)
                }
            }
        }
    }
}

@Composable
private fun ArrivalCell(enter: Boolean,bottom: Float,content:@Composable ()->Unit) {
    val shouldAnimate = remember { enter }
    var top by remember { mutableFloatStateOf(0f) }
    var h by remember { mutableFloatStateOf(0f) }
    val progress = remember { Animatable(if (shouldAnimate) 0f else 1f) }
    val ready = bottom>0f && h>0f
    LaunchedEffect(ready) {
        if (ready && shouldAnimate) progress.animateTo(1f,tween(360,easing=CubicBezierEasing(.215f,.61f,.355f,1f)))
    }
    Box(Modifier.zIndex(1f).onGloballyPositioned { top=it.positionInRoot().y;h=it.size.height.toFloat() }) {
        Box(Modifier.graphicsLayer {
            alpha=if (ready || !shouldAnimate) 1f else 0f
            translationY=(1-progress.value)*maxOf(36.dp.toPx(),bottom-top-h)
        }) { content() }
    }
}
