package app.codeex.mobile.core

import java.util.UUID

data class ThreadKey(val device: String, val session: String) {
    val codex get() = session.startsWith("codex-")
    val storage get() = "$device/$session"
    fun params() = json("sessionId" to session)
}

data class Workspace(
    val device: String, val id: String, val title: String, val path: String,
    val sessions: List<String>, val pinned: List<String>, val archived: List<String>,
    val git: Boolean, val branch: String
) {
    val codex get() = isCodexWorkspace(id)
    companion object {
        fun parse(device: String, w: Json): Workspace {
            val git = w.obj("git")
            return Workspace(device, w.str("workspaceId", "id"), w.str("title", "name", fallback = "默认工作区"),
                w.str("path", "cwd"), w.strings("sessionIds"), w.strings("pinnedSessionIds"),
                w.strings("archivedSessionIds"), git.optBoolean("isRepo"), git.str("branch"))
        }
    }
}

data class Conversation(
    val key: ThreadKey, val title: String, val workspace: String, val cwd: String,
    val updated: Long, val running: Boolean, val pending: Json?, val last: String,
    val archived: Boolean = false, val pinned: Boolean = false, val unread: Boolean = false,
    val interaction: String = "", val progress: String = "",
    val startedAt: Long = 0, val failure: String = "",
    val turnStartedAt: Long = 0, val endedAt: Long = 0, val boardId: String = "", val submitting: Boolean = false,
    val endedTurn: Int? = null, val outcome: String = ""
) {
    val showUnread get() = unread && !archived && !running && waiting.isEmpty()
    val waiting get() = when (interaction.ifBlank { pending?.str("kind", "type").orEmpty() }) {
        "question", "question/requested" -> "等你回答"
        "plan-review" -> "等你确认计划"
        "approval", "approval/requested", "approval/asked" -> "等你审批"
        else -> ""
    }
    companion object {
        fun parse(owner: String, row: Json, workspaces: List<Workspace>): Conversation {
            val id = row.str("sessionId", "id")
            val cwd = row.str("cwd")
            val ws = workspaces.firstOrNull { it.id == row.str("workspaceId") }
                ?: workspaces.firstOrNull { id in it.sessions || id in it.archived }
                ?: workspaces.firstOrNull { it.path.isNotEmpty() && it.path == cwd && it.codex == id.startsWith("codex-") }
            val last = row.obj("lastMessage").str("text", fallback = row.str("preview"))
            val timestamp = row.optLong("updatedAt").takeIf { it > 0L } ?: row.optLong("createdAt")
            return Conversation(
                ThreadKey(owner, id), row.str("title", "name", fallback = last.take(60).ifBlank { "新对话" }),
                ws?.id ?: row.str("workspaceId"), cwd, if (timestamp in 1L..99_999_999_999L) timestamp * 1000 else timestamp,
                row.optBoolean("running"),
                row.optJSONObject("pendingCard"), last,
                row.optBoolean("archived") || ws?.archived?.contains(id) == true,
                row.optBoolean("pinned") || ws?.pinned?.contains(id) == true,
                row.optBoolean("unread") || row.optBoolean("completed") || row.has("lastTurnError") && !row.isNull("lastTurnError"),
                row.str("pendingInteraction"), row.str("progressText"),
                row.optLong("runningSince",row.optLong("turnStartedAt")),
                row.obj("lastTurnError").str("message", "code", fallback = row.str("lastTurnError")),
                row.optLong("turnStartedAt"),timeMillis(row.obj("lastTurn").optLong("endedAt")),
                endedTurn = (row.obj("lastTurn").opt("turn") as? Number)?.toInt(),
                outcome = row.obj("lastTurn").str("status")
            )
        }
    }
}

val recentOrder = compareByDescending<Conversation> { it.running }.thenByDescending { it.updated }

