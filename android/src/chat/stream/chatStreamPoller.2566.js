// Metro 2566 · chatStreamPoller
module.exports = function(H) {
  // F2567
  function make2567(env) {
    return H.capture(function module2566(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_pollIntervalMs = make17470(scope);
      scope[10] = fn_pollIntervalMs;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OFFLINE_RECHECK_MS = void 0;
      exports.POLL_FAILURE_BACKOFF_AFTER = void 0;
      exports.POLL_FAILURE_MAX_MS = void 0;
      exports.STREAM_CONNECTED_FALLBACK_POLL_MS = void 0;
      exports.STREAM_DISCONNECTED_FALLBACK_POLL_MS = void 0;
      exports.createChatStreamPoller = make17474(scope);
      exports.pauseAfterMs = make17473(scope);
      exports.pollBackoffCapMs = make17471(scope);
      exports.pollBackoffMs = make17472(scope);
      exports.pollIntervalMs = fn_pollIntervalMs;
      exports.STREAM_CONNECTED_FALLBACK_POLL_MS = 15000;
      scope[0] = 15000;
      exports.STREAM_DISCONNECTED_FALLBACK_POLL_MS = 3000;
      scope[1] = 3000;
      scope[2] = 8000;
      scope[3] = 20000;
      scope[4] = 1500;
      scope[5] = 3000;
      exports.POLL_FAILURE_BACKOFF_AFTER = 2;
      scope[6] = 2;
      exports.POLL_FAILURE_MAX_MS = 60000;
      scope[7] = 60000;
      scope[8] = 30000;
      exports.OFFLINE_RECHECK_MS = 5000;
      scope[9] = 5000;
      return void 0;
    }, env);
  }

  // F17470 · pollIntervalMs
  function make17470(env) {
    return H.capture(function pollIntervalMs(rttMs, connected) {
      const measured = typeof rttMs === 'number' && Number.isFinite(rttMs) && rttMs > 0;
      if (connected) {
        return measured ? Math.min(env[3], Math.max(env[2], rttMs * 40)) : env[0];
      }
      return measured ? Math.min(env[5], Math.max(env[4], rttMs * 8)) : env[1];
    }, env);
  }

  // F17471 · pollBackoffCapMs
  function make17471(env) {
    return H.capture(function pollBackoffCapMs(rttMs) {
      const maxDelay = env[7], minDelay = env[8];
      if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs <= 0) return maxDelay;
      return Math.min(maxDelay, Math.max(minDelay, rttMs * 240));
    }, env);
  }

  // F17472 · pollBackoffMs
  function make17472(env) {
    return H.capture(function pollBackoffMs(failures, connected, rttMs) {
      const pollIntervalMs = env[10];
      const base = pollIntervalMs(rttMs, connected);
      const after = env[6];
      if (connected || failures < after) return base;
      const cap = typeof rttMs === 'number' && Number.isFinite(rttMs) && rttMs > 0
        ? Math.min(env[7], Math.max(env[8], rttMs * 240)) : env[7];
      return Math.min(cap, base * 2 ** (failures - after + 1));
    }, env);
  }

  // F17473 · pauseAfterMs
  function make17473(env) {
    return H.capture(function pauseAfterMs(rttMs) {
      const minimum = env[8];
      if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs <= 0) return minimum;
      return Math.max(minimum, rttMs * 120);
    }, env);
  }

  // F17474 · createChatStreamPoller
  function make17474(env) {
    return H.capture(function createChatStreamPoller(options) {
      // Captures of the original Metro module. The device and the fallback
      // poller can both report a pause, with distinct retry schedules.
      const pollIntervalMs = env[10];
      const backoffAfter = env[6], maximum = env[7], minimum = env[8], recheckMs = env[9];
      let timer = null, started = false, inFlight = false;
      let failures = 0, firstFailureAt = 0, paused = false;

      function setPaused(next) {
        if (next === paused) return;
        paused = next;
        options.onPauseChange?.(next);
      }

      function reset() {
        failures = 0;
        firstFailureAt = 0;
        setPaused(false);
      }

      function clearTimer() {
        if (timer) clearTimeout(timer);
        timer = null;
      }

      function pauseAfterMs(rttMs) {
        if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs <= 0) return minimum;
        return Math.max(minimum, rttMs * 120);
      }

      function pollBackoffCapMs(rttMs) {
        if (typeof rttMs !== 'number' || !Number.isFinite(rttMs) || rttMs <= 0) return maximum;
        return Math.min(maximum, Math.max(minimum, rttMs * 240));
      }

      function pollBackoffMs(count, connected, rttMs) {
        const delay = pollIntervalMs(rttMs, connected);
        if (connected || count < backoffAfter) return delay;
        return Math.min(pollBackoffCapMs(rttMs), delay * 2 ** (count - backoffAfter + 1));
      }

      function recheck() {
        timer = null;
        schedule();
      }

      function poll() {
        timer = null;
        if (!started || !options.isActive()) return;
        if (options.isDeviceOffline?.()) {
          schedule();
          return;
        }
        inFlight = true;
        Promise.resolve().then(options.poll)
          .then(reset)
          .catch(error => {
            if (failures === 0) firstFailureAt = Date.now();
            failures += 1;
            options.onError?.(error);
          })
          .finally(() => {
            inFlight = false;
            schedule();
          });
      }

      function schedule() {
        if (!started || timer || inFlight || !options.isActive()) return;
        if (options.isDeviceOffline?.()) {
          setPaused(true);
          timer = setTimeout(recheck, recheckMs);
          failures = 0;
          firstFailureAt = 0;
          return;
        }
        if (options.shouldPause?.() === true) {
          setPaused(true);
          timer = setTimeout(recheck, recheckMs);
          return;
        }
        const stalled = failures > 0 && firstFailureAt > 0 &&
          Date.now() - firstFailureAt >= pauseAfterMs(options.rtt?.() ?? null);
        if (stalled) setPaused(true);
        const delay = stalled
          ? pollBackoffCapMs(options.rtt?.() ?? null)
          : pollBackoffMs(failures, options.isConnected(), options.rtt?.() ?? null);
        timer = setTimeout(poll, delay);
      }

      return {
        start() {
          if (!started) {
            started = true;
          } else if (paused) {
            reset();
            clearTimer();
          }
          schedule();
        },
        stop() {
          started = false;
          clearTimer();
        },
        reschedule() {
          if (!started) return;
          reset();
          clearTimer();
          schedule();
        }
      };
    }, env);
  }

  return make2567(void 0);
};
