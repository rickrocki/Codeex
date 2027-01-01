package app.codeex.mobile.core

import kotlinx.coroutines.delay
import java.io.EOFException
import java.net.SocketException
import java.net.ConnectException
import java.net.NoRouteToHostException

internal enum class ChatWarning { Disconnected, History }

internal fun chatWarning(phase: LinkPhase?, historyFailed: Boolean): ChatWarning? = when {
    phase == LinkPhase.Network || phase == LinkPhase.Offline -> ChatWarning.Disconnected
    historyFailed -> ChatWarning.History
    else -> null
}

/** A completion notification can arrive before the last durable message.
 * Retry reads only, bounded even if an older host omits turn metadata. */
internal class CompletionRead(val sequence: Long, val endedAt: Long) {
    private var attempts = 0
    fun retryDelay(page: Page, pending: Boolean): Long? {
        val tail = page.historyTail()
        val end = tail?.source?.optJSONObject("turnLifecycle")?.optLong("endedAt") ?: 0
        if (!pending && !page.hasStreamedAnswer && page.latest >= sequence && tail != null && (!tail.user || tail.status != "completed") &&
            tail.status in setOf("completed", "aborted", "error", "max-tokens") &&
            (endedAt <= 0 || timeMillis(end) >= endedAt)) return null
        return when (attempts++) {
            0 -> 300L
            1 -> 900L
            2 -> 2100L
            3 -> 4200L
            else -> null
        }
    }
}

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
    // Older Harness plugins can serve a normal page even when the larger
    // Pilot projection fails. Never apply a full page as an incremental one.
    val plain = args.str("sessionId").startsWith("session-") && args.optInt("pilotSync") == 1 &&
        !args.has("afterSeq") && !args.has("beforeSeq") && args.has("limit")
    for (attempt in 0..pauses.size) {
        try {
            return if (attempt == 0) request(args, false) else request(fresh, true)
        } catch (problem: HostError) {
            if (attempt == pauses.size) throw problem
            if (plain && problem.status in 500..504 && !problem.definitelyOffline()) {
                fresh.remove("pilotSync")
                fresh.put("limit",fresh.optInt("limit").coerceAtMost(60))
            }
            else if (problem.status != 503 && problem.code != "e2ee-bad-envelope") throw problem
            delay(pauses[attempt])
        }
    }
    error("无法读取电脑端数据")
}
