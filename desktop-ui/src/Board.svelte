<script>
  import {onDestroy, tick} from 'svelte'
  import {ArrowUp,ArrowDown,BringToFront,SendToBack,Copy,X} from 'lucide-svelte'
  import Pane from './Pane.svelte'
  import {frameFor,defaultRects,normalize,restore,boardState,layer,detach,dragRect} from './layout'
  import './board.css'

  export let ids, engine, byId, groupMap, active, refresh, notify, focus, closeTab
  let board, width=0, height=0, order=[], manual={}, key='', signature=''
  let menu=null, popover, drag=null, preview=null, raf=0
  let animate=false, animationTimer

  function save() {
    try {localStorage.setItem(key,JSON.stringify({order,manual}))}
    catch {notify('布局暂时无法保存，本次使用不受影响')}
  }

  function sync(service, tabs) {
    const nextKey='pilot.board.v1.'+service, next=JSON.stringify(tabs)
    if (key===nextKey && next===signature) return
    dismiss()
    let saved={order,manual}
    if (key!==nextKey) {
      key=nextKey
      try {saved=JSON.parse(localStorage.getItem(key))}
      catch {saved=null}
    }
    signature=next
    const state=boardState(saved,tabs)
    order=state.order
    manual=state.manual
  }

  $: sync(engine,ids)
  $: frame=frameFor(ids.length,width,height)
  $: defaults=defaultRects(ids.length,frame)
  $: rects=ids.map((id,i)=>manual[id] ? restore(manual[id],frame) : defaults[i])
  // Real blur is only useful when there is another pane underneath.
  $: stacked=rects.map((r,i)=>rects.some((s,j)=>order.indexOf(ids[i])>order.indexOf(ids[j]) &&
    r.x<s.x+s.w && s.x<r.x+r.w && r.y<s.y+s.h && s.y<r.y+r.h))
  $: if (drag && (frame.w!==drag.frame.w || frame.h!==drag.frame.h)) dismiss()
  const position=r=>'transform:translate('+r.x+'px,'+r.y+'px);width:'+r.w+'px;height:'+r.h+'px'

  function changeLayer(id,action) {
    const next=layer(order,id,action)
    if (next===order) return
    order=next
    save()
  }
  function activate(id) {
    changeLayer(id,'front')
    if (active!==id) focus(id)
  }
  export function raise(id) {
    if (!ids.includes(id)) return
    dismiss()
    changeLayer(id,'front')
    const r=rects[ids.indexOf(id)]
    if (!r || !board) return
    if (r.x<board.scrollLeft || r.x+r.w>board.scrollLeft+board.clientWidth) board.scrollLeft=r.x-frame.gap
    if (r.y<board.scrollTop || r.y+r.h>board.scrollTop+board.clientHeight) board.scrollTop=r.y-frame.gap
  }
  export function arrange() {
    dismiss()
    animate=true
    clearTimeout(animationTimer)
    animationTimer=setTimeout(()=>animate=false,280)
    manual={}
    order=layer([...ids],active,'front')
    save()
    board.scrollTo(0,0)
  }
  export function dismiss() {
    if (!menu && !drag) return false
    menu=null
    if (drag) release()
    return true
  }

  function begin(e,id) {
    if (drag || e.button!==0 || !e.isPrimary) return
    activate(id)
    const target=e.target
    if (target.closest('button,a,input,textarea,select,summary,[contenteditable],[role="button"]')) return
    const mode=target.dataset.grip || (target.closest('.pilot-chat-caption') && 'move')
    if (!mode) return
    e.preventDefault()
    const element=e.currentTarget, bounds=element.getBoundingClientRect()
    element.setPointerCapture(e.pointerId)
    animate=false
    drag={
      id,element,mode,pointer:e.pointerId,frame,start:rects[ids.indexOf(id)],
      others:rects.filter((_,i)=>ids[i]!==id),
      x:e.clientX,y:e.clientY,scrollX:board.scrollLeft,scrollY:board.scrollTop,
      grabX:(e.clientX-bounds.left)/bounds.width,grabY:(e.clientY-bounds.top)/bounds.height,
      alt:e.altKey,dx:0,dy:0
    }
  }
  function draw() {
    raf=0
    if (!drag) return
    const state=drag
    const {start,mode,frame,grabX,grabY,dx,dy,others,alt}=state
    if (!preview && Math.hypot(dx,dy)<3) return
    const origin=mode==='move' ? detach(start,frame,grabX,grabY,dx,dy) : start
    state.start=origin
    preview=dragRect(origin,mode,dx,dy,frame,others,alt)
  }
  function pointer(e) {
    if (!drag || e.pointerId!==drag.pointer) return
    // Only draw() publishes geometry to Svelte, at most once per animation frame.
    const state=drag
    state.dx=e.clientX-state.x+board.scrollLeft-state.scrollX
    state.dy=e.clientY-state.y+board.scrollTop-state.scrollY
    state.alt=e.altKey
    if (!raf) raf=requestAnimationFrame(draw)
  }
  function altKey(e) {
    if (!drag || e.key!=='Alt') return
    e.preventDefault()
    const state=drag
    state.alt=e.type==='keydown'
    if (!raf) raf=requestAnimationFrame(draw)
  }
  function release() {
    const {element,pointer}=drag
    cancelAnimationFrame(raf)
    raf=0
    drag=null
    preview=null
    if (element.hasPointerCapture(pointer)) element.releasePointerCapture(pointer)
  }
  function finish(e) {
    if (!drag || e.pointerId!==drag.pointer) return
    if (e.type==='pointerup') {
      pointer(e)
      cancelAnimationFrame(raf)
      draw()
      if (preview) {
        manual={...manual,[drag.id]:normalize(preview.rect,frame)}
        save()
      }
    }
    release()
  }

  async function context(e,id) {
    if (e.target.closest('input,textarea,select,[contenteditable],a')) return
    const target=e.target.closest('.pilot-msg,.pilot-chat-live')
    const copyButton=target?.querySelector('[data-copy-message]')
    const live=target?.matches('.pilot-chat-live') ? target.textContent : ''
    // Capture selection before the menu takes focus, only in the clicked message.
    const selection=window.getSelection()
    const selected=selection?.rangeCount && !selection.isCollapsed && target &&
      selection.getRangeAt(0).intersectsNode(target) ? selection.toString() : ''
    e.preventDefault()
    if (drag) return
    const pos=order.indexOf(id)
    menu={id,selected,copyButton,live,x:e.clientX,y:e.clientY,top:pos===order.length-1,bottom:pos===0}
    await tick()
    if (!menu || !popover) return
    menu.x=Math.max(6,Math.min(menu.x,innerWidth-popover.offsetWidth-6))
    menu.y=Math.max(6,Math.min(menu.y,innerHeight-popover.offsetHeight-6))
    popover.querySelector('button:enabled')?.focus({preventScroll:true})
  }
  async function copyMessage(part) {
    const {selected,copyButton,live}=menu
    menu=null
    if (!part && copyButton) {
      if (copyButton.isConnected) copyButton.click()
      else notify('消息已刷新，请重新复制。')
      return
    }
    try { await navigator.clipboard.writeText(part ? selected : live); notify('已复制') }
    catch { notify('无法写入剪贴板，请选中文字复制。') }
  }
  function action(name) {
    const {id}=menu
    menu=null
    if (name==='close') closeTab(id)
    else changeLayer(id,name)
  }
  function outside(e) {
    if (menu && !popover?.contains(e.target)) menu=null
  }
  function keys(e) {
    if (e.key==='Tab') {menu=null;return}
    if (!['ArrowDown','ArrowUp'].includes(e.key)) return
    e.preventDefault()
    const options=[...popover.querySelectorAll('button:enabled')]
    const step=e.key==='ArrowDown'?1:-1
    options[(options.indexOf(document.activeElement)+step+options.length)%options.length].focus()
  }
  onDestroy(()=>{
    dismiss()
    clearTimeout(animationTimer)
  })