fun recent(rows: List<Conversation>, expanded: Boolean, now: Long): List<Conversation> {
    val sorted = rows.filter { !it.archived }.sortedWith(recentOrder).distinctBy { it.key }
    val minimum = maxOf(5, sorted.count { it.running })
    return if (expanded) sorted.filterIndexed { index, it -> index < minimum || now - it.updated <= 48L * 3600000 }
    else sorted.take(minimum)
}

data class ChatModel(
    val provider: String, val model: String, val name: String,
    val effort: String = "", val options: List<String> = emptyList(), val group: String = "",
    val description: String = "", val effortLabels: Map<String, String> = emptyMap()
) {
    fun asJson() = json("provider" to provider, "model" to model, "reasoningEffort" to effort.ifEmpty { null })
    fun label(level: String) = effortLabels[level]?.takeUnless { it == level } ?: level.replaceFirstChar { it.uppercase() }
    val effortName get() = label(effort)
}

data class ModelChoice(val id: String, val name: String, val description: String)

data class ModelOption(val id: String, val title: String, val value: String, val choices: List<ModelChoice>) {
    val selected get() = choices.firstOrNull { it.id == value }
    fun request(sessionId: String, provider: String, next: String): Json {
        require(provider.isNotBlank() && choices.any { it.id == next })
        return json("sessionId" to sessionId, "provider" to provider, "optionId" to id, "value" to next)
    }
    companion object {
        fun parse(row: Json): ModelOption? {
            val id = row.str("id")
            val choices = row.rows("choices").map { ModelChoice(it.str("id"), it.str("name","id"), it.str("description")) }
                .filter { it.id.isNotBlank() }.distinctBy { it.id }
            if (id.isBlank() || choices.isEmpty()) return null
            return ModelOption(id, row.str("title","id"), row.str("value"), choices)
        }
    }
}

data class Models(
    val choices: List<ChatModel>, val selected: ChatModel?, val permissions: String,
    val options: List<ModelOption> = emptyList(), val optionProvider: String = "",
    val failures: List<String> = emptyList()
) {
    fun optionsFor(provider: String?) = options.takeIf { provider == optionProvider }.orEmpty()

    fun forService(codex: Boolean): Models? {
        val matching = choices.filter { (it.provider == "codex") == codex }
        if (matching.isEmpty() && choices.isNotEmpty()) return null
        val current = selected?.takeIf { (it.provider == "codex") == codex } ?: matching.firstOrNull()
        return copy(choices = matching, selected = current,
            permissions = if (codex) permissions else "", options = optionsFor(current?.provider))
    }

    fun changed(provider: String, optionId: String, value: String): Models {
        if (optionProvider != provider) return this
        return copy(options = options.map { if (it.id == optionId) it.copy(value = value) else it })
    }
    companion object {
        fun parse(data: Json): Models {
            val available = data.strings("routableProviders")
            val groups = data.rows("groups")
            val choices = groups.filter {
                if (data.has("routableProviders")) it.str("id", "provider") in available
                else groups.size == 1 && it.str("id", "provider") == "codex"
            }.flatMap { group ->
                group.rows("models").map { info ->
                    val reasoning = info.obj("reasoning")
                    val options = reasoning.rows("efforts").map { it.str("id", "name") }
                        .ifEmpty { reasoning.strings("efforts") }
                    ChatModel(group.str("id", "provider"), info.str("id"), info.str("name", "id"),
                        reasoning.str("defaultEffort").takeIf { it in options }.orEmpty(), options,
                        group.str("name", "id"), info.str("description"),
                        reasoning.rows("efforts").filter { it.str("name").isNotBlank() }
                            .associate { it.str("id") to it.str("name") })
                }
            }
            val current = data.obj("current")
            val defaults = data.obj("defaultModel")
            val provider = current.str("provider", fallback = defaults.str("provider"))
            val model = current.str("model", fallback = defaults.str("model"))
            val currentModel = choices.firstOrNull { it.provider == provider && it.model == model }
                ?: choices.firstOrNull { it.model == model } ?: choices.firstOrNull()
            val effort = current.str("reasoningEffort", fallback = if (model == defaults.str("model"))
                defaults.str("reasoningEffort") else "")
            val selected = currentModel?.let { if (effort in it.options) it.copy(effort = effort) else it }
            return Models(choices, selected, data.obj("permissions").str("currentValue"),
                data.rows("options").mapNotNull(ModelOption::parse).distinctBy { it.id }, provider,
                data.rows("failures").map { listOf(it.str("name","id"), it.str("message"))
                    .filter(String::isNotBlank).joinToString(" · ") }.filter(String::isNotEmpty))
        }
    }
}

