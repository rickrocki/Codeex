package app.codeex.mobile.files

import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Matrix
import android.media.ExifInterface
import android.media.MediaScannerConnection
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.provider.OpenableColumns
import android.webkit.MimeTypeMap
import androidx.core.content.FileProvider
import app.codeex.mobile.core.*
import app.codeex.mobile.R
import app.codeex.mobile.ui.appWords
import app.codeex.mobile.state.Pilot
import java.io.File
import java.io.IOException
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

data class ChosenFile(val file: File, val name: String, val mime: String)
fun Context.nameOf(uri: Uri) = runCatching {
    contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
        if (it.moveToFirst()) it.getString(0) else null
    }
}.getOrNull()?.takeIf { it.isNotBlank() } ?: "Pilot-${System.currentTimeMillis()}"

fun mimeOf(name: String) = MimeTypeMap.getSingleton().getMimeTypeFromExtension(name.substringAfterLast('.').lowercase())
    ?: "application/octet-stream"

fun Context.shareUri(file: File): Uri = FileProvider.getUriForFile(this, "$packageName.fileprovider", file)

fun Context.viewer(file: File, share: Boolean = false) {
    val mime = mimeOf(file.name)
    val intent = if (share) Intent(Intent.ACTION_SEND).setType(mime).putExtra(Intent.EXTRA_STREAM, shareUri(file))
        else Intent(Intent.ACTION_VIEW).setDataAndType(shareUri(file), mime)
    val chooser = Intent.createChooser(intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), if (share) "分享" else "打开方式")
    if (this !is android.app.Activity) chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    startActivity(chooser)
}

fun readBitmap(file: File, limit: Int = 4096): Bitmap? {
    require(limit > 0)
    if (file.extension.equals("svg",true)) {
        if(file.length()>MAX_VECTOR_CHARS*3L) return null
        return runCatching {vectorBitmap(file.readText(),limit)}.getOrNull()
    }
    val info = BitmapFactory.Options().apply { inJustDecodeBounds = true }
    BitmapFactory.decodeFile(file.path, info)
    if (info.outWidth <= 0 || info.outHeight <= 0) return null
    val opt = BitmapFactory.Options().apply { inSampleSize = 1 }
    val orientation = runCatching {
        ExifInterface(file.path).getAttributeInt(ExifInterface.TAG_ORIENTATION,ExifInterface.ORIENTATION_NORMAL)
    }.getOrDefault(ExifInterface.ORIENTATION_NORMAL)
    val transform = when (orientation) {
        ExifInterface.ORIENTATION_FLIP_HORIZONTAL -> Matrix().apply { setScale(-1f,1f) }
        ExifInterface.ORIENTATION_ROTATE_180 -> Matrix().apply { setRotate(180f) }
        ExifInterface.ORIENTATION_FLIP_VERTICAL -> Matrix().apply { setScale(1f,-1f) }
        ExifInterface.ORIENTATION_TRANSPOSE -> Matrix().apply { setRotate(90f); postScale(-1f,1f) }
        ExifInterface.ORIENTATION_ROTATE_90 -> Matrix().apply { setRotate(90f) }
        ExifInterface.ORIENTATION_TRANSVERSE -> Matrix().apply { setRotate(-90f); postScale(-1f,1f) }
        ExifInterface.ORIENTATION_ROTATE_270 -> Matrix().apply { setRotate(-90f) }
        else -> null
    }
    // A rotated bitmap briefly needs both the source and the destination allocation.
    val room = Runtime.getRuntime().maxMemory() / (if (transform == null) 4 else 8)
    val major = maxOf(info.outHeight,info.outWidth).toLong()
    val minor = minOf(info.outHeight,info.outWidth).toLong()
    while (major / opt.inSampleSize > limit ||
        (major / opt.inSampleSize) * (minor / opt.inSampleSize) > room / 4) {
        if (opt.inSampleSize >= (1 shl 28)) return null
        opt.inSampleSize *= 2
    }
    val bitmap = BitmapFactory.decodeFile(file.path,opt) ?: return null
    if (transform == null) return bitmap
    return Bitmap.createBitmap(bitmap,0,0,bitmap.width,bitmap.height,transform,true).also {
        if (it !== bitmap) bitmap.recycle()
    }
}

