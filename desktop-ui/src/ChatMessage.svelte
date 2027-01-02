<script module>
  import { marked, Marked } from 'marked'
  import DOMPurify from 'dompurify'
  import { cachedRenderer } from './chat-runtime'
  const clock = new Intl.DateTimeFormat([], {hour:'2-digit',minute:'2-digit',hour12:false})
  const calendar = new Intl.DateTimeFormat([], {dateStyle:'short',timeStyle:'medium'})

  // Only the desktop service can attach a document to a message. Markdown
  // labels are display text. Never follow their href or accept raw buttons.
  function render(text,message) {
    try {
      const docs=message.documents
      const parser=docs?.length ? new Marked({renderer:{
        html(){return ''},
        link(token){
          const label=this.parser.parseInline(token.tokens)
          const index=docs.findIndex(d=>d.href===token.href)
          if(index<0)return label
          return '<button type="button" value="'+index+'">'+(label||'查看附件')+'</button>'
        }
      }}) : marked
      const html = parser.parse(text, { async: false, breaks: true })
      return DOMPurify.sanitize(html, {
        ALLOWED_TAGS: ['h1','h2','h3','h4','h5','h6','p','i','em','strong','b','s','del','pre','code','ul','ol','li','hr','table','thead','tbody','th','td','tr','br','blockquote','kbd','sup','sub',...(docs?.length?['button']:[])],
        ALLOWED_ATTR: ['start','colspan','rowspan','type','value'],
        ALLOW_DATA_ATTR:false
      })
    } catch { return text.replaceAll('&','&amp;').replaceAll('<','&lt;') }
  }
  const markdown = cachedRenderer(render)
</script>

<script>
  import { Copy, FileText, FolderOpen, Image as Photo } from 'lucide-svelte'
  import { call } from './api'
  import ChatPicture from './ChatPicture.svelte'
  export let id=''
  export let message
  export let notify
  export let assistant
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); notify('已复制') }
    catch { notify('无法写入剪贴板，请选中文字复制。') }
  }
  let opening=false
  async function openDocument(doc,reveal=false) {
    if(opening || !doc || !id?.startsWith('codex-')) return
    opening=true
    try {
      const result=await call('document',{id,seq:message.seq,file:doc.file,reveal:reveal||!doc.canOpen})
      if(result?.fallback) notify('没有可用的默认应用，已在文件夹中选中附件。')
    } catch(e) { notify(e.message || '打开附件失败，请检查文件是否存在。') }
    finally { opening=false }
  }
  function inlineLinks(node) {
    function activate(event) {
      const button=event.target.closest('button[value]')
      if(button && node.contains(button)) openDocument(message.documents?.[Number(button.value)])
    }
    node.addEventListener('click',activate)
    return {destroy:()=>node.removeEventListener('click',activate)}
  }
  function preview(file) {
    if (/^codeex:[0-9a-f]{64}$/.test(file)) return true
    if (!/\.(png|jpe?g|webp|gif)$/i.test(file) || /^[\\/]{2}/.test(file)) return false
    return !/^[\w+.-]+:/.test(file) || /^(?:file:\/\/\/|[a-z]:[\\/])/i.test(file)
  }
  $: user = message.role === 'user'
  $: text = message.text || ''
  $: time = Number(message.time)
  $: html = !user && text ? markdown(message,text) : ''
</script>

