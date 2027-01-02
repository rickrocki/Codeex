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

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import app.codeex.mobile.files.*
import java.io.File
import kotlin.math.roundToInt

@Composable
fun Overlay() {
    val tr = LocalWords.current
    val p = P
    val close = { p.panel = Panel.None }
    when (p.panel) {
        Panel.None, Panel.Drawer -> Unit
        Panel.Image, Panel.File -> Preview()
        Panel.SaveAnswer -> p.answerFile?.let { key(it) {SaveAnswer(it)} }
        Panel.Outline -> Outline()
        Panel.Artifacts -> ArtifactSheet()
        Panel.Attach -> Floating(Alignment.BottomStart, Modifier.padding(start = 21.dp,end = 21.dp,bottom = 73.dp)
            .widthIn(max = 370.dp).fillMaxWidth()) { AddAttachment() }
        Panel.Model -> ChooseModel()
        Panel.ModelList -> ModelList()
        Panel.More -> Floating(Alignment.TopEnd, Modifier.padding(end = 18.dp, top = 44.dp).width(128.dp), radius = 22) {
            MenuEntry(R.drawable.ic_folderoutline18, tr(R.string.pilot_file_transfer)) {
                p.transferOwner = p.owner
                p.show(Route.Transfer)
            }
            MenuEntry(R.drawable.ic_arrowleftoutline18, tr(R.string.ui_chat_header_backhome)) { p.home() }
        }
        Panel.Permission -> Floating(Alignment.BottomStart, Modifier.padding(start = 60.dp, bottom = 72.dp).width(150.dp)) {
            val choices = listOf(
                Triple("read-only",tr(R.string.ui_chat_permission_readonly), R.drawable.ic_permissionreadonly),
                Triple("workspace-write",tr(R.string.ui_chat_permission_workspacewrite), R.drawable.ic_permissionworkspacewrite),
                Triple("danger-full-access",tr(R.string.ui_chat_permission_fullaccess), R.drawable.ic_permissionfullaccess)
            )
            for (option in p.permissionChoices) {
                val known = choices.find { it.first == option.value }
                val label = option.label.ifBlank { known?.second ?: option.value }
                MenuEntry(known?.third ?: R.drawable.ic_permissionworkspacewrite,label,p.permission == option.value) {
                    p.setPermission(option.value)
                }
            }
        }
        Panel.Host -> Floating(Alignment.BottomStart, Modifier.padding(start = 14.dp, bottom = 177.dp).width(230.dp)) {
            for (host in p.devices.filter { p.enabled(it.id) }) {
                MenuEntry(R.drawable.ic_devicegeneric16, host.name, host.id == p.owner) { p.choose(host.id); close() }
            }
            MenuEntry(R.drawable.ic_plusoutline16, tr(R.string.pilot_add_device)) { p.show(Route.Pair) }
        }
        Panel.Service -> Floating(Alignment.BottomStart, Modifier.padding(start = 14.dp, bottom = 177.dp).width(220.dp)) {
            for (codex in listOf(true,false)) {
                val name = if (codex) "Codex" else "DSH"
                val available = p.catalogs[p.owner]?.workspaces?.any { it.codex == codex } == true
                if (available) MenuEntry(R.drawable.ic_sparkleoutline14,name,p.codex == codex) {
                    p.chooseService(codex)
                    close()
                } else Label(name + " · " + tr(R.string.pilot_device_unavailable),13,C.sub,modifier=Modifier.padding(13.dp))
            }
            MenuEntry(R.drawable.ic_devicegeneric16,tr(R.string.pilot_pick_computer)) { p.panel = Panel.Host }
        }
        Panel.Workspace -> Floating(Alignment.BottomStart, Modifier.padding(start = 60.dp, bottom = 177.dp).width(250.dp)) {
            for (item in p.orderedWorkspaces(p.owner)) {
                MenuEntry(R.drawable.ic_folderoutline18, item.title, item.id == p.workspaceRow?.id) {
                    p.choose(item.device,item.id)
                    close()
                }
            }
            MenuEntry(R.drawable.ic_projectaddoutline16, tr(R.string.ui_dir_add)) {
                p.target = p.owner
                p.drawerService = p.codex
                p.panel = if (p.codex) Panel.CreateWorkspace else Panel.PickDirectory
            }
        }
        Panel.Filter -> Floating(Alignment.TopStart, Modifier.padding(start = 78.dp, top = 56.dp).width(190.dp)) {
            MenuEntry(R.drawable.ic_bookmarkoutline16,tr(R.string.ui_bookmarks_action_save)) { p.show(Route.Bookmarks) }
            MenuEntry(R.drawable.ic_archiveoutline16,tr(R.string.ui_drawer_view_archived)) { p.picker = "archive"; p.show(Route.Search) }
            MenuEntry(R.drawable.ic_statsoutline16,tr(R.string.ui_drawer_logo_stats)) { p.show(Route.Statistics) }
        }
        Panel.SessionActions -> SessionActions()
        Panel.WorkspaceAlerts, Panel.SessionAlerts -> NotificationOverrides(p.panel == Panel.SessionAlerts)
        Panel.BusySend -> Floating(Alignment.BottomEnd, Modifier.padding(end = 16.dp,bottom = 64.dp).width(180.dp)) {
            for ((value,caption) in listOf(true to tr(R.string.pilot_steer),false to tr(R.string.pilot_queue_send))) {
                MenuEntry(R.drawable.ic_sendarrow,caption,p.options.enabled("steer") == value) {
                    p.options.set("steer",value)
                    p.panel = Panel.None
                    p.send(value)
                }
            }
        }
        Panel.CreateWorkspace -> AskText(tr(R.string.pilot_workspace_new), "", tr(R.string.pilot_workspace_name), tr(R.string.ui_actioncard_verb_create), close) { p.saveWorkspace(p.target, it) }
        Panel.PickDirectory -> DirectoryPicker()
        Panel.Options -> ProjectActions()
        Panel.Rename -> p.action?.let { row ->
            AskText(tr(R.string.ui_git_status_rename), row.title, tr(R.string.pilot_thread_title), tr(R.string.ui_common_save), close) { p.mutate(row, "/session/rename", "title" to it) }
        }
        else -> Unit
    }
}

