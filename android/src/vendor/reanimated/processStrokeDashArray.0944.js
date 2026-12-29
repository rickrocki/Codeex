// Metro 944 · processStrokeDashArray
module.exports = function(H) {
  // F945
  function make945(env) {
    return H.capture(function module944(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.processStrokeDashArray = void 0;
      const value2 = {invalidDashArray: null};
      value2.invalidDashArray = make7493(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      exports.processStrokeDashArray = make7494(scope);
      return void 0;
    }, env);
  }

  // F7493 · invalidDashArray
  function make7493(env) {
    return H.capture(function invalidDashArray(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid stroke dash array value: ", [value]);
    }, env);
  }

  // F7494 · processStrokeDashArray
  function make7494(env) {
    return H.capture(function processStrokeDashArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r4 = arg1;
      r5 = r6[0];
      r3 = r6[1];
      r3 = r3[0];
      r2 = void 0;
      r3 = Reflect.apply(r5, r2, [r3]);
      r3 = r3.isLength;
      r3 = Reflect.apply(r3, r2, [r4]);
      if (!(r3)) {
        r5 = globalThis;
        r7 = H.globalValue("Array");
        r3 = r7.isArray;
        r3 = Reflect.apply(r3, r7, [r4]);
        if (!(r3)) {
          r3 = "none";
          if (!(r4 === r3)) {
            r7 = H.globalValue("Error");
            r8 = r6[2];
            r6 = r8.invalidDashArray;
            r8 = Reflect.apply(r6, r8, [r4]);
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "[Reanimated] ";
            r11 = Reflect.apply(r6, r5, [r8]);
            r6 = void 0;
            r12 = r6;
            r5 = Reflect.construct(r7, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          }
          return r3;
        }
        r3 = [];
        r9 = 0;
        r11 = r3;
        r10 = r4;
        r0 = H.append(r11, r10, r9);
        r5 = r3;
      } else {
        r3 = [];
        r3[0] = r4;
        r5 = r3;
      }
      r3 = r5.length;
      r0 = 2;
      r1 = r3 % r0;
      r0 = 1;
      r3 = r5;
      if (!(!(r1 === r0))) {
        r4 = r5.concat;
        r3 = Reflect.apply(r4, r5, [r5]);
      }
      return r3;
    }, env);
  }

  return make945(void 0);
};
