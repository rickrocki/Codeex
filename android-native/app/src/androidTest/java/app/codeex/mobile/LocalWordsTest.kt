package app.codeex.mobile

import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import app.codeex.mobile.ui.Words
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class LocalWordsTest {
    @Test fun boardAndMigrationSupportEveryLanguageWithoutLosingPlaceholdersOrChangingDeviceLocale() {
        val ctx = InstrumentationRegistry.getInstrumentation().targetContext
        val system = ctx.resources.configuration.locales[0]
        val titles = linkedSetOf<String>()
        for (lang in listOf("zh-Hans","zh-Hant","en","de","es","fr","ja","ko","pt","ru","tr")) {
            val tr = Words(ctx,lang)
            titles += tr(R.string.pilot_board)
            assertTrue(lang,tr(R.string.pilot_import_progress,3,17).contains("3/17"))
            val confirm = tr(R.string.pilot_inbox_confirm,"Studio",123)
            assertTrue(lang, confirm.contains("Studio") && confirm.contains("123"))
            assertTrue(lang, tr.relative(100,3600100,true).startsWith("1"))
            assertTrue(lang, tr.duration(3_729_000L).let { it.contains("1") && it.contains("2") && it.contains("9") })
            val pair = tr(R.string.pilot_paired,29)
            assertTrue(lang,pair.contains("29") && !pair.contains("%"))
        }
        assertEquals(11,titles.size)
        assertEquals(system,ctx.resources.configuration.locales[0])
        val native = Words(ctx,"zh-Hans")
        assertEquals("1 小时前",native.relative(10,3_600_010,false))
        assertEquals("1小时",native.relative(10,3_600_010,true))
        assertEquals("，用时 9分23秒",native(R.string.pilot_elapsed,native.duration(563_000L)))
    }
}