</script>

<svelte:window onpointerdowncapture={outside} onpointermove={pointer} onpointerup={finish}
  onpointercancel={finish} onlostpointercapture={finish} onblur={dismiss} onresize={dismiss}
  onkeydown={altKey} onkeyup={altKey}/>

<div class={['panes freeboard',{arranging:animate,dragging:!!drag}]}
  bind:this={board} bind:clientWidth={width} bind:clientHeight={height}
  style:visibility={width && height ? 'visible':'hidden'}>
  <div class="board-extent" aria-hidden="true" style:width={frame.w+'px'} style:height={frame.h+'px'}></div>
  {#each ids as id,i (id)}
    <Pane row={byId[id]} group={groupMap[byId[id].workspace]||'默认工作区'} {refresh} {notify}
      focused={active===id} {closeTab} {activate} {begin} {context} moving={drag?.id===id} stacked={stacked[i]}
      level={order.indexOf(id)+1} position={position(drag?.id===id && preview ? preview.rect : rects[i])}/>
  {/each}
  {#each preview?.guides||[] as line}
    <span aria-hidden="true" class={['board-guide',{vertical:line.vertical,gap:line.gap}]}
      style:left={line.x+'px'} style:top={line.y+'px'}
      style:width={line.vertical?'1px':line.length+'px'} style:height={line.vertical?line.length+'px':'1px'}></span>
  {/each}
</div>
{#if menu}
  <div class="board-menu" role="menu" tabindex="-1" aria-label={menu.copyButton||menu.live||menu.selected?'消息与卡片操作':'卡片图层'} bind:this={popover} onkeydown={keys}
    style:left={menu.x+'px'} style:top={menu.y+'px'}>
    {#if menu.selected}
      <button role="menuitem" onclick={()=>copyMessage(true)}><Copy size={16}/>复制选中文字</button>
    {/if}
    {#if menu.copyButton || menu.live}
      <button role="menuitem" onclick={()=>copyMessage(false)}><Copy size={16}/>复制整条消息</button>
    {/if}
    {#if menu.selected || menu.copyButton || menu.live}<hr/>{/if}
    <button role="menuitem" disabled={menu.top} onclick={()=>action('front')}><BringToFront size={16}/>置于顶层</button>
    <button role="menuitem" disabled={menu.top} onclick={()=>action('up')}><ArrowUp size={16}/>上移一层</button>
    <button role="menuitem" disabled={menu.bottom} onclick={()=>action('down')}><ArrowDown size={16}/>下移一层</button>
    <button role="menuitem" disabled={menu.bottom} onclick={()=>action('back')}><SendToBack size={16}/>置于底层</button>
    <hr/>
    <button role="menuitem" class="board-close" title="后台任务继续运行" onclick={()=>action('close')}><X size={16}/>关闭卡片</button>
  </div>
{/if}
