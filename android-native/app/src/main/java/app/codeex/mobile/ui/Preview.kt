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

import android.Manifest
import android.graphics.Bitmap
import android.os.Build
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.ui.layout.ContentScale
import app.codeex.mobile.files.*
import java.io.File

internal val LocalPictures = compositionLocalOf<List<RemoteFile>> { emptyList() }
internal val MessageThumbnailSize = 56.dp

private fun Modifier.inlinePictureSize(ratio: Float?): Modifier {
    val maxWidth = 240.dp
    val maxHeight = 360.dp
    val minSide = 66.dp
    if (ratio == null) return widthIn(max = maxWidth).heightIn(min = minSide, max = maxHeight)
    // A fixed width followed by aspectRatio can force a long screenshot past
    // maxHeight, even beyond what Compose can represent in Constraints.
    return size(
        width = (maxHeight * ratio).coerceIn(minSide, maxWidth),
        height = (maxWidth / ratio).coerceIn(minSide, maxHeight)
    )
}

@Composable
fun InlinePicture(file: RemoteFile, pictures: List<RemoteFile> = LocalPictures.current, thumbnail: Boolean = false) {
    val tr = LocalWords.current
    val p = P
    val label = file.label.ifBlank { tr(R.string.extra_art_group_image) }
    val web = file.path.startsWith("https://", true) || file.path.startsWith("http://", true)
    if (web && !thumbnail) {
        Label(label,14,C.blue,modifier = Modifier.flatTap { p.visit(file) })
        return
    }
    var retry by remember(file) { mutableIntStateOf(0) }
    var error by remember(file) { mutableStateOf("") }
    val limit = if (thumbnail) 300 else 900
    val bitmap by produceState<Bitmap?>(null, file, retry, limit) {
        value = null
        error = ""
        if (web) return@produceState
        try {
            value = withContext(Dispatchers.IO) {
                val small = if (file.localImage.isNotEmpty()) try {
                    readBitmap(p.fetchFile(file,thumbnail = true),limit)
                } catch (e: kotlinx.coroutines.CancellationException) { throw e }
                catch (_: Exception) { null } else null
                small ?: readBitmap(p.fetchFile(file,force = retry > 0),limit) ?: error(tr(R.string.pilot_file_image_missing))
            }
        } catch (e: kotlinx.coroutines.CancellationException) { throw e }
        catch (e: Exception) { error = p.message(e) }
    }
    val ratio = file.aspectRatio ?: bitmap?.let { it.width.toFloat() / it.height }
    val frame = if (thumbnail) Modifier.size(MessageThumbnailSize) else Modifier.padding(vertical = 5.dp).inlinePictureSize(ratio)
    Box(frame
        .clip(RoundedCornerShape(10.dp)).background(C.soft).clickable {
            if (error.isEmpty()) p.visit(file,pictures) else retry++
        },contentAlignment = Alignment.Center) {
        bitmap?.let { img ->
            Image(img.asImageBitmap(),label,Modifier.matchParentSize(),
                contentScale = if (thumbnail) ContentScale.Crop else ContentScale.Fit)
        } ?: if (thumbnail) {
            if (error.isEmpty()) Glyph(R.drawable.ic_imageoutline16,22,C.sub,label)
            else Glyph(R.drawable.ic_reloadoutline16,22,C.blue,tr(R.string.ui_common_retry) + " " + label)
        } else Row(Modifier.padding(15.dp), verticalAlignment = Alignment.CenterVertically) {
            Glyph(R.drawable.ic_imageoutline16,22,C.blue)
            Label(if (error.isEmpty()) file.name else error + " · " + tr(R.string.ui_common_retry),13,C.blue,modifier = Modifier.padding(start = 9.dp),lines = 2)
        }
    }
}

