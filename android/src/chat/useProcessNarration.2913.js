// Metro 2913 · useProcessNarration
module.exports = function(H) {
  // F2914
  function make2914(env) {
    return H.capture(function module2913(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make18763(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useProcessNarration = make18762(scope);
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

  // F18762 · useProcessNarration
  function make18762(env) {
    return H.capture(function useProcessNarration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r9 = H.scope(env);
            r11 = arg1;
            r9[0] = r11;
            r12 = r13[0];
            r5 = r13[1];
            r6 = r5[3];
            r2 = void 0;
            r6 = Reflect.apply(r12, r2, [r6]);
            r6 = r6.c;
            r0 = 16;
            r7 = Reflect.apply(r6, r2, [r0]);
            r8 = r13[3];
            r6 = r8.useState;
            r4 = null;
            r6 = Reflect.apply(r6, r2, [r4]);
            r15 = r6;
            r10 = H.begin(r15);
            r6 = r15;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r6 = r10;
            r1 = r6 === r2;
            r6 = void 0;
            if (r1) { block = 89; continue; }
            r6 = r14;
          case 89:
            r9[1] = r6;
            r14 = void 0;
            if (r1) { block = 123; continue; }
            step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
            r16 = r10;
            r3 = r16 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 123; continue; }
            r14 = r15;
            r1 = r3;
          case 123:
            r9[2] = r14;
            if (r1) { block = 133; continue; }
            H.close(r10, false);
          case 133:
            r10 = r8.useRef;
            r1 = false;
            r10 = Reflect.apply(r10, r2, [r1]);
            r9[3] = r10;
            r10 = r8.useRef;
            r10 = Reflect.apply(r10, r2, [r1]);
            r9[4] = r10;
            r8 = r8.useRef;
            r8 = Reflect.apply(r8, r2, [r4]);
            r9[5] = r8;
            r8 = r7[0];
            if (!(r8 === r11)) { block = 191; continue; }
            r10 = r7[1];
            block = 212; continue;
          case 191:
            r8 = make29613(r9);
            r0 = 0;
            r7[r0] = r11;
            r0 = 1;
            r7[r0] = r8;
            r10 = r8;
          case 212:
            r8 = r7[2];
            if (!(r8 === r11)) { block = 226; continue; }
            r15 = r7[3];
            block = 278; continue;
          case 226:
            r8 = H.scope(r9);
            r13 = r13[2];
            r14 = r13.default;
            r13 = make35398(r8);
            r13 = Reflect.apply(r14, r2, [r13]);
            r8[0] = r13;
            r8 = make35399(r8);
            r0 = 2;
            r7[r0] = r11;
            r0 = 3;
            r7[r0] = r8;
            r15 = r8;
          case 278:
            r13 = r7[4];
            r11 = globalThis;
            r16 = H.globalValue("Symbol");
            r8 = r16.for;
            r14 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r8, r16, [r14]);
            if (r13 === r8) { block = 314; continue; }
            r16 = r7[4];
            block = 329; continue;
          case 314:
            r8 = make29614(r9);
            r0 = 4;
            r7[r0] = r8;
            r16 = r8;
          case 329:
            r1 = true;
            r1 = r6 === r1;
            r8 = r7[5];
            if (!(r8 === r1)) { block = 357; continue; }
            r8 = r7[6];
            if (!(r8 === r15)) { block = 357; continue; }
            r8 = r7[7];
            block = 403; continue;
          case 357:
            r13 = {value: null, commit: null, onError: null};
            r13.value = r1;
            r13.commit = r15;
            r13.onError = r16;
            r0 = 5;
            r7[r0] = r1;
            r0 = 6;
            r7[r0] = r15;
            r0 = 7;
            r7[r0] = r13;
            r8 = r13;
          case 403:
            r5 = r5[4];
            r5 = Reflect.apply(r12, r2, [r5]);
            r5 = r5.useOptimisticToggle;
            r5 = Reflect.apply(r5, r2, [r8]);
            r12 = r5;
            r8 = H.begin(r12);
            r5 = r12;
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r5 = r8;
            r1 = r5 === r2;
            r5 = void 0;
            if (r1) { block = 451; continue; }
            r5 = r13;
          case 451:
            r13 = void 0;
            if (r1) { block = 481; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r15 = r8;
            r3 = r15 === r2;
            r13 = void 0;
            r1 = r3;
            if (r3) { block = 481; continue; }
            r13 = r12;
            r1 = r3;
          case 481:
            r9[6] = r13;
            if (r1) { block = 491; continue; }
            H.close(r8, false);
          case 491:
            r8 = r7[8];
            if (!(r8 === r6)) { block = 513; continue; }
            r8 = r7[9];
            if (!(r8 === r13)) { block = 513; continue; }
            r8 = r7[10];
            block = 542; continue;
          case 513:
            r12 = make29615(r9);
            r0 = 8;
            r7[r0] = r6;
            r0 = 9;
            r7[r0] = r13;
            r0 = 10;
            r7[r0] = r12;
            r8 = r12;
          case 542:
            r12 = r7[11];
            r13 = H.globalValue("Symbol");
            r11 = r13.for;
            r11 = Reflect.apply(r11, r13, [r14]);
            if (r12 === r11) { block = 572; continue; }
            r11 = r7[11];
            block = 587; continue;
          case 572:
            r9 = make29616(r9);
            r0 = 11;
            r7[r0] = r9;
            r11 = r9;
          case 587:
            r9 = null;
            if (r6 === r9) { block = 596; continue; }
            r9 = r5;
          case 596:
            r5 = r7[12];
            if (!(r5 === r10)) { block = 626; continue; }
            r5 = r7[13];
            if (!(r5 === r9)) { block = 626; continue; }
            r5 = r7[14];
            if (!(r5 === r8)) { block = 626; continue; }
            r5 = r7[15];
            block = 683; continue;
          case 626:
            r6 = {enabled: null, toggle: null, ensureLoaded: null, setErrorHandler: null};
            r6.enabled = r9;
            r6.toggle = r8;
            r6.ensureLoaded = r10;
            r6.setErrorHandler = r11;
            r0 = 12;
            r7[r0] = r10;
            r0 = 13;
            r7[r0] = r9;
            r0 = 14;
            r7[r0] = r8;
            r0 = 15;
            r7[r0] = r6;
            r5 = r6;
          case 683:
            return r5;
        }
      }
    }, env);
  }

  // F18763 · _temp
  function make18763(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F29613 · t0
  function make29613(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[0];
      if (r3) {
        r2 = r1[4];
        r2 = r2.current;
        if (!(r2)) {
          r2 = r1[3];
          r4 = r2.current;
          if (!(r4)) {
            r0 = true;
            r2.current = r0;
            r2 = r3.narration;
            r5 = Reflect.apply(r2, r3, []);
            r4 = r5.then;
            r2 = env.p;
            r3 = r2[4];
            r2 = make35396(r1);
            r3 = Reflect.apply(r4, r5, [r2, r3]);
            r2 = r3.finally;
            r1 = make35397(r1);
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = void 0;
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29614 · t3
  function make29614(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[5];
      r2 = r3.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29615 · t5
  function make29615(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(r2 === r0)) {
        r1 = r1[6];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29616 · t6
  function make29616(env) {
    return H.capture(function t6(arg1) {
      const value = env[5];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F35396
  function make35396(env) {
    return H.capture(function fn35396(arg1) {
      const value = env[4];
      value.current = true;
      const value2 = env[2];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F35397
  function make35397(env) {
    return H.capture(function fn35397() {
      const value = env[3];
      value.current = false;
      return void 0;
    }, env);
  }

  // F35398
  function make35398(env) {
    return H.capture(function fn35398(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37923(scope));
    }, env);
  }

  // F35399 · t2
  function make35399(env) {
    return H.capture(function t2(arg1) {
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

  // F37923 · ?anon_0_
  function make37923(env) {
    return H.capture(function fn37923(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 327; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 290; continue; }
              handler = 279;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 145; continue; }
              r5 = 1;
              if (r3 === r5) { block = 136; continue; }
              if (r3 === r4) { block = 117; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[0] = r0;
              r7 = r7.p;
              r8 = r7[2];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 117:
              handler = 279;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 136:
              handler = 279;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 145:
              handler = 279;
              r5 = 1;
              if (r3 === r5) { block = 270; continue; }
              if (r3 === r4) { block = 251; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r8 = void 0;
              r10[0] = r8;
              r7 = r7.p;
              r8 = r7[0];
              if (r8) { block = 213; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 213:
              handler = 279;
              r7 = r8.setNarration;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 251:
              handler = 279;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 270:
              handler = 279;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 279:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 290:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 313; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 313:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 325:
              handler = -1;
              throw r0;
            case 327:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2914(void 0);
};
