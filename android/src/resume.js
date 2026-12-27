// Keep healthy Codex streams for as long as the process survives. Native
// AppState listeners (questions, input, downloads, etc.) still receive the
// real background event immediately. Only a failed check replays the gap.
function codeexResumeListener(original, appState) {
  const chatKey = Symbol.for('app.codeex.currentChat');
  const deviceKey = Symbol.for('app.codeex.currentDevice');
  const checkKey = Symbol.for('app.codeex.resumeCheck');
  let left = 0;
  let timer;
  let target;
  let probe;
  let active = !appState.currentState || appState.currentState === 'active';
  function codeexCancelResumeCheck() {
    clearTimeout(timer);
    globalThis[checkKey] = null;
    if (probe) probe.abort();
    probe = null;
  }
  function codeexSuspendStreams() {
    if (!left) return;
    original('background', left);
    left = 0;
  }
  function codeexResumeState(state) {
    const foreground = state === 'active';
    if (active === foreground) return;
    active = foreground;
    codeexCancelResumeCheck();
    if (!foreground) {
      target = globalThis[chatKey] || globalThis[deviceKey];
      if (!target || !target[0]) return original(state);
      left = Date.now();
      return;
    }
    const current = globalThis[chatKey] || globalThis[deviceKey];
    if (!left || !current || current[0] !== target[0] || current[1] !== target[1]) {
      codeexSuspendStreams();
      return original(state);
    }
    const at = left;
    left = 0;
    const api = current[0];
    const session = current[1];
    function codeexChecked(ok) {
      if (globalThis[checkKey] !== codeexChecked || !active) return;
      codeexCancelResumeCheck();
      if (!ok) {
        original('background', at);
        original('active');
      }
    }
    globalThis[checkKey] = codeexChecked;
    timer = setTimeout(function codeexCheckTimeout() { codeexChecked(false); }, 3500);
    // The visible chat already makes an authenticated foreground request.
    // Its cursor and running state double as the liveness probe.
    if (session && current[2]) return;
    const request = {};
    probe = new AbortController();
    request.signal = probe.signal;
    request.method = 'GET';
    Promise.resolve().then(function codeexCheckDevice() {
      request.headers = api.headers(false);
      return api.request(api.base('/api/mobile/v1/status'), request);
    }).then(function codeexCheckReply(reply) {
      return api.unwrap(reply);
    }).then(function codeexCheckOnline(body) {
      codeexChecked(body && body.ok !== false);
    }, function codeexCheckOffline() { codeexChecked(false); });
  }
  return codeexResumeState;
}

// The home screen has no message observer. Follow only the selected device.
function codeexResumeHost(react, layout, fallback) {
  const slot = Symbol.for('app.codeex.resumeHost');
  if (!globalThis[slot]) {
    globalThis[slot] = function codeexDeviceObserver(props) {
      const key = Symbol.for('app.codeex.currentDevice');
      const api = props.api;
      react.useLayoutEffect(function codeexActiveDevice() {
        if (!api) return;
        const entry = [api];
        globalThis[key] = entry;
        return function codeexForgetDevice() {
          if (globalThis[key] === entry) globalThis[key] = null;
        };
      }, [api]);
      return null;
    };
  }
  const id = layout.activeDeviceId || fallback;
  const map = layout.deviceApis;
  const api = id && map && map.get(id);
  const name = api && api.session && (api.session.deviceName || api.session.name);
  const props = {};
  props.api = typeof name === 'string' && name.startsWith('Codex · ') ? api : null;
  return react.createElement(globalThis[slot], props);
}
