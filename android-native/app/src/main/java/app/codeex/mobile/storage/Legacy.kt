package app.codeex.mobile.storage

import android.content.Context
import android.database.sqlite.SQLiteDatabase
import java.io.File
import app.codeex.mobile.core.*
import org.json.JSONArray

// Read-only, on the first launch with the same package and application data.
// Legacy sessions store the device id independently from the host's instance id.
internal fun importDevice(entry: Json): Device {
    val session = entry.getJSONObject("session")
    val mode = when (session.str("channelMode")) {
        "lan", "lan-only" -> RouteMode.Lan
        "wan", "relay", "relay-only" -> RouteMode.Relay
        else -> RouteMode.Auto
    }
    val base = session.str("baseUrl")
    val viaRelay = session.str("connectionChannel", "mode") == "relay"
    val lan = session.strings("lanCandidates") + session.strings("lanUrls") +
        listOf(session.str("lanBaseUrl"), if (!viaRelay) base else "")
    val relay = session.strings("relayConfiguredUrls") + session.strings("relayUrls") +
        listOf(session.str("relayBaseUrl"),session.str("relayUrl"), session.str("connectedRelayUrl"), if (viaRelay) base else "")
    require(session.str("deviceKey").bytes64().size == 32 && session.str("keyId").isNotBlank())
    return Device(session.copyWith(
        "name" to entry.str("hostName", fallback = session.str("name")),
        "alias" to entry.str("label"), "mode" to mode.name,
        "lanUrls" to lan.filter(String::isNotEmpty).distinct(),
        "relayUrls" to relay.filter(String::isNotEmpty).distinct(),
        "clockOffset" to session.optLong("clockSkewMs")
    ))
}

internal class Legacy(private val context: Context) {
    private val source = context.getDatabasePath("AsyncStorage")