@Composable
private fun Floating(
    at: Alignment, modifier: Modifier, radius: Int = 12, shade: Float = 0f,
    content: @Composable ColumnScope.() -> Unit
) {
    val p = P
    val c = C
    val shape = RoundedCornerShape(radius.dp)
    Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha = shade)).flatTap { p.panel = Panel.None }
        .pilotInsets().imePadding()) {
        Column(Modifier.align(at).then(modifier).heightIn(max = 430.dp).shadow(11.dp,shape,
            ambientColor = c.shadow, spotColor = c.shadow)
            .background(if (radius == 22) c.menu else c.card).border(.6.dp, c.border, shape)
            .flatTap {}.verticalScroll(rememberScrollState()).padding(vertical = 6.dp), content = content)
    }
}

@Composable
private fun MenuEntry(icon: Int, caption: String, selected: Boolean = false, action: () -> Unit) {
    val color = if (selected) C.blue else C.text
    Row(Modifier.fillMaxWidth().heightIn(min = 38.dp).clickable(onClick = action)
        .padding(horizontal = 13.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Glyph(icon, 17, color)
        Spacer(Modifier.width(8.dp))
        Label(caption, 14, color, modifier = Modifier.weight(1f), lines = 2)
    }
}

@Composable
private fun SessionActions() {
    val tr = LocalWords.current
    val p = P
    val row = p.action ?: return
    var tag by remember(row.key) { mutableStateOf(false) }
    if (tag) EditTags(listOf("tag-session-${row.key.storage}")) { tag=false }
    Floating(Alignment.Center, Modifier.width(240.dp), 20, .23f) {
        Label(row.title, 15, C.sub, FontWeight.SemiBold, Modifier.padding(horizontal = 16.dp, vertical = 9.dp), 2)
        Line(12,12)
        MenuEntry(R.drawable.ic_editoutline16, tr(R.string.ui_git_status_rename)) { p.panel = Panel.Rename }
        MenuEntry(R.drawable.ic_pinoutline16, if (row.pinned) tr(R.string.ui_browser_tabs_unpin) else tr(R.string.ui_browser_tabs_pin)) {
            p.togglePin(row)
        }
        MenuEntry(R.drawable.ic_branchoutline16, tr(R.string.ui_chat_bubble_createbranch)) { p.mutate(row, "/session/fork") }
        MenuEntry(R.drawable.ic_belloutline16, tr(R.string.ui_tasknotifications_title)) { p.panel = Panel.SessionAlerts }
        MenuEntry(R.drawable.ic_bookmarkoutline16,tr(R.string.extra_select_tag)) { tag=true }
        MenuEntry(R.drawable.ic_folderoutline18,tr(R.string.pilot_session_files)) {
            p.open(row.key, row.title)
            p.panel = Panel.Outline
        }
        MenuEntry(R.drawable.ic_archiveoutline16, if (row.archived) tr(R.string.ui_drawer_action_unarchive) else tr(R.string.pilot_archive)) {
            p.mutate(row, if (row.archived) "/workspace/unarchive-session" else "/workspace/archive-session")
        }
    }
}

@Composable
private fun ProjectActions() {
    val tr = LocalWords.current
    val p = P
    val ws = p.overrideWorkspace ?: return
    var tag by remember(ws) { mutableStateOf(false) }
    if (tag) EditTags(listOf("tag-project-${ws.device}/${ws.id}")) { tag=false }
    var edit by remember { mutableStateOf(false) }
    var remove by remember { mutableStateOf(false) }
    fun open(route: Route) {
        p.target = ws.device
        p.fileStart = ws.path
        p.show(route)
    }
    val order=LocalOrder.read(p.options.text("order/${ws.device}"))
    Floating(Alignment.Center, Modifier.width(230.dp),20,.28f) {
        Label(ws.title, 16, weight = FontWeight.SemiBold, modifier = Modifier.padding(16.dp))
        Line(12,12)
        MenuEntry(R.drawable.ic_newchatoutline16, tr(R.string.ui_misc_share_tab_new)) { p.newChat(ws.device,ws.id) }
        MenuEntry(R.drawable.ic_pinoutline16,tr(if (ws.id in order.pins) R.string.extra_ws_unpin else R.string.extra_ws_pin)) {
            p.options.set("order/${ws.device}",order.toggle(ws.id).encoded())
            p.panel=Panel.Drawer
        }
        MenuEntry(R.drawable.ic_folderoutline18, tr(R.string.pilot_workspace_files)) { open(Route.Files) }
        if (ws.git) MenuEntry(R.drawable.ic_branchoutline16, "Git") { open(Route.Git) }
        MenuEntry(R.drawable.ic_belloutline16, tr(R.string.ui_tasknotifications_title)) { p.panel = Panel.WorkspaceAlerts }
        MenuEntry(R.drawable.ic_bookmarkoutline16,tr(R.string.extra_select_tag)) { tag=true }
        MenuEntry(R.drawable.ic_editoutline16, tr(R.string.ui_git_status_rename)) { edit = true }
        MenuEntry(R.drawable.ic_trashoutline16, tr(R.string.pilot_workspace_remove)) { remove = true }
    }
    if (edit) AskText(tr(R.string.pilot_workspace_name),ws.title,tr(R.string.pilot_enter_name),tr(R.string.ui_common_save),{ edit = false }) { edit=false;p.editProject(ws,it) }
    if (remove) Confirm(tr(R.string.pilot_workspace_remove),tr(R.string.pilot_workspace_remove_check,ws.title),tr(R.string.ui_edgerail_settings_remove),{ remove = false }) { remove=false;p.editProject(ws,null) }
}

@Composable
internal fun AddAttachment(token: DraftToken? = null) {
    val tr = LocalWords.current
    val p = P
    val context = LocalContext.current
    var cameraFile by androidx.compose.runtime.saveable.rememberSaveable { mutableStateOf<File?>(null) }
    val originalLibrary = p.options.enabled("rawLibrary")
    val originalCamera = p.options.enabled("rawCamera")
    fun add(files: List<android.net.Uri>, compress: Boolean, temporary: File? = null) {
        if (files.isNotEmpty()) {
            if (token != null) p.complete(token,"")
            p.attach(context.applicationContext,files,compress,temporary)
        }
        p.panel = Panel.None
    }
    val recent = rememberRecentPhoto { add(listOf(it),!originalLibrary) }
    val album = rememberLauncherForActivityResult(ActivityResultContracts.PickMultipleVisualMedia(10)) { uris ->
        add(uris,!originalLibrary)
    }
    val file = rememberLauncherForActivityResult(ActivityResultContracts.OpenMultipleDocuments()) { uris ->
        add(uris,false)
    }
    val camera = rememberLauncherForActivityResult(ActivityResultContracts.TakePicture()) { ok ->
        cameraFile?.let { if (ok) add(listOf(context.shareUri(it)), !originalCamera,it) else it.delete() }
        cameraFile = null
        p.panel = Panel.None
    }
    fun takePicture() {
        val folder = File(context.cacheDir,"shared").apply { mkdirs() }
        val photo = File(folder,"Pilot-${System.currentTimeMillis()}.jpg")
        cameraFile = photo
        runCatching { camera.launch(context.shareUri(photo)) }.onFailure {
            cameraFile = null
            photo.delete()
            p.toast(tr(R.string.pilot_camera_error))
        }
    }
    val permission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { if (it) takePicture() }
    Column {
        Label(tr(R.string.ui_chat_launcher_sectionadd), 11, C.sub, modifier = Modifier.padding(start = 14.dp, top = 6.dp))
        for ((index, title) in listOf(tr(R.string.ui_chat_composer_addcamera),tr(R.string.ui_chat_composer_addmedia),tr(R.string.ui_chat_composer_addfile)).withIndex()) {
            Row(Modifier.fillMaxWidth().heightIn(min = 37.dp).clickable {
                when (index) {
                    0 -> permission.launch(android.Manifest.permission.CAMERA)
                    1 -> album.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageAndVideo))
                    else -> file.launch(arrayOf("*/*"))
                }
            }.padding(horizontal = 14.dp), verticalAlignment = Alignment.CenterVertically) {
                Glyph(listOf(R.drawable.pilot_camera,R.drawable.ic_imageoutline16,R.drawable.pilot_clip)[index], 15)
                Label(title, 13, weight = FontWeight.Medium, modifier = Modifier.weight(1f).padding(start = 9.dp))
                if (index == 1) recent.ToggleItem()
                if (index == 2) Label(tr(R.string.ui_chat_launcher_filedesc), 11, C.sub)
                else Row(Modifier.background(C.soft, RoundedCornerShape(7.dp)).padding(3.dp)) {
                    val original = if (index == 0) originalCamera else originalLibrary
                    for ((active, text) in listOf(true to tr(R.string.ui_chat_launcher_rawshort), false to tr(R.string.ui_chat_launcher_compressedshort))) {
                        Label(text, 10, if (original == active) C.text else C.sub,
                            modifier = Modifier.background(if (original == active) C.card else Color.Transparent,
                                RoundedCornerShape(5.dp)).flatTap {
                                    p.options.set(if (index == 0) "rawCamera" else "rawLibrary", active)
                                }.padding(5.dp, 2.dp))
                    }
                }
            }
        }
        recent.Preview()
        if (p.attachmentProgress != null) MenuEntry(R.drawable.ic_closeoutline16, tr(R.string.ui_chat_forward_cancelupload)) {
            p.cancelUpload()
            p.panel = Panel.None
        }
    }
}

