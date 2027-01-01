package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import app.codeex.mobile.R
import app.codeex.mobile.core.LongDraft

@Composable
internal fun LongTextCard(address: String, text: String, span: LongDraft,
                          replace: (String,String,String) -> Unit) {
    val words = LocalWords.current
    val c = C
    var editing by remember(address,span,text) { mutableStateOf(false) }
    val title = words(R.string.extra_long_text).replace("{count}",span.count.toString())
    val action = words(R.string.extra_long_edit).replace("{count}",span.count.toString())
    val sample = remember(text,span) {
        text.substring(span.start,minOf(span.end,span.start+160)).dropLastWhile { it.isHighSurrogate() }
    }
    val shape = RoundedCornerShape(10.dp)
    Column(Modifier.padding(horizontal = 16.dp).padding(bottom = 8.dp).fillMaxWidth()
        .clip(shape).background(c.soft).border(Dp.Hairline,c.divider,shape)
        .clickable(role = Role.Button, onClickLabel = action) { editing = true }
        .padding(horizontal = 12.dp,vertical = 8.dp)) {
        Label(title,14,c.text,FontWeight.SemiBold,height = 20)
        Label(sample,12,c.muted,lines = 2,height = 18)
    }
    if (editing) {
        val focus = remember { FocusRequester() }
        var body by remember { mutableStateOf(span.body(text)) }
        Dialog(onDismissRequest = { editing = false },properties = DialogProperties(
            usePlatformDefaultWidth = false,decorFitsSystemWindows = false)) {
            Column(Modifier.fillMaxSize().background(c.card).systemBarsPadding().imePadding()) {
                Top(words(R.string.extra_long_title),back = { editing = false },trailing = {
                    TextButton(onClick = { editing = false; replace(address,text,body) }) {
                        Label(words(R.string.extra_long_save),15,c.accent,FontWeight.SemiBold)
                    }
                })
                BasicTextField(body,{ body = it },Modifier.weight(1f).fillMaxWidth()
                    .padding(horizontal = 18.dp,vertical = 10.dp).focusRequester(focus),
                    textStyle = TextStyle(color=c.text,fontSize=16.sp,lineHeight=24.sp),
                    cursorBrush = SolidColor(c.accent))
            }
            LaunchedEffect(Unit) { focus.requestFocus() }
        }
    }
}
