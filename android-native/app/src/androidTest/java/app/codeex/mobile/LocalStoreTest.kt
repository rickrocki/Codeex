package app.codeex.mobile

import android.content.Context
import android.content.ContextWrapper
import android.database.sqlite.SQLiteDatabase
import android.database.DatabaseErrorHandler
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import app.codeex.mobile.core.*
import app.codeex.mobile.storage.LocalStore
import app.codeex.mobile.storage.LegacyOutbox
import app.codeex.mobile.files.IncomingShare
import android.content.Intent
import android.net.Uri
import android.content.ClipData
import org.json.JSONArray
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File
import java.util.UUID
import kotlinx.coroutines.launch

@RunWith(AndroidJUnit4::class)
class LocalStoreTest {
    @Test fun shortNativeAudioPlaysAndCancellingALongClipReleasesOutput() = kotlinx.coroutines.runBlocking {
        fun silence(samples: Int): ByteArray {
            val size=samples*2
            return java.nio.ByteBuffer.allocate(44+size).order(java.nio.ByteOrder.LITTLE_ENDIAN)
                .put("RIFF".toByteArray()).putInt(size+36).put("WAVEfmt ".toByteArray()).putInt(16)
                .putShort(1).putShort(1).putInt(24000).putInt(48000).putShort(2).putShort(16)
                .put("data".toByteArray()).putInt(size).array()
        }
        val playing = launch { app.codeex.mobile.ui.playSpeech(silence(24000*5)) }
        kotlinx.coroutines.delay(150)
        assertTrue(playing.isActive)
        kotlinx.coroutines.withTimeout(1500) { playing.cancel(); playing.join() }
        app.codeex.mobile.ui.playSpeech(silence(1200))
    }

    @Test fun mathIsTypesetNatively() = kotlinx.coroutines.runBlocking {
        val bitmap = app.codeex.mobile.ui.formulaBitmap("\\frac{a^2}{b}+\\sqrt{x}",42f,android.graphics.Color.BLACK)
        assertNotNull(bitmap)
        assertTrue(bitmap!!.height > 42)
        assertTrue(bitmap.width > 45)
        assertNull(app.codeex.mobile.ui.formulaBitmap("\\input{file}",42f,android.graphics.Color.BLACK))
    }

    @Test fun incomingShareDeduplicatesClipsAndNeverReadsPrivatePaths() {
        val app = InstrumentationRegistry.getInstrumentation().targetContext
        val first = Uri.parse("content://gallery/photo")
        val second = Uri.parse("content://files/one")
        val data = Intent(Intent.ACTION_SEND_MULTIPLE).apply {
            putExtra(Intent.EXTRA_TEXT,"测试")
            putParcelableArrayListExtra(Intent.EXTRA_STREAM,arrayListOf(first,second,
                Uri.parse("file:///private"),Uri.parse("content://${app.packageName}.fileprovider/private")))
            clipData = ClipData.newRawUri("photo",first)
        }
        val share = IncomingShare.read(app,data)!!
        assertEquals("测试",share.text)
        assertEquals(listOf(first,second),share.files)
        assertNull(IncomingShare.read(app,Intent(Intent.ACTION_VIEW).setData(second)))
    }

    private class Sandbox(context: Context) : ContextWrapper(context) {
        val tag = "legacy-" + UUID.randomUUID()
        override fun getFilesDir() = File(baseContext.cacheDir,tag)
        override fun getDatabasePath(name: String): File = baseContext.getDatabasePath("$tag-$name")
        override fun openOrCreateDatabase(name: String, mode: Int, factory: SQLiteDatabase.CursorFactory?) =
            baseContext.openOrCreateDatabase("$tag-$name",mode,factory)
        override fun openOrCreateDatabase(name: String, mode: Int, factory: SQLiteDatabase.CursorFactory?, handler: DatabaseErrorHandler?) =
            baseContext.openOrCreateDatabase("$tag-$name",mode,factory,handler)
        override fun getSharedPreferences(name: String, mode: Int) = baseContext.getSharedPreferences("$tag-$name",mode)
        fun clear() {
            filesDir.deleteRecursively()
            baseContext.deleteDatabase("$tag-AsyncStorage")
            baseContext.deleteDatabase("$tag-pilot-native.db")
            baseContext.deleteSharedPreferences("$tag-pilot-native")
        }
    }

