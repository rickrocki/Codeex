// Remember the turn before opening the native confirmation sheet. If the
// computer moves on while the sheet is open, it must reject the old ID.
function codeexPinStop(session, stop) {
  if (!stop || typeof session !== 'string' || !session.startsWith('codex-')) return stop;
  return function codeexConfirmStop(arg) {
    const view = globalThis[Symbol.for('app.codeex.currentChat')];
    const key = Symbol.for('app.codeex.stopTurn');
    globalThis[key] = view && view[1] === session && view[5] ?
      [view[0], session, Reflect.get(view[5], 'turnId'), Date.now()] : null;
    return stop(arg);
  };
}

// This is called with the same API receiver as the native request. Pin the
// command to the observed turn before the transport can reroute or retry it.
function codeexControlRequest(url, request) {
  'use strict';
  const api = this;
  if (!request || typeof request.body !== 'string') return api.request(url, request);
  const body = JSON.parse(request.body);
  const session = body && body.sessionId;
  if (typeof session !== 'string' || !session.startsWith('codex-')) return api.request(url, request);
  const current = globalThis[Symbol.for('app.codeex.currentChat')];
  const view = current && current[0] === api && current[1] === session ? current : null;
  const stop = typeof url === 'string' && url.includes('/session/stop');
  const dispatch = options => {
    if (stop || !body.clientMessageId || !/\/session\/send(?:\?|$)/.test(url) || !api.session) {
      return api.request(url, options);
    }
    return require('./pilotReconnect').sendMessage(api, url, options);
  };
  const control = view && view[5];
  const turnId = control && Reflect.get(control, 'turnId');
  if (stop) {
    const slot = Symbol.for('app.codeex.stopTurn');
    const captured = globalThis[slot];
    Reflect.set(globalThis, slot, null);
    if (captured && (captured[0] !== api || captured[1] !== session ||
        captured[2] !== turnId || Date.now() - captured[3] > 90000)) {
      return Promise.reject(new Error('任务已切换，请重新确认要停止的任务。'));
    }
  }
  if (stop && (!view || !view[3] || !turnId)) {
    return Promise.reject(new Error('电脑尚未确认当前任务，请刷新后再停止。'));
  }
  // A new chat can send before its first activity snapshot arrives. The
  // paired computer checks the actual draft and first user item on receipt.
  if (!stop && !view?.[3] && Array.isArray(body.content) && body.content.length) {
    body.autoTitle = true;
  }
  if (!control || control.version !== 1) {
    if (view && view[3]) return Promise.reject(new Error('正在同步本轮任务，请稍后再试。'));
    return dispatch(body.autoTitle ? {...request, body: JSON.stringify(body)} : request);
  }
  body.control = 1;
  if (view[3] || stop) {
    if (!turnId) return Promise.reject(new Error('正在同步本轮任务，请稍后再试。'));
    Reflect.set(body, 'expectedTurnId', turnId);
    // The base composer's implicit mode can be queue even for direct sends.
    if (!stop) body.mode = 'steer';
  } else body.mode = undefined;
  const options = Object.assign({}, request);
  options.body = JSON.stringify(body);
  return dispatch(options);
}

// The receiver is the same draft store as the native stream reducer. A delayed
// text chunk for an already committed step must not reopen that step.
function codeexAnswerFrame(api, session, frame) {
  'use strict';
  const current = globalThis[Symbol.for('app.codeex.currentChat')];
  if (!current || current[0] !== api || current[1] !== session || !current[4]) return;
  const data = frame.data;
  // Only Codex guarantees one increment of step per assistant message.
  const stream = session.startsWith('codex-') && current[6];
  if (stream && data && Number.isSafeInteger(data.turn) && Number.isSafeInteger(data.step)) {
    if (frame.type === 'assistant/message' && (!stream.turn || data.turn > stream.turn ||
        (data.turn === stream.turn && data.step > stream.step))) {
      stream.turn = data.turn;
      stream.step = data.step;
      stream.seq = frame.seq;
    }
    if (frame.type === 'assistant/chunk' && data.chunk && data.chunk.type === 'text-delta') {
      if (data.turn < stream.turn || (data.turn === stream.turn && data.step <= stream.step)) return true;
      stream.draft = [data.turn, data.step, this, current[2]];
    }
  }
  // Extension keys aren't part of the pinned client's identifier table.
  const seq = data && typeof data === 'object' && Reflect.get(data, 'codeexFinal');
  if ((frame.type === 'assistant/chunk' || frame.type === 'assistant/message') && data &&
      Number.isSafeInteger(seq) && Number.isSafeInteger(data.turn)) {
    current[4](data.turn, seq);
  } else if (frame.type === 'user/message' || frame.type === 'turn/start' ||
             frame.type === 'question/requested' || (frame.type === 'turn/end' &&
             data && data.reason && data.reason.kind !== 'completed')) current[4](0, 0);
}

