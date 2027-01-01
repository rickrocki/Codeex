const states={
  connected:'已连接',listening:'监听中',online:'在线',off:'已关闭',disabled:'已关闭',
  connecting:'连接中',error:'连接失败',failed:'失败',disconnected:'未连接',
  ready:'就绪',running:'运行中',backoff:'重连中',reconnecting:'重连中'
}
export function channel(state,stale) {
  return !stale && Object.hasOwn(states,state) ? states[state] : '状态未知'
}

export function deviceLabel(phone,stale,now=Date.now()) {
  const state=stale||typeof phone.connected!=='boolean'?'状态未知':phone.connected?'在线':'未检测到长连接'
  const at=phone.lastSeenAt
  if (!at || at>now) return state+' · 暂无通信记录'
  const minutes=Math.floor((now-at)/60000)
  const age=minutes<1?'刚刚':minutes<60?minutes+' 分钟前':minutes<1440?Math.floor(minutes/60)+' 小时前':Math.floor(minutes/1440)+' 天前'
  return state+' · '+age+'通信'
}

export function deviceDetails(phone) {
  const time=at=>new Date(at).toLocaleString('zh-CN',{hour12:false})
  return [phone.lastSeenAt&&'最近通信 '+time(phone.lastSeenAt),
    phone.lastInteractionAt&&'最近操作 '+time(phone.lastInteractionAt)].filter(Boolean).join('\n')
}

// Polling can reorder devices or refresh their timestamps. Only paired
// identities and permission changes should invalidate a displayed QR.
export function pairingChanged(previous=[],next=[]) {
  if (previous.length!==next.length) return true
  const tiers=new Map(previous.map(p=>[p.id,p.tier]))
  return next.some(p=>!tiers.has(p.id)||tiers.get(p.id)!==p.tier)
}
