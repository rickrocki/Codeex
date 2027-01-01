package app.codeex.mobile.ui

import android.graphics.Bitmap
import android.graphics.Typeface
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.*
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.BrandImages
import app.codeex.mobile.files.readBitmap
import app.codeex.mobile.state.Options
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import org.xmlpull.v1.XmlPullParser

internal data class AnswerLook(val scale:Float,val color:Color,val family:FontFamily?,val bold:Boolean)
internal val LocalAnswerLook=staticCompositionLocalOf<AnswerLook?> {null}
internal val LocalChatImage=compositionLocalOf<Bitmap?> {null}

internal fun deviceFamily(name:String):FontFamily?=when(name) {
    "","system","default" -> null
    "serif" -> FontFamily.Serif
    "mono","monospace" -> FontFamily.Monospace
    else -> if(name.length<=128 && name.none(Char::isISOControl)) FontFamily(Typeface.create(name,Typeface.NORMAL)) else null
}

@Composable
internal fun answerLook(options:Options,suffix:String):AnswerLook {
    fun field(name:String)=options.text(name+suffix,options.text(name))
    val scale=options.number("answerSize$suffix",options.number("answerSize",1f)).coerceIn(.5f,3f)
    val color=answerArgb(field("answerColor"),C.dark)?.let {Color(it)}?:C.text
    val family=field("answerFamily")
    val face=remember(family) {deviceFamily(family)}
    return AnswerLook(scale,color,face,field("answerWeight")=="bold")
}

internal suspend fun deviceFamilies():List<String> = withContext(Dispatchers.IO) {
    val available=sortedSetOf("sans-serif","sans-serif-medium","sans-serif-light","sans-serif-condensed",
        "sans-serif-thin","sans-serif-black","serif","monospace","casual","cursive","serif-monospace")
    for(filename in listOf("/system/etc/fonts.xml","/product/etc/fonts_customization.xml")) {
        val file=File(filename)
        if(!file.isFile || file.length()>5_000_000) continue
        runCatching {
            file.inputStream().buffered().use {input->
                val xml=android.util.Xml.newPullParser()
                xml.setInput(input,null)
                while(xml.next()!=XmlPullParser.END_DOCUMENT) {
                    if(xml.eventType!=XmlPullParser.START_TAG || xml.name !in listOf("family","alias")) continue
                    val label=xml.getAttributeValue(null,"name")?:continue
                    if(label.length in 1..128 && label.none(Char::isISOControl)) available.add(label)
                }
            }
        }
    }
    available.toList()
}

@Composable
internal fun brandBitmap(key:String):Bitmap? {
    val name=P.options.text(key)
    if(name.isEmpty()) return null
    val context=LocalContext.current
    val result by produceState<Bitmap?>(null,name,context) {
        value=null
        value=withContext(Dispatchers.IO) {
            runCatching {BrandImages(context).resolve(name)?.let {readBitmap(it,1440)}}.getOrNull()
        }
    }
    return result
}

@Composable
internal fun BrandMark(size:Int) {
    val logo=brandBitmap("brandLogo")
    val tr=LocalWords.current
    val modifier=Modifier.size(size.dp).clip(RoundedCornerShape((size*.25f).dp)).background(Color.White)
    if(logo==null) Image(painterResource(R.drawable.ic_launcher_foreground),tr(R.string.extra_look_logotitle),modifier)
    else Image(logo.asImageBitmap(),tr(R.string.extra_look_logotitle),modifier,contentScale=ContentScale.Crop)
}

@Composable
internal fun Wallpaper(modifier:Modifier=Modifier,image:Bitmap?=LocalChatImage.current,preview:Boolean=false) {
    if(image==null) return
    val options=P.options
    val fit=if(options.text("backgroundFit")=="contain") ContentScale.Fit else ContentScale.Crop
    val dim=options.number("backgroundDim",if(C.dark) .72f else .82f).coerceIn(.60f,.95f)
    Box(modifier.background(C.background)) {
        Image(image.asImageBitmap(),null,Modifier.fillMaxSize(),contentScale=fit,alpha=if(preview) 1f else 1f-dim)
    }
}
