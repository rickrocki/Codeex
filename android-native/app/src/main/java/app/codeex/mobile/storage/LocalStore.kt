package app.codeex.mobile.storage

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import androidx.core.database.sqlite.transaction
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import app.codeex.mobile.core.*
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec
import org.json.JSONArray
import java.io.ByteArrayOutputStream
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.channels.BufferOverflow

class LocalStore(private val context: Context) : SQLiteOpenHelper(context, "pilot-native.db", null, 2) {
    val uploads=object:UploadJournal {
        override fun read(key:String)=UploadCheckpoint.parse(get("upload",key))
        override fun write(key:String,checkpoint:UploadCheckpoint?) {
            put("upload",key,checkpoint?.encoded().orEmpty())
            if(checkpoint?.index==0) {
                writableDatabase.delete("records",
                    "kind='upload' AND (modified<? OR id IN (SELECT id FROM records WHERE kind='upload' ORDER BY modified DESC LIMIT -1 OFFSET 32))",
                    arrayOf((System.currentTimeMillis()-601200000L).toString()))
            }
        }
    }
    val prefs = context.getSharedPreferences("pilot-native", Context.MODE_PRIVATE)
    private val keyAlias = "pilot.devices.v1"

    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL("CREATE TABLE records (kind TEXT NOT NULL, id TEXT NOT NULL, value TEXT NOT NULL, modified INTEGER NOT NULL, PRIMARY KEY(kind,id))")
        createParts(db)
    }

    private fun createParts(db: SQLiteDatabase) {
        db.execSQL("CREATE TABLE parts (kind TEXT NOT NULL, id TEXT NOT NULL, part INTEGER NOT NULL, bytes BLOB NOT NULL, PRIMARY KEY(kind,id,part))")
        db.execSQL("""CREATE TRIGGER clear_parts AFTER DELETE ON records BEGIN
            DELETE FROM parts WHERE kind=OLD.kind AND id=OLD.id;
        END""")
    }

    override fun onUpgrade(db: SQLiteDatabase, old: Int, new: Int) {
        if (old < 2) {
            createParts(db)
            // Early builds could write large drafts or sends that did not fit a CursorWindow.
            val large = mutableListOf<Triple<String, String, Int>>()
            db.rawQuery("SELECT kind,id,length(CAST(value AS BLOB)) FROM records WHERE length(CAST(value AS BLOB)) > $PART",null).use {
                while (it.moveToNext()) large.add(Triple(it.getString(0),it.getString(1),it.getInt(2)))
            }
            for ((kind,id,size) in large) {
                for (index in 0 until size step PART) {
                    db.execSQL("""INSERT INTO parts SELECT kind,id,?,substr(CAST(value AS BLOB),?,$PART)
                        FROM records WHERE kind=? AND id=?""",arrayOf<Any>(index/PART,index+1,kind,id))
                }
                db.execSQL("UPDATE records SET value='' WHERE kind=? AND id=?",arrayOf(kind,id))
            }
        }
    }

    fun migrate(): Boolean {
        if (prefs.getBoolean("imported", false)) return true
        val ok = Legacy(context).read(this)
        return ok && prefs.edit().putBoolean("imported", true).commit()
    }

    private fun key(): SecretKey {
        val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (store.getKey(keyAlias, null) as? SecretKey)?.let { return it }
        val builder = KeyGenParameterSpec.Builder(keyAlias, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .setKeySize(256)
        return KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore").run {
            init(builder.build())
            generateKey()
        }
    }

    fun saveDevices(devices: List<Device>) = synchronized(pairingLock) {
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, key())
        val value = JSONArray(devices.map { it.credentials }).toString().toByteArray()
        val encrypted = cipher.iv + cipher.doFinal(value)
        check(prefs.edit().putString("devices", encrypted.b64()).commit()) { "无法保存配对信息" }
    }

    // The foreground UI and the background service can start in either order.
    // Retire the old credential before either one opens a connection.
    fun pilotDevices(): List<Device> = synchronized(pairingLock) {
        val all = devices()
        val desktops = all.filter { it.host.startsWith("Codex · ") }
            .map { it.host.removePrefix("Codex · ") }.toSet()
        val keep = all.filterNot { device ->
            !device.credentials.optBoolean("pilotUnified") &&
                device.isStandaloneHarness(runCatching { catalog(device.id) }.getOrNull(), desktops)
        }
        if (keep.size != all.size) {
            saveDevices(keep)
            val retired = (all - keep.toSet()).map { it.id }.toSet()
            val edit = prefs.edit()
            if (prefs.getString("active",null).orEmpty() in retired) edit.remove("active")
            if (prefs.getString("last",null).orEmpty().substringBefore('/') in retired) edit.remove("last")
            for (id in retired) edit.remove("off-$id")
            edit.apply()
        }
        keep
    }

    fun devices(): List<Device> {
        val bytes = prefs.getString("devices", null)?.bytes64() ?: return emptyList()
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.DECRYPT_MODE, key(), GCMParameterSpec(128, bytes, 0, 12))
        val data = cipher.doFinal(bytes, 12, bytes.size - 12)
        return JSONArray(data.decodeToString()).objects().map(::Device)
    }

    fun put(kind: String, id: String, value: String) {
        if (value.isEmpty()) {
            writableDatabase.delete("records", "kind=? AND id=?", arrayOf(kind, id))
            return
        }
        val bytes = if (value.length > PART / 3) value.toByteArray().takeIf { it.size > PART } else null
        val db = writableDatabase
        db.beginTransaction()
        try {
            // Explicit deletion invokes the trigger even when recursive triggers are disabled.
            db.delete("records","kind=? AND id=?",arrayOf(kind,id))
            val values = ContentValues().apply {
                put("kind", kind)
                put("id", id)
                put("value", if (bytes == null) value else "")
                put("modified", System.currentTimeMillis())
            }
            db.insertOrThrow("records", null, values)
            if (bytes != null) {
                db.compileStatement("INSERT INTO parts(kind,id,part,bytes) VALUES (?,?,?,?)").use { statement ->
                    statement.bindString(1,kind)
                    statement.bindString(2,id)
                    for (offset in bytes.indices step PART) {
                        statement.bindLong(3,(offset/PART).toLong())
                        statement.bindBlob(4,bytes.copyOfRange(offset,minOf(bytes.size,offset+PART)))
                        statement.executeInsert()
                    }
                }
            }
            db.setTransactionSuccessful()
        } finally { db.endTransaction() }
    }

    fun get(kind: String, id: String): String? {
        return readRecords(kind,id).firstOrNull()?.second
    }

    fun list(kind: String): List<Pair<String,String>> = readRecords(kind,null)

    private fun readRecords(kind: String,id: String?): List<Pair<String,String>> {
        val rows = mutableListOf<Pair<String,String>>()
        val where = if (id == null) "" else " AND r.id=?"
        val args = if (id == null) arrayOf(kind) else arrayOf(kind,id)
        val sql = """SELECT r.id,r.value,p.part,p.bytes FROM records r
            LEFT JOIN parts p ON p.kind=r.kind AND p.id=r.id WHERE r.kind=?$where
            ORDER BY r.modified DESC,r.id,p.part"""
        readableDatabase.rawQuery(sql,args).use { cursor ->
            var current = ""
            var collecting: ByteArrayOutputStream? = null
            fun finish() {
                collecting?.let { rows += current to it.toString("UTF-8") }
                collecting = null
            }
            while (cursor.moveToNext()) {
                val key = cursor.getString(0)
                if (key != current) { finish(); current = key }
                if (cursor.isNull(2)) rows += key to cursor.getString(1)
                else {
                    val bytes = collecting ?: ByteArrayOutputStream(PART).also { collecting = it }
                    bytes.write(cursor.getBlob(3))
                }
            }
            finish()
        }
        return rows
    }

    fun clearCache(id: String? = null) {
        val where = if (id == null) "" else " AND (id=? OR substr(id,1,length(?)+1)=?||'/')"
        writableDatabase.delete("records", "kind IN ('page','catalog','models','upload')$where",
            if (id == null) null else arrayOf(id,id,id))
    }

    fun catalog(owner: String) = get("catalog", owner)?.let { Json(it) }
    fun saveCatalog(owner: String, data: Json) = put("catalog", owner, data.toString())
    fun page(key: ThreadKey) = get("page", key.storage)?.let { Page.parse(key, Json(it)) }

    /** Read at most one cached transcript at once, including records larger than CursorWindow. */
    suspend fun search(keys: Collection<ThreadKey>, query: String): Map<ThreadKey,MessageMatch> {
        if (query.isBlank() || keys.isEmpty()) return emptyMap()
        val existing=keys.associateBy { it.storage }
        val matches=linkedMapOf<ThreadKey,MessageMatch>()
        val cached=readableDatabase.rawQuery("SELECT id FROM records WHERE kind='page' ORDER BY modified DESC",null).use {
            buildList { while (it.moveToNext()) existing[it.getString(0)]?.let(::add) }
        }
        for (key in cached) {
            kotlinx.coroutines.yield()
            val page=runCatching { page(key) }.getOrNull() ?: continue
            val hit=page.matchText(query) ?: continue
            matches[key]=hit
        }
        return matches
    }

    fun savePage(key: ThreadKey, data: Json) = put("page", key.storage, data.toString())

    // The service and activity have separate SQLite helpers. Recheck the cursor
    // inside the write transaction so an older in-flight read cannot win.
    internal fun cachePage(key: ThreadKey, next: Page, background: Boolean = false) {
        val saved = writableDatabase.transaction {
            val previous = runCatching { page(key) }.getOrNull()
            if (previous != null && !next.canReplace(previous)) return@transaction false
            val page = if (previous != null && background) next.merge(previous) else next
            savePage(key,page.snapshot())
            true
        }
        if (saved && background) updates.tryEmit(key)
    }

    fun draft(id: String, text: String, block: LongDraft? = null) {
        writableDatabase.transaction {
            put("draft",id,text)
            put("draft-span",id,block?.stored().orEmpty())
        }
    }

    fun importFavorites(rows: List<Favorite>) {
        val db = writableDatabase
        db.beginTransaction()
        try {
            for (row in rows.asReversed()) if (get("favorite",row.address) == null)
                put("favorite",row.address,row.saved().toString())
            db.setTransactionSuccessful()
        } finally { db.endTransaction() }
    }

    fun pending() = list("send").mapNotNull { (old,raw)->
        val item=runCatching {PendingSend.restore(Json(raw)).also {it.slot}}.getOrNull() ?: return@mapNotNull null
        if(old==item.id && old!=item.slot) {
            if(get("send",item.slot)==null) pending(item)
            removePending(old)
        }
        item
    }.distinctBy {it.slot}.sortedBy {it.created}
    fun pending(send: PendingSend) = put("send", send.slot, send.saved().toString())

    /** Before the desktop returns a session ID a board submission is still a draft.
     * Recover it as editable text on restart and never repeat a session creation. */
    fun stageBoard(token: String, address: String, text: String, files: List<Json>) {
        writableDatabase.transaction {
            put("board-draft",token,json("address" to address,"text" to text,"files" to files).toString())
            draft(address,"")
            put("attachments",address,"")
        }
    }

    fun finishBoard(token: String, send: PendingSend) {
        require(token == send.id)
        writableDatabase.transaction {
            pending(send)
            put("board-draft",token,"")
        }
    }

    fun recoverBoardDrafts() {
        val rows = list("board-draft")
        if (rows.isEmpty()) return
        writableDatabase.transaction {
            for ((token,raw) in rows) {
                val row = runCatching { Json(raw) }.getOrNull() ?: continue
                val id = row.str("address")
                if (id.isBlank()) continue
                val existing = get("draft",id).orEmpty()
                val text = listOf(existing,row.optString("text")).filter(String::isNotBlank).joinToString("\n")
                val files = (get("attachments",id)?.let { JSONArray(it).objects() }.orEmpty()+row.rows("files"))
                draft(id,text,LongDraft.insertion(existing,text))
                if (files.isNotEmpty()) put("attachments",id,JSONArray(files).toString())
                put("board-draft",token,"")
            }
        }
    }

    /** A killed process must recover either the editable draft or the complete outbox
     * entry. The draft address may still be a workspace until /session/new returns. */
    fun enqueue(send: PendingSend, address: String, consumeText: Boolean, remaining: List<Json>?) {
        require(address.substringBefore('/') == send.key.device)
        writableDatabase.transaction {
            pending(send)
            if (consumeText) draft(address,"")
            if (remaining != null) put("attachments",address,
                if (remaining.isEmpty()) "" else JSONArray(remaining).toString())
        }
    }

    fun removePending(id: String) = put("send", id, "")

    internal companion object {
        private val pairingLock = Any()
        private const val PART = 192 * 1024
        val updates = MutableSharedFlow<ThreadKey>(extraBufferCapacity=32, onBufferOverflow=BufferOverflow.DROP_OLDEST)
    }
}
