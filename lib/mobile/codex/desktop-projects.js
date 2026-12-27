'use strict';

// project/create registers a project in the app-server. The Windows desktop
// renders its own list of local projects and local thread memberships.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { idPattern } = require('./registry.js');

const projectsKey = 'local-projects';
const orderKey = 'project-order';
const assignmentsKey = 'thread-project-assignments';
const mappingsKey = 'app-server-project-id-by-legacy-project-id-by-host';
const sidebarKey = 'unified-sidebar-project-order-v1';
const baseDir = home => home || process.env.CODEX_HOME || path.join(os.homedir(), '.codex');

function canonical(value) {
  if (typeof value !== 'string' || !path.isAbsolute(value)) return '';
  const resolved = path.resolve(value);
  return process.platform === 'win32' ? path.toNamespacedPath(resolved).toLowerCase() : resolved;
}

function withSettings(home, write, fn) {
  const file = path.join(baseDir(home), '.codex-global-state.sqlite');
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return;
  if (!stat.isFile() || stat.nlink !== 1 || !stat.size) throw Error('Unexpected desktop state file');
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(file, { readOnly: !write });
  try {
    db.exec('PRAGMA busy_timeout=60; PRAGMA trusted_schema=OFF');
    if (db.prepare('PRAGMA user_version').get().user_version !== 1) throw Error('Unsupported desktop state');
    db.exec(write ? 'BEGIN IMMEDIATE' : 'BEGIN');
    const query = db.prepare('SELECT value FROM settings WHERE scope=? AND key=?');
    function get(key, fallback, scope = 'global') {
      const row = query.get(scope, key);
      if (!row) return fallback;
      const value = JSON.parse(row.value);
      if (value == null || typeof value !== typeof fallback || Array.isArray(value) !== Array.isArray(fallback))
        throw Error('Invalid desktop setting');
      return value;
    }
    const put = write && db.prepare('INSERT INTO settings(scope,key,value) VALUES(?,?,?) ' +
      'ON CONFLICT(scope,key) DO UPDATE SET value=excluded.value WHERE value IS NOT excluded.value');
    const result = fn(get, (key, value, scope = 'global') => put.run(scope, key, JSON.stringify(value)));
    db.exec('COMMIT');
    return result;
  } finally {
    // Closing rolls back all related keys if any read or write failed.
    db.close();
  }
}

function snapshot(get) {
  return {
    legacy: get(projectsKey, {}),
    order: get(orderKey, []),
    assignments: get(assignmentsKey, {}),
    unassigned: new Set(get('projectless-thread-ids', [])),
    mappings: Object.values(get(mappingsKey, {})),
  };
}

async function desktopState(home) {
  try {
    const current = withSettings(home, false, snapshot);
    if (current) return current;
  } catch (error) {
    // A locked/newer database must not resurrect the pre-migration JSON.
    return { ...snapshot((key, fallback) => fallback), busy: [5, 6].includes(error.errcode) };
  }
  try {
    const file = path.join(baseDir(home), '.codex-global-state.json');
    const state = JSON.parse(await fs.promises.readFile(file, 'utf8'));
    return snapshot((key, fallback) => state[key] ?? fallback);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return snapshot((key, fallback) => fallback);
  }
}

function prepend(list, id) {
  if (!list.includes(id)) list.unshift(id);
}

// Only called for a confirmed project or a newly persisted phone thread.
// Never adopt an unrelated desktop id or undo a manual move/removal.
function registerDesktopProject(home, project, threadId) {
  const id = project?.serverId;
  const root = canonical(project?.roots?.[0]);
  if (!idPattern.test(id) || !root || (threadId != null && !idPattern.test(threadId))) return false;
  return withSettings(home, true, (get, set) => {
    const identity = 'local:' + path.resolve(baseDir(home));
    const mapping = get(mappingsKey, {})[identity] || {};
    const local = get(projectsKey, {});
    const matches = Object.keys(local).filter(key => key === id || mapping[key] === id ||
      local[key].rootPaths?.some(p => canonical(p) === root));
    if (matches.length > 1) return false;
    const key = matches[0] || id;
    if (mapping[key] && mapping[key] !== id) return false;
    if (local[key] && !local[key].rootPaths?.some(p => canonical(p) === root)) return false;
    if (get('app-server-pending-project-deletions-by-host', {})[identity]?.[key]) return false;
    if (!local[key]) {
      // Only create a desktop row during workspace creation, not when
      // starting a conversation in a project removed on the desktop.
      if (threadId || Object.entries(mapping).some(([k, v]) => v === id && k !== id)) return false;
      local[key] = { id: key, name: project.title, rootPaths: project.roots,
        createdAt: project.created || Date.now(), updatedAt: project.updated || Date.now() };
      set(projectsKey, local);
    }
    if (!threadId) {
      const order = get(orderKey, []);
      prepend(order, key);
      set(orderKey, order);
      const owner = get('electron-renderer-content-owner', '');
      if (owner === 'signed-out' || /^[a-f0-9]{64}$/.test(owner)) {
        const scope = 'electron-owner-atoms:' + owner;
        const sidebar = get(sidebarKey, [], scope);
        prepend(sidebar, 'codex:project:' + key);
        set(sidebarKey, sidebar, scope);
      }
      return true;
    }
    const assignments = get(assignmentsKey, {});
    const hosts = get('thread-project-membership-host-ids', {});
    const existing = assignments[threadId];
    if ((existing && (existing.projectKind !== 'local' || existing.projectId !== key)) ||
        (hosts[threadId] && hosts[threadId] !== 'local') ||
        get('projectless-thread-ids', []).includes(threadId)) return false;
    const orders = get('sidebar-project-thread-orders', {});
    const group = orders[key] ||= { threadIds: [] };
    prepend(group.threadIds, threadId);
    assignments[threadId] ||= { projectKind: 'local', projectId: key };
    hosts[threadId] = 'local';
    set(assignmentsKey, assignments);
    set('thread-project-membership-host-ids', hosts);
    set('sidebar-project-thread-orders', orders);
    return true;
  });
}

module.exports = { canonical, desktopState, registerDesktopProject };
