// Metro 1441 · attachKeyboardDock
module.exports = function(H) {
  // F1442
  function make1442(env) {
    return H.capture(function module1441(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r5 = exports;
      r3 = make10044(r2);
      r2[6] = r3;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r0 = void 0;
      r5.KEYBOARD_DOCK_SETTLED_EVENT = r0;
      r4 = make10040(r2);
      r5.attachKeyboardDock = r4;
      r4 = make10042(r2);
      r5.detachKeyboardDock = r4;
      r4 = make10045(r2);
      r5.ensureKeyboardDockSubscription = r4;
      r5.hasNativeKeyboardDock = r0;
      r4 = make10043(r2);
      r5.subscribeKeyboardDockSettled = r4;
      r4 = make10041(r2);
      r5.updateKeyboardDock = r4;
      r4 = dependencies;
      r6 = r4[0];
      r4 = metroRequire;
      r4 = Reflect.apply(r4, r0, [r6]);
      r2[0] = r4;
      r4 = r4.NativeModules;
      r4 = r4.DSHKeyboardDock;
      r7 = void 0;
      if (r4) {
        r6 = r4.attach;
        r7 = void 0;
        if (!(!(typeof r6 === "function"))) {
          r7 = r4;
        }
      }
      r2[1] = r7;
      r6 = H.globalValue("Boolean");
      r4 = r7;
      if (r4) {
        r7 = r7.attach;
        r4 = typeof r7 === "function";
      }
      r4 = Reflect.apply(r6, r0, [r4]);
      r5.hasNativeKeyboardDock = r4;
      r2[2] = r4;
      r4 = "dsh.keyboardDock.settled";
      r5.KEYBOARD_DOCK_SETTLED_EVENT = r4;
      r2[3] = r4;
      r1 = null;
      r2[4] = r1;
      r3 = H.globalValue("Set");
      r4 = void 0;
      r12 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r2[5] = r3;
      r1 = false;
      r2[7] = r1;
      return r0;
    }, env);
  }

  // F10040 · attachKeyboardDock
  function make10040(env) {
    return H.capture(function attachKeyboardDock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[1];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg1;
        r2 = arg2;
        r1 = r4.attach;
        r1 = Reflect.apply(r1, r4, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F10041 · updateKeyboardDock
  function make10041(env) {
    return H.capture(function updateKeyboardDock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[1];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg1;
        r2 = arg2;
        r1 = r4.update;
        r1 = Reflect.apply(r1, r4, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F10042 · detachKeyboardDock
  function make10042(env) {
    return H.capture(function detachKeyboardDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = r3.detach;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F10043 · subscribeKeyboardDockSettled
  function make10043(env) {
    return H.capture(function subscribeKeyboardDockSettled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = {};
      }
      r3 = env;
      r0 = r3[7];
      if (!(r0)) {
        r6 = r3[2];
        if (r6) {
          r8 = r3[1];
          if (r8) {
            r0 = true;
            r3[7] = r0;
            r6 = r3[0];
            r6 = r6.NativeEventEmitter;
            r7 = void 0;
            r12 = r7;
            r11 = r8;
            r6 = Reflect.construct(r6, [r11]);
            r9 = H.isObject(r6) ? r6 : r7;
            r8 = r9.addListener;
            r7 = r3[3];
            r6 = make22485(r3);
            r6 = Reflect.apply(r8, r9, [r7, r6]);
          }
        }
      }
      r7 = r3[5];
      r6 = r7.add;
      r6 = Reflect.apply(r6, r7, [r4]);
      r5 = r5.replay;
      r0 = false;
      if (!(r5 === r0)) {
        r3 = r3[4];
        if (r3) {
          r3 = Reflect.apply(r4, r1, [r3]);
        }
      }
      r2 = make22484(r2);
      return r2;
    }, env);
  }

  // F10044 · emitSettled
  function make10044(env) {
    return H.capture(function emitSettled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r0[4] = r3;
              r7 = r0[5];
              r0 = [];
              r6 = 0;
              r8 = r0;
              r1 = H.append(r8, r7, r6);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 35:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 63; continue; }
              handler = 56;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 35; continue;
            case 56:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 63:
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

  // F10045 · ensureKeyboardDockSubscription
  function make10045(env) {
    return H.capture(function ensureKeyboardDockSubscription() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = r1[7];
      if (!(r0)) {
        r2 = r1[2];
        if (r2) {
          r4 = r1[1];
          if (r4) {
            r0 = true;
            r1[7] = r0;
            r2 = r1[0];
            r2 = r2.NativeEventEmitter;
            r3 = void 0;
            r7 = r3;
            r6 = r4;
            r2 = Reflect.construct(r2, [r6]);
            r4 = H.isObject(r2) ? r2 : r3;
            r3 = r4.addListener;
            r2 = r1[3];
            r1 = make22485(r1);
            r1 = Reflect.apply(r3, r4, [r2, r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22484
  function make22484(env) {
    return H.capture(function fn22484() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22485
  function make22485(env) {
    return H.capture(function fn22485(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 89; continue; }
            r2 = r5.height;
            if (!(typeof r2 === "number")) { block = 89; continue; }
            r2 = env;
            r3 = r2[6];
            r2 = {height: null, reason: null};
            r4 = r5.height;
            r2.height = r4;
            r6 = r5.reason;
            r4 = "focus";
            if (r6 === r4) { block = 71; continue; }
            r7 = r5.reason;
            r4 = "insets";
            r6 = "resume";
            if (!(r7 === r6)) { block = 76; continue; }
          case 71:
            r4 = r5.reason;
          case 76:
            r2.reason = r4;
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2]);
            return r0;
          case 89:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make1442(void 0);
};
