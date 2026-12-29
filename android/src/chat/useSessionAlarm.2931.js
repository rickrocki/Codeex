// Metro 2931 · useSessionAlarm
module.exports = function(H) {
  // F2932
  function make2932(env) {
    return H.capture(function module2931(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSessionAlarm = make18796(scope);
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
      const value6 = [5000, 15000, 30000, 60000];
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F18796 · useSessionAlarm
  function make18796(env) {
    return H.capture(function useSessionAlarm(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r4 = H.scope(env);
      r11 = arg1;
      r4[0] = r11;
      r8 = arg2;
      r4[1] = r8;
      r7 = arguments[2];
      r2 = void 0;
      if (!(!(r7 === r2))) {
        r7 = true;
      }
      r5 = env;
      r4[2] = r7;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r5 = r5[3];
      r6 = r5.useState;
      r0 = 0;
      r6 = Reflect.apply(r6, r2, [r0]);
      r12 = r6;
      r9 = H.begin(r12);
      r6 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r4[3] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = r5.useRef;
      r1 = null;
      r9 = Reflect.apply(r9, r2, [r1]);
      r4[4] = r9;
      r9 = r5.useRef;
      r1 = false;
      r9 = Reflect.apply(r9, r2, [r1]);
      r4[5] = r9;
      r9 = r5.useRef;
      r9 = Reflect.apply(r9, r2, [r7]);
      r4[6] = r9;
      r9.current = r7;
      r10 = r5.useEffect;
      r9 = [];
      r9[0] = r11;
      r9[1] = r8;
      r8 = make29716(r4);
      r8 = Reflect.apply(r10, r2, [r8, r9]);
      r9 = r5.useEffect;
      r8 = [];
      r8[0] = r7;
      r7 = make29717(r4);
      r7 = Reflect.apply(r9, r2, [r7, r8]);
      r7 = r5.useCallback;
      r5 = [];
      r4 = make29718(r4);
      r5 = Reflect.apply(r7, r2, [r4, r5]);
      r4 = {count: null, refresh: null};
      r4.count = r6;
      r4.refresh = r5;
      return r4;
    }, env);
  }

  // F29716
  function make29716(env) {
    return H.capture(function fn29716() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = H.scope(env);
            r3 = make35487(r2);
            r2[6] = r3;
            r4 = make35488(r2);
            r2[7] = r4;
            r6 = r5[0];
            if (!r6) { block = 38; continue; }
            r4 = r5[1];
            if (r4) { block = 53; continue; }
          case 38:
            r7 = r5[3];
            r0 = 0;
            r1 = void 0;
            r7 = Reflect.apply(r7, r1, [r0]);
            return r1;
          case 53:
            r2[0] = r6;
            r2[1] = r4;
            r1 = false;
            r2[2] = r1;
            r0 = 0;
            r2[3] = r0;
            r4 = make35489(r2);
            r2[5] = r4;
            r4 = r5[3];
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r0]);
            r4 = r5[4];
            r4.current = r3;
            r4 = r5[5];
            r5 = r5[6];
            r5 = r5.current;
            r4.current = r5;
            r4 = r4.current;
            if (!r4) { block = 134; continue; }
            r3 = Reflect.apply(r3, r1, []);
          case 134:
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[3];
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.onAppResume;
            r3 = make35490(r2);
            r3 = Reflect.apply(r4, r1, [r3]);
            r2[8] = r3;
            r2 = make35491(r2);
            return r2;
        }
      }
    }, env);
  }

  // F29717
  function make29717(env) {
    return H.capture(function fn29717() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      if (r2) {
        r2 = r1[5];
        r3 = r2.current;
        if (!(r3)) {
          r0 = true;
          r2.current = r0;
          r2 = r1[4];
          r1 = r2.current;
          r0 = null;
          if (!(r1 == r0)) {
            r1 = Reflect.apply(r1, r2, []);
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29718
  function make29718(env) {
    return H.capture(function fn29718() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[4];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35487 · load
  function make35487(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F35488 · _load
  function make35488(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make37945(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F35489 · stopRetry
  function make35489(env) {
    return H.capture(function stopRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[4];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[4];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      r1[4] = r0;
      return r0;
    }, env);
  }

  // F35490
  function make35490(env) {
    return H.capture(function fn35490() {
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  // F35491
  function make35491(env) {
    return H.capture(function fn35491() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = true;
      r1[2] = r0;
      r2 = env.p;
      r2 = r2[4];
      r0 = null;
      r2.current = r0;
      r2 = r1[5];
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r2 = r1[4];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[4];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      r1[4] = r0;
      r1 = r1[8];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F37945
  function make37945(env) {
    return H.capture(function fn37945() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38777(scope));
    }, env);
  }

  // F38777 · ?anon_0_
  function make38777(env) {
    return H.capture(function fn38777() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 555; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r12 === r7) { block = 521; continue; }
            case 51:
              handler = 486;
              r2 = r4;
              r1[5] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 377; continue; }
              if (r5 === r12) { block = 201; continue; }
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 169; continue; }
              r12 = r1[0];
              r13 = r1[1];
              r12[0] = r0;
              r14 = r13[2];
              if (r14) { block = 146; continue; }
              r13[3] = r11;
              r14 = r13[5];
              r14 = Reflect.apply(r14, r9, []);
              r13 = r13.p;
              r13 = r13[3];
              r12 = r12[0];
              r12 = r12.count;
              r12 = Reflect.apply(r13, r9, [r12]);
              r1[3] = r11;
              block = 339; continue;
            case 146:
              handler = 486;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 169:
              handler = 486;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 192:
              handler = 486;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 201:
              handler = 486;
              r12 = r1[0];
              r13 = r1[1];
              r6 = r1[2];
              r1[3] = r11;
              r14 = r13[2];
              if (r14) { block = 358; continue; }
              r14 = r13.p;
              r14 = r14[3];
              r14 = Reflect.apply(r14, r9, [r11]);
              r14 = r13[3];
              r14 = r14 + r5;
              r13[3] = r14;
              r14 = r13.p.p;
              r15 = r14[4];
              r18 = H.globalValue("Math");
              r17 = r18.min;
              r14 = r13[3];
              r16 = r15.length;
              r16 = r16 - r5;
              r14 = r14 - r5;
              r14 = Reflect.apply(r17, r18, [r14, r16]);
              r14 = r15[r14];
              r12[1] = r14;
              r14 = r13[5];
              r14 = Reflect.apply(r14, r9, []);
              r15 = H.globalValue("setTimeout");
              r14 = r12[1];
              r12 = r12.p;
              r12 = make39152(r12);
              r12 = Reflect.apply(r15, r9, [r12, r14]);
              r13[4] = r12;
            case 339:
              handler = 486;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 358:
              handler = 486;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 377:
              handler = 486;
              if (r3 === r5) { block = 477; continue; }
              if (r3 === r4) { block = 458; continue; }
              r1[1] = r10;
              r12 = H.scope(r10);
              r1[0] = r12;
              r12[0] = r9;
              r12[1] = r9;
              r1[3] = r5;
              r14 = r10[0];
              r13 = r14.scheduleAlarm;
              r12 = r10[1];
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 458:
              handler = 486;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 477:
              handler = 486;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 486:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 512; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 512:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 521:
              handler = -1;
              if (r3 === r5) { block = 553; continue; }
              if (r3 === r4) { block = 541; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 541:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 553:
              handler = -1;
              throw r0;
            case 555:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39152
  function make39152(env) {
    return H.capture(function fn39152() {
      env[4] = void 0;
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  return make2932(void 0);
};
