package app.codeex.mobile.files

import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.core.content.IntentCompat

data class IncomingShare(val text: String, val files: List<Uri>) {
    companion object {
        fun read(context: Context, intent: Intent): IncomingShare? {
            if (intent.action !in listOf(Intent.ACTION_SEND,Intent.ACTION_SEND_MULTIPLE,Intent.ACTION_PROCESS_TEXT)) return null
            val text = (intent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT) ?: intent.getCharSequenceExtra(Intent.EXTRA_TEXT))
                ?.toString().orEmpty()
            val files = linkedSetOf<Uri>()
            if (intent.action == Intent.ACTION_SEND_MULTIPLE) {
                files.addAll(IntentCompat.getParcelableArrayListExtra(intent, Intent.EXTRA_STREAM,Uri::class.java).orEmpty())
            } else if (intent.action == Intent.ACTION_SEND) {
                IntentCompat.getParcelableExtra(intent,Intent.EXTRA_STREAM,Uri::class.java)?.let(files::add)
            }
            val clip = intent.clipData
            if (intent.action != Intent.ACTION_PROCESS_TEXT && clip != null) {
                for (i in 0 until clip.itemCount) clip.getItemAt(i).uri?.let(files::add)
            }
            val shared = files.filter { uri ->
                // Do not accept local paths or requests to expose the app's own providers.
                val authority = uri.authority?.substringAfterLast('@').orEmpty()
                uri.scheme == "content" && authority.isNotBlank() &&
                    !authority.startsWith(context.packageName + ".",true)
            }
            return IncomingShare(text,shared).takeIf { text.isNotBlank() || shared.isNotEmpty() }
        }
    }
}