@Composable
private fun ChooseModel() {
    val tr = LocalWords.current
    val p = P
    val c = C
    val current = p.model
    val effort = current?.effort.orEmpty()
    val levels = current?.options.orEmpty().filter { it != "persistent" }
    val persistent = effort == "persistent"
    val canPersist = current?.options?.contains("persistent") == true
    val rememberedKey = "effort-${current?.model}"
    fun pick(item: String) {
        if (current != null) {
            p.chooseModel(current.copy(effort = item))
            if (item != "persistent") p.options.set(rememberedKey, item)
        }
    }
    Floating(Alignment.BottomEnd, Modifier.padding(end = 12.dp,bottom = 66.dp).width(280.dp), 12,.50f) {
        Row(Modifier.clickable { p.panel = Panel.ModelList }.fillMaxWidth().padding(horizontal = 16.dp).height(39.dp),
            verticalAlignment = Alignment.CenterVertically) {
            Label(tr(R.string.ui_host_field_model), 13, modifier = Modifier.weight(1f))
            Glyph(R.drawable.ic_sparkleoutline14, 17, Color(0xffa15cdb))
            Spacer(Modifier.width(7.dp))
            Label(current?.name ?: tr(R.string.ui_chat_composer_modeldefault), 12, c.sub, lines = 1)
            Spacer(Modifier.width(8.dp))
            Glyph(R.drawable.ic_chevronrightoutline14, 12)
        }
        if (levels.isNotEmpty()) {
            var preview by remember(effort,levels) { mutableIntStateOf(-1) }
            val selected = if (preview >= 0) preview else levels.indexOf(effort).coerceAtLeast(0)
            val shape = RoundedCornerShape(10.dp)
            val violet = Color(0xffa263ef)
            Column(Modifier.fillMaxWidth().padding(horizontal = 6.dp).background(violet.copy(alpha = .12f), shape)
                .border(1.dp, violet.copy(alpha = .55f), shape).padding(10.dp)) {
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    Label(tr(R.string.ui_chat_effort_title),13)
                    Label(if (persistent) "Persistent" else current?.label(levels[selected]).orEmpty(),13,violet)
                }
                Spacer(Modifier.height(14.dp))
                val fraction = selected.toFloat() / maxOf(1,levels.size - 1)
                BoxWithConstraints(Modifier.fillMaxWidth().height(29.dp).clip(CircleShape).background(c.soft)
                    .pointerInput(levels, persistent) {
                        if (persistent) return@pointerInput
                        awaitPointerEventScope {
                            while (true) {
                                val event = awaitPointerEvent()
                                val first = event.changes.firstOrNull() ?: continue
                                val index = ((first.position.x / size.width).coerceIn(0f, 1f) * (levels.size - 1)).roundToInt()
                                if (first.pressed) {
                                    preview = index
                                    first.consume()
                                } else if (first.previousPressed && preview >= 0) {
                                    pick(levels[index])
                                    preview = -1
                                }
                            }
                        }
                    }) {
                    val width = maxWidth
                    val x = (width - 29.dp) * fraction
                    Box(Modifier.width(x + 18.dp).fillMaxHeight().background(Brush.horizontalGradient(
                        listOf(Color(0xff724ca5), Color(0xff8b27e4), Color(0xffbd83fb)))))
                    Canvas(Modifier.width(x + 14.dp).fillMaxHeight()) {
                        for (i in 0..23) drawCircle(Color.White.copy(alpha = .7f), if (i%3==0) 1.1.dp.toPx() else .6.dp.toPx(),
                            androidx.compose.ui.geometry.Offset(size.width * ((i*47 + 5)%101)/100f, size.height * (.13f+.08f*((i*3)%10))))
                    }
                    Box(Modifier.offset(x = x).size(29.dp).shadow(3.dp, CircleShape).background(Color(0xfff6eeff)))
                }
            }
        }
        if (canPersist && levels.isNotEmpty()) {
            Row(Modifier.height(49.dp).padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {
                Label("Persistent", 13)
                Spacer(Modifier.width(6.dp))
                Glyph(R.drawable.ic_infooutline16, 12, modifier = Modifier.flatTap { p.toast(tr(R.string.pilot_persistent)) })
                Spacer(Modifier.weight(1f))
                Toggle(persistent, 38) { pick(if (persistent) p.options.text(rememberedKey).takeIf { it in levels }
                    ?: levels.firstOrNull { it == "high" } ?: levels.first() else "persistent") }
            }
        }
        for (option in p.catalogModels?.optionsFor(current?.provider).orEmpty()) {
            var expanded by remember(p.draftId,current?.provider,option.id) { mutableStateOf(false) }
            Row(Modifier.fillMaxWidth().clickable { expanded = !expanded }.padding(horizontal = 16.dp)
                .heightIn(min = 42.dp), verticalAlignment = Alignment.CenterVertically) {
                Label(option.title,13,modifier=Modifier.weight(1f),lines=2)
                Label(option.selected?.name ?: option.value,12,c.sub,lines=1)
                Spacer(Modifier.width(8.dp))
                Glyph(if (expanded) R.drawable.ic_chevrondownoutline14 else R.drawable.ic_chevronrightoutline14,12)
            }
            if (expanded) for (choice in option.choices) RowItem(choice.name,choice.description,trailing = {
                if (choice.id == option.value) Glyph(R.drawable.ic_checkoutline16,16,c.accent)
            }) { p.setModelOption(option,choice.id); expanded = false }
        }
        if (p.teamAvailable) {
            val team = p.teams[p.draftId] == true
            Row(Modifier.height(49.dp).padding(horizontal = 16.dp),verticalAlignment = Alignment.CenterVertically) {
                Label(tr(R.string.pilot_team),13,modifier=Modifier.weight(1f))
                Toggle(team,38) { p.setTeam(!team) }
            }
        }
        if (current == null) Label(p.catalogModels?.failures?.firstOrNull() ?: p.errors[p.owner] ?: tr(R.string.ui_models_picker_empty), 13, C.sub, modifier = Modifier.padding(14.dp))
    }
}

