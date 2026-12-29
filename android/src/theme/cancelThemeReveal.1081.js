// Metro 1081 · cancelThemeReveal
module.exports = function(H) {
  // F1082
  function make1082(env) {
    return H.capture(function module1081(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r6 = exports;
      r2 = dependencies;
      r3[1] = r2;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r6, r7, r5]);
      r5 = make8038(r3);
      r6.cancelThemeReveal = r5;
      r5 = make8037(r3);
      r6.playThemeReveal = r5;
      r5 = make8036(r3);
      r6.prepareThemeReveal = r5;
      r5 = make8035(r3);
      r6.themeRevealNativeAvailable = r5;
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.NativeModules;
      r2 = r2.DSHThemeReveal;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = void 0;
      }
      r3[2] = r2;
      return r0;
    }, env);
  }

  // F8035 · themeRevealNativeAvailable
  function make8035(env) {
    return H.capture(function themeRevealNativeAvailable() {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = r2[2];
      r1 = null;
      r0 = r3 == r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r3.prepare;
      }
      r0 = typeof r4 === "function";
      if (!(!(typeof r4 === "function"))) {
        r1 = r3 == r1;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.reveal;
        }
        r0 = typeof r2 === "function";
      }
      return r0;
    }, env);
  }

  // F8036 · prepareThemeReveal
  function make8036(env) {
    return H.capture(function prepareThemeReveal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = r3[2];
      r1 = null;
      r0 = r6 == r1;
      r2 = void 0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r6.prepare;
      }
      r0 = typeof r3 === "function";
      if (!(!(typeof r3 === "function"))) {
        r1 = r6 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r6.reveal;
        }
        r0 = typeof r3 === "function";
      }
      if (!(r0)) {
        r3 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r0 = false;
        r3 = Reflect.apply(r3, r4, [r0]);
        return r3;
      }
      r3 = arg1;
      r5 = r6.prepare;
      r4 = r3.x;
      r3 = r3.y;
      r5 = Reflect.apply(r5, r6, [r4, r3]);
      r4 = r5.catch;
      r3 = make21185(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F8037 · playThemeReveal
  function make8037(env) {
    return H.capture(function playThemeReveal() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[1];
        r4 = Reflect.apply(r6, r1, [r4]);
        r5 = r4.THEME_REVEAL_DURATION_MS;
      }
      r4 = r3[2];
      r2 = null;
      r0 = r4 == r2;
      r3 = void 0;
      if (!(r0)) {
        r3 = r4.prepare;
      }
      r0 = typeof r3 === "function";
      if (!(!(typeof r3 === "function"))) {
        r2 = r4 == r2;
        r3 = void 0;
        if (!(r2)) {
          r3 = r4.reveal;
        }
        r0 = typeof r3 === "function";
      }
      if (!(r0)) {
        r3 = globalThis;
        r6 = H.globalValue("Promise");
        r3 = r6.resolve;
        r0 = false;
        r3 = Reflect.apply(r3, r6, [r0]);
        return r3;
      }
      r3 = r4.reveal;
      r5 = Reflect.apply(r3, r4, [r5]);
      r4 = r5.catch;
      r3 = make21186(r1);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F8038 · cancelThemeReveal
  function make8038(env) {
    return H.capture(function cancelThemeReveal() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[2];
              r0 = null;
              r3 = r2 == r0;
              r0 = void 0;
              r1 = void 0;
              if (r3) { block = 26; continue; }
              r1 = r2.cancel;
            case 26:
              handler = -1;
              if (!(typeof r1 === "function")) { block = 50; continue; }
              handler = 46;
              r1 = r2.cancel;
              r1 = Reflect.apply(r1, r2, []);
              block = 48; continue;
            case 46:
              handler = -1;
              r1 = caught;
            case 48:
              handler = -1;
              return r0;
            case 50:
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

  // F21185
  function make21185(env) {
    return H.capture(function fn21185() {
      return false;
    }, env);
  }

  // F21186
  function make21186(env) {
    return H.capture(function fn21186() {
      return false;
    }, env);
  }

  return make1082(void 0);
};
