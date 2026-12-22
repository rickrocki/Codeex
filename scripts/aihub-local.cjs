'use strict';

// For the desktop profile installed from 0.5.209. Never run pnpm against the
// live profile. Prepare and check a file: dependency in an isolated copy first.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { createHash, randomUUID } = require('node:crypto');
const assert = require('node:assert/strict');
const yaml = require('yaml');
const { join, resolve } = path;
const root = resolve(__dirname, '..');
const home = resolve(process.env.DSH_HOME || join(os.homedir(), '.dsh'));
const profile = join(home, 'profiles', 'desktop');
const name = 'dsh-mobile-plugin';
const plugin = join(profile, 'node_modules', name);
const depDir = 'vendor/aihub-local';
const vendor = join(profile, depDir);
const pref = join(home, 'storages', 'mobile-plugin', 'auto-update.json');
const backupRoot = join(home, 'backups', 'aihub-local');
const version = '0.5.209';
const pkg = 'package.json';
const lock = 'pnpm-lock.yaml';
const read = file => fs.readFileSync(file, 'utf8');
const source = rel => rel === 'icon.png' ? fs.readFileSync(join(root, rel))
  : Buffer.from(read(join(root, rel)).replace(/\r\n/g, '\n'));
const json = file => JSON.parse(read(file));
const digest = file => fs.existsSync(file) ? createHash('sha256').update(fs.readFileSync(file)).digest('hex') : null;
const patches = [
  'lib/index.js', 'lib/impl.js', 'lib/routes/control-plane.js', 'lib/mobile/host-bridge/session-model.js',
  ...['approvals', 'questions', 'rpc', 'extensions', 'session-cwd', 'session-mirror', 'session-models', 'session-new',
    'session-preview', 'session-send', 'stream', 'workspace-id', 'workspaces', 'plugin-self', 'plugin-update']
    .map(f => 'lib/mobile/' + f + '.js'),
  ...fs.readdirSync(join(root, 'lib/mobile/codex')).filter(f => f.endsWith('.js')).map(f => 'lib/mobile/codex/' + f),
  ...['manifest.json', 'index.html', 'app.css', 'app.js'].map(f => 'extensions/workspaces/' + f),
  'icon.png', pkg,
];
function replace(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + '.' + randomUUID() + '.tmp';
  fs.writeFileSync(tmp, data, { flag: 'wx' });
  try { fs.renameSync(tmp, file); } catch (e) { fs.unlinkSync(tmp); throw e; }
}

function pin(manifest, lockfile) {
  const spec = 'file:' + depDir;
  const manifestText = manifest.replace(/("dsh-mobile-plugin"\s*:\s*)"0\.5\.209"/, '$1"' + spec + '"');
  const lockText = lockfile
    .replace(/(      dsh-mobile-plugin:\r?\n        specifier: )0\.5\.209(\r?\n        version: )0\.5\.209/, '$1' + spec + '$2' + spec)
    .replace(/(  dsh-mobile-plugin@0\.5\.209:\r?\n    resolution: )\{integrity: [^}]+\}/,
      '$1{directory: ' + depDir + ', type: directory}')
    .replaceAll('  dsh-mobile-plugin@0.5.209:', '  dsh-mobile-plugin@' + spec + ':');
  const parsed = yaml.parse(lockText);
  assert.equal(JSON.parse(manifestText).dependencies[name], spec);
  assert.equal(parsed.importers['.'].dependencies[name].version, spec);
  assert.equal(parsed.packages[name + '@' + spec].resolution.directory, depDir);
  assert.ok(parsed.snapshots[name + '@' + spec].dependencies.ws);
  return [manifestText, lockText];
}

