package app.codeex.mobile.files

import java.io.File

sealed interface OfficeDocument
data class WordDocument(val sections: List<WordBlock>) : OfficeDocument
data class SlideDeck(val ratio: Float,val pages: List<Slide>) : OfficeDocument
data class Workbook(val sheets: List<Sheet>) : OfficeDocument

data class WordRun(val text: String,val bold: Boolean,val italic: Boolean,val underline: Boolean,
                   val size: Float?,val color: Int?)
sealed interface WordBlock
data class Paragraph(val runs: List<WordRun>,val align: String,val heading: Int,val level: Int?) : WordBlock
data class Picture(val asset: String,val width: Long,val height: Long) : WordBlock
data class WordTable(val rows: List<List<String>>) : WordBlock
data object PageBreak : WordBlock

data class Slide(val background: Int?,val items: List<SlideItem>)
data class SlideItem(
    val left: Float,val top: Float,val width: Float,val height: Float,val rotate: Float,
    val background: Int?,val foreground: Int?,val text: String,val textSize: Float,
    val bold: Boolean,val align: String,val image: String?,val ellipse: Boolean
)

internal fun rgb(value: String): Int? {
    val digits = value.trim().removePrefix("#")
    if (digits.length !in listOf(6,8)) return null
    return digits.takeLast(6).toIntOrNull(16)?.or(0xff000000.toInt())
}

object OfficeReader {
    fun load(file: File): OfficeDocument = OfficePackage(file).use { source ->
        when (file.extension.lowercase()) {
            "docx" -> word(source)
            "pptx" -> slides(source)
            "xlsx" -> source.workbook()
            else -> error("无法读取这份文档")
        }
    }

    private fun word(source: OfficePackage): WordDocument {
        val path = "word/document.xml"
        val links = source.references(path)
        val items = arrayListOf<WordBlock>()
        source.read(path,"p","tbl") { body ->
            if (body.name == "tbl") {
                val rows = body.children.filter { it.name == "tr" }.map { row ->
                    row.children.filter { it.name == "tc" }.map { cell ->
                        cell.children.filter { it.name == "p" }.joinToString("\n") { it.content() }
                    }
                }
                if (rows.isNotEmpty()) items.add(WordTable(rows))
                return@read
            }
            val style = body.child("pPr")
            val name = style?.value("pStyle").orEmpty().lowercase()
            val heading = when {
                name == "title" -> 1
                name.startsWith("heading") || name.startsWith("标题") ->
                    name.filter(Char::isDigit).toIntOrNull()?.coerceIn(1,6) ?: 2
                else -> 0
            }
            val align = style?.value("jc").orEmpty()
            val level = style?.child("numPr")?.value("ilvl")?.toIntOrNull()
            val runs = mutableListOf<WordRun>()
            fun flush() {
                if (runs.isNotEmpty()) {
                    items.add(Paragraph(runs.toList(),align,heading,level))
                    runs.clear()
                }
            }
            for (run in body.descendants("r")) {
                val props = run.child("rPr")
                fun has(prop: String) = props?.child(prop)?.get("val")?.let { it !in setOf("none","false","0") } == true
                for (part in run.children) {
                    val text = when (part.name) {
                        "br","cr" -> if (part["type"] == "page") {
                            flush()
                            items.add(PageBreak)
                            continue
                        } else "\n"
                        "tab" -> "\t"
                        "t" -> part.text
                        "drawing","pict" -> {
                            val size = part.descendants("extent").firstOrNull()
                            val rid = part.descendants("blip").firstOrNull()?.get("embed")
                                ?: part.descendants("imagedata").firstOrNull()?.get("id")
                            val asset = links[rid] ?: continue
                            flush()
                            items.add(Picture(asset,size?.get("cx")?.toLongOrNull() ?: 0,size?.get("cy")?.toLongOrNull() ?: 0))
                            continue
                        }
                        else -> continue
                    }
                    runs.add(WordRun(text,has("b"),has("i"),has("u"),props?.value("sz")?.toFloatOrNull()?.div(2),
                        rgb(props?.value("color").orEmpty())))
                }
            }
            flush()
        }
        return WordDocument(items)
    }

