package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.*
import app.codeex.mobile.state.Route
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

@Composable
fun IncomingShareSheet(share: IncomingShare) {
    val p = P
    val tr = LocalWords.current
    val context = LocalContext.current
    val hosts = p.devices.filter { p.enabled(it.id) }
    var host by remember(share,hosts) { mutableStateOf(hosts.firstOrNull { it.id == p.owner }?.id ?: hosts.firstOrNull()?.id.orEmpty()) }
    val catalog = p.catalogs[host] ?: Catalog()
    var selected by remember(share,host) { mutableStateOf(p.selected?.takeIf { it.device == host }) }
    var project by remember(share,host) { mutableStateOf(if (p.owner == host) p.workspace else "") }
    var query by remember(share) { mutableStateOf("") }
    val files by produceState<List<String>>(emptyList(),share) {
        value = withContext(Dispatchers.IO) { share.files.map { context.nameOf(it) } }
    }
    val target = selected
    val close = { p.incoming = null }
    BackHandler { close() }
    Bottom(tr(R.string.pilot_share_to),close) {
        Column(Modifier.weight(1f,false).verticalScroll(rememberScrollState())) {
            if (share.text.isNotBlank()) Label(share.text,14,C.sub,lines = 4)
            for (name in files) RowItem(name, icon=R.drawable.ic_fileoutline16)
            if (hosts.size > 1) Row(Modifier.horizontalScroll(rememberScrollState())) {
                for (device in hosts) TextButton(onClick = { host = device.id }) {
                    Label(device.name,14,if (device.id == host) C.accent else C.sub)
                }
            }
            if (hosts.isEmpty()) RowItem(tr(R.string.pilot_add_device),icon=R.drawable.ic_plusoutline16) { p.show(Route.Pair) }
            else {
                Entry(query,tr(R.string.pilot_search_threads),Modifier.fillMaxWidth().padding(vertical = 8.dp),true) { query = it }
                val projects = catalog.workspaces
                val newWorkspace = projects.find { it.id == project } ?: projects.firstOrNull()
                if (query.isBlank()) {
                    RowItem(tr(R.string.ui_misc_share_tab_new),newWorkspace?.title.orEmpty(),R.drawable.ic_newchatoutline16,
                        trailing = { if (target == null) Glyph(R.drawable.ic_checkoutline16,16,C.accent) }) { selected = null }
                    if (target == null && projects.size > 1) Row(Modifier.horizontalScroll(rememberScrollState())) {
                        for (ws in projects) TextButton(onClick = { project = ws.id }) {
                            Label(ws.title,13,if (ws == newWorkspace) C.accent else C.sub)
                        }
                    }
                }
                val rows = catalog.sessions.asSequence().filter { !it.archived &&
                    (it.title.contains(query,true) || p.detail(it).contains(query,true)) }.sortedWith(recentOrder)
                for (row in rows.take(if (query.isBlank()) 10 else 50)) {
                    RowItem(row.title,p.detail(row),trailing = {
                        if (row.key == target) Glyph(R.drawable.ic_checkoutline16,16,C.accent)
                    }) { selected = row.key }
                }
            }
        }
        Spacer(Modifier.height(8.dp))
        Primary(if (share.files.isEmpty()) tr(R.string.pilot_add_draft) else tr(R.string.pilot_upload_draft),
            host.isNotEmpty() && p.attachmentProgress == null && files.size == share.files.size) {
            if (target != null) p.open(target)
            else p.newChat(host,catalog.workspaces.find { it.id == project }?.id ?: catalog.workspaces.firstOrNull()?.id.orEmpty())
            if (p.owner == host && p.selected == target) {
                p.acceptShared(share.text)
                if (share.files.isNotEmpty()) p.attach(context.applicationContext,share.files,false)
            }
        }
        Spacer(Modifier.height(12.dp))
    }
}
