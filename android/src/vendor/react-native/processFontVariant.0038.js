// Metro 38 · processFontVariant
module.exports = function(H) {
  // F39
  function make39(env) {
    return H.capture(function module38(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make3260(void 0);
      return void 0;
    }, env);
  }

  // F3260 · processFontVariant
  function make3260(env) {
    return H.capture(function processFontVariant(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r0]);
      if (!(r2)) {
        r3 = r0.split;
        r2 = " ";
        r3 = Reflect.apply(r3, r0, [r2]);
        r2 = r3.filter;
        r1 = H.globalValue("Boolean");
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  return make39(void 0);
};
