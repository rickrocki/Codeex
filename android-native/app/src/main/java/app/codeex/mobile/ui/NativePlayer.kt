package app.codeex.mobile.ui

import android.graphics.SurfaceTexture
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.os.Build
import android.view.Surface
import android.view.TextureView
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.*
import androidx.lifecycle.compose.LocalLifecycleOwner
import app.codeex.mobile.R
import app.codeex.mobile.core.*
import app.codeex.mobile.files.*
import java.io.File
import kotlinx.coroutines.*

/** Keep all player callbacks on the main looper. DataSource reads happen on codec workers. */
@Composable
internal fun NativePlayer(entry:RemoteFile,ranges:FileRanges?,local:File?,fallback:()->Unit) {
    val p=P
    val context=LocalContext.current
    val owner=LocalLifecycleOwner.current
    val tr=LocalWords.current
    val source=remember(ranges) {ranges?.let(::SeekableFile)}
    val video=entry.mediaType.startsWith("video/")
    val player=remember(entry,source,local) {MediaPlayer()}
    var playing by remember(player) {mutableStateOf(false)}
    var ready by remember(player) {mutableStateOf(false)}
    var failed by remember(player) {mutableStateOf(false)}
    var aspect by remember(player) {mutableFloatStateOf(16f/9f)}
    var duration by remember(player) {mutableIntStateOf(0)}
    var position by remember(player) {mutableIntStateOf(0)}
    var rate by remember(player) {mutableFloatStateOf(1f)}
    var dragging by remember(player) {mutableStateOf<Int?>(null)}
    var seeking by remember(player) {mutableStateOf(false)}
    var track by remember(entry) {mutableStateOf<List<Caption>?>(null)}
    var expanded by remember(entry) {mutableStateOf(false)}
    val fail by rememberUpdatedState(fallback)
    fun error() {playing=false;ready=false;failed=true;if(source!=null) fail()}
    fun pause() {
        if(ready && playing) runCatching { player.pause() }
        playing=false
    }
    fun start() {
        if(!ready) return
        try {player.start();playing=true}
        catch (_:Exception) {error()}
    }
    fun seek(time:Int) {
        if(!ready) return
        position=time.coerceIn(0,duration)
        seeking=true
        try {
            // The older overload seeks to the preceding keyframe. For sparse
            // keyframes that can put a caption almost an entire cue behind.
            if(Build.VERSION.SDK_INT>=26) player.seekTo(position.toLong(),MediaPlayer.SEEK_CLOSEST)
            else player.seekTo(position)
        } catch (_:IllegalStateException) {seeking=false;error()}
    }
    DisposableEffect(player) {
        var alive=true
        val lifecycle=LifecycleEventObserver {_,event-> if(event==Lifecycle.Event.ON_PAUSE) pause()}
        owner.lifecycle.addObserver(lifecycle)
        player.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA)
            .setContentType(if(video) AudioAttributes.CONTENT_TYPE_MOVIE else AudioAttributes.CONTENT_TYPE_MUSIC).build())
        player.setOnPreparedListener {
            if(alive) {
                duration=it.duration.coerceAtLeast(0);ready=true
                if(owner.lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED)) start()
            }
        }
        player.setOnVideoSizeChangedListener {_,w,h-> if(alive && w>0 && h>0) aspect=w.toFloat()/h }
        player.setOnSeekCompleteListener {if(alive) {seeking=false;position=it.currentPosition.coerceIn(0,duration)}}
        player.setOnCompletionListener { if(alive) {playing=false;position=duration;seeking=false} }
        player.setOnErrorListener {_,_,_-> if(alive) error();true }
        try {
            if(source!=null) player.setDataSource(source) else player.setDataSource(requireNotNull(local).path)
            player.prepareAsync()
        } catch(_:Exception) {error()}
        onDispose {
            alive=false
            owner.lifecycle.removeObserver(lifecycle)
            source?.close()
            player.release()
        }
    }
    LaunchedEffect(player,playing) {
        while(playing && ready) {
            if(dragging==null && !seeking) position=runCatching {player.currentPosition.coerceIn(0,duration)}.getOrDefault(position)
            delay(300)
        }
    }
    LaunchedEffect(entry,expanded) {
        if(!expanded || track!=null) return@LaunchedEffect
        if(entry.canReadRange) for(ext in listOf("srt","vtt")) {
            val path=entry.path.substringBeforeLast('.',entry.path)+".$ext"
            val captions=try {
                val subtitle=RemoteFile(entry.key,path)
                val meta=p.client(entry.key.device).fileInfo(subtitle)
                if(meta.bytes !in 1..3L*1024*1024) continue
                val file=p.fetchFile(subtitle)
                withContext(Dispatchers.Default) {Captions.parse(file.readText())}
            } catch(e:CancellationException) {throw e}
            catch(_:Exception) {continue}
            if(captions.isNotEmpty()) {track=captions;return@LaunchedEffect}
        }
        track=emptyList()
    }
    val subtitles=track.orEmpty()
    val current=Captions.current(subtitles,position)
    Column(Modifier.fillMaxSize().padding(horizontal=14.dp),horizontalAlignment=Alignment.CenterHorizontally) {
        Box(Modifier.weight(1f).fillMaxWidth(),contentAlignment=Alignment.Center) {
            if(failed) {
                Column(horizontalAlignment=Alignment.CenterHorizontally) {
                    Label(tr(R.string.extra_file_media_failure),14,C.warn)
                    if(local!=null) TextButton(onClick={context.viewer(local)}) {Label(tr(R.string.pilot_file_open_external),14,C.blue)}
                }
            } else if(video) {
                AndroidView(modifier=Modifier.aspectRatio(aspect.coerceIn(.2f,5f)).background(androidx.compose.ui.graphics.Color.Black),
                    factory={ctx->TextureView(ctx).apply {
                        surfaceTextureListener=object :TextureView.SurfaceTextureListener {
                            private var output:Surface?=null
                            override fun onSurfaceTextureAvailable(texture:SurfaceTexture,w:Int,h:Int) {
                                output=Surface(texture)
                                runCatching {player.setSurface(output)}
                            }
                            override fun onSurfaceTextureDestroyed(texture:SurfaceTexture):Boolean {
                                runCatching {player.setSurface(null)}
                                output?.release();output=null
                                return true
                            }
                            override fun onSurfaceTextureUpdated(texture:SurfaceTexture) {}
                            override fun onSurfaceTextureSizeChanged(texture:SurfaceTexture,w:Int,h:Int) {}
                        }
                    }})
            } else if(ready) Column(horizontalAlignment=Alignment.CenterHorizontally) {
                Glyph(R.drawable.ic_audiooutline16,62,C.accent)
                Label(entry.name,16,weight=FontWeight.SemiBold,modifier=Modifier.padding(16.dp),lines=2)
            }
            if(!failed && !ready) CircularProgressIndicator()
            if(current>=0) Label(subtitles[current].text,15,androidx.compose.ui.graphics.Color.White,
                modifier=Modifier.align(Alignment.BottomCenter).padding(10.dp)
                    .background(androidx.compose.ui.graphics.Color.Black.copy(alpha=.73f),RoundedCornerShape(7.dp)).padding(8.dp),lines=4)
        }
        if(expanded) {
            BackHandler { expanded=false }
            val list=rememberLazyListState()
            LaunchedEffect(current) {if(current>=0 && !list.isScrollInProgress) list.scrollToItem(current)}
            if(track==null) LinearProgressIndicator(Modifier.fillMaxWidth())
            else if(subtitles.isEmpty()) Label(tr(R.string.extra_media_empty),14,C.sub,modifier=Modifier.padding(vertical=12.dp))
            else LazyColumn(Modifier.fillMaxWidth().weight(.85f).background(C.card,RoundedCornerShape(12.dp)),state=list) {
                itemsIndexed(subtitles) { index,caption ->
                    Row(Modifier.fillMaxWidth().clickable { seek(caption.start);start() }.padding(11.dp)) {
                        Label(mediaTime(caption.start),12,C.sub,modifier=Modifier.padding(end=12.dp))
                        Label(caption.text,14,if(index==current) C.accent else C.text)
                    }
                }
            }
        }
        Slider((dragging ?: position).toFloat().coerceIn(0f,duration.toFloat()),{dragging=it.toInt()},
            valueRange=0f..duration.coerceAtLeast(1).toFloat(),enabled=ready && duration>0,
            onValueChangeFinished={dragging?.let(::seek);dragging=null})
        Row(Modifier.fillMaxWidth().padding(bottom=12.dp),verticalAlignment=Alignment.CenterVertically,
            horizontalArrangement=Arrangement.SpaceBetween) {
            Action(if(playing) R.drawable.ic_pauseoutline16 else R.drawable.ic_playoutline16,
                tr(if(playing) R.string.extra_media_pause else R.string.extra_genui_chartplay),21,C.blue) {
                if(playing) pause() else {if(position>=duration) seek(0);start()}
            }
            Label("${mediaTime(dragging ?: position)} / ${mediaTime(duration)}",12,C.sub)
            TextButton(enabled=ready,onClick={
                val speed=when(rate) {1f->1.25f;1.25f->1.5f;1.5f->2f;2f->.75f;else->1f}
                runCatching {
                    player.playbackParams=player.playbackParams.setSpeed(speed)
                    if(!playing) player.pause()
                    rate=speed
                }
            }) {Label("$rate×",13,C.accent)}
            TextButton(onClick={expanded=!expanded}) {
                Label(tr(R.string.extra_media_captions),13,if(expanded) C.accent else C.sub,lines=1)
            }
        }
    }
}

internal val RemoteFile.mediaType get()=mime.takeIf { it.startsWith("video/") || it.startsWith("audio/") }
    ?: mimeOf(name)
internal val RemoteFile.isMedia get()=mediaType.startsWith("video/") || mediaType.startsWith("audio/")
