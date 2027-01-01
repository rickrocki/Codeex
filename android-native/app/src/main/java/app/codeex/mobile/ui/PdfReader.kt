package app.codeex.mobile.ui

import android.graphics.Bitmap
import android.os.Build
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.*
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import app.codeex.mobile.core.FileRanges
import app.codeex.mobile.files.*
import kotlinx.coroutines.*
import java.io.File

@Composable
internal fun PdfReader(ranges:FileRanges?,file:File?,fallback:()->Unit) {
    val context=LocalContext.current
    val tr=LocalWords.current
    val remote=remember(ranges) {ranges?.let(::SeekableFile)}
    val useFull by rememberUpdatedState(fallback)
    var failed by remember(ranges,file) {mutableStateOf(false)}
    var document by remember(ranges,file) {mutableStateOf<PdfPages?>(null)}
    DisposableEffect(remote) { onDispose { remote?.close() } }
    LaunchedEffect(ranges,file) {
        var opened:PdfPages?=null
        try {
            withContext(Dispatchers.IO) {
                opened=if(remote!=null && Build.VERSION.SDK_INT>=26) PdfPages.open(context,remote)
                    else PdfPages.open(requireNotNull(file))
            }
            require(opened!!.count>0)
            document=opened
            awaitCancellation()
        } catch(e:CancellationException) {throw e}
        catch(_:Exception) {failed=true;if (remote!=null) useFull()}
        finally {
            opened?.cancelReads()
            withContext(NonCancellable+Dispatchers.IO) {opened?.close()}
        }
    }
    val pages=document
    if(pages==null) {
        Box(Modifier.fillMaxSize(),contentAlignment=Alignment.Center) {
            if(failed && file!=null) Column(horizontalAlignment=Alignment.CenterHorizontally) {
                Label(tr(R.string.extra_file_failed),14,C.sub)
                TextButton(onClick={context.viewer(file)}) {Label(tr(R.string.pilot_file_open_external),14,C.accent)}
            } else CircularProgressIndicator()
        }
        return
    }
    val position=rememberLazyListState()
    val scope=rememberCoroutineScope()
    var zoom by remember {mutableFloatStateOf(1f)}
    var pan by remember {mutableStateOf(Offset.Zero)}
    val transform=rememberTransformableState { factor,movement,_->
        zoom=(zoom*factor).coerceIn(1f,5f)
        pan=if(zoom<=1f) Offset.Zero else pan+movement
    }
    val current by remember(position,pages) { derivedStateOf {
        val visible=position.layoutInfo
        // A short final page is entirely visible below the previous page's tail.
        if (!position.canScrollForward && position.canScrollBackward) pages.count-1
        else visible.visibleItemsInfo.maxByOrNull { page ->
            minOf(page.offset+page.size,visible.viewportEndOffset)-maxOf(page.offset,visible.viewportStartOffset)
        }?.index ?: position.firstVisibleItemIndex
    } }
    Box(Modifier.fillMaxSize().background(C.soft)) {
        LazyColumn(Modifier.fillMaxSize().transformable(transform,canPan={zoom>1f})
            .pointerInput(pages) {detectTapGestures(onDoubleTap={
                zoom=if(zoom>1f) 1f else 2f;pan=Offset.Zero
            })}.graphicsLayer {
                scaleX=zoom;scaleY=zoom
                val dx=size.width*(zoom-1f)/2
                val dy=size.height*(zoom-1f)/2
                translationX=pan.x.coerceIn(-dx,dx)
                translationY=pan.y.coerceIn(-dy,dy)
            },state=position,verticalArrangement=Arrangement.spacedBy(10.dp),
            contentPadding=PaddingValues(bottom=52.dp),userScrollEnabled=zoom<=1f) {
            items(pages.count) { i ->
                var attempt by remember { mutableIntStateOf(0) }
                var error by remember(attempt) {mutableStateOf(false)}
                val image by produceState<Bitmap?>(null,pages,i,attempt) {
                    try { value=withContext(Dispatchers.IO) { pages.render(i,1450) } }
                    catch(e:CancellationException) { throw e }
                    catch(_:Exception) { error=true;if(remote!=null) useFull() }
                }
                image?.let {
                    Image(it.asImageBitmap(),"${i+1} / ${pages.count}",Modifier.fillMaxWidth(),contentScale=ContentScale.FillWidth)
                } ?: Box(Modifier.fillMaxWidth().height(390.dp),contentAlignment=Alignment.Center) {
                    if(error) TextButton(onClick={attempt++}) {Label(tr(R.string.ui_common_retry),14,C.accent)}
                    else CircularProgressIndicator()
                }
            }
        }
        Row(Modifier.align(Alignment.BottomCenter).padding(bottom=8.dp)
            .background(C.card.copy(alpha=.92f),RoundedCornerShape(20.dp)).padding(horizontal=12.dp),
            verticalAlignment=Alignment.CenterVertically) {
            fun go(i:Int) {
                zoom=1f;pan=Offset.Zero
                scope.launch {position.scrollToItem(i.coerceIn(0,pages.count-1))}
            }
            Action(R.drawable.ic_arrowleftoutline18,tr(R.string.extra_file_find_prev),15,C.accent,32) {go(current-1)}
            Label("${current+1} / ${pages.count}",13,C.sub,modifier=Modifier.padding(horizontal=8.dp))
            Action(R.drawable.ic_chevronrightoutline14,tr(R.string.extra_file_find_next),15,C.accent,32) {go(current+1)}
        }
    }
}
