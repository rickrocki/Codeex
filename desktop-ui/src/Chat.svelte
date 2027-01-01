<script module>
  import { get, writable } from 'svelte/store'
  import { readScheduler, pollDelay, reconcileRows, reconcileStatus, reconcileSteps, operationGroups, capturedImage, retainAnswers, taskInfo } from './chat-runtime'
  const read=readScheduler()
  // A background card can load its selection without waiting for a click.
  // Keep one slot free for the active card without delaying history reads.
  const readOptions=readScheduler(2)
  const drafts = new Map()
  const recent = new Map()
  export function draftFor(id) {
    if (!drafts.has(id)) drafts.set(id, {text:writable(''), draft:writable({attachments:[],busy:'',answers:{}})})
    return drafts.get(id)
  }
  function remember(id, state) {
    recent.delete(id)
    if (state.rows.reduce((n,m)=>n+(m.text?.length || 0),0)>1200000) return
    recent.set(id,state)
    if (recent.size > 8) recent.delete(recent.keys().next().value)
  }
</script>

<script>
  import { tick, onMount } from 'svelte'
  import { ArrowDown, ArrowUp, Camera, ChevronDown, CircleAlert, Paperclip, FileText, Image as Photo, ListEnd, LoaderCircle, RefreshCw, Settings2, ShieldCheck, Sparkles, Square, X } from 'lucide-svelte'
  import { call } from './api'
  import { predictions, matchSuggestion, chipImage, hasFiles } from './composer'
  import ChatMessage from './ChatMessage.svelte'
  import ChatOperations from './ChatOperations.svelte'
  import TurnDetails from './TurnDetails.svelte'
  import { conversationView } from './conversation-view'
  import ChatSource from './ChatSource.svelte'
  import ChatTimer from './ChatTimer.svelte'
  import ChatChoices from './ChatChoices.svelte'
  import ChatPrompt from './ChatPrompt.svelte'
  export let focused = true
  export let visible = true
  export let row
  export let group
  export let refresh
  export let notify
  export let closeTab

  const id = row.id
  const harness = id.startsWith('dsh:')
  const assistant = harness ? 'DeepSeek' : 'Codex'
  const codexFeatures = {send:true,steer:true,queue:true,stop:true,dequeue:true,files:true,images:true,answer:true,model:true,permission:true}
  const {draft,text} = draftFor(id)
  const last = recent.get(id)
  const permissions = { 'read-only':'只读', 'workspace-write':'工作区内修改', 'danger-full-access':'完全权限' }
  const queueStatus = { paused:'已暂停', uncertain:'待核对', sending:'发送中' }
  const queueHint = { paused:'请检查任务和附件是否变化，撤销后重新发送。', uncertain:'尚未确认送达，请先查看历史消息，避免重复提交。' }
  import { effortSummary } from './reasoning.js'

  let rows = last?.rows || []
  let state = { running:row.running }
  let steps = last?.steps || []
  $: groups = operationGroups(rows,steps,running)
  $: activityShown = groups.get(rows.at(-1)?.seq ?? null)?.some(item=>item.state==='running' && item.text===state.activity)
  let older = last?.older
  let more = !!last?.more
  let expanded = !!last?.expanded
  let version = last?.version
  let stick = last?.stick ?? true
  // Keep an overlapping slice mounted. A page boundary is anchored to the
  // same message even when markdown blocks have very different heights.
  // Keep history and scroll position intact. Only background cards pinned
  // to the newest message need a reduced DOM window.
  $: windowSize = !focused && stick && start===null && !expanded ? 12 : 32
  let start = last?.start ?? null
  let savedTop = last?.top || 0
  $: timeline = conversationView(rows,groups,running,state.end)
  $: first = start === null ? Math.max(0,timeline.length-windowSize) : Math.min(start,Math.max(0,timeline.length-windowSize))
  $: visibleRows = timeline.slice(first,first+windowSize)
  $: tail = first + windowSize >= timeline.length
  let pageKey=last?.pageKey, timer, scroller, viewport, input, chips, followFrame, fitFrame
  let unchanged=0, failures=0, optionLoading=false, optionReady=false
  let nativeSize = true
  let ready = false, alive = false, reading = false, paging = false, wake = false, settings = ''
  let error = '', optionError = ''
  let models = [], permission = '', readOnly = false
  let previousStamp, revision = 0, optionsRequest = 0
  $: current = models.find(m=>m.id === $draft.model)
  $: levels = current?.reasoning?.efforts || []
  $: modelLabel = current?.name || (harness?assistant:$draft.model) || '模型'
  $: effortLabel = optionReady || $draft.chosen ? effortSummary($draft.effort,levels) : optionError ? '读取失败' : '读取中…'
  $: running = state.running
  $: task = taskInfo(row,state)
  $: enabled = ready && !$draft.busy && !error && (!running || state.turn)
  $: content = /\S/.test($text) || !!$draft.attachments.length
  $: caps = state.capabilities || row.capabilities || (harness ? {} : codexFeatures)
  $: canGrant = !harness && caps.permission
  $: primary = !running ? 'start' : caps.steer ? 'steer' : caps.queue ? 'queue' : ''
  $: sendable = enabled && content && caps.send && primary
  $: primaryName = primary==='queue'?'排队发送':primary==='steer'?'追加消息':'发送消息'
  $: placeholder = !ready ? '输入消息…' : !caps.send ? '当前会话仅可查看' : !running ? '向 '+assistant+' 发送消息…'
    : caps.steer ? (caps.queue ? '追加要求，或排到下一轮…' : '追加要求…') : caps.queue ? '排到下一轮…' : '任务结束后可发送消息…'
  $: if (settings && ((settings==='permission' && !canGrant) || (settings!=='permission' && !caps.model))) settings = ''
  $: if (alive && visible && !optionReady && !optionError && (focused || caps.model || canGrant)) options()
  $: if (alive) {
    if (visible) { schedule(focused ? 0 : 65); follow() }
    else cancelPoll()
  }
  $: if (!focused) settings = ''
  let dropping=false,folded='',composing=false,composer,attempts=0,awaiting=false
  $: eligible = $predictions && !harness && focused && visible && !row.running && !row.waiting &&
    !running && !$text && !$draft.attachments.length && !$draft.busy && !composing && !settings &&
    !state.cards?.length && !state.externalPending && !state.queued?.length && caps.send
  $: suggestion = eligible && ready && !error ? matchSuggestion(composer,rows) : ''
  $: if (eligible && alive && ready && !composer && !attempts) schedule(400)
  $: if (!eligible) { attempts=0;awaiting=false }
  function useSuggestion(){
    if(!suggestion)return
    $text=suggestion
    composer=undefined
    tick().then(()=>{input?.focus();input?.setSelectionRange($text.length,$text.length)})
  }
  $: card = caps.answer && state.cards?.[0]
  $: opened = !!card && card.rpcId!==folded
  $: if (opened) settings=''
  function fold() { folded=card.rpcId }
  function escape(e) {
    if (e.key!=='Escape' || e.defaultPrevented || e.isComposing || e.keyCode===229 ||
        !focused || !visible || !opened || settings || document.querySelector('[aria-modal=true],.shell.drawer')) return
    e.preventDefault()
    e.stopPropagation()
    fold()
  }
  function capture() {
    if (!caps.images) return notify('此会话不支持图片。')
    if (opened) fold()
    settings=''
    return attach(null,true)
  }
  $: if (alive && [row.time,row.waiting,row.running,row.runningSince,row.origin,row.queued].join('/') !== previousStamp) {
    previousStamp = [row.time,row.waiting,row.running,row.runningSince,row.origin,row.queued].join('/')
    schedule(0)
  }
  $: if (alive && !nativeSize && $text !== undefined) fit()
  const msg = e => e?.message || '操作未完成，请刷新重试。'
  // Keep timer reads outside the reactive block. Otherwise assigning a new
  // timeout retriggers the visibility effect and cancels the delay.
  function cancelPoll() { clearTimeout(timer) }
  function schedule(ms) {
    cancelPoll()
    if (live()) timer = setTimeout(load, ms)
  }
  function live() { return alive && visible && !document.hidden }
  function fit() {
    if (fitFrame) return
    fitFrame=requestAnimationFrame(()=>{
      fitFrame=0
      if (!alive || !input) return
      input.style.height = 'auto'
      input.style.height = Math.min(input.scrollHeight+2,132)+'px'
    })
  }
  function follow() {
    if (!live() || !stick || followFrame) return
    followFrame=requestAnimationFrame(()=>{
      followFrame=0
      if (live() && stick && scroller) scroller.scrollTop=scroller.scrollHeight
    })
  }
  function bottom() {
    stick = true
    start = null
    follow()
  }
  function onScrollChat() {
    if (scroller && !paging) {
      savedTop = scroller.scrollTop
      stick = tail && scroller.scrollHeight - savedTop - scroller.clientHeight < 65
      if (stick) start=null
    }
  }
  async function options() {
    if (optionLoading || !live()) return
    optionLoading=true
    const request = ++optionsRequest
    try {
      const data = await readOptions(()=>call('options',{id}),()=>focused||!!settings,live)
      if (!alive || !data || request !== optionsRequest) return
      models = (data.groups || []).flatMap(g=>g.models)
      const selected = data.current || data.defaultModel
      if (!$draft.chosen && selected) {
        $draft.model = selected.model
        $draft.effort = selected.reasoningEffort || ''
      }
      permission = data.permissions?.currentValue || ''
      readOnly = data.permissions?.options?.length === 1
      optionReady=true
      optionError = ''
    } catch(e) { if (request === optionsRequest) optionError = msg(e) }
    finally {optionLoading=false}
  }
  async function load() {
    if (!live()) return
    if (reading || paging) { wake = true; return }
    reading = true
    const readingAt = revision
    try {
      let prediction=false
      const page = await read(()=>{
        prediction=!!eligible && attempts<14
        return call('history',{id,ifPage:pageKey,prediction})
      },()=>focused,()=>live() && readingAt===revision)
      if (!page || !alive || readingAt !== revision) return
      const nextStatus = reconcileStatus(state,page)
      let changedRows=false
      if (Array.isArray(page.rows)) {
        const changed = (version && version !== page.version) || !page.rows.length
        if (changed) { expanded = false; start = null }
        const nextRows=reconcileRows(rows,page.rows,expanded && !changed)
        if (nextRows!==rows) {rows=nextRows;changedRows=true}
        if (!expanded) {
          older = page.oldest
          more = !!page.more
        }
        version = page.version
        pageKey = page.pageKey
      }
      if (nextStatus.steps!==state.steps || changedRows || !ready) {
        const updated=reconcileSteps(steps,page,{expanded})
        if (updated!==steps) steps=updated
      }
      unchanged = !changedRows && state===nextStatus ? unchanged+1 : 0
      if (state!==nextStatus) {
        if (state.cards!==nextStatus.cards) {
          const answers=retainAnswers($draft.answers,nextStatus.cards)
          if (answers!==$draft.answers) $draft.answers=answers
        }
        state=nextStatus
      }
      if(changedRows || nextStatus.running) { composer=undefined;attempts=0;awaiting=false }
      if (prediction && eligible) {
        composer=page.composer
        attempts++
        awaiting=!!composer?.pending && attempts<14
      }
      ready = true
      failures = 0
      error = ''
    } catch(e) { if (readingAt === revision) {failures++;error = msg(e)} }
    finally {
      reading = false
      schedule(wake ? 0 : awaiting && !error ? 1600 : pollDelay(focused,state.running,error?failures-1:unchanged,!!error))
      wake = false
    }
  }
  async function shift(back) {
    if (!ready || paging || reading) return
    paging = true
    const index = back ? first : first+windowSize-1
    const seq = timeline[index]?.message.seq
    const anchor = () => scroller?.querySelector('[data-seq="'+seq+'"]')?.getBoundingClientRect()?.top
    const y = anchor()
    try {
      if (back && first===0 && more && older) {
        const before = older
        const page = await call('history',{id,before})
        if (!alive || older!==before) return
        const prior = page.rows.filter(r=>r.seq < before)
        steps = reconcileSteps(steps,page,{before})
        rows = [...prior,...rows]
        more = !!page.more && !!page.oldest && page.oldest < before
        older = page.oldest
        expanded = true
        await tick()
        start = Math.max(0,timeline.findIndex(entry=>entry.message.seq===seq)-22)
      } else start = back ? Math.max(0,first-22) : first+22
      stick = false
      await tick()
      if (scroller && y != null) {
        scroller.scrollTop += (anchor() ?? y) - y
        savedTop = scroller.scrollTop
      }
    } catch(e) { notify(msg(e)) }
    finally {
      paging = false
      schedule(wake ? 0 : 800)
      wake = false
    }
  }

  onMount(()=>{
    alive = true
    nativeSize=CSS.supports('field-sizing','content')
    const observer = new ResizeObserver(follow)
    observer.observe(scroller)
    observer.observe(viewport)
    if (last && !stick) scroller.scrollTop = last.top
    else bottom()
    if (!rows.length && focused && live()) call('cache',{id}).then(async data=>{
      if (!alive || ready || !data?.rows?.length) return
      rows = data.rows
      await tick()
      if (alive && stick) bottom()
    }).catch(()=>{})
    const resume = ()=>{ schedule(0); follow(); if (!optionReady && !optionError && (focused || caps.model || canGrant)) options() }
    const onCapture=e=>{if(e.detail===id && visible) capture()}
    window.addEventListener('pilot-capture',onCapture)
    document.addEventListener('keydown',escape)
    document.addEventListener('visibilitychange',resume)
    return ()=>{
      alive = false
      clearTimeout(timer)
      observer.disconnect()
      cancelAnimationFrame(followFrame)
      cancelAnimationFrame(fitFrame)
      window.removeEventListener('pilot-capture',onCapture)
      document.removeEventListener('keydown',escape)
      document.removeEventListener('visibilitychange',resume)
      if (rows.length) remember(id,{rows,steps,older,more,expanded,version,stick,start,top:savedTop,pageKey})
      else recent.delete(id)
      const saved=get(draft)
      if (drafts.get(id)?.draft===draft && !get(text) && !saved.busy && !saved.chosen && !saved.attachments.length && !Object.keys(saved.answers).length)
        drafts.delete(id)
    }
  })
  async function command(op, params={}) {
    if (get(draft).busy) return
    const target = $draft
    draft.update(d=>({...d,busy:op}))
    try {
      await call(op,{id,...params})
      if (op === 'send') {
        text.update(current=>current===params.text?'':current)
        draft.update(d=>({...d,attachments:d.attachments.filter(item=>!target.attachments.includes(item))}))
        if (alive) bottom()
        if (params.mode==='queue') notify('已加入队列')
      }
      if (op === 'answer') draft.update(d=>{
        const answers={...d.answers}
        delete answers[params.rpcId]
        return {...d,answers}
      })
      if (op === 'permission') { optionsRequest++; permission=params.permission; notify('权限从下个任务开始生效') }
      if (op === 'stop') notify('已请求停止当前任务')
      if (alive) { revision++; ready = false }
    } catch(e) { notify(msg(e)) }
    finally {
      draft.update(d=>({...d,busy:''}))
      schedule(0)
      refresh()
    }
  }
  function send(mode) {
    if (!sendable || (mode!=='start' && !caps[mode])) return
    const items = $draft.attachments
    if (items.some(a=>a.image ? !caps.images : !caps.files)) return notify('当前会话不支持此类附件，请移除后再发送。')
    if (mode === 'queue' && imageSize(items)>5*1024*1024) return notify('排队时图片合计不能超过 5 MiB。可移除部分图片，或在当前轮次追加。')
    const files = items.filter(a=>a.file).map(a=>a.file)
    const images = items.filter(a=>a.data).map(a=>a.data)
    command('send',{text:get(text),files,images,mode,turn:state.turn || undefined,
      ...(caps.model && $draft.chosen && mode !== 'steer' ? {model:$draft.model,effort:$draft.effort}: {})})
  }
  function enter(e) {
    if(e.key==='Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.isComposing && e.keyCode!==229 && suggestion){
      e.preventDefault();useSuggestion();return
    }
    if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229 || e.shiftKey) return
    e.preventDefault()
    if (e.repeat) return
    send(running && e.ctrlKey && caps.queue ? 'queue' : primary)
  }
  function imageSize(items) {
    return items.reduce((n,item)=>n+(item.image ? Number(item.size) : 0),0)
  }
  function check(items) {
    if (items.some(a=>a.image ? !caps.images : !caps.files)) throw new Error('当前会话不支持此类附件。')
    if (items.length>32) throw new Error('一条消息最多附 32 个文件或图片，请分批发送。')
    if (imageSize(items)>10*1024*1024) throw new Error('图片合计不能超过 10 MiB，请压缩或分批发送。')
  }
  function prettySize(size){
    return size<1024 ? size+' B' : size<1048576 ? Math.ceil(size/1024)+' KB' : (size/1048576).toFixed(1)+' MB'
  }
  function toDataUrl(file) {
    return new Promise((resolve,reject)=>{
      const reader = new FileReader()
      reader.onload=()=>resolve(reader.result)
      reader.onerror=()=>reject(new Error('图片读取失败，请重新粘贴。'))
      reader.readAsDataURL(file)
    })
  }
  function overFiles(e){
    if(!hasFiles(e))return
    e.preventDefault()
    e.dataTransfer.dropEffect=$draft.busy?'none':'copy'
    dropping=true
  }
  function receiveFiles(e){
    dropping=false
    if(!hasFiles(e))return
    e.preventDefault()
    e.stopPropagation()
    if($draft.busy)return notify('请等当前操作完成，再拖入文件。')
    if(!caps.files&&!caps.images)return notify('此会话不支持附件。')
    const files=Array.from(e.dataTransfer.files)
    if(!files.length)return notify('请拖入本机文件。')
    if(files.length>32)return notify('一次最多拖入 32 个附件。')
    settings=''
    input?.focus({preventScroll:true})
    attach(null,false,files)
  }
  async function attach(pasted,screen=false,dropped) {
    if (get(draft).busy) return
    const existing = $draft.attachments
    draft.update(d=>({...d,busy:screen?'capture':'attach'}))
    try {
      let added
      if (screen) {
        const result=await call('capture')
        const shot=capturedImage(result)
        if (shot) shot.thumb=result.thumb
        if (!shot) return
        added=[shot]
        check([...existing,shot])
      } else if (pasted) {
        if (pasted.some(file=>!/^image\/(jpeg|png|gif|webp)$/.test(file.type))) throw new Error('粘贴支持 JPG、PNG、WebP、GIF。其他文件请点击回形针添加。')
        added = pasted.map(f=>({image:true,name:f.name || '粘贴图片',size:f.size}))
        check([...existing,...added])
        // Serial decoding bounds transient memory when pasting multiple large images.
        for(const [i,file] of pasted.entries()){
          added[i].thumb=await chipImage(file)
          added[i].data=await toDataUrl(file)
        }
      } else {
        const picked = await call(dropped?'dropFiles':'pickFiles',{id},dropped)
        if (!picked?.length) return
        const paths = new Set(existing.filter(a=>a.file).map(a=>a.file.path.toLowerCase()))
        added = []
        for (const file of picked) {
          const path = file.path.toLowerCase()
          if(paths.has(path)) continue
          paths.add(path)
          added.push({file,name:file.name,size:file.size,image:/\.(jpg|jpeg|png|webp|gif)$/i.test(path)})
        }
        check([...existing,...added])
        if (added.length<picked.length) notify('已略过重复的文件。')
      }
      draft.update(d=>({...d,attachments:[...d.attachments,...added]}))
      await tick()
      if (alive && chips) chips.scrollLeft = chips.scrollWidth
      if (alive && focused) input?.focus()
    } catch(e) { notify(msg(e)) }
    finally { draft.update(d=>({...d,busy:''})) }
  }
  function slide(e) {
    if (!chips || !e.deltaY || e.deltaX || e.ctrlKey || chips.scrollWidth<=chips.clientWidth) return
    chips.scrollLeft += e.deltaY
  }
  function paste(e) {
    const files = [...(e.clipboardData?.files || [])]
    if (files.length) { e.preventDefault(); attach(files) }
  }
  function select(section,value) {
    if (section==='permission') return canGrant && command('permission',{permission:value})
    if (section==='model') {
      $draft.model = value
      $draft.effort = models.find(m=>m.id===value)?.reasoning?.defaultEffort || ''
    } else $draft.effort = value
    $draft.chosen = true
  }
  function toggle(section) {
    settings = settings === section ? '' : section
    if (settings) options()
  }
