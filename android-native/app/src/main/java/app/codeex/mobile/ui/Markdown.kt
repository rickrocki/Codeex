package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.platform.*
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import kotlinx.coroutines.*

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import org.commonmark.ext.autolink.AutolinkExtension
import org.commonmark.ext.gfm.strikethrough.Strikethrough
import org.commonmark.ext.gfm.strikethrough.StrikethroughExtension
import org.commonmark.ext.gfm.tables.*
import org.commonmark.node.*
import org.commonmark.node.Image as MdImage
import org.commonmark.node.Text as MdText
import org.commonmark.parser.Parser

private val markdown = Parser.builder().extensions(
    listOf(TablesExtension.create(), StrikethroughExtension.create(), AutolinkExtension.create())
).build()

fun Context.copyText(text: String) {
    val tr = appWords()
    try {
        getSystemService(ClipboardManager::class.java).setPrimaryClip(ClipData.newPlainText("Pilot", text))
    } catch (_:RuntimeException) {
        android.widget.Toast.makeText(this,tr(R.string.pilot_copy_failed),android.widget.Toast.LENGTH_SHORT).show()
    }
}

fun Context.shareText(text: String) {
    val tr = appWords()
    startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain")
        .putExtra(Intent.EXTRA_TEXT, text), tr(R.string.ui_artifacts_action_share)))
}

private fun Node.children(): List<Node> = generateSequence(firstChild) { it.next }.toList()

private fun Node.plain(): String = when (this) {
    is MdText -> literal
    is Code -> literal
    is HardLineBreak, is SoftLineBreak -> "\n"
    else -> children().joinToString("") { it.plain() }
}

internal fun spokenAnswer(markup: String): String = markdown.parse(markup).children()
    .joinToString("\n") { it.plain() }.trim()

private fun AnnotatedString.Builder.span(node: Node, c: Colors, visit: (String, String) -> Unit) {
    when (node) {
        is MdText -> append(node.literal)
        is HardLineBreak, is SoftLineBreak -> append('\n')
        is HtmlInline -> if (node.literal.startsWith("<br", true)) append('\n') else append(node.literal)
        is Link -> {
            val label = node.plain()
            withLink(LinkAnnotation.Clickable(node.destination,
                TextLinkStyles(style = SpanStyle(color = c.blue)),
                linkInteractionListener = { visit(node.destination, label) })) { append(label) }
        }
        is MdImage -> Unit
        is Code -> withStyle(SpanStyle(background = c.soft, color = c.text, fontFamily = FontFamily.Monospace,
            fontSize = 14.sp)) { append(" ${node.literal} ") }
        else -> {
            val style = when (node) {
                is StrongEmphasis -> SpanStyle(fontWeight = FontWeight.Bold)
                is Emphasis -> SpanStyle(fontStyle = FontStyle.Italic)
                is Strikethrough -> SpanStyle(textDecoration = TextDecoration.LineThrough)
                else -> SpanStyle()
            }
            withStyle(style) { for (child in node.children()) span(child, c, visit) }
        }
    }
}

private fun linksOf(node: Node, key: ThreadKey): List<RemoteFile> {
    val links = mutableListOf<RemoteFile>()
    node.accept(object : AbstractVisitor() {
        override fun visit(link: Link) {
            if (!link.destination.startsWith("http:", true) && !link.destination.startsWith("https:", true) &&
                !link.destination.startsWith("#")) links += RemoteFile.link(key, link.destination, link.plain())
        }
        override fun visit(image: MdImage) { links += RemoteFile.link(key, image.destination, image.plain()).copy(image = true) }
    })
    return links
}

fun messageFiles(key: ThreadKey, row: Message): List<RemoteFile> {
    val links = if ("](" in row.text) linksOf(markdown.parse(row.text),key) else emptyList()
    val linked = links.mapTo(hashSetOf()) { it.identity }
    val paths = row.files.map { RemoteFile.fromBlock(key, it) } +
        row.blocks.filter { it.str("type") in listOf("image","file","attachment") }.map { RemoteFile.fromBlock(key, it) } +
        links
    return paths.filter { it.path.isNotBlank() || it.attachment.isNotBlank() || it.inline.isNotEmpty() }.distinctBy { it.identity }
        .map { if (!row.user && it.identity in linked) it.copy(linked=true) else it }
}

