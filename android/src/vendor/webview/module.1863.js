// Metro 1863 · module
module.exports = function(H) {
  // F1864
  function make1864(env) {
    return H.capture(function module1863(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = make12991(void 0);
      moduleRecord.exports = value;
      return void 0;
    }, env);
  }

  // F12991
  function make12991(env) {
    return H.capture(function fn12991(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.replace;
        r1 = "\\$&";
        r0 = new RegExp("[|\\\\{}()[\\]^$+*?.]", "g");
        r3 = Reflect.apply(r2, r3, [r0, r1]);
        r2 = r3.replace;
        r1 = "\\x2d";
        r0 = new RegExp("-", "g");
        r0 = Reflect.apply(r2, r3, [r0, r1]);
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("TypeError");
      r1 = void 0;
      r5 = "Expected a string";
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  return make1864(void 0);
};
