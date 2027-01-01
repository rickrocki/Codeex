package app.codeex.mobile

import app.codeex.mobile.core.*
import app.codeex.mobile.files.DraftPhotos
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder

class DraftPhotosTest {
    @get:Rule val dir = TemporaryFolder()

    @Test fun twoDraftsCanUseTheSameUploadIdWithoutSharingLocalPhotos() {
        val photos = DraftPhotos(dir.root)
        val image = json("type" to "image","uploadId" to "../../id","name" to "photo.jpg")
        val kept = dir.newFile("one").apply { writeText("photo A") }
        val other = dir.newFile("two").apply { writeText("photo B") }
        val home="one/chat"
        val work="two/chat"
        assertTrue(photos.keep(home,image,kept,true))
        assertTrue(photos.keep(work,image,other,false))
        assertEquals("photo A",photos.find(home,image)?.readText())
        assertEquals("photo B",photos.find(work,image)?.readText())
        assertEquals("raw",photos.find(home,image)?.extension)
        assertEquals("compressed",photos.find(work,image)?.extension)
        assertEquals("draft-photos",photos.find(work,image)?.parentFile?.name)
        val pending = PendingSend.create(ThreadKey("one","chat"),"",null,ActivityState(),listOf(image))
        assertFalse(pending.payload.toString().contains("draft-photos"))
        assertEquals(setOf("type","uploadId","name"),pending.payload.rows("content").single().keys().asSequence().toSet())
        photos.removeMissing(home,listOf(image),listOf(image.copyWith()))
        assertNotNull(photos.find(home,image))
        photos.removeMissing(home,listOf(image),emptyList())
        assertNull(photos.find(home,image))
        photos.prune(mapOf(work to listOf(image)))
        assertNotNull(photos.find(work,image))
        photos.prune(emptyMap())
        assertNull(photos.find(work,image))
    }
}
