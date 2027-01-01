package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import kotlinx.coroutines.*

private enum class GitTab(val title: Int) {
    Overview(R.string.extra_git_tab_overview),Changes(R.string.extra_git_tab_changes),
    History(R.string.extra_git_tab_history),Branches(R.string.extra_git_tab_branches)
}

private data class GitSelection(val files:List<GitFile>,val index:Int,val hash:String="") {
    val file get() = files[index]
}

private class GitScreen(private val p: Pilot,private val tr: Words,private val project:Workspace,
                        private val scope:CoroutineScope) {
    var root by mutableStateOf("")
    var tab by mutableStateOf(GitTab.Overview)
    var info by mutableStateOf(Json())
    var overview by mutableStateOf<Json?>(null)
    var branches by mutableStateOf(emptyList<Json>())
    var changes by mutableStateOf(emptyList<GitFile>())
    var history by mutableStateOf(emptyList<Json>())
    var more by mutableStateOf(false)
    var commit by mutableStateOf<Json?>(null)
    var selected by mutableStateOf<GitSelection?>(null)
    var patch by mutableStateOf<GitDiff?>(null)
    var input by mutableStateOf("")
    var error by mutableStateOf("")
    var loading by mutableStateOf(false)
    var writing by mutableStateOf(false)
    var showPicker by mutableStateOf(false)
    var showModels by mutableStateOf(false)
    var chooseBranch by mutableStateOf("")
    var create by mutableStateOf(false)
    var confirmPush by mutableStateOf(false)
    var epoch by mutableIntStateOf(0)
    val branch get()=info.str("branch",fallback=info.str("head",fallback=project.branch))
    val busy get()=loading || writing
    val host get()=project.device
    private val client get()=p.client(host)
    val repo get()=GitRepository(client,project.id,root)

    fun back() {
        when {
            showPicker -> showPicker=false
            showModels -> showModels=false
            selected!=null -> { selected=null;patch=null;error="" }
            commit!=null -> { commit=null;error="" }
            else -> p.back()
        }
    }

    fun switch(to:String) {
        if (writing || to==root) return
        root=to;info=Json();input="";overview=null;changes=emptyList();branches=emptyList()
        history=emptyList();commit=null;selected=null;patch=null;more=false
    }

    fun handle(e:Exception) {
        if (e is CancellationException) throw e
        val resource=when ((e as? HostError)?.code?.uppercase()) {
            "FORBIDDEN" -> R.string.extra_git_repo_notregistered
            "DIRTY" -> R.string.extra_git_code_dirty
            "NOTHING_STAGED" -> R.string.extra_git_code_nothing_staged
            "NO_UPSTREAM" -> R.string.extra_git_code_no_upstream
            "DETACHED" -> R.string.extra_git_code_detached
            "CONFLICT" -> R.string.extra_git_code_conflict
            "TIMEOUT" -> R.string.extra_git_code_timeout
            else -> null
        }
        error=resource?.let { tr(it) } ?: p.message(e)
    }

    suspend fun read() {
        loading=true;error=""
        try {
            val current=repo
            val pick=selected
            if (pick!=null) {
                patch=null
                patch=current.diff(pick.file,pick.hash)
                return
            }
            val header=current.info()
            info=header
            // Pin every subsequent mutation to the identified root.
            if (root.isEmpty()) { root=header.getString("root");return }
            if (root!=header.str("root")) error(tr(R.string.pilot_git_moved))
            when (tab) {
                GitTab.Overview -> overview=current.overview(epoch>0)
                GitTab.Changes -> changes=current.changes()
                GitTab.History -> loadHistory(current,0)
                GitTab.Branches -> branches=current.branches().rows("branches")
            }
        } catch(e:Exception) { handle(e) }
        finally { loading=false }
    }

    suspend fun loadHistory(current:GitRepository,start:Int) {
        val result=current.log(start)
        history=((if (start==0) emptyList() else history)+result.rows("commits")).distinctBy { it.str("hash") }
        more=result.optBoolean("hasMore")
    }

    fun act(refresh:Boolean=true, action:suspend (GitRepository)->Unit) {
        if (busy || root.isEmpty()) return
        writing=true;error=""
        scope.launch {
            try {
                action(repo)
                if (refresh) { epoch++;p.refresh(host) }
            } catch(e:Exception) { handle(e) }
            finally { writing=false }
        }
    }

    fun checkout(name:String,fresh:Boolean) {
        chooseBranch="";create=false
        act {
            it.checkout(name,fresh)
            p.toast(tr(if (fresh) R.string.extra_git_branch_created else R.string.extra_git_branch_switched)
                .replace("{name}",name))
        }
    }

    fun submit() {
        val message=input
        act {
            val hash=it.commit(message)
            input=""
            p.toast(tr(R.string.extra_git_commit_done).replace("{hash}",hash.take(7)))
        }
    }

    fun push() {
        confirmPush=false
        act {
            it.push()
            p.toast(tr(R.string.extra_git_push_done))
        }
    }
}

