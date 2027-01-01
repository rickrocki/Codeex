package app.codeex.mobile.core

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

data class GitFile(val path: String, val original: String, val group: String, val kind: String,
                   val additions: Int, val deletions: Int, val binary: Boolean) {
    val staged get() = group=="staged"
    val changes get() = "+$additions  -$deletions"
    val label get() = if (original.isBlank()) path else "$original → $path"
    companion object {
        fun parse(data: Json,group: String) = GitFile(data.getString("path"),data.str("oldPath"),group,
            data.str("status"),data.optInt("additions"),data.optInt("deletions"),data.optBoolean("binary"))
    }
}

data class GitLine(val kind: String, val text: String, val original: Int = 0, val current: Int = 0) {
    val prefix get() = when(kind) { "add" -> "+"; "del" -> "-"; else -> " " }
}

data class GitDiff(val lines: List<GitLine>, val binary: Boolean, val truncated: Boolean) {
    companion object {
        fun parse(data:Json) = GitDiff(buildList {
            for (hunk in data.rows("hunks")) {
                add(GitLine("header",hunk.str("header")))
                for (line in hunk.rows("lines")) add(GitLine(line.str("kind"),line.getString("text"),
                    line.optInt("oldLine"),line.optInt("newLine")))
            }
        }, data.optBoolean("binary"), data.optBoolean("truncated"))
    }
}

/** Every request names the exact workspace and repository that the user selected. */
class GitRepository(private val api: MobileClient,val workspace: String,val root: String="") {
    private fun args()=json("workspaceId" to workspace).apply { if (root.isNotEmpty()) put("repo",root) }
    suspend fun info()=api.get("/git/repo",args())
    suspend fun overview(fresh: Boolean)=api.get("/git/overview",args().put("fresh",if(fresh) 1 else 0))
    suspend fun changes(): List<GitFile> {
        val response=api.get("/git/status",args())
        return listOf("conflicted","staged","unstaged","untracked").flatMap { group ->
            response.rows(group).map { GitFile.parse(it,group) }
        }
    }
    suspend fun log(skip: Int)=api.get("/git/log",args().put("limit",40).put("skip",skip))
    suspend fun show(hash: String)=api.get("/git/show",args().put("hash",hash)).getJSONObject("commit")
    suspend fun branches()=api.get("/git/branches",args())
    suspend fun diff(file: GitFile, hash: String = ""): GitDiff = withContext(Dispatchers.Default) {
        val query=args().put("path",file.path).put("staged",if (file.staged) 1 else 0)
        if (hash.isNotEmpty()) query.put("commit",hash)
        GitDiff.parse(api.get("/git/diff",query))
    }
    suspend fun stage(items: List<GitFile>,add: Boolean) {
        require(items.isNotEmpty() && items.all { it.staged != add && it.group !in listOf("conflicted","history") })
        val paths=items.map { it.path }.distinct()
        api.post(if (add) "/git/stage" else "/git/unstage",args().copyWith("paths" to paths))
    }
    suspend fun compose(provider:String,model:String) =
        api.post("/git/commit-message",args().put("provider",provider).put("model",model)).getString("message")
    suspend fun commit(message:String): String {
        require(message.isNotBlank() && message.length <= 8000)
        return api.post("/git/commit",args().put("message",message.trim())).getString("hash")
    }
    suspend fun checkout(branch:String,create:Boolean) {
        require(branch.isNotBlank() && !branch.startsWith('-'))
        api.post("/git/checkout",args().put("branch",branch).put("create",create))
    }
    suspend fun push() { api.post("/git/push",args()) }
}