    @Test fun unifiedPairingReplacesStandaloneHarnessAcrossMonitorAndAppRestarts() {
        val context = Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        try {
            fun device(id:String) = Device(json("instanceId" to id,"deviceId" to "same-phone","alias" to "DSH"))
            LocalStore(context).use { store ->
                store.saveDevices(listOf(device("old"),device("pilot").edit("name" to "Codex · PC"),
                    device("uncached").edit("name" to "PC"),device("second").edit("pilotUnified" to true)))
                val med = json("workspaceId" to "med")
                store.saveCatalog("old",json("workspaces" to listOf(med)))
                store.saveCatalog("pilot",json("workspaces" to listOf(med,json("workspaceId" to "aihub-local-codex"))))
                store.prefs.edit().putString("active","old").putString("last","old/session-1").commit()
                assertEquals(listOf("pilot","second"),store.pilotDevices().map { it.id })
                assertFalse(store.prefs.contains("active"))
                assertFalse(store.prefs.contains("last"))
            }
            LocalStore(context).use { store ->
                assertEquals(listOf("pilot","second"),store.devices().map { it.id })
                assertNotNull(store.catalog("pilot"))
            }
        } finally { context.clear() }
    }

    @Test fun legacyIndexAndAssetsStayIntactAfterNativeRemoval() {
        val context = Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        try {
            val legacy = File(context.filesDir,"dsh-bookmarks")
            val root = FavoriteBackup.directory(context.filesDir)
            val original = File(legacy,"assets/draft/note.txt").apply { parentFile!!.mkdirs(); writeText("旧文件") }
            val asset = FavoriteAsset("id1","note.txt","text/plain",original.length(),"assets/draft/note.txt")
            val first = Favorite(ThreadKey("computer","session"),"msg","会议","重点",500,false,
                note="下周",tags=listOf("日程"),assets=listOf(asset))
            val record = first.portable().apply { remove("pilotId") }
            val other = first.copy(id="missing",messageId="missing",assets=listOf(asset.copy(relativePath="assets/missing.txt")))
            val index = File(legacy,"indexes/data-1.json")
            index.parentFile!!.mkdirs()
            index.writeText(JSONArray(listOf(record,other.portable())).toString())
            context.openOrCreateDatabase("AsyncStorage",Context.MODE_PRIVATE,null).use {
                it.execSQL("CREATE TABLE Storage (key TEXT PRIMARY KEY, value TEXT)")
                it.execSQL("INSERT INTO Storage VALUES('dsh-bookmarks-v2-index','indexes/data-1.json')")
                it.execSQL("INSERT INTO Storage VALUES('dsh.ui.rawPhotoSend.v1','true')")
                it.execSQL("INSERT INTO Storage VALUES('dsh.ui.rawPhotoSend.camera.v1','false')")
            }
            LocalStore(context).use { store ->
                assertTrue(store.migrate())
                assertFalse(store.prefs.getBoolean("rawCamera",true))
                assertTrue(store.prefs.getBoolean("rawLibrary",false))
                assertEquals(2,store.list("favorite").size)
                val restored = Favorite.restore(Json(store.get("favorite",first.address)!!))
                assertEquals(first.copy(assets=restored.assets),restored)
                val copy = restored.assets.single()
                assertEquals(original.readText(),copy.resolve(root).readText())
                assertTrue(Favorite.restore(Json(store.get("favorite",other.address)!!)).assets.isEmpty())
                assertTrue(store.migrate())
                assertEquals(1,root.walk().count { it.isFile })
                FavoriteBackup(root).remove(copy)
                assertFalse(copy.resolve(root).exists())
                assertEquals("旧文件",original.readText())
                assertTrue(index.isFile)
            }
        } finally { context.clear() }
    }

