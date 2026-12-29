// Metro 58 · nullthrows
module.exports = function(H) {
  // F59
  function make59(env) {
    return H.capture(function module58(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const fn_nullthrows = make3352(void 0);
      moduleRecord.exports = fn_nullthrows;
      const get_exports = moduleRecord.exports;
      get_exports.default = fn_nullthrows;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const get_exports2 = moduleRecord.exports;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [get_exports2, "__esModule", value]);
      return void 0;
    }, env);
  }

  // F3352 · nullthrows
  function make3352(env) {
    return H.capture(function nullthrows(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r5 = arg2;
        r3 = globalThis;
        r3 = H.globalValue("Error");
        r1 = void 0;
        if (!(!(r5 === r1))) {
          r4 = "Got unexpected ";
          r5 = r4 + r2;
        }
        r4 = void 0;
        r7 = r4;
        r6 = r5;
        r3 = Reflect.construct(r3, [r6]);
        r3 = H.isObject(r3) ? r3 : r4;
        r0 = 1;
        r3.framesToPop = r0;
        throw r3;
      }
      return r2;
    }, env);
  }

  return make59(void 0);
};
