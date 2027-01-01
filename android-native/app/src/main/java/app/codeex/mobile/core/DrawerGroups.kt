package app.codeex.mobile.core

enum class DrawerMode(val option: String) {
    Workspaces("workspace"), Tree("workspace-tree"), Sessions("sessions");
    companion object { fun from(value: String) = entries.find { it.option == value } ?: Workspaces }
}

data class ProjectGroup(val project: Workspace,val sessions: List<Conversation>,val parents: List<String>)

data class LocalOrder(val projects:List<String> = emptyList(),val sessions:Map<String,List<String>> = emptyMap(),
                      val pins:Set<String> = emptySet()) {
    companion object {
        fun read(json: String): LocalOrder {
            if (json.isBlank()) return LocalOrder()
            val data=runCatching { Json(json) }.getOrNull() ?: return LocalOrder()
            val rows=data.obj("sessions")
            return LocalOrder(data.strings("workspaces").distinct(),rows.keys().asSequence().associateWith {
                rows.strings(it).distinct()
            },data.strings("pins").toSet())
        }
    }
    fun encoded()=json("workspaces" to projects,"sessions" to Json().apply {
        for ((key,list) in sessions) put(key,org.json.JSONArray(list))
    },"pins" to pins.toList()).toString()

    fun toggle(id:String)=copy(pins=if(id in pins) pins-id else pins+id)
    fun move(group:String?,current:List<String>,from:String,to:String):LocalOrder {
        if (from==to || from !in current || to !in current) return this
        val next=current.distinct().toMutableList()
        val index=next.indexOf(to)
        next.remove(from)
        next.add(index,from)
        val old=if(group==null) projects else sessions[group].orEmpty()
        // Preserve positions in collapsed groups and temporarily absent rows.
        val slotSet=current.toSet()
        val iter=next.iterator()
        val merged=old.map { if (it in slotSet && iter.hasNext()) iter.next() else it } + iter.asSequence().toList()
        return if(group==null) copy(projects=merged) else copy(sessions=sessions+(group to merged))
    }
}

fun Catalog.groups(mode: DrawerMode, byTime: Boolean,custom:LocalOrder=LocalOrder()): List<ProjectGroup> {
    val projects = workspaces.distinctBy { it.id }
    val groups = sessions.filterNot { it.archived }.groupBy { it.workspace }
    val position=custom.projects.withIndex().associate { it.value to it.index }
    val pinOrder=compareByDescending<Workspace> { it.id in custom.pins }
    val order = if (byTime) projects.sortedWith(pinOrder.thenByDescending { project ->
        groups[project.id]?.maxOfOrNull { it.updated } ?: 0L
    }) else projects.sortedWith(pinOrder.thenBy { position[it.id] ?: Int.MAX_VALUE })
    val paths = order.associate { it.id to normalizedPath(it.path) }
    val children = order.groupBy { project ->
        val path = paths.getValue(project.id)
        if (mode != DrawerMode.Tree || path.isBlank()) null
        else order.filter {
            val parent = paths.getValue(it.id)
            parent.isNotBlank() && it.id != project.id && path.startsWith("$parent/")
        }.maxByOrNull { paths.getValue(it.id).length }?.id
    }
    fun build(items: List<Workspace>, parents: List<String>, result: MutableList<ProjectGroup>) {
        for (project in items) {
            val rows = groups[project.id].orEmpty()
            val pinned = compareByDescending<Conversation> { it.pinned }
            val manual = (custom.sessions[project.id].orEmpty()+project.sessions).distinct()
                .withIndex().associate { it.value to it.index }
            val sessions = if (byTime) rows.sortedWith(pinned.thenByDescending { it.updated })
                else rows.sortedWith(pinned.thenBy { manual[it.key.session] ?: Int.MAX_VALUE })
            result.add(ProjectGroup(project,sessions,parents))
            if (parents.size < 64) build(children[project.id].orEmpty(),parents+project.id,result)
        }
    }
    return mutableListOf<ProjectGroup>().also { build(children[null].orEmpty(),emptyList(),it) }
}

private fun normalizedPath(path: String): String {
    val value = path.trim().replace('\\','/').trimEnd('/')
    return if (value.getOrNull(1)==':' || value.startsWith("//")) value.lowercase() else value
}
