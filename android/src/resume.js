// Only the visible chat can keep its message stream. App visibility,
// read receipts, the device list and the native task monitor stay on the
// original lifecycle, including while the chat is checking its cursor.
function codeexChatLifecycle(app, props, callbacks) {
  const leave = callbacks[0];
  const resume = callbacks[1];
  const chatKey = Symbol.for('app.codeex.currentChat');
  const checkKey = Symbol.for('app.codeex.resumeCheck');
  let check, target, result, event, timer;
  // Bind the native history reader to this mounted chat. The activity poll
  // can see completion before the stream delivers the final message.
  let bound;
  function codeexRecoverHistory() {
    if (!props.mountedRef.current || props.lifecycleRef.current !== props.lifecycle ||
        props.isStopped() || check || props.resyncGate.inFlight.current) return;
    return props.resync(false, props.lifecycle);
  }
  function codeexBindHistory() {
    const chat = globalThis[chatKey];
    if (bound || !chat || !chat[6] || chat[1] !== props.sessionId || !props.resync) return;
    bound = chat[6];
    bound.resync = codeexRecoverHistory;
  }
  codeexBindHistory();
  function codeexCancelCheck() {
    clearTimeout(timer);
    if (check && globalThis[checkKey] === check) globalThis[checkKey] = null;
    check = target = event = null;
    result = undefined;
  }
  function codeexSameStream() {
    const current = globalThis[chatKey];
    return props.streamConnectedRef.current && current &&
      current[0] === target[0] && current[1] === target[1];
  }
  function codeexFinishCheck() {
    const info = event;
    const healthy = result && !info.manual && codeexSameStream();
    codeexCancelCheck();
    if (healthy) return;
    leave();
    resume(info);
  }
  const offLeave = app.onAppLeave(function codeexChatLeave() {
    codeexCancelCheck();
    const chat = globalThis[chatKey];
    if (!chat || !chat[2] || chat[1] !== props.sessionId || !props.streamConnectedRef.current ||
        typeof chat[1] !== 'string' || (!chat[1].startsWith('codex-') && !chat[6])) return leave();

    // The activity request can finish before the native network check.
    // Accept either order, once per background trip.
    target = chat;
    check = function codeexCheckStream(ok, api, session) {
      if (check !== codeexCheckStream || result !== undefined || api !== chat[0] || session !== chat[1]) return;
      result = ok;
      if (event) codeexFinishCheck();
    };
    globalThis[checkKey] = check;
  });
  const offResume = app.onAppResume(function codeexChatResume(info) {
    codeexBindHistory();
    if (!check) return resume(info);
    if (event) return;
    event = info;
    if (result !== undefined || info.manual || !codeexSameStream()) return codeexFinishCheck();
    const token = check;
    timer = setTimeout(function codeexResumeTimeout() {
      if (token === check) codeexFinishCheck();
    }, target[3] ? 850 : 3500);
  });
  return [function codeexRemoveChatLeave() {
    codeexCancelCheck();
    if (bound && bound.resync === codeexRecoverHistory) bound.resync = null;
    offLeave();
  }, offResume];
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexChatLifecycle
};
