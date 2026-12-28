'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const http = require('node:http');
const { CodexClient } = require('../lib/mobile/codex/client.js');
const { Desktop, confirmIdle } = require('../lib/mobile/codex/desktop.js');
const { installCodex } = require('../lib/mobile/codex/runtime.js');
const { sessionOf, runtimeOf } = require('../lib/mobile/codex/registry.js');
const { callSessions } = require('../lib/mobile/rpc.js');

test('idle delivery retries only failed discovery, never overrides a live owner', async () => {
  const offline = {failed:true, owners:new Map()};
  const healthy = {failed:false, owners:new Map()};
  const active = {failed:true, owners:new Map([['thread',null]])};
  const sequence = [offline, healthy, offline, offline, offline, active, active];
  const desktop = { status(fresh) { assert.equal(fresh,true); return sequence.shift(); } };
  assert.equal(await confirmIdle(desktop,'thread'), healthy);
  await assert.rejects(confirmIdle(desktop,'thread'), {code:'codex-status-unavailable'});
  await assert.rejects(confirmIdle(desktop,'thread'), {code:'codex-turn-changed'});
  await assert.rejects(confirmIdle(desktop,'thread'), {code:'codex-turn-changed'});
  assert.equal(sequence.length,0);
});

async function until(fn, description) {
  for (let i = 0; i < 150; i++) {
    const value = await fn();
    if (value) return value;
    await delay(75);
  }
  assert.fail(description);
}

