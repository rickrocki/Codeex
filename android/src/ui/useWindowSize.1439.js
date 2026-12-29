// Metro 1439 · useWindowSize
module.exports = function(H) {
  // F1440
  function make1440(env) {
    return H.capture(function module1439(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r8 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r1 = void 0;
      r4 = make10033(r1);
      r3[5] = r4;
      r4 = make10034(r3);
      r3[6] = r4;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r8, r9, r7]);
      r7 = make10036(r3);
      r8.isWindowSizeOverridden = r7;
      r7 = make10037(r3);
      r8.reportWindowSize = r7;
      r7 = make10035(r1);
      r8.setWindowSizeOverride = r7;
      r7 = make10038(r3);
      r8.useWindowSize = r7;
      r7 = r5[0];
      r7 = Reflect.apply(r6, r1, [r7]);
      r3[2] = r7;
      r5 = r5[1];
      r5 = Reflect.apply(r6, r1, [r5]);
      r7 = r5.Dimensions;
      r6 = r7.get;
      r5 = "window";
      r5 = Reflect.apply(r6, r7, [r5]);
      r6 = r5.width;
      r7 = r5.height;
      r5 = H.globalValue("Number");
      r6 = Reflect.apply(r5, r1, [r6]);
      if (!(r6)) {
        r6 = 0;
      }
      r5 = {width: null, height: null};
      r5.width = r6;
      r6 = H.globalValue("Number");
      r6 = Reflect.apply(r6, r1, [r7]);
      if (!(r6)) {
        r6 = 0;
      }
      r5.height = r6;
      r3[3] = r5;
      r4 = H.globalValue("Set");
      r5 = void 0;
      r15 = r5;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r5;
      r3[4] = r4;
      r2 = null;
      r3[7] = r2;
      return r1;
    }, env);
  }

  // F10033 · sameSize
  function make10033(env) {
    return H.capture(function sameSize(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r3 = arg2;
      r4 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.abs;
      r9 = r6.width;
      r5 = r3.width;
      r5 = r9 - r5;
      r5 = Reflect.apply(r7, r8, [r5]);
      r0 = 0.5;
      r1 = r5 < r0;
      if (r1) {
        r5 = H.globalValue("Math");
        r4 = r5.abs;
        r6 = r6.height;
        r3 = r3.height;
        r3 = r6 - r3;
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = r3 < r0;
      }
      return r1;
    }, env);
  }

  // F10034 · broadcast
  function make10034(env) {
    return H.capture(function broadcast(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r4 = r1[5];
              r2 = r1[3];
              r0 = void 0;
              r2 = Reflect.apply(r4, r0, [r2, r3]);
              if (r2) { block = 165; continue; }
              r4 = r1[0];
              r2 = r1[1];
              r2 = r2[2];
              r2 = Reflect.apply(r4, r0, [r2]);
              r5 = r2.traceScroll;
              r4 = {w: null, h: null};
              r2 = globalThis;
              r8 = H.globalValue("Math");
              r7 = r8.round;
              r6 = r3.width;
              r6 = Reflect.apply(r7, r8, [r6]);
              r4.w = r6;
              r7 = H.globalValue("Math");
              r6 = r7.round;
              r2 = r3.height;
              r2 = Reflect.apply(r6, r7, [r2]);
              r4.h = r2;
              r2 = "window-size";
              r2 = Reflect.apply(r5, r0, [r2, r4]);
              r1[3] = r3;
              r4 = r1[4];
              r1 = r4;
              r2 = H.begin(r1);
            case 135:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 163; continue; }
              handler = 156;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 135; continue;
            case 156:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 163:
              handler = -1;
              return r0;
            case 165:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F10035 · setWindowSizeOverride
  function make10035(env) {
    return H.capture(function setWindowSizeOverride(arg1) {
      return void 0;
    }, env);
  }

  // F10036 · isWindowSizeOverridden
  function make10036(env) {
    return H.capture(function isWindowSizeOverridden() {
      const value = env[7];
      return value !== null;
    }, env);
  }

  // F10037 · reportWindowSize
  function make10037(env) {
    return H.capture(function reportWindowSize(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r0 = 0;
            if (!(r6 > r0)) { block = 16; continue; }
            r5 = arg2;
            if (r5 > r0) { block = 20; continue; }
          case 16:
            r1 = void 0;
            return r1;
          case 20:
            r3 = env;
            r4 = r3[6];
            r3 = {width: null, height: null};
            r3.width = r6;
            r3.height = r5;
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r3]);
            return r1;
        }
      }
    }, env);
  }

  // F10038 · useWindowSize
  function make10038(env) {
    return H.capture(function useWindowSize() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = env;
      r5 = r3[2];
      r4 = r5.useState;
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r8 = r3;
      r6 = H.begin(r8);
      r3 = r8;
      step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
      r3 = r6;
      r0 = r3 === r1;
      r3 = void 0;
      if (!(r0)) {
        r3 = r4;
      }
      r4 = H.scope(env);
      r4[0] = r3;
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r2 = r9 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r8;
          r0 = r2;
        }
      }
      r4[1] = r7;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r5.useEffect;
      r5 = [];
      r4 = make22483(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r3;
    }, env);
  }

  // F22483
  function make22483(env) {
    return H.capture(function fn22483() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = env.p;
      r7 = r4[4];
      r6 = r7.add;
      r5 = r3[1];
      r6 = Reflect.apply(r6, r7, [r5]);
      r9 = r3[0];
      r6 = r4[3];
      r7 = globalThis;
      r11 = H.globalValue("Math");
      r10 = r11.abs;
      r12 = r9.width;
      r8 = r6.width;
      r8 = r12 - r8;
      r8 = Reflect.apply(r10, r11, [r8]);
      r0 = 0.5;
      r1 = r8 < r0;
      if (r1) {
        r8 = H.globalValue("Math");
        r7 = r8.abs;
        r9 = r9.height;
        r6 = r6.height;
        r6 = r9 - r6;
        r6 = Reflect.apply(r7, r8, [r6]);
        r1 = r6 < r0;
      }
      if (!(r1)) {
        r4 = r4[3];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r3 = make31645(r3);
      return r3;
    }, env);
  }

  // F31645
  function make31645(env) {
    return H.capture(function fn31645() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[1];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1440(void 0);
};
