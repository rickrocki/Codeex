package app.codeex.mobile.core

import java.io.Closeable
import java.io.IOException
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.AtomicInteger
import kotlinx.coroutines.*
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import okhttp3.*

/** One authenticated /mux socket per paired computer. Streams retain their own
 * encrypted envelopes and sequence numbers. Cancelling a logical request never
 * closes the channels owned by other requests. */
internal class PairedSocket(val route: Endpoint) : WebSocketListener(), Closeable {
    private val opened = CompletableDeferred<Boolean>()
    private val channels = ConcurrentHashMap<Int,Channel<Json>>()
    private val sequence = AtomicInteger()
    private val heartbeat = Mutex()
    private val echoes = ConcurrentHashMap<Long,CompletableDeferred<Boolean>>()
    @Volatile private var socket: WebSocket? = null
    @Volatile private var closed = false
    @Volatile var verified = false
        private set
    val usable get() = verified && !closed
    val pending get() = channels.size

    fun start(client: OkHttpClient, request: Request) {
        check(socket == null && !closed)
        socket = client.newWebSocket(request,this)
    }

    override fun onOpen(webSocket: WebSocket, response: Response) {
        if (closed) webSocket.cancel() else opened.complete(true)
    }

    override fun onMessage(webSocket: WebSocket, text: String) {
        if (closed || webSocket !== socket) return
        if (text.length > 8*1024*1024) { close();return }
        val packet = try { Json(text) } catch (_: Exception) { return }
        if (packet.str("t") == "pong") {
            if (packet.opt("at") is Number) echoes.remove(packet.getLong("at"))?.complete(true)
            return
        }
        val id = packet.optInt("id",-1)
        val sink = channels[id] ?: return
        if (!sink.trySend(packet).isSuccess) sink.close(IOException("会话接收超时"))
    }

    override fun onClosing(webSocket: WebSocket, code: Int, reason: String) {
        webSocket.close(1000,null)
        finish()
    }
    override fun onClosed(webSocket: WebSocket, code: Int, reason: String) = finish()
    override fun onFailure(webSocket: WebSocket, t: Throwable, response: Response?) {
        response?.close()
        finish()
    }
    private fun finish() {
        closed = true
        verified = false
        opened.complete(false)
        echoes.values.forEach { it.complete(false) }
        channels.values.forEach { it.close(IOException("电脑连接已断开")) }
    }
    override fun close() {
        finish()
        socket?.cancel()
    }

    suspend fun verify(timeoutMs: Long = 4000): Boolean = heartbeat.withLock {
        val value = withTimeoutOrNull(timeoutMs) {
            if (closed || !opened.await()) return@withTimeoutOrNull false
            val tag = System.nanoTime().ushr(5) and 0x1fffffffffffffL
            val answer = CompletableDeferred<Boolean>()
            echoes[tag] = answer
            try {
                if (closed || socket?.send(json("t" to "ping","at" to tag).toString()) != true)
                    return@withTimeoutOrNull false
                answer.await()
            } finally { echoes.remove(tag) }
        } ?: false
        verified = value && !closed
        usable
    }

    suspend fun read(request: Request, onResponse: (Int) -> Unit, receive: (String) -> Unit) {
        require(request.method == "GET")
        val id = sequence.incrementAndGet()
        val frames = Channel<Json>(96)
        val path = request.url.encodedPath + request.url.encodedQuery?.let { "?$it" }.orEmpty()
        val headers = Json()
        for ((name,value) in request.headers)
            if (name.lowercase() !in connectionHeaders) headers.put(name,value)
        val frame = json("t" to "req","id" to id,"method" to "GET","path" to path,"headers" to headers)
        var ended = false
        channels[id] = frames
        try {
            val active = socket ?: throw IOException("连接不可用")
            if (!usable || !active.send(frame.toString()) ||
                !active.send(json("t" to "bodyEnd","id" to id).toString())) throw IOException("电脑连接已断开")
            var status = 0
            while (true) {
                val packet = withTimeoutOrNull(if (status == 0) 12000L else 55000L) { frames.receive() }
                    ?: throw java.net.SocketTimeoutException("等待电脑响应超时")
                when (packet.str("t")) {
                    "resp" -> {
                        if (status != 0) throw IOException("响应头重复")
                        status = packet.getInt("status")
                        onResponse(status)
                    }
                    "chunk" -> {
                        if (status == 0) throw IOException("缺少响应头")
                        receive(packet.getString("text"))
                    }
                    "end" -> {
                        if (status == 0) throw IOException("缺少响应头")
                        ended = true
                        return
                    }
                    "err" -> throw IOException("电脑端中断了会话流")
                }
            }
        } finally {
            channels.remove(id)
            frames.cancel()
            if (!ended) socket?.send(json("t" to "cancel","id" to id).toString())
        }
    }

    companion object {
        private val connectionHeaders = setOf("authorization","cookie","x-dsh-device-credential","x-dsh-device",
            "x-dsh-instance","x-dsh-platform","x-dsh-device-model","x-dsh-device-name","x-dsh-os-version",
            "x-dsh-app-version","x-dsh-package-id","x-dsh-build-number","x-dsh-channel")
    }
}

/** Reassemble SSE records across arbitrary mux chunk boundaries before decryption. */
internal class EventLines(private val record: (String,Json) -> Unit) {
    private var event = "message"
    private val line = StringBuilder()
    private val data = StringBuilder()
    fun chunk(value: String) {
        var offset = 0
        while (offset < value.length) {
            val end = value.indexOf('\n',offset)
            line.append(value,offset,if (end < 0) value.length else end)
            if (line.length + data.length > 16*1024*1024) throw IOException("会话事件过大")
            if (end < 0) break
            consume(line.toString().removeSuffix("\r"))
            line.clear()
            offset = end + 1
        }
    }
    fun consume(part: String) {
        when {
            part.startsWith("event:") -> event=part.substringAfter(':').trim()
            part.startsWith("data:") -> data.append(part.substringAfter(':').trimStart())
            part.isEmpty() && data.isNotEmpty() -> {
                record(event,Json(data.toString()))
                event="message"
                data.clear()
            }
        }
    }
}
