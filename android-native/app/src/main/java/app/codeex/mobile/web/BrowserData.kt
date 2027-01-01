package app.codeex.mobile.web

import app.codeex.mobile.core.*
import okhttp3.HttpUrl.Companion.toHttpUrlOrNull
import java.net.URLEncoder
import java.util.Locale

/** Only explicit, non-credentialed HTTP(S) addresses may reach the system renderer. */
fun webAddress(input:String):String? {
    val raw=input.trim()
    if(raw.length !in 1..16384 || raw.any {it.isISOControl() || it=='\\'} ||
        (!raw.startsWith("https://",true) && !raw.startsWith("http://",true))) return null
    val url=raw.toHttpUrlOrNull() ?: return null
    if(url.username.isNotEmpty() || url.password.isNotEmpty()) return null
    return url.toString()
}

fun resolveAddress(input:String):String? {
    val value=input.trim().take(8192)
    if(value.isBlank() || value.any(Char::isISOControl)) return null
    if(value.startsWith("https://",true) || value.startsWith("http://",true)) return webAddress(value)
    val host=value.substringBefore('/').substringBefore('?').substringBefore('#')
    val explicitPort=Regex("""^(.+):\d{1,5}$""").matches(host)
    val local=host.substringBefore(':').lowercase(Locale.ROOT)=="localhost" ||
        Regex("""\d{1,3}(\.\d{1,3}){3}(:\d+)?""").matches(host) || host.startsWith("[")
    if(!value.any(Char::isWhitespace) && ('@' !in host && ('.' in host || explicitPort || local))) {
        val url=webAddress((if(local || explicitPort) "http://" else "https://")+value)
        if(url!=null) return url
    }
    if(Regex("^[A-Za-z][A-Za-z0-9+.-]*:").containsMatchIn(value)) return null
    return "https://www.bing.com/search?q="+URLEncoder.encode(value,"UTF-8").replace("+","%20")
}

enum class WebList(val field:String,val time:String,val limit:Int) {
    Bookmarks("bookmarks","addedAt",500),History("history","visitedAt",1000),Downloads("downloads","at",200)
}

data class WebRecord(val id:String,val url:String,val title:String,val at:Long,val receipt:Long=0L) {
    val host get()=url.toHttpUrlOrNull()?.host.orEmpty()
    fun matches(filter:String)=filter.isBlank() || title.contains(filter.trim(),true) || url.contains(filter.trim(),true)
    fun saved(type:WebList)=json("id" to id,"url" to url,"title" to title,"fileName" to title,
        type.time to at,"receipt" to receipt)
    companion object {
        fun read(row:Json,type:WebList):WebRecord? {
            if(row.optBoolean("incognito")) return null
            val url=webAddress(row.str("url"))?:return null
            return WebRecord(row.str("id").take(160).ifEmpty {newId()},url,row.str("title","fileName").take(500),
                row.optLong(type.time,row.optLong("at")).coerceAtLeast(0),row.optLong("receipt"))
        }
    }
}

data class WebTab(val id:String=newId(),val url:String="",val title:String="",val incognito:Boolean=false,
    val pinned:Boolean=false,val desktop:Boolean=false,val scroll:Int=0,val group:String="",val zoom:Int=100,
    val readerSize:Int=18,val readerTheme:String="light",val readerWidth:Int=1) {
    val host get()=url.toHttpUrlOrNull()?.host.orEmpty()
    val display get()=title.ifBlank {host.ifBlank {url}}
    fun saved()=json("id" to id,"title" to title,"url" to url,"pinned" to pinned,"desktopUa" to desktop,
        "scrollY" to scroll,"groupId" to group,"zoom" to zoom,"readerStyle" to
        json("fontSize" to readerSize,"theme" to readerTheme,"width" to readerWidth))
    companion object {
        fun read(data:Json):WebTab? {
            if(data.optBoolean("incognito")) return null
            val address=data.str("url")
            val style=data.obj("readerStyle")
            val url=if(address.isBlank()) "" else webAddress(address) ?:return null
            return WebTab(data.str("id").take(160).ifEmpty {newId()},url,data.str("title").take(500),
                false,data.optBoolean("pinned"),data.optBoolean("desktopUa"),data.optInt("scrollY").coerceAtLeast(0),
                data.str("groupId"),data.optInt("zoom",100).coerceIn(50,200),
                style.optInt("fontSize",18).coerceIn(12,36),style.str("theme",fallback="light")
                    .takeIf {it in setOf("dark","light","sepia")} ?: "light",style.optInt("width",1).coerceIn(0,2))
        }
    }
}

