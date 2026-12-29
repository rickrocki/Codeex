// Metro 2960 · useChatSwitchLoading
module.exports = function(H) {
  // F2961
  function make2961(env) {
    return H.capture(function module2960(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatSwitchLoading = make19011(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 8000;
      return void 0;
    }, env);
  }

  // F19011 · useChatSwitchLoading
  function make19011(env) {
    return H.capture(function useChatSwitchLoading(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r10 = H.scope(env);
      r7 = arg1;
      r10[0] = r7;
      r13 = arguments[1];
      r1 = void 0;
      if (!(!(r13 === r1))) {
        r13 = false;
      }
      r12 = arguments[2];
      if (!(!(r12 === r1))) {
        r12 = [];
      }
      r4 = env;
      r10[1] = r1;
      r10[2] = r1;
      r10[3] = r1;
      r10[4] = r1;
      r10[5] = r1;
      r10[6] = r1;
      r10[7] = r1;
      r10[8] = r1;
      r10[9] = r1;
      r11 = r4[2];
      r4 = r11.useState;
      r9 = "";
      r5 = Reflect.apply(r4, r1, [r9]);
      r8 = r5;
      r4 = H.begin(r8);
      r5 = r8;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r5;
      }
      r10[1] = r6;
      r5 = void 0;
      if (!(r2)) {
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r14 = r4;
        r3 = r14 === r1;
        r5 = void 0;
        r2 = r3;
        if (!(r3)) {
          r5 = r8;
          r2 = r3;
        }
      }
      r10[2] = r5;
      if (!(r2)) {
        H.close(r4, false);
      }
      r5 = r11.useRef;
      r4 = globalThis;
      r4 = H.globalValue("Set");
      r8 = void 0;
      r19 = r8;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r8;
      r8 = Reflect.apply(r5, r1, [r4]);
      r10[3] = r8;
      r4 = r11.useState;
      r0 = 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r15 = r4;
      r5 = H.begin(r15);
      r4 = r15;
      step = H.next(r5); if (step) { r14 = step.value; } else { r5 = r14 = void 0; };
      r4 = r5;
      r2 = r4 === r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r14;
      }
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r15 = step.value; } else { r5 = r15 = void 0; };
        r16 = r5;
        r3 = r16 === r1;
        r14 = void 0;
        r2 = r3;
        if (!(r3)) {
          r14 = r15;
          r2 = r3;
        }
      }
      r10[4] = r14;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r11.useRef;
      r5 = Reflect.apply(r5, r1, [r7]);
      r10[5] = r5;
      r5 = r11.useRef;
      r2 = false;
      r5 = Reflect.apply(r5, r1, [r2]);
      r10[6] = r5;
      r5 = r11.useRef;
      r5 = Reflect.apply(r5, r1, [r13]);
      r10[7] = r5;
      r5.current = r13;
      r5 = r11.useRef;
      r5 = Reflect.apply(r5, r1, [r12]);
      r10[8] = r5;
      r5.current = r12;
      r13 = r11.useEffect;
      r12 = [];
      r12[0] = r7;
      r5 = make29909(r10);
      r5 = Reflect.apply(r13, r1, [r5, r12]);
      r13 = r11.useCallback;
      r12 = [];
      r5 = make29910(r10);
      r5 = Reflect.apply(r13, r1, [r5, r12]);
      r4 = r4 >= r0;
      if (r4) {
        r12 = r8.current;
        r8 = r12.has;
        r4 = Reflect.apply(r8, r12, [r7]);
      }
      r8 = r11.useState;
      r8 = Reflect.apply(r8, r1, [r9]);
      r14 = r8;
      r12 = H.begin(r14);
      r8 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r8 = r12;
      r2 = r8 === r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r13;
      }
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r3 = r15 === r1;
        r13 = void 0;
        r2 = r3;
        if (!(r3)) {
          r13 = r14;
          r2 = r3;
        }
      }
      r10[9] = r13;
      if (!(r2)) {
        H.close(r12, false);
      }
      r12 = r11.useEffect;
      r11 = [];
      r11[0] = r6;
      r10 = make29911(r10);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r1 = r6 !== r9;
      r2 = r1;
      if (r1) {
        r2 = r8 === r6;
      }
      if (r1) {
        r1 = r6 === r7;
      }
      if (r1) {
        r1 = !r2;
      }
      if (r1) {
        r1 = !r4;
      }
      r4 = {visible: null, reportReady: null};
      r4.visible = r1;
      r4.reportReady = r5;
      return r4;
    }, env);
  }

  // F29909
  function make29909(env) {
    return H.capture(function fn29909() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      if (!(r3)) {
        r4 = r1[2];
        r2 = "";
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        return r0;
      }
      r2 = r1[6];
      r4 = r2.current;
      if (!(r4)) {
        r0 = true;
        r2.current = r0;
        r2 = r1[5];
        r5 = r2.current;
        r4 = "";
        if (!(r5 === r4)) {
          r2 = r2.current;
          if (!(!(r2 === r3))) {
            r0 = void 0;
            return r0;
          }
        }
      }
      r2 = r1[7];
      r2 = r2.current;
      if (!(r2)) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.hasLocalContent;
        r2 = Reflect.apply(r2, r0, [r3]);
        if (!(r2)) {
          r2 = r1[8];
          r4 = r2.current;
          r2 = r4.includes;
          r2 = Reflect.apply(r2, r4, [r3]);
          if (!(r2)) {
            r2 = r1[3];
            r4 = r2.current;
            r2 = r4.delete;
            r2 = Reflect.apply(r2, r4, [r3]);
          }
          r4 = r1[9];
          r2 = "";
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r1[2];
          r2 = Reflect.apply(r2, r0, [r3]);
          return r0;
        }
        r3 = r1[2];
        r2 = "";
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r2 = r1[2];
      r1 = "";
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29910
  function make29910(env) {
    return H.capture(function fn29910(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (r4) {
        r1 = env;
        r2 = r1[3];
        r5 = r2.current;
        r3 = r5.has;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (!(r3)) {
          r3 = r2.current;
          r2 = r3.add;
          r2 = Reflect.apply(r2, r3, [r4]);
          r2 = r1[4];
          r0 = void 0;
          r1 = make35595(r0);
          r1 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29911
  function make29911(env) {
    return H.capture(function fn29911() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[1];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[3];
      r0 = void 0;
      r3 = make35596(r3);
      r3 = Reflect.apply(r4, r0, [r3, r1]);
      r2[0] = r3;
      r2 = make35597(r2);
      return r2;
    }, env);
  }

  // F35595
  function make35595(env) {
    return H.capture(function fn35595(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F35596
  function make35596(env) {
    return H.capture(function fn35596() {
      const value = env[9];
      const value2 = env[1];
      return value(value2);
    }, env);
  }

  // F35597
  function make35597(env) {
    return H.capture(function fn35597() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make2961(void 0);
};