<article class={["pilot-msg",{"pilot-msg-own":user}]} data-seq={message.seq}>
  <div class="pilot-msg-body">
    {#if user && text}<div class="pilot-msg-bubble">{text}</div>
    {:else if text}<div class="pilot-msg-rich" use:inlineLinks>{@html html}</div>{/if}
    {#each message.documents || [] as doc}
      {@const name=doc.file.split(/[\\/]/).pop()}
      <div class="pilot-document">
        <button class="doc-open" title={(doc.canOpen?'打开附件':'在文件夹中显示')+' · '+doc.file} disabled={opening}
          onclick={()=>openDocument(doc)}>
          <FileText size={17}/><span>{name}</span>
        </button>
        {#if doc.canOpen}
          <button title="在文件夹中显示" aria-label={'在文件夹中显示 '+name} disabled={opening} onclick={()=>openDocument(doc,true)}><FolderOpen size={15}/></button>
        {/if}
        <button title="复制文件路径" aria-label={'复制文件路径 '+name} onclick={()=>copy(doc.file)}><Copy size={14}/></button>
      </div>
    {/each}
    {#each (message.files || []) as file}
      {#if id && !id.startsWith('dsh:') && preview(file) && (!user || file.startsWith('codeex:'))}
        {#key file}
          <ChatPicture {id} seq={message.seq} {file} {copy}/>
        {/key}
      {:else if /^(dsh-|codex-|codeex:|[a-f0-9]{32,})/i.test(file)}
        <span class="pilot-msg-file"><Photo size={14}/>已附图片或文件</span>
      {:else}
        <button class="pilot-msg-file" title={'复制链接或路径 · ' + file} onclick={()=>copy(file)}>
          <FileText size={14}/><span>{file.split(/[\\/]/).pop() || file}</span><Copy size={12}/>
        </button>
      {/if}
    {/each}
    <div class="pilot-msg-meta">
      {#if !user}<strong>{assistant}</strong>{/if}
      {#if time && Math.abs(time)<=8640000000000000}<time title={calendar.format(time)}>{clock.format(time)}</time>{/if}
      {#if text}<button data-copy-message aria-label="复制消息" title="复制消息" onclick={()=>copy(text)}><Copy size={13}/></button>{/if}
    </div>
  </div>
</article>

<style>
  .pilot-msg{display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;line-height:1.75;overflow-wrap:anywhere;margin:0 0 16px;color:var(--ink);font-size:14px;writing-mode:horizontal-tb;white-space:normal;word-break:normal;user-select:text}
  .pilot-msg-body{box-sizing:border-box;display:block;min-width:0;width:100%;max-width:100%}
  .pilot-msg-own{text-align:right}
  .pilot-msg-own .pilot-msg-body{margin-left:auto;width:100%;text-align:right}
  .pilot-msg-bubble{box-sizing:border-box;display:block;position:static;width:fit-content;max-width:90%;margin-left:auto;border-radius:17px 17px 5px 17px;background:var(--tint);color:var(--ink);padding:10px 15px;white-space:pre-wrap;overflow-wrap:anywhere;text-align:left}
  button{border:0;background:none;color:inherit;display:inline-flex;align-items:center;padding:3px;cursor:pointer}
  button:hover{color:var(--accent)}
  .pilot-msg-meta{display:flex;align-items:center;gap:8px;margin-top:4px;height:19px;line-height:1.3;font-size:11px;color:var(--muted)}
  .pilot-msg-own .pilot-msg-meta{justify-content:flex-end}
  .pilot-msg-meta button{opacity:0}
  article:hover .pilot-msg-meta button,.pilot-msg-meta button:focus-visible{opacity:1}
  .pilot-msg-rich :global(button[value]){display:inline;border:0;padding:0;background:none;font:inherit;color:var(--accent);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere;cursor:pointer;text-align:left}
  .pilot-document{display:flex;width:fit-content;max-width:100%;box-sizing:border-box;gap:2px;margin:6px 0;padding:3px;background:var(--tint);border:1px solid var(--line);border-radius:12px;box-shadow:inset 0 1px 0 #ffffff42}
  .pilot-document button{flex:none;gap:7px;padding:6px 7px;border-radius:9px;color:var(--muted)}
  .pilot-document .doc-open{flex:1;min-width:0;color:var(--ink);font-size:13px}
  .doc-open span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:rtl;text-align:left;unicode-bidi:plaintext}
  .doc-open :global(svg){color:var(--accent);flex:none}
  .pilot-document button:hover{background:var(--tint);color:var(--accent)}
  .pilot-msg-file{display:inline-flex;align-items:center;max-width:100%;border:1px solid var(--line);border-radius:8px;gap:6px;margin:6px 6px 0 0;padding:6px 9px;color:var(--muted);font-size:12px}
  .pilot-msg-file span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
  .pilot-msg-file :global(svg){flex-shrink:0}
  .pilot-msg-rich{width:100%;min-width:0;display:block;overflow-wrap:anywhere;user-select:text}
  .pilot-msg-rich :global(:is(p,ul,ol,pre,blockquote,table)){margin:.75em 0}
  .pilot-msg-rich :global(:is(h1,h2,h3,h4,h5,h6)){margin:1.2em 0 .45em;line-height:1.5;font-size:1.08em}
  .pilot-msg-rich :global(h1){font-size:1.38em}
  .pilot-msg-rich :global(h2){font-size:1.2em}
  .pilot-msg-rich :global(ul),.pilot-msg-rich :global(ol){padding-left:1.55em}
  .pilot-msg-rich :global(ul){list-style:disc}
  .pilot-msg-rich :global(ol){list-style:decimal}
  .pilot-msg-rich :global(:is(code,kbd)){font: .93em/1.65 Consolas,monospace;border-radius:5px;background:var(--soft);padding:2px 4px}
  .pilot-msg-rich :global(pre){max-width:100%;overflow:auto;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:14px}
  .pilot-msg-rich :global(pre code){padding:0}
  .pilot-msg-rich :global(table){display:block;overflow:auto;border-collapse:collapse;font-size:.95em}
  .pilot-msg-rich :global(:is(td,th)){padding:5px 12px;border:1px solid var(--line);min-width:76px;text-align:left}
  .pilot-msg-rich :global(th){background:var(--soft)}
  .pilot-msg-rich :global(hr){margin:1.2em 0;border:none;border-top:1px solid var(--line)}
  .pilot-msg-rich :global(blockquote){border-left:3px solid var(--line);padding-left:12px;color:var(--muted)}
  .pilot-msg-rich > :global(:first-child){margin-top:0}
  .pilot-msg-rich > :global(:last-child){margin-bottom:0}
  @container pilot-chat (max-width:470px) { .pilot-msg{font-size:13px;line-height:1.65;margin-bottom:12px}.pilot-msg-bubble{padding:8px 11px;max-width:95%}.pilot-msg-rich :global(pre){padding:9px} }
  @container pilot-chat (max-height:440px) { .pilot-msg{margin-bottom:10px}.pilot-msg-meta{margin-top:2px;height:16px} }
</style>
