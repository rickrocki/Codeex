'use strict';

// Private extension of this AIHub build. All traffic goes through the existing
// authenticated /extension/action route and the corresponding mobile permissions.
const { EventEmitter } = require('node:events');
const { runtimeOf, isCodex, isWorkspace, WORKSPACE } = require('./registry.js');
const { viaChannel } = require('../../shared/via-header.js');
const { hasPermission, resolvePermission } = require('../permissions.js');
const { pendingCardOf } = require('../session-flags.js');
const { isRetiredRelayUrl } = require('../../relay/retired-public-relays.cjs');
const { sessionListProjectionOf, invalidateSessionList } = require('../session-cache.js');
const { hostname } = require('node:os');
const slug = 'dsh-mobile-plugin.workspaces';
const action = 'workspace';
const api = '/api/mobile/v1/';
const bad = (message = '操作参数不正确，请刷新工作区。', code = 'bad-request') => ({ ok: false, message, code });
const denied = () => bad('当前设备没有这项权限。', 'forbidden');
const allowed = (req, route, method) => {
  const needed = resolvePermission(api + route, method);
  return needed !== 'unknown' && hasPermission(req?.__dshRecord, needed);
};

function installWorkspaceAction(ctx) {
  const { registerHostAction, unregisterHostAction } = require('../extensions.js');
  const runtime = runtimeOf(ctx);
  if (!runtime) return;
  runtime.extension.registered = registerHostAction(ctx, slug, action, handleWorkspace);
  return () => unregisterHostAction(slug, action, handleWorkspace);
}

// Run the same handlers with a new, strictly constructed inner request. Never
// forward user-provided URLs, headers, auth, arbitrary command names or paths.
async function invoke(ctx, req, handler, route, query, body) {
  const method = body ? 'POST' : 'GET';
  if (!allowed(req, route, method)) return denied();
  const inner = { method, __dshRecord: req.__dshRecord, __dshE2ee: true, body,
    headers: { 'x-dsh-via': viaChannel(req), 'x-dsh-device': req.__dshRecord.deviceId },
    url: api + route + '?' + new URLSearchParams(query || {}) };
  const res = new EventEmitter();
  let result;
  res.req = inner;
  res.writeHead = status => { res.statusCode = status; };
  res.end = data => { result = JSON.parse(data.toString()); res.writableEnded = true; res.emit('finish'); };
  await handler(ctx, inner, res);
  if (!result?.ok) return bad(result?.error?.message || '请求失败，请刷新后再试。', result?.error?.code || 'failed');
  // A DSH host may send no summary event after a prompt, cancellation or
  // interaction reply. The next poll must not replay a stale status or card.
  if (result.accepted && body?.sessionId && !isCodex(body.sessionId)) invalidateSessionList(ctx);
  return result;
}

function endpoint(value) {
  try {
    const url = new URL(value);
    return /^(https?|wss?):$/.test(url.protocol) ? url.protocol + '//' + url.host : '';
  } catch { return ''; }
}
function connectionView(config, req) {
  const routes = [];
  const pub = endpoint(config.publicRelayUrl);
  for (const value of [...(config.relayUrls || []), ...(config.publicRelayConnected ? [pub] : [])]) {
    const address = endpoint(value);
    if (!address || routes.some(item => item.address === address)) continue;
    const kind = isRetiredRelayUrl(address) ? '官方中继（已退役）' : address === pub ? '官方公共中继' : '自定义中继';
    routes.push({ kind, address });
  }
  return {
    name: config.name || hostname(), via: viaChannel(req), routes,
    official: !!config.publicRelayConnected,
  };
}

const defaultWorkspace = item => item.title === 'default-workspace'
  || (item.path || '').replace(/[\\/]+$/, '').split(/[\\/]/).pop() === 'default-workspace';

