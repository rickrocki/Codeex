package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.drawscope.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import app.codeex.mobile.core.*
import app.codeex.mobile.rich.*
import kotlin.math.*

@Composable
internal fun NativeDiagram(data:Json,type:String) {
    val model=remember(data) {runCatching { Diagram.read(data) }.getOrNull()}
    if (model==null) { CodeBox(type,data.str("source","code","mermaid",fallback=data.toString(2)));return }
    if (model.pie!=null) { NativeChart(model.pie);return }
    val lines=remember(model) { if(model.sequence) listOf(model.nodes) else model.levels() }
    val landscape=model.direction=="LR" || model.direction=="RL"
    val crossCount=lines.maxOf { it.size }
    val across=if(landscape) lines.size else crossCount
    val down=if(landscape) crossCount else lines.size
    val nodeWidth=if(model.sequence) 100f else 108f
    val nodeHeight=if(model.sequence) 36f else 46f
    val gapX=if(landscape || model.sequence) 58f else 18f
    val gapY=if(landscape) 16f else 48f
    val neededWidth=across*(nodeWidth+gapX)-gapX+12
    val height=if(model.sequence) nodeHeight+model.edges.size*58f+25f else down*(nodeHeight+gapY)-gapY+20f
    val c=C
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(c.card).padding(10.dp)) {
        if(model.title.isNotBlank()) Label(model.title,15,weight=FontWeight.SemiBold)
        BoxWithConstraints(Modifier.fillMaxWidth()) {
            val width=maxOf(neededWidth,maxWidth.value)
            val centers=remember(model,width) {
                buildMap<String,Offset> {
                    for((level,group) in lines.withIndex()) for ((column,node) in group.withIndex()) {
                        val middle=column-(group.size-1)/2f
                        val x=width/2+if (landscape) (level-(lines.size-1)/2f)*(nodeWidth+gapX) else middle*(nodeWidth+gapX)
                        val y=if(landscape) height/2+middle*(nodeHeight+gapY) else 10+nodeHeight/2+level*(nodeHeight+gapY)
                        put(node.id,Offset(x,y))
                    }
                }
            }
            Column(Modifier.heightIn(max=480.dp).horizontalScroll(rememberScrollState()).verticalScroll(rememberScrollState())) {
                Box(Modifier.size(width.dp,height.dp)) {
                    Canvas(Modifier.matchParentSize()) {
                        val ink=c.sub.copy(alpha=.8f)
                        val dotted=PathEffect.dashPathEffect(floatArrayOf(5.dp.toPx(),4.dp.toPx()))
                        if(model.sequence) for (pt in centers.values) {
                            drawLine(ink,Offset(pt.x,pt.y+nodeHeight/2)*density,Offset(pt.x,height-6)*density,
                                .9.dp.toPx(),pathEffect=dotted)
                        }
                        for ((i,edge) in model.edges.withIndex()) {
                            val from=centers.getValue(edge.from)
                            val to=centers.getValue(edge.to)
                            if(edge.from==edge.to) continue
                            val start:Offset
                            val end:Offset
                            if(model.sequence) {
                                val y=nodeHeight+i*58f+51
                                start=Offset(from.x,y)
                                end=Offset(to.x,y)
                            } else if(landscape && from.x!=to.x || from.y==to.y) {
                                val dx=if(to.x>from.x) nodeWidth/2 else -nodeWidth/2
                                start=Offset(from.x+dx,from.y)
                                end=Offset(to.x-dx,to.y)
                            } else {
                                val dy=if(to.y>from.y) nodeHeight/2 else -nodeHeight/2
                                start=Offset(from.x,from.y+dy)
                                end=Offset(to.x,to.y-dy)
                            }
                            val a=start*density;val b=end*density
                            drawLine(ink,a,b,1.35.dp.toPx(),pathEffect=if(edge.dotted) dotted else null)
                            if(edge.arrow) {
                                val distance=(b-a).getDistance().coerceAtLeast(1f)
                                val delta=(b-a)/distance
                                val tip=b-delta*7.dp.toPx()
                                val side=Offset(-delta.y,delta.x)*3.4.dp.toPx()
                                drawPath(Path().apply {
                                    moveTo(b.x,b.y);lineTo(tip.x+side.x,tip.y+side.y)
                                    lineTo(tip.x-side.x,tip.y-side.y);close()
                                },ink)
                            }
                        }
                    }
                    for (node in model.nodes) {
                        val pt=centers.getValue(node.id)
                        val diamond=node.kind=="diamond"
                        val round=node.kind in listOf("round","circle","pill")
                        val radius=if (round) 32.dp else 10.dp
                        val shape=RoundedCornerShape(radius)
                        val pos=Modifier.offset((pt.x-nodeWidth/2).dp,(pt.y-nodeHeight/2).dp).size(nodeWidth.dp,nodeHeight.dp)
                        Box(if(!diamond) pos.background(c.surface,shape).border(1.dp,c.accent.copy(alpha=.5f),shape) else pos,
                            contentAlignment=Alignment.Center) {
                            if(diamond) Canvas(Modifier.matchParentSize()) {
                                val rhombus=Path().apply {
                                    moveTo(size.width/2,0f);lineTo(size.width,size.height/2)
                                    lineTo(size.width/2,size.height);lineTo(0f,size.height/2);close()
                                }
                                drawPath(rhombus,c.surface)
                                drawPath(rhombus,c.accent,style=Stroke(1.dp.toPx()))
                            }
                            Column(horizontalAlignment=Alignment.CenterHorizontally) {
                                Label(node.text,12,if(diamond) c.accent else c.text,FontWeight.Medium,
                                    Modifier.padding(horizontal=if(diamond) 14.dp else 6.dp),lines=if(node.detail.isNotBlank()) 1 else 2,
                                    align=TextAlign.Center)
                                if (node.detail.isNotEmpty()) Label(node.detail,10,c.muted,lines=1)
                            }
                        }
                    }
                    for ((index,edge) in model.edges.withIndex()) {
                        if(edge.name.isBlank()) continue
                        val from=centers.getValue(edge.from)
                        val to=centers.getValue(edge.to)
                        val center=(from+to)*.5f
                        val y=if(model.sequence) nodeHeight+index*58f+29 else center.y
                        val w=if(model.sequence) minOf(145f,width-8) else if(landscape) 48f else 65f
                        val x=(center.x-w/2).coerceIn(0f,width-w)
                        Box(Modifier.offset(x.dp,(y-14).dp).size(w.dp,28.dp),contentAlignment=Alignment.Center) {
                            Label(edge.name,11,if (model.sequence) c.text else c.muted,
                                modifier=Modifier.background(if(edge.from==edge.to) c.soft else c.card,RoundedCornerShape(3.dp))
                                    .padding(horizontal=3.dp),lines=2,align=TextAlign.Center)
                        }
                    }
                }
            }
        }
    }
}