    @Test fun aBoardDraftIsRecoverableUntilItsFirstMessageHasADurableSessionId() {
        val context = Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        val address = "host/new/project"
        val image = json("type" to "image","uploadId" to "test-id")
        val second = PendingSend.create(ThreadKey("host","codex-two"),"second",null,ActivityState(),clientId="tap2")
        try {
            LocalStore(context).use { store ->
                store.stageBoard("tap1",address,"first",listOf(image))
                store.stageBoard("tap2",address,"second",emptyList())
                store.draft(address,"still typing")
                store.finishBoard("tap2",second)
            }
            LocalStore(context).use { store ->
                store.recoverBoardDrafts()
                store.recoverBoardDrafts()
                assertEquals("still typing\nfirst",store.get("draft",address))
                assertEquals("test-id",JSONArray(store.get("attachments",address)!!).getJSONObject(0).str("uploadId"))
                assertEquals("tap2",store.pending().single().id)
                assertEquals(Delivery.Checking,store.pending().single().state)
                assertTrue(store.list("board-draft").isEmpty())
            }
        } finally { context.clear() }
    }

    @Test fun outboxCommitAndDraftCleanupRollBackTogetherOnStorageFailure() {
        val context = Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        val key = ThreadKey("home","codex-new")
        val address = "home/new/workspace"
        val other = "office/new/workspace"
        val text = "这是一份长草稿。".repeat(380)
        val image = json("type" to "image","uploadId" to "photo-one")
        val send = PendingSend.create(key,text,null,ActivityState(),listOf(image))
        val uploaded = JSONArray(listOf(image)).toString()
        try {
            LocalStore(context).use { store ->
                store.draft(address,text,LongDraft(0,text.length))
                store.draft(other,"另一条草稿")
                store.put("attachments",address,uploaded)
                store.writableDatabase.execSQL("CREATE TRIGGER disk_fail BEFORE DELETE ON records " +
                    "WHEN OLD.kind='attachments' BEGIN SELECT RAISE(ABORT,'test full disk'); END")
                val result = runCatching { store.enqueue(send,address,true,emptyList()) }
                assertTrue(result.isFailure)
                assertTrue(store.pending().isEmpty())
                assertEquals(text,store.get("draft",address))
                assertNotNull(store.get("draft-span",address))
                assertEquals(uploaded,store.get("attachments",address))
                store.writableDatabase.execSQL("DROP TRIGGER disk_fail")
                store.enqueue(send,address,true,emptyList())
            }
            LocalStore(context).use { store ->
                assertNull(store.get("draft",address))
                assertNull(store.get("draft-span",address))
                assertNull(store.get("attachments",address))
                val item = store.pending().single()
                assertEquals(Delivery.Checking,item.state)
                assertEquals(send.id,item.id)
                assertEquals(text,item.text)
                assertEquals("photo-one",item.payload.rows("content").last().str("uploadId"))
                assertEquals("另一条草稿",store.get("draft",other))
                assertTrue(runCatching { store.enqueue(send,other,true,emptyList()) }.isFailure)
                store.draft(address,"输入中的下一条")
                val remaining = json("type" to "image","uploadId" to "photo-two")
                store.enqueue(send,address,false,listOf(remaining))
                assertEquals("输入中的下一条",store.get("draft",address))
                assertEquals("photo-two",JSONArray(store.get("attachments",address)!!).getJSONObject(0).str("uploadId"))
            }
        } finally { context.clear() }
    }

