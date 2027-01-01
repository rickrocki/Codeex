package app.codeex.mobile.core

import kotlin.math.roundToInt

val answerColors=linkedMapOf(
    "nearBlack" to (0xff1c1c1e to 0xfff5f5f7),
    "darkGray" to (0xff3a3a3c to 0xffd8d8dc),
    "warmBrown" to (0xff6b4a30 to 0xffe8c39e),
    "blueGray" to (0xff334155 to 0xffc3d4e8),
    "darkGreen" to (0xff24543c to 0xffa8dcc0)
)

fun canonicalHex(raw:String):String? {
    val digits=raw.trim().removePrefix("#")
    if(!digits.matches(Regex("""[A-Fa-f0-9]{3}([A-Fa-f0-9]{3})?"""))) return null
    val full=if(digits.length==3) digits.map { "$it$it" }.joinToString("") else digits
    return "#"+full.uppercase()
}

fun answerArgb(value:String,dark:Boolean):Long? {
    val color=answerColors[value.removePrefix("preset:")]
    if(color!=null) return if(dark) color.second else color.first
    if(value.startsWith("custom:") || value.startsWith("#")) {
        val hex=canonicalHex(value.removePrefix("custom:")) ?: return null
        return hex.drop(1).toLong(16) or 0xff000000
    }
    return value.toLongOrNull()?.takeIf {it in 0xff000000L..0xffffffffL}
}

fun zoneLevel(value:Float)=if(value.isFinite()) (value.coerceIn(.5f,3f)*20f).roundToInt()/20f else 1f

fun brandTitle(value:String)=value.filterNot(Char::isISOControl).let {
    it.take(it.offsetByCodePoints(0,minOf(16,it.codePointCount(0,it.length))))
}

fun answerFields(data:Json):Map<String,Any> = buildMap {
    for((field,suffix) in listOf("global" to "","remote" to "Remote","local" to "Local")) {
        val row=if(field=="global" && !data.has(field)) data else data.obj(field)
        row.optDouble("scale").toFloat().takeIf {it.isFinite()}?.let {put("answerSize$suffix",zoneLevel(it))}
        val color=if(row.opt("color") is Json) row.obj("color").let {it.str("kind")+":"+it.str("value")}
            else row.str("color")
        if(answerArgb(color,false)!=null) put("answerColor$suffix",color)
        row.str("weight").takeIf {it=="bold" || it=="normal"}?.let {put("answerWeight$suffix",it)}
        row.str("family").trim().takeIf {it.length in 1..128 && it.none(Char::isISOControl)}?.let {put("answerFamily$suffix",it)}
    }
}
