package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder
import kotlinx.coroutines.*
import java.io.ByteArrayOutputStream
import java.io.IOException

class UploadResumeTest {
    @get:Rule val temp=TemporaryFolder()

    @Test fun resumeIdentityBindsDeviceSessionDestinationNameAndContents() {
        fun key(host:String="a",connection:String="phone",session:String?="s",dest:String?=null,
                name:String="a.txt",size:Long=5,content:String="hello")=
            uploadScope(host,connection,session,dest,name,size,content.toByteArray().sha256())
        val keys=setOf(key(),key("b"),key(connection="other"),key(session=null),key(session="new"),
            key(dest="folder"),key(name="b.txt"),key(size=4),key(content="Hello"))
        assertEquals(9,keys.size)
        val a=UploadCheckpoint("abc",7,1,1024,32768,true)
        assertEquals(a,UploadCheckpoint.parse(a.encoded()))
        assertFalse(a.usable(6,System.currentTimeMillis()))
        assertFalse(a.usable(10,System.currentTimeMillis()+604800000))
        assertFalse(a.copy(index=-1).usable(10,System.currentTimeMillis()))
        assertTrue(runCatching {a.acknowledge(json("received" to 2,"receivedBytes" to 11),2,1000)}.isFailure)
    }

    @Test fun lostChunkAndFinishResponsesAreReplayedWithoutDuplicateContent()=runBlocking {
        val bytes=ByteArray(1021) {it.toByte()}
        val file=temp.newFile("simulate.bin").apply {writeBytes(bytes)}
        val output=ByteArrayOutputStream()
        val slots=mutableMapOf<String,String>()
        val journal=object:UploadJournal {
            override fun read(key:String)=UploadCheckpoint.parse(slots[key])
            override fun write(key:String,checkpoint:UploadCheckpoint?) {
                if(checkpoint==null) slots.remove(key) else slots[key]=checkpoint.encoded()
            }
        }
        var opens=0;var confirmed=0;var chunkLoss=3;var finishLoss=3
        val post:suspend (String,Json)->Json={path,body->
            when(path) {
                "/upload/begin" -> {
                    opens++
                    json("uploadId" to "abc","chunkSize" to 32,"maxChunkSize" to 128,"receivedBytes" to 0)
                }
                "/upload/chunk" -> {
                    assertEquals("abc",body.str("uploadId"))
                    val index=body.getInt("index")
                    assertTrue(index<=confirmed)
                    if(index==confirmed) {
                        output.write(body.str("data").bytes64())
                        confirmed++
                    }
                    if(confirmed==2 && chunkLoss-->0) throw IOException("lost chunk ack")
                    json("received" to confirmed,"receivedBytes" to output.size())
                }
                "/upload/finish" -> {
                    assertEquals("abc",body.str("uploadId"))
                    if(finishLoss-->0) throw IOException("lost finish ack")
                    json("uploadId" to "abc","path" to "simulate.bin","bytes" to output.size())
                }
                else -> error(path)
            }
        }
        suspend fun run()=resumableUpload(file,file.name,"test","phone","session",null,journal,post) {_,_->}
        assertTrue(runCatching {run()}.exceptionOrNull() is IOException)
        assertEquals(1,UploadCheckpoint.parse(slots.values.single())?.index)
        assertTrue(runCatching {run()}.exceptionOrNull() is IOException)
        assertEquals(file.length(),UploadCheckpoint.parse(slots.values.single())?.bytes)
        assertEquals("abc",run().str("uploadId"))
        assertEquals(1,opens)
        assertTrue(slots.isEmpty())
        assertArrayEquals(bytes,output.toByteArray())
    }
}
