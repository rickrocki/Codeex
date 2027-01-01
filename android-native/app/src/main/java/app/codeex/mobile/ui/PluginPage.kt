package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import kotlinx.coroutines.*

private enum class PluginStep { Read, Check, Auto, Defer, Install, Reconnect }

@Composable
internal fun Plugins() {
    val tr=LocalWords.current
    val p=P
    val language=p.options.text("lang","zh-Hans").let {
        if(it=="system") LocalConfiguration.current.locales[0].toLanguageTag() else it
    }
    val scope=rememberCoroutineScope()
    val states=remember {mutableStateMapOf<String,PluginState>()}
    val problems=remember {mutableStateMapOf<String,String>()}
    val busy=remember {mutableStateMapOf<String,PluginStep>()}
    var confirmation by remember {mutableStateOf<List<PluginState>>(emptyList())}
    val connected=p.devices.map {it.id}.filter {p.enabled(it)}
    val available=connected.mapNotNull {states[it]}.filter {it.available && it.host !in busy}
    fun act(host:String,step:PluginStep) {
        if(host in busy || host !in connected) return
        val before=states[host]
        busy[host]=step
        problems.remove(host)
        scope.launch {
            try {
                val api=p.client(host)
                when(step) {
                    PluginStep.Read,PluginStep.Check -> {
                        val info=api.pluginInfo()
                        states[host]=info
                        if(info.canUpdate) {
                            busy[host]=PluginStep.Check
                            states[host]=api.pluginCheck(info)
                        }
                    }
                    PluginStep.Auto -> if(before?.auto!=null) states[host]=api.pluginAuto(before,!before.auto)
                    PluginStep.Defer -> if(before!=null) states[host]=api.pluginDefer(before)
                    PluginStep.Install -> if(before?.available==true) {
                        states[host]=api.pluginApply(before) {busy[host]=PluginStep.Reconnect}
                    }
                    PluginStep.Reconnect -> Unit
                }
            } catch(e:CancellationException) {throw e}
            catch(e:Exception) {problems[host]=p.message(e)}
            finally {busy.remove(host)}
        }
    }
    LaunchedEffect(connected) {connected.forEach {if(it !in states) act(it,PluginStep.Read)}}
    PageLayout(tr(R.string.ui_pluginupdates_title),trailing={
        Action(R.drawable.ic_reloadoutline16,tr(R.string.extra_plugin_check),17,C.accent,36) {
            connected.forEach {act(it,PluginStep.Read)}
        }
    }) {
        Row(Modifier.fillMaxWidth().padding(vertical=14.dp),verticalAlignment=Alignment.CenterVertically) {
            Label(tr(R.string.extra_updates_summary).replace("{updatable}",available.size.toString())
                .replace("{total}",p.devices.size.toString()),13,C.muted,modifier=Modifier.weight(1f))
            if(available.size>1) TextButton(onClick={confirmation=available}) {
                Label(tr(R.string.extra_updates_updateall).replace("{count}",available.size.toString()),13,C.accent)
            }
        }
        for(device in p.devices) key(device.id) {
            val host=device.id
            val state=states[host]
            val action=busy[host]
            val problem=problems[host]
            val enabled=host in connected
            CardBox(Modifier.padding(bottom=12.dp)) {
                Column(Modifier.padding(14.dp),verticalArrangement=Arrangement.spacedBy(8.dp)) {
                    Row(verticalAlignment=Alignment.CenterVertically) {
                        Box(Modifier.size(8.dp).background(if(enabled && p.connections[host]!=null) C.success else C.muted,CircleShape))
                        Label(device.name,14,weight=FontWeight.Bold,modifier=Modifier.weight(1f).padding(start=8.dp),lines=1)
                        if(enabled && state?.canUpdate==true && state.auto!=null) {
                            Label(tr(R.string.extra_updates_autoupdate),11,C.sub,modifier=Modifier.padding(end=5.dp))
                            Toggle(state.auto,38) {act(host,PluginStep.Auto)}
                        }
                    }
                    if(!enabled) {
                        Label(tr(R.string.extra_plugin_offline),12,C.sub)
                        return@Column
                    }
                    if(state!=null) {
                        val source=tr(when(state.source) {
                            "npm"->R.string.extra_plugin_source_npm
                            "linked"->R.string.extra_plugin_source_linked
                            "file"->R.string.extra_plugin_source_file
                            "workspace"->R.string.extra_plugin_source_workspace
                            else->R.string.extra_plugin_source_unknown
                        })
                        val version=state.running.ifEmpty {state.installed}.ifEmpty {"—"}
                        Row(verticalAlignment=Alignment.CenterVertically) {
                            Label(tr(R.string.extra_plugin_running)+"  "+version,13,C.sub,modifier=Modifier.weight(1f))
                            if(state.available) Label("→ "+state.update?.latest.orEmpty(),14,C.accent,FontWeight.Medium)
                            else if(state.update!=null && state.update.latest.isNotEmpty() && version!="—" && problem==null)
                                Label(tr(R.string.extra_updates_uptodate),12,C.success)
                        }
                        if(state.installed.isNotEmpty() && state.installed!=state.running)
                            Label(tr(R.string.extra_plugin_disk)+"  "+state.installed,12,C.sub)
                        if(state.source.isNotBlank()) Label(tr(R.string.extra_plugin_source)+"  "+source,12,C.sub)
                        if(state.changed) Label(tr(R.string.extra_plugin_shellchanged),12,C.sub)
                        if(state.locked) Label(tr(R.string.extra_plugin_sourcelocked).replace("{source}",source),12,C.sub)
                        else if(!state.canUpdate) Label(tr(R.string.extra_plugin_unsupported),12,C.sub)
                        if(state.available && state.update!=null) {
                            Line()
                            val kinds=state.update.kinds
                            val badge=when {
                                "security" in kinds -> tr(R.string.extra_update_badge_security)
                                "feature" in kinds -> tr(R.string.extra_update_badge_feature)
                                "fix" in kinds -> tr(R.string.extra_update_badge_fix)
                                else -> ""
                            }
                            Label(listOf(tr(R.string.extra_update_notestitle),badge).filter {it.isNotBlank()}.joinToString(" · "),
                                13,C.text,FontWeight.SemiBold)
                            Label(state.update.note(language).ifBlank {tr(R.string.extra_update_notesempty)},13,C.sub)
                        }
                    }
                    if(action!=null) {
                        Label(tr(when(action) {
                            PluginStep.Reconnect -> R.string.extra_plugin_reconnecting
                            PluginStep.Install -> R.string.extra_plugin_installing
                            else -> R.string.extra_plugin_reading
                        }),12,C.sub)
                        LinearProgressIndicator(Modifier.fillMaxWidth())
                    }
                    if(problem!=null) Label(problem,12,C.warn)
                    if(action==null && (problem!=null || state?.canUpdate==true)) {
                        Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                            verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.End) {
                            TextButton(onClick={act(host,PluginStep.Check)}) {Text(tr(R.string.extra_plugin_checkshort))}
                            if(state?.pending==true) TextButton(onClick={act(host,PluginStep.Defer)}) {Text(tr(R.string.extra_updates_later))}
                            if(state?.available==true) Button(onClick={confirmation=listOf(state)}) {Text(tr(R.string.extra_plugin_applyshort))}
                        }
                    }
                }
            }
        }
    }
    if(confirmation.isNotEmpty()) {
        val n=confirmation.size
        Confirm(tr(if(n>1) R.string.extra_updates_updatealltitle else R.string.extra_plugin_confirmtitle),
            if(n>1) tr(R.string.extra_updates_updateallbody).replace("{count}",n.toString())
            else tr(R.string.extra_plugin_confirmmessage).replace("{name}",p.hostName(confirmation.first().host)),
            tr(R.string.extra_plugin_confirmaction),{confirmation=emptyList()}) {
            val selected=confirmation
            confirmation=emptyList()
            for(state in selected) if(states[state.host]==state && state.available) act(state.host,PluginStep.Install)
        }
    }
}
