package app.codeex.mobile

import app.codeex.mobile.core.*
import kotlinx.coroutines.*
import org.junit.Assert.*
import org.junit.Assume.assumeTrue
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder
import java.io.ByteArrayOutputStream
import java.io.File
import java.util.concurrent.TimeUnit

class DesktopInteropTest {
    // Give both runtimes the same real workspace path. Windows runners can
    // expose TEMP as an 8.3 alias while the desktop resolves long paths.
    @get:Rule val directory = TemporaryFolder(File("build").absoluteFile)

    private fun desktop(mixed: Boolean = false, git: Boolean = false, events:Boolean=false, localHistory:Boolean=false,localAgent:Boolean=false,
                        scenario: suspend CoroutineScope.(File,Device,MobileClient)->Unit) = runBlocking {
        val fixture = File("../../test/android-native/desktop.cjs")
        assumeTrue("The desktop interop suite runs in a Codeex checkout with Node dependencies.",
            fixture.isFile && File("../../node_modules").isDirectory)
        val home = directory.root.toPath().toRealPath().toFile()
        File(home,"interop-test").createNewFile()
        if (mixed) File(home,"mixed").createNewFile()
        if (git) File(home,"git-test").createNewFile()
        if (events) File(home,"mixed-events").createNewFile()
        if (localHistory) File(home,"local-history").createNewFile()
        if (localAgent) File(home,"local-agent").createNewFile()
        val log = File(home,"server.log")
        val host = ProcessBuilder("node",fixture.absolutePath, home.absolutePath)
            .redirectErrorStream(true).redirectOutput(log).start()
        try {
            val invite = File(home,"invite.txt")
            // The first load includes the desktop plugin graph on disk. Keep this
            // separate from any timeout used for requests or live message delivery.
            withTimeout(180000) {
                while (!invite.isFile) {
                    check(host.isAlive) { log.readText().takeLast(500) }
                    delay(80)
                }
            }
            val device = pair(Invite.read(invite.readText()), json("name" to "Pilot Unit", "platform" to "android"))
            val api = MobileClient(device)
            try { scenario(home,device,api) } finally { api.close() }
        } finally {
            File(home,"done").createNewFile()
            if (!host.waitFor(6,TimeUnit.SECONDS)) host.destroyForcibly().waitFor(5,TimeUnit.SECONDS)
        }
        Unit
    }

    @Test fun localHistoryRecoversThroughEncryptedChatWhenHarnessHistoryFails() =
        desktop(mixed=true,localHistory=true) { home,_,api ->
            val key = api.catalog(Catalog()).sessions.single { it.key.session == "session-recovery" }.key
            val dir = File(home,"data/sessions/notes/session-recovery").apply { mkdirs() }
            val log = File(dir,"session.v4.jsonl")
            val now = System.currentTimeMillis()
            fun append(type:String, seq:Int, data:Json) {
                log.appendText(json("type" to type,"seq" to seq,"time" to now+seq,"data" to data).toString()+"\n")
            }
            log.writeText(json("type" to "session","version" to 4,"id" to key.session).toString()+"\n")
            append("turn/start",0,json("turn" to 1))
            val content = listOf(json("type" to "text","text" to "测试提问"))
            append("user/message",1,json("role" to "user","source" to json("kind" to "user"),"content" to content))
            val initial = api.synchronize(key,Page(),false)
            val pending = PendingSend(key,json("clientMessageId" to "test","content" to content),
                "测试提问",now,Delivery.Accepted)
            assertEquals(1L,deliveryMatches(key,initial.rows,listOf(pending))["test"])
            val completion = CompletionRead(3,now+3)
            assertEquals(300L,completion.retryDelay(initial,false))
            append("assistant/message",2,json("turn" to 1,"step" to 1,"message" to json("role" to "assistant",
                "content" to listOf(json("type" to "text","text" to "已从本地恢复")))))
            append("turn/end",3,json("turn" to 1,"reason" to json("kind" to "completed")))
            val page = api.synchronize(key,initial,false,fresh=true)
            assertEquals(listOf("测试提问","已从本地恢复"),page.rows.map { it.text })
            assertEquals(3L,page.latest)
            assertNull(completion.retryDelay(page,false))
            assertEquals(1,api.activity(key).observedTurn)
        }

