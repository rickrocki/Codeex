// Metro 2571 · useChatStallRecovery
module.exports = function(H) {
  // F2572
  function make2572(env) {
    return H.capture(function module2571(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatStallRecovery = make17485(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17485 · useChatStallRecovery
  function make17485(env) {
    return H.capture(function useChatStallRecovery(arg1) {
      const scope = H.scope(env);
      const get_sessionId = arg1.sessionId;
      scope[0] = get_sessionId;
      const get_deviceId = arg1.deviceId;
      scope[1] = get_deviceId;
      const get_stateRef = arg1.stateRef;
      scope[2] = get_stateRef;
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg1);
      scope[3] = value2;
      value2.current = arg1;
      const get_useEffect = value.useEffect;
      const value3 = [];
      value3[0] = get_deviceId;
      value3[1] = get_sessionId;
      value3[2] = get_stateRef;
      const value4 = make27893(scope);
      get_useEffect(value4, value3);
      return void 0;
    }, env);
  }

  // F27893
  function make27893(env) {
    return H.capture(function fn27893() {
      const scope = H.scope(env);
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_INITIAL_STALL_RECOVERY = value5.INITIAL_STALL_RECOVERY;
      value.current = get_INITIAL_STALL_RECOVERY;
      scope[0] = 0;
      const global_setInterval = H.globalValue("setInterval");
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_STREAM_STALL_CHECK_MS = value7.STREAM_STALL_CHECK_MS;
      const value8 = make34518(scope);
      const value9 = global_setInterval(value8, get_STREAM_STALL_CHECK_MS);
      scope[1] = value9;
      return make34519(scope);
    }, env);
  }

  // F34518
  function make34518(env) {
    return H.capture(function fn34518() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env.p;
            r3 = r5[3];
            r4 = r3.current;
            r3 = env.p.p;
            r6 = r3[0];
            r3 = r3[1];
            r7 = r3[2];
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            r8 = r7.streamStatusOf;
            r7 = r5[1];
            r12 = r5[0];
            r7 = Reflect.apply(r8, r1, [r7, r12]);
            r10 = r7.lastFrameAt;
            r0 = 0;
            if (r10 === r0) { block = 147; continue; }
            r7 = env;
            r8 = r7[0];
            if (r10 === r8) { block = 147; continue; }
            r7[0] = r10;
            r8 = r5[2];
            r7 = r8.current;
            r7 = r7.tries;
            if (!(r7 === r0)) { block = 115; continue; }
            r7 = r8.current;
            r7 = r7.lastAt;
            if (r7 === r0) { block = 147; continue; }
          case 115:
            r7 = {};
            r14 = r8.current;
            r15 = r7;
            r9 = H.spread(r15, r14);
            H.own(r7, "tries", r0);
            H.own(r7, "lastAt", r0);
            r8.current = r7;
          case 147:
            r7 = r3[2];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.foregroundNow;
            r7 = Reflect.apply(r7, r1, []);
            r8 = r3[3];
            r8 = Reflect.apply(r6, r1, [r8]);
            r11 = r8.streamExecution;
            r8 = r3[4];
            r8 = Reflect.apply(r6, r1, [r8]);
            r8 = r8.liveStepsSnapshot;
            r13 = Reflect.apply(r8, r1, [r12]);
            r9 = r13.map;
            r8 = make37652(r1);
            r9 = Reflect.apply(r9, r13, [r8]);
            r8 = r3[5];
            r8 = Reflect.apply(r6, r1, [r8]);
            r8 = r8.streamDraftToolCalls;
            r8 = Reflect.apply(r8, r1, [r12]);
            r11 = Reflect.apply(r11, r1, [r9, r8]);
            r8 = r3[1];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.shouldRecoverStall;
            r8 = {running: null, connected: null, toolRunning: null, thinking: null, lastFrameAt: null, now: null, state: null};
            r12 = r4.isRunning;
            r12 = Reflect.apply(r12, r4, []);
            r8.running = r12;
            r12 = r4.isConnected;
            r12 = Reflect.apply(r12, r4, []);
            r8.connected = r12;
            r12 = r11.toolAction;
            r2 = null;
            r2 = r12 !== r2;
            r8.toolRunning = r2;
            r11 = r11.thinking;
            r8.thinking = r11;
            r8.lastFrameAt = r10;
            r8.now = r7;
            r5 = r5[2];
            r10 = r5.current;
            r8.state = r10;
            r8 = Reflect.apply(r9, r1, [r8]);
            if (r8) { block = 352; continue; }
            return r1;
          case 352:
            r3 = r3[1];
            r3 = Reflect.apply(r6, r1, [r3]);
            r6 = r3.nextStallRecovery;
            r3 = r5.current;
            r3 = Reflect.apply(r6, r1, [r3, r7]);
            r5.current = r3;
            r3 = r4.reconnect;
            r3 = Reflect.apply(r3, r4, []);
            return r1;
        }
      }
    }, env);
  }

  // F34519
  function make34519(env) {
    return H.capture(function fn34519() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[1];
      return global_clearInterval(value);
    }, env);
  }

  // F37652
  function make37652(env) {
    return H.capture(function fn37652(arg1) {
      return arg1.step;
    }, env);
  }

  return make2572(void 0);
};
