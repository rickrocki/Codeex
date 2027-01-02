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

import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.foundation.interaction.collectIsDraggedAsState
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

@Composable
fun shortTime(time: Long, clock: Boolean = false): String {
    if (time <= 0L) return ""
    val locale = LocalWords.current.locale
    val day = SimpleDateFormat("yyyyMMdd", locale)
    val today = day.format(Date(time)) == day.format(Date())
    val pattern = when {
        today || clock -> "HH:mm"
        locale.language == "zh" -> "M月d日 HH:mm"
        else -> android.text.format.DateFormat.getBestDateTimePattern(locale,"MMMdHHmm")
    }
    return SimpleDateFormat(pattern,locale).format(Date(time))
}

@Composable
fun ConversationPage(current: Page = P.chats.current, live: LiveMessage = P.chats.live) {
    val tr = LocalWords.current
    val p = P
    val key = p.selected ?: return
    val reader = rememberReadAloud(key)
    val chat = p.chats
    val outbox = chat.pending.values.filter { it.key == key }
    val receipts = remember(current.rows,outbox) { deliveryMatches(key,current.rows,outbox) }
    val pending = outbox.filterNot { it.id in receipts }.sortedByDescending { it.created }
    val draft = visibleAnswer(key.codex, live.draft, true).takeIf { it.isNotBlank() && it != current.rows.lastOrNull()?.text }
    val running = current.isTurnRunning(live,chat.activity,p.conversation)
    val showRunning = running && p.pendingCard == null && !chat.activity.pending
    val streaming = draft != null || showRunning
    val runningTurn = if (running) live.turn.takeIf { live.running && it > 0 }
        ?: chat.activity.observedTurn ?: current.historyTail()?.turn else null
    val list = key(key) { rememberLazyListState() }
    val scope = rememberCoroutineScope()
    val atBottom by remember(list) { derivedStateOf { list.firstVisibleItemIndex == 0 && list.firstVisibleItemScrollOffset < 80 } }
    val display = remember(current.rows, chat.activity.items, runningTurn) {
        transcript(current.rows,chat.activity.items,runningTurn)
    }
    var expanded by remember(key) { mutableStateOf(emptySet<String>()) }
    val rows = remember(display,expanded) { display.items(expanded).asReversed() }
    val jump = p.findMessage
    val first = pending.size + (if (streaming) 1 else 0)
    val dragging by list.interactionSource.collectIsDraggedAsState()
    val follow = p.options.enabled("follow")
    val saved = remember(key) { chat.position(key) }
    var attached by remember(key) { mutableStateOf(saved == null && jump == null) }
    var restored by remember(key) { mutableStateOf(saved == null) }
    var manual by remember(key) { mutableStateOf(false) }
    // Distinguish a hand gesture from LazyColumn preserving the old first key
    // when an incoming item is inserted at index zero.
    LaunchedEffect(list,dragging,list.isScrollInProgress,atBottom) {
        if (dragging) { manual = true; attached = false }
        if (manual && !dragging && !list.isScrollInProgress) {
            attached = atBottom
            manual = false
        }
    }
    LaunchedEffect(key,current.oldest,restored,jump,chat.loading) {
        if (restored || chat.loading || jump != null || saved == null) return@LaunchedEffect
        val target = display.foldedUnder[saved.message] ?: saved.message
        val anchor = rows.indexOfFirst { it.id == target }
        if (anchor >= 0) list.scrollToItem(first+anchor,if (target == saved.message) saved.offset else 0) else attached = true
        restored = true
    }
    val footer = rows.firstOrNull()?.id
    LaunchedEffect(key,footer,current.latest,first,draft,attached,follow) {
        if (jump == null && follow && attached && !dragging && restored && first + rows.size > 0)
            list.scrollToItem(0)
    }
    DisposableEffect(key,list) {
        onDispose {
            val index = list.firstVisibleItemIndex
            val itemKey = list.layoutInfo.visibleItemsInfo.find { it.index == index }?.key as? String
            val message = itemKey?.takeIf { it.startsWith(key.storage+"/") }?.removePrefix(key.storage+"/")
            chat.rememberPosition(key, if (atBottom || message == null) null
                else ChatStore.Position(message,list.firstVisibleItemScrollOffset))
        }
    }
    var highlighted by remember(key) { mutableStateOf<String?>(null) }
    LaunchedEffect(highlighted) {
        if(highlighted!=null) { delay(1700);highlighted=null }
    }
    LaunchedEffect(jump,rows,chat.loading,first) {
        if (jump == null) return@LaunchedEffect
        attached = false
        restored = true
        val summary = display.foldedUnder[jump]
        if (summary != null && summary !in expanded) {
            expanded += summary
            return@LaunchedEffect
        }
        val index = rows.indexOfFirst { it.id == jump }
        if (index >= 0) {
            list.scrollToItem(first + index)
            highlighted=jump
            p.findMessage = null
        } else if (!chat.loading) {
            if (current.more) chat.loadOlder() else p.findMessage = null
        }
    }
    Box(Modifier.fillMaxSize()) {
        LazyColumn(Modifier.fillMaxSize(), state = list, reverseLayout = true,
            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 16.dp)) {
            if (streaming) item("live") {
                Column(Modifier.fillMaxWidth().padding(horizontal = 14.dp, vertical = 8.dp)) {
                    if (draft != null) Markdown(draft, key)
                    if (showRunning) {
                        var showSteps by remember(key,live.turn) { mutableStateOf(false) }
                        Row(Modifier.fillMaxWidth().clickable(enabled=live.steps.isNotEmpty()) {showSteps=!showSteps}
                            .padding(vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                            Wave()
                            Label(live.progress.ifBlank { chat.activity.live.ifBlank { tr(R.string.ui_chat_liveactivity_running) } },
                                13,C.sub,modifier=Modifier.weight(1f),lines=2)
                            val row = p.conversation ?: Conversation(key,p.title,p.workspace,"",0L,true,null,"",startedAt=live.startedAt)
                            RelativeTime(if (row.running) row else row.copy(running=true),13)
                            if (live.steps.isNotEmpty()) Glyph(R.drawable.ic_chevrondownoutline14,13,C.sub,
                                modifier=Modifier.rotate(if(showSteps) 0f else 90f))
                        }
                        if (showSteps) live.steps.forEachIndexed { index,data ->
                            key(data.str("key","id","callId"),index) { TimelineRow(key,RunStep.parse(data)) }
                        }
                    }
                }
            }
            items(pending, key = { "pending-" + it.id }) { send ->
                Column(Modifier.fillMaxWidth().padding(bottom = 12.dp), horizontalAlignment = Alignment.End) {
                    UserBubble(send.text.ifBlank { tr(R.string.ui_bookmarks_attachments) })
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        when (send.state) {
                            Delivery.Sending -> Label(tr(R.string.ui_chat_bubble_sending), 12, C.sub)
                            Delivery.Checking -> Label(tr(R.string.pilot_checking), 12, C.sub)
                            Delivery.Accepted -> Label(tr(R.string.pilot_delivered), 12, C.sub)
                            else -> {
                                Label(send.error, 12, C.warn, modifier = Modifier.weight(1f,false), lines = 3)
                                if(!send.review) TextButton(onClick = { chat.retry(send) }) { Text(tr(R.string.ui_common_retry)) }
                                TextButton(onClick = { p.editPending(send) }) { Text(tr(R.string.ui_common_edit)) }
                            }
                        }
                    }
                }
            }
            items(rows, key = { (if (it.header) "summary/" else "") + key.storage + "/" + it.message.id },
                contentType = { if (it.header) "summary" else it.message.user }) { row ->
                val item = row.message
                val details = item.id in expanded
                if (row.header) {
                    RunHeader(item,details) {
                        // Rows are indexed from the bottom. Keep the start of the process in view.
                        val layout = list.layoutInfo
                        val header = layout.visibleItemsInfo.firstOrNull { it.key == "summary/" + key.storage + "/" + item.id }
                        if (!details && header != null) {
                            val offset = maxOf(header.offset,layout.viewportSize.height / 2)
                            list.requestScrollToItem(header.index + display.progressCount(item.id), -offset)
                        }
                        expanded = if (details) expanded - item.id else expanded + item.id
                    }
                } else {
                    Box(Modifier.fillMaxWidth().background(if (item.id==highlighted) C.blue.copy(alpha=.08f)
                        else Color.Transparent,RoundedCornerShape(12.dp))) {
                        SelectionActions(key,item) {
                            MessageRow(key,item,reader,item.id in display.progress,details)
                        }
                    }
                }
            }
            if (current.more) item("more") {
                LaunchedEffect(current.oldest) { if (jump == null) chat.loadOlder() }
                Box(Modifier.fillMaxWidth().padding(10.dp), contentAlignment = Alignment.Center) {
                    if (chat.loadingOlder) CircularProgressIndicator(Modifier.size(22.dp))
                    else TextButton(onClick = { chat.loadOlder() }) { Text(tr(R.string.pilot_older)) }
                }
            }
        }
        if (chat.loading && current.rows.isEmpty() && pending.isEmpty()) {
            CircularProgressIndicator(Modifier.align(Alignment.Center).size(22.dp), C.muted, strokeWidth = 2.dp)
        }
        chatWarning(p.links[key.device]?.phase, chat.historyFailed)?.let { warning ->
            val disconnected = warning == ChatWarning.Disconnected
            Label(tr(if (disconnected) R.string.pilot_reconnect else R.string.pilot_history_retry),
                12, C.sub, modifier = Modifier.align(Alignment.TopCenter)
                .background(C.card, RoundedCornerShape(10.dp)).flatTap {
                    if (disconnected) p.reconnect(key.device) else chat.retryHistory()
                }.padding(10.dp))
        }
        if (!atBottom) Action(R.drawable.ic_chevrondownoutline14, tr(R.string.ui_chat_screen_backtobottom), 16, box = 38,
            modifier = Modifier.align(Alignment.BottomCenter).padding(8.dp).shadow(5.dp, CircleShape).background(C.card)) {
            scope.launch { list.animateScrollToItem(0); attached = true; manual = false }
        }
    }
}

