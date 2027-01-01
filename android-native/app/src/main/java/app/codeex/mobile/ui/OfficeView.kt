package app.codeex.mobile.ui

import app.codeex.mobile.R

import android.graphics.Bitmap
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.*
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.*
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.*
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import app.codeex.mobile.files.*
import app.codeex.mobile.files.Paragraph
import java.io.File
import kotlinx.coroutines.*

@Composable
internal fun OfficeView(file: File) {
    val tr = LocalWords.current
    val context = LocalContext.current
    var result by remember(file) { mutableStateOf<OfficeDocument?>(null) }
    var problem by remember(file) { mutableStateOf("") }
    LaunchedEffect(file) {
        try {
            result = withContext(Dispatchers.IO) { OfficeReader.load(file) }.also { data ->
                val empty = when (data) {
                    is WordDocument -> data.sections.isEmpty()
                    is SlideDeck -> data.pages.isEmpty()
                    is Workbook -> data.sheets.isEmpty()
                }
                if (empty) problem = tr(R.string.pilot_file_blank)
            }
        } catch (e: CancellationException) { throw e }
        catch (e: Exception) {
            problem = e.message?.takeIf { it.any { ch -> ch.code in 0x3400..0x9fff } } ?: tr(R.string.pilot_file_unavailable)
        }
    }
    if (problem.isNotEmpty()) {
        Column(Modifier.fillMaxSize().padding(24.dp),verticalArrangement=Arrangement.Center,horizontalAlignment=Alignment.CenterHorizontally) {
            Label(problem,14,C.sub)
            TextButton(onClick={context.viewer(file)}) { Text(tr(R.string.pilot_file_open_external)) }
        }
        return
    }
    when (val model = result) {
        null -> LinearProgressIndicator(Modifier.fillMaxWidth())
        is WordDocument -> WordView(file,model)
        is SlideDeck -> DeckView(file,model)
        is Workbook -> Sheets(model)
    }
}

@Composable
private fun EmbeddedPicture(file: File,asset: String,modifier: Modifier) {
    val bitmap by produceState<Bitmap?>(null,file,asset) {
        value = withContext(Dispatchers.IO) { runCatching { OfficePackage(file).use { it.image(asset) } }.getOrNull() }
    }
    bitmap?.let { Image(it.asImageBitmap(),asset.substringAfterLast('/'),modifier,contentScale=ContentScale.Fit) }
}

private val paperInk = Color(0xff202938)
private val rule = Color(0xffd4dbe4)

@Composable
private fun WordView(file: File,doc: WordDocument) {
    LazyColumn(Modifier.fillMaxSize().background(Color.White),contentPadding=PaddingValues(horizontal=20.dp,vertical=22.dp),
        verticalArrangement=Arrangement.spacedBy(10.dp)) {
        items(doc.sections) { block ->
            when (block) {
                is Paragraph -> {
                    val heading = block.heading
                    val scale = if (heading == 0) 15f else maxOf(16f,26f-heading*2f)
                    val text = remember(block) { buildAnnotatedString {
                        if (block.level != null) append("    ".repeat(block.level.coerceIn(0,8)) + "•  ")
                        for (run in block.runs) withStyle(SpanStyle(
                            color = run.color?.let { Color(it) } ?: paperInk,
                            fontSize = (run.size?.times(1.22f) ?: scale).coerceIn(7f,54f).sp,
                            fontWeight = if (run.bold || heading != 0) FontWeight.Bold else FontWeight.Normal,
                            fontStyle = if (run.italic) FontStyle.Italic else FontStyle.Normal,
                            textDecoration = if (run.underline) TextDecoration.Underline else TextDecoration.None
                        )) { append(run.text) }
                    } }
                    SelectionContainer {
                        Text(text,Modifier.fillMaxWidth().padding(top=if (heading > 0) 8.dp else 0.dp),
                            textAlign=when (block.align) {
                                "center" -> TextAlign.Center
                                "end","right" -> TextAlign.End
                                "both" -> TextAlign.Justify
                                else -> TextAlign.Start
                            },lineHeight=(scale*1.57f).sp,color=paperInk)
                    }
                }
                is Picture -> {
                    val aspect = if (block.height > 0 && block.width > 0)
                        Modifier.aspectRatio((block.width.toFloat()/block.height).coerceIn(.15f,8f)) else Modifier
                    EmbeddedPicture(file,block.asset,Modifier.fillMaxWidth().then(aspect))
                }
                is WordTable -> {
                    val cols = block.rows.maxOfOrNull { it.size }?.coerceAtLeast(1) ?: 1
                    BoxWithConstraints(Modifier.fillMaxWidth()) {
                        val cellWidth = maxOf(95.dp,maxWidth/cols)
                        Column(Modifier.horizontalScroll(rememberScrollState())) {
                            block.rows.forEachIndexed { i,row ->
                                Row(Modifier.height(IntrinsicSize.Min)) {
                                    for (col in 0 until cols) Box(Modifier.width(cellWidth).fillMaxHeight()
                                        .background(if (i==0) Color(0xfff0f4f9) else Color.White).border(.5.dp,rule)
                                        .padding(horizontal=7.dp,vertical=6.dp)) {
                                        SelectionContainer { Label(row.getOrNull(col).orEmpty(),13,paperInk,
                                            if (i==0) FontWeight.Medium else FontWeight.Normal) }
                                    }
                                }
                            }
                        }
                    }
                }
                PageBreak -> HorizontalDivider(thickness=8.dp,color=rule)
            }
        }
    }
}

