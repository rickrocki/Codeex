package app.codeex.mobile.core

import java.io.ByteArrayOutputStream
import java.io.IOException
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

/** Cache a bounded window of authenticated desktop file blocks. Android's
 * readers can request an arbitrary subrange, including one spanning two blocks. */
internal class FileRanges(
    val size: Long,
    private val pageBytes: Int = 512*1024,
    private val pageLimit: Int = 8,
    private val load: suspend (offset:Long,length:Int)->ByteArray
) {
    init {
        require(size>=0 && pageBytes in 65536..2*1024*1024 && pageBytes%65536==0 && pageLimit in 1..32)
    }
    private val mutex=Mutex()
    private val cache=object: LinkedHashMap<Long,ByteArray>(pageLimit+1,.75f,true) {
        override fun removeEldestEntry(eldest:MutableMap.MutableEntry<Long,ByteArray>?)=size>pageLimit
    }

    suspend fun read(position:Long,destination:ByteArray,offset:Int=0,length:Int=destination.size-offset):Int {
        require(position>=0 && offset>=0 && length>=0 && offset<=destination.size-length)
        if(length==0) return 0
        if(position>=size) return -1
        val requested=minOf(size-position,length.toLong()).toInt()
        return mutex.withLock {
            var copied=0
            while(copied<requested) {
                currentCoroutineContext().ensureActive()
                val cursor=position+copied
                val base=cursor-cursor%pageBytes
                val start=(cursor-base).toInt()
                val expected=minOf(size-base,pageBytes.toLong()).toInt()
                val part=cache[base] ?: load(base,expected).also {
                    if(it.size!=expected) throw IOException("文件内容已改变，请重新打开")
                    cache[base]=it
                }
                val take=minOf(requested-copied,part.size-start)
                part.copyInto(destination,offset+copied,start,start+take)
                copied+=take
            }
            copied
        }
    }
}

internal val RemoteFile.canReadRange get()=path.isNotBlank() && !path.contains("://") && localImage.isEmpty() &&
    attachment.isEmpty() && inline.isEmpty() && saved==null && !path.startsWith("dsh-") && !path.startsWith("data:")

internal suspend fun MobileClient.fileInfo(file:RemoteFile):FileStatus {
    require(file.key.device==device.id && file.canReadRange)
    if (file.key.session.isNotEmpty()) {
        val info=inspectFiles(file.key,listOf(file.path))[file.path] ?: throw IOException("找不到文件信息")
        info.checkAccess()
        return info
    }
    val data=post("/file/stat",json("path" to file.path))
    return FileStatus(file.path,"ok",data.getLong("size"),data.optLong("mtime"))
}

internal suspend fun MobileClient.openRanges(file:RemoteFile):FileRanges {
    val info=fileInfo(file)
    if(info.bytes !in 0..512L*1024*1024) throw IOException("无法分段读取这个文件")
    val endpoint=if(file.key.session.isBlank()) "/file/read" else "/session/file"
    var checked=System.nanoTime()
    return FileRanges(info.bytes) { start,length ->
        if(System.nanoTime()-checked>5_000_000_000L) {
            val latest=fileInfo(file)
            if (latest.bytes!=info.bytes || latest.revision!=info.revision) throw IOException("文件内容已改变，请重新打开")
            checked=System.nanoTime()
        }
        val body=file.key.params().copyWith("path" to file.path,"offset" to start,"length" to length)
        // Older hosts may return the entire file. Fall back to the original viewer
        // before buffering an unbounded response in memory.
        val output=object:ByteArrayOutputStream(length) {
            override fun write(buffer:ByteArray,offset:Int,len:Int) {
                if(len>length-count) throw IOException("电脑端未按分段请求返回文件")
                super.write(buffer,offset,len)
            }
        }
        download(endpoint,body,output)
        output.toByteArray()
    }
}
