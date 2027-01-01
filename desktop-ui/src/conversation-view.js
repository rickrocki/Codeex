// Preserve raw history and message IDs. Only the visible projection is folded.
// A message from the user starts a new group. Incomplete, failed and stopped
// turns keep every message visible so an interim update cannot look final.
export function conversationView(rows, groups, running, end) {
  const view=[]
  for(let first=0;first<rows.length;) {
    let next=first+1
    while(next<rows.length && rows[next].role!=='user') next++
    const last=rows[next-1]
    const latest=next===rows.length
    const active=latest && (running || ['aborted','error','cancelled','failed','interrupted'].includes(end))
    const canFold=!active && last.role==='assistant' && (last.text?.trim() || last.files?.length)
    const initial=rows[first].role==='user' ? first+1 : first
    if(!canFold) {
      for(let i=first;i<next;i++)view.push({message:rows[i],items:groups.get(rows[i].seq)})
    } else {
      if(initial!==first)view.push({message:rows[first]})
      const process=[]
      for(let i=first;i<next;i++) {
        const message=i>=initial && i<next-1 ? rows[i] : null
        const items=groups.get(rows[i].seq)
        if(message||items?.length)process.push({seq:rows[i].seq,message,items})
      }
      view.push({message:last,process:process.length?process:null})
    }
    first=next
  }
  return view
}
