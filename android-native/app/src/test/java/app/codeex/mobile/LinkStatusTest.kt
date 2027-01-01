package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class LinkStatusTest {
    private val device=Device(json("instanceId" to "host","deviceId" to "phone"))
    private val local=Endpoint("http://192.168.33.24:443",false)
    private val relay=Endpoint("https://relay.example.invalid",true)
    private val online=LinkHealth(true,true)

    @Test fun aRegisteredTunnelDoesNotProveThatThisPhoneCanSendAndReceive() {
        fun state(proof: Endpoint?,ready:Boolean,misses:Int=0,health: LinkHealth=online)=
            LinkStatus.calculate(device,true,proof,ready,misses,true,0,health)
        assertEquals(LinkPhase.Recovering,state(null,true).phase)
        assertNull(state(null,true).indicator.computer)
        assertFalse(state(local,false).indicator.computer==true)
        assertEquals(LinkPhase.Recovering,state(local,false).phase)
        assertEquals(LinkPhase.Offline,state(null,true,2).phase)
        assertNull(state(null,true,2).indicator.computer)
        assertEquals(false,state(null,true,2,LinkHealth(true,false)).indicator.computer)
        assertEquals(LinkHealth(false,true),state(local,true,0,LinkHealth(false,null)).indicator)
        assertEquals(LinkHealth(true,true),state(relay,true,0,LinkHealth(false,null)).indicator)
    }

    @Test fun stalePairingAndReadOnlyRolesNeverClaimInteractiveAccess() {
        val readOnly=device.edit("permissions" to listOf("view"))
        assertEquals(LinkPhase.ReadOnly,LinkStatus.calculate(readOnly,true,local,true,0,false,0,online).phase)
        assertEquals(LinkPhase.Revoked,LinkStatus.calculate(device,true,local,true,0,false,401,online).phase)
        val down=LinkStatus.calculate(device,false,local,true,0,false,0,online)
        assertEquals(LinkPhase.Network,down.phase)
        assertEquals(LinkHealth(),down.indicator)
    }

    @Test fun relayChecksRecognizeOnlyTheNamedServiceAndCurrentInstance() {
        val payload=json("ok" to true,"service" to "dsh-mobile-relay","instanceId" to device.instance,
            "hostConnected" to true)
        assertEquals(online,relayResponse(device.instance,200,payload))
        assertEquals(LinkHealth(true),relayResponse("other",200,payload))
        assertEquals(LinkHealth(true),relayResponse("host",200,payload.copyWith("hostConnected" to "true")))
        assertEquals(LinkHealth(false),relayResponse("host",302,payload))
        assertEquals(LinkHealth(false),relayResponse("host",200,payload.copyWith("service" to "other")))
    }

    @Test fun arbitraryFrameBoundariesKeepSseRecordsSeparate() {
        val input=":keepalive\r\nevent: delta\r\ndata: {\"value\":\r\ndata: \"文字\"}\r\n\r\ndata: {\"value\":\"2\"}\n\n"
        for (step in 1..input.length) {
            val actual=mutableListOf<String>()
            val decoder=EventLines { event,item -> actual += "$event/"+item.str("value") }
            input.chunked(step).forEach(decoder::chunk)
            assertEquals(listOf("delta/文字","message/2"),actual)
        }
    }
}
