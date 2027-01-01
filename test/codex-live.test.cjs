'use strict';

// Opt-in real CLI test. CODEX_HOME, project, provider and all messages are
// disposable. The provider listens only on loopback and never calls a model.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const { CodexClient } = require('../lib/mobile/codex/client.js');
const { installCodex } = require('../lib/mobile/codex/runtime.js');
const { runtimeOf, WORKSPACE } = require('../lib/mobile/codex/registry.js');
const { callSessions } = require('../lib/mobile/rpc.js');
const { buildMessagesSnapshot } = require('../lib/mobile/session-snapshot.js');

async function until(fn, message) {
  for (let i = 0; i < 200; i++) {
    if (await fn()) return;
    await delay(75);
  }
  assert.fail(message);
}

test('local CLI: create, stream, restart, resume original history and interrupt', {
  skip: process.env.AIHUB_CODEX_TEST !== '1', timeout: 90000,
}, async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'aihub-test-codex-'));
  const home = path.join(root, 'codex');
  const newCwd = path.join(root, 'project');
  fs.mkdirSync(home);
  fs.mkdirSync(newCwd);
  const requests = [];
  const server = http.createServer(async (req, res) => {
    if (req.method !== 'POST' || !req.url.endsWith('/responses')) {
      res.writeHead(404).end();
      return;
    }
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const text = Buffer.concat(chunks).toString();
    requests.push({ first: text.includes('hello fixture'), second: text.includes('continue fixture') });
    const n = requests.length;
    const id = 'resp_' + n;
    const item = { type: 'message', id: 'msg_' + n, role: 'assistant', phase: 'final_answer',
      content: [{ type: 'output_text', text: 'reply ' + n, annotations: [] }], status: 'completed' };
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
    function event(type, fields) {
      res.write('event: ' + type + '\ndata: ' + JSON.stringify({ type, ...fields }) + '\n\n');
    }
    event('response.created', { response: { id, status: 'in_progress', output: [] } });
    event('response.output_item.added', { output_index: 0, item: { ...item, status: 'in_progress', content: [] } });
    event('response.output_text.delta', { output_index: 0, content_index: 0, item_id: item.id, delta: 'reply ' + n });
    if (n >= 3) return;
    event('response.output_item.done', { output_index: 0, item });
    event('response.completed', { response: { id, status: 'completed', output: [item],
      usage: { input_tokens: 10, output_tokens: 4, total_tokens: 14 } } });
    res.end();
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  fs.writeFileSync(path.join(home, 'config.toml'), [
    'model_provider = "fixture"', 'model = "gpt-5.4"', 'sandbox_mode = "read-only"',
    'approval_policy = "on-request"', 'model_reasoning_effort = "low"', '[model_providers.fixture]',
    'name = "AIHub loopback fixture"', 'base_url = "http://127.0.0.1:' + server.address().port + '/v1"',
    'wire_api = "responses"', 'request_max_retries = 0', 'stream_max_retries = 0',
    '[analytics]', 'enabled = false', '[feedback]', 'enabled = false',
  ].join('\n'));
  const ctx = { apiProxy: { sessions: { list: async () => ({ result: { ok: true, value: { items: [] } } }) } } };
  let close;
  const events = [];
  function start() {
    const env = { ...process.env, CODEX_HOME: home, GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0' };
    for (const key of Object.keys(env)) if (/^(?:OPENAI|CODEX_API|AZURE_OPENAI|CHATGPT)/i.test(key)) delete env[key];
    const client = new CodexClient({ env, cwd: root });
    client.on('notification', (method, p) => {
      if (method === 'turn/completed') events.push('turn:' + p.turn.status);
      if (method === 'error') events.push('error:' + (typeof p.error?.codexErrorInfo === 'string' ? p.error.codexErrorInfo : 'rpc'));
    });
    const dispose = installCodex(ctx, { client, home, newCwd: fs.existsSync(newCwd) ? newCwd : path.join(root, 'safe'),
      settingsFile: path.join(root, 'settings.json') });
    close = async () => {
      const child = client.child;
      dispose();
      if (child && child.exitCode == null) await once(child, 'exit');
    };
  }
  t.after(async () => {
    await close?.();
    server.closeAllConnections();
    server.close();
    assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
    assert.match(path.basename(root), /^aihub-test-codex-[\w-]+$/);
    await fs.promises.rm(root, { recursive: true, maxRetries: 15, retryDelay: 200 });
  });
  const invoke = async (method, payload, rpcId) => {
    const { result } = await callSessions(ctx, method, payload, rpcId);
    assert.equal(result.ok, true, method + ' ' + (result.error?.code || ''));
    return result.value;
  };
  start();
  const { sessionId } = await invoke('create', { workspaceId: WORKSPACE });
  assert.match(sessionId, /^codex-/);
  const send = (text, id) => invoke('prompt', { sessionId, content: [{ type: 'text', text }] }, 'mobile:' + id);
  const ac = new AbortController();
  const seen = [];
  const collect = (async () => {
    for await (const frame of runtimeOf(ctx).streams.listen(sessionId, ac.signal)) seen.push(frame.payload.event.type);
  })();
  await send('hello fixture', 'first');
  await until(() => !runtimeOf(ctx).active.size, 'first turn timed out');
  ac.abort();
  await collect;
  t.diagnostic('First turn ' + JSON.stringify({ events, seen, requests: requests.length }));
  assert.equal(requests.length, 1);
  assert.ok(seen.includes('assistant/chunk'));
  assert.deepEqual(seen.filter(s => s !== 'assistant/chunk'), ['turn/start', 'user/message', 'assistant/message', 'turn/end']);
  await close();
  start();
  // A Windows cold start can outlast the catalog's first-read budget.
  // Wait for the same session to be observable, not just the first snapshot.
  async function afterRestart() {
    const catalog = runtimeOf(ctx).catalog;
    let list;
    await until(async () => {
      list = await invoke('list', {});
      if (list.items.some(item => item.sessionId === sessionId)) return true;
      if (catalog.error) throw catalog.error;
      if (catalog.refreshing) {
        t.diagnostic('Waiting for the in-flight cold catalog read');
        await catalog.refreshing;
      }
      return false;
    }, 'The original session never became visible after restart');
    assert.equal(list.items.length, 1);
    assert.equal(list.items[0].sessionId, sessionId);
    return list;
  }
  await afterRestart();
  const snapshot = () => buildMessagesSnapshot(ctx, sessionId);
  const history = await snapshot();
  assert.equal(history.ok, true);
  assert.deepEqual(history.items.map(row => row.text), ['hello fixture', 'reply 1']);
  assert.equal(history.items[0].clientMessageId, 'first');
  await send('continue fixture', 'second');
  await until(() => !runtimeOf(ctx).active.size, 'resumed turn timed out');
  assert.equal(requests.length, 2);
  assert.ok(requests[1].first && requests[1].second, 'original context reached local provider');
  await send('continue fixture', 'second');
  assert.equal(requests.length, 2);
  assert.deepEqual((await snapshot()).items.map(row => row.text), ['hello fixture', 'reply 1', 'continue fixture', 'reply 2']);
  await close();
  await fs.promises.rename(newCwd, path.join(root, 'renamed-project'));
  start();
  const missing = await afterRestart();
  assert.match(missing.items[0].projections.values.title, /只读续聊/);
  await send('interrupt fixture', 'third');
  await until(() => requests.length >= 3, 'no interrupt target');
  assert.equal(fs.existsSync(newCwd), false);
  assert.ok(fs.existsSync(path.join(root, 'safe', 'ReadOnly', sessionId.slice(6))));
  await invoke('cancel', { sessionId });
  await until(() => !runtimeOf(ctx).active.size, 'interrupt timed out');
  assert.equal(events.at(-1), 'turn:interrupted');
});
