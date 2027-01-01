package app.codeex.mobile.files

import app.codeex.mobile.core.*
import java.io.File

/** Private copies of images that have already been uploaded, used only for draft
 * previews. Neither the selected URI nor this file name is part of the message. */
internal class DraftPhotos(cache: File) {
    private val root = File(cache,"draft-photos")
    private fun name(draft: String, block: Json): String? {
        val token = block.str("uploadId")
        if (token.isEmpty() || block.str("type") != "image") return null
        return (draft+"\u0000"+token).toByteArray().sha256()
    }

    fun keep(draft: String, block: Json, staged: File, original: Boolean): Boolean {
        val id = name(draft,block) ?: return false
        if (!root.isDirectory && !root.mkdirs()) return false
        val target = File(root, id + if (original) ".raw" else ".compressed")
        if (!staged.renameTo(target)) return false
        File(root,id + if (original) ".compressed" else ".raw").delete()
        return true
    }

    fun find(draft: String, block: Json): File? {
        val id = name(draft,block) ?: return null
        return listOf(File(root,"$id.raw"), File(root,"$id.compressed")).firstOrNull { it.isFile }
    }

    fun removeMissing(draft: String, previous: List<Json>, current: List<Json>) {
        val retained = current.mapNotNull { name(draft,it) }.toSet()
        for (old in previous) {
            val id = name(draft,old) ?: continue
            if (id !in retained) find(draft,old)?.delete()
        }
    }

    fun prune(drafts: Map<String,List<Json>>) {
        val used = drafts.flatMap { (key,blocks) -> blocks.mapNotNull { name(key,it) } }.toSet()
        val valid = Regex("[a-f0-9]{64}\\.(raw|compressed)")
        root.listFiles()?.forEach {
            if (valid.matches(it.name) && it.nameWithoutExtension !in used) it.delete()
        }
    }
}
