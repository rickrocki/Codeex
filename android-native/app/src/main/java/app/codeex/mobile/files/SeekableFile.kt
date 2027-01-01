package app.codeex.mobile.files

import android.content.Context
import android.graphics.Bitmap
import android.graphics.pdf.PdfRenderer
import android.media.MediaDataSource
import android.os.*
import android.os.storage.StorageManager
import android.system.ErrnoException
import android.system.OsConstants
import androidx.annotation.RequiresApi
import app.codeex.mobile.core.FileRanges
import java.io.Closeable
import java.io.File
import java.io.IOException
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.math.roundToInt
import kotlinx.coroutines.*

/** The Android codecs make synchronous readAt calls. Cancel the job before
 * releasing the codec, so a slow network request cannot block the UI on close. */
internal class SeekableFile(private val source:FileRanges):MediaDataSource() {
    private val job=SupervisorJob()
    override fun getSize()=source.size
    override fun readAt(position:Long,buffer:ByteArray,offset:Int,size:Int):Int {
        if(!job.isActive) throw IOException("文件已关闭")
        return try {
            runBlocking(job+Dispatchers.IO) { source.read(position,buffer,offset,size) }
        } catch(e:IOException) { throw e }
        catch(e:Exception) { throw IOException("读取文件失败",e) }
    }
    override fun close() { job.cancel() }
}

@RequiresApi(26)
internal fun SeekableFile.descriptor(context:Context):ParcelFileDescriptor {
    val thread=HandlerThread("PilotPdf").apply {start()}
    val callback=object:ProxyFileDescriptorCallback() {
        override fun onGetSize():Long=size
        override fun onRead(offset:Long,size:Int,data:ByteArray):Int {
            return try { readAt(offset,data,0,minOf(size,data.size)).coerceAtLeast(0) }
            catch(_:IOException) {throw ErrnoException("read",OsConstants.EIO)}
        }
        override fun onRelease() {
            close()
            thread.quitSafely()
        }
    }
    return try {
        context.getSystemService(StorageManager::class.java).openProxyFileDescriptor(
            ParcelFileDescriptor.MODE_READ_ONLY,callback,Handler(thread.looper))
    } catch(e:Exception) {
        callback.onRelease()
        throw e
    }
}

internal class PdfPages private constructor(private val pdf:PdfRenderer,private val source:SeekableFile?):Closeable {
    val count=pdf.pageCount
    private val closed=AtomicBoolean()
    private val lock=Any()

    fun cancelReads() {source?.close()}
    fun render(index:Int,pixels:Int):Bitmap=synchronized(lock) {
        check(!closed.get())
        pdf.openPage(index).use { page ->
            require(page.width>0 && page.height>0)
            val scale=minOf(pixels.coerceIn(300,2304).toFloat()/page.width,3200f/page.height)
            val width=(page.width*scale).roundToInt().coerceIn(1,2304)
            val height=(page.height*scale).roundToInt().coerceIn(1,3200)
            val bitmap=Bitmap.createBitmap(width,height,Bitmap.Config.ARGB_8888)
            try {
                bitmap.eraseColor(android.graphics.Color.WHITE)
                page.render(bitmap,null,null,PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
                bitmap
            } catch (e:Exception) { bitmap.recycle();throw e }
        }
    }
    override fun close() {
        if (closed.compareAndSet(false,true)) {
            source?.close()
            synchronized(lock) { pdf.close() }
        }
    }
    companion object {
        fun open(file:File):PdfPages=open(ParcelFileDescriptor.open(file,ParcelFileDescriptor.MODE_READ_ONLY),null)

        @RequiresApi(26)
        fun open(context:Context,file:SeekableFile)=open(file.descriptor(context),file)
        private fun open(descriptor:ParcelFileDescriptor,file:SeekableFile?):PdfPages {
            return try {PdfPages(PdfRenderer(descriptor),file)}
            catch(e:Exception) {
                descriptor.close()
                file?.close()
                throw e
            }
        }
    }
}
