package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.text.DateFormat
import java.util.Date
import kotlin.math.*

private fun Long.quantity()="%,d".format(this)
private fun Long.compact()=when {
    this>=1000000000 -> "%.2fB".format(this/1000000000.0)
    this>=1000000 -> "%.2fM".format(this/1000000.0)
    this>=10000 -> "%.1fK".format(this/1000.0)
    else->quantity()
}
private fun String.count(n:Number)=replace("{count}",n.toString())
private fun String.tokens(n:Long)=replace("{tokens}",n.compact())
private val rangeLabels=listOf(R.string.extra_stats_range_today,R.string.extra_stats_range_yesterday,
    R.string.extra_stats_range_3d,R.string.extra_stats_range_7d,R.string.extra_stats_range_30d,R.string.extra_stats_range_all)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun Statistics() {
    val p=P
    val tr=LocalWords.current
    val devices=p.devices.map {it.id}.filter {p.enabled(it)}
    var span by remember {mutableStateOf("today")}
    var requested by remember {mutableStateOf(span)}
    var revision by remember {mutableIntStateOf(0)}
    var source by remember(devices) {mutableStateOf<UsageSnapshot?>(null)}
    var loading by remember {mutableStateOf(true)}
    var limit by remember(span) {mutableIntStateOf(20)}
    val list=rememberLazyListState()
    fun refresh() {if(!loading) {requested=span;revision++}}
    LaunchedEffect(span) { list.scrollToItem(0) }
    LaunchedEffect(devices,requested,revision,p.foreground) {
        if(!p.foreground) return@LaunchedEffect
        loading=true
        try {
            val clients=devices.mapNotNull {runCatching {p.client(it)}.getOrNull()}
            source=loadUsage(clients,requested,revision>0)
        } finally {loading=false}
    }
    val report=source?.reports?.get(span)
    val missing=source?.missing?.get(span)?:0
    Column(Modifier.fillMaxSize().background(C.background).pilotInsets(),horizontalAlignment=Alignment.CenterHorizontally) {
        Top(tr(R.string.extra_stats_title),trailing={
            Action(R.drawable.ic_reloadoutline16,tr(R.string.ui_common_refresh),17,C.accent,36) {refresh()}
        })
        Row(Modifier.padding(top=10.dp,bottom=2.dp).padding(horizontal=14.dp).widthIn(max=360.dp)
            .fillMaxWidth().background(C.card,CircleShape).padding(3.dp).horizontalScroll(rememberScrollState()),
            verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.SpaceEvenly) {
            for((index,id) in usageWindows.withIndex()) {
                val current=span==id
                Label(tr(rangeLabels[index]),12,if(current) C.card else C.sub,FontWeight.SemiBold,
                    Modifier.clip(CircleShape).background(if(current) C.text else Color.Transparent).clickable {
                        span=id
                        if(!loading && source?.reports?.containsKey(id)!=true) requested=id
                    }.padding(horizontal=8.dp,vertical=6.dp),height=16)
            }
        }
        PullToRefreshBox(isRefreshing=loading && source!=null,onRefresh=::refresh,
            modifier=Modifier.weight(1f).widthIn(max=1024.dp).fillMaxWidth()) {
            if(report==null) {
                Column(Modifier.align(Alignment.Center).padding(16.dp),horizontalAlignment=Alignment.CenterHorizontally) {
                    if(loading) CircularProgressIndicator()
                    else {
                        Label(tr(if(devices.isEmpty()) R.string.extra_stats_error_nodevice else R.string.extra_stats_error_title),16)
                        if(devices.isNotEmpty()) {
                            Label(tr(R.string.extra_stats_error_unavailable),13,C.sub,modifier=Modifier.padding(vertical=9.dp))
                            TextButton(onClick=::refresh) {Text(tr(R.string.ui_common_retry))}
                        }
                    }
                }
            } else LazyColumn(Modifier.fillMaxSize(),state=list,contentPadding=PaddingValues(start=14.dp,top=12.dp,end=14.dp,bottom=28.dp),
                verticalArrangement=Arrangement.spacedBy(10.dp)) {
                if(missing>0) item {Label(tr(R.string.extra_stats_error_partial).count(missing),12,C.warn)}
                item {UsageSummary(report)}
                if(report.models.isNotEmpty()) item {ModelUsage(report)}
                item {
                    if(pilotWindowWidth()>=600) Row(horizontalArrangement=Arrangement.spacedBy(10.dp)) {
                        Box(Modifier.weight(1f)) {DailyUsage(report)}
                        Box(Modifier.weight(1f)) {UsageHeat(report)}
                    } else Column(verticalArrangement=Arrangement.spacedBy(10.dp)) {
                        DailyUsage(report)
                        UsageHeat(report)
                    }
                }
                item {
                    CardBox(radius=12) {
                        Row(Modifier.fillMaxWidth().padding(12.dp),verticalAlignment=Alignment.CenterVertically) {
                            Label(tr(R.string.extra_stats_sessions_title),15,weight=FontWeight.SemiBold,modifier=Modifier.weight(1f))
                            Label(tr(R.string.extra_stats_sessions_count).count(report.sessions.size),12,C.sub)
                        }
                        if(report.sessions.isEmpty()) Label(tr(R.string.extra_stats_sessions_empty),13,C.sub,modifier=Modifier.padding(12.dp))
                        if(report.untracked>0) Label(tr(R.string.extra_stats_sessions_untrackednote).tokens(report.untracked),12,C.sub,
                            modifier=Modifier.padding(start=12.dp,end=12.dp,bottom=12.dp))
                    }
                }
                items(report.sessions.take(limit),key={it.key.storage}) {session->
                    val title=session.title.ifBlank {tr(R.string.extra_stats_sessions_untitled)}
                    CardBox(Modifier.clickable(enabled=!session.gone) {p.open(session.key,title)},12) {
                        Column(Modifier.padding(12.dp),verticalArrangement=Arrangement.spacedBy(4.dp)) {
                            Row(verticalAlignment=Alignment.CenterVertically) {
                                Label(title,14,if(session.gone) C.muted else C.text,FontWeight.SemiBold,Modifier.weight(1f),1)
                                Label(session.billed.compact()+" token",12,C.sub)
                            }
                            if(session.lastText.isNotBlank()) Label(session.lastText,12,C.sub,lines=2)
                            Row(verticalAlignment=Alignment.CenterVertically) {
                                Label(listOfNotNull(if(devices.size>1)p.hostName(session.key.device) else null,
                                    session.project.ifBlank {tr(R.string.extra_stats_sessions_ungrouped)},
                                    if(session.gone)tr(R.string.extra_stats_sessions_gonebadge) else null).joinToString(" · "),
                                    11,C.muted,modifier=Modifier.weight(1f),lines=1)
                                Label(shortTime(session.lastAt),11,C.muted)
                            }
                        }
                    }
                }
                if(limit<report.sessions.size) item {
                    OutlinedButton(onClick={limit+=20},modifier=Modifier.fillMaxWidth()) {
                        Text(tr(R.string.extra_stats_sessions_loadmore).count(report.sessions.size-limit))
                    }
                }
            }
        }
    }
}

