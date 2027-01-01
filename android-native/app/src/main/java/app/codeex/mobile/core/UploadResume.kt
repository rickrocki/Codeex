package app.codeex.mobile.core

import java.io.File
import java.io.IOException
import java.io.RandomAccessFile
import java.security.MessageDigest
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import okio.ByteString.Companion.toByteString

private const val STAGING_LIFETIME=601200000L
private const val PART_CAP=2*1024*1024
private val serialUploads=Array(32) {Mutex()}

data class UploadCheckpoint(
    val id:String,val bytes:Long,val index:Int,val part:Int,val ceiling:Int,val byteAck:Boolean,
    val touched:Long=System.currentTimeMillis()
) {
    fun encoded()=json("id" to id,"bytes" to bytes,"index" to index,"part" to part,"ceiling" to ceiling,
        "byteAck" to byteAck,"touched" to touched).toString()
    fun usable(total:Long,now:Long)=id.length in 1..128 && bytes in 0..total && index>=0 && index<=bytes &&
        (bytes==0L)==(index==0) && part in 1..ceiling && ceiling<=PART_CAP && now-touched in 0..STAGING_LIFETIME

    fun acknowledge(response:Json,amount:Int,nanos:Long):UploadCheckpoint {
        check(response.getLong("received")==index+1L) {"上传进度不一致"}
        val end=bytes+amount
        if(byteAck || response.has("receivedBytes")) check(response.getLong("receivedBytes")==end) {"上传字节数不一致"}
        val next=when {
            !byteAck || amount!=part -> part
            nanos<500_000_000L -> minOf(ceiling,part*2)
            nanos>2_500_000_000L -> minOf(ceiling,maxOf(64*1024,part/2))
            else -> part
        }
        return copy(bytes=end,index=index+1,part=next,touched=System.currentTimeMillis())
    }

    companion object {
        fun parse(raw:String?):UploadCheckpoint?=runCatching {
            val data=Json(raw?:return null)
            UploadCheckpoint(data.getString("id"),data.getLong("bytes"),data.getInt("index"),data.getInt("part"),
                data.getInt("ceiling"),data.getBoolean("byteAck"),data.getLong("touched"))
        }.getOrNull()
        fun opened(response:Json):UploadCheckpoint {
            val part=response.getInt("chunkSize")
            require(part in 1..PART_CAP && response.optLong("receivedBytes",0L)==0L)
            val max=response.optInt("maxChunkSize",part).coerceIn(part,PART_CAP)
            return UploadCheckpoint(response.getString("uploadId"),0,0,part,max,response.has("receivedBytes"))
        }
    }
}

/** Persist only the opaque receipt and the last acknowledged boundary. Re-selecting the
 * same bytes on the same paired device can resume without retaining the source document. */
interface UploadJournal {
    fun read(key:String):UploadCheckpoint?
    fun write(key:String,checkpoint:UploadCheckpoint?)
}

internal suspend fun File.contentDigest():String {
    val hash=MessageDigest.getInstance("SHA-256")
    inputStream().buffered().use { input->
        val block=ByteArray(65536)
        while(true) {
            currentCoroutineContext().ensureActive()
            val size=input.read(block)
            if(size<0) break
            hash.update(block,0,size)
        }
    }
    return hash.digest().toByteString().hex()
}

internal fun uploadScope(host:String,connection:String,session:String?,dest:String?,name:String,size:Long,digest:String)=
    host+"/"+listOf(connection,session.orEmpty(),dest.orEmpty(),name,size.toString(),digest)
        .joinToString("\u0000").toByteArray().sha256()

/** JSON upload uses the host's idempotent index and finish receipt, separate from /transfer. */
internal suspend fun resumableUpload(
    file:File,name:String,host:String,connection:String,session:String?,dest:String?,journal:UploadJournal?,
    post:suspend (String,Json)->Json,progress:(Long,Long)->Unit
):Json=withContext(Dispatchers.IO) {
    val size=file.length()
    val modified=file.lastModified()
    val digest=file.contentDigest()
    val key=uploadScope(host,connection,session,dest,name,size,digest)
    serialUploads[key.hashCode().and(31)].withLock {
        var saved=journal?.read(key)?.takeIf {it.usable(size,System.currentTimeMillis())}
        var restarted=false
        while(true) {
            var state=saved ?: UploadCheckpoint.opened(post("/upload/begin",json(
                "name" to name,"size" to size,"sessionId" to session,"destPath" to dest)))
            require(state.usable(size,System.currentTimeMillis()))
            var finishing=state.bytes==size
            try {
                if(saved==null) journal?.write(key,state)
                progress(state.bytes,size)
                RandomAccessFile(file,"r").use {input->
                    input.seek(state.bytes)
                    while(state.bytes<size) {
                        ensureActive()
                        val amount=minOf(state.part.toLong(),size-state.bytes).toInt()
                        val data=ByteArray(amount)
                        input.readFully(data)
                        val payload=json("uploadId" to state.id,"index" to state.index,"data" to data.b64())
                        val start=System.nanoTime()
                        val result=chunkRequest {post("/upload/chunk",payload)}
                        state=state.acknowledge(result,amount,System.nanoTime()-start)
                        journal?.write(key,state)
                        progress(state.bytes,size)
                    }
                }
                check(file.length()==size && file.lastModified()==modified) {"文件内容发生变化"}
                ensureActive()
                finishing=true
                val response=chunkRequest {post("/upload/finish",json("uploadId" to state.id,"sha256" to digest))}
                check(response.str("uploadId",fallback=state.id)==state.id && response.getLong("bytes")==size &&
                    response.str("path").isNotBlank()) {"电脑返回的上传回执不匹配"}
                journal?.write(key,null)
                return@withLock response
            } catch(e:Exception) {
                val missing=e is HostError && e.status==404 && e.code=="unknown-upload"
                if(missing && saved!=null && !finishing && !restarted) {
                    journal?.write(key,null)
                    saved=null
                    restarted=true
                    continue
                }
                // An ambiguous finish must never create a second copy. Retry the same id.
                val transient=e is IOException && (e !is HostError || e.status>=500 || e.status in listOf(408,429))
                if(journal!=null && (transient || finishing && !missing)) throw e
                journal?.write(key,null)
                if(!finishing && !missing) withContext(NonCancellable) {
                    withTimeoutOrNull(3500L) {runCatching {post("/upload/abort",json("uploadId" to state.id))}}
                }
                throw e
            }
        }
        @Suppress("UNREACHABLE_CODE")
        error("上传中断")
    }
}
