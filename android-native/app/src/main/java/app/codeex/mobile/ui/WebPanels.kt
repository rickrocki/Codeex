package app.codeex.mobile.ui

import android.app.DownloadManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.platform.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.web.*
import app.codeex.mobile.core.newId
import app.codeex.mobile.core.json
import kotlinx.coroutines.*
import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import java.util.Calendar
import java.text.DateFormat
import java.util.Date

private fun WebNavigator.external(context:Context,url:String) {
    val target=webAddress(url)?:return
    runCatching {context.startActivity(Intent(Intent.ACTION_VIEW,Uri.parse(target)).addCategory(Intent.CATEGORY_BROWSABLE))}
        .onFailure {pilot.toast(target)}
    panel=WebPanel.None
}

@Composable
internal fun BrowserMenu(n:WebNavigator) {
    val tr=LocalWords.current
    val context=LocalContext.current
    val tab=n.tab
    val bookmarked=n.data.rows(WebList.Bookmarks).any {it.url==tab.url}
    fun dismiss() {n.panel=WebPanel.None}
    Bottom(tr(R.string.extra_web_menu_localbrowser),::dismiss) {
        Column(Modifier.verticalScroll(rememberScrollState()).padding(bottom=10.dp)) {
            if(tab.url.isNotBlank()) {
                Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.SpaceAround) {
                    Action(R.drawable.ic_reloadoutline16,tr(R.string.extra_web_page_reload),19,C.accent) {n.reload()}
                    Action(R.drawable.ic_shareoutline16,tr(R.string.extra_web_menu_share),19,C.accent) {
                        dismiss();context.shareText(tab.url)
                    }
                    Action(R.drawable.ic_copyoutline16,tr(R.string.extra_web_link_copy),19,C.accent) {dismiss();context.copyText(tab.url)}
                    Action(R.drawable.ic_globeoutline18,tr(R.string.extra_web_openinsystem),19,C.accent) {n.external(context,tab.url)}
                }
                Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.SpaceEvenly,verticalAlignment=Alignment.CenterVertically) {
                    TextButton(onClick={n.zoom(tab.zoom-10)}) {Text("A−")}
                    TextButton(onClick={n.zoom(100)}) {Text("${tab.zoom}%")}
                    TextButton(onClick={n.zoom(tab.zoom+10)}) {Text("A+")}
                }
                Line()
                RowItem(tr(R.string.extra_web_menu_find),icon=R.drawable.ic_searchoutline14) {dismiss();n.find=""}
                RowItem(tr(R.string.extra_web_menu_desktopsite),icon=R.drawable.ic_devicegeneric16,
                    trailing={Toggle(tab.desktop,38) {n.changeDesktop()}}) {n.changeDesktop()}
                RowItem(tr(R.string.extra_web_menu_reader),icon=R.drawable.ic_fileoutline16,trailing={Tick(n.document!=null)}) {
                    dismiss()
                    if(n.document==null) n.reader(context,tr) else {n.clearFind();n.document=null}
                }
                RowItem(tr(if(bookmarked) R.string.extra_web_menu_bookmarked else R.string.extra_web_menu_addbookmark),
                    icon=if(bookmarked) R.drawable.ic_bookmarkfill16 else R.drawable.ic_bookmarkoutline16) {
                    n.store(n.data.bookmark(tab));dismiss()
                }
                Line()
            }
            RowItem(tr(R.string.extra_web_menu_bookmarks),icon=R.drawable.ic_bookmarkoutline16) {n.show(WebList.Bookmarks)}
            RowItem(tr(R.string.extra_web_menu_history),icon=R.drawable.ic_clockoutline16) {n.show(WebList.History)}
            RowItem(tr(R.string.extra_web_menu_downloads),icon=R.drawable.ic_downloadoutline16) {n.show(WebList.Downloads)}
            RowItem(tr(R.string.extra_web_menu_newprivatetab),icon=R.drawable.ic_eyeclosedoutline16) {n.newTab(privateMode=true)}
            Line()
            RowItem(tr(R.string.extra_web_menu_backtoapp),icon=R.drawable.ic_arrowleftoutline18) {n.exit(false)}
            RowItem(tr(R.string.extra_web_menu_closebrowser),icon=R.drawable.ic_closeoutline16) {n.exit(true)}
            Label(tr(R.string.extra_web_menu_localbrowserdesc),12,C.muted,modifier=Modifier.padding(12.dp))
        }
    }
}

