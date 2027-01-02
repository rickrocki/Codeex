package app.codeex.mobile

import app.codeex.mobile.core.*
import app.codeex.mobile.storage.importDevice
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.runBlocking
import org.json.JSONArray
import org.junit.Assert.*
import org.junit.Test
import java.io.IOException

class ConversationTest {
    @Test fun historyFailuresDoNotDeclareAWorkingLinkOffline() {
        assertNull(chatWarning(LinkPhase.Ready,false))
        assertEquals(ChatWarning.History,chatWarning(LinkPhase.Ready,true))
        assertEquals(ChatWarning.History,chatWarning(LinkPhase.Recovering,true))
        assertEquals(ChatWarning.Disconnected,chatWarning(LinkPhase.Network,false))
        assertEquals(ChatWarning.Disconnected,chatWarning(LinkPhase.Offline,true))
    }

    @Test fun completionRetriesStopAndDoNotAcceptThePreviousTurn() {
        val key = ThreadKey("host","session-one")
        val end = 1798788522450L
        val page = Page.parse(key,json("lastSeq" to 9,"items" to listOf(json("seq" to 8,
            "role" to "assistant","text" to "旧回复","turnLifecycle" to json("state" to "completed","endedAt" to end)))))
        assertNull(CompletionRead(9,end).retryDelay(page,false))
        assertNotNull(CompletionRead(10,end).retryDelay(page,false))
        assertNotNull(CompletionRead(9,end+1).retryDelay(page,false))
        val missing = CompletionRead(9,end)
        assertEquals(listOf(300L,900L,2100L,4200L,null),List(5) { missing.retryDelay(page,true) })
    }

    @Test fun liveSnapshotsReplacePreviousListsAndRefuseOlderTurns() {
        val start=LiveMessage().reduce(json("type" to "turn/start","data" to json("turn" to 2),"seq" to 4))
        fun step(label:String,turn:Int=2,full:Boolean=false) = json("type" to "session/live-steps",
            "turn" to turn,"full" to full,"steps" to listOf(json("key" to "task","title" to label)))
        val changed=start.reduce(step("读取")).reduce(step("完成"))
        assertEquals(1,changed.steps.size)
        assertEquals("完成",changed.progress)
        assertSame(changed,changed.reduce(step("旧任务",1)))
        val cleared=changed.reduce(json("type" to "session/live-steps","turn" to 2,
            "full" to true,"steps" to emptyList<Json>()))
        assertTrue(cleared.steps.isEmpty())
        assertTrue(cleared.reduce(json("type" to "session/resync-required")).needsHistory)
        val asking=changed.reduce(json("type" to "approval/requested","approvalId" to "one","rpcId" to "rpc1"))
        val unrelated=asking.reduce(json("type" to "approval/decided","approvalId" to "two"))
        assertNotNull(unrelated.pending)
        val settled=unrelated.reduce(json("type" to "approval/decided","approvalId" to "one"))
        assertEquals("rpc1",settled.lastResolvedId)
        assertNull(settled.pending)
    }
    @Test fun speechKeepsCharactersAndSplitsAtASentenceBoundary() {
        val text = "回答。" + "🌸".repeat(4999)
        val chunks = speechChunks(text,8)
        assertEquals(text,chunks.joinToString(""))
        assertTrue(chunks.all { it.length<=8 && !it.first().isLowSurrogate() && !it.last().isHighSurrogate() })
        assertEquals("abc。",speechChunks("abc。defg",6).first())
        assertEquals("阅读说明",app.codeex.mobile.ui.spokenAnswer("**阅读**[说明](https://example.invalid)"))
        assertTrue(speechChunks("  ").isEmpty())
    }
    @Test fun missingIdsNeverCollapseDifferentAssistantReplies() {
        val rows = listOf("undefined","undefined","null","").mapIndexed { i,id ->
            json("id" to id,"seq" to i+1,"role" to "assistant","text" to "第${i+1}条") }
        val page = Page.parse(key,json("items" to rows,"lastSeq" to 4))
        assertEquals(4,page.rows.size)
        assertEquals(listOf("seq-1","seq-2","seq-3","seq-4"),page.rows.map { it.id })
    }
    @Test fun legacyAcknowledgementsAreMatchedOnceAndOnlyAfterTheLastKnownSequence() {
        val target = ThreadKey("one","notes")
        val first = PendingSend.create(target,"相同的问题",null,ActivityState()).copy(
            state=Delivery.Accepted,created=1000000L,after=4)
        val second = PendingSend.create(target,first.text,null,ActivityState()).copy(
            state=Delivery.Accepted,created=1000001L,after=4)
        fun row(n: Long) = Message("user$n",n,1,true,first.text,1000002L)
        val sends = listOf(second,first)
        assertEquals(mapOf(first.id to 6L),deliveryMatches(target,listOf(row(2),row(6)),sends))
        assertEquals(mapOf(first.id to 6L,second.id to 10L),deliveryMatches(target,listOf(row(6),row(10)),sends))
        assertTrue(deliveryMatches(target,listOf(row(6).copy(clientId="other")),sends).isEmpty())
        assertTrue(deliveryMatches(target,listOf(row(6).copy(time=500000)),sends).isEmpty())
        assertTrue(deliveryMatches(target,listOf(row(6).copy(blocks=listOf(json("type" to "image")))),sends).isEmpty())
        assertTrue(deliveryMatches(target.copy(device="two"),listOf(row(6)),sends).isEmpty())
        assertTrue(deliveryMatches(target,listOf(row(6)),listOf(first.copy(state=Delivery.Uncertain))).isEmpty())
        assertEquals(4L,PendingSend.restore(first.saved()).after)
        assertEquals(mapOf(second.id to 6L),deliveryMatches(target,listOf(row(6).copy(clientId=second.id)),sends))
    }

