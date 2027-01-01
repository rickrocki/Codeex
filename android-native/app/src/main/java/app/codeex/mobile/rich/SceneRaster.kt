package app.codeex.mobile.rich

import kotlin.math.*

/** Portable depth buffer for the five response-card primitives. Frames are only
 * requested when the viewport or viewpoint changes. No persistent render thread. */
internal data class Camera(val yaw:Float=.48f,val pitch:Float=.35f,val zoom:Float=1f)
private data class ScreenVertex(val x:Float,val y:Float,val depth:Float,val lighting:Float)

internal fun SceneModel.raster(width:Int,height:Int,view:Camera):IntArray {
    require(width in 1..1200 && height in 1..1200)
    val color=IntArray(width*height)
    val depth=FloatArray(color.size)
    val scale=1.57f*min(width,height)*view.zoom.coerceIn(.32f,3.2f)
    val light=V3(-.45f,.72f,.72f).normal()
    val halfWay=(light+V3(0f,0f,1f)).normal()
    val sinY=sin(view.yaw);val cosY=cos(view.yaw)
    val sinX=sin(view.pitch);val cosX=cos(view.pitch)
    fun rotate(v:V3):V3 {
        val z=v.z*cosY-v.x*sinY
        return V3(v.x*cosY+v.z*sinY,v.y*cosX-z*sinX,v.y*sinX+z*cosX)
    }
    val projected=positions.mapIndexed { i,point ->
        val pt=rotate(point)
        val n=rotate(normals[i])
        val inverse=1f/(3.65f-pt.z)
        val diffuse=n.dot(light).coerceIn(0f,1f)
        val spec=n.dot(halfWay).coerceIn(0f,1f).pow(28)
        val value=.44f+.62f*diffuse+.28f*spec
        ScreenVertex(width*.5f+pt.x*scale*inverse,height*.5f-pt.y*scale*inverse,inverse,value*inverse)
    }
    for(face in triangles) {
        val a=projected[face.a];val b=projected[face.b];val c=projected[face.c]
        val det=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y)
        if(abs(det)<.0001f) continue
        val x0=floor(minOf(a.x,b.x,c.x)).toInt().coerceAtLeast(0)
        val x1=ceil(maxOf(a.x,b.x,c.x)).toInt().coerceAtMost(width-1)
        val y0=floor(minOf(a.y,b.y,c.y)).toInt().coerceAtLeast(0)
        val y1=ceil(maxOf(a.y,b.y,c.y)).toInt().coerceAtMost(height-1)
        if(x0>x1 || y0>y1) continue
        val kr=(face.color shr 16) and 255
        val kg=(face.color shr 8) and 255
        val kb=face.color and 255
        val du=(b.y-c.y)/det;val dv=(c.y-a.y)/det
        val uStep=(c.x-b.x)/det;val vStep=(a.x-c.x)/det
        for(y in y0..y1) {
            val fy=y+.5f-c.y
            var u=du*(x0+.5f-c.x)+uStep*fy
            var v=dv*(x0+.5f-c.x)+vStep*fy
            var index=y*width+x0
            for(x in x0..x1) {
                val w=1f-u-v
                if(u>=-.00001f && v>=-.00001f && w>=-.00001f) {
                    val inv=u*a.depth+v*b.depth+w*c.depth
                    if(inv>depth[index]) {
                        depth[index]=inv
                        val k=(u*a.lighting+v*b.lighting+w*c.lighting)/inv
                        val white=maxOf(0f,k-1f)*105f
                        color[index]=(0xff shl 24) or
                            ((kr*k+white).toInt().coerceIn(0,255) shl 16) or
                            ((kg*k+white).toInt().coerceIn(0,255) shl 8) or
                            (kb*k+white).toInt().coerceIn(0,255)
                    }
                }
                index++;u+=du;v+=dv
            }
        }
    }
    return color
}
