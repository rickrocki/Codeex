'use strict';

// A disposable Pilot desktop host. Only the model and its catalog are simulated.
// All /api/mobile/v1 routes, delivery receipts, stream frames and disk I/O are real.
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { EventEmitter } = require('node:events');
const { pathToFileURL } = require('node:url');
const home = path.resolve(process.argv[2]);
if (!fs.existsSync(path.join(home, 'interop-test'))) throw new Error('Temporary test directory required');
process.env.CODEEX_HOME = process.env.CODEX_HOME = process.env.DSH_HOME = home;
const repo = path.resolve(__dirname, '../..');
const directory = path.join(home, '旅行计划');
fs.mkdirSync(directory, { recursive: true });
if (fs.existsSync(path.join(home,'git-test'))) {
  // The demo never uses a parent repository or the developer's remote.
  const {execFileSync} = require('node:child_process');
  const git = (...args) => execFileSync('git',args,{cwd:directory,windowsHide:true,stdio:'pipe'});
  git('init','--initial-branch=main');
  git('config','--local','user.name','Pilot QA');
  git('config','--local','user.email','pilot@example.invalid');
  git('config','--local','commit.gpgsign','false');
  git('config','--local','core.autocrlf','false');
  git('config','--local','core.hooksPath',path.join(home,'no-hooks'));
  fs.writeFileSync(path.join(directory,'日程.md'),'出发\n星期六\n回家\n');
  git('add','日程.md');
  git('commit','-m','安排出发日期');
  fs.writeFileSync(path.join(directory,'日程.md'),'出发\n星期日\n回家\n');
}
const project = { id: randomUUID(), name: '旅行计划', roots: [{ path: directory }], updatedAt: Date.now() };
const sessions = new Map();
const histories = new Map();
const file = path.join(directory, '旅行清单（测试）.txt');

function add(name, reply) {
  const id = randomUUID(), at = Math.floor(Date.now() / 1000);
  const row = { id, name, source: 'vscode', model: 'gpt-5.4', effort: 'high', preview: name,
    createdAt: at - 99, updatedAt: at, cwd: directory, projectId: project.id, status: { type: 'idle' } };
  sessions.set(id, row);
  histories.set(id, reply ? [{
    id: randomUUID(), status: 'completed', itemsView: 'full', startedAt: at - 4, completedAt: at, items: [
      { type: 'userMessage', id: randomUUID(), content: [{ type: 'text', text: '请做一个清单' }] },
      { type: 'agentMessage', id: randomUUID(), text: reply }
    ]
  }] : []);
  return row;
}

fs.writeFileSync(file, Buffer.alloc(65536 * 2, 71));
add('周末出行', '行程已整理。[旅行清单](' + file.replaceAll('\\', '/') + ')');
add('本周食谱', '周一到周五的午餐');

class Runtime extends EventEmitter {
  async call(method, args = {}) {
    switch (method) {
      case 'thread/list': return { data: Array.from(sessions.values()) };
      case 'thread/start': return { thread: add('', '') };
      case 'thread/resume':
      case 'thread/read': return { thread: sessions.get(args.threadId) };
      case 'thread/turns/list': return { data: histories.get(args.threadId) || [] };
      case 'thread/unsubscribe':
      case 'thread/name/set': return {};
      case 'thread/sample': return { text: '', sourceTurnId: args.expectedTurnId };
      case 'project/list': return { data: [project] };
      case 'config/read': return { config: { sandbox_mode: 'workspace-write', model: 'gpt-5.4' } };
      case 'model/list': return { data: [{ model: 'gpt-5.4', displayName: 'GPT-5.4', isDefault: true,
        defaultReasoningEffort: 'high', supportedReasoningEfforts: ['low', 'medium', 'high', 'persistent'].map(reasoningEffort => ({ reasoningEffort })) }] };
      case 'turn/start': {
        const thread = sessions.get(args.threadId);
        fs.appendFileSync(path.join(home, 'turns.txt'), args.clientUserMessageId + '\n');
        const user = { type: 'userMessage', id: randomUUID(), content: args.input, clientId: args.clientUserMessageId };
        const turn = { id: randomUUID(), status: 'inProgress', startedAt: Math.floor(Date.now()/1000), itemsView: 'full', items: [user] };
        const emit = (event, payload) => this.emit('notification', event, { threadId: args.threadId, turnId: turn.id, ...payload });
        thread.status = { type: 'active' };
        histories.get(args.threadId).unshift(turn);
        emit('turn/started', { turn });
        emit('item/completed', { item: user });
        setTimeout(() => {
          const answer = { type: 'agentMessage', phase: 'final_answer', id: randomUUID(), text: '已添加到清单。' };
          turn.items.push(answer);
          emit('item/completed', { item: answer });
          thread.status = { type: 'idle' };
          turn.status = 'completed';
          turn.completedAt = turn.startedAt + 1;
          emit('turn/completed', { turn });
        }, 850);
        return { turn };
      }
      default: throw new Error('Unsupported test operation: ' + method);
    }
  }
  dispose() {}
}

