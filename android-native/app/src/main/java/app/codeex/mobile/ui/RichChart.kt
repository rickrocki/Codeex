package app.codeex.mobile.ui

import android.graphics.Paint
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.*
import androidx.compose.material3.Slider
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.geometry.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.drawscope.*
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.rich.*
import kotlin.math.*

internal val chartPalette=listOf(Color(0xff4174ee),Color(0xff28b895),Color(0xfff5a340),
    Color(0xff8d63dc),Color(0xffdf6073),Color(0xff31b1d1),Color(0xff7884a4))

internal fun colorHint(value:String, fallback:Color):Color {
    if (value.length !in 3..20) return fallback
    return runCatching { Color(android.graphics.Color.parseColor(if(value.length==4 && value.first()=='#')
        "#"+value.drop(1).map { "$it$it" }.joinToString("") else value)) }.getOrDefault(fallback)
}

@Composable
internal fun NativeChart(props:Json) {
    val tr=LocalWords.current
    val c=C
    val axes=remember(props) { ChartData.parameters(props) }
    val changes=remember(props) { mutableStateMapOf<String,Float>() }
    val params=axes.associate { it.name to (changes[it.name] ?: it.initial) }
    val parsed=remember(props,params) { runCatching { ChartData.read(props,params) }.getOrNull() }
    if (parsed==null) { CodeBox("json",props.toString(2));return }
    val model=parsed
    var active by remember(props) { mutableIntStateOf(-1) }
    val disabled=remember(props) { mutableStateMapOf<Int,Boolean>() }
    val muted=disabled.keys.toSet()
    val labels=if(model.circular) model.samples.mapIndexed { i,it -> it?.name ?: (i+1).toString() }
        else model.series.map { it.name }
    val colors=labels.indices.map { i ->
        val value=if(model.circular) model.samples[i]?.color.orEmpty() else model.series[i].color
        colorHint(value,chartPalette[i%chartPalette.size])
    }
    val description=remember(model) {
        (0 until minOf(20,model.count)).joinToString("，") { i ->
            model.category(i)+" "+model.at(i).joinToString(" ") { it.first+" "+compactNumber(it.second)+model.unit }
        }
    }
    val high=when {
        model.horizontal -> (model.count*34+46).coerceIn(175,440)
        model.kind=="radar" -> 260
        model.circular -> 177
        else -> props.optInt("height",215).coerceIn(140,400)
    }
    Column(Modifier.fillMaxWidth().background(c.card,RoundedCornerShape(13.dp)).padding(12.dp),
        verticalArrangement=Arrangement.spacedBy(10.dp)) {
        if(model.title.isNotBlank()) Label(model.title,15,c.text,FontWeight.SemiBold,lines=3)
        Canvas(Modifier.fillMaxWidth().height(high.dp).semantics { contentDescription=description }
            .pointerInput(model,muted) {
                detectTapGestures { point ->
                    val index=when {
                        model.circular -> {
                            val total=model.samples.mapIndexed { i,s -> if (i in muted) 0.0 else max(0.0,s?.value ?: 0.0) }.sum()
                            val theta=(atan2(point.y-size.height/2f,point.x-size.width/2f)*180/PI+450)%360
                            var acc=0.0
                            if (total<=0) -1 else model.samples.indices.firstOrNull { i ->
                                acc+=if (i in muted) 0.0 else max(0.0,model.samples[i]?.value ?: 0.0)/total*360
                                theta<acc
                            } ?: -1
                        }
                        model.kind=="radar" -> {
                            val theta=(atan2(point.y-size.height/2f,point.x-size.width/2f)*180/PI+450)%360
                            (theta*model.count/360).roundToInt()%model.count
                        }
                        model.horizontal -> ((point.y-10.dp.toPx())/(size.height-40.dp.toPx()).coerceAtLeast(1f)*model.count).toInt()
                        else -> {
                            val progress=(point.x-43.dp.toPx())/(size.width-52.dp.toPx()).coerceAtLeast(1f)
                            (progress*model.count).toInt()
                        }
                    }.coerceIn(0,model.count-1)
                    active=if (index==active) -1 else index
                }
            }) {
            val paint=Paint(Paint.ANTI_ALIAS_FLAG).apply { color=c.sub.toArgb();textSize=10.dp.toPx() }
            when {
                model.circular -> rings(model,colors,muted,active,c,paint,tr(R.string.extra_genui_charttotal))
                model.kind=="radar" && model.count>2 -> radar(model,colors,muted,active,c,paint)
                else -> drawAxes(model,colors,muted,active,c,paint)
            }
        }
        if(active in 0 until model.count) Row(Modifier.fillMaxWidth().background(c.soft,RoundedCornerShape(9.dp))
            .padding(9.dp),verticalAlignment=Alignment.CenterVertically) {
            Label(model.category(active),12,c.sub,modifier=Modifier.weight(1f),lines=2)
            Column(horizontalAlignment=Alignment.End) {
                for ((i,series) in model.series.withIndex()) {
                    val point=series.points.getOrNull(active) ?: continue
                    if (!model.circular && i in muted) continue
                    val value=compactNumber(point.value)+model.unit
                    Label(if(model.circular) value else "${series.name}  $value",13,
                        colors.getOrElse(if(model.circular) active else i) { c.text },FontWeight.SemiBold)
                }
            }
        }
        if(labels.any(String::isNotBlank) && props.opt("legend")!=false)
            Row(Modifier.horizontalScroll(rememberScrollState()),horizontalArrangement=Arrangement.spacedBy(12.dp)) {
                for((i,label) in labels.withIndex()) {
                    if (label.isBlank()) continue
                    val on=i !in muted
                    Row(Modifier.clickable {
                        if(!on) disabled.remove(i)
                        else if(disabled.size<labels.size-1) disabled[i]=true
                        active=-1
                    }.padding(vertical=5.dp),verticalAlignment=Alignment.CenterVertically) {
                        Box(Modifier.size(8.dp).background(if(on) colors[i] else c.divider,CircleShape))
                        Spacer(Modifier.width(5.dp))
                        Label(label,12,if(on) c.sub else c.muted,lines=1)
                    }
                }
            }
        for(param in axes) {
            val value=params.getValue(param.name)
            Row(verticalAlignment=Alignment.CenterVertically) {
                Label(param.label,13,modifier=Modifier.weight(1f))
                Label(compactNumber(value.toDouble()),13,c.accent)
            }
            Slider(value,{ next ->
                val rounded=if(param.step>0) param.range.start+round((next-param.range.start)/param.step)*param.step else next
                changes[param.name]=rounded.coerceIn(param.range)
            },valueRange=param.range)
        }
        props.str("note","caption").takeIf(String::isNotBlank)?.let { Label(it,12,c.sub) }
    }
}

