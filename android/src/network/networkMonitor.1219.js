// Metro 1219 · networkMonitor
module.exports = function(H) {
  // F1220
  function make1220(env) {
    return H.capture(function module1219(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = H.scope(env);
      r8 = metroRequire;
      r3[0] = r8;
      r7 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r4 = make9311(r3);
      r3[13] = r4;
      r4 = make9312(r3);
      r3[14] = r4;
      r6 = make9313(r3);
      r3[15] = r6;
      r4 = make9320(r3);
      r3[16] = r4;
      r4 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r7, r10, r9]);
      r9 = make9317(r3);
      r7.currentNetworkAddress = r9;
      r9 = make9316(r3);
      r7.currentNetworkType = r9;
      r9 = make9315(r3);
      r7.isCellularNetwork = r9;
      r9 = make9318(r3);
      r7.isExpensiveNetwork = r9;
      r7.isNetworkOnline = r6;
      r6 = make9314(r3);
      r7.isRecentFlapRestore = r6;
      r6 = make9319(r3);
      r7.recheckNetwork = r6;
      r6 = make9321(r3);
      r7.subscribeNetworkChange = r6;
      r6 = r5[0];
      r1 = void 0;
      r7 = Reflect.apply(r8, r1, [r6]);
      r6 = r7.default;
      r5 = r5[1];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r3[2] = r5;
      r5 = make9310(r3);
      r7 = Reflect.apply(r5, r1, []);
      r3[3] = r7;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r7.configure;
        if (!(r6 == r2)) {
          r5 = {reachabilityShouldRun: null};
          r8 = make9322(r1);
          r5.reachabilityShouldRun = r8;
          r5 = Reflect.apply(r6, r7, [r5]);
        }
      }
      r4 = H.globalValue("Set");
      r5 = void 0;
      r16 = r5;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r5;
      r3[4] = r4;
      r3[5] = r2;
      r3[6] = r2;
      r3[7] = r2;
      r3[8] = r2;
      r0 = 0;
      r3[9] = r0;
      r4 = "";
      r3[10] = r4;
      r3[11] = r0;
      r3[12] = r2;
      return r1;
    }, env);
  }

  // F9310 · loadNetInfo
  function make9310(env) {
    return H.capture(function loadNetInfo() {
      try {
        const metroRequire = env[0];
        const imported = metroRequire(env[1][2]);
        const netInfo = imported?.default ?? imported;
        return netInfo && typeof netInfo.addEventListener === 'function' ? netInfo : null;
      } catch {
        return null;
      }
    }, env);
  }

  // F9311 · flush
  function make9311(env) {
    return H.capture(function flush() {
      env[7] = null;
      const pending = env[6];
      env[6] = null;
      if (pending === null) return;

      const previous = env[5];
      env[5] = pending;
      const metroRequire = env[0], deps = env[1];
      const { noteTransferEnv } = metroRequire(deps[3]);
      noteTransferEnv({ networkType: pending.type });
      const { networkAction } = metroRequire(deps[4]);
      const action = networkAction(previous, pending);
      if (action === 'none') return;
      const now = Date.now();
      if (action === 'lost') {
        env[9] = now;
        env[10] = previous !== null && previous.connected ? previous.signature : '';
        env[11] = 0;
      } else if (action === 'restored') {
        const { isSameNetworkFlap } = metroRequire(deps[4]);
        env[11] = isSameNetworkFlap(env[10], pending, env[9], now) ? now : 0;
        env[9] = 0;
        env[10] = '';
      }
      for (const listener of [...env[4]]) {
        try {
          listener(action, pending);
        } catch {
          // A failed listener does not interrupt the remaining subscriptions.
        }
      }
    }, env);
  }

  // F9312 · onChange
  function make9312(env) {
    return H.capture(function onChange(state) {
      if (env[3] === null) return;
      const details = state.details;
      const info = details && typeof details === 'object' ? details : {};
      function stringOrNull(value) {
        return typeof value === 'string' && value.length > 0 ? value : null;
      }
      env[12] = { ipAddress: stringOrNull(info.ipAddress), subnet: stringOrNull(info.subnet) };
      const metroRequire = env[0], networkModule = env[1][4];
      const { networkSnapshotOf } = metroRequire(networkModule);
      const snapshot = networkSnapshotOf(state);
      if (env[6] === null && env[5] !== null) {
        const { networkAction } = metroRequire(networkModule);
        if (networkAction(env[5], snapshot) === 'none') return;
      }
      env[6] = snapshot;
      if (env[7] !== null) clearTimeout(env[7]);
      env[7] = setTimeout(env[13], metroRequire(networkModule).NETWORK_SETTLE_MS);
    }, env);
  }

  // F9313 · isNetworkOnline
  function make9313(env) {
    return H.capture(function isNetworkOnline() {
      const snapshot = env[5];
      return snapshot === null || snapshot.connected;
    }, env);
  }

  // F9314 · isRecentFlapRestore
  function make9314(env) {
    return H.capture(function isRecentFlapRestore(now = Date.now()) {
      const restoredAt = env[11];
      if (restoredAt <= 0) return false;
      const elapsed = now - restoredAt;
      const metroRequire = env[0];
      return elapsed >= 0 && elapsed <= metroRequire(env[1][4]).NETWORK_FLAP_MS;
    }, env);
  }

  // F9315 · isCellularNetwork
  function make9315(env) {
    return H.capture(function isCellularNetwork() {
      return env[5]?.type === 'cellular';
    }, env);
  }

  // F9316 · currentNetworkType
  function make9316(env) {
    return H.capture(function currentNetworkType() {
      const snapshot = env[5];
      return snapshot === null ? null : snapshot.type;
    }, env);
  }

  // F9317 · currentNetworkAddress
  function make9317(env) {
    return H.capture(function currentNetworkAddress() {
      return env[12];
    }, env);
  }

  // F9318 · isExpensiveNetwork
  function make9318(env) {
    return H.capture(function isExpensiveNetwork() {
      return env[5]?.expensive === true;
    }, env);
  }

  // F9319 · recheckNetwork
  function make9319(env) {
    return H.capture(function recheckNetwork() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F9320 · _recheckNetwork
  function make9320(env) {
    return H.capture(function _recheckNetwork() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21950(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F9321 · subscribeNetworkChange
  function make9321(env) {
    return H.capture(function subscribeNetworkChange(listener) {
      const netInfo = env[3];
      if (netInfo === null) return () => {};
      const listeners = env[4];
      listeners.add(listener);
      if (env[8] === null) env[8] = netInfo.addEventListener(env[14]);
      return () => {
        if (!listeners.delete(listener) || listeners.size > 0) return;
        const unsubscribe = env[8];
        unsubscribe?.();
        env[8] = null;
        if (env[7] !== null) {
          clearTimeout(env[7]);
          env[7] = null;
        }
        env[6] = null;
      };
    }, env);
  }

  // F9322 · reachabilityShouldRun
  function make9322(env) {
    return H.capture(function reachabilityShouldRun() {
      return false;
    }, env);
  }

  // F21950
  function make21950(env) {
    return H.capture(function fn21950() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31396(scope));
    }, env);
  }

  // F21951
  function make21951(env) {
    return H.capture(function fn21951() {
      return void 0;
    }, env);
  }

  // F21952
  function make21952(env) {
    return H.capture(function fn21952() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r4 = r3[4];
      r6 = r4.delete;
      r5 = env;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r4, [r5]);
      if (!(r5)) {
        r2 = void 0;
        return r2;
      }
      r4 = r4.size;
      r0 = 0;
      if (!(r4 > r0)) {
        r4 = r3[8];
        r2 = null;
        if (!(r4 == r2)) {
          r1 = void 0;
          r4 = Reflect.apply(r4, r1, []);
        }
        r3[8] = r2;
        r4 = r3[7];
        if (!(r4 === r2)) {
          r4 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r4 = r3[7];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r3[7] = r2;
        }
        r3[6] = r2;
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F31396 · ?anon_0_
  function make31396(env) {
    return H.capture(function fn31396() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = null;
              r9 = env.p;
              r8 = true;
              if (r6 === r7) { block = 405; continue; }
            case 53:
              handler = 377;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 173; continue; }
              if (r5 === r6) { block = 167; continue; }
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 135; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r13 = r6[1];
              if (!r13) { block = 239; continue; }
              r13 = r1[2];
              r14 = r6[1];
              r14 = r14.isConnected;
              r14 = r14 === r8;
              r6[0] = r14;
              r13 = r13[14];
              r6 = r6[1];
              r6 = Reflect.apply(r13, r11, [r6]);
              block = 239; continue;
            case 135:
              handler = 377;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 158:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 167:
              handler = 377;
              r1[3] = r12;
              block = 243; continue;
            case 173:
              handler = 377;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 349; continue; }
              r1[2] = r9;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r11;
              r6[1] = r11;
              r13 = r9[3];
              if (r13 === r10) { block = 334; continue; }
              r6[0] = r10;
              r1[3] = r5;
              r6 = r13.refresh;
              if (typeof r6 === "function") { block = 297; continue; }
            case 239:
              handler = 377;
              r1[3] = r12;
            case 243:
              handler = 377;
              r6 = r1[1];
              r14 = r6[0];
              r1[0] = r14;
              if (!(r14 == r10)) { block = 278; continue; }
              r6 = r1[2];
              r6 = r6[15];
              r6 = Reflect.apply(r6, r11, []);
              r1[0] = r6;
              r14 = r6;
            case 278:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 297:
              handler = 377;
              r6 = r13.refresh;
              r13 = Reflect.apply(r6, r13, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 334:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 349:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 368:
              handler = 377;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 377:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 396; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 396:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 405:
              handler = -1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1220(void 0);
};
