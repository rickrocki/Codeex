package app.codeex.mobile.core

import kotlinx.coroutines.*
import java.io.IOException

/** Each paired computer has an independent subscription. A full snapshot establishes
 * the revision. An unchanged reply must match it and must never clear live tasks. */
internal class MonitorFeed {
    private var revision = ""
    private var failures = 0
    private var busy = false
    val offline get() = failures >= 2

    fun params(waitSeconds: Int = 18): Json =
        if (revision.isBlank()) Json() else json("rev" to revision, "wait" to waitSeconds.coerceIn(1,20))

    fun accept(data: Json): Boolean {
        val stamp = data.str("revision")
        if (data.optBoolean("stale") || !data.optBoolean("ok",true)) throw IOException("暂时无法读取任务")
        if (data.optBoolean("unchanged")) {
            if (stamp.isEmpty() || stamp != revision) throw IOException("任务状态版本已变化")
            failures = 0
            return false
        }
        if (data.optJSONArray("items") == null) throw IOException("任务清单不完整")
        revision = stamp
        busy = data.rows("items").any { it.optBoolean("running") || it.str("pendingInteraction").isNotBlank() }
        failures = 0
        return true
    }

    fun pause(elapsedMs: Long): Long = when {
        revision.isEmpty() -> if (busy) 2200L else 15000L
        // Hosts without long-poll support can still return revision tags.
        elapsedMs < 750 -> if (busy) 1200L else 2400L
        else -> 100L
    }

    fun failed(): Long {
        revision = ""
        failures = minOf(failures+1,6)
        return minOf(30_000L, 1_500L shl (failures - 1))
    }

    suspend fun watch(
        fetch: suspend (Json) -> Json,
        publish: suspend (Json?,Boolean) -> Unit
    ) {
        while (currentCoroutineContext().isActive) {
            val start = System.nanoTime()
            val snapshot = try {
                val result = withTimeoutOrNull(28_000) { fetch(params()) } ?: throw IOException("任务状态读取超时")
                result.takeIf { accept(it) }
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) {
                val retry = failed()
                currentCoroutineContext().ensureActive()
                publish(null,offline)
                delay(retry)
                continue
            }
            currentCoroutineContext().ensureActive()
            if (snapshot != null) publish(snapshot,false)
            delay(pause((System.nanoTime() - start) / 1_000_000L))
        }
    }
}
