package app.codeex.mobile.state

import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.nsd.NsdManager
import android.net.nsd.NsdServiceInfo
import android.os.SystemClock
import app.codeex.mobile.core.*
import kotlinx.coroutines.*
import kotlinx.coroutines.channels.Channel
import java.net.Inet4Address
import kotlin.coroutines.resume

/** Android's DNS-SD browser supplies addresses, never credentials. Share one discovery
 * pass across all paired computers and discard its result on a network handoff. */
internal class LanDiscovery(context:Context,private val scope:CoroutineScope) {
    private val nsd=context.getSystemService(NsdManager::class.java)
    private val connectivity=context.getSystemService(ConnectivityManager::class.java)
    private var active:Deferred<List<Endpoint>>?=null
    private var started=0L
    private val jobs=mutableMapOf<String,Job>()

    fun reset() {
        active?.cancel()
        active=null
        jobs.values.forEach {it.cancel()}
        jobs.clear()
    }

    fun cancel(host:String) {
        jobs.remove(host)?.cancel()
    }

    private fun permitted():Boolean {
        val network=connectivity.getNetworkCapabilities(connectivity.activeNetwork)?:return false
        return network.hasTransport(NetworkCapabilities.TRANSPORT_WIFI) ||
            network.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET)
    }

    fun recover(api:MobileClient,accept:suspend (Json)->Unit) {
        val host=api.device.id
        if(api.device.mode==RouteMode.Relay || api.connected?.route?.local==true ||
            jobs[host]?.isActive==true || !permitted()) return
        val now=SystemClock.elapsedRealtime()
        val cached=active
        if(cached!=null && cached.isCompleted && now-started in 4000L..29999L) return
        val batch=cached?.takeIf {now-started in 0..29999L} ?: scope.async {
            try {browse()}
            catch(e:CancellationException) {throw e}
            catch(_:Exception) {emptyList()}
        }.also {active=it;started=now}
        jobs[host]=scope.launch {
            try {
                val endpoints=batch.await()
                if(endpoints.isEmpty() || !permitted()) return@launch
                val result=api.recognize(endpoints)?:return@launch
                ensureActive()
                accept(result)
            } catch(e:CancellationException) {throw e}
            catch(_:Exception) { /* Preserve the authorized address list on a missed broadcast. */ }
        }
    }

    private suspend fun browse():List<Endpoint> {
        val queue=Channel<NsdServiceInfo>(12)
        val listener=object:NsdManager.DiscoveryListener {
            override fun onDiscoveryStarted(type:String)=Unit
            override fun onStartDiscoveryFailed(type:String,code:Int) {queue.close()}
            override fun onDiscoveryStopped(type:String) {queue.close()}
            override fun onStopDiscoveryFailed(type:String,code:Int) {queue.close()}
            override fun onServiceFound(info:NsdServiceInfo) {
                if(info.serviceType.trim('.').lowercase()=="_dsh-mobile._tcp" &&
                    info.serviceName.startsWith("DSH-",true)) queue.trySend(info)
            }
            override fun onServiceLost(info:NsdServiceInfo)=Unit
        }
        val endpoints=linkedSetOf<Endpoint>()
        val seen=mutableSetOf<String>()
        try {
            nsd.discoverServices("_dsh-mobile._tcp.",NsdManager.PROTOCOL_DNS_SD,listener)
            withTimeoutOrNull(3500) {
                for(info in queue) {
                    if(!seen.add(info.serviceName)) continue
                    val found=withTimeoutOrNull(1100) {resolve(info)}?:continue
                    endpoints.add(found)
                    if(endpoints.size>=12) break
                }
            }
        } finally {
            queue.cancel()
            runCatching {nsd.stopServiceDiscovery(listener)}
        }
        return endpoints.toList()
    }

    // Discovery broadcasts a randomized service label, never an instance identifier.
    @Suppress("DEPRECATION")
    private suspend fun resolve(info:NsdServiceInfo):Endpoint?=suspendCancellableCoroutine {reply->
        nsd.resolveService(info,object:NsdManager.ResolveListener {
            override fun onResolveFailed(service:NsdServiceInfo,code:Int) {
                if(reply.isActive) reply.resume(null)
            }
            override fun onServiceResolved(service:NsdServiceInfo) {
                val ip=service.host
                val result=if(ip is Inet4Address && !ip.isLoopbackAddress && !ip.isAnyLocalAddress &&
                    (ip.isSiteLocalAddress || ip.isLinkLocalAddress) && service.port in 1..65535)
                    Endpoint("http://${ip.hostAddress}:${service.port}",false) else null
                if(reply.isActive) reply.resume(result)
            }
        })
    }
}
