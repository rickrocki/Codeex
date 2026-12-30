// Observe the same per-device snapshots as the drawer. Opening the app or
// reconnecting a computer establishes the baseline for subsequent changes.
function codeexNoticeQueue(source, app, chats, show) {
  const devices = new Map();
  let queue = [];
  let sequence = 0;
  let visible = null;
  let timer;
  let active = app.currentState === 'active';

  function codeexReading(item) {
    const chat = chats.getActiveChat();
    return chat && chat.sessionId === item.sessionId &&
      (!chat.deviceId || chat.deviceId === item.deviceId);
  }
  function codeexNextNotice() {
    queue = queue.filter(function codeexRelevant(item) {
      const device = devices.get(item.deviceId);
      const row = device && device.rows.get(item.sessionId);
      if (!row || codeexReading(item)) return false;
      if (item.type === 'question') return row.pendingInteraction === 'question';
      return !row.running && !row.pendingInteraction && !row.lastTurnError &&
        (!row.lastTurn || row.lastTurn.status === 'completed');
    });
    const next = queue[0] || null;
    if (visible === next) return;
    clearTimeout(timer);
    visible = next;
    show(next);
    if (next) timer = setTimeout(function codeexExpireNotice() { codeexDismissNotice(next); }, 4000);
  }
  function codeexDismissNotice(item) {
    if (!item || visible !== item) return false;
    queue.shift();
    codeexNextNotice();
    return true;
  }
  function codeexAddNotice(row, deviceId, type) {
    const item = {sequence: ++sequence};
    item.sessionId = row.sessionId;
    item.deviceId = deviceId;
    item.title = row.title || '未命名会话';
    item.type = type;
    if (codeexReading(item)) return;
    queue = queue.filter(function codeexReplaceNotice(old) {
      return old.deviceId !== deviceId || old.sessionId !== row.sessionId;
    });
    queue.push(item);
  }
  function codeexFinished(row, prior) {
    if (!prior || row.running || row.pendingInteraction || row.lastTurnError) return false;
    const turn = row.lastTurn;
    const old = prior.lastTurn;
    if (!turn) return row.completed && !prior.completed;
    if (turn.status !== 'completed') return false;
    if (!old) return prior.running || (row.completed && !prior.completed);
    if (turn.endedAt && old.endedAt && turn.endedAt !== old.endedAt) return turn.endedAt > old.endedAt;
    // The turn receipt may arrive before the running flag clears.
    return turn.turn > old.turn || (prior.running && row.completed && !prior.completed);
  }
  function codeexCheckDevice(deviceId, snapshot) {
    if (!snapshot || snapshot.online === false || snapshot.dataReady === false ||
        !Array.isArray(snapshot.items)) {
      devices.delete(deviceId);
      return;
    }
    const previous = devices.get(deviceId);
    if (previous && previous.items === snapshot.items) return;
    const rows = new Map();
    const device = {};
    device.items = snapshot.items;
    device.rows = rows;
    devices.set(deviceId, device);
    for (let i = 0; i < snapshot.items.length; i++) {
      const row = snapshot.items[i];
      if (!row || !row.sessionId || row.archived || rows.has(row.sessionId)) continue;
      rows.set(row.sessionId, row);
      if (!previous) continue;
      const prior = previous.rows.get(row.sessionId);
      if (row.pendingInteraction === 'question') {
        const rpc = row.pendingCard && row.pendingCard.rpcId;
        const last = prior && prior.pendingCard && prior.pendingCard.rpcId;
        if (!prior || prior.pendingInteraction !== 'question' || (rpc && last && rpc !== last)) {
          codeexAddNotice(row, deviceId, 'question');
        }
      } else if (codeexFinished(row, prior)) {
        codeexAddNotice(row, deviceId, 'completed');
      }
    }
  }
  function codeexReadNotices() {
    if (!active || app.currentState !== 'active') return;
    const snapshots = source.getSnapshot();
    devices.forEach(function codeexForgetDevice(device, id) {
      if (!snapshots[id]) devices.delete(id);
    });
    const ids = Object.keys(snapshots);
    for (let i = 0; i < ids.length; i++) codeexCheckDevice(ids[i], snapshots[ids[i]]);
    codeexNextNotice();
  }
  const unsubscribe = source.subscribe(codeexReadNotices);
  const listener = app.addEventListener('change', function codeexNoticeFocus(state) {
    if (active === (state === 'active')) return;
    active = state === 'active';
    devices.clear();
    codeexNextNotice();
    if (active) codeexReadNotices();
  });
  codeexReadNotices();
  return [codeexNextNotice, codeexDismissNotice, function codeexStopNotices() {
    active = false;
    clearTimeout(timer);
    listener.remove();
    unsubscribe();
    visible = null;
    queue = [];
    devices.clear();
  }];
}

function codeexNoticeHost(react, ui, args) {
  // The host registers React after loading this queue module.
  return react.createElement(require('./ForegroundNotice.jsx'), {value:args});
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexNoticeQueue,
  codeexNoticeHost
};
