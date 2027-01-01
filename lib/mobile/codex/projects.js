'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { CodexError } = require('./client.js');
const { WORKSPACE, idPattern, projectWorkspace } = require('./registry.js');

const validId = value => typeof value === 'string' && idPattern.test(value);
const { canonical, desktopState } = require('./desktop-projects.js');

function serverProject(item) {
  if (!validId(item?.id)) return;
  const roots = (item.roots || []).map(r => r?.path).filter(canonical);
  if (!roots.length) return;
  return {
    id: item.id, serverId: item.id, title: item.name || path.basename(roots[0]), roots,
    created: item.createdAt * 1000, updated: item.updatedAt * 1000,
  };
}

async function serverProjects(client) {
  const projects = new Map();
  let cursor;
  do {
    const page = await client.call('project/list', { limit: 100, sortKey: 'position', sortDirection: 'asc', cursor });
    for (const item of page.data) {
      const project = serverProject(item);
      if (project) projects.set(project.id, project);
    }
    if (page.nextCursor && cursor === page.nextCursor) throw new Error('Repeated project cursor');
    cursor = page.nextCursor;
  } while (cursor);
  return projects;
}

function projectName(value) {
  const name = typeof value === 'string' ? value.trim().normalize('NFC') : '';
  if (!name || name.length > 100 || /[\x00-\x1f<>:"/\\|?*]|\.$/.test(name) ||
      /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³]|conin\$|conout\$) *(?:\.|$)/i.test(name) ||
      name.toLowerCase() === 'default') {
    throw new CodexError('codex-project-name', '请输入有效的工作区名称，不能使用路径或系统保留名。');
  }
  return name;
}

// Only create a new child of the computer's configured workspace folder.
// In particular, never adopt an existing local directory supplied by a phone.
async function createProject(client, root, name) {
  const folder = path.join(root, name);
  const conflict = () => new CodexError('codex-project-conflict', '已存在同名项目或文件夹，请换个名字。');
  const unavailable = () => new CodexError('codex-project-create', '无法创建工作区，请检查电脑端 Codex 版本和目录权限。');
  const matches = p => p && canonical(p.roots[0]) === canonical(folder) &&
    p.title.toLowerCase() === name.toLowerCase();
  const existing = async () => {
    const projects = await serverProjects(client);
    for (const p of projects.values()) {
      if (matches(p) && (await fs.promises.lstat(folder).catch(() => null))?.isDirectory()) return p;
      if (p.title.toLowerCase() === name.toLowerCase() ||
          p.roots.some(r => canonical(r) === canonical(folder))) throw conflict();
    }
  };
  const previous = await existing();
  if (previous) return { project: previous, created: false };
  try {
    await fs.promises.mkdir(root, { recursive: true });
    if (!(await fs.promises.lstat(root)).isDirectory()) throw unavailable();
    await fs.promises.mkdir(folder);
  } catch (error) { throw error.code === 'EEXIST' ? conflict() : unavailable(); }
  try {
    const reply = await client.call('project/create', {
      name, roots: [{ path: folder }], idempotencyKey: randomUUID(),
    });
    const project = serverProject(reply?.project);
    if (!matches(project)) throw unavailable();
    return { project, created: true };
  } catch (error) {
    // A lost reply may still have committed. Only remove our empty directory
    // after a successful read confirms that no project references it.
    const committed = await existing();
    if (committed) return { project: committed, created: true };
    await fs.promises.rmdir(folder).catch(() => {});
    throw error instanceof CodexError && error.code === 'codex-auth' ? error : unavailable();
  }
}

function unique(values) {
  const ids = new Set(values.filter(Boolean));
  return ids.size === 1 ? [...ids][0] : undefined;
}

async function projectIndex(client, home) {
  const [state, records] = await Promise.all([
    desktopState(home),
    // Older app-server releases know only the local desktop project index.
    serverProjects(client).catch(() => new Map()),
  ]);
  const projects = new Map();
  const aliases = new Map();
  const idsByRoot = new Map();
  for (const { id, roots } of records.values()) {
    for (const root of roots) {
      const key = canonical(root);
      if (!idsByRoot.has(key)) idsByRoot.set(key, new Set());
      idsByRoot.get(key).add(id);
    }
  }
  const add = project => {
    const workspaceId = projectWorkspace(project.id);
    const value = { ...project, workspaceId };
    projects.set(workspaceId, value);
    aliases.set(project.id, workspaceId);
    return workspaceId;
  };
  for (const key of new Set([...state.order, ...Object.keys(state.legacy)])) {
    const legacy = state.legacy[key];
    if (!legacy || !Array.isArray(legacy.rootPaths)) continue;
    const roots = legacy.rootPaths.filter(canonical);
    if (!roots.length) continue;
    // Only accept mappings to local projects with matching roots. A desktop may
    // also hold mappings belonging to SSH hosts.
    const matches = new Set();
    for (const root of roots) {
      for (const id of idsByRoot.get(canonical(root)) || []) matches.add(id);
    }
    const serverId = unique([key, ...state.mappings.map(map => map?.[key])].filter(id => matches.has(id)))
      || unique([...matches]);
    const project = records.get(serverId);
    if (!project && (records.size || !validId(key))) continue;
    const workspaceId = add(project || { id: key, title: legacy.name || path.basename(roots[0]), roots,
      created: legacy.createdAt, updated: legacy.updatedAt });
    aliases.set(key, workspaceId);
  }
  for (const record of records.values()) if (!aliases.has(record.id)) add(record);
  const byRoot = new Map();
  for (const { roots, workspaceId } of projects.values()) {
    for (const root of roots) {
      const key = canonical(root);
      if (!byRoot.has(key)) byRoot.set(key, new Set());
      byRoot.get(key).add(workspaceId);
    }
  }
  // The same cwd can appear on thousands of threads. Scope inference to this
  // immutable index, after checking the explicit per-thread mappings below.
  const inferred = new Map();
  function workspaceFor(thread, previous) {
    // Only reuse a membership for a still-listed thread and project. Never
    // restore a deleted thread or a workspace absent from the current host.
    if (state.busy) {
      // On a cold start we cannot tell whether Desktop explicitly unassigned
      // a thread. Defer inference until the settings snapshot can be read.
      if (previous && previous.cwd === thread.cwd && projects.has(previous.workspaceId)) return previous.workspaceId;
      return WORKSPACE;
    }
    const assignment = state.assignments[thread.id];
    if (state.unassigned.has(thread.id)) return WORKSPACE;
    if (assignment) {
      return assignment.projectKind === 'local' ? aliases.get(assignment.projectId) || WORKSPACE : WORKSPACE;
    }
    if (thread.projectId) return aliases.get(thread.projectId) || WORKSPACE;
    // Older threads can predate assignments. An exact, unambiguous root is the
    // only safe inference. In particular, never infer from a parent directory.
    if (!byRoot.size) return WORKSPACE;
    if (!inferred.has(thread.cwd)) {
      const matches=byRoot.get(canonical(thread.cwd));
      inferred.set(thread.cwd,matches?.size===1 ? matches.values().next().value : WORKSPACE);
    }
    return inferred.get(thread.cwd);
  }
  return { projects, workspaceFor, busy: state.busy };
}

module.exports = { projectIndex, createProject, projectName };