    @Test fun mixedHostRoutesCommandsReferencesAndSendsToTheRightProvider() = desktop(true) { home,device,api ->
        assertEquals(device.instance,api.check().str("instanceId"))
        val usage=api.usage("today")
        val localPlugin=api.pluginInfo()
        assertFalse(localPlugin.canUpdate)
        assertTrue(localPlugin.running.isNotBlank())
        assertFalse(api.pluginCheck(localPlugin).available)
        assertTrue(runCatching {api.pluginApply(localPlugin) {}}.exceptionOrNull() is IllegalArgumentException)
        assertEquals(usageWindows.toSet(),usage.keys)
        assertEquals(364,usage.getValue("today").heat.size)
        assertEquals(7,usage.getValue("7d").days.size)
        assertEquals(usage.getValue("today").heat,usage.getValue("30d").heat)
        assertTrue(api.speechAvailable())
        val wave = api.synthesize("新的旅程")
        assertTrue(validWav(wave))
        assertEquals(960+44,wave.size)
        assertArrayEquals(ByteArray(960) { 4 },wave.copyOfRange(44,wave.size))
        assertFalse(validWav(wave.copyOf(70)))
        assertFalse(validWav(wave.clone().apply { this[20]=3 }))
        val catalog = api.catalog(Catalog())
        val codex = catalog.forService(true,true)!!
        val notes = catalog.forService(false,true)!!
        assertEquals(2,codex.sessions.size)
        assertEquals("mixed catalog ${catalog.sessions.map { it.key.session to it.workspace }}; workspaces ${catalog.workspaces.map { it.id to it.sessions }}",1,notes.sessions.size)
        val key = notes.sessions.single().key
        assertEquals("notes-1",key.session)
        assertEquals("notes",notes.workspaces.single().id)
        assertFalse(key.codex)
        val settings = api.sessionInfo(key)
        assertEquals("read-only",settings.permission)
        assertEquals(listOf("read-only"),settings.allowed.map { it.value })
        assertEquals(false,settings.team)
        assertEquals(65,settings.usage.optInt("outputTokens"))
        val history = Page.parse(key,api.history(key))
        assertEquals("笔记已整理。",history.rows.last().text)
        val archived = api.archived(catalog.workspaces)
        assertEquals(listOf("notes-2"),archived.map { it.key.session })
        val choices = Models.parse(api.get("/session/models",key.params()))
        assertEquals(listOf("deepseek-chat","deepseek-reasoner"),choices.choices.map { it.model })
        val model = choices.choices.last()
        api.post("/session/select-model",model.asJson().put("sessionId",key.session))
        assertEquals(model.model,Models.parse(api.get("/session/models",key.params().put("fresh",1))).selected?.model)
        val commands = api.suggestions(key,DraftToken.active(key.storage,"/sum",4)!!)
        assertEquals("/summary",commands.choices.single().value)
        val refs = api.suggestions(key,DraftToken.active(key.storage,"@",1)!!)
        assertEquals(listOf("@notes.md","@[笔记](dsh-session:notes-1)"),refs.choices.map { it.value })
        val listing = api.get("/directory/listing",json("path" to notes.workspaces.single().path))
        assertEquals("notes.md",listing.obj("listing").rows("entries").single().str("name"))
        val receipts = mutableListOf<PendingSend>()
        for (mode in listOf(false,true)) {
            val send = PendingSend.create(key,"追加指令 $mode",model,ActivityState(running = true),steer = mode)
            val result = deliver(HostDelivery(api),send,{},emptyList())
            assertEquals(result.error,Delivery.Accepted,result.state)
            receipts += result.copy(after = history.latest)
        }
        val entries = File(home,"dsh-sends.jsonl").readLines().map { Json(it) }
        assertEquals(listOf("queue","steer"),entries.map { it.str("mode") })
        assertTrue(entries.all { it.str("id") == key.session && it.str("model") == "deepseek-reasoner" })
        assertFalse(File(home,"turns.txt").exists())
        val page = api.synchronize(key,history,checkHead=true,fresh=true)
        assertTrue(page.rows.map { it.text }.toString(),page.rows.any { it.text=="已记录：追加指令 true" })
        assertEquals(receipts.map { it.id }.toSet(),deliveryMatches(key,page.rows,receipts).keys)
        val reopened = Page.parse(key,api.history(key,fresh=true))
        assertEquals(6,reopened.rows.size)
        assertEquals(reopened.rows.map { it.text },page.rows.map { it.text })
        assertEquals(page.rows.map { it.id },Page.parse(key,page.snapshot()).rows.map { it.id })
        assertEquals(3,reopened.rows.count { !it.user })
    }

