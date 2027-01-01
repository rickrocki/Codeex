package app.codeex.mobile.core

import kotlinx.coroutines.*
import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import java.io.IOException
import java.util.concurrent.atomic.AtomicInteger
import java.util.concurrent.atomic.AtomicReference

internal val Endpoint.local: Boolean get() {
    if (relay) return false
    val name = address.toHttpUrlOrNull()?.host?.lowercase() ?: return false
    if (name == "localhost" || name.endsWith(".local") || name.endsWith(".lan")) return true
    if (':' in name) return name == "::1" || name.startsWith("fc") || name.startsWith("fd") ||
        name.startsWith("fe8") || name.startsWith("fe9") || name.startsWith("fea") || name.startsWith("feb")
    val octets = name.split('.').map { it.toIntOrNull() ?: return false }
    if (octets.size != 4 || octets.any { it !in 0..255 }) return false
    return when (octets[0]) {
        127,10 -> true
        172 -> octets[1] in 16..31
        192 -> octets[1] == 168
        169 -> octets[1] == 254
        else -> false
    }
}

internal fun candidates(mode: RouteMode, all: List<Endpoint>, cellular: Boolean): List<Endpoint> = when (mode) {
    RouteMode.Lan -> all.filterNot { it.relay }
    RouteMode.Relay -> all.filter { it.relay }
    RouteMode.Auto -> if (cellular) all.filterNot { it.local }.sortedByDescending { it.relay } else all
}.distinct()

/**
 * Only read-only status checks race. The first authenticated result releases waiting
 * calls. A later successful LAN check can still improve the route for future requests.
 */
internal class RouteChecks(
    private val scope: CoroutineScope,
    private val probe: suspend (Endpoint) -> Json,
    private val accept: (Endpoint,Json,Long) -> Unit
) {
    private var pending: CompletableDeferred<Json>? = null
    private var worker: Job? = null
    private var generation = 0L

    @Synchronized
    fun reset() {
        generation++
        pending?.cancel()
        worker?.cancel()
        pending = null
        worker = null
    }

    @Synchronized
    private fun start(routes: List<Endpoint>): CompletableDeferred<Json> {
        pending?.takeIf { worker?.isActive == true }?.let { return it }
        val result = CompletableDeferred<Json>()
        pending = result
        val epoch = ++generation
        if (routes.isEmpty()) return result.also { it.completeExceptionally(IOException("当前网络模式没有可用地址")) }
        val groups = routes.distinct().groupBy { if (it.relay) 2 else if (it.local) 0 else 1 }
        val remaining = AtomicInteger(groups.size)
        val lastError = AtomicReference<Exception>()
        var priority = Int.MAX_VALUE
        val launch = scope.launch(start = CoroutineStart.LAZY) {
            supervisorScope {
                for ((rank, endpoints) in groups) launch {
                    try {
                        for (candidate in endpoints) {
                            ensureActive()
                            val start = System.nanoTime()
                            try {
                                val data = probe(candidate)
                                val ms = ((System.nanoTime()-start)/1_000_000).coerceAtLeast(1L)
                                ensureActive()
                                synchronized(this@RouteChecks) {
                                    if (epoch == generation && rank < priority) {
                                        priority = rank
                                        accept(candidate,data,ms)
                                        result.complete(data)
                                    }
                                }
                                break
                            } catch (e: CancellationException) { throw e }
                            catch (e: Exception) { lastError.set(e) }
                        }
                    } finally {
                        if (remaining.decrementAndGet() == 0 && isActive && !result.isCompleted)
                            result.completeExceptionally(lastError.get() ?: IOException("无法连接电脑"))
                    }
                }
            }
        }
        worker = launch
        launch.invokeOnCompletion { cause ->
            if (cause != null) result.completeExceptionally(cause)
        }
        launch.start()
        return result
    }

    suspend fun check(routes: List<Endpoint>): Json = start(routes).await()
}
