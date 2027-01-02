package app.codeex.mobile.core

import org.json.JSONArray
import java.util.Locale

internal data class BoardJob(
    val id: String, val device: String, val workspace: String, val title: String, val started: Long,
    val session: String = "", val sentAt: Long = 0, val seen: Boolean = false
) {
    val key get() = ThreadKey(device,session.ifBlank { id })
    fun row() = Conversation(key,title,workspace,"",started,true,null,"",startedAt=started,
        boardId=id,submitting=session.isBlank())
    fun update(row: Conversation?, now: Long): BoardJob? = when {
        row != null && (row.archived || row.waiting.isNotBlank() || row.unread || row.failure.isNotBlank() ||
            !row.running && row.endedAt >= started) -> null
        row?.running == true -> if (seen) this else copy(seen=true)
        seen || sentAt > 0 && now - sentAt >= 15000L -> null
        else -> this
    }
}

internal fun boardSessions(rows: List<Conversation>, jobs: List<BoardJob>): List<Conversation> {
    val normal = rows.filterNot { it.archived }.distinctBy { it.key }.sortedByDescending { it.updated }
    if (jobs.isEmpty()) return normal
    val available = normal.associateByTo(linkedMapOf()) { it.key }
    val arrivals = mutableListOf<Conversation>()
    for (job in jobs) {
        val row = available[job.key]
        if (row != null && (row.waiting.isNotEmpty() || row.unread || row.failure.isNotEmpty())) continue
        if (row?.running == true) arrivals += row.copy(boardId=job.id)
        else if (!job.seen) arrivals += job.row() else continue
        available.remove(job.key)
    }
    return available.values + arrivals
}

internal fun boardDetail(row: Conversation, hostName: String, folder: String): String {
    val host = hostName.removePrefix("Codex · ").removePrefix("DSH · ").removePrefix("DeepSeek · ")
    val engine = if (row.key.codex || isCodexWorkspace(row.workspace)) "Codex" else "DSH"
    val context = when {
        row.waiting.isNotEmpty() -> row.pending?.rows("questions")?.firstOrNull()?.str("question").orEmpty()
        row.running -> row.progress.trim()
        else -> ""
    }
    return listOf(engine,host,folder,context).filter(String::isNotBlank).joinToString(" · ")
}

internal fun timeMillis(value: Long) = if (value in 1..99_999_999_999L) value * 1000 else value

/** The same running turn has one start time in the board, chat and gesture preview.
 * Never use last activity or list refresh time as the start of an already observed turn. */
internal class TurnClocks {
    private data class Clock(val at: Long, val confirmed: Boolean, val chat: Boolean)
    private val active = object : LinkedHashMap<ThreadKey,Clock>(256,.75f,true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<ThreadKey,Clock>?) = size > 256
    }

    fun observe(row: Conversation, now: Long, stream: Long = 0, chat: Long = 0): Long {
        val key = row.key
        if (!row.running) {
            if (row.waiting.isEmpty()) active.remove(key)
            return 0
        }
        val end = timeMillis(row.endedAt).takeIf { it in 1..now } ?: 0L
        fun valid(time: Long) = timeMillis(time).takeIf { it > end && it <= now }
        val old = active[key]?.takeIf { it.at > end && it.at <= now }
        val confirmed = valid(chat)?.takeIf { now-it <= 86_400_000 } ?: old?.takeIf { it.chat }?.at
        val reported = valid(row.startedAt) ?: valid(row.turnStartedAt)
        val source = confirmed ?: reported ?: old?.takeIf { it.confirmed }?.at ?: valid(stream)
        val next = Clock(source ?: old?.at ?: now,source != null,confirmed != null)
        active[key] = next
        return next.at
    }
    fun clear(host: String) { active.keys.removeAll { it.device==host } }
}

internal fun turnTime(start: Long, now: Long): String {
    val seconds = (now-start).coerceAtLeast(0)/1000
    return if (seconds < 3600) String.format(Locale.ROOT,"%02d:%02d",seconds/60,seconds%60)
        else String.format(Locale.ROOT,"%d:%02d:%02d",seconds/3600,seconds/60%60,seconds%60)
}

internal val Workspace.recentKey get() = if (id.isNotEmpty()) "id:$id" else "path:"+path.trim().trimEnd('/','\\')

/** Successful sends rank by tap order, independent of network response order and system time. */
internal class WorkspaceHistory(saved: String) {
    private val ranks = linkedMapOf<String,Long>()
    private val initial: String?
    init {
        val list = runCatching { JSONArray(saved) }.getOrNull() ?: JSONArray()
        for (i in 0 until minOf(list.length(),128)) (list.opt(i) as? String)?.let { ranks.putIfAbsent(it,128L-i) }
        initial = ranks.keys.firstOrNull()
    }
    fun record(key: String, order: Long): Boolean {
        if (key.isBlank() || (ranks[key] ?: 0) >= order) return false
        ranks[key] = order
        if (ranks.size > 128) ranks.remove(ranks.minBy { it.value }.key)
        return true
    }
    private fun default(rows: List<Workspace>) = rows.find { it.id == "aihub-local-codex" } ?:
        rows.find { it.title in listOf("默认工作区","Default workspace") || it.id == "default" }
    fun ordered(rows: List<Workspace>): List<Workspace> {
        val pinned = default(rows)
        return rows.sortedByDescending { if (it == pinned) Long.MAX_VALUE else ranks[it.recentKey] ?: 0 }
    }
    fun forService(rows: List<Workspace>, codex: Boolean, saved: String): Workspace? {
        val matches = rows.filter { it.codex == codex }
        return matches.find { it.id == saved }
            ?: matches.filter { it.recentKey in ranks }.maxByOrNull { ranks.getValue(it.recentKey) }
            ?: default(matches) ?: matches.firstOrNull()
    }
    fun restore(rows: List<Workspace>, fallback: String): String {
        if (initial != null) return (rows.find { it.recentKey == initial } ?: default(rows))?.id
            ?: fallback.takeIf { id -> rows.any { it.id==id } } ?: rows.firstOrNull()?.id.orEmpty()
        return fallback.takeIf { id -> rows.any { it.id==id } } ?: default(rows)?.id ?: rows.firstOrNull()?.id.orEmpty()
    }
    fun encoded(): String = JSONArray(ranks.entries.sortedByDescending { it.value }.map { it.key }).toString()
}
