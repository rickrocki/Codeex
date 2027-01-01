package app.codeex.mobile.core

import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.delay
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import okhttp3.Call
import okhttp3.Callback
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import okhttp3.Response
import okhttp3.HttpUrl.Companion.toHttpUrl
import java.io.IOException
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicLong
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

private const val PREFIX = "/api/mobile/v1"
private val jsonType = "application/json; charset=utf-8".toMediaType()

private val http = OkHttpClient.Builder()
    .connectTimeout(2300, TimeUnit.MILLISECONDS)
    .readTimeout(25, TimeUnit.SECONDS)
    .writeTimeout(25, TimeUnit.SECONDS)
    .retryOnConnectionFailure(false)
    .followRedirects(false)
    .followSslRedirects(false)
    .build()

private val probe = http.newBuilder().callTimeout(2400, TimeUnit.MILLISECONDS).build()
private val hello = probe.newBuilder().proxy(java.net.Proxy.NO_PROXY).callTimeout(1300,TimeUnit.MILLISECONDS).build()
private val healthClient = http.newBuilder().callTimeout(4,TimeUnit.SECONDS).build()
private val socketClient = http.newBuilder().dispatcher(okhttp3.Dispatcher().apply { maxRequestsPerHost=32 }).build()
private val slowDownloads = http.newBuilder().readTimeout(120,TimeUnit.SECONDS).build()
// Long-running streams must not occupy all per-host request slots. Several
// computers can share a single relay hostname.
private val streaming = http.newBuilder().dispatcher(okhttp3.Dispatcher().apply {
    maxRequestsPerHost = 16
}).readTimeout(55, TimeUnit.SECONDS).build()

private suspend fun <T> Call.consume(read: (Response) -> T): T = suspendCancellableCoroutine { cont ->
    cont.invokeOnCancellation { cancel() }
    enqueue(object : Callback {
        override fun onFailure(call: Call, e: IOException) {
            if (cont.isActive) cont.resumeWithException(e)
        }
        override fun onResponse(call: Call, response: Response) {
            try {
                val result = response.use(read)
                if (cont.isActive) cont.resume(result)
            } catch (e: Exception) {
                if (cont.isActive) cont.resumeWithException(e)
            }
        }
    })
}

private fun Response.wireJson(): Json {
    val text = body?.string().orEmpty()
    return try { Json(text) } catch (_: Exception) {
        throw IOException("连接异常，电脑没有返回有效数据（$code）")
    }
}

suspend fun pair(invite: Invite, identity: Json): Device {
    val exchange = invite.exchange()
    val body = exchange.request(identity).apply {
        if (invite.ticketId.isNotEmpty()) put("ticketId",invite.ticketId)
    }.toString().toRequestBody(jsonType)
    var failed: IOException? = null
    for (route in invite.endpoints) {
        val request = Request.Builder().url(route.address + PREFIX + "/pair")
            // Older desktop builds only finish pair bookkeeping synchronously without gzip.
            .header("Accept-Encoding", "identity")
            .header("X-Dsh-Instance", invite.instance)
            .header("X-Dsh-Platform", "android")
            .post(body).build()
        try {
            val response = http.newCall(request).consume { it.wireJson().requireSuccess(it.code) }
            return invite.connect(exchange.result(response))
        } catch (e: HostError) {
            if (e.status in listOf(401, 403, 409, 429)) throw e
            failed = e
        } catch (e: IOException) {
            failed = e
        }
    }
    throw IOException("无法连接电脑，请检查电脑端服务与网络", failed)
}

data class Connection(val route: Endpoint, val latencyMs: Long, val at: Long = System.currentTimeMillis())

class MobileClient(val device: Device, initialCellular: Boolean = false) : java.io.Closeable {
    private val keys = device.credentials
    private val protocol = MobileProtocol(keys.getString("deviceKey"))
    @Volatile private var offset = keys.optLong("clockOffset")
    val clockOffset get() = offset
    @Volatile private var authenticatedAt = 0L
    private val sequence = AtomicLong()
    private var routeRevision = 0L
    private val networkEpoch = AtomicLong()
    private val lanChecks=Array(8) {Mutex()}
    private val verifiedLan=java.util.concurrent.ConcurrentHashMap<Endpoint,Long>()
    private val heartbeatLock = Mutex()
    @Volatile private var mux: PairedSocket? = null
    @Volatile private var confirmed: Pair<Endpoint,Long>? = null
    val freshLink: Endpoint? get() = confirmed?.takeIf { (System.nanoTime()-it.second) in 0L..14_999_999_999L }?.first
    val hasEvidence get() = confirmed != null
    internal val socketReady get() = mux?.usable == true
    internal val socketInflight get() = mux?.pending ?: 0
    @Volatile private var lastSocketFailure = 0L
    private val linkGeneration = AtomicLong()

