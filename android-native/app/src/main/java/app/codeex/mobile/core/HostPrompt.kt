package app.codeex.mobile.core

// Host protocol value, independent of the language used for the button.
const val SKIP_MARKER = "（跳过）"
fun skippedAnswer(id:String) = json("id" to id,"selected" to emptyList<String>(),
    "custom" to SKIP_MARKER,"skipConfirmed" to true)

data class HostPrompt(val row:Json,val language:String) {
    val id=row.str("id")
    val options=row.rows("options").filter {it.str("label","name").isNotBlank()}
    val labels=options.map {it.str("label","name")}
    private val intent=row.obj("intent")
    private val display=intent.obj("display")
    private fun text(field:String):String {
        val translations=display.obj(field)
        val locale=language.replace('_','-')
        val choices=listOf(locale,locale.substringBefore('-'),if(locale.startsWith("zh")) "zh-Hans" else "en")
        return choices.firstNotNullOfOrNull {translations.str(it).takeIf(String::isNotBlank)}
            ?:row.str(field,if(field=="question") "title" else field)
    }
    val title=text("question")
    val detail=text("detail")
    val subject=intent.obj("subject")
    val plan=intent.str("kind")=="plan-review"
    val access=intent.str("kind")=="approval"
    private fun label(name:String)=intent.str(name).takeIf {it.isNotEmpty() && it in labels}
    val approve=label("approve")
    val reject=if(plan) labels.firstOrNull {it!=approve} else label("reject")
    val direct=(plan || access) && approve!=null && (plan || reject!=null)
    val alternatives=if(access && direct) labels.filter {it!=approve && it!=reject} else emptyList()

    fun select(label:String):Json {
        require(label in labels)
        return json("id" to id,"selected" to listOf(label))
    }
}

fun Json.isToolRequest():Boolean = str("approvalId").isNotBlank() && rows("questions").isEmpty()

fun Json.acceptsResponse(key:ThreadKey,body:Json):Boolean {
    if(str("rpcId").isBlank() || str("sessionId",fallback=key.session)!=key.session) return false
    if(isToolRequest()) return body.str("approvalId")==str("approvalId") &&
        body.str("outcome") in setOf("allowed-once","rejected")
    val questions=rows("questions")
    val answers=body.obj("answer").rows("answers")
    if(questions.isEmpty() || questions.size!=answers.size || answers.map {it.str("id")}.distinct().size!=questions.size) return false
    return questions.all {q->
        val answer=answers.singleOrNull {it.str("id")==q.str("id")} ?: return@all false
        val labels=q.rows("options").map {it.str("label","name")}
        val selected=answer.strings("selected")
        val custom=answer.str("custom").trim()
        if (answer.optJSONArray("selected")?.length() != selected.size) return@all false
        val skip=answer.opt("skipConfirmed") == true
        val multiple=!key.codex && q.optBoolean("multiSelect",q.optBoolean("multiple"))
        val intent=q.obj("intent").str("kind")
        when {
            q.str("id").isBlank() || selected.distinct()!=selected || selected.any {it !in labels || it.isBlank()}->false
            intent=="approval" || intent=="plan-review" -> selected.size==1 && custom.isEmpty() && !skip
            selected.isNotEmpty() -> !skip && custom!=SKIP_MARKER && (multiple || selected.size==1 && custom.isEmpty())
            else -> custom.isNotEmpty() && (!key.codex || custom.length<=16000) && (custom==SKIP_MARKER)==skip
        }
    }
}
