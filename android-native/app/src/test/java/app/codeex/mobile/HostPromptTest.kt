package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class HostPromptTest {
    private val key=ThreadKey("host","sid")
    private val options=listOf("Allow once","Deny","Always allow","Always deny").map {json("label" to it)}
    private fun payload(vararg rows:Json)=json("answer" to json("answers" to rows.toList()))
    @Test fun accessChoiceIsAnAnswerEvenWhenTheMonitorSaysApproval() {
        val row=json("id" to "permission","question" to "Allow?","options" to options,
            "intent" to json("kind" to "approval","approve" to "Allow once","reject" to "Deny",
                "display" to json("question" to json("zh" to "本次允许吗？"))))
        val prompt=HostPrompt(row,"zh-Hans")
        assertTrue(prompt.direct && prompt.access)
        assertEquals("本次允许吗？",prompt.title)
        assertEquals(listOf("Always allow","Always deny"),prompt.alternatives)
        val card=json("rpcId" to "one","sessionId" to "sid","questions" to listOf(row))
        assertFalse(card.isToolRequest())
        assertFalse(card.acceptsResponse(key,json("outcome" to "allowed-once")))
        assertFalse(card.acceptsResponse(key,payload(json("id" to "permission","custom" to "Deny"))))
        assertTrue(card.acceptsResponse(key,payload(prompt.select("Deny"))))
        assertFalse(card.acceptsResponse(ThreadKey("host","other"),payload(prompt.select("Deny"))))
    }
    @Test fun codexRequiresOneAnswerPerIdAndAHeldSkip() {
        val question=json("id" to "q","options" to options)
        val card=json("rpcId" to "r","questions" to listOf(question))
        val codex=ThreadKey("host","codex-1")
        val skipped=json("id" to "q","selected" to emptyList<String>(),"custom" to "（跳过）")
        assertFalse(card.acceptsResponse(codex,payload(skipped)))
        assertTrue(card.acceptsResponse(codex,payload(skipped.copyWith("skipConfirmed" to true))))
        assertFalse(card.acceptsResponse(codex,payload(json("id" to "q","selected" to listOf("A")))))
        assertFalse(card.acceptsResponse(codex,payload(json("id" to "q","selected" to listOf("Deny","Allow once")))))
        val two=card.copyWith("questions" to listOf(question,question.copyWith("id" to "q2")))
        assertFalse(two.acceptsResponse(codex,payload(skipped,skipped)))
    }
    @Test fun harnessRequiresConfirmedSkipsAndCanMixSelectedOptionsWithWriteIns() {
        val question=json("id" to "q","options" to options,"multiSelect" to true)
        val card=json("rpcId" to "r","questions" to listOf(question))
        val skip=skippedAnswer("q")
        assertTrue(card.acceptsResponse(key,payload(skip)))
        assertFalse(card.acceptsResponse(key,payload(skip.copyWith("skipConfirmed" to false))))
        assertFalse(card.acceptsResponse(key,payload(skip.copyWith("custom" to "(Skipped)"))))
        val writeIn=json("id" to "q","selected" to listOf("Deny","Always allow"),"custom" to "also review")
        assertTrue(card.acceptsResponse(key,payload(writeIn)))
        assertFalse(card.acceptsResponse(key,payload(writeIn.copyWith("custom" to SKIP_MARKER))))
        assertFalse(card.acceptsResponse(key,payload(writeIn.copyWith("selected" to listOf("Deny","Deny")))))
        assertFalse(card.acceptsResponse(ThreadKey("host","codex-1"),payload(writeIn)))
        val row=json("sessionId" to key.session,"pendingInteraction" to "question","pendingCard" to
            card.copyWith("type" to "question/requested","questions" to listOf(json("id" to "q","question" to "Q?"))))
        assertNull(NotificationAction.choices(key,row).single().request(row,SKIP_MARKER))
    }

    @Test fun toolsHaveSeparateExplicitOutcomes() {
        val card=json("rpcId" to "r","approvalId" to "ap-1")
        assertTrue(card.isToolRequest())
        assertFalse(card.acceptsResponse(key,json("approvalId" to "ap-1","outcome" to "always")))
        assertFalse(card.acceptsResponse(key,json("approvalId" to "ap-2","outcome" to "allowed-once")))
        assertTrue(card.acceptsResponse(key,json("approvalId" to "ap-1","outcome" to "rejected")))
    }
}
