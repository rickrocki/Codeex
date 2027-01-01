package app.codeex.mobile.core

/** Identity of the prompt seen in the notification. Selection is always checked against a fresh monitor. */
data class NotificationAction(val key:ThreadKey,val rpc:String,val prompt:String,val kind:String,val choice:String="") {
    val approval get()=kind=="allow" || kind=="deny"
    val endpoint get()=if(approval) "/approval/respond" else "/question/respond"

    fun request(row:Json,reply:String=""):Json? {
        if(row.str("sessionId")!=key.session || this !in choices(key,row)) return null
        val args=key.params().put("rpcId",rpc)
        if(approval) return args.put("approvalId",prompt).put("outcome",if(kind=="allow") "allowed-once" else "rejected")
        val custom=if(kind=="reply") reply.trim().takeIf {it.isNotEmpty() && it.length<=4000 &&
            it!=SKIP_MARKER}?:return null else ""
        val selected=if(kind=="choice") listOf(choice) else emptyList()
        val answer=json("id" to prompt,"selected" to selected,"custom" to custom)
        return args.put("answer",json("answers" to listOf(answer)))
    }

    companion object {
        fun choices(key:ThreadKey,row:Json):List<NotificationAction> {
            if(row.str("sessionId")!=key.session || key.session.isBlank() || key.device.isBlank()) return emptyList()
            val card=row.optJSONObject("pendingCard")?:return emptyList()
            if(card.str("sessionId",fallback=key.session)!=key.session) return emptyList()
            val rpc=card.str("rpcId").takeIf {it.isNotBlank() && it.length<=300}?:return emptyList()
            val pending=row.str("pendingInteraction")
            if(pending=="approval" && card.str("type")=="approval/requested") {
                val id=card.str("approvalId").takeIf {it.isNotBlank()}?:return emptyList()
                // Long commands and empty cards need the full conversation for an informed decision.
                val description=approvalText(card)
                if(description.length !in 1..480) return emptyList()
                return listOf("deny","allow").map {NotificationAction(key,rpc,id,it)}
            }
            if(pending!="question" || card.str("type")!="question/requested") return emptyList()
            val question=card.rows("questions").singleOrNull() ?: return emptyList()
            if(question.optBoolean("multiSelect") || question.has("intent") || question.has("detail") ||
                question.str("question").length !in 1..480) return emptyList()
            val id=question.str("id").takeIf {it.isNotBlank()}?:return emptyList()
            val labels=question.rows("options").map {it.str("label","name")}.distinct()
            val items=if(labels.size<=2) labels.filter {it.length in 1..36}
                .map {NotificationAction(key,rpc,id,"choice",it)} else emptyList()
            return items+NotificationAction(key,rpc,id,"reply")
        }

        fun approvalText(card:Json)=listOf(card.str("title","toolName"),card.str("reason","message","description"),
            card.str("fact"),card.str("command")).filter {it.isNotBlank()}.distinct().joinToString("\n")
    }
}

suspend fun MobileClient.respondToNotification(action:NotificationAction,reply:String=""):Boolean {
    require(device.id==action.key.device)
    val snapshot=get("/monitor")
    if(snapshot.optBoolean("stale") || snapshot.optBoolean("degraded")) return false
    val row=snapshot.rows("items").singleOrNull {it.str("sessionId")==action.key.session}?:return false
    val args=action.request(row,reply)?:return false
    return post(action.endpoint,args).optBoolean("accepted",true)
}
