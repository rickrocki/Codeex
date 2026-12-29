'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function client(sandbox = {}) {
  sandbox.AbortController = AbortController;
  for (const file of ['transfer-task.js', 'transfer.js']) {
    vm.runInNewContext(readFileSync(join(__dirname, '..', 'android', 'src', file), 'utf8'), sandbox, { filename: file });
  }
  return sandbox;
}

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const tick = () => new Promise(resolve => setImmediate(resolve));

function paired(handler) {
  const calls = [];
  return {
    calls,
    base: path => path,
    headers: json => ({ json }),
    unwrap: async response => response,
    async request(url, request) {
      assert.equal(url, '/api/mobile/v1/transfer');
      assert.equal(request.method, 'POST');
      assert.equal(request.headers.json, true);
      const body = JSON.parse(request.body);
      calls.push(body);
      return handler(body, request.signal);
    },
  };
}

test('Android uploads and receives a Unicode file across chunk boundaries, including verified save acknowledgement', async () => {
  const { codeexTransferTask: run } = client();
  const bytes = Buffer.alloc(262144 * 2 + 37, 0xfe);
  const item = { name: '项目 📎.docx', size: bytes.length, sha256: digest(bytes), id: 'desktop', direction: 'toPhone' };
  const uploaded = [], downloaded = [], closed = [];
  let saved = false;
  const api = paired(async body => {
    assert.equal(body.path, undefined);
    switch (body.op) {
      case 'begin':
        assert.equal(body.name, item.name);
        assert.equal(body.size, bytes.length);
        return { ok: true, id: item.id, chunkSize: 262144 };
      case 'write': {
        assert.equal(body.id, item.id);
        const data = Buffer.from(body.data, 'base64');
        assert.ok(data.length <= 262144);
        uploaded.push(data);
        return { ok: true, offset: body.offset + data.length };
      }
      case 'finish':
        assert.equal(body.sha256, digest(Buffer.concat(uploaded)));
        return { ok: true, item };
      case 'read': {
        const data = bytes.subarray(body.offset, body.offset + 262144);
        return { ok: true, data: data.toString('base64'), offset: body.offset + data.length };
      }
      case 'saved':
        assert.equal(saved, true);
        return { ok: true };
      default:
        assert.fail(body.op);
    }
  });
  const files = {
    pick: async () => ({ ...item, id: 'phone' }),
    async read(id, offset, length) {
      assert.equal(id, 'phone');
      return bytes.subarray(offset, offset + length).toString('base64');
    },
    async create(name, size) {
      assert.equal(name, item.name);
      assert.equal(size, item.size);
      return 'download';
    },
    async write(id, offset, data) {
      assert.equal(id, 'download');
      assert.equal(offset, Buffer.concat(downloaded).length);
      downloaded.push(Buffer.from(data, 'base64'));
    },
    async finish(id, sha256) {
      assert.equal(id, 'download');
      assert.equal(sha256, digest(Buffer.concat(downloaded)));
      saved = true;
    },
    async close(id) { closed.push(id); },
  };
  for (const op of ['send', 'save']) {
    const progress = [];
    await run(api, files, { op, item }, (_, percent) => progress.push(percent)).promise;
    assert.deepEqual(progress, [0, 49, 99, 100]);
  }
  assert.deepEqual(closed, ['phone']);
  assert.deepEqual(api.calls.map(c => c.op), ['begin', 'write', 'write', 'write', 'finish', 'read', 'read', 'read', 'saved']);
  assert.deepEqual(Buffer.concat(downloaded), bytes);
});

test('lost chunk and finish replies retry only the same id and offset, then verify the published file', async () => {
  const { codeexTransferTask: run } = client({ setTimeout: setImmediate, clearTimeout: clearImmediate });
  const data = Buffer.from('abc');
  const item = { id: 'remote', direction: 'toDesktop', name: 'ok.txt', size: data.length, sha256: digest(data) };
  let reads = 0, writes = 0;
  const api = paired(body => {
    if (body.op === 'begin') return { ok: true, id: item.id, chunkSize: 262144 };
    if (body.op === 'write' && writes++) return { ok: true, offset: item.size };
    if (body.op === 'list') return { ok: true, items: [item] };
    throw new Error('Network request failed');
  });
  const files = { pick: async () => ({ ...item, id: 'local' }), close: async () => {},
    read: async () => { reads++; return data.toString('base64'); } };
  const receipt = await run(api, files, { op: 'send' }, () => {}).promise;
  assert.equal(receipt.item.id, item.id);
  assert.equal(reads, 1);
  assert.deepEqual(api.calls.map(x => x.op), ['begin', 'write', 'write', 'finish', 'finish', 'finish', 'list']);
  assert.deepEqual(api.calls[1], api.calls[2]);
});

