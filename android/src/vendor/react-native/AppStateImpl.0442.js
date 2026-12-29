// Metro 442 · AppStateImpl
module.exports = function(H) {
  // F443
  function make443(env) {
    return H.capture(function module442(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = H.scope(env);
      r10 = metroRequire;
      r4 = exports;
      r5 = dependencies;
      r6 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r4, r7, r6]);
      r0 = void 0;
      r4.default = r0;
      r6 = r5[0];
      r8 = Reflect.apply(r10, r0, [r6]);
      r7 = r8.default;
      r6 = r5[1];
      r6 = Reflect.apply(r10, r0, [r6]);
      r8 = Reflect.apply(r7, r8, [r6]);
      r3[0] = r8;
      r6 = r5[0];
      r9 = Reflect.apply(r10, r0, [r6]);
      r7 = r9.default;
      r6 = r5[2];
      r6 = Reflect.apply(r10, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[1] = r6;
      r7 = r5[0];
      r11 = Reflect.apply(r10, r0, [r7]);
      r9 = r11.default;
      r7 = r5[3];
      r7 = Reflect.apply(r10, r0, [r7]);
      r7 = Reflect.apply(r9, r11, [r7]);
      r7 = r5[0];
      r9 = Reflect.apply(r10, r0, [r7]);
      r7 = r9.default;
      r5 = r5[4];
      r5 = Reflect.apply(r10, r0, [r5]);
      r7 = Reflect.apply(r7, r9, [r5]);
      r3[2] = r7;
      r3 = make5465(r3); r5 = r3.prototype;
      r10 = r5;
      r9 = "addEventListener";
      r5 = make5466(r0);
      H.own(r10, r9, r5, false);
      r5 = H.scope(env);
      r3 = r3.prototype;
      r3 = H.objectOf(r3);
      r5[2] = r3;
      r1 = null;
      H.own(r3, "currentState", r1);
      r5[1] = r0;
      r5[0] = r0;
      r9 = r7.default;
      if (!(r9 == r1)) {
        r2 = true;
        r3.isAvailable = r2;
        r8 = r8.default;
        r9 = void 0;
        r15 = r9;
        r14 = null;
        r8 = Reflect.construct(r8, [r14]);
        r11 = H.isObject(r8) ? r8 : r9;
        r5[1] = r11;
        r3._emitter = r11;
        r9 = r7.default;
        r8 = r9.getConstants;
        r8 = Reflect.apply(r8, r9, []);
        r8 = r8.initialAppState;
        r3.currentState = r8;
        r1 = false;
        r5[0] = r1;
        r10 = r11.addListener;
        r9 = "appStateDidChange";
        r8 = make19905(r5);
        r8 = Reflect.apply(r10, r11, [r9, r8]);
        r8 = r7.default;
        r7 = r8.getCurrentAppState;
        r6 = r6.default;
        r5 = make19906(r5);
        r5 = Reflect.apply(r7, r8, [r5, r6]);
      } else {
        r1 = false;
        r3.isAvailable = r1;
      }
      r4.default = r3;
      return r0;
    }, env);
  }

  // F5465 · AppStateImpl
  function make5465(env) {
    return H.capture(function AppStateImpl() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = H.scope(null);
      r2 = new.target;
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r3[2] = r2;
      r0 = null;
      H.own(r2, "currentState", r0);
      r1 = void 0;
      r3[1] = r1;
      r3[0] = r1;
      r5 = r4[2];
      r6 = r5.default;
      if (!(r6 == r0)) {
        r1 = true;
        r2.isAvailable = r1;
        r6 = r4[0];
        r6 = r6.default;
        r7 = void 0;
        r12 = r7;
        r11 = null;
        r6 = Reflect.construct(r6, [r11]);
        r9 = H.isObject(r6) ? r6 : r7;
        r3[1] = r9;
        r2._emitter = r9;
        r7 = r5.default;
        r6 = r7.getConstants;
        r6 = Reflect.apply(r6, r7, []);
        r6 = r6.initialAppState;
        r2.currentState = r6;
        r0 = false;
        r3[0] = r0;
        r8 = r9.addListener;
        r7 = "appStateDidChange";
        r6 = make19905(r3);
        r6 = Reflect.apply(r8, r9, [r7, r6]);
        r6 = r5.default;
        r5 = r6.getCurrentAppState;
        r4 = r4[1];
        r4 = r4.default;
        r3 = make19906(r3);
        r3 = Reflect.apply(r5, r6, [r3, r4]);
      } else {
        r0 = false;
        r2.isAvailable = r0;
      }
      return r2;
    }, env);
  }

  // F5466 · addEventListener
  function make5466(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r6 = arg1;
      r1[0] = r6;
      r2 = this;
      r4 = r2._emitter;
      r0 = null;
      if (!(r4 == r0)) {
        r2 = arg2;
        r3 = "change";
        if (!(r3 === r6)) {
          r5 = "memoryWarning";
          if (!(r5 === r6)) {
            r3 = "blur";
            if (!(r3 === r6)) {
              r3 = "focus";
              if (!(r3 === r6)) {
                r3 = globalThis;
                r7 = H.globalValue("Error");
                r3 = "Trying to subscribe to unknown event: ";
                r9 = r3 + r6;
                r6 = void 0;
                r10 = r6;
                r3 = Reflect.construct(r7, [r9]);
                r3 = H.isObject(r3) ? r3 : r6;
                throw r3;
              }
            }
            r1[2] = r2;
            r7 = r4.addListener;
            r6 = "appStateFocusChange";
            r3 = make19908(r1);
            r3 = Reflect.apply(r7, r4, [r6, r3]);
            return r3;
          }
          r3 = r4.addListener;
          r3 = Reflect.apply(r3, r4, [r5, r2]);
          return r3;
        }
        r1[1] = r2;
        r3 = r4.addListener;
        r2 = "appStateDidChange";
        r1 = make19907(r1);
        r1 = Reflect.apply(r3, r4, [r2, r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r9 = "Cannot use AppState when `isAvailable` is false.";
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F19905
  function make19905(env) {
    return H.capture(function fn19905(arg1) {
      "use strict";
      env[0] = true;
      const value = env[2];
      const get_app_state = arg1.app_state;
      value.currentState = get_app_state;
      return void 0;
    }, env);
  }

  // F19906
  function make19906(env) {
    return H.capture(function fn19906(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r4 = arg1;
        r3 = r1[2];
        r5 = r3.currentState;
        r2 = r4.app_state;
        if (!(r5 === r2)) {
          r2 = r4.app_state;
          r3.currentState = r2;
          r3 = r1[1];
          r2 = r3.emit;
          r1 = "appStateDidChange";
          r1 = Reflect.apply(r2, r3, [r1, r4]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19907
  function make19907(env) {
    return H.capture(function fn19907(arg1) {
      "use strict";
      const value = env[1];
      const get_app_state = arg1.app_state;
      value(get_app_state);
      return void 0;
    }, env);
  }

  // F19908
  function make19908(env) {
    return H.capture(function fn19908(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r4 = r1[0];
      r3 = "blur";
      if (!(!(r4 === r3))) {
        if (!(r2)) {
          r3 = r1[2];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, []);
        }
      }
      r3 = "focus";
      if (!(!(r4 === r3))) {
        if (r2) {
          r1 = r1[2];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make443(void 0);
};
