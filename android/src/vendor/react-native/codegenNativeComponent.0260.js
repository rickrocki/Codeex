// Metro 260 · codegenNativeComponent
module.exports = function(H) {
  // F261
  function make261(env) {
    return H.capture(function module260(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[1] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value7;
      exports.default = make4659(scope);
      return void 0;
    }, env);
  }

  // F4659 · codegenNativeComponent
  function make4659(env) {
    return H.capture(function codegenNativeComponent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r9 = arg1;
            r3 = arg2;
            r2 = r1[0];
            r2 = r2.RN$Bridgeless;
            r5 = r9;
            if (!r3) { block = 46; continue; }
            r2 = r3.paperComponentName;
            r0 = null;
            r5 = r9;
            if (r2 == r0) { block = 46; continue; }
            r5 = r3.paperComponentName;
          case 46:
            r0 = null;
            r2 = r5;
            if (r3 == r0) { block = 212; continue; }
            r4 = r3.paperComponentNameDeprecated;
            r2 = r5;
            if (r4 == r0) { block = 212; continue; }
            r4 = r1[2];
            r6 = r4.default;
            r5 = r6.hasViewManagerConfig;
            r5 = Reflect.apply(r5, r6, [r9]);
            r2 = r9;
            if (r5) { block = 212; continue; }
            r5 = r3.paperComponentNameDeprecated;
            if (r5 == r0) { block = 135; continue; }
            r6 = r4.default;
            r5 = r6.hasViewManagerConfig;
            r4 = r3.paperComponentNameDeprecated;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 206; continue; }
          case 135:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r8 = r3.paperComponentNameDeprecated;
            if (!(r8 == r0)) { block = 159; continue; }
            r8 = "(unknown)";
          case 159:
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = " or ";
            r4 = "Failed to find native component for either ";
            r12 = Reflect.apply(r7, r4, [r9, r5, r8]);
            r5 = void 0;
            r13 = r5;
            r4 = Reflect.construct(r6, [r12]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 206:
            r2 = r3.paperComponentNameDeprecated;
          case 212:
            r1 = r1[1];
            r1 = r1.default;
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r1;
        }
      }
    }, env);
  }

  return make261(void 0);
};