suspend fun Context.stage(uri: Uri, compress: Boolean = false,transfer:Boolean=false): ChosenFile = withContext(Dispatchers.IO) {
    val name = nameOf(uri)
    val type = contentResolver.getType(uri) ?: mimeOf(name)
    val file = File.createTempFile("upload-", ".part", cacheDir)
    try {
        val input = contentResolver.openInputStream(uri) ?: error("文件无法读取")
        input.use { source ->
            file.outputStream().buffered().use { target ->
                val block = ByteArray(65536)
                var total = 0L
                while (true) {
                    ensureActive()
                    val length = source.read(block)
                    if (length < 0) break
                    total += length
                    if(transfer) require(total<=MAX_TRANSFER) {"单个文件不能超过 128 MB"}
                    if(total%(4*1024*1024)<length && file.usableSpace<8L*1024*1024)
                        throw IOException("手机剩余空间不足")
                    target.write(block, 0, length)
                }
            }
        }
        if (compress && type.startsWith("image/") && type != "image/gif") {
            val bitmap = readBitmap(file, 2048) ?: error("图片无法读取")
            try {
                file.outputStream().use { check(bitmap.compress(Bitmap.CompressFormat.JPEG, 88, it)) }
            } finally { bitmap.recycle() }
            ChosenFile(file, name.substringBeforeLast('.') + ".jpg", "image/jpeg")
        } else ChosenFile(file, name, type)
    } catch (e: Exception) { file.delete(); throw e }
}

fun Pilot.attach(context: Context, uris: List<Uri>, compress: Boolean, cameraCapture: File? = null) {
    if (uris.isEmpty() || attachmentProgress != null) {
        cameraCapture?.delete()
        if (attachmentProgress != null) toast(context.appWords()(R.string.pilot_wait_upload))
        return
    }
    val address = draftId
    val session = selected?.session
    val host = owner
    val worker = launch {
        try {
            val api = client(host)
            progressByDraft[address] = 0f
            val pending = uris.distinct()
            for ((index,uri) in pending.withIndex()) {
                val chosen = context.stage(uri, compress)
                try {
                    val result = api.upload(chosen.file, chosen.name, false, session,journal=store.uploads) { written, total ->
                        progressByDraft[address] = (index + written.toFloat() / maxOf(1, total)) / pending.size
                    }
                    val image = chosen.mime in listOf("image/png", "image/jpeg", "image/webp", "image/gif")
                    val block = if (image) json("type" to "image", "uploadId" to result.getString("uploadId"),
                        "mediaType" to chosen.mime, "name" to chosen.name)
                        else json("type" to "text", "name" to chosen.name, "text" to result.getString("path"))
                    currentCoroutineContext().ensureActive()
                    if (!enabled(host) || devices.none { it.id == host }) return@launch
                    if (image) withContext(disk) { draftPhotos.keep(address,block,chosen.file,!compress) }
                    currentCoroutineContext().ensureActive()
                    if (!enabled(host) || devices.none { it.id == host }) return@launch
                    setAttachments(address,draftAttachments[address].orEmpty() + block)
                } finally { chosen.file.delete() }
            }
        } finally {
            cameraCapture?.delete()
            progressByDraft.remove(address)
            attachmentJobs.remove(address)
        }
    }
    if (!worker.isCompleted) attachmentJobs[address] = worker
}

private val fileLocks = Array(32) { Mutex() }