    @Test fun commandReceiptDoesNotRequireAUserMessageInHistory() = runBlocking {
        val command=PendingSend.create(ThreadKey("one","notes"),"/summary",null,ActivityState())
        val status=deliver(object:DeliveryTransport {
            override suspend fun submit(body:Json)=json("handledAs" to "command","accepted" to true)
            override suspend fun delivered(key:ThreadKey,clientMessageId:String):Boolean = error("waited for command text")
        },command,{})
        assertTrue(status.command)
        assertEquals(Delivery.Accepted,status.state)
    }
    @Test fun composerSuggestionsDoNotCorruptTheRestOfTheDraft() {
        val before = "读一下 @my 和后面的代码"
        val token = DraftToken.active("work/a",before,before.indexOf(" 和后面"))!!
        assertEquals("my",token.query)
        val file = DraftToken.file(json("path" to "my project/doc.md","kind" to "file"))!!
        assertEquals("读一下 @\"my project/doc.md\" 和后面的代码",token.apply(file.value).first)
        val folder = DraftToken.file(json("path" to "work","kind" to "directory"))!!
        assertEquals("@work/",folder.value)
        assertNull(DraftToken.active("work/a","a@b.com",7))
        assertNull(DraftToken.active("work/a","/home/project",13))
        assertTrue(DraftToken.active("work/a","/mode",5)!!.slash)
        val reference = "@[标题](dsh-session:original-name)"
        val item = DraftToken.session(json("sessionId" to "1","mention" to reference))!!
        assertEquals(reference,item.value)
        assertNull(DraftToken.active("work/a",reference,reference.length))
    }
    @Test fun codexStatusSummaryUsesTheAnchorOfEachTurn() {
        val rows = (1..4).map { seq -> Message.parse(key,json("id" to "$seq","seq" to seq,"turn" to (seq+1)/2,
            "role" to if (seq % 2 == 1) "user" else "assistant","text" to "$seq")) }
        val groups = listOf(json("seq" to 1,"text" to "运行了命令"),json("seq" to 3,"text" to "构建了项目"))
        val rendered = transcript(rows,groups).visible()
        assertEquals("运行了命令",runSteps(null,rendered[1]).single().title)
        assertEquals("构建了项目",runSteps(null,rendered[3]).single().title)
        assertNull(runSteps(null,rendered[3]).single().request(key))
        assertTrue(rendered[0].process.isEmpty())
        assertEquals("构建了项目",runSteps(null,transcript(rows.takeLast(2),groups).visible().last()).single().title)
    }

    @Test fun displayMathLeavesLiteralCodeAndCurrencyAlone() {
        val dollar = '$'
        val fence = "$dollar$dollar"
        val body = "价格 $dollar" + "5\n\n$fence\nE=mc^2\n$fence"
        assertEquals("价格 $dollar" + "5\n\n~~~math\nE=mc^2\n~~~", mathBlocks(body))
        val literal = "~~~txt\n$body\n~~~"
        assertEquals(literal,mathBlocks(literal))
        assertTrue(renderableMath("\\frac{a^2}{\\sqrt{b}}"))
        assertFalse(renderableMath("\\includegraphics{test}"))
        assertFalse(renderableMath("\\newcommand{\\a}{x}"))
        assertFalse(renderableMath("{".repeat(40)+"}".repeat(40)))
        assertFalse(inlineFormula.containsMatchIn("费用 "+dollar+"3 与 "+dollar+"4"))
        assertEquals("x^2",inlineFormula.find("面积 "+dollar+"x^2"+dollar+"。")!!.groupValues[1])
    }

