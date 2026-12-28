'use strict';
const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os'), path = require('node:path'), fs = require('node:fs');
const { EventEmitter } = require('node:events');
const { randomBytes } = require('node:crypto');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'codeex-independent-'));
process.env.CODEEX_HOME = process.env.CODEX_HOME = temp;
const saved = () => JSON.parse(fs.readFileSync(path.join(temp, 'data', 'relay.json')));
const uuid = '11111111-1111-4111-8111-111111111111';
let host, panel, app, own, foreign;
class Model extends EventEmitter {
  async call(method) {
    if (method === 'thread/list') return { data: [{ id: uuid, cwd: temp, source: 'cli', name: 'One' }] };
    if (method === 'project/list') return {data:[]};
    if (method === 'model/list') return {data:[{model:'demo',displayName:'Demo'}]};
    if (method === 'config/read') return {config:{model:'demo'}};
    if (method === 'thread/start') return {thread:{id:'22222222-2222-4222-8222-222222222222', cwd:temp}};
    throw new Error('Unsupported sandbox operation');
  }
  dispose() {}
}
const engine = {client:new Model(),home:temp,newCwd:temp};
const control = (route, data) => host.query(null,route,data);
function http(route, headers = {}) {
  return fetch('http://127.0.0.1:' + app.endpoint.port + route,
    {headers,redirect:'error',signal:AbortSignal.timeout(5000)});
}
before(async () => {
  host = await import('../desktop/host.mjs');
  panel = await import('../desktop/panel.mjs');
});
after(async () => {
  if (app) await app.close();
  if (path.dirname(temp) === os.tmpdir() && path.basename(temp).startsWith('codeex-independent-')) {
    await fs.promises.rm(temp,{recursive:true,maxRetries:8,retryDelay:150});
  }
});

