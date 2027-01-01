package app.codeex.mobile.core

import kotlinx.coroutines.*

data class Candidate(val label: String, val value: String, val detail: String, val type: String)

data class DraftToken(val draft: String, val source: String, val start: Int, val end: Int) {
    val slash get() = source[start] == '/'
    val query get() = source.substring(start+1,end).removePrefix("\"")
    fun apply(value: String): Pair<String,Int> {
        val suffix = source.substring(end)
        val text = source.substring(0,start) + value + if (suffix.startsWith(' ') || value.isEmpty()) "" else " "
        return text + suffix to text.length
    }

    companion object {
        private val mention = Regex("""(?:^|[\s(（，。])(@(?:[^\s"@\[]*|"[^"\n]*))$""")
        private val command = Regex("""(?:^|\n)(/[^\s/]*)$""")
        fun active(draft: String, text: String, caret: Int): DraftToken? {
            if (caret !in 1..text.length) return null
            val input = text.substring(0,caret)
            if ('@' !in input && '/' !in input) return null
            val match = command.find(input) ?: mention.find(input) ?: return null
            val begin = match.groups[1]?.range?.first ?: return null
            return if (caret-begin <= 256) DraftToken(draft,text,begin,caret) else null
        }

        fun file(row: Json): Candidate? {
            val path = row.str("path")
            if (path.isBlank() || path.any { it == '"' || it == '\n' || it == '\r' }) return null
            val folder = row.str("kind") == "directory"
            val address = if (folder && !path.endsWith('/')) "$path/" else path
            val token = if (address.any(Char::isWhitespace)) "@\"$address\"" else "@$address"
            return Candidate(path.trimEnd('/','\\').substringAfterLast('/').substringAfterLast('\\'),token,
                path,if (folder) "folder" else "file")
        }
        fun session(row: Json): Candidate? {
            val mention = row.str("mention")
            if (mention.isBlank() || row.str("sessionId").isEmpty()) return null
            return Candidate(row.str("label","sessionId"),mention,row.str("cwd"),"session")
        }
    }
}

data class Suggestions(val choices: List<Candidate> = emptyList(), val unavailable: Boolean = false)

suspend fun MobileClient.suggestions(key: ThreadKey?, token: DraftToken): Suggestions = supervisorScope {
    require(key == null || key.device == device.id)
    if (token.slash) {
        val commands = get("/commands", key?.params() ?: Json()).rows("items").mapNotNull { row ->
            val name = row.str("name").removePrefix("/")
            if (name.isEmpty() || !name.contains(token.query,true) && !row.str("description").contains(token.query,true)) null
            else Candidate("/$name","/$name",row.str("description",fallback = row.obj("input").str("hint")),"command")
        }
        return@supervisorScope Suggestions(commands)
    }
    if (key == null) return@supervisorScope Suggestions(unavailable=true)
    suspend fun collect(path: String, parse: (Json) -> Candidate?): List<Candidate>? = try {
        get(path,key.params().put("query",token.query)).rows("items").mapNotNull(parse)
    } catch (e: CancellationException) { throw e }
    catch (_: Exception) { null }
    val files = async { collect("/file-references",DraftToken::file) }
    val chats = async { collect("/session-references",DraftToken::session) }
    val f = files.await()
    val c = chats.await()
    Suggestions((f.orEmpty()+c.orEmpty()).distinctBy { it.value },f == null && c == null)
}
