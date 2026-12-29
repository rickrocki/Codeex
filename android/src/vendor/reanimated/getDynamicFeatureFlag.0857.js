// Metro 857 · getDynamicFeatureFlag
module.exports = function(H) {
  // F858
  function make858(env) {
    return H.capture(function module857(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DynamicFlags = void 0;
      exports.getDynamicFeatureFlag = make7298(scope);
      exports.getStaticFeatureFlag = make7299(scope);
      exports.setDynamicFeatureFlag = make7297(scope);
      const value2 = {EXAMPLE_DYNAMIC_FLAG: true, TRACK_SYNCHRONOUS_PROPS_IN_LAYOUT_ANIMATIONS: false, init: null, setFlag: null, getFlag: null};
      value2.init = make7300(scope);
      value2.setFlag = make7301(scope);
      value2.getFlag = make7302(scope);
      exports.DynamicFlags = value2;
      scope[2] = value2;
      const get_init = value2.init;
      Reflect.apply(get_init, value2, []);
      const value3 = {};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F7297 · setDynamicFeatureFlag
  function make7297(env) {
    return H.capture(function setDynamicFeatureFlag(arg1, arg2) {
      "use strict";
      const value = env[2];
      const get_setFlag = value.setFlag;
      Reflect.apply(get_setFlag, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F7298 · getDynamicFeatureFlag
  function make7298(env) {
    return H.capture(function getDynamicFeatureFlag(arg1) {
      "use strict";
      const value = env[2];
      const get_getFlag = value.getFlag;
      return Reflect.apply(get_getFlag, value, [arg1]);
    }, env);
  }

  // F7299 · getStaticFeatureFlag
  function make7299(env) {
    return H.capture(function getStaticFeatureFlag(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = arg1;
      r1 = r3[3];
      r0 = r2 in r1;
      if (!(r0)) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.ReanimatedModule;
        r3 = r4.getStaticFeatureFlag;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1[r2] = r3;
        return r3;
      }
      r1 = r1[r2];
      return r1;
    }, env);
  }

  // F7300 · init
  function make7300(env) {
    return H.capture(function init() {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      const value = env[2];
      const value2 = Reflect.apply(get_keys, global_Object, [value]);
      const get_forEach = value2.forEach;
      const value3 = make20887(env);
      Reflect.apply(get_forEach, value2, [value3]);
      return void 0;
    }, env);
  }

  // F7301 · setFlag
  function make7301(env) {
    return H.capture(function setFlag(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = env;
      r4 = arg1;
      r2 = r1[2];
      r0 = r4 in r2;
      if (!(r0)) {
        r5 = r1[0];
        r3 = r1[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r6 = r3.logger;
        r5 = r6.warn;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r9 = r3.concat;
        r10 = "')` from your code.";
        r12 = "' no longer exists, you can safely remove invocation of `setDynamicFeatureFlag('";
        r14 = "The feature flag: '";
        r13 = r4;
        r11 = r4;
        r3 = Reflect.apply(r9, r14, [r13, r12, r11, r10]);
        r3 = Reflect.apply(r5, r6, [r3]);
      } else {
        r3 = arg2;
        r2[r4] = r3;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.ReanimatedModule;
        r1 = r2.setDynamicFeatureFlag;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7302 · getFlag
  function make7302(env) {
    return H.capture(function getFlag(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = arg1;
      r1 = r3[2];
      r0 = r2 in r1;
      if (!(r0)) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r5 = r3.logger;
        r4 = r5.warn;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r8 = r3.concat;
        r9 = "')` from your code.";
        r11 = "' no longer exists, you can safely remove invocation of `getDynamicFeatureFlag('";
        r13 = "The feature flag: '";
        r12 = r2;
        r10 = r2;
        r3 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = false;
        return r0;
      }
      r1 = r1[r2];
      return r1;
    }, env);
  }

  // F20887
  function make20887(env) {
    return H.capture(function fn20887(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = "init";
      if (!(r4 === r1)) {
        r1 = "setFlag";
        if (!(r4 === r1)) {
          r1 = "getFlag";
          if (!(r4 === r1)) {
            r1 = env;
            r3 = r1[0];
            r2 = r1[1];
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.ReanimatedModule;
            r2 = r3.setDynamicFeatureFlag;
            r1 = r1[2];
            r1 = r1[r4];
            r1 = Reflect.apply(r2, r3, [r4, r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make858(void 0);
};
