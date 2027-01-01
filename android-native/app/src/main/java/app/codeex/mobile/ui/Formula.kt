package app.codeex.mobile.ui

import android.graphics.Bitmap
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.text.InlineTextContent
import androidx.compose.foundation.text.appendInlineContent
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.*
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import app.codeex.mobile.core.inlineFormula
import app.codeex.mobile.core.renderableMath
import kotlinx.coroutines.*
import ru.noties.jlatexmath.JLatexMathDrawable

private val typesetter = Dispatchers.Default.limitedParallelism(1)
private val cache = object : android.util.LruCache<String, Bitmap>(5*1024*1024) {
    override fun sizeOf(key: String,value: Bitmap) = value.byteCount
}

internal suspend fun formulaBitmap(source: String, pixels: Float, color: Int): Bitmap? = withContext(typesetter) {
    if (!renderableMath(source)) return@withContext null
    val id = "$pixels/$color/$source"
    cache.get(id)?.let { return@withContext it }
    try {
        val drawable = JLatexMathDrawable.builder(source).textSize(pixels).color(color).padding(2).build()
        val w = drawable.intrinsicWidth
        val h = drawable.intrinsicHeight
        if (w !in 1..8192 || h !in 1..4096 || w.toLong()*h > 3_000_000L) return@withContext null
        val image = Bitmap.createBitmap(w,h,Bitmap.Config.ARGB_8888)
        drawable.setBounds(0,0,w,h)
        drawable.draw(android.graphics.Canvas(image))
        cache.put(id,image)
        image
    } catch (e: CancellationException) { throw e }
    catch (_: Exception) { null }
    catch (_: StackOverflowError) { null }
}

@Composable
internal fun DisplayFormula(source: String,color: Color) {
    val density = LocalDensity.current
    val size = with(density) { 15.sp.toPx() }
    val image by produceState<Bitmap?>(null,source,size,color) {
        value = formulaBitmap(source,size,color.toArgb())
    }
    Box(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(vertical=6.dp),
        contentAlignment=Alignment.Center) {
        val bitmap = image
        if (bitmap == null) Label(source,14,color) else Image(bitmap.asImageBitmap(),source,
            Modifier.size(with(density) { bitmap.width.toDp() },with(density) { bitmap.height.toDp() }))
    }
}

@Composable
internal fun FormulaText(rich: AnnotatedString,font: Int,tint: Color,bold: Boolean) {
    val density = LocalDensity.current
    val size = with(density) { font.sp.toPx() }
    val matches = remember(rich) {
        inlineFormula.findAll(rich.text).filter { match ->
            rich.spanStyles.none { it.item.fontFamily == FontFamily.Monospace &&
                it.start <= match.range.first && it.end > match.range.first }
        }.take(64).toList()
    }
    val images by produceState<Map<Int,Bitmap>>(emptyMap(),rich,size,tint) {
        if (matches.isNotEmpty()) value = buildMap {
            for (m in matches) formulaBitmap(m.groupValues[1],size,tint.toArgb())?.let { put(m.range.first,it) }
        } else value = emptyMap()
    }
    val inline = mutableMapOf<String,InlineTextContent>()
    val rendered = if (images.isEmpty()) rich else buildAnnotatedString {
        var start = 0
        for (match in matches) {
            val bitmap = images[match.range.first] ?: continue
            val id = "math-${match.range.first}"
            if (bitmap.width > size*19) continue
            val box = with(density) { Placeholder(bitmap.width.toSp(),bitmap.height.toSp(),PlaceholderVerticalAlign.TextCenter) }
            inline[id] = InlineTextContent(box) {
                Image(bitmap.asImageBitmap(),match.groupValues[1],Modifier.fillMaxSize(),contentScale = ContentScale.Fit)
            }
            append(rich.subSequence(start,match.range.first))
            appendInlineContent(id,match.groupValues[1])
            start = match.range.last+1
        }
        append(rich.subSequence(start,rich.length))
    }
    val look=LocalAnswerLook.current
    Text(rendered, fontSize = font.sp, lineHeight = (font + 11).sp, color = tint,
        inlineContent = inline, fontWeight = if (bold || look?.bold==true) FontWeight.Bold else FontWeight.Normal,
        fontFamily=look?.family,
        style = TextStyle(platformStyle = PlatformTextStyle(includeFontPadding = false)))
}