    @Synchronized
    fun pauseLink() {
        linkGeneration.incrementAndGet()
        mux?.close()
        mux = null
        confirmed = null
        lastSocketFailure = 0
    }

    /** Probe only the relay's public health URL, with no bearer token, cookie or device key. */
    suspend fun relayHealth(): LinkHealth {
        if (device.mode == RouteMode.Lan) return LinkHealth()
        val route = connected?.route?.takeIf { it.relay } ?: currentDevice.allEndpoints.firstOrNull { it.relay }
            ?: return LinkHealth()
        val request = Request.Builder().url(route.address+PREFIX+"/health").header("Cache-Control","no-cache")
            .header("X-Dsh-Instance",device.instance).get().build()
        return try {
            healthClient.newCall(request).consume { response ->
                if (response.code != 200 || response.isRedirect || response.request.url != request.url) LinkHealth(false)
                else relayResponse(device.instance,response.code,Json(response.peekBody(16_384).string()))
            }
        } catch (e: CancellationException) { throw e } catch (_: Exception) { LinkHealth(false) }
    }

    /** Do not retire a working route before the replacement has echoed its own ping.
     * A timed out or unsupported socket can still fall back to signed /status. */
    internal suspend fun heartbeat(): Endpoint? = heartbeatLock.withLock {
        val epoch = linkGeneration.get()
        val old = mux
        val candidate = connected?.route
        if (candidate != null && candidate in currentDevice.endpoints &&
            (lastSocketFailure==0L || System.nanoTime()-lastSocketFailure > 30_000_000_000L)) {
            val next = old?.takeIf { it.route == candidate && it.usable } ?: PairedSocket(candidate)
            var adopted = false
            try {
                if (old !== next) {
                    val signed = signed(candidate,"/mux",Json(),null).first
                    next.start(socketClient,signed)
                }
                if (next.verify()) {
                    currentCoroutineContext().ensureActive()
                    synchronized(this) {
                        if (linkGeneration.get() == epoch && connected?.route == candidate) {
                            mux = next
                            confirmed = candidate to System.nanoTime()
                            adopted = true
                            if (old !== next) old?.close()
                        }
                    }
                    if (adopted) return@withLock candidate
                }
            } catch (e: CancellationException) { throw e } catch (_: IOException) { }
            finally {
                if (!adopted && old !== next) next.close()
                if (!adopted && epoch == linkGeneration.get()) lastSocketFailure = System.nanoTime()
            }
        }
        val response = check()
        currentCoroutineContext().ensureActive()
        synchronized(this) {
            if (linkGeneration.get()!=epoch || response.optBoolean("stale") || !response.optBoolean("ok") ||
                response.str("instanceId")!=device.instance) return@withLock null
            val route = connected?.route ?: return@withLock null
            confirmed = route to System.nanoTime()
            route
        }
    }
    @Volatile private var cellular = initialCellular
    @Volatile var currentDevice: Device = device
        private set
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val checks = RouteChecks(scope, { route ->
        val data = execute(route,"/status",Json(),null,probe,adopt = false)
        if (data.str("instanceId") != device.id || data.optBoolean("stale") || !data.optBoolean("ok"))
            throw IOException("电脑身份不匹配")
        data
    }) { route,data,ms ->
        synchronized(this) {
            val now = System.currentTimeMillis()
            val last = connected
            // A periodic relay heartbeat never displaces a healthy local connection.
            if (last == null || route.local || !last.route.local || now - last.at > 15000L) {
                routeRevision = sequence.incrementAndGet()
                connected = Connection(route,ms,now)
            }
            authenticatedAt = now
            learn(data,route)
        }
    }

