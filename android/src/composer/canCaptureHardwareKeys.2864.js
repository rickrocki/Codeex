// Metro 2864 · canCaptureHardwareKeys
module.exports = function(H) {
  // F2865
  function make2865(env) {
    return H.capture(function module2864(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make18580(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HARDWARE_KEY_EVENT = void 0;
      exports.canCaptureHardwareKeys = make18581(scope);
      exports.setHardwareKeyCapture = make18582(scope);
      exports.subscribeHardwareKeys = make18583(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      exports.HARDWARE_KEY_EVENT = "DSHKeyboardKey";
      scope[1] = "DSHKeyboardKey";
      return void 0;
    }, env);
  }

  // F18580 · nativeKeyboard
  function make18580(env) {
    return H.capture(function nativeKeyboard() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[0];
      r1 = r1.NativeModules;
      r2 = r1.DSHKeyboard;
      r1 = void 0;
      if (r2) {
        r3 = r2.setCapture;
        r1 = void 0;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F18581 · canCaptureHardwareKeys
  function make18581(env) {
    return H.capture(function canCaptureHardwareKeys() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[0];
      r1 = r1.NativeModules;
      r2 = r1.DSHKeyboard;
      r0 = void 0;
      r1 = void 0;
      if (r2) {
        r3 = r2.setCapture;
        r1 = void 0;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F18582 · setHardwareKeyCapture
  function make18582(env) {
    return H.capture(function setHardwareKeyCapture(arg1) {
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
              r1 = r3.setCapture;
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

  // F18583 · subscribeHardwareKeys
  function make18583(env) {
    return H.capture(function subscribeHardwareKeys(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r3 = r2[0];
      r4 = r3.NativeModules;
      r4 = r4.DSHKeyboard;
      r0 = void 0;
      r5 = void 0;
      if (r4) {
        r6 = r4.setCapture;
        r5 = void 0;
        if (!(!(typeof r6 === "function"))) {
          r5 = r4;
        }
      }
      if (!(r5)) {
        r4 = make29379(r0);
        return r4;
      }
      r3 = r3.NativeEventEmitter;
      r4 = void 0;
      r9 = r4;
      r8 = r5;
      r3 = Reflect.construct(r3, [r8]);
      r5 = H.isObject(r3) ? r3 : r4;
      r4 = r5.addListener;
      r3 = r2[1];
      r2 = make29380(r1);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[1] = r2;
      r1 = make29381(r1);
      return r1;
    }, env);
  }

  // F29379
  function make29379(env) {
    return H.capture(function fn29379() {
      return void 0;
    }, env);
  }

  // F29380
  function make29380(env) {
    return H.capture(function fn29380(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = null;
            r1 = r2 == r0;
            r0 = void 0;
            r3 = void 0;
            if (r1) { block = 21; continue; }
            r3 = r2.key;
          case 21:
            r2 = "up";
            if (r3 === r2) { block = 65; continue; }
            r2 = "down";
            if (r3 === r2) { block = 65; continue; }
            r2 = "enter";
            if (r3 === r2) { block = 65; continue; }
            r2 = "1";
            if (r3 === r2) { block = 65; continue; }
            r2 = "2";
            if (!(r3 === r2)) { block = 77; continue; }
          case 65:
            r2 = env;
            r2 = r2[0];
            r2 = Reflect.apply(r2, r0, [r3]);
          case 77:
            return r0;
        }
      }
    }, env);
  }

  // F29381
  function make29381(env) {
    return H.capture(function fn29381() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make2865(void 0);
};