// Harness writes step/end and sometimes usage between the answer and
// turn/end. Multiple messages can share that lifecycle, so match the last
// answer in the turn, never the first paragraph of progress.
function codeexFinalRows(session, rows) {
  const codex = session && session.startsWith('codex-');
  const finals = new Map();
  for (const row of rows) {
    const item = row.kind === 'message' && row.item;
    if (!item || item.kind || !Number.isSafeInteger(item.turn)) continue;
    const end = item.turnLifecycle;
    if (item.role === 'user' || item.role === 'assistant') finals.delete(item.turn);
    if (item.role === 'assistant' && item.text && Number.isSafeInteger(item.seq) &&
        end?.state === 'completed' && end.turn === item.turn && Number.isSafeInteger(end.seq) &&
        (codex ? end.seq === item.seq + 1 : end.seq > item.seq)) finals.set(item.turn, item.seq);
  }
  return finals;
}

// The dock can append an optimistic answer after the actual stream tail.
// Its synthetic seq must never be used as a history cursor.
function codeexLastMessage(messages) {
  for (let index = (messages?.length || 0) - 1; index >= 0; index--) {
    const row = messages[index];
    if (!(row?.kind === 'question-reply' && row.pending)) return row;
  }
}

// A stale running hint from the list must not recreate the footer after
// this turn ended. A new user message or a different turn takes precedence.
function codeexTurnEnded(messages, runningTurn) {
  const tail = codeexLastMessage(messages);
  const end = tail?.turnLifecycle;
  return !!end && !tail.pending && !tail.pendingState && Number.isSafeInteger(tail.turn) &&
    end.turn === tail.turn && (runningTurn == null || end.turn === runningTurn) &&
    end.seq >= tail.seq && ['completed', 'aborted', 'error', 'max-tokens'].includes(end.state);
}