@Composable
internal fun GitDetails(host:String) {
    val tr=LocalWords.current
    val p=P
    val project=p.overrideWorkspace?.takeIf { it.device==host } ?: return
    val scope=rememberCoroutineScope()
    val state=remember(project.id,host,tr) { GitScreen(p,tr,project,scope) }
    LaunchedEffect(state,state.root,state.tab,state.epoch,state.selected) { state.read() }
    BackHandler { state.back() }
    val pick=state.selected
    val commit=state.commit
    val info=state.info
    val title=pick?.file?.path?.substringAfterLast('/') ?: commit?.str("shortHash") ?: info.str("name",fallback=project.title)
    Column(Modifier.fillMaxSize().background(C.background).pilotInsets().imePadding()) {
        Top(title,trailing={
            Action(R.drawable.ic_reloadoutline16,tr(R.string.ui_common_refresh),18,C.accent) {
                if (!state.busy) state.epoch++
            }
        },back=state::back)
        if (pick==null && commit==null) {
            if (info.has("root")) Row(Modifier.fillMaxWidth().padding(horizontal=16.dp,vertical=8.dp),
                verticalAlignment=Alignment.CenterVertically) {
                Glyph(R.drawable.ic_branchoutline16,16,C.accent)
                Label(state.branch,15,C.accent,FontWeight.Medium,Modifier.weight(1f).flatTap {
                    if (!state.writing) state.tab=GitTab.Branches
                }.padding(horizontal=8.dp),1)
                if (info.str("upstream").isNotBlank()) Label("↑ ${info.optInt("ahead")}  ↓ ${info.optInt("behind")}",12,C.sub)
                if (info.rows("repos").size>1) Action(R.drawable.ic_folderoutline18,
                    tr(R.string.extra_git_repo_picker_title),18,C.accent,32) { if (!state.busy) state.showPicker=true }
            }
            Row(Modifier.padding(horizontal=14.dp,vertical=6.dp).fillMaxWidth()
                .background(C.soft,RoundedCornerShape(12.dp)).padding(3.dp)) {
                for (tab in GitTab.entries) {
                    val on=state.tab==tab
                    Box(Modifier.weight(1f).background(if(on) C.card else C.soft,RoundedCornerShape(10.dp))
                        .flatTap { if (!state.writing) state.tab=tab }.padding(vertical=9.dp),
                        contentAlignment=Alignment.Center) {
                        Label(tr(tab.title),13,if(on) C.text else C.sub,if(on) FontWeight.SemiBold else FontWeight.Normal,lines=1)
                    }
                }
            }
        }
        if (state.busy) LinearProgressIndicator(Modifier.fillMaxWidth().height(2.dp))
        if (state.error.isNotEmpty()) Row(Modifier.padding(horizontal=15.dp,vertical=8.dp),
            verticalAlignment=Alignment.CenterVertically) {
            Label(state.error,14,C.warn,modifier=Modifier.weight(1f))
            TextButton(onClick={state.epoch++},enabled=!state.busy) { Label(tr(R.string.ui_common_retry),14,C.accent) }
        }
        if (pick!=null) DiffPane(state,pick)
        else if (commit!=null) CommitPane(state,commit)
        else if (state.root.isNotEmpty()) key(state.root,state.tab) {
            when(state.tab) {
                GitTab.Overview -> state.overview?.let { GitOverview(it,info) }
                GitTab.Changes -> ChangesPane(state)
                GitTab.History -> HistoryPane(state)
                GitTab.Branches -> BranchPane(state)
            }
        }
    }
    if (state.showPicker) Bottom(tr(R.string.extra_git_repo_picker_title),{state.showPicker=false}) {
        Column(Modifier.verticalScroll(rememberScrollState())) {
            for (item in info.rows("repos")) RowItem(item.str("name",fallback=item.str("root").substringAfterLast('\\').substringAfterLast('/')),
                item.str("root"),R.drawable.ic_folderoutline18,trailing={Tick(item.str("root")==state.root)}) {
                state.showPicker=false; state.switch(item.getString("root"))
            }
            if (info.optBoolean("truncated")) Label(tr(R.string.extra_git_repo_picker_truncated),13,C.sub)
        }
    }
    if (state.create) AskText(tr(R.string.extra_git_action_newbranch),"",tr(R.string.extra_git_branch_nameplaceholder),
        tr(R.string.extra_git_action_create),{state.create=false}) { state.checkout(it.trim(),true) }
    if (state.chooseBranch.isNotEmpty()) Confirm(tr(R.string.ui_git_menu_branchtitle),
        "${state.branch} → ${state.chooseBranch}",tr(R.string.extra_git_branch_switch),{state.chooseBranch=""}) {
        state.checkout(state.chooseBranch,false)
    }
    if (state.confirmPush) Confirm(tr(R.string.ui_git_action_push),"${state.branch} → ${info.str("upstream")}",
        tr(R.string.ui_git_action_push),{state.confirmPush=false},state::push)
    if (state.showModels) MessageModels(state)
}