    @Test fun recordsOverCursorWindowSurviveRestartReplacementAndSelectiveClear() {
        val context = Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        try {
            val big = "图像内容🛤️，" .repeat(155000)
            val a = ThreadKey("desk","codex-one")
            val b = a.copy(device="desk2")
            val page = json("items" to listOf(json("id" to "id","seq" to 1,"role" to "user","text" to big)))
            LocalStore(context).use { store ->
                store.savePage(a,page)
                store.savePage(b,page)
                store.draft(a.storage,big,LongDraft(0,big.length))
                store.draft(b.storage,"small")
            }
            LocalStore(context).use { store ->
                assertEquals(big,store.page(a)?.rows?.single()?.text)
                kotlinx.coroutines.runBlocking {
                    assertEquals(setOf(a),store.search(listOf(a),"图像内容").keys)
                    assertTrue(store.search(emptyList(),"图像内容").isEmpty())
                }
                assertEquals(big,store.list("draft").toMap()[a.storage])
                val span=LongDraft.restore(big,store.get("draft-span",a.storage))
                assertEquals(big,span?.body(big))
                assertNull(store.get("draft-span",b.storage))
                store.draft(b.storage,"other",LongDraft(0,5))
                store.draft(b.storage,"small")
                assertNull(store.get("draft-span",b.storage))
                store.clearCache("desk")
                assertNull(store.page(a))
                assertEquals(big,store.page(b)?.rows?.single()?.text)
                assertEquals(big,store.get("draft",a.storage))
                store.draft(a.storage,"changed")
                assertEquals("changed",store.get("draft",a.storage))
                store.clearCache()
                store.readableDatabase.rawQuery("SELECT COUNT(*) FROM parts",null).use {
                    assertTrue(it.moveToFirst())
                    assertEquals(0,it.getInt(0))
                }
            }
        } finally { context.clear() }
    }

    @Test fun legacySingleRowOverWindowIsMigratedWithoutTruncation() {
        val context = Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        try {
            val text = "中文 with 🐈".repeat(170000)
            context.openOrCreateDatabase("pilot-native.db",Context.MODE_PRIVATE,null).use { db ->
                db.execSQL("CREATE TABLE records (kind TEXT NOT NULL,id TEXT NOT NULL,value TEXT NOT NULL,modified INTEGER NOT NULL,PRIMARY KEY(kind,id))")
                db.execSQL("INSERT INTO records VALUES('draft','host/thread',?,1)",arrayOf(text))
                db.version = 1
            }
            LocalStore(context).use { store ->
                assertEquals(text,store.get("draft","host/thread"))
                assertEquals(text,store.list("draft").single().second)
            }
        } finally { context.clear() }
    }