    @Test fun timelineDisplaysProcessOnceAndLoadsTheAddressOfTheChosenStep() {
        val step = json("kind" to "tool","name" to "read","callId" to "c1","summary" to "读取文件",
            "seq" to 3,"resultSeq" to 4,"state" to "ok","durationMs" to 945)
        val opener = json("id" to "u","role" to "user","turn" to 1,"text" to "检查",
            "turnProcess" to json("steps" to listOf(step)))
        val tool = json("id" to "t","role" to "assistant","turn" to 1,"blocks" to listOf(
            json("type" to "tool-call","callId" to "c1")))
        val reply = json("id" to "a","role" to "assistant","turn" to 1,"text" to "已检查")
        val full = listOf(opener,tool,reply).map { Message.parse(key,it) }
        val rows = transcript(full).visible()
        assertEquals(listOf("u","a"),rows.map { it.id })
        val inline = runSteps(null,rows.last()).single()
        assertEquals("读取文件",inline.title)
        assertEquals(4L,inline.request(key)!!.getLong("resultSeq"))
        val live = runSteps(json("run" to json("steps" to listOf(
            json("kind" to "think","index" to 0,"seq" to 6,"title" to "分析")))),rows.last()).single()
        assertEquals("分析",live.title)
        assertEquals(0,live.request(key)!!.getInt("index"))
        assertEquals("c1",full.first().process.single().str("callId"))
        assertEquals("磁盘空间不足",Message.parse(key,json("kind" to "turn-error","message" to "磁盘空间不足")).statusText())
    }

    @Test fun mobileReminderSettingsPreferSessionThenWorkspaceThenGlobal() {
        val key = ThreadKey("one","shared")
        val event = TaskEvent.Pending
        val base = TaskRules.parse(json("workspaces" to json("folder" to json("pending" to false))).toString())
        assertFalse(base.enabled(event,key,"folder",true))
        assertTrue(base.enabled(event,key,"elsewhere",true))
        val changed = base.changed(event,"sessions",key.device,key.session,true)
        assertTrue(changed.enabled(event,key,"folder",false))
        assertFalse(changed.enabled(event,key.copy(device="two"),"folder",true))
        assertFalse(changed.changed(event,"sessions",key.device,key.session,null).enabled(event,key,"folder",true))
    }

    @Test fun historyBackfillsNeverNotifyEvenWhenTheLedgerEvictsAnOldTurn() {
        val empty = json("running" to false,"completed" to false)
        repeat(68) {
            val last = json("turn" to it+1,"endedAt" to 1793015874071L+it,"status" to "completed")
            val old = empty.copyWith("lastTurn" to last)
            assertNull(taskSignal(empty,old))
            assertNull(taskSignal(null,old))
            assertNull(taskSignal(empty.copyWith("running" to true),old))
            assertNull(taskSignal(old,old.copyWith("lastTurn" to last.copyWith("endedAt" to 1793016000000L))))
            assertNull(taskSignal(empty,old.copyWith("lastTurn" to last.copyWith("status" to "failed"))))
            assertNull(taskSignal(Json(),json("lastTurn" to last)))
            assertEquals(TaskEvent.Completed,taskSignal(empty,old.copyWith("completed" to true))?.event)
            assertEquals(TaskEvent.Failed,taskSignal(empty,old.copyWith("lastTurnError" to json("code" to "error")))?.event)
            assertEquals(TaskEvent.Pending,taskSignal(empty,old.copyWith("pendingInteraction" to "approval"))?.event)
        }
    }