async function main() {
  const host = await import(pathToFileURL(path.join(repo,'desktop/host.mjs')));
  host.initialize({ name: 'Codex · 兼容性测试', lan: false, discovery: false });
  const desktop = {
    status: async () => ({ connected: true, owners: new Map() }),
    prediction: async (id, turn) => ({ sourceTurnId: turn, text: '继续整理' })
  };
  const harness=fs.existsSync(path.join(home,'local-agent')) ? require('./local-agent.cjs')(home) : undefined;
  const app = await host.start({ allowTest: true, engine: { client: new Runtime(), desktop, home, newCwd: directory, settingsFile: null,harness } });
  if (fs.existsSync(path.join(home,'git-test'))) {
    // Git routes require an explicit host registration, independent of the session catalog.
    app.ctx.get('apiProxy').workspace.list = async () => ({
      result: { ok:true, value:{ items:[{
        workspaceId:'git-qa', title:'版本管理', path:directory, sessionIds:[]
      }] } }
    });
  }
  if (fs.existsSync(path.join(home,'mixed'))) require('./mixed.cjs').install(app.ctx, home);
  if (fs.existsSync(path.join(home,'mixed'))) {
    // Simulate the handler's dual-provider configuration for the SSE exercise.
    // Windows in standalone Codex mode deliberately returns 404 for non-Codex streams.
    if (fs.existsSync(path.join(home,'mixed-events'))) {
      require('../../lib/mobile/codex/registry.js').runtimeOf(app.ctx).independent=false;
      app.ctx.apiProxy.events.mux = require('./mixed.cjs').frames;
    }
    app.ctx.textToSpeech = {
      resolve({text}) { return text; },
      async *synthesize(input) { yield Buffer.alloc(960, input.length); }
    };
  }
  const { pairingPayload, pairingText } = require('../../lib/relay/pairing-payload.cjs');
  const config = JSON.parse(fs.readFileSync(path.join(host.data,'relay.json'),'utf8'));
  const { payload } = pairingPayload(config,app.endpoint.port);
  payload.lanUrls = ['http://127.0.0.1:' + app.endpoint.port];
  delete payload.directUrl;
  payload.ipv6Candidates = [];
  fs.writeFileSync(path.join(home,'invite.tmp'), pairingText(payload));
  fs.renameSync(path.join(home,'invite.tmp'), path.join(home,'invite.txt'));
  let seeded = false;
  const poll = setInterval(async () => {
    if (fs.existsSync(path.join(home,'done'))) {
      clearInterval(poll);
      harness?.close();
      await app.close();
      process.exit(0);
    }
    if (seeded) return;
    const devices = require('../../lib/shared/credentials-entry.js').credentialsEntry().listDevices(config.instanceId);
    if (!devices.length) return;
    const store = require('../../lib/mobile/codex/registry.js').runtimeOf(app.ctx).transfers;
    const data = Buffer.from('手机接收测试');
    const begin = store.run({ op: 'begin', deviceId: devices[0].deviceId, name: '测试.txt', size: data.length });
    if (!begin.ok) return;
    store.run({ op: 'write', id: begin.id, data: data.toString('base64'), offset: 0 });
    store.run({ op: 'finish', id: begin.id, sha256: require('node:crypto').createHash('sha256').update(data).digest('hex') });
    seeded = true;
  }, 60);
  setTimeout(async () => { await app.close(); process.exit(1); }, 180000).unref();
}
main().catch(e => { console.error(e.stack); process.exit(1); });