private fun DrawScope.caption(value:String,x:Float,y:Float,paint:Paint,align:Paint.Align=Paint.Align.CENTER,
                              maxWidth:Float=size.width) {
    paint.textAlign=align
    val count=paint.breakText(value,true,maxWidth.coerceAtLeast(0f),null)
    if(count<=0) return
    val text=if(count>=value.length) value else value.take((count-1).coerceAtLeast(0))+"…"
    val metrics=paint.fontMetrics
    drawContext.canvas.nativeCanvas.drawText(text,x,y-(metrics.ascent+metrics.descent)/2,paint)
}

private fun DrawScope.rings(chart:ChartData,colors:List<Color>,muted:Set<Int>,active:Int,c:Colors,paint:Paint,totalName:String) {
    val points=chart.samples
    val total=points.mapIndexed { i,pt->if (i in muted) 0.0 else maxOf(0.0,pt?.value ?: 0.0) }.sum()
    val radius=size.minDimension*.45f
    val donut=chart.kind=="donut"
    if(total<=0) drawCircle(c.soft,radius,center)
    else {
        var start=-90f
        for((i,point) in points.withIndex()) {
            val amount=point?.value ?: continue
            if(i in muted || amount<=0) continue
            val r=radius*(if (i==active) 1.08f else 1f)
            val sweep=(360.0*amount/total).toFloat()
            val gap=if(sweep<359f) minOf(sweep*.1f,1.6f) else 0f
            drawArc(colors[i],start+gap/2,sweep-gap,true,center-Offset(r,r),Size(2*r,2*r))
            start+=sweep
        }
    }
    if (donut) {
        drawCircle(c.card,radius*.64f,center)
        caption(totalName,center.x,center.y-10.dp.toPx(),paint)
        paint.color=c.text.toArgb();paint.textSize=16.dp.toPx();paint.isFakeBoldText=true
        caption(compactNumber(total)+chart.unit,center.x,center.y+9.dp.toPx(),paint,maxWidth=radius*1.1f)
    }
}