@Composable
internal fun LinkMenu(n:WebNavigator) {
    val tr=LocalWords.current
    val context=LocalContext.current
    val url=n.link
    Bottom(Uri.parse(url).host.orEmpty(),{n.back()}) {
        Label(url,13,C.sub,modifier=Modifier.padding(12.dp),lines=3)
        RowItem(tr(R.string.extra_web_link_opennewtab),icon=R.drawable.ic_plusoutline16) {n.newTab(url,n.tab.incognito)}
        RowItem(tr(R.string.extra_web_link_copy),icon=R.drawable.ic_copyoutline16) {context.copyText(url);n.back()}
        RowItem(tr(R.string.extra_web_menu_share),icon=R.drawable.ic_shareoutline16) {context.shareText(url);n.back()}
        if(n.linkedImage) RowItem(tr(R.string.extra_web_link_saveimage),icon=R.drawable.ic_downloadoutline16) {
            n.requestDownload(url,null,null)
        }
        RowItem(tr(R.string.extra_web_openinsystem),icon=R.drawable.ic_globeoutline18) {n.external(context,url)}
    }
}

@Composable
internal fun SiteInformation(n:WebNavigator) {
    val tr=LocalWords.current
    val context=LocalContext.current
    val url=n.tab.url.toHttpUrlOrNull() ?:return
    Bottom(tr(R.string.extra_web_page_connectioninfo),{n.back()}) {
        RowItem(tr(R.string.extra_web_page_protocol),url.scheme.uppercase(),color=if(url.isHttps)C.text else C.warn)
        RowItem(tr(R.string.extra_web_page_host),url.host)
        RowItem(tr(R.string.extra_web_page_port),url.port.toString())
        RowItem(tr(R.string.extra_web_page_copyaddress),n.tab.url,icon=R.drawable.ic_copyoutline16) {context.copyText(n.tab.url);n.back()}
        Label(tr(R.string.extra_web_page_connectionnote),12,C.muted,modifier=Modifier.padding(10.dp))
    }
}