@Composable
private fun DeckView(file: File,deck: SlideDeck) {
    var full by remember { mutableStateOf<Int?>(null) }
    LazyColumn(Modifier.fillMaxSize(),contentPadding=PaddingValues(horizontal=10.dp,vertical=8.dp),
        verticalArrangement=Arrangement.spacedBy(14.dp)) {
        itemsIndexed(deck.pages) { i,slide ->
            SlideCard(file,slide,deck.ratio,Modifier.fillMaxWidth().flatTap { full=i })
            Label("${i+1} / ${deck.pages.size}",11,C.sub,modifier=Modifier.fillMaxWidth().padding(6.dp),align=TextAlign.Center)
        }
    }
    val index = full
    if (index != null) androidx.compose.ui.window.Dialog(onDismissRequest={full=null},
        properties=androidx.compose.ui.window.DialogProperties(usePlatformDefaultWidth=false)) {
        val pager = androidx.compose.foundation.pager.rememberPagerState(index) { deck.pages.size }
        Box(Modifier.fillMaxSize().background(Color.Black)) {
            androidx.compose.foundation.pager.HorizontalPager(pager,Modifier.fillMaxSize()) { page ->
                Box(Modifier.fillMaxSize(),contentAlignment=Alignment.Center) {
                    SlideCard(file,deck.pages[page],deck.ratio,Modifier.fillMaxWidth().flatTap { full=null })
                }
            }
            TextButton(onClick={full=null},modifier=Modifier.align(Alignment.TopEnd).statusBarsPadding()) {
                Label("${pager.currentPage+1} / ${deck.pages.size}     ×",16,Color.White)
            }
        }
    }
}

@Composable
private fun SlideCard(file: File,slide: Slide,ratio: Float,modifier: Modifier) {
    BoxWithConstraints(modifier.aspectRatio(ratio).clipToBounds().background(slide.background?.let { Color(it) } ?: Color.White)) {
        val width = maxWidth
        val height = maxHeight
        val scale = LocalDensity.current.fontScale
        for (item in slide.items) {
            val font = (item.textSize*width.value).coerceIn(3f,120f)/scale
            val bg = item.background?.let { Color(it) }
            val ink = item.foreground?.let { Color(it) }
                ?: if ((bg ?: slide.background?.let { Color(it) } ?: Color.White).luminance() < .24) Color.White else paperInk
            val frame = Modifier.offset(width*item.left,height*item.top).size(width*item.width,height*item.height)
                .rotate(item.rotate).clip(if (item.ellipse) CircleShape else RectangleShape)
                .background(bg ?: Color.Transparent)
            Box(frame,contentAlignment=Alignment.CenterStart) {
                item.image?.let { EmbeddedPicture(file,it,Modifier.fillMaxSize()) }
                if (item.text.isNotBlank()) Text(item.text,Modifier.fillMaxWidth().padding(horizontal=width*.009f),
                    color=ink,fontSize=font.sp,lineHeight=(font*1.16f).sp,
                    fontWeight=if (item.bold) FontWeight.Bold else FontWeight.Normal,
                    textAlign=when (item.align) { "ctr" -> TextAlign.Center; "r" -> TextAlign.End; else -> TextAlign.Start },
                    style=TextStyle(platformStyle=PlatformTextStyle(includeFontPadding=false)))
            }
        }
    }
}

@Composable
private fun Sheets(book: Workbook) {
    var index by remember(book) { mutableIntStateOf(0) }
    Column(Modifier.fillMaxSize().background(Color.White).navigationBarsPadding()) {
        Box(Modifier.weight(1f)) { key(index) { Grid(book.sheets[index]) } }
        HorizontalDivider(color=rule)
        LazyRow(Modifier.fillMaxWidth()) {
            itemsIndexed(book.sheets) { i,item ->
                val active = index == i
                Column(Modifier.clickable { index=i }) {
                    Label(item.title,14,if (active) Color(0xff007745) else paperInk,FontWeight.Medium,
                        modifier=Modifier.padding(horizontal=16.dp,vertical=12.dp))
                    if (active) Box(Modifier.padding(start=12.dp).width(36.dp).height(3.dp).background(Color(0xff007745)))
                }
            }
        }
    }
}