@Composable
private fun ModelList() {
    val tr = LocalWords.current
    val p = P
    var query by remember { mutableStateOf("") }
    Bottom(tr(R.string.ui_host_field_model)) {
        Entry(query, tr(R.string.ui_models_meta_search), Modifier.fillMaxWidth(), true) { query = it }
        Column(Modifier.verticalScroll(rememberScrollState())) {
            val choices = p.catalogModels?.choices.orEmpty()
            for ((key, items) in choices.filter { it.name.contains(query,true) || it.model.contains(query, true) }.groupBy { it.group }) {
                SectionTitle(key)
                for (item in items) {
                    RowItem(item.name, item.description.ifBlank { if (item.model != item.name) item.model else "" }, trailing = {
                        if (item.model == p.model?.model && item.provider == p.model?.provider) Glyph(R.drawable.ic_checkoutline16,16,C.accent)
                    }) { p.chooseModel(item); p.panel = Panel.Model }
                }
            }
        }
    }
}

@Composable
fun Bottom(title: String, close: (() -> Unit)? = null, content: @Composable ColumnScope.() -> Unit) {
    val tr = LocalWords.current
    val p = P
    val shape = RoundedCornerShape(topStart = 24.dp, topEnd = 24.dp)
    val dismiss = close ?: { p.panel = Panel.None }
    Box(Modifier.fillMaxSize().background(Color(0x3320334b)).flatTap { dismiss() }.imePadding()) {
        Column(Modifier.align(Alignment.BottomCenter).widthIn(max = 680.dp).fillMaxWidth()
            .heightIn(max = pilotWindowHeight().dp * .88f).clip(shape)
            .background(C.card).flatTap {}.navigationBarsPadding().padding(horizontal = 20.dp)) {
            Box(Modifier.padding(top = 10.dp).align(Alignment.CenterHorizontally).size(40.dp,5.dp).background(C.divider,CircleShape))
            Row(Modifier.height(66.dp), verticalAlignment = Alignment.CenterVertically) {
                Label(title,24,C.text,FontWeight.Bold, Modifier.weight(1f),1)
                Action(R.drawable.ic_closeoutline16,tr(R.string.ui_common_close),19,box=30) { dismiss() }
            }
            content()
        }
    }
}