test('downloads retry transient errors, stop on permission denial and cancel during backoff', async () => {
  const item = { id: 'd', direction: 'toPhone', name: 'photo', sha256: digest('x'), size: 1 };
  for (const mode of ['network', 'permission', 'cancel']) {
    const files = { create: async () => 'local', close: async () => {}, finish: async () => {}, write: async () => {} };
    const api = paired(body => {
      if (mode === 'permission') return { ok: false, error: { code: 'transfer-permission' } };
      if (api.calls.length === 1) throw { status: 503 };
      return body.op === 'saved' ? { ok: true } : { ok: true, offset: 1, data: 'eA==' };
    });
    const task = client({ setTimeout, clearTimeout }).codeexTransferTask(api, files, { op: 'save', item }, () => {});
    if (mode === 'network') {
      await task.promise;
      assert.deepEqual(api.calls.map(c => c.op), ['read', 'read', 'saved']);
      assert.deepEqual(api.calls[0], api.calls[1]);
    } else {
      const rejected = assert.rejects(task.promise, { code: mode === 'cancel' ? 'cancelled' : 'transfer-permission' });
      if (mode === 'cancel') { await tick(); task.cancel(); }
      await rejected;
      assert.equal(api.calls.length, 1);
    }
  }
});

test('an unverifiable finish never resends or removes an upload, even if another file has the same name', async () => {
  const item = { name: 'report.pdf', size: 0, sha256: digest(''), direction: 'toDesktop' };
  const api = paired(body => {
    if (body.op === 'begin') return { ok: true, id: 'expected', chunkSize: 262144 };
    if (body.op === 'list') return { ok: true, items: [{ ...item, id: 'different' }] };
    throw { code: 'timeout' };
  });
  const files = { pick: async () => ({ ...item, id: 'local' }), close: async () => {} };
  const task = client({ setTimeout: setImmediate, clearTimeout: clearImmediate })
    .codeexTransferTask(api, files, { op: 'send' }, () => {});
  await assert.rejects(task.promise, { code: 'transfer-unconfirmed' });
  assert.deepEqual(api.calls.map(c => c.op), ['begin', 'finish', 'finish', 'finish', 'list']);
});

test('Android releases the local snapshot and removes partial uploads on interruption or invalid offset', async () => {
  for (const cancel of [false, true]) {
    const { codeexTransferTask: run } = client();
    const closed = [];
    let finishRead;
    const api = paired(body => body.op === 'begin' ? { ok: true, id: 'remote', chunkSize: 1 } : { ok: true, offset: 0 });
    const task = run(api, {
      pick: async () => ({ id: 'local', name: 'demo.pdf', size: 5 }),
      read: () => new Promise(resolve => { finishRead = resolve; }),
      close: async id => closed.push(id),
    }, { op: 'send' }, () => {});
    await tick();
    if (cancel) task.cancel();
    finishRead('eA==');
    await assert.rejects(task.promise, { code: cancel ? 'cancelled' : 'transfer-offset' });
    assert.deepEqual(api.calls.map(c => c.op), cancel ? ['begin', 'remove'] : ['begin', 'write', 'remove']);
    assert.equal(api.calls.at(-1).id, 'remote');
    assert.deepEqual(closed, ['local']);
  }
});

test('Android rejects oversized, corrupt and incomplete downloads before marking them as saved', async () => {
  for (const code of ['transfer-size', 'checksum', 'transfer-offset', 'cancelled']) {
    const { codeexTransferTask: run } = client();
    const item = { id: 'd', direction: 'toPhone', name: 'test.apk', sha256: '0'.repeat(64), size: code === 'transfer-size' ? 134217729 : 1 };
    const api = paired(() => ({ ok: true, offset: code === 'transfer-offset' ? 2 : 1, data: 'eA==' }));
    const closed = [];
    const task = run(api, {
      create: async () => 'local',
      write: async () => {},
      finish: async () => { throw { code }; },
      close: async id => closed.push(id),
    }, { op: 'save', item }, () => {});
    await assert.rejects(task.promise, { code });
    assert.deepEqual(closed, code === 'transfer-size' ? [] : ['local']);
    assert.deepEqual(api.calls.map(c => c.op), code === 'transfer-size' ? [] : ['read']);
  }
});