@Composable
private fun UserBubble(text: String, pictures: List<RemoteFile> = emptyList()) {
    Column(Modifier.widthIn(max = LocalChatWidth.current * .83f), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        if (pictures.isNotEmpty()) {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                items(pictures, key = { it.identity }) { file -> InlinePicture(file, pictures, thumbnail = true) }
            }
        }
        if (text.isNotEmpty()) Box(Modifier.align(Alignment.End)
            .background(C.bubble, RoundedCornerShape(21.dp)).padding(horizontal = 15.dp, vertical = 11.dp)) {
            SelectionContainer { Label(text, 14, height = 22) }
        }
    }
}

@Composable
private fun RunHeader(message: Message, details: Boolean, toggleDetails: () -> Unit) {
    val tr = LocalWords.current
    val c = C
    Column(Modifier.fillMaxWidth()) {
        Row(Modifier.fillMaxWidth().flatTap { toggleDetails() }.padding(horizontal = 2.dp, vertical = 11.dp),
            verticalAlignment = Alignment.CenterVertically) {
            val status = when (message.status) {
                "failed","error","max-tokens" -> tr(R.string.ui_tasknotifications_failed)
                "cancelled","interrupted","stopped","aborted" -> tr(R.string.ui_chat_process_status_aborted)
                else -> tr(R.string.ui_chat_liveactivity_donestatus)
            }
            Label(status + if (message.elapsed >= 0) tr(R.string.pilot_elapsed,tr.duration(message.elapsed)) else "",
                13, c.sub, modifier = Modifier.weight(1f), height = 18)
            Glyph(R.drawable.ic_chevrondownoutline14, 13, modifier = Modifier.rotate(if (details) 0f else 90f))
        }
        if (details) Spacer(Modifier.height(12.dp))
        else {
            Line(color = c.divider.copy(alpha = .65f))
            Spacer(Modifier.height(28.dp))
        }
    }
}

