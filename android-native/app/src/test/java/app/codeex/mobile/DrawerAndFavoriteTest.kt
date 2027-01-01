package app.codeex.mobile

import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipFile
import java.util.zip.ZipOutputStream

class DrawerAndFavoriteTest {
    @Test fun workspaceDotOnlyCountsRowsWithAnUnreadMarkerIncludingCollapsedRows() {
        val job = Conversation(ThreadKey("pc","codex-current"),"","","",1,true,null,"")
        val seen = job.copy(running=false)
        val rows = listOf(job,job.copy(unread=true),seen,seen.copy(unread=true,archived=true),
            seen.copy(unread=true,interaction="approval"))
        assertFalse(rows.any { it.showUnread })
        assertTrue((rows + seen.copy(unread=true)).any { it.showUnread })
    }

    @get:Rule val temp = TemporaryFolder()

    @Test fun searchHitsKeepTheExactMessageAndDeviceForDuplicateProjectNames() {
        val key=ThreadKey("east","talk")
        val page=Page.parse(key,json("items" to listOf(
            json("id" to "a","text" to "A START"),
            json("id" to "b","text" to "🌱".repeat(82)+"start "+"🍎".repeat(85)),
            json("id" to "c","text" to "private","kind" to "tool"))))
        val result=page.matchText("Start")!!
        assertEquals("b",result.id)
        assertEquals(2,result.count)
        assertEquals("…"+"🌱".repeat(32)+"start "+"🍎".repeat(47)+"…",result.snippet)
        assertNull(page.matchText("private"))
        val row=Conversation.parse("east",json("sessionId" to "talk","workspaceId" to "project"),emptyList())
        assertTrue(SearchScope("east","project").matches(row))
        assertFalse(SearchScope("west","project").matches(row))
        assertFalse(SearchScope("east","notes").matches(row))
    }

    @Test fun reorderingOneGroupPreservesHiddenSiblingsAndPinnedProjectsAfterRestart() {
        val sorted=LocalOrder(listOf("parent","a","other","b"),mapOf("a" to listOf("x","y")),setOf("parent"))
        val next=sorted.move(null,listOf("a","b"),"a","b")
            .move("a",listOf("x","y","z"),"z","x").toggle("b")
        assertEquals(listOf("parent","b","other","a"),next.projects)
        assertEquals(listOf("z","x","y"),next.sessions["a"])
        assertEquals(setOf("parent","b"),next.pins)
        assertEquals(next,LocalOrder.read(next.encoded()))
        assertSame(next,next.move("a",listOf("z","y"),"x","y"))
    }

    @Test fun encodedLinksReusePresentedFileMetadataWithoutASecondTile() {
        val key = ThreadKey("desk","codex-qa")
        val item = Message.parse(key,json("text" to "[报价](C:/Day%201/报价.docx)",
            "presentedFiles" to listOf(json("path" to "C:\\Day 1\\报价.docx","size" to 123),
                json("path" to "C:\\Day 1\\预算.xlsx"))))
        val files = app.codeex.mobile.ui.messageFiles(key,item)
        assertEquals(2,files.size)
        assertTrue(files.first().linked)
        assertEquals(123L,files.first().size)
        assertFalse(files.last().linked)
    }

    @Test fun archiveListsLatestTurnOnlyAndSkipsWebLinksAndRegisteredImages() {
        val key = ThreadKey("home","chapter")
        fun part(path: String,turn: Int) = Artifact(RemoteFile(key,path),turn)
        val fresh = part("D:/work/稿件.docx",8)
        val sheet = part("D:/work/表格.xlsx",2)
        val items = uniqueArtifacts(listOf(part("D:\\work\\稿件.docx",1),sheet,
            part("https://example.invalid/demo.png",4),part("dsh-local-image:0123456789abcdef",7),fresh))
        assertEquals(listOf(fresh,sheet),items)
        assertEquals(listOf("doc","sheet"),items.map { it.group })
    }

