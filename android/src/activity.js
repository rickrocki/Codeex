// Rearrange only the list projection. The transcript, message IDs, cursors
// and native process disclosure still refer to the original turn.
function codeexCompletedRows(session, rows) {
  if (!session || !session.startsWith('codex-')) return rows;
  let result = null;
  let start = -1;
  let turn = null;
  const additions = [];
  rows.forEach(function codeexCollectRequests(row, index) {
    if (row.kind === 'turn-process') {
      start = !row.running && row.status === 'closed' && Number.isSafeInteger(row.turn) ? index : -1;
      turn = row.turn;
      additions.length = 0;
      return;
    }
    if (start < 0 || row.kind !== 'message' || !row.item) return;
    const item = row.item;
    if (item.turn !== turn) {
      start = -1;
      return;
    }
    if (item.role === 'user' && !item.kind && !item.pending && !item.pendingState) {
      additions.push(index);
      return;
    }
    const end = item.turnLifecycle;
    if (item.role !== 'assistant' || item.kind || !item.text || !Number.isSafeInteger(item.seq) ||
        !end || end.state !== 'completed' || end.turn !== turn || end.seq !== item.seq + 1) return;
    if (additions.length || row.conclusion === true) {
      if (!result) result = rows.slice();
      if (additions.length) {
        let dest = start;
        additions.forEach(function codeexPlaceRequest(at) {
          result[dest] = rows[at];
          dest += 1;
        });
        let next = 0;
        for (let i = start; i < index; i += 1) {
          if (i === additions[next]) next += 1;
          else {
            result[dest] = rows[i];
            dest += 1;
          }
        }
      }
      // The process row already draws a rule below the elapsed time.
      if (row.conclusion === true) {
        const answer = Object.assign({}, row);
        answer.conclusion = false;
        result[index] = answer;
      }
    }
    start = -1;
  });
  return result || rows;
}

