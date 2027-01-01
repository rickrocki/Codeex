package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class StreamHistoryTest {
    @Test fun savedBodySurvivesLostEndNewTurnAndLateCompletion() {
        val body = start.reduce(question).reduce(answer())
        val saved = Page().withStreamedReply(key,body,emptyList(),saveBody=true)!!
        assertEquals("running",saved.historyTail()?.status)
        assertEquals(-1L,saved.historyTail()?.elapsed)
        assertEquals("最终回复",Page.parse(key,saved.snapshot()).historyTail()?.text)
        val next = body.reduce(event("turn/start",11,json("turn" to 3)))
            .reduce(event("assistant/message",12,json("turn" to 3,"message" to json("text" to "第二条"))))
        val both = saved.withStreamedReply(key,next,emptyList(),saveBody=true)!!
        assertSame(both,both.closeRecordedTurn(key,end().put("sessionId","session-other")))
        val late = both.closeRecordedTurn(key,end())
        assertEquals(listOf("最终回复","第二条"),late.rows.filterNot { it.user }.map { it.text })
        assertEquals(6000L,late.rows.first { !it.user }.elapsed)
        assertEquals(12L,late.latest)
        assertEquals("running",late.historyTail()?.status)
        assertSame(late,late.closeRecordedTurn(key,end()))
    }

    private val key = ThreadKey("host","session-test")
    private val now = 1798800000000L
    private fun event(type: String, seq: Int, data: Json) =
        json("type" to type,"seq" to seq,"time" to now+seq*1000,"data" to data)
    private fun answer(turn: Int = 2) = event("assistant/message",8,json("turn" to turn,
        "message" to json("text" to "最终回复")))
    private fun end(outcome: String = "completed") = event("turn/end",10,json("turn" to 2,
        "reason" to json("kind" to outcome)))
    private val start = LiveMessage().reduce(event("turn/start",4,json("turn" to 2)))
    private val question = event("user/message",5,json("source" to json("kind" to "user"),"text" to "提问"))
    private val batch = json("type" to "batch","seq" to 10,
        "events" to listOf(answer(),event("step/end",9,json("turn" to 2)),end()))

    @Test fun completedTurnSurvivesStaleReadsAndIsReplacedByFullHistoryOnce() {
        val live = start.reduce(question).reduce(batch)
        val page = Page().withStreamedReply(key,live,emptyList())!!
        assertTrue(page.coversStream(live))
        assertEquals(6000L,page.historyTail()?.elapsed)
        assertEquals(1,transcript(page.rows).items().count { it.header })
        assertNull(page.withStreamedReply(key,live,emptyList()))
        val cached = Page.parse(key,page.snapshot())
        assertTrue(cached.coversStream(LiveMessage(seq=10)))
        assertSame(cached,Page(latest=9).merge(cached))
        assertNotNull(CompletionRead(10,now+10000).retryDelay(cached,false))
        val restored = Page.parse(key,json("lastSeq" to 10,"pilotGeneration" to "v2",
            "items" to page.rows.map { it.source.copyWith("fromStream" to false,"id" to "full-${it.seq}") }))
            .merge(cached)
        assertFalse(restored.hasStreamedAnswer)
        assertEquals(listOf("提问","最终回复"),restored.rows.map { it.text })
        assertNull(CompletionRead(10,now+10000).retryDelay(restored,false))
        assertFalse(page.coversStream(live.reduce(event("turn/start",11,json("turn" to 3)))))
    }

    @Test fun onlyAnExplicitEndForTheSameTurnCanSettleAFullReply() {
        val direct = start.reduce(answer())
        val row = Conversation(key,"","","",now,false,null,"",endedTurn=2,endedAt=now+10000,outcome="completed")
        assertTrue(direct.confirmEnd(row).complete)
        assertFalse(direct.confirmEnd(row.copy(endedTurn=1)).complete)
        assertFalse(direct.confirmEnd(row.copy(outcome="failed")).complete)
        assertFalse(direct.confirmEnd(row.copy(endedAt=now)).complete)
        val preamble = event("assistant/message",8,json("turn" to 2,"message" to json("content" to
            listOf(json("type" to "text","text" to "准备调用工具"),json("type" to "tool-call")))))
        for (live in listOf(direct,direct.reduce(end("error")),direct.reduce(end("aborted")),
            start.reduce(preamble).reduce(end()),start.reduce(answer(1)).reduce(end()),
            start.reduce(event("assistant/chunk",6,json("text" to "未完成"))).reduce(end()))) {
            assertNull(Page().withStreamedReply(key,live,emptyList()))
        }
        assertNull(Page().withStreamedReply(ThreadKey("host","codex-id"),direct.reduce(end()),emptyList()))
    }

    @Test fun backgroundSnapshotsCannotBeRolledBackByAnOlderChatOrMaskANewerCompletion() {
        val live = start.reduce(question).reduce(batch)
        val page = Page().withStreamedReply(key,live,emptyList())!!
        val old = Page(latest=9)
        val row = Conversation(key,"","","",now,false,null,"",endedAt=now+10000,endedTurn=2,outcome="completed")
        assertFalse(old.canReplace(page))
        assertTrue(page.canReplace(old))
        val full = Page.parse(key,page.snapshot().copyWith().apply { rows("items").last().remove("fromStream") })
        assertFalse(page.canReplace(full))
        assertTrue(full.canReplace(page))
        assertTrue(full.coversStream(LiveMessage(seq=10),row))
        assertTrue(page.coversStream(LiveMessage(seq=10),row.copy(running=true,startedAt=now+4000)))
        assertFalse(page.coversStream(LiveMessage(seq=10),row.copy(running=true,startedAt=now+11000)))
        assertFalse(page.coversStream(LiveMessage(seq=10),row.copy(endedTurn=3,endedAt=now+40000)))
    }

    @Test fun joiningMidTurnUsesOnlyOneAcknowledgedPromptAndNeverResends() {
        val send = PendingSend(key,json("clientMessageId" to "id"),"提问",now,Delivery.Accepted)
        val live = LiveMessage().reduce(batch)
        val page = Page().withStreamedReply(key,live,listOf(send))!!
        assertEquals(listOf("提问","最终回复"),page.rows.map { it.text })
        assertEquals(-1L,page.historyTail()?.elapsed)
        assertTrue(deliveryMatches(key,page.rows,listOf(send)).containsKey("id"))
        val uncertain = send.copy(state=Delivery.Uncertain)
        val answerOnly = Page().withStreamedReply(key,live,listOf(uncertain))!!
        assertTrue(deliveryMatches(key,answerOnly.rows,listOf(uncertain)).isEmpty())
    }

    @Test fun joiningLateNeverCombinesAPhoneTimestampWithTheHostEnd() {
        val endTime = now + 15558
        val send = PendingSend(key,json("clientMessageId" to "id"),"提问",now-128000,Delivery.Accepted)
        val final = answer().put("time",now+14212)
        val stop = end().put("time",endTime)
        val late = LiveMessage().reduce(final).reduce(stop)
        val page = Page().withStreamedReply(key,late,listOf(send))!!
        assertEquals(-1L,Page.parse(key,page.snapshot()).historyTail()?.elapsed)
        val complete = LiveMessage().reduce(event("turn/start",4,json("turn" to 2)).put("time",now))
            .reduce(question).reduce(final).reduce(stop)
        val restored = Page().withStreamedReply(key,complete,listOf(send))!!
        assertEquals(15558L,transcript(restored.rows).items().single { it.header }.message.elapsed)
    }

    @Test fun codexCachesOnlyTheMarkedFinalAnswerWithTheMatchingReceiptAndClock() {
        val thread = ThreadKey("host","codex-demo")
        val prompt = question.copyWith("data" to question.obj("data").copyWith("clientMessageId" to "phone"))
        val live = start.reduce(prompt,thread.session)
        val final = answer().apply {
            put("time",now+10400)
            obj("data").put("codeexFinal",8)
        }
        fun page(message: Json, stop: Json = end()) = Page().withStreamedReply(thread,
            live.reduce(message,thread.session).reduce(stop,thread.session),emptyList())
        assertNull(page(answer()))
        assertNull(page(final.copyWith("seq" to 9)))
        assertNull(page(final,end("error")))
        assertNull(page(final.copyWith("time" to now+11000)))
        val completed = page(final)!!
        assertTrue(completed.hasStreamedAnswer)
        assertEquals("phone",completed.rows.first().clientId)
        assertEquals(6000L,completed.rows.last().elapsed)
        assertTrue(completed.rows.last().source.optBoolean("codeexFinal"))
        assertNull(Page().withStreamedReply(key,live.reduce(final,thread.session).reduce(end(),thread.session),emptyList()))
    }
}
