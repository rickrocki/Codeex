// Metro 2469 · useStaleRouteHint
module.exports = function(H) {
  // F2470
  function make2470(env) {
    return H.capture(function module2469(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17019(void 0);
      scope[4] = make17021(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStaleRouteHint = make17020(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17019 · primaryApi
  function make17019(env) {
    return H.capture(function primaryApi(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r6 = arg2;
      r2 = void 0;
      if (r6) {
        r4 = r5.get;
        r2 = Reflect.apply(r4, r5, [r6]);
      }
      if (!(r2)) {
        r4 = r5.size;
        r0 = 0;
        r1 = r4 > r0;
        r3 = void 0;
        if (r1) {
          r4 = r5.values;
          r8 = Reflect.apply(r4, r5, []);
          r4 = [];
          r9 = r4;
          r7 = 0;
          r0 = H.append(r9, r8, r7);
          r3 = r4[0];
        }
        return r3;
      }
      return r2;
    }, env);
  }

  // F17020 · useStaleRouteHint
  function make17020(env) {
    return H.capture(function useStaleRouteHint(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r19 = r4[0];
            r17 = r4[1];
            r0 = r17[1];
            r12 = void 0;
            r0 = Reflect.apply(r19, r12, [r0]);
            r1 = r0.c;
            r0 = 8;
            r7 = Reflect.apply(r1, r12, [r0]);
            r0 = r4[2];
            r2 = r0.useReducer;
            r1 = r4[4];
            r6 = 0;
            r3 = Reflect.apply(r2, r12, [r1, r6]);
            r2 = r3;
            r1 = H.begin(r2);
            r3 = r2;
            step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
            r3 = r1;
            r5 = r3 === r12;
            r3 = void 0;
            if (r5) { block = 107; continue; }
            step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
            r2 = r1;
            r2 = r2 === r12;
            r3 = void 0;
            r5 = r2;
            if (r2) { block = 107; continue; }
            r3 = r8;
            r5 = r2;
          case 107:
            r2 = H.scope(env);
            r2[0] = r3;
            if (r5) { block = 123; continue; }
            r5 = r1;
            H.close(r5, false);
          case 123:
            r5 = r7[0];
            if (!(r5 === r3)) { block = 137; continue; }
            r5 = r7[1];
            block = 156; continue;
          case 137:
            r2 = make27414(r2);
            r7[r6] = r3;
            r3 = 1;
            r7[r3] = r2;
            r5 = r2;
          case 156:
            r8 = r7[2];
            r3 = globalThis;
            r9 = H.globalValue("Symbol");
            r2 = r9.for;
            r6 = "react.memo_cache_sentinel";
            r2 = Reflect.apply(r2, r9, [r6]);
            if (r8 === r2) { block = 192; continue; }
            r2 = r7[2];
            block = 206; continue;
          case 192:
            r8 = [];
            r9 = 2;
            r7[r9] = r8;
            r2 = r8;
          case 206:
            r0 = r0.useEffect;
            r0 = Reflect.apply(r0, r12, [r5, r2]);
            r2 = r7[3];
            r5 = H.globalValue("Symbol");
            r0 = r5.for;
            r0 = Reflect.apply(r0, r5, [r6]);
            if (r2 === r0) { block = 247; continue; }
            r11 = r7[3];
            block = 276; continue;
          case 247:
            r0 = r17[2];
            r0 = Reflect.apply(r19, r12, [r0]);
            r0 = r0.resumeProgress;
            r0 = Reflect.apply(r0, r12, []);
            r2 = 3;
            r7[r2] = r0;
            r11 = r0;
          case 276:
            r9 = arg1;
            r8 = arg2;
            r0 = r7[4];
            if (!(r0 === r9)) { block = 311; continue; }
            r0 = r7[5];
            if (!(r0 === r8)) { block = 311; continue; }
            r2 = r7[6];
            r0 = r7[7];
            block = 574; continue;
          case 311:
            r10 = H.globalValue("Symbol");
            r6 = r10.for;
            r5 = "react.early_return_sentinel";
            r10 = Reflect.apply(r6, r10, [r5]);
            r4 = r4[3];
            r15 = Reflect.apply(r4, r12, [r9, r8]);
            r18 = null;
            r5 = false;
            r4 = void 0;
            if (r11 === r18) { block = 540; continue; }
            r13 = r11.phase;
            r11 = "stalled";
            r5 = false;
            r4 = void 0;
            if (!(r13 === r11)) { block = 540; continue; }
            r5 = false;
            r4 = void 0;
            if (!r15) { block = 540; continue; }
            r6 = r15.connectionRoutes;
            r14 = Reflect.apply(r6, r15, []);
            r6 = r17[3];
            r6 = Reflect.apply(r19, r12, [r6]);
            r6 = r6.isNetworkOnline;
            r20 = Reflect.apply(r6, r12, []);
            r6 = r17[4];
            r6 = Reflect.apply(r19, r12, [r6]);
            r11 = r6.staleRouteHintVisible;
            r6 = {stalled: true, networkOnline: null, onLocalNetwork: null, candidates: null, suspended: null};
            r6.networkOnline = r20;
            r13 = r17[5];
            r13 = Reflect.apply(r19, r12, [r13]);
            r16 = r13.mayStillBeLan;
            r13 = {connected: null, signature: "", type: null, expensive: false};
            r13.connected = r20;
            r17 = r17[3];
            r17 = Reflect.apply(r19, r12, [r17]);
            r17 = r17.currentNetworkType;
            r17 = Reflect.apply(r17, r12, []);
            if (!(r17 == r18)) { block = 500; continue; }
            r17 = "unknown";
          case 500:
            r13.type = r17;
            r13 = Reflect.apply(r16, r12, [r13]);
            r6.onLocalNetwork = r13;
            r6.candidates = r14;
            r13 = r15.suspendedAmong;
            r13 = Reflect.apply(r13, r15, [r14]);
            r6.suspended = r13;
            r4 = Reflect.apply(r11, r12, [r6]);
            r5 = r10;
          case 540:
            r6 = 4;
            r7[r6] = r9;
            r6 = 5;
            r7[r6] = r8;
            r6 = 6;
            r7[r6] = r4;
            r6 = 7;
            r7[r6] = r5;
            r0 = r5;
            r2 = r4;
          case 574:
            r5 = H.globalValue("Symbol");
            r4 = r5.for;
            r3 = "react.early_return_sentinel";
            r3 = Reflect.apply(r4, r5, [r3]);
            if (!(r0 === r3)) { block = 602; continue; }
            return r2;
          case 602:
            return r0;
            r0 = caught;
            H.close(r1, true);
            throw r0;
        }
      }
    }, env);
  }

  // F17021 · _temp
  function make17021(env) {
    return H.capture(function _temp(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F27414 · t0
  function make27414(env) {
    return H.capture(function t0() {
      const scope = H.scope(null);
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeResumeProgress = value4.subscribeResumeProgress;
      const value5 = env[0];
      const value6 = get_subscribeResumeProgress(value5);
      scope[0] = value6;
      const value7 = value2[3];
      const value8 = value(value7);
      const get_subscribeNetworkChange = value8.subscribeNetworkChange;
      const value9 = get_subscribeNetworkChange(value5);
      scope[1] = value9;
      return make34279(scope);
    }, env);
  }

  // F34279
  function make34279(env) {
    return H.capture(function fn34279() {
      const value = env[0];
      value();
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  return make2470(void 0);
};