suspend fun Pilot.fetchFile(file: RemoteFile, force: Boolean = false, thumbnail: Boolean = false,
                            progress: (Long,Long)->Unit = {_,_->}): File = withContext(Dispatchers.IO) {
    val context = getApplication<android.app.Application>()
    val folder = File(context.cacheDir, "shared/${file.cacheKey}")
    val original = File(folder, file.name)
    val small = thumbnail && file.localImage.isNotEmpty()
    val target = if (small) File(folder,".thumb-${file.cacheKey}.jpg") else original
    fileLocks[file.cacheKey.hashCode().and(31)].withLock {
        file.saved?.let { asset ->
            val stored = asset.resolve(favoriteRoot)
            if (!stored.isFile || stored.length() != asset.size) error("收藏附件无法读取")
            if (!original.isFile || original.length()!=asset.size) {
                folder.mkdirs()
                stored.copyTo(original,overwrite=true)
            }
            return@withLock original
        }
        if (small && !force && original.isFile) return@withLock original
        val imageRef = file.localImage.isNotEmpty() || file.attachment.isNotBlank() || file.inline.isNotEmpty()
        if (!force && target.isFile && imageRef) {
            return@withLock target
        }
        val stamp = File(context.cacheDir,"artifact-index/${file.cacheKey}")
        val facts = if (file.canReadRange) try {
            client(file.key.device).fileInfo(file)
        } catch (e: HostError) {
            // Older desktops can still serve a file without a metadata endpoint.
            if (e.status != 404 || e.code=="missing") throw e
            null
        } else null
        facts?.checkAccess()
        if (!force && target.isFile && facts != null && stamp.isFile &&
            facts.unchanged(stamp.readText(),target.length())) return@withLock target
        folder.mkdirs()
        val part = File.createTempFile("pilot-", ".part", folder)
        try {
            if (file.inline.isNotEmpty()) {
                part.writeBytes(file.inline.substringAfter("base64,").bytes64())
                if (!part.renameTo(target)) error("无法写入缓存")
                return@withLock target
            }
            val api = client(file.key.device)
            if (file.localImage.isNotEmpty() || file.path.startsWith("dsh-local-image:")) {
                part.outputStream().buffered().use { output ->
                    readRegisteredImage(file,output,small) { args -> api.post("/session/local-image",args) }
                }
                if (!part.renameTo(target)) error("无法写入缓存")
                return@withLock target
            }
            val data = file.key.params()
            val path = when {
                file.attachment.isNotEmpty() -> {
                    data.put("attachmentId", file.attachment).put("raw", true)
                    "/session/attachment"
                }
                else -> {
                    data.put("path", file.path)
                    if (file.key.session.isBlank()) "/file/read" else "/session/file"
                }
            }
            try {
                val total=facts?.bytes ?: file.size
                var last=-1L
                part.outputStream().buffered().use { output ->
                    api.download(path,data,output) { count ->
                        if (last<0 || count-last>=256*1024 || count==total) {
                            progress(count,total)
                            last=count
                        }
                    }
                }
            } catch (e: HostError) {
                if (file.attachment.isEmpty() || e.status !in listOf(400,415,422)) throw e
                val body = api.post(path,data.copyWith("raw" to false))
                part.writeBytes(body.getString("data").bytes64())
            }
            if (facts != null && facts.bytes >= 0 && facts.bytes != part.length())
                error("电脑上的文件已更改，请重新加载")
            if (!part.renameTo(target)) error("无法写入缓存")
            if (facts != null && facts.revision.isNotEmpty()) runCatching {
                stamp.parentFile?.mkdirs()
                stamp.writeText(facts.revision)
            }
            target
        } finally { part.delete() }
    }
}

suspend fun Context.saveImage(file: File) = withContext(Dispatchers.IO) {
    val mime = mimeOf(file.name).takeIf { it.startsWith("image/") } ?: "image/png"
    if (Build.VERSION.SDK_INT >= 29) {
        val data = ContentValues().apply {
            put(MediaStore.Images.Media.DISPLAY_NAME, file.name)
            put(MediaStore.Images.Media.MIME_TYPE, mime)
            put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Pilot")
            put(MediaStore.Images.Media.IS_PENDING, 1)
        }
        val dest = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, data) ?: error("无法写入相册")
        try {
            contentResolver.openOutputStream(dest)?.use { out -> file.inputStream().use { it.copyTo(out) } } ?: error("无法保存")
            data.clear()
            data.put(MediaStore.Images.Media.IS_PENDING, 0)
            contentResolver.update(dest, data, null, null)
        } catch (e: Exception) {
            contentResolver.delete(dest, null, null)
            throw e
        }
    } else {
        @Suppress("DEPRECATION")
        val dir = File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), "Pilot")
        dir.mkdirs()
        val target = File(dir, "${System.currentTimeMillis()}-${file.name}")
        file.copyTo(target)
        MediaScannerConnection.scanFile(this@saveImage, arrayOf(target.path), arrayOf(mime), null)
    }
    Unit
}