@Composable
internal fun UsageSummary(report:UsageReport) {
    val tr=LocalWords.current
    val kpi=report.kpi
    val seconds=report.activeMs/1000
    val span=when {
        seconds>=86400 -> tr(R.string.extra_stats_span_dayshours).replace("{days}",(seconds/86400).toString()).replace("{hours}",(seconds/3600%24).toString())
        seconds>=3600 -> tr(R.string.extra_stats_span_hoursminutes).replace("{hours}",(seconds/3600).toString()).replace("{minutes}",(seconds/60%60).toString())
        seconds>=60 -> tr(R.string.extra_stats_span_minutes).count(seconds/60)
        else -> tr(R.string.extra_stats_span_seconds).count(seconds)
    }
    val numbers=listOf(
        Triple(tr(R.string.extra_stats_kpi_sessions),report.sessionCount.quantity(),""),
        Triple(tr(R.string.extra_stats_kpi_billed),kpi.total.compact(),tr(R.string.extra_stats_kpi_billedsub).tokens(kpi.read)),
        Triple(tr(R.string.extra_stats_kpi_turns),kpi.turns.quantity(),tr(R.string.extra_stats_kpi_stepssub).count(kpi.requests)),
        Triple(tr(R.string.extra_stats_kpi_hit),kpi.hitPercent?.let {"$it%"}?:"—",tr(R.string.extra_stats_kpi_hitsub)),
        Triple(tr(R.string.extra_stats_kpi_active),span,tr(R.string.extra_stats_kpi_outputsub).tokens(kpi.output)),
        Triple(tr(R.string.extra_stats_kpi_days),tr(R.string.extra_stats_kpi_dayssub).count(report.activeDays),tr(R.string.extra_stats_kpi_dayssubhint))
    )
    val width=pilotWindowWidth()
    val columns=when {width>=900 ->6; width>=400 ->3;else ->2}
    CardBox(radius=12) {
        Column(Modifier.fillMaxWidth().padding(12.dp),verticalArrangement=Arrangement.spacedBy(13.dp)) {
            for(row in numbers.chunked(columns)) Row(horizontalArrangement=Arrangement.spacedBy(9.dp)) {
                for((title,value,detail) in row) Column(Modifier.weight(1f).padding(horizontal=4.dp,vertical=5.dp),
                    horizontalAlignment=Alignment.CenterHorizontally) {
                    Label(title,10.5,C.sub,lines=1,align=TextAlign.Center)
                    Label(value,19,weight=FontWeight.Bold,lines=1,align=TextAlign.Center)
                    Label(detail,9.5,C.muted,lines=1,align=TextAlign.Center)
                }
            }
            report.composition?.let {snapshot->
                Line()
                val parts=listOf(Triple(snapshot.system,tr(R.string.extra_stats_composition_system),C.blue),
                    Triple(snapshot.tools,tr(R.string.extra_stats_composition_tools),Color(0xff975ade)),
                    Triple(snapshot.messages,tr(R.string.extra_stats_composition_messages),C.success))
                Label(tr(R.string.extra_stats_composition_title),15,weight=FontWeight.SemiBold)
                Row(verticalAlignment=Alignment.CenterVertically, horizontalArrangement=Arrangement.spacedBy(16.dp)) {
                    Box(Modifier.size(90.dp),contentAlignment=Alignment.Center) {
                        Canvas(Modifier.size(78.dp)) {
                            var start=-90f
                            for((n,_,color) in parts) {
                                val angle=(360.0*n/snapshot.total).toFloat()
                                drawArc(color,start,angle,false,style=Stroke(width=9.dp.toPx()))
                                start+=angle
                            }
                        }
                        Label(snapshot.total.compact(),12,weight=FontWeight.SemiBold)
                    }
                    Column(Modifier.weight(1f),verticalArrangement=Arrangement.spacedBy(6.dp)) {
                        for((n,label,color) in parts) Row(verticalAlignment=Alignment.CenterVertically) {
                            Box(Modifier.size(8.dp).background(color,CircleShape))
                            Label(label,12,C.sub,modifier=Modifier.weight(1f).padding(horizontal=6.dp),lines=1)
                            Label(n.quantity(),12)
                        }
                    }
                }
                if(snapshot.time>0) {
                    val title=report.sessions.firstOrNull {it.key==snapshot.key}?.title.orEmpty()
                    Label(tr(if(title.isBlank()) R.string.extra_stats_composition_observed else R.string.extra_stats_composition_observedfrom)
                        .replace("{time}",DateFormat.getDateTimeInstance(DateFormat.SHORT,DateFormat.SHORT).format(Date(snapshot.time)))
                        .replace("{title}",title),11,C.sub,lines=2)
                }
            }
        }
    }
}

