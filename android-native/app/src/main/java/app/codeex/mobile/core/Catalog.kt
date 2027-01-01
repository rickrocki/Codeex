package app.codeex.mobile.core

fun isCodexWorkspace(id: String) = id == "aihub-local-codex" || id.startsWith("aihub-local-codex-")

fun Conversation.inService(codex: Boolean) = (if (workspace.isBlank()) key.codex else isCodexWorkspace(workspace)) == codex

// A single computer can host both services. Always partition its projects before
// deciding which computers belong to a drawer tab, even when offline.
fun Catalog.forService(codex: Boolean, standalone: Boolean): Catalog? {
    val projects = workspaces.filter { it.codex == codex }
    val rows = sessions.filter { it.inService(codex) }
    if (projects.isEmpty() && rows.isEmpty() && (workspaces.isNotEmpty() || sessions.isNotEmpty() || standalone != codex))
        return null
    return copy(sessions = rows, workspaces = projects)
}

data class Catalog(
    val sessions: List<Conversation> = emptyList(),
    val workspaces: List<Workspace> = emptyList(),
    val source: Json = Json()
) {
    companion object {
        fun parse(device: String, data: Json): Catalog {
            val workspaces = data.rows("workspaces").map { Workspace.parse(device, it) }
            val sessions = data.rows("items").map { Conversation.parse(device, it, workspaces) }
                .filter { it.key.session.isNotEmpty() }.distinctBy { it.key }
            return Catalog(sessions, workspaces, data)
        }
    }

    fun mergeMonitor(monitor: Json): Catalog {
        val updates = monitor.rows("items").associateBy { it.str("sessionId") }
        return copy(sessions = sessions.map { session ->
            val row = updates[session.key.session] ?: return@map session
            session.copy(
                title = row.str("title", fallback = session.title),
                pending = row.optJSONObject("pendingCard") ?: session.pending?.takeIf {
                    row.str("pendingInteraction").isNotEmpty() && !row.has("pendingCard")
                },
                running = row.optBoolean("running", session.running),
                unread = row.optBoolean("completed", session.unread) || row.optJSONObject("lastTurnError") != null,
                interaction = row.str("pendingInteraction"),
                progress = row.str("progressText", "progress", fallback = session.progress),
                startedAt = row.optLong("runningSince",row.optLong("turnStartedAt",session.startedAt)),
                turnStartedAt = row.optLong("turnStartedAt",session.turnStartedAt),
                endedAt = timeMillis(row.obj("lastTurn").optLong("endedAt",session.endedAt)),
                endedTurn = (row.obj("lastTurn").opt("turn") as? Number)?.toInt(),
                outcome = row.obj("lastTurn").str("status"),
                failure = row.obj("lastTurnError").str("message","code",fallback = row.str("lastTurnError"))
            )
        })
    }
}

suspend fun MobileClient.archived(workspaces: List<Workspace>): List<Conversation> {
    val data = get("/sessions", json("archived" to 1))
    check(!data.optBoolean("stale") && data.optJSONArray("items") != null) { "正在等待电脑刷新归档" }
    return data.rows("items").map { Conversation.parse(device.id, it, workspaces).copy(archived = true) }
        .filter { it.key.session.isNotEmpty() }.distinctBy { it.key }
}

fun mergeCatalog(previous: Json, incoming: Json, workspaces: List<Json>): Json? {
    if (incoming.optBoolean("stale") || incoming.optJSONArray("items") == null) return null
    val patch = incoming.obj("pilot")
    val base = patch.str("base")
    if (incoming.has("pilot") && patch.str("cursor").isEmpty()) return null
    val items = if (!incoming.has("pilot") || patch.optBoolean("reset")) incoming.rows("items") else {
        if (base.isBlank() || base != previous.obj("pilot").str("cursor") ||
            patch.optJSONArray("removed") == null || previous.optJSONArray("items") == null) return null
        if (previous.rows("items").any { it.str("sessionId").isBlank() }) return null
        val rows = previous.rows("items").associateBy { it.str("sessionId") }.toMutableMap()
        patch.strings("removed").forEach { rows.remove(it) }
        incoming.rows("items").forEach { rows[it.str("sessionId")] = it }
        val order = patch.strings("order")
        if (patch.has("order") && !patch.isNull("order")) {
            if (patch.optJSONArray("order") == null || order.size != rows.size || order.toSet() != rows.keys) return null
            order.map { rows.getValue(it) }
        } else rows.values.toList()
    }
    if (items.isEmpty() && previous.rows("items").isNotEmpty() && !incoming.optBoolean("emptyConfirmed")) return null
    if (items.any { it.str("sessionId").isBlank() }) return null
    return incoming.copyWith("items" to items, "workspaces" to workspaces)
}

suspend fun MobileClient.catalog(last: Catalog, fresh:Boolean=false): Catalog {
    val cursor = last.source.obj("pilot").str("cursor").takeUnless { it.isEmpty() || fresh }
    val request = json("pilotSync" to 1, "pilotSince" to cursor, "fresh" to 1.takeIf { fresh })
    var sessions = get("/sessions", request)
    val work = get("/workspaces",json("fresh" to 1.takeIf { fresh }))
    val workspaces = if (!work.optBoolean("stale") && work.optJSONArray("items") != null)
        work.rows("items") else last.source.rows("workspaces")
    val merged = mergeCatalog(last.source, sessions, workspaces) ?: run {
        sessions = get("/sessions", json("pilotSync" to 1, "fresh" to 1))
        mergeCatalog(Json(), sessions, workspaces) ?: error("正在等待电脑刷新列表")
    }
    if (merged.rows("items").isEmpty() && last.sessions.isNotEmpty() && !sessions.optBoolean("emptyConfirmed"))
        error("电脑尚未确认空列表，保留已缓存的会话")
    return Catalog.parse(device.id, merged)
}

