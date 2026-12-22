'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { mkdtempSync, writeFileSync, rmSync } = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { Activity } = require('../lib/mobile/codex/activity.js');
const { Transcript, loadTranscript } = require('../lib/mobile/codex/history.js');
const { CodexRuntime } = require('../lib/mobile/codex/runtime.js');
const { readRollout } = require('../lib/mobile/codex/rollout.js');

const user = { type: 'userMessage', id: 'u', content: [{ type: 'text', text: 'test' }] };
const reply = { type: 'agentMessage', id: 'a', text: 'result' };
const turn = { id: 't', status: 'completed', startedAt: 1, completedAt: 10 };
const threadId = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
const row = { id: threadId };
const sessionId = 'codex-' + threadId;
const command = { type: 'commandExecution', id: 'cmd', status: 'completed', command: 'echo private-marker',
  cwd: 'private-marker', aggregatedOutput: 'private-marker' };
function start() {
  const tr = new Transcript();
  tr.start(turn);
  tr.item(user, 1000);
  return tr;
}

test('activity projection keeps durable message IDs, text, sequence, pagination and receipts intact', async () => {
  const events = async items => loadTranscript({ call: async () => ({ data: [{ ...turn, items }] }) }, threadId, () => 'mobile:m');
  const plain = await events([user, reply]);
  const actions = Array.from({ length: 2300 }, (_, i) => ({ ...command, id: 'cmd' + i }));
  const tr = await events([user, { type: 'reasoning', id: 'private-marker', content: ['private-marker'] },
    ...actions, { ...actions[0] }, { type: 'fileChange', id: 'patch', status: 'completed', changes: ['private-marker'] }, reply]);
  assert.deepEqual(tr.events, plain.events);
  assert.deepEqual(tr.page({ beforeSeq: 3 }), plain.page({ beforeSeq: 3 }));
  const page = tr.activity.page(1, 0, false);
  assert.deepEqual(page.items, [{ seq: 2, text: '运行了命令 ×2300 · 编辑了文件', live: '' }]);
  assert.doesNotMatch(JSON.stringify(page), /private-marker/);
});

test('Windows argument arrays expose a fixed operation category only', () => {
  const activity = new Activity();
  activity.anchor(1);
  for (const [i, [command, live]] of [
    ['private-marker', '正在运行 PowerShell 命令'],
    ['node --test private-marker', '正在运行测试'],
    ['python -B android/build_codeex.py private-marker', '正在构建项目'],
  ].entries()) {
    const item = { type: 'CommandExecution', id: 'step' + i, command: ['C:\\Program Files\\pwsh.exe', '-Command', command] };
    activity.begin(item);
    assert.equal(activity.page(1, 0, true).live, live);
    activity.complete({ ...item, status: 'completed' });
  }
  assert.doesNotMatch(JSON.stringify(activity.page(1, 0, false)), /private-marker|Program Files|pwsh|node|python/);
});

test('parallel starts, repeated ends, failures, rejects and interrupted operations remain distinct', () => {
  const tr = start(), a = tr.activity;
  a.begin({ type: 'reasoning', id: 'r', summary: ['private-marker'] });
  assert.equal(a.page(1, 0, true).live, '正在思考');
  tr.item({ type: 'reasoning', id: 'r' });
  a.begin({ ...command, command: 'node --test private-marker' });
  a.begin({ type: 'fileChange', id: 'edit' });
  assert.equal(a.page(1, 0, true).live, '正在编辑文件');
  tr.item({ type: 'fileChange', id: 'edit', status: 'declined' });
  assert.equal(a.page(1, 0, true).live, '正在运行测试');
  tr.item({ ...command, status: 'failed' });
  tr.item(command);
  tr.item(reply);
  a.begin({ type: 'commandExecution', id: 'c', commandActions: [{ type: 'read', path: 'private-marker' }] });
  assert.equal(a.page(1, 0, true).live, '正在读取文件');
  tr.finish({ ...turn, status: 'interrupted' });
  const page = a.page(1, 0, false);
  assert.equal(page.live, '');
  assert.deepEqual(page.items.map(e => e.text), ['编辑未获批准 · 测试失败', '读取已停止']);
  assert.doesNotMatch(JSON.stringify(page), /private-marker/);
});

