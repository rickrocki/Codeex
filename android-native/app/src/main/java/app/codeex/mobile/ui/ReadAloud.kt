package app.codeex.mobile.ui

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioTrack
import android.os.Build
import androidx.compose.runtime.*
import androidx.compose.ui.platform.LocalContext
import app.codeex.mobile.core.*
import app.codeex.mobile.state.Pilot
import app.codeex.mobile.R
import app.codeex.mobile.state.UserMessage
import kotlinx.coroutines.*

private val speechAttributes = AudioAttributes.Builder()
    .setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build()

@Suppress("DEPRECATION")
private suspend fun withSpeechFocus(context: Context, block: suspend () -> Unit) = coroutineScope {
    val manager = context.getSystemService(AudioManager::class.java)
    val listener = AudioManager.OnAudioFocusChangeListener { if (it < 0) cancel() }
    val focus = if (Build.VERSION.SDK_INT>=26) AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
        .setOnAudioFocusChangeListener(listener).setAudioAttributes(speechAttributes)
        .setWillPauseWhenDucked(true).build() else null
    val result = if (Build.VERSION.SDK_INT>=26 && focus!=null) manager.requestAudioFocus(focus)
        else manager.requestAudioFocus(listener,AudioManager.STREAM_MUSIC,AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
    if (result != AudioManager.AUDIOFOCUS_REQUEST_GRANTED) throw UserMessage(R.string.pilot_audio_busy)
    try { block() } finally {
        if (Build.VERSION.SDK_INT>=26 && focus!=null) manager.abandonAudioFocusRequest(focus)
        else manager.abandonAudioFocus(listener)
    }
}

/** Small writes bound cancellation latency even if a Bluetooth output stalls. */
internal suspend fun playSpeech(wave: ByteArray) = withContext(Dispatchers.IO) {
    require(validWav(wave))
    val min = AudioTrack.getMinBufferSize(24000,AudioFormat.CHANNEL_OUT_MONO,AudioFormat.ENCODING_PCM_16BIT)
    if (min<=0) throw UserMessage(R.string.pilot_audio_unavailable)
    val track = AudioTrack.Builder().setAudioAttributes(speechAttributes)
        .setAudioFormat(AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT)
            .setSampleRate(24000).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
        .setTransferMode(AudioTrack.MODE_STREAM).setBufferSizeInBytes(maxOf(8192,min)).build()
    try {
        track.play()
        val pcm = wave.size-44
        var offset = 44
        withTimeout(pcm * 1000L/48000 + 8000L) {
            while (offset < wave.size) {
                ensureActive()
                val amount = track.write(wave,offset,minOf(8192,wave.size-offset),AudioTrack.WRITE_NON_BLOCKING)
                if (amount<0) throw UserMessage(R.string.pilot_audio_interrupted)
                if (amount==0) delay(16) else offset+=amount
            }
            if (pcm/2<track.bufferSizeInFrames) {
                // Prime short samples to the track's start threshold on older outputs.
                val silence = ByteArray(track.bufferSizeInFrames*2-pcm)
                track.write(silence,0,silence.size,AudioTrack.WRITE_NON_BLOCKING)
            }
            while (track.playbackHeadPosition<pcm/2) delay(20)
        }
    } finally {
        runCatching { track.pause(); track.flush() }
        track.release()
    }
}

internal class ReadAloud(private val p: Pilot, private val context: Context, private val key: ThreadKey,
                         private val scope: CoroutineScope) {
    var available by mutableStateOf(false)
        private set
    var selected by mutableStateOf("")
        private set
    private var job: Job? = null

    suspend fun check() {
        available = try { p.client(key.device).speechAvailable() }
        catch (e: CancellationException) { throw e }
        catch (_: Exception) { false }
    }

    fun stop() {
        job?.cancel()
        job=null
        selected=""
    }

    fun toggle(item: Message) {
        if (selected == item.id) { stop(); return }
        val previous = job
        stop()
        selected=item.id
        job=scope.launch(start=CoroutineStart.LAZY) {
            try {
                previous?.join()
                val parts = withContext(Dispatchers.Default) { speechChunks(spokenAnswer(item.text)) }
                if (parts.isEmpty()) throw UserMessage(R.string.pilot_speech_empty)
                val api=p.client(key.device)
                val first=api.synthesize(parts.first())
                withSpeechFocus(context) {
                    playSpeech(first)
                    for (chunk in parts.drop(1)) playSpeech(api.synthesize(chunk))
                }
            } catch (e: TimeoutCancellationException) { p.toast(context.appWords()(R.string.pilot_speech_timeout)) }
            catch (e: CancellationException) { throw e }
            catch (e: Exception) { p.toast(p.message(e)) }
            finally { if (job === coroutineContext[Job]) { job=null;selected="" } }
        }
        job?.start()
    }
}

@Composable
internal fun rememberReadAloud(key: ThreadKey): ReadAloud {
    val p=P
    val context=LocalContext.current.applicationContext
    val scope=rememberCoroutineScope()
    val reader=remember(key) { ReadAloud(p,context,key,scope) }
    val connected = p.connections[key.device]!=null
    LaunchedEffect(reader,connected) { if (connected) reader.check() }
    DisposableEffect(reader) { onDispose { reader.stop() } }
    return reader
}