@Composable
private fun GitOverview(data:Json, info:Json) {
    val tr=LocalWords.current
    val status=data.obj("code")
    Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal=14.dp)) {
        SectionTitle(tr(R.string.extra_git_overview_title))
        CardBox {
            RowItem(info.str("name"),data.str("remote",fallback=info.str("root")),R.drawable.ic_folderoutline18)
            val github=data.optJSONObject("github")
            if (github!=null) {
                Line()
                Row(Modifier.fillMaxWidth().padding(14.dp),horizontalArrangement=Arrangement.SpaceEvenly) {
                    for ((field,name) in listOf("stars" to R.string.extra_git_overview_stars,
                        "forks" to R.string.extra_git_overview_forks,"watchers" to R.string.extra_git_overview_watchers)) {
                        Label("${tr(name)} ${github.optInt(field)}",13,C.sub)
                    }
                }
            }
        }
        SectionTitle(tr(R.string.extra_git_overview_languages))
        CardBox {
            val colors=listOf(C.blue,C.success,C.warn,androidx.compose.ui.graphics.Color(0xff9661dc))
            val langs=data.rows("languages")
            if(langs.isEmpty()) RowItem(tr(R.string.extra_git_overview_nocode))
            else Column(Modifier.fillMaxWidth().padding(16.dp),verticalArrangement=Arrangement.spacedBy(8.dp)) {
                Row(Modifier.fillMaxWidth().height(9.dp)) {
                    for ((i,row) in langs.withIndex()) {
                        val pct=row.optDouble("percent",0.0).toFloat()
                        if(pct>0) Box(Modifier.weight(pct).fillMaxHeight().background(colors[i%colors.size]))
                    }
                }
                for ((i,row) in langs.withIndex()) Row(verticalAlignment=Alignment.CenterVertically) {
                    Box(Modifier.size(8.dp).background(colors[i%colors.size],RoundedCornerShape(4.dp)))
                    Label(row.str("name"),14,modifier=Modifier.weight(1f).padding(start=8.dp))
                    Label("${row.str("percent")}%",13,C.sub)
                }
            }
        }
        SectionTitle(tr(R.string.extra_git_overview_codeandactivity))
        CardBox {
            for ((field,label) in listOf("files" to R.string.extra_git_overview_files,"lines" to R.string.extra_git_overview_lines,
                    "commits" to R.string.extra_git_overview_commits,"contributors" to R.string.extra_git_overview_contributors)) {
                Row(Modifier.fillMaxWidth().padding(horizontal=16.dp,vertical=10.dp)) {
                    Label(tr(label),14,C.sub,modifier=Modifier.weight(1f))
                    Label(status.str(field,fallback="0"),14,weight=FontWeight.SemiBold)
                }
            }
            Line(16,16)
            RowItem(tr(R.string.extra_git_overview_last30d),"+${status.optInt("additions30d")}  -${status.optInt("deletions30d")}")
            val array=status.optJSONArray("weeklyCommits")
            if (array!=null && array.length()>0) {
                val values=(0 until array.length()).map { array.optInt(it).coerceAtLeast(0) }
                val peak=values.maxOrNull()?.coerceAtLeast(1) ?: 1
                Label(tr(R.string.extra_git_overview_last12w),13,C.sub,modifier=Modifier.padding(horizontal=16.dp))
                Row(Modifier.padding(16.dp).fillMaxWidth().height(68.dp),
                    verticalAlignment=Alignment.Bottom,horizontalArrangement=Arrangement.spacedBy(5.dp)) {
                    for(n in values) Box(Modifier.weight(1f).height((2+60f*n/peak).dp)
                        .background(if(n>0) C.blue else C.divider,RoundedCornerShape(4.dp)))
                }
            }
        }
        Spacer(Modifier.height(24.dp))
    }
}

