package app.codeex.mobile.core

data class LiveMessage(
    val seq: Long = 0,
    val turn: Int = 0,
    val running: Boolean = false,
    val draft: String = "",
    val progress: String = "",
    val needsHistory: Boolean = false,
    val complete: Boolean = false,
    val pending: Json? = null,
    val queue: List<QueuedMessage> = emptyList(),
    val jobs: List<Json> = emptyList(),
    val steps: List<Json> = emptyList(),
    val projection: Json = Json(),
    val goal: Json? = null,
    val lastResolvedId: String = "",
    val step: Int = 0,
    val lastActivity: Long = 0L,
    val startedAt: Long = 0L,
    val streamedQuestion: Json? = null,
    val streamedAnswer: Json? = null,
    val outcome: String = "",
    val endedAt: Long = 0L
) {
    fun reduce(frame: Json, sessionId: String? = null): LiveMessage {
        val envelope = frame.optJSONObject("payload") ?: frame
        val payload = if (envelope.str("type") == "session/event")
            envelope.optJSONObject("event") ?: envelope.obj("data") else envelope
        val owner = payload.str("sessionId", fallback = envelope.str("sessionId"))
        if (sessionId != null && owner.isNotEmpty() && owner != sessionId) return this
        val type = payload.str("type")
        if (type == "batch") {
            // Each child owns its cursor. Applying the envelope seq first would lose the answer.
            var state = this
            var changedHistory = false
            var ended = false
            for (event in payload.rows("events")) {
                if (event.str("type") == "batch") continue
                val updated = state.reduce(event, sessionId)
                if (updated === state) continue
                state = updated
                changedHistory = changedHistory || updated.needsHistory
                ended = updated.complete || (ended && !updated.running)
            }
            if (state === this) return this
            return state.copy(needsHistory = changedHistory, complete = ended)
        }
        val data = payload.obj("data")
        val index = payload.optLong("seq")
        val turn = if (type == "session/live-steps") payload.optInt("turn",turn) else data.optInt("turn", turn)
        if (index in 1..seq) return this
        val step = data.optInt("step",step)
        if (turn > 0 && turn < this.turn && index == 0L) return this
        if (turn == this.turn && step < this.step && type == "assistant/chunk") return this
        val codex = sessionId?.startsWith("codex-") == true
        val reset = type == "turn/start" || turn != this.turn
        val base = if (!reset) this else copy(startedAt = 0, streamedQuestion = null, streamedAnswer = null,
            outcome = "", endedAt = 0, draft = "", steps = emptyList())
        val next = base.copy(seq = maxOf(seq, index), turn = turn,
            step = step, lastActivity = payload.optLong("time", lastActivity),
            needsHistory = index > seq + 1 && seq > 0, complete = false)
        return when (type) {
            "turn/start" -> next.copy(running = true, draft = "", progress = "", pending = null, step = 0,
                startedAt = data.optLong("startedAt",data.optLong("turnStartedAt",payload.optLong("time"))),steps=emptyList())
            "user/message" -> next.copy(needsHistory = true,
                streamedQuestion = payload.streamedQuestion() ?: next.streamedQuestion)
            "turn/end", "turn/failed", "turn/cancelled" ->
                next.copy(running = false, needsHistory = true, complete = true, pending = null, progress="",
                    endedAt = payload.optLong("time",data.optLong("endedAt")),
                    outcome = when (type) {
                        "turn/failed" -> "error"
                        "turn/cancelled" -> "aborted"
                        else -> data.obj("reason").str("kind")
                    })
            "assistant/message" -> {
                val message = data.obj("message")
                val text = message.rows("content").filter { it.str("type") == "text" }
                    .joinToString("\n") { it.str("text") }.ifEmpty { message.str("text") }
                // Only a settled text message can become a reply. A draft or a tool preamble cannot.
                val final = codex && data.optLong("codeexFinal") == index
                val answer = if ((!codex || final) && index > 0 && text.isNotBlank() && !data.optBoolean("interrupted") &&
                    message.rows("content").none { it.str("type") == "tool-call" })
                    json("role" to "assistant", "text" to text, "turn" to turn, "seq" to index,
                        "time" to payload.optLong("time"), "codeexFinal" to true.takeIf { final },
                        "id" to message.str("id").takeIf { final && it.isNotBlank() }) else null
                next.copy(draft = text.ifBlank { next.draft }, needsHistory = true, streamedAnswer = answer)
            }
            "assistant/chunk", "assistant/delta", "assistant/message-chunk", "message/chunk",
            "assistant/stream", "agent/message/delta" -> {
                val chunk = data.obj("chunk")
                // A standalone space or line break is meaningful in a Markdown stream.
                val text = (chunk.opt("text") ?: chunk.opt("delta") ?: data.opt("text") ?: data.opt("delta")) as? String ?: ""
                val prefix = if (this.step == step && this.turn == turn) draft else ""
                when (chunk.str("type")) {
                    "thinking", "reasoning", "thinking-delta", "reasoning-delta" -> next.copy(
                        running = true, progress = (progress + text).takeLast(500))
                    "tool-call", "tool-input-start", "tool-start" -> next.copy(
                        running = true, progress = chunk.str("toolName", "name", fallback = progress))
                    "text", "text-delta", "text_delta", "" -> next.copy(running = true, draft = prefix + text)
                    else -> next
                }
            }
            "session/live-steps" -> {
                val activeTurn=turn
                if (activeTurn>0 && activeTurn<this.turn) return this
                val initial=if (payload.optBoolean("full") || activeTurn>this.turn) emptyList() else steps
                val merged=linkedMapOf<String,Json>()
                for (row in initial+payload.rows("steps")) {
                    val id=row.str("key","id","callId",fallback="${row.str("kind")}/${row.str("seq")}/${row.str("index")}")
                    merged[id]=row
                }
                val items=merged.values.toList().takeLast(300)
                val label=items.lastOrNull()?.str("title","summary","text","tool","name").orEmpty()
                next.copy(steps=items,turn=maxOf(turn,activeTurn),progress=if(items.isEmpty()) "" else label.ifBlank { progress })
            }
            "session/jobs" -> if (payload.optJSONArray("jobs")==null) next else next.copy(jobs=payload.rows("jobs"))
            "session/projection" -> {
                val values=payload.obj("values")
                val latest=Json(projection.toString()).apply {
                    for (name in listOf("title","goal","permissions","agentTeam","tokenUsage","planMode"))
                        if (values.has(name)) put(name,values.opt(name))
                }
                next.copy(projection=latest,goal=if (values.has("goal")) values.optJSONObject("goal") else goal)
            }
            "session/queue" -> {
                val state = if (payload.has("items")) payload else data
                if (state.optJSONArray("items") == null) next
                else next.copy(queue = state.rows("items").mapNotNull(QueuedMessage::parse))
            }
            "session/goal", "goal/updated" -> next.copy(
                goal = payload.optJSONObject("goal") ?: data.optJSONObject("goal"))
            "question/requested", "approval/requested", "approval/asked",
            "question/request", "approval/request", "question", "approval" -> {
                val rpc = payload.str("rpcId", fallback = frame.str("rpcId", fallback = data.str("rpcId")))
                val item = if (payload.has("questions") || payload.has("approvalId")) payload else data
                if (rpc.isBlank() || rpc == lastResolvedId) next
                else next.copy(pending = item.copyWith("rpcId" to rpc, "type" to type))
            }
            "question/resolved", "approval/resolved", "question/answered", "approval/answered",
            "question/closed", "approval/closed","approval/decided" -> {
                val rpc = payload.str("questionRpcId", "approvalRpcId", "rpcId",
                    fallback = data.str("questionRpcId", "approvalRpcId", "rpcId"))
                val approval=payload.str("approvalId",fallback=data.str("approvalId"))
                when {
                    approval.isNotEmpty() && pending?.str("approvalId")==approval ->
                        next.copy(pending=null,lastResolvedId=pending.str("rpcId"))
                    rpc.isEmpty() -> next.copy(needsHistory = true)
                    rpc == pending?.str("rpcId") -> next.copy(pending = null, lastResolvedId = rpc)
                    else -> next.copy(lastResolvedId = rpc)
                }
            }
            "session/resync", "session/resync-required", "session/question-reply", "stream/gap", "session/snapshot",
            "gap", "session/turn-facts" -> next.copy(needsHistory = true)
            else -> {
                val chunk = data.obj("chunk")
                if (chunk.has("text") && chunk.str("type").contains("text"))
                    next.copy(draft = draft + chunk.str("text")) else next
            }
        }
    }
}

data class QueuedMessage(val id: String, val text: String, val steering: Boolean) {
    companion object {
        fun parse(row: Json): QueuedMessage? {
            val message = row.obj("message")
            val id = row.str("id", fallback = message.str("id"))
            if (id.isEmpty()) return null
            val content = message.rows("content").mapNotNull { it.opt("text") as? String }.joinToString("\n")
            return QueuedMessage(id, content.ifEmpty { message.str("text",fallback=row.str("text")) }, row.str("placement") == "steering")
        }
    }
}