// Attach operation lines to existing rows. They are never Markdown, assistant
// messages, search matches, or part of a copied answer. One observer per
// visible chat, independent of list virtualization and the message stream.
function codeexActivityScope(env, child) {
  const id = env[3];
  if (!id || !id.startsWith('codex-')) return child;
  const key = Symbol.for('app.codeex.activity');
  const react = env[0];
  const ui = env[1];
  if (!globalThis[key]) {
    const scope = react.createContext(null);
    const el = react.createElement;
    const style = JSON.parse('{"fontSize":13,"lineHeight":21,"marginTop":8,"marginBottom":3,"paddingHorizontal":13}');
    const heartbeats = new WeakMap();
    function codeexActivityRow(props) {
      const value = react.useContext(scope);
      const child = props.children;
      if (!value || value[0] !== props.sessionId) return child;
      const final = value[4].get(props.turn);
      if (final && props.seq <= final) {
        // Generated images can arrive in their own row before the final text.
        // Collapse the progress rows without hiding those results.
        return props.role === 'assistant' && !props.kind && !props.images && props.seq < final ? null : child;
      }
      const entry = value[1] && value[1].get(props.seq);
      if (!entry || (typeof props.id === 'string' && props.id.startsWith('codex-') && props.id !== entry.id)) return child;
      const tint = {};
      tint.color = value[2].textMuted || value[2].textSecondary;
      const caption = {};
      caption.style = [style, tint];
      const text = entry.text;
      const live = value[3] && entry.live;
      if (!text && !live) return child;
      const mark = text.indexOf('编辑') !== -1 ? '✎  ' : '›_  ';
      const label = text ? mark + text : '';
      const line = el(ui.Text, caption, label + (live ? (text ? '\n' : '') + '◌  ' + live + '…' : ''));
      return el(react.Fragment, null, child, line);
    }
    function codeexObserveActivity(props) {
      const args = props.value;
      const api = args[2];
      const session = args[3];
      const messages = args[4];
      const running = args[5];
      const visible = args[6];
      const rows = args[8] || [];
      const open = args[9];
      const setOpen = args[10];
      const predictionKey = Symbol.for('app.codeex.prediction');
      const channel = globalThis[predictionKey] || (globalThis[predictionKey] = react.createContext(null));
      const chat = react.useContext(channel);
      const predict = chat && chat[0] === api && chat[1] === session && chat[3];
      // Base 603 uses a single openProcessId for the native turn disclosures.
      // Derive visibility locally, even before the first activity poll returns.
      const folds = react.useMemo(function codeexTurnFolds() {
        const closed = new Map();
        const finals = new Map();
        let active = null;
        let finishedOpen = false;
        rows.forEach(function codeexFindProcess(row) {
          if (row.kind !== 'turn-process' || !row.id) return;
          if (row.running) active = row.id;
          else if (row.status === 'closed') closed.set(row.turn, row.id);
        });
        rows.forEach(function codeexFindConclusion(row) {
          if (row.kind !== 'message' || !row.item) return;
          const item = row.item;
          const end = item.turnLifecycle;
          // Transcript.finish appends turn/end immediately after the answer.
          // An older partial page, failure or interrupted turn stays readable.
          if (item.role === 'assistant' && !item.kind && item.text && end &&
              Number.isSafeInteger(item.turn) && Number.isSafeInteger(item.seq) &&
              end.state === 'completed' && end.turn === item.turn && end.seq === item.seq + 1 &&
              closed.has(item.turn)) {
            if (closed.get(item.turn) === open) finishedOpen = true;
            else finals.set(item.turn, item.seq);
          }
        });
        return [finals, active, finishedOpen];
      }, [rows, open]);
      // If the user opened the running strip, close only that strip on finish.
      const previous = react.useRef(null);
      react.useEffect(function codeexCloseFinished() {
        const prev = previous.current;
        previous.current = [api, session, folds[1]];
        if (folds[2] && prev && prev[0] === api && prev[1] === session && prev[2] === open) setOpen(null);
      }, [api, session, folds[1], folds[2], open, setOpen]);
      const first = messages[0] && messages[0].seq || 1;
      const tail = messages.length && messages[messages.length - 1].seq;
      const lastId = messages.length && messages[messages.length - 1].id;
      const chatKey = Symbol.for('app.codeex.currentChat');
      const checkKey = Symbol.for('app.codeex.resumeCheck');
      react.useLayoutEffect(function codeexRegisterChat() {
        if (!visible || !api) return;
        const entry = [api, session, tail, running];
        globalThis[chatKey] = entry;
        return function codeexUnregisterChat() {
          if (globalThis[chatKey] === entry) globalThis[chatKey] = null;
        };
      }, [visible, api, session, tail, running]);
      react.useLayoutEffect(function codeexResetPrediction() {
        if (predict) predict(null);
      }, [api, session, tail, lastId, running, visible, predict]);
      const data = react.useState(null);
      const cached = react.useRef(null);
      const focus = react.useState(ui.AppState.currentState !== 'background');
      react.useEffect(function codeexActivityFocus() {
        const sub = ui.AppState.addEventListener('change', function codeexFocusChange(state) {
          focus[1](state === 'active');
        });
        return function codeexRemoveFocus() { sub.remove(); };
      }, []);
      react.useEffect(function codeexActivityWatch() {
        if (!api || !visible || !focus[0] || !messages.length) return;
        const controller = new AbortController();
        const signal = controller.signal;
        let timer;
        let version = 0;
        let live = '';
        let attempts = 0;
        let waiting = false;
        let checks = 0;
        const saved = cached.current;
        const reuse = saved && saved[0] === api && saved[1] === session && saved[2] === first &&
          saved[3] === tail && saved[4] === lastId && !running;
        let latest = reuse ? tail : first;
        const entries = reuse ? new Map(saved[5]) : new Map();
        function codeexReadActivity(before) {
          if (signal.aborted) return;
          const start = before ? first : latest;
          const check = !before && globalThis[checkKey];
          Promise.resolve().then(function codeexRequestActivity() {
            const req = {};
            req.method = 'GET';
            // /session/head normally counts as a user action. These automatic
            // reads should retry without publishing a device-wide route banner.
            req.priority = 'sync';
            req.headers = api.headers(false);
            req.signal = signal;
            const q = '/api/mobile/v1/session/head?activity=1&sessionId=' + encodeURIComponent(session) +
              (check ? '&resume=1' : '') +
              (predict && !running && !before ? '&prediction=1' : '') +
              '&from=' + start + '&before=' + before + '&since=' + version;
            return api.request(api.base(q), req);
          }).then(function codeexUnwrapActivity(res) {
            return api.unwrap(res);
          }).then(function codeexReceiveActivity(body) {
            if (signal.aborted || !body || !Array.isArray(body.items)) return;
            attempts = 0;
            const items = body.items;
            if (!before) {
              const current = globalThis[chatKey];
              if (check && current && current[0] === api && current[1] === session) {
                check(!body.pending && body.lastSeq === current[2] && !!body.running === !!current[3]);
              }
              const suggestion = !body.running && !running && body.composer;
              waiting = suggestion && suggestion.pending && checks < 14;
              if (predict && !running && !waiting) {
                const match = suggestion && suggestion.seq === tail && typeof suggestion.text === 'string' &&
                  suggestion.text && (typeof lastId !== 'string' || !lastId.startsWith('codex-') || lastId === suggestion.id);
                predict(match ? [api, session, suggestion.text] : null);
              }
              if (body.running && body.live) heartbeats.set(api, [session, Date.now()]);
              if (version === body.version && body.live === live && running && body.running) {
                timer = setTimeout(codeexNextActivity, 700);
                return;
              }
              version = body.version;
              live = body.live;
              entries.delete(latest);
              latest = body.seq || tail || first;
            }
            items.forEach(function codeexSetEntry(item) {
              if (item && Number.isSafeInteger(item.seq) && typeof item.text === 'string' && typeof item.live === 'string') {
                entries.set(item.seq, item);
              }
            });
            data[1]([api, session, new Map(entries)]);
            const more = body.hasMore && items.length && items[0].seq;
            if (more && (!before || more < before)) return codeexReadActivity(more);
            cached.current = !running && !body.running ? [api, session, first, tail, lastId, entries] : null;
            if (running || body.running) timer = setTimeout(codeexNextActivity, 700);
            else if (waiting) {
              checks += 1;
              timer = setTimeout(codeexNextActivity, checks < 4 ? 950 : 2200);
            }
          }).catch(function codeexActivityOffline() {
            if (signal.aborted) return;
            if (check) check(false);
            attempts += 1;
            if (running || attempts < 3) timer = setTimeout(codeexNextActivity, 3000);
          });
        }
        function codeexNextActivity() { codeexReadActivity(0); }
        codeexNextActivity();
        return function codeexStopActivity() {
          clearTimeout(timer);
          controller.abort();
        };
      }, [session, api, visible, focus[0], running, first, tail, lastId, predict]);
      const state = data[0];
      const provider = {};
      const entries = state && state[0] === api && state[1] === session ? state[2] : null;
      provider.value = [session, entries, args[7], running, folds[0]];
      return el(scope.Provider, provider, props.children);
    }
    globalThis[key] = [codeexObserveActivity, codeexActivityRow, el, heartbeats];
  }
  const props = {};
  props.value = env;
  return react.createElement(globalThis[key][0], props, child);
}

