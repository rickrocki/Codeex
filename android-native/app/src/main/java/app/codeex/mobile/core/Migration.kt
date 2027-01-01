package app.codeex.mobile.core

import java.io.ByteArrayOutputStream
import java.util.zip.Deflater
import java.util.zip.DeflaterOutputStream
import java.util.zip.Inflater
import java.util.zip.InflaterInputStream

private const val TTL = 10L * 60 * 1000
private val qr = Regex("""^dshsync://v1\?i=(\d+)&n=(\d+)&d=([A-Za-z0-9_-]*)$""")

suspend fun MobileClient.migrationEntry(): Json {
    val minted = post("/sync/tickets", json("count" to 1, "ttlMs" to TTL))
    val host = minted.getJSONObject("host")
    val ticket = minted.rows("tickets").single()
    val routes = currentDevice.allEndpoints
    val relay = if (host.has("relayUrl")) host.relayAddresses().firstOrNull().orEmpty()
        else routes.firstOrNull { it.relay }?.address.orEmpty()
    return json("instanceId" to device.instance, "proto" to 2, "name" to device.name,
        "hostPlatform" to host.str("hostPlatform"),
        "lanUrls" to (host.lanAddresses() + routes.filterNot { it.relay }.map { it.address }).distinct(),
        "relayUrl" to relay,
        "ticket" to ticket.getString("ticket"), "ticketId" to ticket.getString("ticketId"))
}

fun migrationFrames(devices: List<Json>, now: Long = System.currentTimeMillis()): List<String> {
    require(devices.isNotEmpty()) { "没有可以导出的设备" }
    val data = json("v" to 1, "group" to newId(), "exp" to now + TTL, "devices" to devices)
    val buffer = ByteArrayOutputStream()
    val deflater = Deflater(6, true)
    try { DeflaterOutputStream(buffer, deflater).use { it.write(data.toString().toByteArray()) } }
    finally { deflater.end() }
    val parts = buffer.toByteArray().url64().chunked(400)
    return parts.mapIndexed { i, chunk -> "dshsync://v1?i=$i&n=${parts.size}&d=$chunk" }
}

class MigrationReader {
    private val parts = mutableMapOf<Int,String>()
    var total = 0
        private set
    val received get() = parts.size
    fun reset() { total = 0; parts.clear() }

    fun add(frame: String, now: Long = System.currentTimeMillis()): List<Json>? {
        val m = qr.matchEntire(frame.trim()) ?: error("请扫描旧手机上显示的迁移二维码")
        val n = m.groupValues[2].toInt()
        val i = m.groupValues[1].toInt()
        val chunk = m.groupValues[3]
        require(n in 1..256 && i in 0 until n && chunk.length <= 3000) { "无效的二维码" }
        if (total != 0 && total != n || parts[i]?.let { it != chunk } == true) reset()
        total = n
        parts[i] = chunk
        if (parts.size != n) return null
        val binary = (0 until n).joinToString("") { parts.getValue(it) }.bytes64()
        reset()
        val inflater = Inflater(true)
        val bytes = ByteArrayOutputStream()
        try {
            InflaterInputStream(binary.inputStream(), inflater).use { input ->
                val buf = ByteArray(8192)
                while (true) {
                    val count = input.read(buf)
                    if (count < 0) break
                    require(bytes.size() + count <= 1024 * 1024) { "迁移数据过大" }
                    bytes.write(buf,0,count)
                }
            }
        } finally { inflater.end() }
        val payload = Json(bytes.toByteArray().decodeToString())
        require(payload.getInt("v") == 1 && payload.getLong("exp") > now) { "二维码已过期，请重新导出" }
        val entries = payload.rows("devices")
        require(entries.isNotEmpty() && entries.size <= 128) { "没有有效的配对记录" }
        entries.forEach { Invite.migration(it) }
        return entries
    }
}
