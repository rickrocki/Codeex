package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.viewer
import app.codeex.mobile.state.*
import java.io.File
import kotlinx.coroutines.*

@Composable
fun ArtifactSheet() {
    val p = P
    val tr = LocalWords.current
    val scope = rememberCoroutineScope()
    val context = LocalContext.current
    val key = p.selected ?: return
    val artifacts = p.artifacts
    val picked = remember(artifacts) { mutableStateMapOf<String,Boolean>() }
    var group by remember { mutableStateOf("") }
    var files by remember { mutableStateOf(emptyMap<String,FileStatus>()) }
    var refresh by remember { mutableIntStateOf(0) }
    var error by remember { mutableStateOf("") }
    var job by remember { mutableStateOf<Job?>(null) }
    var written by remember { mutableLongStateOf(0L) }
    var ready by remember { mutableStateOf<File?>(null) }
    var loading by remember { mutableStateOf(true) }
    val visible = artifacts.filter { group.isEmpty() || it.group == group }
    val available = visible.filter { files[it.file.path]?.status == "ok" }
    val selected = artifacts.filter { picked.containsKey(it.file.path) }
    val all = available.isNotEmpty() && available.all { picked.containsKey(it.file.path) }
    val save = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/zip")) { uri ->
        val current = ready
        if (current != null && uri != null) p.launch {
            withContext(Dispatchers.IO) {
                context.contentResolver.openOutputStream(uri)?.use { out ->
                    current.inputStream().use { it.copyTo(out) }
                } ?: error(tr(R.string.pilot_file_save_failed))
            }
            p.toast(tr(R.string.extra_art_saved))
        }
    }
    fun exit() {
        when {
            job != null -> job?.cancel()
            ready != null -> ready = null
            else -> { p.panel = Panel.None; p.artifacts = emptyList() }
        }
    }
    BackHandler { exit() }
    LaunchedEffect(key,artifacts,refresh) {
        loading=true
        error=""
        try {
            files = p.client(key.device).inspectFiles(key,artifacts.map { it.file.path })
            picked.keys.toList().filter { files[it]?.status != "ok" }.forEach { picked.remove(it) }
        } catch (e: CancellationException) { throw e }
        catch (e: Exception) { error=p.message(e) }
        finally { loading=false }
    }
    fun pack() {
        if (job != null || selected.isEmpty()) return
        val folder = tr(R.string.extra_art_folder)
        val other = tr(R.string.extra_art_other)
        job = scope.launch {
            error=""
            written=0
            try {
                val dir = File(context.cacheDir,"shared/archives")
                val result = p.client(key.device).archive(key,selected,dir,
                    { turn -> if (turn > 0) folder.replace("{turn}",turn.toString()) else other }) {
                    if (it-written >= 128*1024L) written=it
                }
                ready = result
            } catch (e: CancellationException) { throw e }
            catch (e: Exception) { error = p.message(e) }
            finally { job=null }
        }
    }
    Bottom(tr(R.string.extra_art_title),::exit) {
        val bundle = ready
        if (bundle != null) {
            RowItem(tr(R.string.extra_art_action_save),fileSize(bundle.length()),R.drawable.ic_downloadoutline16) {
                save.launch("Pilot-${System.currentTimeMillis()}.zip")
            }
            RowItem(tr(R.string.ui_artifacts_action_share),icon=R.drawable.ic_shareoutline16) {
                context.viewer(bundle,true)
            }
            Spacer(Modifier.height(18.dp))
            return@Bottom
        }
        Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),horizontalArrangement=Arrangement.spacedBy(6.dp)) {
            for ((value,title) in listOf("" to R.string.extra_book_all_types,"doc" to R.string.extra_art_group_doc,
                "sheet" to R.string.extra_art_group_sheet,"image" to R.string.extra_art_group_image,
                "media" to R.string.extra_art_group_media,"web" to R.string.extra_art_group_web,
                "other" to R.string.extra_art_group_other)) {
                if (value.isNotEmpty() && artifacts.none { it.group == value }) continue
                val on = value == group
                Label(tr(title),13,if (on) C.accent else C.sub,FontWeight.Medium,
                    Modifier.background(if (on) C.surface else C.soft,RoundedCornerShape(14.dp))
                        .flatTap { group=value }.padding(horizontal=13.dp,vertical=7.dp))
            }
        }
        Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically) {
            Label("${selected.size} / ${artifacts.size}",13,C.sub,modifier=Modifier.weight(1f))
            if (loading) CircularProgressIndicator(Modifier.size(19.dp),strokeWidth=2.dp)
            TextButton(enabled=job==null && available.isNotEmpty(), onClick={
                if (all) available.forEach { picked.remove(it.file.path) }
                else for (item in available) if (picked.size<200) picked[item.file.path]=true
            }) { Label(tr(if (all) R.string.extra_art_deselect else R.string.extra_art_selectall),14,C.accent) }
        }
        LazyColumn(Modifier.fillMaxWidth().weight(1f,fill=false)) {
            items(visible,key={it.file.identity}) { item ->
                val file = item.file
                val info = files[file.path]
                val enabled = job==null && info?.status=="ok"
                val details = when (info?.status) {
                    "missing" -> tr(R.string.extra_art_state_missing)
                    "denied" -> tr(R.string.extra_art_state_denied)
                    "ok" -> fileSize(info.bytes)
                    else -> if (loading) "…" else tr(R.string.extra_art_state_unknown)
                }
                Row(Modifier.fillMaxWidth().clickable(enabled=enabled) {
                    if (picked.remove(file.path)==null && picked.size<200) picked[file.path]=true
                }.padding(vertical=10.dp),verticalAlignment=Alignment.CenterVertically) {
                    if (enabled || picked.containsKey(file.path)) Tick(picked.containsKey(file.path))
                    else Glyph(R.drawable.ic_fileoutline16,17,C.muted)
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Label(file.name,15,if(enabled) C.text else C.sub,lines=2)
                        val turn = if (item.turn>0) tr(R.string.extra_art_meta).replace("{turn}",item.turn.toString()) + " · " else ""
                        Label(turn+details,12,C.sub)
                    }
                    Action(R.drawable.ic_copyoutline16,tr(R.string.extra_art_action_copypath),16,box=34) {
                        context.copyText(file.path)
                    }
                    if (enabled) Action(R.drawable.ic_chevronrightoutline14,file.name,15,box=34) {
                        p.visit(file,visible.map { it.file }.filter { files[it.path]?.status=="ok" })
                    }
                }
                Line()
            }
        }
        if (error.isNotEmpty()) Row(verticalAlignment=Alignment.CenterVertically) {
            Label(error,13,C.warn,modifier=Modifier.weight(1f))
            TextButton(onClick={refresh++}) { Label(tr(R.string.extra_art_retry),14,C.accent) }
        }
        Spacer(Modifier.height(12.dp))
        if (job!=null) {
            LinearProgressIndicator(Modifier.fillMaxWidth())
            TextButton(onClick={job?.cancel()},modifier=Modifier.align(Alignment.CenterHorizontally)) {
                Label(tr(R.string.extra_art_cancelpack)+" · "+fileSize(written),14,C.accent)
            }
        } else Primary(if (selected.isEmpty()) tr(R.string.extra_art_packempty)
            else tr(R.string.extra_art_pack).replace("{count}",selected.size.toString()),
            !loading && selected.isNotEmpty()) { pack() }
        Spacer(Modifier.height(14.dp))
    }
}
