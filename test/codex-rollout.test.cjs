'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { readRollout, savedImageAt } = require('../lib/mobile/codex/rollout.js');
const { decodeImage } = require('../lib/mobile/codex/images.js');

const row = { id: 'sample' };
const stamp = i => new Date(Date.UTC(2026, 10, 1, 0, 0, i)).toISOString();
const line = (ordinal, type, payload) => JSON.stringify({ timestamp: stamp(ordinal), ordinal, type, payload }) + '\n';
const message = text => ({ type: 'message', role: 'user', content: [{ type: 'input_text', text }] });
const header = line(0, 'session_meta', { id: row.id }) +
  line(1, 'event_msg', { type: 'task_started', turn_id: 'one' }) +
  line(2, 'response_item', message('first'));

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pilot-rollout-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'rollout-sample.jsonl');
  fs.writeFileSync(file, header);
  return file;
}

// Stream the large value without allocating a second full record in the test.
function startLargeLine(file, record) {
  const [prefix, suffix] = record.split('<large>');
  const fd = fs.openSync(file, 'a');
  try {
    fs.writeSync(fd, prefix);
    const chunk = Buffer.alloc(1024 * 1024, 97);
    for (let i = 0; i < 25; i++) fs.writeSync(fd, chunk);
  } finally { fs.closeSync(fd); }
  return suffix;
}

function png(bytes) {
  const data = Buffer.alloc(bytes);
  Buffer.from('89504e470d0a1a0a0000000d494844520000000200000003', 'hex').copy(data);
  return data.toString('base64');
}

test('ordinal output across blocks waits for its newline and preserves time and attachment offsets', async t => {
  const file = fixture(t);
  const before = await readRollout(file, row);
  const suffix = startLargeLine(file, line(3, 'response_item', {
    type: 'function_call_output', output: '<large>{"type":"message","role":"user"}',
  }));
  const partial = await readRollout(file, row, null, false, null, before);
  assert.equal(partial.offset, before.offset);
  assert.equal(partial.lastTime, Date.parse(stamp(2)));

  fs.appendFileSync(file, suffix);
  const complete = await readRollout(file, row, null, false, null, partial);
  assert.equal(complete.offset, fs.statSync(file).size);
  assert.equal(complete.lastTime, Date.parse(stamp(3)));
  assert.equal(complete.result.events.length, 2);

  const image = 'data:image/png;base64,' + png(65536);
  const item = message('after');
  item.content.push({ type: 'input_image', image_url: image });
  fs.appendFileSync(file, line(4, 'response_item', item));
  const tail = await readRollout(file, row, null, false, null, complete);
  assert.equal(tail.result.events[0], before.result.events[0]);
  assert.equal(tail.result.events.length, 3);
  const [entry] = tail.result.imageRefs.values();
  assert.equal(entry.location.offset, complete.offset);
  assert.equal(await savedImageAt(file, entry), image);
  assert.deepEqual((await readRollout(file, row)).result.events, tail.result.events);
});

test('ordinal skips preserve completed timestamps, detailed failures and partial small records', async t => {
  const file = fixture(t);
  fs.appendFileSync(file, line(3, 'event_msg', { type: 'exec_command_end', call_id: 'failed',
    output: 'x'.repeat(70000), status: 'failed', exit_code: 1 }));
  fs.appendFileSync(file, line(4, 'event_msg', { type: 'token_count' }));
  const offset = fs.statSync(file).size;
  const next = line(5, 'response_item', { type: 'custom_tool_call_output', output: 'abc' });
  fs.appendFileSync(file, next.slice(0, -4));
  const state = await readRollout(file, row);
  assert.equal(state.offset, offset);
  assert.equal(state.lastTime, Date.parse(stamp(4)));
  assert.equal(state.result.activity.page(1, 0, true).items[0].text, '命令失败');
  fs.appendFileSync(file, next.slice(-4));
  const after = await readRollout(file, row, null, false, null, state);
  assert.equal(after.lastTime, Date.parse(stamp(5)));
  assert.equal(after.offset, fs.statSync(file).size);
});

test('visible ordinal messages are still subject to the 24 MiB record limit', async t => {
  const file = fixture(t);
  const suffix = startLargeLine(file, line(3, 'response_item', message('<large>')));
  fs.appendFileSync(file, suffix);
  await assert.rejects(readRollout(file, row), { code: 'codex-history' });
});

test('unknown envelope fields fall back to parsing, including rollbacks after ignored output', async t => {
  const file = fixture(t);
  const record = JSON.stringify({ timestamp: stamp(3), ordinal: 3, extra: { type: 'function_call_output' },
    type: 'response_item', payload: message('second') });
  fs.appendFileSync(file, record + '\n' + line(4, 'event_msg', { type: 'task_complete', turn_id: 'one' }));
  const before = await readRollout(file, row);
  assert.equal(before.result.events[2].data.content[0].text, 'second');
  fs.appendFileSync(file, line(5, 'event_msg', { type: 'task_started', turn_id: 'two' }) +
    line(6, 'response_item', message('discarded')) +
    line(7, 'response_item', { type: 'function_call_output', output: 'ignored' }) +
    line(8, 'event_msg', { type: 'thread_rolled_back', num_turns: 1 }));
  const after = await readRollout(file, row, null, false, null, before);
  assert.equal(after.rewound, true);
  assert.deepEqual(after.result.events, before.result.events);
});

test('large images check the entire base64 string and retain the original representation', () => {
  const data = png(65536);
  const url = 'data:image/png;base64,' + data;
  const expected = { mediaType: 'image/png', width: 2, height: 3, bytes: 65536 };
  assert.deepEqual(decodeImage(url, false, true), expected);
  assert.deepEqual(decodeImage(data, true), { ...expected, data });
  const unpadded = data.replace(/=+$/, '');
  assert.equal(decodeImage(unpadded, true).data, unpadded);
  assert.equal(decodeImage(url.replace('png', 'jpeg')), null);
  for (const char of [' ', '*', '-', '_', '=', '\n', '中']) {
    const bad = url.slice(0, -7) + char + url.slice(-6);
    assert.equal(decodeImage(bad, false, true), null);
  }
});
