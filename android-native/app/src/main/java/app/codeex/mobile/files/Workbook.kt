package app.codeex.mobile.files

import java.text.DecimalFormat
import java.text.DecimalFormatSymbols
import java.text.SimpleDateFormat
import java.util.*

data class CellStyle(val foreground: Int? = null, val background: Int? = null, val bold: Boolean = false,
                     val format: String = "",val align: String = "",val wrap: Boolean = false)
data class Cell(val value: String,val style: CellStyle,val formula: String,val numeric: Boolean)
data class Sheet(val title: String,val cells: Map<Int,Map<Int,Cell>>,val columns: Int,val rows: Int,
                 val widths: Map<Int,Int>,val heights: Map<Int,Int>,val merged: Map<Int,Map<Int,Int>>)

fun columnLabel(index: Int): String {
    var at = index + 1
    return buildString {
        while (at > 0) {
            at--
            append('A'+(at%26))
            at /= 26
        }
    }.reversed()
}

private fun column(ref: String): Int {
    var num = 0
    for (ch in ref.uppercase(Locale.ROOT)) {
        if (ch !in 'A'..'Z' || num > 16384) break
        num = num * 26 + (ch-'A'+1)
    }
    return (num - 1).coerceIn(-1,16383)
}

private val standard = mapOf(1 to "0",2 to "0.00",3 to "#,##0",4 to "#,##0.00",9 to "0%",10 to "0.00%",
    14 to "yyyy-MM-dd",15 to "yyyy-MM-dd",16 to "MM-dd",17 to "yyyy-MM",18 to "HH:mm",19 to "HH:mm:ss",
    20 to "HH:mm",21 to "HH:mm:ss",22 to "yyyy-MM-dd HH:mm",45 to "mm:ss",46 to "HH:mm:ss",
    49 to "@")

internal fun displayCell(text: String,format: String,from1904: Boolean): String {
    if (format.isBlank() || format == "General" || format == "@") return text
    val num = text.toDoubleOrNull()?.takeIf(Double::isFinite) ?: return text
    val simple = format.substringBefore(';').replace(Regex("\\[[^]]*]|\"[^\"]*\"|\\\\."),"")
    if (simple.contains(Regex("(?i)[ydhs]")) && num in 0.0..2958465.0) {
        val pattern = when {
            format in standard.values -> format
            'h' in simple.lowercase() && 'd' in simple.lowercase() -> "yyyy-MM-dd HH:mm"
            'h' in simple.lowercase() -> "HH:mm:ss"
            else -> "yyyy-MM-dd"
        }
        val days = if (from1904) 24107 else if (num < 60) 25568 else 25569
        return SimpleDateFormat(pattern,Locale.ROOT).apply { timeZone = TimeZone.getTimeZone("UTC") }
            .format(Date(((num-days)*86400000.0).toLong()))
    }
    val numeric = simple.filter { it in "#0.,%" }.take(36)
    if ('0' !in numeric && '#' !in numeric) return text
    return runCatching { DecimalFormat(numeric,DecimalFormatSymbols(Locale.ROOT)).format(num) }.getOrDefault(text)
}

private fun OfficePackage.cellStyles(): List<CellStyle> {
    val root = root("xl/styles.xml") ?: return emptyList()
    val fonts = root.child("fonts")?.children.orEmpty()
    val fills = root.child("fills")?.children.orEmpty()
    val formats = root.child("numFmts")?.children.orEmpty().associate { it["numFmtId"] to it["formatCode"] }
    return root.child("cellXfs")?.children.orEmpty().map { style ->
        val font = fonts.getOrNull(style["fontId"].toIntOrNull() ?: 0)
        val fill = fills.getOrNull(style["fillId"].toIntOrNull() ?: 0)
        val align = style.child("alignment")
        val id = style["numFmtId"]
        CellStyle(rgb(font?.child("color")?.get("rgb").orEmpty()),
            rgb(fill?.child("patternFill")?.child("fgColor")?.get("rgb").orEmpty()),
            font?.child("b") != null, formats[id] ?: standard[id.toIntOrNull()].orEmpty(),
            align?.get("horizontal").orEmpty(),align?.get("wrapText") == "1")
    }
}

