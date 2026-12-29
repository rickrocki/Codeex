// Metro 2237 · canForceLandscape
module.exports = function(H) {
  // F2238
  function make2238(env) {
    return H.capture(function module2237(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make15762(scope);
      scope[2] = make15763(scope);
      scope[3] = make15764(void 0);
      scope[4] = make15768(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canForceLandscape = make15765(scope);
      exports.canLockPortrait = make15769(scope);
      exports.isForceLandscape = make15766(scope);
      exports.isPortraitLocked = make15770(scope);
      exports.setBrowserRotationAllowed = make15772(scope);
      exports.setForceLandscape = make15767(scope);
      exports.setPortraitLocked = make15771(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F15762 · androidIgnoresLargeScreenOrientation
  function make15762(env) {
    return H.capture(function androidIgnoresLargeScreenOrientation() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r3 = r3[0];
      r4 = r3.Platform;
      r1 = null;
      r2 = r4 == r1;
      r1 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r4.OS;
      }
      r3 = "android";
      if (!(!(r5 === r3))) {
        r3 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r4.Version;
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (r3) {
          r0 = 36;
          r3 = r4 >= r0;
        }
        return r3;
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F15763 · nativeOrientation
  function make15763(env) {
    return H.capture(function nativeOrientation() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[0];
      r1 = r1.NativeModules;
      r2 = r1.DSHOrientation;
      r3 = r2;
      if (r2) {
        r1 = r2.isLargeScreen;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.isLocked;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.setLocked;
        r3 = typeof r1 === "function";
      }
      r1 = void 0;
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F15764 · truthy
  function make15764(env) {
    return H.capture(function truthy(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = true;
      r1 = r3 === r1;
      if (!(r1)) {
        r0 = 1;
        r1 = r3 === r0;
      }
      return r1;
    }, env);
  }

  // F15765 · canForceLandscape
  function make15765(env) {
    return H.capture(function canForceLandscape() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[2];
              r2 = void 0;
              r3 = Reflect.apply(r1, r2, []);
              if (r3) { block = 20; continue; }
              r1 = false;
              return r1;
            case 20:
              handler = -1;
              r1 = r0[1];
              r1 = Reflect.apply(r1, r2, []);
              if (r1) { block = 58; continue; }
              handler = 52;
              r1 = r0[3];
              r0 = r3.isLargeScreen;
              r0 = Reflect.apply(r0, r3, []);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 52:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 58:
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

  // F15766 · isForceLandscape
  function make15766(env) {
    return H.capture(function isForceLandscape() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[2];
              r2 = void 0;
              r3 = Reflect.apply(r1, r2, []);
              if (r3) { block = 20; continue; }
              r1 = false;
              return r1;
            case 20:
              handler = 41;
              r1 = r0[3];
              r0 = r3.isLocked;
              r0 = Reflect.apply(r0, r3, []);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 41:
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

  // F15767 · setForceLandscape
  function make15767(env) {
    return H.capture(function setForceLandscape(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[2];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              if (r3) { block = 18; continue; }
              return r0;
            case 18:
              handler = 34;
              r2 = arg1;
              r1 = r3.setLocked;
              r1 = Reflect.apply(r1, r3, [r2]);
              block = 36; continue;
            case 34:
              handler = -1;
              r1 = caught;
            case 36:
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

  // F15768 · nativePortrait
  function make15768(env) {
    return H.capture(function nativePortrait() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[0];
      r1 = r1.NativeModules;
      r2 = r1.DSHOrientation;
      r3 = r2;
      if (r2) {
        r1 = r2.isLargeScreen;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.isPortraitLocked;
        r3 = typeof r1 === "function";
      }
      if (r3) {
        r1 = r2.setPortraitLocked;
        r3 = typeof r1 === "function";
      }
      r1 = void 0;
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F15769 · canLockPortrait
  function make15769(env) {
    return H.capture(function canLockPortrait() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[4];
              r2 = void 0;
              r3 = Reflect.apply(r1, r2, []);
              if (r3) { block = 20; continue; }
              r1 = false;
              return r1;
            case 20:
              handler = 44;
              r1 = r0[3];
              r0 = r3.isLargeScreen;
              r0 = Reflect.apply(r0, r3, []);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              r0 = !r0;
              return r0;
            case 44:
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

  // F15770 · isPortraitLocked
  function make15770(env) {
    return H.capture(function isPortraitLocked() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[4];
              r2 = void 0;
              r3 = Reflect.apply(r1, r2, []);
              if (r3) { block = 20; continue; }
              r1 = false;
              return r1;
            case 20:
              handler = 41;
              r1 = r0[3];
              r0 = r3.isPortraitLocked;
              r0 = Reflect.apply(r0, r3, []);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 41:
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

  // F15771 · setPortraitLocked
  function make15771(env) {
    return H.capture(function setPortraitLocked(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[4];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              if (r3) { block = 18; continue; }
              return r0;
            case 18:
              handler = 34;
              r2 = arg1;
              r1 = r3.setPortraitLocked;
              r1 = Reflect.apply(r1, r3, [r2]);
              block = 36; continue;
            case 34:
              handler = -1;
              r1 = caught;
            case 36:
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

  // F15772 · setBrowserRotationAllowed
  function make15772(env) {
    return H.capture(function setBrowserRotationAllowed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[0];
              r2 = r1.Platform;
              r0 = null;
              r4 = r2 == r0;
              r0 = void 0;
              r3 = void 0;
              if (r4) { block = 32; continue; }
              r3 = r2.OS;
            case 32:
              handler = -1;
              r2 = "ios";
              if (!(r3 === r2)) { block = 90; continue; }
              r1 = r1.NativeModules;
              r3 = r1.DSHOrientation;
              if (!r3) { block = 88; continue; }
              r1 = r3.setBrowserRotationAllowed;
              if (!(typeof r1 === "function")) { block = 88; continue; }
              handler = 84;
              r2 = arg1;
              r1 = r3.setBrowserRotationAllowed;
              r1 = Reflect.apply(r1, r3, [r2]);
              block = 86; continue;
            case 84:
              handler = -1;
              r1 = caught;
            case 86:
              handler = -1;
              return r0;
            case 88:
              handler = -1;
              return r0;
            case 90:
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

  return make2238(void 0);
};
