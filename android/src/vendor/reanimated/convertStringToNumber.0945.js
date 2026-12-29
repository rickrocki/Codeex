// Metro 945 · convertStringToNumber
module.exports = function(H) {
  // F946
  function make946(env) {
    return H.capture(function module945(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.convertStringToNumber = void 0;
      exports.processNumberArray = void 0;
      exports.convertStringToNumber = make7495(void 0);
      const value2 = new RegExp("\\s*,\\s*", "g");
      scope[0] = value2;
      const value3 = new RegExp("\\s+", "");
      scope[1] = value3;
      exports.processNumberArray = make7496(scope);
      return void 0;
    }, env);
  }

  // F7495 · convertStringToNumber
  function make7495(env) {
    return H.capture(function convertStringToNumber(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make21043(scope);
    }, env);
  }

  // F7496 · processNumberArray
  function make7496(env) {
    return H.capture(function processNumberArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        if (!(typeof r0 === "number")) {
          if (!(typeof r0 === "string")) {
            r1 = [];
            return r1;
          }
          r1 = env;
          r4 = r0.replace;
          r3 = r1[0];
          r2 = " ";
          r3 = Reflect.apply(r4, r0, [r3, r2]);
          r2 = r3.split;
          r1 = r1[1];
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
        r1 = [];
        r1[0] = r0;
        return r1;
      }
      return r0;
    }, env);
  }

  // F21043
  function make21043(env) {
    return H.capture(function fn21043(arg1) {
      "use strict";
      const value = env[0];
      return value[arg1];
    }, env);
  }

  return make946(void 0);
};
