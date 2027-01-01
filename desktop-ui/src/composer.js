import {writable} from 'svelte/store'

let on=true
try { on=localStorage.getItem('pilot.predictions')!=='off' } catch {}
export const predictions=writable(on)
predictions.subscribe(value=>{try{localStorage.setItem('pilot.predictions',value?'on':'off')}catch{}})

export function matchSuggestion(composer,rows){
  const last=rows.at(-1)
  if(last?.role!=='assistant'||last.seq!==composer?.seq||typeof composer?.text!=='string')return ''
  return composer.text.trim()
}

// Keep the original bytes for sending. The tiny chip must never ask the
// compositor to keep a decoded desktop-sized texture for every attachment.
export async function chipImage(blob){
  let bitmap
  try{
    bitmap=await createImageBitmap(blob,{resizeWidth:80,resizeHeight:64,resizeQuality:'medium'})
    const canvas=document.createElement('canvas')
    canvas.width=80;canvas.height=64
    canvas.getContext('2d').drawImage(bitmap,0,0)
    return canvas.toDataURL('image/webp',.82)
  }catch{return ''}
  finally{bitmap?.close()}
}

export function hasFiles(e){return Array.from(e.dataTransfer?.types||[]).includes('Files')}
