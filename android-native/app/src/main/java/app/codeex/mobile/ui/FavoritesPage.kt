package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import java.text.DateFormat
import java.util.Date

@OptIn(ExperimentalFoundationApi::class)
@Composable
internal fun FavoritesPage() {
    val p = P
    val tr = LocalWords.current
    var query by remember { mutableStateOf("") }
    var kind by remember { mutableStateOf("") }
    var showing by remember { mutableStateOf<Favorite?>(null) }
    val selected = remember { mutableStateMapOf<String,Boolean>() }
    var select by remember { mutableStateOf(false) }
    var deleting by remember { mutableStateOf(false) }
    var export by remember { mutableStateOf(false) }
    var writing by remember { mutableStateOf<List<Favorite>>(emptyList()) }
    val entries = p.favorites.toList()
    val filtered = remember(entries,query,kind) { entries.filter { it.matches(query,kind) } }
    val picked = if (select) entries.filter { it.address in selected } else filtered
    val save = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/zip")) { where ->
        if (where != null && writing.isNotEmpty()) p.exportFavorites(writing,where)
        writing = emptyList()
    }
    val restore = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { where ->
        if (where != null) p.importFavorites(where)
    }
    fun stop() { select=false;selected.clear() }
    fun mark(item: Favorite) { if (selected.remove(item.address) == null) selected[item.address] = true }
    fun back() {
        when {
            export -> export=false
            showing != null -> showing=null
            select -> stop()
            else -> p.back()
        }
    }
    BackHandler(p.panel == Panel.None) { back() }
    val detail = showing
    if (detail != null) {
        BookmarkDetail(detail,{showing=null},{ item -> p.saveFavorite(item);showing=item })
        return
    }
    Column(Modifier.fillMaxSize().background(C.background).pilotInsets().imePadding()) {
        Top(if (select) tr(R.string.extra_book_selected).replace("{count}",picked.size.toString()) else tr(R.string.extra_book_title),
            trailing={
                if (select) TextButton(onClick={stop()}) { Label(tr(R.string.ui_common_cancel),13,C.accent) }
                else {
                    Action(R.drawable.ic_checkoutline16,tr(R.string.extra_book_select),18,C.accent) { select=true }
                    Action(R.drawable.ic_shareoutline16,tr(R.string.extra_book_export),18,C.accent) { export=true }
                }
            },back={ back() })
        Entry(query,tr(R.string.extra_book_search),Modifier.fillMaxWidth().padding(horizontal=14.dp,vertical=8.dp),true) { query=it }
        Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal=15.dp,vertical=8.dp),
            horizontalArrangement=Arrangement.spacedBy(7.dp)) {
            for ((value,label) in listOf("" to R.string.extra_book_all_types,"text" to R.string.extra_book_text,
                "message" to R.string.ui_bookmarks_filter_message,"image" to R.string.extra_book_image,
                "file" to R.string.extra_book_file)) {
                val active = kind == value
                Label(tr(label),13,if(active) C.accent else C.sub,FontWeight.Medium,
                    Modifier.background(if(active) C.surface else C.card,RoundedCornerShape(14.dp))
                        .flatTap { kind=value }.padding(horizontal=14.dp,vertical=7.dp))
            }
        }
        LazyColumn(Modifier.fillMaxWidth().weight(1f),contentPadding=PaddingValues(14.dp),
            verticalArrangement=Arrangement.spacedBy(10.dp)) {
            if (filtered.isEmpty()) item {
                Column(Modifier.fillMaxWidth().padding(top=80.dp),horizontalAlignment=Alignment.CenterHorizontally) {
                    Glyph(R.drawable.ic_bookmarkoutline16,38,C.muted)
                    Spacer(Modifier.height(15.dp))
                    Label(tr(if (entries.isEmpty()) R.string.extra_book_empty else R.string.extra_book_no_results),16)
                    if (entries.isEmpty()) Label(tr(R.string.extra_book_hint),13,C.sub,modifier=Modifier.padding(14.dp))
                }
            }
            items(filtered,key={it.address}) { entry ->
                CardBox {
                    Row(Modifier.fillMaxWidth().combinedClickable(
                        onLongClick = { select=true; mark(entry) },
                        onClick = { if (select) mark(entry) else showing=entry }).padding(15.dp)) {
                        if (select) { Tick(entry.address in selected);Spacer(Modifier.width(9.dp)) }
                        Column(Modifier.weight(1f),verticalArrangement=Arrangement.spacedBy(7.dp)) {
                            Label(entry.label,15,weight=FontWeight.SemiBold,lines=2)
                            if (entry.text != entry.label) Label(entry.text,14,C.sub,lines=4)
                            if (entry.note.isNotBlank()) Label(entry.note,13,C.text,lines=2)
                            if (entry.tags.isNotEmpty()) Label(entry.tags.joinToString("  ") { "#$it" },12,C.accent,lines=2)
                            Row(verticalAlignment=Alignment.CenterVertically) {
                                Label(p.hostName(entry.key.device),12,C.muted,modifier=Modifier.weight(1f),lines=1)
                                if (entry.assets.isNotEmpty()) {
                                    Glyph(R.drawable.pilot_clip,13)
                                    Label("${entry.assets.size}  ",12,C.sub)
                                }
                                Label(shortTime(entry.time),11,C.muted)
                            }
                        }
                    }
                }
            }
        }
        if (select) Row(Modifier.fillMaxWidth().background(C.card), horizontalArrangement=Arrangement.SpaceEvenly) {
            TextButton(onClick = { filtered.forEach { selected[it.address]=true } }) { Label(tr(R.string.extra_book_all),14,C.blue) }
            TextButton(enabled=picked.isNotEmpty(),onClick = { export=true }) { Label(tr(R.string.extra_book_export),14,C.blue) }
            TextButton(enabled=picked.isNotEmpty(),onClick = { deleting=true }) { Label(tr(R.string.ui_common_delete),14,C.warn) }
        }
    }
    if (deleting) Confirm(tr(R.string.ui_common_delete),tr(R.string.extra_book_delete_confirm).replace("{count}",picked.size.toString()),
        tr(R.string.ui_common_delete),{deleting=false}) { picked.forEach(p::removeFavorite);deleting=false;stop() }
    if (export) Bottom(tr(R.string.extra_book_backup),{export=false}) {
        if (picked.isNotEmpty()) {
            RowItem(tr(R.string.extra_book_to_phone),tr(R.string.extra_book_selected).replace("{count}",picked.size.toString()),
                R.drawable.ic_downloadoutline16) { writing=picked;export=false;save.launch("Pilot-bookmarks.zip") }
            RowItem(tr(R.string.extra_book_share),icon=R.drawable.ic_shareoutline16) { export=false;p.exportFavorites(picked) }
        }
        RowItem(tr(R.string.extra_book_restore),icon=R.drawable.ic_folderoutline18) {
            export=false;restore.launch(arrayOf("application/zip","application/x-zip-compressed","application/octet-stream"))
        }
        Spacer(Modifier.height(12.dp))
    }
}

