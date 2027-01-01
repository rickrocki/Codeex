<script>
  import {ArrowUp, ChevronDown, Folder, LoaderCircle} from 'lucide-svelte'
  export let draft, workspace, engine, choose, start
  let input
  export function focus() { input?.focus() }
  function enter(event) {
    if (event.key!=='Enter' || event.shiftKey || event.isComposing || event.keyCode===229) return
    event.preventDefault()
    if (!event.repeat) start()
  }
</script>

<form aria-label="在看板新建会话" aria-busy={!!$draft.phase} on:submit|preventDefault={start}>
  <textarea bind:this={input} bind:value={$draft.text} aria-label="新会话消息" rows="1"
    readonly={!!$draft.phase} on:keydown={enter} placeholder={'向 '+(engine==='deepseek'?'DeepSeek':'Codex')+' 发送消息，开始新会话…'}></textarea>
  <div class="tools">
    <button type="button" class="workspace" aria-label="选择会话工作区" aria-haspopup="dialog" title={workspace?.path || workspace?.name}
      disabled={!!$draft.phase} on:click={choose}>
      <Folder size={15}/><span>{workspace?.name || '选择工作区'}</span><ChevronDown size={13}/>
    </button>
    <small class="push">{$draft.phase || 'Shift + Enter 换行'}</small>
    <button class="post" aria-label="发送并新建会话" title="发送并新建会话  Enter" disabled={!workspace || !!$draft.phase || !$draft.text.trim()}>
      {#if $draft.phase}<LoaderCircle class="spin" size={17}/>{:else}<ArrowUp size={18}/>{/if}
    </button>
  </div>
</form>

<style>
  form{position:relative;background:color-mix(in srgb,var(--glass) 46%,var(--sheet));border:1px solid var(--edge);border-radius:20px;box-shadow:var(--shade);backdrop-filter:blur(21px) saturate(135%);padding:13px 13px 10px;margin:-6px 0 20px;transition:box-shadow .18s}
  form:focus-within{box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 28%,transparent),0 6px 18px #537ddd18}
  textarea{display:block;field-sizing:content;resize:none;outline:none;width:100%;min-height:25px;max-height:min(25vh,154px);font-size:15px;line-height:1.5;padding:0 4px;border:0;background:none;user-select:text}
  textarea::placeholder,small,.workspace{color:var(--muted)}
  .tools{display:flex;align-items:center;gap:12px;margin-top:9px}
  .workspace{min-width:0;max-width:65%;height:29px;gap:6px;background:var(--hover);padding:0 9px;font-size:12px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--line)}
  .workspace span{min-width:0;overflow:hidden;text-overflow:ellipsis}
  .workspace:hover{background:var(--sheet);color:var(--ink)}
  .workspace :global(svg:first-child){color:var(--accent)}
  small{white-space:nowrap;font-size:11.5px}
  .post{flex:none;width:31px;height:31px;border-radius:50%;color:#fff;background:linear-gradient(#308ef8,#096de4);box-shadow:0 2px 5px #0060bb24,inset 0 1px #ffffff52}
  .post:not(:disabled):hover{filter:brightness(1.09)}
  @container (max-width:430px){small{display:none}.post{margin-left:auto}.workspace{max-width:calc(100% - 44px)}}
</style>
