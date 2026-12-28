// Launched only by Test-BackgroundUpdate.ps1. All state and prompts are
// synthetic. Keep a real app-server turn open while the tray is replaced.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const os = require('node:os');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const { CodexClient } = require('../../../lib/mobile/codex/client.js');

async function main() {
  const root = path.resolve(process.argv[2]);
  assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
  assert.match(path.basename(root), /^pilot-check-[a-f0-9]+$/);
  const home = path.join(root,'isolated');
  assert.equal(process.env.CODEX_HOME, home);
  const entry = path.join(root,'Codeex','core-v1','Pilot.Bridge.exe');
  assert.equal(process.env.CODEX_CLI_PATH, entry);
  const seen = new Set();
  let checked = false;
  const server = http.createServer((req,res) => {
    req.resume();
    if (!req.url.endsWith('/responses')) return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type':'text/event-stream' });
    const payload = { type:'response.created', response:{id:'synthetic',status:'in_progress',output:[]} };
    res.write('event: response.created\ndata: ' + JSON.stringify(payload) + '\n\n');
    checked = true;
  });
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const env = { ...process.env };
  for (const k of Object.keys(env)) if (/^(OPENAI|CODEX_(?:APP|CLI|THREAD|API|SESSION|TOOL)|CHATGPT|AZURE_OPENAI)/i.test(k)) delete env[k];
  const pc = new CodexClient({ command:entry, cwd:root, env, args:['app-server', '--analytics-default-enabled'] });
  let phone;
  const mark = name => fs.writeFileSync(path.join(root,name),'ok');
  const wait = async fn => {
    const until = Date.now()+150000;
    while (!fn()) {
      if(Date.now()>until || fs.existsSync(path.join(root,'stop'))) throw Error('test cancelled');
      await delay(100);
    }
  };
  try {
    fs.writeFileSync(path.join(home,'config.toml'), [
      'model_provider = "fixture"', 'model = "gpt-5.4"', 'sandbox_mode = "read-only"',
      'approval_policy = "on-request"', '[model_providers.fixture]', 'name = "local test"',
      'base_url = "http://127.0.0.1:' + server.address().port + '/v1"', 'wire_api = "responses"',
      'request_max_retries = 0','stream_max_retries = 0','[analytics]','enabled = false',
      '[feedback]','enabled = false',
    ].join('\n'));
    const { thread } = await pc.call('thread/start',{cwd:root, sandbox:'read-only',approvalPolicy:'never', historyMode:'paginated'});
    const threadId = thread.id;
    const pid = pc.child.pid;
    const { turn } = await pc.call('turn/start',{threadId,input:[{type:'text',text:'isolated desktop'}]});
    await wait(()=>checked);
    mark('desktop-ready');
    await wait(()=>fs.existsSync(path.join(root,'verify')));
    const record = JSON.parse(fs.readFileSync(path.join(root,'Codeex','installed.json'),'utf8'));
    assert.match(record.service,/^service-\d{8}-\d{6}-\d{3}$/);
    const mobile = path.join(root,'Codeex',record.service,'Pilot.Bridge.exe');
    phone = new CodexClient({command:mobile,args:['--codeex-mobile'],cwd:root,env});
    const page = await phone.call('thread/turns/list',{threadId,itemsView:'notLoaded',sortDirection:'desc',limit:1});
    assert.equal(page.data[0].id,turn.id);
    assert.equal(page.data[0].status,'inProgress');
    pc.on('notification',(method,p)=>{
      if(method==='item/completed' && p.threadId===threadId && p.turnId===turn.id &&
          p.item?.type==='userMessage' && p.item.content?.[0]?.text==='handoff') seen.add(p.item.id);
    });
    const result = await phone.call('turn/steer',{threadId,expectedTurnId:turn.id,
      input:[{type:'text',text:'handoff'}],clientUserMessageId:'mobile:fixture'});
    assert.equal(result.turnId,turn.id);
    await wait(()=>seen.size);
    assert.equal(seen.size,1);
    assert.equal(pc.child.pid,pid);
    assert.equal(pc.child.exitCode,null);
    await pc.call('turn/interrupt',{threadId,turnId:turn.id});
    mark('verified');
  } finally {
    phone?.dispose(); pc.dispose();
    server.closeAllConnections();
    server.close();
  }
}
main().catch(e=>{ console.error(e.code || e.name, e.message);process.exitCode=1; });