    @Test fun movedAddressNeedsPairedHealthAndAuthenticatedStatus() = desktop { _,device,_ ->
        val actual=device.endpoints.first {it.local}
        val old="http://127.0.0.1:1"
        val stale=device.edit("pilotEndpoints" to json("lanUrls" to listOf(old)),"mode" to "Auto")
        val seen=java.util.concurrent.CopyOnWriteArrayList<Pair<String,Boolean>>()
        val other=java.net.ServerSocket(0,1,java.net.InetAddress.getByName("127.0.0.1"))
        val responder=launch(Dispatchers.IO) {
            while(isActive && !other.isClosed) {
                val socket=try {other.accept()} catch(_:java.net.SocketException) {break}
                socket.use {
                    it.soTimeout=2000
                    val input=it.getInputStream().bufferedReader()
                    val path=input.readLine().split(" ")[1]
                    val headers=generateSequence {input.readLine()}.takeWhile(String::isNotEmpty)
                        .map {line->line.substringBefore(':')}.toList()
                    val sensitive=headers.any {name->name.startsWith("X-Dsh-",true) ||
                        name.equals("Authorization",true) || name.equals("Cookie",true)}
                    seen+=path to sensitive
                    val body=json("ok" to true,"service" to "dsh-mobile-plugin","instanceId" to "different").toString()
                    it.getOutputStream().bufferedWriter().use {out->
                        out.write("HTTP/1.1 200 OK\r\nContent-Length: ${body.length}\r\nConnection: close\r\n\r\n$body")
                    }
                }
            }
        }
        try {
            val stranger=Endpoint("http://127.0.0.1:${other.localPort}",false)
            val options=listOf(stranger,stranger,actual)
            MobileClient(stale,true).use {assertNull(it.recognize(options))}
            MobileClient(stale.edit("mode" to "Relay")).use {assertNull(it.recognize(options))}
            assertTrue(seen.isEmpty())
            MobileClient(stale).use {newClient->
                val status=newClient.recognize(options)
                assertEquals(device.instance,status?.str("instanceId"))
                assertEquals(listOf("/api/mobile/v1/health" to false),seen.toList())
                assertEquals(actual,newClient.connected?.route)
                assertEquals(actual,newClient.currentDevice.endpoints.first())
                val retained=Device(Json(newClient.currentDevice.credentials.toString()))
                assertEquals(actual,retained.endpoints.first())
                assertTrue(newClient.get("/monitor").has("items"))
            }
            seen.clear()
            val occupied=stale.edit("pilotEndpoints" to json("lanUrls" to listOf(stranger.address)))
            MobileClient(occupied).use {client->
                assertTrue(runCatching {client.get("/monitor")}.exceptionOrNull() is java.io.IOException)
                assertNull(client.connected)
                assertEquals(listOf("/api/mobile/v1/health" to false),seen.toList())
            }
        } finally {other.close();responder.cancelAndJoin()}
    }

    @Test fun socketSharesVerifiedHeartbeatsAndEncryptedChatThenDropsProofOnHandoff() = desktop(mixed=true,events=true) { _,device,api ->
        val local = api.check().str("instanceId")
        assertEquals(device.instance,local)
        val channel = api.heartbeat()
        assertNotNull(channel)
        assertTrue("Expected paired /mux heartbeat, not fallback",api.socketReady)
        assertEquals(channel,api.freshLink)
        val key=ThreadKey(device.id,"notes-1")
        val done=CompletableDeferred<Unit>()
        val reader=launch {
            api.stream("/session/stream",key.params().put("lastSeq",1)) { _,frame ->
                if (frame.optLong("seq") >= 7 || frame.str("type")=="turn/end") done.complete(Unit)
            }
        }
        try {
            withTimeout(9000) { done.await() }
            assertTrue(api.socketReady)
            assertEquals(channel,api.heartbeat())
        } finally { reader.cancelAndJoin() }
        assertEquals(0,api.socketInflight)
        assertTrue(api.socketReady)
        api.networkChanged(false,true)
        assertNull(api.freshLink)
        assertFalse(api.socketReady)
    }

    @Test fun singlePairingControlsTheSameHarnessSessionAndReadsOnlyItsLocalFrames() = desktop(localAgent=true) { home, device, api ->
        assertTrue(api.check().optBoolean("pilotUnified"))
        assertTrue(api.currentDevice.credentials.optBoolean("pilotUnified"))
        val cat=api.catalog(Catalog())
        assertEquals(2,cat.sessions.count { it.key.codex })
        val key=cat.sessions.single { it.key.session=="session-local-demo" }.key
        assertEquals(device.id,key.device)
        assertEquals("local-dsh",cat.sessions.single{it.key==key}.workspace)
        val model=Models.parse(api.get("/session/models",json("engine" to "deepseek"))).selected
        assertEquals("deepseek-flash",model?.model)
        val codex=Models.parse(api.get("/session/models",json("engine" to "codex"))).forService(true)
        assertEquals("codex",codex?.selected?.provider)
        val back=Models.parse(api.get("/session/models",json("engine" to "deepseek"))).forService(false)
        assertEquals(model,back?.selected)
        val disk = java.util.concurrent.atomic.AtomicReference<Page>()
        val inbox=ReplyInbox(this,api,{disk.get()},{emptyList()}) { _,page -> disk.set(page) }
        try {
            inbox.watch(key)
            val send=PendingSend.create(key,"第一条",model,ActivityState())
            assertEquals(Delivery.Accepted,deliver(HostDelivery(api),send,{}).state)
            assertTrue(HostDelivery(api).delivered(key,send.id))
            withTimeout(10000) { while(disk.get()?.historyTail()?.text!="本地回复 1") delay(60) }
            withTimeout(10000) { while(disk.get()?.historyTail()?.status!="completed") delay(60) }
            assertEquals(1700L,disk.get().historyTail()?.elapsed)
            val second=PendingSend.create(key,"第二条",model,ActivityState())
            assertEquals(Delivery.Accepted,deliver(HostDelivery(api),second,{}).state)
            withTimeout(10000) { while(disk.get()?.historyTail()?.turn!=2 || disk.get()?.historyTail()?.status!="completed") delay(60) }
            val full=Page.parse(key,api.history(key,fresh=true))
            assertEquals(listOf("第一条","本地回复 1","第二条","本地回复 2"),full.rows.map {it.text})
            assertEquals(full.rows.map {it.text},disk.get().rows.map {it.text})
            assertEquals(2,deliveryMatches(key,full.rows,listOf(send,second)).size)
            assertEquals(2,File(home,"local-prompts").readLines().size)
        } finally {inbox.forget(key)}
    }

