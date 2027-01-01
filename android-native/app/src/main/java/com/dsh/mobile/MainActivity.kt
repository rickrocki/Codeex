package com.dsh.mobile

import android.content.Intent
import android.content.pm.ActivityInfo
import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.platform.LocalConfiguration
import app.codeex.mobile.core.ThreadKey
import app.codeex.mobile.files.IncomingShare
import app.codeex.mobile.state.Pilot
import app.codeex.mobile.state.Route
import app.codeex.mobile.state.Panel
import app.codeex.mobile.ui.*
import app.codeex.mobile.notify.Alerts
import app.codeex.mobile.notify.TaskMonitor

class MainActivity : ComponentActivity() {
    private val pilot by viewModels<Pilot>()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        Alerts.setup(this)
        if (savedInstanceState == null) handle(intent)
        setContent {
            val p = pilot
            val hosts = p.devices.filter { p.enabled(it.id) }
            val monitoring = p.options.monitorEnabled() && hosts.isNotEmpty()
            LaunchedEffect(p.ready,p.foreground,monitoring,hosts) {
                if (p.ready && p.foreground) {
                    if (monitoring) TaskMonitor.begin(this@MainActivity)
                    else TaskMonitor.end(this@MainActivity)
                }
            }
            PilotTheme(p) {
                val configuration=LocalConfiguration.current
                val large=configuration.smallestScreenWidthDp>=600
                val landscape=large && pilotWindowWidth()>=600 && p.options.enabled("landscape")
                val locked = !large && p.options.enabled("portrait")
                val awake = p.options.enabled("awake")
                LaunchedEffect(locked,landscape) {
                    val orientation=when {
                        landscape->ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                        locked -> ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
                        else -> ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
                    }
                    if(requestedOrientation!=orientation) requestedOrientation=orientation
                }
                LaunchedEffect(awake) {
                    if (awake) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                    else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                }
                BackHandler(p.route != Route.Home || p.panel != Panel.None || p.selected != null ||
                    p.query != null || p.boardOrigin != null || p.draftMode || p.needsSetup && p.onboard > 0) { p.back() }
                PilotApp()
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handle(intent)
    }

    private fun handle(action: Intent) {
        when (action.action) {
            Intent.ACTION_SEND, Intent.ACTION_SEND_MULTIPLE, Intent.ACTION_PROCESS_TEXT -> {
                val share = runCatching { IncomingShare.read(this,action) }.getOrNull()
                if (share == null) pilot.toast("无法读取分享的内容")
                else pilot.incoming = share
            }
            Intent.ACTION_VIEW -> {
                val url = action.data ?: return
                if (url.scheme != "dshmobile" || url.host != "entry") return
                val host = url.getQueryParameter("deviceId") ?: return
                val session = url.getQueryParameter("sessionId") ?: return
                val key = ThreadKey(host, session)
                if (pilot.ready) pilot.open(key) else pilot.pendingTarget = key
            }
        }
    }

    override fun onStart() {
        super.onStart()
        pilot.onForeground(true)
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (!hasFocus) pilot.interruptGestures()
    }

    override fun onPause() {
        pilot.interruptGestures()
        super.onPause()
    }

    override fun onStop() {
        if (!isChangingConfigurations) {
            pilot.onForeground(false)
        }
        super.onStop()
    }
}
