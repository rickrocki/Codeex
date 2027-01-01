package app.codeex.mobile.core

import kotlinx.coroutines.*
import kotlin.math.roundToInt

val usageWindows=listOf("today","yesterday","3d","7d","30d","all")

private fun Json.count(field:String)=optLong(field).coerceAtLeast(0L)

data class TokenUsage(val input:Long=0,val read:Long=0,val write:Long=0,val output:Long=0,val requests:Long=0,val turns:Long=0) {
    val billedInput get()=input+read+write
    val total get()=billedInput+output
    val hitPercent get()=if(billedInput==0L) null else (100.0*read/billedInput).roundToInt()
    operator fun plus(other:TokenUsage)=TokenUsage(input+other.input,read+other.read,write+other.write,
        output+other.output,requests+other.requests,turns+other.turns)
    companion object {
        fun from(row:Json)=TokenUsage(row.count("uncachedInputTokens"),row.count("cacheReadTokens"),
            row.count("cacheWriteTokens"),row.count("outputTokens"),
            row.count(if(row.has("requests")) "requests" else "steps"),row.count("turns"))
    }
}
data class UsageDay(val day:String,val usage:TokenUsage)
data class UsageContext(val key:ThreadKey,val time:Long,val system:Long,val tools:Long,val messages:Long) {
    val total get()=system+tools+messages
}
data class UsageSession(val key:ThreadKey,val title:String,val project:String,val lastText:String,val gone:Boolean,
                        val lastAt:Long,val billed:Long,val turns:Long)
data class UsageModel(val provider:String,val model:String,val providerName:String,val label:String,
                      val vendor:String,val usage:TokenUsage,val lastAt:Long)
data class UsageReport(
    val range:String,val kpi:TokenUsage,val sessionCount:Long,val activeMs:Long,val days:List<UsageDay>,
    val heat:Map<String,Long>, val models:List<UsageModel>,val sessions:List<UsageSession>,
    val composition:UsageContext?,val untracked:Long,val vendors:Map<String,String>
) {
    val activeDays get()=days.count {it.usage.requests>0 || it.usage.turns>0}
    companion object {
        private val isoDay=Regex("""\d{4}-\d{2}-\d{2}""")
        fun parse(host:String,data:Json,heat:Map<String,Long> = emptyMap()):UsageReport {
            val span=data.str("range")
            require(span in usageWindows && data.has("kpi"))
            val kpi=data.getJSONObject("kpi")
            val days=data.rows("days").mapNotNull {
                val date=it.str("day")
                if(date.matches(isoDay)) UsageDay(date,TokenUsage.from(it)) else null
            }
            val map=data.rows("heatmap").filter {it.str("day").matches(isoDay)}
                .associate {it.str("day") to it.count("tokens")}.ifEmpty {heat}
            val sessions=data.rows("sessions").mapNotNull { row->
                val id=row.str("sessionId")
                if(id.isBlank()) null else UsageSession(ThreadKey(host,id),row.str("title"),
                    row.str("workspaceName",fallback=row.str("cwd").trimEnd('\\','/').substringAfterLast('\\').substringAfterLast('/')),
                    row.str("lastText"),row.optBoolean("gone"),row.count("lastAt"),row.count("billedTokens"),row.count("turns"))
            }
            val vendors=data.obj("vendors")
            val models=data.rows("models").mapNotNull {row->
                val name=row.str("model","modelName")
                if(name.isBlank()) null else UsageModel(row.str("provider"),name,row.str("providerName","provider"),
                    row.str("modelName","model"),row.str("vendor"),TokenUsage.from(row),row.count("lastAt"))
            }
            val composition=data.optJSONObject("composition")?.let {
                UsageContext(ThreadKey(host,data.str("compositionSessionId")),data.count("compositionAt"),
                    it.count("systemTokens"),it.count("toolsTokens"),it.count("messageTokens"))
            }?.takeIf {it.total>0}
            return UsageReport(span,TokenUsage.from(kpi),kpi.count("sessions"),kpi.count("activeMs"),
                days,map,models,sessions,composition,data.count("untrackedBilled"),
                models.map {it.vendor}.filter {it.isNotEmpty()}.distinct().associateWith {vendors.str(it)})
        }

        /** Merge device-local calendar days, never session ids from different device namespaces. */
        fun merge(items:List<UsageReport>):UsageReport {
            require(items.isNotEmpty() && items.all {it.range==items.first().range})
            val dates=sortedMapOf<String,TokenUsage>()
            val heat=sortedMapOf<String,Long>()
            val models=linkedMapOf<Pair<String,String>,UsageModel>()
            val vendors=mutableMapOf<String,String>()
            var kpi=TokenUsage()
            for(report in items) {
                kpi+=report.kpi
                report.days.forEach { dates[it.day]=(dates[it.day]?:TokenUsage())+it.usage }
                report.heat.forEach {(date,value)->heat[date]=(heat[date]?:0)+value}
                for(model in report.models) {
                    val key=model.provider to model.model
                    val old=models[key]
                    models[key]=if(old==null) model else (if(model.lastAt>=old.lastAt) model else old)
                        .copy(usage=old.usage+model.usage)
                }
                vendors.putAll(report.vendors.filterValues {it.isNotBlank()})
            }
            val sessions=items.flatMap {it.sessions}.sortedWith(compareBy<UsageSession> {it.gone}
                .thenByDescending {it.billed}.thenByDescending {it.lastAt})
            return UsageReport(items.first().range,kpi,items.sumOf {it.sessionCount},items.sumOf {it.activeMs},
                dates.map {UsageDay(it.key,it.value)},heat,models.values.sortedWith(compareByDescending<UsageModel> {it.usage.total}
                    .thenByDescending {it.lastAt}),sessions,items.mapNotNull {it.composition}.maxByOrNull {it.time},
                items.sumOf {it.untracked},vendors)
        }
    }
}

