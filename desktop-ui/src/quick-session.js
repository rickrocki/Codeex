import {get, writable} from 'svelte/store'

export function boardDraft() {
  return writable({text:'',target:'',scope:'',phase:''})
}

export function boardWorkspace(groups,filter,draft) {
  // Never silently send into a different project if the selected one vanished.
  const id=draft.scope===filter && draft.target || filter
  return id ? groups.find(group=>group.id===id) : groups[0]
}

export async function startFromBoard(draft,group,canOpen,call,draftFor) {
  const {text,phase}=get(draft)
  if (!group || phase || !text.trim() || !canOpen()) return
  draft.update(d=>({...d,phase:'正在创建…'}))
  let id, clear=false
  try {
    const result=await call('create',{group})
    id=result?.sessionId
    if (!id) throw new Error('未收到新会话编号，请刷新后核对。')
    draft.update(d=>({...d,phase:'正在发送…'}))
    await call('send',{id,mode:'start',text,files:[],images:[]})
    clear=true
    return {id}
  } catch (error) {
    // Once created, keep a failed first message in that card's existing
    // composer. Never retry an uncertain send or create a second session.
    if (!id) throw error
    const target=draftFor(id).text
    if (!get(target)) { target.set(text); clear=true }
    return {id,issue:error.message || '请核对新会话的消息记录。'}
  } finally {
    draft.update(d=>({...d,phase:'',text:clear && d.text===text ? '' : d.text}))
  }
}