    fun read(store: LocalStore): Boolean {
        if (!source.exists()) return true
        SQLiteDatabase.openDatabase(source.path, null, SQLiteDatabase.OPEN_READONLY).use { db ->
            fun value(key: String) = db.rawQuery("SELECT value FROM Storage WHERE key=?", arrayOf(key)).use {
                if (it.moveToFirst()) it.getString(0) else null
            }
            val prefix = value("dsh.mobile.device-id.v1").orEmpty().trim('"')
            val entries = value("mobile:devices:fallback:v1")?.let { JSONArray(it).objects() }.orEmpty()
            val imported = entries.mapNotNull { runCatching { importDevice(it) }.getOrNull() }
            // On a retry an earlier launch may already have paired another computer.
            val current = store.devices()
            val devices = (current + imported).distinctBy { it.id }
            if (devices.size != current.size) store.saveDevices(devices)
            val index = value("dsh.mobile.device-index.v2")?.let { runCatching { JSONArray(it) }.getOrNull() }
            val complete = entries.size == imported.size && (index == null || (0 until index.length()).all { i ->
                val id = index.optJSONObject(i)?.str("deviceId","id") ?: index.optString(i)
                devices.any { it.id == id || it.phoneId == id }
            })
            val prefs = store.prefs
            val editor = prefs.edit()
            if(store.get("browser","data")==null) {
                val oldWeb=runCatching {Json(value("dsh.browser.session.v1") ?: "{}")}.getOrDefault(Json())
                for(type in app.codeex.mobile.web.WebList.entries) {
                    val raw=value("dsh.browser.${type.field}.v1") ?: continue
                    val rows=runCatching {JSONArray(raw)}.getOrNull()?:continue
                    oldWeb.put(type.field,rows)
                }
                if(oldWeb.length()>0) runCatching {app.codeex.mobile.web.BrowserData.read(oldWeb).saved()}
                    .getOrNull()?.let {store.put("browser","data",it.toString())}
            }
            val aliases=LegacyOutbox.aliases(devices,entries)
            val outbox=LegacyOutbox.imports(LegacyOutbox.service(context)+LegacyOutbox.rows(value("dsh.outbox.v1")),aliases)
            for(send in outbox) if(store.get("send",send.slot)==null && store.get("send",send.id)==null) store.pending(send)
            for(entry in entries) {
                val host=entry.obj("session").str("instanceId")
                val flag="off-$host"
                if(host.isNotBlank() && !prefs.contains(flag) && (entry.has("enabled") || entry.has("disabled")))
                    editor.putBoolean(flag,!entry.optBoolean("enabled",true) || entry.optBoolean("disabled"))
            }
            fun storedObject(key:String) = runCatching { Json(value(key) ?: "{}") }.getOrNull() ?: Json()
            val drawer=storedObject("dsh.mobile.workspace.view.v1")
            if (!prefs.contains("groupMode") && drawer.has("mode"))
                editor.putString("groupMode",DrawerMode.from(drawer.str("mode")).option)
            if (!prefs.contains("orderRecent") && drawer.has("orderBy"))
                editor.putBoolean("orderRecent",drawer.str("orderBy")=="updated")
            val order=storedObject("dsh.mobile.drawer.localOrder.v1")
            val expanded=storedObject("dsh.mobile.workspace.expanded.v1")
            val tags=storedObject("dsh.mobile.session-tags.v1")
            val pins=runCatching { JSONArray(value("dsh.drawer.pinnedWorkspaces") ?: "[]") }.getOrNull()
            val pinned=(0 until (pins?.length() ?: 0)).mapNotNull { pins?.opt(it) as? String }
            for (device in devices) {
                val ids = buildSet {
                    add(device.id)
                    if (device.phoneId.isNotEmpty() && devices.count { it.phoneId==device.phoneId }==1)
                        add(device.phoneId)
                    entries.filter { it.obj("session").str("instanceId")==device.id }.forEach { entry ->
                        val raw=entry.str("deviceId")
                        if (raw.isNotBlank() && entries.count { it.str("deviceId")==raw }==1) add(raw)
                    }
                }
                fun owned(key:String):String? = ids.firstOrNull { key.startsWith("$it:") }
                    ?.let { key.substring(it.length+1).takeIf(String::isNotBlank) }
                val projectOrder=ids.flatMap { order.obj("workspaces").strings(it) }.distinct()
                val mapped=order.obj("sessions")
                val sessions=mapped.keys().asSequence().mapNotNull { key ->
                    owned(key)?.let { project -> project to mapped.strings(key) }
                }.toMap()
                val setting="order/${device.id}"
                val local=LocalOrder(projectOrder,sessions,pinned.mapNotNull(::owned).toSet())
                if (!prefs.contains(setting) && local!=LocalOrder()) editor.putString(setting,local.encoded())
                expanded.keys().forEach { key ->
                    val id=owned(key) ?: return@forEach
                    val slot="open/${device.id}/$id"
                    if (!prefs.contains(slot) && expanded.opt(key) is Boolean) editor.putBoolean(slot,expanded.optBoolean(key))
                }
                tags.keys().forEach { key ->
                    val id=owned(key) ?: return@forEach
                    val slot="tag-session-${device.id}/$id"
                    val tag=tags.strings(key).filter(String::isNotBlank).distinct().joinToString(", ")
                    if (!prefs.contains(slot) && tag.isNotBlank()) editor.putString(slot,tag)
                }
            }
            val alerts = value("dsh.ui.task-notification-preferences.v1")?.let { TaskRules.parse(it) }
            if(!prefs.contains("live")) {
                val service=context.getSharedPreferences("dsh_keepalive",Context.MODE_PRIVATE)
                (service.all["dsh.keepalive.live_update.v1"] as? Boolean)?.let {editor.putBoolean("live",it)}
            }
            if (alerts != null) {
                if (!prefs.contains("alertRules")) editor.putString("alertRules",alerts.values.toString())
                for (event in TaskEvent.entries) if (!prefs.contains(event.setting)) {
                    (alerts.values.opt(event.legacy) as? Boolean)?.let { editor.putBoolean(event.setting,it) }
                }
            }
            if (!prefs.contains("lang")) value("dsh.mobile.language.v1")?.trim('"')?.let { code ->
                val tag = when (code) {
                    "zh","zh-CN","zh-SG" -> "zh-Hans"
                    "zh-TW","zh-HK" -> "zh-Hant"
                    else -> code
                }
                if (tag in setOf("system","zh-Hans","zh-Hant","en","ja","ko","de","es","fr","pt","ru","tr"))
                    editor.putString("lang",tag)
            }
            val level = value("dsh.mobile.fontScale.v1")?.trim('"')
            if (!prefs.contains("font")) mapOf("small" to .8f,"standard" to .9f,"large" to 1f,"xlarge" to 1.05f)[level]
                ?.let { editor.putFloat("font",it) }
            val zones = runCatching { Json(value("dsh.zone-font-scale") ?: "{}") }.getOrNull()
            val looks=answerFields(storedObject("dsh.answer-text-style"))
            for((key,setting) in looks) if(!prefs.contains(key)) {
                when(setting) {
                    is Float -> editor.putFloat(key,setting)
                    is String -> editor.putString(key,setting)
                }
            }
            val brand=storedObject("dsh.mobile.brand.v1")
            if(brand.length()>0) {
                val images=app.codeex.mobile.files.BrandImages(context)
                if(!prefs.contains("brandName")) editor.putString("brandName",brandTitle(brand.str("name")))
                if(!prefs.contains("brandLogo")) images.fromLegacy(brand.str("logo","logoFile"),true)
                    ?.let {editor.putString("brandLogo",it)}
                if(!prefs.contains("backgroundFile")) images.fromLegacy(brand.str("background","backgroundFile"),false)
                    ?.let {editor.putString("backgroundFile",it)}
                if(!prefs.contains("backgroundFit") && brand.str("fit","backgroundFit")=="contain")
                    editor.putString("backgroundFit","contain")
                if(!prefs.contains("backgroundScope") && brand.str("scope","backgroundScope")=="page")
                    editor.putString("backgroundScope","page")
                if(!prefs.contains("backgroundComposer")) editor.putBoolean("backgroundComposer",
                    brand.optBoolean("composer",brand.optBoolean("backgroundComposer")))
                if(!prefs.contains("backgroundDim")) brand.optDouble("dim",brand.optDouble("backgroundDim"))
                    .takeIf {it.isFinite()}?.let {editor.putFloat("backgroundDim",it.toFloat().coerceIn(.60f,.95f))}
            }
            for ((source,target) in mapOf("left" to "left","center" to "middle","right" to "right")) {
                val raw = zones?.optDouble(source)?.toFloat() ?: continue
                if (!prefs.contains(target) && raw in .5f..3f) editor.putFloat(target,raw)
            }
            val bookmarkIndex = value("dsh-bookmarks-v2-index")?.trim('"').orEmpty()
            val directory = File(context.filesDir,"dsh-bookmarks")
            val backup = FavoriteBackup(FavoriteBackup.directory(context.filesDir))
            val storedBookmarks = if (bookmarkIndex.matches(Regex("indexes/[a-z0-9-]+[.]json"))) {
                val source = File(directory,bookmarkIndex)
                if (source.isFile && source.length() <= 32L*1024*1024 && source.canonicalFile.parentFile ==
                    File(directory.canonicalFile,"indexes")) runCatching { source.readText() }.getOrNull() else null
            } else null
            fun parseIndex(raw: String?) = raw?.let { runCatching { JSONArray(it).objects() }.getOrNull() }
            val bookmarks = parseIndex(storedBookmarks) ?: parseIndex(value("dsh.mobile.bookmarks.v1")).orEmpty()
            for (entry in bookmarks.sortedBy { it.optLong("createdAt") }) {
                val deviceId = entry.str("deviceId")
                val owner = devices.firstOrNull { it.id == deviceId } ?: devices.singleOrNull { it.phoneId == deviceId }
                val session = entry.str("sessionId")
                val kind = entry.str("kind",fallback="message")
                val message = if (kind=="message") entry.str("messageId","id") else entry.str("id","messageId")
                if (message.isBlank()) continue
                val key = ThreadKey(owner?.id ?: deviceId,session)
                val id = "${key.storage}/$message"
                if (store.get("favorite",id) != null) continue
                // A missing attachment should never hide the text or block the rest of the import.
                val assets = entry.rows("assets").mapNotNull {
                    runCatching { backup.fromLegacy(directory,FavoriteAsset.parse(it)) }.getOrNull()
                }
                val item = Favorite(key,message,entry.str("sessionTitle","title",fallback="收藏"),
                    entry.str("text","note","title"),entry.optLong("createdAt"),entry.str("role") == "user",
                    entry.str("messageId"),entry.str("note"),entry.strings("tags"),kind,entry.str("title"),
                    assets,entry.optLong("seq"))
                try {
                    store.put("favorite",id,item.saved().toString())
                } catch (e: Exception) {
                    assets.forEach(backup::remove)
                    throw e
                }
            }
            val oldActive = value("dsh.mobile.active-device.v1")?.trim('"')
            if (oldActive != null && !prefs.contains("active")) aliases[oldActive]?.let {editor.putString("active",it)}
            if (value("dsh.mobile.onboarded.v1") == "1") editor.putBoolean("onboarded", true)
            value("dsh.ui.lastChat.v1")?.let {
                val last = runCatching { Json(it) }.getOrNull()
                if (last != null && last.has("sessionId") && !prefs.contains("last")) {
                    aliases[last.str("deviceId")]?.let {editor.putString("last", it + "/" + last.str("sessionId"))}
                }
            }
            for ((legacy, setting) in mapOf("lastChatRestore" to "restore", "drawerSwipeEnabled" to "swipe",
                "enterToSend" to "enter", "haptic" to "haptic", "screenAlwaysOn" to "awake",
                "lockPortrait" to "portrait", "chat-follow-replies" to "follow", "closeDrawerOnSession" to "autoClose",
                "forceLandscape" to "landscape","recentPhotoPreview" to "recentPhoto")) {
                value("dsh.ui.$legacy.v1")?.let {
                    if (!prefs.contains(setting) && it in listOf("true","false","1","0")) editor.putBoolean(setting, it == "1" || it == "true")
                }
            }
            val fallbackPhoto = value("dsh.ui.rawPhotoSend.v1")
            for ((legacy,id) in aliases) {
                val key = "workspace-recent-$id"
                if (prefs.contains(key)) continue
                val history = value("@pilot/recent-workspaces/v1/$legacy") ?: continue
                editor.putString(key,WorkspaceHistory(history).encoded())
            }
            if (!value("@pilot/heads-up-guide/v1").isNullOrEmpty()) editor.putBoolean("headsUpGuide",true)
            for ((source,setting) in listOf("camera" to "rawCamera","library" to "rawLibrary")) {
                if (!prefs.contains(setting)) {
                    (value("dsh.ui.rawPhotoSend.$source.v1") ?: fallbackPhoto)?.let { editor.putBoolean(setting,it == "true") }
                }
            }
            check(editor.commit())
            val drafts = runCatching { Json(value("dsh.mobile.session-drafts.v1") ?: "{}") }.getOrNull()
            for (device in devices) {
                val owner = "${device.phoneId.ifEmpty { prefix }}/${device.instance}"
                val catalog = value("@dsh/session-cache/v1/$owner")?.let { runCatching { Json(it) }.getOrNull() }
                if (catalog != null && store.get("catalog",device.id) == null) store.saveCatalog(device.id, catalog)
                val root = "@dsh/conversation-cache/v1/$owner/"
                db.rawQuery("SELECT key,value FROM Storage WHERE key LIKE ?", arrayOf("$root%/meta")).use { cursor ->
                    while (cursor.moveToNext()) {
                        val path = cursor.getString(0).removeSuffix("/meta")
                        val key = ThreadKey(device.id, path.removePrefix(root))
                        runCatching {
                            val data = Json(cursor.getString(1))
                            val chunks = data.getInt("chunks")
                            val items = JSONArray()
                            for (index in (chunks - 4).coerceAtLeast(0) until chunks) {
                                val v = value("$path/chunk/${index.toString().padStart(6, '0')}") ?: continue
                                JSONArray(v).objects().forEach { items.put(it) }
                            }
                            if (items.length() > 0 && store.get("page",key.storage) == null) {
                                data.put("items", items).put("oldestSeq", items.getJSONObject(0).optLong("seq"))
                                if (chunks > 4) data.put("hasMore", true)
                                store.savePage(key, data)
                            }
                        }
                    }
                }
                drafts?.keys()?.forEach { name ->
                    if (aliases[name.substringBefore(':')]==device.id && ':' in name) {
                        val text = drafts.str(name, fallback = drafts.obj(name).str("text"))
                        val dest = device.id+"/"+name.substringAfter(':')
                        if (store.get("draft",dest) == null) store.draft(dest, text)
                    }
                }
            }
            return complete
        }
    }
}
