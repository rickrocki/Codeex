<script>
 import {onMount,setContext,tick} from 'svelte'
 import {writable} from 'svelte/store'
 import {draftFor} from './Chat.svelte'
 import BoardComposer from './BoardComposer.svelte'
 import {boardDraft,boardWorkspace,startFromBoard} from './quick-session'
 import ChatSource from './ChatSource.svelte'
 import ChatTimer from './ChatTimer.svelte'
 import {taskInfo} from './chat-runtime'
 import {Search, Plus, LayoutGrid, PanelsTopLeft, Folder, FolderPlus, PanelLeft, CheckCheck, Check, X, ArrowRight, MessageCircle, Smartphone, ArrowLeftRight, ChevronRight, Pin, List, RefreshCw, Settings, Inbox, PenLine, CircleHelp, Ellipsis, AudioLines, PanelLeftClose} from 'lucide-svelte'
 import WorkspaceTree from './WorkspaceTree.svelte'
 import {indexCatalog, recentIds} from './catalog'
 import {createSearchIndex} from './search-index.js'
 import Board from './Board.svelte'
 import ControlCenter from './ControlCenter.svelte'
 import {MAX_CARDS} from './layout'
 import {call as invoke} from './api'
 export let engine, switchEngine, memory
 const call=(op,body={})=>invoke(op,{...body,engine})
 const quick=memory.quick??=boardDraft()
 let composer
 const computer=setContext('pilot-computer',writable(''))
 const scope=k=>engine==='deepseek'&&['visited','tabs','pins','expanded','recent','recentOpen'].includes(k)?'dsh.'+k:k
 let board,center,entry='general',alive=true, viewport=window.innerWidth, drawer=false
 let listKey='',refreshJob=null,forceNext=false, saveTimer,dirty=false, revision=0
 function focusCard(id){
   if(active===id)return
   active=id;readRow(id);recent=[id,...recent.filter(v=>v!==id)].slice(0,60)
   tick().then(()=>document.getElementById('tab-'+id)?.scrollIntoView({block:'nearest',inline:'nearest'}))
 }
 function jumpCard(id){
   tick().then(()=>{board?.raise(id);const el=document.getElementById('card-'+id);if(!el)return
     const panel=el.parentElement, a=el.getBoundingClientRect(),b=panel.getBoundingClientRect()
     if(a.top<b.top||a.bottom>b.bottom)panel.scrollTop+=a.top-b.top-10
     if(a.left<b.left||a.right>b.right)panel.scrollLeft+=a.left-b.left-10
   })
 }
 const save=(k,v)=>{try{localStorage.setItem('pilot.'+scope(k),JSON.stringify(v))}catch{}}
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('pilot.'+scope(k)))??d}catch{return d}}
 const system=matchMedia('(prefers-color-scheme:dark)')
 let theme=read('appearance','自动'), systemDark=system.matches, light=read('light',true), compact=read('compact',false), hidden=document.hidden
 let rows=[], groups=[], ready=false, problem='', phone=null, clock=Date.now(), refreshing=false
 let tabs=[...new Set(read('tabs',[]))].slice(0,MAX_CARDS), pins=read('pins',[]), visited=read('visited',{}), closed=[], recent=read('recent',[]), active=memory.active||'', collapsed=read('collapse',false)
 let dialog='', field, text='', pending=false, hits=[], index=0, filter='', mode='', selected='', toast='',toastId, listTimer, dialogError='',drag='',hover=false
 let limit=50, lookupTimer, scroller
 const labels={all:'会话看板',running:'正在工作',waiting:'等你处理'}
 let expanded=read('expanded',[]), recentOpen=read('recentOpen',true)
 const toggle=id=>{expanded=expanded.includes(id)?expanded.filter(x=>x!==id):[...expanded,id]}
 function flushRead(){clearTimeout(saveTimer);if(dirty){save('visited',visited);dirty=false}}
 function saveRead(){dirty=true;clearTimeout(saveTimer);saveTimer=setTimeout(flushRead,850)}
 function readRow(id){
   const row=byId[id]
   if(row&&visited[id]!==row.time){visited[id]=row.time;saveRead()}
 }
 const human=(time,now)=>{const min=Math.floor((now-time)/60000);return min<1?'刚刚':min<60?min+' 分钟前':min<1440?Math.floor(min/60)+' 小时前':new Date(time).toLocaleDateString('zh-CN',{month:'short',day:'numeric'})}
 function notify(message){toast=message;clearTimeout(toastId);toastId=setTimeout(()=>toast='',4000)}
 function updateTheme(){systemDark=system.matches}
 $: document.documentElement.dataset.theme=(theme==='自动'?systemDark:theme==='深色')?'dark':'light'
 $: save('appearance',theme)
 $: save('light',light)
 $: save('compact',compact)
 $: save('collapse',collapsed)
 $: save('tabs',tabs)
 $: save('pins',pins)
 $: save('expanded',expanded)
 $: save('recentOpen',recentOpen)
 $: save('recent',recent)
 $: $computer=typeof phone?.name==='string'?phone.name.trim():''
 $: target=boardWorkspace(groups,filter,$quick)
 $: catalog=indexCatalog(rows,groups)
 $: byId=catalog.byId
 $: groupMap=catalog.names
 $: recents=recentIds(recent,tabs,rows,byId)
 $: groupRows=filter ? catalog.byGroup.get(filter)||[] : rows
 $: openIds=tabs.filter(id=>byId[id])
 $: narrow=!!active && openIds.length>1 && viewport<=(openIds.length>=5?1160:955)
 $: if (!narrow) drawer=false
 $: unread=new Set(catalog.history.filter(r=>visited[r.id]!=null && r.time>visited[r.id]).map(r=>r.id))
 $: wait=filter?groupRows.filter(r=>r.waiting):catalog.waiting
 $: running=filter?groupRows.filter(r=>r.running&&!r.waiting):catalog.running
 $: history=filter?groupRows.filter(r=>!r.running&&!r.waiting):catalog.history
 $: searchIndex=createSearchIndex(rows,groupMap)
 $: found=dialog==='search'?searchIndex(text,hits):[]
 $: if(dialog==='search') findContent(text)
 $: if(dialog!=='search')clearTimeout(lookupTimer)
 function findContent(value){
   clearTimeout(lookupTimer);hits=[];index=0
   if(value.trim().length>1)lookupTimer=setTimeout(async()=>{
     try{let result=await call('search',{text:value});if(alive&&dialog==='search'&&text===value)hits=result.map(r=>r.id)}catch{}
   },350)
 }
 function refresh(force=false){
   if(!alive)return
   if(refreshJob){if(force===true)forceNext=true;return refreshJob}
   clearTimeout(listTimer)
   refreshing=true
   refreshJob=(async()=>{
     do {
       forceNext=false
       const current=revision
       try{
         const data=await call('list',{refresh:force===true,ifList:force===true?'':listKey})
         if(!alive||current!==revision)continue
         problem=''
         if(!data.unchanged){
           acceptList(data)
           listKey=data.listKey||''
         }
       }catch(e){if(alive)problem=e.message}
       finally {force=forceNext}
     }while(alive&&forceNext)
   })().finally(()=>{
     refreshing=false;refreshJob=null
     if(alive&&!hidden)listTimer=setTimeout(refresh,ready?5000:2500)
   })
   return refreshJob
 }
 function acceptList(data){
   let changed=false
   for(const r of data.rows){
     const prev=byId[r.id]
     if(visited[r.id]==null || (r.id===active&&visited[r.id]!==r.time)){
       visited[r.id]=!ready||r.id===active?r.time:0;changed=true
     }
     if(prev?.running&&!r.running&&active!==r.id){
       visited[r.id]=Math.max(0,r.time-1);notify('任务已结束 · '+r.title);changed=true
     }else if(prev&&!prev.waiting&&r.waiting&&active!==r.id)notify('等你处理 · '+r.title)
   }
   if(changed)saveRead()
   rows=data.rows;groups=data.groups;ready=true
   const ids=new Set(rows.map(r=>r.id))
   if(tabs.some(t=>!ids.has(t)))tabs=tabs.filter(t=>ids.has(t))
   if(active&&!ids.has(active))home()
   if(filter&&!groups.some(g=>g.id===filter))filter=''
 }
 function invalidate(){revision++;listKey='';return refresh(true)}
 async function devices(){try{phone=await call('phone')}catch{phone=null}}
 onMount(()=>{
   const navigate=e=>panel(e.detail)
   window.addEventListener('pilot-navigate',navigate)
   invoke('ready').catch(()=>{})
   refresh();devices()
   const t=setInterval(()=>{if(!hidden){clock=Date.now();devices()}},30000)
   const vis=()=>{hidden=document.hidden;if(hidden){flushRead();clearTimeout(listTimer)}else{refresh();devices()}}
   document.addEventListener('visibilitychange',vis);system.addEventListener('change',updateTheme)
   return ()=>{window.removeEventListener('pilot-navigate',navigate);alive=false;flushRead();clearTimeout(toastId);memory.active=active;clearTimeout(lookupTimer);clearInterval(t);clearTimeout(listTimer);document.removeEventListener('visibilitychange',vis);system.removeEventListener('change',updateTheme)}
 })
 function canOpen(id){
   if(tabs.includes(id))return true
   if($quick.phase && !id){notify('新会话正在创建，请稍候。');return false}
   if(tabs.length<MAX_CARDS-($quick.phase?1:0))return true
   dialog=''
   notify('最多同时显示 8 张会话卡片，请先关闭一个标签。后台任务会继续运行。')
   return false
 }
 function go(id){
   if(!id||!byId[id]||!canOpen(id))return
   if(closed.includes(id))closed=closed.filter(x=>x!==id)
   if(!tabs.includes(id))tabs=[...tabs,id]
   recent=[id,...recent.filter(x=>x!==id)].slice(0,60)
   active=id;drawer=false;jumpCard(id)
   readRow(id);dialog=''
   tick().then(()=>document.getElementById('tab-'+id)?.scrollIntoView({block:'nearest',inline:'nearest'}))
 }
 function home(group='',status=''){drawer=false;active='';filter=group;mode=status;limit=50;dialog='';if(scroller)scroller.scrollTop=0}
 async function openNew(id,group){
   if(!byId[id]) rows=[{id,title:'新对话',time:Date.now(),workspace:group},...rows]
   await tick()
   go(id)
   await invalidate()
 }
 async function start(){
   const group=target?.id, current=filter
   try{
     const result=await startFromBoard(quick,group,canOpen,call,draftFor)
     if(!result||!alive)return
     if(result.issue)notify(result.issue+' 已保留草稿，请核对后再发送。')
     if(!active&&!dialog&&current===filter)await openNew(result.id,group)
     else { if(!result.issue)notify('已在看板启动新会话');await invalidate() }
   }catch(e){if(alive)notify(e.message)}
 }
 async function submitNew(group){if(canOpen()) {await popup('new');submit(group)}}
 function closeTab(id){
   closed=[id,...closed.filter(x=>x!==id)].slice(0,30)
   tabs=tabs.filter(x=>x!==id)
   if(active===id){active=recent.find(x=>tabs.includes(x))||tabs.at(-1)||'';if(active){jumpCard(active);readRow(active)}}
 }
 function mark(){for(const r of history)visited[r.id]=r.time;saveRead()}
 function pin(id){pins=pins.includes(id)?pins.filter(x=>x!==id):[id,...pins];dialog=''}
 async function popup(kind,id=''){
   if(kind==='new'&&!canOpen())return
   if(kind!=='actions'&&kind!=='new')drawer=false
   dialog=kind;selected=id;index=0;text=kind==='rename'?byId[id]?.title||'':'';dialogError=''
   await tick();field?.focus();field?.select()
 }
 async function submit(group=''){
   if(pending)return
   if(dialog==='search'){go(found[index]?.id);return}
   if(dialog==='target'){
     $quick={...$quick,target:group,scope:filter}
     dialog=''
     await tick();composer?.focus()
     return
   }
   pending=true;dialogError=''
   try{
     if(dialog==='new'){
       if(!canOpen())return
       const res=await call('create',{group})
       await openNew(res.sessionId,group)
     }else if(dialog==='rename'){
       await call('rename',{id:selected,title:text.trim()});rows=rows.map(r=>r.id===selected?{...r,title:text.trim()}:r);dialog='';await invalidate()
     }else if(dialog==='workspace'){
       const {workspace}=await call('workspace',{name:text.trim()});await invalidate();if(!expanded.includes(workspace.workspaceId))toggle(workspace.workspaceId);home(workspace.workspaceId)
     }
   }catch(e){dialogError=e.message}finally{pending=false}
 }
 function panel(page){
   if(!['general','devices','panel','pairing','transfer','network','update','keys'].includes(page))return
   entry=page;drawer=false;dialog='settings'
   center?.navigate(page)
 }
 function openRunning(){
   if($quick.phase||!running.length)return
   const next=running.slice(0,MAX_CARDS).map(row=>row.id)
   const hidden=tabs.filter(id=>!next.includes(id))
   closed=[...new Set([...hidden,...closed.filter(id=>!next.includes(id))])].slice(0,30)
   recent=[...new Set([...next,...recent])].slice(0,60)
   tabs=next
   go(next[0])
   tick().then(()=>board?.arrange())
   if(running.length>MAX_CARDS)notify('已展开前 '+MAX_CARDS+' 个任务，其他任务继续运行。')
 }
 function arrange(){
   if(!openIds.length)return
   if(!active)go(openIds[0])
   tick().then(()=>board?.arrange())
 }
 function key(e){
   if(e.isComposing||e.keyCode===229||e.defaultPrevented||e.altKey)return
   if(e.repeat&&e.key!=='Tab'&&!['ArrowUp','ArrowDown'].includes(e.key))return
   if(e.key==='F11'){e.preventDefault();invoke('fullscreen').catch(e=>notify(e.message));return}
   if(dialog==='settings'){if(e.key==='Escape'){e.preventDefault();center?.dismiss()}return}
   if(dialog){
     if(e.key==='Escape'&&!pending)dialog=''
     if(dialog==='search'){
       if(e.key==='Enter'&&e.target===field){e.preventDefault();submit()}
       if(['ArrowDown','ArrowUp'].includes(e.key)){
         e.preventDefault();index=Math.max(0,Math.min(found.length-1,index+(e.key==='ArrowDown'?1:-1)))
         tick().then(()=>document.getElementById('result-'+index)?.scrollIntoView({block:'nearest'}))
       }
     }
     return
   }
   if(e.key==='Escape'){
     e.preventDefault()
     if(drawer)drawer=false
     else if(!board?.dismiss()&&active)closeTab(active)
     return
   }
   if(e.key==='F1'){e.preventDefault();panel('keys');return}
   if(e.key==='F2'&&active){e.preventDefault();popup('rename',active);return}
   if(!e.ctrlKey&&!e.metaKey)return
   const k=e.key.toLowerCase()
   if(k==='k')popup('search')
   else if(k==='t' && e.shiftKey){const id=closed.find(x=>byId[x]&&!tabs.includes(x));if(id)go(id)}
   else if(k==='t')popup('new')
   else if(k==='w'&&active)closeTab(active)
   else if(k==='a'&&e.shiftKey)arrange()
   else if(k==='s'&&e.shiftKey){
     if(active)window.dispatchEvent(new CustomEvent('pilot-capture',{detail:active}))
     else notify('请先打开一个会话，再截图。')
   }
   else if(k==='b'){if(narrow){if(collapsed)collapsed=false;drawer=!drawer}else collapsed=!collapsed}
   else if(k===',')panel('general')
   else if(k==='tab')go(openIds[(openIds.indexOf(active)+(e.shiftKey?-1:1)+openIds.length)%openIds.length])
   else if(/^[1-8]$/.test(k))go(tabs[Number(k)-1])
   else return
   e.preventDefault()
 }
 function move(id){
   if(!drag||drag===id)return
   const i=tabs.indexOf(id);const rest=tabs.filter(v=>v!==drag);rest.splice(i,0,drag);tabs=rest;drag=''
 }
