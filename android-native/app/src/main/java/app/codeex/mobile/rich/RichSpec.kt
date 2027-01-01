package app.codeex.mobile.rich

import app.codeex.mobile.core.*
import org.json.JSONArray

/** Message cards are data. They never create an interpreter or get access to a desktop client. */
data class Component(val type:String, val props:Json, val key:String, val children:List<Component>) {
    val title get()=props.str("title","heading").take(8000)
    val label get()=props.str("label","name").ifBlank { title }.take(8000)
    val text get()=props.str("text","content","value","body","description","label","title").take(8000)
    val name get()=props.str("name","field","id","key",fallback=key)
    val initial get()=props.opt("initial") ?: props.opt("defaultValue") ?: props.opt("value") ?: props.opt("checked")
    fun leaves():List<Component> = listOf(this)+children.flatMap { it.leaves() }
    fun visible(fields:Map<String,Any>):Boolean {
        if (props.optBoolean("hidden")) return false
        val whenValue=props.opt("when") ?: return true
        if(whenValue is Boolean) return whenValue
        if(whenValue !is Json) return true
        val value=fields[whenValue.str("field","name","key")]?.toString().orEmpty()
        val expected=whenValue.opt("value")
        val number=value.toDoubleOrNull()
        val compare=expected?.toString()?.toDoubleOrNull()
        return when(whenValue.str("op","operator",fallback="eq")) {
            "eq","==" -> value==expected?.toString()
            "neq","!=" -> value!=expected?.toString()
            "checked" -> value=="true"
            "empty" -> value.isBlank()
            "not-empty" -> value.isNotBlank()
            "in","not-in" -> {
                val array=expected as? JSONArray ?: whenValue.optJSONArray("values") ?: return false
                val contains=(0 until array.length()).any { array.opt(it)?.toString()==value }
                contains != (whenValue.str("op","operator")=="not-in")
            }
            "gt" -> number!=null && compare!=null && number>compare
            "gte" -> number!=null && compare!=null && number>=compare
            "lt" -> number!=null && compare!=null && number<compare
            "lte" -> number!=null && compare!=null && number<=compare
            else -> false
        }
    }
}

internal fun JSONArray?.values(max:Int=200):List<Any?> {
    val array=this ?: return emptyList()
    return (0 until minOf(max,array.length())).map { if (array.isNull(it)) null else array.opt(it) }
}

internal fun Any?.label():String = when (this) {
    null, Json.NULL -> ""
    is Json -> str("label","text","title","name","value","id")
    else -> toString()
}.take(8000)

internal fun Any?.number():Double? = when(this) {
    is Number -> toDouble()
    is String -> toDoubleOrNull()
    is Json -> optDouble("value")
    else -> null
}?.takeIf { it.isFinite() && kotlin.math.abs(it)<=1e30 }

private val controlTypes=setOf("input","select","checkbox","radio","switch","slider","textarea","editor",
    "date-picker","segmented-control","choices","quiz")

data class RichSpec(val nodes:List<Component>,val initial:Map<String,Any>) {
    val controls=nodes.flatMap { it.leaves() }.filter { it.type in controlTypes }
    fun defaults()=buildMap {
        for(node in controls) {
            val initial=node.initial
            if(initial!=null && initial!==Json.NULL) put(node.name,initial)
            else when(node.type) {
                "checkbox","switch" -> put(node.name,false)
                "slider" -> put(node.name,node.props.opt("min").number() ?: 0.0)
                else -> put(node.name,"")
            }
        }
        putAll(initial)
    }

    fun request(node:Component,values:Map<String,Any>):String {
        val action=node.props.opt("action")
        val name=if (action is Json) action.str("name","id","type") else action.label()
        val payload=json()
        val extras=(action as? Json)?.optJSONObject("payload") ?: node.props.optJSONObject("payload")
        extras?.keys()?.forEach { payload.put(it,extras.opt(it)) }
        fun append(field:Component) {
            if (!field.visible(values)) return
            if (field.type in controlTypes && !field.props.str("inputType").equals("password",true) &&
                !field.props.optBoolean("secret")) payload.put(field.name,values[field.name])
            field.children.forEach(::append)
        }
        nodes.forEach(::append)
        return "[genui-action] "+json("action" to name.ifBlank { node.props.str("id","name",fallback=node.type) },
            "payload" to payload)
    }

    companion object {
        fun language(info:String)=info.trim().substringBefore(' ').lowercase().trimEnd('>','/','、','。',',','.',';',':')
        fun parse(raw:String,lang:String="dsh-ui"):RichSpec? {
            if(raw.isBlank() || raw.length>200000) return null
            val type=language(lang)
            if(type=="mermaid" || type=="svg") return RichSpec(
                listOf(Component(type,json("source" to raw),"0",emptyList())),emptyMap())
            if(type !in setOf("dsh-ui","schemajson","echarts","echart")) return null
            if(!balanced(raw)) return null
            return runCatching {
                val src=Json(raw)
                val root=when(type) {
                    "echart","echarts" -> json("type" to "echart","option" to src)
                    "schemajson" -> src.optJSONObject("root") ?: src.optJSONObject("schema") ?: src
                    else -> src
                }
                var count=0
                fun component(obj:Json,path:String,depth:Int):Component? {
                    if (count>=300 || depth>12) return null
                    val tag=obj.str("type","component","kind").lowercase().trim()
                    if (tag.isBlank()) return null
                    count++
                    val props=Json()
                    obj.optJSONObject("props")?.let { nested -> nested.keys().forEach { props.put(it,nested.opt(it)) } }
                    obj.keys().forEach { key -> if (key!="type" && key!="props") props.put(key,obj.opt(key)) }
                    val children=if (tag in containers) {
                        val array=props.optJSONArray("items") ?: props.optJSONArray("children") ?: props.optJSONArray("blocks")
                        array.values(60).mapIndexedNotNull { index,item ->
                            val child=item as? Json ?: item?.let { json("type" to "text","text" to it.label()) } ?: return@mapIndexedNotNull null
                            component(child,"$path.$index",depth+1)
                        }
                    } else emptyList()
                    return Component(tag,props,path,children)
                }
                val children=root.optJSONArray("items") ?: root.optJSONArray("blocks") ?: root.optJSONArray("children")
                val nodes=if(root.str("type","component").isNotEmpty()) listOfNotNull(component(root,"0",1))
                    else children.values(60).mapIndexedNotNull { index,item ->
                        (item as? Json)?.let { component(it,index.toString(),1) }
                    }
                if(nodes.isEmpty()) null
                else {
                    val defaults=src.obj("values")
                    RichSpec(nodes,defaults.keys().asSequence().mapNotNull { key ->
                        defaults.opt(key)?.takeIf { it is Number || it is Boolean || it is String }?.let { key to it }
                    }.toMap())
                }
            }.getOrNull()
        }

        private val containers=setOf("row","col","grid","container","column","card","carousel","hero",
            "accordion","tabs","popover","blocks","group","panel","form","stack","section","page","tab")
        private fun balanced(raw:String):Boolean {
            var depth=0
            var quoted=false
            var escape=false
            for(c in raw) {
                if (escape) { escape=false;continue }
                if (quoted && c=='\\') { escape=true;continue }
                if (c=='"') { quoted=!quoted;continue }
                if (quoted) continue
                if (c=='{' || c=='[') depth++ else if(c=='}' || c==']') depth--
                if(depth !in 0..36) return false
            }
            return !quoted && depth==0
        }
    }
}
