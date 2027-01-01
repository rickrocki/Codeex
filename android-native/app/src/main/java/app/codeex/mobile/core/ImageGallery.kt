package app.codeex.mobile.core

import kotlin.math.abs

fun imageGroup(opened: RemoteFile, source: List<RemoteFile>): List<RemoteFile> {
    if (!opened.image) return emptyList()
    val items = source.filter { it.key == opened.key && it.image &&
        (it.saved != null || !it.path.startsWith("https://",true) && !it.path.startsWith("http://",true)) }
        .distinctBy { it.saved?.relativePath ?: it.identity }
    val index = items.indexOfFirst { same ->
        if (opened.saved != null || same.saved != null) opened.saved == same.saved
        else opened.identity == same.identity
    }
    return if (index < 0) listOf(opened) else items.toMutableList().also { it[index] = opened }
}

enum class PhotoRelease { Reset, Previous, Next, Dismiss }

/** A gesture that ever involved zoom stays locked to the current photo until all fingers lift. */
internal class PhotoDrag(startScale: Float, private val density: Float) {
    private var locked = startScale > 1f
    private var axis = 0
    var x = 0f
        private set
    var y = 0f
        private set
    val panning get() = locked

    fun move(dx: Float, dy: Float, zooming: Boolean) {
        if (zooming || locked) {
            locked = true
            x = 0f
            y = 0f
            return
        }
        x += dx
        y += dy
        if (axis == 0 && maxOf(abs(x),abs(y)) >= density * 8)
            axis = if (abs(x) > abs(y)) 1 else 2
        if (axis == 1) y = 0f
        if (axis == 2) x = 0f
    }

    fun finish(vx: Float, vy: Float, previous: Boolean, next: Boolean): PhotoRelease {
        if (locked) return PhotoRelease.Reset
        if (axis == 1 && (abs(x) > density * 80 || abs(x) > density * 4 && abs(vx) > density * 700 && x * vx > 0)) {
            if (previous && x > 0) return PhotoRelease.Previous
            if (next && x < 0) return PhotoRelease.Next
        }
        if (axis == 2 && (y > 120 * density || y > 48 * density && vy > 700 * density))
            return PhotoRelease.Dismiss
        return PhotoRelease.Reset
    }
}

internal data class PhotoView(val zoom: Float = 1f, val x: Float = 0f, val y: Float = 0f) {
    fun transform(width: Int, height: Int, imageWidth: Int, imageHeight: Int,
                  pointX: Float, pointY: Float, dx: Float, dy: Float, factor: Float): PhotoView {
        val target = (zoom * factor).coerceIn(1f,8f)
        if (target <= 1f) return PhotoView()
        val fit = minOf(width.toFloat()/imageWidth,height.toFloat()/imageHeight)
        fun offset(pan: Float, focus: Float, delta: Float, image: Int, screen: Int): Float {
            val edge = (image * fit * target - screen).coerceAtLeast(0f)/2
            return ((pan-focus) * (target/zoom) + focus + delta).coerceIn(-edge,edge)
        }
        return PhotoView(target,offset(x,pointX-width/2f,dx,imageWidth,width),
            offset(y,pointY-height/2f,dy,imageHeight,height))
    }
}
