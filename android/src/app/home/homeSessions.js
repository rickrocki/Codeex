function homeSessions(rows, devices, fallbackId, previous, now = Date.now()) {
  const names = new Map();
  for (const device of devices || []) {
    if (device) names.set(device.deviceId, device.hostName || device.name || device.device?.name);
  }
  return rows.map(({session, workspace, updatedAt}) => {
    const deviceId = session.deviceId || fallbackId;
    const pending = session.pendingInteraction;
    const waiting = pending === 'question' ? '等你回答' : pending === 'approval' ? '等你审批' : '';
    const question = session.pendingCard?.questions?.[0]?.question;
    const progress = waiting ? question : session.running ? session.progressText : '';
    const source = names.size > 1 ? names.get(deviceId) : '';
    const detail = [source, workspace, typeof progress === 'string' && progress.trim()].filter(Boolean).join(' · ');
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
    // Older hosts can omit the start. Show only the observed lower bound
    // until the turn timestamp arrives. Activity updates must not reset it.
    const start = [s.runningSince, s.turnStartedAt, streamStart].map(Number)
      .map(t => t < 1e11 ? t * 1000 : t).find(t => t > 0 && t <= now);
    const seconds = Math.max(0, Math.floor((now - (start || row.observedAt || now)) / 1000));
    const pad = n => String(n).padStart(2, '0');
    const hours = Math.floor(seconds / 3600);
    return (start ? '' : '≥') + (hours ? hours + ':' : '') + pad(Math.floor(seconds / 60) % 60) + ':' + pad(seconds % 60);
  }
  if (!row.updatedAt) return '';
  const minutes = Math.floor((now - row.updatedAt) / 60000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return minutes + ' 分钟前';
  if (minutes < 1440) return Math.floor(minutes / 60) + ' 小时前';
  return Math.floor(minutes / 1440) + ' 天前';
}

module.exports = {homeSessions, splitSessions, recentDisplay, sessionTime};
