export const MAX_CARDS = 8
const presets = [[], [1], [2], [1,2], [2,2], [2,3], [3,3], [3,4], [4,4]]
const minWidth = 176, minHeight = 230
const clamp = (value:number, low:number, high:number) => Math.min(high,Math.max(low,value))
export type Rect = {x:number,y:number,w:number,h:number}
export type Frame = {w:number,h:number,gap:number}
type Guide = {vertical:boolean, x:number, y:number, length:number, gap?:boolean}
type Stored = {order:string[], manual:Record<string,Rect>}

export function layout(count:number, _width:number) {
  const rows = presets[count] || []
  const spans = rows.flatMap(n=>Array(n).fill(12/n))
  return {lines:Math.max(1,rows.length), unit:12, span:(index:number)=>spans[index]||12}
}

// A small WebView can scroll the board instead of cutting off the composers.
export function frameFor(count:number, width:number, height:number):Frame {
  const rows = presets[count] || []
  const cols = Math.max(1,...rows), gap = count>=5 ? 8 : 10
  return {
    w:Math.max(width,cols*(minWidth+gap)+gap),
    h:Math.max(height,rows.length*(minHeight+gap)+gap),
    gap
  }
}

export function defaultRects(count:number, frame:Frame):Rect[] {
  const rows = presets[count] || [], {w,h,gap} = frame
  const rowHeight = (h-gap)/rows.length
  return rows.flatMap((cols,j)=>{
    const width = (w-gap)/cols
    return Array.from({length:cols},(_,i)=>({
      x:gap+i*width, y:gap+j*rowHeight, w:width-gap, h:rowHeight-gap
    }))
  })
}

export function normalize(r:Rect, f:Frame):Rect {
  return {x:r.x/f.w, y:r.y/f.h, w:r.w/f.w, h:r.h/f.h}
}
export function restore(r:Rect, f:Frame):Rect {
  const w = clamp(r.w*f.w,minWidth,f.w), h = clamp(r.h*f.h,minHeight,f.h)
  return {x:clamp(r.x*f.w,0,f.w-w), y:clamp(r.y*f.h,0,f.h-h), w,h}
}
export function boardState(data:unknown, ids:string[]):Stored {
  const {order,manual} = (data || {}) as Partial<Stored>
  const layers = Array.isArray(order) ? order.filter(id=>ids.includes(id)) : []
  const clean:Record<string,Rect> = Object.create(null)
  for (const id of ids) {
    const r = manual?.[id]
    if (r && [r.x,r.y,r.w,r.h].every(n=>Number.isFinite(n) && n>=0 && n<=1) && r.w && r.h) clean[id]=r
  }
  return {order:[...new Set([...layers,...ids])],manual:clean}
}
export function layer(order:string[], id:string, action:'front'|'back'|'up'|'down') {
  const i = order.indexOf(id)
  if (i<0) return order
  const n = order.length-1
  const next = clamp({front:n,back:0,up:i+1,down:i-1}[action],0,n)
  if (i===next) return order
  const sorted = order.slice()
  sorted.splice(i,1)
  sorted.splice(next,0,id)
  return sorted
}

// Pulling a maximized card away from its row releases the constrained axis.
// The pointer stays over the same fraction of the card while it shrinks.
export function detach(r:Rect, f:Frame, grabX:number, grabY:number, dx:number, dy:number):Rect {
  const free = (size:number, limit:number, min:number, delta:number) =>
    Math.abs(delta)>3 && size>=limit-2*f.gap-0.5 ? Math.max(min,limit*.78) : size
  const w = free(r.w,f.w,minWidth,dx), h = free(r.h,f.h,minHeight,dy)
  return {x:r.x+(r.w-w)*grabX, y:r.y+(r.h-h)*grabY, w,h}
}

export function dragRect(origin:Rect, mode:string, dx:number, dy:number, f:Frame, others:Rect[], alt=false) {
  const guides:Guide[] = []
  const moving = mode==='move'
  // Treat each axis identically, including the four fixed opposite corners.
  function axis(vertical:boolean) {
    const a = vertical?'y':'x', d = vertical?'h':'w'
    const b = vertical?'x':'y', e = vertical?'w':'h'
    const extent = vertical?f.h:f.w, cross = vertical?f.w:f.h
    const min = vertical?minHeight:minWidth, delta = vertical?dy:dx
    const leading = !moving && mode.includes(vertical?'n':'w')
    const start = origin[a], end = start+origin[d]
    const low = moving||leading ? 0 : start+min
    const high = moving ? extent-origin[d] : leading ? end-min : extent
    const raw = clamp((moving||leading ? start : end)+delta,low,high)
    let near = raw, distance = 6.01, matches:Guide[] = []
    function offer(value:number, lines:Guide[]) {
      const offset = Math.abs(raw-value)
      if (offset>=distance || value<low || value>high) return
      near=value
      distance=offset
      matches=lines
    }
    function line(at:number):Guide {
      // A line at the far edge must not add a scrollbar during a gesture.
      at=clamp(at,0,extent-1)
      return {vertical:!vertical,x:vertical?0:at,y:vertical?at:0,length:cross}
    }
    function edge(value:number, side:'start'|'end', guide=value) {
      if (!moving && leading!==(side==='start')) return
      offer(value-(moving && side==='end' ? origin[d] : 0),[line(guide)])
    }
    if (!alt) {
      for (const pad of [0,f.gap]) {
        edge(pad,'start')
        edge(extent-pad,'end')
      }
      if (moving) offer((extent-origin[d])/2,[line(extent/2)])
      for (const other of others) {
        const left = other[a], right = left+other[d], center = (left+right)/2
        edge(left,'start')
        edge(right,'end')
        edge(right+f.gap,'start')
        edge(left-f.gap,'end')
        edge(right,'start')
        edge(left,'end')
        if (moving) offer(center-origin[d]/2,[line(center)])
      }
      if (moving) {
        const pos = origin[b]+(vertical?dx:dy)
        const nearby = others.filter(o=>o[b]<pos+origin[e] && o[b]+o[e]>pos)
        for (const l of nearby) for (const r of nearby) {
          const from = l[a]+l[d], to = r[a]
          if (to<=from) continue
          const crossFrom = Math.max(pos,l[b],r[b]), crossTo = Math.min(pos+origin[e],l[b]+l[e],r[b]+r[e])
          if (crossTo<=crossFrom) continue
          const middle = clamp((crossFrom+crossTo)/2,5,cross-5)
          const mark = (n:number, length:number):Guide =>
            ({vertical,x:vertical?middle:n,y:vertical?n:middle,length,gap:true})
          const gap = to-from, half = (gap-origin[d])/2
          if (half>0) offer(from+half,[mark(from,half),mark(to-half,half)])
          const beyond = to+r[d], before = l[a]-gap
          offer(beyond+gap,[mark(from,gap),mark(beyond,gap)])
          offer(before-origin[d],[mark(before,gap),mark(from,gap)])
        }
      }
    }
    guides.push(...matches)
    return moving ? [near,origin[d]] : leading ? [near,end-near] : [start,near-start]
  }
  const [x,w] = axis(false), [y,h] = axis(true)
  return {rect:{x,y,w,h},guides}
}