    @Test fun alertsDetectQuickConsecutiveTurnsDoNotReplayReadAndRecognizeNewQuestions() {
        fun turn(n: Int,status: String="completed",read: Long=0) =
            json("running" to false,"completed" to true,"lastTurn" to json("turn" to n,"status" to status,
                "endedAt" to n * 100,"readAt" to read))
        assertEquals(TaskEvent.Completed,taskSignal(turn(1),turn(2))!!.event)
        assertEquals(TaskEvent.Failed,taskSignal(turn(1),turn(2,"failed"))!!.event)
        assertNull(taskSignal(turn(1),turn(2,"interrupted")))
        assertNull(taskSignal(turn(1),turn(2,read=204)))
        assertNull(taskSignal(turn(2),turn(2)))
        val first = json("running" to true,"pendingInteraction" to "question","pendingCard" to json("rpcId" to "p1"))
        val second = first.copyWith("pendingCard" to json("rpcId" to "p2"))
        assertNull(taskSignal(first,first))
        assertNull(taskSignal(first,first.copyWith().apply { remove("pendingCard") }))
        assertNull(taskSignal(first.copyWith().apply { remove("pendingCard") },first))
        assertNull(taskSignal(first,first.copyWith("pendingCard" to json("rpcId" to "p1","label" to "edited"))))
        assertEquals(TaskEvent.Pending,taskSignal(first,second)!!.event)
    }
    @Test fun registeredImagesUseChunkOffsetsAndRequireConsistentIds() = runBlocking {
        val picture = RemoteFile.link(key,"dsh-local-image:0123456789abcdef?w=320&h=160","预览")
        assertEquals(2f,picture.aspectRatio)
        val fromBlock = RemoteFile.fromBlock(key,json("type" to "image","attachment" to
            json("attachmentId" to "pilot:0123456789abcdef","width" to 320,"height" to 160,"bytes" to 6)))
        assertEquals(picture.localImage,fromBlock.localImage)
        assertEquals(6L,fromBlock.size)
        assertEquals(2f,fromBlock.aspectRatio)
        val out = java.io.ByteArrayOutputStream()
        readRegisteredImage(picture,out,false) { request ->
            assertEquals("0123456789abcdef",request.str("id"))
            when (request.getInt("offset")) {
                0 -> json("next" to 3,"data" to "YWJj")
                3 -> json("data" to "ZGVm")
                else -> error("unexpected chunk")
            }
        }
        assertEquals("abcdef",out.toString("UTF-8"))
        assertTrue(runCatching { readRegisteredImage(picture,out,false) { json("next" to 8,"data" to "YWJj") } }.isFailure)
        assertTrue(RemoteFile.link(key,"dsh-local-image:../pic").localImage.isEmpty())
    }

    @Test fun mixedHostPartitionsWorkspacesWithoutDroppingOfflineComputers() {
        val service = "aihub-local-codex-main"
        val catalog = Catalog.parse("pc",json(
            "workspaces" to listOf(json("workspaceId" to service,"path" to "/shared"),
                json("workspaceId" to "dsh","path" to "/shared")),
            "items" to listOf(json("sessionId" to "codex-1", "cwd" to "/shared"),
                json("sessionId" to "dsh-1","workspaceId" to "dsh", "cwd" to "/shared"))))
        val codex = catalog.forService(true,false)!!
        val dsh = catalog.forService(false,true)!!
        assertEquals("codex-1",codex.sessions.single().key.session)
        assertEquals(service,codex.workspaces.single().id)
        assertEquals("dsh-1",dsh.sessions.single().key.session)
        assertEquals("dsh",dsh.workspaces.single().id)
        assertNull(dsh.forService(true,true))
        assertNull(Catalog().forService(true,false))
        assertNotNull(Catalog().forService(false,false))
        assertFalse(isCodexWorkspace("aihub-local-codexother"))
    }

    @Test fun expandedRecentsAlwaysKeepFiveAndMonitoringClearsExpiredPrompts() {
        val old = (1..7).map { session("idle$it",it.toLong()) }
        assertEquals(recent(old,false,1_000_000_000L),recent(old,true,1_000_000_000L))
        val hot = old.first().copy(interaction="question",pending=json("kind" to "question","rpcId" to "abc"))
        val done = Catalog(listOf(hot)).mergeMonitor(json("items" to listOf(json("sessionId" to hot.key.session,
            "running" to false,"completed" to true)))).sessions.single()
        assertEquals("",done.waiting)
        assertNull(done.pending)
    }

