// Metro 10 · typeof
module.exports = function(H) {
  // F11
  function make11(env) {
    return H.capture(function module10(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = moduleRecord;
      const fn__typeof = make3171(scope);
      scope[1] = fn__typeof;
      moduleRecord.exports = fn__typeof;
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F3171 · _typeof
  function make3171(env) {
    return H.capture(function _typeof(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[0];
            r2 = globalThis;
            r4 = r2.Symbol;
            if (!(typeof r4 === "function")) { block = 42; continue; }
            r2 = H.globalValue("Symbol");
            r2 = r2.iterator;
            if (typeof r2 === "symbol") { block = 51; continue; }
          case 42:
            r0 = void 0;
            r4 = make19240(r0);
            block = 58; continue;
          case 51:
            r0 = void 0;
            r4 = make19239(r0);
          case 58:
            r2 = arg1;
            r1[1] = r4;
            r3.exports = r4;
            r4 = r3.exports;
            r0 = true;
            r4.__esModule = r0;
            r4 = r3.exports;
            r3 = r3.exports;
            r4.default = r3;
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F19239
  function make19239(env) {
    return H.capture(function fn19239(arg1) {
      return typeof arg1;
    }, env);
  }

  // F19240
  function make19240(env) {
    return H.capture(function fn19240(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 58; continue; }
            r0 = globalThis;
            r2 = r0.Symbol;
            if (!(typeof r2 === "function")) { block = 58; continue; }
            r3 = r1.constructor;
            r2 = H.globalValue("Symbol");
            if (!(r3 === r2)) { block = 58; continue; }
            r0 = H.globalValue("Symbol");
            r2 = r0.prototype;
            r0 = "symbol";
            if (!(r1 === r2)) { block = 61; continue; }
          case 58:
            r0 = typeof r1;
          case 61:
            return r0;
        }
      }
    }, env);
  }

  return make11(void 0);
};