function codeexAfterMessage(child, item, original) {
  const shared = globalThis[Symbol.for('app.codeex.activity')];
  if (!shared || !item.seq || !original.sessionId || !original.sessionId.startsWith('codex-')) return child;
  const props = {};
  props.sessionId = original.sessionId;
  props.seq = item.seq;
  props.id = item.id;
  props.turn = item.turn;
  props.role = item.role;
  props.kind = item.kind;
  props.images = (item.images && item.images.length) ||
    (typeof item.text === 'string' && item.text.includes('](dsh-local-image:'));
  return shared[2](shared[1], props, child);
}

// The native stall detector only sees the text stream. Count an authenticated
// response for the current operation on this device as a frame too. A missing
// heartbeat still expires through the original reconnect timeout.
function codeexProgressTime(api, session, last) {
  const shared = globalThis[Symbol.for('app.codeex.activity')];
  const seen = shared && shared[3].get(api);
  return seen && seen[0] === session ? Math.max(last || 0, seen[1]) : last;
}

// A device stream may be trying another address while the current Codex turn
// is still reporting progress. Allow one 3.2 s long poll plus its 0.7 s delay
// and a little network jitter. Leave the original stall and error UI alone.
function codeexRunningSwitch(api, session, label) {
  if (!label) return label;
  const shared = globalThis[Symbol.for('app.codeex.activity')];
  const seen = shared && shared[3].get(api);
  if (!seen || seen[0] !== session) return label;
  const age = Date.now() - seen[1];
  return age >= 0 && age < 6000 ? null : label;
}
