package app.codeex.mobile.core

import java.io.File
import java.io.IOException
import java.util.zip.ZipFile
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.withContext

data class Artifact(val file: RemoteFile, val turn: Int, val declared: Boolean = true) {
    val group: String get() = when (file.name.substringAfterLast('.', "").lowercase()) {
        "doc","docx","pdf","pptx","ppt","txt","md","rtf","odt" -> "doc"
        "csv","xlsx","xls","xlsm","tsv","ods" -> "sheet"
        "mp4","mkv","mov","m4v","aac","webm","mp3","wav","flac","ogg","opus","m4a" -> "media"
        "html","htm" -> "web"
        else -> if (file.image) "image" else "other"
    }
    val eligible get() = file.attachment.isEmpty() && file.localImage.isEmpty() && file.saved == null &&
        file.inline.isEmpty() && file.path.isNotBlank() && !file.path.contains("://") &&
        !file.path.startsWith("data:",true) && !file.path.startsWith("dsh-",true)
}

fun uniqueArtifacts(rows: List<Artifact>): List<Artifact> {
    val newest = linkedMapOf<String,Artifact>()
    for (row in rows) if (row.eligible) {
        newest.remove(row.file.identity)
        newest[row.file.identity] = row
    }
    return newest.values.toList().asReversed()
}

class ArchiveChanged : IOException("打包时文件发生变化，请刷新清单")

/** Let the desktop authorize each path again. A file may disappear between the list and the stream. */
suspend fun MobileClient.archive(
    key: ThreadKey, selection: List<Artifact>, directory: File, folder: (Int) -> String,
    progress: (Long) -> Unit = {}
): File = withContext(Dispatchers.IO) {
    require(device.id == key.device && key.session.isNotBlank() &&
        selection.all { it.file.key == key && it.eligible })
    val picked = selection.distinctBy { it.file.identity }
    require(picked.size in 1..200)
    val paths = picked.map { it.file.path }
    val permissions = inspectFiles(key,paths)
    if (paths.any { permissions[it]?.status != "ok" }) throw ArchiveChanged()
    val folders = Json()
    for (row in picked) folders.put(row.file.path,folder(row.turn))
    val request = key.params().copyWith("paths" to paths,"folders" to folders)
    directory.mkdirs()
    val part = File.createTempFile("Pilot-", ".part",directory)
    val ready = File(directory,part.nameWithoutExtension + ".zip")
    try {
        part.outputStream().buffered().use { output -> download("/session/archive",request,output,progress) }
        ensureActive()
        ZipFile(part).use { zip ->
            if (zip.size() != paths.size) throw ArchiveChanged()
            // A completed chunk stream and central directory must agree on all the requested entries.
            val entries = zip.entries()
            while (entries.hasMoreElements()) {
                val entry = entries.nextElement()
                if (entry.isDirectory || entry.name.startsWith('/') || entry.name.contains('\\') ||
                    entry.name.split('/').any { it == ".." || it == "." }) throw ArchiveChanged()
            }
        }
        ensureActive()
        if (!part.renameTo(ready)) throw IOException("无法保存压缩文件")
        ready
    } finally {
        part.delete()
    }
}
