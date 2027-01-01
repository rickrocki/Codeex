package app.codeex.mobile.notify

import android.animation.ValueAnimator
import android.app.Notification
import android.app.NotificationManager
import android.content.Context
import android.content.SharedPreferences
import android.os.Build
import android.os.SystemClock
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import kotlinx.coroutines.*
import java.util.Locale

/** Only one animation may own the foreground notification at a time. */
internal class LiveIndicator(private val context: Context, private val prefs: SharedPreferences) {
    private val tasks = LiveTasks()
    private var frames: Job? = null
    private val times = longArrayOf(0,420,870,1360,1990)
    private val manager = context.getSystemService(NotificationManager::class.java)

    suspend fun update(scope: CoroutineScope, rows: Map<ThreadKey, Json>, offline: Boolean) {
        frames?.cancelAndJoin()
        val states = rows.mapValues { LiveSession.from(it.value) }
        val key = states.entries.minByOrNull { when {
            it.value.pending == "question" -> 0
            it.value.pending != null -> 1
            it.value.running -> 2
            else -> 3
        } }?.takeIf { it.value.running || it.value.pending != null }?.key
        val zh = prefs.getString("lang","zh-Hans").let {
            if (it == "system") Locale.getDefault().language == "zh" else it?.startsWith("zh") == true
        }
        val live = prefs.getBoolean("live",true)
        frames = scope.launch {
            do {
                val now = SystemClock.elapsedRealtime()
                tasks.update(states,now,zh)
                val active = live && !offline && (tasks.count > 0 || tasks.expiry > 0)
                val question = tasks.mode == LiveTasks.ASK
                val animate = active && (question || tasks.mode == LiveTasks.DONE)
                val title = when {
                    offline -> if (zh) "正在重新连接电脑" else "Reconnecting"
                    active -> tasks.summary
                    else -> "Pilot"
                }
                val detail = if (zh) "正在监控任务" else "Monitoring tasks"
                val note = Alerts.running(context,title,detail,key,active)
                val builder = Notification.Builder.recoverBuilder(context,note)
                var next = tasks.expiry
                if (active && tasks.mode == LiveTasks.RUN) {
                    builder.setSmallIcon(R.drawable.ic_stat_task)
                }
                if (active && Build.VERSION.SDK_INT >= 36) {
                    runCatching {
                        Notification.Builder::class.java.getMethod("setRequestPromotedOngoing",Boolean::class.javaPrimitiveType)
                            .invoke(builder,true)
                    }
                    tasks.shortText?.let { text ->
                        for (arg in listOf(String::class.java,CharSequence::class.java)) {
                            if (runCatching { Notification.Builder::class.java.getMethod("setShortCriticalText",arg)
                                    .invoke(builder,text) }.isSuccess) break
                        }
                    }
                }
                if (animate) {
                    val index = if (Build.VERSION.SDK_INT >= 26 && ValueAnimator.areAnimatorsEnabled())
                        times.indexOfLast { it <= now - tasks.started }.coerceAtLeast(0) else times.lastIndex
                    if (index < times.lastIndex) {
                        val tick = tasks.started + times[index+1]
                        if (next == 0L || tick < next) next = tick
                    }
                    IslandArt.paint(builder,question,index)
                }
                ensureActive()
                manager.notify(Alerts.MONITOR,builder.build())
                if (!active || next <= 0L) break
                delay((next - SystemClock.elapsedRealtime()).coerceAtLeast(1L))
            } while (isActive)
        }
    }
}