data class UsageSnapshot(val reports:Map<String,UsageReport>,val missing:Map<String,Int>) {
    companion object {
        fun read(host:String,reply:Json):Map<String,UsageReport> {
            val primary=UsageReport.parse(host,reply.getJSONObject("overview"))
            val ranges=reply.obj("ranges")
            return buildMap {
                put(primary.range,primary)
                for(span in usageWindows) {
                    if(span==primary.range) continue
                    val entry=ranges.optJSONObject(span) ?: continue
                    if(entry.str("range")!=span) continue
                    runCatching {UsageReport.parse(host,entry,primary.heat)}.getOrNull()?.let {put(span,it)}
                }
            }
        }

        fun merge(responses:List<Map<String,UsageReport>>):UsageSnapshot {
            val merged=mutableMapOf<String,UsageReport>()
            val failures=mutableMapOf<String,Int>()
            for(span in usageWindows) {
                val available=responses.mapNotNull {it[span]}
                failures[span]=responses.size-available.size
                if(available.isNotEmpty()) merged[span]=UsageReport.merge(available)
            }
            return UsageSnapshot(merged,failures)
        }
    }
}

suspend fun MobileClient.usage(span:String,fresh:Boolean=false):Map<String,UsageReport> {
    require(span in usageWindows)
    val args=json("range" to span,"heat" to "once")
    if(fresh) args.put("fresh","1")
    val response=get("/stats/overview",args)
    return withContext(Dispatchers.Default) {UsageSnapshot.read(device.id,response)}
}

suspend fun loadUsage(clients:List<MobileClient>,span:String,fresh:Boolean):UsageSnapshot=coroutineScope {
    val result=clients.distinctBy {it.device.id}.map { client ->
        async {
            try { withTimeoutOrNull(15000) {client.usage(span,fresh)} ?: emptyMap() }
            catch(e:CancellationException) {throw e}
            catch(_:Exception) {emptyMap()}
        }
    }.awaitAll()
    withContext(Dispatchers.Default) {UsageSnapshot.merge(result)}
}
