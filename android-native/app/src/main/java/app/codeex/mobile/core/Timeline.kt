package app.codeex.mobile.core

/** A pending reply has no durable sequence. Only close the turn that the
 * server actually ended, even when a list refresh still says running. */
internal fun Page.historyTail() = rows.lastOrNull {
    it.kind != "question-reply" || !it.source.optBoolean("pending")
}

internal fun Page.isTurnRunning(live: LiveMessage, activity: ActivityState, row: Conversation?): Boolean {
    if (!live.running && !activity.running && row?.running != true) return false
    if (live.complete && !live.running) return false
    val tail = historyTail() ?: return true
    if (tail.source.optBoolean("pending") || tail.source.str("pendingState").isNotEmpty()) return true
    if (live.running && live.turn > tail.turn || activity.running && (activity.observedTurn ?: -1) > tail.turn) return true
    val life = tail.source.optJSONObject("turnLifecycle")
    if (life != null && life.optInt("turn",-1) == tail.turn && life.optLong("seq",-1) >= tail.seq &&
        tail.status in setOf("completed","aborted","error","max-tokens")) {
        val end = life.optLong("endedAt")
        if (row?.running == true && end > 0 && timeMillis(row.startedAt) > timeMillis(end)) return true
        return live.running && live.seq > life.optLong("seq") || activity.running && activity.lastSeq > life.optLong("seq")
    }
    return true
}

internal fun ActivityState.confirmsEnd(live: LiveMessage, page: Page): Boolean {
    if (running || pending || observedTurn == null || live.pending != null) return false
    val tail = page.historyTail() ?: return false
    return tail.turn == observedTurn && !tail.user && !tail.source.optBoolean("pending") &&
        lastSeq >= tail.seq && (live.turn == 0 || live.turn == observedTurn)
}

/** Only the presentation is folded. Keep the original rows addressable by search and bookmarks. */
class Transcript(
    private val rows: List<Message>,
    val progress: Set<String>,
    val foldedUnder: Map<String,String>
) {
    private val children = rows.filter { it.id in foldedUnder }.groupBy { foldedUnder.getValue(it.id) }

    fun progressCount(id: String) = children[id].orEmpty().size

    // Keep the heading separate so the reverse list can anchor it when a long turn opens.
    fun items(expanded: Set<String> = emptySet()) = buildList {
        for (row in rows) {
            if (row.id in foldedUnder) continue
            if (!row.user && row.id !in progress && (row.elapsed >= 0 || row.status.isNotEmpty() ||
                    row.process.isNotEmpty() || row.changes.isNotEmpty())) {
                add(TranscriptItem(row,header=true))
                if (row.id in expanded) children[row.id]?.forEach { add(TranscriptItem(it)) }
            }
            add(TranscriptItem(row))
        }
    }
}

data class TranscriptItem(val message: Message, val header: Boolean = false) {
    val id get() = if (header) null else message.id
}

