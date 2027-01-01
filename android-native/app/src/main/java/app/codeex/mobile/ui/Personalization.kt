package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.*
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.*
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.*
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.BrandImages
import kotlinx.coroutines.*
import java.util.Locale
import kotlin.math.roundToInt

@Composable
internal fun Personal() {
    val tr=LocalWords.current
    val o=P.options
    PageLayout(tr(R.string.ui_settings_brand_title)) {
        FontSection()
        AnswerSection()
        LookTitle(tr(R.string.extra_look_theme_group))
        CardBox {
            val modes=listOf("system","light","dark")
            Column(Modifier.padding(horizontal=16.dp,vertical=12.dp)) {
                Segments(listOf(tr(R.string.extra_look_theme_auto),tr(R.string.extra_look_theme_light),
                    tr(R.string.extra_look_theme_dark)),modes.indexOf(o.text("theme","system"))) {o.set("theme",modes[it])}
            }
        }
        BrandSection()
        Spacer(Modifier.height(14.dp))
    }
}

@Composable
private fun LookTitle(title:String,vararg resets:Pair<String,()->Unit>?) {
    Row(Modifier.fillMaxWidth().padding(start=4.dp,end=4.dp,top=20.dp,bottom=8.dp),
        verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(12.dp)) {
        Label(title,12.5,C.sub,FontWeight.Bold,Modifier.weight(1f),lines=2)
        for((label,action) in resets.filterNotNull()) Label(label,12,C.accent,FontWeight.SemiBold,
            Modifier.flatTap(click=action),lines=2)
    }
}

@Composable
private fun LookField(title:String) {
    Label(title,11,C.sub,FontWeight.SemiBold,Modifier.padding(top=14.dp,bottom=7.dp))
}

