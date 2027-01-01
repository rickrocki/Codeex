package app.codeex.mobile.ui

import android.Manifest
import android.content.ContentUris
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.Build
import android.provider.MediaStore
import android.util.Size
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.unit.dp
import app.codeex.mobile.R
import kotlinx.coroutines.*

private fun permissions() = when {
    Build.VERSION.SDK_INT >= 34 -> arrayOf(Manifest.permission.READ_MEDIA_IMAGES,Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
    Build.VERSION.SDK_INT >= 33 -> arrayOf(Manifest.permission.READ_MEDIA_IMAGES)
    else -> arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE)
}

private fun Context.photoAccess() = permissions().any { checkSelfPermission(it) == PackageManager.PERMISSION_GRANTED }

private fun Context.recentImage(): Pair<Uri,Bitmap>? {
    val media = MediaStore.Images.Media.EXTERNAL_CONTENT_URI
    val resolver = contentResolver
    val id = resolver.query(media,arrayOf(MediaStore.Images.Media._ID),null,null,
        "${MediaStore.Images.Media.DATE_ADDED} DESC, ${MediaStore.Images.Media._ID} DESC")?.use {
        if (it.moveToFirst()) it.getLong(0) else null
    } ?: return null
    val uri = ContentUris.withAppendedId(media,id)
    val bitmap = if (Build.VERSION.SDK_INT >= 29) resolver.loadThumbnail(uri,Size(210,210),null)
    else {
        val info = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        resolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it,null,info) }
        val options = BitmapFactory.Options().apply { inSampleSize = 1 }
        while (maxOf(info.outWidth,info.outHeight)/options.inSampleSize > 320) options.inSampleSize *= 2
        resolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it,null,options) }
    }
    return bitmap?.let { uri to it }
}

internal class RecentPhoto(private val enabled: Boolean, private val toggle: () -> Unit, private val add: (Uri) -> Unit) {
    @Composable
    fun ToggleItem() {
        val c = C
        val tr = LocalWords.current
        val label = tr(R.string.extra_recent_a11y)
        Label(tr(R.string.extra_recent),10,if (enabled) c.blue else c.sub,
            modifier = Modifier.padding(end=6.dp).background(c.soft,RoundedCornerShape(6.dp)).semantics {
                contentDescription = label
                selected = enabled
            }.flatTap { toggle() }.padding(horizontal=6.dp,vertical=5.dp))
    }
    @Composable
    fun Preview() {
        val p = P
        if (!enabled || !p.foreground) return
        val context = LocalContext.current
        val picture by produceState<Pair<Uri,Bitmap>?>(null,p.foreground) {
            value = withContext(Dispatchers.IO) {
                if (!context.photoAccess()) null else runCatching { context.recentImage() }.getOrNull()
            }
        }
        picture?.let { (uri,bitmap) ->
            Row(Modifier.fillMaxWidth().clickable { add(uri) }.padding(horizontal=16.dp,vertical=6.dp),
                verticalAlignment=Alignment.CenterVertically) {
                Image(bitmap.asImageBitmap(),null,Modifier.size(50.dp).clip(RoundedCornerShape(8.dp)),contentScale=ContentScale.Crop)
                Label(LocalWords.current(R.string.extra_recent_a11y),12,C.sub,modifier=Modifier.padding(start=12.dp))
            }
        }
    }
}

@Composable
internal fun rememberRecentPhoto(add: (Uri) -> Unit): RecentPhoto {
    val p = P
    val context = LocalContext.current
    val on = p.options.enabled("recentPhoto")
    val request = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { results ->
        p.options.set("recentPhoto",results.any { it.value })
    }
    return RecentPhoto(on,{
        if (!on && !context.photoAccess()) request.launch(permissions())
        else p.options.set("recentPhoto",!on)
    },add)
}
