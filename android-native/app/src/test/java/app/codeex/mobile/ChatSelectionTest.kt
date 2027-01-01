package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test
import kotlinx.coroutines.runBlocking

class ChatSelectionTest {
    private val frames = ArrayDeque<() -> Unit>()
    private val selection = ChatSelection { frames.addLast(it) }
    private val opened = mutableListOf<ThreadKey>()
    private val home = ThreadKey("home","same")
    private val office = ThreadKey("office","same")

    @Test fun reconnectNeverConvertsAnUnverifiedHistoryPageIntoASuccessfulEmptyOne() = runBlocking {
        val args = home.params().put("beforeSeq",420)
        for (invalid in listOf(json("items" to emptyList<Json>(),"stale" to true),
            json("resyncRequired" to true),json("items" to "unknown"))) {
            val requests = mutableListOf<Json>()
            val error = runCatching { verifiedHistory(args) { requests.add(it);invalid } }.exceptionOrNull()
            assertTrue(error is java.io.IOException)
            assertEquals(2,requests.size)
            assertFalse(args.has("fresh"))
            assertEquals(1,requests[1].optInt("fresh"))
            assertEquals(420,requests[1].optInt("beforeSeq"))
            val verified = json("items" to emptyList<Json>(),"hasMore" to false)
            assertSame(verified,verifiedHistory(args) { if (it.has("fresh")) verified else invalid })
        }
    }

    @Test fun onlyLastClickCanOpenAndAcknowledgeTheChat() {
        selection.pick { opened.add(home) }
        selection.pick { opened.add(office) }
        assertTrue(opened.isEmpty())
        assertEquals(1,frames.size)
        frames.removeFirst()()
        assertEquals(listOf(office),opened)
    }

    @Test fun leavingBeforeTheFrameCancelsOpeningAndReselectionWorks() {
        selection.pick { opened.add(office) }
        selection.cancel()
        frames.removeFirst()()
        assertTrue(opened.isEmpty())
        selection.pick { opened.add(office) }
        selection.cancel()
        selection.pick { opened.add(home) }
        frames.removeFirst()()
        assertEquals(listOf(home),opened)
        assertTrue(frames.isEmpty())
    }
}
