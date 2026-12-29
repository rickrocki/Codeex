// Metro 1528 · deviceMemoryProfile
module.exports = function(H) {
  // F1529
  function make1529(env) {
    return H.capture(function module1528(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11002(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceMemoryProfile = make11003(scope);
      exports.deviceTier = make11004(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[4] = null;
      return void 0;
    }, env);
  }

  // F11002 · readProfile
  function make11002(env) {
    return H.capture(function readProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = void 0;
              r7 = void 0;
              r8 = void 0;
              r2 = void 0;
              r6 = void 0;
              r4 = void 0;
              r3 = void 0;
              r9 = r1[3];
              r0 = r9;
              if (!(r9 === r5)) { block = 341; continue; }
              r9 = null;
              r0 = null;
              r1[3] = r9;
              handler = 330;
              r10 = r1[2];
              r11 = r10.NativeModules;
              r12 = r11 == r9;
              r10 = void 0;
              if (r12) { block = 63; continue; }
              r10 = r11.DSHAppMeta;
            case 63:
              handler = 330;
              r7 = r10;
              r11 = r10 == r9;
              r9 = void 0;
              if (r11) { block = 81; continue; }
              r9 = r10.getDeviceProfile;
            case 81:
              handler = 330;
              if (!(typeof r9 === "function")) { block = 321; continue; }
              r9 = r7;
              r7 = r9.getDeviceProfile;
              r7 = Reflect.apply(r7, r9, []);
              r8 = r7;
              if (!(typeof r7 === "string")) { block = 312; continue; }
              r7 = r8;
              r9 = r7.length;
              r7 = 0;
              if (r9 === r7) { block = 312; continue; }
              r7 = globalThis;
              r10 = H.globalValue("JSON");
              r9 = r10.parse;
              r8 = Reflect.apply(r9, r10, [r8]);
              r2 = r8;
              if (!r8) { block = 303; continue; }
              r8 = r2;
              if (!(typeof r8 === "object")) { block = 303; continue; }
              r6 = r2;
              r8 = r2.totalMemoryBytes;
              r2 = void 0;
              if (!(typeof r8 === "number")) { block = 226; continue; }
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r7 = r6;
              r7 = r7.totalMemoryBytes;
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = void 0;
              if (!r7) { block = 226; continue; }
              r7 = r6;
              r2 = r7.totalMemoryBytes;
            case 226:
              handler = 330;
              r4 = r2;
              r2 = r6;
              r7 = r2.lowRamDevice;
              r2 = void 0;
              if (!(typeof r7 === "boolean")) { block = 254; continue; }
              r2 = r6.lowRamDevice;
            case 254:
              handler = 330;
              r3 = r2;
              r2 = r4;
              if (!(r2 === r5)) { block = 271; continue; }
              r2 = r3;
              if (r2 === r5) { block = 294; continue; }
            case 271:
              handler = 330;
              r2 = {totalMemoryBytes: null, lowRamDevice: null};
              r2.totalMemoryBytes = r4;
              r2.lowRamDevice = r3;
              r0 = r2;
              r1[3] = r2;
              block = 332; continue;
            case 294:
              handler = 330;
              r2 = r1[3];
              r0 = r2;
              handler = -1;
              return r2;
            case 303:
              handler = 330;
              r2 = r1[3];
              r0 = r2;
              handler = -1;
              return r2;
            case 312:
              handler = 330;
              r2 = r1[3];
              r0 = r2;
              handler = -1;
              return r2;
            case 321:
              handler = 330;
              r2 = r1[3];
              r0 = r2;
              handler = -1;
              return r2;
            case 330:
              handler = -1;
              r2 = caught;
            case 332:
              handler = -1;
              r1 = r1[3];
              r0 = r1;
              return r1;
            case 341:
              handler = -1;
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

  // F11003 · deviceMemoryProfile
  function make11003(env) {
    return H.capture(function deviceMemoryProfile() {
      const value = env[5];
      return value();
    }, env);
  }

  // F11004 · deviceTier
  function make11004(env) {
    return H.capture(function deviceTier() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[4];
      r0 = null;
      if (!(!(r1 === r0))) {
        r4 = r3[0];
        r2 = r3[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.deviceTierFromProfile;
        r2 = r3[5];
        r2 = Reflect.apply(r2, r0, []);
        r2 = Reflect.apply(r4, r0, [r2]);
        r3[4] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make1529(void 0);
};
