<script module>
  import { readScheduler } from './chat-runtime'
  // At most one background decode, leaving a slot for an explicit full view.
  const schedule = readScheduler(2)
  const passive = ()=>false
  const urgent = ()=>true
  async function thumbnail({dataUrl,width,height}) {
    const base64 = dataUrl.slice(dataUrl.indexOf(',')+1)
    let bytes
    if (Uint8Array.fromBase64) bytes=Uint8Array.fromBase64(base64)
    else {
      const decoded=atob(base64)
      bytes=new Uint8Array(decoded.length)
      for (let i=0;i<decoded.length;i++) bytes[i]=decoded.charCodeAt(i)
    }
    const scale=Math.min(1,720/width,480/height)
    const bitmap=await createImageBitmap(new Blob([bytes]),{
      resizeWidth:Math.max(1,Math.round(width*scale)),
      resizeHeight:Math.max(1,Math.round(height*scale)),resizeQuality:'high',
    })
    try {
      const canvas=document.createElement('canvas')
      canvas.width=bitmap.width
      canvas.height=bitmap.height
      canvas.getContext('2d').drawImage(bitmap,0,0)
      return canvas.toDataURL('image/webp',.9)
    } finally { bitmap.close() }
  }
</script>

<script>
  import { onMount, tick } from 'svelte'
  import { Copy, Expand, Image as Photo, RefreshCw, ZoomIn, ZoomOut, X } from 'lucide-svelte'
  import { call } from './api'

  export let id
  export let seq
  export let file
  export let copy

  const native=file.startsWith('codeex:')
  const name=native ? '会话图片' : file.split(/[\\/]/).pop()
  let slot, modal, stage
  let active=false, reading=false, small='', error=''
  let source='', shown=false, fullError='', revision=0
  let width=1, height=1, viewWidth=0, viewHeight=0, zoom=null, drag
  $: scale=zoom ?? Math.min(1,Math.max(1,viewWidth-24)/width,Math.max(1,viewHeight-24)/height)
  const read=async()=>{
    const result=await call('imagePreview',{id,seq,file})
    if (!/^data:image\/(png|jpeg|webp|gif);base64,/.test(result?.dataUrl) ||
        !(result.width>0 && result.height>0)) throw Error('无法预览此图片。')
    return result
  }
  async function load() {
    if (!active || reading || small) return
    error=''
    reading=true
    try {
      const thumb=await schedule(async()=>{
        const image=await read()
        if (active) return thumbnail(image).catch(()=>{throw Error('无法解码此图片。')})
      },passive,()=>active)
      if (active && thumb) small=thumb
    } catch(e) { error=e?.message || '图片加载失败' }
    finally { reading=false }
  }
  onMount(()=>{
    let release
    const observer=new IntersectionObserver(([entry])=>{
      active=entry.isIntersecting
      clearTimeout(release)
      if (active && !error) load()
      if (!active) release=setTimeout(()=>{small=''},4000)
    })
    observer.observe(slot)
    return ()=>{
      active=false
      revision++
      observer.disconnect()
      clearTimeout(release)
      modal?.close()
    }
  })
  async function open() {
    if (shown) return
    if (!small) return load()
    const current=++revision
    shown=true
    zoom=null
    fullError=''
    await tick()
    if (!modal || current!==revision) return
    modal.showModal()
    try {
      const image=await schedule(read,urgent,()=>current===revision)
      if (!image || current!==revision) return
      width=image.width
      height=image.height
      source=image.dataUrl
    } catch(e) { if (current===revision) fullError=e?.message || '原图加载失败' }
  }
  function close() {
    revision++
    modal?.close()
    shown=false
    source=''
    drag=null
  }
  async function magnify(value) {
    if (!stage || !source) return
    const x=(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth
    const y=(stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight
    zoom=value===null ? null : Math.max(.01,Math.min(8,value))
    await tick()
    if (!stage) return
    stage.scrollLeft=x*stage.scrollWidth-stage.clientWidth/2
    stage.scrollTop=y*stage.scrollHeight-stage.clientHeight/2
  }
  function wheel(e) {
    if (!e.deltaY) return
    e.preventDefault()
    magnify(scale*(e.deltaY<0 ? 1.2 : 1/1.2))
  }
  function key(e) {
    e.stopPropagation()
    if (e.key==='Escape') { e.preventDefault();close() }
    else if (['+','=','-','0'].includes(e.key)) {
      e.preventDefault()
      magnify(e.key==='0' ? null : scale*(e.key==='-' ? .8 : 1.25))
    }
  }
  function start(e) {
    if (e.button!==0 || !source) return
    stage.setPointerCapture(e.pointerId)
    drag={x:e.clientX+stage.scrollLeft,y:e.clientY+stage.scrollTop,id:e.pointerId}
  }
  function move(e) {
    if (drag?.id!==e.pointerId) return
    stage.scrollLeft=drag.x-e.clientX
    stage.scrollTop=drag.y-e.clientY
  }
</script>

<div class="pilot-photo" bind:this={slot}>
  <button class={['pilot-photo-view',{failed:!!error}]} onclick={open}
    aria-label={(error?'重试加载图片 · ':'查看大图 · ')+name} title={error || '点击查看大图'}>
    {#if small}
      <img src={small} alt={name} decoding="async"/>
      <i><Expand size={14}/></i>
    {:else if error}
      <RefreshCw size={14}/><span>{error} 点击重试</span>
    {:else}
      <Photo size={18}/><span>正在读取图片…</span>
    {/if}
  </button>
  {#if !native}
    <button class="pilot-photo-copy" title={'复制链接或路径 · '+file} aria-label={'复制路径 · '+name} onclick={()=>copy(file)}>
      <span>{name}</span><Copy size={12}/>
    </button>
  {/if}
</div>

{#if shown}
  <dialog bind:this={modal} aria-modal="true" aria-label={'查看大图 · '+name}
    onkeydown={key} oncancel={e=>{e.preventDefault();close()}}>
    <header>
      <strong>{name}</strong>
      <button aria-label="缩小" title="缩小" disabled={!source || scale<=.01} onclick={()=>magnify(scale/1.25)}><ZoomOut size={17}/></button>
      <button class="ratio" title="原始尺寸" aria-label="原始尺寸" onclick={()=>magnify(1)} disabled={!source}>{source?Math.round(scale*100)+'%':'…'}</button>
      <button aria-label="放大" title="放大" disabled={!source || scale>=8} onclick={()=>magnify(scale*1.25)}><ZoomIn size={17}/></button>
      <button aria-label="适应窗口" title="适应窗口" disabled={!source} onclick={()=>magnify(null)}><Expand size={16}/></button>
      <button aria-label="关闭大图" title="关闭 · Esc" onclick={close}><X size={20}/></button>
    </header>
    <div class="stage" role="presentation" bind:this={stage} bind:clientWidth={viewWidth} bind:clientHeight={viewHeight}
      onpointerdown={start} onpointermove={move} onlostpointercapture={()=>drag=null} onwheel={wheel}>
      {#if source}
        <img src={source} alt={name} draggable="false" style:width={width*scale+'px'}
          onerror={()=>{source='';fullError='原图无法解码。'}}/>
      {:else}<span>{fullError || '正在读取原图…'}</span>{/if}
    </div>
  </dialog>
{/if}

<style>
  .pilot-photo{display:inline-flex;flex-direction:column;min-width:0;max-width:calc(100% - 6px);width:340px;margin:6px 6px 0 0;vertical-align:top}
  button{display:inline-flex;align-items:center;justify-content:center;background:none;color:inherit;font-size:12px;cursor:pointer;gap:5px;border:none}
  .pilot-photo-view{position:relative;min-width:0;overflow:hidden;border:1px solid var(--line);border-radius:13px;background:var(--soft);height:clamp(85px,28cqh,209px);color:var(--muted);cursor:zoom-in;padding:0}
  .pilot-photo-view img{width:100%;height:100%;object-fit:contain}
  .pilot-photo-view i{display:grid;place-items:center;position:absolute;right:7px;bottom:7px;background:#10172499;color:white;border-radius:8px;width:26px;height:26px}
  .pilot-photo-view:hover{border-color:var(--accent)}
  .pilot-photo-view.failed{cursor:pointer;white-space:normal;padding:5px;min-height:36px;height:auto;text-align:left}
  button :global(svg){flex:none}
  .pilot-photo-copy{align-self:start;max-width:100%;color:var(--muted);padding:4px 2px;line-height:1.5}
  .pilot-photo-copy:hover{color:var(--accent)}
  .pilot-photo-copy span,strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  dialog{position:fixed;inset:0;margin:auto;width:100vw;height:100vh;max-width:none;max-height:none;padding:0;border:0;background:#0a0c12e8;color:white;overflow:hidden;user-select:none}
  dialog[open]{display:flex;flex-direction:column}
  dialog::backdrop{background:#07091588;backdrop-filter:blur(8px)}
  header{display:flex;align-items:center;padding:9px 14px;gap:5px;background:#ffffff0c}
  strong{font-size:13px;font-weight:500;margin-right:auto;min-width:0}
  header button{height:33px;width:33px;border-radius:9px;flex:none}
  header .ratio{width:50px}
  header button:hover{background:#ffffff20;color:white}
  header button:disabled{opacity:.5}
  .stage{display:flex;flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:none}
  .stage>*{flex:none;margin:auto}
  .stage img{cursor:grab;max-width:none;max-height:none;height:auto;object-fit:contain}
  .stage img:active{cursor:grabbing}
</style>
