package app.codeex.mobile.core

enum class TaskEvent(val setting: String, val legacy: String) {
    Completed("complete","completed"), Failed("failure","failed"), Pending("attention","pending")
}

// Per-conversation overrides take precedence over workspace and global preferences.
// Keep legacy ids readable. New overrides include the host identity.
class TaskRules(val values: Json = Json()) {
    fun override(event: TaskEvent, group: String, owner: String, id: String): Boolean? {
        if (id.isBlank()) return null
        val map = values.obj(group)
        val row = if (map.has("$owner/$id")) map.obj("$owner/$id") else map.obj(id)
        return row.opt(event.legacy) as? Boolean
    }

    fun enabled(event: TaskEvent, key: ThreadKey, workspace: String, global: Boolean): Boolean =
        override(event,"sessions",key.device,key.session)
            ?: override(event,"workspaces",key.device,workspace) ?: global

    fun changed(event: TaskEvent, group: String, owner: String, id: String, value: Boolean?): TaskRules {
        val next = Json(values.toString())
        val map = next.obj(group)
        val key = "$owner/$id"
        val row = if (map.has(key)) map.obj(key) else Json(map.obj(id).toString())
        if (value == null) row.remove(event.legacy) else row.put(event.legacy,value)
        if (row.length() == 0 && !map.has(id)) map.remove(key) else map.put(key,row)
        next.put(group,map)
        return TaskRules(next)
    }

    companion object {
        fun parse(text: String?) = TaskRules(runCatching { Json(text ?: "{}") }.getOrDefault(Json()))
    }
}

data class TaskSignal(val event: TaskEvent, val stamp: String, val text: String)

fun taskSignal(before: Json?, row: Json): TaskSignal? {
    val pending = row.str("pendingInteraction")
    if (pending.isNotBlank()) {
        val rpc = row.obj("pendingCard").str("rpcId")
        if (before?.str("pendingInteraction") == pending) {
            val old = before.obj("pendingCard").str("rpcId")
            if (old.isEmpty() || rpc.isEmpty() || old == rpc) return null
        }
        return TaskSignal(TaskEvent.Pending,"pending/$pending/$rpc",when (pending) {
            "question" -> "等你回答"
            "plan-review" -> "计划待审"
            "approval" -> "等你审批"
            else -> "需要你处理"
        })
    }
    val turn = row.obj("lastTurn")
    val end = turn.optLong("endedAt")
    if (end > 0 && turn.optLong("readAt") >= end) return null
    val status = turn.str("status")
    if (status in listOf("cancelled","canceled","interrupted","stopped","incomplete")) return null
    // A history read can add lastTurn to an idle row. Only the host knows
    // whether that turn is unread for this device, including after a restart.
    val error = row.optJSONObject("lastTurnError") != null
    if (row.opt("completed") == false && !error) return null
    val failed = error || status == "failed"
    val previous = before?.optJSONObject("lastTurn")
    val advanced = previous != null && previous.optLong("endedAt") > 0 && (end > previous.optLong("endedAt") ||
        (end == previous.optLong("endedAt") && turn.optLong("turn") > previous.optLong("turn")))
    val stopped = before?.optBoolean("running") == true && !row.optBoolean("running")
    val unread = row.optBoolean("completed") && before?.optBoolean("completed") != true
    val changedFailure = error && before?.optJSONObject("lastTurnError") == null
    if (!unread && !stopped && !advanced && !changedFailure) return null
    if (row.optBoolean("running") && !advanced) return null
    val event = if (failed) TaskEvent.Failed else TaskEvent.Completed
    return TaskSignal(event,"${event.setting}/${turn.optLong("turn")}/$end",if (failed) "任务失败" else "任务完成")
}
