package app.codeex.mobile.core

// Harness injects instructions and tool context as user/message too. Keep only
// the visible prompt, never the original event or a model reasoning block.
internal fun Json.streamedQuestion(): Json? {
    val data = obj("data")
    val message = data.optJSONObject("message") ?: data
    val source = message.optJSONObject("source") ?: data.obj("source")
    if (source.str("kind") != "user" || optLong("seq") <= 0) return null
    val text = message.rows("content").filter { it.str("type") == "text" }
        .joinToString("\n") { it.str("text") }.ifBlank { message.str("text") }
    if (text.isBlank()) return null
    val id = message.str("clientMessageId").ifBlank {
        source.str("rpcId").takeIf { it.startsWith("mobile:") }?.removePrefix("mobile:").orEmpty()
    }
    return json("role" to "user", "text" to text, "clientMessageId" to id,
        "seq" to optLong("seq"), "time" to optLong("time"))
}

internal val Page.hasStreamedAnswer get() = historyTail()?.source?.optBoolean("fromStream") == true

internal fun Page.coversStream(live: LiveMessage): Boolean {
    if (live.running) return live.draft.isNotBlank()
    val tail = historyTail() ?: return false
    return hasStreamedAnswer && tail.turn >= live.turn && latest >= live.seq
}

// A monitor refresh can arrive before or instead of the matching turn/end.
internal fun LiveMessage.confirmEnd(row: Conversation?): LiveMessage {
    if (outcome.isNotBlank() || row == null || row.running || row.endedTurn != turn ||
        row.outcome != "completed" || streamedAnswer == null ||
        row.endedAt < timeMillis(streamedAnswer.optLong("time"))) return this
    return copy(running = false, complete = true, outcome = "completed", endedAt = row.endedAt)
}

/** A stream is evidence for this reply only. Force a full read next time so
 * missing process details and earlier messages can still be filled in. */
internal fun Page.withStreamedReply(
    key: ThreadKey, live: LiveMessage, outbox: Collection<PendingSend>, clock: Long = 0
): Page? {
    if (key.codex || live.running || live.outcome != "completed" || live.pending != null) return null
    val answer = live.streamedAnswer ?: return null
    val turn = live.turn
    val seq = answer.optLong("seq")
    val end = timeMillis(live.endedAt)
    if (answer.optInt("turn") != turn || seq <= 0 || latest > live.seq ||
        end < timeMillis(answer.optLong("time")) || end <= 0) return null
    val tail = historyTail()
    if (tail != null && (tail.turn > turn || tail.seq > seq ||
        tail.turn == turn && tail.status in setOf("completed","error","aborted","max-tokens"))) return null
    val question = live.streamedQuestion?.takeIf { it.optLong("seq") < seq }
    val known = rows.lastOrNull { it.user && it.turn == turn }
    // Joining after turn/start can miss the user event. Only the single
    // acknowledged send is eligible, never a queued or unconfirmed attempt.
    val send = if (question == null && known == null) outbox.singleOrNull {
        val sentAt = it.created + it.clockOffset
        it.key == key && it.state == Delivery.Accepted && !it.command && it.after < seq &&
            sentAt in (timeMillis(live.startedAt) - 5000)..timeMillis(answer.optLong("time")) &&
            it.text.isNotBlank() && it.payload.rows("content").all { block -> block.str("type") == "text" }
    } else null
    val prompt = question ?: send?.let {
        json("id" to "sent-${it.id}", "clientMessageId" to it.id, "role" to "user",
            "time" to it.created + it.clockOffset, "text" to it.text)
    }
    val start = sequenceOf(live.startedAt, known?.source?.obj("turnLifecycle")?.optLong("startedAt"),
        clock, known?.time, prompt?.optLong("time")).filterNotNull().map(::timeMillis).firstOrNull { it in 1..end }
    val life = json("turn" to turn, "state" to live.outcome, "seq" to live.seq,
        "startedAt" to start, "endedAt" to end)
    val previousAnswer = rows.lastOrNull { !it.user && it.seq == seq }
    val reply = (previousAnswer?.source ?: answer).copyWith("turnLifecycle" to life,
        "fromStream" to true, "text" to answer.str("text"))
    if (live.steps.isNotEmpty() && !reply.has("turnProcess")) reply.put("turnProcess",json("steps" to live.steps))
    val updated = rows.filterNot { it === previousAnswer }.toMutableList()
    if (prompt != null && known == null) {
        val pos = updated.indexOfFirst { it.turn == turn }.takeIf { it >= 0 } ?: updated.size
        updated.add(pos,Message.parse(key,prompt.copyWith("turn" to turn)))
    }
    updated += Message.parse(key,reply)
    return copy(rows = updated, latest = live.seq, generation = "")
}
