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

import android.graphics.Bitmap
import android.view.WindowManager
import androidx.activity.ComponentActivity
import com.google.zxing.BarcodeFormat
import com.google.zxing.EncodeHintType
import com.google.zxing.qrcode.QRCodeWriter

private fun qrBitmap(value: String): Bitmap {
    val matrix = QRCodeWriter().encode(value, BarcodeFormat.QR_CODE, 850, 850, mapOf(EncodeHintType.MARGIN to 3))
    val image = Bitmap.createBitmap(matrix.width,matrix.height,Bitmap.Config.ARGB_8888)
    val array = IntArray(matrix.width*matrix.height) { n ->
        if (matrix[n%matrix.width, n/matrix.width]) android.graphics.Color.BLACK else android.graphics.Color.WHITE
    }
    image.setPixels(array,0,matrix.width,0,0,matrix.width,matrix.height)
    return image
}

@Composable
fun Migrate() {
    val tr = LocalWords.current
    val p = P
    val reader = remember { MigrationReader() }
    val activity = androidx.activity.compose.LocalActivity.current ?: return
    var payload by remember { mutableStateOf<List<Json>?>(null) }
    var error by remember { mutableStateOf("") }
    var progress by remember { mutableStateOf("") }
    var counter by remember { mutableIntStateOf(0) }
    var running by remember { mutableStateOf(false) }
    val importing = p.syncImport || p.needsSetup
    var frames by remember { mutableStateOf(emptyList<String>()) }
    val scope = rememberCoroutineScope()
    val window = activity.window
    DisposableEffect(Unit) {
        val secure = window.attributes.flags and WindowManager.LayoutParams.FLAG_SECURE != 0
        window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
        onDispose { if (!secure) window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE) }
    }
    PageLayout(if(importing) tr(R.string.ui_devices_sync_importfrom) else tr(R.string.ui_devices_sync_exportto)) {
        Spacer(Modifier.height(16.dp))
        CardBox {
            Column(Modifier.fillMaxWidth().padding(16.dp),horizontalAlignment=Alignment.CenterHorizontally) {
                if (importing) {
                    val entries = payload
                    if (entries == null) {
                        key(counter) {
                            Scanner(Modifier.widthIn(max=380.dp),{ raw ->
                                try {
                                    payload = reader.add(raw)
                                    error = ""
                                    progress = if (payload == null) tr(R.string.pilot_scanned,reader.received,reader.total) else ""
                                } catch (e: Exception) { error = p.message(e) }
                                counter++
                            }, {error=it})
                        }
                    } else {
                        for (entry in entries) RowItem(entry.str("name"), icon=R.drawable.ic_devicegeneric16)
                        Primary(tr(R.string.pilot_import_hosts,entries.size), !running) {
                            scope.launch {
                                running = true
                                val failed = mutableListOf<Json>()
                                for ((index,card) in entries.withIndex()) {
                                    progress = tr(R.string.pilot_import_progress,index+1,entries.size)
                                    try { p.importEntry(card) }
                                    catch (e: CancellationException) { throw e }
                                    catch (_: Exception) { failed.add(card) }
                                }
                                running = false
                                if (failed.isEmpty()) {
                                    p.toast(tr(R.string.pilot_imported))
                                    p.home()
                                } else {
                                    progress = ""
                                    error = tr(R.string.pilot_import_error,failed.size)
                                    payload = failed
                                }
                            }
                        }
                    }
                } else {
                    LaunchedEffect(counter) {
                        val imported = mutableListOf<Json>()
                        val start = System.currentTimeMillis()
                        error = ""
                        frames = emptyList()
                        running = true
                        for (item in p.devices.toList()) {
                            try { imported.add(p.client(item.id).migrationEntry()) }
                            catch(e: CancellationException) { throw e }
                            catch (_: Exception) { error += tr(R.string.pilot_cannot_connect,item.name)+"\n" }
                        }
                        if (imported.isNotEmpty()) frames = migrationFrames(imported,start)
                        running = false
                        delay((start+600000-System.currentTimeMillis()).coerceAtLeast(1))
                        frames = emptyList()
                        error = tr(R.string.pilot_code_expired)
                    }
                    if (running) CircularProgressIndicator()
                    if (frames.isNotEmpty()) {
                        var frame by remember(frames) { mutableIntStateOf(0) }
                        val bitmap by produceState<Bitmap?>(null,frames,frame) {
                            val value = frames[frame]
                            this.value = withContext(Dispatchers.Default) { qrBitmap(value) }
                        }
                        bitmap?.let { Image(it.asImageBitmap(),tr(R.string.pilot_move_code),Modifier.widthIn(max=420.dp).fillMaxWidth().aspectRatio(1f)) }
                        if (frames.size>1) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                TextButton(onClick={ frame=(frame+frames.size-1)%frames.size }) { Text(tr(R.string.pilot_previous_frame)) }
                                Label("${frame+1}/${frames.size}")
                                TextButton(onClick={ frame=(frame+1)%frames.size }) { Text(tr(R.string.pilot_next_frame)) }
                            }
                        }
                        Label(tr(R.string.pilot_move_hint),13,C.sub)
                    }
                    TextButton(onClick={counter++},enabled=!running) { Text(tr(R.string.pilot_refresh_code)) }
                }
                if (progress.isNotEmpty()) Label(progress,14,C.sub)
                if (error.isNotEmpty()) Label(error,14,C.warn)
            }
        }
    }
}