private fun DrawScope.radar(chart:ChartData,colors:List<Color>,muted:Set<Int>,active:Int,c:Colors,paint:Paint) {
    val count=chart.count.coerceAtMost(100)
    val radius=size.minDimension*.36f
    fun position(i:Int,f:Float):Offset {
        val a=i*2*PI/count
        return center+Offset(sin(a).toFloat(),-cos(a).toFloat())*radius*f
    }
    fun outline(value:(Int)->Float):Path=Path().apply {
        for (i in 0 until count) {
            val p=position(i,value(i))
            if(i==0) moveTo(p.x,p.y) else lineTo(p.x,p.y)
        }
        close()
    }
    for(i in 1..4) drawPath(outline { i*.25f },c.divider,style=Stroke(.6.dp.toPx()))
    for(i in 0 until count) {
        drawLine(if(i==active)c.accent else c.divider,center,position(i,1f),.6.dp.toPx())
        val p=position(i,1.19f)
        if(count<=16) caption(chart.category(i),p.x,p.y,paint,maxWidth=size.width*.18f)
    }
    for((index,series) in chart.series.withIndex()) {
        if(index in muted) continue
        val path=outline { i -> (((series.points.getOrNull(i)?.value ?: 0.0)-chart.lower)/(chart.upper-chart.lower)).toFloat().coerceIn(0f,1f) }
        drawPath(path,colors[index].copy(alpha=.12f));drawPath(path,colors[index],style=Stroke(1.7.dp.toPx()))
    }
}

