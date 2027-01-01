package app.codeex.mobile.ui

import android.app.DatePickerDialog
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.*
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.rich.*
import org.json.JSONArray
import java.util.Calendar
import java.util.Locale

private class ResponseCard(val key:ThreadKey,val spec:RichSpec) {
    val values=mutableStateMapOf<String,Any>().apply { putAll(spec.defaults()) }
    fun text(raw:String)=if ("{{" !in raw) raw else template.replace(raw.take(8000)) {
        values[it.groupValues[1]]?.toString()?.take(500).orEmpty()
    }.take(8000)
    fun fill(node:Component,value:Any) { values[node.name]=value }
    companion object { private val template=Regex("""\{\{\s*([\w.-]{1,100})\s*\}\}""") }
}

@Composable
internal fun RichPanel(key: ThreadKey,language:String,source:String) {
    val tr=LocalWords.current
    val spec=remember(language,source) { RichSpec.parse(source,language) }
    if(spec==null) { CodeBox(language,source);return }
    val card=remember(key,spec) { ResponseCard(key,spec) }
    var show by remember(key,source) { mutableStateOf(false) }
    Column(Modifier.fillMaxWidth(),verticalArrangement=Arrangement.spacedBy(9.dp)) {
        if(show) CodeBox(language,source) else for(node in spec.nodes) key(node.key) { Element(card,node) }
        Label(tr(if(show) R.string.extra_genui_hidesource else R.string.extra_genui_showsource),11,C.sub,
            modifier=Modifier.align(Alignment.End).flatTap {show=!show}.padding(horizontal=8.dp,vertical=4.dp))
    }
}

