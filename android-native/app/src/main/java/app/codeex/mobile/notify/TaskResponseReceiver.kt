package app.codeex.mobile.notify

import android.app.KeyguardManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.net.ConnectivityManager
import android.net.Uri
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.RemoteInput
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.onCellular
import app.codeex.mobile.storage.LocalStore
import app.codeex.mobile.ui.Words
import kotlinx.coroutines.*
import java.util.concurrent.ConcurrentHashMap

class TaskResponseReceiver:BroadcastReceiver() {
    override fun onReceive(context:Context,intent:Intent) {
        if(intent.action!=ACTION || context.getSystemService(KeyguardManager::class.java).isDeviceLocked) return
        val action=read(intent) ?: return
        val reply=if(action.kind=="reply") RemoteInput.getResultsFromIntent(intent)
            ?.getCharSequence(TEXT)?.toString()?.takeIf {it.isNotBlank()}?:return else ""
        val key=action.key
        val identity=key to action.rpc
        if(!inFlight.add(identity)) return
        val dispatch=goAsync()
        val app=context.applicationContext
        CoroutineScope(Dispatchers.IO).launch {
            try {
                withTimeout(8500L) {
                    LocalStore(app).use { store->
                        if(store.prefs.getBoolean("off-${key.device}",false)) return@withTimeout
                        val host=store.pilotDevices().singleOrNull {it.id==key.device}?:return@withTimeout
                        MobileClient(host,app.getSystemService(ConnectivityManager::class.java).onCellular()).use {client->
                            val accepted=client.respondToNotification(action,reply)
                            if(accepted) Alerts.clearIfCurrent(app,key,action.rpc)
                            else showFallback(app,action)
                        }
                    }
                }
            } catch(_:Exception) {
                showFallback(app,action)
            } finally {
                inFlight.remove(identity)
                dispatch.finish()
            }
        }
    }

    private fun showFallback(context:Context,action:NotificationAction) {
        if(!Alerts.isCurrent(context,action.key,action.rpc)) return
        val prefs=context.getSharedPreferences("pilot-native",Context.MODE_PRIVATE)
        if(prefs.getBoolean("off-${action.key.device}",false)) return
        val words=Words(context,prefs.getString("lang",null)?:"zh-Hans")
        Alerts.send(context,action.key,words(R.string.extra_notif_channelattention),true)
    }

    companion object {
        private const val ACTION="app.codeex.mobile.NOTIFICATION_RESPONSE"
        private const val TEXT="pilot.reply"
        private val inFlight=ConcurrentHashMap.newKeySet<Pair<ThreadKey,String>>()

        internal fun read(intent:Intent):NotificationAction? {
            val uri=intent.data?.takeIf {it.scheme=="pilot-task" && it.authority=="response"} ?: return null
            val fields=uri.pathSegments
            if(fields.size!=5 || fields.any {it.isBlank()}) return null
            return NotificationAction(ThreadKey(fields[0],fields[1]),fields[2],fields[3],fields[4],uri.getQueryParameter("choice").orEmpty())
        }

        internal fun action(context:Context,target:NotificationAction,words:Words):NotificationCompat.Action {
            val label=when(target.kind) {
                "deny" -> words(R.string.extra_notif_reject)
                "allow" -> words(R.string.extra_notif_approval)
                "reply" -> words(R.string.extra_notif_reply)
                else -> target.choice
            }
            val address=Uri.Builder().scheme("pilot-task").authority("response")
                .appendPath(target.key.device).appendPath(target.key.session).appendPath(target.rpc)
                .appendPath(target.prompt).appendPath(target.kind).appendQueryParameter("choice",target.choice).build()
            val intent=Intent(context,TaskResponseReceiver::class.java).setAction(ACTION).setData(address)
            val flags=when {
                target.kind!="reply" -> PendingIntent.FLAG_IMMUTABLE
                Build.VERSION.SDK_INT>=31 -> PendingIntent.FLAG_MUTABLE
                else -> 0
            }
            val pending=PendingIntent.getBroadcast(context,0,intent,flags or PendingIntent.FLAG_UPDATE_CURRENT)
            val builder=NotificationCompat.Action.Builder(0,label,pending).setAuthenticationRequired(true)
                .setAllowGeneratedReplies(false)
            if(target.kind=="reply") builder.addRemoteInput(RemoteInput.Builder(TEXT).setLabel(label)
                .setAllowFreeFormInput(true).build()).setSemanticAction(NotificationCompat.Action.SEMANTIC_ACTION_REPLY)
            return builder.build()
        }
    }
}
