package app.codeex.mobile.ui

import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.*
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.state.*
import kotlin.math.roundToInt

internal val LocalWideHome=compositionLocalOf {false}
internal val LocalChatWidth=compositionLocalOf {360.dp}

@Composable
internal fun AdaptiveHome() {
    val p=P
    val widthDp=pilotWindowWidth()
    val wide=widthDp>=600
    val board = p.selected == null && !p.draftMode
    val middle=if(p.options.contains("middle")) "middle" else "font"
    if(!wide) {
        LaunchedEffect(Unit) {p.tabletSidebar=true;p.tabletFiles=false}
        CompositionLocalProvider(LocalChatWidth provides widthDp.dp) {
            BoardSwipe(board, p.options.enabled("swipe")) { page, preview ->
                Scale(p.options.scale(middle)) { Home(page, preview) }
            }
        }
        return
    }
    val focus=LocalFocusManager.current
    val sheet=RoundedCornerShape(26.dp)
    val c=C
    val layout=if(p.panel==Panel.More || p.panel==Panel.Outline) Modifier.blur(10.dp) else Modifier
    LaunchedEffect(p.panel) {
        if(p.panel==Panel.Drawer) {p.tabletSidebar=true;p.panel=Panel.None}
    }
    BackHandler(p.tabletBoard && p.panel==Panel.None && !p.tabletFiles && p.query==null) {p.home()}
    BoxWithConstraints(Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.displayCutout.only(WindowInsetsSides.Horizontal))
        .background(c.card).then(layout)) {
        val side=(widthDp*.34f).roundToInt().coerceIn(240,320).dp.coerceAtMost((maxWidth-305.dp).coerceAtLeast(0.dp))
        val duration=if(p.options.enabled("motion")) 230 else 0
        val left by animateDpAsState(if(p.tabletSidebar) side else 0.dp,tween(duration),label="sidebar width")
        val room=maxWidth-left
        val project=p.workspaceRow?.takeIf {it.path.isNotBlank() && it.device==p.owner &&
            (p.selected==null || p.conversation?.workspace==it.id)}
        val files=p.tabletFiles && project!=null
        val fileColumn=(room*.38f).coerceIn(270.dp,450.dp).coerceAtMost((room-312.dp).coerceAtLeast(0.dp))
        val right=if(files) fileColumn else 0.dp
        val chatWidth=(room-right).coerceAtLeast(1.dp)
        val swipe=p.options.enabled("swipe")
        val projectKey=project?.id
        LaunchedEffect(files,room) {
            if(files && room<582.dp) p.tabletSidebar=false
            if(p.tabletFiles && project==null) p.tabletFiles=false
        }
        BackHandler(files && right<268.dp && p.panel==Panel.None) {p.tabletFiles=false}
        Row(Modifier.fillMaxSize()) {
            Box(Modifier.width(left).fillMaxHeight().clipToBounds()) {
                if(left>0.dp) Box(Modifier.requiredWidth(side).fillMaxHeight().align(Alignment.CenterEnd)) {
                    Scale(p.options.scale(if(p.options.contains("left")) "left" else "font")) { Sidebar(true) }
                }
            }
            Box(Modifier.fillMaxHeight().weight(1f).shadow(12.dp,sheet,ambientColor=c.shadow,spotColor=c.shadow)
                .clip(sheet).background(c.background)
                .pointerInput(swipe,projectKey,p.tabletSidebar,files) {
                    if(!swipe) return@pointerInput
                    var dx=0f
                    var start=0f
                    detectHorizontalDragGestures(
                        onDragStart={start=it.x;dx=0f},
                        onHorizontalDrag={_,distance->dx+=distance},
                        onDragEnd={
                            if(dx>60.dp.toPx()) {
                                focus.clearFocus()
                                if(files) p.tabletFiles=false else p.tabletSidebar=true
                            } else if(dx< -60.dp.toPx()) {
                                focus.clearFocus()
                                if(start>size.width*.69f && projectKey!=null) p.tabletFiles=true
                                else p.tabletSidebar=false
                            }
                        }
                    )
                }) {
                CompositionLocalProvider(LocalWideHome provides true,LocalChatWidth provides chatWidth) {
                    Scale(p.options.scale(middle)) {Home(board)}
                }
            }
            if(files && right>=268.dp) {
                Box(Modifier.width(right).fillMaxHeight()) {
                    Scale(p.options.scale(if(p.options.contains("right")) "right" else "font")) {
                        key(project.device,project.id) {BrowseWorkspace(project.device,project)}
                    }
                }
            }
        }
    }
}

@Composable
internal fun WideWelcome() {
    Box(Modifier.fillMaxSize(),contentAlignment=Alignment.Center) {
        Row(Modifier.offset(y=5.dp),verticalAlignment=Alignment.CenterVertically) {
            Box(Modifier.size(44.dp).background(Color.White,RoundedCornerShape(12.dp)),contentAlignment=Alignment.Center) {
                Image(painterResource(R.drawable.ic_launcher_foreground),null,Modifier.size(44.dp))
            }
            Label("Pilot",27,C.text,FontWeight.Medium,Modifier.padding(start=10.dp),height=34)
            Label("Beta",8,C.blue,FontWeight.SemiBold,Modifier.offset(x=(-18).dp,y=(-24).dp)
                .background(C.bubble,RoundedCornerShape(5.dp)).padding(horizontal=5.dp,vertical=1.dp))
        }
    }
}
