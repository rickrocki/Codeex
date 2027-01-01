package app.codeex.mobile.core

import kotlin.math.abs

enum class SwipeTarget { Drawer, Board, Stay }

fun swipeTarget(dx: Float, dy: Float, vx: Float, width: Float, opened: Boolean = false): SwipeTarget {
    if (width <= 0 || abs(dx) <= 1.5f * abs(dy)) return SwipeTarget.Stay
    val position = (if (opened) 1f else 0f) + dx / width
    if (vx > 420 || vx >= -420 && position >= .35f) return SwipeTarget.Drawer
    if (!opened && dx <= -36 && vx < 420 && (vx < -420 || -dx >= width * .28f)) return SwipeTarget.Board
    return SwipeTarget.Stay
}

/** A drag owns one surface until release. Reversing direction only cancels it. */
fun boardGesture(dx: Float, dy: Float, velocity: Float, drawerWidth: Float, returning: Boolean): Boolean {
    val distance = if (returning) dx else -dx
    val speed = if (returning) velocity else -velocity
    return drawerWidth > 0 && distance >= 36f && speed > -420f && distance > abs(dy)*1.5f &&
        (speed > 420f || distance >= drawerWidth*.28f)
}