@Composable
fun Preview() {
    val tr = LocalWords.current
    val p = P
    val context = LocalContext.current
    val entry = p.preview ?: return
    val position = p.gallery.indexOf(entry)
    val scope=rememberCoroutineScope()
    var file by remember(entry) { mutableStateOf<File?>(null) }
    var ranges by remember(entry) { mutableStateOf<FileRanges?>(null) }
    var completeOnly by remember(entry) { mutableStateOf(false) }
    val pdf=!entry.asSource && entry.name.endsWith(".pdf",true)
    val media=!entry.asSource && entry.isMedia
    var error by remember(entry) { mutableStateOf("") }
    var retry by remember(entry) { mutableIntStateOf(0) }
    var actions by remember(entry) { mutableStateOf(false) }
    var bars by remember(entry) { mutableStateOf(true) }
    var copying by remember(entry) { mutableStateOf<Job?>(null) }
    var progress by remember(entry) { mutableLongStateOf(0L) }
    var total by remember(entry) { mutableLongStateOf(entry.size) }
    suspend fun download(force:Boolean=false):File {
        progress=0
        return p.fetchFile(entry,force) { bytes,length -> progress=bytes;total=length }
    }
    fun materialize(run:(File)->Unit) {
        actions=false
        if(copying!=null) return
        val current=file
        if(current!=null) {run(current);return}
        val work=scope.launch(start=CoroutineStart.LAZY) {
            try {
                val item=download()
                file=item
                run(item)
            } catch (e:CancellationException) {throw e}
            catch(e:Exception) {p.toast(p.message(e))}
            finally {copying=null}
        }
        copying=work
        work.start()
    }
    LaunchedEffect(entry,retry,completeOnly) {
        error=""
        try {
            if (!completeOnly && entry.canReadRange && (media || pdf && Build.VERSION.SDK_INT>=26)) {
                ranges=try {
                    p.client(entry.key.device).openRanges(entry).takeIf {it.size>=512*1024}
                } catch(e:HostError) {if(e.status==404 && e.code!="missing") null else throw e}
            } else ranges=null
            if(ranges==null && file==null) file=download(retry>0)
        } catch(e:CancellationException) { throw e }
        catch(e:Exception) { error=p.message(e) }
    }
    val save = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument(mimeOf(entry.name))) { uri ->
        val current = file
        if(uri!=null && current!=null) p.launch {
            withContext(Dispatchers.IO) {
                context.contentResolver.openOutputStream(uri)?.use { out -> current.inputStream().use { it.copyTo(out) } }
                    ?: error(tr(R.string.pilot_file_save_failed))
            }
            p.toast(tr(R.string.pilot_file_saved))
        }
    }
    fun album() {
        file?.let { image -> p.launch { context.saveImage(image); p.toast(tr(R.string.pilot_file_save_album)) } }
    }
    val permission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { if (it) album() }
    fun store() = materialize {
        if (entry.image && Build.VERSION.SDK_INT < 29) permission.launch(Manifest.permission.WRITE_EXTERNAL_STORAGE)
        else if (entry.image) album() else save.launch(entry.name)
        actions=false
    }
    val current = file
    val stream = ranges
    val ink = if (entry.image) Color.White else C.text
    val bg = if (entry.image) Color.Black else C.background
    Box(Modifier.fillMaxSize().background(bg).flatTap {}) {
        if (stream!=null || current!=null && (media || pdf)) {
            Column(Modifier.fillMaxSize().systemBarsPadding().padding(top=54.dp)) {
                val loaded=current.takeIf {stream==null}
                if(pdf) PdfReader(stream,loaded) {completeOnly=true}
                else NativePlayer(entry,stream,loaded) {completeOnly=true}
            }
        } else if (current==null) {
            Column(Modifier.align(Alignment.Center),horizontalAlignment=Alignment.CenterHorizontally) {
                if (error.isEmpty()) FileProgress(progress,total)
                else {
                    Label(error,14,ink)
                    TextButton(onClick = {retry++}) { Label(tr(R.string.ui_common_retry),15,C.blue) }
                }
            }
        } else if (entry.image) {
            key(entry,retry) {
                ZoomImage(current,position,p.gallery.size,{ bars=!bars },{ actions=true },
                    { p.panel=Panel.None },p::turnPhoto,{ file=null; retry++ })
            }
        } else Column(Modifier.fillMaxSize().systemBarsPadding().padding(top=54.dp)) {
            Document(current,entry)
        }
        if (bars) Row(Modifier.fillMaxWidth().statusBarsPadding().padding(horizontal=10.dp).height(48.dp),
            verticalAlignment=Alignment.CenterVertically) {
            Action(R.drawable.ic_arrowleftoutline18,tr(R.string.ui_common_backa11y),18,ink) {p.panel=Panel.None}
            val label = when {
                !entry.image -> entry.name
                p.gallery.size > 1 -> "${position+1} / ${p.gallery.size}"
                else -> ""
            }
            Label(label,15,ink,FontWeight.SemiBold,Modifier.weight(1f),1,align=if(entry.image) TextAlign.Center else null)
            if (current!=null || stream!=null) {
                Action(R.drawable.ic_downloadoutline16,tr(R.string.ui_common_save),18,ink) { store() }
                Action(R.drawable.ic_ellipsisoutline16,tr(R.string.ui_edgerail_more),18,ink) { actions=true }
            }
        }
        if (copying!=null) {
            BackHandler {copying?.cancel()}
            Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha=.22f)).flatTap {},
                contentAlignment=Alignment.Center) {
                CardBox(Modifier.widthIn(max=285.dp).padding(20.dp)) {
                    Column(Modifier.fillMaxWidth().padding(18.dp),horizontalAlignment=Alignment.CenterHorizontally) {
                        FileProgress(progress,total)
                        TextButton(onClick={copying?.cancel()}) {Label(tr(R.string.ui_common_cancel),14,C.accent)}
                    }
                }
            }
        }
        if (actions && (current!=null || stream!=null)) {
            BackHandler { actions=false }
            Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha=.25f)).flatTap {actions=false}) {
                CardBox(Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(12.dp)) {
                    if (entry.saved == null) {
                        val kept = p.favorites.any { it.key == entry.key && it.id == "file-${entry.cacheKey}" }
                        RowItem(if (kept) tr(R.string.extra_saved) else tr(R.string.ui_bookmarks_action_save),
                            icon=if(kept) R.drawable.ic_bookmarkfill16 else R.drawable.ic_bookmarkoutline16) {
                            materialize { p.favoriteFile(entry,it) }
                            actions=false
                        }
                    }
                    RowItem(tr(R.string.ui_common_save),icon=R.drawable.ic_downloadoutline16) {store()}
                    RowItem(tr(R.string.ui_artifacts_action_share),icon=R.drawable.ic_shareoutline16) {materialize { context.viewer(it,true) }}
                    RowItem(tr(R.string.pilot_file_open_external),icon=R.drawable.ic_fileoutline16) {materialize { context.viewer(it) }}
                }
            }
        }
    }
}

