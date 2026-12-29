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

  // F27879 · schedule
  function make27879(env) {
    return H.capture(function schedule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r9 = env;
      r4 = r9[2];
      if (r4) {
        r10 = r9[1];
        if (!(r10)) {
          r4 = r9[3];
          if (!(r4)) {
            r11 = r9[0];
            r10 = r11.isActive;
            r10 = Reflect.apply(r10, r11, []);
            if (r10) {
              r12 = r11.isDeviceOffline;
              r6 = null;
              r5 = r12 == r6;
              r4 = void 0;
              r10 = void 0;
              if (!(r5)) {
                r10 = Reflect.apply(r12, r11, []);
              }
              if (!(r10)) {
                r12 = r11.shouldPause;
                r5 = r12 == r6;
                r10 = void 0;
                if (!(r5)) {
                  r10 = Reflect.apply(r12, r11, []);
                }
                r5 = true;
                if (!(r10 === r5)) {
                  r0 = r9[4];
                  r1 = 0;
                  r3 = r0 > r1;
                  if (!(!(r1 < r0))) {
                    r10 = r9[5];
                    r3 = r10 > r1;
                  }
                  if (r3) {
                    r13 = globalThis;
                    r12 = H.globalValue("Date");
                    r10 = r12.now;
                    r12 = Reflect.apply(r10, r12, []);
                    r10 = r9[5];
                    r12 = r12 - r10;
                    r10 = r11.rtt;
                    r7 = r10 == r6;
                    r15 = void 0;
                    if (!(r7)) {
                      r15 = Reflect.apply(r10, r11, []);
                    }
                    if (!(!(r15 == r6))) {
                      r15 = null;
                    }
                    r10 = typeof r15 === "number";
                    if (!(!(typeof r15 === "number"))) {
                      r16 = H.globalValue("Number");
                      r14 = r16.isFinite;
                      r10 = Reflect.apply(r14, r16, [r15]);
                    }
                    if (r10) {
                      r10 = r15 > r1;
                    }
                    r16 = env.p;
                    if (!(r10)) {
                      r10 = r16[8];
                    } else {
                      r14 = H.globalValue("Math");
                      r13 = r14.max;
                      r7 = r16[8];
                      r0 = 120;
                      r0 = r15 * r0;
                      r10 = Reflect.apply(r13, r14, [r7, r0]);
                    }
                    r3 = r12 >= r10;
                  }
                  if (r3) {
                    r7 = r9[6];
                    if (!(r7 === r5)) {
                      r9[6] = r5;
                      r10 = r11.onPauseChange;
                      if (!(r10 == r6)) {
                        r10 = Reflect.apply(r10, r11, [r5]);
                      }
                    }
                  }
                  r12 = env.p;
                  if (!(r3)) {
                    r0 = r9[4];
                    r10 = r11.isConnected;
                    r10 = Reflect.apply(r10, r11, []);
                    r14 = r11.rtt;
                    r3 = r14 == r6;
                    r13 = void 0;
                    if (!(r3)) {
                      r13 = Reflect.apply(r14, r11, []);
                    }
                    if (!(!(r13 == r6))) {
                      r13 = null;
                    }
                    r14 = r12[10];
                    r16 = Reflect.apply(r14, r4, [r13, r10]);
                    r18 = r13;
                    r13 = r16;
                    if (!(r10)) {
                      r3 = r12[6];
                      r13 = r16;
                      if (!(r0 < r3)) {
                        r17 = globalThis;
                        r15 = H.globalValue("Math");
                        r14 = r15.min;
                        r10 = typeof r18 === "number";
                        if (!(!(typeof r18 === "number"))) {
                          r20 = H.globalValue("Number");
                          r19 = r20.isFinite;
                          r10 = Reflect.apply(r19, r20, [r18]);
                        }
                        if (r10) {
                          r10 = r18 > r1;
                        }
                        if (!(r10)) {
                          r10 = r12[7];
                        } else {
                          r2 = 240;
                          r2 = r18 * r2;
                          r8 = r12[8];
                          r7 = r12[7];
                          r19 = H.globalValue("Math");
                          r18 = r19.min;
                          r20 = H.globalValue("Math");
                          r17 = r20.max;
                          r17 = Reflect.apply(r17, r20, [r8, r2]);
                          r10 = Reflect.apply(r18, r19, [r7, r17]);
                        }
                        r2 = r0 - r3;
                        r0 = 1;
                        r21 = r2 + r0;
                        r22 = 2;
                        r0 = r22 ** r21;
                        r0 = r16 * r0;
                        r13 = Reflect.apply(r14, r15, [r10, r0]);
                      }
                    }
                  } else {
                    r10 = r11.rtt;
                    r3 = r10 == r6;
                    r14 = void 0;
                    if (!(r3)) {
                      r14 = Reflect.apply(r10, r11, []);
                    }
                    if (!(!(r14 == r6))) {
                      r14 = null;
                    }
                    r10 = typeof r14 === "number";
                    if (!(!(typeof r14 === "number"))) {
                      r15 = globalThis;
                      r16 = H.globalValue("Number");
                      r15 = r16.isFinite;
                      r10 = Reflect.apply(r15, r16, [r14]);
                    }
                    if (r10) {
                      r10 = r14 > r1;
                    }
                    if (!(r10)) {
                      r10 = r12[7];
                    } else {
                      r1 = 240;
                      r1 = r14 * r1;
                      r7 = r12[8];
                      r3 = r12[7];
                      r12 = globalThis;
                      r15 = H.globalValue("Math");
                      r14 = r15.min;
                      r16 = H.globalValue("Math");
                      r12 = r16.max;
                      r12 = Reflect.apply(r12, r16, [r7, r1]);
                      r10 = Reflect.apply(r14, r15, [r3, r12]);
                    }
                    r13 = r10;
                  }
                  r10 = globalThis;
                  r12 = H.globalValue("setTimeout");
                  r10 = make34512(r9);
                  r10 = Reflect.apply(r12, r4, [r10, r13]);
                  r9[1] = r10;
                  return r4;
                }
                r3 = r9[6];
                if (!(r3 === r5)) {
                  r9[6] = r5;
                  r10 = r11.onPauseChange;
                  if (!(r10 == r6)) {
                    r10 = Reflect.apply(r10, r11, [r5]);
                  }
                }
                r10 = globalThis;
                r12 = H.globalValue("setTimeout");
                r10 = env.p;
                r5 = r10[9];
                r10 = make34511(r9);
                r10 = Reflect.apply(r12, r4, [r10, r5]);
                r9[1] = r10;
                return r4;
              }
              r3 = r9[6];
              r5 = true;
              if (!(r3 === r5)) {
                r9[6] = r5;
                r10 = r11.onPauseChange;
                if (!(r10 == r6)) {
                  r10 = Reflect.apply(r10, r11, [r5]);
                }
              }
              r10 = globalThis;
              r11 = H.globalValue("setTimeout");
              r10 = env.p;
              r5 = r10[9];
              r10 = make34510(r9);
              r10 = Reflect.apply(r11, r4, [r10, r5]);
              r9[1] = r10;
              r1 = 0;
              r9[4] = r1;
              r9[5] = r1;
              return r4;
            }
          }
        }
      }
      r4 = void 0;
      return r4;
    }, env);
  }

  // F27880 · start
  function make27880(env) {
    return H.capture(function start() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[2];
      if (!(r1)) {
        r1 = true;
        r3[2] = r1;
        r4 = r3[7];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, []);
        return r1;
      }
      r2 = r3[6];
      if (r2) {
        r0 = 0;
        r3[4] = r0;
        r3[5] = r0;
        r1 = false;
        if (!(r2 === r1)) {
          r3[6] = r1;
          r5 = r3[0];
          r4 = r5.onPauseChange;
          r2 = null;
          if (!(r4 == r2)) {
            r4 = Reflect.apply(r4, r5, [r1]);
          }
        }
        r4 = r3[1];
        if (r4) {
          r4 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r4 = r3[1];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
        }
        r1 = null;
        r3[1] = r1;
      }
      r3 = r3[7];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F27881 · stop
  function make27881(env) {
    return H.capture(function stop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = false;
      r1[2] = r0;
      r2 = r1[1];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = null;
      r1[1] = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27882 · reschedule
  function make27882(env) {
    return H.capture(function reschedule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[2];
      if (!(r1)) {
        r1 = void 0;
        return r1;
      }
      r0 = 0;
      r3[4] = r0;
      r3[5] = r0;
      r2 = r3[6];
      r1 = false;
      if (!(r2 === r1)) {
        r3[6] = r1;
        r5 = r3[0];
        r4 = r5.onPauseChange;
        r2 = null;
        if (!(r4 == r2)) {
          r4 = Reflect.apply(r4, r5, [r1]);
        }
      }
      r4 = r3[1];
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3[1];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r1 = null;
      r3[1] = r1;
      r3 = r3[7];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F34510
  function make34510(env) {
    return H.capture(function fn34510() {
      env[1] = null;
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F34511
  function make34511(env) {
    return H.capture(function fn34511() {
      env[1] = null;
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F34512
  function make34512(env) {
    return H.capture(function fn34512() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = null;
            r2[1] = r1;
            r0 = r2[2];
            if (!r0) { block = 33; continue; }
            r3 = r2[0];
            r4 = r3.isActive;
            r4 = Reflect.apply(r4, r3, []);
            if (r4) { block = 37; continue; }
          case 33:
            r0 = void 0;
            return r0;
          case 37:
            r5 = r3.isDeviceOffline;
            r0 = r5 == r1;
            r1 = void 0;
            r4 = void 0;
            if (r0) { block = 58; continue; }
            r4 = Reflect.apply(r5, r3, []);
          case 58:
            if (r4) { block = 148; continue; }
            r0 = true;
            r2[3] = r0;
            r4 = globalThis;
            r5 = H.globalValue("Promise");
            r4 = r5.resolve;
            r5 = Reflect.apply(r4, r5, []);
            r4 = r5.then;
            r3 = r3.poll;
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.then;
            r3 = make37646(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.catch;
            r3 = make37647(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.finally;
            r3 = make37648(r2);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
          case 148:
            r2 = r2[7];
            r0 = Reflect.apply(r2, r1, []);
            return r1;
        }
      }
    }, env);
  }

  // F37646
  function make37646(env) {
    return H.capture(function fn37646() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = 0;
      r3[4] = r0;
      r3[5] = r0;
      r2 = r3[6];
      r1 = false;
      if (!(r2 === r1)) {
        r3[6] = r1;
        r4 = r3[0];
        r3 = r4.onPauseChange;
        r2 = null;
        if (!(r3 == r2)) {
          r3 = Reflect.apply(r3, r4, [r1]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F37647
  function make37647(env) {
    return H.capture(function fn37647(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[4];
      r0 = 0;
      if (!(!(r1 === r0))) {
        r4 = globalThis;
        r5 = H.globalValue("Date");
        r4 = r5.now;
        r4 = Reflect.apply(r4, r5, []);
        r3[5] = r4;
      }
      r1 = r3[4];
      r0 = 1;
      r0 = r1 + r0;
      r3[4] = r0;
      r5 = r3[0];
      r4 = r5.onError;
      r2 = null;
      if (!(r4 == r2)) {
        r3 = arg1;
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F37648
  function make37648(env) {
    return H.capture(function fn37648() {
      env[3] = false;
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  return make2567(void 0);
};