private fun DrawScope.drawAxes(chart:ChartData,colors:List<Color>,muted:Set<Int>,active:Int,c:Colors,paint:Paint) {
    val horizontal=chart.horizontal
    val left=(if(horizontal) 63.dp else 43.dp).toPx().coerceAtMost(size.width*.36f)
    val top=10.dp.toPx()
    val width=(size.width-left-(if(horizontal) 18.dp else 9.dp).toPx()).coerceAtLeast(1f)
    val height=(size.height-top-30.dp.toPx()).coerceAtLeast(1f)
    val bottom=top+height
    val band=(if(horizontal) height else width)/chart.count
    val maxWidth=(if(horizontal) height else width)
    val group=chart.series.withIndex().filter { it.index !in muted && it.value.kind=="bar" }
    val xValues=chart.series.flatMap { data->data.points.mapNotNull { it?.x } }
    val xMin=xValues.minOrNull() ?: 0.0
    val xMax=xValues.maxOrNull() ?: 0.0
    fun offset(index:Int,actual:Double?=null):Float {
        val dist=if(actual==null || xMax<=xMin) (index+.5f)*band
            else (((actual-xMin)/(xMax-xMin)).toFloat()*(maxWidth-band)+band*.5f)
        return if(horizontal) top+dist else left+dist
    }
    fun position(at:Float,value:Double):Offset {
        val t=((value-chart.lower)/(chart.upper-chart.lower)).coerceIn(0.0,1.0).toFloat()
        return if (horizontal) Offset(left+t*width,at) else Offset(at,bottom-t*height)
    }
    for (tick in chart.ticks) {
        val pct=((tick-chart.lower)/(chart.upper-chart.lower)).toFloat()
        val text=compactNumber(tick)
        if(horizontal) {
            val x=left+width*pct
            drawLine(c.divider,Offset(x,top),Offset(x,bottom),.6.dp.toPx())
            caption(text,x,bottom+15.dp.toPx(),paint,maxWidth=width/4)
        } else {
            val y=bottom-height*pct
            drawLine(c.divider,Offset(left,y),Offset(left+width,y),.6.dp.toPx())
            caption(text,left-5.dp.toPx(),y,paint,Paint.Align.RIGHT,left-6.dp.toPx())
        }
    }
    if (chart.lower<0 && chart.upper>0) {
        val at=if(horizontal) top else left
        drawLine(c.muted.copy(alpha=.65f),position(at,0.0),position(at+maxWidth,0.0),1.dp.toPx())
    }
    val stride=ceil((if(horizontal) 15.dp else 39.dp).toPx()/band).toInt().coerceAtLeast(1)
    for(i in 0 until chart.count step stride) {
        val label=chart.category(i)
        if(horizontal) caption(label,left-7.dp.toPx(),offset(i),paint,Paint.Align.RIGHT,left-9.dp.toPx())
        else caption(label,offset(i),bottom+16.dp.toPx(),paint,maxWidth=band*stride*.98f)
    }
    val upper=DoubleArray(chart.count)
    val lower=DoubleArray(chart.count)
    for((barIndex,groupEntry) in group.withIndex()) {
        val series=groupEntry.value
        val layers=if(chart.stacked) 1 else group.size
        val thickness=(band*.68f/layers).coerceAtMost(34.dp.toPx())
        for((i,d) in series.points.withIndex()) {
            if(d==null) continue
            val at=offset(i)+if(chart.stacked) 0f else (barIndex-(layers-1)/2f)*thickness
            val sums=if(d.value>=0) upper else lower
            val start=if(chart.stacked) sums[i] else 0.0
            val end=start+d.value
            sums[i]=end
            val p1=position(at,start)
            val p2=position(at,end)
            val tint=colorHint(d.color,colors[groupEntry.index])
            val ink=if(active<0 || i==active) tint else tint.copy(alpha=.43f)
            if(d.value!=0.0) drawLine(ink,p1,p2,(thickness*.88f).coerceAtLeast(1f),StrokeCap.Butt)
        }
    }
    for ((index,series) in chart.series.withIndex()) {
        if(index in muted || series.kind=="bar") continue
        val tint=colors[index]
        val values=series.points.mapIndexed { i,d-> d?.let { position(offset(i,it.x),it.value) } }
        if(series.kind!="scatter") {
            var start=0
            while(start<values.size) {
                if(values[start]==null) {start++;continue}
                var end=start+1
                while(end<values.size && values[end]!=null) end++
                val path=Path().apply {
                    val first=values[start]!!
                    moveTo(first.x,first.y)
                    for(i in start+1 until end) {val pt=values[i]!!;lineTo(pt.x,pt.y)}
                }
                if(series.kind=="area") {
                    val baseline=position(0f,0.0)
                    val fill=Path().apply {
                        addPath(path)
                        val last=values[end-1]!!
                        val first=values[start]!!
                        if(horizontal) { lineTo(baseline.x,last.y);lineTo(baseline.x,first.y) }
                        else { lineTo(last.x,baseline.y);lineTo(first.x,baseline.y) }
                        close()
                    }
                    drawPath(fill,Brush.verticalGradient(listOf(tint.copy(alpha=.25f),tint.copy(alpha=.03f))))
                }
                drawPath(path,tint,style=Stroke(2.dp.toPx(),cap=StrokeCap.Round,join=StrokeJoin.Round))
                start=end
            }
        }
        for ((i,point) in values.withIndex()) if(point!=null && (series.kind=="scatter" || i==active || values.size<24)) {
            if(i==active) drawCircle(tint.copy(alpha=.23f),8.dp.toPx(),point)
            drawCircle(tint,if(i==active) 4.dp.toPx() else 2.6.dp.toPx(),point)
        }
    }
}
