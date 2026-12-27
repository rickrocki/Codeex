'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { randomUUID } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const { registerDesktopProject, desktopState } = require('../lib/mobile/codex/desktop-projects.js');
const { projectIndex } = require('../lib/mobile/codex/projects.js');
const { projectWorkspace, WORKSPACE } = require('../lib/mobile/codex/registry.js');
const { CodexRuntime } = require('../lib/mobile/codex/runtime.js');
const { EventEmitter } = require('node:events');
const { setTimeout: wait } = require('node:timers/promises');

function runtime(t, home) {
  const client = Object.assign(new EventEmitter(), { dispose() {} });
  const value = new CodexRuntime({}, { home, independent: true, settingsFile: null, client });
  t.after(() => value.dispose());
  return value;
}

function fixture(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'codeex-sidebar-'));
  const folder = path.join(home, '中文 项目');
  fs.mkdirSync(folder);
  const db = new DatabaseSync(path.join(home, '.codex-global-state.sqlite'));
  t.after(() => {
    db.close();
    assert.match(path.basename(home), /^codeex-sidebar-[a-zA-Z0-9]+$/);
    fs.rmSync(home, { recursive: true, maxRetries: 3 });
  });
  db.exec('CREATE TABLE settings(scope TEXT NOT NULL,key TEXT NOT NULL,value TEXT NOT NULL,' +
    'PRIMARY KEY(scope,key)) WITHOUT ROWID; PRAGMA user_version=1');
  const set = (k, v, s = 'global') => db.prepare('INSERT OR REPLACE INTO settings VALUES(?,?,?)').run(s, k, JSON.stringify(v));
  const get = (k, s = 'global') => JSON.parse(db.prepare('SELECT value FROM settings WHERE scope=? AND key=?').get(s, k)?.value ?? 'null');
  const id = randomUUID();
  const project = { id, serverId: id, roots: [folder], title: '中文 项目', updated: 321, created: 123 };
  const owner = 'a'.repeat(64), scope = 'electron-owner-atoms:' + owner;
  set('electron-renderer-content-owner', owner);
  const remote = 'chatgpt:project:example';
  set('unified-sidebar-project-order-v1', [remote], scope);
  return { home, folder, project, id, db, scope, remote, set, get };
}

test('desktop project and first message use the live SQLite settings without replacing account state', async t => {
  const { home, project, id, folder, scope, remote, set, get } = fixture(t);
  const other = randomUUID(), thread = randomUUID();
  set('local-projects', { [other]: { id: other, rootPaths: [home], name: 'Other' } });
  set('project-order', [other]);
  set('unified-sidebar-project-order-v1', ['unrelated'], 'electron-owner-atoms:signed-out');
  fs.writeFileSync(path.join(home, '.codex-global-state.json'), JSON.stringify({ 'projectless-thread-ids': [thread] }));
  assert.equal(registerDesktopProject(home, project), true);
  assert.equal(registerDesktopProject(home, project), true);
  assert.deepEqual(get('local-projects')[id], { id, name: project.title, rootPaths: [folder], createdAt: 123, updatedAt: 321 });
  assert.equal(get('local-projects')[other].name, 'Other');
  assert.deepEqual(get('project-order'), [id, other]);
  assert.deepEqual(get('unified-sidebar-project-order-v1', scope), ['codex:project:' + id, remote]);
  assert.deepEqual(get('unified-sidebar-project-order-v1', 'electron-owner-atoms:signed-out'), ['unrelated']);
  assert.equal(get('thread-project-assignments'), null);
  assert.equal(registerDesktopProject(home, project, thread), true);
  assert.equal(registerDesktopProject(home, project, thread), true);
  assert.equal(get('thread-project-membership-host-ids')[thread], 'local');
  assert.deepEqual(get('sidebar-project-thread-orders')[id].threadIds, [thread]);
  const state = await desktopState(home);
  assert.equal(state.unassigned.size, 0);
  assert.deepEqual(state.assignments[thread], { projectKind: 'local', projectId: id });
  const index = await projectIndex({ call: async () => ({ data: [{ id, roots: [{ path: folder }], name: project.title }] }) }, home);
  assert.equal(index.workspaceFor({ id: thread }), projectWorkspace(id));
  set('projectless-thread-ids', [thread]);
  const moved = await projectIndex({ call: async () => ({ data: [] }) }, home);
  assert.equal(moved.workspaceFor({ id: thread, projectId: id }), WORKSPACE);
});

