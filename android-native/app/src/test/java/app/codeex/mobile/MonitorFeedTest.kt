package app.codeex.mobile

import app.codeex.mobile.core.*
import kotlinx.coroutines.*
import org.junit.Assert.*
import org.junit.Test

class MonitorFeedTest {
    @Test fun unchangedIsNotAnEmptySnapshotAndAStaleCursorIsResetOnFailure() {
        val feed = MonitorFeed()
        val full = json("items" to listOf(json("running" to true)), "revision" to "v1")
        assertEquals(0,feed.params().length())
        assertTrue(feed.accept(full))
        assertEquals(18,feed.params().optInt("wait"))
        assertEquals("v1",feed.params().str("rev"))
        assertFalse(feed.accept(json("unchanged" to true,"revision" to "v1")))
        assertTrue(runCatching { feed.accept(json("unchanged" to true,"revision" to "old")) }.isFailure)
        assertEquals(1500L,feed.failed())
        assertEquals(0,feed.params().length())
        assertFalse(feed.offline)
        assertEquals(3000L,feed.failed())
        assertTrue(feed.offline)
        repeat(10) { assertTrue(feed.failed() <= 30000) }
        feed.accept(full)
        assertFalse(feed.offline)
        assertEquals(100L,feed.pause(18000))
        assertTrue(feed.pause(5) >= 1000)
        assertTrue(feed.accept(json("items" to emptyList<Json>())))
        assertEquals(15000L,feed.pause(15))
    }

    @Test fun disconnectedAndHangingComputersCannotBlockAHealthyOne() = runBlocking {
        val started = CompletableDeferred<Boolean>()
        val arriving = CompletableDeferred<String>()
        val disconnected = launch {
            MonitorFeed().watch({ throw java.io.IOException("offline") }) { _,_ -> started.complete(true) }
        }
        val slow = launch {
            MonitorFeed().watch({ awaitCancellation() }) { _,_ -> fail("cancelled request was published") }
        }
        val good = launch {
            started.await()
            MonitorFeed().watch({ json("items" to emptyList<Json>(), "revision" to "healthy") }) { data,_ ->
                arriving.complete(data!!.str("revision"))
            }
        }
        try { assertEquals("healthy",withTimeout(1000) { arriving.await() }) }
        finally { listOf(slow,disconnected,good).forEach { it.cancelAndJoin() } }
    }
}