</script>
<svelte:window on:keydown={key} on:pagehide={flushRead} bind:innerWidth={viewport}/>
<div class="shell" class:drawer class:mini={narrow&&!drawer} class:still={!light||hidden||!!dialog} class:fold={collapsed} class:multi={active&&openIds.length>1} class:dense={active&&openIds.length>=5}>
 <div class="sky" aria-hidden="true"><div></div></div>
 {#if !collapsed}
 {#if drawer}<button class="backdrop" aria-label="收起工作区" on:click={()=>drawer=false}></button>{/if}
 <aside class="rail">
   <div class="brand"><div class="brandmark"><img src="./icon.png" alt=""/></div>Pilot<button class="glyph push" title={drawer?"收起工作区列表":narrow?"展开工作区列表":"收起侧栏"} on:click={()=>narrow?drawer=!drawer:collapsed=true}><PanelLeftClose size={18}/></button></div>
   <div class="engines segment" aria-label="选择服务">
    <button class:chosen={engine==='codex'} aria-pressed={engine==='codex'} on:click={()=>switchEngine('codex')}>Codex</button>
    <button class:chosen={engine==='deepseek'} aria-pressed={engine==='deepseek'} title="DeepSeek Harness" on:click={()=>switchEngine('deepseek')}>DeepSeek</button>
   </div>
   <button title="搜索会话" class="searchbox" on:click={()=>popup('search')}><Search size={16}/>搜索会话 <kbd>Ctrl K</kbd></button>
   <nav>
    <button title="会话看板" class:on={!active&&!filter&&!mode} on:click={()=>home()}><LayoutGrid size={18}/>会话看板</button>
    <button class:on={!active&&mode==='waiting'} on:click={()=>home('','waiting')}><CircleHelp size={18}/>等你处理 <span>{catalog.waiting.length||''}</span></button>
    <button class:on={!active&&mode==='running'} on:click={()=>home('','running')}><AudioLines size={18}/>正在工作 <span>{catalog.running.length||''}</span></button>
   </nav>
   <div class="railscroll">
    {#if pins.some(id=>byId[id])}
     <h4>已固定</h4>
     {#each pins.filter(t=>byId[t]) as id}
      <button class="navrow" class:on={active===id} on:click={()=>go(id)}><Pin size={15}/><span>{byId[id].title}</span></button>
     {/each}
    {/if}
    {#if recents.length}
     <h4 class="recent-heading">
      <button class="recent-toggle" aria-expanded={recentOpen} aria-controls="recent-items" on:click={()=>recentOpen=!recentOpen}>
       <ChevronRight size={13}/>最近打开 <small>{recents.length}</small>
      </button>
     </h4>
     <div id="recent-items" hidden={!recentOpen}>
      {#if recentOpen}
       {#each recents as id (id)}
        {@const r=byId[id]}
        <button class="navrow recent-item" title={r.title} class:on={active===id} aria-current={active===id?'page':undefined}
          on:click={()=>go(id)} on:contextmenu|preventDefault={()=>popup('actions',id)}>
         {#if r.waiting||r.running||unread.has(id)}
          <i class="indicator" class:orange={r.waiting} class:green={!r.waiting&&unread.has(id)} title={r.waiting?'等你处理':r.running?'正在工作':'未读'}></i>
         {:else}<MessageCircle size={14}/>{/if}
         <span>{r.title}</span>
        </button>
       {/each}
      {/if}
     </div>
    {/if}
    <h4>工作区 <button class="glyph" title="添加工作区" on:click={()=>popup('workspace')}><FolderPlus size={16}/></button></h4>
    <WorkspaceTree {groups} byGroup={catalog.byGroup} {active} {filter} {unread} {pins} {go} {home} create={submitNew}
     actions={id=>popup('actions',id)} {expanded} {toggle}/>
   </div>
   <div class="foot" role="group" aria-label="常用工具">
     <button aria-label="设置" title="设置" on:click={()=>panel('general')}><Settings size={18}/></button>
     <button aria-label="文件互传" title="文件互传" on:click={()=>panel('transfer')}><ArrowLeftRight size={18}/></button>
     <button aria-label="手机连接" title={(engine==='deepseek'?'Codex 手机连接':'手机连接')+(phone?.devices?' · 已配对 '+phone.devices+' 台':'')} on:click={()=>panel('panel')}><Smartphone size={18}/></button>
   </div>
 </aside>
 {/if}
 <main>
  <header class="topbar">
   {#if collapsed}<button class="glyph" title="切换服务" on:click={()=>switchEngine(engine==='codex'?'deepseek':'codex')}>{engine==='codex'?'Codex':'DeepSeek'}</button><button class="glyph" title="展开侧栏" on:click={()=>collapsed=false}><PanelLeft size={18}/></button>{/if}
   <button class="home" class:current={!active} on:click={()=>home()} title="会话看板"><LayoutGrid size={16}/>{#if !tabs.length}看板{/if}</button>
   <button class="glyph" aria-label="一键整理" title="一键整理  Ctrl Shift A" disabled={!openIds.length} on:click={arrange}><PanelsTopLeft size={17}/></button>
   <div class="tabstrip" on:wheel={e=>{if(e.deltaY)e.currentTarget.scrollLeft+=e.deltaY}}>
    {#each openIds as id (id)}
    <div class="sessiontab" class:current={id===active} id={'tab-'+id} draggable="true" on:dragstart={()=>drag=id} on:dragend={()=>drag=''} on:dragover|preventDefault on:drop={()=>move(id)} role="group" aria-label="标签">
     <button title={byId[id].title} on:click={()=>go(id)} on:dblclick={()=>popup('rename',id)} on:contextmenu|preventDefault={()=>popup('actions',id)}>
      {#if byId[id].running||byId[id].waiting||unread.has(id)}<i class="indicator" class:orange={byId[id].waiting} class:green={unread.has(id)}></i>{/if}
      <span>{byId[id].title}</span></button>
     <button class="close" title="关闭标签，任务继续运行" on:click={()=>closeTab(id)}><X size={13}/></button>
    </div>
    {/each}
   </div>
   <button class="glyph" title="新建对话  Ctrl T" on:click={()=>popup('new')}><Plus size={19}/></button>
   <div class="push"></div>
   {#if active}
    <button class="glyph" title="会话操作" on:click={()=>popup('actions',active)}><Ellipsis size={19}/></button>
   {/if}
   <button class="glyph" title="搜索会话  Ctrl K" on:click={()=>popup('search')}><Search size={18}/></button>
  </header>
  {#if problem}<button class="errorbar" on:click={()=>refresh(true)}>{problem}　重试</button>{/if}
  {#if active&&byId[active]}
   <Board bind:this={board} ids={openIds} {engine} {byId} {groupMap} {active} {refresh} {notify} focus={focusCard} {closeTab}/>
  {:else}
   <div class="scroll" bind:this={scroller}>
    <div class="board">
     <div class="heading">
      <h1>{groupMap[filter]||labels[mode||'all']}</h1>
      <button class="glyph" title="刷新" on:click={()=>refresh(true)}><RefreshCw class={refreshing?'spin':''} size={16}/></button>
      <div class="push"></div>
      <div class="segment"><button title="卡片视图" class:chosen={!compact} on:click={()=>compact=false}><LayoutGrid size={16}/></button><button title="紧凑列表" class:chosen={compact} on:click={()=>compact=true}><List size={17}/></button></div>
     </div>
     {#if !ready}
       <div class="empty"><RefreshCw class={problem?'':'spin'} size={25}/><strong>{problem?'服务暂不可用':'正在连接本机 '+(engine==='codex'?'Codex':'DeepSeek Harness')}</strong>
       {#if problem}<button class="primary" on:click={()=>refresh(true)}>重新连接</button>{/if}</div>
     {:else}
       {#if !mode}
        <BoardComposer bind:this={composer} draft={quick} workspace={target} {engine} choose={()=>popup('target')} {start}/>
       {/if}
       {#each [{key:'waiting',title:'等你处理',items:wait},{key:'running',title:'正在工作',items:running}] as block}
        {#if (!mode||mode===block.key)&&block.items.length}
         {#if !mode || block.key==='running'}
          <h2 class:running-tools={mode==='running'}>
           {#if !mode}{block.title}<small>{block.items.length}</small>{/if}
           {#if block.key==='running'}
            <button class="push expand-running" disabled={!!$quick.phase} title={'展开当前列表的 '+Math.min(MAX_CARDS,block.items.length)+' 张会话卡片，其他任务继续运行'} on:click={openRunning}>
             <PanelsTopLeft size={15}/>一键展开
            </button>
           {/if}
          </h2>
         {/if}
         <div class="tasks" class:compact>
          {#each block.items as row (row.id)}
           {@const info=taskInfo(row)}
           {@const status=row.waiting?'等待你的回复':row.status||'运行中'}
           <button class="task" class:asking={row.waiting} on:click={()=>go(row.id)} on:contextmenu|preventDefault={()=>popup('actions',row.id)}>
            <span class="rim" aria-hidden="true"></span><div class="tileicon">{#if row.waiting}<CircleHelp size={23}/>{:else}<div class="wave">{#each [7,15,22,11,17,8] as h,i}<b style={'height:'+h+'px;animation-delay:-'+i*.16+'s'}></b>{/each}</div>{/if}</div>
            <div class="taskbody">
             <div class="tasksummary">
              <strong title={row.title}>{row.title}</strong>
              {#if info.since}<ChatTimer since={info.since}/>{/if}
             </div>
             <ChatSource assistant={engine==='deepseek'?'DeepSeek':'Codex'} origin={info.origin} group={groupMap[row.workspace]||'默认工作区'}/>
             <span class="taskstate" title={status}>{status}</span>
            </div>
            <div class="jump">{#if row.waiting}<ArrowRight size={17}/>{:else}<ChevronRight size={18}/>{/if}</div>
           </button>
          {/each}
         </div>
        {/if}
       {/each}
       {#if !mode&&history.length}
        <h2>最近会话<small>{history.length}</small>
         {#if history.some(r=>unread.has(r.id))}<button class="push link" on:click={mark}><CheckCheck size={15}/>全部已读</button>{/if}
        </h2>
        <div class="history" class:compact>
         {#each history.slice(0,limit) as row (row.id)}
          <div class="entry">
           <button class="rowopen" on:click={()=>go(row.id)} on:contextmenu|preventDefault={()=>popup('actions',row.id)}>
            <div class="board-glyph" class:fresh={unread.has(row.id)}><MessageCircle size={17}/></div>
            <strong>{row.title}</strong><span>{groupMap[row.workspace]||'默认工作区'}</span>
            <time>{human(row.time,clock)}</time></button>
           <button class="glyph" title="会话操作" on:click={()=>popup('actions',row.id)}><Ellipsis size={17}/></button>
          </div>
         {/each}
         {#if limit<history.length}<button class="load" on:click={()=>limit+=50}>再显示 50 条</button>{/if}
        </div>
       {/if}
       {#if !groupRows.length||mode==='waiting'&&!wait.length||mode==='running'&&!running.length}
        <div class="empty"><Inbox size={35}/><strong>{mode?'暂无'+labels[mode]+'的任务':'这里还没有会话'}</strong><button class="link" on:click={()=>mode?home():composer?.focus()}>{mode?'回到看板':'开始新对话'}</button></div>
       {/if}
     {/if}
    </div>
   </div>
  {/if}
 </main>
 {#if toast}<div role="status" class="toast">{toast}</div>{/if}
 {#if dialog==='settings'}
  <ControlCenter bind:this={center} {entry} bind:theme bind:light bind:compact {engine} {notify} onclose={()=>{dialog='';devices()}}/>
 {:else if dialog}
  <div class="shade" role="presentation" on:mousedown={e=>{if(e.target===e.currentTarget&&!pending)dialog=''}}>
   <section class="modal" role="dialog" aria-modal="true">
    <div class="modaltop"><strong>{{new:'选择工作区',target:'选择会话工作区',workspace:'添加工作区',settings:'设置',rename:'重命名',actions:'会话操作',search:'搜索会话'}[dialog]}</strong><button class="glyph push" title="关闭" disabled={pending} on:click={()=>dialog=''}><X size={17}/></button></div>
    {#if dialog==='search'}
     <div class="inputline"><Search size={19}/><input bind:this={field} bind:value={text} placeholder="搜索标题、工作区或已缓存的消息"/></div>
     <div class="results">
      {#each found as r,i (r.id)}
       <button id={'result-'+i} class:on={index===i} on:click={()=>go(r.id)}><MessageCircle size={16}/><span>{r.title}</span><small>{groupMap[r.workspace]||'默认工作区'}</small></button>
      {:else}<p>没有找到可用会话</p>{/each}
     </div>
    {:else if dialog==='new'||dialog==='target'}
     <div class="results">{#each groups as g}
       <button disabled={pending} on:click={()=>submit(g.id)}><Folder size={18}/><span>{g.name}</span>{#if dialog==='target'&&g.id===target?.id}<Check size={16}/>{:else}<ChevronRight size={16}/>{/if}</button>
      {/each}
      <button disabled={pending} class="link" on:click={()=>popup('workspace')}><FolderPlus size={18}/>添加工作区</button>
     </div>
    {:else if dialog==='workspace'||dialog==='rename'}
     <form on:submit|preventDefault={()=>submit()}>
      <input class="inputline" bind:this={field} bind:value={text} required maxlength="120" placeholder={dialog==='workspace'?'输入新工作区名称':'会话名称'}/>
      {#if dialog==='workspace'}<p>会在文档的 Pilot Workspaces 目录下创建工作区，已有旧目录时沿用原位置。</p>{/if}
      <button class="primary push" disabled={!text.trim()||pending}>{dialog==='workspace'?'创建工作区':'保存'}</button>
     </form>
    {:else if dialog==='actions'}
     <div class="results">
      <button on:click={()=>go(selected)}><MessageCircle size={17}/>打开会话</button>
      <button on:click={()=>pin(selected)}><Pin size={17}/>{pins.includes(selected)?'取消固定':'固定到侧栏'}</button>
      <button on:click={()=>popup('rename',selected)}><PenLine size={17}/>重命名</button>
      {#if tabs.includes(selected)}<button on:click={()=>{closeTab(selected);dialog=''}}><X size={17}/>关闭标签</button>{/if}
     </div>
    {/if}
    {#if dialogError}<p class="warn">{dialogError}</p>{/if}
   </section>
  </div>
 {/if}
</div>
