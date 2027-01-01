<script>
 import {onMount} from 'svelte'
 import {ArrowDownToLine,ArrowUpFromLine,CloudUpload,Download,Smartphone,Trash2,X,RefreshCw,ChevronDown,Check} from 'lucide-svelte'
 import {call} from './api'
 export let devices
 let target='',state={items:[]},over=false,choosing=false,requesting=false,reading=false,error='',grab,active=true,seq=0
 $: allowed=devices.filter(d=>d.tier==='full')
 $: if(!allowed.some(d=>d.id===target))target=allowed[0]?.id||''
 $: locked=requesting||state.busy
 const bytes=n=>n<1024?n+' B':n<1048576?Math.ceil(n/1024)+' KB':(n/1048576).toFixed(1)+' MB'
 async function run(action,id,files){
   const read=action==='list'
   if(read?(reading||requesting):(requesting||state.busy&&action!=='cancel'))return
   if(read)reading=true
   else{requesting=true;error=''}
   const token=++seq
   try{
     const next=await call('transfer',{action,deviceId:target,id},files)
     if(active&&next&&seq===token)state=next
   }catch(e){if(active&&token===seq)error=e.message}
   finally{if(read)reading=false;else requesting=false}
 }
 function drop(e){
   over=false
   if(locked||!target)return
   const files=Array.from(e.dataTransfer.files)
   if(files.length)run('drop',undefined,files)
 }
 function drag(e){
   if(!grab||!(e.buttons&1)){grab=null;return}
   if(Math.hypot(e.clientX-grab.x,e.clientY-grab.y)<6)return
   const {id}=grab;grab=null
   run('drag',id)
 }
 onMount(()=>{
   let timer
   async function poll(){
     if(!document.hidden)await run('list')
     if(active)timer=setTimeout(poll,state.busy?500:2600)
   }
   poll()
   return ()=>{active=false;clearTimeout(timer)}
 })
</script>
<svelte:window on:mousemove={drag} on:mouseup={()=>grab=null} on:blur={()=>grab=null}/>
<div class="file-shelf" role="presentation" on:dragover|preventDefault={()=>over=!!target&&!locked} on:dragleave={e=>{if(!e.currentTarget.contains(e.relatedTarget))over=false}} on:drop|preventDefault={drop}>
 {#if allowed.length}
  <div class="shelf-target">
   <Smartphone size={17}/>发送到
   <button class="hub-btn push" disabled={locked} on:click={()=>choosing=!choosing} aria-expanded={choosing}>{allowed.find(d=>d.id===target)?.name}<ChevronDown size={14}/></button>
   {#if choosing}
    <div class="hub-pop">{#each allowed as d}<button on:click={()=>{target=d.id;choosing=false}}>{d.name}{#if target===d.id}<Check size={15}/>{/if}</button>{/each}</div>
   {/if}
  </div>
 {/if}
 <button class="shelf-drop" class:over disabled={!target||locked} on:click={()=>run('send')}>
  <CloudUpload size={27}/><strong>{!target?'暂无可接收文件的手机':over?'松开发送到手机':'拖入文件，或点击选择'}</strong>
  <small>{target?'支持多选 · 单个文件不超过 128 MB':'请先配对手机并授予完全权限'}</small>
 </button>
 {#if state.busy}
  <div class="shelf-meter"><progress max="100" value={state.progress}></progress>{state.progress}%<button class="glyph" title="取消传输" on:click={()=>run('cancel')}><X size={16}/></button></div>
 {/if}
 {#if error||state.message}<p role="status" class:hub-error={!!error}>{error||state.message}</p>{/if}
 <div class="shelf-section"><h3>收发记录</h3><small>暂存 24 小时</small><button class="glyph push" title="刷新收发记录" on:click={()=>{error='';run('list')}}><RefreshCw size={14}/></button></div>
 <div class="hub-group shelf-rows">
  {#each state.items||[] as item (item.id)}
   {@const incoming=item.direction==='toDesktop'}
   <div>
    <span class="shelf-grip" class:receive={incoming} role="group" title={incoming?'拖到桌面或文件夹保存':item.name}
     on:mousedown={e=>{if(incoming&&!locked&&e.button===0){e.preventDefault();grab={x:e.clientX,y:e.clientY,id:item.id}}}}>
     <i>{#if incoming}<ArrowDownToLine size={17}/>{:else}<ArrowUpFromLine size={17}/>{/if}</i>
     <span><strong>{item.name}</strong><small>{incoming?'来自':'发给'} {devices.find(d=>d.id===item.deviceId)?.name||'手机'} · {bytes(item.size)} · {item.savedAt?'已保存':incoming?'可拖出':'待领取'}</small></span>
    </span>
    {#if incoming}<button class="glyph" title="另存为" disabled={locked} on:click={()=>run('save',item.id)}><Download size={16}/></button>{/if}
    <button class="glyph" title="移除暂存文件" disabled={locked} on:click={()=>run('remove',item.id)}><Trash2 size={15}/></button>
   </div>
  {:else}<div><small>手机发来的文件会显示在这里，可直接拖到桌面。</small></div>{/each}
 </div>
</div>