test('save succeeds even when the desktop acknowledgement is lost', async () => {
  const api = paired(async () => { throw new Error('offline'); });
  const item = { direction: 'toPhone', name: 'empty.txt', size: 0, sha256: digest(''), id: 'zero' };
  const files = { create: async () => 'local', finish: async () => {} };
  const task = client().codeexTransferTask(api, files, { op: 'save', item }, () => {});
  assert.match(await task.promise, /已保存到手机/);
  assert.deepEqual(api.calls, [{ id: 'zero', op: 'saved' }]);
});

test('the Android sender checks the desktop receipt before displaying success', async () => {
  const api = paired(body => body.op === 'begin' ? { ok: true, id: 'remote', chunkSize: 262144 } :
    { ok: true, item: { id: 'other', size: 0, sha256: digest('') } });
  const files = {
    pick: async () => ({ id: 'local', name: 'notes.txt', size: 0, sha256: digest('') }),
    close: async () => {},
  };
  const task = client().codeexTransferTask(api, files, { op: 'send' }, () => {});
  await assert.rejects(task.promise, { code: 'transfer-checksum' });
  assert.deepEqual(api.calls.map(c => c.op), ['begin', 'finish']);
});

function drawer() {
  const timers = new Set();
  const runtime = client({ setInterval(fn) { timers.add(fn); return fn; }, clearInterval: fn => timers.delete(fn) });
  let index, hooks, key, cleanup;
  const entry = [], panel = [];
  const react = {
    createElement: (type, props, ...children) => ({ type, props, children: children.flat() }),
    useRef(initial) { return hooks[index++] ??= { current: initial }; },
    useState(initial) {
      const ref = this.useRef(initial);
      return [ref.current, value => { ref.current = value; }];
    },
    useLayoutEffect(fn) {
      const ref = this.useRef(null);
      ref.current?.();
      ref.current = fn();
    },
    useEffect(fn) {
      if (!this.useRef(false).current) {
        hooks[index - 1].current = true;
        cleanup = fn();
      }
    },
  };
  const ui = { Modal: 'modal', View: 'view', Text: 'text', Pressable: 'button', ScrollView: 'scroll', AppState: { currentState: 'active' } };
  const layout = { activeDeviceId: 'deepseek', deviceGroups: [], deviceApis: new Map() };
  const files = {};
  const safe = { useSafeAreaInsets: () => ({ top: 0, bottom: 0, right: 0 }) };
  function render() {
    index = 0;
    hooks = entry;
    const host = runtime.codeexTransferHost(react, ui, [{}, safe, layout, [], 'deepseek', () => files, runtime.codeexTransferTask]);
    const sheet = host.type(host.props);
    if (sheet?.props.key !== key) {
      cleanup?.();
      cleanup = undefined;
      panel.length = 0;
      key = sheet?.props.key;
    }
    if (!sheet) return null;
    index = 0;
    hooks = panel;
    return sheet.type(sheet.props);
  }
  function flatten(tree) {
    if (!tree || typeof tree !== 'object') return [];
    return [tree, ...tree.children.flatMap(flatten)];
  }
  function button(title) { return flatten(render()).find(el => el.props?.accessibilityLabel === title)?.props; }
  function open() {
    assert.equal(render(), null, 'closed drawer has no floating button or touch target');
    let closed = false;
    runtime.codeexTransferMenuAction(() => { closed = true; })();
    assert.equal(closed, true, 'dismiss the chat menu when opening the drawer');
  }
  return { render, layout, files, timers, button, open };
}

test('chat menu opens only paired Codex targets, locks the active transfer and cancels refresh on close', async () => {
  const { button, render, layout, timers, files, open } = drawer();
  const skip = paired(() => assert.fail('never route to Deepseek'));
  const first = paired(() => ({ ok: true, items: [] }));
  const second = paired(() => ({ ok: true, items: [] }));
  layout.deviceApis = new Map([['deepseek', skip], ['one', first], ['two', second]]);
  layout.deviceGroups = [
    { name: 'Deepseek', deviceId: 'deepseek', groups: [{ workspaceId: 'other' }] },
    { name: 'Codex · Home', deviceId: 'one' },
    { name: 'Work', deviceId: 'two', groups: [{ workspaceId: 'aihub-local-codex-other' }] },
  ];
  assert.equal(render(), null);
  assert.equal(timers.size, 0);
  open();
  assert.equal(render().type, 'modal');
  await tick();
  assert.equal(button('Deepseek'), undefined);
  assert.deepEqual(first.calls, [{ op: 'list' }]);
  assert.equal(second.calls.length, 0);
  button('Work').onPress();
  render();
  await tick();
  assert.deepEqual(second.calls, [{ op: 'list' }]);
  let picks = 0;
  let cancelled;
  files.pick = () => new Promise((_, reject) => {
    picks++;
    cancelled = () => reject({ code: 'cancelled' });
  });
  files.cancel = async () => cancelled();
  const send = button('发送到 Work');
  assert.equal(send.disabled, false);
  send.onPress();
  send.onPress();
  await tick();
  assert.equal(picks, 1);
  assert.equal(button('Codex · Home').disabled, true);
  assert.equal(button('关闭').disabled, true);
  button('取消传输').onPress();
  await tick();
  assert.equal(button('关闭').disabled, false);
  button('关闭').onPress();
  assert.equal(render(), null);
  assert.equal(timers.size, 0);
  assert.equal(skip.calls.length, 0);
  assert.deepEqual(second.calls.map(c => c.op), ['list', 'list']);
});