    @Test fun modelOptionsAreProviderScopedAndOnlyOfferHostChoices() {
        val input = json("routableProviders" to listOf("dsh"),
            "current" to json("provider" to "dsh", "model" to "reason"),
            "groups" to listOf(json("id" to "dsh","models" to listOf(json("id" to "reason",
                "reasoning" to json("efforts" to listOf(json("id" to "a","name" to "详细")), "defaultEffort" to "a"))))),
            "options" to listOf(json("title" to "输出速度","id" to "speed","value" to "normal",
                "choices" to listOf(json("name" to "默认","id" to "normal"),json("name" to "快","id" to "fast")))))
        val models = Models.parse(input)
        assertEquals("详细",models.selected!!.effortName)
        val option = models.optionsFor("dsh").single()
        assertTrue(models.optionsFor("other").isEmpty())
        assertEquals("默认",option.selected!!.name)
        assertEquals("fast",option.request("","dsh","fast").str("value"))
        assertTrue(runCatching { option.request("","dsh","unexpected") }.isFailure)
        assertSame(models,models.changed("other","speed","fast"))
        assertEquals("快",models.changed("dsh","speed","fast").options.single().selected!!.name)
    }

    @Test fun aLaterDeltaCanFinishAnExistingToolAndReplaceAnOldRow() {
        val tool = json("type" to "tool-call", "callId" to "read", "state" to "running", "output" to "file")
        val start = Page.parse(key, json("items" to listOf(
            json("id" to "user", "seq" to 1,"role" to "user","text" to "hi"),
            json("id" to "progress", "seq" to 3,"role" to "assistant","blocks" to listOf(tool))
        ), "lastSeq" to 3, "oldestSeq" to 1,"pilotGeneration" to "a"))
        val update = json("items" to listOf(
            json("id" to "user","seq" to 1,"role" to "user","text" to "hello"),
            json("id" to "answer","seq" to 5,"role" to "assistant","text" to "result")
        ), "lastSeq" to 6, "pilotGeneration" to "a",
            "toolResults" to listOf(json("callId" to "read","state" to "completed")))
        val merged = start.applyIncrement(key, update)!!
        assertEquals(listOf("hello","","result"),merged.rows.map { it.text })
        assertEquals("completed",merged.rows[1].blocks.single().str("state"))
        assertEquals("file",merged.rows[1].blocks.single().str("output"))
        assertEquals("running",start.rows[1].blocks.single().str("state"))
        val roundTrip = Page.parse(key,merged.snapshot())
        assertEquals(6L,roundTrip.latest)
        assertEquals("completed", roundTrip.rows[1].blocks.single().str("state"))
        assertEquals(3,merged.applyIncrement(key,update)!!.rows.size)
        assertNull(start.applyIncrement(key,update.copyWith("pilotGeneration" to "b")))
        assertNull(start.applyIncrement(key,update.copyWith("resyncRequired" to true)))
        assertNull(start.applyIncrement(key,update.copyWith("lastSeq" to 0)))
    }

    @Test fun offlineReadDropsOnlyStaleSyncCursors() = runBlocking {
        val original = json("sessionId" to "1", "pilotSince" to "before", "rev" to "bad", "limit" to 50)
        val offline = HostError(503,json("ok" to false,"error" to "that host is not connected to this relay"))
        val busy = HostError(503,json("ok" to false,"error" to "busy"))
        assertTrue(offline.definitelyOffline())
        assertFalse(busy.definitelyOffline())
        var count = 0
        val response = readWithRecovery(original,listOf(0,0)) { args, retry ->
            count++
            if (!retry) throw offline
            assertEquals(1,args.getInt("fresh"))
            assertEquals("1",args.getString("sessionId"))
            assertFalse(args.has("pilotSince"))
            assertFalse(args.has("rev"))
            assertEquals(50,args.getInt("limit"))
            json("ok" to true)
        }
        assertEquals(2,count)
        assertTrue(response.getBoolean("ok"))
        assertTrue(original.has("rev"))
        assertFalse(original.has("fresh"))
    }

    @Test fun olderHarnessCanReturnAPlainHistoryPageWithoutTheSyncProjection() = runBlocking {
        val request = json("sessionId" to "session-one","pilotSync" to 1,"limit" to 200)
        val result = readWithRecovery(request,listOf(0L)) { args, retry ->
            if (!retry) throw HostError(503, json("error" to "host-unavailable"))
            assertFalse(args.has("pilotSync"))
            assertEquals(60,args.optInt("limit"))
            assertEquals(1,args.optInt("fresh"))
            assertEquals("session-one",args.str("sessionId"))
            json("ok" to true)
        }
        assertTrue(request.has("pilotSync") && result.optBoolean("ok"))
    }

