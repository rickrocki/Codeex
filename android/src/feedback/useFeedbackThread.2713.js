// Metro 2713 · useFeedbackThread
module.exports = function(H) {
  // F2714
  function make2714(env) {
    return H.capture(function module2713(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make18039(scope);
      scope[4] = make18042(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useFeedbackThread = make18040(scope);
      exports.useFeedbackThreads = make18038(scope);
      exports.useFeedbackUnread = make18041(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18038 · useFeedbackThreads
  function make18038(env) {
    return H.capture(function useFeedbackThreads() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[3];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make28601(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F18039 · _temp
  function make18039(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_feedbackSnapshot = value4.feedbackSnapshot;
      const value5 = get_feedbackSnapshot();
      return value5.threads;
    }, env);
  }

  // F18040 · useFeedbackThread
  function make18040(env) {
    return H.capture(function useFeedbackThread(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r4 = env;
      r9 = H.scope(env);
      r6 = arg1;
      r9[0] = r6;
      r7 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r7, r2, [r5]);
      r5 = r5.c;
      r0 = 5;
      r11 = Reflect.apply(r5, r2, [r0]);
      r5 = r11[0];
      if (!(!(r5 === r6))) {
        r7 = r11[1];
      } else {
        r5 = make28602(r9);
        r0 = 0;
        r11[r0] = r6;
        r0 = 1;
        r11[r0] = r5;
        r7 = r5;
      }
      r4 = r4[2];
      r5 = r4.useState;
      r5 = Reflect.apply(r5, r2, [r7]);
      r10 = r5;
      r7 = H.begin(r10);
      r5 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r5 = r7;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r9[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r11[2];
      if (!(!(r7 === r6))) {
        r8 = r11[3];
        r7 = r11[4];
      } else {
        r9 = make28603(r9);
        r10 = [];
        r10[0] = r6;
        r0 = 2;
        r11[r0] = r6;
        r0 = 3;
        r11[r0] = r9;
        r0 = 4;
        r11[r0] = r10;
        r7 = r10;
        r8 = r9;
      }
      r4 = r4.useEffect;
      r4 = Reflect.apply(r4, r2, [r8, r7]);
      r4 = null;
      if (r6) {
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F18041 · useFeedbackUnread
  function make18041(env) {
    return H.capture(function useFeedbackUnread() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[4];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make28604(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F18042 · _temp2
  function make18042(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_feedbackUnread = value4.feedbackUnread;
      return get_feedbackUnread();
    }, env);
  }

  // F28601 · t0
  function make28601(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeFeedback = value4.subscribeFeedback;
      const fn_sync = make34878(env);
      const value5 = get_subscribeFeedback(fn_sync);
      const value6 = env[0];
      const value7 = value2[2];
      const value8 = value(value7);
      const get_feedbackSnapshot = value8.feedbackSnapshot;
      const value9 = get_feedbackSnapshot();
      const get_threads = value9.threads;
      value6(get_threads);
      return value5;
    }, env);
  }

  // F28602 · t0
  function make28602(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_currentFeedbackThread = value4.currentFeedbackThread;
      const value5 = env[0];
      return get_currentFeedbackThread(value5);
    }, env);
  }

  // F28603 · t1
  function make28603(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeFeedback = value4.subscribeFeedback;
      const fn_sync = make34879(env);
      const value5 = get_subscribeFeedback(fn_sync);
      const value6 = env[1];
      const value7 = value2[2];
      const value8 = value(value7);
      const get_currentFeedbackThread = value8.currentFeedbackThread;
      const value9 = env[0];
      const value10 = get_currentFeedbackThread(value9);
      value6(value10);
      return value5;
    }, env);
  }

  // F28604 · t0
  function make28604(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeFeedback = value4.subscribeFeedback;
      const fn_sync = make34880(env);
      const value5 = get_subscribeFeedback(fn_sync);
      const value6 = env[0];
      const value7 = value2[3];
      const value8 = value(value7);
      const get_feedbackUnreadCount = value8.feedbackUnreadCount;
      const value9 = value2[2];
      const value10 = value(value9);
      const get_feedbackSnapshot = value10.feedbackSnapshot;
      const value11 = get_feedbackSnapshot();
      const value12 = get_feedbackUnreadCount(value11);
      value6(value12);
      return value5;
    }, env);
  }

  // F34878 · sync
  function make34878(env) {
    return H.capture(function sync() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_feedbackSnapshot = value5.feedbackSnapshot;
      const value6 = get_feedbackSnapshot();
      const get_threads = value6.threads;
      return value(get_threads);
    }, env);
  }

  // F34879 · sync
  function make34879(env) {
    return H.capture(function sync() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_currentFeedbackThread = value5.currentFeedbackThread;
      const value6 = env[0];
      const value7 = get_currentFeedbackThread(value6);
      return value(value7);
    }, env);
  }

  // F34880 · sync
  function make34880(env) {
    return H.capture(function sync() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_feedbackUnreadCount = value5.feedbackUnreadCount;
      const value6 = value3[2];
      const value7 = value2(value6);
      const get_feedbackSnapshot = value7.feedbackSnapshot;
      const value8 = get_feedbackSnapshot();
      const value9 = get_feedbackUnreadCount(value8);
      return value(value9);
    }, env);
  }

  return make2714(void 0);
};
