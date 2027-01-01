package app.codeex.mobile.core

import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException

typealias Json = JSONObject

fun json(vararg entries: Pair<String, Any?>) = Json().apply {
    for ((name, value) in entries) {
        if (value != null) put(name, if (value is Collection<*>) JSONArray(value) else value)
    }
}

fun Json.str(vararg names: String, fallback: String = ""): String {
    for (key in names) {
        val value = opt(key)
        if (value is String && value.isNotBlank()) return value
        if (value is Number) return value.toString()
    }
    return fallback
}

fun Json.obj(key: String) = optJSONObject(key) ?: Json()
fun Json.rows(key: String): List<Json> = optJSONArray(key)?.objects() ?: emptyList()
fun JSONArray.objects(): List<Json> = (0 until length()).mapNotNull { optJSONObject(it) }
fun Json.strings(key: String): List<String> {
    val a = optJSONArray(key) ?: return emptyList()
    return (0 until a.length()).mapNotNull { a.opt(it) as? String }
}

fun Json.copyWith(vararg entries: Pair<String, Any?>) = Json(toString()).apply {
    for ((key, value) in entries) put(key, if (value is Collection<*>) JSONArray(value) else value)
}

class HostError(
    val status: Int,
    val code: String,
    message: String,
    val detail: Json = Json()
) : IOException(message) {
    constructor(status: Int, data: Json) : this(
        status, data.str("code", fallback = data.obj("error").str("code")),
        data.str("message", "error", fallback = data.obj("error").str("message", fallback = "电脑返回错误 ($status)")),
        data
    )
}

fun Json.requireSuccess(status: Int = 200): Json {
    if (status !in 200..299 || !optBoolean("ok", true)) throw HostError(status, this)
    return this
}
