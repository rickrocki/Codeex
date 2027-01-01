package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class AppearanceTest {
    @Test fun presetsFollowThePaletteAndCustomColorsAreStable() {
        assertEquals(0xff24543cL,answerArgb("preset:darkGreen",false))
        assertEquals(0xffa8dcc0L,answerArgb("preset:darkGreen",true))
        assertEquals("#9900AA",canonicalHex("#90a"))
        assertEquals(0xffaa33bfL,answerArgb("custom:#aa33bf",false))
        assertEquals(answerArgb("custom:#aa33bf",false),answerArgb("custom:#aa33bf",true))
        assertNull(answerArgb("custom:#aABB00ff",false))
        assertNull(answerArgb("preset:unknown",true))
        assertEquals("🚉".repeat(16),brandTitle("🚉".repeat(18)))
        assertEquals("LineOne",brandTitle("Line\nOne"))
    }

    @Test fun settingsMigrationRetainsInheritanceAndDiscardsBrokenFields() {
        val legacy=json("global" to json("scale" to 1.03,"color" to "preset:nearBlack","family" to "serif"),
            "remote" to json("weight" to "bold","color" to "custom:#cc33ff","family" to "invalid\u0000font"),
            "local" to json("scale" to 99.0,"weight" to "bad"))
        val fields=answerFields(legacy)
        assertEquals(1.05f,fields["answerSize"])
        assertEquals("serif",fields["answerFamily"])
        assertEquals("bold",fields["answerWeightRemote"])
        assertEquals("custom:#cc33ff",fields["answerColorRemote"])
        assertTrue("answerSizeRemote" !in fields)
        assertTrue("answerWeightLocal" !in fields)
        assertTrue("answerFamilyRemote" !in fields)
        assertEquals(3f,fields["answerSizeLocal"])
    }
}
