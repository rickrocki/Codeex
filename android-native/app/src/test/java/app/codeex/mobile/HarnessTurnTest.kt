package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class HarnessTurnTest {
    private val key=ThreadKey("sample","session")
    private fun frame(seq:Int, type:String, data:Json=json()) =
        json("type" to type, "seq" to seq, "data" to data.copyWith("turn" to 4))
    private fun row(seq:Int,text:String,status:String="completed") = Message.parse(key,json(
        "role" to "assistant","turn" to 4,"seq" to seq,"text" to text,
        "turnLifecycle" to json("turn" to 4,"seq" to 12,"state" to status,"endedAt" to 1_800_000_000_000L)))
    private val stale = Conversation(key,"example","w","",1,true,null,"")

    @Test fun harnessAnswerAndInterveningStepFinishAtomicallyWithNoSecondDelivery() {
        val open=LiveMessage().reduce(frame(8,"turn/start"))
        val batch=json("type" to "batch","seq" to 12,"events" to listOf(
            frame(9,"assistant/message",json("message" to json("text" to "result"))),
            frame(10,"step/end"),frame(11,"usage"),frame(12,"turn/end")))
        val end=open.reduce(batch,key.session)
        assertTrue(end.complete && end.needsHistory && !end.running)
        assertEquals("result",end.draft)
        assertEquals(12L,end.seq)
        assertSame(end,end.reduce(batch,key.session))
        assertFalse(Page().isTurnRunning(end,ActivityState(),stale))
    }

    @Test fun endBelongsOnlyToTheLastAnswerAndCannotHideANewTurn() {
        val page=Page(listOf(row(7,"progress"),row(9,"final")))
        val rows=transcript(page.rows)
        assertEquals("",rows.first().status)
        assertEquals("completed",rows.last().status)
        assertFalse(page.isTurnRunning(LiveMessage(),ActivityState(),stale))
        assertTrue(page.isTurnRunning(LiveMessage(seq=13,turn=5,running=true),ActivityState(),stale))
        assertTrue(page.isTurnRunning(LiveMessage(),ActivityState(),stale.copy(startedAt=1_800_000_001_000L)))
        assertTrue(page.isTurnRunning(LiveMessage(),ActivityState(running=true,observedTurn=5),stale))
        for(status in listOf("aborted","error","max-tokens"))
            assertFalse(Page(listOf(row(9,"closed",status))).isTurnRunning(LiveMessage(),ActivityState(),stale))
        assertTrue(Page(listOf(row(13,"newer"))).isTurnRunning(LiveMessage(),ActivityState(),stale))
    }

    @Test fun lateEndNeedsAnExplicitMatchingHeadAndIgnoresAnOptimisticReply() {
        val optimistic=Message.parse(key,json("kind" to "question-reply","seq" to 999,"pending" to true))
        val page=Page(listOf(row(9,"answer","running"),optimistic))
        val live=LiveMessage(seq=10,turn=4,running=true)
        val head=json("known" to true,"running" to false,"seq" to 9,"turn" to 4)
        assertEquals(9L,page.historyTail()?.seq)
        assertTrue(ActivityState.parse(head).confirmsEnd(live,page))
        assertFalse(ActivityState.parse(head.copyWith("pending" to true)).confirmsEnd(live,page))
        assertFalse(ActivityState.parse(head.copyWith("turn" to 3)).confirmsEnd(live,page))
        assertFalse(ActivityState.parse(head.copyWith("known" to false)).confirmsEnd(live,page))
        assertFalse(ActivityState.parse(head.copyWith("seq" to 6)).confirmsEnd(live,page))
        assertFalse(ActivityState.parse(json("seq" to 9,"known" to true)).confirmsEnd(live,page))
        assertFalse(ActivityState.parse(head).confirmsEnd(live.copy(pending=json("rpcId" to "abc")),page))
    }
}
