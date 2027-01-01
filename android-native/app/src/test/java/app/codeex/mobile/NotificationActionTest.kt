package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class NotificationActionTest {
    private val key=ThreadKey("office","demo")
    private fun row(kind:String,card:Json)=json("sessionId" to "demo","pendingInteraction" to kind,"pendingCard" to card)
    private fun card(kind:String)=json("sessionId" to "demo","rpcId" to "r-1","type" to "$kind/requested")

    @Test fun staleDifferentSessionAndIncompleteApprovalsNeverBecomePermissionGrants() {
        val card=card("approval").put("approvalId","p")
        val item=row("approval",card)
        assertTrue(NotificationAction.choices(key,item).isEmpty())
        card.put("fact","读取测试文件")
        val choices=NotificationAction.choices(key,item)
        assertEquals(listOf("deny","allow"),choices.map {it.kind})
        assertEquals("allowed-once",choices.last().request(item)?.str("outcome"))
        assertEquals("rejected",choices.first().request(item)?.str("outcome"))
        val allow=choices.last()
        assertNull(allow.request(item.copyWith("sessionId" to "another")))
        assertNull(allow.request(row("approval",card.copyWith("sessionId" to "another"))))
        assertNull(allow.request(row("approval",card.copyWith("rpcId" to "r-2"))))
        assertNull(allow.request(row("approval",card.copyWith("approvalId" to "q"))))
        assertNull(allow.request(row("approval",card.copyWith("command" to "x".repeat(512)))))
        assertNull(allow.request(row("plan-review",card)))
    }

    @Test fun onlySingleUnambiguousQuestionsAreOfferedInline() {
        val q=json("id" to "q","question" to "颜色","options" to listOf(json("label" to "蓝"),json("label" to "白")))
        val item=row("question",card("question").copyWith("questions" to listOf(q)))
        val choices=NotificationAction.choices(key,item)
        assertEquals(3,choices.size)
        val selected=choices.first().request(item)!!.obj("answer").rows("answers").single()
        assertEquals("q",selected.str("id"))
        assertEquals(listOf("蓝"),selected.strings("selected"))
        val reply=choices.last()
        assertNull(reply.request(item))
        assertEquals("其他",reply.request(item,"其他")!!.obj("answer").rows("answers").single().str("custom"))
        assertNull(choices.first().copy(choice="紫").request(item))
        assertNull(reply.request(row("question",card("question").copyWith("questions" to listOf(q,q)))))
        assertNull(reply.request(row("question",card("question").copyWith("questions" to listOf(q.copyWith("multiSelect" to true))))))
    }
}
