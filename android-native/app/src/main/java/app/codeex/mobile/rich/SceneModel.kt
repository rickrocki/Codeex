package app.codeex.mobile.rich

import app.codeex.mobile.core.*
import org.json.JSONArray
import kotlin.math.*

internal data class V3(val x:Float,val y:Float,val z:Float) {
    operator fun plus(v:V3)=V3(x+v.x,y+v.y,z+v.z)
    operator fun minus(v:V3)=V3(x-v.x,y-v.y,z-v.z)
    operator fun times(k:Float)=V3(x*k,y*k,z*k)
    fun scale(v:V3)=V3(x*v.x,y*v.y,z*v.z)
    fun cross(v:V3)=V3(y*v.z-z*v.y,z*v.x-x*v.z,x*v.y-y*v.x)
    fun dot(v:V3)=x*v.x+y*v.y+z*v.z
    fun length()=sqrt(dot(this))
    fun normal()=this*(1f/length().coerceAtLeast(1e-9f))
    fun rotate(angles:V3):V3 {
        val a=cos(angles.x); val b=sin(angles.x)
        val c=cos(angles.y); val d=sin(angles.y)
        val e=cos(angles.z); val f=sin(angles.z)
        val y1=a*y-b*z;val z1=b*y+a*z
        val x1=c*x+d*z1
        return V3(e*x1-f*y1,f*x1+e*y1,c*z1-d*x)
    }
    companion object {
        val zero=V3(0f,0f,0f)
        val one=V3(1f,1f,1f)
        fun of(data:Any?,fallback:V3):V3 {
            val list=(data as? JSONArray).values(3)
            fun coordinate(index:Int,field:String,default:Float) =
                (list.getOrNull(index) ?: (data as? Json)?.opt(field) ?: (data as? Number))
                    .number()?.toFloat()?.coerceIn(-1000f,1000f) ?: default
            return V3(coordinate(0,"x",fallback.x),coordinate(1,"y",fallback.y),coordinate(2,"z",fallback.z))
        }
    }
}

internal data class Triangle(val a:Int,val b:Int,val c:Int,val color:Int)
internal class SceneModel private constructor(val positions:List<V3>,val normals:List<V3>,val triangles:List<Triangle>) {
    companion object {
        private val palette=intArrayOf(0x5188e6,0x29b29b,0xfa9a48,0x9574e6,0xe36c85)
        fun read(data:Json):SceneModel? {
            val model=Builder()
            val items=data.rows("meshes").ifEmpty {data.rows("objects")}.ifEmpty {listOf(data)}
            for((i,row) in items.take(5).withIndex()) {
                val hex=row.str("color").removePrefix("#")
                val rgb=hex.takeIf { it.length==6 }?.toIntOrNull(16) ?: palette[i]
                val scale=V3.of(row.opt("size"),V3.one).scale(V3.of(row.opt("scale"),V3.one))
                val rotation=V3.of(row.opt("rotation"),V3.zero)
                val position=V3.of(row.opt("position"),V3.zero)
                val shape=row.str("shape","geometry").lowercase()
                model.shape(shape,rgb,scale,rotation,position)
            }
            return model.model()
        }
    }
    private class Builder {
        val points=ArrayList<V3>()
        val normals=ArrayList<V3>()
        val faces=ArrayList<Triangle>()
        fun model():SceneModel? {
            if (points.isEmpty() || faces.isEmpty()) return null
            val origin=V3(points.minOf { it.x }+points.maxOf { it.x },
                points.minOf { it.y }+points.maxOf { it.y },points.minOf { it.z }+points.maxOf { it.z })*.5f
            val radius=points.maxOf { (it-origin).length() }
            if(radius<1e-8f || !radius.isFinite()) return null
            return SceneModel(points.map { (it-origin)*(1f/radius) },normals,faces)
        }
        fun shape(kind:String,rgb:Int,size:V3,rot:V3,position:V3) {
            if (minOf(abs(size.x),abs(size.y),abs(size.z))<1e-5f) return
            fun vertex(pos:V3,n:V3):Int {
                points+=pos.scale(size).rotate(rot)+position
                normals+=V3(n.x/size.x,n.y/size.y,n.z/size.z).rotate(rot).normal()
                return points.lastIndex
            }
            fun face(a:Int,b:Int,c:Int) { faces+=Triangle(a,b,c,rgb) }
            fun quad(a:Int,b:Int,c:Int,d:Int) { face(a,b,c);face(a,c,d) }
            fun tube(columns:Int,rows:Int,point:(Float,Float)->Pair<V3,V3>) {
                val begin=points.size
                for (i in 0..rows) for(j in 0..columns) {
                    val (pos,n)=point((2*PI*j/columns).toFloat(),i.toFloat()/rows)
                    val d=vertex(pos,n)
                    if (i>0 && j>0) quad(d-columns-2,d-columns-1,d,d-1)
                }
                check(points.size==begin+(columns+1)*(rows+1))
            }
            when(kind) {
                "sphere","ball" -> tube(32,18) { u,t ->
                    val v=((t-.5f)*PI).toFloat()
                    val n=V3(cos(u)*cos(v),sin(v),sin(u)*cos(v))
                    n*.5f to n
                }
                "torus","ring" -> tube(42,14) { u,t ->
                    val v=(t*2*PI).toFloat()
                    val circle=V3(cos(u),0f,sin(u))
                    val n=V3(cos(u)*cos(v),sin(v),sin(u)*cos(v))
                    circle*.375f+n*.125f to n
                }
                "cone","cylinder" -> {
                    val cone=kind=="cone"
                    tube(36,1) {u,t ->
                        val n=V3(cos(u),if(cone) .5f else 0f,sin(u))
                        val radius=if(cone) (1-t)*.5f else .5f
                        V3(cos(u)*radius,t-.5f,sin(u)*radius) to n
                    }
                    for (y in listOf(-.5f,.5f)) {
                        if(cone && y>0) continue
                        val n=V3(0f,y*2,0f)
                        val center=vertex(V3(0f,y,0f),n)
                        for(i in 0..36) {
                            val u=(2*PI*i/36).toFloat()
                            val v=vertex(V3(cos(u)*.5f,y,sin(u)*.5f),n)
                            if(i>0) face(center,v-1,v)
                        }
                    }
                }
                "box","cube" -> {
                    val axis=listOf(V3(1f,0f,0f),V3(0f,1f,0f),V3(0f,0f,1f))
                    for(i in axis.indices) for (side in listOf(-1f,1f)) {
                        val n=axis[i]*side
                        val u=axis[(i+1)%3]
                        val v=axis[(i+2)%3]
                        quad(vertex((n-u-v)*.5f,n),vertex((n+u-v)*.5f,n),
                            vertex((n+u+v)*.5f,n),vertex((n-u+v)*.5f,n))
                    }
                }
            }
        }
    }
}
