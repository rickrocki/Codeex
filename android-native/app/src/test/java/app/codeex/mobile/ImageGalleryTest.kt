package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class ImageGalleryTest {
    @Test fun onlyPicturesInCurrentSessionArePageable() {
        val key = ThreadKey("one","s")
        val a = RemoteFile(key,"a.jpg")
        val b = RemoteFile(key,"b.png")
        val list = listOf(a,RemoteFile(key,"report.txt"),b,a.copy(label="copy"),
            b.copy(key = ThreadKey("two","s")),RemoteFile(key,"https://example.invalid/x.png"))
        assertEquals(listOf(a,b),imageGroup(b,list))
        assertEquals(listOf(b),imageGroup(b,emptyList()))
    }

    @Test fun zoomedPanCannotCommitEvenAfterReturningToFitInTheSameGesture() {
        for (sign in listOf(-1f,1f)) {
            val gesture = PhotoDrag(2.5f,1f)
            var view = PhotoView(2.5f)
            for ((distance,target) in listOf(170f to 170f,550f to 300f,140f to 300f,-90f to 210f)) {
                view = view.transform(400,800,400,700,200f,400f,distance*sign,30f,1f)
                assertEquals(target*sign,view.x,.01f)
                gesture.move(distance*sign,30f,false)
                assertEquals(PhotoRelease.Reset,gesture.finish(1800*sign,0f,true,true))
            }
            assertEquals(120f,view.y,.01f)
            gesture.move(240*sign,0f,true)
            assertEquals(PhotoRelease.Reset,gesture.finish(900*sign,0f,true,true))
            val next = PhotoDrag(1f,1f)
            next.move(240*sign,0f,false)
            assertEquals(if (sign > 0) PhotoRelease.Previous else PhotoRelease.Next,
                next.finish(900*sign,0f,true,true))
            assertEquals(PhotoRelease.Reset,next.finish(900*sign,0f,false,false))
        }
    }

    @Test fun pullDownClosesAtFitOnly() {
        val drag = PhotoDrag(1f,2f)
        drag.move(0f,210f,false)
        assertEquals(PhotoRelease.Reset,drag.finish(0f,0f,true,true))
        drag.move(8f,50f,false)
        assertEquals(PhotoRelease.Dismiss,drag.finish(0f,0f,true,true))
        drag.move(0f,400f,true)
        assertEquals(PhotoRelease.Reset,drag.finish(0f,2400f,true,true))
    }
}
