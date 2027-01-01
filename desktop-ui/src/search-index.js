// Case-fold using JavaScript across both paths so Unicode and Windows titles
// match String.includes with the exact same UTF-16 semantics.
function fallback(rows,names,query,hits) {
  const ids=hits?.length ? new Set(hits) : null
  const results=[]
  for (const row of rows) {
    if (ids?.has(row.id) || row.title.toLowerCase().includes(query) ||
        names[row.workspace]?.toLowerCase().includes(query)) results.push(row)
    if (results.length===80) break
  }
  return results
}

const threshold=2048, queryLimit=1024, stride=32, batch=1024
let compiled, recent, generation=0

function idle() {
  return new Promise(resolve=>{
    if (globalThis.requestIdleCallback) requestIdleCallback(resolve,{timeout:250})
    else setTimeout(resolve,0)
  })
}

async function moduleBytes() {
  const url=new URL('./search-core.wasm',import.meta.url)
  if (url.protocol==='data:') return Uint8Array.from(atob(url.href.split(',')[1]),c=>c.charCodeAt(0))
  const response=await fetch(url)
  if (!response.ok) throw new Error('Local search module unavailable')
  return response.arrayBuffer()
}

// Status changes often replace every row object. A previously prepared index
// still applies when order, IDs, titles and workspace names are unchanged.
async function prepare(rows,names,token) {
  await idle()
  if (generation!==token) return
  if (recent?.titles.length===rows.length) {
    let i=0
    while (i<rows.length) {
      const r=rows[i]
      if (recent.positions.get(r.id)!==i || recent.titles[i]!==r.title || recent.groups[i]!==names[r.workspace]) break
      if (++i%batch===0) {
        await idle()
        if (generation!==token) return
      }
    }
    if (i===rows.length) return recent
  }
  compiled ||= moduleBytes().then(bytes=>WebAssembly.compile(bytes))
  const {exports:core}=await WebAssembly.instantiate(await compiled)
  if (token!==generation) return
  const {memory}=core, query=memory.buffer.byteLength, output=query+queryLimit*2
  const base=output+80*4, data=base+stride*rows.length
  const positions=new Map(), titles=[], groups=[]
  let words, records, length=0
  function reserve(end) {
    if (memory.buffer.byteLength>=end) return
    if (end>64*1024*1024) throw new Error('Catalog too large for local index')
    memory.grow(Math.ceil((end-memory.buffer.byteLength)/65536))
    words=new Uint16Array(memory.buffer,data)
    records=new Uint32Array(memory.buffer,base,rows.length*8)
  }
  function append(s) {
    for(let i=0;i<s.length;i++) words[length++]=s.charCodeAt(i)
    return length
  }
  reserve(data+rows.length*96)
  for(let start=0;start<rows.length;start+=batch) {
    if (start) await idle()
    if (token!==generation) return
    const end=Math.min(start+batch,rows.length)
    for(let i=start;i<end;i++) {
      const row=rows[i], group=names[row.workspace]
      const title=row.title.toLowerCase(), name=group?.toLowerCase() || ''
      if (positions.has(row.id)) return // keep duplicate IDs on the exact JS path
      positions.set(row.id,i)
      titles.push(row.title)
      groups.push(group)
      reserve(data+2*(length+title.length+name.length))
      records[i*8]=length
      records[i*8+1]=append(title)
      records[i*8+2]=append(name)
    }
    core.index(base+start*stride,end-start,data,length)
  }

  const input=new Uint16Array(memory.buffer,query,queryLimit)
  const result=new Uint32Array(memory.buffer,output,80)
  function search(rows,q,hits) {
    for (let i=0;i<q.length;i++) input[i]=q.charCodeAt(i)
    for (const id of hits) {
      const pos=positions.get(id)
      if (pos!==undefined) records[pos*8+3]=1
    }
    try {
      const n=core.find(base,rows.length,data,length,query,q.length,output)
      return Array.from(result.subarray(0,n),i=>rows[i])
    } finally {
      for (const id of hits) {
        const pos=positions.get(id)
        if (pos!==undefined) records[pos*8+3]=0
      }
    }
  }
  return recent={titles,groups,positions,search}
}

export function createSearchIndex(rows,names) {
  let index
  const token=++generation
  const find=(text,hits=[])=>{
    const q=text.trim().toLowerCase()
    if (!q) return rows.slice(0,80)
    if (index && q.length<=queryLimit) {
      try {return index.search(rows,q,hits)}
      catch {index=null}
    }
    return fallback(rows,names,q,hits)
  }
  find.ready=rows.length<threshold ? Promise.resolve(false) :
    prepare(rows,names,token).then(value=>!!(index=value)).catch(()=>false)
  return find
}
