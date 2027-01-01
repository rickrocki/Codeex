<script>
 import {ChevronRight, Folder, FolderOpen, LayoutGrid, Plus, MessageCircle, Pin} from 'lucide-svelte'
 export let groups,byGroup,active,filter,unread,pins,go,home,create,actions,expanded,toggle
 let limits={}
 const pageSize=12
 function more(id){limits={...limits,[id]:(limits[id]||pageSize)+pageSize}}
 function arrows(event,id,open) {
   if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return
   event.preventDefault()
   if(open!==(event.key==='ArrowRight'))toggle(id)
 }
</script>

{#each groups as g (g.id)}
 {@const items=byGroup.get(g.id)||[]}
 {@const open=expanded.includes(g.id)}
 {@const limit=limits[g.id]||pageSize}
 <div class="workspace" class:open>
  <div class="folderline" class:on={!active&&filter===g.id}>
   <button class="foldertoggle" title={g.path||g.name} aria-label={g.name} aria-expanded={open}
    on:keydown={e=>arrows(e,g.id,open)} on:click={()=>toggle(g.id)}>
    <ChevronRight size={13}/>{#if open}<FolderOpen size={16}/>{:else}<Folder size={16}/>{/if}
    <span>{g.name}</span>
   </button>
   <button class="folderboard" title={'查看工作区看板 · '+g.name} on:click={()=>home(g.id)}><small>{items.length}</small><LayoutGrid size={14}/></button>
   <button class="createhere" title={'在 '+g.name+' 新建对话'} on:click={()=>create(g.id)}><Plus size={15}/></button>
  </div>
  {#if open}
   <div class="children">
    {#each items.slice(0,limit) as r (r.id)}
     <button class="navrow child" title={r.title} class:on={active===r.id} aria-current={active===r.id?'page':undefined}
       on:click={()=>go(r.id)} on:contextmenu|preventDefault={()=>actions(r.id)}>
       {#if r.waiting||r.running||unread.has(r.id)}
        <i class="indicator" class:orange={r.waiting} class:green={!r.waiting&&unread.has(r.id)} title={r.waiting?'等你处理':r.running?'正在工作':'未读'}></i>
       {:else if pins.includes(r.id)}<Pin size={13}/>
       {:else}<MessageCircle size={13}/>{/if}
       <span>{r.title}</span>
     </button>
    {:else}
     <button class="emptygroup" on:click={()=>create(g.id)}>暂无会话，点击新建</button>
    {/each}
    {#if items.length>limit}<button class="more" on:click={()=>more(g.id)}>显示更多 · 剩余 {items.length-limit} 条</button>{/if}
   </div>
  {/if}
 </div>
{/each}
<style>
 .folderline{display:flex;align-items:center;border-radius:9px;margin:2px 0}
 .folderline:hover{background:var(--hover)}
 .folderline button{color:var(--muted);height:30px;flex:none;width:25px}
 .folderline .foldertoggle{min-width:0;flex:1;justify-content:start;height:33px;gap:6px;width:auto;padding-left:3px;color:var(--ink);font-size:13px}
 .foldertoggle :global(svg){color:var(--muted)}
 .foldertoggle :global(svg:first-child){transition:transform .15s}
 .open .foldertoggle :global(svg:first-child){transform:rotate(90deg)}
 .open .foldertoggle :global(svg:nth-child(2)){color:var(--accent)}
 .foldertoggle span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
 .folderboard small{font-variant-numeric:tabular-nums}
 .folderboard :global(svg),.folderboard:is(:hover,:focus-visible) small{display:none}
 .folderboard:is(:hover,:focus-visible) :global(svg){display:block}
 .children{margin:0 0 4px 10px;padding-left:6px;border-left:1px solid var(--line)}
 .children .child{gap:7px;height:30px;padding:0 7px;display:flex}
 .child i{margin:0 3px}
 .emptygroup,.more{font-size:12px;justify-content:start;color:var(--accent);height:30px;padding:0 8px;margin-left:18px}
</style>