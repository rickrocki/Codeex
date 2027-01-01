package app.codeex.mobile.files

import java.io.File
import java.nio.ByteBuffer
import java.nio.CharBuffer

/** The original text, including line endings, is kept for Copy. Layout uses bounded visual rows. */
class SourceText private constructor(
    val text:String,
    val lines:List<SourceLine>,
    val truncated:Boolean
) {
    val canHighlight get()=text.length<=120000 && !truncated
    val canCopy get()=!truncated && text.length<=350000

    fun matches(needle:String,limit:Int=10000):List<SourceHit> {
        if(needle.isEmpty() || needle.length>512 || limit<=0) return emptyList()
        val result=ArrayList<SourceHit>()
        lines.forEachIndexed { i,line ->
            var next=0
            while(next<line.value.length) {
                val start=line.value.indexOf(needle,next,ignoreCase=true)
                if(start<0) break
                next=start+needle.length
                result+=SourceHit(i,start,next)
                if(result.size>=limit) return result
            }
        }
        return result
    }

    companion object {
        private const val MAX_BYTES=4*1024*1024
        private const val MAX_ROWS=100000
        private const val MAX_WIDTH=2048

        fun read(file:File):SourceText? {
            val bytes=ByteArray(file.length().coerceIn(0L,MAX_BYTES.toLong()).toInt())
            var count=0
            file.inputStream().buffered().use {input->
                while(count<bytes.size) {
                    val n=input.read(bytes,count,bytes.size-count)
                    if(n<0) break
                    count+=n
                }
            }
            val cut=file.length()>count
            val utf16=count>=2 && (bytes[0]==0xff.toByte() && bytes[1]==0xfe.toByte() ||
                bytes[0]==0xfe.toByte() && bytes[1]==0xff.toByte())
            val charset=if(utf16) Charsets.UTF_16 else Charsets.UTF_8
            // Allow a partial last codepoint only when we deliberately truncated the file.
            val chars=CharBuffer.allocate(count)
            val result=charset.newDecoder().decode(ByteBuffer.wrap(bytes,0,count),chars,!cut)
            if(result.isError || result.isOverflow) return null
            chars.flip()
            val body=chars.toString().removePrefix("\uFEFF")
            if('\u0000' in body || body.take(8192).count {it<' ' && it !in "\t\r\n\u000c"}>8) return null
            return parse(body,cut)
        }

        internal fun parse(body:String,truncated:Boolean=false):SourceText {
            val rows=ArrayList<SourceLine>()
            var line=1
            for(value in body.lineSequence()) {
                var start=0
                do {
                    if(rows.size>=MAX_ROWS) return SourceText(body,rows,true)
                    var end=minOf(value.length,start+MAX_WIDTH)
                    if(end<value.length && value[end-1].isHighSurrogate()) end--
                    rows+=SourceLine(if(start==0) line else null,value.substring(start,end))
                    start=end
                } while(start<value.length)
                line++
            }
            return SourceText(body,rows,truncated)
        }
    }
}

data class SourceLine(val number:Int?,val value:String)
data class SourceHit(val row:Int,val start:Int,val end:Int)

fun canReadText(name:String,mediaType:String):Boolean {
    val ext=name.substringAfterLast('.',"").lowercase()
    return mediaType.startsWith("text/") || name.lowercase() in setOf("readme","makefile","license","gradlew","dockerfile",".gitignore",".env") ||
        ext in setOf("md","markdown","mdx","kt","kts","js","jsx","ts","tsx","cjs","mjs","json","jsonl",
            "css","scss","html","htm","xhtml","vue","xml","csv","tsv","yml","yaml","log","py","pyi","java",
            "go","rs","c","h","m","mm","cpp","hpp","cc","cs","swift","php","lua","dart","sql","gradle",
            "sh","bat","ps1","rb","diff","patch","conf","ini","toml","txt","properties","srt","vtt","tex")
}
