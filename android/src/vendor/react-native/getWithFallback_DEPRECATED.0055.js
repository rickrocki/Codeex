// Metro 55 · getWithFallback_DEPRECATED
module.exports = function(H) {
  // F56
  function make56(env) {
    return H.capture(function module55(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      scope[1] = metroRequire;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.get = make3342(scope);
      exports.getWithFallback_DEPRECATED = make3343(scope);
      exports.setRuntimeConfigProvider = make3341(scope);
      exports.unstable_hasStaticViewConfig = make3344(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[3] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[4] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[5] = value10;
      const value11 = dependencies[3];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[6] = value13;
      const value14 = dependencies[0];
      const imported9 = metroRequire(value14);
      const get_default5 = imported9.default;
      const value15 = dependencies[6];
      const imported10 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[7] = value16;
      const value17 = dependencies[3];
      const imported11 = metroRequire(value17);
      const get_default6 = imported11.default;
      const value18 = dependencies[7];
      const imported12 = metroRequire(value18);
      Reflect.apply(get_default6, imported11, [imported12]);
      return void 0;
    }, env);
  }

  // F3341 · setRuntimeConfigProvider
  function make3341(env) {
    return H.capture(function setRuntimeConfigProvider(arg1) {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[8];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = arg1;
        r2[8] = r1;
      }
      return r0;
    }, env);
  }

  // F3342 · get
  function make3342(env) {
    return H.capture(function get(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[5];
      const get_register = value.register;
      const value2 = make19288(scope);
      Reflect.apply(get_register, value, [arg1, value2]);
      return arg1;
    }, env);
  }

  // F3343 · getWithFallback_DEPRECATED
  function make3343(env) {
    return H.capture(function getWithFallback_DEPRECATED(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = arg1;
            r6 = arg2;
            r4 = r5[8];
            r1 = null;
            if (r4 == r1) { block = 68; continue; }
            r4 = r5[8];
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r3]);
            if (r4 == r1) { block = 123; continue; }
            r4 = H.scope(env);
            r4[0] = r3;
            r4[1] = r6;
            r8 = r5[5];
            r7 = r8.register;
            r4 = make19288(r4);
            r4 = Reflect.apply(r7, r8, [r3, r4]);
            return r3;
          case 68:
            r4 = r5[7];
            r7 = r4.default;
            r4 = r5[8];
            r2 = r4 == r1;
            r4 = "Unexpected invocation!";
            r0 = void 0;
            r4 = Reflect.apply(r7, r0, [r2, r4]);
            r4 = r5[4];
            r7 = r4.default;
            r4 = r7.getViewManagerConfig;
            r4 = Reflect.apply(r4, r7, [r3]);
            if (!(r4 == r1)) { block = 169; continue; }
          case 123:
            r1 = void 0;
            r4 = make19289(r1);
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r8 = ")";
            r7 = "Fallback(";
            r7 = Reflect.apply(r9, r7, [r3, r8]);
            r4.displayName = r7;
            return r4;
          case 169:
            r4 = H.scope(env);
            r4[0] = r3;
            r4[1] = r6;
            r6 = r5[5];
            r5 = r6.register;
            r4 = make19288(r4);
            r4 = Reflect.apply(r5, r6, [r3, r4]);
            return r3;
        }
      }
    }, env);
  }

  // F3344 · unstable_hasStaticViewConfig
  function make3344(env) {
    return H.capture(function unstable_hasStaticViewConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[8];
      r1 = null;
      r2 = r5 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r4 = arg1;
        r3 = Reflect.apply(r5, r0, [r4]);
      }
      if (!(!(r3 == r1))) {
        r3 = {native: true};
      }
      r3 = r3.native;
      r1 = !r3;
      return r1;
    }, env);
  }

  // F19288
  function make19288(env) {
    return H.capture(function fn19288() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = env.p;
            r7 = r4[8];
            r2 = null;
            r1 = r7 == r2;
            r0 = void 0;
            r3 = void 0;
            if (r1) { block = 32; continue; }
            r6 = r5[0];
            r3 = Reflect.apply(r7, r0, [r6]);
          case 32:
            if (!(r3 == r2)) { block = 66; continue; }
            r6 = {native: null, verify: false};
            r7 = r4[0];
            r7 = r7.RN$Bridgeless;
            r1 = !r7;
            r6.native = r1;
            r3 = r6;
          case 66:
            r9 = r3.native;
            r6 = r3.verify;
            if (r9) { block = 141; continue; }
            r7 = r4[1];
            r3 = r4[2];
            r3 = r3[8];
            r3 = Reflect.apply(r7, r0, [r3]);
            r7 = r3.createViewConfig;
            r3 = r5[1];
            r3 = Reflect.apply(r3, r0, []);
            r3 = Reflect.apply(r7, r0, [r3]);
            if (!(r3 == r2)) { block = 139; continue; }
            r7 = r4[3];
            r8 = r7.default;
            r7 = r5[0];
            r3 = Reflect.apply(r8, r0, [r7]);
          case 139:
            block = 202; continue;
          case 141:
            r7 = r4[3];
            r8 = r7.default;
            r7 = r5[0];
            r7 = Reflect.apply(r8, r0, [r7]);
            if (!(r7 == r2)) { block = 199; continue; }
            r10 = r4[1];
            r8 = r4[2];
            r8 = r8[8];
            r8 = Reflect.apply(r10, r0, [r8]);
            r10 = r8.createViewConfig;
            r8 = r5[1];
            r8 = Reflect.apply(r8, r0, []);
            r7 = Reflect.apply(r10, r0, [r8]);
          case 199:
            r3 = r7;
          case 202:
            r7 = r4[7];
            r10 = r7.default;
            r1 = r3 != r2;
            r8 = r5[0];
            r7 = "NativeComponentRegistry.get: both static and native view config are missing for native component \"%s\".";
            r7 = Reflect.apply(r10, r0, [r1, r7, r8]);
            if (!r6) { block = 323; continue; }
            r7 = r3;
            if (r9) { block = 255; continue; }
            r6 = r4[3];
            r6 = r6.default;
            r7 = Reflect.apply(r6, r0, [r8]);
          case 255:
            if (r7 == r2) { block = 325; continue; }
            r6 = r3;
            if (!r9) { block = 301; continue; }
            r10 = r4[1];
            r9 = r4[2];
            r9 = r9[8];
            r9 = Reflect.apply(r10, r0, [r9]);
            r9 = r9.createViewConfig;
            r5 = r5[1];
            r5 = Reflect.apply(r5, r0, []);
            r6 = Reflect.apply(r9, r0, [r5]);
          case 301:
            r5 = r4[6];
            r4 = r5.validate;
            r4 = Reflect.apply(r4, r5, [r8, r7, r6]);
            r4 = r4.type;
          case 323:
            return r3;
          case 325:
            return r3;
        }
      }
    }, env);
  }

  // F19289 · FallbackNativeComponent
  function make19289(env) {
    return H.capture(function FallbackNativeComponent(arg1) {
      return null;
    }, env);
  }

  return make56(void 0);
};