    fun networkChanged(onMobile: Boolean, force: Boolean = false) {
        if (!force && cellular == onMobile) return
        pauseLink()
        checks.reset()
        synchronized(this) {
            networkEpoch.incrementAndGet()
            verifiedLan.clear()
            cellular = onMobile
            routeRevision = sequence.incrementAndGet()
            connected = null
            authenticatedAt = 0
        }
    }

    override fun close() {
        pauseLink()
        checks.reset()
        scope.cancel()
    }

    private fun learn(data: Json,route: Endpoint) {
        currentDevice=currentDevice.updatedRoutes(data,route)
        if (connected?.route !in currentDevice.endpoints) connected=null
    }

    /** A cached address may have been reassigned since the last Wi-Fi connection. Use
     * the desktop's public identity check before transmitting any pairing headers. */
    private suspend fun checkLan(route:Endpoint) {
        if(!route.local) return
        val epoch=networkEpoch.get()
        lanChecks[route.hashCode().and(7)].withLock {
            if(epoch!=networkEpoch.get()) throw IOException("网络已切换")
            val last=verifiedLan[route]
            if(last!=null && System.nanoTime()-last in 0L..30_000_000_000L) return@withLock
            val host=hello.newCall(Request.Builder().url(route.address+PREFIX+"/health").get().build()).consume {response->
                if(response.code!=200) null
                else runCatching {Json(response.peekBody(16384).string())}.getOrNull()
            }
            if(host==null || !host.optBoolean("ok") || host.str("service")!="dsh-mobile-plugin" ||
                host.str("instanceId")!=device.instance) throw IOException("电脑身份不匹配")
            currentCoroutineContext().ensureActive()
            synchronized(this) {
                if(epoch!=networkEpoch.get()) throw IOException("网络已切换")
                verifiedLan[route]=System.nanoTime()
            }
        }
    }

    /** Route state changes only after the matching host returns an authenticated status. */
    internal suspend fun recognize(addresses:List<Endpoint>):Json? {
        val epoch=networkEpoch.get()
        fun eligible()=device.mode!=RouteMode.Relay && !cellular && networkEpoch.get()==epoch &&
            connected?.route?.local!=true && scope.coroutineContext[kotlinx.coroutines.Job]?.isActive==true
        if(!eligible()) return null
        for(route in addresses.distinct().take(12)) {
            if(!eligible()) return null
            if(!route.local || route.relay || route in currentDevice.allEndpoints) continue
            val url=route.address.toHttpUrl()
            if(url.encodedPath!="/" || url.username.isNotEmpty() || url.password.isNotEmpty() ||
                url.query!=null || url.fragment!=null || url.host.any {it!='.' && !it.isDigit()}) continue
            try {checkLan(route)} catch(_:IOException) {continue}
            currentCoroutineContext().ensureActive()
            if(!eligible()) return null
            val start=System.nanoTime()
            val verified=try {execute(route,"/status",Json(),null,probe,adjust=false,adopt=false)}
                catch(e:CancellationException) {throw e} catch(_:Exception) {continue}
            currentCoroutineContext().ensureActive()
            if(verified.str("instanceId")!=device.instance) continue
            synchronized(this) {
                if(!eligible()) return null
                learn(verified,route)
                if(route !in currentDevice.endpoints) return null
                routeRevision=sequence.incrementAndGet()
                authenticatedAt=System.currentTimeMillis()
                connected=Connection(route,((System.nanoTime()-start)/1_000_000L).coerceAtLeast(1))
            }
            return verified
        }
        return null
    }

    private fun available() = candidates(device.mode,currentDevice.endpoints,cellular)
    private fun recentlyReceived() = System.currentTimeMillis() - authenticatedAt in 0..14999
    @Volatile var connected: Connection? = null
        private set

    private fun routes(): List<Endpoint> {
        val all = available()
        val last = connected?.route?.takeIf { it in all } ?: return all
        return listOf(last) + (all - last)
    }

    @Synchronized
    private fun received(route: Endpoint, revision: Long, start: Long, status: Boolean) {
        authenticatedAt = System.currentTimeMillis()
        // A slow request that began on the previous network cannot switch the
        // connection back after the new route has already been confirmed.
        if (revision < routeRevision) return
        if (status || connected?.route != route) {
            routeRevision = revision
            connected = Connection(route, ((System.nanoTime() - start) / 1_000_000).coerceAtLeast(1))
        }
    }

