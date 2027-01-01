package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.focus.*
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.Panel
import kotlinx.coroutines.*

internal class DrawerSearch {
    var editing by mutableStateOf(false)
    var text by mutableStateOf("")
    var choosing by mutableStateOf(false)
    var scope by mutableStateOf(SearchScope())
    val active get()=text.isNotBlank() || scope.device.isNotBlank()
    fun close() {
        if (choosing) choosing=false
        else { editing=false;text="";scope=SearchScope() }
    }
}

@Composable
internal fun SearchHeader(search:DrawerSearch) {
    val tr=LocalWords.current
    val focus=remember { FocusRequester() }
    val keyboard=LocalFocusManager.current
    val shape=RoundedCornerShape(12.dp)
    val label=tr(R.string.extra_drawer_search)
    Row(Modifier.fillMaxWidth().height(58.dp).padding(horizontal=10.dp),verticalAlignment=Alignment.CenterVertically) {
        Row(Modifier.weight(1f).height(32.dp).border(.7.dp,C.border,shape).padding(start=8.dp),
            verticalAlignment=Alignment.CenterVertically) {
            Glyph(R.drawable.ic_searchoutline14,15,C.sub)
            BasicTextField(search.text,{search.text=it},Modifier.weight(1f).padding(horizontal=7.dp)
                .focusRequester(focus).semantics { contentDescription=label },
                textStyle=TextStyle(color=C.text,fontSize=14.sp),cursorBrush=SolidColor(C.accent),
                keyboardOptions=KeyboardOptions(imeAction=ImeAction.Search),
                keyboardActions=KeyboardActions(onSearch={keyboard.clearFocus()}),singleLine=true)
            if (search.text.isNotEmpty()) Action(R.drawable.ic_closeoutline16,tr(R.string.ui_chat_goal_clear),13,C.sub,24) {
                search.text=""; focus.requestFocus()
            }
            Action(R.drawable.ic_slidersoutline16,tr(R.string.extra_drawer_a11y),15,
                if(search.scope.device.isBlank()) C.sub else C.accent,28) {
                keyboard.clearFocus(); search.choosing=true
            }
        }
        Action(R.drawable.ic_closeoutline16,tr(R.string.ui_common_cancel),15,C.sub,28) {
            keyboard.clearFocus(); search.close()
        }
    }
    LaunchedEffect(Unit) { focus.requestFocus() }
}

@Composable
internal fun ColumnScope.BodySearch(search:DrawerSearch, source:List<Conversation>) {
    val p=P
    val tr=LocalWords.current
    val query=search.text.trim()
    val rows=source.filter { !it.archived && search.scope.matches(it) }.distinctBy { it.key }.sortedWith(recentOrder)
    val keys=rows.map { it.key }
    var hits by remember(query,search.scope) { mutableStateOf(emptyMap<ThreadKey,MessageMatch>()) }
    var busy by remember(query,search.scope) { mutableStateOf(query.isNotEmpty()) }
    val cleaned=query.removePrefix("#")
    val direct=rows.filter { row ->
        row.title.contains(query,true) || p.detail(row).contains(query,true) ||
            p.options.text("tag-session-${row.key.storage}").contains(cleaned,true) ||
            p.options.text("tag-project-${row.key.device}/${row.workspace}").contains(cleaned,true)
    }.mapTo(mutableSetOf()) { it.key }
    LaunchedEffect(query,keys) {
        if (query.isEmpty()) { hits=emptyMap();busy=false;return@LaunchedEffect }
        busy=true
        delay(180)
        try {
            val results=withContext(Dispatchers.IO) { p.store.search(keys,query) }
            val active=p.selected
            val visible=if(active in keys) p.chats.current.matchText(query) else null
            hits=if (active!=null && visible!=null) results+(active to visible) else results
        } catch(e:CancellationException) { throw e }
        catch(_:Exception) { hits=emptyMap() }
        finally { busy=false }
    }
    val filtered=rows.filter { it.key in direct || it.key in hits }
    if (search.scope.device.isNotBlank()) {
        Label(tr(R.string.extra_drawer_scope_active).replace("{name}",search.scope.label),
            12,C.accent,modifier=Modifier.fillMaxWidth().flatTap {search.choosing=true}.padding(horizontal=14.dp,vertical=6.dp))
    }
    if (busy) androidx.compose.material3.LinearProgressIndicator(Modifier.fillMaxWidth().height(1.dp))
    LazyColumn(Modifier.weight(1f).padding(horizontal=10.dp),contentPadding=PaddingValues(bottom=65.dp)) {
        if (!busy && filtered.isEmpty()) item {
            Label(tr(R.string.extra_drawer_none),13,C.sub,modifier=Modifier.fillMaxWidth().padding(top=12.dp),align=TextAlign.Center)
            Label(tr(R.string.extra_drawer_note),11,C.sub,modifier=Modifier.fillMaxWidth().padding(15.dp),align=TextAlign.Center)
        }
        items(filtered,key={it.key.storage}) { row ->
            val hit=hits[row.key]
            if (hit==null) SideConversation(row,true)
            else Column(Modifier.fillMaxWidth().clickable {
                p.panel=Panel.None
                p.open(row.key,row.title,hit.id)
            }.padding(horizontal=11.dp,vertical=9.dp)) {
                Label(row.title,14,weight=FontWeight.SemiBold,lines=1)
                Label(hit.snippet,12,C.sub,modifier=Modifier.padding(vertical=3.dp),lines=3)
                Label(p.detail(row)+" · "+hit.count,10,C.muted,lines=1)
            }
            Line(10,10)
        }
    }
}

@Composable
internal fun ScopePicker(search:DrawerSearch,devices:List<Pair<Device,Catalog>>) {
    val tr=LocalWords.current
    var project by remember { mutableStateOf(search.scope.workspace.isNotEmpty()) }
    var term by remember { mutableStateOf("") }
    fun apply(scope:SearchScope) { search.scope=scope;search.choosing=false }
    Bottom(tr(R.string.extra_drawer_scope),{search.choosing=false}) {
        RowItem(tr(R.string.extra_drawer_scope_all),trailing={Tick(search.scope.device.isEmpty())}) { apply(SearchScope()) }
        Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(8.dp)) {
            for (tab in listOf(false,true)) {
                Label(tr(if(tab) R.string.extra_drawer_scope_ws else R.string.extra_drawer_scope_pc),14,
                    if(tab==project) C.accent else C.sub,FontWeight.Medium,
                    Modifier.weight(1f).background(if(tab==project) C.surface else C.soft,RoundedCornerShape(10.dp))
                        .flatTap {project=tab}.padding(10.dp),align=TextAlign.Center)
            }
        }
        Entry(term,tr(R.string.extra_drawer_scope_search),Modifier.fillMaxWidth().padding(vertical=12.dp),true) {term=it}
        val scopes=devices.flatMap { (device,catalog) ->
            if (project) catalog.workspaces.map { SearchScope(device.id,it.id,it.title) }
            else listOf(SearchScope(device.id,label=device.name))
        }.filter { it.label.contains(term.trim(),true) }
        LazyColumn(Modifier.weight(1f,false)) {
            if (scopes.isEmpty()) item { Label(tr(R.string.extra_drawer_scope_empty),14,C.sub) }
            items(scopes) { scope ->
                RowItem(scope.label,if (project) devices.find { it.first.id==scope.device }?.first?.name.orEmpty() else "",
                    trailing={Tick(search.scope==scope)}) { apply(scope) }
            }
        }
        Spacer(Modifier.height(12.dp))
    }
}
