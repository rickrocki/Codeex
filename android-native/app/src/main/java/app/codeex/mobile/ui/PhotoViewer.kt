package app.codeex.mobile.ui

import android.graphics.Bitmap
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.isSpecified
import androidx.compose.ui.graphics.*
import androidx.compose.ui.input.pointer.*
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.readBitmap
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import kotlin.math.abs

@Composable
internal fun ZoomImage(file: File, index: Int, count: Int, tap: () -> Unit, hold: () -> Unit,
                       close: () -> Unit, turn: (Int) -> Unit, retry: () -> Unit) {
    val tr = LocalWords.current
    var loading by remember(file) { mutableStateOf(true) }
    val bitmap by produceState<Bitmap?>(null,file) {
        value = withContext(Dispatchers.IO) {
            try { readBitmap(file) } catch (_: Exception) { null }
        }
        loading = false
    }
    val picture = bitmap
    if (picture == null) {
        Box(Modifier.fillMaxSize(),contentAlignment = Alignment.Center) {
            if (loading) CircularProgressIndicator(color = Color.White)
            else Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Glyph(R.drawable.ic_imageoutline16,36,Color.White)
                TextButton(onClick = retry) { Label(tr(R.string.ui_common_retry),15,Color.White) }
            }
        }
        return
    }
    var view by remember(picture) { mutableStateOf(PhotoView()) }
    var offset by remember(picture) { mutableStateOf(Offset.Zero) }
    val latestTap by rememberUpdatedState(tap)
    val latestHold by rememberUpdatedState(hold)
    val latestClose by rememberUpdatedState(close)
    val latestTurn by rememberUpdatedState(turn)
    Box(Modifier.fillMaxSize().clipToBounds().pointerInput(picture) {
        detectTapGestures(onTap = { latestTap() },onLongPress = { latestHold() },onDoubleTap = { at ->
            view = if (view.zoom > 1f) PhotoView() else view.transform(size.width,size.height,
                picture.width,picture.height,at.x,at.y,0f,0f,2.5f)
        })
    }.pointerInput(picture,index,count) {
        awaitEachGesture {
            val down = awaitFirstDown(requireUnconsumed = false)
            val velocity = VelocityTracker().apply { addPosition(down.uptimeMillis,down.position) }
            val gesture = PhotoDrag(view.zoom,density)
            var distance = Offset.Zero
            var scale = 1f
            var moving = false
            var cancelled = false
            do {
                val event = awaitPointerEvent()
                if (event.changes.any { it.isConsumed && it.pressed }) {
                    cancelled = true
                    break
                }
                val zoom = event.calculateZoom()
                val pan = event.calculatePan()
                val focus = event.calculateCentroid(useCurrent = false)
                val multiple = event.changes.count { it.pressed } > 1
                val finger = event.changes.firstOrNull { it.id == down.id }
                if (finger != null) velocity.addPosition(finger.uptimeMillis,finger.position)
                if (!moving) {
                    distance += pan
                    scale *= zoom
                    moving = distance.getDistance() >= viewConfiguration.touchSlop ||
                        abs(1-scale)*event.calculateCentroidSize(false) >= viewConfiguration.touchSlop
                }
                if (multiple || moving) gesture.move(pan.x,pan.y,multiple || zoom != 1f)
                if (moving && focus.isSpecified) {
                    if (gesture.panning) {
                        view = view.transform(size.width,size.height,picture.width,picture.height,
                            focus.x,focus.y,pan.x,pan.y,zoom)
                        offset = Offset.Zero
                    } else {
                        val edge = gesture.x > 0 && index <= 0 || gesture.x < 0 && index >= count-1
                        offset = Offset(gesture.x * (if (edge) .18f else 1f),gesture.y * (if (gesture.y < 0) .18f else 1f))
                    }
                    event.changes.forEach { if (it.positionChanged()) it.consume() }
                }
            } while (event.changes.any { it.pressed })
            val v = velocity.calculateVelocity()
            offset = Offset.Zero
            if (moving && !cancelled) when (gesture.finish(v.x,v.y,index > 0,index+1 < count)) {
                PhotoRelease.Previous -> latestTurn(-1)
                PhotoRelease.Next -> latestTurn(1)
                PhotoRelease.Dismiss -> latestClose()
                PhotoRelease.Reset -> Unit
            }
        }
    }, contentAlignment = Alignment.Center) {
        Image(picture.asImageBitmap(),file.name,Modifier.fillMaxSize().graphicsLayer {
            val shrink = 1f - (offset.y / size.height).coerceIn(0f,.2f)
            scaleX = view.zoom * shrink
            scaleY = scaleX
            translationX = view.x + offset.x
            translationY = view.y + offset.y
        },contentScale = ContentScale.Fit)
    }
}
