// Chat, board and swipe preview all refer to the same turn on one computer.
// Keep only timestamps. A component unmount or an empty refresh is not a stop.
const active = new Map();

function stamp(value, now) {
  const n = Number(value);
  const ms = n < 1e11 ? n * 1000 : n;
  return ms > 0 && ms <= now ? ms : 0;
}

function remember(key, clock) {
  active.delete(key);
  active.set(key, clock);
  if (active.size > 256) active.delete(active.keys().next().value);
}

function useChatStart(React, {deviceId, sessionId, running, startMs, covered}) {
  const key = JSON.stringify([deviceId, sessionId]);
  const now = Date.now();
  const start = stamp(startMs, now);
  const chat = start && now - start <= 86400000 ? start : 0;
  const prior = active.get(key);
  const at = chat || prior?.at || now;
  React.useLayoutEffect(() => {
    if (!deviceId || !sessionId || covered) return;
    if (!running) active.delete(key);
    else remember(key, {at, chat:chat || prior?.chat, ended:prior?.ended});
  }, [key, running, covered, chat, at]);
  return running && !covered ? at : startMs;
}

function boardClock(row, now, streamStart) {
  const s = row.session;
  const ended = stamp(s.lastTurn?.endedAt, now);
  const old = active.get(row.key);
  const prior = old && old.at > ended ? old : undefined;
  const chat = prior?.chat;
  const host = stamp(s.runningSince, now) || stamp(s.turnStartedAt, now);
  const stream = stamp(streamStart, now);
  const at = chat || (host > ended && host) ||
    (prior?.confirmed && prior.at) || (stream > ended && stream) || prior?.at || row.observedAt || now;
  return {at, chat, ended:ended || prior?.ended, confirmed:!!(chat || host > ended || prior?.confirmed || stream > ended)};
}

function rememberBoard(rows, streamStatusOf, now = Date.now()) {
  for (const row of rows) {
    const s = row.session;
    if (s.running) {
      const stream = streamStatusOf(row.deviceId, s.sessionId);
      remember(row.key, boardClock(row, now, stream?.turnWallTime));
    } else if (!row.waiting) active.delete(row.key);
  }
}

module.exports = {useChatStart, boardClock, rememberBoard};
