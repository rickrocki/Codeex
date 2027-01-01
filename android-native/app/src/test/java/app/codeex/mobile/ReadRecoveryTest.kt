package app.codeex.mobile

import app.codeex.mobile.core.*
import kotlinx.coroutines.*
import org.junit.Assert.*
import org.junit.Test
import java.net.*

class ReadRecoveryTest {
    @Test fun connectionResetRetriesOnceAndNeverRetriesExplicitRejectionsOrOfflineAddresses() = runBlocking {
        var attempts = 0
        val result = recoverDisconnectedRead {
            if (++attempts == 1) throw SocketException("Connection reset")
            "read"
        }
        assertEquals("read",result)
        assertEquals(2,attempts)
        for (failure in listOf(HostError(403,Json()), ConnectException(), NoRouteToHostException(),
            SocketTimeoutException(),java.io.IOException("bad response"),java.io.EOFException())) {
            attempts = 0
            val thrown = runCatching { recoverDisconnectedRead<Unit> { attempts++; throw failure } }.exceptionOrNull()
            assertSame(failure,thrown)
            assertEquals(if (failure is java.io.EOFException) 2 else 1, attempts)
        }
    }

    @Test fun leavingDuringRecoveryDoesNotReopenTheConnection() = runBlocking {
        var attempts = 0
        val call = launch(start=CoroutineStart.UNDISPATCHED) {
            recoverDisconnectedRead<Unit> { attempts++; throw SocketException("closed") }
        }
        call.cancelAndJoin()
        assertEquals(1,attempts)
    }
}
