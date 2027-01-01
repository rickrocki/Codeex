package app.codeex.mobile.core

import java.io.File
import java.io.IOException
import java.net.URLDecoder
import java.security.MessageDigest
import kotlinx.coroutines.*
import okio.ByteString.Companion.toByteString

data class RemoteFile(
    val key: ThreadKey,
    val path: String,
    val label: String = "",
    val attachment: String = "",
    val mime: String = "",
    val version: String = "",
    val size: Long = -1L,
    val width: Int = 0,
    val height: Int = 0,
    val inline: String = "",
    val linked: Boolean = false,
    val asSource: Boolean = false,
    val saved: FavoriteAsset? = null,
    val image: Boolean = mime.startsWith("image/") || path.substringBefore('?').substringAfterLast('.')
        .lowercase() in setOf("jpg", "jpeg", "png", "webp", "bmp", "heic", "heif", "gif", "avif", "svg")
) {
    val localImage = if (path.startsWith("dsh-local-image:")) path.substringAfter(':').substringBefore('?')
        .takeIf { it.matches(Regex("[0-9a-fA-F]{16}")) }.orEmpty()
        else attachment.removePrefix("pilot:").takeIf { attachment.startsWith("pilot:") && it.matches(Regex("[0-9a-fA-F]{16}")) }.orEmpty()
    val name = path.takeIf { localImage.isEmpty() }.orEmpty().substringAfterLast('/').substringAfterLast('\\').substringBefore('?').ifEmpty {
        label.ifEmpty { if (image) "Pilot.png" else "Pilot" }
    }.replace(Regex("""[\u0000-\u001f\\/:*?"<>|]"""), "_").trim('.').take(160).ifEmpty { "Pilot" }
    val cacheKey by lazy {
        listOf(key.device, key.session, path, attachment, version, inline,saved?.relativePath.orEmpty())
            .joinToString("\u0000").toByteArray().sha256()
    }
    val identity get() = when {
        attachment.isNotEmpty() -> "attachment/$attachment"
        inline.isNotEmpty() -> "image/$cacheKey"
        else -> path.replace('\\', '/')
    }
    val aspectRatio get() = if (width > 0 && height > 0) width.toFloat() / height else null

    companion object {
        fun fromBlock(key: ThreadKey, data: Json): RemoteFile {
            val ref = data.obj("attachment")
            val id = data.str("attachmentId", fallback = ref.str("attachmentId", "id"))
            val path = data.str("path", "filePath", "url", fallback = ref.str("path"))
            val label = data.str("name", "title", fallback = ref.str("name"))
            val mime = data.str("mediaType", "mimeType", fallback = ref.str("mediaType"))
            val version = data.str("mtimeMs","mtime") + ":" + data.str("size")
            val link = RemoteFile(key, path, label, id, mime, version,
                data.optLong("size",data.optLong("bytes",ref.optLong("bytes",-1L))),
                data.optInt("width",ref.optInt("width")),data.optInt("height",ref.optInt("height")),
                if (id.isEmpty() && path.isEmpty()) data.str("data") else "")
            return if (data.str("type", "kind") == "image") link.copy(image = true) else link
        }

        fun link(key: ThreadKey, raw: String, label: String = ""): RemoteFile {
            if (raw.startsWith("dsh-local-image:")) {
                val values = raw.substringAfter('?',"").split('&').associate { it.substringBefore('=') to it.substringAfter('=') }
                fun dimension(k: String) = values[k]?.toIntOrNull()?.takeIf { it in 1..100000 } ?: 0
                return RemoteFile(key,raw,label,width = dimension("w"),height = dimension("h"),image = true)
            }
            val dest = if (raw.startsWith("https://") || raw.startsWith("http://")) raw else {
                val decoded = runCatching { URLDecoder.decode(raw.replace("+", "%2B"), "UTF-8") }.getOrDefault(raw)
                decoded.removePrefix("sandbox:").removePrefix("file://").replace(Regex("^/([a-zA-Z]:[/\\\\])"), "$1")
            }
            return RemoteFile(key, dest, label)
        }
    }
}

data class FileStatus(val path: String,val status: String,val bytes: Long,val mtime: Long) {
    val revision get() = if (status == "ok" && bytes >= 0 && mtime > 0) "$mtime:$bytes" else ""
    fun unchanged(version: String, length: Long) = revision.isNotBlank() && version == revision && bytes == length
    fun checkAccess() {
        when (status) {
            "missing" -> throw IOException("电脑上已找不到这份文件")
            "denied" -> throw IOException("无法在这条会话访问该文件")
            "ok" -> Unit
            else -> throw IOException("暂时无法读取这份文件")
        }
    }
}

suspend fun MobileClient.inspectFiles(key: ThreadKey, paths: List<String>): Map<String,FileStatus> {
    require(key.device == device.id && key.session.isNotBlank())
    val results = mutableMapOf<String,FileStatus>()
    for (group in paths.filter(String::isNotBlank).distinct().chunked(24)) {
        val data = post("/session/artifacts",key.params().copyWith("paths" to group))
        for (item in data.rows("items")) {
            val path = item.str("path")
            if (path !in group) continue
            results[path] = FileStatus(path,item.str("status"),item.optLong("size",-1L),item.optLong("mtime"))
        }
    }
    return results
}

