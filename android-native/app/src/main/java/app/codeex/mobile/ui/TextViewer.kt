package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.RemoteFile
import app.codeex.mobile.files.*
import java.io.File
import kotlinx.coroutines.*

@Composable
internal fun TextViewer(file:File,entry:RemoteFile) {
    val tr=LocalWords.current
    var loading by remember(file) {mutableStateOf(true)}
    val loaded by produceState<SourceText?>(null,file) {
        try {value=withContext(Dispatchers.IO) {SourceText.read(file)}}
        catch(e:java.io.IOException) {value=null}
        finally {loading=false}
    }
    val source=loaded
    if(loading) {LinearProgressIndicator(Modifier.fillMaxWidth());return}
    if(source==null) {
        Label(tr(R.string.extra_file_unsupported),14,C.sub,modifier=Modifier.padding(20.dp))
        return
    }
    val p=P
    val context=LocalContext.current
    val c=C
    val markdown=entry.name.substringAfterLast('.').lowercase() in setOf("md","markdown","mdx") &&
        source.canHighlight && source.lines.size<=2500
    var preview by remember(entry) {mutableStateOf(markdown && !entry.asSource)}
    var wrap by remember {mutableStateOf(false)}
    var finding by remember {mutableStateOf(false)}
    var query by remember {mutableStateOf("")}
    var index by remember {mutableIntStateOf(0)}
    val focus=LocalFocusManager.current
    val input=remember {FocusRequester()}
    val list=rememberLazyListState()
    val horizontal=rememberScrollState()
    val hits by produceState(emptyList<SourceHit>(),source,query) {
        value=emptyList()
        if(query.isNotEmpty()) {
            delay(100)
            value=withContext(Dispatchers.Default) {source.matches(query)}
        }
    }
    val marked=remember(hits) {hits.groupBy {it.row}}
    val selected=hits.getOrNull(index)
    fun step(delta:Int) {
        if(hits.isNotEmpty()) index=(index+delta+hits.size)%hits.size
    }
    fun close() {query="";index=0;finding=false;focus.clearFocus()}
    BackHandler(finding) {close()}
    LaunchedEffect(finding) {if(finding) input.requestFocus()}
    LaunchedEffect(selected,wrap) {
        selected?.let {match->
            list.scrollToItem(match.row)
            if(!wrap && match.start<12) horizontal.scrollTo(0)
        }
    }
    Column(Modifier.fillMaxSize().background(c.card).imePadding()) {
        Row(Modifier.fillMaxWidth().padding(horizontal=12.dp,vertical=6.dp),verticalAlignment=Alignment.CenterVertically) {
            Label(file.extension.uppercase().ifBlank {"TXT"},11.5,c.sub,modifier=Modifier.weight(1f),lines=1)
            Row(Modifier.weight(5f).horizontalScroll(rememberScrollState()),horizontalArrangement=Arrangement.spacedBy(4.dp,Alignment.End),
                verticalAlignment=Alignment.CenterVertically) {
                if(markdown) SourceButton(tr(if(preview) R.string.extra_directory_openascode else R.string.extra_file_preview)) {
                    close();preview=!preview
                }
                if(!preview) {
                    SourceButton(tr(R.string.extra_file_find),finding) {if(finding) close() else finding=true}
                    SourceButton(tr(R.string.extra_file_wrap),wrap) {wrap=!wrap}
                }
                if(source.canCopy) SourceButton(tr(R.string.extra_file_copy)) {
                    context.copyText(source.text)
                    p.toast(tr(R.string.extra_file_copied))
                }
            }
        }
        Line()
        if(preview) {
            Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(14.dp)) {Markdown(source.text,entry.key)}
            return@Column
        }
        if(finding) {
            Row(Modifier.fillMaxWidth().padding(horizontal=9.dp,vertical=4.dp),verticalAlignment=Alignment.CenterVertically) {
                Entry(query,tr(R.string.extra_file_find_ph),Modifier.weight(1f).focusRequester(input),onDone={step(1);focus.clearFocus()}) {
                    query=it.take(512);index=0
                }
                if(query.isNotEmpty()) Label(if(hits.isEmpty()) tr(R.string.extra_file_find_empty)
                    else "${index+1}/${hits.size}"+if(hits.size==10000) "+" else "",11,c.sub,modifier=Modifier.padding(start=4.dp),lines=1)
                Action(R.drawable.ic_chevrondownoutline14,tr(R.string.extra_file_find_prev),14,c.accent,32,Modifier.rotate(180f)) {step(-1)}
                Action(R.drawable.ic_chevrondownoutline14,tr(R.string.extra_file_find_next),14,c.accent,32) {step(1)}
                Action(R.drawable.ic_closeoutline16,tr(R.string.extra_file_find_close),14,c.sub,32) {close()}
            }
            Line()
        }
        if(!source.canHighlight) Label(tr(if(source.truncated) R.string.extra_file_truncated else R.string.extra_file_no_theme),
            11.5,c.sub,modifier=Modifier.padding(horizontal=12.dp,vertical=6.dp))
        val gutter=(source.lines.size.toString().length*8+20).dp
        val shift=if(wrap) Modifier else Modifier.horizontalScroll(horizontal)
        val scope=rememberCoroutineScope()
        SelectionContainer(Modifier.fillMaxSize()) {
            LazyColumn(Modifier.fillMaxSize().then(shift),state=list,contentPadding=PaddingValues(top=8.dp,bottom=32.dp)) {
                itemsIndexed(source.lines) { i,line ->
                    val active=selected?.takeIf {it.row==i}
                    val styled=remember(line,source,c,marked[i],active) {
                        val base=if(source.canHighlight) highlightSource(line.value,c) else AnnotatedString(line.value)
                        buildAnnotatedString {
                            append(base)
                            for(hit in marked[i].orEmpty()) {
                                val fill=if(hit==active) Color(0xffffad36) else Color(0xffffed87)
                                addStyle(SpanStyle(color=Color.Black,background=fill),hit.start,hit.end)
                            }
                        }
                    }
                    Row {
                        androidx.compose.foundation.text.selection.DisableSelection {
                            Text(line.number?.toString().orEmpty(),Modifier.width(gutter).padding(end=8.dp),
                                if(active==null)c.muted else c.blue,12.sp,fontFamily=FontFamily.Monospace,lineHeight=18.sp,textAlign=TextAlign.End)
                        }
                        Text(styled,Modifier.padding(end=16.dp),c.text,12.sp,fontFamily=FontFamily.Monospace,lineHeight=18.sp,
                            softWrap=wrap,onTextLayout={layout->
                                if(active!=null && !wrap && active.start<styled.length) {
                                    val target=(layout.getBoundingBox(active.start).left.toInt()-70).coerceAtLeast(0)
                                    scope.launch { horizontal.scrollTo(target) }
                                }
                            })
                    }
                }
            }
        }
    }
}

@Composable
private fun SourceButton(title:String,active:Boolean=false,click:()->Unit) {
    Label(title,12,if(active) C.onBlue else C.accent,modifier=Modifier.background(if(active) C.blue else C.soft,
        RoundedCornerShape(8.dp)).flatTap(click=click).padding(horizontal=8.dp,vertical=5.dp),lines=1)
}
