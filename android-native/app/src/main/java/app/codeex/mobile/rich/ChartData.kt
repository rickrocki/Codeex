package app.codeex.mobile.rich

import app.codeex.mobile.core.*
import org.json.JSONArray
import kotlin.math.*

data class Datum(val name:String,val value:Double,val color:String="",val x:Double?=null)
data class Series(val name:String,val points:List<Datum?>,val color:String="",val kind:String="")
data class Parameter(val name:String,val label:String,val range:ClosedFloatingPointRange<Float>,val initial:Float,val step:Float)
data class ChartData(val title:String,val series:List<Series>,val kind:String,val stacked:Boolean,
                     val horizontal:Boolean,val lower:Double,val upper:Double,val unit:String) {
    val count get()=series.maxOfOrNull { it.points.size } ?: 0
    val circular get()=kind=="donut" || kind=="pie"
    val ticks:List<Double> by lazy {
        val requested=(upper-lower)/5
        val magnitude=10.0.pow(floor(log10(requested)))
        val step=listOf(1.0,2.0,2.5,5.0,10.0).firstOrNull { it*magnitude>=requested }?.times(magnitude) ?: requested
        val start=ceil(lower/step)*step
        val values=(0..6).map {start+it*step}.filter {it<=upper && it>=lower}
        values.ifEmpty {listOf(lower,upper)}
    }
    val samples get()=series.firstOrNull()?.points.orEmpty()
    val total get()=samples.sumOf { maxOf(0.0,it?.value ?: 0.0) }
    fun category(index:Int)=series.firstNotNullOfOrNull { it.points.getOrNull(index)?.name }.orEmpty()
    fun at(index:Int)=series.mapNotNull { entry -> entry.points.getOrNull(index)?.let { entry.name to it.value } }
    companion object {
        fun parameters(props:Json):List<Parameter> {
            val options=props.rows("params").ifEmpty {
                val params=props.obj("params")
                params.keys().asSequence().map { params.obj(it).copyWith("name" to it) }.toList()
            }
            return options.take(8).mapNotNull {
                val name=it.str("name","key","id")
                val min=(it.opt("min").number() ?: 0.0).toFloat()
                val max=(it.opt("max").number() ?: 10.0).toFloat()
                val value=(it.opt("value").number() ?: it.opt("initial").number() ?: min.toDouble()).toFloat()
                val step=it.opt("step").number()?.toFloat() ?: 0f
                if(name.isBlank() || min>=max) null else Parameter(name,it.str("label",fallback=name),min..max,value.coerceIn(min,max),step)
            }
        }
        private fun Json.axis(name:String)=optJSONObject(name) ?: optJSONArray(name)?.optJSONObject(0) ?: Json()
        private fun kind(raw:String)=when(raw.lowercase()) {
            "bars","column","columns","bar","histogram" -> "bar"
            "donut","doughnut","ring" -> "donut"
            "pie" -> "pie"
            "area","scatter","radar","line" -> raw.lowercase()
            else -> ""
        }
        fun read(props:Json,params:Map<String,Float> = emptyMap()):ChartData? {
            val src=props.optJSONObject("option") ?: props.optJSONObject("config") ?: props
            val labels=(src.optJSONArray("labels") ?: src.axis("xAxis").optJSONArray("data")
                ?: src.axis("yAxis").optJSONArray("data")).values(2000).map { it.label() }
            val colors=src.optJSONArray("color").values(32).map { it.label() }
            val raw=src.rows("series").ifEmpty { src.rows("datasets") }.ifEmpty { listOf(src) }.take(12)
            val default=kind(src.str("kind","preset","chartType",fallback=props.str("kind","preset")))
                .ifEmpty { kind(raw.first().str("type","kind")) }.ifEmpty { "bar" }
            val title=props.str("title",fallback=src.obj("title").str("text",fallback=src.str("title")))
            val stacked=src.optBoolean("stacked") || raw.any { it.str("stack").isNotBlank() }
            val series=raw.mapIndexedNotNull { index,it ->
                val array=it.optJSONArray("data") ?: it.optJSONArray("values") ?: it.optJSONArray("points")
                val expr=it.str("expr","expression","formula")
                val values=if(expr.isNotBlank()) {
                    val extent=(src.optJSONArray("domain") ?: src.optJSONArray("xRange")).values(2)
                    val min=extent.getOrNull(0).number() ?: src.opt("xMin").number() ?: -5.0
                    val max=extent.getOrNull(1).number() ?: src.opt("xMax").number() ?: 5.0
                    val fn=PlotExpression.compile(expr,params) ?: return@mapIndexedNotNull null
                    val samples=src.optInt("samples",120).coerceIn(12,500)
                    (0..samples).map { i ->
                        val x=min+(max-min)*i/samples
                        val y=fn(x)
                        if (!y.isFinite() || abs(y)>1e20) null else Datum(compactNumber(x),y,x=x)
                    }
                } else array.values(2000).mapIndexed { point,entry ->
                    val item=entry as? Json
                    val pair=(entry as? JSONArray ?: item?.optJSONArray("value")).values(2)
                    val value=(pair.getOrNull(1) ?: item?.opt("y") ?: entry).number()
                    val primary=(item?.opt("x") ?: pair.getOrNull(0))
                    val name=item?.str("name","label")?.takeIf { it.isNotEmpty() }
                        ?: labels.getOrNull(point) ?: primary?.label() ?: (point+1).toString()
                    val color=item?.str("color",fallback=item.obj("itemStyle").str("color")).orEmpty()
                    if (value==null) null else Datum(name,value,color,primary.number())
                }
                if(values.none { it!=null }) return@mapIndexedNotNull null
                val style=kind(it.str("kind","type")).ifBlank { if (expr.isNotEmpty()) "line" else default }
                Series(it.str("label","name",fallback=if(raw.size==1) "" else (index+1).toString()),values,
                    it.str("color",fallback=it.obj("itemStyle").str("color",fallback=colors.getOrNull(index).orEmpty())),
                    if(style=="line" && it.has("areaStyle")) "area" else style)
            }
            if(series.isEmpty()) return null
            val actual=series[0].kind
            val data=series.flatMap { line -> line.points.mapNotNull { it?.value } }
            var min=data.minOrNull() ?: return null
            var max=data.maxOrNull() ?: return null
            if(stacked) for (i in 0 until series.maxOf { it.points.size }) {
                val values=series.mapNotNull { it.points.getOrNull(i)?.value }
                max=maxOf(max,values.sumOf { maxOf(0.0,it) })
                min=minOf(min,values.sumOf { minOf(0.0,it) })
            }
            val base=series.any { it.kind in listOf("bar","area","radar") }
            if(base) { min=minOf(min,0.0);max=maxOf(max,0.0) }
            if(max<=min) { val d=maxOf(1.0,abs(max)*.1);max+=d;if(!base)min-=d }
            val pad=(max-min)*.1
            if(!base || min<0) min-=pad
            if(!base || max>0) max+=pad
            val horizontal=src.optBoolean("horizontal") || src.axis("yAxis").str("type")=="category"
            return ChartData(title,series,actual,stacked,horizontal,min,max,src.str("unit","suffix"))
        }
    }
}

