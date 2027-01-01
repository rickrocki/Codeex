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

import android.Manifest
import android.content.pm.PackageManager
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.viewinterop.AndroidView
import app.codeex.mobile.pair.ScanSurface
import app.codeex.mobile.pair.readQr

@Composable
fun Onboarding() {
    val tr = LocalWords.current
    val p = P
    val page = p.onboard
    val c = C
    val context = LocalContext.current
    val notifications = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) {}
    Box(Modifier.fillMaxSize().background(if (page == 3) c.card else c.background)) {
        if (page == 1) {
            Canvas(Modifier.fillMaxSize()) {
                val lights = listOf(
                    Color(0xFF68A5FF) to Offset(0f, .35f),
                    Color(0xFF5EE3F6) to Offset(1f, .25f),
                    Color(0xFFAE87FF) to Offset(.85f, .68f))
                for ((col, pos) in lights) {
                    val at = Offset(size.width * pos.x, size.height * pos.y)
                    drawRect(Brush.radialGradient(listOf(col.copy(alpha = if (c.dark) .24f else .42f),
                        col.copy(alpha = 0f)), at, size.width * .60f))
                }
            }
        }
        Column(Modifier.widthIn(max = 580.dp).fillMaxSize().align(Alignment.Center).systemBarsPadding()
            .padding(horizontal = 24.dp).padding(bottom = if (page == 3) 8.dp else 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally) {
            Row(Modifier.height(if (page==2) 6.dp else 28.dp).offset(y = if (page==3) (-15).dp else if(page==2) (-9).dp else (-23).dp), verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                repeat(4) {
                    Box(Modifier.width(if (page == it) 22.dp else 6.dp).height(6.dp)
                        .background(if (page == it) c.blue else c.soft, CircleShape))
                }
            }
            when (page) {
                0 -> Welcome()
                1 -> HowTo()
                2 -> PairScreen()
                3 -> Paired()
            }
            if (page < 2) Primary(tr(R.string.ui_common_next)) { p.onboard++ }
            if (page == 3) Primary(tr(R.string.ui_common_done)) {
                p.paired()
                if (android.os.Build.VERSION.SDK_INT >= 33 && !p.options.enabled("notificationPrompt") &&
                    context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    p.options.set("notificationPrompt",true)
                    notifications.launch(Manifest.permission.POST_NOTIFICATIONS)
                }
            }
        }
    }
}

@Composable
private fun ColumnScope.Welcome() {
    val tr = LocalWords.current
    val items = listOf(
        R.drawable.pilot_speech to tr(R.string.ui_onboarding_highlight_stream),
        R.drawable.pilot_bell to tr(R.string.ui_onboarding_highlight_notify),
        R.drawable.pilot_monitor to tr(R.string.ui_onboarding_highlight_local)
    )
    Column(Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.Center, horizontalAlignment = Alignment.CenterHorizontally) {
        Box(Modifier.size(116.dp).background(C.card, RoundedCornerShape(32.dp))
            .border(.8.dp, C.divider, RoundedCornerShape(32.dp)), contentAlignment = Alignment.Center) {
            Image(painterResource(R.drawable.ic_launcher_foreground), "Pilot", Modifier.offset(y=(-3).dp).size(101.dp))
        }
        Spacer(Modifier.height(22.dp))
        Label("Pilot", 26, C.text, FontWeight.Bold, height = 36)
        Spacer(Modifier.height(9.dp))
        Label(tr(R.string.ui_onboarding_herosubtitle), 14, C.sub, modifier=Modifier.offset(y=3.dp),height = 21, align = TextAlign.Center)
        Spacer(Modifier.height(34.dp))
        CardBox(Modifier.border(.75.dp, C.divider, RoundedCornerShape(18.dp)), 18) {
            items.forEachIndexed { i, (icon, text) ->
                if (i > 0) Line(60, 18, C.divider.copy(alpha = .4f))
                Row(Modifier.heightIn(min = 56.dp).padding(horizontal = 18.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(28.dp).background(C.surface, RoundedCornerShape(8.dp)),
                        contentAlignment = Alignment.Center) { Glyph(icon, 16, C.blue) }
                    Spacer(Modifier.width(14.dp))
                    Label(text, 14)
                }
            }
        }
        Spacer(Modifier.height(34.dp))
    }
}

