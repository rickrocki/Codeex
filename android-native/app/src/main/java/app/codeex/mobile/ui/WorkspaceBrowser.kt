package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.*
import app.codeex.mobile.state.Panel
import kotlinx.coroutines.*
import java.text.DateFormat
import java.util.Date

@OptIn(ExperimentalFoundationApi::class)
@Composable
internal fun BrowseWorkspace(host:String,side:Workspace?=null) {
    val p=P
    val tr=LocalWords.current
    val context=LocalContext.current
    val project=side ?: p.overrideWorkspace?.takeIf {it.device==host} ?: return
    val scope=rememberCoroutineScope()
    val key=if(side!=null) p.selected?.takeIf {it.device==host && p.conversation?.workspace==project.id}
        ?: ThreadKey(host,"") else ThreadKey(host,"")
    val root=side?.path ?: p.fileStart
    var path by remember(host,root) {mutableStateOf(root)}
    val stack=remember(host,root) {mutableStateListOf<String>()}
    var folder by remember {mutableStateOf<WorkspaceFolder?>(null)}
    var error by remember {mutableStateOf("")}
    var epoch by remember {mutableIntStateOf(0)}
    var query by remember(path) {mutableStateOf("")}
    val list=rememberLazyListState()
    val hidden=p.options.enabled("showHidden")
    val modified=p.options.enabled("sortModified")
    var menu by remember {mutableStateOf(false)}
    var selecting by remember {mutableStateOf(false)}
    val chosen=remember(host,root) {mutableStateMapOf<String,DirectoryEntry>()}
    var action by remember {mutableStateOf<FileAction?>(null)}
    var choice by remember {mutableStateOf<DirectoryEntry?>(null)}
    var writing by remember {mutableStateOf(false)}
    var task by remember {mutableStateOf<Job?>(null)}
    var progress by remember {mutableFloatStateOf(-1f)}
    var operation by remember {mutableStateOf("")}
    var requested by remember {mutableStateOf<DirectoryEntry?>(null)}
    var uploadPath by remember {mutableStateOf("")}
    fun runTransfer(title:String, block:suspend ()->Unit) {
        if(task!=null) return
        operation=title;progress=-1f
        task=scope.launch(start=CoroutineStart.LAZY) {
            try { block() }
            catch(e:CancellationException) {throw e}
            catch(e:Exception) {p.toast(p.message(e))}
            finally {task=null;progress=-1f;epoch++}
        }
        task?.start()
    }
    fun report(bytes:Long,total:Long) {
        progress=if(total>0) (bytes.toDouble()/total).coerceIn(0.0,1.0).toFloat() else -1f
    }
    val upload=rememberLauncherForActivityResult(ActivityResultContracts.OpenMultipleDocuments()) { uris->
        val dest=uploadPath
        if(uris.isEmpty() || dest.isBlank()) return@rememberLauncherForActivityResult
        val selected=uris.distinct()
        runTransfer(tr(R.string.extra_directory_uploading)) {
            for ((i,uri) in selected.withIndex()) {
                val file=context.stage(uri)
                try {
                    operation="${i+1} / ${selected.size}  ${file.name}"
                    p.client(host).upload(file.file,file.name,false,dest=dest,journal=p.store.uploads,progress=::report)
                } finally {file.file.delete()}
            }
            p.toast(tr(R.string.extra_directory_uploaded).replace("{count}",selected.size.toString()))
        }
    }
    val save=rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/octet-stream")) { uri->
        val item=requested
        requested=null
        if(item!=null && uri!=null) runTransfer(item.name) {
            val local=p.fetchFile(item.file,progress=::report)
            withContext(Dispatchers.IO) {
                context.contentResolver.openOutputStream(uri)?.use { out -> local.inputStream().use {it.copyTo(out)} }
                    ?: error(tr(R.string.pilot_file_save_failed))
            }
            p.toast(tr(R.string.extra_directory_savedtophone))
        }
    }
    fun navigate(entry:DirectoryEntry) {
        stack+=path
        path=entry.file.path
        choice=null
    }
    fun select(entry:DirectoryEntry) {
        if(entry.reference==null) return p.toast(tr(R.string.extra_directory_referenceinvalid))
        if (chosen.remove(entry.file.path)==null) chosen[entry.file.path]=entry
    }
    fun up() {
        when {
            action!=null -> {action=null;choice=null}
            choice!=null -> choice=null
            menu -> menu=false
            selecting -> {selecting=false;chosen.clear()}
            query.isNotEmpty() -> query=""
            stack.isNotEmpty() -> path=stack.removeAt(stack.lastIndex)
            side!=null -> p.tabletFiles=false
            else -> p.back()
        }
    }
    BackHandler(p.panel==Panel.None) {up()}
    LaunchedEffect(path,epoch,key) {
        error=""
        if (folder?.path!=path || folder?.key!=key) folder=null
        try {folder=p.client(host).folder(key,path)}
        catch(e:CancellationException) {throw e}
        catch(e:Exception) {error=p.message(e)}
    }
    LaunchedEffect(path,query,modified,hidden) {list.scrollToItem(0)}
    val listing=folder
    val visible=remember(listing,query,hidden,modified) {listing?.visible(query,hidden,modified).orEmpty()}
    fun submit(name:String) {
        val op=action ?: return
        val here=listing ?: return
        if(writing) return
        if(op!=FileAction.Delete && !WorkspaceFolder.validName(name.trim())) {
            p.toast(tr(R.string.pilot_file_invalid_name))
            return
        }
        val entry=choice
        writing=true
        p.launch {
            try {
                p.client(host).changeFile(here,op,name,entry)
                if(entry!=null) chosen.remove(entry.file.path)
                action=null;choice=null;epoch++
            } finally {writing=false}
        }
    }
    Column(Modifier.fillMaxSize().background(C.background).pilotInsets().imePadding()) {
        Top(if(selecting) tr(R.string.extra_directory_selected).replace("{count}",chosen.size.toString())
            else tr(R.string.extra_directory_title),back=::up,trailing={
            if(selecting) TextButton(onClick={selecting=false;chosen.clear()}) {Label(tr(R.string.ui_common_cancel),14,C.accent)}
            else {
                Action(R.drawable.ic_reloadoutline16,tr(R.string.extra_directory_refresh),17,C.accent,34) {epoch++}
                Action(R.drawable.ic_ellipsisoutline16,tr(R.string.extra_directory_more),18,C.accent,36) {menu=true}
            }
        })
        Column(Modifier.padding(horizontal=14.dp)) {
            Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically) {
                Action(R.drawable.ic_folderoutline18,tr(R.string.extra_directory_projectroot),17,C.accent,32) {
                    stack.clear();path=root
                }
                val trail=stack.toList()+path
                val crumbs=rememberScrollState()
                LaunchedEffect(crumbs.maxValue) {crumbs.scrollTo(crumbs.maxValue)}
                Row(Modifier.weight(1f).horizontalScroll(crumbs),verticalAlignment=Alignment.CenterVertically) {
                    for((index,part) in trail.withIndex()) {
                        if (index>0) Glyph(R.drawable.ic_chevronrightoutline14,11,C.muted)
                        val title=if (index==0) project.title else part.trimEnd('/','\\').substringAfterLast('/').substringAfterLast('\\')
                        Label(title,14,if(index==trail.lastIndex) C.text else C.accent,
                            FontWeight.Medium,Modifier.clickable {
                                while(stack.size>index) stack.removeAt(stack.lastIndex)
                                path=part
                            }.padding(horizontal=7.dp,vertical=10.dp))
                    }
                }
                if(!selecting) Action(R.drawable.ic_checkoutline16,tr(R.string.extra_directory_select),16,C.accent,30) {selecting=true}
            }
            Entry(query,tr(R.string.extra_directory_filterplaceholder),Modifier.fillMaxWidth().padding(vertical=8.dp),true) {query=it}
            if(task!=null) {
                Row(verticalAlignment=Alignment.CenterVertically) {
                    Label(operation,13,C.sub,modifier=Modifier.weight(1f),lines=1)
                    Action(R.drawable.ic_closeoutline16,tr(R.string.ui_common_cancel),14,C.sub,30) {task?.cancel()}
                }
                if (progress<0) LinearProgressIndicator(Modifier.fillMaxWidth())
                else LinearProgressIndicator(progress={progress},modifier=Modifier.fillMaxWidth())
            }
            if(error.isNotBlank()) RowItem(error,tr(R.string.ui_common_retry),color=C.warn) {epoch++}
            else if(listing==null || writing) LinearProgressIndicator(Modifier.fillMaxWidth())
            else if(visible.isEmpty()) RowItem(tr(if(query.isBlank()) R.string.extra_directory_empty else R.string.extra_directory_filternone))
            if(listing?.truncated==true) Label(tr(R.string.extra_directory_truncated).replace("{count}",listing.entries.size.toString()),13,C.sub)
            LazyColumn(Modifier.fillMaxWidth().weight(1f),state=list,
                contentPadding=PaddingValues(bottom=14.dp),verticalArrangement=Arrangement.spacedBy(1.dp)) {
                items(visible,key={it.file.path}) {entry->
                    val file=entry.file
                    val selected=file.path in chosen
                    Row(Modifier.fillMaxWidth().heightIn(min=59.dp).background(if(selected) C.surface else C.card,RoundedCornerShape(9.dp))
                        .combinedClickable(onClick={
                            when {
                                selecting -> select(entry)
                                entry.folder -> navigate(entry)
                                else -> p.visit(file,visible.filterNot { it.folder }.map { it.file })
                            }
                        },onLongClick={if(selecting) select(entry) else choice=entry}).padding(start=13.dp,end=5.dp,top=7.dp,bottom=7.dp),
                        verticalAlignment=Alignment.CenterVertically) {
                        if(selecting) Tick(selected)
                        else Glyph(when {
                            entry.folder -> R.drawable.ic_folderoutline18
                            file.image -> R.drawable.ic_imageoutline16
                            file.isMedia -> R.drawable.ic_playoutline16
                            else -> R.drawable.ic_fileoutline16
                        },19,C.accent)
                        Column(Modifier.padding(horizontal=10.dp).weight(1f)) {
                            Label(entry.name,15,lines=2)
                            val meta=remember(entry) {
                                listOfNotNull(file.size.takeIf { it>=0 }?.let(::fileSize),entry.modified.takeIf { it>0 }?.let {
                                    DateFormat.getDateTimeInstance(DateFormat.SHORT,DateFormat.SHORT).format(Date(it))
                                }).joinToString(" · ")
                            }
                            if(meta.isNotBlank()) Label(meta,11,C.muted,lines=1)
                        }
                        if(!selecting) Action(R.drawable.ic_ellipsisoutline16,tr(R.string.extra_directory_more),16,C.sub,32) {choice=entry}
                        else if(entry.folder) Action(R.drawable.ic_chevronrightoutline14,entry.name,14,C.sub,32) {navigate(entry)}
                    }
                }
            }
            if(selecting) {
                Primary(tr(R.string.extra_directory_addselected),chosen.isNotEmpty()) {
                    p.referenceFiles(host,project.id,chosen.values.toList())
                }
                Spacer(Modifier.height(12.dp))
            }
        }
    }
    if (menu) Bottom(tr(R.string.extra_directory_more),{menu=false}) {
        Column(Modifier.verticalScroll(rememberScrollState()).padding(bottom=10.dp)) {
            RowItem(tr(R.string.extra_directory_upload),icon=R.drawable.ic_uploadoutline16) {
                if(listing!=null && task==null) {uploadPath=listing.path;menu=false;upload.launch(arrayOf("*/*"))}
            }
            RowItem(tr(R.string.extra_directory_newfolder),icon=R.drawable.ic_projectaddoutline16) {menu=false;action=FileAction.Folder}
            RowItem(tr(R.string.pilot_file_new),icon=R.drawable.ic_plusoutline16) {menu=false;action=FileAction.Create}
            Line()
            RowItem(tr(R.string.extra_directory_showhidden),icon=if(hidden) R.drawable.ic_eyeoutline16 else R.drawable.ic_eyeclosedoutline16,
                trailing={Tick(hidden)}) {p.options.toggle("showHidden");menu=false}
            for((sort,label) in listOf(false to R.string.extra_directory_sortname,true to R.string.extra_directory_sortmodified))
                RowItem(tr(label),trailing={Tick(modified==sort)}) {p.options.set("sortModified",sort);menu=false}
            Line()
            RowItem(tr(R.string.extra_directory_copypath),icon=R.drawable.ic_copyoutline16) {
                context.copyText(path);menu=false;p.toast(tr(R.string.extra_directory_pathcopied))
            }
        }
    }
    val entry=choice
    if (entry!=null && action==null) Bottom(entry.name,{choice=null}) {
        Column(Modifier.verticalScroll(rememberScrollState()).padding(bottom=12.dp)) {
            SelectionContainer {Label(entry.file.path,12,C.sub,modifier=Modifier.padding(8.dp),lines=5)}
            RowItem(tr(R.string.extra_directory_reference),icon=R.drawable.ic_sendarrow) {
                p.referenceFiles(host,project.id,listOf(entry))
            }
            RowItem(tr(R.string.extra_directory_select),icon=R.drawable.ic_checkoutline16) {
                select(entry);selecting=true;choice=null
            }
            RowItem(tr(R.string.extra_directory_copypath),icon=R.drawable.ic_copyoutline16) {
                context.copyText(entry.file.path);choice=null;p.toast(tr(R.string.extra_directory_pathcopied))
            }
            if(!entry.folder) {
                RowItem(tr(R.string.extra_directory_savetophone),icon=R.drawable.ic_downloadoutline16) {
                    requested=entry;choice=null;save.launch(entry.name)
                }
                RowItem(tr(R.string.extra_directory_downloadandshare),icon=R.drawable.ic_shareoutline16) {
                    choice=null
                    runTransfer(entry.name) {context.viewer(p.fetchFile(entry.file,progress=::report),true)}
                }
                if(entry.file.size in 0..(8L*1024*1024)) RowItem(tr(R.string.extra_directory_openascode),icon=R.drawable.ic_codeoutline16) {
                    choice=null;p.visit(entry.file.copy(image=false,asSource=true))
                }
                Line()
                RowItem(tr(R.string.extra_directory_rename),icon=R.drawable.ic_editoutline16) {action=FileAction.Rename}
                RowItem(tr(R.string.extra_directory_delete),icon=R.drawable.ic_trashoutline16,color=C.warn) {action=FileAction.Delete}
            }
        }
    }
    val op=action
    if (op==FileAction.Delete) Confirm(tr(R.string.extra_directory_delete),tr(R.string.extra_directory_delete_confirm).replace("{name}",entry?.name.orEmpty()),
        tr(R.string.ui_common_delete),{if(!writing) {action=null;choice=null}}) {submit("")}
    else if(op!=null) AskText(when(op){
        FileAction.Rename->tr(R.string.extra_directory_rename)
        FileAction.Folder->tr(R.string.extra_directory_newfolder)
        else->tr(R.string.pilot_file_new)
    },entry?.name.orEmpty(),tr(if(op==FileAction.Folder) R.string.extra_directory_foldername else R.string.extra_directory_newname),
        tr(R.string.ui_common_confirm),{if(!writing) {action=null;choice=null}},::submit)
}