</script>

<section class="pilot-chat" aria-label={row.title}>
  <div class="pilot-chat-caption">
    <div class="pilot-chat-heading">
      <div class="pilot-chat-sub">
        <ChatSource {assistant} {group} origin={task.origin}/>
        {#if task.since && visible}<ChatTimer since={task.since}/>{/if}
      </div>
      <h2 title={row.title}>{row.title}</h2>
    </div>
    {#if card}<button class="pilot-chat-attention" aria-label={opened?'收起待处理面板':'查看待处理问题'} aria-expanded={opened} onclick={()=>folded=opened?card.rpcId:''}>待处理</button>
    {:else if state.externalPending}<span class="pilot-chat-attention" title={state.externalPending}>待处理</span>
    {:else if running}<span class="pilot-chat-working"><i></i>运行中</span>{/if}
    <button title="刷新对话" aria-label="刷新对话" onclick={()=>{options();schedule(0)}}><RefreshCw size={15}/></button>
    <button class="pilot-chat-close" title="关闭卡片，任务继续运行" aria-label={'关闭卡片 · '+row.title}
      onpointerdown={e=>{e.stopPropagation();if(e.pointerType==='mouse')e.preventDefault()}}
      onfocusin={e=>e.stopPropagation()} onclick={()=>closeTab(id)}><X size={15}/></button>
  </div>
  <div class="pilot-chat-history" bind:this={scroller} onscroll={onScrollChat}>
    <div class="pilot-chat-inner" bind:this={viewport}>
      {#if more || first>0}
        <button class="pilot-chat-more" disabled={!ready || paging || reading} onclick={()=>shift(true)}>{paging ? '正在读取…' : '查看更早的消息'}</button>
      {/if}
      {#if first===0 && groups.has(null)}
        <ChatOperations items={groups.get(null)} toggle={onScrollChat}/>
      {/if}
      {#if !rows.length && !groups.size && !running && !error}
        <div class="pilot-chat-welcome">
          {#if ready}
            <div class="pilot-chat-orb"><Sparkles size={24}/></div>
            <h3>今天想做什么？</h3>
            <p>在「{group}」中开始一项新任务</p>
          {:else}<div class="pilot-chat-spin"><LoaderCircle size={19}/></div>正在读取对话…{/if}
        </div>
      {/if}
      {#each visibleRows as entry (entry.message.seq)}
        {@const message=entry.message}
        {#if entry.process}
          <TurnDetails entries={entry.process} {id} {assistant} {notify} toggle={onScrollChat}/>
        {/if}
        <ChatMessage {id} {message} {notify} {assistant}/>
        {#if entry.items}
          <ChatOperations items={entry.items} toggle={onScrollChat}/>
        {/if}
      {/each}
      {#if !tail}
        <button class="pilot-chat-more" disabled={paging || reading} onclick={()=>shift(false)}>查看后续消息</button>
      {:else}
      {#if state.live}<div class="pilot-chat-live">{state.live}</div>{/if}
      {#if running && !activityShown && !card && !state.externalPending}
        <div class="pilot-chat-activity"><span class="pilot-chat-spin"><LoaderCircle size={14}/></span>{state.activity || assistant+' 正在工作…'}</div>
      {:else if !running && state.end==='aborted'}<div class="pilot-chat-activity">本轮已停止</div>
      {:else if !running && state.end==='error'}<div class="pilot-chat-activity pilot-chat-warning">本轮执行失败</div>{/if}
      {/if}
    </div>
  </div>
  <div class="pilot-chat-dock" inert={opened} role="group" aria-label="输入与附件"
    class:dropping ondragenter={overFiles} ondragover={overFiles}
    ondragleave={e=>{if(!e.currentTarget.contains(e.relatedTarget))dropping=false}} ondrop={receiveFiles}>
    {#if state.externalPending && !card}
      <div class="pilot-chat-notice pilot-chat-external" role="status"><CircleAlert size={15}/>{state.externalPending}</div>
    {/if}
    {#if !stick}<button class="pilot-chat-bottom" aria-label="回到最新消息" title="回到最新消息" onclick={bottom}><ArrowDown size={16}/></button>{/if}
    {#if error}<div class="pilot-chat-warning pilot-chat-notice"><CircleAlert size={14}/>{error}<button onclick={()=>schedule(0)}>重试</button></div>{/if}
    {#if row.missing}<div class="pilot-chat-notice">原目录无法访问，当前会话只读</div>{/if}
    {#if state.queued?.length}
      <div class="pilot-chat-queue">
        {#each state.queued as pending (pending.id)}
          <div class="pilot-chat-line" title={queueHint[pending.state] || ''}>
            <ListEnd size={15}/>{queueStatus[pending.state] || '排队中'}
            <span>{queueHint[pending.state] || pending.message?.content?.[0]?.text || '图片'}</span>
            {#if caps.dequeue}<button title="撤销排队" aria-label="撤销排队" disabled={!!$draft.busy || pending.state==='sending'} onclick={()=>command('dequeue',{itemId:pending.id})}><X size={14}/></button>{/if}
          </div>
        {/each}
      </div>
    {/if}
    <div class="pilot-chat-composer">
      {#if settings}
        <ChatChoices bind:section={settings} modes={permissions} {models} model={$draft.model} {levels}
          effort={$draft.effort || ''} {permission} {readOnly} error={optionError}
          busy={!!$draft.busy} {select} retry={options} {canGrant} canModel={caps.model}/>
      {/if}
      {#if $draft.attachments.length}
        <div class="pilot-chat-chips" bind:this={chips} onwheel={slide}>
          {#each $draft.attachments as attachment (attachment)}
            <div class="pilot-chat-chip" title={attachment.file?.path || attachment.name}>
              {#if attachment.thumb}<img src={attachment.thumb} alt={attachment.name}/>
              {:else if attachment.image}<Photo size={17}/>{:else}<FileText size={17}/>{/if}
              <div><span>{attachment.name}</span><small>{prettySize(attachment.size)}</small></div>
              <button aria-label={'移除 '+attachment.name} title="移除附件" disabled={!!$draft.busy}
                onclick={()=>$draft.attachments=$draft.attachments.filter(a=>a!==attachment)}><X size={13}/></button>
            </div>
          {/each}
        </div>
      {/if}
      <textarea aria-label="消息" bind:this={input} bind:value={$text} rows="1" onkeydown={enter} onpaste={paste}
        readonly={ready && !caps.send} class:predicted={!!suggestion}
        oncompositionstart={()=>composing=true} oncompositionend={()=>composing=false}
        placeholder={suggestion||placeholder}></textarea>
      {#if suggestion}
        <button class="accept-suggestion" title="按 Tab 采用，不会自动发送" aria-label="采用预测" onclick={useSuggestion}>Tab</button>
      {/if}
      <div class="pilot-chat-tools">
        {#if caps.files || caps.images}<button disabled={!!$draft.busy} aria-label="添加文件" title="添加图片或文件，支持多选" onclick={()=>{settings='';attach()}}>
          {#if $draft.busy==='attach'}<span class="pilot-chat-spin"><LoaderCircle size={16}/></span>{:else}<Paperclip size={17}/>{/if}
        </button>
        {/if}
        {#if caps.images}<button aria-label="截图" title="截图 · Ctrl + Shift + S" disabled={!!$draft.busy} onclick={capture}>
          {#if $draft.busy==='capture'}<span class="pilot-chat-spin"><LoaderCircle size={16}/></span>{:else}<Camera size={17}/>{/if}
        </button>{/if}
        {#if caps.model}<button aria-label={levels.length?'模型与推理强度':'模型'} class={["pilot-chat-model",{"pilot-chat-chosen":settings==='model'||settings==='effort'}]} title={modelLabel+' · '+effortLabel} onclick={()=>toggle('model')}>
          <Settings2 size={15}/><span class="pilot-model-name">{modelLabel}</span><span class="pilot-model-effort">· {effortLabel}</span><ChevronDown size={12}/>
        </button>
        {/if}
        {#if canGrant}<button class={["pilot-chat-perm",{"pilot-chat-warning":permission==='danger-full-access',"pilot-chat-chosen":settings==='permission'}]} title={permissions[permission] || '权限'} aria-label="权限" onclick={()=>toggle('permission')}><ShieldCheck size={15}/><span>{permissions[permission] || '权限'}</span></button>
        {/if}
        <div class="pilot-chat-spacer"></div>
        {#if running}
          {#if content && caps.queue && caps.steer}
            <button aria-label="排队发送" title="排到下一轮 · Ctrl + Enter" disabled={!sendable} onclick={()=>send('queue')}><ListEnd size={17}/></button>
          {/if}
          {#if caps.stop}<button class="pilot-chat-stop" aria-label="停止任务" title="停止当前任务" disabled={!enabled} onclick={()=>command('stop',{turn:state.turn})}><Square size={12} fill="currentColor"/></button>{/if}
        {/if}
        {#if caps.send && primary}<button class="pilot-chat-send pilot-chat-blue" aria-label={primaryName} title={primaryName+' · Enter，换行 · Shift + Enter'} disabled={!sendable} onclick={()=>send(primary)}>
          {#if $draft.busy==='send'}<span class="pilot-chat-spin"><LoaderCircle size={17}/></span>{:else if primary==='queue'}<ListEnd size={17}/>{:else}<ArrowUp size={18} strokeWidth={2.5}/>{/if}
        </button>{/if}
      </div>
    </div>
  </div>
  {#if opened}
    {#key card.rpcId}
      <ChatPrompt {card} count={state.cards.length} {assistant} {draft} {ready} {command} close={fold}/>
    {/key}
  {/if}
</section>

<style>
  .pilot-chat{container:pilot-chat / size;position:relative;width:100%;height:100%;min-height:0;min-width:0;flex:1;display:flex;flex-direction:column;background:var(--glass,var(--bg));color:var(--ink);font-size:13px;line-height:1.5}
  .pilot-chat *{box-sizing:border-box}
  button,textarea{font:inherit;background:none;border:0;color:inherit}
  button{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:29px;min-width:29px;border-radius:9px;padding:4px 6px;cursor:pointer;white-space:nowrap;transition:background .15s,color .15s}
  button:enabled:hover{color:var(--accent);background:var(--tint)}
  button:disabled{opacity:.5;cursor:default}
  button :global(svg),.pilot-chat-notice :global(svg),.pilot-chat-line :global(svg){flex-shrink:0}
  .pilot-chat-caption,.pilot-chat-tools,.pilot-chat-line,.pilot-chat-notice,.pilot-chat-sub,.pilot-chat-activity,.pilot-chat-working{display:flex;align-items:center;gap:6px}
  .pilot-chat-caption{padding:12px 22px 10px;border-bottom:1px solid var(--line);color:var(--muted);background:var(--glass,transparent)}
  .pilot-chat-caption>button{flex:none;border-radius:50%}
  .pilot-chat-close{background:var(--line);margin-left:1px}
  .pilot-chat-close:enabled:hover{color:var(--danger);background:color-mix(in srgb,var(--danger) 12%,transparent)}
  .pilot-chat-heading{min-width:0;flex:1}
  h2,.pilot-chat-line span,.pilot-chat-model span,.pilot-chat-perm span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  h2{font-size:15px;line-height:1.5;margin:2px 0 0;font-weight:600;color:var(--ink)}
  .pilot-chat-sub{min-width:0;min-height:18px;font-size:11px}
  .pilot-chat-attention,.pilot-chat-working{font-size:11px;border-radius:30px;background:var(--tint);padding:4px 9px;color:var(--accent);white-space:nowrap}
  .pilot-chat-attention{color:#b87600;background:#ffaa0020}
  .pilot-chat-working i{border-radius:50%;background:var(--accent);width:6px;height:6px}
  .pilot-chat-history{overflow:auto;min-height:0;flex:1;overscroll-behavior:contain;overflow-anchor:none}
  .pilot-chat-inner,.pilot-chat-dock{max-width:850px;width:100%;margin:auto;padding:24px 30px}
  .pilot-chat-inner{min-height:100%;display:flex;flex-direction:column}
  .pilot-chat-inner > :global(*){flex-shrink:0}
  .pilot-chat-dock{position:relative;padding-top:6px;padding-bottom:18px;flex:none;max-height:68%;display:flex;flex-direction:column;gap:8px}
  .pilot-chat-more,.pilot-chat-bottom{align-self:center;color:var(--accent);font-size:12px}
  .pilot-chat-more{margin-bottom:17px}
  .pilot-chat-bottom{position:absolute;top:-40px;border:1px solid var(--line);box-shadow:0 2px 12px #0001;border-radius:50%;background:var(--bg);z-index:1}
  .pilot-chat-welcome{margin:auto;text-align:center;color:var(--muted);padding:24px 0}
  .pilot-chat-orb{display:inline-flex;align-items:center;justify-content:center;width:50px;height:50px;color:var(--accent);background:var(--tint);border-radius:16px}
  h3{margin:14px 0 6px;font-size:21px;font-weight:600;letter-spacing:-.5px;color:var(--ink)}
  p{margin:4px 0;overflow-wrap:anywhere}
  .pilot-chat-activity,.pilot-chat-notice,.pilot-chat-queue{color:var(--muted);font-size:12px}
  .pilot-chat-live{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.8;margin:0 0 12px;user-select:text}
  .pilot-chat-spin{display:inline-flex;color:var(--accent);animation:turn 1.4s linear infinite}
  @keyframes turn{to{transform:rotate(360deg)}}
  .pilot-chat-activity{gap:7px}
  .pilot-chat-warning,.pilot-chat-stop{color:var(--danger)}
  .pilot-chat-queue{max-height:76px;overflow:auto}
  .pilot-chat-line span{flex:1}
  .pilot-chat-composer{border:1px solid var(--line);border-radius:18px;box-shadow:0 3px 15px rgba(0,0,0,.055);background:var(--sheet,var(--bg))}
  .pilot-chat-external{white-space:pre-line;max-height:min(100px,25cqh);color:var(--ink);background:var(--tint);padding:7px 10px;border-radius:10px;overflow:auto;overflow-wrap:anywhere;min-height:32px}
  .pilot-chat-chosen,.pilot-chat-stop:enabled:hover{background:var(--tint);color:var(--accent)}
  button.pilot-chat-blue{color:white;background:var(--accent)}
  button.pilot-chat-blue:enabled:hover{background:var(--accent);color:white;filter:brightness(.94)}
  .pilot-chat-composer{position:relative;display:flex;flex-direction:column;padding:11px;min-height:89px}
  .pilot-chat-composer:focus-within{border-color:color-mix(in srgb,var(--accent) 48%,var(--line));box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 8%,transparent)}
  textarea{font-size:14px;min-height:32px;width:100%;padding:2px 5px 6px;outline:0;line-height:1.55;resize:none}
  textarea::placeholder{color:var(--muted)}
  .pilot-chat-tools{font-size:12px;gap:3px;color:var(--muted);margin-top:5px;flex-shrink:0}
  .pilot-chat-spacer{flex:1}
  .pilot-chat-model{max-width:55%;min-width:0}
  .pilot-model-name{min-width:0}
  .pilot-model-effort{flex:none;max-width:50%;font-weight:550}
  .pilot-chat-tools .pilot-chat-send,.pilot-chat-stop{height:30px;width:30px;border-radius:50%}
  .pilot-chat-stop{background:var(--soft)}
  .pilot-chat-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;flex-shrink:0;padding:1px 0 5px;overscroll-behavior:contain}
  .pilot-chat-chip{flex-shrink:0;display:flex;max-width:min(200px,75%);min-width:0;align-items:center;gap:6px;background:var(--glass);border:1px solid var(--line);padding:4px 3px 4px 7px;border-radius:11px;line-height:1.35;font-size:12px}
  .pilot-chat-chip img{height:31px;width:34px;object-fit:cover;border-radius:6px}
  .pilot-chat-chip :global(svg){flex:none;color:var(--accent)}
  .pilot-chat-chip div{min-width:0;flex:1}
  .pilot-chat-chip span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .pilot-chat-chip small{display:block;color:var(--muted);font-size:10px}
  .pilot-chat-chip button{min-height:22px;min-width:22px;padding:2px}
  .pilot-chat-chip button :global(svg){color:var(--muted)}
  .pilot-chat-chip button:hover :global(svg){color:var(--danger)}
  .pilot-chat-chip img,.pilot-chat-chip button,.pilot-chat-perm{flex:none}
  .pilot-chat-caption{min-width:0;flex-shrink:0}
  .pilot-chat-warning.pilot-chat-notice{max-height:48px;overflow:auto;overflow-wrap:anywhere;flex:none}
  .pilot-chat-queue{max-height:min(72px,16cqh)}
  .pilot-chat-composer{flex:none}
  .pilot-chat-history{min-width:0;width:100%}
  .pilot-chat-inner{min-width:0;box-sizing:border-box;align-items:stretch;writing-mode:horizontal-tb}
  .pilot-chat-activity{overflow-wrap:anywhere}
  textarea{field-sizing:content;max-height:min(132px,18cqh);padding-bottom:4px}
  @container pilot-chat (max-width:590px){.pilot-chat-inner,.pilot-chat-dock{padding-left:15px;padding-right:15px}.pilot-chat-caption{padding:10px 15px}.pilot-chat-perm span{display:none}.pilot-chat-model{flex-shrink:1}.pilot-chat-tools{gap:1px}}
  @container pilot-chat (max-width:390px){.pilot-chat-inner,.pilot-chat-dock{padding-left:10px;padding-right:10px}.pilot-chat-composer{padding:8px}
    .pilot-chat-tools{flex-wrap:wrap}
    .pilot-chat-model{order:-1;flex:0 0 100%;max-width:100%;min-height:21px;padding-block:1px;justify-content:start}
  }
  @container pilot-chat (max-width:425px){
    .pilot-chat-caption{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;column-gap:4px;row-gap:0;padding-block:5px}
    .pilot-chat-heading{display:contents}
    .pilot-chat-sub{grid-column:1/-1;grid-row:1}
    h2{grid-row:2;min-width:0}
    .pilot-chat-caption>button{min-height:24px}
  }
  @container pilot-chat (max-width:330px){
    .pilot-chat-caption{column-gap:3px;row-gap:0}
    .pilot-chat-caption>button{padding:3px;min-width:25px;min-height:25px}
    .pilot-chat-caption .pilot-chat-working{font-size:0;padding:0;width:7px;height:7px;flex:none;background:var(--accent)}
    .pilot-chat-caption .pilot-chat-attention{font-size:10px;padding:2px 4px;background:var(--tint);color:var(--accent)}
    .pilot-chat-working i{display:none}
  }
  @container pilot-chat (max-height:520px){
    .pilot-chat-caption{padding:4px 12px}
    .pilot-chat-sub{min-height:14px}
    .pilot-chat-orb{display:none}
    h2{font-size:14px;margin:0}
    .pilot-chat-inner{padding:11px 14px}
    .pilot-chat-welcome{padding:4px 0}
    h3{margin:4px 0;font-size:17px}
    .pilot-chat-dock{gap:5px;padding:2px 9px 8px;max-height:calc(100cqh - 110px)}
    .pilot-chat-composer{padding:6px 8px;min-height:68px;border-radius:15px}
    textarea{font-size:13px;min-height:26px;max-height:42px;padding:1px 4px 2px}
    .pilot-chat-tools{margin-top:2px}
    .pilot-chat-queue{max-height:29px}
    .pilot-chat-chips{padding:0 0 3px}
    .pilot-chat-chip{padding:3px 3px 3px 6px;max-width:160px}
    .pilot-chat-chip img{height:22px;width:25px}
    .pilot-chat-chip small{display:none}
    .pilot-chat-activity{font-size:11px}
  }
  @container pilot-chat (max-height:520px) and (max-width:425px){
    .pilot-chat-caption{padding-block:2px}
  }
  @container pilot-chat (max-width:310px){
    .pilot-chat-tools button{padding:3px;min-width:22px}
    .pilot-chat-tools .pilot-chat-model{padding-block:1px;font-size:11.5px;gap:4px}
    .pilot-chat-tools .pilot-chat-send,.pilot-chat-stop{height:26px;width:26px}
  }
  @container pilot-chat (max-width:235px){
    .pilot-chat-tools{flex-wrap:wrap;gap:0}
    .pilot-chat-tools button{padding:2px;min-width:20px}
    .pilot-chat-composer{padding-inline:4px}

    .pilot-chat-caption{padding-inline:7px}
    h2{font-size:13px}
  }
  @container pilot-chat (max-width:198px){
    .pilot-chat-dock{padding-inline:5px}
    .pilot-chat-composer{padding-inline:3px}
    .pilot-chat-tools button{min-width:18px;padding:1px}
    .pilot-chat-tools .pilot-chat-send,.pilot-chat-stop{height:23px;width:23px}
    .pilot-chat-tools :global(svg){width:15px;height:15px}
  }
  .pilot-chat-dock.dropping .pilot-chat-composer:after{content:"松开以添加附件";position:absolute;inset:0;z-index:6;display:grid;place-items:center;color:var(--accent);font-weight:600;border:2px dashed currentColor;background:color-mix(in srgb,var(--tint) 95%,transparent);border-radius:inherit;pointer-events:none}
  .pilot-chat-composer textarea.predicted{padding-right:42px}
  textarea.predicted::placeholder{color:color-mix(in srgb,var(--muted) 78%,transparent)}
  button.accept-suggestion{position:absolute;top:10px;right:12px;background:var(--soft);color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:1px 5px;font:12px/17px "Segoe UI",sans-serif}
  button.accept-suggestion:hover{background:var(--tint);color:var(--accent)}
</style>
