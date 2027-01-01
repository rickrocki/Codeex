package app.codeex.mobile.core

data class MessageMatch(val id:String,val snippet:String,val count:Int)

/** Session bodies are searched locally. Never search account tokens, tool output or attachment bytes. */
fun Page.matchText(query: String): MessageMatch? {
    val term=query.trim()
    if(term.isEmpty()) return null
    var matches=0
    var snippet=""
    var id=""
    for (message in rows.asReversed()) {
        if(message.kind.isNotBlank()) continue
        val text=message.text
        val pos=text.indexOf(term,ignoreCase=true)
        if(pos<0) continue
        matches++
        if(snippet.isNotEmpty()) continue
        val left=text.offsetByCodePoints(pos,-minOf(32,text.codePointCount(0,pos)))
        val end=pos+term.length
        val right=text.offsetByCodePoints(end,minOf(48,text.codePointCount(end,text.length)))
        snippet=(if(left>0)"…" else "") + text.substring(left,right).replace(Regex("\\s+")," ") +
            if(right<text.length) "…" else ""
        id=message.id
    }
    return if(matches==0) null else MessageMatch(id,snippet,matches)
}

data class SearchScope(val device:String="",val workspace:String="",val label:String="") {
    fun matches(row:Conversation) = (device.isBlank() || row.key.device==device) &&
        (workspace.isBlank() || row.workspace==workspace)
}
