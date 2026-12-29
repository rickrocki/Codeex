// Metro 1291 · NitroModules
module.exports = function(H) {
  // F1292
  function make1292(env) {
    return H.capture(function module1291(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = H.scope(env);
              r3 = metroRequire;
              r5[0] = r3;
              r2 = exports;
              r1 = dependencies;
              r5[1] = r1;
              r0 = void 0;
              r6 = void 0;
              r4 = globalThis;
              r10 = H.globalValue("Object");
              r9 = r10.defineProperty;
              r8 = "__esModule";
              r7 = {value: true};
              r7 = Reflect.apply(r9, r10, [r2, r8, r7]);
              r2.NitroModules = r0;
              r9 = H.globalValue("Object");
              r8 = r9.defineProperty;
              r7 = {enumerable: true, get: null};
              r5 = make9939(r5);
              r7.get = r5;
              r5 = "isRuntimeAlive";
              r5 = Reflect.apply(r8, r9, [r2, r5, r7]);
              r5 = r1[1];
              r8 = Reflect.apply(r3, r0, [r5]);
              r5 = r1[0];
              r5 = Reflect.apply(r3, r0, [r5]);
              r5 = r5.getInstalledNitro;
              r5 = Reflect.apply(r5, r0, []);
              r7 = null;
              if (!(r5 == r7)) { block = 343; continue; }
              handler = 306;
              r10 = r8.TurboModuleRegistry;
              r9 = r10.getEnforcing;
              r8 = "NitroModules";
              r6 = Reflect.apply(r9, r10, [r8]);
              handler = -1;
              r8 = r6;
              r6 = r8.install;
              r8 = Reflect.apply(r6, r8, []);
              if (!(r8 == r7)) { block = 261; continue; }
              r6 = r1[0];
              r6 = Reflect.apply(r3, r0, [r6]);
              r6 = r6.getInstalledNitro;
              r6 = Reflect.apply(r6, r0, []);
              if (!(r6 == r7)) { block = 363; continue; }
              r7 = H.globalValue("Error");
              r10 = void 0;
              r13 = "NitroModules was installed, but `global.NitroModulesProxy` was null!";
              r14 = r10;
              r6 = Reflect.construct(r7, [r13]);
              r7 = r1[2];
              r7 = Reflect.apply(r3, r0, [r7]);
              r9 = r7.ModuleNotFoundError;
              r7 = void 0;
              r13 = H.isObject(r6) ? r6 : r10;
              r14 = r7;
              r6 = Reflect.construct(r9, [r13]);
              r6 = H.isObject(r6) ? r6 : r7;
              throw r6;
            case 261:
              handler = -1;
              r7 = H.globalValue("Error");
              r4 = H.globalValue("HermesInternal");
              r6 = r4.concat;
              r4 = "Failed to install Nitro: ";
              r13 = Reflect.apply(r6, r4, [r8]);
              r6 = void 0;
              r14 = r6;
              r4 = Reflect.construct(r7, [r13]);
              r4 = H.isObject(r4) ? r4 : r6;
              throw r4;
            case 306:
              handler = -1;
              r7 = caught;
              r4 = r1[2];
              r4 = Reflect.apply(r3, r0, [r4]);
              r4 = r4.ModuleNotFoundError;
              r6 = void 0;
              r14 = r6;
              r13 = r7;
              r4 = Reflect.construct(r4, [r13]);
              r4 = H.isObject(r4) ? r4 : r6;
              throw r4;
            case 343:
              handler = -1;
              r4 = r1[0];
              r4 = Reflect.apply(r3, r0, [r4]);
              r4 = r4.assertNitroVersion;
              r4 = Reflect.apply(r4, r0, [r5]);
            case 363:
              handler = -1;
              r1 = r1[0];
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = r1.getNitroModules;
              r1 = Reflect.apply(r1, r0, []);
              r2.NitroModules = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9939 · get
  function make9939(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isRuntimeAlive;
    }, env);
  }

  return make1292(void 0);
};