suspend fun MobileClient.history(key: ThreadKey, before: Long = 0, fresh: Boolean = false): Json {
    check(device.id == key.device)
    // On completion include the matching user row and turn/start even when
    // several tool calls have pushed them outside the normal 60-event page.
    val q = key.params().put("limit", if (!key.codex && fresh && before == 0L) 200 else 60)
    if (before > 0) q.put("beforeSeq", before) else q.put("pilotSync", 1)
    if (fresh) q.put("fresh",1)
    return verifiedHistory(q) { get("/session/messages",it) }
}

/** A relay can return another stale snapshot during reconnection. Keep the previous
 * page and its pagination cursor until a complete response is available. */
internal suspend fun verifiedHistory(args: Json, fetch: suspend (Json) -> Json): Json {
    fun complete(data: Json) = !data.optBoolean("stale") && !data.optBoolean("resyncRequired") &&
        data.optJSONArray("items") != null
    val first = fetch(args)
    if (complete(first)) return first
    val next = fetch(args.copyWith("fresh" to 1))
    if (!complete(next)) throw java.io.IOException("正在等待电脑刷新会话")
    return next
}

suspend fun MobileClient.synchronize(key: ThreadKey, page: Page, checkHead: Boolean, fresh: Boolean = false): Page {
    require(key.device == device.id)
    if (page.generation.isNotBlank() && page.latest > 0 && page.rows.isNotEmpty()) {
        val args = key.params().put("pilotSync", 1).put("pilotGeneration",page.generation)
        if (fresh) args.put("fresh",1)
        if (checkHead && !fresh) {
            val head = get("/session/head",args)
            if (head.optBoolean("stale") || head.optBoolean("resyncRequired") ||
                head.str("pilotGeneration",fallback = page.generation) != page.generation)
                return Page.parse(key,history(key,fresh = true))
            if (head.optBoolean("known") && head.optLong("seq") == page.rows.last().seq) return page
            if (!head.optBoolean("known")) return Page.parse(key,history(key))
        }
        val response = get("/session/messages",args.put("afterSeq",page.latest).put("limit",60))
        page.applyIncrement(key,response)?.let { return it }
    }
    return Page.parse(key, history(key,fresh = fresh))
}

suspend fun MobileClient.activity(key: ThreadKey, prediction: Boolean = true, from: Long = 0, before: Long = 0): ActivityState {
    require(key.device == device.id)
    val args = key.params().put("activity", 1).put("control", 1).put("resume", 1)
        .put("from", from).put("before", before).put("since", 0)
    if (prediction) args.put("prediction", 1)
    return ActivityState.parse(get("/session/head", args))
}

/** Activity is anchored on durable message sequences. Older activity pages do
 * not own the live control receipt or the suggestion. */
suspend fun MobileClient.visibleActivity(key: ThreadKey, prediction: Boolean, page: Page, prior: ActivityState): ActivityState {
    val from = page.rows.firstOrNull()?.seq ?: 0L
    val latest = activity(key,prediction,from)
    if (!latest.more) return latest
    val items = latest.items.associateBy { it.optLong("seq") }.toMutableMap()
    var cursor = items.keys.minOrNull() ?: return latest
    if (prior.version == latest.version && prior.items.minOfOrNull { it.optLong("seq") }?.let { it <= from } == true)
        return latest.copy(items = prior.items)
    while (cursor > from) {
        val next = activity(key,false,from,cursor)
        for (entry in next.items) items.putIfAbsent(entry.optLong("seq"),entry)
        val oldest = next.items.minOfOrNull { it.optLong("seq") } ?: break
        if (!next.more || oldest >= cursor) break
        cursor = oldest
    }
    return latest.copy(items=items.toSortedMap().values.toList())
}

data class BoardRows(val working: List<Conversation>, val unread: List<Conversation>, val regular: List<Conversation>) {
    val collapsedLimit get() = 8
    val recent get() = regular.sortedByDescending { it.updated }
    companion object {
        fun group(source: List<Conversation>): BoardRows {
            val rows = source.filterNot { it.archived }.distinctBy { it.key }
            val (work, done) = rows.partition { it.running || it.waiting.isNotBlank() }
            val (unread, regular) = done.partition { it.unread }
            val ordered = work.filter { it.boardId.isEmpty() }.sortedByDescending { it.updated } + work.filter { it.boardId.isNotEmpty() }
            return BoardRows(ordered.sortedByDescending { it.waiting.isNotEmpty() }, unread.sortedByDescending { it.updated }, regular)
        }
    }
}

fun age(timestamp: Long, now: Long): String {
    if (timestamp <= 0) return ""
    val minutes = (now - timestamp) / 60_000
    return when {
        minutes < 1 -> "刚刚"
        minutes < 60 -> "$minutes 分钟前"
        minutes < 1440 -> "${minutes / 60} 小时前"
        else -> "${minutes / 1440} 天前"
    }
}

fun duration(ms: Long): String {
    val sec = ms.coerceAtLeast(0) / 1000
    return buildString {
        if (sec >= 3600) append("${sec / 3600}小时")
        if (sec >= 60) append("${sec / 60 % 60}分")
        append("${sec % 60}秒")
    }
}
