package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.Panel
import kotlinx.coroutines.CancellationException

@Composable
internal fun SaveAnswer(answer:AnswerFile) {
    val tr=LocalWords.current
    val p=P
    val key=answer.thread
    val body=answer.message.text
    var markdown by remember {mutableStateOf(true)}
    var name by remember {mutableStateOf(suggestedAnswerName(body,true))}
    var busy by remember {mutableStateOf(false)}
    var conflict by remember {mutableStateOf<String?>(null)}
    var error by remember {mutableStateOf("")}
    val tooLarge=remember(body) {body.toByteArray().size>256*1024}
    fun close() {
        if(busy || p.answerFile!=answer) return
        p.answerFile=null
        if(p.panel==Panel.SaveAnswer) p.panel=Panel.None
    }
    fun submit(replace:String?=null) {
        val destination=name.trim()
        if(busy || destination.isBlank() || tooLarge || p.selected!=key || (replace!=null && replace!=destination)) return
        val format=markdown
        conflict=null;error="";busy=true
        p.launch {
            try {
                val result=p.client(key.device).saveBody(key,destination,body,format,replace!=null)
                val item=RemoteFile(key,result.str("path",fallback=destination),size=result.optLong("bytes",-1),
                    mime=result.str("mediaType").substringBefore(';'))
                if(p.devices.any {it.id==key.device}) p.writtenFiles[key to answer.message.id]=item
                p.toast(tr(R.string.extra_write_saved).replace("{name}",item.name))
                busy=false
                close()
            } catch(e:CancellationException) {throw e}
            catch(e:HostError) {
                if(e.status==409 && e.code=="file-exists") conflict=destination
                else error=tr(when(e.code){
                    "outside-allowed","symlink-refused" -> R.string.extra_write_erroutside
                    "parent-missing" -> R.string.extra_write_errmissing
                    "no-cwd" -> R.string.extra_write_errnocwd
                    "too-large" -> R.string.extra_write_errtoolarge
                    else -> R.string.extra_write_errfailed
                })
            } catch(_:java.io.IOException) {
                error=tr(R.string.extra_write_erroffline)
            } catch(e:Exception) {error=p.message(e)}
            finally {busy=false}
        }
    }
    BackHandler {close()}
    Bottom(tr(R.string.extra_write_action),::close) {
        Column(Modifier.verticalScroll(rememberScrollState()).padding(bottom=17.dp),
            verticalArrangement=Arrangement.spacedBy(10.dp)) {
            Label(tr(R.string.extra_write_path),13,C.sub)
            Label(listOf(p.hostName(key.device),p.conversation?.cwd.orEmpty()).filter {it.isNotEmpty()}.joinToString(" · "),12,C.sub,lines=3)
            Entry(name,tr(R.string.extra_write_path),Modifier.fillMaxWidth()) {if(!busy) {name=it.take(4096);error=""}}
            Label(tr(R.string.extra_write_format),13,C.sub)
            Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(8.dp)) {
                for((value,label) in listOf(true to R.string.extra_write_markdown,false to R.string.extra_write_text)) {
                    Row(Modifier.weight(1f).clickable(enabled=!busy) {
                        val old=if(markdown) ".md" else ".txt"
                        val ext=if(value) ".md" else ".txt"
                        if(name.endsWith(old,true)) name=name.dropLast(old.length)+ext
                        markdown=value
                    }.padding(vertical=9.dp),verticalAlignment=Alignment.CenterVertically) {
                        Tick(value==markdown)
                        Label(tr(label),15,modifier=Modifier.padding(start=9.dp))
                    }
                }
            }
            if(tooLarge) Label(tr(R.string.extra_write_errtoolarge),14,C.warn)
            else if(error.isNotEmpty()) Label(error,14,C.warn)
            Primary(tr(if(busy) R.string.extra_write_saving else R.string.ui_common_save),
                !busy && !tooLarge && name.isNotBlank()) {submit()}
        }
    }
    val existing=conflict
    if(existing!=null) Confirm(tr(R.string.extra_write_errexists),p.hostName(key.device)+"\n"+existing+"\n\n"+tr(R.string.extra_overwrite_hint),
        tr(R.string.extra_overwrite),{conflict=null}) {submit(existing)}
}
