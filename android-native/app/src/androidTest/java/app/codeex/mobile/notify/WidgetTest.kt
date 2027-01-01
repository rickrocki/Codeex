package app.codeex.mobile.notify

import android.widget.FrameLayout
import android.widget.TextView
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import app.codeex.mobile.R
import app.codeex.mobile.core.json
import app.codeex.mobile.core.ThreadKey
import android.app.NotificationManager
import android.content.ComponentName
import android.os.Build
import android.os.SystemClock
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class WidgetTest {
    @Test fun notificationActionsBindOnlyToTheCurrentRequestAndWidgetComponentIsStable() {
        val app=InstrumentationRegistry.getInstrumentation().targetContext
        val mgr=app.getSystemService(NotificationManager::class.java)
        Alerts.setup(app)
        val widget=ComponentName(app,"com.dsh.mobile.StatusWidgetProvider")
        assertFalse(app.packageManager.getReceiverInfo(widget,0).exported)
        assertFalse(app.packageManager.getReceiverInfo(ComponentName(app,TaskResponseReceiver::class.java),0).exported)
        assertEquals("dsh_task_done",Alerts.channel("done"))
        assertEquals("dsh_task_attention",Alerts.channel("questions"))
        assertEquals("dsh_task_keepalive",Alerts.channel("monitor"))
        if(Build.VERSION.SDK_INT>=26) for(id in Alerts.channels.keys)
            assertNotNull(mgr.getNotificationChannel(Alerts.channel(id)))
        if(!mgr.areNotificationsEnabled()) return
        val key=ThreadKey("test-local","notification-sample")
        fun send(rpc:String) {
            val prompt=json("id" to "sample","question" to "选择日期","options" to listOf(json("label" to "周六")))
            val card=json("type" to "question/requested","rpcId" to rpc,"questions" to listOf(prompt))
            val row=json("sessionId" to key.session,"title" to "私密会话","pendingInteraction" to "question","pendingCard" to card)
            Alerts.send(app,key,"测试提问",true,row)
            val start=SystemClock.uptimeMillis()
            while(!Alerts.isCurrent(app,key,rpc) && SystemClock.uptimeMillis()-start<3000) SystemClock.sleep(50)
            assertTrue(Alerts.isCurrent(app,key,rpc))
        }
        try {
            send("request-1")
            val notification=mgr.activeNotifications.first {it.tag==key.storage}.notification
            assertEquals("选择日期",notification.extras.getCharSequence(android.app.Notification.EXTRA_TEXT).toString())
            assertFalse(notification.extras.toString().contains("私密会话"))
            assertEquals(2,notification.actions.size)
            assertEquals("周六",notification.actions[0].title.toString())
            assertNotNull(notification.actions[1].remoteInputs)
            if(Build.VERSION.SDK_INT>=31) {
                assertTrue(notification.actions.all {it.isAuthenticationRequired})
                assertTrue(notification.actions[0].actionIntent.isImmutable)
                assertFalse(notification.actions[1].actionIntent.isImmutable)
            }
            send("request-2")
            Alerts.clearIfCurrent(app,key,"request-1")
            assertTrue(Alerts.isCurrent(app,key,"request-2"))
        } finally {Alerts.clear(app,key)}
    }

    @Test fun remoteViewsAndAllTaskFramesInflate() {
        val harness = InstrumentationRegistry.getInstrumentation()
        val app = harness.targetContext
        val state = json("running" to 3,"pending" to 2,"time" to System.currentTimeMillis())
        harness.runOnMainSync {
            val widget = StatusWidget.views(app,state).apply(app,FrameLayout(app))
            val summary = widget.findViewById<TextView>(R.id.widget_summary).text.toString()
            assertTrue(summary.contains("3") && summary.contains("2"))
            assertTrue(widget.findViewById<TextView>(R.id.widget_updated).text.isNotBlank())
            for (index in 0 until 5) {
                assertEquals(96,IslandArt.draw(true,index,true).width)
                assertEquals(192,IslandArt.draw(false,index,false).height)
            }
        }
    }
}