    @Test fun appearanceAssetsAreCopiedIndependentlyAndCanBeReset() {
        val context=Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        try {
            val old=File(context.filesDir,"dsh-brand/test.png")
            old.parentFile!!.mkdirs()
            val bitmap=android.graphics.Bitmap.createBitmap(20,16,android.graphics.Bitmap.Config.ARGB_8888)
            bitmap.eraseColor(0xffd4e90b.toInt())
            old.outputStream().use {assertTrue(bitmap.compress(android.graphics.Bitmap.CompressFormat.PNG,100,it))}
            bitmap.recycle()
            val bytes=old.readBytes()
            context.openOrCreateDatabase("AsyncStorage",Context.MODE_PRIVATE,null).use {db->
                db.execSQL("CREATE TABLE Storage (key TEXT PRIMARY KEY NOT NULL, value TEXT)")
                val brand=json("name" to "旅行","background" to "test.png","logo" to "test.png",
                    "fit" to "contain","scope" to "page","dim" to .75,"composer" to true)
                db.execSQL("INSERT INTO Storage VALUES('dsh.mobile.brand.v1',?)",arrayOf(brand.toString()))
                val style=json("global" to json("weight" to "bold"),"remote" to json("color" to "preset:darkGreen"))
                db.execSQL("INSERT INTO Storage VALUES('dsh.answer-text-style',?)",arrayOf(style.toString()))
            }
            val images=app.codeex.mobile.files.BrandImages(context)
            assertNull(images.fromLegacy("../other.png",false))
            LocalStore(context).use {store->
                assertTrue(store.migrate())
                val o=app.codeex.mobile.state.Options(store.prefs)
                assertEquals("旅行",o.text("brandName"))
                assertEquals("contain",o.text("backgroundFit"))
                assertEquals("page",o.text("backgroundScope"))
                assertTrue(o.enabled("backgroundComposer"))
                assertEquals(.75f,o.number("backgroundDim",0f))
                assertEquals("bold",o.text("answerWeight"))
                assertEquals("preset:darkGreen",o.text("answerColorRemote"))
                val wallpaper=o.text("backgroundFile")
                val logo=o.text("brandLogo")
                assertNotEquals(wallpaper,logo)
                assertNotNull(images.resolve(wallpaper))
                images.remove(wallpaper)
                assertNotNull(images.resolve(logo))
                o.reset("brandName","backgroundFile","answerWeight")
                assertFalse(o.contains("answerWeight"))
            }
            LocalStore(context).use {store->
                assertTrue(store.migrate())
                assertFalse(store.prefs.contains("backgroundFile"))
                assertFalse(store.prefs.contains("brandName"))
                assertTrue(store.prefs.contains("brandLogo"))
            }
            assertArrayEquals(bytes,old.readBytes())
        } finally { context.clear() }
    }

    @Test fun nativeServiceAndAsyncOutboxesRestoreEachIdOnceWithoutSending() {
        val key=javax.crypto.KeyGenerator.getInstance("AES").apply {init(256)}.generateKey()
        val writer=javax.crypto.Cipher.getInstance("AES/GCM/NoPadding")
        writer.init(javax.crypto.Cipher.ENCRYPT_MODE,key)
        val config=json("outbox" to json("entries" to listOf(
            json("id" to "client","scope" to "office","sessionId" to "s","text" to "请核对",
                "createdAt" to 10,"attachments" to listOf(json("uri" to "file:///tmp/no.png","mediaType" to "image/png"))))))
        val bytes=writer.iv+writer.doFinal(config.toString().toByteArray())
        val service=LegacyOutbox.decode(android.util.Base64.encodeToString(bytes,android.util.Base64.NO_WRAP),key)
        val rows=LegacyOutbox.rows(JSONArray(listOf(json("clientMessageId" to "client","deviceId" to "office",
            "sessionId" to "s","text" to "请核对","createdAt" to 10))).toString())
        val one=LegacyOutbox.imports(service+rows,mapOf("office" to "instance")).single()
        assertEquals("client",one.id)
        assertEquals("instance",one.key.device)
        assertTrue(one.review)
        assertEquals(Delivery.Checking,one.state)
        assertEquals(listOf("file:///tmp/no.png"),one.recoveredFiles)
        assertNull(LegacyOutbox.attachment(InstrumentationRegistry.getInstrumentation().targetContext,one.recoveredFiles.single()))
        var sent=0
        val received=kotlinx.coroutines.runBlocking {deliver(object:DeliveryTransport {
            override suspend fun submit(body:Json):Json {sent++;return json("accepted" to true)}
            override suspend fun delivered(key:ThreadKey,clientMessageId:String)=clientMessageId=="client"
        },one,{},listOf(0L))}
        assertEquals(0,sent)
        assertEquals(Delivery.Accepted,received.state)
    }

