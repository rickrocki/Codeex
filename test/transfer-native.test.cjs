'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, rmSync, mkdtempSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { spawnSync, execFileSync } = require('node:child_process');
const vm = require('node:vm');

const src = join(__dirname, '..', 'android', 'src');
const code = readFileSync(join(src, 'transfer-native.js'), 'utf8');
const authority = 'content://app.codeex.mobile.transfer/';
const tick = () => new Promise(resolve => setImmediate(resolve));

function bridge(handler) {
  const calls = [];
  const native = {
    async readFile(uri, encoding, transform) {
      assert.ok(uri.startsWith(authority));
      assert.equal(encoding, 'utf8');
      assert.equal(transform, false);
      calls.push(uri.slice(authority.length));
      return JSON.stringify(await handler(calls.at(-1)));
    },
  };
  const rn = { TurboModuleRegistry: { get(name) {
    assert.equal(name, 'ReactNativeBlobUtil');
    return native;
  } } };
  const sandbox = { setTimeout: fn => setImmediate(fn) };
  vm.runInNewContext(code, sandbox);
  return { calls, files: sandbox.codeexTransferFiles(rn) };
}

test('native bridge reads a selected document after the Android picker returns', async () => {
  const data = Buffer.alloc(262144, 0xff).toString('base64');
  const replies = [{ id: 'a' }, { status: 'waiting' }, { id: 'a', name: '照片.jpg', status: 'reading' }, { data }, {}];
  const { files, calls } = bridge(() => replies.shift());
  const item = await files.pick();
  assert.equal(item.name, '照片.jpg');
  assert.equal(await files.read(item.id, 0, 262144), data);
  await files.close(item.id);
  assert.deepEqual(calls, ['pick', 'state/a', 'state/a', 'read/a/0/262144', 'close/a']);
});

test('native bridge keeps Unicode names and base64 intact and waits for save confirmation', async () => {
  const name = '资料 + #1 ?.docx';
  const replies = [{ id: 'b' }, {}, {}, { status: 'waiting' }, { status: 'done' }];
  const { files, calls } = bridge(() => replies.shift());
  const id = await files.create(name, 2);
  await files.write(id, 0, '+/8=');
  await files.finish(id, '0'.repeat(64));
  await files.cancel();
  assert.deepEqual(calls, ['create/2?' + encodeURIComponent(name), 'write/b/0?+/8=',
    'finish/b/' + '0'.repeat(64), 'state/b', 'state/b']);
});

test('cancellation releases both a late picker handle and a picker in progress', async () => {
  for (const before of [true, false]) {
    let respond;
    const { files, calls } = bridge(op => {
      if (op === (before ? 'pick' : 'state/c')) return new Promise(resolve => { respond = resolve; });
      if (op === 'pick') return { id: 'c' };
      return {};
    });
    const job = files.pick();
    await tick();
    await files.cancel();
    respond({ id: 'c', status: 'reading' });
    await assert.rejects(job, { code: 'cancelled' });
    await tick();
    assert.ok(calls.includes('close/c'));
  }
});

test('provider error codes propagate without exposing local request details', async () => {
  const { files } = bridge(op => {
    if (op === 'pick') return { error: 'busy' };
    if (op.startsWith('finish/')) return { error: 'checksum' };
    throw new Error('private provider details ' + op);
  });
  await assert.rejects(files.pick(), { code: 'busy' });
  await assert.rejects(files.finish('a', '1'.repeat(64)), { code: 'checksum' });
  await assert.rejects(files.create('secret.pdf', 0), { code: 'io', message: 'Codeex transfer' });
});

test('Android transfer cache handles same names, bounds, SHA-256, cancellation and empty files', t => {
  if (spawnSync('javac', ['-version']).error?.code === 'ENOENT') return t.skip('Requires JDK');
  const work = mkdtempSync(join(tmpdir(), 'codeex-native-test-'));
  try {
    execFileSync('javac', ['-encoding', 'UTF-8', '--release', '8', '-Xlint:-options', '-d', work,
      join(src, 'transfer', 'TransferFile.java'), join(__dirname, 'fixtures', 'TransferFileTest.java')]);
    execFileSync('java', ['-ea', '-cp', work, 'app.codeex.mobile.transfer.TransferFileTest', join(work, 'cache')]);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});
