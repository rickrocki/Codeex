package app.codeex.mobile

import android.app.Instrumentation
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Rect
import android.os.SystemClock
import android.view.InputDevice
import android.view.MotionEvent
import android.view.accessibility.AccessibilityNodeInfo
import androidx.activity.compose.setContent
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.Density
import androidx.compose.ui.platform.LocalDensity
import androidx.lifecycle.ViewModelProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import app.codeex.mobile.core.*
import app.codeex.mobile.state.Pilot
import app.codeex.mobile.state.Panel
import app.codeex.mobile.ui.*
import com.dsh.mobile.MainActivity
import java.io.File
import kotlin.math.roundToInt
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

/** Uses the regular Compose theme and markdown parser with in-memory messages.
 * No fixture intent or additional exported activity is included in the app. */
@RunWith(AndroidJUnit4::class)
class RichViewsTest {
    @Test fun scalableArtworkRendersAtItsViewBoxAndNeverFetchesExternalData() {
        val source="""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 80">
            <circle cx="80" cy="40" r="30" fill="#00aa88"/></svg>"""
        val image=app.codeex.mobile.files.vectorBitmap(source,640)!!
        assertEquals(640,image.width)
        assertEquals(320,image.height)
        assertEquals(0xff00aa88.toInt(),image.getPixel(320,160))
        assertEquals(0,image.getPixel(0,0))
        image.recycle()
        for (unsafe in listOf("<image href='https://invalid.example/test'/>","<use href='file:///private'/>",
            "<circle onclick='run()'/>","<script>test()</script>","<g>".repeat(90)+"</g>".repeat(90))) {
            assertNull(app.codeex.mobile.files.vectorBitmap(source.replace("</svg>",unsafe+"</svg>")))
        }
    }

    private val inst:Instrumentation get()=InstrumentationRegistry.getInstrumentation()
    private val ctx get()=inst.targetContext

    private fun nodes():List<AccessibilityNodeInfo> {
        val root=inst.uiAutomation.rootInActiveWindow ?: return emptyList()
        val result=ArrayList<AccessibilityNodeInfo>()
        fun collect(node:AccessibilityNodeInfo) {
            result.add(node)
            for(i in 0 until node.childCount) node.getChild(i)?.let(::collect)
        }
        collect(root)
        return result
    }

    private fun find(label:String,partial:Boolean=false,minWidth:Int=0):Rect {
        val end=SystemClock.uptimeMillis()+6000
        while(SystemClock.uptimeMillis()<end) {
            val node=nodes().firstOrNull { row ->
                val text=(row.text ?: row.contentDescription)?.toString() ?: return@firstOrNull false
                if (partial) text.contains(label) else text==label
            }
            if (node!=null) {
                val bounds=Rect().apply { node.getBoundsInScreen(this) }
                if(!bounds.isEmpty && bounds.width()>=minWidth) return bounds
            }
            SystemClock.sleep(100)
        }
        throw AssertionError("Missing component $label")
    }

    private fun tap(rect:Rect, hold:Long=45, during:(()->Unit)?=null) {
        val start=SystemClock.uptimeMillis()
        for(type in listOf(MotionEvent.ACTION_DOWN,MotionEvent.ACTION_UP)) {
            val e=MotionEvent.obtain(start,SystemClock.uptimeMillis(),type,rect.exactCenterX(),rect.exactCenterY(),0)
            e.source=InputDevice.SOURCE_TOUCHSCREEN
            inst.sendPointerSync(e)
            e.recycle()
            if(type==MotionEvent.ACTION_DOWN) during?.invoke()
            SystemClock.sleep(if(type==MotionEvent.ACTION_DOWN) hold else 45)
        }
        inst.waitForIdleSync()
    }

    private fun drag(bounds:Rect,dx:Float,dy:Float) {
        val start=SystemClock.uptimeMillis()
        for (i in 0..12) {
            val e=MotionEvent.obtain(start,SystemClock.uptimeMillis(),when(i) {
                0 -> MotionEvent.ACTION_DOWN
                12 -> MotionEvent.ACTION_UP
                else -> MotionEvent.ACTION_MOVE
            },bounds.exactCenterX()+dx*bounds.width()*i/12f,bounds.exactCenterY()+dy*bounds.height()*i/12f,0)
            e.source=InputDevice.SOURCE_TOUCHSCREEN
            inst.sendPointerSync(e)
            e.recycle()
            SystemClock.sleep(20)
        }
        inst.waitForIdleSync()
    }

    private fun snap(name:String) {
        SystemClock.sleep(250)
        val shot=checkNotNull(inst.uiAutomation.takeScreenshot())
        try {
            val dir=File(ctx.cacheDir,"native-screens").apply {mkdirs()}
            File(dir,"$name.png").outputStream().use { assertTrue(shot.compress(Bitmap.CompressFormat.PNG,100,it)) }
        } finally { shot.recycle() }
    }

