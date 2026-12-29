// Metro 2548 · useSendDelivery
module.exports = function(H) {
  // F2549
  function make2549(env) {
    return H.capture(function module2548(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSendDelivery = make17377(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      scope[4] = 30000;
      const value6 = [0, 2500, 7000];
      scope[5] = value6;
      return void 0;
    }, env);
  }

  // F17377 · useSendDelivery
  function make17377(env) {
    return H.capture(function useSendDelivery(arg1) {
      const scope = H.scope(env);
      const get_api = arg1.api;
      scope[0] = get_api;
      const get_sessionId = arg1.sessionId;
      scope[1] = get_sessionId;
      const get_subagentAddress = arg1.subagentAddress;
      scope[2] = get_subagentAddress;
      const get_setMessages = arg1.setMessages;
      scope[3] = get_setMessages;
      const get_stateRevisionRef = arg1.stateRevisionRef;
      scope[4] = get_stateRevisionRef;
      scope[5] = void 0;
      scope[6] = void 0;
      scope[7] = void 0;
      scope[8] = void 0;
      scope[9] = void 0;
      scope[10] = void 0;
      scope[11] = void 0;
      const value = env[3];
      const get_useRef = value.useRef;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      const value4 = get_useRef(value3);
      scope[5] = value4;
      const get_useRef2 = value.useRef;
      const global_Map2 = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      const value7 = get_useRef2(value6);
      scope[6] = value7;
      const get_useRef3 = value.useRef;
      const value8 = get_useRef3(true);
      scope[7] = value8;
      const get_useRef4 = value.useRef;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      const value11 = get_useRef4(value10);
      scope[8] = value11;
      const get_useCallback = value.useCallback;
      const value12 = [];
      const value13 = make27826(scope);
      const value14 = get_useCallback(value13, value12);
      scope[9] = value14;
      const get_useEffect = value.useEffect;
      const value15 = [];
      const value16 = make27827(scope);
      get_useEffect(value16, value15);
      const get_useCallback2 = value.useCallback;
      const value17 = [];
      value17[0] = get_setMessages;
      value17[1] = get_stateRevisionRef;
      const value18 = make27828(scope);
      const value19 = get_useCallback2(value18, value17);
      scope[10] = value19;
      const get_useCallback3 = value.useCallback;
      const value20 = env[2];
      const get_default = value20.default;
      const value21 = make27829(scope);
      const value22 = get_default(value21);
      const value23 = [];
      value23[0] = get_api;
      value23[1] = get_sessionId;
      value23[2] = get_subagentAddress;
      value23[3] = get_setMessages;
      const value24 = get_useCallback3(value22, value23);
      scope[11] = value24;
      const get_useCallback4 = value.useCallback;
      const value25 = [];
      value25[0] = value24;
      value25[1] = value19;
      const value26 = make27830(scope);
      const value27 = get_useCallback4(value26, value25);
      const get_useCallback5 = value.useCallback;
      const value28 = [];
      value28[0] = get_setMessages;
      value28[1] = get_stateRevisionRef;
      const value29 = make27831(scope);
      const value30 = get_useCallback5(value29, value28);
      const get_useCallback6 = value.useCallback;
      const value31 = [];
      value31[0] = value14;
      value31[1] = value24;
      value31[2] = value19;
      const value32 = make27832(scope);
      const value33 = get_useCallback6(value32, value31);
      const get_useCallback7 = value.useCallback;
      const value34 = [];
      value34[0] = value14;
      value34[1] = get_sessionId;
      value34[2] = value19;
      const value35 = make27833(scope);
      const value36 = get_useCallback7(value35, value34);
      const get_useCallback8 = value.useCallback;
      const value37 = [];
      value37[0] = value14;
      value37[1] = get_sessionId;
      value37[2] = get_setMessages;
      value37[3] = get_stateRevisionRef;
      const value38 = make27834(scope);
      const value39 = get_useCallback8(value38, value37);
      const get_useCallback9 = value.useCallback;
      const value40 = [];
      value40[0] = get_sessionId;
      value40[1] = value19;
      const value41 = make27835(scope);
      const value42 = get_useCallback9(value41, value40);
      const get_useCallback10 = value.useCallback;
      const value43 = [];
      value43[0] = get_setMessages;
      value43[1] = get_stateRevisionRef;
      const value44 = make27836(scope);
      const value45 = get_useCallback10(value44, value43);
      const get_useCallback11 = value.useCallback;
      const value46 = [];
      value46[0] = get_setMessages;
      value46[1] = get_stateRevisionRef;
      const value47 = make27837(scope);
      const value48 = get_useCallback11(value47, value46);
      const get_useCallback12 = value.useCallback;
      const value49 = [];
      const value50 = make27838(scope);
      const value51 = get_useCallback12(value50, value49);
      const value52 = {markDelivered: null, markAllTaken: null, markUnconfirmed: null, markWaiting: null, markFailed: null, markSending: null, armPendingExpiry: null, dropPendingRow: null, clearPendingExpiries: null};
      value52.markDelivered = value27;
      value52.markAllTaken = value30;
      value52.markUnconfirmed = value33;
      value52.markWaiting = value36;
      value52.markFailed = value39;
      value52.markSending = value42;
      value52.armPendingExpiry = value48;
      value52.dropPendingRow = value45;
      value52.clearPendingExpiries = value51;
      return value52;
    }, env);
  }

  // F27826
  function make27826(env) {
    return H.capture(function fn27826(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ":";
      r3 = "";
      r2 = arg2;
      r1 = arg1;
      r4 = Reflect.apply(r5, r3, [r1, r4, r2]);
      r1 = env;
      r1 = r1[8];
      r3 = r1.current;
      r2 = r3.has;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r2 = arg3;
        r3 = r1.current;
        r1 = r3.add;
        r1 = Reflect.apply(r1, r3, [r4]);
        r1 = env.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.announceForScreenReader;
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27827
  function make27827(env) {
    return H.capture(function fn27827() {
      const scope = H.scope(env);
      const value = env[7];
      value.current = true;
      const value2 = env[5];
      const get_current = value2.current;
      scope[0] = get_current;
      const value3 = env[6];
      const get_current2 = value3.current;
      scope[1] = get_current2;
      return make34476(scope);
    }, env);
  }

  // F27828
  function make27828(env) {
    return H.capture(function fn27828(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[3];
      const value2 = make34477(scope);
      value(value2);
      const value3 = env[4];
      const get_current = value3.current;
      const value4 = get_current + 1;
      value3.current = value4;
      return void 0;
    }, env);
  }

  // F27829
  function make27829(env) {
    return H.capture(function fn27829() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34478(scope));
    }, env);
  }

  // F27830
  function make27830(env) {
    return H.capture(function fn27830(arg1) {
      const value = env[10];
      value(arg1, "delivered");
      const value2 = env[11];
      value2();
      return void 0;
    }, env);
  }

  // F27831
  function make27831(env) {
    return H.capture(function fn27831(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env[3];
      const value2 = make34479(scope);
      value(value2);
      const value3 = env[4];
      const get_current = value3.current;
      const value4 = get_current + 1;
      value3.current = value4;
      return void 0;
    }, env);
  }

  // F27832
  function make27832(env) {
    return H.capture(function fn27832(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = arg1;
      r1 = r2[10];
      r6 = "confirming";
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r4, r6]);
      r5 = r2[9];
      r3 = env.p;
      r7 = r3[0];
      r1 = r3[1];
      r1 = r1[7];
      r1 = Reflect.apply(r7, r0, [r1]);
      r7 = r1.t;
      r1 = "chat.bubble.confirmingA11y";
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r0, [r4, r6, r1]);
      r1 = r2[6];
      r6 = r1.current;
      r5 = r6.has;
      r5 = Reflect.apply(r5, r6, [r4]);
      if (!(r5)) {
        r5 = r3[5];
        r3 = r5.map;
        r2 = make34480(r2);
        r3 = Reflect.apply(r3, r5, [r2]);
        r2 = r1.current;
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F27833
  function make27833(env) {
    return H.capture(function fn27833(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_clearSendAwaiting = value4.clearSendAwaiting;
      const value5 = env[1];
      get_clearSendAwaiting(value5, arg1);
      const value6 = env[9];
      const value7 = value2[7];
      const value8 = value(value7);
      const get_t = value8.t;
      const value9 = get_t("chat.bubble.waitingA11y");
      value6(arg1, "waiting", value9);
      const value10 = env[10];
      value10(arg1, "waiting");
      return void 0;
    }, env);
  }

  // F27834
  function make27834(env) {
    return H.capture(function fn27834(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_clearSendAwaiting = value4.clearSendAwaiting;
      const value5 = env[1];
      get_clearSendAwaiting(value5, arg1);
      const value6 = env[9];
      const value7 = value2[7];
      const value8 = value(value7);
      const get_t = value8.t;
      const value9 = get_t("chat.bubble.sendFailedA11y");
      value6(arg1, "failed", value9);
      const value10 = env[3];
      const value11 = make34481(scope);
      value10(value11);
      const value12 = env[4];
      const get_current = value12.current;
      const value13 = get_current + 1;
      value12.current = value13;
      return void 0;
    }, env);
  }

  // F27835
  function make27835(env) {
    return H.capture(function fn27835(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_noteSendAwaiting = value4.noteSendAwaiting;
      const value5 = env[1];
      get_noteSendAwaiting(value5, arg1);
      const value6 = env[10];
      value6(arg1, "sending");
      return void 0;
    }, env);
  }

  // F27836
  function make27836(env) {
    return H.capture(function fn27836(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(null);
      r6 = arg1;
      r3[0] = r6;
      r4 = r2[5];
      r7 = r4.current;
      r5 = r7.get;
      r7 = Reflect.apply(r5, r7, [r6]);
      if (r7) {
        r5 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r7]);
        r5 = r4.current;
        r4 = r5.delete;
        r4 = Reflect.apply(r4, r5, [r6]);
      }
      r4 = r2[3];
      r1 = void 0;
      r3 = make34482(r3);
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r2[4];
      r2 = r3.current;
      r0 = 1;
      r2 = r2 + r0;
      r3.current = r2;
      return r1;
    }, env);
  }

  // F27837
  function make27837(env) {
    return H.capture(function fn27837(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      r2 = env;
      r2 = r2[5];
      r6 = r2.current;
      r4 = r6.has;
      r4 = Reflect.apply(r4, r6, [r5]);
      if (!(r4)) {
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r6 = env.p;
        r1 = r6[4];
        r0 = void 0;
        r3 = make34483(r3);
        r4 = Reflect.apply(r4, r0, [r3, r1]);
        r3 = r2.current;
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27838
  function make27838(env) {
    return H.capture(function fn27838() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0.current;
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r4 = r0;
              r3 = H.begin(r4);
              r2 = globalThis;
              r0 = void 0;
            case 31:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 65; continue; }
              handler = 58;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 31; continue;
            case 58:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 65:
              handler = -1;
              r1 = r1[5];
              r2 = r1.current;
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34476
  function make34476(env) {
    return H.capture(function fn34476() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p;
              r2 = r0[7];
              r0 = false;
              r2.current = r0;
              r2 = r1[0];
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r2 = r0;
              r3 = H.begin(r2);
              r4 = globalThis;
              r0 = void 0;
            case 41:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 75; continue; }
              handler = 68;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 41; continue;
            case 68:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 75:
              handler = -1;
              r3 = r1[0];
              r2 = r3.clear;
              r2 = Reflect.apply(r2, r3, []);
              r3 = r1[1];
              r2 = r3.values;
              r5 = Reflect.apply(r2, r3, []);
              r2 = r5;
              r3 = H.begin(r2);
            case 108:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 171; continue; }
              handler = 164;
              r5 = r7;
              r6 = H.begin(r5);
            case 128:
              handler = 164;
              r7 = r5;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r7 = r6;
              if (r7 === r0) { block = 162; continue; }
              handler = 155;
              r7 = H.globalValue("clearTimeout");
              r7 = Reflect.apply(r7, r0, [r8]);
              block = 128; continue;
            case 155:
              handler = 164;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 162:
              handler = 164;
              block = 108; continue;
            case 164:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 171:
              handler = -1;
              r2 = r1[1];
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34477
  function make34477(env) {
    return H.capture(function fn34477(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = arg1;
      r4 = r1.findIndex;
      r2 = make37617(r3);
      r4 = Reflect.apply(r4, r1, [r2]);
      r0 = 0;
      if (!(r4 < r0)) {
        r2 = r1[r4];
        r2 = r2.pendingState;
        r5 = r3[1];
        if (!(r2 === r5)) {
          r2 = r1[r4];
          r3 = r2.pendingState;
          r2 = "taken";
          if (!(r3 === r2)) {
            r2 = r1[r4];
            r3 = r2.pendingState;
            r2 = "delivered";
            if (!(r3 === r2)) {
              r2 = r1.slice;
              r2 = Reflect.apply(r2, r1, []);
              r3 = {};
              r7 = r2[r4];
              r8 = r3;
              r6 = H.spread(r8, r7);
              H.own(r3, "pendingState", r5);
              r2[r4] = r3;
              return r2;
            }
          }
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F34478 · ?anon_0_
  function make34478(env) {
    return H.capture(function fn34478() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 528; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = void 0;
              r8 = null;
              if (r6 === r7) { block = 494; continue; }
            case 55:
              handler = 466;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 342; continue; }
              if (r5 === r6) { block = 319; continue; }
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 287; continue; }
              r14 = r1[1];
              r6 = r1[2];
              r14[0] = r0;
              r6 = r6[7];
              r6 = r6.current;
              if (r6) { block = 141; continue; }
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 466;
              r6 = r1[1];
              r6 = r6[0];
              r6 = r6.items;
              r1[0] = r6;
              if (!(r6 == r8)) { block = 170; continue; }
              r6 = [];
              r1[0] = r6;
            case 170:
              handler = 466;
              r6 = r1[1];
              r14 = r1[2];
              r16 = r1[0];
              r15 = r16.map;
              r14 = r14.p;
              r17 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r17, r10, [r14]);
              r14 = r14.normalizeStructuralItem;
              r14 = Reflect.apply(r15, r16, [r14]);
              r6[1] = r14;
              r6 = r6[1];
              r6 = r6.length;
              if (r6 === r13) { block = 264; continue; }
              r6 = r1[1];
              r14 = r1[2];
              r14 = r14[3];
              r6 = make37618(r6);
              r6 = Reflect.apply(r14, r10, [r6]);
              r1[3] = r13;
              block = 323; continue;
            case 264:
              handler = 466;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 287:
              handler = 466;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 310:
              handler = 466;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 319:
              handler = 466;
              r1[3] = r13;
            case 323:
              handler = 466;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 342:
              handler = 466;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r1[2] = r12;
              r6 = H.scope(r11);
              r1[1] = r6;
              r6[0] = r10;
              r6[1] = r10;
              r1[3] = r5;
              r16 = r12[0];
              r15 = r16.messages;
              r24 = r12[1];
              r20 = r12[2];
              r25 = r16;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r19 = true;
              r18 = true;
              r14 = Reflect.apply(r15, r25, [r24, r23, r22, r21, r20, r19, r18]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 438:
              handler = 466;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 457:
              handler = 466;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 466:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 485; continue; }
              r1[4] = r5;
              block = 55; continue;
            case 485:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 494:
              handler = -1;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 514; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 514:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 526:
              handler = -1;
              throw r0;
            case 528:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34479
  function make34479(env) {
    return H.capture(function fn34479(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_markTakenRows = value4.markTakenRows;
      const value5 = env[0];
      return get_markTakenRows(arg1, value5);
    }, env);
  }

  // F34480
  function make34480(env) {
    return H.capture(function fn34480(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = make37619(env);
      return global_setTimeout(value, arg1);
    }, env);
  }

  // F34481
  function make34481(env) {
    return H.capture(function fn34481(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r4 = r1.findIndex;
            r3 = make37620(r2);
            r4 = Reflect.apply(r4, r1, [r3]);
            r0 = 0;
            if (r4 < r0) { block = 134; continue; }
            r6 = r1[r4];
            r7 = r2[1];
            if (r7) { block = 45; continue; }
            r7 = r6.pendingError;
          case 45:
            r2 = r6.pendingState;
            r5 = "failed";
            if (!(r2 === r5)) { block = 69; continue; }
            r2 = r6.pendingError;
            if (r2 === r7) { block = 132; continue; }
          case 69:
            r2 = r1.slice;
            r2 = Reflect.apply(r2, r1, []);
            r3 = {};
            r9 = r3;
            r8 = r6;
            r6 = H.spread(r9, r8);
            H.own(r3, "pendingState", r5);
            if (r7) { block = 103; continue; }
            r5 = {};
            block = 116; continue;
          case 103:
            r6 = {pendingError: null};
            r6.pendingError = r7;
            r5 = r6;
          case 116:
            r9 = r3;
            r8 = r5;
            r5 = H.spread(r9, r8);
            r2[r4] = r3;
            return r2;
          case 132:
            return r1;
          case 134:
            return r1;
        }
      }
    }, env);
  }

  // F34482
  function make34482(env) {
    return H.capture(function fn34482(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r3.some;
      r0 = make37621(r1);
      r2 = Reflect.apply(r2, r3, [r0]);
      r0 = r3;
      if (r2) {
        r2 = r3.filter;
        r1 = make37622(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F34483
  function make34483(env) {
    return H.capture(function fn34483() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = env.p;
      r3 = r2[5];
      r5 = r3.current;
      r4 = r5.delete;
      r3 = r1[0];
      r3 = Reflect.apply(r4, r5, [r3]);
      r3 = r2[7];
      r3 = r3.current;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = r2[3];
      r1 = make37623(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F37617
  function make37617(env) {
    return H.capture(function fn37617(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = r3.pending;
      r0 = true;
      r0 = r2 === r0;
      if (r0) {
        r2 = env;
        r3 = r3.clientMessageId;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F37618
  function make37618(env) {
    return H.capture(function fn37618(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_upsertMessagesMany = value4.upsertMessagesMany;
      const value5 = env[1];
      return get_upsertMessagesMany(arg1, value5);
    }, env);
  }

  // F37619
  function make37619(env) {
    return H.capture(function fn37619() {
      const value = env[11];
      value();
      return void 0;
    }, env);
  }

  // F37620
  function make37620(env) {
    return H.capture(function fn37620(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = r3.pending;
      r0 = true;
      r0 = r2 === r0;
      if (r0) {
        r2 = env;
        r3 = r3.clientMessageId;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F37621
  function make37621(env) {
    return H.capture(function fn37621(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.id;
      r0 = env;
      r0 = r0[0];
      r0 = r2 === r0;
      if (r0) {
        r0 = r1.pending;
      }
      return r0;
    }, env);
  }

  // F37622
  function make37622(env) {
    return H.capture(function fn37622(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F37623
  function make37623(env) {
    return H.capture(function fn37623(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r4 = r3.some;
      r2 = make38647(r1);
      r2 = Reflect.apply(r4, r3, [r2]);
      if (!(r2)) {
        return r3;
      }
      r2 = env.p;
      r4 = r2[4];
      r2 = r4.current;
      r0 = 1;
      r2 = r2 + r0;
      r4.current = r2;
      r2 = r3.filter;
      r1 = make38648(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F38647
  function make38647(env) {
    return H.capture(function fn38647(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r4 = r3.id;
      r2 = env;
      r2 = r2[0];
      r2 = r4 === r2;
      if (r2) {
        r2 = r3.pending;
      }
      if (r2) {
        r4 = r3.queued;
        r2 = !r4;
      }
      if (r2) {
        r5 = r3.pendingState;
        r4 = "confirming";
        r2 = r5 !== r4;
      }
      if (r2) {
        r5 = r3.pendingState;
        r4 = "delivered";
        r2 = r5 !== r4;
      }
      if (r2) {
        r5 = r3.pendingState;
        r4 = "taken";
        r2 = r5 !== r4;
      }
      if (r2) {
        r5 = r3.pendingState;
        r4 = "waiting";
        r0 = r5 === r4;
        if (!(r0)) {
          r4 = "failed";
          r0 = r5 === r4;
        }
        r2 = !r0;
      }
      if (r2) {
        r4 = r3.pendingState;
        r0 = void 0;
        r0 = r4 === r0;
        if (!(r0)) {
          r3 = "sending";
          r0 = r4 === r3;
        }
        r2 = !r0;
      }
      return r2;
    }, env);
  }

  // F38648
  function make38648(env) {
    return H.capture(function fn38648(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  return make2549(void 0);
};