internal fun OfficePackage.workbook(): Workbook {
    val book = "xl/workbook.xml"
    val header = root(book)
    val refs = references(book)
    val from1904 = header?.child("workbookPr")?.get("date1904") in setOf("1","true")
    val sheets = header?.child("sheets")?.children.orEmpty().mapNotNull { info ->
        refs[info["r:id"]]?.let { info["name"] to it }
    }.ifEmpty { names().filter { it.matches(Regex("xl/worksheets/sheet\\d+\\.xml")) }
        .sortedBy { it.substringAfterLast("sheet").substringBefore('.').toIntOrNull() }
        .mapIndexed { i,path -> "工作表 ${i+1}" to path }.toList() }
    val shared = mutableListOf<String>()
    read("xl/sharedStrings.xml","si") { shared += it.content() }
    val formats = cellStyles()
    val normal = CellStyle()
    return Workbook(sheets.map { (name,path) ->
        val cells = mutableMapOf<Int,Map<Int,Cell>>()
        val widths = mutableMapOf<Int,Int>()
        val heights = mutableMapOf<Int,Int>()
        val merges = mutableMapOf<Int,MutableMap<Int,Int>>()
        var columns = 1
        var rows = 0
        read(path,"row","col","mergeCell") { node ->
            when (node.name) {
                "col" -> {
                    val width = node["width"].toFloatOrNull()?.takeIf(Float::isFinite) ?: return@read
                    val min = node["min"].toIntOrNull() ?: 1
                    val max = node["max"].toIntOrNull() ?: min
                    if (min in 1..16384 && max in min..16384 && max - min < 512)
                        for (i in min..max) widths[i-1] = (width*8+8).toInt().coerceIn(36,500)
                }
                "mergeCell" -> {
                    val ref = node["ref"]
                    val first = ref.substringBefore(':')
                    val row = first.filter(Char::isDigit).toIntOrNull() ?: return@read
                    val start = column(first)
                    val end = column(ref.substringAfter(':'))
                    if (start >= 0 && end > start) {
                        merges.getOrPut(row-1){ mutableMapOf() }[start] = end
                        columns = maxOf(columns,end+1)
                    }
                }
                else -> {
                    val number = node["r"].toIntOrNull() ?: (rows+1)
                    if (number !in 1..1048576) return@read
                    val at = number-1
                    rows = maxOf(rows,number)
                    node["ht"].toFloatOrNull()?.let { heights[at] = (it * 1.33f).toInt().coerceIn(27,260) }
                    val data = mutableMapOf<Int,Cell>()
                    var prior = -1
                    for (cell in node.children.filter { it.name == "c" }) {
                        val col = column(cell["r"]).takeIf { it >= 0 } ?: prior+1
                        prior = col
                        val style = formats.getOrNull(cell["s"].toIntOrNull() ?: 0) ?: normal
                        val raw = cell.child("v")?.text.orEmpty()
                        val formula = cell.child("f")?.text.orEmpty()
                        val text = when (cell["t"]) {
                            "s" -> shared.getOrNull(raw.toIntOrNull() ?: -1).orEmpty()
                            "inlineStr" -> cell.child("is")?.content().orEmpty()
                            "b" -> if (raw=="1") "TRUE" else "FALSE"
                            "","n" -> displayCell(raw,style.format,from1904)
                            else -> raw
                        }.ifBlank { if (formula.isNotEmpty()) "=$formula" else "" }
                        data[col] = Cell(text,style,formula,cell["t"] in listOf("","n"))
                        columns = maxOf(columns,col+1)
                    }
                    if (data.isNotEmpty()) cells[at] = data
                }
            }
        }
        Sheet(name,cells,columns,rows,widths,heights,merges)
    })
}
