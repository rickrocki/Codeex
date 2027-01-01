package app.codeex.mobile

import app.codeex.mobile.core.*
import kotlinx.coroutines.*
import org.junit.Assert.*
import org.junit.Test
import java.io.IOException

class RoutingTest {
    private val lan = Endpoint("http://192.168.1.20:51888",false)
    private val direct = Endpoint("https://direct.example.test",false)
    private val relay = Endpoint("https://relay.example.test",true)

    @Test fun migratedWanModeAndEndpointFiltersMatchPilot() {
        val previous=json("session" to json("channelMode" to "wan","instanceId" to "desktop",
            "deviceId" to "phone", "keyId" to "fake", "deviceKey" to randomBytes(32).url64(),
            "baseUrl" to "http://127.0.0.1:8081", "connectionChannel" to "relay",
            "lanBaseUrl" to lan.address, "relayBaseUrl" to relay.address,
            "directUrl" to direct.address, "ipv6Candidates" to listOf("http://[2001:db8::2]")))
        val device=app.codeex.mobile.storage.importDevice(previous)
        assertEquals(RouteMode.Relay,device.mode)
        assertEquals(listOf(relay),device.endpoints)
        assertEquals(listOf(lan,relay),device.allEndpoints)
        assertTrue(json("relayUrls" to listOf("http://localhost:8080","http://[::1]","http://user@a.example",
            "https://abc.example?a=2","http://127.1.1.1")).relayAddresses().isEmpty())
    }

    @Test fun authenticatedAddressConfigSurvivesRestartAndClearingCannotReviveARelay() {
        val first=Device(json("deviceId" to "phone","instanceId" to "desk",
            "lanUrls" to listOf(lan.address),"relayUrls" to listOf(relay.address)))
        val updated=json("instanceId" to "desk","addressConfig" to json("lan" to
            listOf("http://home.lan:51889","https://remote.invalid","http://169.254.20.20:51889/")),
            "relayConfigUrls" to listOf("https://relay2.example.test"),"relayUrl" to relay.address)
        assertSame(first,first.updatedRoutes(updated.copyWith("instanceId" to "foreign"),relay))
        val next=first.updatedRoutes(updated,relay)
        val again=Device(Json(next.credentials.toString()))
        assertEquals(listOf("http://home.lan:51889","http://169.254.20.20:51889","https://relay2.example.test"),
            again.endpoints.map { it.address })
        val noRelay=again.updatedRoutes(updated.copyWith("relayConfigUrls" to emptyList<String>()),again.endpoints.first())
        assertFalse(noRelay.endpoints.any { it.relay })
        assertTrue(noRelay.edit("mode" to "Relay").endpoints.isEmpty())
        assertEquals(noRelay.endpoints,again.updatedRoutes(updated.copyWith("remoteEnabled" to false),again.endpoints.first()).endpoints)
        assertSame(noRelay,noRelay.updatedRoutes(json("instanceId" to "desk"),noRelay.endpoints.first()))
    }

    @Test fun cellularPrefersRelayAndExplicitSelectionsAreNeverOverridden() {
        val all = listOf(lan,direct,relay)
        assertEquals(all,candidates(RouteMode.Auto,all,false))
        assertEquals(listOf(relay,direct),candidates(RouteMode.Auto,all,true))
        assertEquals(listOf(lan,direct),candidates(RouteMode.Lan,all,true))
        assertEquals(listOf(relay),candidates(RouteMode.Relay,all,false))
        assertTrue(Endpoint("http://[fd80::22]:5000",false).local)
        assertFalse(Endpoint("http://192.168.1.1.example.org",false).local)
        assertEquals(listOf(lan.address),json("addressConfig" to json("lan" to listOf(lan.address))).lanAddresses())
    }

    @Test fun callersShareOneCheckAndLateLanCanTakeOver() = runBlocking {
        val completed = CompletableDeferred<Unit>()
        val calls = mutableListOf<Endpoint>()
        val winners = mutableListOf<Endpoint>()
        val selector = RouteChecks(this,{ route ->
            calls.add(route)
            if (route == lan) completed.await()
            json("via" to route.address)
        }) { route,_,_ -> winners.add(route) }
        val results = (1..8).map { async { selector.check(listOf(lan,relay)) } }.awaitAll()
        assertEquals(2,calls.size)
        assertTrue(results.all { it.str("via") == relay.address })
        assertEquals(listOf(relay),winners)
        completed.complete(Unit)
        yield()
        assertEquals(listOf(relay,lan),winners)
    }

    @Test fun slowRelayNeverDisplacesLanAndChangedNetworkCancelsOldProbes() = runBlocking {
        val late = CompletableDeferred<Unit>()
        val winners = mutableListOf<Endpoint>()
        val selector = RouteChecks(this,{ route ->
            if (route == relay) late.await()
            Json()
        }) { route,_,_ -> winners.add(route) }
        selector.check(listOf(lan,relay))
        late.complete(Unit)
        yield()
        assertEquals(listOf(lan),winners)
        val stale = CompletableDeferred<Unit>()
        val other = RouteChecks(this,{ route ->
            if (route == lan) withContext(NonCancellable) { stale.await() }
            Json()
        }) { route,_,_ -> winners.add(route) }
        other.check(listOf(lan,relay))
        other.reset()
        stale.complete(Unit)
        yield()
        assertEquals(listOf(lan,relay),winners)
    }

    @Test fun failedLanCanUseNextAddressAndNoRouteFailsCleanly() = runBlocking {
        val moved = lan.copy(address="http://192.168.1.21:51888")
        val selector = RouteChecks(this,{ route ->
            if (route != moved) throw IOException("offline")
            json("moved" to true)
        }) { _,_,_ -> }
        assertTrue(selector.check(listOf(lan,moved)).optBoolean("moved"))
        selector.reset()
        assertTrue(runCatching { selector.check(listOf(lan,relay)) }.exceptionOrNull() is IOException)
        selector.reset()
        assertTrue(runCatching { selector.check(emptyList()) }.exceptionOrNull() is IOException)
    }
}