fun visibleAnswer(codex: Boolean, text: String, streaming: Boolean = false): String {
    if (!codex) return text
    val open = "<oai-mem-citation>"
    val entries = "<citation_entries>"
    val close = "</oai-mem-citation>"
    val start = text.lastIndexOf(open)
    if (start >= 0) {
        val tail = text.substring(start + open.length).trimStart()
        if (tail.startsWith(entries) && (close !in tail || tail.substringAfter(close).isBlank()) ||
            streaming && entries.startsWith(tail)) return text.take(start).trimEnd()
    }
    val partial = text.lastIndexOf('<')
    if (streaming && partial >= 0 && open.startsWith(text.substring(partial))) return text.take(partial).trimEnd()
    return text
}

data class Message(
    val id: String, val seq: Long, val turn: Int, val user: Boolean, val text: String, val time: Long,
    val elapsed: Long = -1, val clientId: String = "", val status: String = "",
    val blocks: List<Json> = emptyList(), val files: List<Json> = emptyList(),
    val changes: List<Json> = emptyList(), val kind: String = "",
    val process: List<Json> = emptyList(), val source: Json = Json()
) {
    companion object {
        fun parse(key: ThreadKey, row: Json): Message {
            val isUser = row.str("role") == "user"
            val blocks = row.rows("blocks").ifEmpty { row.rows("content") }
            val text = row.str("text", fallback = blocks.filter { it.str("type") == "text" }
                .joinToString("\n") { it.str("text") })
            val life = row.obj("turnLifecycle")
            val elapsed = row.obj("timing").optLong("runMs", -1L).takeIf { it >= 0 } ?: run {
                val start = timeMillis(life.optLong("startedAt"))
                val end = timeMillis(life.optLong("endedAt"))
                if (start > 0 && end >= start && life.str("state") == "completed") end - start else -1L
            }
            val images = row.rows("images").map { it.copyWith("type" to "image") }
            val content = if (images.isEmpty()) blocks else blocks.filterNot { it.str("type") == "image" } + images
            val files = (row.rows("presentedFiles") + row.rows("producedFiles"))
                .distinctBy { it.str("path", "name").replace('\\','/') }
            return Message(
                row.str("id").takeUnless { it.isEmpty() || it == "undefined" || it == "null" }
                    ?: "seq-${row.optLong("seq")}", row.optLong("seq"),
                row.optInt("turn"), isUser, if (isUser) text else visibleAnswer(key.codex, text),
                row.optLong("time"), elapsed, row.str("clientMessageId"), life.str("state"),
                content, files, row.rows("fileChanges"), row.str("kind"), row.obj("turnProcess").rows("steps"), row
            )
        }
    }
}

