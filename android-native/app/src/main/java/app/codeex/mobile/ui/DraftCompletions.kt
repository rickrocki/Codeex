package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import kotlinx.coroutines.*

@Composable
fun DraftCompletions(token: DraftToken, modifier: Modifier = Modifier) {
    val p = P
    val key = p.selected
    val owner = p.owner
    val suggestions by produceState<Suggestions?>(null,token,key,owner) {
        value = null
        if (token.query.isNotEmpty()) delay(180)
        value = try { p.client(owner).suggestions(key,token) }
        catch (cancel: CancellationException) { throw cancel }
        catch (_: Exception) { Suggestions(unavailable=true) }
    }
    val result = suggestions
    val add = token.slash && token.query.isEmpty()
    if (token.slash && !add && result?.choices.isNullOrEmpty()) return
    Column(modifier.padding(horizontal=22.dp,vertical=10.dp).widthIn(max=560.dp).fillMaxWidth()
        .heightIn(max=294.dp).shadow(10.dp,RoundedCornerShape(14.dp)).background(C.card)
        .verticalScroll(rememberScrollState()).padding(vertical=6.dp)) {
        if (add) AddAttachment(token)
        if (result == null && !add) LinearProgressIndicator(Modifier.fillMaxWidth())
        if (!token.slash && result != null && result.choices.isEmpty()) {
            Label(LocalWords.current(if (result.unavailable) R.string.extra_no_mention else R.string.extra_mention_empty),
                12,C.sub,modifier=Modifier.padding(horizontal=14.dp,vertical=9.dp))
        }
        if (add && !result?.choices.isNullOrEmpty()) Line(12,12)
        for (item in result?.choices.orEmpty()) {
            val icon = when (item.type) {
                "file" -> R.drawable.ic_fileoutline16
                "folder" -> R.drawable.ic_folderoutline18
                "session" -> R.drawable.ic_newchatoutline16
                else -> R.drawable.ic_chevronrightoutline14
            }
            RowItem(item.label,item.detail,icon) { p.complete(token,item.value) }
        }
    }
}
