// Identity of visible rows survives page-key churn. The wire may regenerate
// the key for a tool event even if no text changed.
function equal(a,b) {
  if (a===b) return true
  if (!a || !b || typeof a!=='object' || typeof b!=='object') return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  const keys=Object.keys(a)
  return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k) && equal(a[k],b[k]))
}
export function reconcileRows(prev, next, prepend=false) {
  if (prev===next || next===null) return prev
  if (!prev.length || !next.length) return next
  const prefix=prepend ? prev.findIndex(row=>row.seq>=next[0].seq) : 0
  const count=prefix<0 ? prev.length : prefix
  const sameLength=prev.length===count+next.length
  if (sameLength && next.every((row,i)=>equal(prev[i+count],row))) return prev
  const old=new Map(prev.slice(count).map(row=>[row.seq,row]))
  const merged=prev.slice(0,count)
  for (const row of next) {
    const existing=old.get(row.seq)
    merged.push(equal(existing,row) ? existing : row)
  }
  return merged
}

// Do not reassign a new view object on every live poll. In particular,
// never retain an extra copy of the entire transcript in presentation state.
const stateKeys=['running','runningSince','origin','turn','activity','live','end','steps','queued','cards','externalPending','capabilities']
export function reconcileStatus(prev,page) {
  let next
  for (const key of stateKeys) {
    if (!equal(prev[key],page[key])) {
      next ||= {...prev}
      next[key]=page[key]
    }
  }
  return next || prev
}

// List rows are available before history and may be one poll behind it.
// Never carry the previous run's start or origin into a different turn.
export function taskInfo(row,state) {
  const running=state?.running ?? row.running
  const same=running===row.running &&
    !(state?.runningSince && row.runningSince && state.runningSince!==row.runningSince)
  const since=state?.runningSince ?? (same ? row.runningSince : undefined)
  return {
    since:running && Number.isFinite(since) && since>0 ? since : null,
    origin:state?.origin || (same ? row.origin : undefined),
  }
}

export function elapsed(since,now) {
  if (!Number.isFinite(since) || since<=0 || !Number.isFinite(now) || since>now) return ''
  const seconds=Math.floor((now-since)/1000)
  const hours=Math.floor(seconds/3600)
  const pad=value=>String(value).padStart(2,'0')
  return (hours ? pad(hours)+':' : '')+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60)
}

// One shared store for the visible timers. Only the timer components receive
// a tick, so the app and conversation contents need no per-second updates.
export function watchClock(set,doc=document,now=Date.now,after=setTimeout,cancel=clearTimeout) {
  let timer
  const refresh=()=>{
    cancel(timer)
    if (doc.hidden) return
    const t=now()
    set(t)
    timer=after(refresh,1000-t%1000)
  }
  doc.addEventListener('visibilitychange',refresh)
  refresh()
  return ()=>{cancel(timer);doc.removeEventListener('visibilitychange',refresh)}
}

export function sourceLabel(assistant,origin) {
  if (origin==='codex') return '独立 Codex'
  const device=origin==='phone'?'手机':origin==='desktop'?'电脑':''
  return device ? assistant+' · '+device : assistant
}

export function pollDelay(focused,running,unchanged,failed=false) {
  if (failed) return Math.min(focused?18000:45000,3000*2**Math.min(4,unchanged))
  if (!running) return focused?12000:45000
  // Keep external rollouts under the seven-second watch lease. App-driven
  // invalidation and focusing a card always take priority over this fallback.
  if (!focused) return unchanged < 2 ? 2000 : 4600
  return unchanged < 3 ? 340 : unchanged < 8 ? 700 : 1200
}

export function questionAnswer(q,choice) {
  return {id:q.id,selected:choice?.selected || [],custom:choice?.custom}
}
export function toggleOption(question,choice,label) {
  if (!question.multiSelect) return {selected:[label]}
  const prev=choice?.selected || []
  return {selected:prev.includes(label)?prev.filter(x=>x!==label):[...prev,label]}
}

