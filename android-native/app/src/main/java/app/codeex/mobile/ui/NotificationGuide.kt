package app.codeex.mobile.ui

import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.compose.foundation.layout.*
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import app.codeex.mobile.R
import app.codeex.mobile.notify.Alerts

internal fun Context.openNotificationChannel(key: String) {
    val service = getSystemService(NotificationManager::class.java)
    if (Build.VERSION.SDK_INT >= 26) {
        val id = Alerts.channel(key)
        if (service.areNotificationsEnabled() && service.getNotificationChannel(id) != null &&
            runCatching { startActivity(Intent(Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
                .putExtra(Settings.EXTRA_APP_PACKAGE,packageName)
                .putExtra(Settings.EXTRA_CHANNEL_ID,id)) }.isSuccess) return
        if (runCatching { startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                .putExtra(Settings.EXTRA_APP_PACKAGE,packageName)) }.isSuccess) return
    }
    runCatching { startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:$packageName"))) }
}

@Composable
internal fun NotificationGuide() {
    val p = P
    val tr = LocalWords.current
    val context = LocalContext.current
    if (Build.VERSION.SDK_INT < 26 || p.devices.isEmpty()) return
    var show by remember { mutableStateOf(false) }
    var resume by remember { mutableIntStateOf(0) }
    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) { resume++ }
    LaunchedEffect(p.foreground,resume) {
        if (resume > 0 && p.foreground && !p.options.enabled("headsUpGuide") &&
            context.getSystemService(NotificationManager::class.java).areNotificationsEnabled()) {
            p.options.set("headsUpGuide",true)
            show = true
        }
    }
    if (!show || !p.foreground) return
    AlertDialog(onDismissRequest={ show=false },
        title={ Label(tr(R.string.pilot_heads_title),19,weight=FontWeight.SemiBold) },
        text={ Label(tr(R.string.pilot_heads_text),15) },
        confirmButton={
            Column {
                for (key in listOf("done","questions")) {
                    TextButton(onClick = { show=false;context.openNotificationChannel(key) }) {
                        Label(Alerts.name(key,tr),14,C.accent)
                    }
                }
            }
        },dismissButton={ TextButton(onClick={show=false}) { Label(tr(R.string.pilot_heads_later),14,C.sub) } })
}

@Composable
internal fun NotificationShortcuts() {
    val tr = LocalWords.current
    val context = LocalContext.current
    CardBox(Modifier.fillMaxWidth().padding(top=12.dp)) {
        Label(tr(R.string.pilot_heads_subtitle),16,weight=FontWeight.SemiBold,
            modifier=Modifier.padding(start=16.dp,top=16.dp))
        Label(tr(R.string.pilot_heads_settings),13,C.muted,
            modifier=Modifier.padding(horizontal=16.dp,vertical=6.dp))
        for (key in listOf("done","questions")) {
            RowItem(Alerts.name(key,tr),trailing={Label(tr(R.string.ui_localagentchat_common_opensettings)+"  ›",14,C.accent)}) {
                context.openNotificationChannel(key)
            }
        }
    }
}
