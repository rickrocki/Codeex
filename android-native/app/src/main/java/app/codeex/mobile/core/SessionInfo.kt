package app.codeex.mobile.core

data class AccessOption(val value: String,val label: String)

data class SessionInfo(
    val permission: String, val allowed: List<AccessOption>, val team: Boolean?,
    val plan: Boolean?,val context: Json, val usage: Json,val stats: Json
) {
    companion object {
        val defaults = listOf("read-only","workspace-write","danger-full-access").map { AccessOption(it,"") }

        fun parse(data: Json): SessionInfo {
            val projection = data.obj("projections")
            val policy = projection.obj("permissions")
            val current = policy.str("currentValue")
            val choices = policy.rows("options").map { AccessOption(it.str("value","id"),it.str("name","label")) }
                .filter { it.value.isNotBlank() }.distinctBy { it.value }
            return SessionInfo(current,
                when {
                    current.isBlank() -> emptyList()
                    policy.has("options") -> choices
                    else -> defaults
                },
                projection.obj("agentTeam").opt("enabled") as? Boolean ?: projection.opt("agentTeam") as? Boolean,
                projection.obj("planMode").opt("active") as? Boolean,
                projection.obj("contextBreakdown"),projection.obj("tokenUsage"),projection.obj("sessionStats"))
        }
    }
}

suspend fun MobileClient.sessionInfo(key: ThreadKey): SessionInfo {
    require(key.device == device.id)
    return SessionInfo.parse(get("/session/stats",key.params()))
}
