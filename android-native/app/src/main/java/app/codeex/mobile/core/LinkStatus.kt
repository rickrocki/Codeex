package app.codeex.mobile.core

enum class LinkPhase { Connecting, Ready, Recovering, Offline, Network, Revoked, ReadOnly }
data class LinkHealth(val relay: Boolean? = null, val computer: Boolean? = null)
data class LinkStatus(val phase: LinkPhase, val viaRelay: Boolean = false, val health: LinkHealth = LinkHealth()) {
    val indicator get() = when (phase) {
        LinkPhase.Network -> LinkHealth()
        LinkPhase.Ready -> LinkHealth(if (viaRelay) true else health.relay,true)
        LinkPhase.Offline -> LinkHealth(health.relay,false.takeIf { health.relay == true && health.computer == false })
        else -> LinkHealth(health.relay,null)
    }

    companion object {
        fun calculate(device: Device, network: Boolean, proof: Endpoint?, receiving: Boolean,
                      misses: Int, stale: Boolean, error: Int, health: LinkHealth): LinkStatus {
            val permissions = device.credentials.strings("permissions")
            val phase = when {
                device.credentials.optLong("credentialRevokedAt") > 0 || error == 401 -> LinkPhase.Revoked
                !network -> LinkPhase.Network
                error == 403 || device.credentials.optJSONArray("permissions") != null &&
                    !permissions.containsAll(listOf("view","input")) -> LinkPhase.ReadOnly
                proof != null && receiving -> LinkPhase.Ready
                proof == null && misses >= 2 -> LinkPhase.Offline
                !receiving || misses > 0 || stale -> LinkPhase.Recovering
                else -> LinkPhase.Connecting
            }
            return LinkStatus(phase,phase==LinkPhase.Ready && proof?.relay==true,health)
        }
    }
}

internal fun relayResponse(instance: String, status: Int, response: Json): LinkHealth {
    if (status !in 200..299 || !response.optBoolean("ok") || response.str("service") != "dsh-mobile-relay")
        return LinkHealth(false)
    val tunnel = if (response.str("instanceId")==instance) response.opt("hostConnected") as? Boolean else null
    return LinkHealth(true,tunnel)
}