    @Test fun fileReferencesAndImageBlocksSurviveCaching() {
        val message = json("id" to "m","seq" to 1,
            "presentedFiles" to listOf(json("path" to "C:\\report.docx")),
            "images" to listOf(json("attachmentId" to "picture", "mediaType" to "image/png")),
            "turnProcess" to json("steps" to listOf(json("kind" to "tool","summary" to "读取文件"))))
        val page = Page.parse(key,json("items" to listOf(message),"lastSeq" to 1))
        val restored = Page.parse(key,page.snapshot()).rows.single()
        assertEquals("picture", restored.blocks.single().str("attachmentId"))
        assertEquals("C:\\report.docx",restored.files.single().str("path"))
        assertEquals("读取文件",restored.process.single().str("summary"))
    }
    @Test fun taskFramesAreScopedToTheVisibleRequest() {
        val s = "dsh-active"
        val request = json("type" to "question/requested", "rpcId" to "q2", "sessionId" to s,
            "questions" to listOf(json("question" to "继续吗？", "id" to "a")))
        val state = LiveMessage().reduce(request,s)
        assertEquals("q2",state.pending!!.getString("rpcId"))
        assertSame(state,state.reduce(request.copyWith("sessionId" to "another"),s))
        val other = state.reduce(json("type" to "question/resolved","questionRpcId" to "q1"),s)
        assertEquals("q2",other.pending!!.str("rpcId"))
        val answered = other.reduce(json("type" to "question/resolved","questionRpcId" to "q2"),s)
        assertNull(answered.pending)
        assertNull(answered.reduce(request,s).pending)
        val approval = answered.reduce(json("rpcId" to "rpc3","payload" to json(
            "type" to "approval/requested", "approvalId" to "p-1", "sessionId" to s)),s)
        assertEquals("rpc3",approval.pending!!.str("rpcId"))
        assertEquals("p-1",approval.pending.str("approvalId"))
    }

    @Test fun streamKeepsMarkdownWhitespaceButDropsStaleSteps() {
        fun chunk(text:String, step:Int=1) = json("type" to "session/event","event" to json(
            "type" to "assistant/chunk", "data" to json("turn" to 2, "step" to step,
                "chunk" to json("type" to "text-delta", "text" to text))))
        val stream = listOf("Hello"," ","world","\n\n","- ","清单").fold(LiveMessage()) { previous,text ->
            previous.reduce(chunk(text))
        }
        assertEquals("Hello world\n\n- 清单", stream.draft)
        val advanced = stream.reduce(chunk("下一步",2))
        assertEquals("下一步",advanced.draft)
        assertSame(advanced,advanced.reduce(chunk("过期",1)))
    }

    @Test fun queueEditsKeepItemIdentityAndPlacement() {
        fun queued(id:String, placement:String) = json("id" to id,"placement" to placement,
            "message" to json("content" to listOf(json("type" to "text","text" to "请继续"))))
        val initial = json("type" to "session/queue","items" to listOf(queued("one","queued"),queued("two","steering")))
        val state = LiveMessage().reduce(initial)
        assertEquals("one",state.queue.single { !it.steering }.id)
        assertEquals("two",state.queue.single { it.steering }.id)
        assertEquals("请继续",state.queue.first().text)
        assertTrue(state.reduce(initial.copyWith("items" to emptyList<Json>())).queue.isEmpty())
    }

    private val key = ThreadKey("host1","codex-alpha")
    private fun session(id:String, now:Long = 1, running:Boolean = false) =
        Conversation(key.copy(session=id),id,"","",now,running,null,"")

    @Test fun sessionsBelongToTheComputerEvenWithIdenticalPhoneAndThreadIds() {
        fun host(id:String): Device {
            val old = json("deviceId" to id,"hostName" to "Codex · $id","label" to "备注",
                "session" to json("deviceId" to "same-phone","deviceKey" to randomBytes(32).url64(),
                    "keyId" to "0000000000000000","instanceId" to id,"lanCandidates" to listOf("http://10.0.2.2:4000"),
                    "relayConfiguredUrls" to listOf("https://relay.example.org"),
                    "channelMode" to "auto","name" to ""))
            return importDevice(old)
        }
        val a=host("one")
        val b=host("two")
        assertEquals(a.phoneId,b.phoneId)
        assertNotEquals(a.id,b.id)
        assertNotEquals(ThreadKey(a.id,"codex-x").storage,ThreadKey(b.id,"codex-x").storage)
        assertEquals("备注",a.name)
        assertEquals(listOf(false,true), a.endpoints.map { it.relay })
        assertTrue(a.edit("mode" to "Relay").endpoints.single().relay)
        assertFalse(a.edit("mode" to "Lan").endpoints.single().relay)
        assertEquals(2,recent(listOf(session("alpha").copy(key=key.copy(device=a.id)),
            session("alpha").copy(key=key.copy(device=b.id))),true,20).size)
    }