@Composable
private fun MessageRow(
    key: ThreadKey, message: Message, reader: ReadAloud,
    progress: Boolean, details: Boolean
) {
    val tr = LocalWords.current
    val p = P
    val context = LocalContext.current
    val bookmarked = p.favorites.any { it.key == key && it.id == message.id }
    val c = C
    val files = remember(key, message) { messageFiles(key, message) }
    val (pictures, attachments) = remember(files, message.user, message.text) {
        files.filter { !it.linked && (it.path.isEmpty() || it.path !in message.text) }
            .partition { message.user && it.image }
    }
    Column(Modifier.fillMaxWidth(), horizontalAlignment = if (message.user) Alignment.End else Alignment.Start) {
        if (message.user) UserBubble(message.text, pictures)
        else {
            if (details) {
                RunDetails(key, message)
                Line(color = c.divider.copy(alpha = .65f))
                Spacer(Modifier.height(28.dp))
            }
            val event = message.statusText()
            if (event.isNotBlank()) {
                SelectionContainer {
                    Label(event,13,if (message.kind in listOf("turn-error","max-tokens")) c.warn else c.sub,
                        modifier=Modifier.padding(horizontal=12.dp,vertical=8.dp))
                }
            }
            if (message.text.isNotEmpty() && event != message.text) Box(Modifier.padding(horizontal = 14.dp)) {
                CompositionLocalProvider(LocalPictures provides files) { Markdown(message.text, key) }
            }
        }
        for (file in attachments) {
            if (file.image) InlinePicture(file,files)
            else {
                Row(Modifier.padding(vertical = 5.dp).background(c.card, RoundedCornerShape(10.dp))
                    .clickable { p.visit(file) }.padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                    Glyph(R.drawable.ic_fileoutline16, 18, c.blue)
                    Label(file.name, 14, c.accent, modifier = Modifier.padding(start = 8.dp), lines = 1)
                }
            }
        }
        p.writtenFiles[key to message.id]?.let { file ->
            RowItem(tr(R.string.extra_write_card).replace("{name}",file.name),file.path,
                icon=R.drawable.ic_fileoutline16) {p.visit(file)}
        }
        if (progress) Spacer(Modifier.height(20.dp))
        else if (message.text.isNotEmpty() || files.isNotEmpty()) Row(Modifier.align(Alignment.End).padding(top = 6.dp, bottom = if (message.user) 4.dp else 8.dp),
            verticalAlignment = Alignment.CenterVertically) {
            if (!message.user) Box(Modifier.size(38.dp).clip(CircleShape).combinedClickable(
                onClick={context.copyText(message.text)},onLongClickLabel=tr(R.string.extra_write_action),
                onLongClick=if(message.text.isBlank()) null else ({
                    p.answerFile=AnswerFile(key,message)
                    p.panel=Panel.SaveAnswer
                })
            ),contentAlignment=Alignment.Center) {
                Glyph(R.drawable.ic_copyoutline16,16,label=tr(R.string.ui_chat_bubble_copyanswer))
            }
            if (!message.user && message.text.isNotBlank() && reader.available) {
                val active = reader.selected == message.id
                Action(if (active) R.drawable.ic_stopsquare else R.drawable.ic_audiooutline16,
                    tr(if (active) R.string.ui_chat_composer_stop else R.string.extra_speak),16,
                    if (active) c.blue else c.sub,38) { reader.toggle(message) }
            }
            Action(if (bookmarked) R.drawable.ic_bookmarkfill16 else R.drawable.ic_bookmarkoutline16,
                if (bookmarked) tr(R.string.extra_saved) else tr(R.string.ui_bookmarks_action_save), 16, c.sub, 38) {
                p.favorite(message,links=files)
            }
            if (message.user) Action(R.drawable.ic_copyoutline16, tr(R.string.pilot_copy_prompt), 16, box = 38) { context.copyText(message.text) }
            else {
                if (message.files.isNotEmpty() && files.any { Artifact(it,message.turn).eligible })
                    Action(R.drawable.ic_folderoutline18,tr(R.string.extra_art_menua11y),16,c.sub,38) {
                        p.showArtifacts(files.map { Artifact(it,message.turn) })
                    }
                Action(R.drawable.pilot_share, tr(R.string.ui_chat_bubble_createbranch), 16, box = 38) { p.forkAt(key,message.seq) }
                Label(shortTime(message.time), 10.5, c.muted, modifier = Modifier.padding(start = 7.dp, end = 14.dp))
            }
        }
    }
}