    @Test fun codexReplyIsCachedInTheBackgroundWithOneDeliveryAndNoOpenChat() = desktop { home,device,api ->
        val workspace = api.catalog(Catalog()).workspaces.first { it.title=="旅行计划" }
        val created = api.post("/session/new",json("workspaceId" to workspace.id,"requestId" to newId()))
        val key = ThreadKey(device.id,created.getString("sessionId"))
        assertTrue(key.codex)
        val disk = java.util.concurrent.atomic.AtomicReference<Page>()
        val received = CompletableDeferred<Page>()
        val inbox = ReplyInbox(this,api,{ disk.get() },{ emptyList() }) { owner,page ->
            val saved = Page.parse(owner,page.snapshot())
            disk.set(saved)
            if (saved.historyTail()?.status == "completed") received.complete(saved)
        }
        inbox.watch(key,tentative=true)
        try {
            delay(300)
            val send = PendingSend.create(key,"后台测试",null,ActivityState())
            assertEquals(Delivery.Accepted,deliver(HostDelivery(api),send,{}).state)
            val page = withTimeout(10000) { received.await() }
            val end = page.historyTail()!!.source.obj("turnLifecycle").getLong("endedAt")
            val row = Conversation(key,"","","",end,false,null,"",endedAt=end,endedTurn=1,outcome="completed")
            assertTrue(inbox.finish(row).await())
            assertEquals("已添加到清单。",page.historyTail()?.text)
            assertEquals(1000L,page.historyTail()?.elapsed)
            assertEquals(1,page.rows.count(send::matches))
            assertEquals(1,File(home,"turns.txt").readLines().size)
            val full = Page.parse(key,api.history(key,fresh=true)).merge(page)
            assertFalse(full.hasStreamedAnswer)
            assertEquals(page.rows.map { it.text },full.rows.map { it.text })
        } finally { inbox.forget(key) }
    }

    @Test fun backgroundHarnessReaderSavesBeforeChatOpensEvenWhenHistoryFails() =
        desktop(mixed=true,events=true,localHistory=true) { home,device,api ->
            val key = ThreadKey(device.id,"session-recovery")
            val disk = java.util.concurrent.atomic.AtomicReference<Page>()
            val received = CompletableDeferred<Page>()
            val inbox = ReplyInbox(this,api,{ disk.get() },{ emptyList() }) { owner,page ->
                assertEquals(key,owner)
                disk.set(Page.parse(owner,page.snapshot()))
                if (page.historyTail()?.status == "completed") received.complete(page)
            }
            inbox.watch(key,tentative=true)
            inbox.watch(key)
            try {
                val page = withTimeout(12000) { received.await() }
                val end = page.historyTail()!!.source.obj("turnLifecycle").getLong("endedAt")
                val row = Conversation(key,"","","",end,false,null,"",endedAt=end,endedTurn=1,outcome="completed")
                assertTrue(inbox.finish(row).await())
                val cached = disk.get()
                assertTrue(cached.containsReply(row))
                assertFalse(cached.containsReply(row.copy(endedTurn=2,endedAt=end+10)))
                assertEquals(listOf("测试提问","已收到完整回复"),cached.rows.map { it.text })
                assertEquals(14452L,cached.historyTail()?.elapsed)
                assertFalse(cached.snapshot().toString().contains("内部"))
                assertFalse(File(home,"dsh-sends.jsonl").exists())
            } finally { inbox.forget(key) }
        }

    @Test fun completionBetweenPollsReadsTheMissingTurnWithoutOpeningOrSending() =
        desktop(mixed=true,localHistory=true) { home,device,api ->
            val key = api.catalog(Catalog()).sessions.single { it.key.session == "session-recovery" }.key
            val log = File(home,"data/sessions/notes/session-recovery/session.v4.jsonl")
            log.parentFile!!.mkdirs()
            val start = System.currentTimeMillis() - 39318L
            log.writeText(json("type" to "session","version" to 4,"id" to key.session).toString()+"\n")
            fun append(type:String,seq:Int,time:Long,data:Json) {
                log.appendText(json("type" to type,"seq" to seq,"time" to time,"data" to data).toString()+"\n")
            }
            append("turn/start",0,start,json("turn" to 2))
            append("user/message",1,start+73,json("role" to "user","source" to json("kind" to "user"),
                "content" to listOf(json("type" to "text","text" to "问题"))))
            val row = Conversation(key,"","","",start,false,null,"",endedAt=start+39318L,endedTurn=2,outcome="completed")
            var disk = Page()
            val inbox = ReplyInbox(this,api,{ disk },{ emptyList() }) { _,page -> disk = page }
            val result = inbox.finish(row)
            delay(150)
            assertFalse(result.isCompleted)
            append("assistant/message",2,start+38000,json("turn" to 2,"step" to 1,"message" to json("role" to "assistant",
                "content" to listOf(json("type" to "text","text" to "后台回复")))))
            append("turn/end",3,start+39318L,json("turn" to 2,"reason" to json("kind" to "completed")))
            assertTrue(withTimeout(10000) { result.await() })
            assertEquals("后台回复",disk.historyTail()?.text)
            assertEquals(39318L,disk.historyTail()?.elapsed)
            assertFalse(File(home,"dsh-sends.jsonl").exists())
        }

