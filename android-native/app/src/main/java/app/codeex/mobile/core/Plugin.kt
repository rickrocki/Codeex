package app.codeex.mobile.core

import java.io.IOException
import kotlinx.coroutines.*

data class PluginUpdate(
    val latest:String,val available:Boolean,val kinds:List<String>,val notes:Map<String,String>
) {
    fun note(locale:String)=sequenceOf(locale,locale.substringBefore('-'),"zh-Hans","zh","en")
        .mapNotNull {notes[it]}.firstOrNull().orEmpty().ifBlank {notes.values.firstOrNull().orEmpty()}

    companion object {
        fun parse(json:Json):PluginUpdate {
            val latest=json.str("latestVersion")
            val release=json.obj("releaseNotes")
            val valid=release.str("version",fallback=latest)==latest
            val values=release.optJSONObject("notes")?:release
            val translations=if(valid) values.keys().asSequence()
                .filter {it.matches(Regex("[a-z]{2,3}(-[A-Za-z]{2,8})?"))}
                .mapNotNull {key -> values.str(key).takeIf {it.isNotBlank()}?.let {key to it.take(12000)} }.toMap() else emptyMap()
            return PluginUpdate(latest,latest.isNotBlank() && json.optBoolean("updateAvailable"),
                if(valid) release.strings("kinds").ifEmpty {json.strings("kinds")} else emptyList(),translations)
        }
    }
}

data class PluginState(
    val host:String, val running:String, val installed:String, val source:String, val supported:Boolean,
    val auto:Boolean?, val changed:Boolean, val appliedAt:String, val last:String, val failure:String,
    val pending:Boolean, val update:PluginUpdate?=null, val local:Boolean=false
) {
    val locked get()=source in setOf("linked","file","workspace")
    val canUpdate get()=supported && !locked && !local
    val available get()=canUpdate && update?.available==true
    fun progressed(previous:PluginState):Boolean = appliedAt!=previous.appliedAt || running!=previous.running ||
        installed!=previous.installed || last!=previous.last

    companion object {
        fun from(host:String,response:Json,self:Json?=null):PluginState {
            val config=self?.optJSONObject("plugin")?:Json()
            val status=response.optJSONObject("status") ?: config
            val last=status.obj("lastApply")
            return PluginState(host,status.str("runningVersion",fallback=config.str("runningVersion")),
                status.str("installedVersion",fallback=config.str("installedVersion")),
                status.str("source",fallback=config.str("source")),
                status.optBoolean("supported",config.optBoolean("supported")),
                config.optBoolean("autoUpdate").takeIf {config.has("autoUpdate")},
                status.optBoolean("shellChanged")||config.optBoolean("firstInstallPendingRestart"),
                status.str("appliedAt"),last.toString(),last.obj("failure").str("message"),
                status.optJSONObject("pendingUpdate")!=null,response.optJSONObject("update")?.let(PluginUpdate::parse))
        }
    }
}

suspend fun MobileClient.pluginInfo():PluginState=coroutineScope {
    val settings=async {
        try {get("/plugin/self")} catch(e:IOException) {null}
    }
    val status=try {get("/plugin/update/status")} catch(e:HostError) {
        if(e.status!=404 || settings.await()==null) throw e
        Json()
    }
    PluginState.from(device.id,status,settings.await())
}

suspend fun MobileClient.pluginCheck(state:PluginState):PluginState {
    require(state.host==device.id)
    if(!state.canUpdate) return state
    return try {
        val result=post("/plugin/update/check",Json())
        val next=if(result.has("status")) PluginState.from(device.id,result).copy(auto=state.auto) else state
        next.copy(update=PluginUpdate.parse(result.getJSONObject("update")))
    } catch(e:HostError) {
        if(e.code=="local-fork") state.copy(local=true,update=null) else throw e
    }
}

suspend fun MobileClient.pluginAuto(state:PluginState,enable:Boolean):PluginState {
    require(state.host==device.id && state.canUpdate && state.auto!=null)
    val result=post("/plugin/self/auto",json("enabled" to enable))
    return state.copy(auto=result.getJSONObject("plugin").getBoolean("autoUpdate"))
}

suspend fun MobileClient.pluginDefer(state:PluginState):PluginState {
    require(state.host==device.id && state.canUpdate && state.pending)
    post("/plugin/update/defer",Json())
    return state.copy(pending=false)
}

/** The start response is only an acknowledgement. Only status reads may be retried. */
suspend fun MobileClient.pluginApply(state:PluginState,reconnecting:()->Unit):PluginState {
    require(state.host==device.id && state.available)
    val start=post("/plugin/update/apply",json("force" to true))
    if(!start.optBoolean("started")) throw IOException("更新请求未被接受")
    var interrupted=false
    val result=withTimeoutOrNull(120000L) {
        var latest:PluginState?=null
        while(latest==null) {
            delay(1800L)
            val current=try {pluginInfo()} catch(e:IOException) {
                if(!interrupted) reconnecting()
                interrupted=true
                continue
            }
            if(current.progressed(state)) {
                if(current.failure.isNotBlank()) throw IOException(current.failure)
                if(current.running==state.update?.latest || current.installed==state.update?.latest ||
                    current.appliedAt.isNotEmpty() && current.appliedAt!=state.appliedAt) latest=current
            }
        }
        latest
    }
    return result ?: throw IOException("尚未确认插件更新结果，请刷新设备状态")
}
