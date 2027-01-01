package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*

@Composable
internal fun RowScope.LinkSummary(host: Device, tools: () -> Unit) {
    val p=P
    val tr=LocalWords.current
    val c=C
    val state=p.links[host.id] ?: LinkStatus(LinkPhase.Connecting)
    val indicators=state.indicator
    val mode=tr(when(state.phase) {
        LinkPhase.Ready -> if (state.viaRelay) R.string.pilot_link_relay_mode else R.string.pilot_link_lan
        LinkPhase.ReadOnly -> R.string.pilot_link_read
        LinkPhase.Network -> R.string.pilot_link_net
        LinkPhase.Revoked -> R.string.pilot_link_pair
        LinkPhase.Recovering -> R.string.pilot_link_recover
        LinkPhase.Offline -> R.string.pilot_link_down
        LinkPhase.Connecting -> R.string.pilot_link_connecting
    })
    val name=p.options.text("brandName").ifBlank {"Pilot"}
    fun stateName(value: Boolean?)=tr(when(value) {
        true -> R.string.pilot_link_online
        false -> R.string.ui_devices_state_offline
        null -> R.string.pilot_link_unknown
    })
    val relay=tr(R.string.pilot_link_relay)
    val pc=tr(R.string.pilot_link_computer)
    val summary=listOf(name,mode,relay+stateName(indicators.relay),pc+stateName(indicators.computer)).joinToString("，")
    Column(Modifier.weight(1f).semantics(mergeDescendants=true) { contentDescription=summary }
        .combinedClickable(onClick={ p.target=host.id;p.show(Route.Network) },onLongClick=tools,role=Role.Button)
        .padding(start=9.dp,top=3.dp,bottom=3.dp),verticalArrangement=Arrangement.spacedBy(6.dp)) {
        Row(verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(8.dp)) {
            if(p.options.text("brandLogo").isNotBlank()) BrandMark(20)
            Label(name,17,c.text,FontWeight.SemiBold,Modifier.widthIn(max=86.dp),lines=1,height=21)
            Label(mode,11.5,if(c.dark) Color(0xff81c3ff) else Color(0xff075fb8),FontWeight.Medium,
                Modifier.background(if(c.dark) Color(0xff253f5c) else Color(0xffddecfd),RoundedCornerShape(5.dp))
                    .padding(horizontal=6.dp,vertical=2.dp),lines=1,height=15)
        }
        Row(horizontalArrangement=Arrangement.spacedBy(12.dp)) {
            Indicator(relay,indicators.relay)
            Indicator(pc,indicators.computer)
        }
    }
}

@Composable
private fun Indicator(name: String, online: Boolean?) {
    val c=C
    val tint=when(online) {
        true -> if(c.dark) Color(0xff43df83) else Color(0xff14ab62)
        false -> if(c.dark) Color(0xffff857c) else Color(0xffc63733)
        null -> c.muted
    }
    Row(verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(4.dp)) {
        if(online==true) Box(Modifier.padding(horizontal=1.dp).size(7.dp).background(tint,CircleShape))
        else Box(Modifier.size(9.dp).border(1.4.dp,tint,CircleShape),contentAlignment=Alignment.Center) {
            if(online==false) Box(Modifier.size(4.5.dp,1.3.dp).background(tint))
        }
        Label(name,12.5,if(online==true) c.sub else tint,FontWeight.Medium,lines=1,height=16)
    }
}

@Composable
internal fun WorkspaceHeader(host: Device,codex: Boolean,collapsed: Boolean,onToggle:()->Unit) {
    val p=P
    val tr=LocalWords.current
    Row(Modifier.fillMaxWidth().heightIn(min=42.dp).padding(start=4.dp),verticalAlignment=Alignment.CenterVertically) {
        Row(Modifier.weight(1f).heightIn(min=42.dp).flatTap { onToggle() },verticalAlignment=Alignment.CenterVertically,
            horizontalArrangement=Arrangement.spacedBy(6.dp)) {
            Label(tr(R.string.pilot_workspace_heading),14,C.text,FontWeight.SemiBold)
            if (collapsed) Glyph(R.drawable.ic_chevronrightoutline14,14,C.text)
        }
        Action(R.drawable.ic_projectaddoutline16,tr(if (codex) R.string.pilot_workspace_create else R.string.ui_dir_add),16,C.accent,36) {
            p.target=host.id
            p.drawerService=codex
            p.panel=if (codex) Panel.CreateWorkspace else Panel.PickDirectory
        }
    }
}