// In-message images are opaque desktop registry ids. They are never filesystem paths.
suspend fun readRegisteredImage(file: RemoteFile, output: java.io.OutputStream, thumbnail: Boolean,
                                request: suspend (Json) -> Json) {
    require(file.localImage.isNotBlank()) { "图片编号无效" }
    var offset = 0L
    while (true) {
        currentCoroutineContext().ensureActive()
        val args = json("id" to file.localImage, "thumbnail" to true.takeIf { thumbnail },
            "offset" to offset.takeUnless { thumbnail })
        val data = request(args)
        val bytes = data.getString("data").bytes64()
        check(bytes.isNotEmpty() && offset + bytes.size <= 24L * 1024 * 1024) { "图片大小异常" }
        output.write(bytes)
        offset += bytes.size
        if (!data.has("next") || data.isNull("next")) return
        check(!thumbnail && data.optLong("next") == offset) { "图片传输中断，请重试" }
    }
}

fun fileSize(bytes: Long): String = when {
    bytes < 1024 -> "$bytes B"
    bytes < 1024 * 1024 -> "%.1f KB".format(bytes / 1024.0)
    else -> "%.1f MB".format(bytes / 1048576.0)
}

internal suspend fun <T> chunkRequest(request: suspend () -> T): T {
    for (attempt in 0..2) {
        try { return request() }
        catch (e: IOException) {
            if (attempt == 2 || e is HostError && e.status in 400..499 && e.status != 408 && e.status != 429) throw e
            delay(350L shl attempt)
        }
    }
    error("分块传输失败")
}

suspend fun MobileClient.transfer(op: String, vararg fields: Pair<String, Any?>): Json {
    return post("/transfer", json("op" to op, *fields))
}

const val MAX_TRANSFER = 128L * 1024 * 1024

suspend fun MobileClient.upload(
    file: File, name: String, transfer: Boolean, session: String? = null,
    dest: String? = null, journal:UploadJournal?=null, progress: (Long, Long) -> Unit = { _, _ -> }
): Json = withContext(Dispatchers.IO) {
    if(!transfer) return@withContext resumableUpload(file,name,device.id,device.phoneId,session,dest,journal,
        {path,body->post(path,body)},progress)
    val size = file.length()
    require(size <= MAX_TRANSFER) { "单个文件不能超过 128 MB" }
    val opened = transfer("begin", "name" to name, "size" to size)
    val id = opened.getString("id")
    val partSize = opened.getInt("chunkSize")
    require(partSize in 1..(4 * 1024 * 1024))
    val hash = MessageDigest.getInstance("SHA-256")
    var finishing = false
    try {
        var offset = 0L
        file.inputStream().buffered().use { input ->
            while (offset < size) {
                ensureActive()
                val block = ByteArray(minOf(partSize.toLong(), size - offset).toInt())
                var used = 0
                while (used < block.size) {
                    val count = input.read(block, used, block.size - used)
                    if (count < 0) throw IOException("文件内容发生变化")
                    used += count
                }
                hash.update(block)
                val text = block.b64()
                val result = chunkRequest {
                    transfer("write", "id" to id, "offset" to offset, "data" to text)
                }
                offset += used
                check(result.getLong("offset") == offset) { "文件进度不一致" }
                progress(offset, size)
            }
        }
        val sha = hash.digest().toByteString().hex()
        finishing = true
        chunkRequest {
            transfer("finish", "id" to id, "sha256" to sha).getJSONObject("item")
        }
    } catch (e: Exception) {
        if (!finishing) withContext(NonCancellable) {
            withTimeoutOrNull(3500L) {
                runCatching {
                    transfer("remove", "id" to id)
                }
            }
        }
        throw e
    }
}

suspend fun MobileClient.receive(
    item: Json, output: File, progress: (Long, Long) -> Unit = { _, _ -> }
) = withContext(Dispatchers.IO) {
    val id = item.getString("id")
    val size = item.getLong("size")
    require(size in 0..MAX_TRANSFER)
    val hash = MessageDigest.getInstance("SHA-256")
    var offset = 0L
    try {
        output.outputStream().buffered().use { stream ->
            while (offset < size) {
                ensureActive()
                val data = chunkRequest { transfer("read", "id" to id, "offset" to offset) }
                val part = data.getString("data").bytes64()
                offset += part.size
                require(part.isNotEmpty() && offset <= size && offset == data.getLong("offset")) { "文件分块异常" }
                hash.update(part)
                stream.write(part)
                progress(offset, size)
            }
        }
        require(hash.digest().toByteString().hex() == item.getString("sha256")) { "文件校验未通过" }
    } catch (e: Exception) {
        output.delete()
        throw e
    }
}
