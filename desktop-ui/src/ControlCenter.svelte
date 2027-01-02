<script>
 import {onMount,tick} from 'svelte'
 import {SlidersHorizontal,Keyboard,Smartphone,ArrowLeftRight,Wifi,ShieldCheck,RefreshCw,X,QrCode,ChevronRight,Monitor,Sun,Moon,ArrowUpRight,Settings,Check,RotateCw} from 'lucide-svelte'
 import {call} from './api'
 import {predictions} from './composer'
 import FileShelf from './FileShelf.svelte'
 import './control-center.css'
 import {channel,deviceLabel,deviceDetails,pairingChanged} from './connection-state'
 export let entry,theme,light,compact,engine,onclose,notify
 const pages=[
  ['general','通用与外观',SlidersHorizontal,'#72849f'],['keys','快捷键',Keyboard,'#8170df'],
  ['devices','手机与配对',Smartphone,'#2085ee'],['network','网络与中继',Wifi,'#10a7bc'],
  ['transfer','文件互传',ArrowLeftRight,'#0eb579'],['security','设备权限',ShieldCheck,'#ed9746'],
  ['update','版本与更新',RefreshCw,'#5375f0']
 ]
 const keys=[
  ['采用输入预测','Tab'],['关闭当前卡片','Esc','Ctrl W'],['恢复刚关闭的卡片','Ctrl Shift T'],['新建会话','Ctrl T'],
  ['切换卡片','Ctrl Tab'],['切换到指定卡片','Ctrl 1–8'],['一键整理','Ctrl Shift A'],
  ['拖动时暂时关闭磁吸','Alt'],['截取区域并添加到草稿','Ctrl Shift S'],['搜索会话','Ctrl K'],
  ['展开或收起侧栏','Ctrl B'],['打开设置','Ctrl ,'],['快捷键帮助','F1'],['重命名会话','F2'],['切换全屏','F11']
 ]
 const tierNames={full:'完全权限',readonly:'只读',approve:'需审批',custom:'自定义'}
 let stale=false,pollError=''
 let island=null
 $: islandOnline=!!(island?.enabled&&island.connected&&!stale)
 $: islandStatus=stale?'状态未知':!island?'正在检测…':!island.enabled?'已关闭':!islandOnline?'未连接，请打开本机 WinRust':island.label?'已连接 · '+island.label:'已连接 · 空闲'
 $: testIsland=!!(islandOnline&&!island.label&&!working)
 let page='general',small=false,data=null,update=null,loading=false,working=false,error='',root,scroller,closeButton
 let urls='',lan=false,pairing=false,secret='',license='',clear=false,initialized=false
 let qr=null,remaining=0,qrVersion=0,alive=true,version=0,shelf,returnFocus=document.activeElement
 $: title=pages.find(p=>p[0]===page)?.[1]
 $: devices=data?.devices||[]
 $: canSave=!!data&&!!(lan||urls.trim())&&!working
 function hideQR(){qrVersion++;qr=null}
 function privacy(){if(document.hidden){hideQR();secret=license='';stale=true}else poll()}
 function reset(){if(!data)return;initialized=true;urls=data.relayUrls.join('\n');lan=data.lanEnabled;pairing=data.pairing;secret=license='';clear=false}
 export function navigate(dest){
   if(working)return
   hideQR();error='';version++;loading=false
   small=['panel','pairing','transfer'].includes(dest)
   page=['panel','pairing'].includes(dest)?'devices':dest==='files'?'transfer':dest
   if(page==='general')island=null
   if(page!=='network'){secret=license='';initialized=false;clear=false}
   if(page==='network'&&data)reset()
   tick().then(()=>{if(scroller)scroller.scrollTop=0;closeButton?.focus({preventScroll:true})})
   poll()
 }
 export function dismiss(){if(qr){hideQR();return}if(!working)onclose()}
 function trap(e){
   if(e.key!=='Tab')return
   const elements=Array.from(root.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea,select,[tabindex="0"]')).filter(x=>x.getClientRects().length)
   const i=elements.indexOf(document.activeElement)
   if(i<0||e.shiftKey&&i===0||!e.shiftKey&&i===elements.length-1){e.preventDefault();elements[e.shiftKey?elements.length-1:0]?.focus()}
 }
 async function poll(){
   if(document.hidden||loading||working||!alive)return
   const n=version
   loading=true
   try{
     if(page==='general'){
       const state=await call('island')
       if(n===version){
         island=state;stale=false
         if(pollError&&error===pollError)error=''
         pollError=''
       }
     }else if(page==='update'){
       const u=await call('update',{action:'status'})
       if(n===version)update=u
     }else if(page!=='keys'){
       const p=await call('panel')
       if(n===version){
         if(!p.pairing||qr&&pairingChanged(data?.devices,p.devices))hideQR()
         stale=false
         if(pollError&&error===pollError)error=''
         pollError=''
         data=p
         if(page==='network'&&!initialized)reset()
       }
     }
   }catch(e){if(n===version&&!working){hideQR();secret=license='';stale=true;error=pollError=e.message}}
   finally{if(n===version)loading=false}
 }
 async function request(op,body){
   if(working)return
   working=true;version++;loading=false;error=''
   const seq=qrVersion
   try{
     const result=await call(op,body)
     if(!alive||!result)return
     if(op==='qr'){
       if(document.hidden||seq!==qrVersion)return
       qr=result;remaining=Math.max(0,Math.ceil((qr.expiresAt-Date.now())/1000))
     }else if(op==='island'){
       island=result;stale=false
       if(body.test&&result.connected)notify('已发送灵动岛测试提示')
     }else if(op==='update')update=result
     else{
       data=result;stale=false
       if(op==='config'){reset();notify('连接设置已保存')}
     }
   }catch(e){error=e.message}
   finally{working=false}
 }
 function save(){
   const relayUrls=[...new Set(urls.split(/\r?\n/).map(s=>s.trim().replace(/\/+$/,'')).filter(Boolean))]
   if(relayUrls.length>64||relayUrls.some(s=>{try{const u=new URL(s);return !/^https?:\/\//i.test(s)||!!u.username||!!u.password||/[\\?#\s]/.test(s)||s.length>500}catch{return true}})){
     error='请每行填写一个有效的 HTTP 或 HTTPS 地址，不能包含账号、密码或查询参数。';return
   }
   request('config',{relayUrls,lan,pairing,clear,registerSecret:clear?'':secret||undefined,license:clear?'':license||undefined})
 }
 onMount(()=>{
   navigate(entry)
   const timer=setInterval(()=>{
     if(qr){remaining=Math.ceil((qr.expiresAt-Date.now())/1000);if(remaining<=0)hideQR()}
     if(page!=='keys'&&(page!=='general'||island?.enabled||stale))poll()
   },1800)
   document.addEventListener('visibilitychange',privacy)
   return ()=>{alive=false;version++;hideQR();secret=license='';clearInterval(timer);document.removeEventListener('visibilitychange',privacy);returnFocus?.focus?.({preventScroll:true})}
 })
</script>
<div class="shade control-shade" role="presentation" on:mousedown={e=>{if(e.target===e.currentTarget)dismiss()}}>
 <section class="hub" class:small class:lit={light} bind:this={root} role="dialog" aria-modal="true" aria-label={small?title:'设置'} on:keydown={trap}>
  {#if !small}
   <div class="hub-nav">
    <strong>设置</strong>
    {#each pages as p}
     <button class:picked={p[0]===page} disabled={working} on:click={()=>navigate(p[0]==='transfer'?'files':p[0])}>
      <i style:background={p[3]}><svelte:component this={p[2]} size={15}/></i>{p[1]}
     </button>
    {/each}
    <span class="hub-version">Pilot Desktop　3.14</span>
   </div>
  {/if}
  <div class="hub-body">
   <div class="hub-head">
    {#if small}<span class="hub-badge">{#if page==='devices'}<Smartphone size={19}/>{:else}<ArrowLeftRight size={19}/>{/if}</span>{/if}
    <strong>{small&&page==='devices'?'手机连接':title}</strong>
    <div class="push"></div>
    {#if small}<button class="glyph" title="详细设置" on:click={()=>navigate(page==='devices'?'devices':'files')}><Settings size={17}/></button>{/if}
    <button class="glyph" bind:this={closeButton} aria-label="关闭设置面板" title="关闭" disabled={working} on:click={onclose}><X size={17}/></button>
   </div>
   <div class="hub-view" bind:this={scroller}>
    {#if error}<div role="alert" class="hub-error">{error}<button class="glyph" title="重试" on:click={()=>{error='';poll()}}><RefreshCw size={15}/></button></div>{/if}
    {#if page==='general'}
     <div class="hub-hero">
      <img src="./icon.png" alt=""/><div><strong>Pilot Desktop</strong><small>{engine==='deepseek'?'DeepSeek Harness':'Codex'}　·　Windows x64</small></div>
      <button class="hub-btn push" on:click={()=>navigate('update')}>v3.14 <ChevronRight size={14}/></button>
     </div>
     <h3>外观</h3>
     <div class="hub-group">
      <div>主题<div class="segment push">{#each [['自动',Monitor],['浅色',Sun],['深色',Moon]] as t}
       <button class:chosen={theme===t[0]} on:click={()=>theme=t[0]}><svelte:component this={t[1]} size={14}/>{t[0]}</button>
      {/each}</div></div>
      <div><span>Codex 输入预测<small>按 Tab 填入建议。缺少原生建议时，预测可能消耗模型用量。</small></span><button class="switch push" role="switch" aria-label="Codex 输入预测" aria-checked={$predictions} on:click={()=>$predictions=!$predictions}></button></div>
      <div>背景流光<button class="switch push" role="switch" aria-label="背景流光" aria-checked={light} on:click={()=>light=!light}></button></div>
      <div>看板紧凑列表<button class="switch push" role="switch" aria-label="看板紧凑列表" aria-checked={compact} on:click={()=>compact=!compact}></button></div>
     </div>
     <h3>任务提示</h3>
     <div class="hub-group hub-island">
      <div>
       <i class="island-icon" aria-hidden="true"></i>
       <span class="hub-wrap">WinRust 灵动岛
        <small role="status"><span class="hub-state" data-live={islandOnline}>{islandStatus}</span></small>
       </span>
       <button class="hub-btn push" disabled={!testIsland} on:click={()=>testIsland&&request('island',{test:true})}
         title={testIsland?'显示一条临时提示':islandOnline?'任务结束后可测试':'开启并连接 WinRust 后可测试'}>测试提示</button>
       <button class="switch" role="switch" aria-label="WinRust 灵动岛" aria-describedby="island-note" aria-checked={!!island?.enabled}
         disabled={!island||working} on:click={()=>request('island',{enabled:!island.enabled})}></button>
      </div>
      <div id="island-note">
       <small>无需 Claude 或重新配对。仅向本机 WinRust 发送引擎名称、任务数量和阶段，不发送对话、文件或命令。请在 Pilot 内审批。</small>
      </div>
     </div>
     <h3>会话白板</h3>
     <div class="hub-group">
      <div><span>拖动边框移动卡片，拖动四角调整大小。<small>按住 Alt 暂停磁吸，右键调整图层。最多同时打开 8 张卡片。</small></span></div>
      <button on:click={()=>navigate('keys')}><Keyboard size={17}/>查看快捷键<ChevronRight class="push" size={15}/></button>
     </div>
    {:else if page==='keys'}
     <div class="hub-group keys">
      {#each keys as row}
       <div>{row[0]}<span class="push"></span>
        {#each row.slice(1) as combo,i}{#if i}或{/if}<span>{#each combo.split(' ') as k}<kbd>{k}</kbd>{/each}</span>{/each}
       </div>
      {/each}
     </div>
     <p>关闭卡片后任务继续运行。弹窗和菜单打开时，Esc 优先收起当前浮层。</p>
    {:else if page==='transfer'}
     <FileShelf {devices} bind:this={shelf}/>
    {:else if page==='update'}
     <div class="hub-hero"><img src="./icon.png" alt=""/><div><strong>Pilot Desktop</strong><small>版本 {update?.version||'3.14'} · Windows x64</small></div></div>
     {#if update}
      <h3>软件更新</h3>
      <div class="hub-group">
       <div><span>{update.status||'可手动检查最新的正式版本。'}</span>
        <button class="hub-btn push" disabled={working||update.checking||update.installing} on:click={()=>request('update',{action:'check'})}><RotateCw size={14} class={update.checking?'spin':''}/>检查更新</button></div>
       {#if update.available}<div><button class="primary push" disabled={working||update.installing} on:click={()=>request('update',{action:'install'})}>立即安装</button></div>{/if}
       <div>自动下载并安装正式版<button role="switch" aria-label="自动更新" class="switch push" disabled={working||update.installing} aria-checked={update.autoUpdate} on:click={()=>request('update',{action:'auto',enabled:!update.autoUpdate})}></button></div>
      </div>
      <p>从 Gitee 检查 Pilot 正式版。自动更新会在窗口收起且任务、待答请求和传输结束后执行，手机会短暂重连。</p>
     {/if}
    {:else if data}
     {#if page==='devices'}
      <div class="hub-group">
       <div><Monitor size={20}/><span class="hub-wrap">{data.name||'这台电脑'}</span>
        <button class="hub-btn push" title="网络与中继" on:click={()=>navigate('network')}><Wifi size={15}/>网络</button></div>
       <div class="hub-routes">
        <span class="hub-state" data-live={!stale&&data.relay==='connected'}>中继 · {channel(data.relay,stale)}</span>
        <span class="hub-state" data-live={!stale&&data.lan==='listening'}>局域网 · {channel(data.lan,stale)}</span>
       </div>
      </div>
      <h3>已配对的手机 · {devices.length}</h3>
      <div class="hub-group">
       {#each devices as phone (phone.id)}
        <button on:click={()=>navigate('security')}><Smartphone size={18}/><span class="hub-wrap">{phone.name}
          <small title={deviceDetails(phone)}><span class="hub-state" data-live={!stale&&phone.connected===true}>{deviceLabel(phone,stale)}</span></small>
         </span>
         <small class="push">{tierNames[phone.tier]}</small><ChevronRight size={15}/></button>
       {:else}<div>还没有配对的手机</div>{/each}
      </div>
      {#if qr}
       <div class="hub-qr">
        <img src={qr.image} alt="仅供本人扫码配对"/>
        <div><strong>用手机上的 Pilot 扫码</strong><p>请勿分享二维码。{remaining} 秒后自动隐藏。</p>
         <button class="hub-btn" on:click={hideQR}>隐藏</button>
         <button class="hub-btn" disabled={working} on:click={()=>request('qr',{rotate:true})}>换码</button>
        </div>
       </div>
      {:else}
       <div class="hub-actions">
        <button class="link" on:click={()=>navigate('security')}>设备权限<ChevronRight size={14}/></button>
        <button id="ShowQR" class="primary push" disabled={working} on:click={()=>data.pairing?request('qr',{rotate:false}):navigate('network')}><QrCode size={16}/>{data.pairing?'显示配对码':'前往开启配对'}</button>
       </div>
      {/if}
      {#if devices.length}<p>在线表示手机与本机保持长连接。手机也可以通过短请求通信。</p>{/if}
      <p>扫描一次 Pilot 配对二维码即可连接 Codex 和已接入的 DeepSeek Harness。</p>
     {:else if page==='security'}
      <p>更改权限或解除配对会断开该手机的当前连接。只有完全权限的手机可以传输文件。</p>
      {#each devices as phone (phone.id)}
       <div class="hub-group">
        <div><Smartphone size={18}/><span class="hub-wrap">{phone.name}<small title={deviceDetails(phone)}>{tierNames[phone.tier]} · {deviceLabel(phone,stale)}</small></span>
         <button class="hub-danger push" disabled={working} on:click={()=>request('revoke',{deviceId:phone.id})}>解除配对</button></div>
        <div>访问权限 <div class="segment push">{#each ['readonly','approve','full'] as tier}
         <button disabled={working} class:chosen={phone.tier===tier} on:click={()=>phone.tier!==tier&&request('device',{deviceId:phone.id,tier})}>{tierNames[tier]}</button>
        {/each}</div></div>
       </div>
      {:else}<button class="hub-btn" on:click={()=>navigate('devices')}>添加手机</button>{/each}
     {:else if page==='network'}
      <div class="hub-group">
       <div>允许局域网直连<button class="switch push" role="switch" aria-label="局域网直连" aria-checked={lan} on:click={()=>lan=!lan}></button></div>
       <div>允许新手机配对<button class="switch push" role="switch" aria-label="允许新手机配对" aria-checked={pairing} on:click={()=>pairing=!pairing}></button></div>
      </div>
      <h3>Codex 中继 · {channel(data.relay,stale)}</h3>
      <textarea bind:value={urls} rows="3" placeholder="每行填写一个 http:// 或 https:// 地址" aria-label="中继地址" spellcheck="false"></textarea>
      <p>只用局域网时可留空。更改地址会清除原中继的凭据，手机可能需要重新配对。</p>
      <div class="hub-group">
       <label>注册密钥<input class="push" type="password" autocomplete="new-password" maxlength="512" disabled={clear} placeholder={data.hasSecret?'已保存，留空保留':'选填'} bind:value={secret}/></label>
       <label>激活码<input class="push" type="password" autocomplete="new-password" maxlength="200" disabled={clear} placeholder={data.hasLicense?'已保存，留空保留':'选填'} bind:value={license}/></label>
       <div>清除已存密钥和激活码<button class="switch push" role="switch" aria-label="清除已存凭据" aria-checked={clear} on:click={()=>clear=!clear}></button></div>
      </div>
      <div class="hub-actions"><button class="hub-btn" disabled={working} on:click={()=>{error='';reset()}}>放弃修改</button><button class="primary push" disabled={!canSave} on:click={save}><Check size={15}/>保存并连接</button></div>
     {/if}
    {:else if loading}<p>正在读取本机状态…</p>{/if}
   </div>
  </div>
 </section>
</div>
