package app.codeex.mobile.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.QueuedMessage
import app.codeex.mobile.core.str

@Composable
fun SessionControls() {
    val tr = LocalWords.current
    val pilot = P
    val current = pilot.selected ?: return
    val stream = pilot.chats.live
    val queued = stream.queue.filterNot { it.steering }
    val goal = stream.goal
    if (goal == null && queued.isEmpty() && stream.jobs.isEmpty()) return
    var edit by remember(current) { mutableStateOf<QueuedMessage?>(null) }
    var changeGoal by remember(current) { mutableStateOf(false) }
    var removeGoal by remember(current) { mutableStateOf(false) }
    Column(Modifier.fillMaxWidth().padding(bottom = 6.dp).heightIn(max = 196.dp)
        .background(C.card, RoundedCornerShape(16.dp)).verticalScroll(rememberScrollState())) {
        if (stream.jobs.isNotEmpty()) key(current) { JobsPanel(stream.jobs) }
        if (goal != null) {
            val objective = goal.str("objective", "title")
            val paused = goal.str("status", "state") == "paused" || goal.optBoolean("paused")
            Row(Modifier.fillMaxWidth().padding(start = 12.dp, end = 5.dp, top = 7.dp, bottom = 7.dp),
                verticalAlignment = Alignment.CenterVertically) {
                Glyph(R.drawable.ic_goaloutline16, 16, C.blue)
                Label(objective, 13, modifier = Modifier.weight(1f).clickable(enabled=goal.optJSONObject("ref")!=null) { changeGoal = true }
                    .padding(horizontal = 8.dp), lines = 2)
                if (goal.optJSONObject("ref")!=null) Action(if (paused) R.drawable.ic_playoutline16 else R.drawable.ic_pauseoutline16,
                    if (paused) tr(R.string.extra_pilot_continue) else tr(R.string.extra_pilot_pause), 15, box = 32) {
                    pilot.updateGoal(goal, if (paused) "resume" else "pause")
                }
                if (goal.optJSONObject("ref")!=null) Action(R.drawable.ic_closeoutline16, tr(R.string.pilot_goal_remove), 14, box = 32) { removeGoal = true }
            }
            if (changeGoal) AskText(tr(R.string.pilot_goal_change), objective, tr(R.string.extra_pilot_goal), tr(R.string.ui_common_save), { changeGoal = false }) {
                changeGoal = false
                pilot.updateGoal(goal, "edit", it)
            }
            if (removeGoal) Confirm(tr(R.string.pilot_goal_remove), tr(R.string.pilot_goal_confirm), tr(R.string.ui_chat_goal_clear), { removeGoal = false }) {
                removeGoal = false
                pilot.updateGoal(goal, "clear")
            }
        }
        if (queued.isNotEmpty()) {
            Label(tr(R.string.pilot_queued,queued.size), 12, C.sub, FontWeight.Medium, Modifier.padding(12.dp, 6.dp))
            queued.forEach { item ->
                Row(Modifier.fillMaxWidth().padding(start = 12.dp, end = 6.dp, bottom = 3.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    Label(item.text.ifBlank { tr(R.string.ui_bookmarks_attachments) }, 13, modifier = Modifier.weight(1f)
                        .clickable { edit = item }.padding(vertical = 4.dp), lines = 2)
                    Action(R.drawable.ic_editoutline16, tr(R.string.extra_book_edit), 14, box = 32) { edit = item }
                    if (pilot.running) Action(R.drawable.ic_sendarrow, tr(R.string.pilot_steer), 15, C.accent, 32) {
                        pilot.updateQueue(item.id, "steer")
                    }
                    Action(R.drawable.ic_closeoutline16, tr(R.string.ui_edgerail_settings_remove), 14, box = 32) { pilot.updateQueue(item.id, "remove") }
                }
            }
        }
    }
    edit?.let { item ->
        AskText(tr(R.string.pilot_queue_edit), item.text, tr(R.string.ui_bookmarks_filter_message), tr(R.string.ui_common_save), { edit = null }) {
            edit = null
            pilot.updateQueue(item.id, "edit", it)
        }
    }
}
