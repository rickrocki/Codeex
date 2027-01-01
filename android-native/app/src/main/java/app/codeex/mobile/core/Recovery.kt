package app.codeex.mobile.core

import kotlinx.coroutines.delay
import java.io.EOFException
import java.net.SocketException
import java.net.ConnectException
import java.net.NoRouteToHostException

/** An idle keep-alive can be closed between checkout and the first response byte.
 * Retry once with a newly generated request, strictly for read-only calls. */
internal suspend fun <T> recoverDisconnectedRead(read: suspend () -> T): T {
    try {
        return read()
    } catch (error: java.io.IOException) {
        if (error is ConnectException || error is NoRouteToHostException || error is HostError ||
            (error !is SocketException && error !is EOFException && error.cause !is EOFException)) throw error
        delay(80)
        return read()
    }
}

internal fun HostError.definitelyOffline() = status == 503 && detail.opt("ok") == false &&
    detail.opt("error") == "that host is not connected to this relay"

internal suspend fun readWithRecovery(
    args: Json,
    pauses: List<Long> = listOf(250, 1000),
    request: suspend (Json, Boolean) -> Json
): Json {
    val fresh = args.copyWith("fresh" to 1).apply {
        remove("rev")
        remove("pilotSince")
    }
    for (attempt in 0..pauses.size) {
        try {
            return if (attempt == 0) request(args, false) else request(fresh, true)
        } catch (problem: HostError) {
            if (attempt == pauses.size || problem.status != 503 && problem.code != "e2ee-bad-envelope") throw problem
            delay(pauses[attempt])
        }
    }
    error("无法读取电脑端数据")
}