data class BrowserData(
    val tabs:List<WebTab> = emptyList(),
    val activeId:String="",
    val closed:List<WebTab> = emptyList(),
    val groups:Map<String,String> = emptyMap(),
    val records:Map<WebList,List<WebRecord>> = emptyMap()
) {
    val current get()=tabs.firstOrNull {it.id==activeId} ?: tabs.firstOrNull()
    fun rows(type:WebList)=records[type].orEmpty()
    fun replace(type:WebList,values:List<WebRecord>)=copy(records=records+(type to values.take(type.limit)))
    fun update(item:WebTab):BrowserData {
        if(item.url.isNotEmpty() && webAddress(item.url)==null) return this
        return copy(tabs=tabs.map {if(it.id==item.id) item else it})
    }
    fun add(address:String="",privateMode:Boolean=false):BrowserData {
        val url=if(address.isEmpty()) "" else webAddress(address)?:return this
        val tab=WebTab(url=url,incognito=privateMode)
        return copy(tabs=tabs+tab,activeId=tab.id)
    }
    fun close(ids:Set<String>):BrowserData {
        val index=tabs.indexOfFirst {it.id==activeId}
        val keep=tabs.filter {it.id !in ids}
        val removed=tabs.filter {it.id in ids && !it.incognito && it.url.isNotEmpty()}.asReversed()
        val selected=if(activeId !in ids) activeId else keep.getOrNull(index.coerceAtMost(keep.lastIndex))?.id.orEmpty()
        return copy(tabs=keep,activeId=selected,closed=(removed+closed).distinctBy {it.id}.take(10))
    }
    fun restore(id:String):BrowserData {
        val tab=closed.firstOrNull {it.id==id}?:return this
        return copy(tabs=tabs.filterNot {it.id==id}+tab,activeId=id,closed=closed-tab)
    }
    fun record(type:WebList,tab:WebTab,at:Long=System.currentTimeMillis(),receipt:Long=0L):BrowserData {
        if(tab.incognito && type!=WebList.Bookmarks) return this
        val url=webAddress(tab.url)?:return this
        val row=WebRecord(newId(),url,tab.display.take(500),at,receipt)
        val rest=if(type==WebList.Downloads) rows(type) else rows(type).filterNot {it.url==url}
        return replace(type,listOf(row)+rest)
    }
    fun bookmark(tab:WebTab):BrowserData {
        val records=rows(WebList.Bookmarks)
        val prior=records.firstOrNull {it.url==tab.url}
        return if(prior!=null) replace(WebList.Bookmarks,records-prior) else record(WebList.Bookmarks,tab)
    }
    fun topSites():List<WebRecord> {
        val sites=rows(WebList.History).filter {it.host.isNotBlank()}.groupBy {it.host}
        return sites.values.sortedByDescending {it.size}.take(8).map {it.first()}
    }
    fun suggest(query:String):List<WebRecord> = (rows(WebList.Bookmarks)+rows(WebList.History))
        .asSequence().filter {it.matches(query)}.distinctBy {it.url}.take(12).toList()
    fun removeGroup(id:String)=copy(groups=groups-id,
        tabs=tabs.map {if(it.group==id) it.copy(group="") else it},
        closed=closed.map {if(it.group==id) it.copy(group="") else it})

    fun saved():Json {
        val keep=tabs.filterNot {it.incognito}.takeLast(100)
        return json("tabs" to keep.map {it.saved()},"activeId" to keep.firstOrNull {it.id==activeId}?.id,
            "groups" to groups.map {json("id" to it.key,"name" to it.value)},
            "closed" to closed.filterNot {it.incognito}.take(10).map {it.saved()}).also {data->
            for(type in WebList.entries) data.put(type.field,org.json.JSONArray(rows(type).map {it.saved(type)}))
        }
    }
    companion object {
        fun read(data:Json):BrowserData {
            val tabs=data.rows("tabs").mapNotNull(WebTab::read).distinctBy {it.id}.takeLast(100)
            val active=data.str("activeId").takeIf {id->tabs.any {it.id==id}}?:tabs.lastOrNull()?.id.orEmpty()
            val groups=data.rows("groups").filter {it.str("name").isNotBlank() && it.str("id").isNotBlank()}
                .take(100).associate {it.str("id") to it.str("name").take(80)}
            val records=WebList.entries.associateWith {type->
                data.rows(type.field).mapNotNull {WebRecord.read(it,type)}.distinctBy {it.id}.sortedByDescending {it.at}.take(type.limit)
            }
            return BrowserData(tabs,active,data.rows("closed").mapNotNull(WebTab::read)
                .filter {r->r.url.isNotEmpty() && tabs.none {it.id==r.id}}.distinctBy {it.id}.take(10),groups,records)
        }
    }
}
