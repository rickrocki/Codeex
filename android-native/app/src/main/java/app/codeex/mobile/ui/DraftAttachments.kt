package app.codeex.mobile.ui

import android.graphics.Bitmap
import android.os.SystemClock
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.*
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalViewConfiguration
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.DraftPhotos
import app.codeex.mobile.files.readBitmap
import java.io.File
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

@Composable
internal fun DraftAttachments(address: String, rows: List<Json>, photos: DraftPhotos, remove: (Json) -> Unit) {
    val tr = LocalWords.current
    val files by produceState<Map<Json,File>>(emptyMap(),address,rows) {
        value = withContext(Dispatchers.IO) {
            rows.mapNotNull { row -> photos.find(address,row)?.let { row to it } }.toMap()
        }
    }
    var selected by remember(address) { mutableStateOf<Json?>(null) }
    var lastRemoval by remember(address) { mutableStateOf<Pair<Int,Long>?>(null) }
    val doubleTapTimeout = LocalViewConfiguration.current.doubleTapTimeoutMillis
    val shape = RoundedCornerShape(8.dp)
    val labelRemove = tr(R.string.ui_edgerail_settings_remove)
    Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 16.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
        rows.forEachIndexed { index,row ->
            key(row,index) {
                val name = row.str("name","title",fallback = tr(R.string.extra_art_group_image))
                val photo = files[row]
                if (row.str("type") == "image") {
                    val preview by produceState<Bitmap?>(null,photo) {
                        value = if (photo == null) null else withContext(Dispatchers.IO) { readBitmap(photo,300) }
                    }
                    Box(Modifier.size(MessageThumbnailSize + 12.dp)) {
                        Box(Modifier.align(Alignment.BottomStart).size(MessageThumbnailSize).clip(shape)
                            .background(C.soft).clickable(enabled = photo != null) { selected = row },
                            contentAlignment = Alignment.Center) {
                            val bitmap = preview
                            if (bitmap != null) Image(bitmap.asImageBitmap(),name,Modifier.fillMaxSize(),
                                contentScale=ContentScale.Crop)
                            else Glyph(R.drawable.ic_imageoutline16,20,C.sub,name)
                            if (photo?.extension == "raw") Label(tr(R.string.ui_chat_launcher_rawshort),9,
                                Color.White,FontWeight.SemiBold,Modifier.align(Alignment.TopStart).padding(2.dp)
                                    .background(Color.Black.copy(alpha=.5f),RoundedCornerShape(4.dp))
                                    .padding(horizontal=3.dp),lines=1)
                        }
                        Action(R.drawable.ic_closeoutline16,"$labelRemove $name",13,Color.White,24,
                            Modifier.align(Alignment.TopEnd).background(Color.Black.copy(alpha=.7f),CircleShape)) {
                            // A second tap at the same spot could remove the next photo as it slides over.
                            val now = SystemClock.uptimeMillis()
                            val last = lastRemoval
                            if (last == null || last.first != index || now - last.second > doubleTapTimeout) {
                                lastRemoval = index to now
                                remove(row)
                            }
                        }
                    }
                } else {
                    Row(Modifier.background(C.soft,shape).padding(horizontal=10.dp,vertical=8.dp),
                        horizontalArrangement=Arrangement.spacedBy(8.dp),verticalAlignment=Alignment.CenterVertically) {
                        Glyph(R.drawable.ic_fileoutline16)
                        Label(name,13,modifier=Modifier.widthIn(max = 150.dp),lines=1)
                        Action(R.drawable.ic_closeoutline16,"$labelRemove $name",13,box=20) { remove(row) }
                    }
                }
            }
        }
    }
    val opened = selected ?: return
    val picture = files[opened] ?: return
    val available = rows.filter { it in files }
    val index = available.indexOf(opened)
    if (index < 0) return
    var visible by remember(opened) { mutableStateOf(true) }
    Dialog(onDismissRequest = { selected = null },properties = DialogProperties(
        usePlatformDefaultWidth=false,decorFitsSystemWindows=false)) {
        Box(Modifier.fillMaxSize().background(Color.Black)) {
            key(picture) {
                ZoomImage(picture,index,available.size,{ visible = !visible },{ visible = true },
                    { selected = null },{ step -> selected = available.getOrNull(index+step) },{ selected = null })
            }
            if (visible) Row(Modifier.statusBarsPadding().fillMaxWidth().padding(horizontal=10.dp).height(48.dp),
                verticalAlignment=Alignment.CenterVertically) {
                Action(R.drawable.ic_arrowleftoutline18,tr(R.string.ui_common_backa11y),18,Color.White) { selected=null }
                Spacer(Modifier.weight(1f))
                Label("${index+1} / ${available.size}",15,Color.White)
                Spacer(Modifier.weight(1f))
                Action(R.drawable.ic_trashoutline16,labelRemove,18,Color.White) { selected=null;remove(opened) }
            }
        }
    }
}
