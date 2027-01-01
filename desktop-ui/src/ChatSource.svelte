<script>
  import { getContext } from 'svelte'
  import { readable } from 'svelte/store'
  import { Folder, Monitor, Smartphone, SquareTerminal } from 'lucide-svelte'
  import { sourceLabel } from './chat-runtime'
  export let assistant
  export let origin
  export let group
  const computer=getContext('pilot-computer') || readable('')
  $: label=sourceLabel(assistant,origin)
  $: description=[label,group,$computer && '运行电脑 · '+$computer].filter(Boolean).join('  /  ')
</script>

<div class="pilot-source" title={description} aria-label={description}>
  <span class="source-kind">
    {#if origin==='phone'}<Smartphone size={12}/>
    {:else if origin==='desktop'}<Monitor size={12}/>
    {:else if origin==='codex'}<SquareTerminal size={12}/>{/if}
    <span>{label}</span>
  </span>
  {#if group}<span class="source-group"><Folder size={12}/><span>{group}</span></span>{/if}
  {#if $computer}<span class="source-host">· {$computer}</span>{/if}
</div>

<style>
  .pilot-source{flex:1;min-width:0;display:flex;align-items:center;gap:8px;container:source / inline-size;font-size:11.5px;line-height:1.35;color:var(--muted);white-space:nowrap}
  .source-kind,.source-group{display:flex;align-items:center;gap:4px;min-width:0}
  .source-kind{flex:none;max-width:100%;font-weight:550}
  .source-kind :global(svg){color:var(--accent)}
  .source-host{max-width:36%}
  span{overflow:hidden;text-overflow:ellipsis}
  @container source (max-width:205px){.source-host{display:none}.source-group :global(svg){display:none}}
  @container source (max-width:135px){.source-group{display:none}}
  @container pilot-chat (max-width:370px) or (max-height:520px){
    .pilot-source{font-size:10.5px;gap:6px;line-height:1.25}
  }
</style>
