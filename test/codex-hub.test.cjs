'use strict';

// This suite uses disposable desktop projects, a paired-device fixture and the
// real encrypted mobile action route. No Desktop launcher, model or real chat.
const { after, test } = require('node:test');
const assert = require('node:assert/strict');
const { randomBytes, randomUUID } = require('node:crypto');
const { EventEmitter, once } = require('node:events');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const base = fs.mkdtempSync(path.join(os.tmpdir(), 'aihub-extension-'));
process.env.DSH_HOME = base;
after(async () => {
  assert.equal(path.dirname(base), path.resolve(os.tmpdir()));
  assert.match(path.basename(base), /^aihub-extension-[\w-]+$/);
  await fs.promises.rm(base, { recursive: true, maxRetries: 5 });
});

const { installCodex } = require('../lib/mobile/codex/runtime.js');
const { sessionOf, projectWorkspace, WORKSPACE, runtimeOf } = require('../lib/mobile/codex/registry.js');
const { slug, installWorkspaceAction, connectionView } = require('../lib/mobile/codex/hub.js');
const extensions = require('../lib/mobile/extensions.js');
const { createGuarded } = require('../lib/mobile/guarded.js');
const { ALL_PERMISSIONS, hasPermission, resolvePermission } = require('../lib/mobile/permissions.js');
const envelope = require('../lib/shared/e2ee-request.js');
const wire = require('../lib/shared/e2ee.js');

const route = '/api/mobile/v1/extension/action';
const api = value => ({ result: { ok: true, value } });
const plain = text => ({ type: 'text', text });
const hostChat = { sessionId: 'dsh-session', service: 'dsh' };
const ids = Array.from({ length: 7 }, () => randomUUID());
const [project, legacy, assigned, omitted, unassigned, owner, remote] = ids;
const chat = { sessionId: sessionOf(assigned), service: 'codex' };
const history = Array.from({ length: 25 }, (_, index) => ({
  id: 'step-' + index, status: 'completed', startedAt: index + 1, completedAt: index + 2,
  items: [
    { type: 'userMessage', id: 'u', content: [plain('user-' + index)] },
    { type: 'reasoning', id: 'hidden', text: 'internal-note' },
    { type: 'agentMessage', id: 'a', text: 'response-' + index },
  ],
}));

class Fixture extends EventEmitter {
  constructor(home) {
    super();
    this.home = home;
    this.calls = [];
    this.root = path.join(home, 'First project');
    this.second = path.join(home, 'Second root');
    fs.mkdirSync(this.root);
    fs.mkdirSync(this.second);
    fs.writeFileSync(path.join(home, '.codex-global-state.json'), JSON.stringify({
      'local-projects': { [legacy]: { id: legacy, name: 'A project', rootPaths: [this.root, this.second] } },
      'project-order': [legacy],
      'thread-project-assignments': { [assigned]: { projectKind: 'local', projectId: legacy },
        [remote]: { projectKind: 'ssh', projectId: legacy } },
      'projectless-thread-ids': [unassigned],
      'app-server-project-id-by-legacy-project-id-by-host': { local: { [legacy]: project } },
      'ignored-field': 'unrelated-private-data',
    }));
  }
  async call(method, params) {
    this.calls.push({ method, params });
    const threadId = params.threadId;
    switch (method) {
      case 'project/list': return { data: [{ id: project, name: 'A project', roots: [{ path: this.root }, { path: this.second }] }] };
      case 'thread/list': return { data: [assigned, omitted, unassigned, owner, remote].map((id, i) => ({
        id, name: 'Chat ' + i, source: 'appServer', cwd: [this.home, this.second, this.root, this.home, this.root][i],
        updatedAt: 1000 + i, projectId: null,
      })) };
      case 'thread/turns/list': return { data: history };
      case 'config/read': return { config: { model: 'local', sandbox_mode: 'read-only' } };
      case 'thread/start': return { thread: { id: randomUUID(), createdAt: 123 } };
      case 'thread/resume': return { thread: { id: threadId } };
      case 'turn/start': {
        const turn = { id: 'live-turn', status: 'inProgress' };
        this.emit('notification', 'turn/started', { threadId, turn });
        this.emit('notification', 'item/completed', { threadId, turnId: turn.id,
          item: { type: 'userMessage', id: 'live-input', content: params.input } });
        return { turn };
      }
      case 'turn/steer': return { turnId: 'live-turn' };
      case 'turn/interrupt':
        this.emit('notification', 'turn/completed', { threadId, turn: { id: 'live-turn', status: 'interrupted' } });
        return {};
      default: throw new Error('Unknown mock method');
    }
  }
  ask(method, params) {
    const context = { ...params, threadId: assigned, turnId: 'live-turn', itemId: 'question' };
    return new Promise(resolve => this.emit('request', method, context, (value, error) => resolve(error || value), randomUUID()));
  }
  dispose() {}
}

