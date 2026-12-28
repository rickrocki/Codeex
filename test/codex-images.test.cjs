'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const flush = () => new Promise(resolve => setImmediate(resolve));
const image = { kind: 'image', path: '/out/图%20(1).png', name: '图%20(1).png' };

function setup() {
  let now = 10, state;
  const timers = new Map();
  const ctx = vm.createContext({
    AbortController, Date: { now: () => now },
    setTimeout(fn, ms) { timers.set(fn, now + ms); return fn; },
    clearTimeout(fn) { timers.delete(fn); },
  });
  for (const file of ['images.js', 'files.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../android/src', file), 'utf8'), ctx);
  }
  function advance(ms) {
    now += ms;
    for (const [fn, time] of timers) {
      if (time <= now) { timers.delete(fn); fn(); }
    }
  }
  const ui = { Image: { getSize: (uri, ok) => ok(400, 500) } };
  const photos = ctx[Symbol.for('app.codeex.images')] = ctx.codeexImages(value => { state = value; }, ui);
  const calls = [], shown = [], disk = new Map();
  const api = {
    session: { instanceId: 'desktop', deviceId: 'A' },
    base: url => url, headers: () => ({}), unwrap: res => res,
    meta: { status: 'ok', size: 810, mtime: 63 },
    async request(route, req) {
      calls.push([route, JSON.parse(req.body), req.signal]);
      if (api.offline) throw new Error('connection failed');
      return { items: [api.meta] };
    },
  };
  const key = (id, version, file) => JSON.stringify([id, version, file]);
  const service = {
    fileNameOfPath: s => s.split('/').pop(),
    deliverableTooLargeError: () => null,
    hasLocalDeliverable: async (...args) => disk.has(key(...args)),
    async fetchDeliverableFile(client, id, file, progress, translate, start, unused, signal, forViewer) {
      assert.equal(forViewer, true);
      const k = key(id, file.presentation, file.path);
      if (!disk.has(k)) {
        calls.push(['transfer', k, signal]);
        disk.set(k, { uri: 'file:///cache/' + calls.length + '.png' });
      }
      return disk.get(k);
    },
  };
  const unexpected = () => assert.fail('unexpected file action or details sheet');
  ctx[Symbol.for('app.codeex.file.show')] = unexpected;
  const link = ctx.codeexLink(unexpected, service, { deliverableKindOf: () => 'image' });
  const card = ctx.codeexCard(unexpected, api, 'codex-one', [service, null, (...args) => shown.push(args)]);
  const tap = (id = 'codex-one', options) => link(api, id, image.path, null, options);
  return { api, calls, card, ctx, disk, photos, service, shown, tap, timers, ui, advance, state: () => state };
}