test('Desktop owns active and idle turns across steering, follow-up, reconnect, deduplication and mobile stop', {
  skip: process.platform !== 'win32' || !process.env.AIHUB_LAUNCHER_TEST, timeout: 65000,
}, async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'aihub-steer-'));
  const home = path.join(root, 'codex home');
  const cwd = path.join(root, '中文 项目');
  fs.mkdirSync(home);
  fs.mkdirSync(cwd);
  const prompts = [];
  let release;
  const held = new Promise(resolve => { release = resolve; });
  let releaseNext;
  const nextHeld = new Promise(resolve => { releaseNext = resolve; });
  const endpoint = http.createServer(async (req, res) => {
    if (!req.url.endsWith('/responses') || req.method !== 'POST') return res.writeHead(404).end();
    const parts = [];
    for await (const part of req) parts.push(part);
    const text = Buffer.concat(parts).toString();
    prompts.push({ first: text.includes('desktop fixture'), steer: text.includes('来自手机的补充'),
      next: text.includes('next mobile turn'), again: text.includes('mobile follow-up steer'), stop: text.includes('stop this turn') });
    const n = prompts.length;
    const id = 'resp_' + n;
    const item = { type: 'message', id: 'msg_' + n, role: 'assistant', phase: 'final_answer',
      content: [{ type: 'output_text', text: 'reply ' + n, annotations: [] }], status: 'completed' };
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
    function event(type, fields) {
      res.write('event: ' + type + '\ndata: ' + JSON.stringify({ type, ...fields }) + '\n\n');
    }
    event('response.created', { response: { id, status: 'in_progress', output: [] } });
    const thinking = { type: 'reasoning', id: 'rs_' + n, summary: [] };
    event('response.output_item.added', { output_index: 0, item: thinking });
    if (n === 1) await held;
    if (prompts[n-1].next) await nextHeld;
    if (prompts[n-1].stop) return;
    if (res.destroyed) return;
    event('response.output_item.done', { output_index: 0, item: thinking });
    event('response.output_item.added', { output_index: 1, item: { ...item, status: 'in_progress', content: [] } });
    event('response.output_text.delta', { output_index: 1, content_index: 0, item_id: item.id, delta: 'reply ' + n });
    event('response.output_item.done', { output_index: 1, item });
    event('response.completed', { response: { id, status: 'completed', output: [thinking, item],
      usage: { input_tokens: 10, output_tokens: 4, total_tokens: 14 } } });
    res.end();
  });
  endpoint.listen(0, '127.0.0.1');
  await once(endpoint, 'listening');
  fs.writeFileSync(path.join(home, 'config.toml'), [
    'model_provider = "fixture"', 'model = "gpt-5.4"', 'sandbox_mode = "read-only"',
    'approval_policy = "on-request"', '[model_providers.fixture]', 'name = "local fixture"',
    'base_url = "http://127.0.0.1:' + endpoint.address().port + '/v1"', 'wire_api = "responses"',
    'request_max_retries = 0', 'stream_max_retries = 0', '[analytics]', 'enabled = false',
    '[feedback]', 'enabled = false',
  ].join('\n'));
  const env = { ...process.env, CODEX_HOME: home, GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0' };
  for (const k of Object.keys(env)) if (/^(OPENAI|CODEX_(?:APP|CLI|THREAD|API|SESSION|TOOL)|CHATGPT|AZURE_OPENAI)/i.test(k)) delete env[k];
  const desktop = new CodexClient({ env, cwd, command: process.env.AIHUB_LAUNCHER_TEST,
    args: ['-c', 'analytics.enabled=false', 'app-server', '--analytics-default-enabled', '-c', 'feedback.enabled=false'] });
  const phone = new CodexClient({ env, cwd });
  const seen = [];
  const commands = [];
  const request = phone.request.bind(phone);
  phone.request = (method, ...args) => { commands.push(method); return request(method, ...args); };
  desktop.on('notification', (method, p) => {
    if (method === 'turn/started' || method === 'turn/completed') seen.push([method, p.turn.id, p.turn.status]);
    if (method === 'item/completed' && p.item.type === 'userMessage') {
      seen.push(['user', p.turnId, p.item.content[0]?.text]);
    }
  });
  const ctx = {};
  const owner = new Desktop(home);
  const dispose = installCodex(ctx, { client: phone, desktop: owner, home, newCwd: cwd, settingsFile: null });
  t.after(async () => {
    release();
    releaseNext();
    const children = [phone.child, desktop.child].filter(child => child && child.exitCode == null);
    const done = children.map(child => once(child, 'exit'));
    dispose();
    desktop.dispose();
    endpoint.closeAllConnections();
    endpoint.close();
    await Promise.all(done);
    assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
    assert.match(path.basename(root), /^aihub-steer-[\w-]+$/);
    await fs.promises.rm(root, { recursive: true, maxRetries: 18, retryDelay: 130 });
  });
  const { thread } = await desktop.call('thread/start', { cwd, sandbox: 'read-only', approvalPolicy: 'never' });
  const { turn } = await desktop.call('turn/start', { threadId: thread.id, input: [{ type: 'text', text: 'desktop fixture' }] });
  await until(() => prompts.length, 'desktop request failed');
  const peer = await until(async () => (await owner.status(true)).owners.get(thread.id), 'missing owner');
  assert.equal(peer.turnId, turn.id);
  await until(async () => (await owner.status(true)).owners.get(thread.id)?.activity?.type === 'reasoning',
    'desktop progress not published');
  const sessionId = sessionOf(thread.id);
  const runtime = runtimeOf(ctx);
  assert.equal((await callSessions(ctx, 'cancel', { sessionId })).result.error.code, 'codex-idle');
  await until(async () => { await runtime.catalog.refresh(true); return runtime.catalog.rows.has(thread.id); }, 'missing thread');
  const input = [{ type: 'text', text: '来自手机的补充' }];
  await assert.rejects(owner.steer(thread.id, { ...peer, turnId: 'old' }, input, 'mobile:stale'),
    { code: 'codex-turn-changed' });
  const send = () => callSessions(ctx, 'prompt', { sessionId, content: input, mode: 'queue' }, 'mobile:mock1');
  const outcome = await send();
  assert.equal(outcome.result.ok, true, JSON.stringify(outcome));
  assert.equal((await send()).result.ok, true);
  assert.equal(commands.some(k => ['thread/resume', 'turn/start'].includes(k)), false);
  assert.equal(runtime.active.size, 0);
  release();
  await until(() => seen.some(row => row[0] === 'turn/completed'), 'steered turn did not finish');
  assert.equal(seen.filter(row => row[0] === 'turn/started').length, 1);
  assert.equal(seen.filter(row => row[0] === 'user' && row[2] === input[0].text).length, 1, JSON.stringify(seen));
  assert.ok(seen.every(row => row[1] === turn.id));
  assert.equal(seen.at(-1)[2], 'completed');
  assert.ok(prompts.some(p => p.first && p.steer), JSON.stringify(prompts));
  assert.equal((await owner.status(true)).owners.size, 0);
  await assert.rejects(owner.steer(thread.id, peer, input, 'mobile:stale2'), { code: 'codex-turn-changed' });
  assert.ok((await desktop.call('thread/loaded/list')).data.includes(thread.id));
  await assert.rejects(phone.call('thread/resume', { threadId: thread.id, excludeTurns: true, cwd }),
    { code:'codex-writer' });
  commands.length = 0;
  const name = await owner.idleOwner(thread.id);
  assert.ok(name, 'missing idle writer');
  await assert.rejects(owner.start(name, thread.id, 'stale-turn', input, 'mobile:stale-start', null, {}),
    {code:'codex-turn-changed'});
  const ctrl = new AbortController();
  t.after(() => ctrl.abort());
  const events = [];
  const listener = (async () => {
    for await (const {payload} of runtime.streams.listen(sessionId, ctrl.signal)) events.push(payload.event);
  })();
  const next = () => callSessions(ctx, 'prompt', { sessionId,
    content: [{ type: 'text', text: 'next mobile turn' }] }, 'mobile:mock2');
  const result = await next();
  assert.equal(result.result.ok, true, JSON.stringify({ result, commands }));
  await until(() => prompts.some(p => p.next && p.first && p.steer), 'desktop context lost');
  assert.equal((await next()).result.ok, true);
  assert.ok(runtime.active.get(thread.id)?.desktopOwner);
  await until(() => runtime.active.get(thread.id)?.transcript.activity.page(1, 0, true).live === '正在思考',
    'desktop follow-up did not report live status');
  const extra = await callSessions(ctx, 'prompt', { sessionId, content: [
    { type: 'text', text: 'mobile follow-up steer' },
  ] }, 'mobile:more');
  assert.equal(extra.result.value?.delivery, 'steered');
  releaseNext();
  await until(() => !runtime.active.size && seen.filter(r => r[0] === 'turn/completed').length === 2,
    'mobile follow-up did not finish on both connections');
  await until(() => events.some(e => e.type === 'turn/end'), 'missing live end');
  ctrl.abort();
  await listener;
  assert.equal(events.filter(e => e.type === 'turn/start').length, 1);
  assert.equal(events.filter(e => e.type === 'user/message').length, 2);
  assert.ok(events.some(e => e.type === 'assistant/chunk'));
  assert.ok(events.some(e => e.type === 'assistant/message'));
  assert.ok(prompts.some(p => p.again));
  runtime.cache.clear();
  const history = await callSessions(ctx, 'history', { sessionId });
  const users = history.result.value.events.filter(e => e.type === 'user/message');
  assert.equal(users.filter(e => e.data.content[0]?.text === 'next mobile turn').length, 1);
  assert.equal(users.at(-2).data.clientMessageId, 'mock2');
  assert.equal(users.at(-1).data.clientMessageId, 'more');
  assert.equal((await next()).result.ok, true);
  assert.equal(commands.filter(k => k === 'turn/start' || k === 'thread/resume').length, 0);
  assert.equal(seen.filter(row => row[0] === 'turn/started').length, 2);
  assert.equal(seen.filter(row => row[0] === 'turn/completed').length, 2);
  const last = await callSessions(ctx, 'prompt', { sessionId, content: [
    {type: 'text', text:'stop this turn'},
  ] }, 'mobile:stop');
  assert.equal(last.result.ok, true, JSON.stringify(last));
  await until(() => prompts.some(p => p.stop), 'missing cancel target');
  assert.equal((await callSessions(ctx, 'cancel', { sessionId })).result.ok, true);
  await until(() => !runtime.active.size && seen.filter(r => r[0] === 'turn/completed').length === 3,
    'mobile interrupt timed out on one of the two connections');
  assert.equal(seen.at(-1)[2], 'interrupted');
  assert.equal(seen.filter(row => row[0] === 'turn/started').length, 3);
  t.diagnostic('Two completed turns, one interrupted, no duplicate or stale deliveries.');
});
