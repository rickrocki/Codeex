package app.codeex.mobile.notify

import app.codeex.mobile.core.*

data class LiveSession(
    val title: String, val running: Boolean, val pending: String?,
    val completed: Boolean, val lastStatus: String?, val lastTurnEndedAt: Long, val lastTurn: String?
) {
    companion object {
        fun from(row: Json): LiveSession {
            val end = row.obj("lastTurn")
            return LiveSession(row.str("title"),row.optBoolean("running"),row.str("pendingInteraction").ifBlank { null },
                row.optBoolean("completed"),end.str("status").ifBlank { null },end.optLong("endedAt"),
                end.str("turn").ifBlank { null })
        }
    }
}
