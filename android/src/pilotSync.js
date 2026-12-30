'use strict';

// Native AsyncStorage is SQLite backed. Keep the cursor and rows in one
// atomic record under the same pairing prefix as the existing offline cache.
const queues = new Map();
const onDemand = new Set();
const previews = new Set();
const streaming = new Set();
const supportsStreaming = session => streaming.has(keyOf(session));
const supportsThumbnails = session => previews.has(keyOf(session));
const keyOf = session => session?.instanceId && session.deviceId
  ? encodeURIComponent(session.deviceId.trim()) + '/' + encodeURIComponent(session.instanceId.trim()) : null;
const prefix = '@dsh/session-cache/v1/';
const enabled = session => onDemand.has(keyOf(session));
const add = (url, query) => url + (url.includes('?') ? '&' : '?') + query;
const aborted = signal => {
  if (signal?.aborted) throw Object.assign(new Error('Aborted'), { name: 'AbortError' });
};

const { readPage, isOffline } = require('./pilotReconnect');

function merge(previous, body) {
  const info = body.pilot;
  if (!Array.isArray(body.items) || !info?.cursor) return null;
  if (info.reset) return body.items;
  if (!previous || previous.cursor !== info.base || !Array.isArray(previous.items) ||
      !previous.items.every(row => typeof row?.sessionId === 'string') ||
      !Array.isArray(info.removed)) return null;
  const rows = new Map(previous.items.map(row => [row.sessionId, row]));
  for (const id of info.removed) rows.delete(id);
  for (const row of body.items) rows.set(row.sessionId, row);
  if (info.order == null) return Array.from(rows.values());
  if (!Array.isArray(info.order) || info.order.length !== rows.size ||
      new Set(info.order).size !== rows.size || info.order.some(id => !rows.has(id))) return null;
  return info.order.map(id => rows.get(id));
}

function serial(key, fn) {
  const task = (queues.get(key) || Promise.resolve()).catch(() => {}).then(fn);
  queues.set(key, task);
  const clear = () => { if (queues.get(key) === task) queues.delete(key); };
  task.then(clear, clear);
  return task;
}

async function read(storage, key) {
  try { return JSON.parse(await storage.getItem(key)); } catch { return null; }
}

async function head(api, url, init, modules) {
  const owner = keyOf(api.session);
  const id = /[?&]sessionId=([^&]+)/.exec(url)?.[1];
  if (!owner || !id || /[?&](parentSessionId|activity)=/.test(url)) return api.request(url, init);
  const state = await read(modules(500).default, prefix + owner + '/pilot/history/' + id);
  aborted(init.signal);
  return api.request(add(url, 'pilotSync=1&pilotGeneration=' + encodeURIComponent(state?.generation || '')), init);
}

async function request(api, url, init, kind, modules) {
  const session = api.session;
  const owner = keyOf(session);
  // Decode the authenticated response before inspecting revisions. The
  // transport returns a fetch/mux response, not the JSON body itself.
  const checkSession = () => {
    aborted(init.signal);
    if (owner && keyOf(api.session) !== owner) throw Object.assign(new Error('Device changed'), {name:'AbortError'});
  };
  const send = async path => {
    checkSession();
    const response = await api.request(path, {...init});
    checkSession();
    let body;
    try {
      body = await api.unwrap(response, false, init.signal);
    } catch (error) {
      if (response?.status === 503 && error?.name !== 'AbortError' && error?.code !== 'e2ee-decrypt-failed') {
        throw Object.assign(new Error('Host unavailable'), {status:503, cause:error});
      }
      throw error;
    }
    checkSession();
    if (body?.ok && !body.stale && (body.pilot || body.pilotGeneration)) {
      require('./network/deviceRecovery').received(api);
    }
    return body;
  };
  if (!owner || typeof url !== 'string' || /[?&](archived|parentSessionId|beforeSeq)=/.test(url)) return send(url);
  const storage = modules(500).default;
  const base = prefix + owner + '/pilot/';
  const id = kind === 'messages' && /[?&]sessionId=([^&]+)/.exec(url)?.[1];
  if (kind === 'messages' && !id) return send(url);
  const key = base + (id ? 'history/' + id : 'catalog');
  const target = add(url, 'pilotSync=1');
  return serial(key, async () => {
    aborted(init.signal);
    // The initial page is authoritative and needs no persisted sequence token.
    const after = id && /[?&]afterSeq=/.test(url);
    const previous = id && !after ? null : await read(storage, key);
    aborted(init.signal);
    if (id) {
      const path = after && previous?.generation
        ? add(target, 'pilotGeneration=' + encodeURIComponent(previous.generation)) : target;
      const body = await readPage(api, path, send, init.signal);
      aborted(init.signal);
      if (body?.ok && body.pilotThumbnails) previews.add(owner);
      if (body?.ok && body.pilotGeneration && !body.resyncRequired) {
        if (previous?.generation !== body.pilotGeneration) {
          await storage.setItem(key, JSON.stringify({ generation: body.pilotGeneration })).catch(() => {});
        }
      }
      return body;
    }
    const path = previous?.cursor && Array.isArray(previous.items) && !/[?&]fresh=1/.test(url)
      ? add(target, 'pilotSince=' + encodeURIComponent(previous.cursor)) : target;
    let body;
    try {
      body = await readPage(api, path, send, init.signal);
    } catch (error) {
      aborted(init.signal);
      // A disconnected host cannot confirm deletions or move a sync cursor.
      if (isOffline(error) && keyOf(api.session) === owner && previous?.cursor &&
          Array.isArray(previous.items) && previous.items.length &&
          previous.items.every(row => typeof row?.sessionId === 'string')) {
        return {ok:true, stale:true, items:previous.items};
      }
      throw error;
    }
    aborted(init.signal);
    if (!body?.ok || body.stale || body.hasMore || !body.pilot) return body;
    let items = merge(previous, body);
    if (!items) {
      body = await send(add(target, 'fresh=1'));
      aborted(init.signal);
      if (!body?.ok || body.stale || !body.pilot) return body;
      items = merge(null, body);
      if (!items) throw new Error('会话目录需要重新同步');
    }
    const remaining = new Set(items.map(row => row.sessionId));
    if (!items.length && !body.emptyConfirmed) throw new Error('未确认空会话目录');
    for (const row of Array.isArray(previous?.items) ? previous.items : []) {
      if (!row?.sessionId || remaining.has(row.sessionId)) continue;
      await storage.removeItem(base + 'history/' + encodeURIComponent(row.sessionId)).catch(() => {});
      await modules(1466).clearConversationCache(session, row.sessionId);
    }
    aborted(init.signal);
    onDemand.add(owner);
    if (body.pilot.imageStream) streaming.add(owner);
    else streaming.delete(owner);
    if (body.pilot.thumbnails) previews.add(owner);
    else previews.delete(owner);
    if (body.pilot.cursor !== previous?.cursor || body.pilot.reset) {
      await storage.setItem(key, JSON.stringify({ cursor: body.pilot.cursor, items })).catch(() => {});
    }
    return { ...body, items };
  });
}
module.exports = { merge, request, head, enabled, supportsThumbnails, supportsStreaming };
