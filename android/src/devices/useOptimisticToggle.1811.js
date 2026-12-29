// Metro 1811 · useOptimisticToggle
module.exports = function(H) {
  // F1812
  function make1812(env) {
    return H.capture(function module1811(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useOptimisticToggle = make12621(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      return void 0;
    }, env);
  }

  // F12621 · useOptimisticToggle
  function make12621(env) {
    return H.capture(function useOptimisticToggle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r6 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r7 = r4.value;
      r3[0] = r7;
      r10 = r4.commit;
      r3[1] = r10;
      r9 = r4.onError;
      r3[2] = r9;
      r0 = void 0;
      r3[3] = r0;
      r3[4] = r0;
      r3[5] = r0;
      r3[6] = r0;
      r3[7] = r0;
      r3[8] = r0;
      r3[9] = r0;
      r3[10] = r0;
      r3[11] = r0;
      r3[12] = r0;
      r4 = r6[1];
      r5 = r4.useState;
      r5 = Reflect.apply(r5, r0, [r7]);
      r12 = r5;
      r8 = H.begin(r12);
      r5 = r12;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r5 = r8;
      r1 = r5 === r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r13 = r8;
        r2 = r13 === r0;
        r11 = void 0;
        r1 = r2;
        if (!(r2)) {
          r11 = r12;
          r1 = r2;
        }
      }
      r3[3] = r11;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r4.useRef;
      r8 = Reflect.apply(r8, r0, [r7]);
      r3[4] = r8;
      r8 = r4.useRef;
      r8 = Reflect.apply(r8, r0, [r7]);
      r3[5] = r8;
      r8 = r4.useRef;
      r1 = null;
      r8 = Reflect.apply(r8, r0, [r1]);
      r3[6] = r8;
      r8 = r4.useRef;
      r8 = Reflect.apply(r8, r0, [r1]);
      r3[7] = r8;
      r8 = r4.useRef;
      r1 = false;
      r8 = Reflect.apply(r8, r0, [r1]);
      r3[8] = r8;
      r8 = r4.useRef;
      r1 = true;
      r8 = Reflect.apply(r8, r0, [r1]);
      r3[9] = r8;
      r8 = r4.useRef;
      r8 = Reflect.apply(r8, r0, [r10]);
      r3[10] = r8;
      r8 = r4.useRef;
      r8 = Reflect.apply(r8, r0, [r9]);
      r3[11] = r8;
      r9 = r4.useEffect;
      r8 = make23833(r3);
      r8 = Reflect.apply(r9, r0, [r8]);
      r10 = r4.useEffect;
      r9 = [];
      r8 = make23834(r3);
      r8 = Reflect.apply(r10, r0, [r8, r9]);
      r9 = r4.useEffect;
      r8 = [];
      r8[0] = r7;
      r7 = make23835(r3);
      r7 = Reflect.apply(r9, r0, [r7, r8]);
      r8 = r4.useCallback;
      r6 = r6[0];
      r7 = r6.default;
      r6 = make23836(r3);
      r7 = Reflect.apply(r7, r0, [r6]);
      r6 = [];
      r7 = Reflect.apply(r8, r0, [r7, r6]);
      r3[12] = r7;
      r6 = r4.useCallback;
      r4 = [];
      r4[0] = r7;
      r3 = make23837(r3);
      r4 = Reflect.apply(r6, r0, [r3, r4]);
      r3 = [];
      r3[0] = r5;
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F23833
  function make23833(env) {
    return H.capture(function fn23833() {
      const value = env[10];
      const value2 = env[1];
      value.current = value2;
      const value3 = env[11];
      const value4 = env[2];
      value3.current = value4;
      return void 0;
    }, env);
  }

  // F23834
  function make23834(env) {
    return H.capture(function fn23834() {
      return make32396(env);
    }, env);
  }

  // F23835
  function make23835(env) {
    return H.capture(function fn23835() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[6];
      r2 = r2.current;
      r0 = null;
      if (!(!(r2 === r0))) {
        r3 = r1[5];
        r2 = r1[0];
        r3.current = r2;
        r3 = r1[4];
        r4 = r3.current;
        if (!(r4 === r2)) {
          r3.current = r2;
          r1 = r1[3];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23836
  function make23836(env) {
    return H.capture(function fn23836() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make32397(scope));
    }, env);
  }

  // F23837
  function make23837(env) {
    return H.capture(function fn23837() {
      const value = env[4];
      const get_current = value.current;
      const value2 = !get_current;
      value.current = value2;
      const value3 = env[6];
      value3.current = value2;
      const value4 = env[3];
      value4(value2);
      const value5 = env[12];
      value5();
      return void 0;
    }, env);
  }

  // F32396
  function make32396(env) {
    return H.capture(function fn32396() {
      const value = env[9];
      value.current = false;
      return void 0;
    }, env);
  }

  // F32397 · ?anon_0_
  function make32397(env) {
    return H.capture(function fn32397() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 778; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = null;
              r11 = false;
              r10 = true;
              r9 = env.p;
              r8 = void 0;
              if (r14 === r7) { block = 744; continue; }
            case 55:
              handler = 696;
              r2 = r4;
              r1[6] = r4;
              r14 = r1[5];
              if (r13 === r14) { block = 440; continue; }
              if (r5 === r14) { block = 403; continue; }
              if (r4 === r14) { block = 232; continue; }
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 176; continue; }
              r14 = r1[1];
              r15 = r1[2];
              r17 = r15[5];
              r16 = r14[0];
              r17.current = r16;
              r15 = r15[6];
              r15 = r15.current;
              r14 = r14[0];
              if (!(r15 === r14)) { block = 151; continue; }
              r14 = r1[2];
              r14 = r14[6];
              r14.current = r12;
            case 151:
              handler = 696;
              r14 = r1[2];
              r14 = r14[6];
              r14 = r14.current;
              if (!(r14 === r12)) { block = 569; continue; }
              block = 518; continue;
            case 176:
              handler = 696;
              r1[4] = r13;
              r14 = r1[2];
              r15 = r14[7];
              r15.current = r12;
              r14 = r14[8];
              r14.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 223:
              handler = 696;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 232:
              handler = 696;
              r16 = r1[1];
              r14 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r5;
              r16[2] = r15;
              r15 = r14[7];
              r15 = r15.current;
              r16[1] = r15;
              r15 = r14[6];
              r15.current = r12;
              r14 = r14[9];
              r14 = r14.current;
              if (!r14) { block = 331; continue; }
              r14 = r1[2];
              r16 = r14[4];
              r15 = r14[5];
              r15 = r15.current;
              r16.current = r15;
              r15 = r14[3];
              r14 = r14[5];
              r14 = r14.current;
              r14 = Reflect.apply(r15, r8, [r14]);
            case 331:
              handler = 696;
              r14 = r1[2];
              r17 = r14[11];
              r16 = r17.current;
              if (r16 == r12) { block = 522; continue; }
              r14 = r1[1];
              r15 = r14[2];
              r14 = r14[1];
              r1[0] = r14;
              if (!(r14 == r12)) { block = 391; continue; }
              r14 = r1[2];
              r14 = r14[5];
              r14 = r14.current;
              r14 = !r14;
              r1[0] = r14;
            case 391:
              handler = 696;
              r14 = r1[0];
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              block = 522; continue;
            case 403:
              handler = 696;
              r15 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r13;
              r16 = r15[7];
              r16.current = r12;
              r15 = r15[8];
              r15.current = r11;
              throw r14;
            case 440:
              handler = 696;
              if (r3 === r5) { block = 687; continue; }
              if (r3 === r4) { block = 668; continue; }
              r1[2] = r9;
              r14 = H.scope(null);
              r1[1] = r14;
              r14[0] = r8;
              r14[1] = r8;
              r14 = r9[8];
              r14 = r14.current;
              if (r14) { block = 649; continue; }
              r14 = r9[8];
              r14.current = r10;
              r1[4] = r4;
              r14 = r9[6];
              r14 = r14.current;
              if (!(r14 === r12)) { block = 569; continue; }
            case 518:
              handler = 696;
              r1[4] = r5;
            case 522:
              handler = 696;
              r1[4] = r13;
              r14 = r1[2];
              r15 = r14[7];
              r15.current = r12;
              r14 = r14[8];
              r14.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 569:
              handler = 696;
              r14 = r1[1];
              r15 = r1[2];
              r16 = r15[6];
              r16 = r16.current;
              r14[0] = r16;
              r17 = r15[7];
              r16 = r14[0];
              r17.current = r16;
              r16 = r15[10];
              r15 = r16.current;
              r14 = r14[0];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 649:
              handler = 696;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 668:
              handler = 696;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 687:
              handler = 696;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 696:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[3] = r14;
              r14 = r1[4];
              if (r13 === r14) { block = 735; continue; }
              if (r5 === r14) { block = 726; continue; }
              r1[5] = r4;
              block = 55; continue;
            case 726:
              handler = -1;
              r1[5] = r5;
              block = 55; continue;
            case 735:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 744:
              handler = -1;
              if (r3 === r5) { block = 776; continue; }
              if (r3 === r4) { block = 764; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 764:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 776:
              handler = -1;
              throw r0;
            case 778:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1812(void 0);
};
