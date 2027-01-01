package app.codeex.mobile.notify

import android.app.*
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.ui.Words
import com.dsh.mobile.MainActivity

object Alerts {
    const val MONITOR = 7321
    val channels = linkedMapOf(
        "live" to "实时活动", "done" to "任务完成", "monitor" to "任务监控",
        "summary" to "任务提醒汇总", "questions" to "需要你处理"
    )
    // The id (not the visible name) owns the user's importance, sound and vibration choices.
    fun channel(key: String) = "dsh_task_"+when(key) {
        "questions" -> "attention"
        "monitor" -> "keepalive"
        else -> key
    }
    fun name(key:String,tr:Words)=when(key) {
        "questions" -> tr(R.string.extra_notif_channelattention)
        "monitor" -> tr(R.string.extra_notif_channelkeepalive)
        "live" -> tr(R.string.extra_notif_channellive)
        "done" -> tr(R.string.ui_settings_permissions_channeldone)
        "summary" -> if(tr(R.string.ui_tasknotifications_title)=="任务提醒") "任务提醒汇总" else tr(R.string.extra_notif_channelsummarygroup)
        else -> tr(R.string.extra_notif_channelother)
    }
    fun setup(context: Context) {
        if (Build.VERSION.SDK_INT >= 26) {
            val service = context.getSystemService(NotificationManager::class.java)
            val tr=Words(context,context.getSharedPreferences("pilot-native",Context.MODE_PRIVATE).getString("lang",null)?:"zh-Hans")
            for (id in channels.keys) {
                val important = id == "done" || id == "questions"
                val channel=NotificationChannel(channel(id), name(id,tr),
                    if (important) NotificationManager.IMPORTANCE_HIGH else NotificationManager.IMPORTANCE_LOW)
                if(!important) channel.setSound(null,null)
                service.createNotificationChannel(channel)
            }
        }
    }

    internal fun intent(context: Context, key: ThreadKey?): PendingIntent {
        val action = Intent(context, MainActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        if (key != null) {
            action.action = Intent.ACTION_VIEW
            action.data = Uri.Builder().scheme("dshmobile").authority("entry")
                .appendQueryParameter("deviceId", key.device).appendQueryParameter("sessionId",key.session).build()
        }
        return PendingIntent.getActivity(context, key?.hashCode() ?: 0, action, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    }

    fun running(context: Context, title: String, detail: String, key: ThreadKey? = null,live:Boolean=false): Notification {
        return NotificationCompat.Builder(context,channel(if(live) "live" else "monitor"))
            .setSmallIcon(R.drawable.codeex_mono).setContentTitle(title).setContentText(detail)
            .setOnlyAlertOnce(true).setSilent(true).setOngoing(true).setShowWhen(false)
            .setContentIntent(intent(context,key)).setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE).build()
    }

    fun send(context: Context, key: ThreadKey?, label: String, ask: Boolean = false,row:Json?=null) {
        val manager = context.getSystemService(NotificationManager::class.java)
        if (!manager.areNotificationsEnabled()) return
        val id = key?.storage ?: "test"
        val card=row?.optJSONObject("pendingCard")
        val prompt=when {
            card==null -> ""
            card.has("approvalId") -> NotificationAction.approvalText(card)
            else -> card.rows("questions").firstOrNull()?.str("question").orEmpty()
        }
        val body = if (key == null) "这是一条示例提醒" else prompt.take(1200).ifBlank { "Pilot" }
        val note = NotificationCompat.Builder(context,channel(if (ask) "questions" else "done"))
            .setContentTitle(label).setContentText(body).setSmallIcon(R.drawable.codeex_mono)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setContentIntent(intent(context, key)).setAutoCancel(true).setOnlyAlertOnce(true)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setColor(if(ask) 0xff9865d8.toInt() else 0xff20ab68.toInt())
            .setPriority(NotificationCompat.PRIORITY_HIGH)
        if(ask && key!=null && row!=null && card!=null) {
            val prefs=context.getSharedPreferences("pilot-native",Context.MODE_PRIVATE)
            val tr=Words(context,prefs.getString("lang",null)?:"zh-Hans")
            note.addExtras(android.os.Bundle().apply {putString("pilot.rpc",card.str("rpcId"))})
            note.setPublicVersion(NotificationCompat.Builder(context,channel("questions")).setContentTitle("Pilot")
                .setContentText(label).setSmallIcon(R.drawable.codeex_mono).build())
            for(action in NotificationAction.choices(key,row)) note.addAction(TaskResponseReceiver.action(context,action,tr))
        }
        manager.notify(id, 1, note.build())
    }

    internal fun isCurrent(context:Context,key:ThreadKey,rpc:String):Boolean =
        context.getSystemService(NotificationManager::class.java).activeNotifications.any {
            it.id==1 && it.tag==key.storage && it.notification.extras.getString("pilot.rpc")==rpc
        }

    fun clearIfCurrent(context:Context,key:ThreadKey,rpc:String) {
        if(isCurrent(context,key,rpc)) clear(context,key)
    }

    fun clear(context: Context, key: ThreadKey) {
        context.getSystemService(NotificationManager::class.java).cancel(key.storage,1)
    }

    fun test(context: Context) {
        val app = context.applicationContext
        Handler(Looper.getMainLooper()).postDelayed({ send(app,null,"任务完成") }, 5000)
    }
}