@Composable
internal fun BrowserRecords(n:WebNavigator) {
    val tr=LocalWords.current
    val context=LocalContext.current
    val type=n.list
    val title=tr(when(type) {
        WebList.History -> R.string.extra_web_menu_history
        WebList.Bookmarks -> R.string.extra_web_menu_bookmarks
        WebList.Downloads -> R.string.extra_web_menu_downloads
    })
    var filter by remember {mutableStateOf("")}
    var sorting by remember {mutableStateOf(false)}
    var menu by remember {mutableStateOf(false)}
    var removal by remember {mutableStateOf<Set<String>>(emptySet())}
    var editing by remember {mutableStateOf<WebRecord?>(null)}
    var options by remember {mutableStateOf<WebRecord?>(null)}
    val all=n.data.rows(type)
    val selection=remember(filter,all,sorting) {
        val filtered=all.filter {it.matches(filter)}
        if(sorting) filtered.sortedBy {it.title.lowercase()} else filtered
    }
    fun replace(rows:List<WebRecord>) {n.store(n.data.replace(type,rows))}
    val export=rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/json")) {uri->
        if(uri!=null) n.pilot.launch {
            withContext(Dispatchers.IO) {
                val values=json(type.field to all.map {it.saved(type)})
                context.contentResolver.openOutputStream(uri)?.bufferedWriter()?.use {it.write(values.toString(2))}
                    ?:error(tr(R.string.pilot_file_export_failed))
            }
        }
    }
    fun open(row:WebRecord) {
        if(type==WebList.Downloads) {
            val manager=context.getSystemService(DownloadManager::class.java)
            val item=if(row.receipt>0)runCatching {manager.getUriForDownloadedFile(row.receipt)}.getOrNull() else null
            val intent=if(item!=null) Intent(Intent.ACTION_VIEW).setDataAndType(item,manager.getMimeTypeForDownloadedFile(row.receipt))
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION) else Intent(DownloadManager.ACTION_VIEW_DOWNLOADS)
            runCatching {context.startActivity(intent)}.onFailure {n.pilot.toast(tr(R.string.extra_web_download_failed))}
        } else n.navigate(row.url)
    }
    val today=remember {Calendar.getInstance().apply {
        set(Calendar.HOUR_OF_DAY,0);set(Calendar.MINUTE,0);set(Calendar.SECOND,0);set(Calendar.MILLISECOND,0)
    }}
    val yesterday=remember { (today.clone() as Calendar).apply {add(Calendar.DATE,-1)}.timeInMillis }
    Column(Modifier.fillMaxSize().background(C.background).systemBarsPadding().displayCutoutPadding().imePadding()) {
        Top(title,trailing={
            Box {
                Action(R.drawable.ic_ellipsisoutline16,tr(R.string.extra_web_toolbar_menu),18,C.text) {menu=true}
                DropdownMenu(expanded=menu,onDismissRequest={menu=false}) {
                    DropdownMenuItem(text={Text(tr(if(sorting) R.string.extra_web_daily_sort_time else R.string.extra_web_daily_sort_title))},
                        onClick={sorting=!sorting;menu=false})
                    DropdownMenuItem(text={Text(tr(R.string.extra_web_action_export))},onClick={
                        export.launch("Pilot-${type.field}.json");menu=false
                    })
                    if(type!=WebList.Bookmarks) for((caption,span) in listOf(R.string.extra_web_daily_clean_hour to 3600000L,
                        R.string.extra_web_daily_clean_day to 86400000L)) {
                        DropdownMenuItem(text={Text(tr(caption))},onClick={
                            removal=all.filter {it.at>=System.currentTimeMillis()-span}.map {it.id}.toSet();menu=false
                        })
                    }
                    DropdownMenuItem(text={Text(tr(R.string.extra_web_action_clearall),color=C.warn)},onClick={
                        removal=all.map {it.id}.toSet();menu=false
                    })
                }
            }
        },back={n.back()})
        Entry(filter,tr(R.string.extra_web_daily_search),Modifier.fillMaxWidth().padding(horizontal=14.dp,vertical=8.dp),true) {filter=it}
        if(type==WebList.Downloads) RowItem(tr(R.string.extra_web_menu_downloads),
            icon=R.drawable.ic_downloadoutline16) {
            runCatching {context.startActivity(Intent(DownloadManager.ACTION_VIEW_DOWNLOADS))}
        }
        if(selection.isEmpty()) Label(tr(if(filter.isBlank()) R.string.extra_web_sheet_empty else R.string.extra_web_daily_searchempty),
            14,C.muted,modifier=Modifier.padding(20.dp))
        val time=remember {DateFormat.getDateInstance(DateFormat.MEDIUM)}
        fun heading(at:Long):String=when {
            at>=today.timeInMillis -> tr(R.string.extra_web_daily_group_today)
            at>=yesterday -> tr(R.string.extra_web_daily_group_yesterday)
            at>0 -> time.format(Date(at))
            else -> tr(R.string.extra_web_daily_group_earlier)
        }
        LazyColumn(Modifier.fillMaxWidth().weight(1f).padding(horizontal=14.dp)) {
            itemsIndexed(selection,key={_,row->row.id}) {i,row->
                if(!sorting && (i==0 || heading(row.at)!=heading(selection[i-1].at))) SectionTitle(heading(row.at))
                LinkRow(row,extra={
                    Action(R.drawable.ic_ellipsisoutline16,tr(R.string.ui_edgerail_more),17,C.sub,32) {options=row}
                }) {open(row)}
                Line()
            }
        }
    }
    options?.let {row->
        BackHandler {options=null}
        Bottom(row.title.ifBlank {row.host},{options=null}) {
            RowItem(tr(R.string.extra_web_link_opennewtab)) {options=null;n.newTab(row.url,n.tab.incognito)}
            RowItem(tr(R.string.extra_web_link_copy)) {options=null;context.copyText(row.url)}
            RowItem(tr(R.string.extra_web_menu_share)) {options=null;context.shareText(row.url)}
            if(type==WebList.Bookmarks) RowItem(tr(R.string.extra_web_action_rename)) {options=null;editing=row}
            if(type==WebList.History) RowItem(tr(R.string.extra_web_daily_clean_sitedelete),row.host,color=C.warn) {
                removal=all.filter {it.host==row.host}.map {it.id}.toSet();options=null
            }
            RowItem(tr(R.string.ui_common_delete),color=C.warn) {options=null;replace(all-row)}
        }
    }
    editing?.let {row->
        AskText(tr(R.string.extra_web_action_rename),row.title,row.host,tr(R.string.ui_common_save),{editing=null}) {
            titleValue->replace(all.map {if(it.id==row.id) it.copy(title=titleValue.take(300)) else it});editing=null
        }
    }
    if(removal.isNotEmpty()) Confirm(tr(R.string.extra_web_daily_cleanconfirm_title),tr(R.string.extra_web_daily_cleanconfirm_body),
        tr(R.string.extra_web_daily_clearconfirm_confirm),{removal=emptySet()}) {
        replace(all.filterNot {it.id in removal});removal=emptySet()
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
internal fun BrowserTabs(n:WebNavigator) {
    val tr=LocalWords.current
    var mode by remember {mutableIntStateOf(if(n.tab.incognito)1 else 0)}
    var filter by remember {mutableStateOf("")}
    var group by remember {mutableStateOf<String?>(null)}
    var groupMenu by remember {mutableStateOf(false)}
    var groupName by remember {mutableStateOf<String?>(null)}
    var closeAll by remember {mutableStateOf(false)}
    val chosen=remember {mutableStateListOf<String>()}
    val privateMode=mode==1
    val grid=mode==2
    val same=n.data.tabs.filter {it.incognito==privateMode}
    val tabs=same.filter { (filter.isBlank() || it.display.contains(filter,true) || it.url.contains(filter,true)) &&
        (privateMode || group==null || it.group==group) }.sortedByDescending {it.pinned}
    val colors=C
    fun choose(tab:WebTab) {
        if(n.multiple) {
            if(!chosen.remove(tab.id))chosen.add(tab.id)
        } else n.select(tab.id)
    }
    fun move(id:String) {
        n.store(n.data.copy(tabs=n.data.tabs.map {if(it.id in chosen) it.copy(group=id) else it}))
        chosen.clear();n.multiple=false;groupMenu=false;group=id
    }
    BackHandler(n.multiple || groupMenu) {
        if(groupMenu) groupMenu=false else {n.multiple=false;chosen.clear()}
    }
    Column(Modifier.fillMaxSize().background(C.background).systemBarsPadding().displayCutoutPadding().imePadding()) {
        Top(tr(R.string.extra_web_toolbar_tabs).replace("{count}",same.size.toString()),trailing={
            TextButton(onClick={n.multiple=!n.multiple;chosen.clear()}) {
                Text(tr(if(n.multiple) R.string.extra_web_tabs_exitmultiselect else R.string.extra_web_tabs_multiselect))
            }
        },back={n.back()})
        Column(Modifier.padding(horizontal=12.dp).weight(1f)) {
            Segments(listOf(tr(R.string.extra_web_tabs_segment_tabs),tr(R.string.extra_web_tabs_segment_incognito),
                tr(R.string.extra_web_tabs_segment_grid)),mode) {mode=it;chosen.clear();group=null}
            Entry(filter,tr(R.string.extra_web_tabs_search),Modifier.fillMaxWidth().padding(vertical=9.dp),true) {filter=it}
            if(n.data.groups.isNotEmpty() && !privateMode) Row(Modifier.horizontalScroll(rememberScrollState()),
                verticalAlignment=Alignment.CenterVertically) {
                for((id,name) in listOf(null to tr(R.string.ui_common_all),"" to tr(R.string.extra_web_tabs_group_ungrouped))+
                    n.data.groups.map {it.key to it.value}) {
                    Label(name,12,if(group==id) C.blue else C.sub,modifier=Modifier.background(
                        if(group==id) C.bubble else C.card,CircleShape).clickable {group=id}.padding(11.dp))
                    Spacer(Modifier.width(5.dp))
                }
                if(!group.isNullOrEmpty()) Action(R.drawable.ic_trashoutline16,tr(R.string.extra_web_tabs_group_delete),15,C.warn) {
                    group?.let {n.store(n.data.removeGroup(it))};group=null
                }
            }
            val across=if(grid) (pilotWindowWidth()/165).coerceIn(2,5) else 1
            LazyColumn(Modifier.weight(1f),verticalArrangement=Arrangement.spacedBy(8.dp),contentPadding=PaddingValues(vertical=8.dp)) {
                if(tabs.isEmpty()) item {
                    Label(tr(if(filter.isBlank()) R.string.extra_web_tabs_empty else R.string.extra_web_tabs_searchempty),
                        14,colors.muted,modifier=Modifier.padding(14.dp))
                }
                items(tabs.chunked(across)) {row->
                    Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(8.dp)) {
                        for(tab in row) {
                            val selected=tab.id==n.selected
                            val shape=RoundedCornerShape(14.dp)
                            Column(Modifier.weight(1f).clip(shape).background(colors.card)
                                .border(1.dp,if(selected) colors.blue else colors.divider,shape)
                                .combinedClickable(onClick={choose(tab)},onLongClick={n.multiple=true;choose(tab)})
                                .padding(9.dp)) {
                                if(grid) Box(Modifier.fillMaxWidth().height(86.dp).background(colors.soft,RoundedCornerShape(10.dp)),
                                    contentAlignment=Alignment.Center) {
                                    Label(tab.host.take(1).uppercase().ifBlank {"+"},30,colors.accent,FontWeight.Bold)
                                }
                                Row(verticalAlignment=Alignment.CenterVertically) {
                                    if(n.multiple) Tick(tab.id in chosen)
                                    else if(!tab.incognito) Action(if(tab.pinned) R.drawable.ic_pinfill16 else R.drawable.ic_pinoutline16,
                                        tr(if(tab.pinned) R.string.extra_web_tabs_unpin else R.string.extra_web_tabs_pin),14,
                                        if(tab.pinned) colors.accent else colors.sub,28) {n.record(tab.copy(pinned=!tab.pinned))}
                                    Column(Modifier.weight(1f)) {
                                        Label(tab.display.ifBlank {tr(R.string.extra_web_toolbar_newtab)},13,weight=FontWeight.Medium,lines=1)
                                        if(tab.host.isNotEmpty())Label(tab.host,11,colors.sub,lines=1)
                                    }
                                    if(!n.multiple) Action(R.drawable.ic_closeoutline16,tr(R.string.extra_web_tabs_close),14,colors.sub,29) {
                                        n.close(setOf(tab.id))
                                    }
                                }
                            }
                        }
                        repeat(across-row.size) {Spacer(Modifier.weight(1f))}
                    }
                }
                if(!privateMode && n.data.closed.isNotEmpty() && filter.isBlank() && !n.multiple) {
                    item {
                        Row(verticalAlignment=Alignment.CenterVertically) {
                            Label(tr(R.string.extra_web_tabs_recentlyclosed),13,colors.sub,modifier=Modifier.weight(1f))
                            TextButton(onClick={n.store(n.data.copy(closed=emptyList()))}) {Text(tr(R.string.extra_web_tabs_clearclosed))}
                        }
                    }
                    items(n.data.closed,key={it.id}) {closed->
                        RowItem(closed.display,closed.host,icon=R.drawable.ic_clockoutline16) {
                            n.store(n.data.restore(closed.id));n.panel=WebPanel.None
                        }
                    }
                }
            }
        }
        Row(Modifier.fillMaxWidth().background(C.card).horizontalScroll(rememberScrollState()).padding(horizontal=10.dp),
            horizontalArrangement=Arrangement.SpaceEvenly,verticalAlignment=Alignment.CenterVertically) {
            if(n.multiple) {
                TextButton(onClick={chosen.clear();chosen.addAll(tabs.map {it.id})}) {Text(tr(R.string.extra_web_tabs_selectall))}
                if(!privateMode) TextButton(onClick={groupMenu=true},enabled=chosen.isNotEmpty()) {Text(tr(R.string.extra_web_tabs_group_move))}
                TextButton(onClick={n.close(chosen.toSet());chosen.clear();n.multiple=false},enabled=chosen.isNotEmpty()) {
                    Text(tr(R.string.extra_web_tabs_closeselected)+" (${chosen.size})")
                }
            } else {
                TextButton(onClick={closeAll=true},enabled=same.isNotEmpty()) {Text(tr(R.string.extra_web_tabs_closeall))}
                Action(R.drawable.ic_plusoutline16,tr(R.string.extra_web_toolbar_newtab),21,C.blue,46) {n.newTab(privateMode=privateMode)}
                TextButton(onClick={n.back()}) {Text(tr(R.string.extra_web_action_done))}
            }
        }
    }
    if(closeAll) Confirm(tr(R.string.extra_web_tabs_closeallconfirm_title),tr(R.string.extra_web_tabs_closeallconfirm_body),
        tr(R.string.extra_web_tabs_closeallconfirm_confirm),{closeAll=false}) {
        n.close(same.map {it.id}.toSet());closeAll=false
    }
    if(groupMenu) Bottom(tr(R.string.extra_web_tabs_group_move),{groupMenu=false}) {
        Column(Modifier.verticalScroll(rememberScrollState())) {
            RowItem(tr(R.string.extra_web_tabs_group_create),icon=R.drawable.ic_plusoutline16) {
                groupName=tr(R.string.extra_web_tabs_group_newname).replace("{count}",(n.data.groups.size+1).toString())
            }
            RowItem(tr(R.string.extra_web_tabs_group_ungrouped)) {move("")}
            for((id,label) in n.data.groups) RowItem(label) {move(id)}
        }
    }
    groupName?.let {initial->
        AskText(tr(R.string.extra_web_tabs_group_create),initial,initial,tr(R.string.ui_common_confirm),{groupName=null}) {
            val id=newId()
            n.store(n.data.copy(groups=n.data.groups+(id to it.take(80))))
            groupName=null
            move(id)
        }
    }
}