function prepare(stage) {
  assert.equal(json(join(plugin, pkg)).version, version);
  assert.equal(json(join(profile, pkg)).dependencies[name], version);
  assert.equal(json(join(root, pkg)).aihubLocal, true);
  assert.equal(fs.existsSync(vendor), false);
  assert.equal(fs.existsSync(stage), false);
  fs.mkdirSync(stage, { recursive: true });
  const target = join(stage, depDir);
  fs.cpSync(plugin, target, { recursive: true });
  fs.cpSync(join(profile, 'vendor', 'dsh-purge'), join(stage, 'vendor', 'dsh-purge'), { recursive: true });
  fs.copyFileSync(join(profile, 'pnpm-workspace.yaml'), join(stage, 'pnpm-workspace.yaml'));
  for (const rel of patches) replace(join(target, rel), source(rel));
  const [manifest, lockText] = pin(read(join(profile, pkg)), read(join(profile, lock)));
  replace(join(stage, pkg), manifest);
  replace(join(stage, lock), lockText);
  replace(join(stage, 'before.json'), JSON.stringify({
    files: Object.fromEntries(patches.map(rel => [rel, digest(join(plugin, rel))])),
    pkg: digest(join(profile, pkg)), lock: digest(join(profile, lock)), pref: digest(pref),
  }));
  console.log('Staged local profile', patches.length);
}

function install(stage) {
  const before = json(join(stage, 'before.json'));
  const target = join(stage, depDir);
  assert.equal(fs.existsSync(vendor), false);
  assert.equal(digest(join(profile, pkg)), before.pkg);
  assert.equal(digest(join(profile, lock)), before.lock);
  assert.equal(digest(pref), before.pref);
  const [manifest, lockText] = pin(read(join(profile, pkg)), read(join(profile, lock)));
  assert.equal(read(join(stage, pkg)), manifest);
  assert.equal(read(join(stage, lock)), lockText);
  for (const rel of patches) {
    assert.equal(before.files[rel], digest(join(plugin, rel)));
    assert.ok(fs.readFileSync(join(target, rel)).equals(source(rel)));
    assert.equal(digest(join(stage, 'node_modules', name, rel)), digest(join(target, rel)));
  }
  const key = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  const backup = join(backupRoot, key);
  assert.equal(fs.existsSync(backup), false);
  fs.mkdirSync(backup, { recursive: true });
  fs.cpSync(plugin, join(backup, name), { recursive: true });
  for (const f of [pkg, lock]) fs.copyFileSync(join(profile, f), join(backup, f));
  if (before.pref) fs.copyFileSync(pref, join(backup, 'auto-update.json'));
  replace(join(backup, 'before.json'), JSON.stringify(before));
  console.log('Backup', backup);
  const applied = [];
  function change(file, data) {
    const previous = fs.existsSync(file) ? fs.readFileSync(file) : null;
    replace(file, data);
    applied.push(() => previous ? replace(file, previous) : fs.unlinkSync(file));
  }
  try {
    change(pref, '{\n  "enabled": false\n}\n');
    fs.cpSync(target, vendor, { recursive: true, errorOnExist: true, force: false });
    change(join(profile, lock), lockText);
    change(join(profile, pkg), manifest);
    // Write the generation entry last. Renaming a new file detaches pnpm hardlinks.
    for (const rel of [...patches.filter(r => r !== 'lib/impl.js'), 'lib/impl.js']) {
      change(join(plugin, rel), fs.readFileSync(join(target, rel)));
    }
    for (const rel of patches) assert.equal(digest(join(plugin, rel)), digest(join(vendor, rel)));
    assert.equal(json(pref).enabled, false);
    replace(join(backup, 'installed.json'), JSON.stringify({
      pkg: digest(join(profile, pkg)), lock: digest(join(profile, lock)), pref: digest(pref),
      files: Object.fromEntries(patches.map(rel => [rel, digest(join(plugin, rel))])),
    }));
    console.log('Local plugin installed. Reload the implementation on the local DSH server.');
  } catch (e) {
    for (const undo of applied.reverse()) undo();
    if (fs.existsSync(vendor)) fs.renameSync(vendor, join(backup, 'incomplete'));
    throw e;
  }
}

