package app.codeex.mobile.core

import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import java.net.URLDecoder

enum class RouteMode(val label: String) {
    Auto("自动"), Lan("只走局域网"), Relay("只走公网中继")
}

data class Endpoint(val address: String, val relay: Boolean) {
    val label get() = if (relay) "公网中继" else "局域网直连"
}

private fun checkUrl(raw: String): String? {
    if (raw.trim().any { it.isISOControl() || it.isWhitespace() } || '\\' in raw) return null
    val url = raw.trim().toHttpUrlOrNull() ?: return null
    if (url.username.isNotEmpty() || url.password.isNotEmpty() || url.query != null || url.fragment != null) return null
    return url.toString().trimEnd('/')
}

internal fun Json.lanAddresses() = buildList {
    val config = obj("addressConfig")
    addAll(config.strings("lan"))
    addAll(config.rows("lan").map { it.str("url") })
    add(str("lanBaseUrl"))
    addAll(strings("lanUrls"))
    addAll(strings("lanCandidates"))
}.mapNotNull(::checkUrl).filter { Endpoint(it,false).local }.distinct()

private fun relayUrl(raw: String): String? {
    val clean = checkUrl(raw) ?: return null
    val host = clean.toHttpUrlOrNull()?.host?.trimEnd('.') ?: return null
    if (host in setOf("localhost","::1","::","0.0.0.0") || host.startsWith("127.")) return null
    return clean
}

internal fun Json.relayAddresses(): List<String> {
    if (opt("remoteEnabled")==false) return emptyList()
    val values = if (optJSONArray("relayConfigUrls") != null) strings("relayConfigUrls") else
        listOf(str("relayBaseUrl"),str("relayUrl")) + strings("relayUrls")
    return values.mapNotNull(::relayUrl).distinct()
}

class Invite private constructor(private val card: Json) {
    val instance = card.getString("instanceId")
    val ticketId = card.str("ticketId")
    val name = card.str("name", fallback = "电脑")
    val endpoints = (card.lanAddresses().map { Endpoint(it, false) } +
        card.relayAddresses().map { Endpoint(it, true) }).sortedBy { it.relay != (card.str("mode")=="relay") }
        .distinctBy { it.address }
    fun exchange() = PairingExchange(instance, card.getString("ticket"))

    fun connect(result: Json): Device {
        val allLan = (card.lanAddresses() + result.lanAddresses()).distinct()
        val allRelay = (card.relayAddresses() + result.relayAddresses()).distinct()
        val saved = result.copyWith(
            "name" to name, "lanUrls" to allLan, "relayUrls" to allRelay,
            "clockOffset" to (result.optLong("serverTime", System.currentTimeMillis()) - System.currentTimeMillis())
        )
        return Device(saved)
    }

    companion object {
        fun migration(card: Json): Invite {
            require(card.str("ticketId").isNotBlank() && card.str("ticket").bytes64().size == 32)
            require(card.optInt("proto") == 2)
            return Invite(card)
        }
        fun read(input: String): Invite {
            val text = input.trim()
            require(text.startsWith("dshpair://v1?")) { "请扫描电脑端的配对二维码" }
            val data = text.substringAfter('?').split('&').firstOrNull { it.startsWith("data=") }
                ?.substringAfter('=') ?: error("二维码中没有配对信息")
            val obj = Json(URLDecoder.decode(data, "UTF-8"))
            require(obj.str("type") == "dsh-pair" && obj.optInt("proto") == 2 &&
                obj.str("ticket").bytes64().size == 32 && obj.str("instanceId").isNotBlank()) { "请在电脑端刷新二维码" }
            return Invite(obj).also { require(it.endpoints.isNotEmpty()) { "没有可用的连接地址" } }
        }
    }
}

// Never interpolate credentials or a pairing card into logs.
class Device(val credentials: Json) {
    // The same phone can be paired to multiple hosts. Index local state by host.
    val phoneId = credentials.getString("deviceId")
    val instance = credentials.getString("instanceId")
    val id get() = instance
    val host = credentials.str("name", "hostName", fallback = "电脑")
    val name = credentials.str("alias", fallback = host)
    val codex = credentials.optBoolean("isCodex", host.contains("codex", true))
    val mode = RouteMode.entries.firstOrNull { it.name == credentials.str("mode") } ?: RouteMode.Auto
    private val routeConfig=credentials.optJSONObject("pilotEndpoints") ?: credentials
    val allEndpoints = (routeConfig.lanAddresses().map { Endpoint(it,false) } +
        routeConfig.relayAddresses().map { Endpoint(it,true) }).distinctBy { it.address }
    val endpoints = candidates(mode,allEndpoints,false)
    fun edit(vararg entries: Pair<String, Any?>) = Device(credentials.copyWith(*entries))

    // Before the capability flag, every Pilot desktop included a reserved
    // Codex workspace. A phone alias is user editable and cannot identify it.
    internal fun isStandaloneHarness(cached: Json?, desktops: Set<String>): Boolean {
        if (credentials.optBoolean("pilotUnified")) return false
        val projects = cached?.rows("workspaces").orEmpty().map { it.str("workspaceId","id") }.filter(String::isNotBlank)
        val sessions = cached?.rows("items").orEmpty().map { it.str("sessionId") }
        if (projects.any(::isCodexWorkspace) || sessions.any { it.startsWith("codex-") }) return false
        val name = host.removePrefix("DSH · ").removePrefix("DeepSeek · ")
        return projects.isNotEmpty() || sessions.any { it.startsWith("session-") } ||
            (!codex && name in desktops) || host.substringBefore(" · ").lowercase() in listOf("dsh","deepseek","deepseek harness")
    }

    /** Only authenticated status replies can replace routes. A missing field on an older
     * desktop is different from explicitly clearing a relay configuration. */
    internal fun updatedRoutes(data: Json, via: Endpoint): Device {
        if (data.str("instanceId") != instance) return this
        val oldLan=allEndpoints.filterNot { it.relay }.map { it.address }
        val oldRelay=allEndpoints.filter { it.relay }.map { it.address }
        val reported=data.lanAddresses()
        val lan=(listOfNotNull(via.address.takeIf { via.local }) +
            if (data.obj("addressConfig").has("lan") || reported.isNotEmpty()) reported else oldLan)
            .distinct().take(12)
        val remote=when {
            data.opt("remoteEnabled")==false || data.optJSONArray("relayConfigUrls")!=null -> data.relayAddresses()
            else -> (data.relayAddresses()+oldRelay).distinct()
        }.take(4)
        val unified = data.optBoolean("pilotUnified") || credentials.optBoolean("pilotUnified")
        if (lan==oldLan && remote==oldRelay && unified==credentials.optBoolean("pilotUnified")) return this
        return edit("pilotEndpoints" to json("lanUrls" to lan,"relayUrls" to remote), "pilotUnified" to unified)
    }
}
