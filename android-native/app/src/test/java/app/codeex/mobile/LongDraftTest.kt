package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class LongDraftTest {
    private val body = "甲乙".repeat(1000)

    @Test fun singleLargePasteIntoANearlyEmptyComposerCreatesOneEditableBlock() {
        val prefix = "问题："
        val suffix = "，请总结。"
        val pasted = prefix+body+suffix
        val span = LongDraft.insertion(prefix+suffix,pasted)!!
        assertEquals(2000,span.count)
        assertEquals(body,span.body(pasted))
        assertEquals(prefix+suffix,span.outside(pasted))
        assertNull(LongDraft.insertion("",body.dropLast(1)))
        assertNull(LongDraft.insertion("P".repeat(21),"P".repeat(21)+body))
        assertNotNull(LongDraft.insertion("P".repeat(20),"P".repeat(20)+body))
        assertNull(LongDraft.insertion(body,body+"x"))
        assertEquals(span,LongDraft.restore(pasted,span.stored()))
        assertNull(LongDraft.restore("x",span.stored()))
    }

    @Test fun editsAroundAnInsertionNeverDropOrMoveTheProtectedBodyIntoAnotherDraft() {
        val text = "前"+body+"后"
        val span = LongDraft(1,2001)
        val (first,changed) = span.editOutside(text,"补充前后")
        assertEquals("补充前"+body+"后",first)
        assertEquals(3,changed.start)
        val (last,final) = changed.editOutside(first,"补充前后。")
        assertEquals("补充前"+body+"后。",last)
        assertEquals("补充前新正文后。",final.editBody(last,"新正文").first)
        assertEquals("补充前后。" to null,final.editBody(last,""))
        assertEquals(3,final.outsideOffset(2003))
        assertEquals(4,final.outsideOffset(2004))
        assertNull(final.rebase(last,"其他会话"))
    }

    @Test fun aBlockCanMoveWithProgrammaticEditsAndIsRemovedOnAmbiguity() {
        val text = "a"+body+"b"
        val span = LongDraft(1,2001)
        assertEquals(LongDraft(2,2002),span.rebase(text,"Z"+text))
        assertEquals(span,span.rebase(text,text+"more"))
        assertEquals(LongDraft(1,2001),span.rebase(text,"x"+body+"y"))
        assertNull(span.rebase(text,"x"+body+body+"z"))
        val (newText,updated) = span.editOutside(text,"replace")
        assertEquals("replace"+body,newText)
        assertEquals(7,updated.start)
    }
}
