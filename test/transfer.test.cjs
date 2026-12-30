'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os'), path = require('node:path'), fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { randomBytes, createHash } = require('node:crypto');
const { EventEmitter } = require('node:events');
const { ALL_PERMISSIONS, TIERS } = require('../lib/mobile/permissions.js');
const { TransferStore } = require('../lib/mobile/transfer.js');
const wire = require('../lib/shared/e2ee.js');
const envelope = require('../lib/shared/e2ee-request.js');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const begin = { op:'begin', name:'示例.pdf', size:0, deviceId:'one' };
function directory(t, close) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codeex-drop-'));
  t.after(async () => {
    // DatabaseSync holds an open file on Windows until the host shuts down.
    await close?.();
    await fs.promises.rm(dir, { recursive:true, maxRetries:6 });
  });
  return dir;
}
function fixture(t) {
  const dir = directory(t);
  const phone = { deviceId:'one', boundAt:10, permissions:ALL_PERMISSIONS };
  const other = { ...phone, deviceId:'two' };
  let now = 1000, store;
  function restart() {
    store?.close();
    store = new TransferStore(dir, () => [phone, other], () => now);
  }
  restart();
  t.after(() => store.close());
  return { phone, other, restart, dir, run:(...args) => store.run(...args), tick:n => now += n };
}
test('names, quotas, offsets, retry and integrity', t => {
  const {run, phone} = fixture(t);
  for (const name of ['../a', 'a\\b', 'a:b', 'CON.txt', 'com1', 'x.', 'a\n.pdf', 'a\u202e.exe', ' '])
    assert.equal(run({...begin,name}).error.code, 'transfer-invalid');
  const max = run({op:'list'}).maxSize;
  assert.equal(run({...begin, size:max+1}).error.code,'transfer-size');
  const {id} = run({...begin, size:3});
  const write = {op:'write', id, offset:0, data:'YWJj'};
  assert.equal(run(write, phone).ok,false);
  assert.equal(run({...write,offset:1}).ok,false);
  assert.equal(run({...write,data:'!'}).ok,false);
  assert.equal(run(write).offset,3);
  assert.equal(run(write).offset,3);
  assert.equal(run({...write,data:'AAAA'}).ok,false);
  assert.equal(run({op:'finish', id, sha256:hash('def')}).error.code,'transfer-checksum');
  assert.equal(run({op:'list'}).items.length,0);
  for (let i=0;i<4;i++) assert.equal(run({...begin,size:max}).ok,true);
  assert.equal(run({...begin,size:1}).error.code,'transfer-full');
});
test('isolate paired devices, directions, unpair and re-pair, expiry and restart', t => {
  const {phone,other,restart,run,dir,tick} = fixture(t);
  const {id} = run(begin);
  const finish = {op:'finish',id,sha256:hash('')};
  assert.equal(run(finish,phone).ok,false);
  assert.equal(run(finish).item.deviceId,phone.deviceId);
  assert.equal(run(finish).item.size,0);
  const read = {op:'read',id,offset:0};
  assert.equal(run(read).ok,false);
  assert.equal(run(read,phone).data,'');
  assert.equal(run(read,other).ok,false);
  assert.equal(run({op:'remove',id},other).ok,false);
  assert.equal(run({op:'saved',id},phone).ok,true);
  assert.ok(run(begin).id);
  restart();
  assert.equal(fs.readdirSync(dir).length,2);
  assert.equal(run({op:'list'}).items[0].savedAt,1000);
  phone.boundAt++;
  assert.equal(run(read,phone).ok,false);
  assert.equal(run({...begin,deviceId:'fake'}).ok,false);
  const uploaded = run({...begin,deviceId:other.deviceId},phone);
  assert.equal(run({...finish,id:uploaded.id},phone).ok,true);
  assert.equal(run({op:'list'}).items[0].deviceId,phone.deviceId);
  assert.equal(run({op:'list'},other).items.length,0);
  tick(24*3600000);
  assert.equal(run({op:'list'}).items.length,0);
  run(begin);
  tick(3600000);
  run({op:'list'});
  assert.equal(fs.readdirSync(dir).length,0);
});
test('standalone private control ↔ encrypted paired phone, multiple chunks and simultaneous names', async t => {
  let app;
  const dir = directory(t, () => app?.close());
  process.env.CODEEX_HOME = process.env.CODEX_HOME = process.env.DSH_HOME = dir;
  const root = process.env.CODEEX_TEST_PAYLOAD || path.resolve(__dirname,'..');
  const host = await import(pathToFileURL(path.join(root,'desktop/host.mjs')));
  host.initialize({lan:false,discovery:false});
  const client = new EventEmitter();
  client.call = async () => ({data:[]});
  client.dispose = () => {};
  app = await host.start({allowTest:true,engine:{client,home:dir,newCwd:dir}});
  const devices = require(path.join(root,'lib/shared/credentials-entry.js')).credentialsEntry();
  const {instanceId} = JSON.parse(fs.readFileSync(path.join(dir,'data/relay.json')));
  function pair(permissions = ALL_PERMISSIONS) {
    const id = () => randomBytes(8).toString('hex');
    const phone = {deviceId:id(), keyId:id(), deviceKey:randomBytes(32).toString('base64url'),permissions};
    const {credential} = devices.issue(instanceId,{deviceId:phone.deviceId,name:'test'},id(),undefined,phone);
    return {...phone,credential};
  }
  const a = pair(), b = pair(), limited = pair(TIERS.readonly);
  const base = 'http://127.0.0.1:' + app.endpoint.port;
  const route = '/api/mobile/v1/transfer';
  const control = payload => host.query(app.endpoint, '/codeex/transfer', payload);
  async function mobile(payload,device=a,authDevice=device) {
    const keys = wire.deriveSessionKeys(Buffer.from(device.deviceKey,'base64url'));
    const raw = randomBytes(12), nonce = wire.b64url(raw), ts = Date.now();
    const sealed = wire.sealWithNonce(keys.up,raw,Buffer.from(JSON.stringify(payload)),wire.upAad('POST',route));
    const body = JSON.stringify({v:2,c:sealed.toString('base64')});
    const auth = wire.canonicalString({method:'POST',path:route,query:'',ts,nonce,bodyBytes:Buffer.from(body)});
    const response = await fetch(base+route,{method:'POST',body,headers:{
      'x-dsh-device-credential':authDevice.credential,'x-dsh-via':'lan','x-dsh-proto':'2',
      'x-dsh-key-id':device.keyId,'x-dsh-nonce':nonce,'x-dsh-ts':String(ts),'x-dsh-sig':wire.sign(keys.sig,auth),
      'content-type':'application/json',
    }});
    const message = await response.json();
    if (response.status === 401 || response.status === 403) return {ok:false,status:response.status};
    assert.equal(response.status,200);
    assert.equal(message.v,2);
    return JSON.parse(wire.open(keys.down,envelope.unwrapper(message),wire.downAad('POST',route,ts,nonce)));
  }
  const list = {op:'list'};
  assert.equal((await fetch(base+'/codeex/transfer',{method:'POST'})).status,404);
  assert.equal((await fetch(base+route,{method:'POST'})).status,401);
  assert.equal((await mobile(list,limited)).status,403);
  assert.equal((await mobile(list,a,b)).ok,false);
  assert.equal((await mobile(list)).ok,true);
  const transfer = async (send,receive,name,bytes) => {
    const start = await send({...begin,name,deviceId:a.deviceId,size:bytes.length});
    assert.ok(start.ok,JSON.stringify(start.error));
    const {id,chunkSize} = start;
    assert.equal((await receive(list)).items.some(i => i.id === id),false);
    for (let offset=0;offset<bytes.length;offset+=chunkSize) {
      const data = bytes.subarray(offset,offset+chunkSize).toString('base64');
      const result = await send({op:'write',id,offset,data});
      assert.equal(result.offset,Math.min(offset+chunkSize,bytes.length));
    }
    const done = await send({op:'finish',id,sha256:hash(bytes)});
    assert.equal(done.item.name,name);
    assert.equal((await mobile(list,b)).items.length,0);
    const item = (await receive(list)).items.find(i=>i.id===id);
    assert.equal(item.sha256,hash(bytes));
    const chunks = [];
    for (let offset=0;offset<item.size;) {
      const read = await receive({op:'read',id,offset});
      assert.ok(read.offset > offset);
      chunks.push(Buffer.from(read.data,'base64'));
      offset=read.offset;
    }
    assert.equal(hash(Buffer.concat(chunks)),item.sha256);
    assert.equal((await receive({op:'saved',id})).ok,true);
    assert.ok((await send(list)).items.find(i=>i.id===id).savedAt);
    assert.equal((await send({op:'remove',id})).ok,true);
  };
  await Promise.all([transfer(control,mobile,'测试 😁.apk',randomBytes(536002)),
    transfer(mobile,control,'测试 😁.apk',randomBytes(890114)),
    transfer(mobile,control,'空.pdf',Buffer.alloc(0)),
    transfer(control,mobile,'文档.docx',randomBytes(262144))]);
  assert.equal((await control(list)).items.length,0);
  await assert.rejects(host.query(app.endpoint,'/codeex/stop',{update:true}),{code:'HTTP_409'});
  if (process.env.CODEEX_TEST_PAYLOAD && process.env.CODEEX_TRANSFER_APK) {
    await t.test('Windows executable and Android task exchange a full APK via sealed requests', async () => {
      const run = require('node:vm').runInNewContext(
        fs.readFileSync(path.join(__dirname,'../android/src/transfer-task.js'),'utf8') + '\ncodeexTransferTask',
        {AbortController});
      const api = {
        base:url=>url, headers:()=>({}), unwrap:r=>r,
        request:async (url,opts)=>{ assert.equal(url,route); return mobile(JSON.parse(opts.body)); },
      };
      const program = path.join(dir,'service','Pilot.exe');
      fs.mkdirSync(path.dirname(program));
      fs.copyFileSync(path.join(root,'Pilot.exe'),program);
      const source = path.join(dir,'sample.apk'), destination = path.join(dir,'returned.apk');
      fs.copyFileSync(process.env.CODEEX_TRANSFER_APK,source);
      const bytes = fs.readFileSync(source), sha256 = hash(bytes), chunks = [];
      const files = {
        pick:async()=>({name:'return.apk',id:'up',size:bytes.length,sha256}),
        create:async()=>'down', close:async()=>{},
        read:async (_,offset,n)=>bytes.subarray(offset,offset+n).toString('base64'),
        write:async (_,offset,data)=>chunks.push(Buffer.from(data,'base64')),
        finish:async (_,sum)=>{assert.equal(sum,sha256); assert.equal(hash(Buffer.concat(chunks)),sum);},
      };
      const exec = require('node:util').promisify(require('node:child_process').execFile);
      await exec('powershell.exe',['-STA','-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',
        path.join(__dirname,'fixtures','TransferDrop.ps1')],{
        windowsHide:true,timeout:30000,cwd:dir,env:{...process.env,TRAY:program,PHONE:a.deviceId},
      });
      const dropped = (await mobile(list)).items;
      assert.deepEqual(dropped.map(i=>i.name).sort(),['sample.pdf','second.docx']);
      for (const i of dropped) {
        assert.equal(i.sha256,hash(fs.readFileSync(path.join(dir,i.name))));
        await mobile({op:'remove',id:i.id});
      }
      const windows = action => exec('powershell.exe',['-NoProfile','-NonInteractive','-Command', [
        "$ErrorActionPreference='Stop'",
        "$class=[Reflection.Assembly]::LoadFile($env:TRAY).GetType('Codeex.TransferFiles')",
        "$flags=[Reflection.BindingFlags]'Static,NonPublic'",
        "$token=[System.Threading.CancellationToken]::None",
        "$progress=[System.Progress[int]]::new()",
        action,
      ].join('\n')],{windowsHide:true,timeout:180000,cwd:dir,env:{
        ...process.env,TRAY:program,INPUT_APK:source,OUTPUT_APK:destination,PHONE:a.deviceId,
      }});
      await windows("$class.GetMethod('Send',$flags).Invoke($null,@($env:INPUT_APK,$env:PHONE,$token,$progress))");
      const [item] = (await run(api,files,list).promise).items;
      assert.equal(item.sha256,sha256);
      await run(api,files,{op:'save',item},()=>{}).promise;
      assert.ok((await control(list)).items[0].savedAt);
      await run(api,files,{op:'send'},()=>{}).promise;
      await windows([
        "$data=$class.GetMethod('Call',$flags).Invoke($null,@(@{op='list'}))",
        "$item=$data.items | Where-Object { $_.direction -eq 'toDesktop' }",
        "$class.GetMethod('Receive',$flags).Invoke($null,@($item.PSObject.BaseObject,$env:OUTPUT_APK,$token,$progress))",
      ].join('\n'));
      assert.equal(hash(fs.readFileSync(destination)),sha256);
      assert.ok((await mobile(list)).items.every(i=>i.savedAt));
    });
  }
});