async function fixture(t) {
  const home = fs.mkdtempSync(path.join(base, 'home-'));
  const plugin = path.join(home, 'node_modules', 'dsh-mobile-plugin');
  fs.cpSync(path.join(__dirname, '..', 'extensions', 'workspaces'), path.join(plugin, 'extensions', 'workspaces'),
    { recursive: true });
  fs.copyFileSync(path.join(__dirname, '..', 'package.json'), path.join(plugin, 'package.json'));
  const client = new Fixture(home);
  const host = [];
  const steers = [];
  const summary = { sessionId: hostChat.sessionId, projections: { values: { title: 'DSH sample' } }, running: true };
  const ctx = {
    get: key => key === 'dshMobilePluginRuntime' ? { status: () => ({ profileNodeModules: path.dirname(plugin) }) } : undefined,
    apiProxy: {
      workspace: { list: async () => api({ items: [
        { workspaceId: 'dsh-project', title: 'DSH project', sessionIds: [hostChat.sessionId] },
        { workspaceId: 'dsh-root', title: 'default-workspace', sessionIds: [] },
      ] }) },
      sessions: {
        list: async () => api({ items: [summary, { sessionId: 'dsh-default' },
          { sessionId: 'dsh-child', origin: 'subagent', parentSessionId: hostChat.sessionId }] }),
        history: async () => api({ events: [{ type: 'user/message', seq: 1, time: 3000,
          data: { turn: 1, id: 'dsh-msg', role: 'user', content: [plain('Hello DSH')] } }] }),
        create: async r => { host.push(r); return api({ sessionId: 'new-' + host.length }); },
        prompt: async r => { host.push(r); return api({}); },
        cancel: async r => { host.push(r); return api({}); },
      },
      respond: async r => { host.push(r); return { accepted: true }; },
    },
  };
  const desktop = {
    status: async () => ({ connected: true, owners: new Map([[owner, { turnId: 'desktop-live' }]]) }),
    steer: async (...args) => steers.push(args),
  };
  const dispose = installCodex(ctx, { client, home, newCwd: home, settingsFile: null, desktop,
    connection: () => ({ name: 'Laptop', relayUrls: ['wss://relay.example.test/path?query=private-url-data'] }) });
  const uninstall = installWorkspaceAction(ctx);
  assert.ok(runtimeOf(ctx).extension.registered);
  const records = [
    ALL_PERMISSIONS, ['view', 'files.read', 'files.write'], ['view', 'files.read'], ALL_PERMISSIONS,
  ].map((permissions, index) => ({
    deviceId: 'test-' + index, deviceKey: randomBytes(32).toString('base64url'), permissions,
  }));
  const identify = req => records[Number(req.headers['x-fixture-device'])];
  const handler = createGuarded(ctx, req => ({ ok: !!identify(req), record: identify(req) }), null, {
    permission: { resolve: resolvePermission, has: hasPermission },
    envelope: { keyFor: id => records.find(r => r.deviceId === id), readBody: envelope.readRawBody },
  })(extensions.handleExtensionAction);
  const server = http.createServer(handler);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    server.closeAllConnections();
    server.close();
    uninstall();
    dispose();
    extensions.resetHostActions();
  });
  const request = async (params, device = 0, extra = {}) => {
    const record = records[device] || records[0];
    const keys = wire.deriveSessionKeys(Buffer.from(record.deviceKey, 'base64url'));
    const nonceBytes = randomBytes(12);
    const nonce = wire.b64url(nonceBytes);
    const ts = Date.now();
    const data = Buffer.from(JSON.stringify({ extension: slug, action: 'workspace', params, ...extra }));
    const sealed = wire.sealWithNonce(keys.up, nonceBytes, data, wire.upAad('POST', route));
    const body = JSON.stringify({ v: 2, c: sealed.toString('base64') });
    const auth = wire.canonicalString({ method: 'POST', path: route, query: '', ts, nonce, bodyBytes: Buffer.from(body) });
    // Node fetch rejects some ephemeral ports that Windows can assign here.
    const post = http.request({
      hostname: '127.0.0.1', port: server.address().port, path: route, method: 'POST', headers: {
        'x-fixture-device': String(device), 'x-dsh-via': 'lan', 'x-dsh-proto': '2', 'x-dsh-key-id': record.deviceId,
        'x-dsh-nonce': nonce, 'x-dsh-ts': String(ts), 'x-dsh-sig': wire.sign(keys.sig, auth),
      },
    });
    const received = once(post, 'response');
    post.end(body);
    const [response] = await received;
    const chunks = [];
    for await (const chunk of response) chunks.push(chunk);
    const raw = JSON.parse(Buffer.concat(chunks));
    const status = response.statusCode;
    if (status === 401 || status === 403) return { status, ...raw };
    assert.equal(status, 200);
    assert.equal(raw.v, 2);
    const result = JSON.parse(wire.open(keys.down, envelope.unwrapper(raw), wire.downAad('POST', route, ts, nonce)));
    assert.equal(result.ok, true);
    return result.result;
  };
  return { request, ctx, client, host, summary, steers, uninstall, pluginsRoot: path.dirname(plugin) };
}

