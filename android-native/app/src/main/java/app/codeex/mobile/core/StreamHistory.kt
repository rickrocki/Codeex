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

internal fun Page.canReplace(previous: Page): Boolean {
    if (previous.rows.isEmpty()) return true
    // A rebuilt transcript can restart its sequence. Only full snapshots
    // have generation IDs. Stream-only pages must still pass the cursor checks.
    if (generation.isNotBlank() && previous.generation.isNotBlank() && generation != previous.generation) return true
    if (latest < previous.latest) return false
    val old = previous.historyTail() ?: return true
    val next = historyTail() ?: return false
    if (next.seq < old.seq) return false
    if (next.seq != old.seq || old.status != "completed") return true
    if (hasStreamedAnswer && old.elapsed >= 0 && next.elapsed < 0) return false
    return next.status == "completed" && (previous.hasStreamedAnswer || !hasStreamedAnswer)
}

internal fun Page.coversStream(live: LiveMessage, row: Conversation? = null): Boolean {
    if (live.running) return live.draft.isNotBlank()
    val tail = historyTail() ?: return false
    if (tail.turn < live.turn || latest < live.seq || tail.user || tail.status != "completed") return false
    // The catalog can still be showing the same turn as running when a
    // completed page arrives. Only a newer turn invalidates that page.
    val end = timeMillis(tail.source.obj("turnLifecycle").optLong("endedAt"))
    if (row?.running == true && timeMillis(row.startedAt) > end) return false
    if (row != null && (row.endedAt > 0 || row.endedTurn != null)) return containsReply(row)
    return hasStreamedAnswer
}

// Codex stamps items in milliseconds but can report turn completion in whole seconds.
private fun Json.fitsEnd(end: Long): Boolean {
    val at = timeMillis(optLong("time"))
    return at <= end || optBoolean("codeexFinal") && end % 1000L == 0L && at / 1000L == end / 1000L
}

// A monitor refresh can arrive before or instead of the matching turn/end.
internal fun LiveMessage.confirmEnd(row: Conversation?): LiveMessage {
    if (outcome.isNotBlank() || row == null || row.running || row.endedTurn != turn ||
        row.outcome != "completed" || streamedAnswer == null ||
        !streamedAnswer.fitsEnd(row.endedAt)) return this
    return copy(running = false, complete = true, outcome = "completed", endedAt = row.endedAt)
}

/** A stream is evidence for this reply only. Force a full read next time so
 * missing process details and earlier messages can still be filled in. */
internal fun Page.withStreamedReply(
    key: ThreadKey, live: LiveMessage, outbox: Collection<PendingSend>, saveBody: Boolean = false
): Page? {
    val waiting = saveBody && live.outcome.isEmpty() && !live.complete
    if (!waiting && (live.running || live.outcome != "completed" || live.pending != null)) return null
    val answer = live.streamedAnswer ?: return null
    if (key.codex != answer.optBoolean("codeexFinal")) return null
    val turn = live.turn
    val seq = answer.optLong("seq")
    val end = timeMillis(live.endedAt)
    if (answer.optInt("turn") != turn || seq <= 0 || latest > live.seq ||
        !waiting && (!answer.fitsEnd(end) || end <= 0)) return null
    val tail = historyTail()
    if (tail != null && (tail.turn > turn || tail.seq > seq ||
        tail.turn == turn && tail.status in setOf("completed","error","aborted","max-tokens"))) return null
    val question = live.streamedQuestion?.takeIf { it.optLong("seq") < seq }
    val known = rows.lastOrNull { it.user && it.turn == turn }
    // Joining after turn/start can miss the user event. Only the single
    // acknowledged send is eligible, never a queued or unconfirmed attempt.
    val send = if (!key.codex && question == null && known == null) outbox.singleOrNull {
        val sentAt = it.created + it.clockOffset
        it.key == key && it.state == Delivery.Accepted && !it.command && it.after < seq &&
            sentAt in (timeMillis(live.startedAt) - 5000)..timeMillis(answer.optLong("time")) &&
            it.text.isNotBlank() && it.payload.rows("content").all { block -> block.str("type") == "text" }
    } else null
    val prompt = question ?: send?.let {
        json("id" to "sent-${it.id}", "clientMessageId" to it.id, "role" to "user",
            "time" to it.created + it.clockOffset, "text" to it.text)
    }
    // Only host events from this turn share the end event's clock. An outbox
    // timestamp includes queuing time and the pairing's potentially stale offset.
    val start = sequenceOf(live.startedAt, known?.source?.obj("turnLifecycle")?.optLong("startedAt"),
        known?.takeIf { it.seq > 0 }?.time, question?.optLong("time"))
        .filterNotNull().map(::timeMillis).firstOrNull { it in 1..timeMillis(answer.optLong("time")) }
    val life = json("turn" to turn, "state" to if (waiting) "running" else live.outcome, "seq" to live.seq,
        "startedAt" to start, "endedAt" to end.takeUnless { waiting })
    val previousAnswer = rows.lastOrNull { !it.user && it.seq == seq }
    if (waiting && previousAnswer != null) return null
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

// A delayed terminal frame belongs to its own turn, even after the receive
// cursor has moved on. Updating it must not change the live turn or its draft.
internal fun Page.closeRecordedTurn(key: ThreadKey, frame: Json): Page {
    val payload = frame.optJSONObject("payload") ?: frame
    if (payload.str("sessionId",fallback=key.session) != key.session) return this
    if (payload.str("type") == "batch") return payload.rows("events").fold(this) { page, child ->
        if (child.str("type") == "turn/end") page.closeRecordedTurn(key,child) else page
    }
    val event = if (payload.str("type") == "session/event") payload.obj("event") else payload
    if (event.str("type") != "turn/end" || event.str("sessionId",fallback=key.session) != key.session) return this
    val data = event.obj("data")
    val turn = data.optInt("turn",-1)
    val state = data.obj("reason").str("kind")
    val seq = event.optLong("seq")
    val end = timeMillis(event.optLong("time",data.optLong("endedAt")))
    if (turn < 0 || seq <= 0 || end <= 0 || state !in setOf("completed","error","aborted","max-tokens")) return this
    val tail = rows.lastOrNull { it.turn == turn } ?: return this
    if (tail.user || tail.seq >= seq || tail.status != "running" || !tail.source.fitsEnd(end)) return this
    val life = tail.source.obj("turnLifecycle").copyWith("turn" to turn, "state" to state,
        "seq" to seq, "endedAt" to end)
    val result = Message.parse(key,tail.source.copyWith("turnLifecycle" to life))
    return copy(rows=rows.map { if (it === tail) result else it },latest=maxOf(latest,seq))
}