@Composable
private fun Outline() {
    val tr = LocalWords.current
    val p = P
    val key = p.selected ?: return
    val rows = p.chats.current.rows
    var query by remember { mutableStateOf("") }
    var expanded by remember { mutableStateOf(false) }
    var allFiles by remember { mutableStateOf(false) }
    val questions = remember(rows, query) { rows.filter { it.kind.isEmpty() &&
        (if (query.isBlank()) it.user else it.text.contains(query, true)) } }
    val index = remember(key, rows) { outlineFiles(key,rows) }
    val files = remember(index,query) { index.filter { it.name.contains(query,true) || it.label.contains(query,true) } }
    androidx.activity.compose.BackHandler {
        when {
            query.isNotEmpty() -> query = ""
            expanded || allFiles -> { expanded=false; allFiles=false }
            else -> p.panel=Panel.None
        }
    }
    Bottom(tr(R.string.pilot_outline)) {
        Entry(query,tr(R.string.pilot_outline_search), Modifier.fillMaxWidth(),true) { query = it }
        Column(Modifier.verticalScroll(rememberScrollState()).padding(bottom = 12.dp)) {
            Row(Modifier.fillMaxWidth().padding(top = 20.dp,bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                Label(if (query.isBlank()) tr(R.string.pilot_outline_mine) else tr(R.string.pilot_results),19,weight=FontWeight.Bold,modifier=Modifier.weight(1f))
                if (questions.size > 3 && query.isBlank()) Label(if (expanded) tr(R.string.ui_browser_devtools_panel_collapse) else tr(R.string.ui_extensionmarket_viewall),13,C.accent,modifier=Modifier.flatTap { expanded = !expanded })
            }
            for (row in if (expanded || query.isNotBlank()) questions else questions.takeLast(3)) {
                Row(Modifier.fillMaxWidth().heightIn(min = 50.dp).clickable {
                    p.findMessage = row.id; p.panel = Panel.None
                },verticalAlignment=Alignment.CenterVertically) {
                    Box(Modifier.width(3.dp).height(18.dp).background(if (row.user) C.blue else C.divider,CircleShape))
                    Label(shortTime(row.time,true),13,C.sub,modifier=Modifier.width(61.dp).padding(start=6.dp))
                    Label(row.text.ifBlank { tr(R.string.extra_art_group_image) }.replace(Regex("\\s+")," "),15,modifier=Modifier.weight(1f),lines=2)
                    Glyph(R.drawable.ic_chevronrightoutline14,12)
                }
            }
            if (p.chats.current.more && (expanded || query.isNotEmpty())) {
                TextButton(onClick = { p.chats.loadOlder() }) { Text(tr(R.string.pilot_older)) }
            }
            Spacer(Modifier.height(10.dp))
            Line()
            Row(Modifier.fillMaxWidth().padding(top = 20.dp,bottom = 13.dp),verticalAlignment=Alignment.CenterVertically) {
                Label(tr(R.string.pilot_chat_files),19,weight=FontWeight.Bold,modifier=Modifier.weight(1f))
                if (files.any { Artifact(it,0).eligible }) {
                    Action(R.drawable.ic_checkoutline16,tr(R.string.extra_art_menua11y),17,C.accent,32) {
                        val turns = rows.filter { !it.user && it.kind.isEmpty() }.flatMap { msg ->
                            messageFiles(key,msg).map { it.identity to msg.turn }
                        }.toMap()
                        p.showArtifacts(files.asReversed().map { Artifact(it,turns[it.identity] ?: 0) })
                    }
                }
                if (files.size > 3) Label(if (allFiles) tr(R.string.ui_browser_devtools_panel_collapse) else tr(R.string.pilot_all_files),13,C.accent,modifier=Modifier.flatTap { allFiles = !allFiles })
            }
            if (files.isEmpty()) Label(tr(R.string.pilot_chat_no_files),13,C.sub,modifier=Modifier.fillMaxWidth().padding(vertical=10.dp),align=TextAlign.Center)
            for (file in if (allFiles || query.isNotEmpty()) files else files.take(3)) {
                val format = file.name.substringAfterLast('.', tr(R.string.extra_book_file)).uppercase()
                val meta = if (file.size >= 0) "$format · ${fileSize(file.size)}" else format
                RowItem(file.name,meta,icon=if(file.image) R.drawable.ic_imageoutline16 else R.drawable.ic_fileoutline16) { p.visit(file) }
            }
        }
    }
}