    @Test fun recentSessionsDedupeAndKeepAllActiveTasks() {
        val active=(0..6).map { session("active$it",it.toLong(),true) }
        val now=172800000L+100
        val recent=(1..6).map { session("done$it",now-it) }
        val all=recent+active+listOf(active.last(),session("expired",1),session("archived",now).copy(archived=true))
        assertEquals(active.reversed(), recent(all,false,now))
        assertEquals(13,recent(all,true,now).size)
        assertEquals(recent.take(5),recent(recent,false,now))
    }

    @Test fun boardPrioritizesPendingQuestionsAndUnreadTasks() {
        val rows = listOf(session("ended"),session("unread").copy(unread=true),
            session("task",200,true),session("ask",100).copy(interaction="question"))
        val result = BoardRows.group(rows)
        assertEquals(listOf("ask","task"),result.working.map {it.title})
        assertEquals("unread",result.unread.single().title)
        assertEquals("ended",result.regular.single().title)
        assertEquals(8,result.collapsedLimit)
        assertEquals("刚刚",age(10,59000))
        assertEquals("1 小时前",age(10,3600010))
        assertEquals("9分23秒",duration(563000))
    }

    @Test fun sameGestureGuardsAsAndroidDrawer() {
        assertEquals(SwipeTarget.Board,swipeTarget(-120f,12f,-110f,300f))
        assertEquals(SwipeTarget.Board,swipeTarget(-42f,8f,-500f,300f))
        assertEquals(SwipeTarget.Drawer,swipeTarget(150f,11f,100f,300f))
        assertEquals(SwipeTarget.Stay,swipeTarget(-34f,5f,-690f,300f))
        assertEquals(SwipeTarget.Stay,swipeTarget(-80f,0f,-100f,300f))
        assertEquals(SwipeTarget.Stay,swipeTarget(-120f,129f,-620f,300f))
        assertNotEquals(SwipeTarget.Board,swipeTarget(-130f,0f,-450f,300f,true))
    }

    @Test fun catalogDeltaRequiresValidatedBaseAndOrder() {
        fun row(id:String) = json("sessionId" to id)
        val original = json("items" to listOf(row("a"),row("b")), "pilot" to json("reset" to true,"cursor" to "1"))
        val patch = json("items" to listOf(row("c")),"pilot" to json("base" to "1","cursor" to "2",
            "removed" to listOf("a"),"order" to listOf("c","b")))
        assertEquals(listOf("c","b"),mergeCatalog(original,patch,emptyList())!!.rows("items").map { it.str("sessionId") })
        assertNull(mergeCatalog(original,patch.copyWith("stale" to true),emptyList()))
        assertNull(mergeCatalog(original,json("items" to emptyList<String>()),emptyList()))
        assertNull(mergeCatalog(original,patch.copyWith("pilot" to patch.obj("pilot").copyWith("base" to "10")),emptyList()))
        for (order in listOf(listOf("c","c"), listOf("a","c"),listOf("c"),listOf("b","b","c"))) {
            assertNull(mergeCatalog(original,patch.copyWith("pilot" to patch.obj("pilot").copyWith("order" to order)),emptyList()))
        }
        assertEquals(2,original.rows("items").size)
    }

    @Test fun olderPageAndFreshTailDoNotDuplicateOrReplaceNewerRows() {
        fun page(range:IntRange,more:Boolean, generation:String="epoch")=Page.parse(key,json(
            "oldestSeq" to range.first,"lastSeq" to range.last,"hasMore" to more,"pilotGeneration" to generation,
            "items" to range.map { json("id" to "m$it","seq" to it,"text" to "msg $it") }))
        val initial=page(51..100,true)
        val joined=page(1..50,false).merge(initial,true)
        assertEquals(100,joined.rows.size)
        assertFalse(joined.more)
        val refreshed=page(60..111,true).merge(joined)
        assertEquals(111,refreshed.rows.size)
        assertEquals(111L,refreshed.latest)
        assertSame(refreshed,initial.merge(refreshed))
        assertEquals(7,page(1..7,false,"new").merge(refreshed).rows.size)
    }

