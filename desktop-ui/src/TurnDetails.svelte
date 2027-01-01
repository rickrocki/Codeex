<script>
  import {tick} from 'svelte'
  import {ChevronRight} from 'lucide-svelte'
  import ChatMessage from './ChatMessage.svelte'
  export let entries, id, assistant, notify, toggle
  let open=false
  async function flip(){
    open=!open
    await tick()
    toggle()
  }
</script>

<div class="turn-details">
  <button type="button" aria-expanded={open} onclick={flip}>
    <ChevronRight size={13}/>{open?'收起过程':'查看过程'}
  </button>
  {#if open}
    <div class="steps">
      {#each entries as item (item.seq)}
        {#if item.message}<ChatMessage {id} message={item.message} {assistant} {notify}/>{/if}
        {#each item.items||[] as step}
          <div class="step" class:failed={step.state==='error'}>{step.text}</div>
        {/each}
      {/each}
    </div>
  {/if}
</div>

<style>
  .turn-details{margin:0 0 6px}
  button{font-size:12px;font-weight:500;gap:3px;color:var(--muted);padding:3px 7px 3px 3px}
  button:hover{background:var(--hover);color:var(--accent)}
  button[aria-expanded=true] :global(svg){transform:rotate(90deg)}
  .steps{border-left:2px solid var(--line);padding-left:12px;margin:6px 0 14px 8px}
  .step{font-size:12px;color:var(--muted);margin:4px 0 10px;overflow-wrap:anywhere;user-select:text}
  .failed{color:var(--danger)}
</style>
