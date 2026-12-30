'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {PilotStore}=require('../lib/mobile/pilot-sync.js');
const {project,withoutToolBodies}=require('../lib/mobile/pilot-messages.js');
const {Activity}=require('../lib/mobile/codex/activity.js');
const {replyFiles}=require('../lib/mobile/codex/reply-files.js');

const message=(seq,text)=>({seq,type:'assistant/message',data:{message:{content:[{type:'text',text}]}}});
test('keeps 2000 visible messages across sync windows, paging and rollbacks', t=>{
  const db=new PilotStore(':memory:');
  t.after(()=>db.close());
  const rows=Array.from({length:2160},(_,i)=>message(i+1,'row '+(i+1)));
  db.history('a',rows.slice(0,2000),true);
  db.history('a',rows.slice(-200),true);
  db.page('a',rows.slice(0,200),201);
  const read=()=>db.sql('SELECT seq,text FROM messages WHERE id=? ORDER BY seq').all('a');
  assert.equal(read().length,2000);
  assert.equal(read()[0].seq,161);
  assert.equal(read().at(-1).seq,2160);
  db.history('a',[message(2120,'edited')],true);
  assert.equal(read().at(-1).text,'edited');
  assert.equal(read().at(-1).seq,2120);
});

test('stores only message text, tool counts, references and sync metadata', t=>{
  const db=new PilotStore(':memory:');
  t.after(()=>db.close());
  const content=[
    {type:'text',text:'[report](C:/work/report.pdf)'},
    {type:'tool-call',id:'A',name:'read',arguments:'private-arguments'},
    {type:'tool-call',id:'B',name:'read',arguments:'private-arguments'},
    {type:'image',data:'cHJpdmF0ZS1waWN0dXJl'},
    {type:'image',attachment:{attachmentId:'photo-2',mediaType:'image/jpeg'}},
  ];
  const events=[{seq:1,type:'assistant/message',data:{message:{content}}},
    {seq:2,type:'tool/call',data:{callId:'A',name:'read'}},
    {seq:3,type:'tool/result',data:{message:{source:{callId:'A'},content:[{type:'text',text:'private-output'}]}}}];
  db.history('dsh',events,false);
  db.catalog('host',{ok:true,items:[{sessionId:'dsh',title:'work',pendingCard:{text:'private-arguments'}}]});
  const entry=db.sql('SELECT * FROM messages WHERE id=?').get('dsh');
  assert.deepEqual(JSON.parse(entry.tools),{read:2});
  assert.deepEqual(JSON.parse(entry.files).filter(name=>!name.startsWith('dsh-local-image:')),['C:/work/report.pdf','photo-2']);
  assert.equal(entry.text,'[report](C:/work/report.pdf)');
  for(const table of ['messages','entries','history','changes']) {
    assert.doesNotMatch(JSON.stringify(db.sql('SELECT * FROM '+table).all()),/private-|cHJpdmF0/);
  }
  assert.doesNotMatch(JSON.stringify(events.map(withoutToolBodies)),/private-(arguments|output)/);
  assert.equal(project([events[0]])[0].tools,'{"read":2}');
});

test('Codex tracks actual tool names without parameters',()=>{
  const a=new Activity();
  a.anchor(7);
  for(const id of ['one','two']) a.complete({type:'mcpToolCall',tool:'open_file',id,status:'completed',arguments:'private'});
  assert.equal(a.tools.get(7).get('open_file'),2);
  assert.equal(project([message(7,'test')],a.tools)[0].tools,'{"open_file":2}');
});

test('Pilot turns shared picture links into previewable images and leaves other files alone',()=>{
  const path=require('node:path');
  const cwd=path.resolve('test');
  const text='[screen](output.png) [report](report.pdf)';
  assert.match(replyFiles(text,cwd,true).text,/!\[screen\]\(.*output\.png\) \[report\]/);
  assert.equal(replyFiles(text,cwd).text,text);
});