    private fun rotateAndReset() {
        val area=nodes().mapNotNull { row ->
            if (row.contentDescription==null) return@mapNotNull null
            Rect().apply {row.getBoundsInScreen(this)}
        }.maxByOrNull {it.width()*it.height()} ?: error("Scene has no content description")
        assertTrue(area.height()>100)
        fun frame():IntArray {
            SystemClock.sleep(450)
            val bitmap=checkNotNull(inst.uiAutomation.takeScreenshot())
            return try {
                IntArray(45*45) { i ->
                    bitmap.getPixel(area.left+(i%45)*area.width()/45,area.top+(i/45)*area.height()/45)
                }
            } finally { bitmap.recycle() }
        }
        val original=frame()
        val start=SystemClock.uptimeMillis()
        for(i in 0..12) {
            val event=MotionEvent.obtain(start,SystemClock.uptimeMillis(),when(i) {
                0->MotionEvent.ACTION_DOWN;12->MotionEvent.ACTION_UP;else->MotionEvent.ACTION_MOVE
            },area.exactCenterX()+area.width()*(i-6)/38f,area.exactCenterY(),0)
            event.source=InputDevice.SOURCE_TOUCHSCREEN
            inst.sendPointerSync(event);event.recycle()
            SystemClock.sleep(22)
        }
        val moved=frame()
        assertTrue("A horizontal drag should rotate the image",moved.indices.count { original[it]!=moved[it] }>80)
        snap("scene-rotated")
        tap(area);tap(area)
        val reset=frame()
        assertTrue("Double tap restores camera",reset.indices.count { original[it]!=reset[it] }<10)
    }

    @Test fun conversationFoldsProgressWhenTheAnswerArrives() {
        val activity = inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val address = ThreadKey("synthetic","codex-progress")
        val first = "我会先检查安卓端的输入框。"
        val second = "已定位到点击事件，正在验证修改。"
        val answer = "已修复点击输入框误填的问题。"
        val summary = "已完成，用时 2分14秒"
        fun page(done: Boolean): Page {
            val texts = listOf("检查输入框",first,second) + if (done) listOf(answer) else emptyList()
            return Page(texts.mapIndexed { index,text ->
                Message("m$index",index.toLong(),1,index == 0,text,0,
                    elapsed=if (done && index == texts.lastIndex) 134_000L else -1L,
                    status=if (done) "completed" else "running",
                    process=if (index == 0) listOf(json("kind" to "activity","summary" to "检查输入事件")) else emptyList())
            })
        }
        val action = "正在运行 PowerShell 命令"
        val live = LiveMessage(running=true,turn=1,progress=action,startedAt=System.currentTimeMillis()-130_000)
        val current = mutableStateOf(page(false))
        val generation = mutableIntStateOf(0)
        fun count(label: String) = nodes().count { it.text?.toString() == label || it.contentDescription?.toString() == label }
        fun checkCollapsed() {
            val deadline = SystemClock.uptimeMillis()+3000
            while (count(first)+count(second)>0 && SystemClock.uptimeMillis()<deadline) SystemClock.sleep(50)
            assertEquals(0,count(first)+count(second))
            assertEquals(1,count("复制回答"))
        }
        lateinit var vm: Pilot
        try {
            inst.runOnMainSync {
                vm = ViewModelProvider(activity)[Pilot::class.java]
                vm.chats.select(address)
                activity.setContent {
                    PilotTheme(vm) {
                        Box(Modifier.fillMaxSize().background(C.background).systemBarsPadding()) {
                            key(generation.intValue) {
                                ConversationPage(current.value,if (current.value.rows.last().status=="running") live else LiveMessage())
                            }
                        }
                    }
                }
            }
            val top = find(first)
            val bottom = find(second)
            val gap = (bottom.top - top.bottom)/ctx.resources.displayMetrics.density
            assertTrue("Unexpected paragraph gap $gap",gap in 16f..30f)
            assertEquals(0,count("运行中"))
            assertEquals(0,count("复制回答"))
            assertTrue(find(action).top >= bottom.bottom)
            fun timer() = nodes().mapNotNull { it.text?.toString() }.single { it.matches(Regex("02:[0-5][0-9]")) }
            val initial = timer()
            val deadline = SystemClock.uptimeMillis()+3500
            while (timer()==initial && SystemClock.uptimeMillis()<deadline) SystemClock.sleep(100)
            assertNotEquals(initial,timer())
            snap("progress-running")
            inst.runOnMainSync { current.value = page(true) }
            find(answer)
            find(summary)
            checkCollapsed()
            assertEquals(0,count(action))
            snap("progress-done")
            tap(find(summary))
            val firstLine = find(first)
            val secondLine = find(second)
            val step = find("检查输入事件",partial=true)
            assertEquals(1,count(summary))
            assertTrue(find(summary).bottom <= firstLine.top)
            assertTrue(firstLine.bottom <= secondLine.top)
            assertTrue(secondLine.bottom <= step.top)
            assertTrue(step.bottom <= find(answer).top)
            snap("progress-expanded")
            assertEquals(1,count("复制回答"))
            tap(find(summary))
            find(answer)
            checkCollapsed()
            inst.runOnMainSync { vm.findMessage = "m1" }
            find(first)
            inst.runOnMainSync { generation.intValue++ }
            find(summary)
            checkCollapsed()
            val longTurn = page(true)
            val more = List(40) { i -> Message("extra$i",10L+i,1,false,"进度 $i",0,status="completed") }
            inst.runOnMainSync {
                current.value = longTurn.copy(rows=longTurn.rows.dropLast(1)+more+longTurn.rows.last())
            }
            inst.waitForIdleSync()
            tap(find(summary))
            val start = find(first)
            val header = find(summary)
            assertTrue("Expected heading $header above progress $start",header.bottom <= start.top)
            tap(find(summary))
            find(answer)
            checkCollapsed()
        } finally { inst.runOnMainSync { activity.finish() } }
    }

