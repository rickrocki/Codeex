// This fixture replaces only the bridge in a temporary WebView2 test profile.
(()=>{
 const rows=Array.from({length:500},(_,i)=>({id:'t'+i,title:'case-'+i,workspace:'g1',time:1700000000000-i*1000,running:false,waiting:false}))
 const messages=Array.from({length:32},(_,i)=>({seq:i+1,role:i%2?'assistant':'user',time:1700000000000,text:'## Example '+i+'\n'+('Test row '+i+' with **Markdown** and numbers. ').repeat(6),files:[]}))
 if(location.search==='?preview')messages[31].files=['C:/demo/picture.png']
 let count=0
 function image(){return {dataUrl:window.samples[count++%8],thumb:window.thumb,width:2560,height:1440,name:'test-'+count+'.png'}}
 window.openCard=i=>Array.from(document.querySelectorAll('.recent-item')).find(b=>b.innerText.trim()==='case-'+i)?.click()
 const host=chrome.webview
 host.postMessage=b=>{
   let data={}
   if(b.op==='list')data=b.ifList?{unchanged:true}:{rows,groups:[{id:'g1',name:'Workspace'}],listKey:'m1'}
   if(b.op==='history')data={rows:b.ifPage?null:messages,running:false,pageKey:'m1',cards:[],queued:[],steps:[]}
   if(b.op==='capture')data=image(2560,1440)
   if(b.op==='imagePreview')data=image(1440,900)
   setTimeout(()=>host.dispatchEvent(new MessageEvent('message',{data:{serial:b.serial,result:{ok:true,data:structuredClone(data)}}})),0)
 }
})()