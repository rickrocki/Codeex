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

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.text.selection.SelectionContainer

@Composable
fun DirectoryPicker() {
    val tr = LocalWords.current
    val p=P
    val host=p.target
    var directory by remember { mutableStateOf("") }
    var name by remember { mutableStateOf(false) }
    var listing by remember { mutableStateOf<Json?>(null) }
    var error by remember { mutableStateOf("") }
    val stack = remember { mutableStateListOf<String>() }
    fun open(next:String) { stack+=directory; directory=next }
    fun up() { if(stack.isEmpty())p.panel=Panel.None else directory=stack.removeAt(stack.lastIndex) }
    BackHandler { up() }
    LaunchedEffect(directory) {
        error="";listing=null
        try { listing=p.client(host).get("/directory/list",json("path" to directory)).obj("listing") }
        catch(e:Exception) { error=p.message(e) }
    }
    Bottom(tr(R.string.ui_dir_add)) {
        val path=listing?.str("path").orEmpty()
        Row(verticalAlignment=Alignment.CenterVertically) {
            Action(R.drawable.ic_arrowleftoutline18,tr(R.string.pilot_file_parent),16) { up() }
            Label(path,13,C.sub,modifier=Modifier.weight(1f),lines=2)
            Action(R.drawable.ic_projectaddoutline16,tr(R.string.ui_dir_newfolder),20,C.accent) { name=true }
        }
        if(error.isNotEmpty())Label(error,14,C.warn)
        LazyColumn(Modifier.fillMaxWidth().heightIn(max=370.dp)) {
            items(listing?.rows("entries").orEmpty()) { entry ->
                RowItem(entry.str("name"),icon=R.drawable.ic_folderoutline18) { open(entry.str("path")) }
            }
        }
        Spacer(Modifier.height(8.dp))
        Primary(tr(R.string.pilot_file_choose),path.isNotBlank()) { p.saveWorkspace(host,path) }
        Spacer(Modifier.height(13.dp))
        if(name) AskText(tr(R.string.ui_dir_newfolder),"",tr(R.string.ui_misc_schedule_editor_name),tr(R.string.ui_actioncard_verb_create),{name=false}) { text ->
            p.launch {
                val response=p.client(host).post("/directory/create",json("path" to path,"name" to text))
                name=false; open(response.getString("path"))
            }
        }
    }
}

@Composable
fun WorkspaceTools() {
    val p=P
    val host=p.target.ifBlank { p.owner }
    when(p.route) {
        Route.Statistics -> Statistics()
        Route.Diagnostics -> Inbox(host)
        Route.Files -> BrowseWorkspace(host)
        Route.Git -> GitDetails(host)
        else -> Unit
    }
}

@Composable
private fun Inbox(host:String) {
    val tr = LocalWords.current
    val p=P
    var stamp by remember { mutableIntStateOf(0) }
    var data by remember { mutableStateOf<Json?>(null) }
    var ask by remember { mutableStateOf(false) }
    var message by remember { mutableStateOf("") }
    LaunchedEffect(host,stamp) {
        try { data=p.client(host).get("/inbox/status") } catch(e:Exception) { message=p.message(e) }
    }
    PageLayout(tr(R.string.ui_drawer_archived_clearconfirm)) {
        SectionTitle(p.hostName(host))
        if(message.isNotEmpty()) Label(message,14,C.warn)
        data?.let { info ->
            val auto=info.optBoolean("autoClear")
            CardBox {
                RowItem(tr(R.string.pilot_inbox),tr(R.string.pilot_inbox_files,info.optLong("files"),fileSize(info.optLong("bytes"))))
                Line(16,16)
                RowItem(tr(R.string.ui_settings_cleanup_inbox_autotitle),trailing={Toggle(auto){
                    p.launch { p.client(host).post("/inbox/auto",json("enabled" to !auto));stamp++ }
                }})
                Line(16,16)
                RowItem(tr(R.string.pilot_inbox_cleanup),fileSize(info.optLong("deletableBytes")),color=C.warn) { ask=true }
            }
            if(ask) Confirm(tr(R.string.pilot_inbox_clear),tr(R.string.pilot_inbox_confirm,p.hostName(host),info.optLong("deletableFiles")),tr(R.string.ui_drawer_archived_clearconfirm),{ask=false}){
                p.launch { ask=false; p.client(host).post("/inbox/clear",json("confirm" to true)); stamp++ }
            }
        }
    }
}
