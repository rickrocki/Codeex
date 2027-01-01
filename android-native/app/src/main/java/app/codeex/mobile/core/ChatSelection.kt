package app.codeex.mobile.core

/** Coalesce requests from a list before starting a stream, fetching models or marking a
 * session read. The Android implementation posts to the next Choreographer frame. */
internal class ChatSelection(private val frame: (() -> Unit) -> Unit) {
    private var pending: (() -> Unit)? = null
    private var scheduled = false

    fun pick(open: () -> Unit) {
        pending = open
        if (scheduled) return
        scheduled = true
        frame {
            scheduled = false
            val winner = pending
            pending = null
            winner?.invoke()
        }
    }

    fun cancel() { pending = null }
}
