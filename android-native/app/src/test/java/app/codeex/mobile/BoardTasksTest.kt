package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class BoardTasksTest {
    private val now = 1_798_500_000_000L
    private fun row(id:String,device:String="a",running:Boolean=false) =
        Conversation(ThreadKey(device,id),id,"w","",now,running,null,"")
    private fun workspace(key:String) = Workspace("a",key,key,key,emptyList(),emptyList(),emptyList(),false,"")

    @Test fun unreadAndRunningUseSeparateSectionsLeavingEightReadConversationsVisible() {
        val items=(1..12).map { row("n$it").copy(updated=now-it,unread=it==8 || it==11) }
        val grouped=BoardRows.group(boardSessions(items.reversed()+row("busy",running=true),emptyList()))
        assertEquals(items.filterNot { it.unread }.take(8),grouped.recent.take(grouped.collapsedLimit))
        assertTrue(grouped.unread.intersect(grouped.recent.toSet()).isEmpty())
        assertEquals(10,grouped.recent.size)
        assertEquals(listOf("n8","n11"),grouped.unread.map { it.title })
        assertEquals("busy",grouped.working.single().title)
    }

    @Test fun pendingPlanTakesPriorityOverARunningSessionEvenIfItWasUnread() {
        val plan=row("plan",running=true).copy(interaction="plan-review",unread=true)
        val grouped=BoardRows.group(listOf(row("working",running=true),plan))
        assertEquals("等你确认计划",grouped.working.first().waiting)
        assertEquals(plan,grouped.working.first())
        assertTrue(grouped.unread.isEmpty() && grouped.recent.isEmpty())
    }

    @Test fun tapOrderSurvivesOutOfOrderRepliesAndCannotStealARealSessionOnAnotherHost() {
        val first=BoardJob("tap1","a","w","first",now)
        val second=first.copy(id="tap2",title="second",session="same",started=now+1)
        val rows=listOf(row("busy",running=true),row("same","b",true),row("same","a",true),
            row("question").copy(interaction="question"))
        val current=BoardRows.group(boardSessions(rows,listOf(first,second)))
        assertEquals(listOf("question","busy","same","first","same"),current.working.map { it.title })
        assertEquals("b",current.working[2].key.device)
        assertTrue(current.working[3].submitting)
        assertEquals("tap2",current.working[4].boardId)
        val live=second.update(rows[2],now+10)!!
        assertNull(live.update(row("same"),now+20))
        assertNull(second.update(row("same").copy(unread=true),now))
        assertNull(second.update(row("same").copy(interaction="approval"),now))
        assertNull(second.copy(sentAt=now).update(null,now+15000))
        assertNotNull(second.copy(sentAt=now).update(null,now+14999))
    }

    @Test fun turnClockSurvivesRefreshAndResetsOnFreshTurnAndIsolatedDevice() {
        val clocks=TurnClocks()
        val chat=row("codex-42",running=true)
        assertEquals(now,clocks.observe(chat,now))
        assertEquals("00:15",turnTime(clocks.observe(chat,now+15000),now+15000))
        assertEquals(now-60000,clocks.observe(chat.copy(startedAt=(now-60000)/1000),now))
        assertEquals(now-80000,clocks.observe(chat,now,chat=now-80000))
        assertEquals(now-80000,clocks.observe(chat.copy(startedAt=now),now+1000))
        assertEquals(now,clocks.observe(row("codex-42","other",true),now))
        assertEquals(now+4000,clocks.observe(chat.copy(endedAt=now-1000),now+4000))
        assertEquals("1:02:03",turnTime(now-3723000,now))
    }

    @Test fun workspaceHistoryRestoresOnlyAtStartupAndRanksByTapNotReceipt() {
        val a=workspace("one")
        val b=workspace("two")
        val standard=workspace("aihub-local-codex")
        val rows=listOf(a,b,standard)
        val history=WorkspaceHistory("""["id:one"]""")
        assertTrue(history.record(b.recentKey,131))
        assertTrue(history.record(a.recentKey,130))
        assertFalse(history.record(b.recentKey,129))
        assertEquals(listOf(standard,b,a),history.ordered(rows))
        assertEquals(a.id,history.restore(rows,standard.id))
        val restart=WorkspaceHistory(history.encoded())
        assertEquals(b.id,restart.restore(rows,a.id))
        assertEquals(standard.id,restart.restore(listOf(a,standard),a.id))
    }

    @Test fun serviceSwitchKeepsTheSameComputerAndSeparatesWorkspacesAndModels() {
        val standard = workspace("aihub-local-codex")
        val med = workspace("med")
        val other = workspace("other")
        val all = listOf(standard,other,med)
        val history = WorkspaceHistory("""["id:med"]""")
        assertEquals(standard,history.forService(all,true,"med"))
        assertEquals(med,history.forService(all,false,standard.id))
        assertEquals(other,history.forService(all,false,other.id))
        assertNull(history.forService(listOf(standard),false,"med"))
        val deep = ChatModel("deepseek","flash","Flash")
        val gpt = ChatModel("codex","gpt","GPT")
        val models = Models(listOf(deep,gpt),deep,"")
        assertEquals(gpt,models.forService(true)?.selected)
        assertEquals(listOf(deep),models.forService(false)?.choices)
        assertNull(Models(listOf(deep),deep,"").forService(true))
        assertEquals("DSH · 家里 · Med",boardDetail(row("session-dsh"),"Codex · 家里","Med"))
    }

    @Test fun labelContainsEngineComputerAndWorkspaceAndSwipeCanBeCancelledBothWays() {
        assertEquals("Codex · 家里 · 列表",boardDetail(row("codex-1"),"Codex · 家里","列表"))
        assertEquals("DSH · 家里 · 列表",boardDetail(row("1"),"DeepSeek · 家里","列表"))
        for (fromBoard in listOf(false,true)) {
            val sign=if(fromBoard) 1f else -1f
            assertTrue(boardGesture(130f*sign,8f,0f,300f,fromBoard))
            assertFalse(boardGesture(130f*sign,8f,-550f*sign,300f,fromBoard))
            assertFalse(boardGesture(20f*sign,0f,2000f*sign,300f,fromBoard))
            assertFalse(boardGesture(140f*sign,96f,2000f*sign,300f,fromBoard))
        }
    }
}
