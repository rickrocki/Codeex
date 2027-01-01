<script>
  import { tick } from 'svelte'
  import { ChevronRight, ListChecks } from 'lucide-svelte'
  export let items
  export let toggle
  let open = false
  $: last=items.find(step=>step.state==='running') || items.at(-1)
  $: failed=last.state==='error'
  async function expand() {
    open=!open
    await tick()
    toggle()
  }
</script>

<div class="pilot-operations">
  <button type="button" aria-expanded={open} onclick={expand}>
    <ListChecks size={14}/>
    <span>操作记录</span>
    <span class="preview" class:failed title={last.text}>{last.text}</span>
    <ChevronRight size={13}/>
  </button>
  {#if open}
    <ol>
      {#each items as item}
        <li data-state={item.state}>
          <span>{item.text}</span>
          {#if item.state==='error' && !item.text.includes('失败')}<small>失败</small>
          {:else if item.state==='done'}<small>完成</small>
          {:else if item.state==='running'}<small>进行中</small>
          {:else if item.state==='stopped' && !/已停止|未获批准/.test(item.text)}<small>已停止</small>{/if}
        </li>
      {/each}
    </ol>
  {/if}
</div>

<style>
  .pilot-operations{font-size:12px;color:var(--muted);margin:0 0 15px;min-width:0;max-width:100%;align-self:flex-start}
  button{display:flex;align-items:center;gap:6px;font-size:inherit;padding:5px 8px;min-width:0;max-width:100%;color:inherit;background:var(--glass);border:1px solid var(--edge);border-radius:11px;cursor:pointer;white-space:nowrap}
  button:hover,button:focus-visible{background:var(--tint);color:var(--accent)}
  button :global(svg){flex:none}
  button :global(svg:first-child){color:var(--accent)}
  button[aria-expanded=true] :global(svg:last-child){transform:rotate(90deg)}
  .preview{overflow:hidden;text-overflow:ellipsis;max-width:32em;min-width:0}
  ol{padding:1px 0 0 14px;list-style:none;user-select:text;margin:5px 0 0 9px;border-left:1px solid var(--edge)}
  li{position:relative;display:flex;align-items:baseline;gap:8px;line-height:1.55;padding:3px 0;overflow-wrap:anywhere}
  li::before{position:absolute;top:.82em;left:-17px;content:'';width:5px;height:5px;border-radius:50%;background:currentColor}
  li[data-state=running]{color:var(--accent)}
  li[data-state=error],.failed{color:var(--danger)}
  small{font-size:11px;white-space:nowrap}
  @container pilot-chat (max-width:370px) or (max-height:440px){
    .pilot-operations{font-size:11px;margin-bottom:10px}
    button{gap:4px;padding:3px 6px}
  }
</style>