    @Test fun treeUsesOnlyTrueAncestorsAndTheClosestParent() {
        fun project(id:String,path:String) = json("workspaceId" to id,"path" to path)
        fun message(id:String,project:String,time:Long) = json("sessionId" to id,"workspaceId" to project,"updatedAt" to time)
        val data = Catalog.parse("home",json("workspaces" to listOf(
            project("leaf","c:/Repo/src/app"),project("src","C:\\repo\\src"),project("other","C:/repo-copy"),
            project("root","C:\\Repo\\"),project("linux","/folder/src"),project("linuxCase","/Folder")),
            "items" to listOf(message("b","root",10),message("a","root",20),message("c","leaf",30))))
        val tree = data.groups(DrawerMode.Tree,false)
        assertEquals(listOf("root","src"),tree.first { it.project.id=="leaf" }.parents)
        assertTrue(tree.first { it.project.id=="other" }.parents.isEmpty())
        assertTrue(tree.first { it.project.id=="linux" }.parents.isEmpty())
        val flat = data.groups(DrawerMode.Workspaces,true)
        assertEquals("leaf",flat.first().project.id)
        assertEquals("a",flat.first { it.project.id=="root" }.sessions.first().key.session)
    }

    @Test fun bookmarksRoundTripNotesSelectionsAndBinaryAssetsAcrossDevices() {
        val original = FavoriteBackup(temp.newFolder())
        val image = temp.newFile().apply {writeBytes(ByteArray(4000) { it.toByte() })}
        val attachment = original.cache(image,"周末.png","image/png")
        val a = Favorite(ThreadKey("a","one"),"id","记录","原文",10,true,note="整理",tags=listOf("标签"),assets=listOf(attachment))
        val b = a.copy(key=ThreadKey("b","one"),id="selection",kind="text",text="摘录",assets=emptyList())
        val bundle = temp.newFile()
        original.write(bundle,listOf(a,b))
        ZipFile(bundle).use {
            val data = Json(it.getInputStream(it.getEntry("bookmarks.json")).reader().readText())
            assertEquals("dsh-bookmarks",data.str("format"))
            assertEquals(1,data.getInt("version"))
            assertEquals("a",data.rows("entries").first().str("deviceId"))
        }
        val dest = temp.newFolder()
        val backup = FavoriteBackup(dest)
        val restored = bundle.inputStream().use { backup.read(it) }
        assertEquals(2,restored.size)
        assertEquals("整理",restored.first().note)
        assertEquals(b,restored.last())
        assertTrue(restored.first().matches("整理 标签","image"))
        assertTrue(restored.last().matches("摘录","text"))
        assertArrayEquals(image.readBytes(),restored.first().assets.single().resolve(dest).readBytes())
        assertTrue(bundle.inputStream().use { backup.read(it,setOf(a.address,b.address)) }.isEmpty())
    }

    @Test fun damagedOrOutsideAssetsAreRejectedWithoutReplacingStoredFiles() {
        val root = temp.newFolder()
        val local = File(root,"keep.txt").apply {writeText("不能丢")}
        val backup = FavoriteBackup(root)
        for (name in listOf("assets/../keep.txt","assets/unavailable.png","/tmp/data","assets\\folder\\picture.png")) {
            val manifest = json("format" to "dsh-bookmarks","version" to 1,"entries" to listOf(
                json("id" to "entry","sessionId" to "session","deviceId" to "host","messageId" to "m1",
                    "text" to "abc","createdAt" to 1,"assets" to
                    listOf(json("relativePath" to name,"size" to 2,"name" to "asset")))))
            val file = temp.newFile()
            ZipOutputStream(file.outputStream()).use {
                it.putNextEntry(ZipEntry("bookmarks.json"))
                it.write(manifest.toString().toByteArray())
                it.closeEntry()
            }
            assertTrue(runCatching { file.inputStream().use { backup.read(it) } }.isFailure)
            assertEquals("不能丢",local.readText())
            assertEquals(1,root.listFiles()!!.size)
        }
    }
}