test('drawer requires a paired Codex API and never exposes remote error details', async () => {
  const { button, render, layout, open } = drawer();
  const remote = paired(() => ({ ok: false, error: { code: 'transfer-permission', message: 'private' } }));
  layout.deviceGroups = [{ name: 'Codex · Work', deviceId: 'work' }];
  open();
  assert.match(JSON.stringify(render()), /配对码/);
  button('关闭').onPress();
  layout.deviceApis.set('work', remote);
  open();
  render();
  await tick();
  assert.match(JSON.stringify(render()), /完整读写权限/);
  assert.doesNotMatch(JSON.stringify(render()), /private/);
  assert.equal(button('选择文件发到电脑').disabled, true);
});

test('transfer shows nicknames, disambiguates identical computers and keeps its target when reordered', async () => {
  const { button, render, layout, open } = drawer();
  const a = { deviceId: 'a', name: 'Codex · PC', remark: '家里' };
  const b = { deviceId: 'b', name: 'Codex · PC', remark: '办公室' };
  layout.deviceGroups = [a, b];
  layout.deviceApis = new Map([['a', paired(() => ({ ok:true }))], ['b', paired(() => ({ ok:true }))]]);
  open();
  render(); await tick();
  button('办公室').onPress();
  layout.deviceGroups = [b, a];
  render(); await tick();
  assert.equal(button('发送到 办公室').disabled, false);
  a.remark = b.remark = '';
  assert.ok(button('Codex · PC · 电脑 1'));
  assert.ok(button('Codex · PC · 电脑 2'));
  button('关闭').onPress();
  render();
});

test('prefetch bounds the download window and writes out-of-order results in sequence', async () => {
  const chunk = 256 * 1024, data = Buffer.alloc(chunk).toString('base64');
  const item = { id: 'file', name: 'data.bin', direction: 'toPhone', size: chunk * 8, sha256: 'a'.repeat(64) };
  const pending = new Map(), written = [];
  const api = paired(body => {
    if (body.op === 'saved') return { ok: true };
    assert.equal(body.op, 'read');
    return new Promise(resolve => pending.set(body.offset / chunk, () => {
      pending.delete(body.offset / chunk);
      resolve({ ok: true, offset: body.offset + chunk, data });
    }));
  });
  const files = { create: async () => 'local', finish: async () => {},
    write: async (_, offset) => { written.push(offset / chunk); } };
  const task = client().codeexTransferTask(api, files, { op: 'save', item }, () => {});
  await tick();
  assert.equal(pending.size, 2);
  pending.get(1)();
  await tick();
  assert.deepEqual(written, []);
  pending.get(0)();
  await tick();
  assert.equal(pending.size, 4);
  for (const index of [5, 4, 3, 2, 7, 6]) {
    pending.get(index)();
    await tick();
  }
  await task.promise;
  assert.deepEqual(written, [0,1,2,3,4,5,6,7]);
  assert.equal(api.calls.at(-1).op, 'saved');
});

test('cancelling simultaneous retries wakes every pending chunk and makes no native write', async () => {
  const timers = new Set(), signals = [];
  const app = client({ setTimeout(fn) { timers.add(fn); return fn; }, clearTimeout(fn) { timers.delete(fn); } });
  const api = paired((body, signal) => { signals.push(signal); throw Error('offline'); });
  const item = { id: 'file', direction: 'toPhone', size: 1024 * 1024, sha256: 'b'.repeat(64) };
  let closed = 0;
  const files = { create: async () => 'local', close: async () => { closed++; }, write: assert.fail };
  const task = app.codeexTransferTask(api, files, { op: 'save', item }, () => {});
  await tick();
  assert.equal(timers.size, 2);
  task.cancel();
  await assert.rejects(task.promise, { code: 'cancelled' });
  assert.equal(closed, 1);
  assert.equal(timers.size, 0);
  assert.equal(api.calls.length, 2);
  assert.ok(signals.every(s => s.aborted));
});