    @Test fun oldDevicesAndDraftsStayIsolatedAfterRestart() {
        val context = Sandbox(InstrumentationRegistry.getInstrumentation().targetContext)
        try {
            val phone = UUID.randomUUID().toString()
            val ids = listOf("work", "home")
            val devices = ids.map {
                json("deviceId" to it,"hostName" to "Codex · $it",
                    "session" to json("instanceId" to it,"deviceId" to phone,"deviceKey" to randomBytes(32).url64(),
                        "deviceCredential" to newId(),"keyId" to "0000000000000000","lanBaseUrl" to "http://127.0.0.1",
                        "mode" to "lan","channelMode" to "auto"))
            }
            context.openOrCreateDatabase("AsyncStorage",Context.MODE_PRIVATE,null).use { db ->
                db.execSQL("CREATE TABLE Storage (key TEXT PRIMARY KEY NOT NULL, value TEXT)")
                fun write(key:String,value:Any) = db.execSQL("INSERT INTO Storage VALUES(?,?)",arrayOf(key,value.toString()))
                write("dsh.mobile.device-id.v1",phone)
                write("dsh.mobile.active-device.v1","work")
                write("dsh.ui.lastChat.v1",json("sessionId" to "codex-1","deviceId" to "work"))
                write("mobile:devices:fallback:v1",JSONArray(devices))
                write("dsh.mobile.device-index.v2",JSONArray(ids))
                write("dsh.mobile.workspace.view.v1",json("mode" to "workspace-tree","orderBy" to "manual"))
                write("dsh.mobile.drawer.localOrder.v1",json("workspaces" to json("work" to listOf("p2","p1")),
                    "sessions" to json("work:p1" to listOf("codex-1","codex-3"))))
                write("dsh.drawer.pinnedWorkspaces",JSONArray(listOf("work:p2","home:p1")))
                write("dsh.mobile.workspace.expanded.v1",json("work:p2" to true))
                write("dsh.mobile.session-tags.v1",json("home:codex-1" to listOf("行程","汇总"),
                    "work:codex-1" to listOf("笔记"),"$phone:codex-2" to listOf("不应串到其他电脑")))
                write("dsh.mobile.language.v1","ja")
                write("dsh.mobile.fontScale.v1","standard")
                write("dsh.zone-font-scale",json("center" to 1.15))
                write("dsh.mobile.bookmarks.v1",JSONArray(ids.map { id ->
                    json("id" to "$id/favorite","deviceId" to id,"sessionId" to "codex-1",
                        "messageId" to "same","role" to "assistant","text" to id,"createdAt" to 12)
                }))
                write("dsh.ui.task-notification-preferences.v1",json("completed" to false,
                    "workspaces" to json("main" to json("failed" to false))))
                write("dsh.mobile.session-drafts.v1",json("home:codex-1" to "家里","work:codex-1" to "办公室"))
                write("dsh.outbox.v1",JSONArray((ids+phone).map {id->
                    json("sessionId" to "codex-1","deviceId" to id,"clientMessageId" to "same-id",
                        "text" to id,"createdAt" to 11,"modelSelection" to json("provider" to "codex","model" to "test"))
                }))
                for (host in ids) {
                    val path="@dsh/conversation-cache/v1/$phone/$host/codex-1"
                    write("@dsh/session-cache/v1/$phone/$host",json("items" to listOf(json("sessionId" to "codex-1","title" to host))))
                    write("$path/meta",json("chunks" to 1,"lastSeq" to 2))
                    write("$path/chunk/000000",JSONArray(listOf(json("id" to "row","seq" to 2,"text" to host))))
                }
            }
            val source=context.getDatabasePath("AsyncStorage")
            val initial=source.readBytes().sha256()
            LocalStore(context).use { store ->
                assertTrue(store.migrate())
                assertFalse(store.prefs.getString("devices",null)!!.contains("deviceCredential"))
                assertEquals("work/codex-1",store.prefs.getString("last",null))
                assertEquals("work",store.prefs.getString("active",null))
                assertEquals("workspace-tree",store.prefs.getString("groupMode",null))
                assertFalse(store.prefs.getBoolean("orderRecent",true))
                val order=LocalOrder.read(store.prefs.getString("order/work","").orEmpty())
                assertEquals(listOf("p2","p1"),order.projects)
                assertEquals(setOf("p2"),order.pins)
                assertEquals(setOf("p1"),LocalOrder.read(store.prefs.getString("order/home","").orEmpty()).pins)
                assertEquals(listOf("codex-1","codex-3"),order.sessions["p1"])
                assertTrue(store.prefs.getBoolean("open/work/p2",false))
                assertEquals("笔记",store.prefs.getString("tag-session-work/codex-1",null))
                assertEquals("行程, 汇总",store.prefs.getString("tag-session-home/codex-1",null))
                assertFalse(store.prefs.contains("tag-session-work/codex-2"))
                assertEquals("ja",store.prefs.getString("lang",null))
                assertEquals(.9f,store.prefs.getFloat("font",0f))
                assertEquals(1.15f,store.prefs.getFloat("middle",0f))
                assertFalse(store.prefs.getBoolean("complete",true))
                assertFalse(TaskRules.parse(store.prefs.getString("alertRules",null))
                    .enabled(TaskEvent.Failed,ThreadKey("home","codex-1"),"main",true))
                assertEquals(2,store.list("favorite").size)
                assertEquals("home",Json(store.get("favorite","home/codex-1/same")!!).str("text"))
                assertEquals("办公室",store.get("draft","work/codex-1"))
                assertEquals("家里",store.get("draft","home/codex-1"))
                assertEquals(2,store.pending().size)
                assertEquals(setOf("work","home"),store.pending().map {it.text}.toSet())
                assertTrue(store.pending().all {it.state==Delivery.Checking && it.key.device==it.text})
                assertEquals(2,store.pending().map {it.slot}.distinct().size)
                store.removePending(store.pending().first {it.key.device=="home"}.slot)
                store.draft("home/codex-1","新的草稿")
                for (host in ids) {
                    assertEquals(host,store.catalog(host)!!.rows("items").single().str("title"))
                    assertEquals(host,store.page(ThreadKey(host,"codex-1"))!!.rows.single().text)
                }
            }
            LocalStore(context).use { reopened ->
                assertTrue(reopened.migrate())
                assertEquals(ids,reopened.devices().map{it.id})
                assertEquals(1,reopened.devices().map {it.phoneId}.distinct().size)
                assertEquals("新的草稿",reopened.get("draft","home/codex-1"))
                assertEquals("work",reopened.pending().single().key.device)
                reopened.clearCache("work")
                assertNull(reopened.catalog("work"))
                assertNotNull(reopened.catalog("home"))
                assertEquals("办公室",reopened.get("draft","work/codex-1"))
            }
            assertEquals(initial,source.readBytes().sha256())
        } finally { context.clear() }
    }

    @Test fun existingTestDatabaseCanBeImportedOffline() {
        val base=InstrumentationRegistry.getInstrumentation().targetContext
        val snapshot=File(base.cacheDir,"pilot-qa-legacy.sqlite")
        org.junit.Assume.assumeTrue(snapshot.exists())
        val context=Sandbox(base)
        try {
            val copy=context.getDatabasePath("AsyncStorage")
            copy.parentFile!!.mkdirs()
            snapshot.copyTo(copy)
            LocalStore(context).use { store ->
                assertTrue(store.migrate())
                val list=store.devices()
                assertTrue(list.isNotEmpty())
                val active=store.prefs.getString("active","")
                assertTrue(list.any { it.id==active })
                val last=store.prefs.getString("last","")!!
                val thread=ThreadKey(last.substringBefore('/'),last.substringAfter('/'))
                assertTrue(store.catalog(thread.device)!!.rows("items").any { it.str("sessionId")==thread.session })
                assertTrue(store.page(thread)!!.rows.isNotEmpty())
                assertTrue(list.first().endpoints.isNotEmpty())
            }
        } finally { context.clear() }
    }
}
