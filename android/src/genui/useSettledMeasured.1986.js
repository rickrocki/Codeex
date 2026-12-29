// Metro 1986 · useSettledMeasured
module.exports = function(H) {
  // F1987
  function make1987(env) {
    return H.capture(function module1986(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSettledMeasured = make13906(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = make13907(void 0);
      return void 0;
    }, env);
  }

  // F13906 · useSettledMeasured
  function make13906(env) {
    return H.capture(function useSettledMeasured() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r8 = arguments[0];
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r8 = 0;
      }
      r5 = env;
      r9 = arguments[1];
      if (!(!(r9 === r2))) {
        r9 = r5[3];
      }
      r4 = H.scope(env);
      r4[0] = r9;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r7 = r5[2];
      r5 = r7.useState;
      r6 = Reflect.apply(r5, r2, [r8]);
      r11 = r6;
      r5 = H.begin(r11);
      r6 = r11;
      step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
      r6 = r5;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r12 = r5;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r11;
          r1 = r3;
        }
      }
      r4[1] = r10;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r7.useRef;
      r5 = Reflect.apply(r5, r2, [r8]);
      r4[2] = r5;
      r5 = r7.useRef;
      r5 = Reflect.apply(r5, r2, [r8]);
      r4[3] = r5;
      r5.current = r6;
      r10 = r7.useCallback;
      r8 = [];
      r8[0] = r9;
      r5 = make24683(r4);
      r5 = Reflect.apply(r10, r2, [r5, r8]);
      r8 = r7.useEffect;
      r7 = [];
      r7[0] = r9;
      r4 = make24684(r4);
      r4 = Reflect.apply(r8, r2, [r4, r7]);
      r4 = {value: null, report: null};
      r4.value = r6;
      r4.report = r5;
      return r4;
    }, env);
  }

  // F13907 · SAME_WITHIN_DP
  function make13907(env) {
    return H.capture(function SAME_WITHIN_DP(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_abs = global_Math.abs;
      const value = arg1 - arg2;
      const value2 = Reflect.apply(get_abs, global_Math, [value]);
      return value2 < 1;
    }, env);
  }

  // F24683
  function make24683(env) {
    return H.capture(function fn24683(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (r2) {
        r0 = 0;
        if (!(r3 < r0)) {
          r2 = env;
          r4 = r2[2];
          r4.current = r3;
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[1];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = r4.splitMotionMoving;
          r4 = Reflect.apply(r4, r1, []);
          if (!(r4)) {
            r6 = r2[0];
            r4 = r2[3];
            r5 = r4.current;
            r5 = Reflect.apply(r6, r1, [r5, r3]);
            if (!(r5)) {
              r4.current = r3;
              r2 = r2[1];
              r2 = Reflect.apply(r2, r1, [r3]);
              return r1;
            }
            return r1;
          }
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24684
  function make24684(env) {
    return H.capture(function fn24684() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r4 = r1[1];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.splitMotionMoving;
      r4 = Reflect.apply(r4, r0, []);
      if (!(r4)) {
        r4 = r2[2];
        r5 = r4.current;
        r7 = r2[0];
        r4 = r2[3];
        r6 = r4.current;
        r6 = Reflect.apply(r7, r0, [r6, r5]);
        if (!(r6)) {
          r4.current = r5;
          r4 = r2[1];
          r4 = Reflect.apply(r4, r0, [r5]);
        }
      }
      r2 = make32863(r2);
      r1 = r1[1];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.subscribeSplitMotion;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F32863 · flush
  function make32863(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.splitMotionMoving;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r1 = env;
        r2 = r1[2];
        r2 = r2.current;
        r5 = r1[0];
        r3 = r1[3];
        r4 = r3.current;
        r4 = Reflect.apply(r5, r0, [r4, r2]);
        if (!(r4)) {
          r3.current = r2;
          r1 = r1[1];
          r1 = Reflect.apply(r1, r0, [r2]);
          return r0;
        }
        return r0;
      }
      return r0;
    }, env);
  }

  return make1987(void 0);
};