    private fun png(width:Int,height:Int,color:Int=0xff269399.toInt()):String {
        val image=Bitmap.createBitmap(width,height,Bitmap.Config.ARGB_8888)
        val bytes=java.io.ByteArrayOutputStream()
        try {
            image.eraseColor(color)
            assertTrue(image.compress(Bitmap.CompressFormat.PNG,100,bytes))
        } finally { image.recycle() }
        return bytes.toByteArray().b64()
    }

    @Test fun sentPhotosStayAboveThePromptAndOpenTheChosenFullImage() {
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val key=ThreadKey("synthetic","sent-photos")
        val prompt="这两张图片有什么区别？"
        val photos=List(9) { i ->
            val data=if (i==0 || i==8) png(180,800) else png(600,240,0xff7041cc.toInt()+i*0x1100)
            json("type" to "image","name" to "photo-$i.png","data" to data)
        }
        val page=Page(listOf(
            Message("single",1,1,true,"这是一张长截图",0,blocks=photos.takeLast(1)),
            Message("pair",2,2,true,prompt,0,blocks=photos.take(2)),
            Message("many",3,3,true,"",0,blocks=photos.subList(2,8))
        ))
        try {
            inst.runOnMainSync {
                val vm=ViewModelProvider(activity)[Pilot::class.java]
                vm.chats.select(key)
                activity.setContent {
                    PilotTheme(vm) {
                        Box(Modifier.fillMaxSize().background(C.background).systemBarsPadding()) {
                            if (vm.panel==Panel.Image) Preview() else ConversationPage(page,LiveMessage())
                        }
                    }
                }
            }
            val density=ctx.resources.displayMetrics.density
            // Wait for the bitmap, since the smaller loading icon has the same accessible label.
            fun thumbnail(index:Int)=find("photo-$index.png",minWidth=(48*density).roundToInt())
            val first=thumbnail(0)
            val second=thumbnail(1)
            val text=find(prompt)
            val single=thumbnail(8)
            assertEquals(first.height(),single.height())
            assertTrue(single.bottom<find("这是一张长截图").top)
            assertEquals(56f,first.width()/density,1f)
            assertEquals(first.width(),first.height())
            assertEquals(first.top,second.top)
            assertTrue(first.right<second.left && second.bottom<text.top)
            assertEquals(15f,(text.left-first.left)/density,1f)
            assertTrue(nodes().none { it.contentDescription?.startsWith("移除")==true })
            snap("sent-thumbnails")
            tap(second)
            find("2 / 2")
            assertTrue(find("photo-1.png").height()>second.height()*2)
            tap(find("返回"))
            assertEquals(first,thumbnail(0))
            val third=thumbnail(4)
            drag(third,-2f,0f)
            snap("sent-scrolled")
            val last=thumbnail(7)
            assertTrue(last.centerY() in third.top..third.bottom)
            tap(last)
            find("6 / 6")
        } finally {
            inst.runOnMainSync { activity.finish() }
            for (photo in photos) File(ctx.cacheDir,"shared/${RemoteFile.fromBlock(key,photo).cacheKey}").deleteRecursively()
        }
    }