@Composable
internal fun ModelUsage(report:UsageReport) {
    val tr=LocalWords.current
    val max=report.models.maxOf {it.usage.total}.coerceAtLeast(1)
    CardBox(radius=12) {
        Column(Modifier.padding(12.dp),verticalArrangement=Arrangement.spacedBy(10.dp)) {
            Label(tr(R.string.extra_stats_models_title),15,weight=FontWeight.SemiBold)
            for(model in report.models) {
                val use=model.usage
                Row(verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(9.dp)) {
                    Box(Modifier.size(28.dp).background(C.surface,CircleShape),contentAlignment=Alignment.Center) {
                        val source=report.vendors[model.vendor]
                        val icon by produceState<android.graphics.Bitmap?>(null,source) {
                            value=if(source.isNullOrBlank()) null else withContext(Dispatchers.Default) {
                                app.codeex.mobile.files.vectorBitmap(source,100)
                            }
                        }
                        val bitmap=icon
                        if(bitmap!=null) Image(bitmap.asImageBitmap(),model.vendor,Modifier.size(22.dp))
                        else Label(model.label.take(1).uppercase(),15,C.accent,FontWeight.Bold)
                    }
                    Column(Modifier.weight(1f)) {
                        Label(model.label,14,weight=FontWeight.Medium,lines=1)
                        if(model.providerName.isNotBlank()) Label(model.providerName,11,C.muted,lines=1)
                    }
                    Label(use.total.compact(),14,weight=FontWeight.SemiBold)
                }
                LinearProgressIndicator(progress={use.total.toFloat()/max},modifier=Modifier.fillMaxWidth().height(4.dp))
                Label(listOf(tr(R.string.extra_stats_models_input).tokens(use.input),tr(R.string.extra_stats_models_cache).tokens(use.read),
                    tr(R.string.extra_stats_models_cachewrite).tokens(use.write),tr(R.string.extra_stats_models_output).tokens(use.output),
                    tr(R.string.extra_stats_models_requests).count(use.requests)).joinToString(" · "),11,C.sub)
            }
        }
    }
}

