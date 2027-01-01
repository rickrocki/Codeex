package app.codeex.mobile

import app.codeex.mobile.core.*
import org.junit.Assert.*
import org.junit.Test

class UsageTest {
    private fun source(at:Long=1L,provider:String="local"):Json {
        val tokens=json("uncachedInputTokens" to 1,"cacheReadTokens" to 6,"cacheWriteTokens" to 3,"outputTokens" to 7,
            "requests" to 9,"turns" to 2)
        val kpi=tokens.copyWith("sessions" to 1,"steps" to 9,"activeMs" to 8400)
        val day="2026-12-30"
        val today=json("range" to "today","kpi" to kpi,"days" to listOf(tokens.copyWith("day" to day)),
            "heatmap" to listOf(json("day" to day,"tokens" to 17)),
            "composition" to json("systemTokens" to 12,"toolsTokens" to 34,"messageTokens" to 71),
            "compositionAt" to at,"compositionSessionId" to "common-id",
            "models" to listOf(tokens.copyWith("provider" to provider,"model" to "demo","lastAt" to at)),
            "sessions" to listOf(json("sessionId" to "common-id","billedTokens" to 17)))
        val week=today.copyWith("range" to "7d").apply {remove("heatmap")}
        return json("overview" to today,"ranges" to json("7d" to week,"30d" to json("range" to "all")))
    }

    @Test fun aggregateFourBucketsAcrossDevicesOncePerCalendarDayAndKeepScopes() {
        val first=UsageSnapshot.read("first",source())
        val second=UsageSnapshot.read("second",source(5))
        val snapshot=UsageSnapshot.merge(listOf(first,second,emptyMap()))
        assertEquals(1,snapshot.missing["today"])
        assertFalse(snapshot.reports.containsKey("30d"))
        for(name in listOf("today","7d")) {
            val data=snapshot.reports.getValue(name)
            assertEquals(1,data.activeDays)
            assertEquals(34L,data.days.single().usage.total)
            assertEquals(34L,data.heat.values.single())
            assertEquals(34L,data.kpi.total)
            assertEquals(60,data.kpi.hitPercent)
            assertEquals(4L,data.kpi.turns)
            assertEquals(18L,data.kpi.requests)
            assertEquals(18L,data.models.single().usage.requests)
            assertEquals(34L,data.models.single().usage.total)
            assertEquals(2,data.sessions.map {it.key}.distinct().size)
            assertEquals(ThreadKey("second","common-id"),data.composition?.key)
            assertEquals(117L,data.composition?.total)
        }
    }

    @Test fun sameModelIdAtDifferentProvidersIsKeptSeparate() {
        val first=UsageSnapshot.read("a",source())
        val second=UsageSnapshot.read("b",source(provider="cloud"))
        assertEquals(2,UsageSnapshot.merge(listOf(first,second)).reports.getValue("today").models.size)
        assertNull(TokenUsage().hitPercent)
    }
}
