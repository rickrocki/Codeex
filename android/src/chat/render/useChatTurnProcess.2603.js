// Metro 2603 · useChatTurnProcess
module.exports = function(H) {
  // F2604
  function make2604(env) {
    return H.capture(function module2603(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17594(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatTurnProcess = make17593(scope);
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

  // F17593 · useChatTurnProcess
  function make17593(env) {
    return H.capture(function useChatTurnProcess(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r16 = H.scope(env);
            r8 = arg1;
            r14 = r6[0];
            r5 = r6[1];
            r7 = r5[2];
            r2 = void 0;
            r7 = Reflect.apply(r14, r2, [r7]);
            r7 = r7.c;
            r0 = 17;
            r7 = Reflect.apply(r7, r2, [r0]);
            r17 = r8.sessionId;
            r16[0] = r17;
            r19 = r8.runningProcessId;
            r16[1] = r19;
            r6 = r6[2];
            r8 = r6.useState;
            r4 = null;
            r9 = Reflect.apply(r8, r2, [r4]);
            r10 = r9;
            r8 = H.begin(r10);
            r9 = r10;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r9 = r8;
            r1 = r9 === r2;
            r9 = void 0;
            if (r1) { block = 104; continue; }
            r9 = r11;
          case 104:
            r12 = void 0;
            if (r1) { block = 134; continue; }
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r11 = r8;
            r3 = r11 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 134; continue; }
            r12 = r10;
            r1 = r3;
          case 134:
            r16[2] = r12;
            if (r1) { block = 144; continue; }
            H.close(r8, false);
          case 144:
            r8 = r7[0];
            if (!(r8 === r19)) { block = 158; continue; }
            r8 = r7[1];
            block = 179; continue;
          case 158:
            r10 = make28015(r16);
            r0 = 0;
            r7[r0] = r19;
            r0 = 1;
            r7[r0] = r10;
            r8 = r10;
          case 179:
            r10 = r7[2];
            if (!(r10 === r17)) { block = 197; continue; }
            r13 = r7[3];
            r11 = r7[4];
            block = 237; continue;
          case 197:
            r10 = make28016(r16);
            r15 = [];
            r15[0] = r17;
            r0 = 2;
            r7[r0] = r17;
            r0 = 3;
            r7[r0] = r10;
            r0 = 4;
            r7[r0] = r15;
            r11 = r15;
            r13 = r10;
          case 237:
            r10 = r6.useEffect;
            r10 = Reflect.apply(r10, r2, [r13, r11]);
            r10 = r6.useState;
            r10 = Reflect.apply(r10, r2, [r4]);
            r15 = r10;
            r11 = H.begin(r15);
            r10 = r15;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r10 = r11;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 286; continue; }
            r10 = r13;
          case 286:
            r13 = void 0;
            if (r1) { block = 316; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r18 = r11;
            r3 = r18 === r2;
            r13 = void 0;
            r1 = r3;
            if (r3) { block = 316; continue; }
            r13 = r15;
            r1 = r3;
          case 316:
            r16[3] = r13;
            if (r1) { block = 326; continue; }
            H.close(r11, false);
          case 326:
            r13 = r6.default;
            r11 = r13.useRef;
            r11 = Reflect.apply(r11, r13, [r4]);
            r16[4] = r11;
            r11 = r7[5];
            if (!(r11 === r19)) { block = 371; continue; }
            r11 = r7[6];
            if (!(r11 === r17)) { block = 371; continue; }
            r15 = r7[7];
            r13 = r7[8];
            block = 422; continue;
          case 371:
            r11 = make28017(r16);
            r18 = [];
            r18[0] = r19;
            r18[1] = r17;
            r0 = 5;
            r7[r0] = r19;
            r0 = 6;
            r7[r0] = r17;
            r0 = 7;
            r7[r0] = r11;
            r0 = 8;
            r7[r0] = r18;
            r13 = r18;
            r15 = r11;
          case 422:
            r11 = r6.useEffect;
            r11 = Reflect.apply(r11, r2, [r15, r13]);
            r11 = r7[9];
            if (!(r11 === r17)) { block = 451; continue; }
            r13 = r7[10];
            r11 = r7[11];
            block = 488; continue;
          case 451:
            r15 = make28018(r16);
            r16 = make28019(r16);
            r0 = 9;
            r7[r0] = r17;
            r0 = 10;
            r7[r0] = r15;
            r0 = 11;
            r7[r0] = r16;
            r11 = r16;
            r13 = r15;
          case 488:
            r6 = r6.useSyncExternalStore;
            r5 = r5[4];
            r5 = Reflect.apply(r14, r2, [r5]);
            r5 = r5.subscribeExtensionCards;
            r11 = Reflect.apply(r6, r2, [r5, r13, r11]);
            r5 = r7[12];
            if (!(r5 === r11)) { block = 554; continue; }
            r5 = r7[13];
            if (!(r5 === r10)) { block = 554; continue; }
            r5 = r7[14];
            if (!(r5 === r9)) { block = 554; continue; }
            r5 = r7[15];
            if (!(r5 === r8)) { block = 554; continue; }
            r5 = r7[16];
            block = 622; continue;
          case 554:
            r6 = {openProcessId: null, setOpenProcessId: null, toggleProcess: null, carriedSteps: null, cardOverrides: null};
            r6.openProcessId = r9;
            r6.setOpenProcessId = r12;
            r6.toggleProcess = r8;
            r6.carriedSteps = r10;
            r6.cardOverrides = r11;
            r0 = 12;
            r7[r0] = r11;
            r0 = 13;
            r7[r0] = r10;
            r0 = 14;
            r7[r0] = r9;
            r0 = 15;
            r7[r0] = r8;
            r0 = 16;
            r7[r0] = r6;
            r5 = r6;
          case 622:
            return r5;
        }
      }
    }, env);
  }

  // F17594 · _temp
  function make17594(env) {
    return H.capture(function _temp(arg1) {
      return arg1.step;
    }, env);
  }

  // F28015 · t1
  function make28015(env) {
    return H.capture(function t1() {
      const value = env[2];
      const value2 = make34608(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F28016 · t2
  function make28016(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_resetLiveSteps = value4.resetLiveSteps;
      const value5 = env[0];
      get_resetLiveSteps(value5);
      return void 0;
    }, env);
  }

  // F28017 · t4
  function make28017(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[4];
      r5 = r4.current;
      r3 = r2[1];
      r4.current = r3;
      r1 = null;
      if (!(r5 === r1)) {
        if (!(!(r3 === r1))) {
          r3 = env.p;
          r6 = r3[0];
          r4 = r3[1];
          r4 = r4[3];
          r1 = void 0;
          r4 = Reflect.apply(r6, r1, [r4]);
          r6 = r4.liveStepsSnapshot;
          r4 = r2[0];
          r6 = Reflect.apply(r6, r1, [r4]);
          r4 = r6.map;
          r3 = r3[3];
          r4 = Reflect.apply(r4, r6, [r3]);
          r3 = r4.length;
          r0 = 0;
          if (!(!(r3 > r0))) {
            r3 = r2[3];
            r2 = {id: null, steps: null};
            r2.id = r5;
            r2.steps = r4;
            r2 = Reflect.apply(r3, r1, [r2]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28018 · t6
  function make28018(env) {
    return H.capture(function t6() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_extensionCardOverrides = value4.extensionCardOverrides;
      const value5 = env[0];
      return get_extensionCardOverrides(value5);
    }, env);
  }

  // F28019 · t7
  function make28019(env) {
    return H.capture(function t7() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_extensionCardOverrides = value4.extensionCardOverrides;
      const value5 = env[0];
      return get_extensionCardOverrides(value5);
    }, env);
  }

  // F34608
  function make34608(env) {
    return H.capture(function fn34608(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(r2 === r0)) {
        r3 = arg1;
        r1 = null;
        if (!(r3 === r2)) {
          r1 = r2;
        }
        return r1;
      }
      return r0;
    }, env);
  }

  return make2604(void 0);
};