fun compactNumber(value:Double):String {
    if (!value.isFinite()) return "—"
    if(value==0.0) return "0"
    if (abs(value)>=1e9 || abs(value)<.0001) return String.format(java.util.Locale.ROOT,"%.2g",value)
    return java.math.BigDecimal.valueOf(value).setScale(3,java.math.RoundingMode.HALF_UP).stripTrailingZeros().toPlainString()
}

private typealias PlotFn = (Double)->Double

/** A bounded arithmetic grammar for plotting, with no access to objects, scripts or I/O. */
internal class PlotExpression private constructor(private val source:String,private val parameters:Map<String,Float>) {
    private var cursor=0
    private var size=0
    private fun consume(symbol:Char):Boolean {
        while (source.getOrNull(cursor)?.isWhitespace()==true) cursor++
        if (source.getOrNull(cursor)!=symbol) return false
        cursor++
        return true
    }
    private fun parse(depth:Int,min:Int):PlotFn {
        require(depth<24 && ++size<=120)
        var left:PlotFn=when {
            consume('-') -> {val item=parse(depth+1,3);{x-> -item(x)}}
            consume('+') -> parse(depth+1,3)
            consume('(') -> {val item=parse(depth+1,0);require(consume(')'));item}
            source.getOrNull(cursor)?.let { it.isDigit() || it=='.' }==true -> {
                val start=cursor
                while(source.getOrNull(cursor)?.let { it.isDigit() || it=='.' }==true) cursor++
                val n=source.substring(start,cursor).toDouble()
                val constant:PlotFn={n}
                constant
            }
            else -> {
                val start=cursor
                while(source.getOrNull(cursor)?.let { it.isLetterOrDigit() || it=='_' }==true) cursor++
                val name=source.substring(start,cursor)
                when {
                    name=="x" -> {x->x}
                    name=="pi" || name=="π" -> {_->PI}
                    name=="e" -> {_->E}
                    name in parameters -> {_->parameters.getValue(name).toDouble()}
                    else -> {
                        require(consume('('))
                        val arg=parse(depth+1,0)
                        require(consume(')'))
                        val op:PlotFn=when(name) {
                            "sin" -> ::sin
                            "cos" -> ::cos
                            "tan" -> ::tan
                            "sqrt" -> ::sqrt
                            "exp" -> ::exp
                            "log","ln" -> ::ln
                            "log10" -> ::log10
                            "abs" -> ::abs
                            "round" -> ::round
                            "floor" -> ::floor
                            "ceil" -> ::ceil
                            else -> error("unknown function")
                        }
                        {x->op(arg(x))}
                    }
                }
            }
        }
        while (true) {
            while(source.getOrNull(cursor)?.isWhitespace()==true) cursor++
            val op=source.getOrNull(cursor) ?: break
            val precedence=when(op){'+','-'->1;'*','/'->2;'^'->3;else->break}
            if(precedence<min) break
            cursor++
            val right=parse(depth+1,if(op=='^') precedence else precedence+1)
            val lhs=left
            left={x->when(op) {
                '+' -> lhs(x)+right(x)
                '-' -> lhs(x)-right(x)
                '*' -> lhs(x)*right(x)
                '/' -> lhs(x)/right(x)
                else -> lhs(x).pow(right(x))
            }}
        }
        return left
    }
    companion object {
        fun compile(source:String,params:Map<String,Float>):PlotFn? {
            if(source.length>600) return null
            return runCatching {
                val parser=PlotExpression(source,params)
                val term=parser.parse(0,0)
                require(parser.cursor==source.length)
                term
            }.getOrNull()
        }
    }
}
