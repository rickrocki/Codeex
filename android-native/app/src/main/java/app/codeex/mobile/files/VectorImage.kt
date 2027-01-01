package app.codeex.mobile.files

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.RectF
import android.util.Xml
import com.caverock.androidsvg.SVG
import org.xmlpull.v1.XmlPullParser
import java.io.StringReader
import kotlin.math.roundToInt

internal const val MAX_VECTOR_CHARS=2_000_000

/** Embedded SVG pictures may refer to their own local definitions, never to
 * phone files, network addresses or active content. */
internal fun vectorBitmap(text:String,limit:Int=1600):Bitmap? = try {
    require(text.length in 1..MAX_VECTOR_CHARS)
    require(!text.contains("<!DOCTYPE",true) && !text.contains("<!ENTITY",true) &&
        !text.contains("@import",true) && !text.contains("<?xml-stylesheet",true))
    val xml=Xml.newPullParser()
    xml.setFeature(XmlPullParser.FEATURE_PROCESS_NAMESPACES,true)
    xml.setInput(StringReader(text))
    var tags=0
    var uses=0
    while(xml.next()!=XmlPullParser.END_DOCUMENT) {
        if (xml.eventType!=XmlPullParser.START_TAG) continue
        require(++tags<=16000 && xml.depth<=80)
        val name=xml.name.lowercase()
        if(tags==1) require(name=="svg")
        require(name !in setOf("script","foreignobject","iframe","audio","video"))
        if(name=="use") require(++uses<=200)
        for(i in 0 until xml.attributeCount) {
            val key=xml.getAttributeName(i).lowercase()
            require(!key.startsWith("on"))
            if (key=="href" || key=="src") require(xml.getAttributeValue(i).trim().startsWith("#"))
        }
    }
    SVG.setInternalEntitiesEnabled(false)
    val svg=SVG.getFromString(text)
    val bounds=svg.documentViewBox
    val ratio=svg.documentAspectRatio.takeIf { it.isFinite() && it>0f }
        ?: bounds?.let {it.width()/it.height()}?.takeIf {it.isFinite() && it>0f} ?: 1f
    val longest=limit.coerceIn(32,2400)
    val width=if(ratio>=1f) longest else (longest*ratio).roundToInt().coerceAtLeast(1)
    val height=if(ratio<=1f) longest else (longest/ratio).roundToInt().coerceAtLeast(1)
    if(bounds==null && svg.documentWidth>0 && svg.documentHeight>0)
        svg.setDocumentViewBox(0f,0f,svg.documentWidth,svg.documentHeight)
    svg.setDocumentWidth("100%")
    svg.setDocumentHeight("100%")
    Bitmap.createBitmap(width,height,Bitmap.Config.ARGB_8888).also {
        svg.renderToCanvas(Canvas(it),RectF(0f,0f,width.toFloat(),height.toFloat()))
    }
} catch (_:Exception) { null }
catch (_:StackOverflowError) { null }
