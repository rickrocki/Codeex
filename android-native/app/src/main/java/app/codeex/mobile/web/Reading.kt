package app.codeex.mobile.web

import okio.ByteString.Companion.decodeBase64
import org.jsoup.Jsoup
import java.io.ByteArrayOutputStream
import java.io.File

data class Paragraph(val text:String,val level:Int=0)
data class ArticleHit(val paragraph:Int,val offset:Int,val end:Int)

data class Article(val title:String,val paragraphs:List<Paragraph>) {
    fun find(query:String,matchCase:Boolean=false,whole:Boolean=false):List<ArticleHit> {
        if(query.isEmpty() || query.length>500) return emptyList()
        val matches=ArrayList<ArticleHit>()
        for((index,row) in paragraphs.withIndex()) {
            val text=row.text
            var offset=0
            fun word(pos:Int)=text.getOrNull(pos)?.let {it.isLetterOrDigit() || it=='_'}==true
            while(offset<text.length) {
                val first=text.indexOf(query,offset,ignoreCase=!matchCase)
                if(first<0) break
                offset=first+query.length
                if(!whole || (!word(first-1) && !word(offset))) matches.add(ArticleHit(index,first,offset))
                if(matches.size==5000) return matches
            }
        }
        return matches
    }

    companion object {
        /** Read the HTML part of the current WebView snapshot locally. No network fetch or page script. */
        fun fromArchive(file:File):Article? {
            if(!file.isFile || file.length()==0L) return null
            val bytes=ByteArray(minOf(file.length(),6L*1024*1024).toInt())
            java.io.DataInputStream(file.inputStream().buffered()).use {it.readFully(bytes)}
            val decoded=archiveHtml(bytes)?:return null
            return parse(decoded)
        }

        internal fun archiveHtml(bytes:ByteArray):String? {
            val raw=bytes.toString(Charsets.ISO_8859_1).replace("\r\n","\n")
            val boundary=Regex("""(?i)boundary\s*=\s*"?([^"\s;]{1,160})""").find(raw.take(12000))?.groupValues?.get(1)?:return null
            val marker="--$boundary"
            var begin=raw.indexOf(marker)
            repeat(20) {
                if(begin<0) return null
                begin+=marker.length
                val end=raw.indexOf(marker,begin)
                if(end<0) return null
                val headers=raw.substring(begin,minOf(end,begin+8192)).substringBefore("\n\n")
                if(headers.contains("Content-Type: text/html",true)) {
                    val body=raw.substring(begin+headers.length,end).trimStart('\n').trimEnd('\n')
                    val charset=Regex("""(?i)charset\s*=\s*"?([a-z0-9_-]{2,30})""").find(headers)?.groupValues?.get(1)
                    val data=when {
                        headers.contains("quoted-printable",true) -> unquote(body)
                        headers.contains("base64",true) -> body.decodeBase64()?.toByteArray() ?: return null
                        else -> body.toByteArray(Charsets.ISO_8859_1)
                    }
                    return data.toString(runCatching {charset(charset?:"UTF-8")}.getOrDefault(Charsets.UTF_8))
                }
                begin=end
            }
            return null
        }

        private fun unquote(text:String):ByteArray {
            val out=ByteArrayOutputStream(text.length)
            var i=0
            while(i<text.length) {
                val ch=text[i++]
                if(ch=='=') {
                    if(text.getOrNull(i)=='\n') {i++;continue}
                    val a=text.getOrNull(i)?.digitToIntOrNull(16)
                    val b=text.getOrNull(i+1)?.digitToIntOrNull(16)
                    if(a!=null && b!=null) {out.write(a*16+b);i+=2;continue}
                }
                out.write(ch.code)
            }
            return out.toByteArray()
        }

        fun parse(html:String):Article? {
            if(html.isBlank() || html.length>4_000_000) return null
            val document=Jsoup.parse(html)
            document.select("script,style,iframe,form,aside,nav,noscript,footer,svg,video,canvas,button,[hidden],[aria-hidden=true]").remove()
            val source=document.select("article,main,[role=main]").take(30).maxByOrNull {it.text().length} ?:document.body()
            val title=source.selectFirst("h1")?.text()?:document.title()
            val rows=mutableListOf<Paragraph>()
            var remaining=500000
            for(element in source.select("h1,h2,h3,h4,h5,h6,p,li,blockquote,pre,figcaption,tr")) {
                if(remaining<=0 || rows.size>=5000) break
                val tag=element.tagName()
                if(tag in setOf("li","blockquote") && element.selectFirst("p,li li")!=null) continue
                val text=(if(tag=="pre")element.wholeText() else element.text()).trim().take(minOf(remaining,12000))
                if(text.isBlank() || text==title && tag=="h1") continue
                val level=if(tag.startsWith('h')) tag.drop(1).toIntOrNull()?:0 else 0
                rows.add(Paragraph(if(tag=="li")"• $text" else text,level))
                remaining-=text.length
            }
            if(rows.isEmpty()) source.text().take(100000).chunked(3000).forEach {rows.add(Paragraph(it))}
            return if(rows.isEmpty()) null else Article(title.take(350),rows)
        }
    }
}