    private fun slides(source: OfficePackage): SlideDeck {
        val path = "ppt/presentation.xml"
        val presentation = source.root(path)
        val size = presentation?.child("sldSz")
        val width = size?.get("cx")?.toFloatOrNull()?.coerceAtLeast(1f) ?: 12192000f
        val height = size?.get("cy")?.toFloatOrNull()?.coerceAtLeast(1f) ?: 6858000f
        val relationships = source.references(path)
        val order = presentation?.child("sldIdLst")?.children?.mapNotNull { relationships[it["r:id"]] }.orEmpty()
            .ifEmpty { source.names().filter { it.matches(Regex("ppt/slides/slide[0-9]+[.]xml")) }
                .sortedBy { it.substringAfterLast("slide").substringBefore('.').toIntOrNull() }.toList() }
        val palette = source.root("ppt/theme/theme1.xml")?.descendants("clrScheme")?.firstOrNull()?.children
            ?.associate { color -> color.name to rgb(color.child("srgbClr")?.get("val") ?: color.child("sysClr")?.get("lastClr").orEmpty()) }
            .orEmpty()
        fun fill(node: DocNode?): Int? {
            if (node == null) return null
            val value = node.child("solidFill") ?: return null
            return rgb(value.value("srgbClr")) ?: palette[value.value("schemeClr")]
        }
        val pages = order.mapNotNull { slidePath ->
            val slide = source.root(slidePath)?.child("cSld") ?: return@mapNotNull null
            val links = source.references(slidePath)
            val layout = links.values.firstOrNull { "/slideLayouts/" in it }?.let { source.root(it) }
            val placeholders = layout?.descendants("sp")?.toList().orEmpty()
            val items = ArrayList<SlideItem>()
            for (shape in slide.child("spTree")?.children.orEmpty()) {
                if (shape.name !in listOf("sp","pic","graphicFrame","cxnSp")) continue
                val placeholder = shape.descendants("ph").firstOrNull()
                val inherited = if (placeholder == null) null else placeholders.firstOrNull { test ->
                    val ph = test.descendants("ph").firstOrNull()
                    ph != null && (if (placeholder["idx"].isNotBlank()) ph["idx"] == placeholder["idx"]
                        else ph["type"] == placeholder["type"])
                }
                val style = shape.child("spPr")
                val transform = style?.child("xfrm") ?: shape.child("xfrm") ?: inherited?.child("spPr")?.child("xfrm")
                fun ratio(part: String,key: String,scale: Float,default: Float) =
                    transform?.child(part)?.get(key)?.toFloatOrNull()?.div(scale)?.takeIf(Float::isFinite)?.coerceIn(-3f,3f) ?: default
                val title = placeholder?.get("type") in listOf("title","ctrTitle")
                val format = shape.descendants("rPr").firstOrNull()
                val font = (format?.get("sz")?.toFloatOrNull()?.div(100f) ?: if (title) 36f else 18f)
                val text = shape.descendants("p").map { it.content() }.joinToString("\n")
                items += SlideItem(ratio("off","x",width,.06f),ratio("off","y",height,if(title) .06f else .25f),
                    ratio("ext","cx",width,.88f).coerceAtLeast(.005f),ratio("ext","cy",height,if(title) .17f else .7f).coerceAtLeast(.005f),
                    (transform?.get("rot")?.toFloatOrNull() ?: 0f)/60000,fill(style),fill(format),text,
                    font * 12700f / width,format?.get("b") == "1" || title,
                    shape.descendants("pPr").firstOrNull()?.get("algn").orEmpty(),
                    links[shape.descendants("blip").firstOrNull()?.get("embed")],
                    style?.child("prstGeom")?.get("prst") == "ellipse")
            }
            Slide(fill(slide.child("bg")?.child("bgPr")),items)
        }
        return SlideDeck((width/height).coerceIn(.4f,4f),pages)
    }
}