@Composable
private fun ChangesPane(s:GitScreen) {
    val tr=LocalWords.current
    val staged=s.changes.filter { it.staged }
    val pending=s.changes.filter { !it.staged && it.group!="conflicted" }
    val conflicts=s.changes.filter { it.group=="conflicted" }
    LazyColumn(Modifier.fillMaxSize(),contentPadding=PaddingValues(14.dp),verticalArrangement=Arrangement.spacedBy(4.dp)) {
        item {
            CardBox {
                Box(Modifier.fillMaxWidth().padding(15.dp)) {
                    BasicTextField(s.input,{s.input=it.take(8000)},Modifier.fillMaxWidth().heightIn(min=56.dp),
                        enabled=!s.writing,textStyle=TextStyle(color=C.text,fontSize=15.sp),cursorBrush=SolidColor(C.accent),
                        maxLines=6,decorationBox={ field ->
                            if (s.input.isEmpty()) Label(tr(R.string.extra_git_composer_placeholder),15,C.muted)
                            field()
                        })
                }
                Line(14,14)
                Row(Modifier.fillMaxWidth().padding(horizontal=8.dp),verticalAlignment=Alignment.CenterVertically) {
                    TextButton(enabled=!s.busy && s.changes.isNotEmpty(),onClick={s.showModels=true}) {
                        Label(tr(R.string.extra_git_ai_writelabel),13,C.accent)
                    }
                    Spacer(Modifier.weight(1f))
                    TextButton(enabled=!s.busy && s.info.str("upstream").isNotEmpty(),onClick={s.confirmPush=true}) {
                        Text(tr(R.string.extra_git_action_push))
                    }
                    Button(enabled=!s.busy && staged.isNotEmpty() && conflicts.isEmpty() && s.input.isNotBlank(),
                        onClick=s::submit) { Text(tr(R.string.extra_git_action_commit)) }
                }
            }
        }
        if (conflicts.isNotEmpty()) item { Label(tr(R.string.extra_git_code_conflict),13,C.warn,modifier=Modifier.padding(12.dp)) }
        if (s.changes.isEmpty() && !s.busy && s.error.isEmpty()) item {
            Label(tr(R.string.extra_git_empty_cleantitle),15,C.sub,modifier=Modifier.padding(20.dp))
        }
        for (group in listOf(conflicts,staged,pending)) {
            if (group.isEmpty()) continue
            val added=group.first().staged
            val canStage=group.first().group!="conflicted"
            if (canStage) item {
                Row(verticalAlignment=Alignment.CenterVertically) {
                    val title=tr(if(added) R.string.extra_git_section_staged else R.string.extra_git_section_changed)
                    Label("$title  ${group.size}",14,C.sub,FontWeight.SemiBold,Modifier.weight(1f))
                    TextButton(enabled=!s.busy,onClick={s.act { it.stage(group,!added) }}) {
                        Label(tr(if(added) R.string.extra_git_action_unstageall else R.string.extra_git_action_stageall),13,C.accent)
                    }
                }
            }
            itemsIndexed(group,key={_,f->f.group+"/"+f.path}) { i,file ->
                GitFileRow(file,{if(!s.busy) s.selected=GitSelection(group,i)}) {
                    if(canStage) {
                        val label=tr(if (added) R.string.extra_git_a11y_unstagepath else R.string.extra_git_a11y_stagepath)
                            .replace("{path}","").trim()
                        TextButton(enabled=!s.busy,onClick={s.act { it.stage(listOf(file),!added) }}) {
                            Label(label,13,C.accent)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun GitFileRow(file:GitFile,open:()->Unit,trailing:@Composable ()->Unit={}) {
    val tr=LocalWords.current
    Row(Modifier.fillMaxWidth().background(C.card,RoundedCornerShape(10.dp)).clickable(onClick=open)
        .padding(start=13.dp,end=6.dp,top=10.dp,bottom=10.dp),verticalAlignment=Alignment.CenterVertically) {
        Label(file.kind,14,when(file.kind) { "A","?" -> C.success;"D","U" -> C.warn;else -> C.blue },
            FontWeight.Bold,Modifier.width(24.dp))
        Column(Modifier.weight(1f)) {
            Label(file.label,14,lines=3)
            Label(if(file.binary) tr(R.string.extra_git_diff_binarytitle) else file.changes,12,C.sub)
        }
        trailing()
    }
}

@Composable
private fun MessageModels(s:GitScreen) {
    val p=P
    val tr=LocalWords.current
    var models by remember { mutableStateOf(p.models[s.host]?.choices.orEmpty()) }
    var loading by remember { mutableStateOf(true) }
    LaunchedEffect(s.host) {
        try { models=Models.parse(p.client(s.host).get("/session/models")).choices }
        catch (e:CancellationException) { throw e }
        catch (_:Exception) { }
        finally { loading=false }
    }
    Bottom(tr(R.string.extra_git_ai_choosea11y),{s.showModels=false}) {
        if(loading) LinearProgressIndicator(Modifier.fillMaxWidth())
        else if(models.isEmpty()) Label(tr(R.string.extra_git_fail_nomodels),14,C.sub,modifier=Modifier.padding(16.dp))
        LazyColumn {
            items(models) { model ->
                RowItem(model.name,model.provider) {
                    s.showModels=false
                    s.act(false) { s.input=it.compose(model.provider,model.model) }
                }
            }
        }
    }
}

@Composable
private fun HistoryPane(s:GitScreen) {
    val tr=LocalWords.current
    LazyColumn(Modifier.fillMaxSize(),contentPadding=PaddingValues(14.dp),verticalArrangement=Arrangement.spacedBy(8.dp)) {
        if (!s.busy && s.history.isEmpty()) item { Label(tr(R.string.extra_git_history_emptytitle),15,C.sub) }
        items(s.history,key={it.getString("hash")}) { commit ->
            CardBox {
                RowItem(commit.str("subject"),"${commit.str("shortHash")} · ${commit.str("author")} · ${commit.str("time").take(10)}",
                    R.drawable.ic_branchoutline16,trailing={
                        Label("+${commit.optInt("additions")}  -${commit.optInt("deletions")}",12,C.sub)
                    }) {
                    s.act(false) { s.commit=it.show(commit.getString("hash")) }
                }
            }
        }
        if (s.more) item {
            TextButton(onClick={s.act(false) { s.loadHistory(it,s.history.size) }},enabled=!s.busy) {
                Label(tr(R.string.extra_git_more),14,C.accent)
            }
        }
    }
}

@Composable
private fun CommitPane(s:GitScreen,commit:Json) {
    val tr=LocalWords.current
    val files=remember(commit) { commit.rows("files").map { GitFile.parse(it,"history") } }
    LazyColumn(Modifier.fillMaxSize(),contentPadding=PaddingValues(14.dp),verticalArrangement=Arrangement.spacedBy(5.dp)) {
        item {
            Label(commit.str("subject"),18,weight=FontWeight.SemiBold)
            Label(commit.str("author")+" · "+commit.str("time").take(19).replace('T',' '),13,C.sub)
            SelectionContainer { Label(commit.str("hash"),12,C.accent,modifier=Modifier.padding(vertical=6.dp)) }
            val body=commit.str("message").removePrefix(commit.str("subject")).trim()
            if(body.isNotEmpty()) SelectionContainer { Label(body,14) }
            SectionTitle(tr(if(files.isEmpty()) R.string.extra_git_history_nofiles else R.string.extra_git_section_changed))
        }
        itemsIndexed(files) { i,file ->
            GitFileRow(file,{s.selected=GitSelection(files,i,commit.getString("hash"))}) {
                Glyph(R.drawable.ic_chevronrightoutline14,14)
            }
        }
    }
}

@Composable
private fun BranchPane(s:GitScreen) {
    val tr=LocalWords.current
    LazyColumn(Modifier.fillMaxSize(),contentPadding=PaddingValues(14.dp),verticalArrangement=Arrangement.spacedBy(5.dp)) {
        if(s.info.has("root")) item {
            Primary(tr(R.string.extra_git_action_newbranch),!s.busy && !s.info.optBoolean("detached")) { s.create=true }
        }
        for (remote in listOf(false,true)) {
            val filtered=s.branches.filter { it.optBoolean("remote")==remote }
            if(filtered.isEmpty()) continue
            if(remote) item { SectionTitle(tr(R.string.extra_git_section_remote)) }
            items(filtered.sortedByDescending { it.optBoolean("current") }) { branch ->
                val current=branch.optBoolean("current")
                val name=branch.str("name")
                val meta=listOf(branch.str("lastCommitShort"),branch.str("upstream")).filter(String::isNotEmpty)
                CardBox {
                    RowItem(name,meta.joinToString(" · "),R.drawable.ic_branchoutline16,trailing={
                        if (current || remote) Label(tr(if(current) R.string.extra_git_branch_current else R.string.extra_git_branch_readonly),13,
                            if(current) C.success else C.sub)
                        else TextButton(enabled=!s.busy,onClick={s.chooseBranch=name}) {
                            Label(tr(R.string.extra_git_branch_switch),14,C.accent)
                        }
                    })
                }
            }
        }
    }
}

@Composable
private fun DiffPane(s:GitScreen,selection:GitSelection) {
    val tr=LocalWords.current
    val patch=s.patch
    val file=selection.file
    Row(Modifier.fillMaxWidth().padding(horizontal=12.dp),verticalAlignment=Alignment.CenterVertically) {
        if (selection.index>0) Action(R.drawable.ic_arrowleftoutline18,tr(R.string.extra_git_a11y_prevfile),18,C.accent) {
            s.patch=null;s.selected=selection.copy(index=selection.index-1)
        }
        Label("${selection.index+1} / ${selection.files.size}    ${file.changes}",13,C.sub,
            modifier=Modifier.weight(1f).padding(8.dp))
        if (selection.index<selection.files.lastIndex)
            Action(R.drawable.ic_chevronrightoutline14,tr(R.string.extra_git_a11y_nextfile),16,C.accent) {
                s.patch=null;s.selected=selection.copy(index=selection.index+1)
            }
    }
    if (patch==null) return
    if (patch.binary || patch.lines.isEmpty()) {
        val heading=when {
            patch.binary -> R.string.extra_git_diff_binarytitle
            file.original.isNotEmpty() -> R.string.extra_git_diff_renamedonlytitle
            else -> R.string.extra_git_diff_nochangetitle
        }
        RowItem(tr(heading),file.label)
        return
    }
    key(selection) {
        val list=rememberLazyListState()
        val horizontal=rememberScrollState()
        val colors=C
        if(patch.truncated) Label(tr(R.string.pilot_git_partial),13,C.warn,modifier=Modifier.padding(12.dp))
        SelectionContainer {
            LazyColumn(Modifier.fillMaxSize().background(colors.card).horizontalScroll(horizontal),state=list,
                contentPadding=PaddingValues(bottom=24.dp)) {
                items(patch.lines) { line ->
                    val tint=when(line.kind) {
                        "add" -> colors.success
                        "del" -> colors.warn
                        "header" -> colors.accent
                        else -> colors.text
                    }
                    val bg=if(line.kind!="context") tint.copy(alpha=.09f) else colors.card
                    Row(Modifier.widthIn(min=360.dp).background(bg).padding(vertical=2.dp)) {
                        for (number in listOf(line.original,line.current)) {
                            Text(if (number>0) number.toString() else "",color=colors.muted,fontFamily=FontFamily.Monospace,
                                fontSize=11.sp,modifier=Modifier.width(42.dp).padding(start=5.dp))
                        }
                        Text(line.prefix+line.text.expandTabs(),color=tint,fontSize=13.sp,lineHeight=19.sp,
                            fontFamily=FontFamily.Monospace,softWrap=false,modifier=Modifier.padding(end=16.dp))
                    }
                }
            }
        }
    }
}

private fun String.expandTabs() = replace("\t","    ")