fun outlineFiles(key: ThreadKey, rows: List<Message>): List<RemoteFile> {
    val index = linkedMapOf<String,RemoteFile>()
    for (message in rows) {
        if (message.user || message.kind.isNotEmpty()) continue
        for (file in messageFiles(key,message)) {
            if (file.path.startsWith("https://") || file.path.startsWith("http://")) continue
            index.remove(file.identity)
            index[file.identity] = file
        }
    }
    return index.values.toList().asReversed()
}

@Composable
fun Markdown(text: String, key: ThreadKey,answerScope:String="Remote") {
    val p = P
    val parsed = remember(text) { markdown.parse(mathBlocks(text)) }
    val style=answerLook(p.options,answerScope)
    val color=style.color
    Scale(style.scale) {
        CompositionLocalProvider(LocalAnswerLook provides style) {
            SelectionContainer {
                Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
                    for (node in parsed.children()) MarkdownBlock(node, key, color)
                }
            }
        }
    }
}

@Composable
private fun MarkdownBlock(row: Node, key: ThreadKey, tint: Color) {
    val p = P
    val c = C
    when (row) {
        is FencedCodeBlock -> when(app.codeex.mobile.rich.RichSpec.language(row.info.orEmpty())) {
            "latex","tex","math" -> DisplayFormula(row.literal.trim(),tint)
            "dsh-ui","schemajson","mermaid","echarts","echart","svg" -> RichPanel(key,row.info.orEmpty(),row.literal.trimEnd('\n'))
            else -> CodeBox(row.info.orEmpty(), row.literal.trimEnd('\n'))
        }
        is IndentedCodeBlock -> CodeBox("", row.literal.trimEnd('\n'))
        is ThematicBreak -> Line()
        is HtmlBlock -> Label(row.literal, 15, tint, height = 25)
        is TableBlock -> Table(row, key)
        is ListBlock -> Column {
            row.children().forEachIndexed { i, item ->
                Row {
                    if (row is OrderedList) Label("${i + (row.markerStartNumber ?: 1)}.",
                        14,c.muted,modifier=Modifier.widthIn(min = 28.dp).padding(end=6.dp),height=25)
                    else Box(Modifier.width(9.dp).height(25.dp),contentAlignment=Alignment.CenterStart) {
                        Box(Modifier.size(5.5.dp).background(c.sub,CircleShape))
                    }
                    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        for (element in item.children()) MarkdownBlock(element, key, tint)
                    }
                }
            }
        }
        is BlockQuote -> Row(Modifier.height(IntrinsicSize.Min)) {
            Box(Modifier.fillMaxHeight().width(3.dp).background(c.divider, CircleShape))
            Column(Modifier.padding(start = 10.dp,top = 7.dp,bottom = 7.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp)) { row.children().forEach { MarkdownBlock(it, key, c.sub) } }
        }
        else -> {
            val font = if (row is Heading) (24 - row.level * 2).coerceAtLeast(16) else 14
            val rich = remember(row, c, key) { buildAnnotatedString {
                span(row, c) { raw, label -> p.visit(RemoteFile.link(key, raw, label)) }
            } }
            if (rich.isNotEmpty()) FormulaText(rich,font,tint,row is Heading)
            val pictures = remember(row) {
                buildList<MdImage> {
                    row.accept(object : AbstractVisitor() {
                        override fun visit(image: MdImage) { add(image) }
                    })
                }
            }
            pictures.forEach { InlinePicture(RemoteFile.link(key, it.destination, it.plain()).copy(image = true)) }
        }
    }
}

private val token = Regex("""(?m)("[^"\n]*"|'[^'\n]*'|//[^\n]*|#[^\n]*|\b(?:class|fun|var|val|return|let|const|import|if|else|for|in|while|from|def|async|await|new|true|false|null|function|public|private|void|use|fn|struct|int|String)\b|\b\d+\.?\d*\b)""")