    @Test fun harnessStreamRecoversWhenHistoryStaysUnavailable() =
        desktop(mixed=true,events=true,localHistory=true) { _,device,api ->
            val key = ThreadKey(device.id,"session-recovery")
            val done = CompletableDeferred<LiveMessage>()
            val reader = launch {
                var current = LiveMessage()
                api.stream("/session/stream",key.params().put("lastSeq",0).put("frameBatch",1)) { _,frame ->
                    current = current.reduce(frame,key.session)
                    if (current.complete) done.complete(current)
                }
            }
            try {
                assertTrue(runCatching { api.history(key) }.exceptionOrNull() is HostError)
                val live = withTimeout(10000) { done.await() }
                val page = Page().withStreamedReply(key,live,emptyList())!!
                assertEquals(listOf("测试提问","已收到完整回复"),page.rows.map { it.text })
                assertEquals("demo",page.rows.first().clientId)
                assertEquals(14452L,page.rows.last().elapsed)
                assertFalse(page.snapshot().toString().contains("内部"))
            } finally { reader.cancelAndJoin() }
        }

    @Test fun mixedProviderEncryptedStreamReplaysHistoryBeforeLiveControls() = desktop(mixed=true,events=true) { _,device,api ->
        val key=ThreadKey(device.id,"notes-1")
        val seen=mutableListOf<Pair<String,LiveMessage>>()
        val done=CompletableDeferred<Unit>()
        var current=LiveMessage(seq=1)
        val reader=launch {
            api.stream("/session/stream",key.params().put("lastSeq",1)) { _,frame ->
                current=current.reduce(frame,key.session)
                seen.add(frame.str("type") to current)
                if (current.seq>=7 && current.complete) done.complete(Unit)
            }
        }
        val ok=withTimeoutOrNull(10000) { done.await() }
        reader.cancelAndJoin()
        val types=seen.map { it.first }.toString()
        assertNotNull(types,ok)
        assertTrue(types,seen.any { it.second.draft=="笔记已整理。" && it.second.seq<5 })
        assertTrue(types,seen.any { it.second.draft=="第一 步" })
        assertTrue(types,seen.any { it.second.pending?.str("rpcId")=="request-a" })
        assertTrue(types,seen.any { it.first=="approval/decided" && it.second.pending==null })
        assertTrue(types,seen.any { it.second.queue.firstOrNull()?.text=="下一条" })
        assertTrue(types,seen.any { it.second.jobs.firstOrNull()?.str("id")=="a1" })
        assertFalse(seen.any { it.second.jobs.any { job -> job.str("id")=="wrong" } })
        assertTrue(current.jobs.isEmpty() && current.queue.isEmpty())
        assertEquals("本周计划",current.goal?.str("objective"))
        assertEquals("完整答案",current.draft)
    }

    @Test fun registeredWorkspaceFileOperationsAreScopedAndRequireExplicitReplacement() = desktop(mixed=true) { home,device,api ->
        val key=ThreadKey(device.id,"")
        val session=key.copy(session="notes-1")
        val folder=File(home,"notes")
        val test=File(folder,"测试 说明.txt")
        val start=api.folder(key,folder.path)
        assertEquals("notes.md",start.entries.single().name)
        assertTrue(api.changeFile(start,FileAction.Create,test.name,content="原始内容").getBoolean("created"))
        val duplicate=runCatching { api.changeFile(start,FileAction.Create,test.name,content="覆盖") }.exceptionOrNull()
        assertTrue(duplicate is HostError && duplicate.status==409)
        assertEquals("原始内容",test.readText())
        val folder2=api.folder(key,folder.path)
        val item=folder2.visible("说明").single()
        assertEquals("@\"${test.path}\"",WorkspaceFolder.references(listOf(item,item),device.id))
        assertTrue(runCatching { WorkspaceFolder.references(listOf(item),"other") }.isFailure)
        assertTrue(runCatching { folder2.child("../escape") }.isFailure)
        val renamed=File(folder,"旅行.md")
        api.changeFile(folder2,FileAction.Rename,renamed.name,item)
        assertEquals("原始内容",renamed.readText())
        assertFalse(test.exists())
        val blocked=runCatching { api.saveBody(session,renamed.path,"# 标题",true) }.exceptionOrNull()
        assertTrue(blocked is HostError && blocked.status==409 && blocked.code=="file-exists")
        assertEquals("原始内容",renamed.readText())
        val written=api.saveBody(session,renamed.path,"# 标题",true,true)
        assertTrue(written.getBoolean("overwritten"))
        assertEquals("# 标题",renamed.readText())
        val folder3=api.folder(key,folder.path)
        api.changeFile(folder3,FileAction.Delete,item=folder3.visible("旅行").single())
        assertFalse(renamed.exists())
        val source=File(home,"输入.txt").apply {writeText("上传到目录")}
        api.upload(source,source.name,false,dest=folder.path)
        assertEquals(source.readText(),File(folder,source.name).readText())
        val notRegistered=runCatching { api.upload(source,"unwanted.txt",false,dest=home.path) }.exceptionOrNull()
        assertTrue(notRegistered is HostError)
        assertFalse(File(home,"unwanted.txt").exists())
        val part=File(home,"文件片段.bin").apply {
            writeBytes(ByteArray(1900123) {((it*1531+it/345)%239).toByte()})
        }
        val journal=object:UploadJournal {
            var saved:String?=null
            override fun read(key:String)=UploadCheckpoint.parse(saved)
            override fun write(key:String,checkpoint:UploadCheckpoint?) {saved=checkpoint?.encoded()}
        }
        val first=runCatching {
            api.upload(part,part.name,false,dest=folder.path,journal=journal) {done,_->
                if(done>0) throw java.io.IOException("local connection lost")
            }
        }.exceptionOrNull()
        assertTrue(first is java.io.IOException)
        val interrupted=checkNotNull(UploadCheckpoint.parse(journal.saved))
        assertEquals(1,interrupted.index)
        assertFalse(File(folder,part.name).exists())
        val progress=mutableListOf<Long>()
        val resumed=api.upload(part,part.name,false,dest=folder.path,journal=journal) {done,_->progress+=done}
        assertEquals(interrupted.id,resumed.str("uploadId"))
        assertEquals(interrupted.bytes,progress.first())
        assertTrue(progress.zipWithNext().all {(x,y)->x<y})
        assertEquals(part.length(),progress.last())
        assertArrayEquals(part.readBytes(),File(folder,part.name).readBytes())
        assertNull(journal.saved)
        val recovered=api.post("/upload/finish",json("uploadId" to interrupted.id))
        assertEquals(resumed.str("path"),recovered.str("path"))
        assertEquals(1,folder.listFiles()!!.count { it.name.startsWith("文件片段") })
    }

