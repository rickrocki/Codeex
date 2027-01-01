package app.codeex.mobile.ui

import android.content.Context
import android.content.res.Configuration
import androidx.annotation.StringRes
import androidx.compose.runtime.staticCompositionLocalOf
import app.codeex.mobile.R
import java.util.Locale

class Words(context: Context, language: String) {
    private val resources = if (language == "system") context.resources else {
        val config = Configuration(context.resources.configuration).apply {
            setLocale(Locale.forLanguageTag(language))
        }
        context.createConfigurationContext(config).resources
    }

    val locale: Locale get() = resources.configuration.locales[0]
    operator fun invoke(@StringRes resource: Int): String = resources.getString(resource)
    operator fun invoke(@StringRes resource: Int, vararg values: Any): String = resources.getString(resource,*values)

    fun relative(timestamp: Long, now: Long, compact: Boolean): String {
        if (timestamp <= 0) return ""
        val minutes = (now-timestamp)/60_000
        return when {
            minutes < 1 -> invoke(R.string.pilot_now)
            minutes < 60 -> invoke(if (compact) R.string.pilot_minute else R.string.pilot_minutes_ago, minutes)
            minutes < 1440 -> invoke(if (compact) R.string.pilot_hour else R.string.pilot_hours_ago, minutes/60)
            else -> invoke(if (compact) R.string.pilot_day else R.string.pilot_days_ago, minutes/1440)
        }
    }

    fun duration(ms: Long): String {
        val sec = ms.coerceAtLeast(0)/1000
        return listOfNotNull(
            if (sec >= 3600) invoke(R.string.pilot_hour,sec/3600) else null,
            if (sec >= 60) invoke(R.string.pilot_duration_min,sec/60%60) else null,
            invoke(R.string.pilot_duration_sec,sec%60)
        ).joinToString(if (locale.language in listOf("zh","ja")) "" else " ")
    }
}

val LocalWords = staticCompositionLocalOf<Words> { error("Pilot language is not initialized") }

internal fun Context.appWords(): Words = Words(this,
    getSharedPreferences("pilot-native",Context.MODE_PRIVATE).getString("lang","zh-Hans") ?: "zh-Hans")
