package app.codeex.mobile

import app.codeex.mobile.web.*
import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class WebStateTest {
    @Test fun originalSessionsRestoreOnlyNormalWebTabsAndKeepReadingPosition() {
        val original=json("activeId" to "secret","tabs" to listOf(
            json("id" to "1","url" to "https://example.org/one","title" to "One","groupId" to "team",
                "scrollY" to 360,"desktopUa" to true,"readerStyle" to json("theme" to "sepia")),
            json("id" to "secret","url" to "https://hidden.invalid/private","incognito" to true),
            json("id" to "unsupported","url" to "file:///tmp/example")),
            "groups" to listOf(json("id" to "team","name" to "示例")),
            "bookmarks" to listOf(json("url" to "https://test.example","title" to "稍后阅读","addedAt" to 4)),
            "history" to listOf(json("url" to "https://a.example/page","visitedAt" to 5)))
        val loaded=BrowserData.read(original)
        val tab=loaded.tabs.single()
        assertEquals("1",loaded.activeId)
        assertEquals(360,tab.scroll)
        assertTrue(tab.desktop)
        assertEquals("sepia",tab.readerTheme)
        assertEquals("https://test.example/",loaded.suggest("阅读").single().url)
        assertEquals(loaded,BrowserData.read(loaded.saved()))
        val hidden=loaded.add("https://hidden.invalid/path",true)
        val state=hidden.record(WebList.History,hidden.current!!).record(WebList.Downloads,hidden.current!!)
        assertFalse(state.saved().toString().contains("hidden.invalid"))
        assertTrue(state.close(setOf(hidden.current!!.id)).closed.isEmpty())
        val closed=loaded.close(setOf("1"))
        assertEquals(tab,closed.closed.single())
        assertEquals(tab,closed.restore("1").current)
        assertEquals("",loaded.removeGroup("team").current!!.group)
    }

    @Test fun earlierSessionsAreBoundedAndDeletionsArePermanent() {
        var data=BrowserData()
        for(i in 1..26) {
            data=data.add("https://example.test/$i")
            data=data.record(WebList.History,data.current!!,i.toLong())
            data=data.close(setOf(data.activeId))
        }
        assertEquals(10,data.closed.size)
        assertEquals(26,data.rows(WebList.History).size)
        assertEquals(1,data.topSites().size)
        val wiped=data.replace(WebList.History,emptyList())
        assertTrue(BrowserData.read(wiped.saved()).rows(WebList.History).isEmpty())
    }

    @Test fun distinguishWebSearchHostPortAndUnsupportedSchemes() {
        assertEquals("https://example.org/",resolveAddress("example.org"))
        assertEquals("http://localhost:3111/a",resolveAddress("localhost:3111/a"))
        assertEquals("http://[::1]:1234/",resolveAddress("[::1]:1234"))
        assertEquals("https://www.bing.com/search?q=%E5%A4%A9%E6%B0%94%20A%2BB",resolveAddress("天气 A+B"))
        for(s in listOf("file:///app","content://app/provider","data:fake","javascript:alert(1)",
            "http://u:p@example.invalid","intent://example.org","https://x.test/\nexample.org")) {
            assertNull(webAddress(s))
            assertNull(s,resolveAddress(s))
        }
    }

    @Test fun parseLocalArchiveWithoutRequestingOrExecutingAnyContent() {
        val plain="""<html><head><title>Example</title></head><body>
            <nav>Skip me</nav><article><h1>Note</h1><p>Test testing Test</p>
            <script>Never include this</script><p>彩色</p><h2>Details</h2></article></body></html>"""
        val body=plain.toByteArray().joinToString("") {byte->"=%02X".format(byte.toInt().and(255))}
        val archive="Content-Type: multipart/related;\r\n boundary=\"----demo\"\r\n\r\n------demo\r\n"+
            "Content-Type: text/html; charset=utf-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n"+
            body.chunked(60).joinToString("=\r\n")+"\r\n------demo--\r\n"
        val html=checkNotNull(Article.archiveHtml(archive.toByteArray()))
        val article=checkNotNull(Article.parse(html))
        assertEquals("Note",article.title)
        assertEquals(listOf("Test testing Test","彩色","Details"),article.paragraphs.map {it.text})
        assertEquals(3,article.find("test").size)
        assertEquals(2,article.find("test",whole=true).size)
        assertTrue(article.find("test",true,true).isEmpty())
        assertEquals(2,article.find("Test",true,true).size)
    }
}