test('the installed workspace extension is discoverable and downloadable with its own host action', async t => {
  const { ctx, pluginsRoot } = await fixture(t);
  const { listThirdParty, handleCatalogArchive } = require('../lib/mobile/extension-catalog.js');
  const [entry] = listThirdParty(pluginsRoot);
  assert.equal(entry.slug, slug);
  assert.equal(entry.sourcePackage, 'dsh-mobile-plugin');
  assert.ok(entry.capabilities.includes('host.action'));
  for (const file of ['app.js', 'app.css', 'index.html', 'manifest.json']) {
    assert.ok(entry.files.some(f => f.path === file), file);
  }
  assert.deepEqual(extensions.actionsFor(entry.slug), ['workspace']);
  let archive;
  const res = { writeHead: code => assert.equal(code, 200), end: data => { archive = JSON.parse(data); } };
  await handleCatalogArchive(ctx, { url: '/?slug=' + entry.slug }, res, path.join(base, 'empty-catalog'), pluginsRoot);
  assert.equal(archive.slug, entry.slug);
  const bytes = Buffer.from(archive.content, 'base64');
  assert.equal(bytes.byteLength, archive.size);
  assert.equal(bytes.readUInt32LE(0), 0x04034b50);
});

test('pairing guard, action declaration, per-device permissions and unsupported actions', async t => {
  const { request, host, client, uninstall } = await fixture(t);
  assert.deepEqual(extensions.actionsFor(slug), ['workspace']);
  assert.equal((await request({ op: 'list' }, 99)).status, 401);
  assert.equal((await request({ op: 'list' }, 2)).status, 403);
  assert.equal((await request({ op: 'list' }, 0, { action: 'exec' })).status, 403);
  assert.equal((await request({ op: 'list' }, 0, { extension: 'other' })).status, 403);
  assert.deepEqual((await request({ op: 'list' }, 1)).rights, { send: false, create: false, approve: false });
  for (const op of ['new', 'send', 'stop', 'answer', 'approve']) {
    const result = await request({ ...chat, op, workspaceId: WORKSPACE, requestId: 'limited-id', text: 'restricted',
      __dshRecord: { permissions: ALL_PERMISSIONS } }, 1);
    assert.equal(result.code, 'forbidden');
  }
  assert.equal((await request({ ...chat, op: 'hidden' })).ok, false);
  assert.equal((await request({ ...chat, service: 'dsh', op: 'send', text: 'wrong owner', requestId: 'mixed-app' })).ok, false);
  assert.equal(host.length, 0);
  assert.ok(!client.calls.some(c => ['turn/start', 'thread/start', 'turn/steer'].includes(c.method)));
  uninstall();
  assert.equal((await request({ op: 'list' })).status, 403);
});

