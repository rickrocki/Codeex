// Metro 1080 · hideNativeStartup
module.exports = function(H) {
  // F1081
  function make1081(env) {
    return H.capture(function module1080(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r5 = exports;
            r3 = globalThis;
            r8 = H.globalValue("Object");
            r7 = r8.defineProperty;
            r6 = "__esModule";
            r3 = {value: true};
            r3 = Reflect.apply(r7, r8, [r5, r6, r3]);
            r3 = make8034(r4);
            r5.hideNativeStartup = r3;
            r3 = make8032(r4);
            r5.nativeStartupPreference = r3;
            r3 = make8031(r4);
            r5.nativeStartupTheme = r3;
            r3 = make8033(r4);
            r5.persistThemePreference = r3;
            r3 = dependencies;
            r5 = r3[0];
            r1 = void 0;
            r3 = metroRequire;
            r6 = Reflect.apply(r3, r1, [r5]);
            r4[0] = r6;
            r3 = r6.NativeModules;
            r5 = r3.DSHStartup;
            r4[1] = r5;
            r3 = make8030(r4);
            r5 = Reflect.apply(r3, r1, [r5]);
            r4[2] = r5;
            r3 = r5.theme;
            r9 = "dark";
            if (r3 === r9) { block = 166; continue; }
            r8 = r5.theme;
            r3 = "light";
            r7 = null;
            if (!(r8 === r3)) { block = 172; continue; }
          case 166:
            r7 = r5.theme;
          case 172:
            r0 = null;
            r3 = null;
            if (r7 === r3) { block = 254; continue; }
            r6 = r6.Platform;
            r2 = r6 == r0;
            r8 = void 0;
            if (r2) { block = 201; continue; }
            r8 = r6.OS;
          case 201:
            r6 = "harmony";
            r3 = r7;
            if (!(r8 === r6)) { block = 254; continue; }
            r8 = r5.themePreference;
            r6 = "auto";
            if (r8 === r6) { block = 242; continue; }
            r5 = "light";
            if (r8 === r5) { block = 242; continue; }
            r5 = null;
            if (!(r8 === r9)) { block = 245; continue; }
          case 242:
            r5 = r8;
          case 245:
            r3 = r7;
            if (!(r5 === r6)) { block = 254; continue; }
            r3 = null;
          case 254:
            r4[3] = r3;
            return r1;
        }
      }
    }, env);
  }

  // F8030 · startupConstants
  function make8030(env) {
    return H.capture(function startupConstants(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r2 = void 0;
              if (r0) { block = 12; continue; }
              r3 = {};
              return r3;
            case 12:
              handler = -1;
              r3 = env;
              r3 = r3[0];
              r3 = r3.Platform;
              r4 = null;
              r6 = r3 == r4;
              r5 = void 0;
              if (r6) { block = 42; continue; }
              r5 = r3.OS;
            case 42:
              handler = -1;
              r3 = "harmony";
              if (!(r5 === r3)) { block = 103; continue; }
              handler = 97;
              r3 = r0.getConstants;
              r4 = r3 == r4;
              r1 = void 0;
              if (r4) { block = 71; continue; }
              r1 = Reflect.apply(r3, r0, []);
            case 71:
              handler = 97;
              r2 = r1;
              if (!r1) { block = 88; continue; }
              r1 = r2;
              if (typeof r1 === "object") { block = 92; continue; }
            case 88:
              handler = 97;
              r1 = {};
              block = 95; continue;
            case 92:
              handler = 97;
              r1 = r2;
            case 95:
              handler = -1;
              return r1;
            case 97:
              handler = -1;
              r1 = caught;
              r1 = {};
              return r1;
            case 103:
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

  // F8031 · nativeStartupTheme
  function make8031(env) {
    return H.capture(function nativeStartupTheme() {
      return env[3];
    }, env);
  }

  // F8032 · nativeStartupPreference
  function make8032(env) {
    return H.capture(function nativeStartupPreference() {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = env;
            r0 = r0[2];
            r1 = r0.themePreference;
            r0 = "auto";
            if (r1 === r0) { block = 39; continue; }
            r0 = "light";
            if (r1 === r0) { block = 39; continue; }
            r2 = "dark";
            r0 = null;
            if (!(r1 === r2)) { block = 42; continue; }
          case 39:
            r0 = r1;
          case 42:
            return r0;
        }
      }
    }, env);
  }

  // F8033 · persistThemePreference
  function make8033(env) {
    return H.capture(function persistThemePreference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.setThemePreference;
        if (!(r2 == r0)) {
          r1 = arg1;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F8034 · hideNativeStartup
  function make8034(env) {
    return H.capture(function hideNativeStartup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.hide;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1081(void 0);
};