@Composable
private fun Hint(text:String) {
    Label(text,11,C.muted,modifier=Modifier.fillMaxWidth().padding(top=8.dp),height=15,align=TextAlign.Center)
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun LookSlider(value:Float,range:ClosedFloatingPointRange<Float>,update:(Float)->Unit,enabled:Boolean=true,
                       color:Brush?=null,finish:()->Unit={}) {
    val c=C
    Slider(value.coerceIn(range),onValueChange=update,enabled=enabled,valueRange=range,onValueChangeFinished=finish,
        modifier=Modifier.fillMaxWidth().height(45.dp),thumb={
            Box(Modifier.size(20.dp).shadow(3.dp,CircleShape).background(Color.White)
                .border(.5.dp,Color(0x15000000),CircleShape))
        },track={
            val ratio=((value-range.start)/(range.endInclusive-range.start)).coerceIn(0f,1f)
            val shape=RoundedCornerShape(10.dp)
            if(color!=null) Box(Modifier.fillMaxWidth().height(12.dp).background(color,shape))
            else Box(Modifier.fillMaxWidth().height(5.dp).background(c.divider.copy(alpha=.75f),shape)) {
                Box(Modifier.fillMaxWidth(ratio).fillMaxHeight().background(c.blue,shape))
            }
        })
}

@Composable
private fun FontSection() {
    val tr=LocalWords.current
    val o=P.options
    val values=listOf(.8f,.9f,1f,1.05f)
    val regions=linkedMapOf("left" to R.string.extra_look_font_zone_left,"middle" to R.string.extra_look_font_zone_center,
        "right" to R.string.extra_look_font_zone_right)
    val changed=o.fontLevel!=.9f || regions.keys.any(o::contains)
    val reset=tr(R.string.extra_look_fontreset) to {o.reset("font","left","middle","right")}
    LookTitle(tr(R.string.extra_look_font_group),reset.takeIf {changed})
    CardBox {
        Column(Modifier.padding(horizontal=16.dp,vertical=12.dp)) {
            Segments(listOf(tr(R.string.extra_look_font_small),tr(R.string.extra_look_font_standard),
                tr(R.string.extra_look_font_large),tr(R.string.extra_look_font_xlarge)),values.indexOf(o.fontLevel)) {
                o.set("font",values[it])
            }
            Label(tr(R.string.extra_look_font_zonehint),10,C.sub,FontWeight.SemiBold,
                Modifier.padding(vertical=11.dp))
            for((part,label) in regions) ScaleControl(part,tr(label),o.fontLevel,tr(R.string.extra_look_fontfollowglobal))
        }
    }
}

@Composable
private fun ScaleControl(key:String,title:String,fallback:Float,reset:String) {
    val o=P.options
    val raw=o.number(key,fallback)
    var value by remember(key,raw) {mutableFloatStateOf(raw)}
    Row(Modifier.fillMaxWidth().padding(top=10.dp),verticalAlignment=Alignment.CenterVertically) {
        Label(title,12,weight=FontWeight.SemiBold,modifier=Modifier.weight(1f))
        if(o.contains(key)) Label(reset,11,C.accent,FontWeight.Medium,Modifier.flatTap {o.reset(key)})
    }
    LookSlider(value,.5f..3f,{value=zoneLevel(it)},finish={o.set(key,value)})
    Row(Modifier.fillMaxWidth().padding(horizontal=2.dp),horizontalArrangement=Arrangement.SpaceBetween) {
        Label("%.2f×".format(Locale.ROOT,value),10,C.muted)
        Label("3.0×",10,C.muted)
    }
}

@Composable
private fun AnswerSection() {
    val tr=LocalWords.current
    val o=P.options
    val names=listOf(tr(R.string.extra_look_answer_scope_global),tr(R.string.extra_look_answer_scope_remote),
        tr(R.string.extra_look_answer_scope_local))
    var scope by remember {mutableIntStateOf(0)}
    val suffix=listOf("","Remote","Local")[scope]
    val keys=listOf("answerSize","answerColor","answerWeight","answerFamily").map {it+suffix}
    val reset=tr(R.string.extra_look_answer_reset) to {o.reset(*keys.toTypedArray())}
    LookTitle(tr(R.string.extra_look_answer_group),reset.takeIf {keys.any(o::contains)})
    CardBox {
        Column(Modifier.padding(start=16.dp,end=16.dp,top=5.dp,bottom=12.dp)) {
            LookField(tr(R.string.extra_look_answer_scope))
            Segments(names,scope) {scope=it}
            Hint(tr(R.string.extra_look_answer_scopehint))
            key(suffix) {
                val follow=tr(R.string.extra_look_answer_followglobal)
                ScaleControl(keys[0],tr(R.string.extra_look_answer_size),
                    if(scope==0)1f else o.number("answerSize",1f),
                    if(scope==0)tr(R.string.extra_look_answer_followuifont) else follow)
                ColorField(keys[1],scope==0)
                LookField(tr(R.string.extra_look_answer_weight))
                val weights=listOf("","normal","bold")
                Segments(listOf(if(scope==0) tr(R.string.extra_look_answer_weight_follow) else follow,
                    tr(R.string.extra_look_answer_weight_normal),tr(R.string.extra_look_answer_weight_bold)),
                    weights.indexOf(o.text(keys[2]))) {
                    if(it==0) o.reset(keys[2]) else o.set(keys[2],weights[it])
                }
                FontField(keys[3],scope==0)
                LookField(tr(R.string.extra_look_answer_preview)+" · "+names[scope])
                val rounded=RoundedCornerShape(12.dp)
                Box(Modifier.fillMaxWidth().background(C.soft,rounded).padding(12.dp)) {
                    Markdown(tr(R.string.extra_look_answer_sample),ThreadKey("",""),suffix)
                }
            }
        }
    }
}

@Composable
private fun ColorField(id:String,global:Boolean) {
    val tr=LocalWords.current
    val options=P.options
    var editing by remember {mutableStateOf(false)}
    val active=options.text(id)
    val names=listOf(R.string.extra_look_answer_color_nearblack,R.string.extra_look_answer_color_darkgray,
        R.string.extra_look_answer_color_warmbrown,R.string.extra_look_answer_color_bluegray,R.string.extra_look_answer_color_darkgreen)
    LookField(tr(R.string.extra_look_answer_color))
    Row(Modifier.horizontalScroll(rememberScrollState()),verticalAlignment=Alignment.CenterVertically,
        horizontalArrangement=Arrangement.spacedBy(9.dp)) {
        Label(tr(if(global) R.string.extra_look_answer_color_follow else R.string.extra_look_answer_followglobal),12,
            if(active.isBlank()) C.blue else C.sub,FontWeight.Medium,Modifier.flatTap {options.reset(id)})
        for((index,code) in answerColors.keys.withIndex()) {
            val color=Color(checkNotNull(answerArgb(code,C.dark)))
            val label=tr(names[index])
            val chosen=active.removePrefix("preset:")==code
            Box(Modifier.size(34.dp).background(color,CircleShape).clip(CircleShape).semantics {
                contentDescription=label;selected=chosen
            }.clickable {options.set(id,"preset:$code")},contentAlignment=Alignment.Center) {
                if(chosen) Glyph(R.drawable.ic_checkoutline16,17,if(C.dark)Color.Black else Color.White)
            }
        }
        val custom=active.startsWith("custom:")
        val color=if(custom) answerArgb(active,C.dark)?.let {Color(it)}?:C.soft else C.soft
        Action(if(custom) R.drawable.ic_checkoutline16 else R.drawable.ic_plusoutline16,
            tr(R.string.extra_look_answer_color_custom),16,if(color.luminance()>.5f) C.sub else Color.White,
            34,Modifier.background(color,CircleShape)) {editing=true}
    }
    if(editing) ColorDialog(answerArgb(active,C.dark)?.let {Color(it)}?:C.text,{editing=false}) {
        options.set(id,"custom:$it");editing=false
    }
}

@Composable
private fun FontField(id:String,global:Boolean) {
    val o=P.options
    val tr=LocalWords.current
    var picker by remember {mutableStateOf(false)}
    val name=o.text(id)
    LookField(tr(R.string.extra_look_answer_family))
    val follow=tr(if(global) R.string.extra_look_answer_family_system else R.string.extra_look_answer_followglobal)
    Segments(listOf(follow,name.ifBlank {tr(R.string.extra_look_answer_font_pick)}),if(name.isBlank()) 0 else 1) {
        if(it==0)o.reset(id) else picker=true
    }
    if(picker) FontDialog(name,{picker=false}) {o.set(id,it);picker=false}
}

@Composable
private fun FontDialog(current:String,close:()->Unit,selected:(String)->Unit) {
    val tr=LocalWords.current
    var query by remember {mutableStateOf("")}
    val names by produceState<List<String>?>(null) {value=deviceFamilies()}
    val filtered=names?.filter {it.contains(query.trim(),true)}
    androidx.compose.ui.window.Dialog(onDismissRequest=close,
        properties=androidx.compose.ui.window.DialogProperties(usePlatformDefaultWidth=false)) {
        Box(Modifier.fillMaxSize().background(Color.Transparent).flatTap(click=close).imePadding(),contentAlignment=Alignment.BottomCenter) {
            CardBox(Modifier.widthIn(max=600.dp).heightIn(max=pilotWindowHeight().dp*.86f)
                .flatTap {}.navigationBarsPadding(),23) {
                Column(Modifier.padding(16.dp)) {
                    Row(Modifier.padding(bottom=12.dp),verticalAlignment=Alignment.CenterVertically) {
                        Label(tr(R.string.extra_look_answer_font_pickertitle),19,weight=FontWeight.Bold,modifier=Modifier.weight(1f))
                        Action(R.drawable.ic_closeoutline16,tr(R.string.ui_common_close),16,C.sub,32) {close()}
                    }
                    Entry(query,tr(R.string.extra_look_answer_font_search),Modifier.fillMaxWidth(),true) {query=it}
                    if(filtered==null) Label(tr(R.string.extra_look_answer_font_loading),13,C.sub,modifier=Modifier.padding(12.dp))
                    else if(filtered.isEmpty()) Label(tr(R.string.extra_look_answer_font_empty),13,C.sub,modifier=Modifier.padding(12.dp))
                    else LazyColumn(Modifier.fillMaxWidth().weight(1f,false)) {
                        items(filtered,key={it}) {name->
                            Row(Modifier.fillMaxWidth().clickable {selected(name)}.padding(vertical=14.dp),
                                verticalAlignment=Alignment.CenterVertically) {
                                Text(name,Modifier.weight(1f),C.text,16.sp,fontFamily=remember(name){deviceFamily(name)})
                                if(name==current) Glyph(R.drawable.ic_checkoutline16,16,C.accent)
                            }
                            Line()
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ColorDialog(start:Color,close:()->Unit,save:(String)->Unit) {
    val tr=LocalWords.current
    val initial=remember {FloatArray(3).also {android.graphics.Color.colorToHSV(start.toArgb(),it)}}
    var hue by remember {mutableFloatStateOf(initial[0])}
    var saturation by remember {mutableFloatStateOf(initial[1])}
    var brightness by remember {mutableFloatStateOf(initial[2])}
    fun rgb()=android.graphics.Color.HSVToColor(floatArrayOf(hue,saturation,brightness))
    fun hex()="#%06X".format(Locale.ROOT,rgb() and 0xffffff)
    var raw by remember {mutableStateOf(hex())}
    val typed=canonicalHex(raw)
    val preview=typed?.let { Color(android.graphics.Color.parseColor(it)) }?:Color(rgb())
    AlertDialog(onDismissRequest=close,containerColor=C.card,title={
        Label(tr(R.string.extra_look_answer_color_pickertitle),19,weight=FontWeight.Bold)
    },text={
        Column(Modifier.verticalScroll(rememberScrollState())) {
            Box(Modifier.fillMaxWidth().height(66.dp).background(C.soft,RoundedCornerShape(12.dp)),contentAlignment=Alignment.Center) {
                Label("Pilot · Aa 123",19,preview,FontWeight.Bold)
            }
            LookField(tr(R.string.extra_look_answer_color_hue))
            LookSlider(hue,0f..360f,{hue=it;raw=hex()},color=Brush.horizontalGradient((0..6).map {Color.hsv(it*60f,1f,1f)}))
            LookField(tr(R.string.extra_look_answer_color_saturation))
            LookSlider(saturation,0f..1f,{saturation=it;raw=hex()},color=Brush.horizontalGradient(
                listOf(Color.hsv(hue,0f,brightness),Color.hsv(hue,1f,brightness))))
            LookField(tr(R.string.extra_look_answer_color_brightness))
            LookSlider(brightness,0f..1f,{brightness=it;raw=hex()},color=Brush.horizontalGradient(
                listOf(Color.Black,Color.hsv(hue,saturation,1f))))
            LookField(tr(R.string.extra_look_answer_color_hex))
            Entry(raw,"#RRGGBB",Modifier.fillMaxWidth()) {value->
                raw=value.take(7)
                canonicalHex(raw)?.let {
                    val fields=FloatArray(3)
                    android.graphics.Color.colorToHSV(android.graphics.Color.parseColor(it),fields)
                    hue=fields[0];saturation=fields[1];brightness=fields[2]
                }
            }
            Hint(tr(R.string.extra_look_answer_color_note))
        }
    },confirmButton={TextButton(onClick={typed?.let(save)},enabled=typed!=null) {Text(tr(R.string.ui_common_save))}},
        dismissButton={TextButton(onClick=close) {Text(tr(R.string.ui_common_cancel))}})
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun BrandSection() {
    val tr=LocalWords.current
    val p=P
    val o=p.options
    val context=LocalContext.current
    val images=remember(context) {BrandImages(context.applicationContext)}
    var logo by remember {mutableStateOf(false)}
    var preview by remember {mutableStateOf(false)}
    var busy by remember {mutableStateOf(false)}
    val label=o.text("brandName")
    val picture=brandBitmap("backgroundFile")
    fun replace(key:String,name:String?) {
        val old=o.text(key)
        if(name!=null) o.set(key,name) else o.reset(key)
        if(old.isNotBlank() && old!=name) p.launch {withContext(Dispatchers.IO) {images.remove(old)}}
    }
    val picker=rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) {uri->
        if(uri!=null && !busy) {
            val isLogo=logo
            busy=true
            p.launch {
                try {replace(if(isLogo)"brandLogo" else "backgroundFile",images.import(uri,isLogo))}
                catch(e:CancellationException) {throw e}
                catch(_:Exception) {p.toast(tr(if(isLogo) R.string.extra_look_logopickfailed else R.string.extra_look_backgroundpickfailed))}
                finally {busy=false}
            }
        }
    }
    fun pick(mark:Boolean) {if(!busy) {logo=mark;picker.launch(arrayOf("image/*"))}}
    val logoReset=tr(R.string.extra_look_logoreset) to {replace("brandLogo",null)}
    val nameReset=tr(R.string.extra_look_namereset) to {o.reset("brandName")}
    LookTitle(tr(R.string.extra_look_group),logoReset.takeIf {o.contains("brandLogo")},nameReset.takeIf {label.isNotEmpty()})
    CardBox {
        Column(Modifier.padding(horizontal=16.dp).padding(top=4.dp,bottom=14.dp)) {
            LookField(tr(R.string.extra_look_previewtag))
            Row(Modifier.fillMaxWidth().height(56.dp).background(C.soft,RoundedCornerShape(12.dp)).padding(horizontal=12.dp),
                verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(7.dp)) {
                BrandMark(24)
                Label(label.ifBlank {"Pilot"},15,weight=FontWeight.Bold,lines=1)
            }
            Hint(tr(R.string.extra_look_scopehint))
        }
    }
    Spacer(Modifier.height(14.dp))
    if(busy) LinearProgressIndicator(Modifier.fillMaxWidth())
    CardBox {
        Row(Modifier.fillMaxWidth().padding(16.dp).height(IntrinsicSize.Min),horizontalArrangement=Arrangement.spacedBy(12.dp)) {
            Column(Modifier.weight(1f).clickable {pick(true)},horizontalAlignment=Alignment.CenterHorizontally) {
                Box(Modifier.size(72.dp).background(C.soft,RoundedCornerShape(17.dp)),contentAlignment=Alignment.Center) { BrandMark(63) }
                Spacer(Modifier.height(10.dp))
                Hint(tr(R.string.extra_look_logotaphint))
            }
            Box(Modifier.fillMaxHeight().width(.5.dp).background(C.divider))
            Column(Modifier.weight(1f)) {
                val c=C
                val desc=tr(R.string.extra_look_namelabel)
                BasicTextField(label,{o.set("brandName",brandTitle(it))},
                    Modifier.fillMaxWidth().height(72.dp).background(c.soft,RoundedCornerShape(16.dp))
                        .border(.6.dp,c.divider,RoundedCornerShape(16.dp)).padding(horizontal=4.dp).semantics {contentDescription=desc},
                    singleLine=true,cursorBrush=SolidColor(c.blue),
                    textStyle=TextStyle(color=c.text,fontSize=16.sp,fontWeight=FontWeight.SemiBold,textAlign=TextAlign.Center),
                    decorationBox={field->
                        Box(Modifier.fillMaxSize(),contentAlignment=Alignment.Center) {
                            if(label.isEmpty()) Label("Pilot",16,C.muted,FontWeight.SemiBold)
                            field()
                        }
                    })
                Spacer(Modifier.height(10.dp))
                Hint(tr(R.string.extra_look_namehint).replace("{count}","16"))
            }
        }
    }
    val reset=tr(R.string.extra_look_backgroundreset) to {
        replace("backgroundFile",null)
        o.reset("backgroundFit","backgroundScope","backgroundComposer","backgroundDim")
    }
    LookTitle(tr(R.string.extra_look_backgroundgroup),reset.takeIf {o.contains("backgroundFile")})
    CardBox {
        Column(Modifier.padding(16.dp)) {
            val desc=tr(R.string.extra_look_backgroundtitle)
            val enabled=picture!=null
            Box(Modifier.fillMaxWidth().height(148.dp).clip(RoundedCornerShape(12.dp)).background(C.soft)
                .semantics {contentDescription=desc}.combinedClickable(onClick={pick(false)},
                    onLongClick=if(enabled) ({preview=true}) else null),contentAlignment=Alignment.Center) {
                if(picture==null) Label(tr(R.string.extra_look_backgroundempty),13,C.muted)
                else {
                    Wallpaper(Modifier.matchParentSize(),picture,true)
                    Label(tr(R.string.extra_look_backgroundpreview),11,Color.White,
                        modifier=Modifier.align(Alignment.BottomEnd).padding(8.dp)
                            .background(Color.Black.copy(alpha=.56f),CircleShape).padding(horizontal=8.dp,vertical=4.dp))
                }
            }
            Hint(tr(R.string.extra_look_backgroundhint))
            Column(Modifier.alpha(if(enabled) 1f else .4f).padding(top=10.dp)) {
                LookField(tr(R.string.extra_look_backgroundfitlabel))
                Segments(listOf(tr(R.string.extra_look_backgroundfitcover),tr(R.string.extra_look_backgroundfitcontain)),
                    if(o.text("backgroundFit")=="contain") 1 else 0) {if(enabled) o.set("backgroundFit",if(it==1)"contain" else "cover")}
                LookField(tr(R.string.extra_look_backgroundscopelabel))
                Segments(listOf(tr(R.string.extra_look_backgroundscopemessages),tr(R.string.extra_look_backgroundscopepage)),
                    if(o.text("backgroundScope")=="page") 1 else 0) {if(enabled) o.set("backgroundScope",if(it==1)"page" else "messages")}
                Row(Modifier.padding(top=19.dp,bottom=12.dp),verticalAlignment=Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Label(tr(R.string.extra_look_backgroundcomposerlabel),12,weight=FontWeight.Medium)
                        Label(tr(R.string.extra_look_backgroundcomposerhint),11,C.sub,modifier=Modifier.padding(top=4.dp))
                    }
                    Toggle(o.enabled("backgroundComposer"),40) {if(enabled) o.toggle("backgroundComposer")}
                }
                Row(Modifier.padding(vertical=8.dp)) {
                    Label(tr(R.string.extra_look_backgrounddimlabel),12,C.text,FontWeight.Medium,modifier=Modifier.weight(1f))
                    if(o.contains("backgroundDim")) Label(tr(R.string.extra_look_backgrounddimreset),11,C.accent,
                        modifier=Modifier.flatTap {o.reset("backgroundDim")})
                }
                LookSlider(o.number("backgroundDim",if(C.dark) .72f else .82f),0.60f..0.95f,
                    {o.set("backgroundDim",it)},enabled=enabled)
                Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.SpaceBetween) {
                    Label(tr(R.string.extra_look_backgrounddimclear),10,C.sub)
                    Label(tr(R.string.extra_look_backgrounddimfaint),10,C.sub)
                }
            }
        }
    }
    if(preview && picture!=null) androidx.compose.ui.window.Dialog(onDismissRequest={preview=false},
        properties=androidx.compose.ui.window.DialogProperties(usePlatformDefaultWidth=false,decorFitsSystemWindows=false)) {
        Box(Modifier.fillMaxSize().background(C.background)) {
            val full=o.text("backgroundScope")=="page"
            if(full) Wallpaper(Modifier.matchParentSize(),picture)
            Column(Modifier.fillMaxSize().systemBarsPadding().padding(12.dp)) {
                Top(tr(R.string.extra_look_backgroundpreviewtitle),back={preview=false},trailing={
                    Action(R.drawable.ic_closeoutline16,tr(R.string.extra_look_backgroundpreviewclose),16) {preview=false}
                })
                Box(Modifier.fillMaxWidth().weight(1f)) {
                    if(!full) Wallpaper(Modifier.matchParentSize(),picture)
                    Column(Modifier.align(Alignment.BottomCenter).padding(16.dp).verticalScroll(rememberScrollState())) {
                        Label(tr(R.string.extra_look_backgroundpreviewsampleuser),14,
                            modifier=Modifier.align(Alignment.End).background(C.bubble,RoundedCornerShape(21.dp)).padding(14.dp))
                        Spacer(Modifier.height(26.dp))
                        Markdown(tr(R.string.extra_look_backgroundpreviewsampleassistant),ThreadKey("",""))
                    }
                }
                Box(Modifier.fillMaxWidth().height(108.dp).clip(RoundedCornerShape(24.dp)).background(C.card)) {
                    if(o.enabled("backgroundComposer")) Wallpaper(Modifier.matchParentSize(),picture)
                    Label(tr(R.string.extra_look_backgroundpreviewcomposer),15,C.muted,modifier=Modifier.padding(16.dp))
                }
            }
        }
    }
}
