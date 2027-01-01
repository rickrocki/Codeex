package app.codeex.mobile.core

import java.io.ByteArrayOutputStream
import java.io.IOException
import java.nio.ByteBuffer
import java.nio.ByteOrder

private const val MAX_SAMPLE_BYTES = 32 * 1024 * 1024

// The desktop accepts at most 2000 UTF-16 code units per synthesis request.
fun speechChunks(text: String, max: Int = 1800): List<String> {
    require(max in 2..2000)
    val chunks = mutableListOf<String>()
    var offset = 0
    while (offset < text.length) {
        var end = minOf(offset+max,text.length)
        if (end < text.length) {
            val min = offset+max/2
            val breakPoint = (end-1 downTo min).firstOrNull { text[it] in "\n。！？.!?；;，, " }
            if (breakPoint != null) end = breakPoint+1
            if (text[end-1].isHighSurrogate() && text[end].isLowSurrogate()) end--
        }
        val chunk = text.substring(offset,end)
        if (chunk.isNotBlank()) chunks.add(chunk)
        offset=end
    }
    return chunks
}

internal fun validWav(data: ByteArray): Boolean {
    if (data.size !in 46..MAX_SAMPLE_BYTES || data.size % 2 != 0) return false
    val b = ByteBuffer.wrap(data).order(ByteOrder.LITTLE_ENDIAN)
    fun tag(offset: Int) = String(data,offset,4,Charsets.US_ASCII)
    return tag(0) == "RIFF" && b.getInt(4) == data.size-8 && tag(8) == "WAVE" &&
        tag(12) == "fmt " && b.getInt(16)==16 && b.getShort(20).toInt()==1 &&
        b.getShort(22).toInt()==1 && b.getInt(24)==24000 && b.getInt(28)==48000 &&
        b.getShort(32).toInt()==2 && b.getShort(34).toInt()==16 && tag(36)=="data" &&
        b.getInt(40)==data.size-44
}

suspend fun MobileClient.speechAvailable() = get("/voice/speak-capabilities").optBoolean("available")

suspend fun MobileClient.synthesize(text: String): ByteArray {
    require(text.isNotBlank() && text.length<=2000)
    val buffer = object: ByteArrayOutputStream() {
        override fun write(data: ByteArray,offset: Int,length: Int) {
            if (count + length > MAX_SAMPLE_BYTES) throw IOException("音频过长")
            super.write(data,offset,length)
        }
    }
    download("/voice/speak",json("text" to text),buffer)
    return buffer.toByteArray().also { if (!validWav(it)) throw IOException("朗读音频不完整") }
}
