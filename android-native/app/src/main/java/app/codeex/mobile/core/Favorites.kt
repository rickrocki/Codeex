package app.codeex.mobile.core

import java.io.File
import java.io.InputStream
import java.util.zip.ZipEntry
import java.util.zip.ZipFile
import java.util.zip.ZipOutputStream

data class FavoriteAsset(
    val id: String, val name: String, val mediaType: String, val size: Long, val relativePath: String
) {
    fun saved() = json("id" to id,"name" to name,"mediaType" to mediaType,"size" to size,"relativePath" to relativePath)
    fun resolve(root: File): File {
        require(valid(relativePath))
        val file = File(root,relativePath).canonicalFile
        require(file.path.startsWith(File(root.canonicalFile,"assets").path+File.separator))
        return file
    }
    companion object {
        fun valid(path: String) = path.startsWith("assets/") && '\\' !in path && path.length < 1024 &&
            path.split('/').all { it.isNotEmpty() && it != "." && it != ".." && it.none(Char::isISOControl) }
        fun parse(data: Json): FavoriteAsset {
            val path = data.getString("relativePath")
            val name = data.str("name",fallback=path.substringAfterLast('/'))
            val size = data.getLong("size")
            require(size in 0..MAX_ASSET && valid(path))
            return FavoriteAsset(data.str("id",fallback=path),name,data.str("mediaType"),size,path)
        }
    }
}

data class Favorite(
    val key: ThreadKey, val id: String, val title: String, val text: String, val time: Long, val user: Boolean,
    val messageId: String = id, val note: String = "", val tags: List<String> = emptyList(),
    val kind: String = if (id == messageId) "message" else "text",
    val caption: String = "", val assets: List<FavoriteAsset> = emptyList(), val seq: Long = 0
) {
    val address get() = "${key.storage}/$id"
    val label get() = caption.ifBlank { title.ifBlank { text.lineSequence().firstOrNull().orEmpty().take(64) } }
    fun saved() = json("device" to key.device, "session" to key.session, "id" to id, "title" to title,
        "text" to text, "time" to time, "user" to user, "messageId" to messageId, "note" to note,"tags" to tags,
        "kind" to kind, "caption" to caption, "assets" to assets.map { it.saved() },"seq" to seq)
    fun portable() = json("id" to address.toByteArray().sha256(),"pilotId" to id,"deviceId" to key.device,
        "sessionId" to key.session,"sessionTitle" to title,"messageId" to messageId,"role" to if (user) "user" else "assistant",
        "text" to text,"createdAt" to time,"kind" to kind,"title" to caption,"note" to note,"tags" to tags,
        "format" to if (user) "plain" else "markdown","assets" to assets.map { it.saved() },"seq" to seq)
    fun matches(query: String,filter: String): Boolean {
        if (filter.isNotBlank() && filter != kind && !(filter == "image" && assets.any { it.mediaType.startsWith("image/") })
            && !(filter == "file" && assets.any { !it.mediaType.startsWith("image/") })) return false
        val words = query.trim().split(Regex("\\s+"))
        return words.all { word -> (listOf(title,caption,text,note) + tags + assets.map { it.name }).any { it.contains(word,true) } }
    }
    companion object {
        fun restore(data: Json) = Favorite(ThreadKey(data.str("device"), data.str("session")),
            data.str("id"), data.str("title"), data.str("text"), data.optLong("time"), data.optBoolean("user"),
            data.str("messageId","id"),data.str("note"),data.strings("tags"),data.str("kind",fallback="message"),
            data.str("caption"),data.rows("assets").map(FavoriteAsset::parse),data.optLong("seq"))
        fun portable(data: Json): Favorite {
            val key = ThreadKey(data.getString("deviceId"),data.getString("sessionId"))
            val kind = data.str("kind",fallback="message")
            val message = data.str("messageId","id")
            val id = data.str("pilotId",fallback=if (kind=="message") message else data.getString("id"))
            require(id.isNotBlank() && kind in listOf("message","text","file","image"))
            return Favorite(key,id,data.str("sessionTitle"),data.getString("text"),data.getLong("createdAt"),
                data.str("role") == "user",message,data.str("note"),data.strings("tags"),kind,data.str("title"),
                data.rows("assets").map(FavoriteAsset::parse),data.optLong("seq"))
        }
    }
}

private const val MAX_ASSET = 200L*1024*1024
private const val MAX_MANIFEST = 32L*1024*1024
private const val MAX_ARCHIVE = 1024L*1024*1024

