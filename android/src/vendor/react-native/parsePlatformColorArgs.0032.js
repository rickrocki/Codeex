// Metro 32 · parsePlatformColorArgs
module.exports = function(H) {
  // F33
  function make33(env) {
    return H.capture(function module32(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3242(void 0);
      return void 0;
    }, env);
  }

  // F3242 · parsePlatformColorArgs
  function make3242(env) {
    return H.capture(function parsePlatformColorArgs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r5 = r8.length;
            r2 = 1;
            r0 = r5 - r2;
            r5 = r8[r0];
            r3 = null;
            r4 = r5 != r3;
            r6 = null;
            if (!r4) { block = 62; continue; }
            r6 = null;
            if (!(typeof r5 === "object")) { block = 62; continue; }
            r7 = r5.fallback;
            r6 = null;
            if (!(typeof r7 === "string")) { block = 62; continue; }
            r6 = r5.fallback;
          case 62:
            if (r6 == r3) { block = 77; continue; }
            r5 = r8.length;
            r5 = r5 - r2;
            block = 82; continue;
          case 77:
            r5 = r8.length;
          case 82:
            r7 = [];
            r0 = 0;
            r3 = r0 < r5;
            if (!r3) { block = 128; continue; }
          case 95:
            r10 = r8[r0];
            r1 = r0;
            if (!(typeof r10 === "string")) { block = 120; continue; }
            r9 = r7.push;
            r9 = Reflect.apply(r9, r7, [r10]);
          case 120:
            r0 = r1 + r2;
            if (r0 < r5) { block = 95; continue; }
          case 128:
            r5 = {names: null, fallback: null};
            r5.names = r7;
            r5.fallback = r6;
            return r5;
        }
      }
    }, env);
  }

  return make33(void 0);
};