test('fresh independent identity never imports paired devices or history keys', async () => {
  const foreignState = {instanceId:'separate',name:'DSH',relayUrls:[],lanPort:51888,
    pairingTicket:'source',historyKey:'other',lanSecret:'not-used',publicRelayFallback:true};
  assert.ok(host.initialize({relay:foreignState,lan:false,discovery:false}));
  const original = saved();
  for (const k of ['instanceId','pairingTicket','historyKey','lanSecret','lanPort','name']) {
    assert.ok(original[k] && original[k] !== foreignState[k], k);
  }
  assert.equal(original.publicRelayFallback,false);
  assert.equal(host.initialize({relay:{ ...foreignState,relayUrls:['https://not-used.invalid'] }}),false);
  assert.ok(saved().instanceId === original.instanceId && saved().relayUrls.length === 0);
  assert.throws(() => host.initialize({relay:original}),{code:'CHECK_EXISTING_IDENTITY'});
  app = await host.start({allowTest:true,engine});
  const devices = require('../lib/shared/credentials-entry.js').credentialsEntry();
  const id = () => randomBytes(8).toString('hex');
  own = devices.issue(original.instanceId,{deviceId:id(),name:'test phone'},id());
  foreign = devices.issue(foreignState.instanceId,{deviceId:id(),name:'other phone'},id());
  assert.ok(own.credential && foreign.credential && own.credential !== foreign.credential);
});
test('second service cannot share the same data home; service diagnostics are anonymous', async () => {
  await assert.rejects(host.start({engine}), {code:'ALREADY_RUNNING'});
  const info = await control('/codeex/status');
  assert.ok(info.ready && info.sessions === 1 && info.engine === 'codex');
  assert.ok(!JSON.stringify(info).includes(uuid));
  assert.equal((await control('update/status')).data.autoUpdate,false);
});
test('a paired mobile identity cannot control the Windows service', async () => {
  for (const route of ['/codeex/panel','/codeex/qr','/codeex/status','/codeex/update-status','/api/relay/config','/api/relay/devices']) {
    assert.equal((await http(route,{'x-dsh-device-credential':own.credential})).status,404);
    assert.equal((await http(route,{'x-codeex-control':app.endpoint.key,origin:'https://example.invalid'})).status,404);
    assert.equal((await http(route,{'x-codeex-control':app.endpoint.key,'x-dsh-via':'relay'})).status,404);
  }
});
test('another instance cannot read Codex sessions with its own valid credential', async () => {
  const request = credential => http('/api/mobile/v1/sessions',{'x-dsh-device-credential':credential});
  assert.equal((await request(foreign.credential)).status,401);
  const { authOutcome } = require('../lib/mobile/auth.js');
  const authenticate = token => authOutcome({headers:{'x-dsh-device-credential':token}});
  assert.equal(authenticate(foreign.credential).ok,false);
  assert.equal(authenticate(own.credential).ok,true);
  // Never treat an unsealed session read as successful, even on loopback.
  assert.ok([400,401,403].includes((await request(own.credential)).status));
  const snap = await control('/codeex/panel');
  assert.equal(snap.devices.length,1);
  assert.ok(!JSON.stringify(snap).includes(own.credential) && !JSON.stringify(snap).includes(saved().pairingTicket));
  assert.ok(!Object.hasOwn(snap,'pairingCode'));
});
test('default session and model catalog work without a DSH session', async () => {
  const {callSessions} = require('../lib/mobile/rpc.js');
  assert.equal((await callSessions(app.ctx,'models',{sessionId:''})).result.ok,true);
  const create = await callSessions(app.ctx,'create',{});
  assert.ok(create.result.ok && create.result.value.sessionId.startsWith('codex-'));
  assert.equal((await callSessions(app.ctx,'create',{workspaceId:'dsh-project'})).result.ok,false);
  assert.equal((await callSessions(app.ctx,'history',{sessionId:'dsh-session'})).result.ok,false);
  assert.equal((await callSessions({},'history',{sessionId:'codex-'+uuid})).result.ok,false);
});
test('streams reject sessions belonging to the other service before opening any SSE connection', async () => {
  const {handleStream} = require('../lib/mobile/stream.js');
  for (const [context,id] of [[{},'codex-'+uuid],[app.ctx,'other']]) {
    const res = {setHeader(){},writeHead(n){this.statusCode=n;},end(){}};
    await handleStream(context,{url:'/api/mobile/v1/session/stream?sessionId='+id,headers:{}},res);
    assert.equal(res.statusCode,404);
  }
});
test('configuration is isolated; credentials stay with the original relay', async () => {
  const base = {relayUrls:['https://one.example.com'],pairing:true,lan:true};
  const kept = panel.makeConfig(base,base);
  assert.ok(!Object.hasOwn(kept,'registerSecret') && !Object.hasOwn(kept,'license'));
  const next = panel.makeConfig({...base,relayUrls:['https://two.example.com/']},base);
  assert.equal(next.registerSecret,'');
  assert.equal(next.license,'');
  assert.deepEqual(next.relayUrls,['https://two.example.com']);
  for (const invalid of ['https://user:pass@test.invalid','https://test.invalid?token=no','file:///path','missing','https://a\\b']) {
    assert.throws(() => panel.addresses([invalid]), {code:'INVALID_PANEL_REQUEST'});
  }
  await assert.rejects(control('/codeex/config',{lan:false,relayUrls:[],pairing:true}),{code:'HTTP_400'});
  assert.ok(saved().relayUrls.length === 0);
});
test('device permission and revocation are scoped to the paired instance', async () => {
  const change = (id,tier) => control('devices/permissions',{deviceId:id,tier});
  await assert.rejects(change(foreign.deviceId,'readonly'),{code:'HTTP_404'});
  await assert.rejects(change(own.deviceId,'not-a-tier'),{code:'HTTP_400'});
  await change(own.deviceId,'readonly');
  assert.equal((await control('/codeex/panel')).devices[0].tier,'readonly');
  await change(own.deviceId,'full');
  const before = saved();
  await control('regenerate',{});
  assert.ok(saved().pairingTicket !== before.pairingTicket);
  await control('devices/revoke',{deviceId:own.deviceId});
  assert.equal((await control('/codeex/panel')).devices.length,0);
  assert.equal((await http('/api/mobile/v1/sessions',{'x-dsh-device-credential':own.credential})).status,401);
  const devices = require('../lib/shared/credentials-entry.js').credentialsEntry();
  assert.ok(devices.lookup(foreign.credential,'separate') && !devices.lookup(foreign.credential,'separate').revokedAt);
});
test('shutdown waits for mobile turns, queued sends and pending desktop project writes', async () => {
  const rt = require('../lib/mobile/codex/registry.js').runtimeOf(app.ctx);
  for (const jobs of [rt.active, rt.creating, rt.sidebarWrites, rt.pendingInputs]) {
    jobs.set(uuid,{});
    try { await assert.rejects(control('/codeex/stop',{}),{code:'HTTP_409'}); }
    finally { jobs.delete(uuid); }
  }
  assert.equal((await control('/codeex/panel')).engine,'codex');
});

