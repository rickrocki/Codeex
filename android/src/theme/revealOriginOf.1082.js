// Metro 1082 · revealOriginOf
module.exports = function(H) {
  // F1083
  function make1083(env) {
    return H.capture(function module1082(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.THEME_REVEAL_DURATION_MS = void 0;
      exports.THEME_REVEAL_WATCHDOG_MS = void 0;
      exports.revealOriginOf = make8039(void 0);
      exports.shouldRevealTheme = make8040(void 0);
      exports.THEME_REVEAL_DURATION_MS = 420;
      exports.THEME_REVEAL_WATCHDOG_MS = 1220;
      return void 0;
    }, env);
  }

  // F8039 · revealOriginOf
  function make8039(env) {
    return H.capture(function revealOriginOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r0 = null;
            r1 = r3 == r0;
            r2 = void 0;
            if (r1) { block = 19; continue; }
            r2 = r3.nativeEvent;
          case 19:
            if (r2) { block = 24; continue; }
            return r0;
          case 24:
            r4 = r2.pageX;
            r3 = r2.pageY;
            if (!(typeof r4 === "number")) { block = 110; continue; }
            if (!(typeof r3 === "number")) { block = 110; continue; }
            r2 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (!r5) { block = 92; continue; }
            r5 = H.globalValue("Number");
            r2 = r5.isFinite;
            r2 = Reflect.apply(r2, r5, [r3]);
            if (r2) { block = 94; continue; }
          case 92:
            return r0;
          case 94:
            r2 = {x: null, y: null};
            r2.x = r4;
            r2.y = r3;
            return r2;
          case 110:
            return r0;
        }
      }
    }, env);
  }

  // F8040 · shouldRevealTheme
  function make8040(env) {
    return H.capture(function shouldRevealTheme(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.origin;
      r1 = false;
      if (!(r3)) {
        return r1;
      }
      r3 = r2.nativeAvailable;
      if (!(r3)) {
        return r1;
      }
      r3 = r2.reduceMotion;
      if (!(!(r3 === r1))) {
        r2 = r2.busy;
        if (!(r2)) {
          r0 = true;
          return r0;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  return make1083(void 0);
};