@Composable
private fun Element(card:ResponseCard,node:Component) {
    if(!node.visible(card.values)) return
    val p=P
    val tr=LocalWords.current
    val context=LocalContext.current
    val props=node.props
    val title=card.text(node.title)
    val color=when(props.str("tone","variant","color").lowercase()) {
        "warning","danger","red","error" -> C.warn
        "success","green","ok" -> C.success
        "accent","primary","blue" -> C.accent
        "secondary","muted","subtle" -> C.sub
        else -> colorHint(props.str("color"),C.text)
    }
    val gap=props.optInt("gap",10).coerceIn(0,40).dp
    val text=card.text(node.text)
    val label=card.text(node.label)
    fun link(raw:String) {
        if(raw.isBlank() || raw.length>4000) return
        val remote=raw.startsWith("https://",true) || raw.startsWith("http://",true)
        if (!remote && ("://" in raw || raw.startsWith("data:") || raw.startsWith("javascript:"))) return
        p.visit(RemoteFile.link(card.key,raw,label))
    }
    when(node.type) {
        "text","heading","caption","markdown" -> {
            val size=when(props.str("size","variant","style")) {
                "xl","title","h1" -> 22
                "lg","heading","h2" -> 18
                "sm","sub","caption","small" -> 12
                else -> props.optInt("size",14).coerceIn(10,32)
            }
            Label(text,size,color,if(props.optBoolean("bold") || props.str("weight") in setOf("bold","semibold","600","700"))
                FontWeight.SemiBold else FontWeight.Normal)
        }
        "column","col","container","row","grid","card","stack","page","hero","blocks","group","form","section","tab","callout","entity-card","grade","summary" -> {
            val boxed=node.type in setOf("card","hero","callout","entity-card","grade","summary")
            val shape=RoundedCornerShape(if (boxed) 14.dp else 0.dp)
            val holder=if (boxed) Modifier.fillMaxWidth().background(if(node.type=="callout") C.surface else C.card,shape)
                .border(.6.dp,C.border,shape).padding(13.dp) else Modifier.fillMaxWidth()
            Column(holder,verticalArrangement=Arrangement.spacedBy(gap)) {
                if(title.isNotBlank()) Label(title,if(node.type=="hero") 22 else 16,color,FontWeight.SemiBold)
                val detail=props.str("subtitle","description","summary","text","content","message")
                if(detail.isNotBlank() && detail!=title) Label(card.text(detail),14,C.sub)
                if(node.type in setOf("row","grid")) {
                    val columns=if(node.type=="row") node.children.size.coerceIn(1,4) else props.optInt("columns",2).coerceIn(1,4)
                    for(row in node.children.chunked(columns)) Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(gap)) {
                        for(child in row) key(child.key) { Box(Modifier.weight(1f)) { Element(card,child) } }
                        repeat(columns-row.size) { Spacer(Modifier.weight(1f)) }
                    }
                } else for(child in node.children) key(child.key) { Element(card,child) }
                if(node.children.isEmpty() && title.isBlank() && detail.isBlank()) Label(text.ifBlank {props.toString()},14)
            }
        }
        "tabs","carousel" -> {
            var active by remember(node) {mutableIntStateOf(0)}
            Row(Modifier.horizontalScroll(rememberScrollState()),horizontalArrangement=Arrangement.spacedBy(6.dp)) {
                node.children.forEachIndexed { i,item ->
                    val selected=active==i
                    Label(item.label.ifBlank { (i+1).toString() },13,if(selected) C.accent else C.sub,
                        modifier=Modifier.background(if(selected) C.surface else C.soft,RoundedCornerShape(10.dp))
                            .clickable {active=i}.padding(10.dp))
                }
            }
            node.children.getOrNull(active)?.let { key(it.key) { Element(card,it) } }
        }
        "accordion","popover" -> {
            var open by remember(node) { mutableStateOf(props.optBoolean("open")) }
            Column(Modifier.fillMaxWidth().background(C.card,RoundedCornerShape(12.dp)).padding(12.dp),
                verticalArrangement=Arrangement.spacedBy(8.dp)) {
                Row(Modifier.fillMaxWidth().clickable {open=!open}.heightIn(min=32.dp),verticalAlignment=Alignment.CenterVertically) {
                    Label(label.ifBlank {tr(if(open) R.string.extra_genui_popoverless else R.string.extra_genui_popovermore)},14,
                        weight=FontWeight.Medium,modifier=Modifier.weight(1f))
                    Label(if(open) "−" else "+",18,C.accent)
                }
                if (open) {
                    for(child in node.children) key(child.key) {Element(card,child)}
                    if(node.children.isEmpty() && text!=label) Label(text,14)
                }
            }
        }
        "divider" -> Line()
        "spacer" -> Spacer(Modifier.height(props.optInt("height",10).coerceIn(0,120).dp))
        "arrow","icon" -> Label(when(props.str("direction","name").lowercase()) {
            "left" -> "←";"up" -> "↑";"down" -> "↓";"check","done" -> "✓";"star" -> "★"
            else -> if(node.type=="arrow") "→" else label
        },18,color)
        "stat" -> Column(verticalArrangement=Arrangement.spacedBy(4.dp)) {
            if (label.isNotBlank()) Label(label,12,C.sub)
            Label(card.text(props.str("value","text"))+props.str("unit","suffix"),21,color,FontWeight.Bold)
            val delta=props.str("delta","change","note")
            if(delta.isNotBlank()) Label(delta,12,if(delta.startsWith('-')) C.warn else C.success)
        }
        "badge","avatar" -> Label(text.ifBlank {label},12,color,FontWeight.Medium,
            Modifier.background(color.copy(alpha=.1f),RoundedCornerShape(20.dp)).padding(10.dp,5.dp))
        "progress" -> {
            val value=(props.opt("value").number() ?: 0.0).toFloat()
            val max=props.opt("max").number()?.takeIf { it>0 }?.toFloat() ?: if(value>1) 100f else 1f
            val progress=(value/max).coerceIn(0f,1f)
            Column(Modifier.fillMaxWidth(),verticalArrangement=Arrangement.spacedBy(6.dp)) {
                Label("$label  ${(progress*100).toInt()}%",13,C.sub)
                LinearProgressIndicator(progress={progress},modifier=Modifier.fillMaxWidth().height(6.dp))
            }
        }
        "list","keyvalue","steps","timeline","file-tree","breadcrumb","suggested" -> {
            val lines=(props.optJSONArray("items") ?: props.optJSONArray("data") ?: props.optJSONArray("steps")
                ?: props.optJSONArray("entries")).values(100)
            Column(Modifier.fillMaxWidth(),verticalArrangement=Arrangement.spacedBy(7.dp)) {
                if(title.isNotEmpty()) Label(title,15,weight=FontWeight.SemiBold)
                for((i,item) in lines.withIndex()) {
                    val row=item as? Json
                    val prefix=when(node.type) {
                        "steps","timeline" -> "${i+1}."
                        "keyvalue" -> ""
                        else -> "•"
                    }
                    Row {
                        if(prefix.isNotEmpty()) Label(prefix,13,C.accent,modifier=Modifier.width(24.dp))
                        Column(Modifier.weight(1f)) {
                            Label(card.text(row?.str("key","label","name","title","text",fallback=item.label()) ?: item.label()),14)
                            val desc=row?.str("subtitle","description","detail","time").orEmpty()
                            if(desc.isNotEmpty()) Label(desc,12,C.sub)
                        }
                        row?.str("value","status")?.takeIf(String::isNotBlank)?.let { Label(card.text(it),13,color) }
                    }
                }
                if(lines.isEmpty()) Label(text.ifBlank {props.toString()},14)
            }
        }
        "chart","plot","echart" -> NativeChart(props)
        "scene3d" -> NativeScene(props)
        "diagram","mermaid" -> NativeDiagram(props,node.type)
        "svg" -> NativeSvg(props.str("source","svg","text","content","code"),title)
        "table","compare" -> DataGrid(props)
        "code","diff","json" -> CodeBox(props.str("language","lang",fallback=node.type),
            props.str("code","source","diff","content","text",fallback=(props.opt("data") ?: props.opt("value") ?: props).toString()))
        "copy" -> RowItem(label.ifBlank {tr(R.string.extra_genui_copy)},icon=R.drawable.ic_copyoutline16) {context.copyText(text)}
        "link","audio","video","file" -> RowItem(label.ifBlank {text},icon=if(node.type=="link") R.drawable.ic_shareoutline16 else R.drawable.ic_playoutline16) {
            link(props.str("url","href","path","src"))
        }
        "image","image-group" -> {
            val images=(props.optJSONArray("images") ?: props.optJSONArray("items")).values(12).ifEmpty { listOf(props) }
            for (raw in images) {
                val path=(raw as? Json)?.str("url","path","src") ?: raw.label()
                if(path.isNotBlank()) InlinePicture(RemoteFile.link(card.key,path,label).copy(image=true))
            }
        }
        "input","textarea","editor","slider","choices","quiz","checkbox","radio","select","segmented-control",
        "date-picker","switch" -> FormControl(card,node)
        "submit","button" -> {
            val enabled = !p.sending && p.selected==card.key && !props.optBoolean("disabled") &&
                card.spec.controls.none { it.props.optBoolean("required") && it.visible(card.values) &&
                    card.values[it.name]?.toString().isNullOrBlank() }
            Primary(label.ifBlank { text.ifBlank {tr(R.string.extra_genui_submit)} },enabled) {
                val raw=props.str("href","url")
                if(raw.isNotEmpty()) link(raw)
                else p.submitCard(card.key,card.spec.request(node,card.values))
            }
        }
        else -> CodeBox(node.type,props.str("source",fallback=props.toString(2)))
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun FormControl(card:ResponseCard,node:Component) {
    val tr=LocalWords.current
    val context=LocalContext.current
    val disabled=node.props.optBoolean("disabled") || node.props.optBoolean("readOnly")
    val props=node.props
    val label=card.text(node.label)
    val value=card.values[node.name]
    val text=value?.toString().orEmpty()
    val enabled=!disabled
    val choices=(props.optJSONArray("options") ?: props.optJSONArray("choices") ?: props.optJSONArray("items")).values(60)
    val password=props.str("inputType")=="password" || props.optBoolean("secret")
    Column(Modifier.fillMaxWidth(),verticalArrangement=Arrangement.spacedBy(6.dp)) {
        when(node.type) {
            "input","textarea","editor" -> {
                val multiline=node.type!="input" || props.optBoolean("multiline")
                val title=label.ifBlank {props.str("placeholder",fallback=tr(R.string.extra_genui_input))}
                OutlinedTextField(text,{card.fill(node,it.take(props.optInt("maxLength",8000).coerceIn(1,16000)))},
                    Modifier.fillMaxWidth(),enabled=enabled,label={Text(title)},singleLine=!multiline,
                    minLines=if(multiline) 3 else 1,maxLines=if(multiline) 10 else 1,
                    visualTransformation=if(password) PasswordVisualTransformation() else VisualTransformation.None,
                    keyboardOptions=KeyboardOptions(keyboardType=when {
                        password -> KeyboardType.Password
                        props.str("inputType")=="number" -> KeyboardType.Decimal
                        else -> KeyboardType.Text
                    }),shape=RoundedCornerShape(12.dp))
            }
            "checkbox","switch" -> {
                val checked=value==true || text=="1" || text=="true"
                Row(Modifier.fillMaxWidth().clickable(enabled=enabled) {card.fill(node,!checked)},
                    verticalAlignment=Alignment.CenterVertically) {
                    if(node.type=="checkbox") Checkbox(checked,null,enabled=enabled,modifier=Modifier.padding(end=10.dp))
                    Label(label.ifBlank {node.text},14,modifier=Modifier.weight(1f))
                    if(node.type=="switch") Switch(checked,{card.fill(node,it)},enabled=enabled)
                }
            }
            "slider" -> {
                val min=(props.opt("min").number() ?: 0.0).toFloat()
                val max=(props.opt("max").number() ?: 100.0).toFloat()
                val step=props.opt("step").number()?.toFloat() ?: 0f
                val number=(value.number()?.toFloat() ?: min)
                Row {
                    Label(label,14,modifier=Modifier.weight(1f))
                    Label(compactNumber(number.toDouble())+props.str("unit"),14,C.accent)
                }
                if(min<max) Slider(number.coerceIn(min,max),{n ->
                    val v=if(step>0) min+kotlin.math.round((n-min)/step)*step else n
                    card.fill(node,v.coerceIn(min,max))
                },valueRange=min..max,enabled=enabled)
            }
            "date-picker" -> RowItem(label,text.ifBlank {tr(R.string.extra_genui_selectplaceholder)}) {
                if(enabled) {
                    val date=Calendar.getInstance()
                    val pieces=text.split("-").mapNotNull {it.toIntOrNull()}
                    if(pieces.size==3 && pieces[0] in 1..9999 && pieces[1] in 1..12 && pieces[2] in 1..31)
                        date.set(pieces[0],pieces[1]-1,pieces[2])
                    DatePickerDialog(context,{_,y,m,d->
                        card.fill(node,String.format(Locale.ROOT,"%04d-%02d-%02d",y,m+1,d))
                    },date.get(Calendar.YEAR),date.get(Calendar.MONTH),date.get(Calendar.DAY_OF_MONTH)).show()
                }
            }
            else -> {
                val question=props.str("question","prompt",fallback=label)
                if(question.isNotBlank()) Label(question,14,weight=FontWeight.Medium)
                val multi=props.optBoolean("multiple") || props.optBoolean("multi")
                val selected=(value as? JSONArray).values(60).map { it.label() }
                FlowRow(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(6.dp),
                    verticalArrangement=Arrangement.spacedBy(6.dp)) {
                    for ((index,entry) in choices.withIndex()) {
                        val option=entry as? Json
                        val token=option?.opt("value") ?: option?.opt("id") ?: entry.label()
                        val name=entry.label().ifEmpty {(index+1).toString()}
                        val chosen=if(multi) token.toString() in selected else token.toString()==text
                        val tint=if(chosen) C.accent else C.sub
                        val shape=RoundedCornerShape(12.dp)
                        Row(Modifier.background(if(chosen) C.surface else C.card,shape).border(.8.dp,if(chosen) C.accent else C.divider,shape)
                            .clickable(enabled=enabled && option?.optBoolean("disabled")!=true) {
                                if(multi) {
                                    val v=if(chosen) selected-token.toString() else selected+token.toString()
                                    card.fill(node,JSONArray(v))
                                } else card.fill(node,token)
                            }.padding(horizontal=12.dp,vertical=9.dp),verticalAlignment=Alignment.CenterVertically) {
                            if(chosen) { Glyph(R.drawable.ic_checkoutline16,13,tint);Spacer(Modifier.width(6.dp)) }
                            Label(name,14,tint)
                        }
                    }
                }
                if(node.type=="quiz" && text.isNotBlank()) {
                    val answer=props.str("answer","correct")
                    if (answer.isNotBlank()) {
                        val correct=answer==text
                        Label(tr(if(correct) R.string.extra_genui_quizcorrect else R.string.extra_genui_quizwrong),13,
                            if(correct) C.success else C.warn)
                        if(props.str("explanation").isNotBlank()) Label(props.str("explanation"),13,C.sub)
                    }
                }
            }
        }
    }
}

@Composable
private fun DataGrid(data:Json) {
    val tr=LocalWords.current
    val context=LocalContext.current
    val columns=(data.optJSONArray("columns") ?: data.optJSONArray("headers") ?: data.optJSONArray("header")).values(24)
    val rows=remember(data) {
        (data.optJSONArray("rows") ?: data.optJSONArray("data") ?: data.optJSONArray("items")).values().map { row ->
            val cells=(row as? Json)?.optJSONArray("cells") ?: row as? JSONArray
            if(cells!=null) cells.values(24).map {it.label()}
            else if(row is Json && columns.isNotEmpty()) columns.map { header ->
                val key=(header as? Json)?.str("key","id","field",fallback=header.label()) ?: header.label()
                row.opt(key).label()
            }
            else if(row is Json) row.keys().asSequence().take(24).map {row.opt(it).label()}.toList()
            else listOf(row.label())
        }
    }
    if (rows.isEmpty()) {CodeBox("json",data.toString(2));return}
    val head=columns.map { it.label() }
    val width=maxOf(head.size,rows.maxOf { it.size })
    var sort by remember(data) {mutableIntStateOf(-1)}
    var ascending by remember(data) {mutableStateOf(true)}
    val view=remember(rows,sort,ascending) {
        if(sort<0) rows else {
            val sorted=rows.sortedWith(compareBy<List<String>> { it.getOrNull(sort)?.toDoubleOrNull() }
                .thenBy { it.getOrNull(sort) })
            if(ascending) sorted else sorted.reversed()
        }
    }
    Column(Modifier.fillMaxWidth().background(C.card,RoundedCornerShape(12.dp)).padding(11.dp)) {
        Row(verticalAlignment=Alignment.CenterVertically) {
            Label(data.str("title"),15,weight=FontWeight.SemiBold,modifier=Modifier.weight(1f))
            Action(R.drawable.ic_copyoutline16,tr(R.string.extra_genui_copycsv),16,C.accent,32) {
                val export=if(head.isNotEmpty()) listOf(head)+view else view
                context.copyText(export.joinToString("\r\n") { row ->
                    row.joinToString(",") { cell -> "\""+cell.replace("\"","\"\"")+"\"" }
                })
            }
        }
        BoxWithConstraints(Modifier.fillMaxWidth()) {
        val columnWidth=maxOf(104.dp,maxWidth/width.coerceAtLeast(1))
        Column(Modifier.horizontalScroll(rememberScrollState()).heightIn(max=425.dp).verticalScroll(rememberScrollState())) {
            @Composable fun cells(values:List<String>,header:Boolean,index:Int) {
                Row(Modifier.background(if(header) C.surface else if(index%2==0) C.card else C.soft)) {
                    for(i in 0 until width) {
                        val arrow=if(!header || sort!=i) "" else if(ascending) " ↑" else " ↓"
                        Label(values.getOrNull(i).orEmpty()+arrow,13,C.text,if(header) FontWeight.SemiBold else FontWeight.Normal,
                            Modifier.width(columnWidth).clickable(enabled=header) {
                                ascending=if(sort==i) !ascending else true;sort=i
                            }.padding(horizontal=8.dp,vertical=10.dp),lines=4)
                    }
                }
            }
            if(head.isNotEmpty()) cells(head,true,0)
            view.forEachIndexed {index,row->cells(row,false,index)}
        }
        }
    }
}

@Composable
private fun NativeSvg(source:String,title:String) {
    val picture by produceState<android.graphics.Bitmap?>(null,source) {
        value=kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.Default) {
            app.codeex.mobile.files.vectorBitmap(source,1200)
        }
    }
    val bitmap=picture
    if (bitmap==null) {
        if (source.length<=200000) CodeBox("svg",source)
        return
    }
    val tr=LocalWords.current
    var expanded by remember(source) {mutableStateOf(false)}
    if(title.isNotBlank()) Label(title,15,weight=FontWeight.Medium)
    Image(bitmap.asImageBitmap(),title.ifBlank {"SVG"},Modifier.fillMaxWidth().heightIn(max=350.dp)
        .aspectRatio(bitmap.width.toFloat()/bitmap.height).clickable {expanded=true})
    if (expanded) androidx.compose.ui.window.Dialog(onDismissRequest={expanded=false},
        properties=androidx.compose.ui.window.DialogProperties(usePlatformDefaultWidth=false)) {
        Box(Modifier.fillMaxSize().background(Color.Black).systemBarsPadding(),contentAlignment=Alignment.Center) {
            var zoom by remember { mutableFloatStateOf(1f) }
            var pan by remember { mutableStateOf(androidx.compose.ui.geometry.Offset.Zero) }
            Image(bitmap.asImageBitmap(),title.ifBlank {"SVG"},Modifier.fillMaxSize().pointerInput(source) {
                detectTransformGestures { _,offset,factor,_ ->
                    zoom=(zoom*factor).coerceIn(1f,8f)
                    val maxX=(zoom-1)*size.width*.5f
                    val maxY=(zoom-1)*size.height*.5f
                    pan=androidx.compose.ui.geometry.Offset((pan.x+offset.x).coerceIn(-maxX,maxX),(pan.y+offset.y).coerceIn(-maxY,maxY))
                }
            }.graphicsLayer { scaleX=zoom;scaleY=zoom;translationX=pan.x;translationY=pan.y })
            Action(R.drawable.ic_closeoutline16,tr(R.string.ui_common_close),20,Color.White,
                modifier=Modifier.align(Alignment.TopEnd)) {expanded=false}
        }
    }
}
