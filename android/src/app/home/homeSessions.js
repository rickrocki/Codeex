const {boardClock} = require('../../chat/turnClock');

function homeSessions(rows, devices, fallbackId, previous, now = Date.now()) {
  const names = new Map();
  for (const device of devices || []) {
    if (device) names.set(device.deviceId, device.hostName || device.name || device.device?.name);
  }
  return rows.map(({session, workspace, workspaceId, updatedAt}) => {
    const deviceId = session.deviceId || fallbackId;
    const pending = session.pendingInteraction;
    const waiting = pending === 'question' ? '等你回答' : pending === 'approval' ? '等你审批' : '';
    const question = session.pendingCard?.questions?.[0]?.question;
    const progress = waiting ? question : session.running ? session.progressText : '';
    const name = names.get(deviceId) || (names.size === 1 && !deviceId ? names.values().next().value : '');
    const source = (name || '').replace(/^(Codex|DSH|DeepSeek) · /, '');
    const engine = session.sessionId?.startsWith('codex-') || /^aihub-local-codex(?:-|$)/.test(workspaceId || session.workspaceId) ||
      name?.startsWith('Codex · ') ? 'Codex' : 'DSH';
    const detail = [engine, source, workspace, typeof progress === 'string' && progress.trim()].filter(Boolean).join(' · ');
    const key = JSON.stringify([deviceId, session.sessionId]);
    const prior = previous?.get(key);
    const observedAt = session.running && prior?.session.lastTurn?.endedAt === session.lastTurn?.endedAt
      ? prior?.observedAt ?? now : now;
    return {
      key, deviceId, session, updatedAt, waiting, observedAt,
      title: session.title || '未命名会话', detail,
      unread: !waiting && !session.running && !!(session.completed || session.lastTurnError),
    };
  }).sort((a, b) => b.updatedAt - a.updatedAt);
}

const RECENT_LIMIT = 8;

function recentDisplay(recent, expanded, searching) {
  const canExpand = !searching && recent.length > RECENT_LIMIT;
  return {canExpand, visible: canExpand && !expanded ? recent.slice(0, RECENT_LIMIT) : recent};
}

// Keep board submissions in tap order, including when create replies arrive out
// of order. Only replace the matching computer's row, never a same-id peer.
function boardRows(rows, submissions, devices) {
  if (!submissions.length) return rows;
  const byKey = new Map(rows.map(row => [row.key, row]));
  const tail = [];
  for (const job of submissions) {
    const key = JSON.stringify([job.deviceId, job.sessionId]);
    const row = byKey.get(key);
    if (row?.waiting || row?.session.completed || row?.session.lastTurnError) continue;
    if (row?.session.running) {
      tail.push({...row, key:job.id});
    } else {
      if (job.seen) continue;
      const session = {deviceId:job.deviceId, sessionId:job.sessionId || job.id, title:job.title,
        running:true, runningSince:job.startedAt};
      const [local] = homeSessions([{session, workspace:job.workspace, workspaceId:job.workspaceId, updatedAt:job.startedAt}], devices);
      tail.push({...local, key:job.id, submitting:!job.sessionId});
    }
    byKey.delete(key);
  }
  return [...byKey.values(), ...tail];
}

function reconcileSubmissions(jobs, rows, now) {
  const byKey = new Map(rows.map(row => [row.key, row]));
  const next = [];
  for (const job of jobs) {
    const row = byKey.get(JSON.stringify([job.deviceId, job.sessionId]));
    if (row?.waiting || row?.session.completed || row?.session.lastTurnError) continue;
    if (row?.session.running) next.push(job.seen ? job : {...job, seen:true});
    // A create-only snapshot can precede the first running update.
    else if (!job.seen && (!job.sentAt || now - job.sentAt < 15000)) next.push(job);
  }
  return next.length === jobs.length && next.every((job, i) => job === jobs[i]) ? jobs : next;
}

function splitSessions(rows, query = '') {
  const waiting = [], running = [], unread = [], recent = [];
  const needle = query.trim().toLowerCase();
  for (const row of rows) {
    if (needle && ![row.title, row.detail].some(value => value.toLowerCase().includes(needle))) continue;
    if (row.waiting) waiting.push(row);
    else if (row.session.running) running.push(row);
    else {
      // Keep the newest-first order and collect all unread rows for "全部已读".
      recent.push(row);
      if (row.unread) unread.push(row);
    }
  }
  return {working: waiting.concat(running), unread, recent};
}

function sessionTime(row, now, streamStart) {
  if (row.waiting) return row.waiting;
  const s = row.session;
  if (s.running) {
    const seconds = Math.max(0, Math.floor((now - boardClock(row, now, streamStart).at) / 1000));
    const pad = n => String(n).padStart(2, '0');
    const hours = Math.floor(seconds / 3600);
    return (hours ? hours + ':' : '') + pad(Math.floor(seconds / 60) % 60) + ':' + pad(seconds % 60);
  }
  if (!row.updatedAt) return '';
  const minutes = Math.floor((now - row.updatedAt) / 60000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return minutes + ' 分钟前';
  if (minutes < 1440) return Math.floor(minutes / 60) + ' 小时前';
  return Math.floor(minutes / 1440) + ' 天前';
}

module.exports = {homeSessions, boardRows, reconcileSubmissions, splitSessions, recentDisplay, sessionTime};
