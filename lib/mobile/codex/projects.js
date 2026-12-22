'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { WORKSPACE, idPattern, projectWorkspace } = require('./registry.js');

const validId = value => typeof value === 'string' && idPattern.test(value);
function canonical(value) {
  if (typeof value !== 'string' || !path.isAbsolute(value)) return '';
  const resolved = path.resolve(value);
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
}

async function desktopState(home) {
  const base = home || process.env.CODEX_HOME || path.join(os.homedir(), '.codex');
  try {
    const state = JSON.parse(await fs.promises.readFile(path.join(base, '.codex-global-state.json'), 'utf8'));
    // Retain project membership only. Never expose the state file to the phone.
    return {
      legacy: state['local-projects'] || {},
      order: Array.isArray(state['project-order']) ? state['project-order'] : [],
      assignments: state['thread-project-assignments'] || {},
      unassigned: new Set(Array.isArray(state['projectless-thread-ids']) ? state['projectless-thread-ids'] : []),
      mappings: Object.values(state['app-server-project-id-by-legacy-project-id-by-host'] || {}),
    };
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { legacy: {}, order: [], assignments: {}, unassigned: new Set(), mappings: [] };
  }
}

async function serverProjects(client) {
  const projects = new Map();
  let cursor;
  do {
    const page = await client.call('project/list', { limit: 100, sortKey: 'position', sortDirection: 'asc', cursor });
    for (const item of page.data) {
      if (!validId(item.id)) continue;
      const roots = (item.roots || []).map(r => r?.path).filter(canonical);
      if (!roots.length) continue;
      projects.set(item.id, {
        id: item.id, serverId: item.id, title: item.name || path.basename(roots[0]), roots,
        created: item.createdAt * 1000, updated: item.updatedAt * 1000,
      });
    }
    if (page.nextCursor && cursor === page.nextCursor) throw new Error('Repeated project cursor');
    cursor = page.nextCursor;
  } while (cursor);
  return projects;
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
  const add = project => {
    const workspaceId = projectWorkspace(project.id);
    const value = { ...project, workspaceId };
    projects.set(workspaceId, value);
    aliases.set(project.id, workspaceId);
    return workspaceId;
  };
  for (const key of new Set([...state.order, ...Object.keys(state.legacy)])) {
    const legacy = state.legacy[key];
    if (!validId(key) || !legacy || !Array.isArray(legacy.rootPaths)) continue;
    const roots = legacy.rootPaths.filter(canonical);
    if (!roots.length) continue;
    // Only accept mappings to local projects with matching roots. A desktop may
    // also hold mappings belonging to SSH hosts.
    const matches = [...records.values()].filter(row =>
      row.roots.some(root => roots.some(p => canonical(p) === canonical(root)))).map(row => row.id);
    const serverId = unique([key, ...state.mappings.map(map => map?.[key])].filter(id => matches.includes(id)))
      || unique(matches);
    const project = records.get(serverId);
    if (records.size && !project) continue;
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
  function workspaceFor(thread) {
    const assignment = state.assignments[thread.id];
    if (state.unassigned.has(thread.id)) return WORKSPACE;
    if (assignment) {
      return assignment.projectKind === 'local' ? aliases.get(assignment.projectId) || WORKSPACE : WORKSPACE;
    }
    if (thread.projectId) return aliases.get(thread.projectId) || WORKSPACE;
    // Older threads can predate assignments. An exact, unambiguous root is the
    // only safe inference. In particular, never infer from a parent directory.
    return unique(byRoot.get(canonical(thread.cwd)) ? [...byRoot.get(canonical(thread.cwd))] : []) || WORKSPACE;
  }
  return { projects, workspaceFor };
}

module.exports = { projectIndex };