fun transcript(rows: List<Message>, activity: List<Json> = emptyList(), runningTurn: Int? = null): Transcript {
    val anchored = activity.associateBy { it.optLong("seq") }
    val byTurn = rows.filter { it.source.has("turn") || it.turn > 0 }.groupBy { it.turn }
    val progress = mutableSetOf<String>()
    val foldedUnder = mutableMapOf<String,String>()
    val details = byTurn.mapValues { (turn, entries) ->
        val replies = entries.filterNot { it.user }
        val state = entries.lastOrNull { it.status.isNotEmpty() }?.status.orEmpty()
        val running = state == "running" || state.isEmpty() && turn == runningTurn
        val answer = replies.lastOrNull { it.source.optBoolean("codeexFinal") && it.hasBody }
            ?: replies.lastOrNull { it.kind.isEmpty() && it.text.isNotBlank() }
        val last = if (running) null else
            replies.lastOrNull { it.kind in setOf("turn-error","turn-aborted","max-tokens") }
                ?: answer ?: replies.lastOrNull { it.hasBody } ?: replies.lastOrNull()
        val completed = state == "completed" || state.isEmpty() && entries.any { it.elapsed >= 0 }
        for (row in replies) {
            if (row === last || row.kind.isNotEmpty() || !row.hasBody) continue
            progress += row.id
            if (completed && last != null && last === answer && row.text.isNotBlank()) foldedUnder[row.id] = last.id
        }
        if (last == null) return@mapValues null
        val summaries = entries.mapNotNull { entry ->
            val text = anchored[entry.seq]?.str("text")?.takeIf(String::isNotEmpty) ?: return@mapNotNull null
            json("id" to "summary/${entry.seq}", "kind" to "activity","summary" to text,"seq" to entry.seq)
        }
        val steps = (summaries + entries.flatMap { it.process }).distinctBy { step ->
            step.str("callId","id",fallback = "${step.str("kind")}/${step.str("seq")}/${step.str("index")}/${step.str("summary")}")
        }
        val changes = entries.flatMap { it.changes }.distinctBy { it.str("path","name","file") }
        last.copy(process=steps,changes=changes,status=state,
            elapsed=entries.lastOrNull { it.elapsed >= 0 }?.elapsed ?: -1)
    }
    val rendered = rows.mapNotNull { row ->
        if (row.user) return@mapNotNull row
        if (!row.source.has("turn") && row.turn <= 0) {
            if (row.status == "running") progress += row.id
            return@mapNotNull row.takeIf {
                it.hasBody || it.status.isNotEmpty() || it.process.isNotEmpty() || it.changes.isNotEmpty()
            }
        }
        val summary = details[row.turn]
        if (row.id == summary?.id) return@mapNotNull summary.takeIf {
            it.hasBody || it.status.isNotEmpty() || it.process.isNotEmpty() || it.changes.isNotEmpty()
        }
        if (!row.hasBody) return@mapNotNull null
        row.copy(status="",elapsed=-1,process=emptyList(),changes=emptyList())
    }
    return Transcript(rendered,progress,foldedUnder)
}

internal val Message.hasBody: Boolean get() = text.isNotBlank() || files.isNotEmpty() ||
    blocks.any { it.str("type") in setOf("image","file","attachment") } || kind in setOf(
        "turn-error","turn-aborted","max-tokens","command","compaction","notice","warning")

data class RunStep(
    val id: String, val kind: String, val title: String, val state: String, val elapsed: Long,
    val at: Long, val call: String, val seq: Long?, val index: Int?, val resultSeq: Long?
) {
    fun request(key: ThreadKey): Json? {
        if (kind == "activity") return null
        if (kind == "tool" && call.isEmpty() || kind == "think" && index == null) return null
        return key.params().copyWith("kind" to kind,"callId" to call.takeIf(String::isNotBlank),
            "seq" to seq,"index" to index,"resultSeq" to resultSeq)
    }

    companion object {
        fun parse(row: Json): RunStep {
            val kind = row.str("kind").takeIf { it == "think" || it == "activity" } ?: "tool"
            val seq = (row.opt("seq") as? Number)?.toLong()
            val index = (row.opt("index") as? Number)?.toInt()
            val result = (row.opt("resultSeq") as? Number)?.toLong()
            val call = row.str("callId")
            return RunStep(row.str("id","callId",fallback = "$kind/$seq/$index"),kind,
                row.str("title","summary","tool","name","text",fallback = if (kind=="think") "思考" else "使用工具"),
                row.str("state"),row.optLong("durationMs",-1L),row.optLong("at"),call,seq,index,result)
        }
    }
}

fun runSteps(data: Json?, message: Message): List<RunStep> {
    val timeline = data?.obj("run")?.rows("steps").orEmpty()
    val items = if (timeline.isEmpty()) message.process else message.process.filter { it.str("kind") == "activity" } + timeline
    return items.map(RunStep::parse)
}

fun Message.statusText(): String = when (kind) {
    "turn-error" -> source.str("message",fallback = source.obj("error").str("message",fallback="任务失败"))
    "turn-aborted" -> "任务已停止"
    "max-tokens" -> "本轮已达到输出长度上限"
    "compaction" -> when (source.str("status","state")) {
        "running","started" -> "正在压缩上下文"
        "error","failed" -> source.str("message",fallback = "上下文压缩失败")
        else -> "已压缩上下文"
    }
    "command" -> listOf(source.str("name"),source.str("message","summary")).filter(String::isNotBlank).joinToString(" · ")
    "notice","warning" -> source.str("message","text")
    else -> ""
}
