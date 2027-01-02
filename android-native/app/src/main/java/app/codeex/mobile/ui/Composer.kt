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
fun Composer(boardPreview: Boolean = false) {
    val tr = LocalWords.current
    val p = P
    val c = C
    val focus = LocalFocusManager.current
    val density = LocalDensity.current
    val hasKeyboard = WindowInsets.ime.getBottom(density) > 0
    val tablet=LocalWideHome.current
    val session = if (boardPreview) null else p.selected
    val address = p.draftIdFor(session)
    val attachments = p.draftAttachments[address].orEmpty()
    val permission = p.permissionFor(session)
    val choices = p.permissionChoicesFor(session)
    val running = !boardPreview && p.running
    val suggestion = if (boardPreview) "" else p.suggestion
    Column(Modifier.widthIn(max = if(tablet) 804.dp else 780.dp).fillMaxWidth().padding(horizontal = 12.dp)
        .padding(bottom = if (hasKeyboard) 8.dp else 22.dp)) {
        val card = if (boardPreview) null else p.pendingCard
        if (card != null) {
            QuestionDock(card)
            return@Column
        }
        if (session == null) ProjectSelectors() else SessionControls()
        val border = RoundedCornerShape(24.dp)
        val progress = p.progressByDraft[address]
        Box(Modifier.fillMaxWidth().shadow(2.dp,border,ambientColor=Color(0xff41414b),spotColor=Color(0xff41414b))
            .clip(border).background(c.card).border(1.dp,c.divider,border)) {
            if(p.options.enabled("backgroundComposer")) Wallpaper(Modifier.matchParentSize())
            Column(Modifier.fillMaxWidth().padding(top = 14.dp, bottom = 12.dp)) {
                if (progress != null) LinearProgressIndicator({ progress }, Modifier.fillMaxWidth().padding(horizontal = 14.dp))
                if (attachments.isNotEmpty()) {
                    key(address) {
                        DraftAttachments(address,attachments,p.draftPhotos) { removed ->
                            val latest = p.draftAttachments[address].orEmpty()
                            if (removed in latest) p.setAttachments(address,latest.filterNot { it === removed })
                        }
                    }
                }
                key(address) { DraftEditor(address,boardPreview,running,suggestion) }
                Spacer(Modifier.height(12.dp))
                Row(Modifier.fillMaxWidth().padding(horizontal = 10.dp).heightIn(min = 36.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    val token = p.draftToken?.takeIf { !boardPreview && it.draft == address && it.source == p.composerText }
                    Action(if (p.panel == Panel.Attach || token?.slash == true) R.drawable.ic_closeoutline16 else R.drawable.ic_plusoutline16,
                        tr(R.string.ui_chat_launcher_sectionadd), 16, c.text, 28, Modifier.background(c.soft, CircleShape)) {
                        focus.clearFocus()
                        if (token?.slash == true) p.complete(token,"")
                        else p.panel = if (p.panel == Panel.Attach) Panel.None else Panel.Attach
                    }
                    Spacer(Modifier.width(5.dp))
                    val icon = when (permission) {
                        "read-only" -> R.drawable.ic_permissionreadonly
                        "danger-full-access" -> R.drawable.ic_permissionfullaccess
                        else -> R.drawable.ic_permissionworkspacewrite
                    }
                    if(choices.isNotEmpty() && tablet && LocalChatWidth.current>=510.dp) {
                        Row(Modifier.height(34.dp).widthIn(max=182.dp).flatTap {
                            focus.clearFocus()
                            p.selected?.let {p.loadInfo(it)}
                            p.panel=Panel.Permission
                        },verticalAlignment=Alignment.CenterVertically) {
                            Glyph(icon,17,c.sub,tr(R.string.ui_chat_launcher_command_permission))
                            val title=when(permission) {
                                "read-only" -> tr(R.string.ui_chat_permission_readonly)
                                "danger-full-access" -> tr(R.string.ui_chat_permission_fullaccess)
                                else -> tr(R.string.ui_chat_permission_workspacewrite)
                            }
                            Label(choices.firstOrNull {it.value==permission}?.label?.ifEmpty {title}?:title,
                                12,c.sub,modifier=Modifier.weight(1f,false).padding(horizontal=5.dp),lines=1)
                            Glyph(R.drawable.ic_chevrondownoutline14,11)
                        }
                    } else if (choices.isNotEmpty()) Action(icon, tr(R.string.ui_chat_launcher_command_permission), 17, c.sub, 34) {
                        focus.clearFocus()
                        p.selected?.let { p.loadInfo(it) }
                        p.panel = Panel.Permission
                    }
                    Spacer(Modifier.weight(1f))
                    val selected = p.modelFor(session)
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
                    val canSend = (!p.drafts[address].isNullOrBlank() || suggestion.isNotBlank() || attachments.isNotEmpty()) &&
                        !p.sending && progress == null && p.owner.isNotEmpty()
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

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun ProjectSelectors() {
    val tr = LocalWords.current
    val p = P
    val vm = p.device
    val multiple = p.devices.count { p.enabled(it.id) } > 1
    val icon = when (vm?.credentials?.str("hostPlatform")) {
        "linux" -> R.drawable.ic_linux16
        "darwin" -> R.drawable.ic_apple16
        else -> R.drawable.ic_windows16
    }
    FlowRow(Modifier.fillMaxWidth().padding(start = 9.dp, end = 12.dp, bottom = 6.dp),
        horizontalArrangement = Arrangement.spacedBy(16.dp)) {
        if (multiple || vm == null) Row(Modifier.widthIn(max = 112.dp).height(38.dp).flatTap { p.panel = Panel.Host },
            verticalAlignment = Alignment.CenterVertically) {
            Glyph(icon, 13, C.text)
            Spacer(Modifier.width(5.dp))
            Label(vm?.name ?: tr(R.string.pilot_pick_computer), 12, C.text, FontWeight.Medium, Modifier.weight(1f, false), 1)
            Spacer(Modifier.width(5.dp))
            Glyph(R.drawable.ic_chevrondownoutline14, 11)
        }
        if (vm != null) Row(Modifier.height(38.dp).flatTap { p.panel = Panel.Service },
            verticalAlignment = Alignment.CenterVertically) {
            Glyph(R.drawable.ic_sparkleoutline14, 14, C.text)
            Spacer(Modifier.width(5.dp))
            Label(if (p.codex) "Codex" else "DSH", 12, C.text, FontWeight.Medium)
            Spacer(Modifier.width(5.dp))
            Glyph(R.drawable.ic_chevrondownoutline14, 11)
        }
        Row(Modifier.heightIn(min = 38.dp).flatTap { p.panel = Panel.Workspace },
            verticalAlignment = Alignment.CenterVertically) {
            Glyph(R.drawable.ic_folderoutline18, 15, C.text)
            Spacer(Modifier.width(4.dp))
            Label(p.workspaceRow?.title ?: tr(R.string.ui_netdiag_insight_aidefaultworkspace), 12, C.text, FontWeight.Medium, Modifier.weight(1f, false))
            Spacer(Modifier.width(5.dp))
            Glyph(R.drawable.ic_chevrondownoutline14, 11)
        }
    }
}

@Composable
private fun DraftEditor(address: String, preview: Boolean, running: Boolean, hint: String) {
    val tr = LocalWords.current
    val p = P
    val draft = p.drafts[address].orEmpty()
    val span = p.longDraftFor(address)
    val value = span?.outside(draft) ?: draft
    if (span != null) LongTextCard(address,draft,span,p::editLongDraft)
    val enabled = p.options.enabled("enter")
    val focus = remember { FocusRequester() }
    val keyboard = LocalSoftwareKeyboardController.current
    var field by remember { mutableStateOf(TextFieldValue(value, TextRange(value.length))) }
    var focused by remember { mutableStateOf(false) }
    // A drag must not steal focus or clear the active chat's completion token.
    if (!preview) {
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
    }
    var delayed by remember { mutableStateOf<Job?>(null) }
    val scope = rememberCoroutineScope()
    LaunchedEffect(value,span) {
        if (field.text != value) {
            val position = p.insertedCaret?.takeIf { it.first == address }?.second ?: value.length
            if (!preview) p.insertedCaret = null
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
            running -> tr(R.string.pilot_steer_prompt)
            !preview && p.selected != null -> LocalWords.current(R.string.extra_chat_hint)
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
        enabled = !preview,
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
                        modifier = Modifier.padding(top = 1.dp, bottom = if (suggestion) 5.dp else 0.dp),
                        height = 22, lines = 3)
                }
                inner()
            }
        })
}