data class Page(
    val rows: List<Message> = emptyList(), val oldest: Long = 0, val latest: Long = 0,
    val more: Boolean = false, val generation: String = ""
) {
    // A delta may revise old rows with tool results or the end time of a turn.
    fun applyIncrement(key: ThreadKey, response: Json): Page? {
        if (response.optBoolean("resyncRequired") || response.optBoolean("stale") ||
            generation.isBlank() || generation != response.str("pilotGeneration") ||
            response.optLong("lastSeq") < latest || response.optJSONArray("items") == null) return null
        val changed = response.rows("items")
        val updates = response.rows("toolResults").associateBy { it.str("callId") }
        if (changed.isEmpty() && updates.isEmpty() && latest == response.optLong("lastSeq")) return this
        val merged = rows.associateByTo(linkedMapOf()) { it.id }
        for (row in changed) {
            if (row.str("id").isEmpty() && row.optLong("seq") <= 0) return null
            val message = Message.parse(key, row)
            if (message.seq >= oldest || merged.containsKey(message.id)) merged[message.id] = message
        }
        val ordered = merged.values.sortedBy { it.seq }.map { message ->
            if (updates.isEmpty() || message.blocks.none { it.str("callId") in updates }) message
            else {
                val blocks = message.blocks.map { block ->
                    val update = updates[block.str("callId")]
                    if (update == null || block.str("type") != "tool-call") block
                    else block.copyWith().apply {
                        for (field in listOf("state", "output", "images")) if (update.has(field)) put(field, update.get(field))
                    }
                }
                message.copy(blocks = blocks, source = message.source.copyWith("blocks" to blocks))
            }
        }
        if (ordered == rows && latest == response.optLong("lastSeq")) return this
        return copy(rows = ordered, latest = response.getLong("lastSeq"))
    }

    fun snapshot(limit: Int = 100): Json {
        val tail = rows.takeLast(limit)
        val truncated = tail.size != rows.size
        return json("items" to tail.map { it.source }, "lastSeq" to latest,
            "oldestSeq" to if (truncated) tail.firstOrNull()?.seq else oldest,
            "hasMore" to (truncated || more), "pilotGeneration" to generation)
    }

    fun merge(previous: Page, older: Boolean = false): Page {
        if (!older && previous.hasStreamedAnswer) {
            val reply = previous.historyTail()!!
            if (latest < previous.latest || rows.none { it.seq > reply.seq ||
                    it.seq == reply.seq && !it.user && (reply.status == "running" || it.status == "completed") }) return previous
        }
        if (previous.rows.isEmpty() || (generation.isNotEmpty() && previous.generation.isNotEmpty() &&
                previous.generation != generation)) return this
        if (!older && latest < previous.latest && generation.isNotEmpty()) return previous
        val prefix = if (older) this else previous
        val suffix = if (older) previous else this
        if (!older && (!more || oldest <= previous.oldest)) return this
        return Page((prefix.rows.filter { it.seq < suffix.oldest } + suffix.rows).distinctBy { it.id },
            prefix.oldest, suffix.latest, prefix.more, suffix.generation)
    }

    companion object {
        fun parse(key: ThreadKey, data: Json) = Page(
            data.rows("items").map { Message.parse(key, it) }.distinctBy { it.id }, data.optLong("oldestSeq"), data.optLong("lastSeq"),
            data.optBoolean("hasMore"), data.str("pilotGeneration")
        )
    }
}

data class ActivityState(
    val running: Boolean = false, val turnId: String = "", val queued: Int = 0,
    val prediction: String = "", val live: String = "", val items: List<Json> = emptyList(),
    val pending: Boolean = false, val lastSeq: Long = 0, val predictionSeq: Long = 0,
    val predictionId: String = "", val version: Long = 0, val more: Boolean = false,
    val observedTurn: Int? = null
) {
    companion object {
        fun parse(data: Json): ActivityState {
            val control = data.obj("control")
            val suggestion = data.obj("composer")
            return ActivityState(data.optBoolean("running"), control.str("turnId"), control.optInt("queued"),
                suggestion.str("text"), data.str("live"), data.rows("items"), data.optBoolean("pending"),
                data.optLong("lastSeq",data.optLong("seq")), suggestion.optLong("seq"),suggestion.str("id"),
                data.optLong("version"),data.optBoolean("hasMore"),
                (data.opt("turn") as? Number)?.toInt()?.takeIf {
                    data.optBoolean("known") && data.opt("running") is Boolean && !data.optBoolean("stale")
                })
        }
    }
}

fun newId(): String = UUID.randomUUID().toString()
