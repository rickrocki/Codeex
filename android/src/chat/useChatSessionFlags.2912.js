// Metro 2912 · useChatSessionFlags
module.exports = function(H) {
  // F2913
  function make2913(env) {
    return H.capture(function module2912(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatSessionFlags = make18760(scope);
      exports.useChatTurnStatsRefresh = make18761(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18760 · useChatSessionFlags
  function make18760(env) {
    return H.capture(function useChatSessionFlags(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = env;
      r2 = H.scope(env);
      r4 = arg1;
      r7 = r4.api;
      r11 = r4.sessionId;
      r12 = r4.subagentAddress;
      r10 = r4.forwardedFiles;
      r2[0] = r10;
      r9 = r4.onClearForwardedFiles;
      r2[1] = r9;
      r5 = r4.notice;
      r2[2] = r5;
      r8 = r4.t;
      r2[3] = r8;
      r0 = void 0;
      r2[4] = r0;
      r13 = r3[0];
      r4 = r3[1];
      r7 = null;
      r3 = r3[2];
      r6 = void 0;
      if (r12) {
        r5 = r4[3];
        r5 = Reflect.apply(r13, r0, [r5]);
        r5 = r5.subagentCanContinue;
        r5 = Reflect.apply(r5, r0, [r12]);
        r6 = void 0;
        if (r5) {
          r6 = r12.parentSessionId;
        }
      }
      r1 = null;
      r5 = null;
      if (r12) {
        r4 = r4[3];
        r4 = Reflect.apply(r13, r0, [r4]);
        r4 = r4.subagentReadonlyNotice;
        r5 = Reflect.apply(r4, r0, [r12, r8]);
      }
      r4 = r3.useRef;
      r4 = Reflect.apply(r4, r0, [r1]);
      r8 = r4.current;
      if (!(r8)) {
        r8 = {sessionId: null, value: false};
        r8.sessionId = r11;
        r4.current = r8;
      } else {
        if (r11) {
          r8 = r4.current;
          r8 = r8.sessionId;
          if (!(r8 === r11)) {
            r8 = {sessionId: null, value: null};
            r8.sessionId = r11;
            r11 = r4.current;
            r12 = r11.sessionId;
            r11 = "";
            r1 = r12 === r11;
            r8.value = r1;
            r4.current = r8;
          }
        }
      }
      r4 = r4.current;
      r4 = r4.value;
      r8 = r3.useCallback;
      r3 = [];
      r3[0] = r10;
      r3[1] = r9;
      r2 = make29610(r2);
      r3 = Reflect.apply(r8, r0, [r2, r3]);
      r2 = {narration: null, subagentParentId: null, readonlyNotice: null, newSession: null, handleMessageSent: null};
      r2.narration = r7;
      r2.subagentParentId = r6;
      r2.readonlyNotice = r5;
      r2.newSession = r4;
      r2.handleMessageSent = r3;
      return r2;
    }, env);
  }

  // F18761 · useChatTurnStatsRefresh
  function make18761(env) {
    return H.capture(function useChatTurnStatsRefresh(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = H.scope(env);
            r3 = arg1;
            r6 = r2[0];
            r4 = r2[1];
            r4 = r4[4];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 11;
            r7 = Reflect.apply(r4, r1, [r0]);
            r9 = r3.sessionId;
            r5[0] = r9;
            r11 = r3.running;
            r5[1] = r11;
            r14 = r3.pendingApproval;
            r5[2] = r14;
            r13 = r3.pendingQuestion;
            r5[3] = r13;
            r12 = r3.refreshStats;
            r5[4] = r12;
            r8 = r3.visible;
            r5[5] = r8;
            r2 = r2[2];
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r1, [r11]);
            r5[6] = r3;
            r3 = r7[0];
            if (!(r3 === r14)) { block = 166; continue; }
            r3 = r7[1];
            if (!(r3 === r13)) { block = 166; continue; }
            r3 = r7[2];
            if (!(r3 === r12)) { block = 166; continue; }
            r3 = r7[3];
            if (!(r3 === r11)) { block = 166; continue; }
            r3 = r7[4];
            if (!(r3 === r9)) { block = 166; continue; }
            r6 = r7[5];
            r4 = r7[6];
            block = 249; continue;
          case 166:
            r3 = make29611(r5);
            r10 = [];
            r10[0] = r14;
            r10[1] = r13;
            r10[2] = r11;
            r10[3] = r9;
            r10[4] = r12;
            r0 = 0;
            r7[r0] = r14;
            r0 = 1;
            r7[r0] = r13;
            r0 = 2;
            r7[r0] = r12;
            r0 = 3;
            r7[r0] = r11;
            r0 = 4;
            r7[r0] = r9;
            r0 = 5;
            r7[r0] = r3;
            r0 = 6;
            r7[r0] = r10;
            r4 = r10;
            r6 = r3;
          case 249:
            r3 = r2.useEffect;
            r3 = Reflect.apply(r3, r1, [r6, r4]);
            r3 = r7[7];
            if (!(r3 === r9)) { block = 286; continue; }
            r3 = r7[8];
            if (!(r3 === r8)) { block = 286; continue; }
            r4 = r7[9];
            r3 = r7[10];
            block = 337; continue;
          case 286:
            r5 = make29612(r5);
            r6 = [];
            r6[0] = r8;
            r6[1] = r9;
            r0 = 7;
            r7[r0] = r9;
            r0 = 8;
            r7[r0] = r8;
            r0 = 9;
            r7[r0] = r5;
            r0 = 10;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 337:
            r2 = r2.useEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F29609
  function make29609(env) {
    return H.capture(function fn29609() {
      const value = env[4];
      const get_setErrorHandler = value.setErrorHandler;
      const value2 = make35394(env);
      Reflect.apply(get_setErrorHandler, value, [value2]);
      return make35395(env);
    }, env);
  }

  // F29610
  function make29610(env) {
    return H.capture(function fn29610() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[0];
      if (r3) {
        r3 = r3.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r2 = r2[1];
          r1 = null;
          if (!(r2 == r1)) {
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, []);
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29611 · t1
  function make29611(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[1];
            r2 = r1[6];
            r4 = r2.current;
            if (r3 === r4) { block = 95; continue; }
            r2.current = r3;
            r2 = r1[0];
            r0 = void 0;
            if (r2) { block = 37; continue; }
            return r0;
          case 37:
            r4 = r1[4];
            r4 = Reflect.apply(r4, r0, []);
            if (r3) { block = 93; continue; }
            r3 = r1[2];
            if (r3) { block = 62; continue; }
            r1 = r1[3];
            if (!r1) { block = 93; continue; }
          case 62:
            r1 = env.p;
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[5];
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.requestPendingReconcile;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 93:
            return r0;
          case 95:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29612 · t3
  function make29612(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[5];
            if (!r2) { block = 17; continue; }
            r2 = r1[0];
            if (r2) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r1 = env.p;
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[5];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.requestPendingReconcile;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F35394
  function make35394(env) {
    return H.capture(function fn35394(arg1) {
      const value = env[2];
      const value2 = {title: null, message: null};
      const value3 = env[3];
      const value4 = value3("chat.header.narrationFailed");
      value2.title = value4;
      const get_p = env.p;
      const value5 = get_p[0];
      const value6 = get_p[1];
      const value7 = value6[2];
      const value8 = value5(value7);
      const get_errMsg = value8.errMsg;
      const value9 = get_errMsg(arg1, value3);
      value2.message = value9;
      value(value2);
      return void 0;
    }, env);
  }

  // F35395
  function make35395(env) {
    return H.capture(function fn35395() {
      const value = env[4];
      const get_setErrorHandler = value.setErrorHandler;
      return Reflect.apply(get_setErrorHandler, value, [null]);
    }, env);
  }

  return make2913(void 0);
};
