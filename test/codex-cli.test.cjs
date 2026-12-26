'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path').win32;
const { EventEmitter } = require('node:events');
const { PassThrough, Writable } = require('node:stream');
const vm = require('node:vm');
const { loadModels, checkedSelection } = require('../lib/mobile/codex/settings.js');

const source = fs.readFileSync(require.resolve('../lib/mobile/codex/client.js'), 'utf8');
const pkg = 'D:\\Program Files\\WindowsApps\\OpenAI.Codex_26.12.0.0_x64__2p2nqsd0c76g0';
const bundled = path.join(pkg, 'app', 'resources', 'codex.exe');
const cache = 'C:\\Local\\OpenAI\\Codex\\bin\\123456789abcdef0\\codex.exe';
const npm = 'C:\\Roaming\\npm\\node_modules\\@openai\\codex\\node_modules\\@openai\\codex-win32-x64\\vendor\\x86_64-pc-windows-msvc\\bin\\codex.exe';

// Exercise both discovery paths without spawning PowerShell, an installed CLI
// or a real model. The older fixture has no Persistent entry in model/list.
function fixture(locations, files) {
  const launches = [], probes = [];
  const env = { SystemRoot: 'C:\\Windows', LOCALAPPDATA: 'C:\\Local', APPDATA: 'C:\\Roaming',
    CODEEX_SHARED_CLI: 'C:\\Codeex\\Codeex.Bridge.exe', PATH: 'D:\\Tools' };
  const disk = {
    readdirSync: () => [{ name: path.basename(path.dirname(cache)), isDirectory: () => true }],
    existsSync: file => files.includes(file),
    statSync: file => ({ isFile: () => files.includes(file), mtimeMs: 5000 }),
  };
  function probe(file, args, opts) {
    probes.push({ file, args, opts });
    if (locations == null) throw new Error('package API unavailable');
    return locations;
  }
  const processes = {
    execFileSync: probe,
    execFile(file, args, opts, done) {
      queueMicrotask(() => {
        try { done(null, { stdout: probe(file, args, opts) }); } catch (error) { done(error); }
      });
    },
    spawn(file, args, opts) {
      launches.push({ file, args, opts });
      const child = new EventEmitter();
      child.stdout = new PassThrough();
      child.stdin = new Writable({ write(chunk, _, done) {
        const { id, method } = JSON.parse(chunk);
        const efforts = file === bundled ? ['high', 'persistent'] : ['high'];
        const result = method === 'model/list' ? { data: [{ model: 'fixture', defaultReasoningEffort: 'high',
          supportedReasoningEfforts: efforts.map(reasoningEffort => ({ reasoningEffort })) }] } : {};
        if (id != null) child.stdout.write(JSON.stringify({ id, result }) + '\n');
        done();
      } });
      child.stdin.on('finish', () => { child.exitCode = 0; child.stdout.end(); child.emit('exit', 0); });
      return child;
    },
  };
  const module = {};
  const mocks = { 'node:fs': disk, 'node:path': path, 'node:child_process': processes };
  vm.runInNewContext(source, { module, process: { platform: 'win32', arch: 'x64', env },
    require: name => mocks[name] || require(name), setTimeout, clearTimeout });
  return { ...module.exports, launches, probes };
}

test('registered Desktop CLI wins over stale cache for builds, direct and read-only clients', async t => {
  const earlier = pkg.replace('26.12.', '26.9.');
  const locations = [earlier, pkg, ''].join('\r\n');
  const files = [cache, npm, bundled, path.join(earlier, 'app', 'resources', 'codex.exe')];
  for (const shared of [false, true]) {
    const { CodexClient, executable, launches, probes } = fixture(locations, files);
    assert.equal(executable(), bundled);
    const client = new CodexClient({ shared, desktop: { status: async () => ({ shared: false }) } });
    t.after(() => client.dispose());
    const [catalog] = await Promise.all([loadModels(client, {}), loadModels(client, {})]);
    assert.equal(probes.length, 2, 'one build query and one shared lookup for concurrent requests');
    for (const { file, args, opts } of probes) {
      assert.equal(file, 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe');
      assert.match(args.at(-1), /FindPackagesForUser\('', 'OpenAI\.Codex_2p2nqsd0c76g0'\)/);
      assert.equal(opts.shell, false);
    }
    assert.equal(launches.length, 1);
    assert.equal(launches[0].file, bundled);
    assert.equal(launches[0].opts.shell, false);
    assert.equal(checkedSelection(catalog, { provider: 'codex', model: 'fixture',
      reasoningEffort: 'persistent' }).reasoningEffort, 'persistent');
  }
});

test('unavailable package, wrong publisher or missing bundled CLI keeps existing fallback order', async t => {
  for (const location of [null, '', pkg, pkg.replace('2p2nqsd0c76g0', 'another'), pkg.replace('WindowsApps', 'Temp')]) {
    const files = [cache, npm, 'D:\\Tools\\codex.exe'];
    if (location && location !== pkg) files.push(path.join(location, 'app', 'resources', 'codex.exe'));
    const { executable } = fixture(location, files);
    assert.equal(executable(), cache);
    files.shift();
    assert.equal(executable(), npm);
    files.shift();
    assert.equal(executable(), 'D:\\Tools\\codex.exe');
    files.shift();
    assert.throws(executable, { code: 'codex-missing' });
  }
  const { CodexClient, launches } = fixture(null, [cache]);
  const client = new CodexClient();
  t.after(() => client.dispose());
  const catalog = await loadModels(client, {});
  assert.equal(launches[0].file, cache);
  assert.throws(() => checkedSelection(catalog, { provider: 'codex', model: 'fixture',
    reasoningEffort: 'persistent' }), { code: 'session/model-unavailable' });
});

test('disposing a client during package discovery never starts a CLI', async () => {
  const { CodexClient, launches } = fixture(pkg, [bundled]);
  const client = new CodexClient();
  const started = client.connect();
  client.dispose();
  await assert.rejects(started, { code: 'codex-disconnected' });
  assert.equal(launches.length, 0);
});