    private suspend fun signed(route: Endpoint, path: String, args: Json, body: Json?): Pair<Request, MobileProtocol.Exchange> {
        require(path.startsWith("/") && '?' !in path && ".." !in path)
        checkLan(route)
        val url = (route.address + PREFIX + path).toHttpUrl().newBuilder()
        val privateArgs = Json()
        for (name in args.keys()) {
            val value = args.get(name).toString()
            if (name in listOf("path", "query", "refs")) privateArgs.put(name, value)
            else url.addQueryParameter(name, value)
        }
        val target = url.build()
        val query = target.encodedQuery?.let { "?$it" }.orEmpty()
        val exchange = protocol.request(if (body == null) "GET" else "POST", PREFIX + path, query,
            body, privateArgs, System.currentTimeMillis() + offset)
        val token = keys.str("token", "deviceCredential")
        val request = Request.Builder().url(target).apply {
            if (body != null) post(exchange.bytes.toRequestBody(jsonType))
            header("Accept", "application/json")
            header("X-Dsh-Instance", device.instance)
            header("X-Dsh-Device", device.phoneId)
            header("X-Dsh-Key-Id", keys.getString("keyId"))
            header("X-Dsh-Device-Credential", keys.getString("deviceCredential"))
            header("X-Dsh-Child-Rows", "1")
            header("X-Dsh-Mirror-Env", "1")
            header("X-Dsh-Platform", "android")
            header("Authorization", "Bearer $token")
            val cookie = keys.str("cookie")
            if (cookie.isNotEmpty() && cookie != "dsh_lan=$token") header("Cookie", cookie)
            for ((k, v) in exchange.headers) header(k, v)
        }
        return request.build() to exchange
    }

    private suspend fun execute(
        route: Endpoint, path: String, args: Json, body: Json?, engine: OkHttpClient, adjust: Boolean = true,
        adopt: Boolean = true
    ): Json {
        val epoch = networkEpoch.get()
        val revision = sequence.incrementAndGet()
        val (request, exchange) = signed(route, path, args, body)
        val start = System.nanoTime()
        val result = try {
            engine.newCall(request).consume { reply ->
                val wire = reply.wireJson()
                if (!wire.has("c") && !wire.has("env")) {
                    if (!reply.isSuccessful) throw HostError(reply.code, wire)
                    throw IOException("电脑未返回加密响应")
                }
                exchange.response(wire).requireSuccess(reply.code)
            }
        } catch (e: HostError) {
            if (adjust && e.code == "e2ee-clock-skew" && e.detail.optLong("serverTime") > 0) {
                offset = e.detail.getLong("serverTime") - System.currentTimeMillis()
                return execute(route, path, args, body, engine, false,adopt)
            }
            throw e
        }
        if (path == "/status" || path == "/connection-info") {
            if (result.str("instanceId",fallback = device.id) != device.id) throw IOException("电脑身份不匹配")
            if (adopt) synchronized(this) {
                if (epoch==networkEpoch.get() && revision>=routeRevision) learn(result,route)
            }
        }
        if (adopt && epoch == networkEpoch.get() && route in currentDevice.endpoints)
            received(route, revision, start, path == "/status")
        return result
    }

    suspend fun get(path: String, args: Json = Json()): Json {
        warmup()
        if (path == "/monitor" && args.optInt("wait") > 0) return readRoutes(path, args, routes(), streaming)
        if (path !in setOf("/session/messages", "/workspaces", "/sessions")) return readRoutes(path, args, routes(), http)
        return readWithRecovery(args) { values, retry ->
            readRoutes(path, values, if (retry) available() else routes(), http)
        }
    }

    suspend fun test(route: Endpoint): Long {
        require(route in currentDevice.allEndpoints)
        val start = System.nanoTime()
        execute(route, "/status", Json(), null, probe,adopt = false)
        return ((System.nanoTime()-start)/1000000).coerceAtLeast(1)
    }

    suspend fun check(): Json = kotlinx.coroutines.withTimeoutOrNull(12000) {
        try { checks.check(routes()) }
        catch (e: IOException) {
            if (!recentlyReceived()) connected = null
            throw e
        }
    } ?: throw java.net.SocketTimeoutException("连接检查超时")

    private suspend fun warmup() {
        if (connected != null || available().size < 2) return
        try { kotlinx.coroutines.withTimeoutOrNull(600) { check() } }
        catch (_: IOException) { /* A normal read can still reach an older host. */ }
    }

