const labels=new Map(Object.entries({
  none:'关闭',off:'关闭',minimal:'最小',min:'最小',low:'低',medium:'中',normal:'标准',standard:'标准',
  high:'高',xhigh:'极高',extrahigh:'极高',veryhigh:'极高',ultra:'超高',max:'最大',maximum:'最大',
  persistent:'持续执行',auto:'自动',default:'默认',adaptive:'自适应',balanced:'均衡'
}))
export function reasoningLabel(id,name) {
  const get=value=>labels.get(String(value||'').toLowerCase().replace(/[\s_-]+/g,''))
  return get(id)||get(name)||name||id
}

// Formatting only. A model's advertised default is not a per-session override.
export function effortSummary(effort,levels=[]) {
  if (!effort) return '默认'
  return reasoningLabel(effort,levels.find(level=>level.id===effort)?.name)
}