test('background switch keeps compatible desktop turns but never detaches phone work or transfers', async () => {
  const rt = require('../lib/mobile/codex/registry.js').runtimeOf(app.ctx);
  const desktop = { owners: new Map([[uuid, { turnId:'test' }]]), shared:true };
  const snapshot = { ...rt, client:{ shared:true, ready:Promise.resolve() } };
  assert.equal(host.canSwitch(snapshot,desktop,1),true);
  assert.equal(host.canSwitch(snapshot,desktop,2),false);
  assert.equal(host.canSwitch(snapshot,{...desktop,failed:true},1),false);
  assert.equal(host.canSwitch(snapshot,{...desktop,shared:false},1),false);
  assert.equal(host.canSwitch({...snapshot,client:{shared:true}},desktop,1),false);
  assert.equal(host.canSwitch(snapshot,desktop,1,1),false);
  assert.equal(host.canSwitch({...snapshot,transfers:{busy:()=>true}},desktop,1),false);
  for (const pending of [rt.active,rt.creating,rt.sidebarWrites,rt.pendingInputs,rt.cards,rt.asyncQuestions.sessions]) {
    pending.set(uuid,{});
    try {
      assert.equal(host.canSwitch(snapshot,desktop,1),false);
      await assert.rejects(control('/codeex/stop',{update:true,protocol:1}),{code:'HTTP_409'});
    } finally { pending.delete(uuid); }
  }
  rt.locks.add(uuid);
  try { assert.equal(host.canSwitch(snapshot,desktop,1),false); } finally { rt.locks.delete(uuid); }
  await assert.rejects(control('/codeex/stop',{update:true,protocol:99}),{code:'HTTP_409'});
  const state=await control('/codeex/update-status');
  assert.equal(state.protocol,1);
  assert.equal(state.idle,true);
  assert.equal(state.trial,false);
  assert.equal(JSON.stringify(state).includes(uuid),false);
});

test('relay A and relay B accept independent registrations; one can drop without disturbing the other',
  { timeout: 45000 }, async () => {
    const {startFakeRelay} = require('./fake-relay.cjs');
    const {fork} = require('node:child_process');
    const {once} = require('node:events');
    const a = await startFakeRelay(), b = await startFakeRelay();
    const otherHome = path.join(temp,'peer');
    const peer = fork(path.join(__dirname,'fixtures','codeex-peer.cjs'),[b.url],{
      windowsHide:true, silent:true, execArgv:[],
      env:{...process.env,CODEEX_HOME:otherHome,CODEX_HOME:otherHome},
    });
    peer.stdout.resume();
    peer.stderr.resume();
    const until = async predicate => {
      for(let count=0; count<100;count++) {
        if (await predicate()) return;
        await new Promise(done=>setTimeout(done,120));
      }
      assert.fail('Timed out waiting for a local test relay');
    };
    const registered = relay => relay.connections.some(c=>!c.closed && c.registrations.length>0);
    try {
      const change = await control('/codeex/config',{relayUrls:[a.url],lan:false,pairing:true});
      assert.equal(change.ok,true);
      await until(()=>registered(a) && registered(b));
      await until(async()=>(await control('/codeex/panel')).relay==='connected');
      const second = JSON.parse(fs.readFileSync(path.join(otherHome,'data','relay.json')));
      assert.ok(second.instanceId!==saved().instanceId);
      assert.ok(second.relayUrl===b.url && saved().relayUrl===a.url && a.url!==b.url);
      const active = a.connections.find(c=>!c.closed && c.registrations.length);
      b.fail();
      await until(()=>!registered(b));
      assert.ok(!active.closed && (await control('/codeex/panel')).relay==='connected');
      await control('/codeex/config',{relayUrls:[],lan:true,pairing:true});
      assert.equal((await control('/codeex/panel')).relayUrls.length,0);
      assert.ok(JSON.parse(fs.readFileSync(path.join(otherHome,'data','relay.json'))).relayUrl===b.url);
      const files=fs.readdirSync(path.join(temp,'data'),{recursive:true});
      assert.deepEqual(files.filter(name=>/\.(?:exe|download)$|(?:^|[\\/])(?:cloudflared|dsh-tailcat-host)$/i.test(name)
        && fs.statSync(path.join(temp,'data',name)).isFile()),[]);
      const state = await control('status');
      assert.ok(!state.tailcat?.running && !state.p2p?.running && !state.cloudflare?.running);
      assert.equal(saved().publicRelayFallback,false);
    } finally {
      if (peer.exitCode===null && peer.signalCode===null) {
        const done = once(peer,'exit');
        const timeout = setTimeout(()=>peer.kill(),6500);
        if (peer.connected) peer.send('stop');
        await done;
        clearTimeout(timeout);
      }
      await Promise.all([a.close(),b.close()]);
    }
  });
