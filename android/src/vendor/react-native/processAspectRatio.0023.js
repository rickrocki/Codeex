// Metro 23 · processAspectRatio
module.exports = function(H) {
  // F24
  function make24(env) {
    return H.capture(function module23(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make3211(void 0);
      return void 0;
    }, env);
  }

  // F3211 · processAspectRatio
  function make3211(env) {
    return H.capture(function processAspectRatio(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(typeof r2 === "number")) {
        if (!(!(typeof r2 === "string"))) {
          r4 = r2.split;
          r3 = "/";
          r5 = Reflect.apply(r4, r2, [r3]);
          r4 = r5.map;
          r1 = void 0;
          r3 = make19262(r1);
          r3 = Reflect.apply(r4, r5, [r3]);
          r5 = r3.includes;
          r4 = "auto";
          r4 = Reflect.apply(r5, r3, [r4]);
          if (!(r4)) {
            r5 = r3.some;
            r4 = make19263(r1);
            r4 = Reflect.apply(r5, r3, [r4]);
            if (!(r4)) {
              r4 = r3.length;
              r0 = 2;
              if (!(r4 === r0)) {
                r4 = globalThis;
                r5 = H.globalValue("Number");
                r4 = r3[0];
                r4 = Reflect.apply(r5, r1, [r4]);
                return r4;
              }
              r5 = globalThis;
              r6 = H.globalValue("Number");
              r4 = r3[0];
              r4 = Reflect.apply(r6, r1, [r4]);
              r5 = H.globalValue("Number");
              r3 = r3[1];
              r3 = Reflect.apply(r5, r1, [r3]);
              r3 = r4 / r3;
              return r3;
            }
            return r1;
          }
          return r1;
        }
        r1 = void 0;
        return r1;
      }
      return r2;
    }, env);
  }

  // F19262
  function make19262(env) {
    return H.capture(function fn19262(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F19263
  function make19263(env) {
    return H.capture(function fn19263(arg1) {
      "use strict";
      const global_Number = H.globalValue("Number");
      const get_isNaN = global_Number.isNaN;
      const global_Number2 = H.globalValue("Number");
      const value = global_Number2(arg1);
      return Reflect.apply(get_isNaN, global_Number, [value]);
    }, env);
  }

  return make24(void 0);
};
