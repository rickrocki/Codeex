type Row = { id:string; workspace:string; title:string; waiting?:boolean; running?:boolean; time:number }
type Group = { id:string; name:string }

// Build all sidebar counts and child lists in one pass, in server order.
export function indexCatalog(rows:Row[], groups:Group[]) {
  const byId:Record<string,Row>=Object.create(null)
  const byGroup=new Map<string,Row[]>()
  const names=Object.fromEntries(groups.map(g=>[g.id,g.name]))
  const waiting:Row[]=[], running:Row[]=[], history:Row[]=[]
  for(const row of rows){
    byId[row.id]=row
    let list=byGroup.get(row.workspace)
    if(!list)byGroup.set(row.workspace,list=[])
    list.push(row)
    if(row.waiting)waiting.push(row)
    else if(row.running)running.push(row)
    else history.push(row)
  }
  return {byId,byGroup,names,waiting,running,history}
}

export const RECENT_LIMIT=12

export function recentIds(recent:string[], tabs:string[], rows:Row[], byId:Record<string,Row>){
  const ids=new Set<string>()
  for(const list of [recent,tabs.slice().reverse(),rows.slice(0,RECENT_LIMIT).map(r=>r.id)]){
    for(const id of list){
      if(byId[id])ids.add(id)
      if(ids.size===RECENT_LIMIT)return [...ids]
    }
  }
  return [...ids]
}
