// Metro 12 · createJavaScriptFlagGetter
module.exports = function(H) {
  // F13
  function make13(env) {
    return H.capture(function module12(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = H.scope(env);
      r4 = global;
      r9 = metroRequire;
      r8 = exports;
      r6 = dependencies;
      r5 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r11, r12, [r8, r10, r7]);
      r7 = make3172(r3);
      r8.createJavaScriptFlagGetter = r7;
      r7 = make3173(r3);
      r8.createNativeFlagGetter = r7;
      r1 = void 0;
      r7 = make3176(r1);
      r8.dangerouslyResetForTesting = r7;
      r7 = make3174(r3);
      r8.getOverrides = r7;
      r7 = make3175(r3);
      r8.setOverrides = r7;
      r7 = r6[0];
      r8 = Reflect.apply(r9, r1, [r7]);
      r7 = r8.default;
      r6 = r6[1];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[0] = r6;
      r6 = H.globalValue("Set");
      r7 = void 0;
      r16 = r7;
      r6 = Reflect.construct(r6, []);
      r6 = H.isObject(r6) ? r6 : r7;
      r3[1] = r6;
      r5 = H.globalValue("Set");
      r6 = void 0;
      r16 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r3[3] = r5;
      r5 = r4.RN$Bridgeless;
      r0 = true;
      r0 = r5 === r0;
      if (!(r0)) {
        r4 = r4.__turboModuleProxy;
        r2 = null;
        r0 = r4 != r2;
      }
      r3[4] = r0;
      return r1;
    }, env);
  }

  // F3172 · createJavaScriptFlagGetter
  function make3172(env) {
    return H.capture(function createJavaScriptFlagGetter(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const scope2 = H.scope(null);
      scope2[0] = make19242(scope);
      scope2[1] = arg2;
      return make19241(scope2);
    }, env);
  }

  // F3173 · createNativeFlagGetter
  function make3173(env) {
    return H.capture(function createNativeFlagGetter(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const scope2 = H.scope(null);
      scope2[0] = make19243(scope);
      scope2[1] = arg2;
      return make19241(scope2);
    }, env);
  }

  // F3174 · getOverrides
  function make3174(env) {
    return H.capture(function getOverrides() {
      return env[2];
    }, env);
  }

  // F3175 · setOverrides
  function make3175(env) {
    return H.capture(function setOverrides(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[2];
      r1 = null;
      if (!(!(r2 == r1))) {
        r5 = r3[1];
        r2 = r5.size;
        r0 = 0;
        if (!(r2 > r0)) {
          r2 = arg1;
          r3[2] = r2;
          r1 = void 0;
          return r1;
        }
        r2 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.from;
        r5 = Reflect.apply(r3, r4, [r5]);
        r4 = r5.join;
        r3 = ", ";
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = H.globalValue("Error");
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "Feature flags were accessed before being overridden: ";
        r6 = Reflect.apply(r3, r2, [r5]);
        r3 = void 0;
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "Feature flags cannot be overridden more than once";
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F3176 · dangerouslyResetForTesting
  function make3176(env) {
    return H.capture(function dangerouslyResetForTesting() {
      return void 0;
    }, env);
  }

  // F19241
  function make19241(env) {
    return H.capture(function fn19241() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[2];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = r2[0];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        if (!(!(r3 == r1))) {
          r3 = r2[1];
        }
        r2[2] = r3;
      }
      r2 = r2[2];
      return r2;
    }, env);
  }

  // F19242
  function make19242(env) {
    return H.capture(function fn19242() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r6 = r3[1];
      r5 = r6.add;
      r4 = env;
      r4 = r4[0];
      r5 = Reflect.apply(r5, r6, [r4]);
      r5 = r3[2];
      r0 = null;
      r2 = r5 == r0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r5[r4];
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = Reflect.apply(r4, r5, []);
        }
      }
      return r3;
    }, env);
  }

  // F19243
  function make19243(env) {
    return H.capture(function fn19243() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env.p;
      r3 = env;
      r4 = r3[0];
      r3 = r5[0];
      r6 = r3.default;
      if (!(r6)) {
        r6 = r5[3];
        r7 = r6.has;
        r7 = Reflect.apply(r7, r6, [r4]);
        if (!(r7)) {
          r0 = r5[4];
          if (r0) {
            r5 = r6.add;
            r5 = Reflect.apply(r5, r6, [r4]);
          }
        }
      }
      r5 = r3.default;
      r0 = null;
      r2 = r5 == r0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r5[r4];
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = Reflect.apply(r4, r5, []);
        }
      }
      return r3;
    }, env);
  }

  return make13(void 0);
};