@Composable
private fun ColumnScope.HowTo() {
    val tr = LocalWords.current
    val cards = listOf(
        tr(R.string.ui_onboarding_setup_install_title) to tr(R.string.ui_onboarding_setup_install_detail),
        tr(R.string.ui_onboarding_setup_open_title) to tr(R.string.pilot_pair_open),
        tr(R.string.ui_onboarding_setup_info_title) to tr(R.string.ui_onboarding_setup_info_detail),
        tr(R.string.ui_onboarding_setup_back_title) to tr(R.string.ui_onboarding_setup_back_detail)
    )
    Column(Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()),
        horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
        Label(tr(R.string.ui_onboarding_step_setup), 23, C.text, FontWeight.Bold, modifier=Modifier.offset(y=(-2).dp),align = TextAlign.Center)
        Spacer(Modifier.height(9.dp))
        Label(tr(R.string.ui_onboarding_setup_subtitle), 14, C.sub, modifier=Modifier.padding(horizontal=8.dp).offset(y=(-2).dp), align = TextAlign.Center, height = 20)
        Spacer(Modifier.height(24.dp))
        val shape = RoundedCornerShape(24.dp)
        Column(Modifier.fillMaxWidth().shadow(9.dp, shape, ambientColor = C.shadow.copy(alpha=.55f), spotColor = C.shadow.copy(alpha=.55f))
            .background(C.card.copy(alpha = .59f), shape).border(1.dp, C.border, shape).padding(horizontal = 18.dp)) {
            cards.forEachIndexed { idx, (title, body) ->
                if (idx > 0) Line(color = C.divider.copy(alpha = .55f))
                Row(Modifier.padding(top=16.5.dp,bottom=16.5.dp)) {
                    Box(Modifier.size(26.dp).background(C.blue, CircleShape), contentAlignment = Alignment.Center) {
                        Label((idx + 1).toString(), 14, Color.White, FontWeight.Bold)
                    }
                    Spacer(Modifier.width(14.dp))
                    Column {
                        Label(title, 14, weight = FontWeight.SemiBold, height = 21)
                        Spacer(Modifier.height(5.dp))
                        Label(body, 12, C.muted, height = 18)
                    }
                }
            }
        }
        Spacer(Modifier.height(35.dp))
    }
}

@Composable
fun Scanner(modifier: Modifier, onQr: (String) -> Unit, error: (String) -> Unit, other: (@Composable () -> Unit)? = null) {
    val tr = LocalWords.current
    val context = LocalContext.current
    var camera by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    val permission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        camera = granted
        if (!granted) error(tr(R.string.pilot_pair_camera))
    }
    val album = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri ->
        if (uri != null) scope.launch {
            try { onQr(withContext(Dispatchers.IO) { readQr(context, uri) }) }
            catch (e: CancellationException) { throw e }
            catch (e: Exception) { error(e.message?.takeIf { it.any { ch -> ch.code in 0x3400..0x9fff } } ?: tr(R.string.pilot_pair_bad_code)) }
        }
    }
    Column(modifier, horizontalAlignment = Alignment.CenterHorizontally) {
        Box(Modifier.fillMaxWidth().aspectRatio(1f).clip(RoundedCornerShape(12.dp)).background(C.soft)
            .flatTap {
                if (context.checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) camera = true
                else permission.launch(Manifest.permission.CAMERA)
            }, contentAlignment = Alignment.Center) {
            if (camera && P.foreground) AndroidView(factory = {
                ScanSurface(it, { value -> camera = false; onQr(value) }, {
                    camera = false
                    error(tr(R.string.pilot_pair_camera_off))
                })
            }, modifier = Modifier.matchParentSize())
            else Label(tr(R.string.ui_pair_scantaptostart), 14, C.sub, FontWeight.Medium)
        }
        Row(Modifier.fillMaxWidth().height(62.dp), verticalAlignment = Alignment.CenterVertically) {
            Label(tr(R.string.ui_devices_scan_albumpick), 13, C.blue, FontWeight.SemiBold, Modifier.weight(1f).flatTap {
                camera = false
                album.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
            }.padding(vertical = 12.dp), align = TextAlign.Center)
            if (other != null) {
                Box(Modifier.height(18.dp).width(.5.dp).background(C.divider))
                Box(Modifier.weight(1f), contentAlignment = Alignment.Center) { other() }
            }
        }
    }
}

