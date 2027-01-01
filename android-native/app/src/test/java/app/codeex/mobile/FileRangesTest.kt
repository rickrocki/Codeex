package app.codeex.mobile

import app.codeex.mobile.core.*
import kotlinx.coroutines.*
import org.junit.Assert.*
import org.junit.Test
import java.io.IOException

class FileRangesTest {
    @Test fun mixedSubtitleFormatsUseExactSeekBoundaries() {
        val srt="1\r\n00:00:00,500 --> 00:00:02,010\r\n<i>早安</i>\r\n出发\r\n\r\n2\r\n00:01:03,100 --> 00:01:05,300\r\n到站"
        val entries=Captions.parse(srt)
        assertEquals(2,entries.size)
        assertEquals("早安\n出发",entries[0].text)
        assertEquals(-1,Captions.current(entries,499))
        assertEquals(0,Captions.current(entries,500))
        assertEquals(-1,Captions.current(entries,2010))
        assertEquals(1,Captions.current(entries,63100))
        assertEquals("01:03",mediaTime(entries[1].start))
        val vtt="WEBVTT\n\nid\n00:21.100 --> 00:24.803 align:start\nhello &amp; world\n\n01:00.00 --> 00:02.01\nbad"
        assertEquals(Caption(21100,24803,"hello & world"),Captions.parse(vtt).single())
    }
    private val sample=ByteArray(65536*4+21) { ((it*193+it/10000)%251).toByte() }

    @Test fun unalignedReadsCrossBoundariesTrimTheTailAndKeepOnlyTheRequestedWindow() = runBlocking {
        val loaded=mutableListOf<Long>()
        val file=FileRanges(sample.size.toLong(),65536,2) { offset,count ->
            loaded.add(offset)
            sample.copyOfRange(offset.toInt(),offset.toInt()+count)
        }
        val buffer=ByteArray(88)
        assertEquals(51,file.read(65510,buffer,4,51))
        assertArrayEquals(sample.copyOfRange(65510,65561),buffer.copyOfRange(4,55))
        assertEquals(0,buffer[55].toInt())
        assertEquals(2,loaded.size)
        assertEquals(51,file.read(65510,buffer,4,51))
        assertEquals(2,loaded.size)
        assertEquals(17,file.read(sample.size-17L,buffer))
        assertArrayEquals(sample.takeLast(17).toByteArray(),buffer.copyOf(17))
        assertEquals(-1,file.read(sample.size.toLong(),buffer))
        assertEquals(0,file.read(sample.size.toLong(),buffer,0,0))
        file.read(1,buffer)
        assertEquals(listOf(0L,65536L,262144L,0L),loaded)
        assertTrue(runCatching {file.read(-1,buffer)}.isFailure)
    }

    @Test fun concurrentReadersShareVerifiedBlocksAndTruncatedReadsAreNeverCached() = runBlocking {
        var requests=0
        val file=FileRanges(sample.size.toLong()) { _,_-> delay(20);requests++;if(requests==1) byteArrayOf() else sample }
        assertTrue(runCatching { file.read(0,ByteArray(5)) }.exceptionOrNull() is IOException)
        (0 until 10).map { i -> async {
            val result=ByteArray(10)
            file.read(i.toLong(),result)
            assertArrayEquals(sample.copyOfRange(i,i+10),result)
        } }.awaitAll()
        assertEquals(2,requests)
    }
}