@Composable
private fun RunDetails(key: ThreadKey, message: Message) {
    val p = P
    val tr = LocalWords.current
    var response by remember(key,message.turn) { mutableStateOf<Json?>(null) }
    var failed by remember(key,message.turn) { mutableStateOf(false) }
    var retry by remember(key,message.turn) { mutableIntStateOf(0) }
    LaunchedEffect(key,message.turn,retry) {
        failed = false
        try {
            val args = key.params().apply {
                if (message.source.has("turn") || message.turn > 0) put("turn",message.turn)
            }
            response = p.client(key.device).get("/session/run-timeline",args)
        } catch (e: CancellationException) { throw e }
        catch (_: Exception) { failed = true }
    }
    val display = remember(response,message.process) { runSteps(response,message) }
    Column(Modifier.padding(start = 12.dp, end = 12.dp, top = 10.dp)) {
        if (response == null && !failed && display.isEmpty()) LinearProgressIndicator()
        display.forEachIndexed { index,step -> key(step.id,index) { TimelineRow(key,step) } }
        if (display.isEmpty() && failed && message.changes.isEmpty()) Row(verticalAlignment = Alignment.CenterVertically) {
            Label(tr(R.string.pilot_no_steps),13,C.sub,modifier = Modifier.weight(1f))
            TextButton(onClick = { retry++ }) { Text(tr(R.string.ui_common_retry)) }
        }
        for (change in message.changes) {
            val path = change.str("path","file","name")
            if (path.isBlank()) continue
            Row(Modifier.fillMaxWidth().clickable { p.visit(RemoteFile.link(key,path)) }.padding(vertical=6.dp)) {
                Label(path,13,C.accent,modifier=Modifier.weight(1f),lines=2)
                if (change.has("added")) Label("+${change.optInt("added")}",12,C.success)
                if (change.has("removed")) Label(" −${change.optInt("removed")}",12,C.warn)
            }
        }
    }
}

