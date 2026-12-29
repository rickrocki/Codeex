// Metro 831 · normalizeDelay
module.exports = function(H) {
  // F832
  function make832(env) {
    return H.capture(function module831(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.normalizeDelay = make7159(scope);
      exports.normalizeDuration = make7160(scope);
      exports.normalizeTimingFunction = make7161(scope);
      const value2 = {invalidDelay: null, invalidDuration: null, negativeDuration: null, invalidPredefinedTimingFunction: null, invalidParametrizedTimingFunction: null};
      value2.invalidDelay = make7162(void 0);
      value2.invalidDuration = make7163(void 0);
      value2.negativeDuration = make7164(void 0);
      value2.invalidPredefinedTimingFunction = make7165(scope);
      value2.invalidParametrizedTimingFunction = make7166(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7159 · normalizeDelay
  function make7159(env) {
    return H.capture(function normalizeDelay() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 0;
      }
      r3 = env;
      r5 = r3[0];
      r2 = r3[1];
      r2 = r2[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.normalizeTimeUnit;
      r2 = Reflect.apply(r2, r1, [r4]);
      r1 = null;
      r6 = r4;
      if (!(r2 === r1)) {
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r5 = r3[2];
      r3 = r5.invalidDelay;
      r5 = Reflect.apply(r3, r5, [r6]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "[Reanimated] ";
      r7 = Reflect.apply(r3, r2, [r5]);
      r3 = void 0;
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F7160 · normalizeDuration
  function make7160(env) {
    return H.capture(function normalizeDuration() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 0;
      }
      r3 = env;
      r5 = r3[0];
      r2 = r3[1];
      r2 = r2[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.normalizeTimeUnit;
      r2 = Reflect.apply(r2, r1, [r4]);
      r1 = null;
      r6 = r4;
      if (!(r2 === r1)) {
        r0 = 0;
        if (!(r2 < r0)) {
          return r2;
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r7 = r3[2];
        r4 = r7.negativeDuration;
        r7 = Reflect.apply(r4, r7, [r6]);
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r2 = "[Reanimated] ";
        r8 = Reflect.apply(r4, r2, [r7]);
        r4 = void 0;
        r9 = r4;
        r2 = Reflect.construct(r5, [r8]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r5 = r3[2];
      r3 = r5.invalidDuration;
      r5 = Reflect.apply(r3, r5, [r6]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "[Reanimated] ";
      r8 = Reflect.apply(r3, r2, [r5]);
      r3 = void 0;
      r9 = r3;
      r2 = Reflect.construct(r4, [r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F7161 · normalizeTimingFunction
  function make7161(env) {
    return H.capture(function normalizeTimingFunction() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = "ease";
      }
      r3 = env;
      if (!(typeof r1 === "string")) {
        r2 = r1.normalize;
        if (r2) {
          r2 = r1.normalize;
          if (!(!(typeof r2 === "function"))) {
            r2 = r1.normalize;
            r2 = Reflect.apply(r2, r1, []);
            return r2;
          }
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r6 = r3[2];
        r4 = r6.invalidParametrizedTimingFunction;
        r6 = Reflect.apply(r4, r6, [r1]);
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r2 = "[Reanimated] ";
        r7 = Reflect.apply(r4, r2, [r6]);
        r4 = void 0;
        r8 = r4;
        r2 = Reflect.construct(r5, [r7]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.isPredefinedTimingFunction;
      r2 = Reflect.apply(r2, r0, [r1]);
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r5 = r3[2];
        r3 = r5.invalidPredefinedTimingFunction;
        r5 = Reflect.apply(r3, r5, [r1]);
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "[Reanimated] ";
        r7 = Reflect.apply(r3, r2, [r5]);
        r3 = void 0;
        r8 = r3;
        r2 = Reflect.construct(r4, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F7162 · invalidDelay
  function make7162(env) {
    return H.capture(function invalidDelay(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid delay \"", [arg1, "\". Expected a number, \"ms\", or \"s\"."]);
    }, env);
  }

  // F7163 · invalidDuration
  function make7163(env) {
    return H.capture(function invalidDuration(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid duration \"", [arg1, "\". Expected a number, \"ms\", or \"s\"."]);
    }, env);
  }

  // F7164 · negativeDuration
  function make7164(env) {
    return H.capture(function negativeDuration(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Duration cannot be negative, received \"", [arg1, "\"."]);
    }, env);
  }

  // F7165 · invalidPredefinedTimingFunction
  function make7165(env) {
    return H.capture(function invalidPredefinedTimingFunction(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_VALID_PREDEFINED_TIMING_FUNCTIONS = value4.VALID_PREDEFINED_TIMING_FUNCTIONS;
      const get_join = get_VALID_PREDEFINED_TIMING_FUNCTIONS.join;
      const value5 = Reflect.apply(get_join, get_VALID_PREDEFINED_TIMING_FUNCTIONS, [", "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid predefined timing function \"", [arg1, "\". Supported values are: ", value5, "."]);
    }, env);
  }

  // F7166 · invalidParametrizedTimingFunction
  function make7166(env) {
    return H.capture(function invalidParametrizedTimingFunction(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r4 = void 0;
      if (!(r0)) {
        r1 = r2.toString;
        r4 = Reflect.apply(r1, r2, []);
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "\".";
      r1 = "Invalid parametrized timing function \"";
      r1 = Reflect.apply(r3, r1, [r4, r2]);
      return r1;
    }, env);
  }

  return make832(void 0);
};