function sync(key) {
  assert.match(key, /^\d{14}$/);
  const backup = join(backupRoot, key);
  const installed = json(join(backup, 'installed.json'));
  const before = json(join(backup, 'before.json'));
  assert.equal(json(join(profile, pkg)).dependencies[name], 'file:' + depDir);
  assert.equal(json(join(root, pkg)).aihubLocal, true);
  assert.equal(json(pref).enabled, false);
  for (const rel of Object.keys(installed.files)) assert.ok(patches.includes(rel));
  const changed = [];
  for (const rel of patches) {
    // The original profile was backed up in full. Files added to the local
    // patch set later must still match that original in both live locations.
    const current = Object.hasOwn(installed.files, rel)
      ? installed.files[rel] : digest(join(backup, name, rel));
    if (!Object.hasOwn(installed.files, rel)) before.files[rel] = current;
    assert.equal(digest(join(plugin, rel)), current);
    assert.equal(digest(join(vendor, rel)), current);
    const content = source(rel);
    if (current === null || !fs.readFileSync(join(plugin, rel)).equals(content)) changed.push([rel, content, current !== null]);
  }
  if (!changed.length) return console.log('Local sources already synchronized.');
  const snapshot = join(backup, 'versions', new Date().toISOString().replace(/\D/g, ''));
  const undo = [];
  try {
    for (const f of ['installed.json', 'before.json']) replace(join(snapshot, f), fs.readFileSync(join(backup, f)));
    for (const [rel, content, existed] of changed) {
      const saved = join(snapshot, rel);
      if (existed) replace(saved, fs.readFileSync(join(plugin, rel)));
      for (const base of [vendor, plugin]) {
        const target = join(base, rel);
        replace(target, content);
        undo.push(() => existed ? replace(target, fs.readFileSync(saved)) : fs.unlinkSync(target));
      }
      installed.files[rel] = digest(join(plugin, rel));
      assert.equal(installed.files[rel], digest(join(vendor, rel)));
    }
    replace(join(backup, 'before.json'), JSON.stringify(before));
    undo.push(() => replace(join(backup, 'before.json'), fs.readFileSync(join(snapshot, 'before.json'))));
    replace(join(backup, 'installed.json'), JSON.stringify(installed));
  } catch (error) {
    for (const revert of undo.reverse()) revert();
    throw error;
  }
  console.log('Synchronized local files', changed.length);
}

function restore(key) {
  assert.match(key, /^\d{14}$/);
  const backup = join(backupRoot, key);
  const installed = json(join(backup, 'installed.json'));
  const before = json(join(backup, 'before.json'));
  assert.equal(digest(join(profile, pkg)), installed.pkg);
  assert.equal(digest(join(profile, lock)), installed.lock);
  assert.equal(digest(pref), installed.pref);
  for (const [rel, hash] of Object.entries(installed.files)) {
    assert.ok(patches.includes(rel));
    assert.equal(digest(join(plugin, rel)), hash);
    assert.equal(digest(join(vendor, rel)), hash);
    assert.equal(digest(join(backup, name, rel)), before.files[rel]);
  }
  assert.equal(digest(join(backup, pkg)), before.pkg);
  assert.equal(digest(join(backup, lock)), before.lock);
  assert.equal(digest(join(backup, 'auto-update.json')), before.pref);
  assert.equal(fs.existsSync(join(backup, 'retired-local')), false);
  for (const rel of Object.keys(installed.files)) {
    if (before.files[rel]) replace(join(plugin, rel), fs.readFileSync(join(backup, name, rel)));
    else fs.unlinkSync(join(plugin, rel));
  }
  for (const f of [pkg, lock]) replace(join(profile, f), fs.readFileSync(join(backup, f)));
  fs.renameSync(vendor, join(backup, 'retired-local'));
  if (before.pref) replace(pref, fs.readFileSync(join(backup, 'auto-update.json')));
  else fs.unlinkSync(pref);
  console.log('Original plugin restored. Reload the implementation on the local DSH server.');
}

const [command, arg] = process.argv.slice(2);
if (command === 'prepare' || command === 'install') {
  assert.ok(arg && path.isAbsolute(arg));
  const stage = resolve(arg);
  const rel = path.relative(os.tmpdir(), stage);
  assert.ok(rel && !rel.startsWith('..') && !path.isAbsolute(rel));
  if (command === 'prepare') prepare(stage);
  else install(stage);
} else if (command === 'sync') sync(arg);
else if (command === 'restore') restore(arg);
else throw new Error('Expected prepare, install, sync or restore');