    @Test fun streamReducerRejectsStaleEventsAndFlagsGaps() {
        val start=LiveMessage(3).reduce(json("type" to "turn/start","seq" to 4))
        assertTrue(start.running)
        assertSame(start,start.reduce(json("type" to "turn/end","seq" to 2)))
        val text=start.reduce(json("type" to "assistant/chunk","data" to json("chunk" to json("text" to "hello"))))
        assertEquals("hello",text.draft)
        assertTrue(text.reduce(json("type" to "tool/result","seq" to 8)).needsHistory)
        val finish=text.reduce(json("type" to "turn/end","seq" to 10))
        assertTrue(finish.complete)
        assertFalse(finish.running)
    }

    @Test fun hideFinalCodexMetadataWithoutTruncatingQuotedExamples() {
        val opening="<oai-mem-citation>"
        val block="$opening<citation_entries>example</citation_entries></oai-mem-citation>"
        assertEquals("正文",visibleAnswer(true,"正文\n$block"))
        assertEquals("正文",visibleAnswer(true,"正文$opening<cit",true))
        assertEquals("正文",visibleAnswer(true,"正文<oai-mem-",true))
        assertEquals("示例$block 段尾",visibleAnswer(true,"示例$block 段尾"))
        assertEquals(block,visibleAnswer(false,block))
    }

    @Test fun providerRoutingCannotInventMissingCapabilities() {
        val group=json("id" to "codex","models" to listOf(json("id" to "m1", "name" to "M")))
        val none=json("groups" to listOf(group),"routableProviders" to emptyList<String>())
        assertTrue(Models.parse(none).choices.isEmpty())
        assertEquals("m1",Models.parse(json("groups" to listOf(group))).selected?.model)
        assertTrue(Models.parse(json("groups" to listOf(group,group.copyWith("id" to "other")))).choices.isEmpty())
    }

    @Test fun interruptedWriteWaitsForLateReceiptAndDoesNotReplay() = runBlocking {
        val send=PendingSend.create(key,"文本",null,ActivityState())
        var writes=0
        var checks=0
        val api=object: DeliveryTransport {
            override suspend fun submit(body:Json):Json {
                writes++
                throw IOException("interrupted")
            }
            override suspend fun delivered(key:ThreadKey,clientMessageId:String):Boolean {
                assertEquals(send.id,clientMessageId)
                return ++checks>=2
            }
        }
        val results=mutableListOf<Delivery>()
        assertEquals(Delivery.Accepted,deliver(api,send,{results+=it.state},listOf(0,0)).state)
        assertEquals(1,writes)
        assertEquals(2,checks)
        assertEquals(listOf(Delivery.Checking),results)
        val restored = PendingSend.restore(send.saved())
        assertEquals(Delivery.Checking,restored.state)
        assertEquals(Delivery.Accepted,deliver(api,restored,{},listOf(0)).state)
        assertEquals(1,writes)
    }

    @Test fun stopAndSteerRequireAnActiveCodexTurn() {
        assertTrue(runCatching { PendingSend.create(key,"go",null,ActivityState(true)) }.isFailure)
        val message=PendingSend.create(key,"go",null,ActivityState(true,"t1"))
        assertEquals("t1",message.payload.str("expectedTurnId"))
        assertEquals(1,message.payload.getInt("control"))
        assertEquals("steer",message.payload.str("mode"))
        val deep=PendingSend.create(key.copy(session="dsh-1"),"继续",null,ActivityState(true))
        assertFalse(deep.payload.has("control"))
        assertEquals("queue",deep.payload.str("mode"))
    }

    @Test fun multiFrameTransferWorksOutOfOrderAndRejectsAnExpiredCode() {
        val hosts=(0..7).map { json("ticketId" to newId(), "ticket" to randomBytes(32).url64(),
            "instanceId" to newId(),"lanUrls" to listOf("http://127.0.0.1:1234"), "proto" to 2) }
        val frames=migrationFrames(hosts,100)
        assertTrue(frames.size>1)
        val reader=MigrationReader()
        assertNull(reader.add(frames.last(),200))
        assertNull(reader.add(frames.last(),200))
        val value=frames.dropLast(1).reversed().mapNotNull { reader.add(it,200) }.single()
        assertEquals(hosts.map { it.str("instanceId") },value.map { it.str("instanceId") })
        assertTrue(runCatching { frames.forEach { reader.add(it,700000) } }.isFailure)
    }
}
