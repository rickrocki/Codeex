package app.codeex.mobile.storage

import android.content.Context
import android.net.Uri
import android.util.Base64
import app.codeex.mobile.core.*
import org.json.JSONArray
import java.io.File
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/** Both sources are read-only. Device ids can differ from the host's stable instance id. */
internal object LegacyOutbox {
    private const val SERVICE_RECORD="dsh.keepalive.config.v1"

    /** Use the existing app-scoped key, without generating or changing a legacy key. */
    fun service(context:Context):List<Json> {
        val prefs=context.getSharedPreferences("dsh_keepalive",Context.MODE_PRIVATE)
        val data=prefs.getString(SERVICE_RECORD,null) ?: return emptyList()
        return runCatching {
            val keys=KeyStore.getInstance("AndroidKeyStore").apply {load(null)}
            val key=keys.getKey(SERVICE_RECORD,null) as? SecretKey?:return emptyList()
            decode(data,key)
        }.getOrDefault(emptyList())
    }

    internal fun decode(data:String,key:SecretKey):List<Json> {
        val bytes=Base64.decode(data,Base64.NO_WRAP)
        require(bytes.size>=28)
        val reader=Cipher.getInstance("AES/GCM/NoPadding")
        reader.init(Cipher.DECRYPT_MODE,key,GCMParameterSpec(128,bytes,0,12))
        return Json(reader.doFinal(bytes,12,bytes.size-12).decodeToString()).obj("outbox").rows("entries")
    }

    fun rows(raw:String?):List<Json> {
        if(raw.isNullOrBlank()) return emptyList()
        return runCatching {
            if(raw.trimStart().startsWith("[")) JSONArray(raw).objects() else Json(raw).rows("entries")
        }.getOrDefault(emptyList())
    }

    fun aliases(devices:List<Device>,entries:List<Json>):Map<String,String> {
        val ids=devices.map {it.id}.toSet()
        val names=mutableMapOf<String,MutableSet<String>>()
        fun bind(alias:String,id:String) {
            if(alias.isBlank() || alias in ids || id !in ids) return
            names.getOrPut(alias) {mutableSetOf()}.add(id)
        }
        for(device in devices) bind(device.phoneId,device.id)
        for(item in entries) bind(item.str("deviceId","id"),item.obj("session").str("instanceId"))
        return ids.associateWith {it}+names.filterValues {it.size==1}.mapValues {it.value.single()}
    }

    fun imports(sources:List<Json>,aliases:Map<String,String>):List<PendingSend> {
        val rows=mutableMapOf<String,PendingSend>()
        for(row in sources) {
            val client=row.str("clientMessageId","id")
            val owner=aliases[row.str("deviceId","scope")]?:continue
            val session=row.str("sessionId")
            if(client.isBlank() || session.isBlank() || client.length>300 || session.length>500) continue
            val key=ThreadKey(owner,session)
            val text=row.str("text")
            val rawFiles=row.rows("attachments")
            val content=buildList {
                if(text.isNotBlank()) add(json("type" to "text","text" to text))
                for(item in rawFiles) if(item.str("uploadId").isNotEmpty()) {
                    add(json("type" to "image","uploadId" to item.str("uploadId"),
                        "mediaType" to item.str("mediaType"),"name" to item.str("name")))
                }
            }
            val missing=rawFiles.filter {it.str("uploadId").isEmpty()}.map {it.str("uri")}
            if(content.isEmpty() && missing.isEmpty()) continue
            val model=row.obj("modelSelection")
            val provider=model.str("provider",fallback=row.str("modelProvider"))
            val modelName=model.str("model",fallback=row.str("modelId"))
            val mode=row.str("mode",fallback="queue")
            val target=key.params().copyWith("clientMessageId" to client,"content" to content,
                "mode" to mode,"autoTitle" to if(key.codex) true else null)
            if(provider.isNotBlank() && modelName.isNotBlank()) {
                target.put("modelSelection",json("provider" to provider,"model" to modelName,
                    "reasoningEffort" to model.str("reasoningEffort",fallback=row.str("modelEffort")).ifEmpty {null}))
            }
            val parent=row.str("subagentParentId")
            if(parent.isNotEmpty()) target.put("subagentParentId",parent)
            // A pre-upgrade steer has no verified current turn. Restore it to the composer for review.
            val review=missing.isNotEmpty() || mode!="queue" || parent.isNotEmpty()
            val send=PendingSend(key,target,text,created=row.optLong("createdAt",System.currentTimeMillis()),
                state=Delivery.Checking,recoveredFiles=missing,review=review)
            val prior=rows[send.slot]
            if(prior==null || rawFiles.size>prior.recoveredFiles.size+prior.payload.rows("content").count {it.str("type")=="image"})
                rows[send.slot]=send
        }
        return rows.values.sortedBy {it.created}
    }

    /** Only use original app-owned attachment cache files, never arbitrary paths from a record. */
    fun attachment(context:Context,raw:String):Uri?=runCatching {
        val uri=Uri.parse(raw)
        if(uri.scheme!="file" && uri.scheme!=null) return null
        val cache=context.cacheDir.canonicalFile
        val root=File(cache,"dsh-attachments").canonicalFile
        if(root.parentFile!=cache || root.name!="dsh-attachments") return null
        val file=File(uri.path?:return null).canonicalFile
        if(!file.isFile || !file.path.startsWith(root.path+File.separator)) return null
        Uri.fromFile(file)
    }.getOrNull()
}