test('aliases, manual assignments, missing desktops and deleted projects do not cause duplicates', async t => {
  const { home, folder, id, project, set, get } = fixture(t);
  const thread = randomUUID(), legacy = 'local-existing';
  assert.equal(registerDesktopProject(home, project, thread), false);
  set('local-projects', { [legacy]: { id: legacy, rootPaths: [folder], name: 'Original' } });
  set('app-server-project-id-by-legacy-project-id-by-host', { ['local:' + home]: { [legacy]: id } });
  assert.equal(registerDesktopProject(home, project), true);
  assert.deepEqual(Object.keys(get('local-projects')), [legacy]);
  assert.equal(get('local-projects')[legacy].name, 'Original');
  set('thread-project-assignments', { [thread]: { projectId: 'elsewhere', projectKind: 'ssh' } });
  assert.equal(registerDesktopProject(home, project, thread), false);
  assert.equal(get('thread-project-assignments')[thread].projectId, 'elsewhere');
  set('thread-project-assignments', {});
  set('projectless-thread-ids', [thread]);
  assert.equal(registerDesktopProject(home, project, thread), false);
  set('projectless-thread-ids', []);
  assert.equal(registerDesktopProject(home, project, thread), true);
  assert.equal(get('thread-project-assignments')[thread].projectId, legacy);
  set('local-projects', {});
  assert.equal(registerDesktopProject(home, project), false);
  assert.equal(registerDesktopProject(folder, project), undefined);
  assert.equal(fs.existsSync(path.join(folder, '.codex-global-state.sqlite')), false);
});

test('invalid settings, another writer and a changed schema leave no partial project rows', t => {
  const { home, project, db, set, get } = fixture(t);
  set('project-order', {});
  assert.throws(() => registerDesktopProject(home, project), /Invalid desktop setting/);
  assert.equal(get('local-projects'), null);
  set('project-order', []);
  db.exec('BEGIN IMMEDIATE');
  assert.throws(() => registerDesktopProject(home, project), e => e.errcode === 5);
  db.exec('ROLLBACK');
  db.exec('PRAGMA user_version=2');
  assert.throws(() => registerDesktopProject(home, project), /Unsupported desktop state/);
  assert.equal(get('local-projects'), null);
  assert.deepEqual(get('project-order'), []);
});

test('a busy desktop writes the new project before its first conversations without losing manual moves', async t => {
  const { home, db, project, id, get, set } = fixture(t);
  const rt = runtime(t, home);
  const first = randomUUID(), second = randomUUID(), moved = randomUUID();
  db.exec('BEGIN IMMEDIATE');
  rt.syncSidebar(project);
  db.exec('ROLLBACK');
  assert.equal(rt.workspaceViews.sidebar, 'pending');
  rt.syncSidebar(project, first);
  rt.syncSidebar(project, second);
  rt.syncSidebar(project, moved);
  set('projectless-thread-ids', [moved]);
  for (let i = 0; i < 40 && !get('thread-project-assignments'); i++) await wait(25);
  assert.equal(get('local-projects')[id].name, project.title);
  assert.deepEqual(get('sidebar-project-thread-orders')?.[id]?.threadIds, [second, first]);
  assert.equal(get('thread-project-assignments')[first].projectId, id);
  assert.equal(get('thread-project-assignments')[moved], undefined);
});

test('an unreadable desktop must not temporarily undo projectless assignments', async t => {
  const { home, db, folder, id, set } = fixture(t);
  const rt = runtime(t, home);
  const row = { id: randomUUID(), cwd: folder, projectId: id, source: 'vscode', updatedAt: 50 };
  set('projectless-thread-ids', [row.id]);
  rt.client.call = async method => ({ data: method === 'project/list'
    ? [{ id, name: 'sample', roots: [{ path: folder }] }] : [row] });
  const refresh = async () => {
    await rt.catalog.refresh(true);
    return rt.catalog.rows.get(row.id).workspaceId;
  };
  assert.equal(await refresh(), WORKSPACE);
  db.exec('BEGIN EXCLUSIVE');
  try {
    assert.equal(await refresh(), WORKSPACE);
    const cold = await projectIndex(rt.client, home);
    assert.equal(cold.workspaceFor(row), WORKSPACE);
    assert.equal(cold.workspaceFor(row, { cwd: folder, workspaceId: projectWorkspace(id) }), projectWorkspace(id));
  }
  finally { db.exec('ROLLBACK'); }
  set('projectless-thread-ids', []);
  assert.equal(await refresh(), projectWorkspace(id));
});

test('overlapping roots only match an explicit project or an unambiguous directory', async t => {
  const { home, folder, id, set } = fixture(t);
  const extra = path.join(home, 'other'), other = randomUUID(), assigned = randomUUID();
  set('local-projects', { alias: { rootPaths: [folder] } });
  set('app-server-project-id-by-legacy-project-id-by-host', { local: { alias: id } });
  set('thread-project-assignments', { [assigned]: { projectId: 'alias', projectKind: 'local' } });
  const index = await projectIndex({ call: async () => ({ data: [
    { id, roots: [{ path: folder }] }, { id: other, roots: [{ path: folder }, { path: extra }] },
  ] }) }, home);
  assert.equal(index.workspaceFor({ id: assigned }), projectWorkspace(id));
  assert.equal(index.workspaceFor({ cwd: folder }), WORKSPACE);
  assert.equal(index.workspaceFor({ cwd: extra }), projectWorkspace(other));
  assert.equal(index.workspaceFor({ cwd: path.join(folder, 'child') }), WORKSPACE);
});
