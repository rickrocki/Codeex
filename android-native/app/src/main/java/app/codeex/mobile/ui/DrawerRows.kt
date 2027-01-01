package app.codeex.mobile.ui

import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.detectDragGesturesAfterLongPress
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.unit.*
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupPositionProvider
import androidx.compose.ui.window.PopupProperties
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.state.*
import kotlin.math.roundToInt

internal fun Modifier.drawerDrag(active:Boolean, id:String, order:List<String>, move:(String)->Unit, menu:()->Unit):Modifier {
    if (!active) return this
    return composed {
        val currentMove by rememberUpdatedState(move)
        val currentMenu by rememberUpdatedState(menu)
        val touch=LocalHapticFeedback.current
        val feedback=P.options.enabled("haptic")
        var dragging by remember { mutableStateOf(false) }
        var offset by remember { mutableFloatStateOf(0f) }
        val first=order.indexOf(id)
        fun stop() { dragging=false;offset=0f }
        this.zIndex(if (dragging) 10f else 0f).graphicsLayer {
            translationY=offset
            alpha=if (dragging) .8f else 1f
        }.pointerInput(id,order,feedback) {
            detectDragGesturesAfterLongPress(
                onDragStart={
                    dragging=true
                    if(feedback) touch.performHapticFeedback(HapticFeedbackType.LongPress)
                },
                onDrag={ change,delta ->
                    change.consume()
                    offset+=delta.y
                },
                onDragCancel={ stop() },
                onDragEnd={
                    val shift=(offset/size.height.coerceAtLeast(1)).roundToInt()
                    val small=kotlin.math.abs(offset)<10.dp.toPx()
                    stop()
                    if(small) currentMenu()
                    else if (first>=0) {
                        val target=(first+shift).coerceIn(0,order.lastIndex)
                        if (target!=first) currentMove(order[target])
                    }
                })
        }
    }
}

private object NearRow : PopupPositionProvider {
    override fun calculatePosition(anchorBounds:IntRect,windowSize:IntSize,layoutDirection:LayoutDirection,popupContentSize:IntSize):IntOffset {
        val x=anchorBounds.right-popupContentSize.width
        val y=if (anchorBounds.bottom+popupContentSize.height<windowSize.height) anchorBounds.bottom
            else anchorBounds.top-popupContentSize.height
        return IntOffset(x.coerceIn(0,(windowSize.width-popupContentSize.width).coerceAtLeast(0)),
            y.coerceIn(0,(windowSize.height-popupContentSize.height).coerceAtLeast(0)))
    }
}

@Composable
private fun RowMenu(content:@Composable ColumnScope.(()->Unit)->Unit) {
    val tr=LocalWords.current
    var visible by remember { mutableStateOf(false) }
    val close={visible=false}
    val shape=RoundedCornerShape(14.dp)
    Box {
        Action(R.drawable.ic_ellipsisoutline16,tr(R.string.extra_session_more),14,C.sub,29) { visible=true }
        if (visible) Popup(popupPositionProvider=NearRow,onDismissRequest=close,
            properties=PopupProperties(focusable=true)) {
            Column(Modifier.widthIn(min=137.dp,max=216.dp).width(IntrinsicSize.Max)
                .shadow(8.dp,shape).background(C.menu,shape).border(.6.dp,C.border,shape).clip(shape)
                .verticalScroll(rememberScrollState()).padding(vertical=6.dp)) { content(close) }
        }
    }
}

@Composable
private fun Choice(name:String,close:()->Unit,run:()->Unit) {
    Box(Modifier.fillMaxWidth().heightIn(min=46.dp).clickable { close();run() }
        .padding(vertical=10.dp,horizontal=14.dp),contentAlignment=Alignment.CenterStart) {
        Label(name,14,C.text,lines=2)
    }
}

@Composable
internal fun SessionMore(row:Conversation) {
    val p=P
    val tr=LocalWords.current
    val context=LocalContext.current
    var tags by remember { mutableStateOf(false) }
    var rename by remember { mutableStateOf(false) }
    RowMenu { close ->
        Choice(tr(R.string.ui_tasknotifications_title),close) { p.action=row;p.panel=Panel.SessionAlerts }
        Choice(tr(R.string.extra_select_tag),close) { tags=true }
        Choice(tr(R.string.extra_session_rename),close) { rename=true }
        Choice(tr(R.string.extra_session_duplicated),close) { p.mutate(row,"/session/fork") }
        Choice(tr(R.string.extra_session_copyid),close) {
            context.copyText(row.key.session)
            p.toast(tr(R.string.extra_session_copied))
        }
    }
    if(tags) EditTags(listOf("tag-session-${row.key.storage}")) { tags=false }
    if(rename) AskText(tr(R.string.extra_session_rename),row.title,"",tr(R.string.ui_common_save),{rename=false}) {
        rename=false; p.mutate(row,"/session/rename","title" to it)
    }
}

@Composable
internal fun ProjectMore(ws: Workspace,order:LocalOrder) {
    val p=P
    val tr=LocalWords.current
    var remove by remember { mutableStateOf(false) }
    var rename by remember { mutableStateOf(false) }
    RowMenu { close ->
        Choice(tr(R.string.ui_tasknotifications_title),close) { p.overrideWorkspace=ws;p.panel=Panel.WorkspaceAlerts }
        Choice(tr(if (ws.id in order.pins) R.string.extra_ws_unpin else R.string.extra_ws_pin),close) {
            p.options.set("order/${ws.device}",order.toggle(ws.id).encoded())
        }
        if (ws.git) Choice("Git",close) {
            p.overrideWorkspace=ws;p.target=ws.device;p.fileStart=ws.path;p.show(Route.Git)
        }
        Choice(tr(R.string.extra_session_rename),close) { rename=true }
        Choice(tr(R.string.extra_ws_delete),close) { remove=true }
    }
    if (rename) AskText(tr(R.string.extra_ws_rename),ws.title,"",tr(R.string.ui_common_save),{rename=false}) {
        rename=false;p.editProject(ws,it)
    }
    if (remove) Confirm(tr(R.string.extra_ws_delete),tr(R.string.pilot_workspace_remove_check,ws.title),
        tr(R.string.ui_common_delete),{remove=false}) { remove=false;p.editProject(ws,null) }
}
