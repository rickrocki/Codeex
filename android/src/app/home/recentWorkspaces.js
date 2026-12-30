'use strict';

const LIMIT = 128;
const histories = new Map();
const pending = new Map();
let nextSend = LIMIT;

// Keep only workspace identities on disk. Ranks from this run always outrank
// restored entries, even if the clock changes or replies arrive out of order.
function historyFor(modules, deviceId) {
  if (histories.has(deviceId)) return histories.get(deviceId);
  const key = '@pilot/recent-workspaces/v1/' + deviceId;
  const listeners = new Set();
  let ranks = new Map(), initial, loading, writes = Promise.resolve();
  function publish(next) {
    ranks = next;
    for (const notify of listeners) notify();
  }
  async function restore() {
    if (!deviceId) return;
    const ids = JSON.parse(await modules(500).default.getItem(key));
    if (Array.isArray(ids)) {
      const saved = ids.filter(id => typeof id === 'string').slice(0, LIMIT);
      initial = saved[0];
      publish(new Map(saved.map((id, i) => [id, LIMIT - i])));
    }
  }
  const load = () => loading ||= restore().catch(() => {});
  const history = {
    snapshot: () => ranks,
    initial: () => initial,
    subscribe(notify) {
      listeners.add(notify);
      load();
      return () => listeners.delete(notify);
    },
    async record(id, order) {
      await load();
      if (ranks.get(id) >= order) return;
      const next = new Map(ranks).set(id, order);
      const sorted = [...next].sort((a, b) => b[1] - a[1]).slice(0, LIMIT);
      publish(new Map(sorted));
      const json = JSON.stringify(sorted.map(([id]) => id));
      writes = writes.then(() => modules(500).default.setItem(key, json)).catch(() => {});
    },
  };
  histories.set(deviceId, history);
  return history;
}

function workspaceKey({workspaceId, cwd, path}) {
  if (workspaceId) return 'id:' + workspaceId;
  const folder = (cwd || path || '').trim().replace(/[/\\]+$/, '');
  return folder && 'path:' + folder;
}

function sessionWorkspace({workspaces, items}, sessionId) {
  // New chats have a target before they appear in the desktop catalog.
  const session = items.find(item => item.sessionId === sessionId);
  if (session?.workspaceId) return workspaceKey(session);
  const workspace = workspaces.find(item => item.sessionIds?.includes(sessionId));
  if (workspace) return workspaceKey(workspace);
  if (!session?.cwd) return;
  const folder = workspaceKey(session);
  const matches = workspaces.filter(item => workspaceKey({path: item.path}) === folder);
  if (matches.length === 1) return workspaceKey(matches[0]);
}

// Observe the original request without making send or retry depend on storage.
async function observe(modules, api, sessionId, messageId, request, receipt, target) {
  const deviceId = modules(1457).sessionDeviceId(api.session);
  if (!deviceId) return;
  const key = messageId && JSON.stringify([deviceId, sessionId, messageId]);
  let send = pending.get(key);
  if (!send) {
    if (receipt) return;
    const id = target ? workspaceKey(target) : sessionWorkspace(modules(2156).getSessionStore(api).getSnapshot(), sessionId);
    if (!id) return;
    send = {id, order: ++nextSend};
  }
  try {
    const result = await request;
    if (receipt ? !result?.delivered : !result?.accepted) return;
    pending.delete(key);
    await historyFor(modules, deviceId).record(send.id, send.order);
  } catch (error) {
    if (!receipt && key && error?.code === 'response-unknown') {
      pending.set(key, send);
      if (pending.size > LIMIT) pending.delete(pending.keys().next().value);
    }
  }
}

function trackSend(modules, api, sessionId, messageId, request, receipt = false, target) {
  observe(modules, api, sessionId, messageId, request, receipt, target).catch(() => {});
  return request;
}

function defaultTarget(modules, targets) {
  return targets.find(t => t.workspaceId === 'aihub-local-codex') ||
    targets.find(t => t.fallback || modules(1813).isDefaultWorkspace({title:t.name, path:t.cwd}));
}

// Only restore the previous launch's choice. Late sends and receipts may
// reorder the menu but must never move an in-progress draft to another folder.
function useInitialWorkspace(React, modules, deviceId, targets, fallback) {
  const host = deviceId || fallback?.deviceId;
  const history = historyFor(modules, host);
  const id = React.useSyncExternalStore(history.subscribe, history.initial);
  if (!id) return fallback;
  const available = targets.filter(t => t.deviceId === host);
  return available.find(t => workspaceKey(t) === id) || defaultTarget(modules, available) || fallback;
}

function useRecentWorkspaces(React, modules, deviceId, rows) {
  const history = historyFor(modules, deviceId);
  const ranks = React.useSyncExternalStore(history.subscribe, history.snapshot);
  return React.useMemo(() => {
    if (rows.length < 2) return rows;
    const pinned = defaultTarget(modules, rows.map(row => row.target));
    const rank = row => row.target === pinned ? Infinity : ranks.get(workspaceKey(row.target)) || 0;
    return rows.slice().sort((a, b) => rank(b) - rank(a));
  }, [rows, ranks]);
}

module.exports = {trackSend, useInitialWorkspace, useRecentWorkspaces};