    @Test fun encryptedFileRangesSupportSeekingAndRespectBothKindsOfFilePermission() = desktop(mixed=true) { home,device,api ->
        val files=api.catalog(Catalog())
        val bytes=ByteArray(2*1024*1024+481) { ((it*991+it/10000)%241).toByte() }
        val file=File(home,"notes/音频.bin").apply {writeBytes(bytes)}
        val target=RemoteFile(ThreadKey(device.id,""),file.absolutePath)
        val source=api.openRanges(target)
        assertEquals(file.length(),source.size)
        val buffer=ByteArray(294912)
        for (start in listOf(521124,1569999,2097140,0,5678,1000000)) {
            val n=source.read(start.toLong(),buffer)
            assertEquals(minOf(bytes.size-start,buffer.size),n)
            assertArrayEquals(bytes.copyOfRange(start,start+n),buffer.copyOf(n))
        }
        val transcript=files.sessions.first { it.title=="周末出行" }.key
        val plan=File(home,"旅行计划/旅行清单（测试）.txt")
        val read=api.openRanges(RemoteFile(transcript,plan.path))
        val count=read.read(0,buffer)
        assertArrayEquals(plan.readBytes(),buffer.copyOf(count))
        assertTrue(runCatching { api.openRanges(target.copy(path=plan.path)) }.exceptionOrNull() is HostError)
        val blocked=files.sessions.first { it.key.codex && it.key!=transcript }.key
        assertTrue(runCatching {api.openRanges(RemoteFile(blocked,plan.path))}.isFailure)
    }

    @Test fun desktopSessionOperationsPreserveOtherServicesAndDeduplicateForks() = desktop(mixed=true) { _,_,api ->
        val initial=api.catalog(Catalog())
        val key=initial.sessions.first { it.key.session=="notes-1" }.key
        val other=initial.sessions.filter { it.key.codex }.map { it.key }.toSet()
        suspend fun operation(path:String, vararg fields:Pair<String,Any?>)=
            api.post(path,key.params().copyWith(*fields).put("requestId",newId()))
        operation("/session/rename","title" to "第二章")
        val renamed=api.catalog(initial,true)
        assertEquals("第二章",renamed.sessions.first { it.key==key }.title)
        operation("/workspace/pin-session")
        val pinned=api.catalog(renamed,true)
        assertTrue(pinned.sessions.first { it.key==key }.pinned)
        operation("/workspace/unpin-session")
        val unpinned=api.catalog(pinned,true)
        assertFalse(unpinned.sessions.first { it.key==key }.pinned)
        val fork=key.params().put("requestId",newId()).put("atSeq",3).put("increaseTitle",true)
        val result=api.post("/session/fork",fork)
        val copy=result.getString("sessionId")
        assertNotEquals(key.session,copy)
        assertEquals(copy,api.post("/session/fork",fork).getString("sessionId"))
        val forked=api.catalog(unpinned,true)
        assertEquals(initial.sessions.size+1,forked.sessions.size)
        operation("/workspace/archive-session")
        val archive=api.archived(initial.workspaces)
        assertEquals(setOf("notes-2","notes-1"),archive.map { it.key.session }.toSet())
        val hidden=api.catalog(forked,true)
        assertFalse(hidden.sessions.any { it.key==key && !it.archived })
        assertEquals(other,hidden.sessions.filter { it.key.codex }.map { it.key }.toSet())
        operation("/workspace/unarchive-session")
        assertEquals(listOf("notes-2"),api.archived(initial.workspaces).map { it.key.session })
        val returned=api.catalog(hidden,true)
        assertTrue(returned.sessions.any { it.key==key && !it.archived })
        // No cleanup is executed. An accidental request without an explicit confirmation must fail.
        val failure=runCatching { api.post("/workspace/clear-archived",Json()) }.exceptionOrNull()
        assertTrue(failure is HostError && failure.code=="confirm-required")
    }