test('image links and cards open the same local original without a second dialog or transfer', async () => {
  const s = setup();
  const first = s.tap();
  await Promise.all([s.tap(), s.card(image, 'open'), s.tap()]);
  const opened = await first;
  assert.equal(opened.type, 'image');
  assert.match(opened.uri, /^file:\/\//);
  assert.deepEqual(s.calls.map(row => row[0]), ['/api/mobile/v1/session/artifacts', 'transfer']);
  assert.deepEqual(s.calls[0][1], { sessionId: 'codex-one', paths: [image.path] });
  assert.deepEqual(s.shown, []);
  await s.card(image, 'open');
  assert.deepEqual(s.shown, [[opened.uri, image.name]]);
  assert.equal((await s.tap()).uri, opened.uri);
  assert.equal(s.calls.length, 2);
  s.advance(20000);
  assert.equal((await s.tap()).uri, opened.uri);
  assert.equal(s.calls.length, 3);
  assert.equal(s.disk.size, 1);
  assert.equal(s.timers.size, 0);
});

test('same-size replacement, device/session changes and cache eviction cannot reuse the wrong image', async () => {
  const s = setup();
  const first = await s.tap();
  s.api.meta.mtime++;
  s.advance(16000);
  const next = await s.tap();
  assert.notEqual(next.uri, first.uri);
  assert.notEqual((await s.tap('codex-two')).uri, next.uri);
  s.api.session.deviceId = 'B';
  assert.notEqual((await s.tap()).uri, next.uri);
  assert.equal(s.disk.size, 4);
  s.api.session.deviceId = 'A';
  s.disk.clear();
  await s.tap();
  assert.equal(s.disk.size, 1);
  assert.equal(s.calls.filter(c => c[0] === 'transfer').length, 5);
});

test('offline preview uses local data, missing and denied originals expose retry and never download', async () => {
  const s = setup();
  const first = await s.tap();
  s.advance(20000);
  s.api.offline = true;
  assert.equal((await s.tap()).uri, first.uri);
  s.api.offline = false;
  for (const status of ['missing', 'denied']) {
    s.api.meta.status = status;
    const result = s.tap();
    await flush();
    assert.equal(s.state().error, '图片加载失败');
    s.api.meta.status = 'ok';
    s.state().retry();
    s.state().retry();
    assert.equal((await result).uri, first.uri);
    s.advance(20000);
  }
  assert.equal(s.calls.filter(c => c[0] === 'transfer').length, 1);
  assert.equal(s.timers.size, 0);
});

test('a hung image can time out, retry or close without a late response opening another viewer', async () => {
  const s = setup();
  const hang = Promise.withResolvers();
  const real = s.api.request;
  let signal;
  s.api.request = (route, req) => { signal = req.signal; return hang.promise; };
  const result = s.tap();
  await flush();
  s.advance(300);
  assert.equal(s.state().image, true);
  s.advance(45000);
  await flush();
  assert.equal(signal.aborted, true);
  assert.equal(s.state().error, '图片加载超时');
  s.api.request = real;
  s.state().retry();
  assert.equal((await result).type, 'image');
  hang.resolve({ items: [s.api.meta] });
  await flush();
  assert.equal(s.calls.length, 2);
  assert.equal(s.state(), null);
  const parent = new AbortController();
  s.api.request = (route, req) => { signal = req.signal; return new Promise(() => {}); };
  const cancelled = s.tap('codex-next', { signal: parent.signal });
  await flush();
  parent.abort();
  assert.equal((await cancelled).uri, undefined);
  assert.equal(signal.aborted, true);
  assert.equal(s.timers.size, 0);
});

test('rebuilding the viewer reuses the same native cache entry and does not keep file bytes in JS', async () => {
  const s = setup();
  const first = await s.tap();
  s.ctx[Symbol.for('app.codeex.images')] = s.ctx.codeexImages(() => {}, s.ui);
  const reopened = await s.tap();
  assert.equal(reopened.uri, first.uri);
  assert.deepEqual(Object.keys(reopened).sort(), ['type', 'uri']);
  assert.equal(s.calls.filter(c => c[0] === 'transfer').length, 1);
});

test('an attachment disk hit must decode and match the device, session, attachment and media type', async () => {
  const s = setup();
  const scope = { session: s.api.session, sessionId: 'codex-one' };
  const source = { attachmentId: 'codeex:photo', mediaType: 'image/webp' };
  const paths = [];
  let reads = 0;
  const fetch = s.ctx.codeexImageFetch(async () => {
    reads++;
    return { uri: 'file:///fresh' };
  }, { exists: async file => file === '/A/preview' }, (session, id, photo, type) => {
    paths.push([session.deviceId, id, photo, type]);
    return '/' + session.deviceId + '/preview';
  });
  assert.equal((await fetch(scope, source, s.api)).uri, 'file:///A/preview');
  assert.deepEqual(paths, [['A','codex-one','codeex:photo','image/webp']]);
  assert.equal(reads, 0);
  s.ui.Image.getSize = (uri, ok, error) => error();
  assert.equal((await fetch(scope, source, s.api)).uri, 'file:///fresh');
  scope.session = { deviceId: 'B' };
  assert.equal((await fetch(scope, source, s.api)).uri, 'file:///fresh');
  assert.equal(reads, 2);
  assert.equal(s.timers.size, 0);
});

test('opening a pending tile joins its resource and suppresses stale completions after navigation', async () => {
  const s = setup();
  const context = { api: s.api, sessionId: 'codex-one' };
  const slot = Symbol.for('app.codeex.currentChat');
  const entry = { image: { attachmentId: 'codeex:photo' } };
  const response = Promise.withResolvers();
  const resource = {
    peek: () => resource.view,
    ensure: async (scope, source, api, options) => {
      s.calls.push([scope.sessionId, source.attachmentId, api, options.signal]);
      resource.view = await response.promise;
    },
  };
  const tap = () => s.ctx.codeexOpenTile(resource, context, entry, uri => s.shown.push(uri));
  s.ctx[slot] = [s.api, context.sessionId];
  const first = tap();
  await tap();
  await flush();
  assert.equal(s.calls.length, 1);
  assert.equal(s.calls[0][0], 'codex-one');
  assert.equal(s.calls[0][2], s.api);
  s.ctx[slot] = [s.api, 'codex-two'];
  response.resolve({ phase: 'ready', uri: 'file:///A/preview' });
  await first;
  assert.deepEqual(s.shown, []);
  s.ctx[slot] = [s.api, context.sessionId];
  await tap();
  assert.deepEqual(s.shown, ['file:///A/preview']);
  assert.equal(s.timers.size, 0);
});

test('a slow Markdown image uses an abortable long request and manual cancellation releases the slot', async () => {
  const s = setup();
  const fetch = s.ctx.codeexImageFetch((scope, source, client) => client.sessionLocalImage(source.id));
  let req;
  s.api.request = (route, init) => {
    assert.equal(route, '/api/mobile/v1/session/local-image');
    req = init;
    return new Promise(() => {});
  };
  const stop = new AbortController();
  const pending = fetch(null, { id: '0123456789abcdef' }, s.api, stop.signal);
  await flush();
  assert.equal(req.longRequest, true);
  assert.deepEqual(JSON.parse(req.body), { id: '0123456789abcdef' });
  stop.abort();
  await assert.rejects(pending, /取消/);
  assert.equal(req.signal.aborted, true);
  const stalled = fetch(null, { id: '0123456789abcdef' }, s.api);
  await flush();
  s.advance(35000);
  await assert.rejects(stalled, /超时/);
  assert.equal(req.signal.aborted, true);
  assert.equal(s.timers.size, 0);
});
