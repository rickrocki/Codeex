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

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import app.codeex.mobile.files.*
import java.io.File
import java.util.Locale

@Composable
fun Transfers() {
    val tr = LocalWords.current
    val p = P
    val context = LocalContext.current
    val hosts = p.devices.filter { p.enabled(it.id) }
    val host = hosts.find { it.id==p.transferOwner } ?: hosts.firstOrNull()
    var rows by remember(host) { mutableStateOf<List<Json>>(emptyList()) }
    var error by remember(host) { mutableStateOf("") }
    var reload by remember { mutableIntStateOf(0) }
    var current by remember { mutableStateOf("") }
    var done by remember { mutableLongStateOf(0L) }
    var size by remember { mutableLongStateOf(0L) }
    var start by remember { mutableLongStateOf(0L) }
    var busy by remember { mutableStateOf<Job?>(null) }
    var receive by remember { mutableStateOf<Json?>(null) }
    var remove by remember { mutableStateOf<Json?>(null) }
    val scope = rememberCoroutineScope()
    LaunchedEffect(reload,host) {
        if(host==null) return@LaunchedEffect
        while (isActive) {
            try {
                rows=p.client(host.id).transfer("list").rows("items")
                error=""
            } catch(e: CancellationException){throw e}
            catch(e:Exception) { error=p.message(e) }
            delay(8500)
        }
    }
    fun runJob(name:String, block:suspend (MobileClient)->Unit) {
        val target = host ?: return
        if(busy!=null)return
        current=name
        done=0
        size=0
        start=System.currentTimeMillis()
        error=""
        busy=scope.launch {
            try { block(p.client(target.id)); reload++ }
            catch(e:CancellationException){throw e}
            catch(e:Exception) { error=p.message(e) }
            finally { busy=null; current="" }
        }
    }
    val upload=rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri!=null) runJob(context.nameOf(uri)) { api ->
            val item=context.stage(uri,transfer=true)
            try {
                api.upload(item.file,item.name,true) { pos,total -> done=pos;size=total }
                p.toast(tr(R.string.pilot_file_sent))
            } finally { item.file.delete() }
        }
    }
    val save=rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("*/*")) { uri ->
        val item = receive
        if (uri!=null && item!=null) runJob(item.str("name")) { api ->
            val file=File.createTempFile("transfer-",".part",context.cacheDir)
            try {
                api.receive(item,file) { pos,total -> done=pos;size=total }
                withContext(Dispatchers.IO) {
                    context.contentResolver.openOutputStream(uri)?.use { output ->
                        file.inputStream().use { it.copyTo(output) }
                    } ?: error(tr(R.string.pilot_file_save_failed))
                }
                api.transfer("saved","id" to item.str("id"))
                p.toast(tr(R.string.pilot_file_saved))
            } finally {file.delete()}
        }
    }
    PageLayout(tr(R.string.pilot_file_transfer), trailing={
        Action(R.drawable.ic_reloadoutline16,tr(R.string.ui_common_refresh),18,C.blue){ reload++ }
    }) {
        if(hosts.size>1) Row(Modifier.horizontalScroll(rememberScrollState()).padding(top=8.dp),horizontalArrangement=Arrangement.spacedBy(6.dp)) {
            for (entry in hosts) Label(entry.name,13,if(entry.id==host?.id) C.accent else C.sub,modifier=Modifier
                .background(if (entry.id==host?.id) C.bubble else C.card, CircleShape)
                .clickable(enabled=busy==null) { p.transferOwner=entry.id }.padding(12.dp))
        }
        SectionTitle(tr(R.string.pilot_file_to))
        CardBox {
            RowItem(host?.name ?: tr(R.string.pilot_file_target),tr(R.string.pilot_file_limit),R.drawable.ic_devicegeneric16,
                trailing={
                    Action(R.drawable.ic_sendarrow,tr(R.string.pilot_file_send),20,Color.White,38,Modifier.background(C.blue,CircleShape)) {
                        if(busy==null && host!=null) upload.launch(arrayOf("*/*"))
                    }
                })
        }
        if (current.isNotBlank()) {
            SectionTitle(current)
            val elapsed=System.currentTimeMillis()-start
            LinearProgressIndicator({ if(size>0) done.toFloat()/size else 0f },Modifier.fillMaxWidth())
            Row(verticalAlignment=Alignment.CenterVertically) {
                Label(fileSize(done)+" / "+fileSize(size) + if (elapsed>1000) " · "+fileSize(done*1000/elapsed)+"/s" else "",
                    12,C.sub,modifier=Modifier.weight(1f))
                TextButton(onClick={busy?.cancel()}){Label(tr(R.string.pilot_file_cancel),13,C.warn)}
            }
        }
        if (error.isNotBlank()) Label(error,13,C.warn,modifier=Modifier.padding(top=10.dp))
        for ((direction,heading) in listOf("toPhone" to tr(R.string.pilot_file_in),"toDesktop" to tr(R.string.pilot_file_out))) {
            val items=rows.filter { it.str("direction")==direction }
            SectionTitle(heading)
            CardBox {
                if (items.isEmpty()) Label(tr(R.string.pilot_file_none),14,C.muted,modifier=Modifier.padding(20.dp))
                items.forEachIndexed { index, row ->
                    if(index>0)Line(15,15)
                    val saved=row.optLong("savedAt")>0
                    RowItem(row.str("name"),fileSize(row.optLong("size"))+" · "+
                        if (saved) tr(R.string.ui_chat_screen_saved) else shortTime(row.optLong("createdAt")),R.drawable.ic_fileoutline16,trailing={
                        Row {
                            if(direction=="toPhone")Action(R.drawable.ic_downloadoutline16,tr(R.string.ui_common_save),18,C.accent,34) {
                                if (busy==null) {receive=row;save.launch(row.str("name"))}
                            }
                            Action(R.drawable.ic_trashoutline16,tr(R.string.ui_edgerail_settings_remove),16,C.sub,30){ remove=row }
                        }
                    })
                }
            }
        }
    }
    remove?.let { item -> Confirm(tr(R.string.pilot_file_remove),tr(R.string.pilot_file_remove_ask,item.str("name")),tr(R.string.ui_edgerail_settings_remove),{remove=null}) {
        remove=null
        runJob(item.str("name")) { it.transfer("remove","id" to item.str("id")) }
    } }
}
