// Metro 1757 · streamTiming
module.exports = function(H) {
  // F1758
  function make1758(env) {
    return H.capture(function module1757(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.STREAM_CONNECT_TIMEOUT_MS = void 0;
      exports.STREAM_HEARTBEAT_MS = void 0;
      exports.STREAM_SILENT_MS = void 0;
      exports.STREAM_STABLE_MS = void 0;
      exports.STREAM_WATCHDOG_TICK_MS = void 0;
      exports.connectTimeoutMs = make12137(scope);
      exports.shouldAbortConnect = make12141(scope);
      exports.shouldRestartSilentStream = make12142(scope);
      exports.silentMs = make12138(scope);
      exports.stableMs = make12139(scope);
      exports.watchdogTickMs = make12140(scope);
      exports.STREAM_HEARTBEAT_MS = 15000;
      scope[0] = 15000;
      exports.STREAM_SILENT_MS = 35000;
      scope[1] = 35000;
      exports.STREAM_CONNECT_TIMEOUT_MS = 10000;
      scope[2] = 10000;
      exports.STREAM_WATCHDOG_TICK_MS = 5000;
      scope[3] = 5000;
      exports.STREAM_STABLE_MS = 10000;
      scope[4] = 10000;
      scope[5] = 3000;
      scope[6] = 15000;
      scope[7] = 5000;
      scope[8] = 30000;
      scope[9] = 2000;
      scope[10] = 60000;
      return void 0;
    }, env);
  }

  // F12137 · connectTimeoutMs
  function make12137(env) {
    return H.capture(function connectTimeoutMs(rttMs) {
      if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs <= 0) return env[2];
      return Math.min(Math.max(rttMs * 8, env[5]), env[6]);
    }, env);
  }

  // F12138 · silentMs
  function make12138(env) {
    return H.capture(function silentMs(rttMs) {
      const heartbeatMs = env[0], minimum = env[1], maximum = env[10];
      if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs <= 0) return minimum;
      return Math.min(Math.max(heartbeatMs * 2 + rttMs, minimum), maximum);
    }, env);
  }

  // F12139 · stableMs
  function make12139(env) {
    return H.capture(function stableMs(rttMs) {
      if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs <= 0) return env[4];
      return Math.min(Math.max(rttMs * 6, env[7]), env[8]);
    }, env);
  }

  // F12140 · watchdogTickMs
  function make12140(env) {
    return H.capture(function watchdogTickMs(rttMs) {
      const measured = typeof rttMs === 'number' && Number.isFinite(rttMs) && rttMs > 0;
      const tick = measured ? Math.min(Math.max(rttMs / 2, env[9]), env[3]) : env[3];
      const silent = measured ? Math.min(Math.max(env[0] * 2 + rttMs, env[1]), env[10]) : env[1];
      const connect = measured ? Math.min(Math.max(rttMs * 8, env[5]), env[6]) : env[2];
      return Math.min(tick, silent / 4, connect / 2);
    }, env);
  }

  // F12141 · shouldAbortConnect
  function make12141(env) {
    return H.capture(function shouldAbortConnect(connected, startedAt, now, timeoutMs = env[2]) {
      if (connected || !Number.isFinite(startedAt) || startedAt <= 0) return false;
      return now - startedAt >= timeoutMs;
    }, env);
  }

  // F12142 · shouldRestartSilentStream
  function make12142(env) {
    return H.capture(function shouldRestartSilentStream(lastFrameAt, now, timeoutMs = env[1]) {
      if (!Number.isFinite(lastFrameAt) || lastFrameAt <= 0) return false;
      return now - lastFrameAt > timeoutMs;
    }, env);
  }

  return make1758(void 0);
};
