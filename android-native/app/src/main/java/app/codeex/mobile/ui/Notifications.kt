package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.platform.*
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import kotlinx.coroutines.*

import android.app.NotificationManager
import android.app.ActivityManager
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import app.codeex.mobile.notify.Alerts

@Composable
fun Notifications() {
    val tr = LocalWords.current
    val p = P
    val c = C
    val context = LocalContext.current
    val manager = context.getSystemService(NotificationManager::class.java)
    val power = context.getSystemService(PowerManager::class.java)
    var revision by remember { mutableIntStateOf(0) }
    androidx.lifecycle.compose.LifecycleEventEffect(androidx.lifecycle.Lifecycle.Event.ON_RESUME) { revision++ }
    val allowed=remember(revision) {manager.areNotificationsEnabled()}
    val enabled=remember(revision) {power.isIgnoringBatteryOptimizations(context.packageName)}
    val restricted=remember(revision) {
        Build.VERSION.SDK_INT>=28 && context.getSystemService(ActivityManager::class.java).isBackgroundRestricted
    }
    val promoted=remember(revision) {
        if(Build.VERSION.SDK_INT<36) null else runCatching {
            NotificationManager::class.java.getMethod("canPostPromotedNotifications").invoke(manager) as Boolean
        }.getOrNull()
    }
    val details = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:${context.packageName}"))
    val request = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        revision++
        if (!granted) context.startActivity(details)
    }
    fun noticeSettings(id: String? = null) {
        if (Build.VERSION.SDK_INT < 26) context.startActivity(details)
        else {
            val action = if (id == null) Settings.ACTION_APP_NOTIFICATION_SETTINGS else Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS
            val intent = Intent(action).putExtra(Settings.EXTRA_APP_PACKAGE,context.packageName)
            if (id != null) intent.putExtra(Settings.EXTRA_CHANNEL_ID,id)
            runCatching { context.startActivity(intent) }.onFailure { context.startActivity(details) }
        }
    }
    fun channelRow(priority:Int,visibility:Int,sound:Boolean,vibration:Boolean):String {
        val importance=tr(when {
            priority==NotificationManager.IMPORTANCE_NONE -> R.string.extra_notif_importanceoff
            priority>=NotificationManager.IMPORTANCE_HIGH -> R.string.ui_settings_permissions_importancehigh
            priority<=NotificationManager.IMPORTANCE_LOW -> R.string.ui_settings_permissions_importancelow
            else -> R.string.extra_notif_importancedefault
        })
        val lock=tr(when(visibility) {
            android.app.Notification.VISIBILITY_PUBLIC -> R.string.extra_notif_lockscreenpublic
            android.app.Notification.VISIBILITY_PRIVATE -> R.string.extra_notif_lockscreenprivate
            android.app.Notification.VISIBILITY_SECRET -> R.string.extra_notif_lockscreensecret
            else -> R.string.extra_notif_lockscreensystem
        })
        return listOf(tr(R.string.extra_notif_channelsummary).replace("{importance}",importance).replace("{lockscreen}",lock),
            tr(if(sound) R.string.extra_notif_channelsoundon else R.string.extra_notif_channelsoundoff),
            tr(if(vibration) R.string.extra_notif_channelvibrationon else R.string.extra_notif_channelvibrationoff)
        ).joinToString(" · ")
    }
    LaunchedEffect(tr) { Alerts.setup(context) }
    PageLayout(tr(R.string.ui_settings_permissions_title)) {
        SectionTitle(tr(R.string.ui_tasknotifications_title))
        CardBox {
            listOf("complete" to tr(R.string.ui_settings_permissions_channeldone),
                "failure" to tr(R.string.ui_tasknotifications_failed),"attention" to tr(R.string.extra_notif_pending)).forEachIndexed { index,(key,title) ->
                if (index!=0) Line(58,16)
                val on = p.options.enabled(key)
                RowItem(title, tr(if(on) R.string.ui_common_on else R.string.ui_common_off), R.drawable.ic_belloutline16,
                    trailing={Toggle(on) { p.options.toggle(key) }})
            }
        }
        Label(tr(R.string.ui_tasknotifications_hint),12,c.muted,modifier=Modifier.padding(top=10.dp))
        Label(tr(R.string.ui_settings_permissions_groupnotify),13,c.sub,FontWeight.SemiBold,
            modifier=Modifier.padding(start=4.dp,top=7.dp,bottom=10.dp))
        CardBox {
            RowItem(tr(R.string.ui_settings_permissions_allowtitle),
                tr(if(allowed) R.string.ui_settings_permissions_allowsummaryon else R.string.extra_notif_allowsummaryoff),
                R.drawable.ic_settingsoutline16,subtitleLines=1,
                trailing={SmallButton(tr(R.string.ui_localagentchat_common_opensettings)) {
                    if (!allowed && Build.VERSION.SDK_INT >= 33) request.launch(android.Manifest.permission.POST_NOTIFICATIONS)
                    else noticeSettings()
                }})
            if(promoted!=null && Build.VERSION.SDK_INT>=36) {
                Line(58,16)
                RowItem(tr(R.string.extra_notif_promotedtitle),tr(if(promoted) R.string.extra_notif_promotedon else R.string.extra_notif_promotedoff),
                    R.drawable.ic_settingsoutline16) {
                    runCatching {context.startActivity(Intent("android.settings.APP_NOTIFICATION_PROMOTION_SETTINGS")
                        .putExtra(Settings.EXTRA_APP_PACKAGE,context.packageName))}
                        .onFailure {noticeSettings()}
                }
            }
        }
        Spacer(Modifier.height(8.dp))
        CardBox {
            RowItem(tr(R.string.ui_settings_permissions_testtitle),tr(R.string.extra_notif_testsummary),R.drawable.ic_settingsoutline16,
                subtitleLines=1,trailing={SmallButton(tr(R.string.ui_settings_permissions_testaction)) {
                    if(allowed) Alerts.test(context) else noticeSettings()
                }})
        }
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationShortcuts()
            SectionTitle(tr(R.string.ui_settings_permissions_groupchannels))
            CardBox {
                for ((index,key) in Alerts.channels.keys.withIndex()) {
                    val id=Alerts.channel(key)
                    val channel=remember(id,revision) {manager.getNotificationChannel(id)} ?: continue
                    if(index!=0) Line(58,16)
                    val summary=channelRow(channel.importance,channel.lockscreenVisibility,channel.sound!=null,channel.shouldVibrate())
                    RowItem(Alerts.name(key,tr),summary,R.drawable.ic_settingsoutline16,subtitleLines=1) {noticeSettings(id)}
                }
            }
            Label(tr(R.string.extra_notif_channelsoundhint),11,c.muted,modifier=Modifier.padding(top=8.dp))
        }
        SectionTitle(tr(R.string.ui_settings_permissions_groupbackground))
        CardBox {
            RowItem(tr(R.string.ui_settings_permissions_batterytitle),
                tr(if(enabled) R.string.extra_notif_batteryon else R.string.ui_settings_permissions_batteryoff),
                R.drawable.ic_settingsoutline16,subtitleLines=1,
                trailing={ if (!enabled) Label(tr(R.string.ui_settings_permissions_fixflag),11,Color(0xffbd6100))
                    Glyph(R.drawable.ic_chevronrightoutline14,12,modifier=Modifier.padding(start=7.dp)) }) {
                runCatching { context.startActivity(Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)) }
                    .onFailure { context.startActivity(details) }
            }
            Line(58,16)
            RowItem(tr(R.string.ui_settings_permissions_restrictedtitle),
                tr(if(restricted) R.string.extra_notif_restrictedon else R.string.extra_notif_restrictedoff),
                R.drawable.ic_settingsoutline16,subtitleLines=1) {context.startActivity(details)}
        }
        Label(tr(R.string.ui_settings_permissions_batteryhint),11,c.muted,modifier=Modifier.padding(top=12.dp))
        Label(tr(R.string.extra_notif_hint),11,c.muted,modifier=Modifier.padding(top=10.dp))
    }
}

@Composable
fun SmallButton(text: String, click: () -> Unit) {
    Label(text,12,C.text,FontWeight.SemiBold,
        Modifier.background(C.soft,CircleShape).flatTap(click=click).padding(horizontal=12.dp,vertical=7.dp))
}
