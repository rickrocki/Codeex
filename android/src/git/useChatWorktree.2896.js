// Metro 2896 · useChatWorktree
module.exports = function(H) {
  // F2897
  function make2897(env) {
    return H.capture(function module2896(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatWorktree = make18697(scope);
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
      return void 0;
    }, env);
  }

  // F18697 · useChatWorktree
  function make18697(env) {
    return H.capture(function useChatWorktree(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      r8 = env;
      r6 = H.scope(env);
      r7 = arg1;
      r15 = r7.api;
      r6[0] = r15;
      r14 = r7.sessionId;
      r6[1] = r14;
      r22 = r7.enabled;
      r6[2] = r22;
      r18 = r7.running;
      r1 = void 0;
      r6[3] = r1;
      r6[4] = r1;
      r6[5] = r1;
      r6[6] = r1;
      r6[7] = r1;
      r6[8] = r1;
      r6[9] = r1;
      r6[10] = r1;
      r6[11] = r1;
      r6[12] = r1;
      r12 = r8[3];
      r7 = r12.useState;
      r5 = null;
      r9 = Reflect.apply(r7, r1, [r5]);
      r10 = r9;
      r7 = H.begin(r10);
      r9 = r10;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r11 = r7;
      r3 = r11 === r1;
      r11 = void 0;
      if (!(r3)) {
        r11 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r13 = r7;
        r2 = r13 === r1;
        r9 = void 0;
        r3 = r2;
        if (!(r2)) {
          r9 = r10;
          r3 = r2;
        }
      }
      r6[3] = r9;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r12.useState;
      r3 = false;
      r9 = Reflect.apply(r7, r1, [r3]);
      r10 = r9;
      r7 = H.begin(r10);
      r9 = r10;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r13 = r7;
      r2 = r13 === r1;
      r20 = void 0;
      if (!(r2)) {
        r20 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r13 = r7;
        r4 = r13 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r6[4] = r9;
      if (!(r2)) {
        H.close(r7, false);
      }
      r7 = r12.useState;
      r9 = Reflect.apply(r7, r1, [r5]);
      r13 = r9;
      r7 = H.begin(r13);
      r9 = r13;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r10 = r7;
      r2 = r10 === r1;
      r10 = void 0;
      if (!(r2)) {
        r10 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
        r16 = r7;
        r4 = r16 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r13;
          r2 = r4;
        }
      }
      r6[5] = r9;
      if (!(r2)) {
        H.close(r7, false);
      }
      r7 = r12.useState;
      r9 = Reflect.apply(r7, r1, [r3]);
      r16 = r9;
      r7 = H.begin(r16);
      r9 = r16;
      step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
      r9 = r7;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r13;
      }
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
        r17 = r7;
        r4 = r17 === r1;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r16;
          r2 = r4;
        }
      }
      r6[6] = r13;
      if (!(r2)) {
        H.close(r7, false);
      }
      r17 = r8[0];
      r16 = r8[1];
      r7 = r16[3];
      r7 = Reflect.apply(r17, r1, [r7]);
      r7 = r7.useChatPageLive;
      r21 = Reflect.apply(r7, r1, []);
      r6[7] = r21;
      r7 = r16[4];
      r7 = Reflect.apply(r17, r1, [r7]);
      r7 = r7.useT;
      r13 = Reflect.apply(r7, r1, []);
      r6[8] = r13;
      r7 = r12.useRef;
      r0 = 0;
      r7 = Reflect.apply(r7, r1, [r0]);
      r6[9] = r7;
      r7 = r12.useRef;
      r7 = Reflect.apply(r7, r1, [r5]);
      r6[10] = r7;
      r7 = r12.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r6[11] = r7;
      r23 = r12.useCallback;
      r19 = [];
      r19[0] = r15;
      r19[1] = r22;
      r19[2] = r14;
      r19[3] = r13;
      r7 = make29536(r6);
      r7 = Reflect.apply(r23, r1, [r7, r19]);
      r6[12] = r7;
      r24 = r12.useEffect;
      r23 = [];
      r23[0] = r15;
      r23[1] = r14;
      r19 = make29537(r6);
      r19 = Reflect.apply(r24, r1, [r19, r23]);
      r23 = r12.useEffect;
      r19 = [];
      r19[0] = r22;
      r19[1] = r21;
      r19[2] = r7;
      r19[3] = r18;
      r19[4] = r14;
      r18 = make29538(r6);
      r18 = Reflect.apply(r23, r1, [r18, r19]);
      r18 = r16[3];
      r18 = Reflect.apply(r17, r1, [r18]);
      r19 = r18.useLiveInterval;
      r18 = 0;
      if (r22) {
        r18 = 0;
        if (r21) {
          r18 = 0;
          if (r20) {
            r16 = r16[7];
            r16 = Reflect.apply(r17, r1, [r16]);
            r16 = r16.worktreePollMs;
            r18 = Reflect.apply(r16, r1, [r11]);
          }
        }
      }
      r17 = "chat-worktree";
      r16 = make29539(r6);
      r16 = Reflect.apply(r19, r1, [r18, r16, r17]);
      r12 = r12.useCallback;
      r6 = H.scope(r6);
      r6[0] = r1;
      r8 = r8[2];
      r16 = r8.default;
      r8 = make35351(r6);
      r8 = Reflect.apply(r16, r1, [r8]);
      r6[0] = r8;
      r8 = [];
      r8[0] = r15;
      r8[1] = r7;
      r8[2] = r14;
      r8[3] = r13;
      r6 = make35352(r6);
      r8 = Reflect.apply(r12, r1, [r6, r8]);
      r6 = {state: null, error: null, busy: null, act: null, refresh: null};
      r6.state = r11;
      r6.error = r10;
      r6.busy = r9;
      r6.act = r8;
      r6.refresh = r7;
      return r6;
    }, env);
  }

  // F29536
  function make29536(env) {
    return H.capture(function fn29536() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[2];
            if (!r1) { block = 17; continue; }
            r5 = r2[1];
            if (r5) { block = 36; continue; }
          case 17:
            r1 = globalThis;
            r3 = H.globalValue("Promise");
            r1 = r3.resolve;
            r1 = Reflect.apply(r1, r3, []);
            return r1;
          case 36:
            r1 = r2[10];
            r3 = r1.current;
            if (r3) { block = 160; continue; }
            r3 = H.scope(env);
            r4 = r2[9];
            r4 = r4.current;
            r3[0] = r4;
            r4 = env.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[5];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.loadWorktree;
            r2 = r2[0];
            r5 = Reflect.apply(r4, r0, [r2, r5]);
            r4 = r5.then;
            r2 = make35347(r3);
            r5 = Reflect.apply(r4, r5, [r2]);
            r4 = r5.catch;
            r2 = make35348(r3);
            r5 = Reflect.apply(r4, r5, [r2]);
            r4 = r5.finally;
            r2 = make35349(r3);
            r2 = Reflect.apply(r4, r5, [r2]);
            r3[1] = r2;
            r1.current = r2;
            return r2;
          case 160:
            r1 = r1.current;
            return r1;
        }
      }
    }, env);
  }

  // F29537
  function make29537(env) {
    return H.capture(function fn29537() {
      const value = env[9];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      const value3 = env[10];
      value3.current = null;
      const value4 = env[3];
      value4(null);
      const value5 = env[4];
      value5(false);
      const value6 = env[5];
      value6(null);
      const value7 = env[6];
      value7(false);
      const value8 = env[11];
      value8.current = false;
      return make35350(env);
    }, env);
  }

  // F29538
  function make29538(env) {
    return H.capture(function fn29538() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[7];
      if (r2) {
        r2 = r1[2];
        if (r2) {
          r2 = r1[1];
          if (r2) {
            r1 = r1[12];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29539
  function make29539(env) {
    return H.capture(function fn29539() {
      const value = env[12];
      value();
      return void 0;
    }, env);
  }

  // F35347
  function make35347(env) {
    return H.capture(function fn35347(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[0];
      r2 = env.p;
      r3 = r2[9];
      r3 = r3.current;
      if (!(!(r4 === r3))) {
        r3 = arg1;
        r4 = r2[4];
        r5 = r3.capabilities;
        r5 = r5.available;
        r1 = void 0;
        r0 = true;
        r0 = r5 === r0;
        r4 = Reflect.apply(r4, r1, [r0]);
        r4 = r2[3];
        r3 = r3.worktree;
        r3 = Reflect.apply(r4, r1, [r3]);
        r2 = r2[5];
        r0 = null;
        r2 = Reflect.apply(r2, r1, [r0]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35348
  function make35348(env) {
    return H.capture(function fn35348(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r1 = H.scope(r2);
      r3 = arg1;
      r1[0] = r3;
      r3 = env;
      r4 = r3[0];
      r3 = r2[9];
      r3 = r3.current;
      if (!(!(r4 === r3))) {
        r2 = r2[3];
        r0 = void 0;
        r1 = make37912(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35349
  function make35349(env) {
    return H.capture(function fn35349() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r1 = r1[10];
      r3 = r1.current;
      r2 = env;
      r2 = r2[1];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35350
  function make35350(env) {
    return H.capture(function fn35350() {
      const value = env[9];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      return void 0;
    }, env);
  }

  // F35351
  function make35351(env) {
    return H.capture(function fn35351(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37913(scope));
    }, env);
  }

  // F35352
  function make35352(env) {
    return H.capture(function fn35352(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F37912
  function make37912(env) {
    return H.capture(function fn37912(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      if (r1) {
        r4 = env;
        r2 = env.p;
        r3 = r2[5];
        r5 = env.p.p;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[6];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.failureText;
        r4 = r4[0];
        r2 = r2[8];
        r2 = Reflect.apply(r5, r0, [r4, r2]);
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F37913 · ?anon_0_
  function make37913(env) {
    return H.capture(function fn37913(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1040; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = void 0;
              r13 = null;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = 5;
              r8 = 4;
              if (r17 === r7) { block = 1006; continue; }
            case 65:
              handler = 958;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 746; continue; }
              if (r5 === r17) { block = 677; continue; }
              if (r4 === r17) { block = 528; continue; }
              if (r7 === r17) { block = 386; continue; }
              if (r8 === r17) { block = 204; continue; }
              if (r3 === r5) { block = 195; continue; }
              if (!(r3 === r4)) { block = 219; continue; }
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[0];
              r17 = r17.p;
              r17 = r17[9];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 176; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r18 = r17[11];
              r18.current = r10;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
            case 176:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 195:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 204:
              handler = 958;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 298; continue; }
              r1[4] = r5;
            case 219:
              handler = 958;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[0];
              r17 = r17.p;
              r17 = r17[9];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 279; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r18 = r17[11];
              r18.current = r10;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
            case 279:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 298:
              handler = 958;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[0];
              r17 = r17.p;
              r17 = r17[9];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 358; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r18 = r17[11];
              r18.current = r10;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
            case 358:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 377:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 386:
              handler = 958;
              if (r3 === r5) { block = 519; continue; }
              if (r3 === r4) { block = 440; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[12];
              r18 = Reflect.apply(r17, r14, []);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 440:
              handler = 958;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[0];
              r17 = r17.p;
              r17 = r17[9];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 500; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r18 = r17[11];
              r18.current = r10;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
            case 500:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 519:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 528:
              handler = 958;
              r18 = r1[1];
              r17 = r1[2];
              r19 = r1[3];
              r6 = r19;
              r1[4] = r5;
              r18[1] = r19;
              r18 = r18[0];
              r17 = r17.p;
              r17 = r17[9];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 634; continue; }
              r19 = r1[1];
              r20 = r1[2];
              r17 = r20.p;
              r18 = r17[5];
              r20 = r20.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r14, [r20]);
              r20 = r20.failureText;
              r19 = r19[1];
              r17 = r17[8];
              r17 = Reflect.apply(r20, r14, [r19, r17]);
              r17 = Reflect.apply(r18, r14, [r17]);
            case 634:
              handler = 958;
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[12];
              r18 = Reflect.apply(r17, r14, []);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 677:
              handler = 958;
              r19 = r1[1];
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r19 = r19[0];
              r18 = r18.p;
              r18 = r18[9];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 744; continue; }
              r18 = r1[2];
              r18 = r18.p;
              r19 = r18[11];
              r19.current = r10;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r14, [r10]);
            case 744:
              handler = 958;
              throw r17;
            case 746:
              handler = 958;
              if (r3 === r5) { block = 949; continue; }
              if (r3 === r4) { block = 930; continue; }
              r1[2] = r12;
              r18 = H.scope(null);
              r1[1] = r18;
              r20 = r1[0];
              r18[0] = r14;
              r17 = r11[11];
              r17 = r17.current;
              if (r17) { block = 911; continue; }
              r19 = r11[1];
              if (!r19) { block = 911; continue; }
              r17 = r11[11];
              r17.current = r15;
              r17 = r11[6];
              r17 = Reflect.apply(r17, r14, [r15]);
              r17 = r11[5];
              r17 = Reflect.apply(r17, r14, [r13]);
              r17 = r11[9];
              r17 = r17.current;
              r18[0] = r17;
              r1[4] = r4;
              r17 = r12.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.worktreeAction;
              r17 = r11[0];
              r18 = Reflect.apply(r18, r14, [r17, r19, r20]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 911:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 930:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 949:
              handler = 958;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 958:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 997; continue; }
              if (r5 === r17) { block = 988; continue; }
              r1[5] = r4;
              block = 65; continue;
            case 988:
              handler = -1;
              r1[5] = r5;
              block = 65; continue;
            case 997:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1006:
              handler = -1;
              if (r3 === r5) { block = 1038; continue; }
              if (r3 === r4) { block = 1026; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1026:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1038:
              handler = -1;
              throw r0;
            case 1040:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  return make2897(void 0);
};
