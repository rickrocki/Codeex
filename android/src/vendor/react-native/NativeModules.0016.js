// Metro 16 · NativeModules
module.exports = function(H) {
  // F17
  function make17(env) {
    return H.capture(function module16(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r3 = global;
      r4[0] = r3;
      r7 = metroRequire;
      r4[1] = r7;
      r2 = exports;
      r6 = dependencies;
      r4[2] = r6;
      r1 = make3180(r4);
      r4[3] = r1;
      r5 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r10, [r2, r8, r5]);
      r0 = void 0;
      r2.default = r0;
      r3.__fbGenNativeModule = r1;
      r1 = {};
      r4[4] = r1;
      r5 = r3.nativeModuleProxy;
      if (!(r5)) {
        r5 = r3.__fbBatchedBridgeConfig;
        r8 = r6[0];
        r9 = Reflect.apply(r7, r0, [r8]);
        r8 = "__fbBatchedBridgeConfig is not set, cannot invoke native modules";
        r8 = Reflect.apply(r9, r0, [r5, r8]);
        r6 = r6[2];
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.default;
        r4[5] = r6;
        r7 = r5.remoteModuleConfig;
        if (!(r7)) {
          r7 = [];
        }
        r6 = r7.forEach;
        r5 = make3181(r4);
        r5 = Reflect.apply(r6, r7, [r5]);
      } else {
        r3 = r3.nativeModuleProxy;
        r4[4] = r3;
        r1 = r3;
      }
      r2.default = r1;
      return r0;
    }, env);
  }

  // F3180 · genModule
  function make3180(env) {
    return H.capture(function genModule(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r3 = H.scope(env);
      r5 = arg1;
      r4 = arg2;
      r3[0] = r4;
      if (!(r5)) {
        r0 = null;
        return r0;
      }
      r7 = r5;
      r4 = H.begin(r7);
      r5 = r7;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r6;
      }
      r8 = void 0;
      if (!(r0)) {
        r6 = r7;
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r9 = r4;
        r2 = r9 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r6;
          r0 = r2;
        }
      }
      r3[1] = r8;
      r9 = void 0;
      if (!(r0)) {
        r6 = r7;
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r10 = r4;
        r2 = r10 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r6;
          r0 = r2;
        }
      }
      r6 = void 0;
      if (!(r0)) {
        r10 = r7;
        step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
        r11 = r4;
        r2 = r11 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r10;
          r0 = r2;
        }
      }
      r3[2] = r6;
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r10 = r4;
        r2 = r10 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r7;
          r0 = r2;
        }
      }
      r3[3] = r6;
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = env;
      r6 = r4[1];
      r4 = r4[2];
      r4 = r4[0];
      r6 = Reflect.apply(r6, r1, [r4]);
      r7 = r5.startsWith;
      r4 = "RCT";
      r4 = Reflect.apply(r7, r5, [r4]);
      r0 = !r4;
      if (!(r4)) {
        r7 = r5.startsWith;
        r4 = "RK";
        r4 = Reflect.apply(r7, r5, [r4]);
        r0 = !r4;
      }
      r4 = "Module name prefixes should've been stripped by the native side but wasn't for ";
      r4 = r4 + r5;
      r4 = Reflect.apply(r6, r1, [r0, r4]);
      if (!(r8)) {
        if (!(r9)) {
          r4 = {name: null};
          r4.name = r5;
          return r4;
        }
      }
      r4 = {};
      r3[4] = r4;
      if (r9) {
        r7 = r9.forEach;
        r6 = make19245(r3);
        r6 = Reflect.apply(r7, r9, [r6]);
      }
      r6 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.assign;
      r6 = Reflect.apply(r6, r7, [r4, r8]);
      r6 = r4.getConstants;
      r0 = null;
      if (!(!(r6 == r0))) {
        r3 = make19246(r3);
        r4.getConstants = r3;
      }
      r3 = {name: null, module: null};
      r3.name = r5;
      r3.module = r4;
      return r3;
    }, env);
  }

  // F3181
  function make3181(env) {
    return H.capture(function fn3181(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r7 = H.scope(env);
      r4 = arg2;
      r7[0] = r4;
      r3 = r2[3];
      r0 = void 0;
      r1 = arg1;
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r7[1] = r1;
      if (!(r1)) {
        return r0;
      }
      r3 = r1.module;
      if (!(r3)) {
        r6 = r2[5];
        r5 = r2[4];
        r4 = r1.name;
        r3 = {get: null};
        r7 = make19249(r7);
        r3.get = r7;
        r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      } else {
        r3 = r2[4];
        r2 = r1.name;
        r1 = r1.module;
        r3[r2] = r1;
      }
      return r0;
    }, env);
  }

  // F19245
  function make19245(env) {
    return H.capture(function fn19245(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = env;
      r8 = arg2;
      r5 = r9[2];
      r6 = r5;
      if (r6) {
        r4 = r5.indexOf;
        r4 = Reflect.apply(r4, r5, [r8]);
        r0 = -1;
        r6 = r4 !== r0;
      }
      if (!(r6)) {
        r6 = false;
      }
      r5 = r9[3];
      r10 = r5;
      if (r10) {
        r4 = r5.indexOf;
        r4 = Reflect.apply(r4, r5, [r8]);
        r0 = -1;
        r10 = r4 !== r0;
      }
      if (!(r10)) {
        r10 = false;
      }
      r4 = env.p;
      r7 = r4[1];
      r5 = r4[2];
      r5 = r5[0];
      r2 = void 0;
      r7 = Reflect.apply(r7, r2, [r5]);
      r1 = !r6;
      if (r6) {
        r1 = !r10;
      }
      r5 = "Cannot have a method that is both async and a sync hook";
      r5 = Reflect.apply(r7, r2, [r1, r5]);
      r5 = "promise";
      r7 = r5;
      if (!(r6)) {
        r6 = "async";
        if (r10) {
          r6 = "sync";
        }
        r7 = r6;
      }
      r6 = r9[4];
      r9 = r9[0];
      r4 = H.scope(r4);
      r4[0] = r9;
      r4[1] = r8;
      r4[2] = r7;
      if (!(r7 === r5)) {
        r5 = make19248(r4);
      } else {
        r5 = make19247(r4);
      }
      r4 = arg1;
      r5.type = r7;
      r6[r4] = r5;
      return r2;
    }, env);
  }

  // F19246
  function make19246(env) {
    return H.capture(function fn19246() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r0 = r0[1];
      if (!(r0)) {
        r1 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.freeze;
        r1 = {};
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F19247 · promiseMethodWrapper
  function make19247(env) {
    return H.capture(function promiseMethodWrapper() {
      "use strict";
      const scope = H.scope(env);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      scope[1] = void 0;
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const global_Promise = H.globalValue("Promise");
      const value4 = make30430(scope);
      const value5 = Reflect.construct(global_Promise, [value4]);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F19248 · nonPromiseMethodWrapper
  function make19248(env) {
    return H.capture(function nonPromiseMethodWrapper() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r1 = 0;
      r16 = 0;
      r6 = H.rest(arguments, r16);
      r4 = r6.length;
      r2 = r4 > r1;
      r4 = null;
      if (r2) {
        r5 = r6.length;
        r0 = 1;
        r0 = r5 - r0;
        r4 = r6[r0];
      }
      r5 = r6.length;
      r0 = 1;
      r2 = r5 > r0;
      r5 = null;
      if (r2) {
        r7 = r6.length;
        r0 = 2;
        r0 = r7 - r0;
        r5 = r6[r0];
      }
      r3 = typeof r4 === "function";
      if (!(!(typeof r5 === "function"))) {
        r7 = env.p;
        r8 = r7[1];
        r7 = r7[2];
        r7 = r7[0];
        r2 = void 0;
        r8 = Reflect.apply(r8, r2, [r7]);
        r7 = "Cannot have a non-function arg after a function arg.";
        r7 = Reflect.apply(r8, r2, [r3, r7]);
      }
      r9 = null;
      if (!(!(typeof r4 === "function"))) {
        r9 = r4;
      }
      r10 = null;
      if (!(!(typeof r5 === "function"))) {
        r10 = r5;
      }
      r4 = env;
      r2 = typeof r5 === "function";
      r5 = r6.slice;
      r7 = r6.length;
      r0 = r3 + r2;
      r0 = r7 - r0;
      r8 = Reflect.apply(r5, r6, [r1, r0]);
      r6 = r4[2];
      r5 = "sync";
      if (!(r6 === r5)) {
        r5 = env.p;
        r6 = r5[1];
        r5 = r5[2];
        r5 = r5[1];
        r2 = void 0;
        r5 = Reflect.apply(r6, r2, [r5]);
        r11 = r5.default;
        r7 = r11.enqueueNativeCall;
        r16 = r4[0];
        r15 = r4[1];
        r17 = r11;
        r14 = r8;
        r13 = r10;
        r12 = r9;
        r5 = Reflect.apply(r7, r17, [r16, r15, r14, r13, r12]);
        return r2;
      }
      r5 = env.p;
      r6 = r5[1];
      r5 = r5[2];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r7 = r5.default;
      r6 = r7.callNativeSyncHook;
      r16 = r4[0];
      r15 = r4[1];
      r17 = r7;
      r14 = r8;
      r13 = r10;
      r12 = r9;
      r4 = Reflect.apply(r6, r17, [r16, r15, r14, r13, r12]);
      return r4;
    }, env);
  }

  // F19249 · get
  function make19249(env) {
    return H.capture(function get() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = env.p;
      r3 = r2[1];
      r5 = r3.name;
      r3 = r2[0];
      r4 = r1[1];
      r2 = r1[2];
      r2 = r2[0];
      r0 = void 0;
      r7 = Reflect.apply(r4, r0, [r2]);
      r4 = r1[0];
      r6 = r4.nativeRequireModuleConfig;
      r2 = "Can't lazily create module without nativeRequireModuleConfig";
      r2 = Reflect.apply(r7, r0, [r6, r2]);
      r2 = r4.nativeRequireModuleConfig;
      r2 = Reflect.apply(r2, r4, [r5]);
      r1 = r1[3];
      r2 = Reflect.apply(r1, r0, [r2, r3]);
      r1 = r2;
      if (r1) {
        r1 = r2.module;
      }
      return r1;
    }, env);
  }

  // F30430
  function make30430(env) {
    return H.capture(function fn30430(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env.p.p;
      const value2 = value[1];
      const value3 = value[2];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_default = value5.default;
      const get_enqueueNativeCall = get_default.enqueueNativeCall;
      const get_p = env.p;
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = env[0];
      const value9 = make35894(scope);
      const value10 = make35893(scope);
      Reflect.apply(get_enqueueNativeCall, get_default, [value6, value7, value8, value10, value9]);
      return void 0;
    }, env);
  }

  // F35893
  function make35893(env) {
    return H.capture(function fn35893(arg1) {
      "use strict";
      const value = env[0];
      return value(arg1);
    }, env);
  }

  // F35894
  function make35894(env) {
    return H.capture(function fn35894(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r1 = env;
      r2 = r1[1];
      r1 = env.p;
      r4 = r1[1];
      r1 = globalThis;
      r3 = H.globalValue("Object");
      r1 = r3.assign;
      if (!(r5)) {
        r5 = {};
      }
      r1 = Reflect.apply(r1, r3, [r4, r5]);
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make17(void 0);
};