internal fun highlightSource(value:String,c:Colors):AnnotatedString = buildAnnotatedString {
    append(value)
    if (value.length < 120000) token.findAll(value).forEach { match ->
        val v = match.value
        val color = when {
            v.startsWith("#") || v.startsWith("//") -> c.muted
            v.first().isDigit() -> if (c.dark) Color(0xff82daca) else Color(0xff128558)
            v.first() in "\"'" -> if (c.dark) Color(0xffd4c37e) else Color(0xff9b5d22)
            else -> if (c.dark) Color(0xffe6a9f9) else Color(0xffbd32bc)
        }
        addStyle(SpanStyle(color = color), match.range.first, match.range.last + 1)
    }
}

@Composable
fun CodeBox(info: String, value: String) {
    val tr = LocalWords.current
    val c = C
    val context = LocalContext.current
    val title = when (val lang = info.substringBefore(' ')) {
        "js" -> "JavaScript"
        "ts" -> "TypeScript"
        "py" -> "Python"
        "kt" -> "Kotlin"
        else -> lang.ifEmpty { tr(R.string.ui_chat_tool_variant_code) }
    }
    val highlighted = remember(value, c) { highlightSource(value,c) }
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(c.soft)) {
        Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            Label(title, 12, c.sub, modifier = Modifier.weight(1f), lines = 1)
            Action(R.drawable.ic_copyoutline16, tr(R.string.pilot_copy_code), 15, box = 32) { context.copyText(value) }
        }
        Line()
        Text(highlighted, Modifier.horizontalScroll(rememberScrollState()).padding(16.dp), c.text, 14.sp,
            fontFamily = FontFamily.Monospace, lineHeight = 21.sp)
    }
}

@Composable
private fun Table(block: TableBlock, key: ThreadKey) {
    val tr = LocalWords.current
    val p = P
    val c = C
    val context = LocalContext.current
    var full by remember { mutableStateOf(false) }
    var wrap by remember { mutableStateOf(true) }
    val rows = remember(block) { block.children().flatMap { it.children() }.map { it.children().filterIsInstance<TableCell>() } }
    val cols = rows.maxOfOrNull { it.size }?.coerceAtLeast(1) ?: 1
    @Composable fun Content() {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
            Label(if (full) tr(R.string.pilot_leave_fullscreen) else tr(R.string.ui_chat_table_open), 12, c.accent, modifier = Modifier.flatTap { full = !full }.padding(8.dp))
            Label(if (wrap) tr(R.string.ui_chat_markdown_wrap) else tr(R.string.pilot_scroll_horizontal), 12, c.sub, modifier = Modifier.flatTap { wrap = !wrap }.padding(8.dp))
            if (full) Action(R.drawable.ic_copyoutline16, tr(R.string.pilot_copy_table), 16, box = 32) {
                context.copyText(rows.joinToString("\n") { row -> row.joinToString("\t") { it.plain() } })
            }
        }
        Column(if (wrap) Modifier.fillMaxWidth() else Modifier.horizontalScroll(rememberScrollState())) {
            for (row in rows) {
                Row {
                    row.forEach { cell ->
                        val text = remember(cell,c) { buildAnnotatedString {
                            span(cell, c) { link, caption -> p.visit(RemoteFile.link(key, link, caption)) }
                        } }
                        Text(text, (if (wrap) Modifier.weight(1f) else Modifier.width(180.dp)).padding(horizontal = 14.dp, vertical = 9.dp),
                            c.text, 13.sp, fontWeight = if (cell.isHeader) FontWeight.Bold else FontWeight.Normal,
                            textAlign = when (cell.alignment) {
                                TableCell.Alignment.CENTER -> TextAlign.Center
                                TableCell.Alignment.RIGHT -> TextAlign.End
                                else -> TextAlign.Start
                            })
                    }
                }
                Line()
            }
        }
    }
    if (full) Dialog(onDismissRequest = { full = false }, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(Modifier.fillMaxSize().background(c.background).systemBarsPadding().verticalScroll(rememberScrollState())
            .padding(14.dp)) { Content() }
    } else Content()
}