@Composable
private fun Document(file:File,entry:RemoteFile) {
    val tr = LocalWords.current
    val context=LocalContext.current
    val extension=file.extension.lowercase()
    val type=mimeOf(file.name)
    when {
        !entry.asSource && extension in setOf("pptx","xlsx","docx") -> OfficeView(file)
        entry.asSource || canReadText(entry.name,entry.mime.ifEmpty {type}) -> key(entry) {TextViewer(file,entry)}
        else -> Column(Modifier.fillMaxSize(),horizontalAlignment=Alignment.CenterHorizontally, verticalArrangement=Arrangement.Center) {
            Glyph(R.drawable.ic_fileoutline16,44,C.blue)
            Label(file.name,15,modifier=Modifier.padding(14.dp))
            Label(fileSize(file.length()),13,C.muted)
            TextButton(onClick={ context.viewer(file) }) { Text(tr(R.string.pilot_file_open_external)) }
        }
    }
}

@Composable
private fun FileProgress(done:Long,total:Long) {
    val c=C
    Column(Modifier.widthIn(max=245.dp).padding(14.dp),horizontalAlignment=Alignment.CenterHorizontally,
        verticalArrangement=Arrangement.spacedBy(10.dp)) {
        if (total>0) LinearProgressIndicator(progress={ (done.toFloat()/total).coerceIn(0f,1f) }, modifier=Modifier.fillMaxWidth())
        else CircularProgressIndicator()
        val size=if(total>0) fileSize(done)+" / "+fileSize(total) else if(done>0) fileSize(done) else ""
        Label(LocalWords.current(R.string.extra_file_downloading)+" "+size,13,c.sub)
    }
}
