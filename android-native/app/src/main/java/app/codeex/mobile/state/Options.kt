package app.codeex.mobile.state

import android.content.SharedPreferences
import androidx.compose.runtime.*
import app.codeex.mobile.core.*

class Options(private val prefs: SharedPreferences) {
    private val settings = mutableStateMapOf<String, Any>().apply {
        prefs.all.forEach { (k,v) -> if (v != null && k != "devices") this[k] = v }
    }
    fun reload() {
        prefs.all.forEach { (key,value) -> if (value != null && key != "devices") settings[key] = value }
    }
    fun contains(key: String) = settings.containsKey(key)
    fun enabled(key: String) = settings[key] as? Boolean ?: (key in enabledByDefault)
    fun text(key: String, default: String = "") = settings[key] as? String ?: default
    fun number(key:String,default:Float)= (settings[key] as? Float)?.takeIf {it.isFinite()} ?: default
    val fontLevel get()=number("font",.9f).coerceIn(.8f,1.05f)
    // Base text metrics are measured on Pilot's standard 0.90x layout.
    fun scale(key:String)=when(key) {
        "left","right","middle","font" -> number(key,fontLevel).coerceIn(.5f,3f)/.9f
        else -> number(key,1f).coerceIn(.5f,3f)
    }
    fun reset(vararg keys:String) {
        val changes=prefs.edit()
        keys.forEach {settings.remove(it);changes.remove(it)}
        changes.apply()
    }
    fun toggle(key: String) = set(key, !enabled(key))
    val rules get() = TaskRules.parse(text("alertRules"))
    fun alerts(event: TaskEvent, key: ThreadKey, workspace: String): Boolean =
        rules.enabled(event,key,workspace,enabled(event.setting))
    fun monitorEnabled() = listOf("complete","failure","attention","live").any(::enabled) ||
        rules.values.toString().contains(":true")
    fun set(key: String, value: Any) {
        if (settings[key] == value) return
        settings[key] = value
        prefs.edit().apply {
            when (value) {
                is Boolean -> putBoolean(key, value)
                is String -> putString(key, value)
                is Float -> putFloat(key, value)
                else -> error("设置类型错误")
            }
        }.apply()
    }
    companion object {
        val enabledByDefault = setOf("portrait","restore","follow","autoClose","swipe","haptic",
            "complete","failure","attention","live","privacy","motion","prediction","richText","liveDetails")
    }
}

enum class Route {
    Home, Settings, Devices, Pair, Network, Personal, Language, Alerts, Plugins, Cleanup,
    Transfer, Bookmarks, Search, Files, Git, Statistics, Migration, Browser, Diagnostics
}

enum class Panel {
    None, Drawer, More, Outline, Attach, Model, ModelList, Permission, Host, Service, Workspace,
    SessionActions, CreateWorkspace, AddConnection, NewChat, Filter, Appearance, Image,
    File, SaveAnswer, Agent, RunInfo, Options, Tag, Rename, PickDirectory, History, Tool,
    WorkspaceAlerts, SessionAlerts, BusySend, Artifacts
}
