'use strict';

// Real Windows launchers + the installed Codex, with isolated state and a
// loopback-only fake model. No personal history, API key or phone is used.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const http = require('node:http');
const path = require('node:path');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const { CodexClient } = require('../lib/mobile/codex/client.js');
const { Desktop } = require('../lib/mobile/codex/desktop.js');
const { installCodex } = require('../lib/mobile/codex/runtime.js');
const { runtimeOf, WORKSPACE } = require('../lib/mobile/codex/registry.js');
const { callSessions } = require('../lib/mobile/rpc.js');
const { Streams } = require('../lib/mobile/codex/streams.js');

const launcher = process.env.AIHUB_LAUNCHER_TEST;
const windows = { skip: process.platform !== 'win32' || !launcher, timeout: 90000 };

test('An interrupted observer does not close other live sessions', { timeout: 2500 }, async () => {
  const streams = new Streams();
  const controller = new AbortController();
  const first = streams.listen('first', controller.signal);
  const second = streams.listen('second', controller.signal);
  try {
    const ended = first.next(), next = second.next();
    streams.close('first');
    assert.equal((await ended).done, true);
    streams.publish('second', { type: 'assistant/chunk' });
    assert.equal((await next).value.payload.sessionId, 'second');
  } finally {
    controller.abort();
    await second.return();
  }
});

async function until(predicate, message) {
  for (let i = 0; i < 200; i++) {
    const result = await predicate();
    if (result) return result;
    await delay(60);
  }
  assert.fail(message);
}

