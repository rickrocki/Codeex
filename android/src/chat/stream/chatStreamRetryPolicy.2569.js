// Metro 2569 · chatStreamRetryPolicy
module.exports = function(H) {
  // F2570
  function make2570(env) {
    return H.capture(function module2569(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CAPACITY_RETRY_FLOOR_MS = void 0;
      exports.RECONNECT_CAP_MAX_MS = void 0;
      exports.RECONNECT_CAP_MIN_MS = void 0;
      exports.RECONNECT_FLOOR_MIN_MS = void 0;
      exports.RECONNECT_JITTER = void 0;
      exports.RECONNECT_MAX_DOUBLINGS = void 0;
      exports.RECONNECT_RTT_MAX_MS = void 0;
      exports.RECONNECT_RTT_MIN_MS = void 0;
      exports.RECONNECT_RTT_UNKNOWN_MS = void 0;
      exports.STREAM_RECONNECT_CONFIRMATIONS = void 0;
      exports.countStreamFailure = make17482(scope);
      exports.parkedStreamState = make17480(void 0);
      exports.reconnectDelayMs = make17483(scope);
      exports.shouldReportReconnect = make17479(scope);
      exports.shouldResetBackoff = make17481(scope);
      exports.STREAM_RECONNECT_CONFIRMATIONS = 2;
      scope[2] = 2;
      exports.RECONNECT_RTT_MIN_MS = 2;
      scope[3] = 2;
      exports.RECONNECT_RTT_MAX_MS = 3000;
      scope[4] = 3000;
      exports.RECONNECT_RTT_UNKNOWN_MS = 400;
      scope[5] = 400;
      exports.RECONNECT_FLOOR_MIN_MS = 150;
      scope[6] = 150;
      exports.RECONNECT_CAP_MIN_MS = 15000;
      scope[7] = 15000;
      exports.RECONNECT_CAP_MAX_MS = 120000;
      scope[8] = 120000;
      const get_5 = 0.5;
      exports.RECONNECT_JITTER = get_5;
      scope[9] = get_5;
      exports.RECONNECT_MAX_DOUBLINGS = 16;
      scope[10] = 16;
      exports.CAPACITY_RETRY_FLOOR_MS = 20000;
      scope[11] = 20000;
      return void 0;
    }, env);
  }

  // F17479 · shouldReportReconnect
  function make17479(env) {
    return H.capture(function shouldReportReconnect(failures) {
      return failures >= env[2];
    }, env);
  }

  // F17480 · parkedStreamState
  function make17480(env) {
    return H.capture(function parkedStreamState(reason) {
      return reason === 'device' ? 'offline' : 'no-network';
    }, env);
  }

  // F17481 · shouldResetBackoff
  function make17481(env) {
    return H.capture(function shouldResetBackoff(openedAt, now, stableMs = (0, env[0])(env[1][0]).STREAM_STABLE_MS) {
      return Number.isFinite(openedAt) && openedAt > 0 && now - openedAt >= stableMs;
    }, env);
  }

  // F17482 · countStreamFailure
  function make17482(env) {
    return H.capture(function countStreamFailure(state) {
      const previous = Number.isFinite(state.count) ? Math.max(0, Math.floor(state.count)) : 0;
      const { openedAt, now } = state;
      const metroRequire = env[0];
      const stableMs = metroRequire(env[1][0]).STREAM_STABLE_MS;
      const stable = Number.isFinite(openedAt) && openedAt > 0 && now - openedAt >= stableMs;
      return stable ? 1 : previous + 1;
    }, env);
  }

  // F17483 · reconnectDelayMs
  function make17483(env) {
    return H.capture(function reconnectDelayMs(state) {
      const rtt = Number.isFinite(state.rttMs) && state.rttMs > 0 ? state.rttMs : env[5];
      const boundedRtt = Math.min(env[4], Math.max(env[3], rtt));
      const last = Number.isFinite(state.lastAttemptMs) && state.lastAttemptMs > 0
        ? state.lastAttemptMs : 0;
      const duration = Math.max(boundedRtt, last);
      const floor = Math.max(env[6], 2 * duration);
      const cap = Math.min(env[8], Math.max(env[7], 64 * duration));
      const attempt = state.attempt;
      const doublings = Number.isFinite(attempt)
        ? Math.min(Math.max(Math.floor(attempt), 0), env[10]) : 0;
      const delay = Math.min(cap, floor * 2 ** doublings);
      const jitter = env[9];
      const randomized = delay * (1 - jitter + Math.random() * jitter * 2);
      if (!state.foreground || state.capacityLimited) {
        return Math.max(randomized, state.capacityLimited ? env[11] : 0);
      }
      // A long-lived stream can fail after minutes of healthy traffic. Its
      // lifetime is not the latency of establishing another connection.
      const ceiling = [1000, 2000, 4000, 8000][doublings] || 15000;
      return Math.min(randomized, ceiling * (0.8 + Math.random() * 0.2));
    }, env);
  }

  return make2570(void 0);
};
