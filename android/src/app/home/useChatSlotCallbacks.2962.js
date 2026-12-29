// Metro 2962 · useChatSlotCallbacks
module.exports = function(H) {
  // F2963
  function make2963(env) {
    return H.capture(function module2962(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatSlotCallbacks = make19013(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F19013 · useChatSlotCallbacks
  function make19013(env) {
    return H.capture(function useChatSlotCallbacks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = H.scope(null);
            r3 = arg1;
            r6 = r2[0];
            r5 = r2[1];
            r5 = r5[2];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 15;
            r7 = Reflect.apply(r5, r1, [r0]);
            r15 = r3.keyOf;
            r4[0] = r15;
            r17 = r3.handleDraftChange;
            r4[1] = r17;
            r16 = r3.handleRunningChange;
            r4[2] = r16;
            r8 = r3.setPendingSendKey;
            r4[3] = r8;
            r18 = r3.createPendingSession;
            r4[4] = r18;
            r10 = r3.reportChatReady;
            r4[5] = r10;
            r14 = r3.onOpenChat;
            r4[6] = r14;
            r13 = r3.onOpenSubagent;
            r4[7] = r13;
            r11 = r3.onSwitchChannelAuto;
            r4[8] = r11;
            r12 = r3.onSessionGone;
            r4[9] = r12;
            r6 = r7[0];
            r5 = globalThis;
            r19 = H.globalValue("Symbol");
            r3 = r19.for;
            r9 = "react.memo_cache_sentinel";
            r3 = Reflect.apply(r3, r19, [r9]);
            if (r6 === r3) { block = 180; continue; }
            r19 = r7[0];
            block = 210; continue;
          case 180:
            r3 = H.globalValue("Map");
            r6 = void 0;
            r22 = r6;
            r3 = Reflect.construct(r3, []);
            r3 = H.isObject(r3) ? r3 : r6;
            r0 = 0;
            r7[r0] = r3;
            r19 = r3;
          case 210:
            r3 = r2[2];
            r6 = r3.default;
            r2 = r6.useRef;
            r2 = Reflect.apply(r2, r6, [r19]);
            r4[10] = r2;
            r2 = r7[1];
            if (!(r2 === r18)) { block = 319; continue; }
            r2 = r7[2];
            if (!(r2 === r17)) { block = 319; continue; }
            r2 = r7[3];
            if (!(r2 === r16)) { block = 319; continue; }
            r2 = r7[4];
            if (!(r2 === r15)) { block = 319; continue; }
            r2 = r7[5];
            if (!(r2 === r14)) { block = 319; continue; }
            r2 = r7[6];
            if (!(r2 === r13)) { block = 319; continue; }
            r2 = r7[7];
            if (!(r2 === r12)) { block = 319; continue; }
            r2 = r7[8];
            if (!(r2 === r11)) { block = 319; continue; }
            r2 = r7[9];
            if (!(r2 === r10)) { block = 319; continue; }
            r2 = r7[10];
            if (!(r2 === r8)) { block = 319; continue; }
            r2 = r7[11];
            block = 404; continue;
          case 319:
            r6 = make29914(r4);
            r0 = 1;
            r7[r0] = r18;
            r0 = 2;
            r7[r0] = r17;
            r0 = 3;
            r7[r0] = r16;
            r0 = 4;
            r7[r0] = r15;
            r0 = 5;
            r7[r0] = r14;
            r0 = 6;
            r7[r0] = r13;
            r0 = 7;
            r7[r0] = r12;
            r0 = 8;
            r7[r0] = r11;
            r0 = 9;
            r7[r0] = r10;
            r0 = 10;
            r7[r0] = r8;
            r0 = 11;
            r7[r0] = r6;
            r2 = r6;
          case 404:
            r6 = r7[12];
            r8 = H.globalValue("Symbol");
            r5 = r8.for;
            r5 = Reflect.apply(r5, r8, [r9]);
            if (r6 === r5) { block = 434; continue; }
            r6 = r7[12];
            block = 449; continue;
          case 434:
            r4 = make29915(r4);
            r0 = 12;
            r7[r0] = r4;
            r6 = r4;
          case 449:
            r4 = r7[13];
            if (!(r4 === r2)) { block = 463; continue; }
            r5 = r7[14];
            block = 488; continue;
          case 463:
            r4 = [];
            r4[0] = r2;
            r0 = 13;
            r7[r0] = r2;
            r0 = 14;
            r7[r0] = r4;
            r5 = r4;
          case 488:
            r4 = r3.default;
            r3 = r4.useEffect;
            r3 = Reflect.apply(r3, r4, [r6, r5]);
            return r2;
        }
      }
    }, env);
  }

  // F29914 · t1
  function make29914(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r7 = arg1;
            r4[0] = r7;
            r1 = r5[0];
            r0 = void 0;
            r6 = Reflect.apply(r1, r0, [r7]);
            r4[1] = r6;
            r3 = r5[10];
            r2 = r3.current;
            r1 = r2.get;
            r1 = Reflect.apply(r1, r2, [r6]);
            if (!r1) { block = 63; continue; }
            r2 = r1.chat;
            if (r2 === r7) { block = 204; continue; }
          case 63:
            r2 = {onDraftChange: null, onRunningChange: null, onPendingSend: null, onAutoSendDone: null, onReady: null, onForkedSession: null, onOpenSubagent: null, onSwitchChannelAuto: null, onSessionGone: null};
            r8 = make35598(r4);
            r2.onDraftChange = r8;
            r8 = make35599(r4);
            r2.onRunningChange = r8;
            r8 = make35600(r4);
            r2.onPendingSend = r8;
            r8 = make35601(r5);
            r2.onAutoSendDone = r8;
            r8 = make35602(r4);
            r2.onReady = r8;
            r8 = make35603(r4);
            r2.onForkedSession = r8;
            r9 = r5[7];
            r8 = void 0;
            if (!r9) { block = 141; continue; }
            r8 = make35604(r4);
          case 141:
            r2.onOpenSubagent = r8;
            r8 = r5[8];
            r5 = void 0;
            if (!r8) { block = 159; continue; }
            r5 = make35605(r4);
          case 159:
            r2.onSwitchChannelAuto = r5;
            r4 = make35606(r4);
            r2.onSessionGone = r4;
            r5 = r3.current;
            r4 = r5.set;
            r3 = {chat: null, value: null};
            r3.chat = r7;
            r3.value = r2;
            r3 = Reflect.apply(r4, r5, [r6, r3]);
            return r2;
          case 204:
            r1 = r1.value;
            return r1;
        }
      }
    }, env);
  }

  // F29915 · t2
  function make29915(env) {
    return H.capture(function t2() {
      const value = env[10];
      const get_current = value.current;
      const get_clear = get_current.clear;
      Reflect.apply(get_clear, get_current, []);
      return void 0;
    }, env);
  }

  // F35598 · onDraftChange
  function make35598(env) {
    return H.capture(function onDraftChange(arg1) {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F35599 · onRunningChange
  function make35599(env) {
    return H.capture(function onRunningChange(arg1) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F35600 · onPendingSend
  function make35600(env) {
    return H.capture(function onPendingSend(arg1) {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[1];
      value(value2);
      const value3 = get_p[4];
      const value4 = env[0];
      value3(value4, arg1);
      return void 0;
    }, env);
  }

  // F35601 · onAutoSendDone
  function make35601(env) {
    return H.capture(function onAutoSendDone() {
      const value = env[3];
      return value("");
    }, env);
  }

  // F35602 · onReady
  function make35602(env) {
    return H.capture(function onReady() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[1];
      return value(value2);
    }, env);
  }

  // F35603 · onForkedSession
  function make35603(env) {
    return H.capture(function onForkedSession(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(arg1, arg2, get_deviceId);
    }, env);
  }

  // F35604
  function make35604(env) {
    return H.capture(function fn35604(arg1, arg2, arg3) {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      return value(value2, arg1, arg2, arg3);
    }, env);
  }

  // F35605
  function make35605(env) {
    return H.capture(function fn35605() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[8];
      r1 = env;
      r1 = r1[0];
      r1 = r1.deviceId;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F35606 · onSessionGone
  function make35606(env) {
    return H.capture(function onSessionGone() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2963(void 0);
};
