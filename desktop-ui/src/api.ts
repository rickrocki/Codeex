const web=(window as any).chrome?.webview
const pending = new Map<number, {resolve:Function,reject:Function,timeout:number}>()
let serial = crypto.getRandomValues(new Uint32Array(1))[0] % 1000000000
web?.addEventListener('message',({data})=>{
  if(data.event==='navigate'){
    window.dispatchEvent(new CustomEvent('pilot-navigate',{detail:data.page}))
    return
  }
  const task=pending.get(data.serial)
  if(!task) return
  clearTimeout(task.timeout)
  pending.delete(data.serial)
  if(data.result.ok) task.resolve(data.result.data)
  else task.reject(new Error(data.result.error || '请求失败'))
})
export async function call(op:string, body:Record<string,any>={},files?:File[]):Promise<any>{
  if(String(body.id||'').startsWith('dsh:'))body={...body,engine:'deepseek'}
  if(!web) {
    if(import.meta.env.DEV && location.search==='?fixture') return (await import('./fixture')).simulate(op,body,files)
    throw new Error('请从 Pilot Desktop 打开工作台。')
  }
  const key=++serial
  return new Promise((resolve,reject)=>{
    const timeout=window.setTimeout(()=>{
      pending.delete(key)
      reject(new Error('等待服务超时。若已发出请求，请核对结果后再操作。'))
    },['pickFiles','capture','config','device','revoke','qr','transfer','update','dropFiles'].includes(op)?600000:23000)
    pending.set(key,{resolve,reject,timeout})
    try {
      const message={nonce:crypto.randomUUID(),...body,op,serial:key}
      if(files?.length) {
        if(!web.postMessageWithAdditionalObjects)throw new Error('当前 WebView2 版本不支持拖放，请点击选择文件。')
        web.postMessageWithAdditionalObjects(message,files)
      } else web.postMessage(message)
    }
    catch(e) {clearTimeout(timeout);pending.delete(key);reject(e)}
  })
}