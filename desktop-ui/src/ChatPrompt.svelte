<script>
  import { ChevronDown, Check, ArrowRight, ArrowLeft, MessageCircleQuestion, ShieldCheck } from 'lucide-svelte'
  import { toggleOption, questionAnswer } from './chat-runtime'
  export let card
  export let count
  export let draft
  export let command
  export let close
  export let ready
  export let assistant

  // Both the page and the unfinished answers belong to this request. A card
  // can be collapsed, unmounted, or temporarily displaced by an approval.
  const rpcId = card.rpcId
  $: questions=card.questions || []
  $: saved=$draft.answers[rpcId] || {}
  $: index=Math.min(saved.index || 0,Math.max(0,questions.length-1))
  $: question=questions[index]
  $: choice=saved.choices?.[index]
  $: complete=!!(choice?.selected?.length || choice?.custom?.trim())
  $: last=index===questions.length-1
  $: busy=!!$draft.busy || !ready
  $: heading=card.approvalId ? '请求权限' : '请你确认'

  function change(value) {
    $draft.answers[rpcId]={index,choices:{...saved.choices,[index]:value}}
  }
  function show(next) {
    $draft.answers[rpcId]={...saved,index:next}
  }
  function advance() {
    if (busy || !complete) return
    if (!last) return show(index+1)
    const answers=questions.map((q,i)=>questionAnswer(q,saved.choices?.[i]))
    const missing=answers.findIndex(a=>!a.selected.length && !a.custom?.trim())
    if (missing>=0) return show(missing)
    command('answer',{rpcId,answers})
  }
</script>