test('Codex assignments, multi-root inference, projectless threads and DSH fallback stay separate', async t => {
  const { request } = await fixture(t);
  const list = await request({ op: 'list', fresh: true });
  assert.equal(list.ok, true);
  assert.deepEqual(list.groups.codex.map(group => group.title), ['默认工作区', 'A project']);
  assert.deepEqual(list.groups.codex[0].sessions.map(s => s.id), [remote, owner, unassigned].map(sessionOf));
  assert.deepEqual(list.groups.codex[1].sessions.map(s => s.id), [omitted, assigned].map(sessionOf));
  assert.deepEqual(list.groups.dsh.map(g => [g.title, g.sessions.map(s => s.id)]),
    [['默认工作区', ['dsh-default']], ['DSH project', [hostChat.sessionId]]]);
  assert.equal(list.groups.codex[0].sessions[1].running, true);
  assert.equal(list.connection.via, 'lan');
  assert.deepEqual(list.connection.routes, [{ kind: '自定义中继', address: 'wss://relay.example.test' }]);
  assert.doesNotMatch(JSON.stringify(list), /private-url-data|unrelated-private-data|aihub-extension-/);
  const connection = connectionView({ publicRelayConnected: true, publicRelayUrl: 'wss://public.example.test/node',
    relayUrls: ['wss://private.example.test:2345/secret', 'wss://ai-hub-de-1.wnluo.com', 'file:///tmp'] }, {});
  assert.deepEqual(connection.routes.map(r => r.kind), ['自定义中继', '官方中继（已退役）', '官方公共中继']);
});

test('new conversations keep the selected service and host path, including retries from two devices', async t => {
  const { request, client, host } = await fixture(t);
  const create = { op: 'new', service: 'codex', workspaceId: projectWorkspace(project), requestId: 'new-codex-chat' };
  assert.equal((await request({ ...create, workspaceId: 'dsh-project' })).ok, false);
  assert.equal((await request({ ...create, workspaceId: projectWorkspace(randomUUID()) })).ok, false);
  const fresh = await request({ ...create, cwd: 'unexpected-path' });
  assert.equal(fresh.ok, true);
  assert.equal((await request(create)).sessionId, fresh.sessionId);
  const starts = client.calls.filter(c => c.method === 'thread/start');
  assert.equal(starts.length, 1);
  assert.equal(starts[0].params.projectId, project);
  assert.equal(starts[0].params.cwd, client.root);
  const dsh = { op: 'new', service: 'dsh', workspaceId: 'dsh-project', requestId: 'new-dsh-chat' };
  assert.equal((await request(dsh)).sessionId, 'new-1');
  assert.equal((await request(dsh, 3)).sessionId, 'new-2');
  assert.deepEqual(host[0].payload, { workspaceId: 'dsh-project' });
});

test('history and live follow-ups reuse a single turn and never cross services', async t => {
  const { request, host, client, steers } = await fixture(t);
  const newest = await request({ ...chat, op: 'read' });
  assert.equal(newest.ok, true);
  assert.equal(newest.items.at(-1).text, 'response-24');
  assert.equal(newest.hasMore, true);
  const older = await request({ ...chat, op: 'read', before: newest.oldestSeq });
  assert.equal(older.items[0].text, 'user-0');
  assert.equal(older.hasMore, false);
  assert.equal(older.items.length + newest.items.length, 50);
  assert.doesNotMatch(JSON.stringify([newest, older]), /internal-note/);
  const send = { ...chat, op: 'send', text: 'work', requestId: 'codex-mobile-1' };
  assert.equal((await request(send)).accepted, true);
  assert.equal((await request({ ...send, text: 'follow', requestId: 'codex-mobile-2' })).accepted, true);
  assert.equal((await request({ ...send, text: 'follow', requestId: 'codex-mobile-2' })).accepted, true);
  const turn = { threadId: assigned, turnId: 'live-turn' };
  client.emit('notification', 'item/agentMessage/delta', { ...turn, delta: 'streaming ' });
  client.emit('notification', 'item/agentMessage/delta', { ...turn, delta: 'output' });
  const live = await request({ ...chat, op: 'read', after: newest.lastSeq });
  assert.equal(live.items[0].text, 'work');
  assert.equal(live.source, 'mobile');
  assert.equal(live.running, true);
  assert.equal(live.draft, 'streaming output');
  client.emit('notification', 'item/completed', { ...turn, item: { type: 'agentMessage', id: 'live-output', text: live.draft } });
  const done = await request({ ...chat, op: 'read', after: live.lastSeq });
  assert.equal(done.draft, undefined);
  assert.equal(done.items.at(-1).text, live.draft);
  assert.equal(client.calls.filter(c => c.method === 'turn/start').length, 1);
  assert.equal(client.calls.filter(c => c.method === 'turn/steer').length, 1);
  assert.equal(client.calls.find(c => c.method === 'turn/steer').params.expectedTurnId, 'live-turn');
  assert.equal((await request({ ...chat, op: 'stop' })).accepted, true);
  const desk = { ...send, sessionId: sessionOf(owner), requestId: 'desktop-input' };
  assert.equal((await request(desk)).accepted, true);
  assert.equal(steers[0][1].turnId, 'desktop-live');
  assert.equal((await request({ ...desk, op: 'read' })).source, 'desktop');
  assert.equal(host.length, 0);
  const dsh = await request({ ...hostChat, op: 'read' });
  assert.equal(dsh.running, true);
  assert.equal(dsh.items[0].text, 'Hello DSH');
  assert.equal((await request({ ...hostChat, op: 'send', text: 'DSH', requestId: 'dsh-input', steer: true })).accepted, true);
  assert.equal(host[0].payload.mode, 'steer');
  assert.equal(host[0].payload.sessionId, hostChat.sessionId);
});

