package app.codeex.mobile.ui

import androidx.compose.animation.core.animate
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Image
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.focus.focusProperties
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.unit.dp
import app.codeex.mobile.core.*
import app.codeex.mobile.state.Panel
import kotlinx.coroutines.*
import kotlin.math.abs

private class HomeDrag {
    var target by mutableStateOf(SwipeTarget.Stay)
    var progress by mutableFloatStateOf(0f)
}

// The incoming surface is already laid out, but only the current page owns input.
private val previewOnly = Modifier.clearAndSetSemantics {}.focusProperties { canFocus = false }
    .pointerInput(Unit) {
        awaitPointerEventScope {
            while (true) awaitPointerEvent(PointerEventPass.Initial).changes.forEach { it.consume() }
        }
    }

@Composable
internal fun BoardSwipe(board: Boolean, enabled: Boolean, content: @Composable (board: Boolean, preview: Boolean) -> Unit) {
    val p = P
    val manager = LocalFocusManager.current
    val layer = rememberGraphicsLayer()
    var previous by remember { mutableStateOf<ImageBitmap?>(null) }
    val origin = p.boardOrigin
    val active = p.selected
    val panel = p.panel
    val motion = p.options.enabled("motion")
    val allowed = enabled && p.foreground && panel == Panel.None && p.query == null
    val drag = remember(board, active, origin, allowed, motion) { HomeDrag() }
    val switching = drag.target == SwipeTarget.Board
    val openingDrawer = drag.target == SwipeTarget.Drawer
    LaunchedEffect(origin) { if (origin == null) previous = null }

    val gestures = Modifier.pointerInput(drag) {
        if (!allowed) return@pointerInput
        coroutineScope {
            var settling: Job? = null
            var dx = 0f
            var dy = 0f
            var startY = 0f
            var travel = 0f
            val speed = VelocityTracker()
            var epoch = 0L
            fun drawerWidthPx() = drawerWidth(size.width.toDp()).toPx()
            fun settle(cancelled: Boolean) {
                val target = drag.target
                if (target == SwipeTarget.Stay) return
                val vx = if (cancelled) 0f else speed.calculateVelocity().x
                val width = drawerWidthPx() / density
                val commit = !cancelled && when (target) {
                    SwipeTarget.Board -> boardGesture(dx/density,dy/density,vx/density,width,board)
                    SwipeTarget.Drawer -> swipeTarget(dx/density,dy/density,vx/density,width) == SwipeTarget.Drawer
                    SwipeTarget.Stay -> false
                }
                val end = if (commit) 1f else 0f
                settling = launch {
                    // Capture only the return image. Do not wait for readback before starting the spring.
                    val capture = if (commit && target == SwipeTarget.Board && !board) async {
                        withFrameNanos { }
                        try { layer.toImageBitmap() }
                        catch (e: CancellationException) { throw e }
                        catch (_: Exception) { null }
                    } else null
                    if (motion) animate(drag.progress, end, initialVelocity = vx/travel,
                        animationSpec = spring(dampingRatio = 1f, stiffness = 590f, visibilityThreshold = .6f/abs(travel))) { value,_ ->
                        drag.progress = value.coerceIn(0f,1f)
                    }
                    drag.progress = end
                    val snapshot = capture?.await()
                    if (!commit || p.selected != active || p.boardOrigin != origin || p.panel != Panel.None ||
                        p.query != null || p.gestureEpoch != epoch) {
                        drag.target = SwipeTarget.Stay
                        drag.progress = 0f
                        return@launch
                    }
                    manager.clearFocus()
                    // Leave this drag at the endpoint until the new navigation state is composed.
                    if (target == SwipeTarget.Drawer) p.panel = Panel.Drawer
                    else if (board) p.returnFromBoard()
                    else {
                        previous = snapshot
                        p.openBoardFromChat()
                    }
                }
            }
            detectHorizontalDragGestures(
                onDragStart = { at ->
                    settling?.cancel()
                    epoch = p.gestureEpoch
                    if (drag.target == SwipeTarget.Stay) travel = 0f
                    dx = drag.progress * travel
                    dy = 0f
                    startY = at.y
                    speed.resetTracking()
                },
                onHorizontalDrag = { change,delta ->
                    speed.addPosition(change.uptimeMillis,change.position)
                    dx += delta
                    dy = change.position.y - startY
                    if (drag.target == SwipeTarget.Stay && dx != 0f) {
                        val width = size.width.toFloat()
                        when {
                            (board && origin != null) || (active != null && dx < 0f) -> {
                                drag.target = SwipeTarget.Board
                                travel = if (board) width else -width
                            }
                            dx > 0f -> {
                                drag.target = SwipeTarget.Drawer
                                travel = drawerWidthPx() + DrawerInset.toPx()
                            }
                        }
                    }
                    if (travel != 0f) drag.progress = (dx/travel).coerceIn(0f,1f)
                    change.consume()
                },
                onDragEnd = { settle(false) },
                onDragCancel = { settle(true) }
            )
        }
    }

    Box(Modifier.fillMaxSize().clipToBounds()) {
        Box(Modifier.fillMaxSize().then(gestures).graphicsLayer {
            val blur = when {
                openingDrawer -> drag.progress
                panel == Panel.Drawer || panel == Panel.More || panel == Panel.Outline -> 1f
                else -> 0f
            } * 10.dp.toPx()
            renderEffect = if (blur > 0f) BlurEffect(blur,blur,TileMode.Clamp) else null
        }) {
            // Keep the board, including its list and editor, in one slot across the handoff.
            if (board || switching) {
                Box(Modifier.matchParentSize().graphicsLayer {
                    translationX = when {
                        !switching -> 0f
                        board -> size.width * drag.progress
                        else -> size.width * (1f - drag.progress)
                    }
                }.then(if (board) Modifier else previewOnly)) {
                    content(true, !board)
                }
            }
            if (!board) {
                val record = if (switching) Modifier.drawWithContent {
                    layer.record { this@drawWithContent.drawContent() }
                    drawLayer(layer)
                } else Modifier
                Box(Modifier.matchParentSize().graphicsLayer {
                    translationX = if (switching) -size.width * drag.progress else 0f
                }.then(record)) { content(false, false) }
            } else if (switching) {
                // No live chat, read receipt or second editor while swiping back.
                previous?.let {
                    Image(it,null,Modifier.matchParentSize().graphicsLayer {
                        translationX = size.width * (drag.progress - 1f)
                    },contentScale=ContentScale.FillBounds)
                }
            }
        }
        if (openingDrawer || panel == Panel.Drawer) {
            Box(Modifier.matchParentSize().then(if (openingDrawer) previewOnly else Modifier)) {
                DrawerOverlay(if (openingDrawer) ({ drag.progress }) else null)
            }
        }
    }
}
