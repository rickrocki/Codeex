<script>
  import { onMount, tick } from 'svelte'
  import { Check, X } from 'lucide-svelte'
  export let section
  export let modes
  export let models
  export let model
  export let levels
  export let effort
  import { reasoningLabel } from './reasoning.js'
  export let permission
  export let readOnly
  export let error
  export let busy
  export let select
  export let retry
  export let canGrant
  export let canModel
  let pane, list
  $: names = { ...(canModel ? {model:'模型'} : {}), ...(canModel && levels.length ? {effort:'推理强度'} : {}), ...(canGrant ? {permission:'权限'} : {}) }
  $: if (section==='effort' && !levels.length) section='model'
  const description = {
    'read-only':'仅查看文件，不修改工作区',
    'workspace-write':'可修改工作区，越界操作需确认',
    'danger-full-access':'可执行命令并修改工作区外的文件'
  }
  $: selected = ({model,effort,permission})[section]
  $: choices = section==='model' ? models : section==='permission' ?
    Object.entries(modes).map(([id,name])=>({id,name,description:description[id]})) :
    [{id:'',name:'默认'}, ...levels.filter(x=>x.id).map(x=>({id:x.id,name:reasoningLabel(x.id,x.name)}))]
  $: if (section) revealSelection(section)
  async function revealSelection(tab){
    await tick()
    if (!list || section!==tab) return
    list.scrollTop = 0
    const active = list.querySelector('[aria-pressed=true]')
    if (active) list.scrollTop = Math.max(0,active.offsetTop-(list.clientHeight-active.offsetHeight)/2)
  }
  function close(){section=''}
  onMount(()=>{
    const outside = e=>{
      if (pane?.contains(e.target)) return
      const trigger = e.target?.closest?.('.pilot-chat-model,.pilot-chat-perm')
      if (!trigger || !pane?.parentElement?.contains(trigger)) close()
    }
    const keyboard = e=>{
      if (e.key==='Escape' && !e.isComposing && !e.defaultPrevented) {e.preventDefault();e.stopPropagation();close();return}
      if (!['ArrowDown','ArrowUp'].includes(e.key) || e.ctrlKey || e.altKey || e.metaKey) return
      const items = Array.from(list?.querySelectorAll('button:enabled') || [])
      if (!items.length) return
      e.preventDefault()
      const index = items.indexOf(document.activeElement)
      items[(index===-1?(e.key==='ArrowDown'?0:items.length-1):(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length)].focus()
    }
    document.addEventListener('pointerdown',outside,true)
    document.addEventListener('focusin',outside,true)
    document.addEventListener('keydown',keyboard,true)
    return ()=>{
      document.removeEventListener('pointerdown',outside,true)
      document.removeEventListener('focusin',outside,true)
      document.removeEventListener('keydown',keyboard,true)
    }
  })
</script>
<div class="pilot-choice-sheet" bind:this={pane} role="dialog" aria-label="会话设置">
  <div class="pilot-choice-head">
    <div class="pilot-choice-tabs">
      {#each Object.entries(names) as [key,name]}
        <button aria-pressed={section===key} onclick={()=>section=key}>{name}</button>
      {/each}
    </div>
    <button aria-label="关闭会话设置" onclick={close}><X size={14}/></button>
  </div>
  <div bind:this={list} class="pilot-choice-list">
    {#if error}<button class="pilot-choice-retry" onclick={retry}>读取设置失败，点此重试</button>
    {:else if !choices.length}<div class="pilot-choice-hint">当前没有可用选项</div>
    {:else}
      {#each choices as item (item.id)}
        <button class="pilot-choice-item" aria-pressed={item.id===selected} disabled={busy || section==='permission' && (!permission || readOnly && item.id!==permission)}
          title={item.description || item.name}
          onclick={()=>{if(item.id!==selected) select(section,item.id);close()}}>
          <span>{item.name || item.id}{#if section==='permission'}<small>{item.description}</small>{/if}</span>
          {#if item.id===selected}<Check size={16} strokeWidth={2.5}/>{/if}
        </button>
      {/each}
    {/if}
  </div>
  <div class="pilot-choice-hint">{section==='permission' && readOnly ? '此会话的工作目录仅支持只读' : '更改从下一轮任务开始生效'}</div>
</div>
<style>
  .pilot-choice-sheet{position:absolute;bottom:49px;left:0;box-sizing:border-box;width:min(328px,100%);max-height:min(420px,100cqh - 106px);z-index:12;display:flex;flex-direction:column;gap:7px;padding:10px;background:color-mix(in srgb,var(--sheet) 82%,var(--bg));border:1px solid var(--edge);backdrop-filter:saturate(160%) blur(36px);border-radius:20px;box-shadow:0 10px 36px #111c3b24,0 1px 6px #101a3312;font-size:13px;line-height:1.4;color:var(--ink)}
  button{display:flex;align-items:center;justify-content:center;gap:5px;font:inherit;background:transparent;border:0;border-radius:9px;min-height:28px;color:inherit;cursor:pointer;padding:4px 7px}
  button:enabled:hover{background:var(--hover,var(--tint))}
  button:disabled{cursor:default;opacity:.52}
  .pilot-choice-head,.pilot-choice-tabs{display:flex;align-items:center;gap:5px}
  .pilot-choice-tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:2px;padding:3px;flex:1;min-width:0;border-radius:12px;background:var(--line);color:var(--muted);font-size:12px}
  .pilot-choice-tabs button{min-height:26px;white-space:nowrap;padding:3px}
  .pilot-choice-tabs button[aria-pressed=true]{background:var(--bg);color:var(--ink);box-shadow:0 1px 4px #0002;font-weight:600}
  .pilot-choice-list{position:relative;min-height:0;overflow:auto;overscroll-behavior:contain}
  .pilot-choice-item{justify-content:space-between;width:100%;text-align:left;padding:8px 11px;min-height:35px;white-space:normal;overflow-wrap:anywhere;letter-spacing:.1px}
  .pilot-choice-item :global(svg){flex-shrink:0}
  .pilot-choice-item small{display:block;font-size:11px;margin-top:2px;color:var(--muted)}
  .pilot-choice-item[aria-pressed=true]{color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent);font-weight:550}
  .pilot-choice-hint{padding:2px 10px;font-size:11px;color:var(--muted)}
  .pilot-choice-retry{color:var(--danger)}
  @container pilot-chat (max-height:460px){
    .pilot-choice-sheet{bottom:42px;max-height:calc(100cqh - 90px);padding:8px;gap:5px;border-radius:16px}
    .pilot-choice-item{padding:5px 8px;min-height:30px}
  }
</style>
