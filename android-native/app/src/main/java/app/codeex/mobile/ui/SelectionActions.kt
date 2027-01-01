package app.codeex.mobile.ui

import android.view.ActionMode
import android.view.Menu
import android.view.MenuItem
import android.view.View
import androidx.compose.runtime.*
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.platform.*
import app.codeex.mobile.R
import app.codeex.mobile.core.Message
import app.codeex.mobile.core.ThreadKey
import kotlin.math.roundToInt

// Compose supplies selected text through setClipEntry. Only the Copy action
// should write to Android's clipboard. Other actions use the selected text
// in memory and never read or replace the user's clipboard.
private class SelectionClipboard(private val system: Clipboard): Clipboard by system {
    var handle: ((String) -> Unit)? = null
    override suspend fun setClipEntry(clipEntry: ClipEntry?) {
        val callback = handle
        handle = null
        if (callback == null) system.setClipEntry(clipEntry)
        else clipEntry?.clipData?.takeIf { it.itemCount > 0 }?.getItemAt(0)?.text
            ?.toString()?.takeIf { it.isNotBlank() }?.let(callback)
    }
}

private class MessageToolbar(
    private val view: View,private val clipboard: SelectionClipboard,private val words: Words,
    private val quote: (String) -> Unit,private val save: (String) -> Unit
) : TextToolbar {
    private var current: ActionMode? = null
    private var anchor = Rect.Zero
    private var copy: (() -> Unit)? = null
    private var select: (() -> Unit)? = null
    override val status get() = if (current != null) TextToolbarStatus.Shown else TextToolbarStatus.Hidden
    override fun hide() {
        current?.finish()
        current = null
    }

    override fun showMenu(rect: Rect, onCopyRequested: (() -> Unit)?, onPasteRequested: (() -> Unit)?,
                          onCutRequested: (() -> Unit)?, onSelectAllRequested: (() -> Unit)?) {
        anchor = rect
        copy = onCopyRequested
        select = onSelectAllRequested
        val mode = current
        if (mode == null) current = view.startActionMode(actions,ActionMode.TYPE_FLOATING)
        else {
            mode.invalidate()
            mode.invalidateContentRect()
        }
    }

    private val actions = object : ActionMode.Callback2() {
        private fun update(menu: Menu) {
            menu.clear()
            fun item(id: Int,title: String) {
                menu.add(Menu.NONE,id,id,title).setShowAsAction(MenuItem.SHOW_AS_ACTION_IF_ROOM)
            }
            if (copy != null) {
                item(1,view.context.getString(android.R.string.copy))
                item(2,words(R.string.ui_artifacts_action_share))
            }
            if (select != null) item(3,view.context.getString(android.R.string.selectAll))
            if (copy != null) {
                item(4,words(R.string.extra_selection_ask))
                item(5,words(R.string.ui_bookmarks_action_save))
            }
        }
        override fun onCreateActionMode(mode: ActionMode,menu: Menu): Boolean {
            update(menu); return menu.size() > 0
        }
        override fun onPrepareActionMode(mode: ActionMode,menu: Menu): Boolean {
            update(menu); return true
        }
        override fun onDestroyActionMode(mode: ActionMode) {
            if (mode == current) current = null
        }
        override fun onActionItemClicked(mode: ActionMode,item: MenuItem): Boolean {
            if (item.itemId == 3) { select?.invoke(); return true }
            val action = copy ?: return false
            clipboard.handle = when (item.itemId) {
                1 -> null
                2 -> { text -> view.context.shareText(text) }
                4 -> quote
                5 -> save
                else -> return false
            }
            try { action() } finally { clipboard.handle = null; mode.finish() }
            return true
        }
        override fun onGetContentRect(mode: ActionMode,view: View,outRect: android.graphics.Rect) {
            outRect.set(anchor.left.roundToInt(),anchor.top.roundToInt(),anchor.right.roundToInt(),anchor.bottom.roundToInt())
        }
    }
}

@Composable
internal fun SelectionActions(key: ThreadKey, message: Message,content: @Composable () -> Unit) {
    val p = P
    val system = LocalClipboard.current
    val view = LocalView.current
    val words = LocalWords.current
    val current by rememberUpdatedState(message)
    val clipboard = remember(system) { SelectionClipboard(system) }
    val toolbar = remember(key,message.id,clipboard,view,words) {
        MessageToolbar(view,clipboard,words,
            { text -> if (p.selected == key) p.quote(text) },
            { text -> if (p.selected == key) p.favorite(current,text) })
    }
    DisposableEffect(toolbar) { onDispose { toolbar.hide() } }
    CompositionLocalProvider(LocalClipboard provides clipboard, LocalTextToolbar provides toolbar) { content() }
}
