package app.codeex.mobile.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*

@Composable
fun NotificationOverrides(session: Boolean) {
    val p = P
    val tr = LocalWords.current
    val row = if (session) p.action else null
    val ws = if (!session) p.overrideWorkspace else null
    val owner = row?.key?.device ?: ws?.device ?: return
    val id = row?.key?.session ?: ws?.id ?: return
    val group = if (session) "sessions" else "workspaces"
    val rules = p.options.rules
    Bottom(tr(R.string.ui_tasknotifications_title)) {
        Label(row?.title ?: ws?.title.orEmpty(),15,C.sub,lines = 2)
        Spacer(Modifier.height(8.dp))
        for ((event,label) in listOf(TaskEvent.Completed to tr(R.string.ui_settings_permissions_channeldone),
            TaskEvent.Failed to tr(R.string.ui_tasknotifications_failed),
            TaskEvent.Pending to tr(R.string.ui_drawer_attention_status_pending))) {
            val value = rules.override(event,group,owner,id)
            val active = rules.enabled(event,row?.key ?: ThreadKey(owner,""),row?.workspace ?: id,p.options.enabled(event.setting))
            Row(Modifier.fillMaxWidth().heightIn(min = 64.dp),verticalAlignment=Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Label(label,15)
                    if (value == null) Label(if (session) tr(R.string.pilot_inherit_project) else tr(R.string.pilot_inherit_global),12,C.sub)
                }
                if (value != null) TextButton(onClick={
                    p.options.set("alertRules",rules.changed(event,group,owner,id,null).values.toString())
                }) { Label(tr(R.string.extra_pilot_restore),12,C.blue) }
                Toggle(active) {
                    p.options.set("alertRules",rules.changed(event,group,owner,id,!active).values.toString())
                }
            }
        }
        Spacer(Modifier.height(20.dp))
    }
}
