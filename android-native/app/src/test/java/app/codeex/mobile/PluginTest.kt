package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class PluginTest {
    @Test fun versionAndAvailabilityComeFromNestedDesktopRecords() {
        val state=json("runningVersion" to "1.1","installedVersion" to "1.2","supported" to true,"source" to "npm")
        val self=json("plugin" to json("autoUpdate" to false,"firstInstallPendingRestart" to true))
        val notes=json("version" to "1.3","notes" to json("zh-Hans" to "更新","en" to "New"),"kinds" to listOf("fix"))
        val reply=json("status" to state,"update" to json("updateAvailable" to true,"latestVersion" to "1.3","releaseNotes" to notes))
        val parsed=PluginState.from("A",reply,self)
        assertEquals("1.1",parsed.running)
        assertEquals("1.2",parsed.installed)
        assertTrue(parsed.changed)
        assertEquals(false,parsed.auto)
        assertTrue(parsed.available)
        assertEquals("New",parsed.update?.note("en-US"))
        assertEquals("更新",parsed.update?.note("zh-Hans"))
        assertEquals("fix",parsed.update?.kinds?.single())
        for(source in listOf("workspace","linked","file")) assertFalse(parsed.copy(source=source).available)
        assertFalse(parsed.copy(local=true).available)
        assertFalse(parsed.copy(supported=false).available)
        assertFalse(parsed.progressed(parsed))
        assertTrue(parsed.copy(running="1.3").progressed(parsed))
        notes.put("version","1.1")
        assertEquals("",PluginState.from("A",reply,self).update?.note("zh-Hans"))
    }
}