private fun InputStream.copyBounded(target: File, limit: Long) {
    target.outputStream().buffered().use { out ->
        val buffer = ByteArray(65536)
        var total = 0L
        while (true) {
            val count = read(buffer)
            if (count < 0) break
            total += count
            require(total <= limit) { "文件过大" }
            out.write(buffer,0,count)
        }
    }
}

class FavoriteBackup(private val root: File) {
    companion object {
        fun directory(files: File) = File(files,"pilot-native/bookmarks")
    }

    fun remove(asset: FavoriteAsset) {
        val stored = asset.resolve(root)
        stored.delete()
        if (stored.parentFile?.parentFile == File(root.canonicalFile,"assets")) stored.parentFile?.delete()
    }

    /** Legacy files stay owned by the old app, even if its archives refer to the same file twice. */
    fun fromLegacy(legacy: File, original: FavoriteAsset): FavoriteAsset {
        val file = original.resolve(legacy)
        require(file.isFile && file.length() == original.size)
        return cache(file,original.name,original.mediaType)
    }

    fun cache(file: File,name: String,mediaType: String): FavoriteAsset {
        require(file.length() <= MAX_ASSET) { "单个文件不能超过 200 MiB" }
        val id = newId()
        val safe = RemoteFile(ThreadKey("",""),name).name
        val asset = FavoriteAsset(id,safe,mediaType,file.length(),"assets/$id/$safe")
        val dest = asset.resolve(root)
        dest.parentFile?.mkdirs()
        try {
            file.inputStream().use { it.copyBounded(dest,MAX_ASSET) }
            check(asset.size == dest.length())
            return asset
        } catch (e: Exception) { remove(asset); throw e }
    }

    fun write(file: File, items: List<Favorite>) {
        val data = json("format" to "dsh-bookmarks","version" to 1,"entries" to items.map { it.portable() })
        val manifest = data.toString().toByteArray()
        require(manifest.size <= MAX_MANIFEST)
        var total = 0L
        ZipOutputStream(file.outputStream().buffered()).use { archive ->
            archive.putNextEntry(ZipEntry("bookmarks.json"))
            archive.write(manifest)
            archive.closeEntry()
            for (asset in items.flatMap { it.assets }.distinctBy { it.relativePath }) {
                val target = asset.resolve(root)
                total += asset.size
                require(total <= MAX_ARCHIVE && target.isFile && target.length()==asset.size) { "收藏附件缺失或大小已改变" }
                archive.putNextEntry(ZipEntry(asset.relativePath))
                target.inputStream().use { input -> check(input.copyTo(archive)==asset.size) }
                archive.closeEntry()
            }
        }
    }

    fun read(stream: InputStream,existing: Set<String> = emptySet()): List<Favorite> {
        root.mkdirs()
        val file = File.createTempFile("restore-",".zip",root)
        val manifest = File.createTempFile("index-",".json",root)
        val restored = mutableMapOf<String,FavoriteAsset>()
        try {
            stream.copyBounded(file,MAX_ARCHIVE)
            return ZipFile(file).use { archive ->
                val index = archive.getEntry("bookmarks.json") ?: error("收藏备份缺少索引")
                archive.getInputStream(index).use { it.copyBounded(manifest,MAX_MANIFEST) }
                val data = Json(manifest.readText())
                require(data.str("format") == "dsh-bookmarks" && data.getInt("version")==1 &&
                    data.optJSONArray("entries")!=null) { "不是 Pilot 收藏备份" }
                val records = data.rows("entries")
                require(records.size == data.getJSONArray("entries").length())
                val rows = records.map(Favorite::portable).distinctBy { it.address }
                    .filterNot { it.address in existing }
                var size = 0L
                rows.map { row ->
                    val assets = row.assets.map { asset ->
                        restored[asset.relativePath]?.let { require(it.size == asset.size) }
                        restored.getOrPut(asset.relativePath) {
                            val entry = archive.getEntry(asset.relativePath) ?: error("收藏附件缺失")
                            size += entry.size
                            require(size <= MAX_ARCHIVE && entry.size==asset.size && !entry.isDirectory)
                            val part = File.createTempFile("asset-",".tmp",root)
                            try {
                                archive.getInputStream(entry).use { it.copyBounded(part,asset.size) }
                                require(part.length()==asset.size)
                                cache(part,asset.name,asset.mediaType)
                            } finally { part.delete() }
                        }
                    }
                    row.copy(assets=assets)
                }
            }
        } catch (e: Exception) {
            restored.values.forEach(::remove)
            throw e
        } finally { file.delete();manifest.delete() }
    }
}