@Composable
internal fun DailyUsage(report:UsageReport) {
    val tr=LocalWords.current
    val days=remember(report) {report.days.takeLast(30)}
    val peak=days.maxOfOrNull {it.usage.total} ?: 0L
    val colors=listOf(C.blue,Color(0xff9675e0),C.success)
    val labels=listOf(R.string.extra_stats_chart_input,R.string.extra_stats_chart_cache,R.string.extra_stats_chart_output).map {tr(it)}
    val grid=C.divider
    var point by remember(days) {mutableIntStateOf(-1)}
    CardBox(radius=12) {
        Column(Modifier.padding(12.dp),verticalArrangement=Arrangement.spacedBy(8.dp)) {
            Label(tr(R.string.extra_stats_chart_daily),15,weight=FontWeight.SemiBold)
            if(peak==0L) {
                Label(tr(R.string.extra_stats_chart_nousage),12,C.muted,modifier=Modifier.padding(vertical=12.dp))
                return@Column
            }
            Row(horizontalArrangement=Arrangement.spacedBy(12.dp)) {
                for((i,key) in labels.withIndex()) Row(verticalAlignment=Alignment.CenterVertically) {
                    Box(Modifier.size(8.dp).background(colors[i],CircleShape))
                    Label(key,11,C.sub,modifier=Modifier.padding(start=5.dp))
                }
            }
            val summary=remember(days) {days.joinToString("\n") {it.day+"  "+it.usage.total.quantity()}}
            Canvas(Modifier.fillMaxWidth().height(112.dp).semantics {contentDescription=summary}
                .pointerInput(days) { detectTapGestures {pos->
                    point=(pos.x/size.width*days.size).toInt().coerceIn(0,days.lastIndex)
                } }) {
                val cell=size.width/days.size
                val width=min(cell*.7f,24.dp.toPx())
                for(i in 0..4) drawLine(grid,Offset(0f,size.height*i/4),Offset(size.width,size.height*i/4))
                days.forEachIndexed {i,day->
                    val usage=day.usage
                    var bottom=size.height
                    val portions=listOf(usage.input+usage.write,usage.read,usage.output)
                    if(i==point) drawRect(grid.copy(alpha=.35f),Offset(cell*i,0f),Size(cell,size.height))
                    for((slot,n) in portions.withIndex()) {
                        val h=size.height*(n.toDouble()/peak).toFloat()
                        bottom-=h
                        drawRect(colors[slot],Offset((i+.5f)*cell-width/2,bottom),Size(width,h))
                    }
                }
            }
            Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.SpaceBetween) {
                val visible=if(days.size<=6) days.indices.toList() else List(5) {i->days.lastIndex*i/4}
                for(i in visible) Label(days[i].day.takeLast(5),10,if(i==point) C.blue else C.muted)
            }
            days.getOrNull(point)?.let {day->
                Label(day.day+" · "+day.usage.total.quantity()+" token · "+tr(R.string.extra_stats_models_requests).count(day.usage.requests),12,C.sub)
            }
            if(report.days.size>30) Label(tr(R.string.extra_stats_chart_window30),11,C.muted)
        }
    }
}

