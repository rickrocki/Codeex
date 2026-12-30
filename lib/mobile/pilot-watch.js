'use strict';

// The local observer owns no relay history queue. Its only outbound control
// frame carries device authorization digests, never lists, text, or files.
const { listSignal } = require('../shared/list-signal.js');
const { sessionSignal } = require('../shared/session-signal.js');
const { statusSignal } = require('../shared/session-status-signal.js');
const { dropSessionListCache } = require('./session-cache.js');
const { applySessionListEvent } = require('./session-list-snapshot.js');
const { buildSessionsResponse } = require('./sessions.js');
const { buildWorkspacesBody } = require('./workspaces.js');
const { observeCompletionEvent } = require('./completion.js');
const { observeAutoContinue } = require('./auto-continue.js');
const { lastTurnOf } = require('./session-last-turn.js');
const { callSessions } = require('./rpc.js');
const { unwrap } = require('./envelope.js');
const { HEAD } = require('./pilot-sync.js');
const { messageLimit } = require('./pilot-messages.js');
const { runtimeOf } = require('./codex/registry.js');

function createPilotWatch({ ctx, sync, tunnelConnected, getSidecar, credentialDigests, notifyTurnEnded }) {
  let timer, revision, busy = false, saving = false, dirty = true, refreshAt = 0;
  let titles = new Map(), versions = new Map();
  let advertised, last = { ok: null, pushedAt: 0, error: null };
  const changed = new Set();
  const sessionTitleOf = id => titles.get(id) || '';
  async function advertise(force = false) {
    if (!tunnelConnected()) { advertised = null; return; }
    try {
      const creds = credentialDigests();
      const key = JSON.stringify(creds);
      if (!force && key === advertised) return;
      advertised = key;
      await getSidecar().pushSync({ kind: 'pilotDigest', at: Date.now(), creds });
      last = { ok: true, pushedAt: Date.now(), error: null };
    } catch {
      advertised = null;
      last = { ok: false, pushedAt: Date.now(), error: '设备授权摘要未送达' };
    }
  }
  async function save(signal) {
    if (saving) return;
    saving = true;
    try {
      while (changed.size && !signal.aborted) {
        const id = changed.values().next().value;
        changed.delete(id);
        if (!titles.has(id)) continue;
        try {
          // First touch can seed the local text index without sending any
          // of the older pages to the phone. Subsequent ticks read the tail.
          const limit = sync.initial(id) ? messageLimit : HEAD;
          const response = await callSessions(ctx, 'history', { sessionId: id, maxMessages: limit },
            'pilot-local', AbortSignal.any([signal, AbortSignal.timeout(15000)]));
          const { value } = unwrap(response);
          if (signal.aborted || !titles.has(id) || !Array.isArray(value?.events)) continue;
          sync.history(id, value.events, value.hasMore, value.toolCounts);
          const tail = value.events.at(-1);
          const seq = (tail?.event || tail)?.seq;
          if (seq > 0) sessionSignal.bump(id, seq);
        } catch { /* A foreground read also refreshes this snapshot. */ }
      }
    } finally { saving = false; }
  }
  async function scan(signal) {
    if (busy || signal.aborted) return;
    busy = true;
    try {
      if (Date.now() >= refreshAt || dirty) {
        dirty = false;
        refreshAt = Date.now() + (listSignal.watching() ? 5000 : 30000);
        void advertise();
        const { status, body } = await buildSessionsResponse(ctx, 'legacy', undefined, false, false, null,
          { awaitPreviews: false, mirror: true, includeSubagents: true, onPreviewsReady: () => { dirty = true; } });
        if (signal.aborted) return;
        const catalog = runtimeOf(ctx)?.catalog;
        if (catalog?.error || catalog?.firstReadTimedOut) return;
        if (status === 200 && body?.ok && !body.stale && (body.items?.length || body.emptyConfirmed)) {
          const next = new Map();
          titles = new Map(body.items.map(row => [row.sessionId, row.title]));
          for (const row of body.items) {
            const id = row.sessionId;
            next.set(id, row.updatedAt);
            if (versions.has(id) ? versions.get(id) !== row.updatedAt : revision || row.running) {
              sync.invalidate(id);
              changed.add(id);
            }
          }
          versions = next;
          if (body.revision !== revision) {
            sync.catalog('host', body);
            revision = body.revision;
            sessionSignal.retain([...titles.keys()]);
            statusSignal.sync(body.items);
            dropSessionListCache(ctx, undefined, revision);
            listSignal.bump(revision);
          }
        }
        if (listSignal.watching()) {
          const workspace = await buildWorkspacesBody(ctx);
          if (!signal.aborted && workspace?.ok && workspace.revision) listSignal.bumpWorkspaces(workspace.revision);
        }
      }
    } catch { /* Never turn a failed enumeration into a deletion. */ }
    finally { busy = false; }
    if (!signal.aborted) void save(signal);
  }
  async function listen(signal) {
    try {
      for await (const frame of ctx.apiProxy.events.mux({ rpcId: 'pilot-local', payload: {} }, signal)) {
        if (signal.aborted) return;
        const p = frame.payload || frame, id = frame.sessionId || p.sessionId;
        applySessionListEvent(ctx, p);
        if (!id || p.event?.type === 'session/disposed') { dirty = true; continue; }
        const event = p.event;
        if (event?.type === 'assistant/chunk') continue;
        dirty = true;
        if (!event) continue;
        observeCompletionEvent(ctx, id, event);
        void observeAutoContinue(ctx, id, event);
        sync.invalidate(id);
        changed.add(id);
        if (event.seq > 0) sessionSignal.bump(id, event.seq);
        if (event.type === 'turn/end') {
          const fact = lastTurnOf(ctx, id);
          if (fact) void notifyTurnEnded?.(id, fact, sessionTitleOf(id));
        }
      }
    } catch { /* The next tick still reconciles the local catalog. */ }
    if (!signal.aborted) timer = setTimeout(() => listen(signal), 3000);
  }
  return {
    sessionTitleOf,
    getMirrorPush: () => last,
    getPushFailures: () => [],
    pushMirror: () => advertise(true),
    start() {
      const controller = new AbortController();
      const { signal } = controller;
      void listen(signal);
      void scan(signal);
      const tick = setInterval(() => scan(signal), 1000);
      tick.unref?.();
      return () => { controller.abort(); clearTimeout(timer); clearInterval(tick); changed.clear(); };
    },
  };
}
module.exports = { createPilotWatch };
