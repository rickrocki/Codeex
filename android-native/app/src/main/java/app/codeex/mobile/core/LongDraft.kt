package app.codeex.mobile.core

/** A long insertion is represented by a range in the canonical draft. The surrounding
 * editor and the full-screen editor must never send a preview or an attachment token. */
data class LongDraft(val start: Int, val end: Int) {
    init { require(start >= 0 && end > start) }
    val count get() = end - start
    fun body(text: String) = text.substring(start,end)
    fun outside(text: String) = text.removeRange(start,end)
    fun outsideOffset(caret: Int) = if (caret < start) caret else maxOf(start,caret-count)

    fun editOutside(text: String, next: String): Pair<String,LongDraft> {
        val part = body(text)
        val change = difference(outside(text),next)
        val position = when {
            change.end <= start && change.start < start -> start + change.shift
            change.start < start -> change.start + change.inserted
            else -> start
        }
        return next.replaceRange(position,position,part) to LongDraft(position,position+part.length)
    }

    fun editBody(text: String, next: String): Pair<String,LongDraft?> =
        text.replaceRange(start,end,next) to if (next.isEmpty()) null else LongDraft(start,start+next.length)

    fun rebase(text: String, next: String): LongDraft? {
        if (next.isEmpty()) return null
        if (text == next) return this
        val change = difference(text,next)
        if (change.end <= start) return LongDraft(start+change.shift,end+change.shift)
        if (change.start >= end) return this
        val body = body(text)
        val index = next.indexOf(body)
        return if (index >= 0 && next.indexOf(body,index+1) == -1) LongDraft(index,index+count) else null
    }

    fun stored() = "$start/$end"

    private data class Edit(val start: Int, val end: Int, val inserted: Int) {
        val shift get() = inserted - (end-start)
    }
    companion object {
        private fun difference(before: String, after: String): Edit {
            var start = 0
            val size = minOf(before.length,after.length)
            while (start < size && before[start] == after[start]) start++
            var suffix = 0
            while (suffix < size-start && before[before.lastIndex-suffix] == after[after.lastIndex-suffix]) suffix++
            return Edit(start,before.length-suffix,after.length-start-suffix)
        }

        fun insertion(before: String, after: String): LongDraft? {
            if (after.length < 2000 || after.length <= before.length || before.trim().length > 20) return null
            val edit = difference(before,after)
            if (edit.inserted < 2000) return null
            val end = edit.start+edit.inserted
            if (after[edit.start].isLowSurrogate() || after[end-1].isHighSurrogate()) return null
            return LongDraft(edit.start,end)
        }

        fun restore(text: String, record: String?): LongDraft? {
            val start = record?.substringBefore('/')?.toIntOrNull() ?: return null
            val end = record.substringAfter('/').toIntOrNull() ?: return null
            return if (start >= 0 && start < end && end <= text.length) LongDraft(start,end) else null
        }
    }
}
