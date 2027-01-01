<script module>
  import { readable } from 'svelte/store'
  import { watchClock, elapsed } from './chat-runtime'
  const clock=readable(0,set=>watchClock(set))
</script>

<script>
  import { Timer } from 'lucide-svelte'
  export let since
  $: value=elapsed(since,$clock)
  $: started=new Date(since).toLocaleString('zh-CN',{hour12:false})
</script>

{#if value}
  <time class="pilot-elapsed" title={'开始于 '+started} aria-label={'已运行 '+value}>
    <Timer size={12}/>{value}
  </time>
{/if}

<style>
  .pilot-elapsed{display:inline-flex;align-items:center;flex:none;gap:4px;white-space:nowrap;font-size:11.5px;font-weight:600;line-height:1.35;font-variant-numeric:tabular-nums;color:var(--accent);padding:2px 7px;border-radius:12px;background:color-mix(in srgb,var(--tint) 72%,var(--glass));box-shadow:inset 0 0 0 .65px var(--edge)}
  :global(.task.asking) .pilot-elapsed{color:var(--orange);background:color-mix(in srgb,var(--orange) 9%,var(--sheet))}
  @container pilot-chat (max-width:370px) or (max-height:520px){
    .pilot-elapsed{font-size:10.5px;line-height:1.18;padding:1px 5px;gap:3px}
  }
  @container pilot-chat (max-width:250px){.pilot-elapsed :global(svg){display:none}}
</style>
