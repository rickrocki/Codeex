package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

internal fun Transcript.visible(expanded: Set<String> = emptySet()) =
    items(expanded).filterNot { it.header }.map { it.message }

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
        val display=transcript(page.rows)
        assertEquals("final",display.visible().single().text)
        val rows=display.visible(setOf("seq-9"))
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

    @Test fun completedSummaryUsesReportedTimeThenValidLifecycleTimes() {
        val start = 1_800_000_000_000L
        fun item(end: Long, state: String = "completed", reported: Long = -1) = Message.parse(key,json(
            "turn" to 4, "role" to "assistant", "text" to "done", "timing" to json("runMs" to reported),
            "turnLifecycle" to json("state" to state, "startedAt" to start, "endedAt" to end)))
        assertEquals(134_000L,transcript(listOf(item(start+134_000))).visible().single().elapsed)
        assertEquals(8100L,item(start+134_000,reported=8100).elapsed)
        assertEquals(-1L,item(start-1).elapsed)
        assertEquals(-1L,item(start+134_000,"running").elapsed)
        assertEquals(-1L,row(9,"missing start").elapsed)
    }

    @Test fun progressStaysPlainUntilCompletionAndFoldsOnlyWithItsOwnAnswer() {
        val prompt = row(1,"check").copy(user=true)
        val first = row(2,"reading")
        val second = row(4,"testing")
        val answer = row(6,"done").let { it.copy(source=it.source.copyWith("codeexFinal" to true)) }
        val live = listOf(prompt,first,second).map { it.copy(status="running") }
        val running = transcript(live)
        assertEquals(listOf("check","reading","testing"),running.visible().map { it.text })
        assertEquals(setOf(first.id,second.id),running.progress)
        assertTrue(running.visible().drop(1).all { it.status.isEmpty() && it.elapsed < 0 && it.process.isEmpty() })
        val next = row(14,"another","running").copy(turn=5)
        val done = transcript(listOf(prompt,first,second,answer,row(8,"late"),next),runningTurn=5)
        assertEquals(listOf("check","done","another"),done.visible().map { it.text })
        assertEquals(answer.id,done.foldedUnder[second.id])
        val opened = done.items(setOf(answer.id))
        assertTrue(opened[1].header)
        assertEquals(answer.id,opened[1].message.id)
        assertEquals(3,done.progressCount(answer.id))
        assertEquals(1,opened.count { it.header })
        assertEquals(listOf("check","reading","testing","late","done","another"),
            done.visible(setOf(answer.id)).map { it.text })
        assertEquals("done",done.visible().single { it.status=="completed" && !it.user }.text)
    }

    @Test fun abortsAndErrorsPreserveTheLatestExplanation() {
        for (state in listOf("aborted","error","max-tokens")) {
            val rows = listOf(row(2,"start",state),row(5,"partial",state),
                row(9,"",state).copy(kind=if (state=="max-tokens") state else "turn-$state"))
            val display = transcript(rows)
            assertTrue(display.foldedUnder.isEmpty())
            assertEquals(rows.map { it.id },display.visible().map { it.id })
            assertEquals(state,display.visible().last().status)
        }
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
