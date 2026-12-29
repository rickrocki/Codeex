// Metro 22 · defineLazyObjectProperty
module.exports = function(H) {
  // F23
  function make23(env) {
    return H.capture(function module22(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make3210(void 0);
      return void 0;
    }, env);
  }

  // F3210 · defineLazyObjectProperty
  function make3210(env) {
    return H.capture(function defineLazyObjectProperty(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_get = arg3.get;
      scope[2] = get_get;
      const get_enumerable = arg3.enumerable;
      const value = get_enumerable !== false;
      scope[3] = value;
      const get_writable = arg3.writable;
      const value2 = get_writable !== false;
      scope[4] = value2;
      scope[6] = false;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value3 = {get: null, set: null, configurable: true, enumerable: null};
      value3.get = make19260(scope);
      value3.set = make19261(scope);
      value3.enumerable = value;
      Reflect.apply(get_defineProperty, global_Object, [arg1, arg2, value3]);
      return void 0;
    }, env);
  }

  // F19260 · getValue
  function make19260(env) {
    return H.capture(function getValue() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r0 = r2[6];
      if (!(r0)) {
        r0 = true;
        r2[6] = r0;
        r3 = r2[2];
        r1 = void 0;
        r8 = Reflect.apply(r3, r1, []);
        r2[5] = r8;
        r2[6] = r0;
        r3 = globalThis;
        r7 = H.globalValue("Object");
        r6 = r7.defineProperty;
        r5 = r2[0];
        r4 = r2[1];
        r3 = {value: null, configurable: true, enumerable: null, writable: null};
        r3.value = r8;
        r0 = r2[3];
        r3.enumerable = r0;
        r0 = r2[4];
        r3.writable = r0;
        r3 = Reflect.apply(r6, r7, [r5, r4, r3]);
      }
      r2 = r2[5];
      return r2;
    }, env);
  }

  // F19261 · setValue
  function make19261(env) {
    return H.capture(function setValue(arg1) {
      "use strict";
      env[5] = arg1;
      env[6] = true;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = env[0];
      const value2 = env[1];
      const value3 = {value: null, configurable: true, enumerable: null, writable: null};
      value3.value = arg1;
      const value4 = env[3];
      value3.enumerable = value4;
      const value5 = env[4];
      value3.writable = value5;
      Reflect.apply(get_defineProperty, global_Object, [value, value2, value3]);
      return void 0;
    }, env);
  }

  return make23(void 0);
};
