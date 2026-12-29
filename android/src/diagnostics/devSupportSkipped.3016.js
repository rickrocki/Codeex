// Metro 3016 · devSupportSkipped
module.exports = function(H) {
  // F3017
  function make3017(env) {
    return H.capture(function module3016(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make19197(scope);
      scope[5] = make19199(scope);
      scope[6] = make19203(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.devSupportSkipped = make19201(scope);
      exports.devSupportSwitchSupported = make19200(scope);
      exports.disableLiveUpdates = make19198(scope);
      exports.restartForDevSupport = make19204(scope);
      exports.setDevSupportSkipped = make19202(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F19197 · hmrClient
  function make19197(env) {
    return H.capture(function hmrClient() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 38;
              r0 = env;
              r2 = r0[0];
              r0 = r0[1];
              r1 = r0[3];
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = null;
              r2 = r1 == r2;
              if (r2) { block = 36; continue; }
              r0 = r1.default;
            case 36:
              handler = -1;
              return r0;
            case 38:
              handler = -1;
              r0 = caught;
              r0 = void 0;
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

  // F19198 · disableLiveUpdates
  function make19198(env) {
    return H.capture(function disableLiveUpdates() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[4];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
              r2 = null;
              r2 = r1 == r2;
              if (r2) { block = 28; continue; }
              r0 = r1.disable;
            case 28:
              handler = -1;
              if (!(typeof r0 === "function")) { block = 56; continue; }
              handler = 50;
              r0 = r1.disable;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              r0 = true;
              return r0;
            case 50:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 56:
              handler = -1;
              r0 = false;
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

  // F19199 · devSupport
  function make19199(env) {
    return H.capture(function devSupport() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHDevSupport;
    }, env);
  }

  // F19200 · devSupportSwitchSupported
  function make19200(env) {
    return H.capture(function devSupportSwitchSupported() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHDevSupport;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.setSkipDevSupport;
      }
      if (!(!(typeof r1 === "function"))) {
        r1 = r2.isEmbeddedBundleAvailable;
        if (!(!(typeof r1 === "function"))) {
          r1 = r2.isEmbeddedBundleAvailable;
          r1 = Reflect.apply(r1, r2, []);
          if (!(r1)) {
            r0 = false;
            return r0;
          }
        }
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F19201 · devSupportSkipped
  function make19201(env) {
    return H.capture(function devSupportSkipped() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[5];
              r2 = void 0;
              r3 = Reflect.apply(r0, r2, []);
              r0 = null;
              r4 = r3 == r0;
              r1 = void 0;
              if (r4) { block = 30; continue; }
              r1 = r3.getSkipDevSupport;
            case 30:
              handler = -1;
              if (typeof r1 === "function") { block = 63; continue; }
              r0 = r3 == r0;
              r1 = void 0;
              if (r0) { block = 55; continue; }
              r1 = r3.skipDevSupport;
            case 55:
              handler = -1;
              r0 = true;
              r0 = r1 === r0;
              return r0;
            case 63:
              handler = 88;
              r0 = globalThis;
              r1 = H.globalValue("Boolean");
              r0 = r3.getSkipDevSupport;
              r0 = Reflect.apply(r0, r3, []);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 88:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F19202 · setDevSupportSkipped
  function make19202(env) {
    return H.capture(function setDevSupportSkipped(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F19203 · _setDevSupportSkipped
  function make19203(env) {
    return H.capture(function _setDevSupportSkipped() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30356(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F19204 · restartForDevSupport
  function make19204(env) {
    return H.capture(function restartForDevSupport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[3];
              r0 = r0.NativeModules;
              r1 = r0.DSHRestart;
              r0 = null;
              r2 = r1 == r0;
              r0 = void 0;
              if (r2) { block = 35; continue; }
              r0 = r1.restartApp;
            case 35:
              handler = -1;
              if (!(typeof r0 === "function")) { block = 63; continue; }
              handler = 57;
              r0 = r1.restartApp;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              r0 = true;
              return r0;
            case 57:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 63:
              handler = -1;
              r0 = false;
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

  // F30356
  function make30356(env) {
    return H.capture(function fn30356(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make35853(scope));
    }, env);
  }

  // F35853 · ?anon_0_
  function make35853(env) {
    return H.capture(function fn35853(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 313; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 276; continue; }
              handler = 265;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 265;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 265;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 265;
              r5 = 1;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 237; continue; }
              r9 = r1[0];
              r7 = env.p;
              r8 = r7[5];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r10 = null;
              r10 = r8 == r10;
              if (r10) { block = 160; continue; }
              r7 = r8.setSkipDevSupport;
            case 160:
              handler = 265;
              if (!(typeof r7 === "function")) { block = 206; continue; }
              r7 = r8.setSkipDevSupport;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 206:
              handler = 265;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r11 = "dev-support-unavailable";
              r12 = r7;
              r5 = Reflect.construct(r8, [r11]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 237:
              handler = 265;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 256:
              handler = 265;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 265:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 276:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 299; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 299:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 311:
              handler = -1;
              throw r0;
            case 313:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3017(void 0);
};
