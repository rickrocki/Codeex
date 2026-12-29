// Metro 14 · TurboModuleRegistry
module.exports = function(H) {
  // F15
  function make15(env) {
    return H.capture(function module14(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.get = make3177(scope);
      exports.getEnforcing = make3178(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const get___turboModuleProxy = global.__turboModuleProxy;
      scope[3] = get___turboModuleProxy;
      return void 0;
    }, env);
  }

  // F3177 · get
  function make3177(env) {
    return H.capture(function get(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r2 = r3[3];
            r1 = null;
            if (r2 == r1) { block = 27; continue; }
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r4]);
            if (!(r2 == r1)) { block = 67; continue; }
          case 27:
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.default;
            r3 = r3[r4];
            r0 = r3 != r1;
            r2 = null;
            if (!r0) { block = 67; continue; }
            r2 = r3;
          case 67:
            return r2;
        }
      }
    }, env);
  }

  // F3178 · getEnforcing
  function make3178(env) {
    return H.capture(function getEnforcing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r2 = r3[3];
            r1 = null;
            if (r2 == r1) { block = 27; continue; }
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r7]);
            if (!(r2 == r1)) { block = 67; continue; }
          case 27:
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[2];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.default;
            r4 = r4[r7];
            r0 = r4 != r1;
            r2 = null;
            if (!r0) { block = 67; continue; }
            r2 = r4;
          case 67:
            r3 = r3[2];
            r4 = r3.default;
            r0 = r2 != r1;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r5 = "' could not be found. ";
            r3 = "TurboModuleRegistry.getEnforcing(...): '";
            r5 = Reflect.apply(r6, r3, [r7, r5]);
            r3 = "Verify that a module by this name is registered in the native binary.";
            r3 = r5 + r3;
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r0, r3]);
            return r2;
        }
      }
    }, env);
  }

  return make15(void 0);
};
