package app.codeex.mobile

import app.codeex.mobile.core.*
import app.codeex.mobile.rich.*
import org.json.JSONArray
import org.junit.Assert.*
import org.junit.Test

class RichContentTest {
    @Test fun flowchartsCyclesSequencesAndPiesHaveBoundedNativeRepresentations() {
        val graph=Diagram.parse("flowchart TD\nA[出发] --> B{下雨吗}\nB -->|是| C[坐车]\nB -->|否| D[步行]\nC --> A")!!
        assertEquals("diamond",graph.nodes.single { it.id=="B" }.kind)
        assertEquals(4,graph.edges.size)
        assertEquals(4,graph.levels().flatten().distinct().size)
        assertEquals("是", graph.edges[1].name)
        val seq=Diagram.parse("sequenceDiagram\nparticipant a as 手机\na->>b: 读取\nb-->>a: 消息\nNote over a: 已刷新")!!
        assertTrue(seq.sequence)
        assertEquals("手机",seq.nodes.first().text)
        assertEquals(3,seq.edges.size)
        assertTrue(seq.edges[1].dotted)
        val pie=Diagram.parse("pie title 占比\n\"周一\" : 2\n\"周二\" : 3")!!.pie!!
        assertEquals(5.0,ChartData.read(pie)!!.total,0.0)
        assertNull(Diagram.parse("unknown\nx --> y"))
    }
    @Test fun intersectingGeometryUsesDepthAndViewDependentProjection() {
        fun block(z:Double,color:String)=json("shape" to "box","position" to listOf(0,0,z),"color" to color)
        fun render(items:List<Json>)=SceneModel.read(json("meshes" to items))!!.raster(155,155,Camera(0f,0f))
        val two=listOf(block(.6,"#ff0000"),block(-.6,"#0000ff"))
        val front=render(two)
        assertArrayEquals(front,render(two.reversed()))
        assertTrue(((front[77*155+77] shr 16) and 255)>160)
        val geometry=SceneModel.read(json("meshes" to listOf("cone","sphere","box","cylinder","torus").mapIndexed {i,s->
            json("shape" to s,"position" to listOf(i-2,(i%2)*.5,0),"rotation" to listOf(.15,.2,.1))
        }))!!
        assertTrue(geometry.triangles.size>1000)
        assertTrue(geometry.positions.all { it.length()<=1.001f })
        assertFalse(geometry.raster(144,120,Camera()).contentEquals(geometry.raster(144,120,Camera(-.5f,-.3f))))
        assertNull(SceneModel.read(json("meshes" to listOf(json("shape" to "unknown")))))
    }
    @Test fun uiFenceReadsNestedNodesHandlesConditionalFormsAndBoundsInput() {
        val spec=RichSpec.parse("""{"items":[{"type":"card","title":"选项","children":[
            {"type":"switch","name":"show","value":false},
            {"type":"input","name":"extra","initial":"草稿","when":{"field":"show","op":"checked"}},
            {"type":"input","name":"pass","secret":true,"value":"ignored"},
            {"type":"submit","action":"apply","label":"确定"}
        ]}]}""","dsh-ui>")!!
        assertEquals(3,spec.controls.size)
        val card=spec.nodes.single()
        assertEquals("选项",card.title)
        val values=spec.defaults()
        assertFalse(card.children[1].visible(values))
        val button=card.children.last()
        assertEquals("apply",Json(spec.request(button,values).removePrefix("[genui-action] ")).str("action"))
        assertFalse(spec.request(button,values).contains("草稿"))
        val enabled=values+("show" to true)
        assertTrue(spec.request(button,enabled).contains("草稿"))
        assertFalse(spec.request(button,enabled).contains("ignored"))
        assertNull(RichSpec.parse("[".repeat(99)+"]".repeat(99)))
        assertNull(RichSpec.parse("""{"items":["""))
        assertNull(RichSpec.parse("a".repeat(200001)))
        assertNull(RichSpec.parse("""{"type":"line"}""","json"))
        val enormous=json("items" to List(80){json("type" to "card","items" to List(80){json("type" to "text")})})
        val bounded=RichSpec.parse(enormous.toString())!!
        assertEquals(300,bounded.nodes.sumOf { it.leaves().size })
    }
    @Test fun chartsKeepZerosMissingCellsNegativeStacksAndTimelineLabels() {
        val data=Json("""{"title":"收入","kind":"bars","stacked":true,"labels":["周一","周二","周三"],
            "series":[{"name":"甲","data":[0,-6,4]},{"label":"乙","data":[null,-10,2]}]}""")
        val chart=ChartData.read(data)!!
        assertEquals("周三",chart.category(2))
        assertTrue(chart.lower < -16 && chart.upper>6)
        assertNull(chart.series[1].points[0])
        assertEquals(0.0,chart.series[0].points[0]!!.value,0.0)
        assertEquals(listOf("甲" to -6.0,"乙" to -10.0),chart.at(1))
        val pie=ChartData.read(Json("""{"option":{"series":[{"type":"pie","data":[
            {"name":"a","value":0},{"name":"b","value":2.5},{"name":"c","value":7.5}]}]}}"""))!!
        assertEquals(10.0,pie.total,0.0001)
        assertTrue(pie.circular)
        assertEquals("b",pie.category(1))
        assertNull(ChartData.read(Json("""{"data":[null,null]}""")))
    }
    @Test fun parametricPlotSupportsOnlyBoundedArithmetic() {
        val plot=PlotExpression.compile("a*sin(x) + 2^3^2 - 1",mapOf("a" to 2f))!!
        assertEquals(513.0,plot(Math.PI/2),.001)
        assertEquals(-4.0,PlotExpression.compile("-x^2",emptyMap())!!(2.0),.001)
        assertNull(PlotExpression.compile("x.foo()",emptyMap()))
        assertNull(PlotExpression.compile("2+".repeat(200)+"1",emptyMap()))
        assertNull(PlotExpression.compile("(".repeat(30)+"x"+")".repeat(30),emptyMap()))
        val samples=ChartData.read(Json("""{"expr":"1/x","domain":[-1,1],"samples":12}"""))!!
        assertNull(samples.samples[6])
    }
}
