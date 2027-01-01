package app.codeex.mobile.notify

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.text.format.DateFormat
import android.widget.RemoteViews
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.ui.Words
import java.util.Date

open class StatusWidget : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        render(context,manager,ids,context.getSharedPreferences("pilot-native",Context.MODE_PRIVATE)
            .getString("widget",null)?.let { runCatching { Json(it) }.getOrNull() } ?: Json())
    }

    companion object {
        fun publish(context: Context, states: Map<ThreadKey,LiveSession>) {
            val manager = AppWidgetManager.getInstance(context)
            val ids = manager.getAppWidgetIds(ComponentName(context,com.dsh.mobile.StatusWidgetProvider::class.java))
            if (ids.isEmpty()) return
            val prefs = context.getSharedPreferences("pilot-native",Context.MODE_PRIVATE)
            val review = states.filterValues { it.pending != null }
            val busy = states.filterValues { it.running && it.pending == null }
            val key = review.keys.firstOrNull() ?: busy.keys.firstOrNull()
            val titles = !prefs.getBoolean("privacy",true)
            val snapshot = json("pending" to review.size, "running" to busy.size,
                "time" to System.currentTimeMillis(),"device" to key?.device,"session" to key?.session,
                "top" to busy.values.firstOrNull()?.title?.takeIf { titles }?.take(80),
                "review" to review.values.firstOrNull()?.title?.takeIf { titles }?.take(160))
            prefs.edit().putString("widget",snapshot.toString()).apply()
            render(context,manager,ids,snapshot)
        }

        internal fun views(context: Context, data: Json): RemoteViews {
            val prefs = context.getSharedPreferences("pilot-native",Context.MODE_PRIVATE)
            val tr = Words(context,prefs.getString("lang","zh-Hans") ?: "zh-Hans")
            val count = data.optInt("running")
            val pending = data.optInt("pending")
            val time = data.optLong("time")
            val summary = when {
                count > 0 && pending > 0 -> tr(R.string.widget_status_running_pending,count,pending)
                count > 0 -> tr(R.string.widget_status_running,count)
                pending > 0 -> tr(R.string.widget_status_pending,pending)
                else -> tr(R.string.widget_status_idle)
            }
            val host = data.str("device")
            val key = if (host.isEmpty()) null else ThreadKey(host,data.str("session"))
            val privacy = prefs.getBoolean("privacy",true)
            return RemoteViews(context.packageName,R.layout.widget_status).apply {
                setTextViewText(R.id.widget_summary,summary)
                setTextViewText(R.id.widget_top,if (privacy) "" else data.str("top"))
                setTextViewText(R.id.widget_review,if (privacy) "" else data.str("review"))
                setTextViewText(R.id.widget_updated,if (time <= 0L) "" else
                    tr(R.string.widget_status_updated,DateFormat.getTimeFormat(context).format(Date(time))))
                setOnClickPendingIntent(R.id.widget_root,Alerts.intent(context,key))
            }
        }

        private fun render(context: Context, manager: AppWidgetManager, ids: IntArray, data: Json) {
            if (ids.isNotEmpty()) manager.updateAppWidget(ids,views(context,data))
        }
    }
}