@Composable
private fun Grid(sheet: Sheet) {
    val density = LocalDensity.current.density
    val columns = sheet.columns.coerceIn(1,16384)
    val offsets = remember(sheet) { IntArray(columns+1).also { v ->
        for (i in 0 until columns) v[i+1] = v[i] + (sheet.widths[i] ?: 108)
    } }
    var position by remember { mutableFloatStateOf(0f) }
    var selected by remember { mutableStateOf<Pair<Int,Int>?>(null) }
    val key = selected
    Column {
        if (key != null) {
            val (r,c) = key
            val cell = sheet.cells[r]?.get(c)
            val text = cell?.formula?.takeIf(String::isNotEmpty)?.let { "=$it" } ?: cell?.value.orEmpty()
            Row(Modifier.fillMaxWidth().padding(horizontal=10.dp,vertical=8.dp),verticalAlignment=Alignment.CenterVertically) {
                Label("${columnLabel(c)}${r+1}",13,Color(0xff007745),FontWeight.Bold,Modifier.width(64.dp))
                SelectionContainer { Label(text,14,paperInk,modifier=Modifier.horizontalScroll(rememberScrollState())) }
            }
        }
        BoxWithConstraints(Modifier.weight(1f).fillMaxWidth()) {
            val available = (maxWidth.value - 42).coerceAtLeast(1f)
            val limit = (offsets.last()-available).coerceAtLeast(0f)
            val scroll = rememberScrollableState { delta ->
                val before = position
                position = (position-delta/density).coerceIn(0f,limit)
                (before-position)*density
            }
            val left = position.coerceIn(0f,limit)
            val first = offsets.binarySearch(left.toInt()).let { if (it < 0) -it-2 else it }.coerceIn(0,columns-1)
            val last = offsets.binarySearch((left+available).toInt()).let { if (it < 0) -it-1 else it }.coerceIn(first+1,columns)
            @Composable fun gridRow(index: Int) {
                val heading = index == -1
                val cells = sheet.cells[index]
                val merge = sheet.merged[index]
                val gutter = Color(0xffecf1f6)
                val height = (sheet.heights[index] ?: if (heading) 32 else 29).dp
                Row(Modifier.height(height).fillMaxWidth()) {
                    Box(Modifier.width(42.dp).fillMaxHeight().background(gutter).border(.4.dp,rule),contentAlignment=Alignment.Center) {
                        Label(if (heading) "" else (index+1).toString(),11,paperInk)
                    }
                    Box(Modifier.fillMaxSize().clipToBounds()) {
                        var col = merge?.entries?.firstOrNull { it.key < first && it.value >= first }?.key ?: first
                        while (col < last) {
                            val at = col
                            val next = ((merge?.get(at) ?: at)+1).coerceIn(at+1,columns)
                            val cell = cells?.get(at)
                            val style = cell?.style
                            val active = key?.first == index && key.second == at
                            val bg = if (heading) gutter else style?.background?.let { Color(it) } ?: Color.White
                            Box(Modifier.offset(x=(offsets[at]-left).dp).requiredWidth((offsets[next]-offsets[at]).coerceAtMost(4000).dp)
                                .fillMaxHeight().background(bg).border(if (active) 1.5.dp else .4.dp,if(active) Color(0xff007745) else rule)
                                .clickable(enabled=!heading) { selected = index to at }.padding(horizontal=6.dp),
                                contentAlignment=Alignment.CenterStart) {
                                val align = when {
                                    heading || style?.align == "center" -> TextAlign.Center
                                    style?.align == "right" || cell?.numeric == true && style?.align.isNullOrBlank() -> TextAlign.End
                                    else -> TextAlign.Start
                                }
                                Label(if (heading) columnLabel(at) else cell?.value.orEmpty(),12.5,
                                    style?.foreground?.let { Color(it) } ?: paperInk,
                                    if (heading || style?.bold==true) FontWeight.Medium else FontWeight.Normal,
                                    Modifier.fillMaxWidth(),lines=if(style?.wrap==true) 6 else 1,align=align)
                            }
                            col = next
                        }
                    }
                }
            }
            Column(Modifier.fillMaxSize().scrollable(scroll,Orientation.Horizontal)) {
                gridRow(-1)
                LazyColumn(Modifier.fillMaxSize()) { items(sheet.rows.coerceAtLeast(1)) { gridRow(it) } }
            }
        }
    }
}
