package app.codeex.mobile.rich

import app.codeex.mobile.core.*

internal data class Vertex(val id:String,val text:String,val kind:String="rect",val detail:String="")
internal data class RouteEdge(val from:String,val to:String,val name:String="",val dotted:Boolean=false,val arrow:Boolean=true)

internal data class Diagram(val nodes:List<Vertex>,val edges:List<RouteEdge>,val direction:String="TD",
                            val title:String="",val sequence:Boolean=false,val pie:Json?=null) {
    /** Group by dependency level. Back edges of a cycle never make a later pass grow indefinitely. */
    fun levels():List<List<Vertex>> {
        val depth=nodes.associate { it.id to 0 }.toMutableMap()
        val incoming=depth.keys.associateWith { 0 }.toMutableMap()
        val next=edges.filter { it.from!=it.to && it.from in depth && it.to in depth }.groupBy {it.from}
        next.values.flatten().forEach { incoming[it.to]=incoming.getValue(it.to)+1 }
        val ready=ArrayDeque(incoming.filterValues { it==0 }.keys)
        val remaining=nodes.mapTo(linkedSetOf()) {it.id}
        while(remaining.isNotEmpty()) {
            val first=ready.removeFirstOrNull() ?: remaining.first()
            if(!remaining.remove(first)) continue
            for(edge in next[first].orEmpty()) if(edge.to in remaining) {
                depth[edge.to]=maxOf(depth.getValue(edge.to),depth.getValue(first)+1)
                val count=incoming.getValue(edge.to)-1
                incoming[edge.to]=count
                if(count==0) ready.addLast(edge.to)
            }
        }
        val rows=nodes.groupBy { depth[it.id] ?: 0 }.toSortedMap().values.toList()
        return if(direction=="BT" || direction=="RL") rows.asReversed() else rows
    }

    companion object {
        private val header=Regex("""(?i)^(?:graph|flowchart)\s*(TD|TB|BT|LR|RL)?\s*$""")
        private val arrow=Regex("""(?:--\s+([^-]{1,160}?)\s+-->|-\.\s+(.{1,160}?)\s+\.->|-->|==>|-\.->|---|===|-\.-)(?:\|([^|]{0,180})\|)?""")
        private val word=Regex("""^([\p{L}\p{N}_.-]+)""")
        private val participant=Regex("""(?i)^(?:participant|actor)\s+([^\s]+)(?:\s+as\s+(.+))?$""")
        private val seqArrow=Regex("""^([\p{L}\p{N}_.]+)\s*(--?>>?|--?[)x])\s*[+-]?([\p{L}\p{N}_.]+)\s*:\s*(.+)$""")
        private val note=Regex("""(?i)^note\s+(?:over|left of|right of)\s+([^,: ]+)(?:\s*,\s*([^:]+))?:\s*(.+)$""")
        private val pieLine=Regex("""^"([^"]+)"\s*:\s*([+0-9.eE-]+)\s*$""")
        private fun clean(s:String)=s.trim().trim('"','\'').replace(Regex("""(?i)<br\s*/?>"""),"\n").take(240)

        fun read(props:Json):Diagram? {
            val src=props.str("source","code","mermaid","text")
            if (src.isNotBlank()) return parse(src)
            val data=props.optJSONObject("data") ?: props
            val nodes=data.rows("nodes").take(48).mapIndexed { index,row ->
                val id=row.str("id","key",fallback="n$index")
                Vertex(id,row.str("label","text","title",fallback=id),row.str("shape","kind","type","style"),
                    row.str("sub","detail","subtitle"))
            }.distinctBy { it.id }
            if(nodes.isEmpty()) return null
            val ids=nodes.map {it.id}.toSet()
            val edges=(data.rows("edges")+data.rows("links")).take(96).mapNotNull { edge ->
                val from=edge.str("from","source")
                val to=edge.str("to","target")
                if(from !in ids || to !in ids) null else RouteEdge(from,to,edge.str("label","text"),edge.optBoolean("dashed"))
            }
            return Diagram(nodes,edges,data.str("direction","layout").uppercase(),props.str("title"))
        }

        fun parse(source:String):Diagram? {
            if (source.length>200000) return null
            val lines=source.splitToSequence('\n',';').map {it.trim()}.filter {it.isNotEmpty() && !it.startsWith("%%")}
                .take(140).map { it.take(2048) }.toList()
            val first=lines.firstOrNull() ?: return null
            if(first.startsWith("pie",true)) {
                val title=first.substringAfter("title","").trim().ifEmpty {
                    lines.firstOrNull {it.startsWith("title ",true)}?.substringAfter(' ').orEmpty()
                }
                val values=lines.drop(1).mapNotNull { line ->
                    val groups=pieLine.matchEntire(line)?.groupValues ?: return@mapNotNull null
                    val n=groups[2].toDoubleOrNull()?.takeIf {it.isFinite() && it>=0} ?: return@mapNotNull null
                    json("name" to groups[1],"value" to n)
                }
                return if(values.isEmpty()) null else Diagram(emptyList(),emptyList(),pie=json(
                    "title" to title,"kind" to "pie","data" to values))
            }
            val sequence=first.equals("sequenceDiagram",true)
            val direction=header.matchEntire(first)?.groupValues?.get(1)?.uppercase()
            if(!sequence && direction==null) return null
            val map=linkedMapOf<String,Vertex>()
            val edges=mutableListOf<RouteEdge>()
            fun vertex(raw:String):String? {
                val s=raw.trim()
                val id=word.find(s)?.groupValues?.get(1)?.takeIf(String::isNotBlank) ?: return null
                if(id !in map && map.size>=48) return null
                val extra=s.substring(id.length).substringBefore(":::").trim()
                val kind=when {
                    extra.startsWith('{') -> "diamond"
                    extra.startsWith("((") -> "circle"
                    extra.startsWith('(') -> "round"
                    else -> "rect"
                }
                val title=clean(extra.trim('[',']','(',')','{','}','>'))
                if (title.isNotBlank() || id !in map) map[id]=Vertex(id,title.ifBlank {id},kind)
                return id
            }
            for(line in lines.drop(1)) {
                if(edges.size>=96 || map.size>=48) break
                if(sequence) {
                    val stated=participant.matchEntire(line)?.groupValues
                    if (stated!=null) {
                        map[stated[1]]=Vertex(stated[1],clean(stated[2]).ifBlank {stated[1]})
                        continue
                    }
                    val comment=note.matchEntire(line)?.groupValues
                    if(comment!=null) {
                        val id=vertex(comment[1]) ?: continue
                        edges+=RouteEdge(id,id,clean(comment[3]),arrow=false)
                        continue
                    }
                    val m=seqArrow.matchEntire(line)?.groupValues ?: continue
                    val a=vertex(m[1]) ?: continue
                    val b=vertex(m[3]) ?: continue
                    edges+=RouteEdge(a,b,clean(m[4]),m[2].startsWith("--"))
                    continue
                }
                if (line.substringBefore(' ').lowercase() in setOf("style","subgraph","direction","end","class",
                    "classdef","click","linkstyle","acctitle","accdescr")) continue
                val matches=arrow.findAll(line).take(40).toList()
                if(matches.isEmpty()) {vertex(line);continue}
                var previous=vertex(line.substring(0,matches.first().range.first))
                for ((index,match) in matches.withIndex()) {
                    val stop=matches.getOrNull(index+1)?.range?.first ?: line.length
                    val dest=vertex(line.substring(match.range.last+1,stop))
                    val description=match.groupValues.drop(1).firstOrNull {it.isNotBlank()}.orEmpty()
                    if(previous!=null && dest!=null) edges+=RouteEdge(previous,dest,clean(description),
                        '.' in match.value,'>' in match.value)
                    previous=dest
                }
            }
            if(map.isEmpty()) return null
            return Diagram(map.values.toList(),edges,direction?.ifEmpty { "TD" } ?: "TD",sequence=sequence)
        }
    }
}