// Rearrange only the list projection. The transcript, message IDs, cursors
// and native process disclosure still refer to the original turn.
function codeexCompletedRows(session, rows) {
  if (!session) return rows;
  const finals = codeexFinalRows(session, rows);
  let result = null;
  let start = -1;
  let turn = null;
  let active = false;
  const additions = [];
  rows.forEach(function codeexCollectRequests(row, index) {
    if (row.kind === 'turn-process') {
      active = !!row.running;
      start = (active || row.status === 'closed') && Number.isSafeInteger(row.turn) ? index : -1;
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
    if (item.role !== 'assistant' || item.kind || !item.text || !Number.isSafeInteger(item.seq)) return;
    if (active ? !Reflect.get(item, 'codeexFinal') || (end && end.state !== 'running') :
        finals.get(turn) !== item.seq) return;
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
  // Keep the list mounted when the first send gives a draft its session ID.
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
      const entry = value[1] && value[1].get(props.seq);
      const note = value[5] && props.seq === value[6] ? value[5] : '';
      if (typeof props.id === 'string' && props.id.startsWith('pending-')) return child;
      const reconnecting = value[3] && entry && Reflect.get(entry, 'reconnecting') && entry.live && entry.id === props.id;
      const hidden = final && props.role === 'assistant' && !props.kind && !props.images && props.seq < final;
      if (final && props.seq <= final) {
        // Generated images can arrive in their own row before the final text.
        // Collapse the progress rows without hiding those results.
        if (!reconnecting) return hidden ? null : child;
      }
      if ((!entry && !note) || (entry && typeof props.id === 'string' && props.id.startsWith('codex-') &&
          props.id !== entry.id)) return child;
      const tint = {};
      tint.color = value[2].textMuted || value[2].textSecondary;
      const caption = {};
      caption.style = [style, tint];
      const text = final || !entry ? '' : entry.text;
      const live = value[3] && entry && entry.live;
      if (!text && !live && !note) return child;
      const mark = text.indexOf('编辑') !== -1 ? '✎  ' : '›_  ';
      const label = text ? mark + text : '';
      const status = label + (live ? (text ? '\n' : '') + (reconnecting ? '↻  ' : '◌  ') + live + '…' : '');
      const line = el(ui.Text, caption, status + (note ? (status ? '\n' : '') + '✓  ' + note : ''));
      return el(react.Fragment, null, hidden ? null : child, line);
    }
    function codeexObserveActivity(props) {
      const args = props.value;
      const api = args[2];
      const session = args[3];
      const codex = session && session.startsWith('codex-');
      const messages = args[4];
      const running = args[5];
      const visible = !!session && args[6];
      const rows = (session && args[8]) || [];
      const open = args[9];
      const setOpen = args[10];
      const question = args[11];
      const answer = react.useState(false);
      const receipt = react.useState(0);
      const control = receipt[0] && receipt[0][0] === api && receipt[0][1] === session ? receipt[0][2] : null;
      const boundary = running && !question && answer[0] && answer[0][0] === api &&
        answer[0][1] === session && answer[0];
      const predictionKey = Symbol.for('app.codeex.prediction');
      const channel = globalThis[predictionKey] || (globalThis[predictionKey] = react.createContext(null));
      const chat = react.useContext(channel);
      const predict = chat && chat[0] === api && chat[1] === session && chat[3];
      // Base 603 uses a single openProcessId for the native turn disclosures.
      // Derive visibility locally, even before the first activity poll returns.
      const folds = react.useMemo(function codeexTurnFolds() {
        const closed = new Map();
        const finals = new Map();
        const completed = codeexFinalRows(session, rows);
        let active = null;
        let activeTurn = null;
        let streaming = 0;
        let finishedOpen = false;
        rows.forEach(function codeexFindProcess(row) {
          if (row.kind !== 'turn-process' || !row.id) return;
          if (row.running) {
            active = row.id;
            activeTurn = row.turn;
            if (boundary && boundary[2] === activeTurn) streaming = boundary[3];
          }
          else if (row.status === 'closed') closed.set(row.turn, row.id);
        });
        rows.forEach(function codeexFindConclusion(row) {
          if (row.kind !== 'message' || !row.item) return;
          const item = row.item;
          const end = item.turnLifecycle;
          if (running && active && !question && item.turn === activeTurn) {
            if (item.role === 'assistant' && Reflect.get(item, 'codeexFinal') && item.text && !item.kind &&
                Number.isSafeInteger(item.seq) && (!end || end.state === 'running')) streaming = item.seq;
            if (item.role === 'user' && item.seq >= streaming) streaming = 0;
          }
          if (item.role === 'assistant' && !item.kind && Number.isSafeInteger(item.seq) &&
              completed.get(item.turn) === item.seq &&
              closed.has(item.turn)) {
            if (closed.get(item.turn) === open) finishedOpen = true;
            else finals.set(item.turn, item.seq);
          }
        });
        if (streaming && active !== open) finals.set(activeTurn, streaming);
        return [finals, active, finishedOpen, streaming];
      }, [session, rows, open, running, boundary, question]);
      // Close a previously opened strip once. A deliberate tap to inspect
      // progress during a long answer must survive subsequent tokens.
      react.useLayoutEffect(function codeexCloseOnAnswer() {
        if (folds[3] && folds[1] && folds[1] === open) setOpen(null);
      }, [api, session, folds[1], folds[3]]);
      // If the user opened the running strip, close only that strip on finish.
      const previous = react.useRef(null);
      react.useEffect(function codeexCloseFinished() {
        const prev = previous.current;
        previous.current = [api, session, folds[1]];
        if (folds[2] && prev && prev[0] === api && prev[1] === session && prev[2] === open) setOpen(null);
      }, [api, session, folds[1], folds[2], open, setOpen]);
      const first = messages[0] && messages[0].seq || 1;
      const firstId = messages[0] && messages[0].id;
      const lastMessage = codex ? messages[messages.length - 1] : codeexLastMessage(messages);
      const tail = lastMessage?.seq || 0;
      const lastId = lastMessage?.id;
      const chatKey = Symbol.for('app.codeex.currentChat');
      const checkKey = Symbol.for('app.codeex.resumeCheck');
      const stream = react.useMemo(function codeexChatStream() { return {}; }, [api, session]);
      // A snapshot can supply the answer without its live frame. In a Codex
      // turn each committed assistant row advances step once (including an
      // image). A partial page gives a lower bound, never a reason to rewind.
      react.useLayoutEffect(function codeexRetireInsertedDraft() {
        if (!codex) return;
        const last = messages[messages.length - 1];
        if (!visible || !running || !last || !Number.isSafeInteger(last.turn) ||
            !Number.isSafeInteger(last.seq) || last.turn < stream.turn) return;
        let prior = null;
        let count = 0;
        let seq = last.seq + 1;
        for (let offset = 0; offset < messages.length; offset += 1) {
          const row = messages[messages.length - (offset + 1)];
          if (row.turn !== last.turn) break;
          if (row.role === 'assistant' && !row.kind && row.seq > 0 && row.seq < seq) {
            if (!prior) prior = row;
            count += 1;
            seq = row.seq;
          }
        }
        if (!prior) return;
        if (stream.turn !== last.turn || count > stream.step) {
          stream.turn = last.turn;
          stream.step = count;
        }
        // The footer only checks the last row. An insertion used to uncover
        // an old draft as soon as that row changed from assistant to user.
        const draft = stream.draft;
        if (last.role !== 'user' || !draft || last.turn !== draft[0] || draft[3] >= last.seq) return;
        const store = draft[2];
        if (draft[1] > stream.step) {
          // Missing history: only retire a full copy. A prefix can belong
          // to the next reply. Never advance the step based on text alone.
          if (stream.seq === prior.seq || !prior.text) return;
          const text = store.streamDraftSnapshot(session).text.trim();
          if (!text || prior.text.trim() !== text) return;
        }
        stream.draft = null;
        store.clearStreamDrafts(session);
      }, [visible, running, stream, session, messages]);
      react.useLayoutEffect(function codeexRegisterChat() {
        if (!visible || !api) return;
        const entry = [api, session, tail, running, function codeexAnswerStart(turn, seq) {
          if (turn && (!running || question || seq < tail)) return;
          if (!turn || !seq) {
            if (answer[0]) answer[1](false);
          } else if (!boundary || boundary[2] !== turn || boundary[3] !== seq) {
            answer[1]([api, session, turn, seq]);
          }
        }, control, stream];
        if (answer[0] && !boundary) answer[1](false);
        globalThis[chatKey] = entry;
        return function codeexUnregisterChat() {
          if (globalThis[chatKey] === entry) globalThis[chatKey] = null;
        };
      }, [visible, api, session, tail, running, boundary, question, control, stream]);
      react.useLayoutEffect(function codeexResetPrediction() {
        if (session && predict) predict(null);
      }, [api, session, tail, lastId, running, visible, predict]);
      const data = react.useState(null);
      const cached = react.useRef(null);
      const focus = react.useState(ui.AppState.currentState !== 'background');
      react.useEffect(function codeexActivityFocus() {
        if (!session) return;
        const sub = ui.AppState.addEventListener('change', function codeexFocusChange(state) {
          focus[1](state === 'active');
        });
        return function codeexRemoveFocus() { sub.remove(); };
      }, [session]);
      react.useEffect(function codeexActivityWatch() {
        if (!api || !visible || !focus[0] || !messages.length) return;
        if (!codex) {
          const check = globalThis[checkKey];
          const last = lastMessage;
          if (!check && (!running || question || !tail || last.role !== 'assistant' || last.kind || !last.text)) return;
          const controller = new AbortController();
          // Most streams deliver turn/end with the answer. Only check the
          // head if it is late, or when verifying an existing connection.
          const timer = setTimeout(async () => {
            try {
              const url = '/api/mobile/v1/session/head?resume=1&sessionId=' + encodeURIComponent(session);
              const result = await api.request(api.base(url), {method:'GET', priority:'sync',
                headers:api.headers(false), signal:controller.signal});
              const head = await api.unwrap(result);
              const current = globalThis[chatKey];
              if (controller.signal.aborted || current?.[6] !== stream || current[2] !== tail) return;
              const known = head?.known && typeof head.running === 'boolean';
              if (check) {
                check(!!known && !question && !head.pending && head.seq === tail &&
                  head.turn === last?.turn &&
                  head.running === !!running, api, session);
              } else if (known && !head.pending && !head.running && head.seq >= tail &&
                  head.turn === last.turn && stream.resync) {
                await stream.resync();
              }
            } catch {
              if (!controller.signal.aborted && check) check(false, api, session);
            }
          }, check ? 0 : 180);
          return () => { clearTimeout(timer); controller.abort(); };
        }
        const controller = new AbortController();
        const signal = controller.signal;
        let timer, repair;
        let version = 0;
        let live = '';
        let attempts = 0;
        let waiting = false;
        let checks = 0;
        const saved = cached.current;
        // Only a fully received page range can be a new checkpoint. Sequence
        // numbers can be reused after rollback, so match both message IDs.
        const same = saved && saved.api === api && saved.session === session;
        let prepend = 0;
        if (same && first < saved.first && saved.firstId) {
          prepend = messages.findIndex(item => item.seq === saved.first && item.id === saved.firstId);
        }
        const anchor = same && prepend >= 0 && messages[prepend + saved.length - 1];
        const reuse = anchor && (prepend || (saved.first === first && saved.firstId === firstId)) &&
          saved.lastId && anchor.id === saved.lastId && anchor.seq === saved.tail &&
          tail >= saved.tail;
        let prefix = reuse && prepend > 0 ? saved.first : 0;
        let latest = reuse ? saved.cursor : first;
        let entries = reuse ? saved.entries : new Map();
        let next, cursor, readingPrefix;
        function codeexReadActivity(before) {
          if (signal.aborted) return;
          if (!before) readingPrefix = false;
          const start = readingPrefix ? first : latest;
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
              '&control=1' +
              (check || (!before && !running && !version) ? '&resume=1' : '') +
              (predict && !running && !before ? '&prediction=1' : '') +
              '&from=' + start + '&before=' + before + '&since=' + version;
            return api.request(api.base(q), req);
          }).then(function codeexUnwrapActivity(res) {
            return api.unwrap(res);
          }).then(function codeexReceiveActivity(body) {
            if (signal.aborted || !body || !Array.isArray(body.items)) return;
            const items = body.items;
            if (!before) {
              if (latest > first && ((body.seq && body.seq < latest) ||
                  (saved && saved.version > body.version && !version))) {
                latest = first;
                prefix = 0;
                entries = new Map();
                return codeexReadActivity(0);
              }
              const current = globalThis[chatKey];
              if (body.control && body.control.version === 1 && current && current[0] === api && current[1] === session) {
                const prior = current[5];
                if (!prior || Reflect.get(prior, 'turnId') !== Reflect.get(body.control, 'turnId') ||
                    prior.delivery !== body.control.delivery || prior.queued !== body.control.queued) {
                  receipt[1]([api, session, body.control, body.seq]);
                }
              }
              if (check && current && current[0] === api && current[1] === session) {
                check(!body.pending && body.lastSeq === current[2] && !!body.running === !!current[3], api, session);
              }
              // A status receipt is not a history receipt. Give the ordinary
              // stream one render to catch up, then use the existing resync
              // gate instead of waiting for the stall detector.
              if (!check && !repair && stream.resync && current && current[6] === stream &&
                  Number.isSafeInteger(tail) && tail > 0 &&
                  body.running === false && (running || body.lastSeq > tail)) {
                repair = setTimeout(function codeexCatchUpFinal() {
                  repair = null;
                  const view = globalThis[chatKey];
                  if (signal.aborted || !view || view[6] !== stream || view[2] !== tail ||
                      !stream.resync || ui.AppState.currentState !== 'active' ||
                      (stream.at && Date.now() - stream.at < 3000)) return;
                  stream.at = Date.now();
                  Promise.resolve(stream.resync()).catch(function codeexRetryOnNextPoll() {});
                }, 180);
              }
              const suggestion = !body.running && !running && body.composer;
              waiting = suggestion && suggestion.pending && checks < 14;
              if (predict && !running && !waiting) {
                const match = suggestion && suggestion.seq === tail && typeof suggestion.text === 'string' &&
                  suggestion.text && (typeof lastId !== 'string' || !lastId.startsWith('codex-') || lastId === suggestion.id);
                predict(match ? [api, session, suggestion.text] : null);
              }
              if (body.running && body.live) heartbeats.set(api, [session, Date.now()]);
              const final = body.running && Reflect.get(body, 'finalAnswer');
              if (final && current && current[0] === api && current[1] === session && current[4] &&
                  Number.isSafeInteger(final.turn) && Number.isSafeInteger(final.seq)) {
                current[4](final.turn, final.seq);
              }
              if (version === body.version && body.live === live && running && body.running) {
                timer = setTimeout(codeexNextActivity, 700);
                return;
              }
              version = body.version;
              live = body.live;
              // Repeat the boundary group, which may still change. Never
              // advance past a message the local stream has not received.
              next = new Map(entries);
              next.delete(start);
              cursor = Math.max(first, Math.min(tail || first, body.seq || tail || first));
            }
            items.forEach(function codeexSetEntry(item) {
              if (item && Number.isSafeInteger(item.seq) && typeof item.text === 'string' && typeof item.live === 'string') {
                if (item.seq >= start && (!tail || item.seq <= tail)) next.set(item.seq, item);
              }
            });
            const more = body.hasMore && items.length && items[0].seq;
            if (more && (!before || more < before)) return codeexReadActivity(more);
            if (prefix && !readingPrefix) {
              readingPrefix = true;
              return codeexReadActivity(prefix);
            }
            attempts = 0;
            prefix = 0;
            entries = next;
            latest = cursor;
            data[1]([api, session, entries]);
            cached.current = { api, session, first, firstId, tail, lastId, length: messages.length, cursor, version, entries };
            if (running || body.running || (body.control && body.control.queued && !body.control.delivery)) {
              timer = setTimeout(codeexNextActivity, 700);
            }
            else if (waiting) {
              checks += 1;
              timer = setTimeout(codeexNextActivity, checks < 4 ? 950 : 2200);
            }
          }).catch(function codeexActivityOffline() {
            if (signal.aborted) return;
            if (check) check(false, api, session);
            version = 0; // Retry an interrupted page range from its original boundary.
            attempts += 1;
            if (running || attempts < 3) timer = setTimeout(codeexNextActivity, 3000);
          });
        }
        function codeexNextActivity() { codeexReadActivity(0); }
        codeexNextActivity();
        return function codeexStopActivity() {
          clearTimeout(timer);
          clearTimeout(repair);
          controller.abort();
        };
      }, [session, api, visible, focus[0], running, first, firstId, tail, lastId, predict, stream, !!question]);
      const state = data[0];
      const provider = {};
      const entries = state && state[0] === api && state[1] === session ? state[2] : null;
      let note = '';
      if (control) {
        if (control.delivery === 'steered' && running) note = '电脑已接收，等待 Codex 处理';
        else if (control.delivery === 'recorded' && running) note = '已插入当前对话';
        else if (control.delivery === 'paused') note = '上一轮已中断，排队消息已暂停';
        else if (control.delivery === 'uncertain') note = '排队消息待核对，请检查电脑上的对话';
        else if (control.queued) note = '电脑已接收，' + control.queued + ' 条消息排队中';
      }
      provider.value = [session, entries, args[7], running, folds[0], note, control && receipt[0][3]];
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
  if (!shared || !item.seq || !original.sessionId) return child;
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

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexPinStop,
  codeexControlRequest,
  codeexAnswerFrame,
  codeexTurnEnded,
  codeexCompletedRows,
  codeexActivityScope,
  codeexAfterMessage,
  codeexProgressTime,
  codeexRunningSwitch
};
