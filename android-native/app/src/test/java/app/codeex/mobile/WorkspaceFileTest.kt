package app.codeex.mobile

import app.codeex.mobile.core.*
import app.codeex.mobile.files.SourceText
import app.codeex.mobile.files.SourceHit
import java.io.File
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder

class WorkspaceFileTest {
    @get:Rule val temp=TemporaryFolder()
    private val owner=ThreadKey("office","")
    private fun item(name:String,modified:Long=0,folder:Boolean=false):DirectoryEntry {
        val link=RemoteFile(owner,"D:\\test dir\\$name",name)
        return DirectoryEntry(link,folder,name.startsWith("."),modified)
    }

    @Test fun visibleRowsRetainFolderPriorityHiddenFlagsAndBoundedNames() {
        val rows=listOf(item("start.txt",3),item("alpha.txt",1),item(".hidden",10),item("work",2,true))
        val here=WorkspaceFolder(owner,"D:\\test dir",rows)
        assertEquals(listOf("work","alpha.txt","start.txt"),here.visible().map {it.name})
        assertEquals(listOf("work",".hidden","start.txt","alpha.txt"),here.visible("",true,true).map {it.name})
        assertEquals(listOf("start.txt","alpha.txt"),here.visible(" TXT ",false,true).map {it.name})
        assertEquals("D:\\test dir\\行程.md",here.child(" 行程.md "))
        for(part in listOf("..","",".","D:bad","./ok","x\\a","a\r\nb","汉".repeat(95))) {
            assertTrue(runCatching {here.child(part)}.isFailure)
        }
        assertTrue(runCatching {WorkspaceFolder.references(rows,"home")}.isFailure)
        val refs=WorkspaceFolder.references(listOf(rows[1],rows[3],rows[1]),"office")
        assertEquals(2,refs.lines().size)
        assertTrue(refs.startsWith("@\""))
        assertTrue(refs.endsWith("/\""))
    }

    @Test fun preserveAllLineBreaksAndFindRepeatedMatchesInTheSameLine() {
        val original="Signal SIGNAL\r\nxx\n空\r\nSiGnAl\n"
        val file=temp.newFile("sample.txt").apply {writeText(original)}
        val source=requireNotNull(SourceText.read(file))
        assertEquals(original,source.text)
        assertEquals(5,source.lines.size)
        assertEquals(listOf(SourceHit(0,0,6),SourceHit(0,7,13),SourceHit(3,0,6)),source.matches("signal"))
        assertEquals(2,source.matches("signal",2).size)
        file.writeText("示例\r\n内容",Charsets.UTF_16)
        assertEquals("示例\r\n内容",SourceText.read(file)?.text)
        file.writeText("Binary\u0000Payload")
        assertNull(SourceText.read(file))
        file.writeBytes(byteArrayOf(0xd3.toByte(),0x47))
        assertNull(SourceText.read(file))
    }

    @Test fun veryLongRowsAndTruncatedMultiByteFilesStayBounded() {
        val long="x".repeat(2047)+"🗻"+"y".repeat(59000)
        val source=SourceText.parse(long)
        assertTrue(source.lines.size>2)
        assertEquals(long,source.lines.joinToString("") {it.value})
        assertEquals(listOf(1),source.lines.mapNotNull {it.number})
        assertTrue(source.lines.all {it.value.length<=2048 && !it.value.last().isHighSurrogate()})
        val text=temp.newFile().apply {writeText("旅".repeat(1400000))}
        val cut=requireNotNull(SourceText.read(text))
        assertTrue(cut.truncated)
        assertFalse(cut.canCopy)
        assertFalse(cut.canHighlight)
        assertFalse('\ufffd' in cut.text)
        assertEquals(10000,cut.matches("旅").size)
    }

    @Test fun suggestTitleWithoutAddingPathsOrChangingTheBody() {
        val body="\n ## **一个**   [计划] / 旅行:周末\n\n正文"
        assertEquals("一个 计划 旅行 周末.md",suggestedAnswerName(body,true))
        assertEquals("answer.txt",suggestedAnswerName("***",false))
        assertEquals("测".repeat(40)+".md",suggestedAnswerName("测".repeat(80),true))
    }
}
