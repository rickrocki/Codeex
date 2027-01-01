package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import kotlinx.coroutines.CancellationException

internal class PickRows {
    val sessions = mutableStateMapOf<ThreadKey,Conversation>()
    val projects = mutableStateMapOf<String,Workspace>()
    var enabled by mutableStateOf(false)
    fun clear() { enabled = false; sessions.clear(); projects.clear() }
    fun toggle(row: Conversation) {
        if (projects.isNotEmpty()) return
        if (sessions.remove(row.key) == null) sessions[row.key] = row
    }
    fun toggle(project: Workspace) {
        if (sessions.isNotEmpty()) return
        val slot = "${project.device}/${project.id}"
        if (projects.remove(slot) == null) projects[slot] = project
    }
}

@Composable
internal fun BoxScope.DrawerOptions(mode: DrawerMode, pick: PickRows, close: () -> Unit) {
    val p = P
    val tr = LocalWords.current
    val c = C
    val flat = mode == DrawerMode.Sessions
    val selected = p.options.enabled("orderRecent")
    Box(Modifier.fillMaxSize().flatTap { close() })
    Column(Modifier.align(Alignment.TopEnd).padding(top=if (flat) 76.dp else 42.dp,end=12.dp)
        .width(120.dp).heightIn(max=410.dp).shadow(9.dp,RoundedCornerShape(14.dp))
        .background(c.menu.copy(alpha=.94f)).border(.6.dp,c.border,RoundedCornerShape(14.dp))
        .flatTap {}.verticalScroll(rememberScrollState()).padding(horizontal=6.dp,vertical=6.dp)) {
        @Composable fun heading(text: String) {
            Label(text,11,c.sub,modifier=Modifier.padding(horizontal=8.dp,vertical=6.dp),lines=1)
        }
        @Composable fun option(text: String,on: Boolean=false, click: () -> Unit) {
            Row(Modifier.fillMaxWidth().heightIn(min=36.dp).clickable {
                click(); close()
            }.padding(horizontal=10.dp,vertical=7.dp),verticalAlignment=Alignment.CenterVertically) {
                Label(text,13,c.text,modifier=Modifier.weight(1f),lines=2)
                if (on) Glyph(R.drawable.ic_checkoutline16,14,c.text)
            }
        }
        heading(tr(R.string.extra_group_by))
        for ((type,label) in listOf(DrawerMode.Workspaces to R.string.extra_group_projects,
            DrawerMode.Tree to R.string.extra_group_tree,DrawerMode.Sessions to R.string.extra_group_sessions)) {
            option(tr(label),mode == type) {
                pick.clear()
                p.options.set("groupMode",type.option)
            }
        }
        if (!flat) {
            option(tr(R.string.extra_select)) { pick.enabled = true }
            Line()
            heading(tr(R.string.extra_order_by))
            option(tr(R.string.extra_order_manual),!selected) { p.options.set("orderRecent",false) }
            option(tr(R.string.extra_order_updated),selected) { p.options.set("orderRecent",true) }
        }
    }
}

@Composable
internal fun Tick(value: Boolean) {
    val shape = RoundedCornerShape(4.dp)
    Box(Modifier.size(14.dp).border(.8.dp,if (value) C.text else C.muted,shape)
        .semantics { selected = value },contentAlignment=Alignment.Center) {
        if (value) Glyph(R.drawable.ic_checkoutline16,12,C.text)
    }
}

@Composable
internal fun PickBar(pick: PickRows) {
    val p = P
    val tr = LocalWords.current
    val selected = pick.sessions.keys.toList()
    val projects = pick.projects.values.toList()
    var tag by remember { mutableStateOf(false) }
    var confirm by remember { mutableStateOf(false) }
    var busy by remember { mutableStateOf(false) }
    val count = when {
        projects.isNotEmpty() -> tr(R.string.extra_select_projects).replace("{count}",projects.size.toString())
        selected.isNotEmpty() -> tr(R.string.extra_select_sessions).replace("{count}",selected.size.toString())
        else -> tr(R.string.extra_select_hint)
    }
    Row(Modifier.fillMaxWidth().padding(horizontal=6.dp,vertical=4.dp).shadow(3.dp,RoundedCornerShape(16.dp))
        .background(C.menu).padding(horizontal=10.dp).heightIn(min=42.dp),verticalAlignment=Alignment.CenterVertically) {
        Label(count,11,C.sub,modifier=Modifier.weight(1f),lines=1)
        @Composable fun button(text: String, enabled: Boolean = true, action: () -> Unit) {
            Label(text,12,if (enabled && !busy) C.text else C.muted,FontWeight.Medium,
                modifier=Modifier.clickable(enabled=enabled && !busy,onClick=action).padding(9.dp,10.dp))
        }
        button(tr(R.string.extra_select_tag),projects.isNotEmpty() || selected.isNotEmpty()) { tag = true }
        if (projects.isNotEmpty()) button(tr(R.string.extra_select_remove)) { confirm = true }
        else button(tr(R.string.extra_select_read),selected.isNotEmpty()) {
            selected.forEach(p::markRead)
            pick.clear()
        }
        button(tr(R.string.ui_common_cancel)) { pick.clear() }
    }
    if (tag) EditTags(selected.map { "tag-session-${it.storage}" } + projects.map { "tag-project-${it.device}/${it.id}" }) {
        tag = false
    }
    if (confirm) Confirm(tr(R.string.extra_batch_remove_title),
        tr(R.string.extra_batch_remove_message).replace("{count}",projects.size.toString()),
        tr(R.string.extra_select_remove),{confirm=false}) {
        confirm = false
        busy = true
        p.launch {
            var failed = 0
            try {
                for (project in projects) {
                    try {
                        p.client(project.device).post("/workspace/delete",json("workspaceId" to project.id,"requestId" to newId()))
                        pick.projects.remove("${project.device}/${project.id}")
                    } catch (e: CancellationException) { throw e }
                    catch (_: Exception) { failed++ }
                }
            } finally {
                projects.map { it.device }.distinct().forEach { p.refresh(it) }
                if (failed == 0) pick.clear()
                else p.toast(tr(R.string.extra_batch_remove_partial).replace("{count}",failed.toString()))
                busy = false
            }
        }
    }
}

@Composable
internal fun EditTags(keys: List<String>,close: () -> Unit) {
    val p = P
    val tr = LocalWords.current
    val values = remember(keys) { keys.map { p.options.text(it) }.distinct() }
    var value by remember(keys) { mutableStateOf(values.singleOrNull().orEmpty()) }
    fun apply(value: String) {
        for (id in keys) p.options.set(id,value)
        close()
    }
    AlertDialog(onDismissRequest=close,containerColor=C.card,
        title={Label(tr(R.string.extra_select_tag),18,weight=FontWeight.Bold)},
        text={Entry(value,tr(R.string.extra_book_tags_hint),Modifier.fillMaxWidth()) { value=it }},
        confirmButton={TextButton(onClick={apply(value.trim())},enabled=value.isNotBlank()) {
            Label(tr(R.string.ui_common_save),15,C.accent)
        }},
        dismissButton={
            Row {
                if (values.any(String::isNotEmpty)) TextButton(onClick={apply("")}) {
                    Label(tr(R.string.extra_select_remove),15,C.warn)
                }
                TextButton(onClick=close) { Label(tr(R.string.ui_common_cancel),15,C.sub) }
            }
        })
}