    @Test fun reopenedPicturesStayBetweenThePromptAndActions() {
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val key=ThreadKey("synthetic","inline-pictures")
        fun picture(width:Int,height:Int)=RemoteFile(key,"screen.png",label="Sent picture",
            width=width,height=height,inline=png(width,height))
        val portrait=picture(90,200)
        val cases=listOf(portrait,portrait.copy(width=0,height=0),picture(1,2000),picture(200,90))
        val current=mutableStateOf<RemoteFile?>(null)
        try {
            inst.runOnMainSync {
                val vm=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(vm) {
                        Column(Modifier.fillMaxSize().systemBarsPadding().verticalScroll(rememberScrollState())) {
                            Label("Prompt")
                            current.value?.let { InlinePicture(it) } ?: Label("Other chat")
                            Label("Actions")
                        }
                    }
                }
            }
            val density=ctx.resources.displayMetrics.density
            for (file in cases) {
                find("Other chat")
                inst.runOnMainSync { current.value=file }
                val bounds=find("Sent picture")
                assertTrue(bounds.top >= find("Prompt").bottom)
                assertTrue(bounds.bottom <= find("Actions").top)
                assertTrue(bounds.width() <= 240*density+1 && bounds.height() <= 360*density+1)
                if (file.inline==portrait.inline) assertEquals(.45f,bounds.width().toFloat()/bounds.height(),.01f)
                inst.runOnMainSync { current.value=null }
            }
        } finally {
            inst.runOnMainSync { activity.finish() }
            for (file in cases) File(ctx.cacheDir,"shared/${file.cacheKey}").deleteRecursively()
        }
    }

    @Test fun attachedPhotoRailOpensTheUploadedPixelsAndRemovesOnlyTheChosenItem() {
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val root = File(ctx.cacheDir,"rail-"+java.util.UUID.randomUUID()).apply { mkdirs() }
        val photos = app.codeex.mobile.files.DraftPhotos(root)
        val address = "qa/thread"
        val rows = (0..2).map { i ->
            val name = "preview-$i.png"
            val block=json("type" to "image","name" to name,"uploadId" to "image-$i")
            val bitmap=Bitmap.createBitmap(300,200,Bitmap.Config.ARGB_8888)
            bitmap.eraseColor(if(i==0) 0xff269399.toInt() else 0xff7841cc.toInt())
            val file=File(root,name)
            file.outputStream().use { assertTrue(bitmap.compress(Bitmap.CompressFormat.PNG,100,it)) }
            bitmap.recycle()
            assertTrue(photos.keep(address,block,file,i==0))
            block
        }
        val selected=java.util.concurrent.LinkedBlockingQueue<Json>()
        val remaining=mutableStateOf(rows)
        try {
            inst.runOnMainSync {
                val vm=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(vm) {
                        Box(Modifier.fillMaxSize().background(C.card).systemBarsPadding().padding(top=36.dp)) {
                            DraftAttachments(address,remaining.value,photos) { removed ->
                                selected.offer(removed)
                                remaining.value = remaining.value - removed
                            }
                        }
                    }
                }
            }
            find("原图")
            snap("draft-thumbnails")
            val image=find("preview-1.png")
            val close=find("移除 preview-1.png")
            assertTrue(close.centerX()>=image.right-1 && close.centerY()<=image.top+1)
            tap(image)
            find("2 / 3")
            tap(find("移除"))
            assertSame(rows[1],selected.poll(2,java.util.concurrent.TimeUnit.SECONDS))
            val first=find("移除 preview-0.png")
            tap(first)
            tap(first)
            assertSame(rows[0],selected.poll(2,java.util.concurrent.TimeUnit.SECONDS))
            find("preview-2.png")
            assertTrue(selected.isEmpty())
        } finally {
            inst.runOnMainSync {activity.finish()}
            photos.prune(emptyMap())
            File(root,"draft-photos").delete()
            root.delete()
        }
    }

    @Test fun longDraftOpensFullTextAndOnlyCommitsOnDone() {
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val body = "需要整理的完整会议记录，包含多个段落。".repeat(130)
        val document = "开头"+body+"结尾"
        val span = LongDraft(2,body.length+2)
        val results = java.util.concurrent.LinkedBlockingQueue<String>()
        val label = "长文本 · ${body.length} 字"
        fun edit(value: String) {
            find("编辑长文本")
            SystemClock.sleep(500)
            val editor = nodes().firstOrNull { it.isEditable } ?: error("Missing text editor")
            assertEquals(body,editor.text.toString())
            val args = android.os.Bundle().apply {
                putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE,value)
            }
            assertTrue(editor.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT,args))
            inst.waitForIdleSync()
        }
        try {
            inst.runOnMainSync {
                val vm=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(vm) {
                        Box(Modifier.fillMaxSize().background(C.card).systemBarsPadding()) {
                            LongTextCard("one",document,span) { _,source,updated ->
                                results.offer(span.editBody(source,updated).first)
                            }
                        }
                    }
                }
            }
            tap(find(label,true))
            edit("待撤销")
            tap(find("返回",true))
            assertTrue(results.isEmpty())
            tap(find(label,true))
            edit("改后的文本")
            tap(find("完成"))
            assertEquals("开头改后的文本结尾",results.poll(2,java.util.concurrent.TimeUnit.SECONDS))
        } finally {inst.runOnMainSync {activity.finish()}}
    }

    @Test fun orientedPhotosAndGalleryGesturesMatchTheOriginalViewer() {
        val photo = File(ctx.cacheDir,"image-rotation.jpg")
        val activity = inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val actions = java.util.concurrent.LinkedBlockingQueue<String>()
        try {
            val bitmap = Bitmap.createBitmap(240,160,Bitmap.Config.ARGB_8888)
            val canvas = android.graphics.Canvas(bitmap)
            val paint = android.graphics.Paint()
            val colors = listOf(0xffff0000.toInt(),0xff00ff00.toInt(),0xff0000ff.toInt(),0xffffffff.toInt())
            colors.forEachIndexed { i,c ->
                val x=(i%2)*120f
                val y=(i/2)*80f
                paint.color=c
                canvas.drawRect(x,y,x+120f,y+80f,paint)
            }
            photo.outputStream().use { assertTrue(bitmap.compress(Bitmap.CompressFormat.JPEG,100,it)) }
            bitmap.recycle()
            for ((i,first) in listOf(0,1,3,2,0,2,3,1).withIndex()) {
                android.media.ExifInterface(photo.path).apply {
                    setAttribute(android.media.ExifInterface.TAG_ORIENTATION,(i+1).toString())
                    saveAttributes()
                }
                val decoded=checkNotNull(app.codeex.mobile.files.readBitmap(photo))
                assertEquals(if(i>=4) 160 else 240,decoded.width)
                assertEquals(if(i>=4) 240 else 160,decoded.height)
                val pixel=decoded.getPixel(10,10)
                for (shift in listOf(0,8,16)) assertTrue("EXIF ${i+1}",kotlin.math.abs(
                    ((pixel shr shift) and 255) - ((colors[first] shr shift) and 255)) < 8)
                decoded.recycle()
            }
            inst.runOnMainSync {
                val vm=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(vm) {
                        ZoomImage(photo,1,3,{actions.offer("tap")},{actions.offer("hold")},
                            {actions.offer("close")},{actions.offer(it.toString())},{actions.offer("retry")})
                    }
                }
            }
            val bounds=find(photo.name)
            tap(bounds);tap(bounds)
            drag(bounds,-.4f,0f)
            drag(bounds,-.4f,0f)
            assertTrue("Zoom should retain page",actions.isEmpty())
            tap(bounds);tap(bounds)
            drag(bounds,-.4f,0f)
            drag(bounds,.4f,0f)
            drag(bounds,0f,.35f)
            assertEquals(listOf("1","-1","close"),actions.toList())
        } finally {inst.runOnMainSync {activity.finish()};photo.delete()}
    }

    @Test fun homeDragKeepsChatStillAndUsesOneBoardWithItsOwnDraft() {
        val activity = inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val view = activity.window.decorView
        val key = ThreadKey("synthetic","swipe")
        lateinit var vm: Pilot
        lateinit var chat: LayoutCoordinates
        var board: LayoutCoordinates? = null
        fun awaitFrame(condition: () -> Boolean) {
            val limit = SystemClock.uptimeMillis()+6000
            while (SystemClock.uptimeMillis()<limit) {
                var ready = false
                inst.runOnMainSync { ready = condition() }
                if (ready) return
                SystemClock.sleep(30)
            }
            fail("Swipe did not reach the expected frame")
        }
        fun drag(from: Float, to: Float, held: () -> Unit) {
            val start = SystemClock.uptimeMillis()
            fun touch(action: Int, fraction: Float) {
                val e = MotionEvent.obtain(start,SystemClock.uptimeMillis(),action,view.width*fraction,view.height*.45f,0)
                e.source = InputDevice.SOURCE_TOUCHSCREEN
                inst.sendPointerSync(e)
                e.recycle()
                SystemClock.sleep(30)
            }
            touch(MotionEvent.ACTION_DOWN,from)
            touch(MotionEvent.ACTION_MOVE,(from+to)/2)
            touch(MotionEvent.ACTION_MOVE,to)
            try { held() } finally { touch(MotionEvent.ACTION_UP,to) }
        }
        try {
            inst.runOnMainSync { vm = ViewModelProvider(activity)[Pilot::class.java] }
            awaitFrame { vm.ready }
            inst.runOnMainSync {
                vm.panel = Panel.None
                vm.owner = key.device
                vm.chats.select(key)
                vm.drafts[key.storage] = "CHAT"
                vm.drafts[vm.draftIdFor(null)] = "BOARD"
                activity.setContent {
                    PilotTheme(vm) {
                        BoardSwipe(vm.selected == null,true) { isBoard,preview ->
                            Box(Modifier.fillMaxSize().onGloballyPositioned { if (isBoard) board=it else chat=it }) {
                                Home(isBoard,preview)
                            }
                        }
                    }
                }
            }
            find("CHAT")
            drag(.2f,.65f) {
                inst.waitForIdleSync()
                inst.runOnMainSync {
                    assertEquals(0f,chat.positionInRoot().x,.5f)
                    assertEquals(Panel.None,vm.panel)
                }
            }
            awaitFrame { vm.panel == Panel.Drawer }
            find("DeepSeek")
            inst.runOnMainSync {
                assertEquals(0f,chat.positionInRoot().x,.5f)
                vm.back()
            }
            find("CHAT")
            lateinit var incoming: LayoutCoordinates
            lateinit var partial: Bitmap
            var offset = 0
            drag(.85f,.23f) {
                awaitFrame { board?.let { it.positionInRoot().x in view.width*.25f..view.width*.6f } == true }
                inst.runOnMainSync {
                    incoming = checkNotNull(board)
                    offset = incoming.positionInRoot().x.roundToInt()
                    assertEquals(key,vm.selected)
                    assertEquals(Panel.None,vm.panel)
                }
                assertFalse(nodes().any { it.text?.toString()=="BOARD" })
                partial = checkNotNull(inst.uiAutomation.takeScreenshot())
            }
            val editor = find("BOARD")
            inst.runOnMainSync {
                assertSame(incoming,board)
                assertEquals(key,vm.boardOrigin)
                assertEquals("CHAT",vm.drafts[key.storage])
            }
            // The preview already contains text at the final editor height, not an empty spacer.
            try {
                var darkest = 255
                var lightest = 0
                for (y in editor.top until editor.bottom) for (x in editor.left until minOf(editor.right,view.width/3)) {
                    val tone = partial.getPixel(x+offset,y) and 255
                    darkest = minOf(darkest,tone)
                    lightest = maxOf(lightest,tone)
                }
                assertTrue("Board draft missing during drag", lightest-darkest > 80)
            } finally { partial.recycle() }
        } finally { inst.runOnMainSync { activity.finish() } }
    }

    @Test fun harnessAndCodexSkipOnlyAfterAFullForegroundHold() {
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        lateinit var pilot:Pilot
        val key=mutableStateOf(ThreadKey("synthetic","sample"))
        val result=java.util.concurrent.LinkedBlockingQueue<Json>()
        val card=json("rpcId" to "r","questions" to listOf(json("id" to "q","question" to "如何前往？",
            "options" to listOf(json("label" to "步行"), json("label" to "骑车")))))
        try {
            inst.runOnMainSync {
                val vm=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(vm) {
                        pilot=vm
                        Box(Modifier.fillMaxSize().background(C.background).systemBarsPadding().padding(14.dp),
                            contentAlignment=androidx.compose.ui.Alignment.BottomCenter) {
                            key(key.value) { RespondPanel(key.value,card,false,vm.foreground) { result.offer(it) } }
                        }
                    }
                }
            }
            for(id in listOf("sample","codex-1")) {
                inst.runOnMainSync { key.value=ThreadKey("synthetic",id) }
                inst.waitForIdleSync()
                val rect=find("长按跳过")
                tap(rect)
                assertTrue(result.isEmpty())
                tap(rect,850) {
                    inst.runOnMainSync {
                        pilot.onForeground(false)
                        pilot.onForeground(true)
                    }
                }
                assertTrue(result.isEmpty())
                tap(rect,850)
                val response=checkNotNull(result.poll(2,java.util.concurrent.TimeUnit.SECONDS))
                assertTrue(card.acceptsResponse(key.value,response))
                assertTrue(response.obj("answer").rows("answers").single().optBoolean("skipConfirmed"))
                assertTrue(result.isEmpty())
            }
        } finally { inst.runOnMainSync { activity.finish() } }
    }

    @Test fun boardWrapsLongWorkspaceAndOnlyPlacesCompleteRecentRows() {
        val activity = inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val height = mutableStateOf(206.dp)
        val host = Device(json("instanceId" to "board", "deviceId" to "phone", "name" to "Codex"))
        val folder = Workspace.parse(host.id, json("id" to "project", "title" to "远程中继安卓客户端与桌面端的联调测试工作区".repeat(2)))
        val rows = (1..3).map { i ->
            Conversation(ThreadKey(host.id,"codex-$i"),"Recent $i",folder.id,"",1000L-i,false,null,"")
        }
        try {
            inst.runOnMainSync {
                val p = ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    if (!p.ready) return@setContent
                    LaunchedEffect(Unit) {
                        p.devices.add(host)
                        p.owner = host.id
                        p.catalogs[host.id] = Catalog(rows,listOf(folder))
                    }
                    PilotTheme(p) {
                        CompositionLocalProvider(LocalDensity provides Density(LocalDensity.current.density, 1f)) {
                            Column(Modifier.systemBarsPadding().width(320.dp)) {
                                Box(Modifier.height(height.value)) { Board(preview = true) }
                                ProjectSelectors()
                            }
                        }
                    }
                }
            }
            find("Recent 2")
            assertTrue(find(folder.title).height() > find(host.name).height())
            assertFalse(nodes().any { it.contentDescription?.startsWith("Recent 3,") == true })
            inst.runOnMainSync { height.value = 252.dp }
            find("Recent 3")
        } finally { inst.runOnMainSync { activity.finish() } }
    }

    @Test fun reviewPlanToolAndApplicationAccessWithoutSendingToAHost() {
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val card=mutableStateOf(Json())
        val result=java.util.concurrent.LinkedBlockingQueue<Json>()
        fun pick(label:String):Json {
            tap(find(label))
            return checkNotNull(result.poll(2,java.util.concurrent.TimeUnit.SECONDS))
        }
        fun show(row:Json) {
            inst.runOnMainSync {card.value=row}
            inst.waitForIdleSync()
        }
        fun question(row:Json)=json("rpcId" to "q-1","questions" to listOf(row))
        fun options(vararg choices:String)=choices.map {json("label" to it)}
        try {
            inst.runOnMainSync {
                val p=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(p) {
                        Box(Modifier.fillMaxSize().background(C.background).systemBarsPadding().padding(14.dp),
                            contentAlignment=androidx.compose.ui.Alignment.BottomCenter) {
                            key(card.value) {
                                RespondPanel(ThreadKey("synthetic","sample"),card.value,false,true) {result.offer(it)}
                            }
                        }
                    }
                }
            }
            show(question(json("id" to "plan","question" to "开始吗？","detail" to "# 周末计划\n\n先确认路线，再整理清单。",
                "options" to options("继续修改","开始执行"),"intent" to json("kind" to "plan-review","approve" to "开始执行"))))
            find("周末计划")
            snap("plan-review")
            assertEquals(listOf("继续修改"),pick("要求修改").obj("answer").rows("answers").single().strings("selected"))
            assertEquals(listOf("开始执行"),pick("同意执行").obj("answer").rows("answers").single().strings("selected"))
            show(question(json("id" to "app","question" to "Allow?","options" to options("仅本次允许","拒绝","始终拒绝"),
                "intent" to json("kind" to "approval","approve" to "仅本次允许","reject" to "拒绝",
                    "subject" to json("name" to "示例应用"),"display" to json("question" to json("zh" to "可以查看此应用吗？"))))))
            find("可以查看此应用吗？")
            snap("app-access")
            assertEquals(listOf("拒绝"),pick("拒绝").obj("answer").rows("answers").single().strings("selected"))
            show(json("rpcId" to "ap","approvalId" to "tool","reason" to "读取示例目录","command" to "git status"))
            find("git status")
            find("读取示例目录")
            snap("tool-access")
            tap(find("拒绝"))
            find("填一句拒绝理由（可选）")
            assertTrue(result.isEmpty())
            assertEquals("rejected",pick("拒绝").str("outcome"))
        } finally {
            inst.runOnMainSync {activity.finish()}
            inst.waitForIdleSync()
        }
    }

    @Test fun showBilledUsageAndSelectRealCalendarPoints() {
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val dates=(1..14).map {"2026-12-"+it.toString().padStart(2,'0')}
        val data=UsageReport.parse("sample",json("range" to "30d",
            "kpi" to json("turns" to 7,"steps" to 36,"sessions" to 3,"uncachedInputTokens" to 105,
                "cacheReadTokens" to 630,"cacheWriteTokens" to 315,"outputTokens" to 735,"activeMs" to 4530000),
            "days" to dates.mapIndexed {i,day ->json("day" to day,"uncachedInputTokens" to i+1,
                "cacheReadTokens" to 6*(i+1),"cacheWriteTokens" to 3*(i+1),"outputTokens" to 7*(i+1),"requests" to 2)},
            "heatmap" to dates.mapIndexed {i,day->json("day" to day,"tokens" to (i+1)*17)},
            "composition" to json("systemTokens" to 800,"toolsTokens" to 2700,"messageTokens" to 4300)))
        try {
            inst.runOnMainSync {
                val p=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(p) {
                        Column(Modifier.fillMaxSize().background(C.background).systemBarsPadding()
                            .verticalScroll(rememberScrollState()).padding(14.dp),verticalArrangement=Arrangement.spacedBy(8.dp)) {
                            DailyUsage(data)
                            UsageHeat(data)
                            UsageSummary(data)
                        }
                    }
                }
            }
            find("60%")
            tap(find("2026-12-01  17",true))
            find("2026-12-08 · 136 token",true)
            tap(find("2 周合计",true))
            find("2026-12-11 · 187 token",true)
            snap("usage")
        } finally {
            inst.runOnMainSync {activity.finish()}
            inst.waitForIdleSync()
        }
    }

    @Test fun markdownRendersInteractiveChartsFormsAndSortableTables() {
        check(ctx.packageName.endsWith(".nativeqa"))
        val activity=inst.startActivitySync(Intent(ctx,MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as MainActivity
        val current=mutableStateOf("")
        val key=ThreadKey("sample-device","sample-message")
        val chart="""{"items":[{"type":"chart","title":"出行开支","kind":"bars",
            "labels":["周一","周二","周三","周四","周五"],
            "series":[{"name":"交通","data":[30,10,55,23,18]},{"name":"餐饮","data":[23,36,47,51,32]}]},
            {"type":"chart","title":"周末安排","kind":"donut","data":[{"label":"游览","value":5},
            {"label":"交通","value":2},{"label":"休息","value":3}]}]}"""
        val form="""{"items":[{"type":"card","title":"出行设置","items":[
            {"type":"switch","label":"显示预算","name":"budget","value":false},
            {"type":"stat","label":"车票价格","unit":" 元","value":"56","when":{"field":"budget","op":"checked"}},
            {"type":"choices","label":"优先方式","name":"mode","options":["自驾","公交","高铁"]}]},
            {"type":"table","title":"里程明细","columns":["站点","路程"],"rows":[["北站",13],["西湖",8],["灵隐",16]]}]}"""
        fun render(json:String) {
            inst.runOnMainSync { current.value="~~~dsh-ui\n$json\n~~~" }
            inst.waitForIdleSync()
        }
        try {
            inst.runOnMainSync {
                val p=ViewModelProvider(activity)[Pilot::class.java]
                activity.setContent {
                    PilotTheme(p) {
                        Column(Modifier.fillMaxSize().background(C.background).systemBarsPadding()
                            .verticalScroll(rememberScrollState()).padding(20.dp)) {
                            Markdown(current.value,key)
                        }
                    }
                }
            }
            render(chart)
            find("出行开支")
            find("周末安排")
            val bars=find("周一",true)
            snap("chart")
            tap(bars)
            find("周三")
            find("交通  55")
            snap("chart-selected")
            render(form)
            val check=find("显示预算")
            tap(check)
            find("车票价格")
            tap(find("高铁"))
            val oldA=find("北站")
            val oldB=find("西湖")
            assertTrue(oldA.centerY()<oldB.centerY())
            tap(find("路程"))
            find("路程 ↑")
            assertTrue(find("西湖").centerY()<find("北站").centerY())
            snap("form")
            render("""{"type":"scene3d","title":"几何组合","meshes":[
                {"shape":"torus","size":2,"position":[0,0,0],"rotation":[0.8,0,0],"color":"#3175df"},
                {"shape":"sphere","size":0.65,"position":[0,0.32,0],"color":"#f58736"},
                {"shape":"box","size":[0.6,0.6,0.6],"rotation":[0,0.4,0.2],"position":[-1.15,-0.76,0.2],"color":"#14ad8a"}]}""")
            find("几何组合")
            SystemClock.sleep(480)
            snap("scene")
            rotateAndReset()
            render("""{"items":[{"type":"mermaid","source":"flowchart TD\nA[开始] --> B{下雨吗}\nB -->|是| C[乘公交]\nB -->|否| D[步行]"},
                {"type":"mermaid","source":"sequenceDiagram\nparticipant a as 手机\nparticipant b as 电脑\na->>b: 读取进度\nb-->>a: 已完成"},
                {"type":"svg","source":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 30\"><path fill=\"#1a8a76\" d=\"M0,25L20,10L60,20L90,2L120,14V30H0Z\"/></svg>"}]}""")
            find("下雨吗")
            find("乘公交")
            find("读取进度")
            find("SVG")
            snap("diagrams")
        } finally {
            inst.runOnMainSync {activity.finish()}
            inst.waitForIdleSync()
        }
    }
}
