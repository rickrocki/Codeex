package app.codeex.mobile.notify

import org.junit.Assert.*
import org.junit.Test

class LiveTasksTest {
    @Test fun compactRunningTextKeepsCountsInTheNotificationOnly() {
        val tasks = LiveTasks()
        val run = LiveSession("任务记录",true,null,false,null,0,null)
        tasks.update(mapOf("one" to run),0,true)
        assertEquals("进行中",tasks.shortText)
        assertEquals("1 个任务运行中",tasks.summary)
        tasks.update(mapOf("one" to run,"two" to run),100,true)
        assertEquals("进行中",tasks.shortText)
        assertEquals("2 个任务运行中",tasks.summary)
        tasks.update(mapOf("one" to run,"two" to run.copy(pending="approval")),200,true)
        assertNull(tasks.shortText)
        assertEquals("1 个待确认 · 1 个任务运行中",tasks.summary)
        tasks.update(emptyMap<String,LiveSession>(),300,true)
        assertNull(tasks.shortText)
    }

    @Test fun tasksRespectPrivacyDoNotReplayHistoryAndExpireSuccess() {
        val tasks = LiveTasks()
        val question = LiveSession("任务记录", true, "question",false,null,0,null)
        val completed = question.copy(running=false,pending=null,completed=true,lastStatus="completed",lastTurnEndedAt=100,lastTurn="1")
        tasks.update(mapOf("host" to completed),0,true)
        assertEquals(0L,tasks.expiry)
        tasks.update(mapOf("host" to question),100,true)
        assertEquals(LiveTasks.ASK,tasks.mode)
        assertEquals("待回答",tasks.shortText)
        assertEquals("1 个待回答",tasks.summary)
        tasks.update(mapOf("host" to completed),150,true)
        assertEquals(LiveTasks.DONE,tasks.mode)
        assertEquals("已完成",tasks.shortText)
        assertEquals("1 个任务已完成",tasks.summary)
        tasks.update(mapOf("host" to completed, "ask" to question, "run" to question.copy(pending=null)),250,true)
        assertEquals("待回答",tasks.shortText)
        assertEquals("1 个待回答 · 1 个任务已完成 · 1 个任务运行中",tasks.summary)
        tasks.update(mapOf("host" to completed),8150,true)
        assertEquals(0L,tasks.expiry)
        assertNull(tasks.shortText)
    }
}
