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
import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings as AndroidSettings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.ui.graphics.drawscope.Stroke
import app.codeex.mobile.updates.UpdatesActivity
import app.codeex.mobile.notify.Alerts
import java.util.Locale

private data class Choice(val name: String, val desc: String, val icon: Int, val tint: Long,
                          val route: Route? = null, val toggle: String? = null)

@Composable
fun Settings() {
    val tr = LocalWords.current
    val p = P
    val c = C
    val context = LocalContext.current
    val scroll = rememberScrollState()
    val density = LocalDensity.current
    val options = p.options
    val sections = listOf(
        tr(R.string.ui_misc_share_section_device) to listOf(
            Choice(tr(R.string.ui_devices_title),tr(R.string.ui_settings_devices_summary).replace("{count}",p.devices.size.toString()),R.drawable.ic_copyoutline16,0xff157bf1, Route.Devices),
            Choice(tr(R.string.ui_devices_action_plugins),tr(R.string.ui_pluginupdates_entrysummary),R.drawable.ic_slidersoutline16,0xff6558df,Route.Plugins)),
        tr(R.string.ui_settings_group_appearance) to listOf(
            Choice(tr(R.string.ui_settings_brand_title),tr(R.string.ui_settings_brand_summary),R.drawable.ic_imageoutline16,0xffb64fd9,Route.Personal),
            Choice(tr(R.string.ui_settings_language_title),languages[options.text("lang","zh-Hans")].orEmpty(),R.drawable.ic_globeoutline18,0xff0b99bb,Route.Language),
            if(LocalConfiguration.current.smallestScreenWidthDp>=600)
                Choice(tr(R.string.extra_tablet_force),tr(R.string.extra_tablet_force_desc),R.drawable.ic_sidebarshowoutline18,0xff486ee2,toggle="landscape")
            else Choice(tr(R.string.ui_settings_lockportrait_title),tr(R.string.ui_settings_lockportrait_summary),R.drawable.ic_settingsoutline16,0xff66768d,toggle = "portrait")),
        tr(R.string.ui_settings_group_preferences) to listOf(
            Choice(tr(R.string.ui_settings_permissions_title),alertSummary(context),R.drawable.ic_belloutline16,0xffea465b,Route.Alerts),
            Choice(tr(R.string.ui_settings_screenalwayson_title),tr(R.string.ui_settings_screenalwayson_summary),R.drawable.ic_sunoutline16,0xfff29213,toggle = "awake"),
            Choice(tr(R.string.ui_settings_entertosend_title),tr(R.string.ui_settings_entertosend_summary),R.drawable.ic_keyboardoutline16,0xff3281ed,toggle = "enter"),
            Choice(tr(R.string.ui_settings_haptic_title),tr(R.string.ui_settings_haptic_summary),R.drawable.ic_slidersoutline16,0xff8260dc,toggle = "haptic"),
            Choice(tr(R.string.ui_settings_restorelastchat_title),tr(R.string.ui_settings_restorelastchat_summary),R.drawable.ic_clockoutline16,0xff168ccc,toggle = "restore"),
            Choice(tr(R.string.ui_settings_followreplies_title),tr(R.string.ui_settings_followreplies_summary),R.drawable.ic_newchatoutline16,0xff16a782,toggle = "follow"),
            Choice(tr(R.string.ui_settings_closedraweronsession_title),tr(R.string.ui_settings_closedraweronsession_summary),R.drawable.ic_sidebarhideoutline18,0xff4b6ccf,toggle = "autoClose"),
            Choice(tr(R.string.ui_settings_drawerswipe_title),tr(R.string.ui_settings_drawerswipe_summary),R.drawable.ic_sidebarshowoutline18,0xff7763cc,toggle = "swipe")),
        tr(R.string.ui_settings_group_maintenance) to listOf(
            Choice(tr(R.string.ui_settings_update_title),tr(R.string.pilot_updates),R.drawable.ic_downloadoutline16,0xff107fe4),
            Choice(tr(R.string.ui_drawer_archived_clearconfirm),tr(R.string.ui_settings_cleanup_summary),R.drawable.ic_trashoutline16,0xff697b97,Route.Cleanup))
    )
    val outline = if (c.dark) Color(0x3bdaebff) else Color(0xf2ffffff)
    val glass = Brush.linearGradient(if (c.dark) listOf(Color(0xdf303c50),Color(0xc4212d43))
        else listOf(Color(0xdcffffff),Color(0xb8f8fbff),Color(0xc5f3f9ff)))
    Box(Modifier.fillMaxSize().background(c.background)) {
        BoardLight()
        Column(Modifier.fillMaxSize().pilotInsets(),horizontalAlignment=Alignment.CenterHorizontally) {
            Box(Modifier.fillMaxWidth().height(52.dp).padding(horizontal=16.dp),contentAlignment=Alignment.CenterStart) {
                Action(R.drawable.ic_arrowleftoutline18,tr(R.string.ui_common_backa11y),20,c.text,44,Modifier.shadow(4.dp,CircleShape,ambientColor=c.shadow,
                    spotColor=c.shadow).background(glass,CircleShape).border(.95.dp,outline,CircleShape)) { p.back() }
                Label(tr(R.string.ui_settings_title),17,c.text,FontWeight.SemiBold,Modifier.align(Alignment.Center).graphicsLayer {
                    val progress = (scroll.value / (42 * density.density) - .48f) / .52f
                    alpha = progress.coerceIn(0f,1f)
                    translationY = (1f-alpha) * 7.dp.toPx()
                })
            }
            Column(Modifier.widthIn(max=660.dp).fillMaxWidth().verticalScroll(scroll)
                .padding(horizontal=16.dp).padding(bottom=28.dp)) {
                Label(tr(R.string.ui_settings_title),31,c.text,FontWeight.Bold,Modifier.padding(start=5.dp,top=4.dp,bottom=1.dp),height=41)
                sections.forEach { (title, entries) ->
                    Label(title,15,if(c.dark) Color(0xffd6e5ff) else Color(0xff324764),FontWeight.SemiBold,
                        Modifier.padding(top=16.dp,start=7.dp,bottom=7.dp),height=21.5)
                    val shape = RoundedCornerShape(21.dp)
                    Column(Modifier.fillMaxWidth().shadow(5.dp,shape,ambientColor=c.shadow.copy(alpha=.55f),
                        spotColor=c.shadow.copy(alpha=.55f)).background(glass).border(.95.dp,outline,shape).padding(1.dp)) {
                        entries.forEachIndexed { i, entry ->
                            if (i > 0) Line(58,13, if(c.dark) Color(0xff40506a) else Color(0xffcad8ea))
                            val open = {
                                when {
                                    entry.toggle != null -> options.toggle(entry.toggle)
                                    entry.route != null -> p.show(entry.route)
                                    else -> context.startActivity(Intent(context,UpdatesActivity::class.java))
                                }
                            }
                            Row(Modifier.fillMaxWidth().clickable { open() }.heightIn(min=57.dp)
                                .padding(horizontal=14.dp,vertical=10.9.dp),
                                verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(12.dp)) {
                                Box(Modifier.size(32.dp).clip(RoundedCornerShape(9.dp)).background(Color(entry.tint))
                                    .background(Brush.linearGradient(listOf(Color.White.copy(alpha=.25f), Color.Transparent))),
                                    contentAlignment=Alignment.Center) {
                                    Glyph(entry.icon,18,Color.White)
                                }
                                val compact = pilotWindowWidth() < 360 || density.fontScale > 1.15
                                val inline = !compact && entry.route == Route.Language
                                Column(Modifier.weight(1f)) {
                                    Label(entry.name,16,c.text,FontWeight.SemiBold,height=21.5)
                                    if (!inline) Label(entry.desc,12.5,if(c.dark) Color(0xffb7c8df) else Color(0xff50627d),
                                        modifier=Modifier.padding(top=2.dp),height=17.5)
                                }
                                if (inline) Label(entry.desc,14,c.sub)
                                if (entry.toggle == null) Glyph(R.drawable.ic_chevronrightoutline14,15,
                                    if(c.dark) Color(0xffabbbd2) else Color(0xff798da6))
                                else Toggle(options.enabled(entry.toggle)) { open() }
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun alertSummary(context: Context): String {
    val tr = LocalWords.current
    val n = (if (context.getSystemService(NotificationManager::class.java).areNotificationsEnabled()) 0 else 1) +
        (if (context.getSystemService(PowerManager::class.java).isIgnoringBatteryOptimizations(context.packageName)) 0 else 1)
    return if (n > 0) tr(R.string.pilot_issues,n) else tr(R.string.ui_common_on)
}

@Composable
fun SettingsDetail() {
    when (P.route) {
        Route.Devices -> Devices()
        Route.Network -> Network()
        Route.Alerts -> Notifications()
        Route.Personal -> Personal()
        Route.Language -> Language()
        Route.Plugins -> Plugins()
        Route.Cleanup -> Cleanup()
        else -> Unit
    }
}

@Composable
private fun Devices() {
    val tr = LocalWords.current
    val p = P
    var edit by remember { mutableStateOf<Device?>(null) }
    var remove by remember { mutableStateOf<Device?>(null) }
    PageLayout(tr(R.string.ui_devices_title),trailing={ Action(R.drawable.ic_plusoutline16,tr(R.string.pilot_add_device),21,C.text) { p.show(Route.Pair) } }) {
        SectionTitle(tr(R.string.ui_devices_paired_title))
        CardBox {
            if (p.devices.isEmpty()) RowItem(tr(R.string.pilot_add_device),tr(R.string.pilot_pair_scan),R.drawable.ic_plusoutline16) { p.show(Route.Pair) }
            p.devices.forEachIndexed { i, host ->
                if (i != 0) Line(16,16)
                Row(Modifier.fillMaxWidth().padding(horizontal=16.dp,vertical=16.dp),verticalAlignment=Alignment.CenterVertically) {
                    val icon = when(host.credentials.str("hostPlatform")) {
                        "darwin" -> R.drawable.ic_apple16
                        "linux" -> R.drawable.ic_linux16
                        else -> R.drawable.ic_windows16
                    }
                    Box(Modifier.size(40.dp).background(C.soft,RoundedCornerShape(12.dp)),contentAlignment=Alignment.Center) {
                        Glyph(icon,19)
                    }
                    Column(Modifier.weight(1f).padding(horizontal=8.dp)) {
                        Row(verticalAlignment=Alignment.CenterVertically, modifier=Modifier.flatTap { edit = host }) {
                            Label(host.name,14,weight=FontWeight.SemiBold,modifier=Modifier.weight(1f,false),lines=1)
                            Glyph(R.drawable.ic_editoutline16,15,modifier=Modifier.padding(start=6.dp))
                        }
                        Row(Modifier.padding(top=3.dp).flatTap { p.target=host.id; p.show(Route.Network) },verticalAlignment=Alignment.CenterVertically) {
                            Glyph(R.drawable.ic_globeoutline18,14,C.blue)
                            Label(tr(R.string.ui_devices_action_network),12,C.blue,modifier=Modifier.padding(start=4.dp))
                        }
                    }
                    Toggle(p.enabled(host.id),38){ p.enable(host,!p.enabled(host.id)) }
                    Action(R.drawable.ic_trashoutline16,tr(R.string.ui_devices_delete_title),16,C.warn,30,Modifier.padding(start=5.dp)) { remove=host }
                }
            }
        }
        Spacer(Modifier.height(10.dp))
        SectionTitle(tr(R.string.ui_devices_sync_cardtitle))
        CardBox {
            RowItem(tr(R.string.ui_devices_sync_exportto),tr(R.string.pilot_move_count,p.devices.size)) { p.syncImport=false; p.show(Route.Migration) }
            Line(16,16)
            RowItem(tr(R.string.ui_devices_sync_importfrom),tr(R.string.ui_devices_sync_importfromhint)) { p.syncImport=true; p.show(Route.Migration) }
        }
    }
    edit?.let { host -> AskText(tr(R.string.ui_onboarding_devicename_label),host.name,host.host,tr(R.string.ui_common_save),{edit=null}) {
        p.editDevice(host.edit("alias" to it)); edit=null
    } }
    remove?.let { host -> Confirm(tr(R.string.ui_devices_delete_title),tr(R.string.pilot_unpair,host.name),tr(R.string.ui_common_delete),{ remove=null }) {
        p.removeDevice(host); remove=null
    } }
}

@Composable
private fun Network() {
    val tr = LocalWords.current
    val p = P
    val host = p.devices.find { it.id == p.target } ?: p.device ?: return
    val all = host.allEndpoints
    var counter by remember { mutableIntStateOf(0) }
    val timings = remember(host,counter) { mutableStateMapOf<Endpoint, Long>() }
    LaunchedEffect(host,counter) {
        for (route in all) launch {
            timings[route] = runCatching { MobileClient(host).use { it.test(route) } }.getOrDefault(-1)
        }
    }
    PageLayout(tr(R.string.ui_devices_action_network)) {
        Spacer(Modifier.height(18.dp))
        CardBox {
            for (mode in RouteMode.entries) {
                val possible = mode == RouteMode.Auto || all.any { it.relay == (mode == RouteMode.Relay) }
                Row(Modifier.fillMaxWidth().clickable(enabled=possible) { p.editDevice(host.edit("mode" to mode.name)) }
                    .heightIn(min=59.dp).padding(horizontal=18.dp),verticalAlignment=Alignment.CenterVertically) {
                    Label(mode.label,16,if (possible) C.text else C.muted,modifier=Modifier.weight(1f))
                    if (!possible) Label(tr(R.string.ui_devices_network_missing),15,C.blue)
                    else if (host.mode == mode) Glyph(R.drawable.ic_checkoutline16,18,C.blue)
                }
            }
        }
        Row(Modifier.fillMaxWidth().padding(top=34.dp),verticalAlignment=Alignment.CenterVertically) {
            Label(tr(R.string.ui_devices_network_testtitle),16,modifier=Modifier.weight(1f).padding(start=4.dp))
            TextButton(onClick = { counter++ }) { Label(tr(R.string.ui_netdiag_retry),15,C.blue) }
        }
        CardBox {
            for (route in all) {
                val ms=timings[route]
                RowItem(if(route.relay) tr(R.string.pilot_relay) else tr(R.string.ui_devices_channel_lan),route.address,trailing={
                    Label(when(ms) { null -> tr(R.string.ui_devices_channel_probing); -1L -> tr(R.string.ui_devices_network_unreachable); else -> "$ms ms" },13,if(ms == -1L) C.warn else C.sub)
                })
            }
        }
    }
}

private val languages: Map<String,String> @Composable get() = linkedMapOf(
    "system" to LocalWords.current(R.string.ui_host_choice_system),"zh-Hans" to "简体中文","zh-Hant" to "繁體中文",
    "en" to "English","ja" to "日本語","ko" to "한국어","de" to "Deutsch","es" to "Español",
    "fr" to "Français","pt" to "Português","ru" to "Русский","tr" to "Türkçe")

@Composable
private fun Language() {
    val tr = LocalWords.current
    val o=P.options
    PageLayout(tr(R.string.ui_settings_language_pagetitle)) {
        Spacer(Modifier.height(16.dp))
        CardBox {
            for ((lang, name) in languages) {
                if (lang!="system") Line(16,16)
                val current = o.text("lang","zh-Hans")==lang
                Row(Modifier.fillMaxWidth().clickable { o.set("lang",lang) }.heightIn(min=50.dp)
                    .padding(horizontal=16.dp,vertical=12.dp), verticalAlignment=Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Label(name,14,weight=FontWeight.SemiBold)
                        if (lang=="system") {
                            val locale = Locale.getDefault()
                            val system = when {
                                locale.language != "zh" -> locale.language
                                locale.script == "Hant" || locale.country in listOf("TW","HK","MO") -> "zh-Hant"
                                else -> "zh-Hans"
                            }
                            Label(languages[system] ?: "简体中文",12,C.sub)
                        }
                    }
                    Box(Modifier.size(22.dp).border(.9.dp,if(current) C.blue else C.divider,CircleShape),contentAlignment=Alignment.Center) {
                        if (current) Glyph(R.drawable.ic_checkoutline16,15,C.blue)
                    }
                }
            }
        }
    }
}

@Composable
internal fun Segments(labels: List<String>, selected: Int, change:(Int)->Unit) {
    Row(Modifier.fillMaxWidth().height(42.dp).background(C.soft,RoundedCornerShape(10.dp)).padding(4.dp),
        horizontalArrangement=Arrangement.spacedBy(2.dp)) {
        labels.forEachIndexed { i, label ->
            Box(Modifier.weight(1f).fillMaxHeight().background(if(i == selected) C.card else Color.Transparent,
                RoundedCornerShape(8.dp)).flatTap { change(i) },contentAlignment=Alignment.Center) {
                Label(label,12,if(i==selected) C.text else C.sub,FontWeight.SemiBold,lines=1)
            }
        }
    }
}

@Composable
private fun Cleanup() {
    val tr = LocalWords.current
    val p=P
    val context=LocalContext.current
    var confirm by remember { mutableStateOf(false) }
    var count by remember { mutableLongStateOf(0) }
    val directory = java.io.File(context.cacheDir,"shared")
    LaunchedEffect(confirm) {
        count=withContext(Dispatchers.IO) { directory.walkTopDown().filter { it.isFile }.sumOf { it.length() } }
    }
    PageLayout(tr(R.string.ui_drawer_archived_clearconfirm)) {
        SectionTitle(tr(R.string.pilot_cache_local))
        CardBox {
            RowItem(tr(R.string.pilot_cache_files),fileSize(count),R.drawable.ic_trashoutline16) { confirm=true }
        }
        SectionTitle(tr(R.string.ui_misc_share_section_device))
        CardBox {
            for(host in p.devices) RowItem(host.name,tr(R.string.pilot_inbox_host)){
                p.target=host.id; p.show(Route.Diagnostics)
            }
        }
    }
    if(confirm) Confirm(tr(R.string.pilot_cache_clear),tr(R.string.pilot_cache_confirm),tr(R.string.ui_drawer_archived_clearconfirm),{confirm=false}){
        p.launch {
            withContext(p.disk) {
                p.store.clearCache()
                if (directory.canonicalFile.parentFile == context.cacheDir.canonicalFile) directory.deleteRecursively()
            }
            confirm=false
            p.toast(tr(R.string.pilot_cache_done))
        }
    }
}
