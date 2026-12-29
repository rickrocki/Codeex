// Metro 1737 · acquireKeepAwake
module.exports = function(H) {
  // F1738
  function make1738(env) {
    return H.capture(function module1737(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make11935(scope);
      scope[8] = make11936(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.acquireKeepAwake = make11937(scope);
      exports.releaseKeepAwake = make11938(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 0;
      scope[4] = false;
      scope[5] = false;
      scope[6] = false;
      return void 0;
    }, env);
  }

  // F11935 · nativeModule
  function make11935(env) {
    return H.capture(function nativeModule() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[2];
      r1 = r1.NativeModules;
      r2 = r1.DSHKeepScreen;
      r3 = r2;
      if (r2) {
        r1 = r2.acquire;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.release;
        r3 = typeof r1 === "function";
      }
      r1 = void 0;
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F11936 · callNative
  function make11936(env) {
    return H.capture(function callNative(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = r3[7];
              r0 = void 0;
              r2 = Reflect.apply(r1, r0, []);
              if (r2) { block = 31; continue; }
              r1 = r3[5];
              if (r1) { block = 29; continue; }
              r1 = true;
              r3[5] = r1;
            case 29:
              handler = -1;
              return r0;
            case 31:
              handler = 44;
              r1 = arg1;
              r1 = r2[r1];
              r1 = Reflect.apply(r1, r2, []);
              block = 46; continue;
            case 44:
              handler = -1;
              r1 = caught;
            case 46:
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

  // F11937 · acquireKeepAwake
  function make11937(env) {
    return H.capture(function acquireKeepAwake() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = r4[6];
      if (!(r2)) {
        r2 = true;
        r4[6] = r2;
        r6 = r4[0];
        r5 = r4[1];
        r7 = r5[1];
        r2 = void 0;
        r7 = Reflect.apply(r6, r2, [r7]);
        r8 = r7.onAppLeave;
        r7 = make23461(r4);
        r7 = Reflect.apply(r8, r2, [r7]);
        r5 = r5[1];
        r5 = Reflect.apply(r6, r2, [r5]);
        r6 = r5.onAppResume;
        r5 = make23462(r4);
        r5 = Reflect.apply(r6, r2, [r5]);
      }
      r2 = r4[3];
      r0 = 1;
      r1 = r2 + r0;
      r4[3] = r1;
      r2 = r4[4];
      if (!(r2)) {
        if (!(!(r1 === r0))) {
          r6 = r4[8];
          r5 = "acquire";
          r2 = void 0;
          r2 = Reflect.apply(r6, r2, [r5]);
        }
        r2 = void 0;
        return r2;
      }
      r2 = false;
      r4[4] = r2;
      r5 = r4[8];
      r4 = "acquire";
      r2 = void 0;
      r3 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F11938 · releaseKeepAwake
  function make11938(env) {
    return H.capture(function releaseKeepAwake() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = r4[3];
      r1 = 0;
      if (!(r2 === r1)) {
        r0 = 1;
        r0 = r2 - r0;
        r4[3] = r0;
        if (!(r1 < r0)) {
          r2 = r4[4];
          if (!(r2)) {
            r6 = r4[8];
            r5 = "release";
            r2 = void 0;
            r3 = Reflect.apply(r6, r2, [r5]);
            return r2;
          }
          r2 = false;
          r4[4] = r2;
          r2 = void 0;
          return r2;
        }
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F23461
  function make23461(env) {
    return H.capture(function fn23461() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[3];
      r0 = 0;
      if (!(r1 === r0)) {
        r1 = r3[4];
        if (!(r1)) {
          r1 = true;
          r3[4] = r1;
          r4 = r3[8];
          r3 = "release";
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, [r3]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23462
  function make23462(env) {
    return H.capture(function fn23462() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[4];
      if (!(r1)) {
        r1 = void 0;
        return r1;
      }
      r1 = false;
      r2[4] = r1;
      r1 = r2[3];
      r0 = 0;
      if (!(!(r1 > r0))) {
        r3 = r2[8];
        r2 = "acquire";
        r1 = void 0;
        r1 = Reflect.apply(r3, r1, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1738(void 0);
};