test('app-server and desktop rollout activity use the same narrow public labels', async t => {
  const folder = mkdtempSync(path.join(os.tmpdir(), 'codeex-activity-'));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const file = path.join(folder, 'rollout-test.jsonl');
  const records = [
    ['session_meta', { id: threadId }], ['event_msg', { type: 'task_started', turn_id: turn.id }],
    ['response_item', { type: 'message', role: 'user', content: [{ type: 'input_text', text: 'test' }] }],
    ...[{ ...command, type: 'CommandExecution' }, { type: 'Reasoning', id: 'r', raw_content: ['private-marker'] },
      { type: 'FileChange', id: 'p', changes: { 'private-marker': 'private-marker' }, status: 'completed' },
      { type: 'McpToolCall', id: 'm', tool: 'private-marker', arguments: 'private-marker', result: 'private-marker', status: 'failed' },
      { type: 'AgentMessage', id: 's', text: 'private-marker' }].map(item =>
      ['event_msg', { type: 'item_completed', turn_id: turn.id, item }]),
    ['event_msg', { type: 'item_completed', turn_id: 'wrong', item: { type: 'ImageView', path: 'private-marker' } }],
    ['event_msg', { type: 'task_complete', turn_id: turn.id }],
  ];
  writeFileSync(file, records.map(([type, payload]) => JSON.stringify({ type, payload })).join('\n'));
  const tr = (await readRollout(file, row, () => '')).result;
  const page = tr.activity.page(1, 0, false);
  assert.deepEqual(page.items, [{ seq: 2, text: '运行了命令 · 编辑了文件 · 工具调用失败', live: '' }]);
  assert.doesNotMatch(JSON.stringify([page, tr.events]), /private-marker/);
  assert.equal((await readRollout(file, row, null, true)).result.activity.groups.size, 0);
});

test('live item notifications wake only their own turn, with an abortable bounded wait', async t => {
  const client = new EventEmitter();
  client.dispose = () => {};
  const runtime = new CodexRuntime({}, { client, settingsFile: null });
  t.after(() => runtime.dispose());
  const transcript = start();
  const a = transcript.activity;
  runtime.active.set(threadId, { row, transcript, turnId: turn.id });
  runtime.catalog.require = async id => { assert.equal(id, sessionId); return row; };
  const controller = new AbortController();
  const get = () => runtime.activity(sessionId, new URLSearchParams('since=' + a.version), controller.signal);
  const pending = get();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(a.listeners.size, 1);
  client.emit('notification', 'item/started', { threadId, turnId: 'wrong', item: command });
  assert.equal(a.listeners.size, 1);
  client.emit('notification', 'item/started', { threadId, turnId: turn.id, item: command });
  const page = await pending;
  assert.deepEqual(page.items, [{ id: 'codex-t-2', seq: 2, live: '正在运行命令', text: '' }]);
  assert.doesNotMatch(JSON.stringify(page), /private-marker/);
  const cancelled = get();
  await new Promise(resolve => setImmediate(resolve));
  controller.abort();
  await cancelled;
  assert.equal(a.listeners.size, 0);
  client.emit('notification', 'item/completed', { threadId, turnId: turn.id, item: command });
  assert.equal(a.page(1, 0, true).items[0].text, '运行了命令');
});

test('only visible rows are returned, including older pages and the current owner with no tool output', async () => {
  const a = new Activity();
  for (let i = 1; i <= 400; i++) {
    a.anchor(i);
    a.complete({ ...command, id: 'c' + i });
  }
  const page = a.page(1, 0, true, { activity: { type: 'imageView', path: 'private-marker' } });
  assert.equal(page.hasMore, true);
  assert.equal(page.items.length, 128);
  assert.equal(page.items.at(-1).live, '正在查看图片');
  const before = a.page(250, page.items[0].seq, false);
  assert.deepEqual(before.items.map(i => i.seq), Array.from({ length: 23 }, (_, i) => 250 + i));
  assert.equal(before.hasMore, false);
  assert.equal(a.page(400, 0, true, { activity: { type: 'private-marker' } }).live, '');
  const c = new AbortController();
  await a.wait(a.version, c.signal, 5);
  assert.equal(a.listeners.size, 0);
});