<div class="pilot-prompt-wrap">
  <div class="pilot-prompt" role="dialog" aria-label={assistant+' · '+heading}>
    <div class="prompt-head">
      {#if card.approvalId}<ShieldCheck size={16}/>{:else}<MessageCircleQuestion size={16}/>{/if}
      <strong><span>{assistant} · </span>{heading}</strong>
      {#if count>1}<small>{count} 项待处理</small>{/if}
      <button title="暂时收起 · Esc" aria-label="收起待处理问题" onclick={close}><ChevronDown size={17}/></button>
    </div>

    {#key index}
      <div class="prompt-body">
        {#if card.approvalId}
          <h3>{card.reason || '需要你确认本次操作'}</h3>
          {#if card.command || card.fact}<pre>{card.command || card.fact}</pre>{/if}
        {:else if question}
          <div class="prompt-kind">
            {#if questions.length>1}<b>{index+1} / {questions.length}</b>{/if}
            {question.options?.length ? question.multiSelect ? '多选' : '单选' : '填写回答'}
            {#if question.header} · {question.header}{/if}
          </div>
          <h3>{question.question}</h3>
          {#if question.detail}<p>{question.detail}</p>{/if}
          {#each question.options || [] as option}
            {@const active=!!choice?.selected?.includes(option.label)}
            <button class={["prompt-choice",{active}]} aria-pressed={active} disabled={busy}
              onclick={()=>change(toggleOption(question,choice,option.label))}>
              <i class={{multi:question.multiSelect}}>{#if active}<Check size={11} strokeWidth={3}/>{/if}</i>
              <span>{option.label}{#if option.description}<small>{option.description}</small>{/if}</span>
            </button>
          {/each}
          <textarea rows={question.options?.length ? 1 : 3} maxlength="16000" disabled={busy}
            aria-label={question.question} placeholder={question.options?.length?'或填写自己的回答…':'填写自己的回答…'}
            value={choice?.custom || ''} oninput={e=>change({custom:e.currentTarget.value})}></textarea>
        {/if}
      </div>
    {/key}

    <div class="prompt-foot">
      {#if card.approvalId}
        <button disabled={busy} onclick={()=>command('answer',{rpcId,outcome:'rejected'})}>拒绝</button>
        <button class="primary" disabled={busy} onclick={()=>command('answer',{rpcId,outcome:'allowed-once'})}>仅本次允许</button>
      {:else if question}
        {#if index>0}<button disabled={busy} onclick={()=>show(index-1)}><ArrowLeft size={13}/>上一题</button>{/if}
        <button class="primary" disabled={busy || !complete} onclick={advance}>
          {#if last}<Check size={14}/>提交回答{:else}下一题<ArrowRight size={13}/>{/if}
        </button>
      {/if}
    </div>
  </div>
</div>

<style>
  .pilot-prompt-wrap{position:absolute;inset:64px 0 0;z-index:3;display:flex;align-items:end;justify-content:center;padding:10px clamp(9px,4cqw,30px) 18px;background:linear-gradient(transparent,color-mix(in srgb,var(--base) 30%,transparent));pointer-events:none}
  .pilot-prompt{isolation:isolate;overflow:hidden;position:relative;display:flex;flex-direction:column;pointer-events:auto;max-width:700px;width:100%;max-height:100%;border:1px solid var(--edge);border-radius:20px;background:var(--sheet);box-shadow:0 6px 34px #32497c25,0 2px 6px #32497c12,inset 0 1px 1px var(--edge);backdrop-filter:blur(24px) saturate(148%);font-size:13px;--pad:18px}
  .pilot-prompt::before{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(110deg,#8ee8ff69,#8cbaff3a 24%,#f6a4da49 47%,#b7aaff52 70%,#81d7ff66);background-size:220% 100%;opacity:var(--aurora);animation:flow 15s ease-in-out alternate infinite;pointer-events:none}
  @keyframes flow{to{background-position:100% 50%}}
  :global(.still) .pilot-prompt::before{animation-play-state:paused}
  @media(prefers-reduced-motion:reduce){.pilot-prompt::before{animation:none}}
  button,textarea{font:inherit;color:inherit}
  button,.prompt-head,.prompt-foot{display:flex;gap:6px;align-items:center}
  button{border-radius:10px;background:var(--glass);border:1px solid var(--edge);cursor:pointer;padding:6px 12px;justify-content:center;white-space:nowrap;flex-shrink:0}
  button:disabled{opacity:.5;cursor:default}
  button:enabled:hover{background:var(--selection);color:var(--accent)}
  button:focus-visible,textarea:focus{outline:2px solid var(--accent);outline-offset:-2px}
  .prompt-head,.prompt-foot{padding:10px var(--pad);flex:none}
  .prompt-head{padding-bottom:5px;color:var(--accent);font-size:12px}
  .prompt-head strong{margin-right:auto;white-space:nowrap}
  .prompt-head button{width:27px;height:27px;border-radius:50%;padding:0}
  .prompt-body{min-height:0;overflow:auto;overscroll-behavior:contain;padding:5px var(--pad);overflow-wrap:anywhere}
  .prompt-kind,small,p{font-size:12px;color:var(--muted)}
  .prompt-kind b{color:var(--accent);margin-right:6px}
  h3{font-size:15px;margin:3px 0 8px;line-height:1.55;font-weight:600}
  h3,pre,p,.prompt-choice{white-space:pre-wrap;text-align:left;user-select:text}
  p,pre{margin:4px 0 8px}
  pre{font:12px/1.55 Consolas,monospace;background:var(--glass);padding:9px;border-radius:10px}
  .prompt-choice,textarea{width:100%;margin-top:6px;padding:9px 12px;overflow-wrap:anywhere}
  .prompt-choice{align-items:start;justify-content:start;gap:9px}
  .prompt-choice i{display:grid;place-items:center;width:15px;height:15px;border-radius:50%;border:1px solid color-mix(in srgb,var(--muted) 55%,transparent);flex:none;margin-top:2px}
  .prompt-choice i.multi{border-radius:4px}
  .prompt-choice.active{background:var(--tint);color:var(--accent);border-color:var(--accent)}
  .prompt-choice.active i,.primary,.primary:enabled:hover{background:var(--accent);color:var(--bg);border-color:transparent}
  .primary:enabled:hover{filter:brightness(.93)}
  .prompt-choice span{min-width:0}
  small{display:block;margin-top:2px}
  textarea{display:block;resize:none;background:var(--glass);border:1px solid var(--edge);border-radius:10px;field-sizing:content;max-height:110px}
  textarea::placeholder{color:var(--muted)}
  .prompt-foot{justify-content:end;padding-bottom:14px}
  @container pilot-chat (max-width:355px) or (max-height:440px){
    .pilot-prompt-wrap{inset:52px 0 0;padding:4px 7px 8px}
    .pilot-prompt{--pad:10px;border-radius:14px;font-size:12px}
    .prompt-head,.prompt-foot{padding-block:5px}
    h3{font-size:13px;margin:2px 0 4px}
    .prompt-body{padding-block:0}
    .prompt-choice,textarea{margin-top:4px;padding:6px 8px}
    .prompt-choice i{margin-top:1px}
    .prompt-foot button{padding:4px 8px}
  }
  @container pilot-chat (max-width:290px){.prompt-head span,.prompt-foot :global(svg){display:none}.prompt-head small{font-size:10px}}
  @container pilot-chat (max-height:520px){.pilot-prompt-wrap{inset-block-start:41px}}
</style>
