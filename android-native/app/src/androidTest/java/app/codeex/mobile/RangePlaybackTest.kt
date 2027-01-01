package app.codeex.mobile

import android.graphics.Color
import android.graphics.Paint
import android.graphics.pdf.PdfDocument
import android.media.MediaExtractor
import android.media.MediaFormat
import android.os.Build
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import app.codeex.mobile.core.FileRanges
import app.codeex.mobile.files.PdfPages
import app.codeex.mobile.files.SeekableFile
import java.io.ByteArrayOutputStream
import java.io.IOException
import java.nio.ByteBuffer
import java.nio.ByteOrder
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class RangePlaybackTest {
    private fun source(data:ByteArray)=SeekableFile(FileRanges(data.size.toLong(),65536) {start,count->
        data.copyOfRange(start.toInt(),start.toInt()+count)
    })

    @Test fun nativePdfRendererReadsAnyPageFromTheAndroidProxy() {
        if(Build.VERSION.SDK_INT<26) return
        val data=ByteArrayOutputStream()
        val doc=PdfDocument()
        try {
            for ((page,color) in listOf(Color.RED,Color.BLUE,Color.GREEN).withIndex()) {
                val sheet=doc.startPage(PdfDocument.PageInfo.Builder(480,640,page+1).create())
                sheet.canvas.drawRect(100f,100f,380f,540f,Paint().apply { this.color=color })
                doc.finishPage(sheet)
            }
            doc.writeTo(data)
        } finally { doc.close() }
        val remote=source(data.toByteArray())
        PdfPages.open(InstrumentationRegistry.getInstrumentation().targetContext,remote).use { pages ->
            assertEquals(3,pages.count)
            for (i in listOf(2,0,1,2)) {
                val image=pages.render(i,480)
                assertEquals(640,image.height)
                assertEquals(listOf(Color.RED,Color.BLUE,Color.GREEN)[i],image.getPixel(210,240))
                image.recycle()
            }
        }
        assertTrue(runCatching { remote.readAt(0,ByteArray(24),0,24) }.exceptionOrNull() is IOException)
    }

    @Test fun audioExtractorSeeksAndSamplesWithoutACompleteLocalCopy() {
        val size=48000*20
        val bytes=ByteBuffer.allocate(44+size).order(ByteOrder.LITTLE_ENDIAN)
            .put("RIFF".toByteArray()).putInt(36+size).put("WAVEfmt ".toByteArray()).putInt(16)
            .putShort(1).putShort(1).putInt(24000).putInt(48000).putShort(2).putShort(16)
            .put("data".toByteArray()).putInt(size).array()
        val loaded=mutableSetOf<Long>()
        val read=SeekableFile(FileRanges(bytes.size.toLong(),65536) {start,count->
            loaded.add(start)
            bytes.copyOfRange(start.toInt(),start.toInt()+count)
        })
        val extractor=MediaExtractor()
        try {
            extractor.setDataSource(read)
            assertEquals(1,extractor.trackCount)
            assertEquals(24000,extractor.getTrackFormat(0).getInteger(MediaFormat.KEY_SAMPLE_RATE))
            extractor.selectTrack(0)
            extractor.seekTo(18_000_000L,MediaExtractor.SEEK_TO_CLOSEST_SYNC)
            assertTrue(extractor.readSampleData(ByteBuffer.allocate(65536),0)>0)
            assertTrue(extractor.sampleTime>16_000_000L)
            assertTrue(loaded.size<14)
        } finally {extractor.release();read.close()}
    }
}