function groupRows(workspaces, rows) {
  const groups = { codex: [], dsh: [] };
  const assigned = new Map();
  const roots = new Map();
  for (const item of workspaces) {
    const id = item.workspaceId;
    if (!id || typeof id !== 'string') continue;
    const service = isWorkspace(id) ? 'codex' : 'dsh';
    const primary = id === WORKSPACE || (service === 'dsh' && defaultWorkspace(item));
    const title = primary ? '默认工作区' : item.title || (item.path || '').split(/[\\/]/).pop() || '工作区';
    const group = { id, title, primary, sessions: [] };
    groups[service].push(group);
    for (const sessionId of item.sessionIds || []) {
      if (isCodex(sessionId) === (service === 'codex')) assigned.set(sessionId, group);
    }
    if (service === 'dsh' && item.path) roots.set(item.path, roots.has(item.path) ? null : group);
  }
  for (const [service, list] of Object.entries(groups)) {
    if (!list.some(item => item.primary)) {
      list.push({ id: service === 'dsh' ? '' : WORKSPACE, title: '默认工作区', primary: true, sessions: [] });
    }
    list.sort((a, b) => Number(b.primary) - Number(a.primary));
  }
  const seen = new Set();
  for (const row of rows) {
    const id = row.sessionId;
    if (!id || seen.has(id) || row.origin === 'subagent' || row.parentSessionId) continue;
    seen.add(id);
    const codex = isCodex(id);
    const group = assigned.get(id) || (!codex && roots.get(row.cwd)) || groups[codex ? 'codex' : 'dsh'][0];
    group.sessions.push({
      id, title: (row.title || '新对话').slice(0, 160), updatedAt: row.updatedAt,
      ...(row.running ? { running: true } : {}), ...(row.pinned ? { pinned: true } : {}),
      ...(row.pendingInteraction ? { waiting: true } : {}),
    });
  }
  for (const group of [...groups.codex, ...groups.dsh]) {
    group.sessions.sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.updatedAt - a.updatedAt);
  }
  return groups;
}

async function list(ctx, req, runtime, fresh) {
  const sessions = require('../sessions.js');
  const { buildWorkspacesBody } = require('../workspaces.js');
  const [rows, workspaces, desktop] = await Promise.all([
    invoke(ctx, req, sessions.handleSessions, 'sessions', fresh ? { fresh: 1 } : {}),
    buildWorkspacesBody(ctx, { fresh }), runtime.desktop.status(fresh),
  ]);
  if (!rows.ok) return rows;
  if (!workspaces.ok) return bad('工作区读取失败，请稍后重试。');
  const groups = groupRows(workspaces.items, rows.items);
  for (const group of groups.codex) for (const s of group.sessions) {
    s.running = runtime.active.has(s.id.slice(6)) || desktop.owners.has(s.id.slice(6)) || !!s.running;
  }
  const connection = allowed(req, 'relay/config', 'GET') ? connectionView(runtime.connection(), req) : {};
  runtime.extension.opens++;
  return { ok: true, groups, connection, desktop: desktop.connected, codexReady: !runtime.catalog.error,
    rights: { send: allowed(req, 'session/send', 'POST'), create: allowed(req, 'session/new', 'POST'),
      approve: allowed(req, 'approval/respond', 'POST') && allowed(req, 'question/respond', 'POST') } };
}

function pageView(result) {
  return {
    items: result.items.filter(row => ['assistant', 'user'].includes(row.role) && (row.text || row.attachments?.length))
      .map(row => ({ id: row.id, seq: row.seq, role: row.role, text: row.text || '[附件]',
        time: row.time, ...(row.clientMessageId ? { clientMessageId: row.clientMessageId } : {}) })),
    lastSeq: result.lastSeq, oldestSeq: result.oldestSeq, hasMore: !!result.hasMore,
    resync: !!result.resyncRequired,
  };
}

async function summaryOf(ctx, req, sessionId) {
  // /session/head reports only the persisted message cursor. Running status
  // and any host-supplied interaction cards belong to the session summary.
  const projection = sessionListProjectionOf(ctx);
  if (projection.valid && !projection.rebuildNeeded && Date.now() - projection.hostRebuiltAt < 15000) {
    const current = projection.rows?.find(row => row.base.sessionId === sessionId);
    if (current) return current.base;
  }
  const sessions = require('../sessions.js');
  const state = await invoke(ctx, req, sessions.handleSessions, 'sessions');
  if (!state.ok || state.stale) return;
  return state.items.find(row => row.sessionId === sessionId);
}

