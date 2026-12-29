// Metro 2567 · chatStreamLifecycle
module.exports = function(H) {
  // F2568
  function make2568(env) {
    return H.capture(function module2567(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createStreamStableGate = make17475(void 0);
      exports.subscribeChatStreamLifecycle = make17476(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 20000;
      const value5 = [3000, 6000, 12000, 30000];
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F17475 · createStreamStableGate
  function make17475(env) {
    return H.capture(function createStreamStableGate(options) {
      let timer = null;
      function disarm() {
        if (timer !== null) clearTimeout(timer);
        timer = null;
      }
      return {
        arm(delayMs) {
          disarm();
          timer = setTimeout(() => {
            timer = null;
            if (options.isLive()) options.onStable();
          }, delayMs);
        },
        disarm
      };
    }, env);
  }

  // F17476 · subscribeChatStreamLifecycle
  function make17476(env) {
    return H.capture(function subscribeChatStreamLifecycle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = H.scope(env);
      r4 = arg1;
      r5 = r4.lifecycle;
      r2[0] = r5;
      r5 = r4.isStopped;
      r2[1] = r5;
      r5 = r4.mountedRef;
      r2[2] = r5;
      r5 = r4.lifecycleRef;
      r2[3] = r5;
      r5 = r4.reconnectTimerRef;
      r2[4] = r5;
      r5 = r4.reconnectAttemptRef;
      r2[5] = r5;
      r5 = r4.streamConnectedRef;
      r2[6] = r5;
      r5 = r4.foregroundRecoveryRef;
      r2[7] = r5;
      r5 = r4.foregroundRecoveryAtRef;
      r2[8] = r5;
      r5 = r4.closeStream;
      r2[9] = r5;
      r5 = r4.stopPolling;
      r2[10] = r5;
      r5 = r4.startPolling;
      r2[11] = r5;
      r5 = r4.connect;
      r2[12] = r5;
      r5 = r4.resync;
      r2[13] = r5;
      r5 = r4.syncRunningState;
      r2[14] = r5;
      r5 = r4.reconcilePending;
      r2[15] = r5;
      r5 = r4.resyncGate;
      r2[16] = r5;
      r5 = r4.contentSettledRef;
      r2[17] = r5;
      r4 = r4.markContentSynced;
      r2[18] = r4;
      r4 = make27885(r2);
      r2[19] = r4;
      r1 = null;
      r2[20] = r1;
      r0 = 0;
      r2[21] = r0;
      r4 = make27886(r2);
      r2[22] = r4;
      r4 = make27887(r2);
      r2[23] = r4;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[2];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r4 = arg1;
      r6 = [];
      r7 = make27888(r2);
      r6[0] = r7;
      r7 = make27889(r2);
      r6[1] = r7;
      r7 = H.pilot.codeexChatLifecycle;
      r6 = Reflect.apply(r7, r1, [r5, r4, r6]);
      r5 = r6[0];
      r2[24] = r5;
      r3 = r6[1];
      r2[25] = r3;
      r2 = make27890(r2);
      return r2;
    }, env);
  }

  // F27883 · disarm
  function make27883(env) {
    return H.capture(function disarm() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[1];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2[1] = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27884 · arm
  function make27884(env) {
    return H.capture(function arm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[1];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r2 = r3[1];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
      }
      r5 = arg1;
      r3[1] = r0;
      r2 = globalThis;
      r4 = H.globalValue("setTimeout");
      r0 = void 0;
      r2 = make34513(r3);
      r2 = Reflect.apply(r4, r0, [r2, r5]);
      r3[1] = r2;
      return r0;
    }, env);
  }

  // F27885 · releaseResyncGate
  function make27885(env) {
    return H.capture(function releaseResyncGate() {
    }, env);
  }

  // F27886 · stopCatchUp
  function make27886(env) {
    return H.capture(function stopCatchUp() {
    }, env);
  }

  // F27887 · scheduleCatchUp
  function make27887(env) {
    return H.capture(function scheduleCatchUp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[20];
      r1 = null;
      if (!(!(r3 === r1))) {
        r1 = r4[21];
        r3 = env.p;
        r3 = r3[4];
        r5 = r3.length;
        if (!(r1 >= r5)) {
          r5 = r4[1];
          r1 = void 0;
          r5 = Reflect.apply(r5, r1, []);
          if (!(r5)) {
            r5 = r4[2];
            r5 = r5.current;
            if (r5) {
              r5 = r4[3];
              r6 = r5.current;
              r5 = r4[0];
              if (!(!(r6 === r5))) {
                r2 = r4[21];
                r6 = r3[r2];
                r2 = r4[21];
                r0 = 1;
                r0 = r2 + r0;
                r4[21] = r0;
                r3 = globalThis;
                r5 = H.globalValue("setTimeout");
                r3 = make34514(r4);
                r3 = Reflect.apply(r5, r1, [r3, r6]);
                r4[20] = r3;
                return r1;
              }
            }
          }
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27888
  function make27888(env) {
    return H.capture(function fn27888() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[10];
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, []);
      r5 = r4[9];
      r5 = Reflect.apply(r5, r1, []);
      r5 = r4[6];
      r2 = false;
      r5.current = r2;
      r5 = r4[8];
      r0 = 0;
      r5.current = r0;
      r5 = r4[22];
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r5 = H.invalid(r7);
      }
      r5 = r4[20];
      r3 = null;
      if (!(r5 === r3)) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r4[20];
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r4[20] = r3;
      r5 = r4[19];
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r5 = H.invalid(r7);
      }
      r4 = r4[16];
      r5 = r4.inFlight;
      r5.current = r2;
      r5 = r4.owner;
      r5.current = r3;
      r4 = r4.pending;
      r4.current = r3;
      return r1;
    }, env);
  }

  // F27889
  function make27889(env) {
    return H.capture(function fn27889(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[19];
            if (typeof r4 === "function") { block = 25; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 25:
            r4 = arg1;
            r5 = r3[16];
            r6 = r5.inFlight;
            r2 = false;
            r6.current = r2;
            r6 = r5.owner;
            r1 = null;
            r6.current = r1;
            r5 = r5.pending;
            r5.current = r1;
            r4 = r4.manual;
            if (!r4) { block = 159; continue; }
            r4 = r3[7];
            r4.current = r2;
            r4 = r3[8];
            r0 = 0;
            r4.current = r0;
            r3[21] = r0;
            r4 = r3[22];
            if (typeof r4 === "function") { block = 128; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 128:
            r4 = r3[20];
            if (r4 === r1) { block = 155; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3[20];
            r2 = void 0;
            r4 = Reflect.apply(r5, r2, [r4]);
          case 155:
            r3[20] = r1;
          case 159:
            r4 = r3[4];
            r5 = r4.current;
            if (!r5) { block = 191; continue; }
            r5 = globalThis;
            r6 = H.globalValue("clearTimeout");
            r5 = r4.current;
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
          case 191:
            r4.current = r1;
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r5 = Reflect.apply(r4, r5, []);
            r4 = r3[7];
            r6 = r4.current;
            if (!r6) { block = 253; continue; }
            r6 = r3[8];
            r6 = r6.current;
            r6 = r5 - r6;
            r7 = env.p;
            r1 = r7[3];
            if (r6 < r1) { block = 375; continue; }
          case 253:
            r0 = 0;
            r3[21] = r0;
            r1 = true;
            r4.current = r1;
            r4 = r3[8];
            r4.current = r5;
            r4 = r3[2];
            r4 = r4.current;
            if (!r4) { block = 345; continue; }
            r4 = r3[1];
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, []);
            if (r4) { block = 345; continue; }
            r4 = r3[3];
            r5 = r4.current;
            r4 = r3[0];
            if (!(r5 === r4)) { block = 345; continue; }
            r4 = r3[5];
            r4.current = r0;
            r4 = r3[12];
            r4 = Reflect.apply(r4, r1, []);
            r4 = r3[11];
            r4 = Reflect.apply(r4, r1, []);
          case 345:
            r4 = env.p;
            r4 = r4[2];
            r4 = r4.default;
            r1 = void 0;
            r3 = make34515(r3);
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = Reflect.apply(r3, r1, []);
            return r1;
          case 375:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F27890
  function make27890(env) {
    return H.capture(function fn27890() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[22];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[20];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[20];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2[20] = r0;
      r3 = r2[24];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[25];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F34513
  function make34513(env) {
    return H.capture(function fn34513() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r0 = null;
      r1[1] = r0;
      r2 = r1[0];
      r1 = r2.isLive;
      r1 = Reflect.apply(r1, r2, []);
      if (r1) {
        r1 = r2.onStable;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34514
  function make34514(env) {
    return H.capture(function fn34514() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = null;
      r2[20] = r0;
      r3 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r3 = r2[2];
        r3 = r3.current;
        if (r3) {
          r3 = r2[3];
          r3 = r3.current;
          r4 = r2[0];
          if (!(!(r3 === r4))) {
            r3 = r2[17];
            r3 = r3.current;
            if (!(r3)) {
              r3 = r2[13];
              r1 = false;
              r5 = Reflect.apply(r3, r0, [r1, r4]);
              r4 = r5.then;
              r3 = make37649(r2);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.catch;
              r3 = make37650(r2);
              r3 = Reflect.apply(r4, r5, [r3]);
              return r0;
            }
            r2 = r2[18];
            r2 = Reflect.apply(r2, r0, []);
            return r0;
          }
        }
      }
      return r0;
    }, env);
  }

  // F34515
  function make34515(env) {
    return H.capture(function fn34515() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37651(scope));
    }, env);
  }

  // F37649
  function make37649(env) {
    return H.capture(function fn37649() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = r3[1];
            r2 = void 0;
            r4 = Reflect.apply(r8, r2, []);
            if (r4) { block = 203; continue; }
            r7 = r3[2];
            r4 = r7.current;
            if (!r4) { block = 203; continue; }
            r5 = r3[3];
            r4 = r5.current;
            r6 = r3[0];
            if (!(r4 === r6)) { block = 203; continue; }
            r4 = r3[17];
            r4 = r4.current;
            if (r4) { block = 193; continue; }
            r4 = r3[23];
            if (typeof r4 === "function") { block = 91; continue; }
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          case 91:
            r4 = r3[20];
            r1 = null;
            if (!(r4 === r1)) { block = 201; continue; }
            r1 = r3[21];
            r4 = env.p;
            r4 = r4[4];
            r9 = r4.length;
            if (r1 >= r9) { block = 201; continue; }
            r8 = Reflect.apply(r8, r2, []);
            if (r8) { block = 201; continue; }
            r7 = r7.current;
            if (!r7) { block = 201; continue; }
            r5 = r5.current;
            if (!(r5 === r6)) { block = 201; continue; }
            r1 = r3[21];
            r6 = r4[r1];
            r1 = r3[21];
            r0 = 1;
            r0 = r1 + r0;
            r3[21] = r0;
            r4 = globalThis;
            r5 = H.globalValue("setTimeout");
            r4 = make34514(r3);
            r4 = Reflect.apply(r5, r2, [r4, r6]);
            r3[20] = r4;
            block = 201; continue;
          case 193:
            r3 = r3[18];
            r3 = Reflect.apply(r3, r2, []);
          case 201:
            return r2;
          case 203:
            return r2;
        }
      }
    }, env);
  }

  // F37650
  function make37650(env) {
    return H.capture(function fn37650() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r8 = r4[1];
      r2 = void 0;
      r3 = Reflect.apply(r8, r2, []);
      if (!(r3)) {
        r7 = r4[2];
        r3 = r7.current;
        if (r3) {
          r5 = r4[3];
          r3 = r5.current;
          r6 = r4[0];
          if (!(!(r3 === r6))) {
            r3 = r4[23];
            if (!(typeof r3 === "function")) {
              r11 = "Trying to call a non-function";
              r3 = H.invalid(r11);
            }
            r3 = r4[20];
            r1 = null;
            if (!(!(r3 === r1))) {
              r1 = r4[21];
              r3 = env.p;
              r3 = r3[4];
              r9 = r3.length;
              if (!(r1 >= r9)) {
                r8 = Reflect.apply(r8, r2, []);
                if (!(r8)) {
                  r7 = r7.current;
                  if (r7) {
                    r5 = r5.current;
                    if (!(!(r5 === r6))) {
                      r1 = r4[21];
                      r6 = r3[r1];
                      r1 = r4[21];
                      r0 = 1;
                      r0 = r1 + r0;
                      r4[21] = r0;
                      r3 = globalThis;
                      r5 = H.globalValue("setTimeout");
                      r3 = make34514(r4);
                      r3 = Reflect.apply(r5, r2, [r3, r6]);
                      r4[20] = r3;
                    }
                  }
                }
              }
            }
            return r2;
          }
        }
      }
      return r2;
    }, env);
  }

  // F37651 · ?anon_0_
  function make37651(env) {
    return H.capture(function fn37651() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 768; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 6;
              r14 = 0;
              r13 = env.p;
              r12 = false;
              r11 = void 0;
              r10 = 4;
              r9 = 5;
              r8 = 7;
              if (r16 === r7) { block = 734; continue; }
            case 63:
              handler = 660;
              r2 = r4;
              r1[4] = r4;
              r16 = r1[1];
              if (r14 === r16) { block = 567; continue; }
              if (r5 === r16) { block = 530; continue; }
              if (r4 === r16) { block = 477; continue; }
              if (r7 === r16) { block = 387; continue; }
              if (r10 === r16) { block = 314; continue; }
              if (r9 === r16) { block = 241; continue; }
              if (r15 === r16) { block = 190; continue; }
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 134; continue; }
              r1[3] = r5;
              block = 194; continue;
            case 134:
              handler = 660;
              r1[3] = r14;
              r16 = r1[0];
              r17 = r16[7];
              r17.current = r12;
              r16 = r16[8];
              r16.current = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 181:
              handler = 660;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 190:
              handler = 660;
              r1[3] = r5;
            case 194:
              handler = 660;
              r1[3] = r14;
              r16 = r1[0];
              r17 = r16[7];
              r17.current = r12;
              r16 = r16[8];
              r16.current = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 241:
              handler = 660;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 258; continue; }
              r1[3] = r5;
              block = 391; continue;
            case 258:
              handler = 660;
              r1[3] = r14;
              r16 = r1[0];
              r17 = r16[7];
              r17.current = r12;
              r16 = r16[8];
              r16.current = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 305:
              handler = 660;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 314:
              handler = 660;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 331; continue; }
              r1[3] = r5;
              block = 481; continue;
            case 331:
              handler = 660;
              r1[3] = r14;
              r16 = r1[0];
              r17 = r16[7];
              r17.current = r12;
              r16 = r16[8];
              r16.current = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 378:
              handler = 660;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 387:
              handler = 660;
              r1[3] = r5;
            case 391:
              handler = 660;
              r16 = r1[0];
              r16 = r16[17];
              r17 = r16.current;
              r16 = r1[0];
              if (r17) { block = 421; continue; }
              r17 = r16[23];
              r17 = Reflect.apply(r17, r11, []);
              block = 429; continue;
            case 421:
              handler = 660;
              r16 = r16[18];
              r16 = Reflect.apply(r16, r11, []);
            case 429:
              handler = 660;
              r16 = r1[0];
              r1[3] = r10;
              r17 = r16[14];
              r16 = r16[0];
              r17 = Reflect.apply(r17, r11, [r16]);
              r1[1] = r8;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 477:
              handler = 660;
              r1[3] = r5;
            case 481:
              handler = 660;
              r16 = r1[0];
              r1[3] = r7;
              r17 = r16[13];
              r16 = r16[0];
              r17 = Reflect.apply(r17, r11, [r12, r16]);
              r1[1] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 530:
              handler = 660;
              r17 = r1[0];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r14;
              r18 = r17[7];
              r18.current = r12;
              r17 = r17[8];
              r17.current = r14;
              throw r16;
            case 567:
              handler = 660;
              if (r3 === r5) { block = 651; continue; }
              if (r3 === r4) { block = 632; continue; }
              r1[0] = r13;
              r1[3] = r5;
              r16 = r13[17];
              r16.current = r12;
              r1[3] = r4;
              r16 = r13[15];
              r17 = Reflect.apply(r16, r11, []);
              r1[1] = r10;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 632:
              handler = 660;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 651:
              handler = 660;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 660:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r14 === r16) { block = 725; continue; }
              if (r5 === r16) { block = 716; continue; }
              if (r4 === r16) { block = 707; continue; }
              if (r7 === r16) { block = 698; continue; }
              r1[1] = r15;
              block = 63; continue;
            case 698:
              handler = -1;
              r1[1] = r7;
              block = 63; continue;
            case 707:
              handler = -1;
              r1[1] = r4;
              block = 63; continue;
            case 716:
              handler = -1;
              r1[1] = r5;
              block = 63; continue;
            case 725:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 734:
              handler = -1;
              if (r3 === r5) { block = 766; continue; }
              if (r3 === r4) { block = 754; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 754:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 766:
              handler = -1;
              throw r0;
            case 768:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2568(void 0);
};
