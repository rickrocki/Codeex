@file:Suppress("DEPRECATION")
package app.codeex.mobile.pair

import android.graphics.BitmapFactory
import android.content.Context
import android.hardware.Camera
import android.net.Uri
import android.view.Surface
import android.view.SurfaceView
import android.view.SurfaceHolder
import android.view.WindowManager
import com.google.zxing.*
import com.google.zxing.common.HybridBinarizer
import com.google.zxing.qrcode.QRCodeReader
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean

private fun decode(source: LuminanceSource): String? {
    val hints = mapOf(DecodeHintType.TRY_HARDER to true, DecodeHintType.CHARACTER_SET to "UTF-8")
    return try { QRCodeReader().decode(BinaryBitmap(HybridBinarizer(source)), hints).text }
    catch (_: ReaderException) { null }
}

fun readQr(context: Context, uri: Uri): String {
    val resolver = context.contentResolver
    val meta = BitmapFactory.Options().apply { inJustDecodeBounds = true }
    resolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, meta) }
    val opts = BitmapFactory.Options().apply { inSampleSize = 1 }
    while (maxOf(meta.outWidth, meta.outHeight) / opts.inSampleSize > 2560) opts.inSampleSize *= 2
    val image = resolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, opts) }
        ?: error("无法读取所选图片")
    val w = image.width
    val h = image.height
    val rgb = IntArray(w * h)
    image.getPixels(rgb, 0, w, 0, 0, w, h)
    image.recycle()
    val source = RGBLuminanceSource(w, h, rgb)
    return decode(source) ?: decode(source.invert()) ?: error("没有识别到二维码，请选择清晰的配对码图片")
}

class ScanSurface(context: Context, private val success: (String) -> Unit, private val failure: () -> Unit) :
    SurfaceView(context), SurfaceHolder.Callback {
    private var camera: Camera? = null
    private val worker = Executors.newSingleThreadExecutor()
    private val busy = AtomicBoolean()
    private var done = false

    init { holder.addCallback(this) }

    override fun surfaceCreated(h: SurfaceHolder) {
        try {
            val info = Camera.CameraInfo()
            val id = (0 until Camera.getNumberOfCameras()).firstOrNull {
                Camera.getCameraInfo(it, info)
                info.facing == Camera.CameraInfo.CAMERA_FACING_BACK
            } ?: 0
            Camera.getCameraInfo(id, info)
            val rotation = context.getSystemService(WindowManager::class.java).defaultDisplay.rotation
            val degrees = when (rotation) {
                Surface.ROTATION_90 -> 90
                Surface.ROTATION_180 -> 180
                Surface.ROTATION_270 -> 270
                else -> 0
            }
            val view = Camera.open(id) ?: error("无法打开相机")
            camera = view
            val config = view.parameters
            val resolution = config.supportedPreviewSizes.minByOrNull { kotlin.math.abs(it.width - 1280) }
            if (resolution != null) config.setPreviewSize(resolution.width, resolution.height)
            val continuous = Camera.Parameters.FOCUS_MODE_CONTINUOUS_PICTURE
            if (continuous in config.supportedFocusModes.orEmpty()) config.focusMode = continuous
            view.parameters = config
            view.setDisplayOrientation((info.orientation - degrees + 360) % 360)
            view.setPreviewDisplay(h)
            val size = view.parameters.previewSize
            view.setPreviewCallback { bytes, _ ->
                if (bytes != null && !done && !worker.isShutdown && busy.compareAndSet(false, true)) {
                    val frame = bytes.copyOf(size.width * size.height)
                    worker.execute {
                        val source = PlanarYUVLuminanceSource(frame, size.width, size.height, 0, 0, size.width, size.height, false)
                        val value = runCatching { decode(source) }.getOrNull()
                        post {
                            busy.set(false)
                            if (value != null && camera === view && !done) {
                                done = true
                                success(value)
                            }
                        }
                    }
                }
            }
            view.startPreview()
        } catch (_: Exception) { release(); post { failure() } }
    }
    override fun surfaceChanged(h: SurfaceHolder, format: Int, width: Int, height: Int) = Unit
    override fun surfaceDestroyed(h: SurfaceHolder) { release() }
    private fun release() {
        camera?.let { view ->
            runCatching { view.setPreviewCallback(null); view.stopPreview() }
            view.release()
        }
        camera = null
    }
    override fun onDetachedFromWindow() {
        release()
        worker.shutdownNow()
        super.onDetachedFromWindow()
    }
}
