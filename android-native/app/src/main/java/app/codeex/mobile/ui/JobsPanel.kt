package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import kotlinx.coroutines.delay

private fun elapsedTime(tr:Words,ms:Long):String {
    val seconds=(ms/1000).coerceAtLeast(0L)
    return tr(when {
        seconds>=3600 -> R.string.extra_jobs_unit_hours
        seconds>=60 -> R.string.extra_jobs_unit_minutes
        else -> R.string.extra_jobs_unit_seconds
    }).replace("{hours}",(seconds/3600).toString()).replace("{minutes}",(seconds/60%60).toString())
        .replace("{seconds}",(seconds%60).toString())
}

@Composable
internal fun JobsPanel(jobs:List<Json>) {
    val tr=LocalWords.current
    var expanded by remember { mutableStateOf(false) }
    val running=jobs.count { it.str("status") in listOf("running","stopping") }
    val summary=tr(if (running>0) R.string.extra_jobs_summary_running else R.string.extra_jobs_summary_settled)
        .replace("{count}",(if (running>0) running else jobs.size).toString())
    Row(Modifier.fillMaxWidth().clickable { expanded=!expanded }.padding(horizontal=13.dp,vertical=10.dp),
        verticalAlignment=Alignment.CenterVertically) {
        if (running>0) CircularProgressIndicator(Modifier.size(12.dp),color=C.accent,strokeWidth=1.4.dp)
        else Glyph(R.drawable.ic_checkoutline16,14,C.success)
        Label(summary,13,C.sub,FontWeight.Medium,Modifier.weight(1f).padding(horizontal=9.dp))
        Glyph(R.drawable.ic_chevrondownoutline14,13,C.sub,modifier=Modifier.rotate(if(expanded)180f else 0f))
    }
    if(!expanded) return
    var now by remember { mutableLongStateOf(System.currentTimeMillis()) }
    LaunchedEffect(running) { while (running>0) {now=System.currentTimeMillis();delay(1000)} }
    for (job in jobs) {
        Line(13,13)
        val status=job.str("status")
        val live=status=="running" || status=="stopping"
        val header=tr(when(status) {
            "running" -> R.string.extra_jobs_status_running
            "stopping" -> R.string.extra_jobs_status_stopping
            "completed","done" -> R.string.extra_jobs_status_completed
            "failed" -> R.string.extra_jobs_status_failed
            "killed","canceled","cancelled" -> R.string.extra_jobs_status_killed
            else -> R.string.extra_jobs_status_unknown
        })
        val since=job.optLong("startedAt")
        val end=if(live) now else job.optLong("endedAt",job.optLong("finishedAt"))
        val ms=job.optLong("durationMs",if(since>0 && end>=since) end-since else -1)
        val timing=if(ms<0) "" else tr(if(live) R.string.extra_jobs_duration_live else R.string.extra_jobs_duration_done)
            .replace("{duration}",elapsedTime(tr,ms))
        Column(Modifier.fillMaxWidth().padding(horizontal=13.dp,vertical=9.dp)) {
            Row(verticalAlignment=Alignment.CenterVertically) {
                Label(job.str("label","kind"),14,modifier=Modifier.weight(1f).padding(end=6.dp),lines=2)
                Label(header,12,if(status=="failed") C.warn else if(live) C.accent else C.sub)
            }
            val detail=listOf(job.str("detail"),timing).filter(String::isNotBlank).joinToString(" · ")
            if (detail.isNotEmpty()) Label(detail,12,C.sub,lines=3)
        }
    }
}