    @Test fun gitWorkspaceReadStageInspectCommitAndSwitchBranch() = desktop(git=true) { home,_,api ->
        val catalog=api.catalog(Catalog())
        val project=catalog.workspaces.first { it.id=="git-qa" }
        assertTrue(project.git)
        val unregistered=catalog.workspaces.first { it.title=="旅行计划" }
        assertTrue(runCatching { GitRepository(api,unregistered.id).info() }.exceptionOrNull() is HostError)
        val info=api.get("/git/repo",json("workspaceId" to project.id))
        assertEquals("main",info.str("branch"))
        val repo=GitRepository(api,project.id,info.getString("root"))
        val stagedBefore=repo.changes()
        val file=stagedBefore.first { it.path=="日程.md" }
        assertFalse(file.staged)
        assertTrue(file.changes=="+1  -1")
        val diff=repo.diff(file)
        assertEquals(listOf("星期六","星期日"),diff.lines.filter { it.kind in listOf("add","del") }.map { it.text })
        assertEquals(2,diff.lines.first { it.kind=="add" }.current)
        assertTrue(runCatching { repo.checkout("dirty",true) }.exceptionOrNull() is HostError)
        repo.stage(listOf(file),true)
        val staged=repo.changes().first { it.path==file.path }
        assertTrue(staged.staged)
        assertEquals(diff.lines,repo.diff(staged).lines)
        repo.stage(listOf(staged),false)
        assertFalse(repo.changes().any { it.staged })
        repo.stage(listOf(file),true)
        val saved=repo.commit("调整周末日程")
        assertEquals(40,saved.length)
        val log=repo.log(0)
        assertEquals("调整周末日程",log.rows("commits").first().str("subject"))
        val record=repo.show(saved)
        val change=GitFile.parse(record.rows("files").single(),"history")
        assertEquals("日程.md",change.path)
        assertEquals(diff.lines,repo.diff(change,saved).lines)
        assertEquals(2,repo.overview(false).obj("code").getInt("commits"))
        repo.checkout("qa/weekend",true)
        assertEquals("qa/weekend",repo.branches().str("current"))
        repo.checkout("main",false)
        assertEquals("main",repo.branches().str("current"))
        assertFalse(File(home,"旅行计划/.git/refs/remotes").exists())
        val foreign=GitRepository(api,project.id,home.absolutePath)
        assertTrue(runCatching { foreign.changes() }.exceptionOrNull() is HostError)
    }

    @Test fun encryptedMonitorLongPollRetainsTasksAndCanBeCancelled() = desktop { _,_,api ->
        val feed = MonitorFeed()
        val full = api.get("/monitor")
        assertTrue(feed.accept(full))
        assertTrue(full.rows("items").isNotEmpty())
        assertTrue(feed.params().str("rev").isNotEmpty())
        val reply = withTimeout(8000) { api.get("/monitor",feed.params(1)) }
        assertTrue(reply.optBoolean("unchanged"))
        assertFalse(feed.accept(reply))
        val waiting = launch { api.get("/monitor",feed.params()) }
        delay(400)
        assertTrue(waiting.isActive)
        withTimeout(2500) { waiting.cancelAndJoin() }
        assertTrue(api.get("/monitor").has("items"))
    }