@Composable
private fun BookmarkDetail(entry: Favorite, close: () -> Unit, save: (Favorite) -> Unit) {
    val p = P
    val tr = LocalWords.current
    val context = LocalContext.current
    var editing by remember { mutableStateOf(false) }
    var caption by remember(entry) { mutableStateOf(entry.caption) }
    var notes by remember(entry) { mutableStateOf(entry.note) }
    var tags by remember(entry) { mutableStateOf(entry.tags.joinToString(", ")) }
    fun exit() { if (editing) editing=false else close() }
    BackHandler(p.panel==Panel.None) { exit() }
    PageLayout(tr(R.string.extra_book_detail),trailing = {
        if (editing) TextButton(onClick={
            save(entry.copy(caption=caption.trim(),note=notes.trim(),
                tags=tags.split(',','，').map { it.trim() }.filter(String::isNotBlank).distinct()))
            editing=false
        }) { Label(tr(R.string.ui_common_save),14,C.blue) }
        else Action(R.drawable.ic_editoutline16,tr(R.string.extra_book_edit),18,C.accent) { editing=true }
    },back={exit()}) {
        Spacer(Modifier.height(12.dp))
        if (editing) {
            Entry(caption,tr(R.string.extra_book_title_hint),Modifier.fillMaxWidth()) {caption=it}
            SectionTitle(tr(R.string.extra_note))
            Entry(notes,tr(R.string.extra_book_note_hint),Modifier.fillMaxWidth()) {notes=it}
            SectionTitle(tr(R.string.extra_book_tags))
            Entry(tags,tr(R.string.extra_book_tags_hint),Modifier.fillMaxWidth()) {tags=it}
            Spacer(Modifier.height(16.dp))
        }
        CardBox {
            Column(Modifier.padding(15.dp),verticalArrangement=Arrangement.spacedBy(12.dp)) {
                Label(entry.label,18,weight=FontWeight.SemiBold)
                if (entry.text.isNotEmpty() && entry.text!=entry.label)
                    SelectionContainer { Label(entry.text,15,height=24) }
                if (entry.note.isNotBlank()) Label(entry.note,14,C.sub)
                if (entry.tags.isNotEmpty()) Label(entry.tags.joinToString(" · "),13,C.accent)
                Row {
                    Action(R.drawable.ic_copyoutline16,tr(R.string.ui_chat_bubble_copyanswer),17) {context.copyText(entry.text)}
                    Action(R.drawable.ic_shareoutline16,tr(R.string.ui_artifacts_action_share),17) { context.shareText(entry.text) }
                }
            }
        }
        if (entry.assets.isNotEmpty()) {
            SectionTitle(tr(R.string.ui_bookmarks_attachments))
            CardBox {
                entry.assets.forEach { asset ->
                    val file = RemoteFile(entry.key,asset.name,mime=asset.mediaType,size=asset.size,saved=asset)
                    RowItem(asset.name,fileSize(asset.size),if(file.image) R.drawable.ic_imageoutline16 else R.drawable.ic_fileoutline16) {
                        p.visit(file,entry.assets.map { RemoteFile(entry.key,it.name,mime=it.mediaType,size=it.size,saved=it) })
                    }
                }
            }
        }
        SectionTitle(tr(R.string.extra_book_source))
        CardBox {
            RowItem(entry.title,p.hostName(entry.key.device),trailing={
                if (entry.messageId.isNotEmpty()) Glyph(R.drawable.ic_chevronrightoutline14,14)
            }) {
                if (p.devices.none { it.id == entry.key.device && p.enabled(it.id) }) p.toast(tr(R.string.pilot_device_unavailable))
                else if (entry.key.session.isNotEmpty()) p.open(entry.key,entry.title,entry.messageId.takeIf(String::isNotEmpty))
            }
            Line(16,16)
            RowItem(tr(R.string.extra_book_time),DateFormat.getDateTimeInstance().format(Date(entry.time)))
        }
    }
}
