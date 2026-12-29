// Metro 846 · normalizeTransitionBehavior
module.exports = function(H) {
  // F847
  function make847(env) {
    return H.capture(function module846(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.normalizeTransitionBehavior = make7240(scope);
      const value2 = {invalidTransitionBehavior: null};
      value2.invalidTransitionBehavior = make7241(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7240 · normalizeTransitionBehavior
  function make7240(env) {
    return H.capture(function normalizeTransitionBehavior() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = "normal";
      }
      r3 = env;
      r4 = r3[0];
      r1 = r3[1];
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.VALID_TRANSITION_BEHAVIORS;
      r1 = r4.includes;
      r1 = Reflect.apply(r1, r4, [r2]);
      if (!(r1)) {
        r1 = globalThis;
        r4 = H.globalValue("Error");
        r5 = r3[2];
        r3 = r5.invalidTransitionBehavior;
        r5 = Reflect.apply(r3, r5, [r2]);
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r1 = "[Reanimated] ";
        r6 = Reflect.apply(r3, r1, [r5]);
        r3 = void 0;
        r7 = r3;
        r1 = Reflect.construct(r4, [r6]);
        r1 = H.isObject(r1) ? r1 : r3;
        throw r1;
      }
      r1 = "allow-discrete";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F7241 · invalidTransitionBehavior
  function make7241(env) {
    return H.capture(function invalidTransitionBehavior(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid transition behavior \"", [arg1, "\"."]);
    }, env);
  }

  return make847(void 0);
};