    private suspend fun readRoutes(path: String, args: Json, candidates: List<Endpoint>, engine: OkHttpClient): Json {
        var error: IOException? = null
        for (route in candidates) {
            currentCoroutineContext().ensureActive()
            try {
                val epoch = networkEpoch.get()
                return recoverDisconnectedRead {
                    if (networkEpoch.get() != epoch) throw IOException("网络已切换")
                    execute(route, path, args, null, engine)
                }
            }
            catch (e: IOException) {
                if (e is HostError && e.status in 400..499) {
                    if (e.status == 401 || e.status == 403) connected = null
                    throw e
                }
                error = e
            }
        }
        if (!recentlyReceived()) connected = null
        throw error ?: IOException("当前网络模式没有可用地址")
    }

    // Only an explicit relay rejection guarantees the original send never reached
    // the host. All ambiguous outcomes are handled by the receipt lookup.
    suspend fun post(path: String, body: Json, args: Json = Json()): Json {
        if (connected == null && available().size > 1) check()
        val route = routes().firstOrNull() ?: throw IOException("当前网络模式没有可用地址")
        val engine=if (path in setOf("/git/push","/git/commit-message","/git/commit","/git/checkout",
                "/plugin/update/check")) slowDownloads else http
        return try { execute(route, path, args, body, engine) }
        catch (e: HostError) {
            if (path != "/session/send" || !route.relay || !e.definitelyOffline() || body.str("clientMessageId").isEmpty()) throw e
            delay(1000)
            check()
            currentCoroutineContext().ensureActive()
            execute(connected?.route ?: throw e, path, args, body, http)
        }
    }

    suspend fun download(path: String, body: Json, output: java.io.OutputStream,
                         progress: (Long) -> Unit = {}): Long {
        warmup()
        val route = routes().firstOrNull() ?: throw IOException("没有可用地址")
        val (request, exchange) = signed(route, path, Json(), body)
        val client = if (path == "/voice/speak" || path == "/session/archive") slowDownloads else http
        val call = client.newCall(request)
        return call.consume { reply ->
            val data = reply.body ?: throw IOException("文件响应为空")
            if (data.contentType()?.subtype != "x-dsh-e2ee-chunks") {
                val wire = reply.wireJson()
                val value = if (wire.has("c") || wire.has("env")) exchange.response(wire) else wire
                throw HostError(reply.code, value)
            }
            if (!reply.isSuccessful) throw IOException("文件下载失败")
            val stream = data.source()
            var count = 0L
            var seq = body.optLong("offset") / 65536
            while (true) {
                if (call.isCanceled()) throw CancellationException()
                val length = stream.readInt()
                if (length !in 16..(65536 + 16)) throw IOException("文件分块长度异常")
                val plain = exchange.fileChunk(stream.readByteArray(length + 12L), ++seq)
                output.write(plain)
                count += plain.size
                progress(count)
                if (plain.size < 65536) {
                    if (!stream.exhausted()) throw IOException("文件响应包含多余数据")
                    break
                }
            }
            count
        }
    }

    suspend fun stream(path: String, args: Json, ready: () -> Unit = {}, receive: (String, Json) -> Unit) {
        warmup()
        val route = routes().firstOrNull() ?: throw IOException("没有可用地址")
        val (request, exchange) = signed(route, path, args, null)
        val streamRequest = request.newBuilder().header("Accept", "text/event-stream").build()
        var counter = 0L
        val decoder = EventLines { event,env ->
            val decoded = exchange.event(env, ++counter)
            authenticatedAt = System.currentTimeMillis()
            receive(event, decoded)
        }
        val active = mux?.takeIf { it.route == route && it.usable }
        if (active != null) {
            kotlinx.coroutines.withContext(Dispatchers.IO) {
                active.read(streamRequest,{ status ->
                    if (status !in 200..299) throw HostError(status,Json())
                    ready()
                },decoder::chunk)
            }
            return
        }
        val call = streaming.newCall(streamRequest)
        call.consume { response ->
            if (!response.isSuccessful) throw HostError(response.code, response.wireJson())
            val source = response.body?.source() ?: throw IOException("没有收到消息流")
            ready()
            while (!call.isCanceled()) {
                val line = source.readUtf8Line() ?: break
                decoder.consume(line)
            }
        }
    }
}
