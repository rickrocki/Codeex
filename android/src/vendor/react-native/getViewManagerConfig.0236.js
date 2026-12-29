// Metro 236 · getViewManagerConfig
module.exports = function(H) {
  // F237
  function make237(env) {
    return H.capture(function module236(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r7 = global;
      r4[0] = r7;
      r10 = metroRequire;
      r4[1] = r10;
      r3 = exports;
      r2 = dependencies;
      r4[2] = r2;
      r5 = make4608(r4);
      r4[9] = r5;
      r5 = make4609(r4);
      r4[10] = r5;
      r5 = make4610(r4);
      r4[12] = r5;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r9 = r11.defineProperty;
      r8 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r11, [r3, r8, r5]);
      r0 = void 0;
      r3.default = r0;
      r5 = r2[0];
      r9 = Reflect.apply(r10, r0, [r5]);
      r8 = r9.default;
      r5 = r2[1];
      r5 = Reflect.apply(r10, r0, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r5 = r2[0];
      r9 = Reflect.apply(r10, r0, [r5]);
      r8 = r9.default;
      r5 = r2[2];
      r5 = Reflect.apply(r10, r0, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r4[3] = r5;
      r8 = r2[0];
      r9 = Reflect.apply(r10, r0, [r8]);
      r8 = r9.default;
      r2 = r2[3];
      r2 = Reflect.apply(r10, r0, [r2]);
      r2 = Reflect.apply(r8, r9, [r2]);
      r4[4] = r2;
      r2 = {};
      r4[5] = r2;
      r2 = H.globalValue("Set");
      r8 = void 0;
      r15 = r8;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r8;
      r4[6] = r2;
      r2 = {};
      r4[7] = r2;
      r1 = false;
      r4[8] = r1;
      r2 = {};
      r13 = r5.default;
      r14 = r2;
      r8 = H.spread(r14, r13);
      r8 = make4611(r4);
      H.own(r2, "createView", r8);
      r8 = make4612(r4);
      H.own(r2, "getConstants", r8);
      r8 = make4613(r4);
      H.own(r2, "getViewManagerConfig", r8);
      r8 = make4614(r4);
      H.own(r2, "hasViewManagerConfig", r8);
      r4[11] = r2;
      r9 = r5.default;
      r8 = r2.getViewManagerConfig;
      r9.getViewManagerConfig = r8;
      r1 = r4[8];
      if (!(r1)) {
        r9 = r5.default;
        r8 = r9.getConstants;
        r8 = Reflect.apply(r8, r9, []);
        r4[7] = r8;
        r1 = true;
        r4[8] = r1;
      }
      r8 = r4[7];
      r8 = r8.ViewManagerNames;
      if (r8) {
        r9 = r5.default;
        r8 = r9.getConstants;
        r8 = Reflect.apply(r8, r9, []);
        r10 = r8.ViewManagerNames;
        r9 = r10.forEach;
        r8 = make4615(r4);
        r8 = Reflect.apply(r9, r10, [r8]);
      }
      r7 = r7.nativeCallSyncHook;
      if (!(r7)) {
        r7 = H.globalValue("Object");
        r6 = r7.keys;
        r1 = r4[8];
        if (!(r1)) {
          r8 = r5.default;
          r5 = r8.getConstants;
          r5 = Reflect.apply(r5, r8, []);
          r4[7] = r5;
          r1 = true;
          r4[8] = r1;
        }
        r5 = r4[7];
        r6 = Reflect.apply(r6, r7, [r5]);
        r5 = r6.forEach;
        r4 = make4616(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
      }
      r3.default = r2;
      return r0;
    }, env);
  }

  // F4608 · getConstants
  function make4608(env) {
    return H.capture(function getConstants() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[8];
      if (!(r0)) {
        r2 = r1[3];
        r3 = r2.default;
        r2 = r3.getConstants;
        r2 = Reflect.apply(r2, r3, []);
        r1[7] = r2;
        r0 = true;
        r1[8] = r0;
      }
      r1 = r1[7];
      return r1;
    }, env);
  }

  // F4609 · getViewManagerConfig
  function make4609(env) {
    return H.capture(function getViewManagerConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = arg1;
              r1 = r3[5];
              r0 = r1[r2];
              r4 = void 0;
              if (!(r0 === r4)) { block = 68; continue; }
              r0 = r3[3];
              r5 = r0.default;
              r5 = r5.getConstantsForViewManager;
              if (!r5) { block = 68; continue; }
              handler = 60;
              r5 = r0.default;
              r0 = r5.getConstantsForViewManager;
              r0 = Reflect.apply(r0, r5, [r2]);
              r1[r2] = r0;
              block = 68; continue;
            case 60:
              handler = -1;
              r0 = caught;
              r0 = null;
              r1[r2] = r0;
            case 68:
              handler = -1;
              r0 = r1[r2];
              if (r0) { block = 217; continue; }
              r5 = r3[0];
              r5 = r5.nativeCallSyncHook;
              if (r5) { block = 93; continue; }
              return r0;
            case 93:
              handler = -1;
              r5 = r3[3];
              r6 = r5.default;
              r6 = r6.lazilyLoadView;
              if (!r6) { block = 211; continue; }
              r7 = r3[6];
              r6 = r7.has;
              r6 = Reflect.apply(r6, r7, [r2]);
              if (r6) { block = 211; continue; }
              r6 = r3[4];
              r6 = r6.default;
              r5 = r5.default;
              r5 = r5.lazilyLoadView;
              r5 = Reflect.apply(r6, r4, [r5]);
              r5 = Reflect.apply(r5, r4, [r2]);
              r6 = r7.add;
              r6 = Reflect.apply(r6, r7, [r2]);
              r7 = null;
              if (r5 == r7) { block = 211; continue; }
              r6 = r5.viewConfig;
              if (r6 == r7) { block = 211; continue; }
              r6 = r3[9];
              r6 = Reflect.apply(r6, r4, []);
              r5 = r5.viewConfig;
              r6[r2] = r5;
              r3 = r3[12];
              r3 = Reflect.apply(r3, r4, [r2]);
            case 211:
              handler = -1;
              r1 = r1[r2];
              return r1;
            case 217:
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

  // F4610 · lazifyViewManagerConfig
  function make4610(env) {
    return H.capture(function lazifyViewManagerConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r0 = r2[8];
      if (!(r0)) {
        r1 = r2[3];
        r3 = r1.default;
        r1 = r3.getConstants;
        r1 = Reflect.apply(r1, r3, []);
        r2[7] = r1;
        r0 = true;
        r2[8] = r0;
      }
      r1 = H.scope(env);
      r4 = arg1;
      r3 = r2[7];
      r5 = r3[r4];
      r1[0] = r5;
      r3 = r2[5];
      r3[r4] = r5;
      r3 = r5.Manager;
      if (r3) {
        r3 = r2[1];
        r2 = r2[2];
        r4 = r2[4];
        r0 = void 0;
        r8 = Reflect.apply(r3, r0, [r4]);
        r7 = r8.default;
        r6 = {get: null};
        r4 = make19546(r1);
        r6.get = r4;
        r4 = "Constants";
        r4 = Reflect.apply(r7, r8, [r5, r4, r6]);
        r2 = r2[4];
        r4 = Reflect.apply(r3, r0, [r2]);
        r3 = r4.default;
        r2 = {get: null};
        r1 = make19547(r1);
        r2.get = r1;
        r1 = "Commands";
        r1 = Reflect.apply(r3, r4, [r5, r1, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4611 · createView
  function make4611(env) {
    return H.capture(function createView(arg1, arg2, arg3, arg4) {
      const value = env[3];
      const get_default = value.default;
      const get_createView = get_default.createView;
      Reflect.apply(get_createView, get_default, [arg1, arg2, arg3, arg4]);
      return void 0;
    }, env);
  }

  // F4612 · getConstants
  function make4612(env) {
    return H.capture(function getConstants() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[8];
      if (!(r0)) {
        r2 = r1[3];
        r3 = r2.default;
        r2 = r3.getConstants;
        r2 = Reflect.apply(r2, r3, []);
        r1[7] = r2;
        r0 = true;
        r1[8] = r0;
      }
      r1 = r1[7];
      return r1;
    }, env);
  }

  // F4613 · getViewManagerConfig
  function make4613(env) {
    return H.capture(function getViewManagerConfig(arg1) {
      const value = env[10];
      return value(arg1);
    }, env);
  }

  // F4614 · hasViewManagerConfig
  function make4614(env) {
    return H.capture(function hasViewManagerConfig(arg1) {
      const value = env[10];
      const value2 = value(arg1);
      return value2 != null;
    }, env);
  }

  // F4615
  function make4615(env) {
    return H.capture(function fn4615(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_default = value4.default;
      const value5 = env[3];
      const get_default2 = value5.default;
      const value6 = {get: null};
      value6.get = make19548(scope);
      Reflect.apply(get_default, value4, [get_default2, arg1, value6]);
      return void 0;
    }, env);
  }

  // F4616
  function make4616(env) {
    return H.capture(function fn4616(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r7 = H.scope(env);
      r6 = arg1;
      r7[0] = r6;
      r4 = r2[1];
      r3 = r2[2];
      r5 = r3[6];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r8 = r5.default;
      r5 = r8.includes;
      r5 = Reflect.apply(r5, r8, [r6]);
      if (!(r5)) {
        r8 = r2[5];
        r5 = r8[r6];
        if (!(r5)) {
          r1 = r2[8];
          if (!(r1)) {
            r5 = r2[3];
            r9 = r5.default;
            r5 = r9.getConstants;
            r5 = Reflect.apply(r5, r9, []);
            r2[7] = r5;
            r1 = true;
            r2[8] = r1;
          }
          r5 = r2[7];
          r5 = r5[r6];
          r8[r6] = r5;
        }
        r3 = r3[4];
        r5 = Reflect.apply(r4, r0, [r3]);
        r4 = r5.default;
        r2 = r2[3];
        r3 = r2.default;
        r2 = {get: null};
        r7 = make19549(r7);
        r2.get = r7;
        r2 = Reflect.apply(r4, r5, [r3, r6, r2]);
      }
      return r0;
    }, env);
  }

  // F19546 · get
  function make19546(env) {
    return H.capture(function get() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r1 = env.p;
      r3 = r1[1];
      r1 = r1[2];
      r1 = r1[5];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.default;
      r1 = env;
      r1 = r1[0];
      r1 = r1.Manager;
      r5 = r3[r1];
      r2[0] = r5;
      r1 = {};
      r2[1] = r1;
      if (r5) {
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.keys;
        r4 = Reflect.apply(r3, r4, [r5]);
        r3 = r4.forEach;
        r2 = make30488(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F19547 · get
  function make19547(env) {
    return H.capture(function get() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = H.scope(null);
      r2 = env.p;
      r4 = r2[1];
      r2 = r2[2];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r4 = r2.default;
      r2 = env;
      r2 = r2[0];
      r2 = r2.Manager;
      r6 = r4[r2];
      r3[0] = r6;
      r2 = {};
      r3[1] = r2;
      r0 = 0;
      r3[2] = r0;
      if (r6) {
        r4 = globalThis;
        r5 = H.globalValue("Object");
        r4 = r5.keys;
        r5 = Reflect.apply(r4, r5, [r6]);
        r4 = r5.forEach;
        r3 = make30489(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F19548 · get
  function make19548(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[4];
      const get_default = value.default;
      const value2 = get_p[3];
      const get_default2 = value2.default;
      const get_getConstantsForViewManager = get_default2.getConstantsForViewManager;
      const value3 = get_default(get_getConstantsForViewManager);
      const value4 = env[0];
      return value3(value4);
    }, env);
  }

  // F19549 · get
  function make19549(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[11];
      const get_getViewManagerConfig = value.getViewManagerConfig;
      const value2 = env[0];
      return Reflect.apply(get_getViewManagerConfig, value, [value2]);
    }, env);
  }

  // F30488
  function make30488(env) {
    return H.capture(function fn30488(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r2 = r2[r3];
      if (!(typeof r2 === "function")) {
        r1 = r1[1];
        r1[r3] = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30489
  function make30489(env) {
    return H.capture(function fn30489(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r5 = env;
      r3 = arg1;
      r1 = r5[0];
      r1 = r1[r3];
      if (!(!(typeof r1 === "function"))) {
        r2 = r5[1];
        r1 = r5[2];
        r1 = H.numeric(r1);
        r4 = H.inc(r1);
        r5[2] = r4;
        r2[r3] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make237(void 0);
};
