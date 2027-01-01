package app.codeex.mobile.core

data class DirectoryEntry(val file: RemoteFile, val folder:Boolean, val hidden:Boolean, val modified:Long) {
    val name get()=file.label.ifBlank { file.name }
    val reference get()=DraftToken.file(json("path" to file.path,"kind" to if(folder) "directory" else "file"))?.value
    companion object {
        fun from(key:ThreadKey,row:Json):DirectoryEntry? {
            val path=row.str("path")
            val label=row.str("name")
            if(path.isBlank() || label.isBlank()) return null
            val link=RemoteFile(key,path,label,version=row.str("modified"),size=row.optLong("size",-1))
            return DirectoryEntry(link,row.str("kind")=="folder",row.optBoolean("hidden") || label.startsWith('.'),row.optLong("modified"))
        }
    }
}

data class WorkspaceFolder(val key:ThreadKey,val path:String,val entries:List<DirectoryEntry>,val truncated:Boolean=false) {
    fun visible(query:String="",hidden:Boolean=false,modifiedFirst:Boolean=false):List<DirectoryEntry> {
        val rows=entries.filter { (hidden || !it.hidden) && it.name.contains(query.trim(),true) }
        val group=compareByDescending<DirectoryEntry> { it.folder }
        val sorted=if (modifiedFirst) group.thenByDescending { it.modified } else group
        return rows.sortedWith(sorted.thenBy(String.CASE_INSENSITIVE_ORDER) { it.name })
    }
    fun child(name:String):String {
        val segment=name.trim()
        require(validName(segment)) { "请输入文件名，不要包含路径" }
        val separator=if ('\\' in path) "\\" else "/"
        return path.trimEnd('/','\\')+separator+segment
    }
    companion object {
        fun validName(value:String)=value.isNotBlank() && value !in listOf(".","..") &&
            value.none { it.isISOControl() || it=='/' || it=='\\' || it==':' } && value.toByteArray().size<=255

        fun references(entries:List<DirectoryEntry>,owner:String):String {
            require(entries.all { it.file.key.device==owner })
            return entries.map { requireNotNull(it.reference) { "无法引用这个路径" } }.distinct().joinToString("\n")
        }
    }
}

suspend fun MobileClient.folder(key:ThreadKey,path:String):WorkspaceFolder {
    require(key.device==device.id && path.isNotBlank())
    val data=get("/directory/listing",key.params().put("path",path)).getJSONObject("listing")
    return WorkspaceFolder(key,data.str("path",fallback=path),data.rows("entries").mapNotNull {DirectoryEntry.from(key,it)}
        .distinctBy {it.file.path},data.optBoolean("truncated"))
}

enum class FileAction { Create, Folder, Rename, Delete }

fun suggestedAnswerName(body:String,markdown:Boolean):String {
    val title=body.lineSequence().map {it.trim()}.firstOrNull { it.isNotBlank() }.orEmpty()
        .replaceFirst(Regex("^#{1,6}\\s+"),"")
        .filterNot { it in "*_\u0060~[]" }
        .replace(Regex("""[\\/:*?"<>|\u0000-\u001f]""")," ")
        .replace(Regex("\\s+")," ").trim()
        .take(40).trimEnd {it.isWhitespace() || it=='.' || it.isHighSurrogate()}.ifBlank {"answer"}
    return title+if(markdown) ".md" else ".txt"
}

data class AnswerFile(val thread:ThreadKey,val message:Message)

suspend fun MobileClient.changeFile(current:WorkspaceFolder,action:FileAction,name:String="",item:DirectoryEntry?=null,
                                    content:String=""):Json {
    require(current.key.device==device.id)
    val args=current.key.params()
    val route=when (action) {
        FileAction.Create -> {
            require(content.toByteArray().size<=256*1024) {"正文超过了 256 KB"}
            args.put("path",current.child(name)).put("content",content)
            "/file/create"
        }
        FileAction.Folder -> {
            require(WorkspaceFolder.validName(name.trim()))
            args.put("path",current.path).put("name",name.trim())
            "/directory/create"
        }
        FileAction.Rename,FileAction.Delete -> {
            require(item!=null && !item.folder && item in current.entries)
            args.put("path",item.file.path)
            if(action==FileAction.Rename) {
                require(WorkspaceFolder.validName(name.trim()))
                args.put("name",name.trim())
                "/file/rename"
            } else "/file/delete"
        }
    }
    return post(route,args)
}

suspend fun MobileClient.saveBody(key:ThreadKey,path:String,body:String,markdown:Boolean,overwrite:Boolean=false):Json {
    require(key.device==device.id && key.session.isNotBlank())
    require(path.isNotBlank() && path.none { it.isISOControl() }) {"需要文件名"}
    require(body.toByteArray().size<=256*1024) {"正文超过了 256 KB"}
    val args=key.params().copyWith("path" to path.trim(),"content" to body,"format" to if(markdown) "markdown" else "text")
    if(overwrite) args.put("overwrite",true)
    return post("/session/write-body",args)
}
