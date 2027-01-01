package app.codeex.mobile.ui

import androidx.compose.animation.core.*
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.unit.dp
import app.codeex.mobile.core.*
import app.codeex.mobile.state.Panel
import kotlinx.coroutines.*

/** Retain only the last visible frame for the return gesture. The off-screen page
 * owns no network subscriptions and cannot read a message or accept input. */
@Composable
internal fun BoardSwipe(board: Boolean, enabled: Boolean, preview: @Composable () -> Unit,
                        content: @Composable () -> Unit) {
    val p = P
    val manager = LocalFocusManager.current
    val scope = rememberCoroutineScope()
    val layer = rememberGraphicsLayer()
    var previous by remember { mutableStateOf<ImageBitmap?>(null) }
    var shift by remember { mutableFloatStateOf(0f) }
    var switching by remember { mutableStateOf(false) }
    var settling by remember { mutableStateOf<Job?>(null) }
    val origin = p.boardOrigin
    val active = p.selected
    val motion = p.options.enabled("motion")
    val available = active != null || board && origin != null
    LaunchedEffect(active,origin,enabled) {
        if (origin == null) previous = null
        settling?.cancel()
        switching = false
        shift = 0f
    }
    Box(Modifier.fillMaxSize().clipToBounds().pointerInput(enabled,origin,active,p.panel,p.query != null) {
        if (!enabled || p.panel != Panel.None || p.query != null) return@pointerInput
        var dx = 0f
        var dy = 0f
        var startY = 0f
        var decided = false
        val speed = VelocityTracker()
        fun settle(commit: Boolean, velocity: Float) {
            val end = if (!commit) 0f else if (board) size.width.toFloat() else -size.width.toFloat()
            val initial = shift
            settling = scope.launch {
                try {
                    if (commit && !board) {
                        // Wait for the most recent composited frame before the chat is detached.
                        withFrameNanos { }
                        previous = try { layer.toImageBitmap() }
                        catch (e: CancellationException) { throw e }
                        catch (_: Exception) { null }
                    }
                    if (motion) animate(initial,end,initialVelocity=velocity,
                        animationSpec = spring(dampingRatio=1f,stiffness=590f,visibilityThreshold=.6f)) { value,_ ->
                        shift = if (!switching) value.coerceAtLeast(0f)
                            else if (board) value.coerceIn(0f,size.width.toFloat())
                            else value.coerceIn(-size.width.toFloat(),0f)
                    }
                    if (commit && p.selected == active && p.boardOrigin == origin && p.panel == Panel.None) {
                        manager.clearFocus()
                        if (board) p.returnFromBoard() else p.openBoardFromChat()
                    }
                } finally {
                    shift=0f
                    switching=false
                }
            }
        }
        try {
            detectHorizontalDragGestures(
                onDragStart = { at ->
                    settling?.cancel()
                    dx=0f;dy=0f;startY=at.y
                    speed.resetTracking()
                    decided=false
                    switching=false
                },
                onHorizontalDrag = { change,delta ->
                    speed.addPosition(change.uptimeMillis,change.position)
                    dx+=delta
                    dy=change.position.y-startY
                    if (!decided && dx!=0f) {
                        decided=true
                        switching=available && (board || dx<0f)
                    }
                    val w=size.width.toFloat()
                    shift = if (switching) {
                        if (board) dx.coerceIn(0f,w) else dx.coerceIn(-w,0f)
                    } else dx.coerceIn(0f,w*.32f)
                    change.consume()
                },
                onDragEnd = {
                    val vx=speed.calculateVelocity().x
                    val drawerWidth=minOf(size.width*.70f,332.dp.toPx())/density
                    val commit = switching && boardGesture(dx/density,dy/density,vx/density,drawerWidth,board)
                    if (!switching && swipeTarget(dx/density,dy/density,vx/density,drawerWidth)==SwipeTarget.Drawer) {
                        manager.clearFocus()
                        p.panel=Panel.Drawer
                    }
                    settle(commit,vx)
                },
                onDragCancel = { settle(false,0f) }
            )
        } finally {
            if (settling?.isActive != true) {shift=0f;switching=false}
        }
    }) {
        if (switching) {
            Box(Modifier.matchParentSize().graphicsLayer {
                translationX = shift + if (board) -size.width else size.width
            }.background(C.background).clearAndSetSemantics {}) {
                if (board) previous?.let { Image(it,null,Modifier.fillMaxSize(),contentScale=ContentScale.FillBounds) }
                else preview()
            }
        }
        val record = if (switching && !board) Modifier.drawWithContent {
            layer.record { this@drawWithContent.drawContent() }
            drawLayer(layer)
        } else Modifier
        Box(Modifier.fillMaxSize().graphicsLayer { translationX = shift }.background(C.background).then(record)) {
            content()
        }
    }
}
