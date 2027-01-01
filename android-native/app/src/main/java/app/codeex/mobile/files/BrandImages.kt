package app.codeex.mobile.files

import android.content.Context
import android.graphics.Bitmap
import android.net.Uri
import java.io.File
import java.util.UUID
import kotlinx.coroutines.*

internal class BrandImages(private val context:Context) {
    private val root=File(context.filesDir,"native-appearance")
    private val allowed=Regex("""[a-f0-9-]{36}\.png""")

    fun resolve(name:String):File? {
        if(!allowed.matches(name)) return null
        return File(root,name).takeIf {it.isFile && it.canonicalFile.parentFile==root.canonicalFile}
    }

    fun remove(name:String) {
        resolve(name)?.delete()
    }

    private fun save(input:File,logo:Boolean):String {
        val bitmap=readBitmap(input,if(logo)512 else 1440) ?: error("图片无法读取")
        val file=File(root,UUID.randomUUID().toString()+".png")
        try {
            root.mkdirs()
            file.outputStream().buffered().use {out->
                check(bitmap.compress(Bitmap.CompressFormat.PNG,100,out))
            }
        } catch(e:Exception) {
            file.delete()
            throw e
        } finally {bitmap.recycle()}
        return file.name
    }

    suspend fun import(uri:Uri,logo:Boolean):String=withContext(Dispatchers.IO) {
        val input=context.stage(uri)
        try { save(input.file,logo) } finally {input.file.delete()}
    }

    fun fromLegacy(name:String,logo:Boolean):String?=runCatching {
        if(name.isBlank() || name.length>200 || name.contains('/') || name.contains('\\') || name in setOf(".","..")) return null
        val home=context.filesDir.canonicalFile
        val legacy=File(home,"dsh-brand").canonicalFile
        val old=File(legacy,name).canonicalFile
        if(legacy.parentFile!=home || legacy.name!="dsh-brand" || old.parentFile!=legacy || !old.isFile || old.length()>32L*1024*1024)
            return null
        save(old,logo)
    }.getOrNull()
}
