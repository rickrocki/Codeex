// Metro 1012 · extractOpacity
module.exports = function(H) {
  // F1013
  function make1013(env) {
    return H.capture(function module1012(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7885(void 0);
      return void 0;
    }, env);
  }

  // F7885 · extractOpacity
  function make7885(env) {
    return H.capture(function extractOpacity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!(typeof r5 === "string")) { block = 40; continue; }
            r4 = r5.trim;
            r7 = Reflect.apply(r4, r5, []);
            r6 = r7.endsWith;
            r4 = "%";
            r4 = Reflect.apply(r6, r7, [r4]);
            if (r4) { block = 45; continue; }
          case 40:
            r0 = +r5;
            block = 74; continue;
          case 45:
            r4 = r5.slice;
            r2 = -1;
            r1 = 0;
            r4 = Reflect.apply(r4, r5, [r1, r2]);
            r2 = +r4;
            r1 = 100;
            r0 = r2 / r1;
          case 74:
            r5 = globalThis;
            r4 = H.globalValue("isNaN");
            r3 = void 0;
            r6 = Reflect.apply(r4, r3, [r0]);
            r1 = 1;
            r4 = r1;
            if (r6) { block = 124; continue; }
            r4 = r1;
            if (r4 < r0) { block = 124; continue; }
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r1 = 0;
            r4 = Reflect.apply(r5, r6, [r0, r1]);
          case 124:
            return r4;
        }
      }
    }, env);
  }

  return make1013(void 0);
};