@Composable
private fun ColumnScope.PairScreen() {
    val tr = LocalWords.current
    val p = P
    var help by remember { mutableStateOf(false) }
    Row(Modifier.height(48.dp).fillMaxWidth().offset(y=(-8).dp), verticalAlignment = Alignment.CenterVertically) {
        Label(tr(R.string.ui_onboarding_step_fill), 23, C.text, FontWeight.Bold, Modifier.weight(1f))
        Label(tr(R.string.ui_common_back), 13, C.sub, modifier = Modifier.flatTap {
            if (p.route == Route.Pair) p.back() else p.onboard = 1
        }.padding(vertical = 10.dp))
    }
    CardBox(Modifier.weight(1f).border(.75.dp, C.divider, RoundedCornerShape(18.dp)), 18) {
        Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(14.dp),
            horizontalAlignment = Alignment.CenterHorizontally) {
            if (!p.pairing) Scanner(Modifier.widthIn(max = 380.dp), p::connect, { p.pairError = it }) {
                Label(tr(R.string.ui_devices_sync_import), 13, C.blue, FontWeight.SemiBold,
                    Modifier.flatTap { p.syncImport = true; p.show(Route.Migration) }.padding(vertical = 12.dp))
            } else {
                Spacer(Modifier.height(60.dp))
                CircularProgressIndicator()
                Spacer(Modifier.height(18.dp))
                Label(tr(R.string.pilot_pair_connecting), 15)
            }
            if (p.pairError.isNotBlank()) Label(p.pairError, 14, C.warn, modifier = Modifier.padding(12.dp))
        }
    }
    Spacer(Modifier.height(10.dp))
    Label(tr(R.string.ui_pair_help_title), 12, C.blue, modifier = Modifier.flatTap { help = true }.padding(vertical = 10.dp))
    if (help) Confirm(tr(R.string.ui_onboarding_step_fill), tr(R.string.pilot_pair_help),
        tr(R.string.ui_common_gotit), { help = false }) { help = false }
}

@Composable
private fun ColumnScope.Paired() {
    val tr = LocalWords.current
    val host = P.pairResult ?: return
    val connected = P.connections[host.id]
    Column(Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()).padding(top = 0.dp)) {
        CardBox(Modifier.border(.75.dp, C.divider, RoundedCornerShape(18.dp)), 18) {
            Column(Modifier.padding(20.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                Box(Modifier.size(56.dp).background(C.surface, CircleShape), contentAlignment = Alignment.Center) {
                    Glyph(R.drawable.ic_checkoutline16, 30, C.success)
                }
                Spacer(Modifier.height(7.dp))
                Label(tr(R.string.ui_onboarding_step_done), 22, weight = FontWeight.Bold)
                Spacer(Modifier.height(8.dp))
                Label(tr(R.string.ui_onboarding_progress_done_caption), 13, C.sub, modifier = Modifier.fillMaxWidth(), align = TextAlign.Center)
            }
        }
        Spacer(Modifier.height(16.dp))
        CardBox(Modifier.border(.75.dp, C.divider, RoundedCornerShape(18.dp)), 18) {
            host.endpoints.forEach { route ->
                RowItem(if (route.relay) tr(R.string.pilot_relay) else tr(R.string.ui_devices_channel_lan), route.address, trailing = {
                    if (connected?.route == route) Label(tr(R.string.pilot_paired,connected.latencyMs), 12, C.success, FontWeight.SemiBold)
                    else Label(if (connected == null) tr(R.string.ui_devices_channel_probing) else tr(R.string.pilot_standby), 12, C.sub)
                })
            }
        }
    }
}
