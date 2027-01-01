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

import android.view.KeyEvent
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.key.onPreviewKeyEvent
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import org.json.JSONArray

@Composable
fun Composer() {
    val tr = LocalWords.current
    val p = P
    val c = C
    val focus = LocalFocusManager.current
    val density = LocalDensity.current
    val hasKeyboard = WindowInsets.ime.getBottom(density) > 0
    val tablet=LocalWideHome.current
    Column(Modifier.widthIn(max = if(tablet) 804.dp else 780.dp).fillMaxWidth().padding(horizontal = 12.dp)
        .padding(bottom = if (hasKeyboard) 8.dp else 22.dp)) {
        val card = p.pendingCard
        if (card != null) {
            QuestionDock(card)
            return@Column
        }
        if (p.selected == null) ProjectSelectors() else SessionControls()
        val border = RoundedCornerShape(24.dp)
        val progress = p.attachmentProgress
        Box(Modifier.fillMaxWidth().shadow(2.dp,border,ambientColor=Color(0xff41414b),spotColor=Color(0xff41414b))
            .clip(border).background(c.card).border(1.dp,c.divider,border)) {
            if(p.options.enabled("backgroundComposer")) Wallpaper(Modifier.matchParentSize())
            Column(Modifier.fillMaxWidth().padding(top = 14.dp, bottom = 12.dp)) {
                if (progress != null) LinearProgressIndicator({ progress }, Modifier.fillMaxWidth().padding(horizontal = 14.dp))
                if (p.attachments.isNotEmpty()) {
                    val address = p.draftId
                    key(address) {
                        DraftAttachments(address,p.attachments,p.draftPhotos) { removed ->
                            val latest = p.draftAttachments[address].orEmpty()
                            if (removed in latest) p.setAttachments(address,latest.filterNot { it === removed })
                        }
                    }
                }
                key(p.draftId) { DraftEditor() }
                Spacer(Modifier.height(12.dp))
                Row(Modifier.fillMaxWidth().padding(horizontal = 10.dp).heightIn(min = 36.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    val token = p.draftToken?.takeIf { it.draft == p.draftId && it.source == p.composerText }
                    Action(if (p.panel == Panel.Attach || token?.slash == true) R.drawable.ic_closeoutline16 else R.drawable.ic_plusoutline16,
                        tr(R.string.ui_chat_launcher_sectionadd), 16, c.text, 28, Modifier.background(c.soft, CircleShape)) {
                        focus.clearFocus()
                        if (token?.slash == true) p.complete(token,"")
                        else p.panel = if (p.panel == Panel.Attach) Panel.None else Panel.Attach
                    }
                    Spacer(Modifier.width(5.dp))
                    val icon = when (p.permission) {
                        "read-only" -> R.drawable.ic_permissionreadonly
                        "danger-full-access" -> R.drawable.ic_permissionfullaccess
                        else -> R.drawable.ic_permissionworkspacewrite
                    }
                    if(p.permissionChoices.isNotEmpty() && tablet && LocalChatWidth.current>=510.dp) {
                        Row(Modifier.height(34.dp).widthIn(max=182.dp).flatTap {
                            focus.clearFocus()
                            p.selected?.let {p.loadInfo(it)}
                            p.panel=Panel.Permission
                        },verticalAlignment=Alignment.CenterVertically) {
                            Glyph(icon,17,c.sub,tr(R.string.ui_chat_launcher_command_permission))
                            val title=when(p.permission) {
                                "read-only" -> tr(R.string.ui_chat_permission_readonly)
                                "danger-full-access" -> tr(R.string.ui_chat_permission_fullaccess)
                                else -> tr(R.string.ui_chat_permission_workspacewrite)
                            }
                            Label(p.permissionChoices.firstOrNull {it.value==p.permission}?.label?.ifEmpty {title}?:title,
                                12,c.sub,modifier=Modifier.weight(1f,false).padding(horizontal=5.dp),lines=1)
                            Glyph(R.drawable.ic_chevrondownoutline14,11)
                        }
                    } else if (p.permissionChoices.isNotEmpty()) Action(icon, tr(R.string.ui_chat_launcher_command_permission), 17, c.sub, 34) {
                        focus.clearFocus()
                        p.selected?.let { p.loadInfo(it) }
                        p.panel = Panel.Permission
                    }
                    Spacer(Modifier.weight(1f))
                    val selected = p.model
                    val modelWidth=(LocalChatWidth.current-(if(tablet && LocalChatWidth.current>=510.dp) 340.dp else 175.dp))
                        .coerceIn(84.dp,189.dp)
                    Row(Modifier.widthIn(max = modelWidth).heightIn(min = 36.dp).flatTap {
                        focus.clearFocus()
                        p.loadModels()
                        p.panel = Panel.Model
                    }, verticalAlignment = Alignment.CenterVertically) {
                        Label(selected?.name ?: tr(R.string.ui_host_field_model), 12, c.sub, FontWeight.Medium, Modifier.weight(1f, false), 1)
                        if (!selected?.effort.isNullOrEmpty()) {
                            Label(selected!!.effortName, 12, Color(0xff536cff), FontWeight.Medium,
                                modifier = Modifier.padding(start = 4.dp), lines = 1)
                        }
                        Spacer(Modifier.width(5.dp))
                        Glyph(R.drawable.ic_chevrondownoutline14, 12)
                    }
                    Spacer(Modifier.width(10.dp))
                    val canSend = (p.draft.isNotBlank() || p.suggestion.isNotBlank() || p.attachments.isNotEmpty()) &&
                        !p.sending && progress == null && p.owner.isNotEmpty()
                    val running = p.running
                    val stop = running && !canSend && progress == null && !p.sending
                    val haptic = LocalHapticFeedback.current
                    Box(Modifier.size(34.dp).clip(CircleShape)
                        .background(if (stop) c.text else if (canSend) Color(0xff536eff) else Color(0xffb7c4ff))
                        .combinedClickable(enabled = canSend || stop, onLongClick = if (running && canSend && !p.codex)
                            ({ p.panel = Panel.BusySend }) else null, onClick = {
                            if (p.options.enabled("haptic")) haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            if (stop) p.stop() else {
                                if (p.selected == null && !p.draftMode) focus.clearFocus()
                                p.send()
                            }
                        }), contentAlignment = Alignment.Center) {
                        if (p.sending) CircularProgressIndicator(Modifier.size(17.dp), Color.White, strokeWidth = 2.dp)
                        else Glyph(if (stop) R.drawable.ic_stopsquare else R.drawable.ic_sendarrow, if (stop) 14 else 19,
                            if (stop) c.card else if (canSend) Color.White else Color.White.copy(alpha = .56f),
                            if (stop) tr(R.string.ui_chat_composer_stop) else if (running && !p.codex && !p.options.enabled("steer")) tr(R.string.pilot_queue_send)
                            else if (running) tr(R.string.pilot_steer) else tr(R.string.ui_chat_composer_send))
                    }
                }
            }
        }
    }
}

@Composable
internal fun ProjectSelectors() {
    val tr = LocalWords.current
    val p = P
    val vm = p.device
    val name = vm?.name ?: tr(R.string.pilot_pick_computer)
    val icon = when (vm?.credentials?.str("hostPlatform")) {
        "linux" -> R.drawable.ic_linux16
        "darwin" -> R.drawable.ic_apple16
        else -> R.drawable.ic_windows16
    }
    Row(Modifier.fillMaxWidth().padding(start = 9.dp, end = 12.dp, bottom = 6.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Row(Modifier.widthIn(max = 155.dp).height(38.dp).flatTap { p.panel = Panel.Host },
            verticalAlignment = Alignment.CenterVertically) {
            Glyph(icon, 13, C.text)
            Spacer(Modifier.width(5.dp))
            Label(name, 12, C.text, FontWeight.Medium, Modifier.weight(1f, false), 1)
            Spacer(Modifier.width(5.dp))
            Glyph(R.drawable.ic_chevrondownoutline14, 11)
        }
        Spacer(Modifier.width(24.dp))
        Row(Modifier.widthIn(max = (pilotWindowWidth().dp * .28f).coerceIn(90.dp,148.dp)).height(38.dp).flatTap { p.panel = Panel.Workspace },
            verticalAlignment = Alignment.CenterVertically) {
            Glyph(R.drawable.ic_folderoutline18, 15, C.text)
            Spacer(Modifier.width(4.dp))
            Label(p.workspaceRow?.title ?: tr(R.string.ui_netdiag_insight_aidefaultworkspace), 12, C.text, FontWeight.Medium, Modifier.weight(1f, false), 1)
            Spacer(Modifier.width(5.dp))
            Glyph(R.drawable.ic_chevrondownoutline14, 11)
        }
    }
}

@Composable
private fun DraftEditor() {
    val tr = LocalWords.current
    val p = P
    val value = p.composerText
    val span = p.longDraft
    if (span != null) LongTextCard(p.draftId,p.draft,span,p::editLongDraft)
    val hint = p.suggestion
    val enabled = p.options.enabled("enter")
    val focus = remember { FocusRequester() }
    val keyboard = LocalSoftwareKeyboardController.current
    var field by remember { mutableStateOf(TextFieldValue(value, TextRange(value.length))) }
    var focused by remember { mutableStateOf(false) }
    val address = p.draftId
    LaunchedEffect(p.focusDraft,address) {
        if (p.focusDraft == address) {
            focus.requestFocus()
            keyboard?.show()
            p.focusDraft = null
        }
    }
    DisposableEffect(address) {
        onDispose { if (p.draftToken?.draft == address) p.draftToken = null }
    }
    LaunchedEffect(field,focused) {
        p.draftToken = if (focused && field.selection.collapsed && field.composition == null)
            DraftToken.active(address,field.text,field.selection.end) else null
    }
    var delayed by remember { mutableStateOf<Job?>(null) }
    val scope = rememberCoroutineScope()
    LaunchedEffect(value,span) {
        if (field.text != value) {
            val position = p.insertedCaret?.takeIf { it.first == address }?.second ?: value.length
            p.insertedCaret = null
            field = TextFieldValue(value, TextRange(position.coerceIn(0,value.length)))
        }
    }
    fun acceptPrediction() {
        if (hint.isNotBlank() && hint == p.suggestion && p.draft.isBlank()) {
            p.write(hint)
            field = TextFieldValue(hint, TextRange(hint.length))
        }
        focus.requestFocus()
        keyboard?.show()
    }
    val showHint = if (span != null) tr(R.string.extra_long_hint) else hint.ifBlank {
        when {
            p.running -> tr(R.string.pilot_steer_prompt)
            p.selected != null -> LocalWords.current(R.string.extra_chat_hint)
            LocalWideHome.current -> LocalWords.current(R.string.extra_tablet_hint)
            else -> tr(R.string.pilot_prompt)
        }
    }
    BasicTextField(
        field, { edit ->
            delayed?.cancel()
            if (enabled && edit.text == field.text + "\n" && edit.composition == null) {
                p.send()
            } else {
                if (address != p.draftId) return@BasicTextField
                if (hint.isNotBlank() && edit.text == " " && edit.composition == null) {
                    field = edit
                    delayed = scope.launch {
                        delay(180)
                        if (field.text == " ") acceptPrediction()
                    }
                } else {
                    p.editComposer(edit.text)
                    val visible = p.composerText
                    field = if (visible == edit.text) edit else {
                        val caret = p.longDraft?.outsideOffset(edit.selection.end) ?: visible.length
                        TextFieldValue(visible,TextRange(caret.coerceIn(0,visible.length)))
                    }
                }
            }
        },
        modifier = Modifier.fillMaxWidth().padding(horizontal = 17.dp).heightIn(min = 42.dp)
            .focusRequester(focus).onFocusChanged { focused = it.isFocused }.onPreviewKeyEvent {
                val event = it.nativeKeyEvent
                if (event.keyCode == KeyEvent.KEYCODE_ENTER && !event.isShiftPressed && enabled &&
                    field.composition == null && event.action == KeyEvent.ACTION_DOWN) {
                    if (event.repeatCount == 0) p.send()
                    true
                } else false
            },
        maxLines = 8,
        textStyle = TextStyle(fontSize = 15.sp, lineHeight = 22.sp, color = C.text,
            platformStyle = PlatformTextStyle(includeFontPadding = false)),
        cursorBrush = SolidColor(C.blue),
        keyboardOptions = KeyboardOptions(imeAction = if (enabled) ImeAction.Send else ImeAction.Default),
        keyboardActions = KeyboardActions(onSend = { p.send() }),
        decorationBox = { inner ->
            Box(Modifier.fillMaxWidth()) {
                if (value.isEmpty()) {
                    val suggestion = hint.isNotEmpty()
                    Label(showHint, if (suggestion) 15 else 14, if (C.dark) C.muted else Color(0xff939ba6),
                        modifier = if (suggestion) Modifier.flatTap { acceptPrediction() }.padding(top=1.dp,bottom=5.dp)
                            else Modifier.padding(top=1.dp),
                        height = 22, lines = 3)
                }
                inner()
            }
        })
}
