package app.codeex.mobile.core

import okio.ByteString.Companion.decodeBase64
import okio.ByteString.Companion.toByteString
import java.io.IOException
import java.security.SecureRandom
import java.util.zip.GZIPInputStream
import javax.crypto.Cipher
import javax.crypto.Mac
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec

internal fun ByteArray.b64() = toByteString().base64()
internal fun ByteArray.url64() = toByteString().base64Url().trimEnd('=')
internal fun String.bytes64() = decodeBase64()?.toByteArray() ?: throw IOException("无效的编码")
internal fun ByteArray.sha256() = toByteString().sha256().hex()
private val rng = SecureRandom()
internal fun randomBytes(n: Int) = ByteArray(n).also(rng::nextBytes)

private fun mac(key: ByteArray, input: ByteArray): ByteArray {
    return Mac.getInstance("HmacSHA256").run {
        init(SecretKeySpec(key, "HmacSHA256"))
        doFinal(input)
    }
}

// RFC 5869, L = HashLen = 32. Labels and AAD follow lib/shared/e2ee.js.
private fun derive(secret: ByteArray, purpose: String, salt: ByteArray = ByteArray(32)): ByteArray {
    require(secret.size == 32) { "设备密钥长度不正确" }
    return mac(mac(salt, secret), purpose.toByteArray() + byteArrayOf(1))
}

private fun cipher(mode: Int, key: ByteArray, nonce: ByteArray, aad: String): Cipher {
    require(nonce.size == 12)
    return Cipher.getInstance("AES/GCM/NoPadding").apply {
        init(mode, SecretKeySpec(key, "AES"), GCMParameterSpec(128, nonce))
        updateAAD(aad.toByteArray())
    }
}

internal fun seal(key: ByteArray, plain: ByteArray, aad: String): ByteArray {
    val nonce = randomBytes(12)
    return nonce + cipher(Cipher.ENCRYPT_MODE, key, nonce, aad).doFinal(plain)
}

internal fun open(key: ByteArray, data: ByteArray, aad: String): ByteArray {
    if (data.size < 28) throw IOException("响应不完整")
    return cipher(Cipher.DECRYPT_MODE, key, data.copyOf(12), aad).doFinal(data, 12, data.size - 12)
}

class PairingExchange(private val instance: String, ticket: String) {
    private val secret = derive(ticket.bytes64(), "dsh-pair-v2", instance.toByteArray())
    private val aad = "pair|v2|$instance"
    private val deviceKey = randomBytes(32).url64()
    private val keyId = randomBytes(8).toByteString().hex()

    fun request(device: Json): Json {
        val identity = json("deviceKey" to deviceKey, "keyId" to keyId, "device" to device)
        return json("instanceId" to instance, "sealed" to seal(secret, identity.toString().toByteArray(), aad).b64())
    }

    fun result(wire: Json): Json {
        require(wire.getInt("proto") == 2)
        val data = Json(open(secret, wire.getString("sealed").bytes64(), aad).decodeToString()).requireSuccess()
        require(data.getString("instanceId") == instance && data.getString("deviceId").isNotBlank())
        require(data.getString("deviceCredential").isNotBlank())
        return data.put("deviceKey", deviceKey).put("keyId", keyId)
    }
}

class MobileProtocol(deviceKey: String) {
    private val up = derive(deviceKey.bytes64(), "dsh-v2|up")
    private val down = derive(deviceKey.bytes64(), "dsh-v2|down")
    private val sig = derive(deviceKey.bytes64(), "dsh-v2|sig")

    fun request(method: String, path: String, query: String, body: Json?, hidden: Json, time: Long): Exchange {
        val nonce = randomBytes(16).url64()
        val bytes = if (body == null) byteArrayOf() else {
            val c = seal(up, body.toString().toByteArray(), "v2|up|$method|$path")
            json("v" to 2, "c" to c.b64()).toString().toByteArray()
        }
        val canonical = listOf("v2", method, path, query, time.toString(), nonce, bytes.sha256()).joinToString("\n")
        val headers = buildMap {
            put("X-Dsh-Proto", "2")
            put("X-Dsh-Ts", time.toString())
            put("X-Dsh-Nonce", nonce)
            put("X-Dsh-Sig", mac(sig, canonical.toByteArray()).url64())
            put("X-Dsh-Accept-Enc", "g")
            if (hidden.length() != 0) {
                put("X-Dsh-Params", seal(up, hidden.toString().toByteArray(), "v2|params|$time|$nonce").b64())
            }
        }
        return Exchange(method, path, time, nonce, bytes, headers)
    }

    inner class Exchange(
        private val method: String,
        private val path: String,
        private val time: Long,
        private val nonce: String,
        val bytes: ByteArray,
        val headers: Map<String, String>
    ) {
        private fun decode(env: Json, aad: String): Json {
            require(env.optInt("v", 2) == 2)
            val encrypted = env.str("n").bytes64() + env.getString("c").bytes64()
            val plain = open(down, encrypted, aad)
            val decoded = when (env.str("z")) {
                "" -> plain
                "g" -> GZIPInputStream(plain.inputStream()).use { it.readBytes() }
                else -> throw IOException("不支持的压缩格式")
            }
            return Json(decoded.decodeToString())
        }

        fun response(wire: Json): Json {
            val env = wire.optJSONObject("env") ?: wire
            val data = decode(env, "v2|down|$method|$path|$time|$nonce")
            if (wire !== env) {
                for (field in listOf("ok", "revision", "generatedAt")) {
                    if (!data.has(field) && wire.has(field)) data.put(field, wire.get(field))
                }
            }
            return data
        }

        fun event(env: Json, seq: Long) = decode(env, "v2|down|sse|$path|$time|$nonce|$seq")

        fun fileChunk(chunk: ByteArray, seq: Long) = open(down, chunk, "v2|down|file|$path|$nonce|$seq")
    }
}
