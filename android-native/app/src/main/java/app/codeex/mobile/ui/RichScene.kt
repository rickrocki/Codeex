package app.codeex.mobile.ui

import android.graphics.Bitmap
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.*
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.rich.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

@Composable
internal fun NativeScene(data:Json) {
    val model=remember(data) { SceneModel.read(data) }
    if (model==null) {CodeBox("scene3d",data.toString(2));return}
    val tr=LocalWords.current
    val camera=data.obj("camera")
    val initial=remember(data) { Camera((camera.opt("yaw").number()?.toFloat() ?: .48f),
        (camera.opt("pitch").number()?.toFloat() ?: .35f).coerceIn(-1.55f,1.55f),
        (camera.opt("zoom").number()?.toFloat() ?: 1f).coerceIn(.32f,3.2f)) }
    var view by remember(data) { mutableStateOf(initial) }
    var size by remember { mutableStateOf(IntSize.Zero) }
    var image by remember(data) { mutableStateOf<ImageBitmap?>(null) }
    val shape=RoundedCornerShape(12.dp)
    LaunchedEffect(model,size) {
        if (size.width<1 || size.height<1) return@LaunchedEffect
        suspend fun draw(camera:Camera,limit:Int) {
            val factor=minOf(1f,limit.toFloat()/maxOf(size.width,size.height))
            val width=(size.width*factor).toInt().coerceIn(1,limit)
            val height=(size.height*factor).toInt().coerceIn(1,limit)
            image=withContext(Dispatchers.Default) {
                Bitmap.createBitmap(model.raster(width,height,camera),width,height,Bitmap.Config.ARGB_8888).asImageBitmap()
            }
        }
        var full:Job?=null
        snapshotFlow { view }.conflate().collect { camera ->
            full?.cancel()
            draw(camera,345)
            full=launch {delay(120);draw(camera,900)}
        }
    }
    Column(Modifier.fillMaxWidth().clip(shape).background(C.card).padding(12.dp)) {
        if(data.str("title").isNotEmpty()) Label(data.str("title"),15,weight=FontWeight.SemiBold)
        Box(Modifier.fillMaxWidth().height(data.optInt("height",235).coerceIn(145,420).dp)
            .clip(shape).background(colorHint(data.str("background"),C.card)).onSizeChanged {size=it}
            .pointerInput(model) { detectTapGestures(onDoubleTap={ view=initial }) }
            .pointerInput(model) {
                detectTransformGestures {_,delta,zoom,_ ->
                    val span=minOf(this.size.width,this.size.height).toFloat().coerceAtLeast(1f)
                    view=Camera((view.yaw+delta.x*4f/span)%6.283185f,
                        (view.pitch+delta.y*4f/span).coerceIn(-1.55f,1.55f),
                        (view.zoom*zoom).coerceIn(.32f,3.2f))
                }
            },contentAlignment=Alignment.Center) {
            image?.let { Image(it,tr(R.string.extra_scene_drag),Modifier.fillMaxSize(),contentScale=ContentScale.FillBounds) }
        }
        Row(verticalAlignment=Alignment.CenterVertically) {
            Label(tr(R.string.extra_scene_drag),12,C.muted,modifier=Modifier.weight(1f))
            Action(R.drawable.ic_reloadoutline16,tr(R.string.ui_common_refresh),15,C.accent,32) {view=initial}
        }
    }
}
