package app.codeex.mobile.core

import java.util.Locale

data class Caption(val start:Int,val end:Int,val text:String)
fun mediaTime(time:Int):String {
    val seconds=(time/1000).coerceAtLeast(0)
    return if (seconds>=3600) String.format(Locale.ROOT,"%d:%02d:%02d",seconds/3600,seconds/60%60,seconds%60)
    else String.format(Locale.ROOT,"%02d:%02d",seconds/60,seconds%60)
}
object Captions {
    private val clock=Regex("""^(?:(\d{1,3}):)?([0-5]?\d):([0-5]\d)(?:[.,](\d{1,3}))?$""")
    private val tag=Regex("""</?(?:c(?:\.[^>]*)?|b|i|u|v|ruby|rt|lang|font)(?:\s[^>]*)?>""",RegexOption.IGNORE_CASE)
    private val cueBreak=Regex("""\n[ \t]*\n+""")
    private fun millis(value:String):Int? {
        val parts=clock.matchEntire(value.trim().substringBefore(' '))?.groupValues ?: return null
        return (((parts[1].toIntOrNull() ?: 0)*60+parts[2].toInt())*60+parts[3].toInt())*1000+
            parts[4].padEnd(3,'0').toInt()
    }
    fun parse(raw:String):List<Caption> {
        if(raw.length>3*1024*1024) return emptyList()
        val blocks=cueBreak.splitToSequence(raw.removePrefix("\uFEFF").replace("\r\n","\n").replace('\r','\n'))
        return blocks.take(16000).mapNotNull { block ->
            val lines=block.lineSequence().take(38).toList()
            if (lines.firstOrNull()?.startsWith("NOTE")==true) return@mapNotNull null
            val i=lines.indexOfFirst { "-->" in it }
            if (i<0 || i>=lines.lastIndex) return@mapNotNull null
            val start=millis(lines[i].substringBefore("-->")) ?: return@mapNotNull null
            val end=millis(lines[i].substringAfter("-->")) ?: return@mapNotNull null
            if(end<=start) return@mapNotNull null
            val text=lines.drop(i+1).joinToString("\n").take(5000).replace(tag,"")
                .replace("&amp;","&").replace("&lt;","<").replace("&gt;",">").trim()
            if(text.isBlank()) null else Caption(start,end,text)
        }.sortedBy { it.start }.toList()
    }
    fun current(rows:List<Caption>,ms:Int):Int {
        var low=0
        var high=rows.lastIndex
        while(low<=high) {
            val mid=(low+high) ushr 1
            if (rows[mid].start<=ms) low=mid+1 else high=mid-1
        }
        return if(high>=0 && ms<rows[high].end) high else -1
    }
}