@Composable
private fun TimelineRow(key: ThreadKey,step: RunStep) {
    val p = P
    val tr = LocalWords.current
    var expanded by remember { mutableStateOf(false) }
    var retry by remember { mutableIntStateOf(0) }
    var value by remember { mutableStateOf<Json?>(null) }
    var error by remember { mutableStateOf("") }
    val args = remember(key,step) { step.request(key) }
    Row(Modifier.fillMaxWidth().clickable(enabled = args != null) { expanded = !expanded }.padding(vertical=8.dp),
        verticalAlignment=Alignment.CenterVertically) {
        val color = when (step.state) {
            "error" -> C.warn
            "running" -> C.accent
            "ok" -> C.success
            else -> C.muted
        }
        if (step.kind == "activity") Label("›_",12,C.sub)
        else if (step.state == "running") CircularProgressIndicator(Modifier.size(10.dp),color,strokeWidth = 1.dp)
        else Box(Modifier.padding(2.dp).size(6.dp).background(color,CircleShape))
        Label(step.title,13,C.sub,modifier=Modifier.weight(1f).padding(horizontal=9.dp),lines=if (expanded) Int.MAX_VALUE else 2)
        if (step.elapsed >= 0) Label(if (step.elapsed < 1000) "${step.elapsed} ms" else tr.duration(step.elapsed),11,C.muted)
        if (args != null) Glyph(R.drawable.ic_chevrondownoutline14,12,modifier=Modifier.padding(start=6.dp).rotate(if (expanded) 180f else 0f))
    }
    if (expanded && args != null) {
        LaunchedEffect(key,step.state,retry) {
            if (value != null && value?.str("state") != "running") return@LaunchedEffect
            error = ""
            try { value = p.client(key.device).get("/session/step",args).getJSONObject("step") }
            catch (e: CancellationException) { throw e }
            catch (e: Exception) { error = p.message(e) }
        }
        val detail = value
        if (error.isNotBlank()) Row(verticalAlignment=Alignment.CenterVertically) {
            Label(error,12,C.sub,modifier=Modifier.weight(1f))
            TextButton(onClick={retry++}) { Text(tr(R.string.ui_common_retry)) }
        } else if (detail == null) LinearProgressIndicator()
        else Column(Modifier.padding(start=18.dp,bottom=8.dp),verticalArrangement=Arrangement.spacedBy(6.dp)) {
            val raw = detail.str("argsRaw")
            if (raw.isNotEmpty()) CodeBox("json",raw)
            val text = detail.str("text","output")
            if (text.isNotEmpty()) SelectionContainer { Label(text,13,C.sub,height=20) }
            for (diff in detail.rows("diffs")) {
                val name = diff.str("name","filePath","path")
                if (name.isNotBlank()) Label(name,13,C.accent)
                CodeBox("diff",diff.str("diff","patch","text",fallback = diff.toString(2)))
            }
            if (detail.optBoolean("truncated")) Label(tr(R.string.pilot_truncated),11,C.muted)
        }
    }
}
