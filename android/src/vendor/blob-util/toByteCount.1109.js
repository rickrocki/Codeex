// Metro 1109 · toByteCount
module.exports = function(H) {
  // F1110
  function make1110(env) {
    return H.capture(function module1109(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const fn_toByteCount = make8246(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.toByteCount = fn_toByteCount;
      exports.default = fn_toByteCount;
      return void 0;
    }, env);
  }

  // F8246 · toByteCount
  function make8246(env) {
    return H.capture(function toByteCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = null;
      if (!(r4 === r1)) {
        r1 = void 0;
        if (!(r4 === r1)) {
          r2 = "";
          if (!(r4 === r2)) {
            r2 = globalThis;
            r3 = H.globalValue("Number");
            r3 = Reflect.apply(r3, r1, [r4]);
            r4 = H.globalValue("Number");
            r2 = r4.isNaN;
            r4 = Reflect.apply(r2, r4, [r3]);
            r2 = -1;
            if (!(r4)) {
              r2 = r3;
            }
            return r2;
          }
        }
      }
      r0 = -1;
      return r0;
    }, env);
  }

  return make1110(void 0);
};
