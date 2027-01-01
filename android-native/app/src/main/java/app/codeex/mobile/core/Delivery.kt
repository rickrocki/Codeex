package app.codeex.mobile.core

import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay

enum class Delivery { Sending, Checking, Accepted, Uncertain, Rejected }

data class PendingSend(
    val key: ThreadKey, val payload: Json, val text: String, val created: Long = System.currentTimeMillis(),
    val state: Delivery = Delivery.Sending, val error: String = "",
    val after: Long = 0L, val clockOffset: Long = 0L, val command: Boolean = false,
    val recoveredFiles:List<String> = emptyList(), val review:Boolean=false
) {
    val id: String get() = payload.getString("clientMessageId")
    val slot: String get() = key.storage+"/"+id
    fun saved() = json("device" to key.device, "payload" to payload, "text" to text, "created" to created,
        "state" to state.name, "error" to error, "after" to after, "offset" to clockOffset, "command" to command,
        "files" to recoveredFiles,"review" to review)
    fun matches(message: Message): Boolean = message.user && message.clientId == id

    companion object {
        fun restore(record: Json): PendingSend {
            val payload = record.getJSONObject("payload")
            val key = ThreadKey(record.getString("device"), payload.getString("sessionId"))
            val state = Delivery.entries.firstOrNull { it.name == record.str("state") }
            return PendingSend(key, payload, record.str("text"), record.getLong("created"),
                if (state == Delivery.Sending || state == null) Delivery.Checking else state, record.str("error"),
                record.optLong("after"),record.optLong("offset"),record.optBoolean("command"),
                record.strings("files"),record.optBoolean("review"))
        }

        fun create(key: ThreadKey, text: String, model: ChatModel?, active: ActivityState,
                   attachments: List<Json> = emptyList(), steer: Boolean = false,
                   clientId: String = "mobile-${newId()}"): PendingSend {
            val content = buildList {
                if (text.isNotBlank()) add(json("type" to "text", "text" to text))
                addAll(attachments)
            }
            require(content.isNotEmpty())
            val control = key.codex && active.running
            require(!control || active.turnId.isNotBlank()) { "正在核对当前任务，请稍后再发送" }
            val payload = json("sessionId" to key.session, "clientMessageId" to clientId,
                "content" to content, "mode" to if (control || steer) "steer" else "queue",
                "modelSelection" to model?.asJson(), "autoTitle" to if (key.codex) true else null,
                "control" to if (control) 1 else null, "expectedTurnId" to active.turnId.takeIf { control })
            return PendingSend(key, payload, text)
        }
    }
}

/** Match an optimistic row by receipt first. Older DSH releases can omit the id.
 * A fallback is only for acknowledged sends, never evidence for network retries. */
fun deliveryMatches(key: ThreadKey, messages: List<Message>, outbox: Collection<PendingSend>): Map<String,Long> {
    val sends = outbox.filter { it.key == key }.sortedBy { it.created }
    if (sends.isEmpty()) return emptyMap()
    val result = mutableMapOf<String,Long>()
    val identified = messages.filter { it.user && it.clientId.isNotBlank() }.associateBy { it.clientId }
    for (send in sends) identified[send.id]?.let { result[send.id] = it.seq }
    if (key.codex) return result
    val available = messages.filter { it.user && it.clientId.isBlank() && it.time > 0L }.sortedBy { it.seq }.toMutableList()
    for (send in sends) {
        if (send.id in result || send.state != Delivery.Accepted || send.command) continue
        val parts = send.payload.rows("content")
        val text = parts.filter { it.str("type") == "text" }.joinToString("\n") { it.str("text") }.trim()
        val images = parts.count { it.str("type") == "image" }
        val index = available.indexOfFirst { row ->
            val delta = row.time - send.created - send.clockOffset
            row.seq > send.after && delta in -5_000L..300_000L && row.text.trim() == text &&
                row.blocks.count { it.str("type") == "image" } == images
        }
        if (index >= 0) result[send.id] = available.removeAt(index).seq
    }
    return result
}

interface DeliveryTransport {
    suspend fun submit(body: Json): Json
    suspend fun delivered(key: ThreadKey, clientMessageId: String): Boolean
}

class HostDelivery(private val client: MobileClient) : DeliveryTransport {
    override suspend fun submit(body: Json) = client.post("/session/send", body)
    override suspend fun delivered(key: ThreadKey, clientMessageId: String): Boolean {
        return client.get("/session/delivery", key.params().put("clientMessageId", clientMessageId)).getBoolean("delivered")
    }
}

// The id is stored before submit. A lost acknowledgement only triggers reads.
suspend fun deliver(
    api: DeliveryTransport, send: PendingSend, publish: (PendingSend) -> Unit,
    backoff: List<Long> = listOf(0, 550, 1500, 3000, 4500, 6000)
): PendingSend {
    if (send.state == Delivery.Accepted) return send
    if (send.state == Delivery.Sending) {
        try {
            val result = api.submit(send.payload)
            if (result.optBoolean("accepted", true)) return send.copy(state = Delivery.Accepted,
                command = result.str("handledAs") == "command")
        } catch (e: CancellationException) { throw e }
        catch (e: HostError) {
            if (e.status in 400..499 && e.status !in listOf(408, 429) && e.code != "response-unknown")
                return send.copy(state = Delivery.Rejected, error = e.message.orEmpty())
        } catch (_: Exception) { /* Outcome may be unknown after a relay disconnect. */ }
    }
    publish(send.copy(state = Delivery.Checking))
    var checked = false
    for (wait in backoff) {
        delay(wait)
        try {
            if (api.delivered(send.key, send.id)) return send.copy(state = Delivery.Accepted)
            checked = true
        } catch (e: CancellationException) { throw e }
        catch (_: Exception) { /* Check the same id after reconnecting. */ }
    }
    return send.copy(state = Delivery.Uncertain, error = if (checked) "尚未确认送达" else "连接中断，正在等待确认")
}