test('DSH status is current on the first poll after stopping or sending', async t => {
  const { request, summary } = await fixture(t);
  const poll = () => request({ ...hostChat, op: 'read' });
  assert.equal((await poll()).running, true);
  summary.running = false;
  assert.equal((await request({ ...hostChat, op: 'stop' })).accepted, true);
  assert.equal((await poll()).running, false);
  summary.running = true;
  assert.equal((await request({ ...hostChat, op: 'send', text: 'continue', requestId: 'dsh-restart' })).accepted, true);
  assert.equal((await poll()).running, true);
});

test('pending mobile and host interaction cards require the correct permission and identity', async t => {
  const { request, client, host, summary } = await fixture(t);
  await request({ ...chat, op: 'send', text: 'ask', requestId: 'codex-ask' });
  const choice = client.ask('item/commandExecution/requestApproval', { command: 'echo test' });
  const card = (await request({ ...chat, op: 'read' })).card;
  assert.equal(card.type, 'approval/requested');
  assert.equal((await request({ ...chat, op: 'read' }, 1)).card, undefined);
  const approval = { ...chat, op: 'approve', rpcId: card.rpcId, outcome: 'allowed-once' };
  assert.equal((await request({ ...approval, outcome: 'allowed-always' })).ok, false);
  assert.equal((await request({ ...approval, rpcId: 'other' })).ok, false);
  assert.equal((await request(approval)).accepted, true);
  assert.deepEqual(await choice, { decision: 'accept' });
  const answer = client.ask('item/tool/requestUserInput', { questions: [
    { id: 'q', header: 'Pick', question: 'Choose', options: [{ label: 'A' }] },
  ] });
  const question = (await request({ ...chat, op: 'read' })).card;
  assert.equal(question.type, 'question/requested');
  const submit = { ...chat, op: 'answer', rpcId: question.rpcId, answers: [{ id: 'q', selected: ['A'] }] };
  assert.equal((await request(submit, 1)).code, 'forbidden');
  assert.equal((await request(submit)).accepted, true);
  assert.deepEqual(await answer, { answers: { q: { answers: ['A'] } } });
  summary.pendingInteraction = 'approval';
  summary.pendingCard = { type: 'approval/requested', sessionId: hostChat.sessionId, approvalId: 'host-id', rpcId: 'host-rpc' };
  await request({ op: 'list', fresh: true });
  assert.equal((await request({ ...hostChat, op: 'read' })).card.rpcId, 'host-rpc');
  assert.equal((await request({ ...hostChat, op: 'approve', rpcId: 'host-rpc', outcome: 'rejected' })).accepted, true);
  assert.equal(host.at(-1).result.value.approvalId, 'host-id');
  delete summary.pendingInteraction;
  delete summary.pendingCard;
  assert.equal((await request({ ...hostChat, op: 'read' })).card, undefined);
});
