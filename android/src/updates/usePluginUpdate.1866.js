// Metro 1866 · usePluginUpdate
module.exports = function(H) {
  // F1867
  function make1867(env) {
    return H.capture(function module1866(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePluginUpdate = make12995(scope);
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
      scope[4] = 2000;
      scope[5] = 360000;
      scope[6] = make12996(void 0);
      return void 0;
    }, env);
  }

  // F12995 · usePluginUpdate
  function make12995(env) {
    return H.capture(function usePluginUpdate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r8 = env;
      r7 = H.scope(env);
      r17 = arg1;
      r7[0] = r17;
      r6 = r8[0];
      r5 = r8[1];
      r5 = r5[3];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.useT;
      r19 = Reflect.apply(r5, r1, []);
      r7[1] = r19;
      r18 = r8[3];
      r6 = r18.useState;
      r5 = "idle";
      r9 = Reflect.apply(r6, r1, [r5]);
      r10 = r9;
      r6 = H.begin(r10);
      r9 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r11 = r6;
      r3 = r11 === r1;
      r12 = void 0;
      if (!(r3)) {
        r12 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r11 = r6;
        r2 = r11 === r1;
        r9 = void 0;
        r3 = r2;
        if (!(r2)) {
          r9 = r10;
          r3 = r2;
        }
      }
      r7[2] = r9;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r18.useState;
      r3 = null;
      r9 = Reflect.apply(r6, r1, [r3]);
      r10 = r9;
      r6 = H.begin(r10);
      r9 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r11 = r6;
      r2 = r11 === r1;
      r15 = void 0;
      if (!(r2)) {
        r15 = r9;
      }
      r7[3] = r15;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r11 = r6;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[4] = r9;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r18.useState;
      r9 = Reflect.apply(r6, r1, [r3]);
      r10 = r9;
      r6 = H.begin(r10);
      r9 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r11 = r6;
      r2 = r11 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r11 = r6;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[5] = r9;
      if (!(r2)) {
        H.close(r6, false);
      }
      r9 = r18.useState;
      r6 = "";
      r9 = Reflect.apply(r9, r1, [r6]);
      r10 = r9;
      r6 = H.begin(r10);
      r9 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r11 = r6;
      r2 = r11 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r11 = r6;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[6] = r9;
      if (!(r2)) {
        H.close(r6, false);
      }
      r9 = r18.useState;
      r6 = "ok";
      r9 = Reflect.apply(r9, r1, [r6]);
      r10 = r9;
      r6 = H.begin(r10);
      r9 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r11 = r6;
      r2 = r11 === r1;
      r11 = void 0;
      if (!(r2)) {
        r11 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r16 = r6;
        r4 = r16 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[7] = r9;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r18.useState;
      r6 = Reflect.apply(r6, r1, [r3]);
      r16 = r6;
      r9 = H.begin(r16);
      r6 = r16;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r3 = r6 === r1;
      r6 = void 0;
      if (!(r3)) {
        r6 = r10;
      }
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
        r20 = r9;
        r2 = r20 === r1;
        r10 = void 0;
        r3 = r2;
        if (!(r2)) {
          r10 = r16;
          r3 = r2;
        }
      }
      r7[8] = r10;
      if (!(r3)) {
        H.close(r9, false);
      }
      r9 = r18.useRef;
      r0 = 0;
      r9 = Reflect.apply(r9, r1, [r0]);
      r7[9] = r9;
      r9 = r18.useRef;
      r3 = true;
      r9 = Reflect.apply(r9, r1, [r3]);
      r7[10] = r9;
      r9 = r18.useRef;
      r3 = false;
      r16 = Reflect.apply(r9, r1, [r3]);
      r7[11] = r16;
      r20 = r18.useEffect;
      r10 = [];
      r9 = make24129(r7);
      r9 = Reflect.apply(r20, r1, [r9, r10]);
      r20 = r18.useCallback;
      r10 = [];
      r9 = make24130(r7);
      r20 = Reflect.apply(r20, r1, [r9, r10]);
      r7[12] = r20;
      r21 = r18.useCallback;
      r8 = r8[2];
      r10 = r8.default;
      r9 = make24131(r7);
      r10 = Reflect.apply(r10, r1, [r9]);
      r9 = [];
      r9[0] = r17;
      r9[1] = r20;
      r9[2] = r19;
      r10 = Reflect.apply(r21, r1, [r10, r9]);
      r7[13] = r10;
      r22 = r18.useEffect;
      r21 = [];
      r21[0] = r10;
      r9 = make24132(r7);
      r9 = Reflect.apply(r22, r1, [r9, r21]);
      r22 = r18.useCallback;
      r21 = r8.default;
      r9 = make24133(r7);
      r21 = Reflect.apply(r21, r1, [r9]);
      r9 = [];
      r9[0] = r17;
      r9[1] = r10;
      r9[2] = r20;
      r9[3] = r19;
      r9 = Reflect.apply(r22, r1, [r21, r9]);
      r23 = r18.useCallback;
      r22 = r8.default;
      r21 = make24134(r7);
      r22 = Reflect.apply(r22, r1, [r21]);
      r21 = [];
      r21[0] = r17;
      r21 = Reflect.apply(r23, r1, [r22, r21]);
      r7[14] = r21;
      r24 = r18.useEffect;
      r23 = [];
      r23[0] = r17;
      r23[1] = r21;
      r22 = make24135(r7);
      r22 = Reflect.apply(r24, r1, [r22, r23]);
      r18 = r18.useCallback;
      r8 = r8.default;
      r7 = make24136(r7);
      r8 = Reflect.apply(r8, r1, [r7]);
      r7 = [];
      r7[0] = r17;
      r7[1] = r10;
      r7[2] = r21;
      r7[3] = r20;
      r7[4] = r15;
      r7[5] = r19;
      r8 = Reflect.apply(r18, r1, [r8, r7]);
      r7 = globalThis;
      r7 = H.globalValue("Boolean");
      r7 = Reflect.apply(r7, r1, [r17]);
      if (r7) {
        r16 = r16.current;
        r7 = !r16;
      }
      if (r7) {
        r16 = "ready";
        r1 = r12 === r16;
        if (!(r1)) {
          r1 = r12 === r5;
        }
        r7 = r1;
      }
      r5 = {phase: null, status: null, update: null, text: null, textKind: null, busy: null, refresh: null, check: null, apply: null, canApply: null, failure: null};
      r5.phase = r12;
      r5.status = r15;
      r5.update = r14;
      r5.text = r13;
      r5.textKind = r11;
      r11 = "installing";
      r1 = r12 === r11;
      if (!(r1)) {
        r11 = "reconnecting";
        r1 = r12 === r11;
      }
      if (!(r1)) {
        r11 = "loading";
        r1 = r12 === r11;
      }
      r5.busy = r1;
      r5.refresh = r10;
      r5.check = r9;
      r5.apply = r8;
      r5.canApply = r7;
      r5.failure = r6;
      return r5;
    }, env);
  }

  // F12996 · sleep
  function make12996(env) {
    return H.capture(function sleep(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make24137(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F24129
  function make24129(env) {
    return H.capture(function fn24129() {
      return make32550(env);
    }, env);
  }

  // F24130
  function make24130(env) {
    return H.capture(function fn24130(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = "ok";
      }
      r2 = env;
      r3 = r2[10];
      r3 = r3.current;
      if (!(r3)) {
        return r1;
      }
      r4 = arg1;
      r3 = r2[6];
      r3 = Reflect.apply(r3, r1, [r4]);
      r3 = r2[7];
      r3 = Reflect.apply(r3, r1, [r5]);
      r3 = "error";
      if (!(!(r5 === r3))) {
        r5 = r2[9];
        r3 = r5.current;
        r0 = 1;
        r3 = r3 + r0;
        r5.current = r3;
        r3 = r2[8];
        r2 = {id: null, text: null};
        r5 = r5.current;
        r2.id = r5;
        r2.text = r4;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F24131
  function make24131(env) {
    return H.capture(function fn24131() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32551(scope));
    }, env);
  }

  // F24132
  function make24132(env) {
    return H.capture(function fn24132() {
      const value = env[13];
      value();
      return void 0;
    }, env);
  }

  // F24133
  function make24133(env) {
    return H.capture(function fn24133() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make32552(scope));
    }, env);
  }

  // F24134
  function make24134(env) {
    return H.capture(function fn24134() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32553(scope));
    }, env);
  }

  // F24135
  function make24135(env) {
    return H.capture(function fn24135() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[0];
      r1 = void 0;
      if (!(r2)) {
        return r1;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r5 = H.globalValue("setTimeout");
      r0 = 3000;
      r4 = make32554(r3);
      r4 = Reflect.apply(r5, r1, [r4, r0]);
      r2[0] = r4;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[5];
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.onAppResume;
      r3 = make32555(r3);
      r3 = Reflect.apply(r4, r1, [r3]);
      r2[1] = r3;
      r2 = make32556(r2);
      return r2;
    }, env);
  }

  // F24136
  function make24136(env) {
    return H.capture(function fn24136() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32557(scope));
    }, env);
  }

  // F24137
  function make24137(env) {
    return H.capture(function fn24137(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[0];
      global_setTimeout(arg1, value);
      return void 0;
    }, env);
  }

  // F32550
  function make32550(env) {
    return H.capture(function fn32550() {
      const value = env[10];
      value.current = false;
      return void 0;
    }, env);
  }

  // F32551 · ?anon_0_
  function make32551(env) {
    return H.capture(function fn32551() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 581; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = "ready";
              r9 = "svc.pluginUse.readFailed";
              r8 = "error";
              if (r14 === r7) { block = 547; continue; }
            case 61:
              handler = 512;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 374; continue; }
              if (r5 === r14) { block = 217; continue; }
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 185; continue; }
              r15 = r1[0];
              r14 = r1[1];
              r15[0] = r0;
              r14 = r14[10];
              r14 = r14.current;
              if (r14) { block = 141; continue; }
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 141:
              handler = 512;
              r15 = r1[0];
              r14 = r1[1];
              r16 = r14[4];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r14[2];
              r14 = make36911(r12);
              r14 = Reflect.apply(r15, r12, [r14]);
              r1[3] = r13;
              block = 355; continue;
            case 185:
              handler = 512;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 208:
              handler = 512;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 217:
              handler = 512;
              r16 = r1[0];
              r14 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r13;
              r16[1] = r15;
              r14 = r14[10];
              r14 = r14.current;
              if (r14) { block = 271; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 271:
              handler = 512;
              r17 = r1[0];
              r18 = r1[1];
              r14 = r18[2];
              r14 = Reflect.apply(r14, r12, [r10]);
              r15 = r18[12];
              r16 = r18[1];
              r14 = {error: null};
              r18 = r18.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r12, [r18]);
              r18 = r18.errMsg;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r12, [r17, r16]);
              r14.error = r17;
              r14 = Reflect.apply(r16, r12, [r9, r14]);
              r14 = Reflect.apply(r15, r12, [r14, r8]);
            case 355:
              handler = 512;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 374:
              handler = 512;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 484; continue; }
              r1[1] = r11;
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r12;
              r15 = r11[0];
              if (r15) { block = 429; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 429:
              handler = 512;
              r16 = r11[2];
              r14 = make36910(r12);
              r14 = Reflect.apply(r16, r12, [r14]);
              r1[3] = r5;
              r14 = r15.pluginUpdateStatus;
              r15 = Reflect.apply(r14, r15, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 484:
              handler = 512;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 503:
              handler = 512;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 512:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 538; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 538:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 547:
              handler = -1;
              if (r3 === r5) { block = 579; continue; }
              if (r3 === r4) { block = 567; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 567:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 579:
              handler = -1;
              throw r0;
            case 581:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32552 · ?anon_0_
  function make32552(env) {
    return H.capture(function fn32552() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 710; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = "loading";
              r17 = void 0;
              r16 = env.p;
              r15 = "ready";
              r14 = "svc.pluginUse.checkFailed";
              r13 = "error";
              r12 = "svc.pluginUse.newVersion";
              r11 = "ok";
              r10 = "";
              r9 = null;
              r8 = "svc.pluginUse.upToDate";
              if (r20 === r7) { block = 676; continue; }
            case 83:
              handler = 641;
              r2 = r4;
              r1[6] = r4;
              r20 = r1[5];
              if (r19 === r20) { block = 511; continue; }
              if (r5 === r20) { block = 350; continue; }
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 318; continue; }
              r21 = r1[1];
              r20 = r1[2];
              r21[0] = r0;
              r20 = r20[10];
              r20 = r20.current;
              if (r20) { block = 169; continue; }
              r1[4] = r19;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 169:
              handler = 641;
              r20 = r1[1];
              r21 = r1[2];
              r23 = r21[5];
              r22 = r20[0];
              r22 = Reflect.apply(r23, r17, [r22]);
              r21 = r21[13];
              r21 = Reflect.apply(r21, r17, []);
              r20 = r20[0];
              r20 = r20.updateAvailable;
              if (r20) { block = 236; continue; }
              r20 = r1[2];
              r21 = r20[12];
              r20 = r20[1];
              r20 = Reflect.apply(r20, r17, [r8]);
              r20 = Reflect.apply(r21, r17, [r20, r11]);
              block = 309; continue;
            case 236:
              handler = 641;
              r20 = r1[1];
              r22 = r1[2];
              r21 = r22[12];
              r22 = r22[1];
              r20 = r20[0];
              r20 = r20.latestVersion;
              r1[0] = r20;
              if (!(r20 == r9)) { block = 274; continue; }
              r1[0] = r10;
            case 274:
              handler = 641;
              r20 = {version: null};
              r23 = r1[0];
              r20.version = r23;
              r22 = Reflect.apply(r22, r17, [r12, r20]);
              r20 = r22.trim;
              r20 = Reflect.apply(r20, r22, []);
              r20 = Reflect.apply(r21, r17, [r20, r11]);
            case 309:
              handler = 641;
              r1[4] = r19;
              block = 492; continue;
            case 318:
              handler = 641;
              r1[4] = r19;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 341:
              handler = 641;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 350:
              handler = 641;
              r22 = r1[1];
              r20 = r1[2];
              r21 = r1[3];
              r6 = r21;
              r1[4] = r19;
              r22[1] = r21;
              r20 = r20[10];
              r20 = r20.current;
              if (r20) { block = 404; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 404:
              handler = 641;
              r24 = r1[1];
              r23 = r1[2];
              r20 = r23[2];
              r20 = Reflect.apply(r20, r17, [r15]);
              r21 = r23[12];
              r22 = r23[1];
              r20 = {error: null};
              r25 = r23.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r17, [r25]);
              r25 = r25.errMsg;
              r24 = r24[1];
              r23 = r23[1];
              r23 = Reflect.apply(r25, r17, [r24, r23]);
              r20.error = r23;
              r20 = Reflect.apply(r22, r17, [r14, r20]);
              r20 = Reflect.apply(r21, r17, [r20, r13]);
            case 492:
              handler = 641;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 511:
              handler = 641;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 613; continue; }
              r1[2] = r16;
              r20 = H.scope(null);
              r1[1] = r20;
              r20[0] = r17;
              r21 = r16[0];
              if (r21) { block = 563; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 563:
              handler = 641;
              r20 = r16[2];
              r20 = Reflect.apply(r20, r17, [r18]);
              r1[4] = r5;
              r20 = r21.pluginUpdateCheck;
              r21 = Reflect.apply(r20, r21, []);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 613:
              handler = 641;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 632:
              handler = 641;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 641:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[3] = r20;
              r20 = r1[4];
              if (r19 === r20) { block = 667; continue; }
              r1[5] = r5;
              block = 83; continue;
            case 667:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 676:
              handler = -1;
              if (r3 === r5) { block = 708; continue; }
              if (r3 === r4) { block = 696; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 696:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 708:
              handler = -1;
              throw r0;
            case 710:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32553 · ?anon_0_
  function make32553(env) {
    return H.capture(function fn32553() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 377; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 343; continue; }
            case 49:
              handler = 315;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 182; continue; }
              if (r5 === r6) { block = 159; continue; }
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 127; continue; }
              r11 = r1[0];
              r6 = r1[1];
              r11[0] = r0;
              r6 = r6[10];
              r6 = r6.current;
              if (!r6) { block = 121; continue; }
              r6 = r1[0];
              r11 = r1[1];
              r11 = r11[5];
              r6 = r6[0];
              r6 = Reflect.apply(r11, r8, [r6]);
            case 121:
              handler = 315;
              r1[2] = r10;
              block = 163; continue;
            case 127:
              handler = 315;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 150:
              handler = 315;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 159:
              handler = 315;
              r1[2] = r10;
            case 163:
              handler = 315;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 182:
              handler = 315;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 287; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r11 = r9[0];
              if (!r11) { block = 227; continue; }
              r6 = r9[10];
              r6 = r6.current;
              if (r6) { block = 246; continue; }
            case 227:
              handler = 315;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 246:
              handler = 315;
              r1[2] = r5;
              r6 = r11.pluginUpdateCheck;
              r11 = Reflect.apply(r6, r11, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 287:
              handler = 315;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 306:
              handler = 315;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 315:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 334; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 334:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 343:
              handler = -1;
              if (r3 === r5) { block = 375; continue; }
              if (r3 === r4) { block = 363; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 363:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 375:
              handler = -1;
              throw r0;
            case 377:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32554
  function make32554(env) {
    return H.capture(function fn32554() {
      const value = env[14];
      value();
      return void 0;
    }, env);
  }

  // F32555
  function make32555(env) {
    return H.capture(function fn32555() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[5];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.isAppActive;
      r1 = Reflect.apply(r1, r0, []);
      if (r1) {
        r1 = env;
        r1 = r1[14];
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F32556
  function make32556(env) {
    return H.capture(function fn32556() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      global_clearTimeout(value);
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  // F32557 · ?anon_0_
  function make32557(env) {
    return H.capture(function fn32557() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54;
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
              if (r0 === r4) { block = 2613; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r35 = r2;
              r7 = 3;
              r5 = 1;
              r34 = 5;
              r33 = 0;
              r32 = true;
              r31 = "installing";
              r30 = void 0;
              r29 = "svc.pluginUse.installing";
              r28 = "ok";
              r27 = env.p;
              r26 = "ready";
              r25 = "svc.pluginUse.notStarted";
              r24 = "error";
              r23 = "svc.pluginUse.failed";
              r22 = false;
              r21 = 4;
              r20 = null;
              r19 = 7;
              r18 = globalThis;
              r17 = "svc.pluginUse.updated";
              r16 = "svc.pluginUse.nothingToInstall";
              r15 = "failed";
              r14 = "updated";
              r13 = "svc.pluginUse.timeout";
              r12 = "svc.pluginUse.timeoutToast";
              r11 = "pending";
              r10 = 6;
              r9 = "svc.pluginUse.restarting";
              r8 = "reconnecting";
              if (r35 === r7) { block = 2579; continue; }
            case 135:
              handler = 2518;
              r2 = r4;
              r1[5] = r4;
              r35 = r1[4];
              if (r33 === r35) { block = 2305; continue; }
              if (r5 === r35) { block = 2036; continue; }
              if (r4 === r35) { block = 1718; continue; }
              if (r7 === r35) { block = 1077; continue; }
              if (r21 === r35) { block = 949; continue; }
              if (r34 === r35) { block = 792; continue; }
              if (r10 === r35) { block = 249; continue; }
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 217; continue; }
              r35 = r1[0];
              r35[5] = r0;
              r1[3] = r33;
              block = 1081; continue;
            case 217:
              handler = 2518;
              r1[3] = r33;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 240:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 249:
              handler = 2518;
              if (r3 === r5) { block = 783; continue; }
              if (r3 === r4) { block = 760; continue; }
              r36 = r1[0];
              r36[3] = r0;
              r1[3] = r33;
              r35 = r1[1];
              r36[2] = r33;
              r35 = r35[10];
              r35 = r35.current;
              if (r35) { block = 314; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 314:
              handler = 2518;
              r35 = r1[0];
              r36 = r1[1];
              r38 = r36[4];
              r37 = r35[3];
              r37 = Reflect.apply(r38, r30, [r37]);
              r37 = r36[2];
              r37 = Reflect.apply(r37, r30, [r31]);
              r37 = r36.p;
              r38 = r37[0];
              r37 = r37[1];
              r37 = r37[7];
              r37 = Reflect.apply(r38, r30, [r37]);
              r39 = r37.pluginUpdateOutcome;
              r38 = r35[0];
              r37 = r35[3];
              r36 = r36[1];
              r36 = Reflect.apply(r39, r30, [r38, r37, r36]);
              r35[4] = r36;
              r35 = r35[4];
              r35 = r35.kind;
              if (r35 === r11) { block = 895; continue; }
              r35 = r1[0];
              r36 = r1[1];
              r37 = r36[11];
              r37.current = r22;
              r37 = r36[2];
              r37 = Reflect.apply(r37, r30, [r26]);
              r36 = r36[13];
              r36 = Reflect.apply(r36, r30, []);
              r35 = r35[4];
              r35 = r35.kind;
              if (r35 === r14) { block = 612; continue; }
              r35 = r1[0];
              r35 = r35[4];
              r35 = r35.kind;
              if (r35 === r15) { block = 506; continue; }
              r35 = r1[1];
              r36 = r35[12];
              r35 = r35[1];
              r35 = Reflect.apply(r35, r30, [r16]);
              r35 = Reflect.apply(r36, r30, [r35, r28]);
              block = 741; continue;
            case 506:
              handler = 2518;
              r39 = r1[0];
              r37 = r1[1];
              r36 = r37[12];
              r35 = r39[4];
              r35 = r35.message;
              r35 = Reflect.apply(r36, r30, [r35, r24]);
              r35 = r37.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[6];
              r35 = Reflect.apply(r36, r30, [r35]);
              r36 = r35.showToast;
              r35 = {text: null, tone: "warn"};
              r38 = r37[1];
              r37 = {error: null};
              r39 = r39[4];
              r39 = r39.message;
              r37.error = r39;
              r37 = Reflect.apply(r38, r30, [r23, r37]);
              r35.text = r37;
              r35 = Reflect.apply(r36, r30, [r35]);
              block = 741; continue;
            case 612:
              handler = 2518;
              r40 = r1[0];
              r35 = r1[1];
              r37 = r35[12];
              r38 = r35[1];
              r36 = {version: null};
              r39 = r40[4];
              r39 = r39.version;
              r36.version = r39;
              r36 = Reflect.apply(r38, r30, [r17, r36]);
              r36 = Reflect.apply(r37, r30, [r36, r28]);
              r36 = r35.p;
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[6];
              r36 = Reflect.apply(r37, r30, [r36]);
              r37 = r36.showToast;
              r36 = {text: null, tone: "success"};
              r39 = r35[1];
              r38 = {version: null};
              r40 = r40[4];
              r40 = r40.version;
              r38.version = r40;
              r38 = Reflect.apply(r39, r30, [r17, r38]);
              r36.text = r38;
              r36 = Reflect.apply(r37, r30, [r36]);
              r35 = r35[14];
              r35 = Reflect.apply(r35, r30, []);
            case 741:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 760:
              handler = 2518;
              r1[3] = r33;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 783:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 792:
              handler = 2518;
              r37 = r1[0];
              r35 = r1[1];
              r1[3] = r33;
              r36 = r37[2];
              r36 = r36 + r5;
              r37[2] = r36;
              r35 = r35[10];
              r35 = r35.current;
              if (r35) { block = 847; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 847:
              handler = 2518;
              r35 = r1[0];
              r36 = r1[1];
              r36 = r36[2];
              r36 = Reflect.apply(r36, r30, [r8]);
              r35 = r35[2];
              if (!(r35 === r5)) { block = 895; continue; }
              r35 = r1[1];
              r36 = r35[12];
              r35 = r35[1];
              r35 = Reflect.apply(r35, r30, [r9]);
              r35 = Reflect.apply(r36, r30, [r35, r28]);
            case 895:
              handler = 2518;
              r35 = r1[1];
              r35 = r35[10];
              r35 = r35.current;
              if (!r35) { block = 1853; continue; }
              r35 = r1[0];
              r37 = H.globalValue("Date");
              r36 = r37.now;
              r36 = Reflect.apply(r36, r37, []);
              r35 = r35[1];
              if (r36 < r35) { block = 1910; continue; }
              block = 1853; continue;
            case 949:
              handler = 2518;
              if (r3 === r5) { block = 1068; continue; }
              if (r3 === r4) { block = 1049; continue; }
              r35 = r1[1];
              r35 = r35[10];
              r35 = r35.current;
              if (r35) { block = 992; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 992:
              handler = 2518;
              r35 = r1[0];
              r35[3] = r30;
              r35 = r1[1];
              r1[3] = r7;
              r36 = r35[0];
              r35 = r36.pluginUpdateStatus;
              r36 = Reflect.apply(r35, r36, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 1049:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1068:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1077:
              handler = 2518;
              r1[3] = r33;
            case 1081:
              handler = 2518;
              r35 = r1[0];
              r36 = r35[5];
              if (!r36) { block = 1162; continue; }
              r36 = r1[1];
              r37 = r36.p;
              r38 = r37[0];
              r37 = r37[1];
              r37 = r37[7];
              r37 = Reflect.apply(r38, r30, [r37]);
              r39 = r37.pluginUpdateOutcome;
              r38 = r35[0];
              r37 = r35[5];
              r36 = r36[1];
              r36 = Reflect.apply(r39, r30, [r38, r37, r36]);
              r35[6] = r36;
              r35 = r35[6];
              r35 = r35.kind;
              if (!(r35 === r11)) { block = 1320; continue; }
            case 1162:
              handler = 2518;
              r35 = r1[1];
              r36 = r35[11];
              r36.current = r22;
              r35 = r35[10];
              r35 = r35.current;
              if (r35) { block = 1207; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 1207:
              handler = 2518;
              r35 = r1[1];
              r36 = r35[2];
              r36 = Reflect.apply(r36, r30, [r26]);
              r37 = r35[12];
              r36 = r35[1];
              r36 = Reflect.apply(r36, r30, [r13]);
              r36 = Reflect.apply(r37, r30, [r36, r24]);
              r36 = r35.p;
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[6];
              r36 = Reflect.apply(r37, r30, [r36]);
              r37 = r36.showToast;
              r36 = {text: null, tone: "warn"};
              r38 = r35[1];
              r38 = Reflect.apply(r38, r30, [r12]);
              r36.text = r38;
              r36 = Reflect.apply(r37, r30, [r36]);
              r35 = r35[13];
              r35 = Reflect.apply(r35, r30, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 1320:
              handler = 2518;
              r35 = r1[1];
              r36 = r35[11];
              r36.current = r22;
              r35 = r35[10];
              r35 = r35.current;
              if (r35) { block = 1365; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 1365:
              handler = 2518;
              r35 = r1[0];
              r36 = r1[1];
              r38 = r36[4];
              r37 = r35[5];
              r37 = Reflect.apply(r38, r30, [r37]);
              r37 = r36[2];
              r37 = Reflect.apply(r37, r30, [r26]);
              r36 = r36[13];
              r36 = Reflect.apply(r36, r30, []);
              r35 = r35[6];
              r35 = r35.kind;
              if (r35 === r14) { block = 1570; continue; }
              r35 = r1[0];
              r35 = r35[6];
              r35 = r35.kind;
              if (r35 === r15) { block = 1464; continue; }
              r35 = r1[1];
              r36 = r35[12];
              r35 = r35[1];
              r35 = Reflect.apply(r35, r30, [r16]);
              r35 = Reflect.apply(r36, r30, [r35, r28]);
              block = 1699; continue;
            case 1464:
              handler = 2518;
              r39 = r1[0];
              r37 = r1[1];
              r36 = r37[12];
              r35 = r39[6];
              r35 = r35.message;
              r35 = Reflect.apply(r36, r30, [r35, r24]);
              r35 = r37.p;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[6];
              r35 = Reflect.apply(r36, r30, [r35]);
              r36 = r35.showToast;
              r35 = {text: null, tone: "warn"};
              r38 = r37[1];
              r37 = {error: null};
              r39 = r39[6];
              r39 = r39.message;
              r37.error = r39;
              r37 = Reflect.apply(r38, r30, [r23, r37]);
              r35.text = r37;
              r35 = Reflect.apply(r36, r30, [r35]);
              block = 1699; continue;
            case 1570:
              handler = 2518;
              r40 = r1[0];
              r35 = r1[1];
              r37 = r35[12];
              r38 = r35[1];
              r36 = {version: null};
              r39 = r40[6];
              r39 = r39.version;
              r36.version = r39;
              r36 = Reflect.apply(r38, r30, [r17, r36]);
              r36 = Reflect.apply(r37, r30, [r36, r28]);
              r36 = r35.p;
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[6];
              r36 = Reflect.apply(r37, r30, [r36]);
              r37 = r36.showToast;
              r36 = {text: null, tone: "success"};
              r39 = r35[1];
              r38 = {version: null};
              r40 = r40[6];
              r40 = r40.version;
              r38.version = r40;
              r38 = Reflect.apply(r39, r30, [r17, r38]);
              r36.text = r38;
              r36 = Reflect.apply(r37, r30, [r36]);
              r35 = r35[14];
              r35 = Reflect.apply(r35, r30, []);
            case 1699:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 1718:
              handler = 2518;
              if (r3 === r5) { block = 2027; continue; }
              if (r3 === r4) { block = 2004; continue; }
              r1[3] = r33;
              r35 = r1[1];
              r35 = r35[10];
              r35 = r35.current;
              if (r35) { block = 1771; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 1771:
              handler = 2518;
              r36 = r1[0];
              r35 = r1[1];
              r38 = H.globalValue("Date");
              r37 = r38.now;
              r38 = Reflect.apply(r37, r38, []);
              r37 = r35.p;
              r37 = r37[5];
              r37 = r38 + r37;
              r36[1] = r37;
              r36[2] = r33;
              r35 = r35[10];
              r35 = r35.current;
              if (!r35) { block = 1853; continue; }
              r35 = r1[0];
              r37 = H.globalValue("Date");
              r36 = r37.now;
              r36 = Reflect.apply(r36, r37, []);
              r35 = r35[1];
              if (r36 < r35) { block = 1910; continue; }
            case 1853:
              handler = 2518;
              r35 = r1[0];
              r35[5] = r20;
              r35 = r1[1];
              r1[3] = r4;
              r36 = r35[0];
              r35 = r36.pluginUpdateStatus;
              r36 = Reflect.apply(r35, r36, []);
              r1[4] = r19;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 1910:
              handler = 2518;
              r35 = r1[0];
              r36 = r1[1];
              r37 = r36.p;
              r36 = r37[6];
              r38 = r35[2];
              if (r38 === r33) { block = 1968; continue; }
              r39 = r37[0];
              r38 = r37[1];
              r38 = r38[7];
              r38 = Reflect.apply(r39, r30, [r38]);
              r38 = r38.pluginReconnectDelayMs;
              r35 = r35[2];
              r35 = Reflect.apply(r38, r30, [r35]);
              block = 1972; continue;
            case 1968:
              handler = 2518;
              r35 = r37[4];
            case 1972:
              handler = 2518;
              r36 = Reflect.apply(r36, r30, [r35]);
              r1[4] = r21;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2004:
              handler = 2518;
              r1[3] = r33;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 2027:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 2036:
              handler = 2518;
              r37 = r1[0];
              r35 = r1[1];
              r36 = r1[2];
              r6 = r36;
              r1[3] = r33;
              r37[7] = r36;
              r36 = r35[11];
              r36.current = r22;
              r35 = r35[10];
              r35 = r35.current;
              if (r35) { block = 2100; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 2100:
              handler = 2518;
              r40 = r1[0];
              r39 = r1[1];
              r35 = r39[2];
              r35 = Reflect.apply(r35, r30, [r26]);
              r36 = r39[12];
              r37 = r39[1];
              r35 = {error: null};
              r41 = r39.p;
              r42 = r41[0];
              r38 = r41[1];
              r38 = r38[4];
              r38 = Reflect.apply(r42, r30, [r38]);
              r43 = r38.errMsg;
              r42 = r40[7];
              r38 = r39[1];
              r38 = Reflect.apply(r43, r30, [r42, r38]);
              r35.error = r38;
              r35 = Reflect.apply(r37, r30, [r25, r35]);
              r35 = Reflect.apply(r36, r30, [r35, r24]);
              r36 = r41[0];
              r35 = r41[1];
              r35 = r35[6];
              r35 = Reflect.apply(r36, r30, [r35]);
              r36 = r35.showToast;
              r35 = {text: null, tone: "warn"};
              r38 = r39[1];
              r37 = {error: null};
              r42 = r41[0];
              r41 = r41[1];
              r41 = r41[4];
              r41 = Reflect.apply(r42, r30, [r41]);
              r41 = r41.errMsg;
              r40 = r40[7];
              r39 = r39[1];
              r39 = Reflect.apply(r41, r30, [r40, r39]);
              r37.error = r39;
              r37 = Reflect.apply(r38, r30, [r23, r37]);
              r35.text = r37;
              r35 = Reflect.apply(r36, r30, [r35]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 2305:
              handler = 2518;
              if (r3 === r5) { block = 2509; continue; }
              if (r3 === r4) { block = 2490; continue; }
              r1[1] = r27;
              r36 = H.scope(null);
              r1[0] = r36;
              r36[0] = r30;
              r36[1] = r30;
              r36[2] = r30;
              r36[3] = r30;
              r36[4] = r30;
              r36[5] = r30;
              r36[6] = r30;
              r35 = r27[0];
              if (!r35) { block = 2471; continue; }
              r35 = r27[11];
              r35 = r35.current;
              if (r35) { block = 2471; continue; }
              r35 = r27[11];
              r35.current = r32;
              r35 = r27[3];
              r36[0] = r35;
              r35 = r27[2];
              r35 = Reflect.apply(r35, r30, [r31]);
              r36 = r27[12];
              r35 = r27[1];
              r35 = Reflect.apply(r35, r30, [r29]);
              r35 = Reflect.apply(r36, r30, [r35, r28]);
              r1[3] = r5;
              r36 = r27[0];
              r35 = r36.pluginUpdateApply;
              r36 = Reflect.apply(r35, r36, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2471:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 2490:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 2509:
              handler = 2518;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 2518:
              handler = -1;
              r35 = caught;
              r6 = r35;
              r1[2] = r35;
              r35 = r1[3];
              if (r33 === r35) { block = 2570; continue; }
              if (r5 === r35) { block = 2561; continue; }
              if (r4 === r35) { block = 2552; continue; }
              r1[4] = r34;
              block = 135; continue;
            case 2552:
              handler = -1;
              r1[4] = r7;
              block = 135; continue;
            case 2561:
              handler = -1;
              r1[4] = r5;
              block = 135; continue;
            case 2570:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 2579:
              handler = -1;
              if (r3 === r5) { block = 2611; continue; }
              if (r3 === r4) { block = 2599; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2599:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2611:
              handler = -1;
              throw r0;
            case 2613:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r46 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r46);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36910
  function make36910(env) {
    return H.capture(function fn36910(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = "installing";
            if (r1 === r0) { block = 25; continue; }
            r0 = "loading";
            r2 = "reconnecting";
            if (!(r1 === r2)) { block = 28; continue; }
          case 25:
            r0 = r1;
          case 28:
            return r0;
        }
      }
    }, env);
  }

  // F36911
  function make36911(env) {
    return H.capture(function fn36911(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = "installing";
            if (r1 === r0) { block = 25; continue; }
            r0 = "ready";
            r2 = "reconnecting";
            if (!(r1 === r2)) { block = 28; continue; }
          case 25:
            r0 = r1;
          case 28:
            return r0;
        }
      }
    }, env);
  }

  return make1867(void 0);
};