// Keep capture data in memory like pasted images. The native picker returns
// a data URL, so use the exact decoded size for aggregate/queue limits.
export function capturedImage(value) {
  if (!value) return null
  const data=value.dataUrl
  const prefix=typeof data==='string' && /^data:image\/(png|jpeg|webp|gif);base64,/i.exec(data)?.[0]
  const length=prefix && data.length-prefix.length
  if (!length || length%4 || /[^A-Za-z0-9+/=]/.test(data.slice(prefix.length)) ||
      data.indexOf('=')!==-1 && data.indexOf('=')<data.length-2) throw Error('截图格式不正确，请重新截图。')
  return {name:value.name || '截图.png',image:true,data,size:length/4*3-(data.endsWith('==')?2:data.endsWith('=')?1:0)}
}

export function retainAnswers(answers,cards) {
  const live=new Set((cards || []).map(c=>c.rpcId))
  const keys=Object.keys(answers)
  return keys.every(k=>live.has(k)) ? answers : Object.fromEntries(keys.filter(k=>live.has(k)).map(k=>[k,answers[k]]))
}

export function cachedRenderer(render,limit=1024*1024) {
  const cache=new WeakMap()
  return (message,text)=>{
    const hit=cache.get(message)
    if (hit?.text===text) return hit.html
    const html=render(text,message)
    if (html.length<=limit) cache.set(message,{text,html})
    return html
  }
}

// Background panes cannot consume the last slot reserved for active reads.
// Commands are intentionally never enqueued here.
export function readScheduler(max=4) {
  let active=0
  const waiting=[]
  function drain() {
    while (waiting.length && active<max) {
      const urgent=waiting.findIndex(item=>item.focused())
      if (urgent<0 && active>=max-1) break
      const [item]=waiting.splice(Math.max(0,urgent),1)
      if (!item.live()) {item.resolve();continue}
      active++
      Promise.resolve().then(item.read).then(item.resolve,item.reject)
        .finally(()=>{active--;drain()})
    }
  }
  return (read,focused,live)=>new Promise((resolve,reject)=>{
    waiting.push({read,focused,live,resolve,reject})
    drain()
  })
}

// Operation cursors are independent of the message cursor. A turn can finish
// an action without adding a message. Keep the prefix from earlier pages.
export function reconcileSteps(previous,page,{before,expanded}={}) {
  if (!Array.isArray(page.steps) && page.rows===null) return previous
  const items = page.steps || []
  let next=items
  if (before!=null) next=[...items.filter(item=>item.seq<before), ...previous]
  else if (expanded && page.oldest!=null)
    next=[...previous.filter(item=>item.seq<page.oldest), ...items]
  return equal(previous,next) ? previous : next
}

const operationNames = new Map(Object.entries({
  read:'读取文件', read_file:'读取文件', fileChange:'编辑文件', edit:'编辑文件',
  write:'写入文件', listFiles:'查看目录', search:'搜索文件', commandExecution:'运行命令',
  powershell:'运行 PowerShell 命令', webSearch:'网页搜索', imageGeneration:'生成图片',
  imageView:'查看图片', tool:'调用工具', test:'运行测试', build:'构建项目'
}))

// Codex anchors summaries directly to message seqs. DeepSeek can put tool
// events between two messages, including before the first row in a page.
export function operationGroups(rows,steps,running) {
  const groups=new Map()
  const append=(seq,entry)=>{
    if (!groups.has(seq)) groups.set(seq,[])
    groups.get(seq).push(entry)
  }
  let i=0, anchor=null
  for (const step of steps) {
    while (i<rows.length && rows[i].seq<=step.seq) anchor=rows[i++].seq
    if (step.text) {
      for (const text of step.text.split(' · ')) {
        const state=step.state || (text.includes('失败')?'error':/已停止|未获批准/.test(text)?'stopped':undefined)
        append(anchor,{text,state:!running && state==='running' ? undefined : state})
      }
    }
    if (running && step.live) append(anchor,{text:step.live,state:'running'})
  }
  // The warm SQLite cache has only tool counts. Detailed status wins as
  // soon as history arrives, and never exposes arguments or result bodies.
  for (const row of rows) {
    if (!row.tools || groups.has(row.seq)) continue
    for (const [name,count] of Object.entries(row.tools)) {
      if (!(Number.isSafeInteger(count) && count>0)) continue
      const text=operationNames.get(name) || (/^[\w.:-]{1,128}$/.test(name) ? name : '调用工具')
      append(row.seq,{text:count>1 ? text+' ×'+count : text})
    }
  }
  return groups
}