@Composable
internal fun UsageHeat(report:UsageReport) {
    val tr=LocalWords.current
    val all=remember(report.heat) {report.heat.entries.toList().sortedBy {it.key}.takeLast(364)}
    val colors=listOf(C.soft,Color(0xffc5eacb),Color(0xff7fd99c),Color(0xff41b473),Color(0xff208752))
    CardBox(radius=12) {
        BoxWithConstraints(Modifier.fillMaxWidth().padding(12.dp)) {
            val weeks=minOf(((maxWidth.value-25)/17).toInt().coerceIn(8,52),(all.size+6)/7)
            val days=all.takeLast(weeks*7)
            var current by remember(days) {mutableIntStateOf(-1)}
            val peak=days.maxOfOrNull {it.value}?:0L
            val total=days.sumOf {it.value}
            Column(verticalArrangement=Arrangement.spacedBy(8.dp)) {
                Label(tr(R.string.extra_stats_heat_title).count(weeks),15,weight=FontWeight.SemiBold)
                if(peak==0L) {
                    Label(tr(R.string.extra_stats_heat_noactivity),12,C.muted,modifier=Modifier.padding(vertical=10.dp))
                    return@Column
                }
                val inset=weeks*7-days.size
                val description=tr(R.string.extra_stats_heat_total).count(weeks).tokens(total)
                val active=C.accent
                Canvas(Modifier.fillMaxWidth().height(105.dp).semantics {contentDescription=description}
                    .pointerInput(days) {detectTapGestures {pos->
                        val col=(pos.x/size.width*weeks).toInt()
                        val row=(pos.y/size.height*7).toInt()
                        current=(col*7+row-inset).coerceIn(0,days.lastIndex)
                    }}) {
                    val w=size.width/weeks
                    val h=size.height/7
                    val edge=min(w,h)-2.dp.toPx()
                    for((i,day) in days.withIndex()) {
                        val level=if(day.value==0L) 0 else (sqrt(day.value.toDouble()/peak)*4).roundToInt().coerceIn(1,4)
                        val origin=Offset(((i+inset)/7)*w+(w-edge)/2,((i+inset)%7)*h+(h-edge)/2)
                        val corner=CornerRadius(3.dp.toPx())
                        drawRoundRect(colors[level],origin,Size(edge,edge),corner)
                        if(i==current) drawRoundRect(active,origin,Size(edge,edge),corner,style=Stroke(1.6.dp.toPx()))
                    }
                }
                Row(verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(3.dp)) {
                    val chosen=days.getOrNull(current)
                    Label(if(chosen==null)description else chosen.key+" · "+chosen.value.quantity()+" token",11,C.sub,modifier=Modifier.weight(1f))
                    Label(tr(R.string.extra_stats_heat_less),10,C.sub)
                    colors.forEach {color->Box(Modifier.size(10.dp).background(color,RoundedCornerShape(2.dp)))}
                    Label(tr(R.string.extra_stats_heat_more),10,C.sub)
                }
            }
        }
    }
}