async function read(ctx, req, runtime, p) {
  const sessions = require('../sessions.js');
  const sessionId = p.sessionId;
  const query = { sessionId, limit: '80' };
  if (Number.isSafeInteger(p.before) && p.before > 0) query.beforeSeq = p.before;
  else if (Number.isSafeInteger(p.after) && p.after > 0) query.afterSeq = p.after;
  const result = await invoke(ctx, req, sessions.handleMessages, 'session/messages', query);
  if (!result.ok) return result;
  let running, source, draft, summary;
  if (isCodex(sessionId)) {
    const id = sessionId.slice(6);
    const run = runtime.active.get(id);
    const desktop = await runtime.desktop.status();
    source = run ? 'mobile' : desktop.owners.has(id) ? 'desktop' : null;
    running = !!source || !!runtime.catalog.rows.get(id)?.active;
    if (run?.preview) draft = run.preview;
  } else {
    summary = await summaryOf(ctx, req, sessionId);
    running = !!summary?.running;
  }
  const card = allowed(req, 'approval/respond', 'POST') && allowed(req, 'question/respond', 'POST')
    ? pendingCardOf(sessionId, summary) : undefined;
  runtime.extension.reads++;
  return { ok: true, ...pageView(result), running, source, draft, card };
}

async function handleWorkspace(p, context) {
  const { ctx, req } = context || {};
  const runtime = runtimeOf(ctx);
  if (!runtime || !allowed(req, 'extension/action', 'POST') || !allowed(req, 'workspaces', 'GET')
      || !allowed(req, 'sessions', 'GET')) return denied();
  if (!p || typeof p !== 'object' || Array.isArray(p)) return bad();
  const sessions = require('../sessions.js');
  try {
    if (p.op === 'list') return await list(ctx, req, runtime, p.fresh === true);
    if (!['codex', 'dsh'].includes(p.service)) return bad();
    const codex = p.service === 'codex';
    const clientMessageId = typeof p.requestId === 'string' && /^[a-zA-Z0-9_-]{8,96}$/.test(p.requestId)
      ? p.requestId : '';
    if (p.op === 'new') {
      if (typeof p.workspaceId !== 'string' || isWorkspace(p.workspaceId) !== codex || !clientMessageId) return bad();
      if (!allowed(req, 'session/new', 'POST')) return denied();
      const workspaces = await require('../workspaces.js').buildWorkspacesBody(ctx);
      if (!workspaces.ok || (p.workspaceId && !workspaces.items.some(g => g.workspaceId === p.workspaceId))) return bad();
      const result = await invoke(ctx, req, sessions.handleNew, 'session/new', null, {
        workspaceId: p.workspaceId, requestId: clientMessageId,
      });
      if (!result.ok) return result;
      if (!result.sessionId || isCodex(result.sessionId) !== codex) return bad();
      return { ok: true, sessionId: result.sessionId };
    }
    const sessionId = p.sessionId;
    if (typeof sessionId !== 'string' || !sessionId || sessionId.length > 255 || isCodex(sessionId) !== codex) return bad();
    if (p.op === 'read') return await read(ctx, req, runtime, p);
    if (p.op === 'send') {
      if (!clientMessageId || typeof p.text !== 'string' || !p.text.trim()) return bad('请输入消息。');
      if (Buffer.byteLength(p.text) > 48000) return bad('消息太长，请分段发送。');
      const result = await invoke(ctx, req, sessions.handleSend, 'session/send', null, {
        sessionId, clientMessageId, content: [{ type: 'text', text: p.text }],
        ...(codex || p.steer === true ? { mode: 'steer' } : {}),
      });
      return result.ok ? { ok: true, accepted: true } : result;
    }
    if (p.op === 'stop') return await invoke(ctx, req, sessions.handleStop, 'session/stop', null, { sessionId });
    if (p.op === 'approve' || p.op === 'answer') {
      const approval = p.op === 'approve';
      const route = approval ? 'approval/respond' : 'question/respond';
      if (!allowed(req, route, 'POST')) return denied();
      const card = pendingCardOf(sessionId, codex ? undefined : await summaryOf(ctx, req, sessionId));
      if (!card || p.rpcId !== card.rpcId) return bad('这项请求已处理或过期。');
      if (approval) {
        if (card.type !== 'approval/requested' || !['allowed-once', 'rejected'].includes(p.outcome)) return bad();
        return await invoke(ctx, req, require('../approvals.js').handleApprovalRespond, route, null, {
          sessionId, rpcId: card.rpcId, approvalId: card.approvalId, outcome: p.outcome,
        });
      }
      if (card.type !== 'question/requested' || !Array.isArray(p.answers)) return bad();
      return await invoke(ctx, req, require('../questions.js').handleQuestionRespond, route, null, {
        sessionId, rpcId: card.rpcId, answer: { answers: p.answers },
      });
    }
    return bad();
  } catch {
    return bad('暂时无法读取电脑端状态，请刷新后再试。', 'unavailable');
  }
}

module.exports = { slug, installWorkspaceAction, handleWorkspace, groupRows, connectionView };