    @Test fun desktopClientCompatibility() = desktop { home,device,api ->
            assertEquals(device.instance, api.check().str("instanceId"))
            val rows = api.catalog(Catalog())
            assertEquals(2, rows.sessions.size)
            assertEquals(rows.sessions.map { it.key }, api.catalog(rows).sessions.map { it.key })
            val right = rows.sessions.first { it.title == "周末出行" }
            val info = api.sessionInfo(right.key)
            assertEquals("workspace-write",info.permission)
            assertEquals(SessionInfo.defaults,info.allowed)
            val other = rows.sessions.first { it.title != right.title }
            assertTrue(right.key.codex)
            assertTrue(api.history(right.key).rows("items").any { it.str("text").contains("旅行清单") })
            assertEquals("继续整理",api.activity(right.key).prediction)
            val models = Models.parse(api.get("/session/models",right.key.params()))
            assertEquals("high", models.selected?.effort)
            assertTrue("persistent" in models.selected!!.options)

            val path = File(home,"旅行计划/旅行清单（测试）.txt")
            val destination = ByteArrayOutputStream()
            val meta = api.inspectFiles(right.key,listOf(path.path)).getValue(path.path)
            meta.checkAccess()
            assertEquals(path.length(),meta.bytes)
            assertTrue(meta.unchanged(meta.revision,path.length()))
            assertFalse(meta.unchanged(meta.revision,path.length()+1))
            val blocked = api.inspectFiles(other.key,listOf(path.path)).getValue(path.path)
            assertEquals("denied",blocked.status)
            assertTrue(runCatching { blocked.checkAccess() }.isFailure)
            api.download("/session/file",right.key.params().put("path",path.path),destination)
            assertArrayEquals(path.readBytes(), destination.toByteArray())
            val savedArtifact = Artifact(RemoteFile(right.key,path.path),1)
            val bundle = api.archive(right.key,listOf(savedArtifact,savedArtifact),File(home,"archives"),{"第 $it 轮"})
            java.util.zip.ZipFile(bundle).use { zip ->
                assertEquals(1,zip.size())
                val entry = zip.getEntry("第 1 轮/${path.name}") ?: error(zip.entries().toList().toString())
                assertArrayEquals(path.readBytes(),zip.getInputStream(entry).use { it.readBytes() })
            }
            val blockedFolder = File(home,"refused")
            assertTrue(runCatching { api.archive(other.key,listOf(savedArtifact),blockedFolder,{"1"}) }
                .exceptionOrNull() is IllegalArgumentException)
            assertTrue(runCatching {
                api.archive(other.key,listOf(Artifact(RemoteFile(other.key,path.path),1)),blockedFolder,{"1"})
            }.exceptionOrNull() is ArchiveChanged)
            assertFalse(blockedFolder.exists())
            val refused = runCatching {
                api.download("/session/file",other.key.params().put("path",path.path),ByteArrayOutputStream())
            }.exceptionOrNull()
            assertTrue(refused is HostError && refused.status == 403)

            val seed = File(home, "upload.txt").apply { writeBytes(ByteArray(700001) { (it*31).toByte() }) }
            val uploaded = api.upload(seed, "聊天文件.txt", false, right.key.session)
            assertEquals(seed.length(), uploaded.getLong("bytes"))
            val sent = api.upload(seed, "种子数据.txt", true)
            val list = api.transfer("list").rows("items")
            assertTrue(list.any { it.str("id") == sent.str("id") })
            val incoming = list.first { it.str("direction") == "toPhone" }
            val output = File(home,"output.txt")
            api.receive(incoming,output)
            assertEquals("手机接收测试",output.readText())
            api.transfer("saved","id" to incoming.str("id"))
            api.transfer("remove","id" to sent.str("id"))

            val workspace = rows.workspaces.first { it.title=="旅行计划" }
            val created = api.post("/session/new",json("workspaceId" to workspace.id,"requestId" to newId()))
            val key = ThreadKey(device.id,created.getString("sessionId"))
            val ended = CompletableDeferred<Boolean>()
            val frameTypes = mutableListOf<String>()
            val live = launch {
                api.stream("/session/stream",key.params().put("lastSeq",0)) { _, frame ->
                    val type = frame.str("type")
                    frameTypes.add(type)
                    if (type=="turn/end") ended.complete(true)
                }
            }
            delay(230)
            val message = PendingSend.create(key,"测试消息",models.selected,ActivityState())
            val transport = HostDelivery(api)
            assertEquals(Delivery.Accepted,deliver(transport,message,{}).state)
            val running = api.activity(key,false)
            assertTrue(running.running && running.turnId.isNotEmpty())
            assertTrue(transport.delivered(key,message.id))
            assertEquals(Delivery.Accepted,deliver(transport,message.copy(state=Delivery.Checking),{}).state)
            assertTrue(withTimeout(9000) { ended.await() })
            live.cancelAndJoin()
            assertTrue(frameTypes.containsAll(listOf("turn/start","user/message","assistant/message","turn/end")))
            val history = Page.parse(key,api.history(key))
            assertEquals("已添加到清单。",history.rows.last().text)
            assertEquals(1,history.rows.count(message::matches))
            assertEquals(1,File(home,"turns.txt").readLines().size)
            val replay = api.synchronize(key, history, checkHead = true)
            assertEquals(history.rows.map { it.id }, replay.rows.map { it.id })
            val partial = history.copy(latest = history.rows.first().seq, rows = history.rows.take(1))
            val resumed = api.synchronize(key,partial,checkHead = false)
            assertEquals(history.rows.map { it.id },resumed.rows.map { it.id })
            val invalidated = api.synchronize(key,history.copy(generation="retired"),checkHead=false)
            assertEquals(history.generation, invalidated.generation)

            val entry = api.migrationEntry()
            val portable = migrationFrames(listOf(entry))
            val reader = MigrationReader()
            val record = portable.reversed().mapNotNull { reader.add(it) }.single().single()
            val mobile = pair(Invite.migration(record),json("name" to "Pilot 2","platform" to "android"))
            assertEquals(device.instance,mobile.instance)
            assertNotEquals(device.phoneId,mobile.phoneId)
            assertTrue(runCatching { pair(Invite.migration(record),json("name" to "second use")) }.isFailure)
    }
}