async function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'cx-share-'));
  const home = path.join(root, 'home');
  const cwd = path.join(root, '中文 项目');
  fs.mkdirSync(home);
  fs.mkdirSync(cwd);
  const clients = [];
  const requests = [];
  const finish = [];
  const server = http.createServer(async (req, res) => {
    if (!req.url.endsWith('/responses') || req.method !== 'POST') return res.writeHead(404).end();
    const data = [];
    try {
      for await (const chunk of req) data.push(chunk);
    } catch (error) {
      // Steer/interrupt may cancel a model POST while its body is arriving.
      // An incomplete request must neither count as input nor create a reply.
      if (error.code === 'ECONNRESET' && req.destroyed && !req.complete) return;
      throw error;
    }
    requests.push(Buffer.concat(data).toString());
    const id = 'resp_' + requests.length;
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    function event(type, payload) {
      res.write('event: ' + type + '\ndata: ' + JSON.stringify({ type, ...payload }) + '\n\n');
    }
    event('response.created', { response: { id, status: 'in_progress', output: [] } });
    const thinking = { id: 'r_' + id, type: 'reasoning', summary: [] };
    event('response.output_item.added', { output_index: 0, item: thinking });
    finish.push((text = 'finished ' + id) => {
      if (res.destroyed || res.writableEnded) return;
      const item = { type: 'message', id: 'm_' + id, role: 'assistant', phase: 'final_answer',
        content: [{ type: 'output_text', text, annotations: [] }], status: 'completed' };
      event('response.output_item.done', { output_index: 0, item: thinking });
      event('response.output_item.added', { output_index: 1, item: { ...item, status: 'in_progress', content: [] } });
      event('response.output_text.delta', { output_index: 1, content_index: 0, item_id: item.id, delta: text });
      event('response.output_item.done', { output_index: 1, item });
      event('response.completed', { response: { id, status: 'completed', output: [thinking, item],
        usage: { input_tokens: 10, output_tokens: 4, total_tokens: 14 } } });
      res.end();
    });
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  fs.writeFileSync(path.join(home, 'config.toml'), [
    'model_provider = "fixture"', 'model = "gpt-5.4"', 'sandbox_mode = "read-only"',
    'approval_policy = "on-request"', '[model_providers.fixture]', 'name = "local fixture"',
    'base_url = "http://127.0.0.1:' + server.address().port + '/v1"', 'wire_api = "responses"',
    'request_max_retries = 0', 'stream_max_retries = 0', '[analytics]', 'enabled = false',
    '[feedback]', 'enabled = false',
  ].join('\n'));
  const env = { ...process.env, CODEX_HOME: home, CODEEX_SHARED_CLI: launcher, GIT_ALLOW_PROTOCOL: 'file' };
  for (const k of Object.keys(env)) if (/^(OPENAI|CODEX_(?:APP|CLI|THREAD|API|SESSION|TOOL)|CHATGPT|AZURE_OPENAI)/i.test(k)) delete env[k];
  const open = (mobile, extra = []) => {
    const client = new CodexClient({ env, cwd, ...(mobile ? { shared: true, desktop } : {
      command: launcher, args: ['-c', 'features.code_mode_host=true', 'app-server', '--analytics-default-enabled',
        '-c', 'features.prefer_mxc=true', '-c', 'features.statsig_gates=true',
        '-c', 'plugins.codex-app-tools@openai-bundled.mcp_servers.codex_app.enabled=true', ...extra],
    }) });
    clients.push(client);
    return client;
  };
  const ctx = {}, desktop = new Desktop(home);
  const phone = open(true);
  const dispose = installCodex(ctx, { client: phone, desktop, independent: true, home, newCwd: cwd,
    workspaceRoot: path.join(root, 'workspaces'), settingsFile: null });
  t.after(async () => {
    const waiting = clients.map(c => c.child).filter(p => p && p.exitCode == null).map(p => once(p, 'exit'));
    dispose();
    for (const client of clients) client.dispose();
    server.closeAllConnections();
    server.close();
    await Promise.all(waiting);
    assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
    assert.match(path.basename(root), /^cx-share-[\w-]+$/);
    await fs.promises.rm(root, { recursive: true, maxRetries: 18, retryDelay: 130 });
  });
  const send = async (sessionId, text, id) => {
    const { result } = await callSessions(ctx, 'prompt', { sessionId, content: [{ type: 'text', text }] }, 'mobile:' + id);
    assert.equal(result.ok, true, result.error?.code);
    return result.value;
  };
  return { ctx, cwd, home, open, phone, desktop, runtime: runtimeOf(ctx), requests, send, finish };
}

test('Desktop with a caller-specific sandbox override stays on its own server', windows, async t => {
  const { open, desktop } = await fixture(t);
  const pc = open(false, ['-c', 'sandbox_mode="read-only"']);
  await pc.connect();
  const status = await until(async () => {
    const result = await desktop.status(true);
    return result.connected && result;
  }, 'desktop pipe missing');
  assert.equal(status.shared, false);
});

test('Phone project, first-message visibility and exact desktop prediction share the same thread', windows, async t => {
  const { open, runtime, desktop, home, requests, send, finish } = await fixture(t);
  const { DatabaseSync } = require('node:sqlite');
  const state = path.join(home, '.codex-global-state.sqlite');
  const db = new DatabaseSync(state);
  const owner = 'a'.repeat(64);
  db.exec('CREATE TABLE settings(scope TEXT NOT NULL,key TEXT NOT NULL,value TEXT NOT NULL,' +
    'PRIMARY KEY(scope,key)) WITHOUT ROWID; PRAGMA user_version=1');
  db.prepare('INSERT INTO settings VALUES(?,?,?)').run('global', 'electron-renderer-content-owner', JSON.stringify(owner));
  db.close();
  function setting(key, scope = 'global') {
    const view = new DatabaseSync(state, { readOnly: true });
    try { return JSON.parse(view.prepare('SELECT value FROM settings WHERE scope=? AND key=?').get(scope, key)?.value ?? 'null'); }
    finally { view.close(); }
  }
  const pc = open(false);
  await pc.connect();
  assert.equal((await desktop.status(true)).shared, true, "standard Desktop flags should reuse the shared app-server");
  const titles = [];
  pc.on('notification', (method, p) => { if (method === 'thread/name/updated') titles.push(p); });
  const { workspace, created } = await runtime.createWorkspace('手机项目 一');
  assert.equal(created, true);
  assert.equal((await runtime.createWorkspace('手机项目 一')).created, false);
  const { data: projects } = await pc.call('project/list', {});
  assert.equal(projects.length, 1);
  const project = projects[0];
  assert.equal(project.name, workspace.title);
  assert.equal(project.roots[0].path, workspace.path);
  assert.equal(setting('local-projects')[project.id].name, workspace.title);
  assert.deepEqual(setting('project-order'), [project.id]);
  assert.deepEqual(setting('unified-sidebar-project-order-v1', 'electron-owner-atoms:' + owner),
    ['codex:project:' + project.id]);
  const { sessionId } = await runtime.create(workspace.workspaceId);
  const threadId = sessionId.slice(6);
  assert.equal(setting('thread-project-assignments'), null, 'Do not publish an empty draft');
  await send(sessionId, '检查工作区同步', 'phone');
  const row = await until(async () => (await pc.call('thread/list', { useStateDbOnly: true, modelProviders: [] }))
    .data.find(r => r.id === threadId && r.preview === '检查工作区同步'), 'mobile preview missing before first answer');
  assert.ok(!row.name, 'the first message must not become a saved title');
  assert.equal(titles.some(p => p.threadId === threadId), false);
  assert.equal(runtime.catalog.rows.get(threadId).title, row.preview);
  await until(() => setting('thread-project-assignments')?.[threadId], 'missing desktop project assignment');
  assert.equal(row.projectId, project.id);
  assert.deepEqual(setting('thread-project-assignments')[threadId], { projectKind: 'local', projectId: project.id });
  assert.deepEqual(setting('sidebar-project-thread-orders')[project.id].threadIds, [threadId]);
  assert.equal(row.cwd, workspace.path);
  await until(() => finish.length, 'no phone request');
  const turn = runtime.active.get(threadId).turnId;
  await pc.call('thread/name/set', { threadId, name: '工作区同步' });
  await until(() => runtime.catalog.rows.get(threadId)?.title === '工作区同步', 'desktop title did not replace preview');
  finish[0]();
  await until(() => !runtime.active.size, 'mobile turn did not finish');
  await pc.call('thread/resume', { threadId, excludeTurns: true });
  const sample = pc.call('thread/sample', { threadId, expectedTurnId: turn, prompt: 'fixture',
    threadSource: 'composer_predictions', turnTrigger: 'composer_predictions', disableMcp: true });
  await until(() => finish.length > 1, 'missing desktop sample');
  const text = '下一步要做什么？';
  finish[1](JSON.stringify({ suggestion: text, private: 'not on the phone' }));
  assert.equal((await sample).sourceTurnId, turn);
  assert.equal(await desktop.prediction(threadId, 'another-turn'), undefined);
  await desktop.status(true);
  const page = await runtime.activity(sessionId, new URLSearchParams('prediction=1&resume=1'), new AbortController().signal);
  assert.equal(page.composer.text, text);
  assert.equal(page.composer.seq, page.lastSeq);
  assert.equal(page.pending, false);
  assert.equal(JSON.stringify(page).includes('not on the phone'), false);
  assert.equal(requests.length, 2);
});

test('Android title generation runs beside the first answer without adding a turn', windows, async t => {
  const { ctx, open, runtime, requests, finish } = await fixture(t);
  const pc = open(false);
  await pc.connect();
  const { sessionId } = await runtime.create(WORKSPACE);
  const threadId = sessionId.slice(6);
  const send = async (id, text) => {
    const { result } = await callSessions(ctx, 'prompt', {
      sessionId, content: [{ type: 'text', text }], autoTitle: true,
    }, 'mobile:' + id);
    assert.equal(result.ok, true, result.error?.code);
  };
  await send('one', '帮我确认为什么工作区的对话没有同步到手机');
  await until(() => finish.length === 2, 'missing title sample');
  const sample = requests.findIndex(body => body.includes('sidebar title'));
  assert.notEqual(sample, -1);
  finish[sample]('{"title":"排查工作区同步"}');
  await until(async () => (await pc.call('thread/read', { threadId, includeTurns: false }))
    .thread.name === '排查工作区同步', 'title was not saved');
  assert.ok(runtime.active.has(threadId));
  finish[1 - sample]('正在检查');
  await until(() => !runtime.active.size, 'first turn did not finish');
  await send('two', '再查一下');
  await until(() => finish.length === 3, 'missing second turn');
  finish[2]('已检查');
  await until(() => !runtime.active.size, 'second turn did not finish');
  assert.equal(requests.length, 3);
  const { data } = await pc.call('thread/turns/list', { threadId, limit: 5, itemsView: 'full' });
  assert.equal(data.length, 2);
  assert.doesNotMatch(JSON.stringify(data), /sidebar title|排查工作区同步/);
});

test('the PC samples once for either origin when the desktop composer has no suggestion', windows, async t => {
  const { open, cwd, runtime, requests, finish, send, desktop } = await fixture(t);
  const pc = open(false);
  const { thread } = await pc.call('thread/start', { cwd, sandbox: 'read-only', approvalPolicy: 'never',
    historyMode: 'paginated' });
  const threadId = thread.id, sessionId = 'codex-' + threadId;
  const completed = [];
  pc.on('notification', (method, p) => {
    if (method === 'turn/completed' && p.threadId === threadId) completed.push(p.turn.id);
  });
  const page = () => runtime.activity(sessionId, new URLSearchParams('prediction=1&resume=1'),
    new AbortController().signal, true);
  for (const origin of ['desktop', 'phone']) {
    const offset = requests.length;
    if (origin === 'desktop') {
      await pc.call('turn/start', { threadId, input: [{ type: 'text', text: origin }] });
    } else {
      await send(sessionId, origin, 'phone-two');
    }
    await until(() => finish.length === offset + 1, 'missing turn');
    finish[offset]('answer ' + origin);
    await until(() => completed.length === offset / 2 + 1 && !runtime.active.size, 'unfinished turn');
    await desktop.status(true);
    await runtime.catalog.refresh(true);
    const turn = completed.at(-1);
    assert.equal(await desktop.prediction(threadId, turn), undefined);
    await until(async () => {
      const pages = await Promise.all([page(), page()]);
      assert.ok(pages.every(p => !p.composer?.text));
      return finish.length === offset + 2;
    }, 'missing fallback');
    finish[offset + 1]('suggestion ' + origin);
    const suggestion = await until(async () => (await page()).composer?.text, 'no phone suggestion');
    assert.equal(suggestion, 'suggestion ' + origin);
    assert.equal((await page()).composer.text, suggestion);
    assert.equal(await desktop.prediction(threadId, turn), undefined, 'no write to the desktop composer');
    assert.equal(requests.length, offset + 2);
    assert.equal((await runtime.transcript(await runtime.catalog.require(sessionId))).lastTurnId, turn);
  }
  assert.equal(completed.length, 2);
});

test('Persistent selected from the read-only catalog reaches the shared Codex turn', windows, async t => {
  const { ctx, phone, runtime, requests, send } = await fixture(t);
  const catalog = await runtime.options({});
  const model = catalog.groups[0].models.find(row => row.reasoning?.efforts.some(e => e.id === 'persistent'));
  if (!model) return t.skip('The installed CLI does not advertise a Persistent model');
  assert.equal(phone.child, null);
  const { sessionId } = (await callSessions(ctx, 'create', { workspaceId: WORKSPACE })).result.value;
  const result = await runtime.invoke('selectModel', {
    sessionId, provider: 'codex', model: model.id, reasoningEffort: 'persistent',
  });
  assert.equal(result.result.ok, true);
  await send(sessionId, 'keep working on the fixture', 'persistent');
  await until(() => requests.length, 'no request to the loopback model');
  const threadId = sessionId.slice(6);
  const { thread } = await phone.call('thread/read', { threadId, includeTurns: false });
  assert.equal(thread.model, model.id);
  assert.equal(thread.reasoningEffort, 'persistent');
  assert.equal((await callSessions(ctx, 'cancel', { sessionId })).result.ok, true);
  await until(() => !runtime.active.size, 'turn not released');
});

test('Phone first: Desktop can resume a live phone turn, steer it, close and rejoin it without forking', windows, async t => {
  const { ctx, open, phone, desktop, runtime, requests, send } = await fixture(t);
  assert.equal((await runtime.diagnostics()).ready, true);
  assert.equal(phone.child, null, 'a startup status check must not launch the shared writer');
  const created = await callSessions(ctx, 'create', { workspaceId: WORKSPACE });
  assert.equal(created.result.ok, true, created.result.error?.code);
  const { sessionId } = created.result.value;
  const threadId = sessionId.slice(6);
  assert.equal(phone.reader, null);
  await send(sessionId, 'phone first', 'first');
  await until(() => requests.length, 'phone did not start');
  const turnId = runtime.active.get(threadId).turnId;
  const connect = async () => {
    const desktopClient = open(false);
    const info = await desktopClient.call('thread/resume', { threadId });
    assert.equal(info.thread.id, threadId);
    assert.equal(info.thread.status.type, 'active');
    assert.equal(info.thread.canAcceptDirectInput, true);
    assert.equal(info.thread.turns.at(-1).id, turnId);
    assert.equal((await desktop.status(true)).shared, true);
    return desktopClient;
  };
  const steer = async (client, text) => {
    const result = await client.call('turn/steer', {
      threadId, expectedTurnId: turnId, input: [{ type: 'text', text }], clientUserMessageId: 'desktop:' + text,
    });
    assert.equal(result.turnId, turnId);
  };
  const first = await connect();
  await steer(first, '电脑追加甲');
  const users = () => runtime.active.get(threadId).transcript.events.filter(e => e.type === 'user/message');
  await until(() => users().length === 2, 'phone missed the live desktop message');
  const exited = once(first.child, 'exit');
  first.dispose();
  await exited;
  assert.equal(runtime.active.get(threadId).turnId, turnId);
  const second = await connect();
  await Promise.all([steer(second, '电脑追加乙'), send(sessionId, '手机追加', 'more')]);
  await send(sessionId, '手机追加', 'more');
  await until(() => users().length === 4, 'simultaneous delivery lost a message');
  assert.deepEqual(users().map(u => u.data.content[0].text).sort(), ['phone first', '电脑追加甲', '电脑追加乙', '手机追加'].sort());
  assert.equal(users().find(u => u.data.content[0].text === '手机追加').data.clientMessageId, 'more');
  assert.ok(users().filter(u => u.data.content[0].text.startsWith('电脑')).every(u => !u.data.clientMessageId));
  await assert.rejects(second.call('turn/steer', { threadId, expectedTurnId: 'stale', input: [{ type: 'text', text: 'stale' }] }));
  await second.call('turn/interrupt', { threadId, turnId });
  await until(() => !runtime.active.size, 'phone still thinks the interrupted turn is active');
  assert.equal((await second.call('thread/read', { threadId, includeTurns: true })).thread.turns.length, 1);
  runtime.cache.clear();
  const history = (await callSessions(ctx, 'history', { sessionId })).result.value;
  const replay = history.events.filter(e => e.type === 'user/message');
  assert.equal(replay.length, 4);
  assert.equal(replay.find(u => u.data.content[0].text === '手机追加').data.clientMessageId, 'more');
  assert.ok(replay.filter(u => u.data.content[0].text.startsWith('电脑')).every(u => !u.data.clientMessageId));
  assert.ok(phone.ready);
});

test('Phone reconnects while the late-joining desktop keeps the original turn alive', windows, async t => {
  const { ctx, open, phone, runtime, requests, send } = await fixture(t);
  const { sessionId } = (await callSessions(ctx, 'create', { workspaceId: WORKSPACE })).result.value;
  const threadId = sessionId.slice(6);
  await send(sessionId, 'phone before reconnect', 'initial');
  await until(() => requests.length, 'phone did not start');
  const turnId = runtime.active.get(threadId).turnId;
  const pc = open(false);
  await pc.call('thread/resume', { threadId });
  const gone = once(phone.child, 'exit');
  phone.child.stdin.end();
  await gone;
  assert.equal((await pc.call('thread/read', { threadId })).thread.status.type, 'active');
  const seen = [];
  pc.on('notification', (method, p) => {
    if (method === 'item/completed' && p.item?.type === 'userMessage' && p.threadId === threadId)
      seen.push([p.turnId, p.item.content[0].text]);
  });
  await send(sessionId, 'phone after reconnect', 'reconnected');
  await until(() => seen.length > 0, 'missed reconnected phone input');
  await send(sessionId, 'phone after reconnect', 'reconnected');
  await pc.call('turn/steer', { threadId, expectedTurnId: turnId, input: [{ type: 'text', text: 'desktop after reconnect' }] });
  await until(() => seen.some(r => r[1] === 'desktop after reconnect'), 'missed desktop input');
  assert.deepEqual(seen, [[turnId, 'phone after reconnect'], [turnId, 'desktop after reconnect']]);
  const history = (await callSessions(ctx, 'history', { sessionId })).result.value;
  assert.equal(history.events.filter(e => e.type === 'user/message').length, 3);
  assert.equal(history.events.at(-1).type, 'user/message');
  const cancel = expectedTurnId => callSessions(ctx, 'cancel', { sessionId, control: true, expectedTurnId });
  assert.equal((await cancel('old-turn')).result.error.code, 'codex-turn-changed');
  assert.equal((await pc.call('thread/read', { threadId })).thread.status.type, 'active');
  assert.equal((await cancel(turnId)).result.ok, true);
  await until(async () => (await pc.call('thread/read', { threadId })).thread.status.type !== 'active',
    'phone could not stop the reconnected turn');
});

test('desktop-only completion reaches the background monitor with no mobile chat stream', windows, async t => {
  const { open, cwd, runtime, ctx, finish } = await fixture(t);
  const { buildMonitorState } = require('../lib/mobile/monitor.js');
  const { buildSessionsResponse } = require('../lib/mobile/sessions.js');
  const empty = async () => ({ result: { ok: true, value: { items: [], archivedSessionIds: [] } } });
  ctx.apiProxy = { sessions: { list: empty }, workspace: { list: empty } };
  ctx.get = name => name === 'workspaceRegistry' ? { list: () => [] } : null;
  const pc = open(false);
  const { thread } = await pc.call('thread/start', { cwd, sandbox: 'read-only', approvalPolicy: 'never' });
  const sessionId = 'codex-' + thread.id;
  await pc.call('turn/start', { threadId: thread.id, input: [{ type: 'text', text: 'desktop only' }] });
  await until(() => finish.length, 'no desktop request');
  await until(async () => {
    await runtime.catalog.refresh(true);
    return runtime.catalog.rows.has(thread.id);
  }, 'desktop thread not listed');
  const monitor = async () => (await buildMonitorState(ctx, 'phone', null, sessionId)).items[0];
  assert.equal((await monitor()).running, true);
  assert.equal(runtime.active.size, 0);
  finish[0]('desktop answer');
  const done = await until(async () => {
    const item = await monitor();
    return item.completed && item;
  }, 'no background completion');
  assert.equal(done.running, false);
  assert.equal(done.lastTurn.status, 'completed');
  const list = await buildSessionsResponse(ctx, 'phone');
  assert.equal(list.body.items.find(row => row.sessionId === sessionId).completed, true);
});

test('Desktop first: a shared phone steers the live desktop turn and continues in that same thread', windows, async t => {
  const { open, cwd, runtime, requests, send, desktop, ctx } = await fixture(t);
  const pc = open(false);
  const { thread } = await pc.call('thread/start', { cwd, sandbox: 'read-only', approvalPolicy: 'never',
    historyMode: 'paginated' });
  const threadId = thread.id, sessionId = 'codex-' + threadId;
  const { turn } = await pc.call('turn/start', { threadId, input: [{ type: 'text', text: 'desktop first' }] });
  await until(() => requests.length, 'desktop did not start');
  await until(async () => { await runtime.catalog.refresh(true); return runtime.catalog.rows.has(threadId); }, 'not listed');
  assert.equal((await desktop.status(true)).shared, true);
  const seen = [];
  pc.on('notification', (m, p) => {
    if (p.threadId === threadId && m === 'item/completed' && p.item?.type === 'userMessage')
      seen.push([p.turnId, p.item.content[0].text]);
  });
  await send(sessionId, 'from phone', 'one');
  await until(() => seen.length, 'desktop missed mobile input');
  assert.deepEqual(seen, [[turn.id, 'from phone']]);
  const stop = expectedTurnId => callSessions(ctx, 'cancel', { sessionId, control: true, expectedTurnId });
  assert.equal((await stop('not-current')).result.error.code, 'codex-turn-changed');
  assert.equal((await stop(turn.id)).result.ok, true);
  await until(async () => !(await desktop.status(true)).owners.has(threadId), 'desktop turn not released');
  await send(sessionId, 'continue from phone', 'two');
  await until(() => seen.length === 2, 'desktop missed the follow-up');
  const second = runtime.active.get(threadId).turnId;
  assert.notEqual(second, turn.id);
  assert.deepEqual(seen.at(-1), [second, 'continue from phone']);
  // Wait until the loopback provider has read the request. Cancelling while
  // it is still reading the body turns the expected interrupt into ECONNRESET.
  await until(() => requests.some(body => body.includes('continue from phone')), 'follow-up did not reach the provider');
  assert.equal((await callSessions(ctx, 'cancel', { sessionId })).result.ok, true);
  await until(() => !runtime.active.size, 'phone interrupt timed out');
});

test('a queued phone message waits for completion and starts a separate turn exactly once', windows, async t => {
  const { ctx, runtime, requests, send, finish } = await fixture(t);
  const { sessionId } = (await callSessions(ctx, 'create', { workspaceId: WORKSPACE })).result.value;
  const threadId = sessionId.slice(6);
  await send(sessionId, 'begin now', 'first');
  await until(() => finish.length, 'missing initial request');
  const expectedTurnId = runtime.active.get(threadId).turnId;
  const queue = (id, text) => callSessions(ctx, 'prompt', {
    sessionId, control: true, mode: 'queue', expectedTurnId,
    content: [{ type: 'text', text }],
  }, 'mobile:' + id);
  assert.equal((await queue('second', 'later')).result.value.delivery, 'queued');
  assert.equal((await queue('second', 'later')).result.value.delivery, 'queued');
  await queue('remove', 'not this');
  const [first, second] = runtime.control.queueItems(threadId);
  const edit = (itemId, action) => callSessions(ctx, 'updateQueue', { sessionId, itemId, action });
  assert.equal((await edit(second.id, { kind: 'remove' })).result.ok, true);
  assert.equal((await edit(first.id, { kind: 'edit', content: [{ type: 'text', text: 'edited next' }] })).result.ok, true);
  assert.equal(runtime.control.queueItems(threadId).length, 1);
  assert.equal(requests.length, 1);
  finish.shift()();
  await until(() => requests.some(s => s.includes('edited next')), 'queued message not delivered');
  await until(() => !runtime.control.queueItems(threadId).length, 'queue not cleared');
  assert.notEqual(runtime.active.get(threadId).turnId, expectedTurnId);
  assert.equal(requests.filter(s => s.includes('edited next')).length, 1);
  assert.equal(requests.some(s => s.includes('not this')), false);
  const stale = await callSessions(ctx, 'cancel', { sessionId, control: true, expectedTurnId });
  assert.equal(stale.result.error.code, 'codex-turn-changed');
  finish.shift()();
  await until(() => !runtime.active.size, 'second turn did not finish normally');
});

test('Concurrent startup: both clients receive updates and continue after normal completion', windows, async t => {
  const { ctx, open, phone, runtime, requests, send, finish } = await fixture(t);
  const pc = open(false);
  await Promise.all([pc.connect(), phone.connect()]);
  const { sessionId } = (await callSessions(ctx, 'create', { workspaceId: WORKSPACE })).result.value;
  const threadId = sessionId.slice(6);
  await send(sessionId, 'begin on mobile', 'one');
  await until(() => requests.length, 'not started');
  const turnId = runtime.active.get(threadId).turnId;
  const resumed = await pc.call('thread/resume', { threadId, excludeTurns: true });
  assert.equal(resumed.thread.canAcceptDirectInput, true);
  assert.equal((await runtime.diagnostics()).desktop.shared, true);
  const seen = [];
  pc.on('notification', (m,p) => {
    if (p.threadId === threadId && m === 'turn/completed') seen.push(p.turn);
  });
  await pc.call('turn/steer', { threadId, expectedTurnId: turnId, input: [{ type: 'text', text: 'now from desktop' }] });
  await send(sessionId, 'also from mobile', 'two');
  await until(() => {
    for (const respond of finish.splice(0)) respond();
    return seen.length && !runtime.active.size;
  }, 'turn did not finish');
  assert.equal(seen.length, 1);
  assert.equal(seen[0].id, turnId);
  assert.equal(seen[0].status, 'completed');
  assert.ok(requests.some(r => r.includes('now from desktop') && r.includes('also from mobile')));
  const { turn } = await pc.call('turn/start', { threadId, input: [{ type: 'text', text: 'next desktop turn' }] });
  assert.notEqual(turn.id, turnId);
  await until(() => requests.some(r => r.includes('next desktop turn')), 'not continued');
  await send(sessionId, 'second turn from mobile', 'three');
  await until(() => {
    for (const respond of finish.splice(0)) respond();
    return seen.length === 2;
  }, 'next turn did not finish');
  assert.equal(seen[1].id, turn.id);
  assert.equal(seen[1].status, 'completed');
  assert.ok(requests.some(r => r.includes('second turn from mobile')));
  const turns = await pc.call('thread/turns/list', { threadId, sortDirection: 'asc', itemsView: 'full' });
  assert.deepEqual(turns.data.map(t => t.items.filter(i => i.type === 'userMessage').length), [3, 2]);
});

test('Large frames, separate homes and a cold restart stay isolated', windows, async t => {
  const a = await fixture(t);
  const b = await fixture(t);
  const pc = a.open(false);
  await Promise.all([pc.connect(), a.phone.connect(), b.phone.connect()]);
  const { sessionId } = (await callSessions(a.ctx, 'create', { workspaceId: WORKSPACE })).result.value;
  const threadId = sessionId.slice(6);
  await a.send(sessionId, 'first home', 'one');
  await until(() => a.requests.length, 'phone did not start');
  const turnId = a.runtime.active.get(threadId).turnId;
  await assert.rejects(b.phone.call('thread/read', { threadId }));
  await pc.call('thread/resume', { threadId });
  const text = '中文 long message '.repeat(5300);
  await pc.call('turn/steer', { threadId, expectedTurnId: turnId, input: [{ type: 'text', text }] });
  await until(() => a.runtime.active.get(threadId).transcript.events.some(e => e.data?.content?.[0]?.text === text),
    'multi-frame message missing');
  await pc.call('turn/interrupt', { threadId, turnId });
  await until(() => !a.runtime.active.size, 'turn still active');
  const closed = Promise.all([a.phone, pc].map(client => once(client.child, 'exit')));
  pc.dispose();
  a.phone.dispose();
  await closed;
  const restarted = a.open(false);
  const result = await restarted.call('thread/resume', { threadId });
  assert.equal((await a.desktop.status(true)).shared, true);
  assert.equal(result.thread.id, threadId);
  assert.equal(result.thread.status.type, 'idle');
  assert.equal(result.thread.turns.length, 1);
  assert.equal(b.requests.length, 0);
});

// A marker may be left behind after forced shutdown. Keep the live peer even
// when its lexicographical position is beyond the old 24-entry cutoff.
test('stale Windows pipes never block a healthy shared session', windows, async t => {
  const { open, desktop, cwd, runtime, ctx, requests, finish } = await fixture(t);
  const pc = open(false);
  const { thread } = await pc.call('thread/start', { cwd, sandbox: 'read-only', approvalPolicy: 'never' });
  await pc.call('turn/start', { threadId: thread.id, input: [{type:'text', text:'fixture'}] });
  await until(() => finish.length, 'no response');
  finish[0]();
  await until(async () => (await pc.call('thread/read',{ threadId: thread.id })).thread.status.type === 'idle','not idle');
  for(let i=0;i<26;i++) fs.writeFileSync(path.join(desktop.folder,'AIHub.Codex.v1.'+i.toString(16).padStart(32,'0')), '');
  const status = await desktop.status(true);
  assert.equal(status.failed,false);
  assert.equal(status.shared,true);
  await runtime.catalog.refresh(true);
  // Reproduce the mobile retry with the same screenshot and receipt.
  const png = 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAI0lEQVR4nGOsmPiBgRTARJJqhlENxAEmItXBwagGYgDJoQQAOpACGf26LDQAAAAASUVORK5CYII=';
  const payload = { sessionId: 'codex-'+thread.id, content: [
    { type: 'text', text: 'after restart' }, { type: 'image', mediaType: 'image/png', data: png },
  ] };
  const submit = () => callSessions(ctx, 'prompt', payload, 'mobile:after-restart');
  const results = await Promise.all([submit(), submit()]);
  for (const {result} of results) assert.equal(result.ok, true, result.error?.code);
  await until(() => requests.length===2, 'not sent');
  assert.ok(requests[1].includes('after restart'));
  const images = JSON.parse(requests[1]).input.flatMap(item =>
    Array.isArray(item.content) ? item.content.filter(c => c.type === 'input_image') : []);
  assert.equal(images.length, 1);
  assert.ok(/^data:image\/(png|jpeg|webp);base64,/.test(images[0].image_url));
  finish[1]();
});

test('Desktop with equivalent feature switches joins a phone-created thread while active', windows, async t => {
  const {ctx, open, requests, runtime, send} = await fixture(t);
  const {sessionId} = (await callSessions(ctx,'create',{workspaceId:WORKSPACE})).result.value;
  const threadId = sessionId.slice(6);
  await send(sessionId,'started on phone','first-phone');
  await until(() => requests.length,'no initial request');
  const turnId = runtime.active.get(threadId).turnId;
  const pc = open(false, ['--enable','prefer_mxc']);
  const {thread} = await pc.call('thread/resume',{threadId,historyMode:'paginated'});
  assert.equal(thread.id,threadId);
  assert.equal(thread.canAcceptDirectInput,true);
  assert.equal(thread.status.type,'active');
  const result=await pc.call('turn/steer',{threadId,expectedTurnId:turnId,input:[{type:'text',text:'desktop'}]});
  assert.equal(result.turnId,turnId);
  await pc.call('turn/interrupt',{threadId,turnId});
});

// Use the installed app-server and an isolated CODEX_HOME. The same fixture
// used to terminate the mobile bridge on the first 8-turn history read.
test('136 MiB of tool output stays off the phone and an oversized RPC does not close the bridge', windows, async t => {
  const { runtime, home, cwd, phone, open } = await fixture(t);
  const { randomUUID } = require('node:crypto');
  const id = randomUUID();
  const dir = path.join(home, 'sessions', '2026', '12', '28');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'rollout-2026-12-28T11-15-12-' + id + '.jsonl');
  let ms = Date.parse('2026-12-28T03:15:12Z');
  const stamp = () => new Date(ms += 100).toISOString();
  const add = (type, payload) => fs.appendFileSync(file, JSON.stringify({ timestamp: stamp(), type, payload }) + '\n');
  const event = (type, fields) => add('event_msg', { type, ...fields });
  function message(role, text, phase) {
    add('response_item', { type: 'message', role, phase,
      content: [{ type: role === 'user' ? 'input_text' : 'output_text', text }] });
    if (role === 'user') event('user_message', { message: text, images: [], local_images: [], text_elements: [] });
    else event('agent_message', { message: text, phase });
  }
  add('session_meta', { id, timestamp: stamp(), cwd, originator: 'codex_cli_rs', cli_version: '0.1.0',
    source: 'cli', model_provider: 'fixture', base_instructions: { text: 'fixture' } });
  const text = 'x'.repeat(1024 * 1024);
  for (let turn = 0; turn < 8; turn++) {
    const turn_id = randomUUID();
    event('task_started', { turn_id, started_at: Math.floor(ms / 1000), collaboration_mode_kind: 'default' });
    message('user', 'check');
    message('assistant', 'first', 'commentary');
    for (let k = 0; k < 17; k++) event('mcp_tool_call_end', {
      call_id: 'mcp' + turn + '_' + k, turn_id, invocation: { server: 'local', tool: 'sample', arguments: {} },
      duration: { secs: 0, nanos: 12 }, result: { Ok: { content: [{ type: 'text', text }] } },
    });
    message('assistant', 'second', 'commentary');
    message('assistant', 'done', 'final_answer');
    event('task_complete', { turn_id, last_agent_message: 'done', completed_at: Math.floor(ms / 1000) });
  }
  const pc = open(false);
  await pc.connect();
  await phone.connect();
  const connection = phone.child;
  const row = { id, path: file, updatedAt: ms };
  const before = phone.seq;
  const tr = await runtime.transcript(row);
  assert.equal(phone.seq, before);
  const visible = tr.events.filter(e => e.type.endsWith('/message')).map(e => (e.data.message || e.data).content[0].text);
  assert.deepEqual(visible, Array(8).fill(['check', 'first', 'second', 'done']).flat());
  assert.ok(Buffer.byteLength(JSON.stringify(tr.events)) < 12 * 1024);
  assert.equal(tr.activity.groups.size, 8);
  assert.equal(tr.page({ maxMessages: 6 }).events[0].seq, 43);
  const params = { threadId: id, itemsView: 'full', limit: 8, sortDirection: 'asc', deferImages: true };
  await assert.rejects(phone.call('thread/turns/list', params, 60000), { code: 'codex-history-large' });
  assert.equal(phone.child, connection);
  const page = await phone.call('thread/turns/list', { ...params, itemsView: 'summary' }, 30000);
  assert.equal(page.data.length, 8);
  assert.equal(phone.child, connection);
  assert.equal((await runtime.desktop.status(true)).shared, true);
});
