package app.codeex.mobile.files

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.Xml
import org.xmlpull.v1.XmlPullParser
import java.io.Closeable
import java.io.File
import java.io.FilterInputStream
import java.io.InputStream
import java.util.zip.ZipFile

internal class DocNode(
    val name: String,
    val attributes: Map<String,String>,
    val children: List<DocNode>,
    val text: String
) {
    operator fun get(name: String) = attributes[name].orEmpty()
    fun child(name: String) = children.firstOrNull { it.name == name }
    fun value(name: String) = child(name)?.get("val").orEmpty()
    fun descendants(name: String): Sequence<DocNode> = sequence {
        for (item in children) {
            if (item.name == name) yield(item)
            yieldAll(item.descendants(name))
        }
    }
    fun content() = descendants("t").joinToString("") { it.text }
}

/** Reads only packaged XML and raster images. Never dereference an external
 * relationship, expand macros or extract a ZIP entry to the filesystem. */
internal class OfficePackage(file: File) : Closeable {
    private val archive = ZipFile(file)
    private var budget = 32L * 1024 * 1024
    private var elements = 800_000
    override fun close() = archive.close()
    fun names() = archive.entries().asSequence().map { it.name }

    private fun parse(path: String, action: (XmlPullParser) -> Unit) {
        val entry = archive.getEntry(path) ?: return
        require(entry.size in 0..budget) { "这份文档过大，请用其他应用打开" }
        budget -= entry.size
        limited(archive.getInputStream(entry),entry.size).use { stream ->
            val xml = Xml.newPullParser()
            xml.setFeature(XmlPullParser.FEATURE_PROCESS_NAMESPACES,true)
            xml.setInput(stream,null)
            var event = xml.nextToken()
            while (event != XmlPullParser.END_DOCUMENT) {
                require(event != XmlPullParser.DOCDECL && xml.depth < 96)
                if (event == XmlPullParser.START_TAG) action(xml)
                event = xml.nextToken()
            }
        }
    }

    private fun node(xml: XmlPullParser): DocNode {
        require(--elements >= 0 && xml.depth < 96 && xml.attributeCount <= 256) { "文档内容过于复杂，请用其他应用打开" }
        val tag = xml.name
        val attrs = if (xml.attributeCount == 0) emptyMap() else buildMap {
            for (i in 0 until xml.attributeCount) {
                val key = xml.getAttributeName(i)
                val value = xml.getAttributeValue(i)
                put(key,value)
                if (xml.getAttributePrefix(i) == "r") put("r:$key",value)
            }
        }
        var items: MutableList<DocNode>? = null
        var value: StringBuilder? = null
        while (true) when (xml.nextToken()) {
            XmlPullParser.START_TAG -> {
                val list = items ?: mutableListOf<DocNode>().also { items = it }
                list.add(node(xml))
            }
            XmlPullParser.TEXT,XmlPullParser.CDSECT,XmlPullParser.ENTITY_REF -> {
                val text = xml.text ?: continue
                if (tag == "t" || text.isNotBlank()) {
                    val content = value ?: StringBuilder().also { value = it }
                    content.append(text)
                }
            }
            XmlPullParser.END_TAG -> return DocNode(tag,attrs,items.orEmpty(),value?.toString().orEmpty())
            XmlPullParser.END_DOCUMENT,XmlPullParser.DOCDECL -> error("文档结构损坏")
        }
    }
    fun root(path: String): DocNode? {
        var result: DocNode? = null
        parse(path) { result = node(it) }
        return result
    }
    fun read(path: String,vararg tags: String, consume: (DocNode) -> Unit) {
        parse(path) { xml -> if (xml.name in tags) consume(node(xml)) }
    }

    fun references(path: String): Map<String,String> {
        val base = path.substringBeforeLast('/')
        val rel = "$base/_rels/${path.substringAfterLast('/')}.rels"
        val targets = mutableMapOf<String,String>()
        read(rel,"Relationship") { link ->
            val target = link["Target"]
            if (link["TargetMode"].equals("External",true) || ':' in target || '\\' in target) return@read
            val parts = if (target.startsWith('/')) mutableListOf() else base.split('/').toMutableList()
            for (part in target.split('/')) when (part) {
                "", "." -> Unit
                ".." -> if (parts.isEmpty()) return@read else parts.removeAt(parts.lastIndex)
                else -> parts.add(part)
            }
            val normalized = parts.joinToString("/")
            if (archive.getEntry(normalized) != null) targets[link["Id"]] = normalized
        }
        return targets
    }

    fun image(path: String): Bitmap? {
        val entry = archive.getEntry(path) ?: return null
        if (entry.size !in 1..25_165_824L || "/media/" !in path) return null
        fun decode(options: BitmapFactory.Options) = limited(archive.getInputStream(entry),entry.size).use {
            BitmapFactory.decodeStream(it,null,options)
        }
        val info = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        decode(info)
        if (info.outWidth <= 0 || info.outHeight <= 0) return null
        val options = BitmapFactory.Options().apply { inSampleSize = 1 }
        while (maxOf(info.outWidth,info.outHeight)/options.inSampleSize > 1600) options.inSampleSize *= 2
        return decode(options)
    }
}

private fun limited(stream: InputStream,limit: Long): InputStream = object:FilterInputStream(stream) {
    var left = limit
    override fun read(): Int {
        if (left <= 0L) return -1
        val data = super.read()
        if (data != -1) left--
        return data
    }
    override fun read(bytes: ByteArray,offset: Int,length: Int): Int {
        if (left <= 0L) return -1
        val size = super.read(bytes,offset,minOf(left,length.toLong()).toInt())
        if (size > 0) left -= size
        return size
    }
}
