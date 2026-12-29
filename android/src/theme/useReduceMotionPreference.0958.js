// Metro 958 · useReduceMotionPreference
module.exports = function(H) {
  // F959
  function make959(env) {
    return H.capture(function module958(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make7506(scope);
      scope[9] = make7507(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useReduceMotionPreference = make7508(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_runtimePlatform = imported3.runtimePlatform;
      const value5 = get_runtimePlatform("android");
      const value6 = value5 === "harmony";
      scope[4] = value6;
      scope[5] = null;
      scope[6] = false;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[7] = value8;
      return void 0;
    }, env);
  }

  // F7506 · harmonyReduceMotion
  function make7506(env) {
    return H.capture(function harmonyReduceMotion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              handler = 70;
              r1 = env;
              r1 = r1[3];
              r1 = r1.NativeModules;
              r1 = r1.DSHDeviceInfo;
              r0 = r1;
              if (!r1) { block = 66; continue; }
              r1 = r0;
              r1 = r1.isReduceMotionEnabled;
              if (!(typeof r1 === "function")) { block = 66; continue; }
              r1 = r0;
              r0 = r1.isReduceMotionEnabled;
              r1 = Reflect.apply(r0, r1, []);
              handler = -1;
              r0 = true;
              r0 = r1 === r0;
              return r0;
            case 66:
              handler = -1;
              r0 = false;
              return r0;
            case 70:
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

  // F7507 · publish
  function make7507(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r0[5] = r3;
              r0 = r0[7];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 50; continue; }
              handler = 43;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 22; continue;
            case 43:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 50:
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

  // F7508 · useReduceMotionPreference
  function make7508(env) {
    return H.capture(function useReduceMotionPreference() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[3];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[5];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make21046(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F21044
  function make21044(env) {
    return H.capture(function fn21044(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = "active";
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r3 = env;
        r2 = r3[9];
        r3 = r3[8];
        r1 = void 0;
        r0 = Reflect.apply(r3, r1, []);
        r0 = Reflect.apply(r2, r1, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21045
  function make21045(env) {
    return H.capture(function fn21045() {
      const value = env[9];
      value(false);
      return void 0;
    }, env);
  }

  // F21046 · t0
  function make21046(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env.p;
      r0 = r3[6];
      if (!(r0)) {
        r0 = true;
        r3[6] = r0;
        r0 = r3[4];
        if (!(r0)) {
          r2 = r3[3];
          r5 = r2.AccessibilityInfo;
          r4 = r5.isReduceMotionEnabled;
          r5 = Reflect.apply(r4, r5, []);
          r4 = r5.then;
          r6 = r3[9];
          r7 = Reflect.apply(r4, r5, [r6]);
          r5 = r7.catch;
          r4 = make21045(r3);
          r4 = Reflect.apply(r5, r7, [r4]);
          r5 = r2.AccessibilityInfo;
          r4 = r5.addEventListener;
          r2 = "reduceMotionChanged";
          r2 = Reflect.apply(r4, r5, [r2, r6]);
        } else {
          r2 = r3[9];
          r4 = r3[8];
          r1 = void 0;
          r0 = Reflect.apply(r4, r1, []);
          r0 = Reflect.apply(r2, r1, [r0]);
          r2 = r3[3];
          r6 = r2.AppState;
          r5 = r6.addEventListener;
          r4 = "change";
          r2 = make21044(r3);
          r2 = Reflect.apply(r5, r6, [r4, r2]);
        }
      }
      r2 = env;
      r5 = r3[5];
      r0 = null;
      if (!(r5 === r0)) {
        r4 = r2[0];
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r5]);
      }
      r5 = r3[7];
      r4 = r5.add;
      r3 = r2[0];
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = make31057(r2);
      return r2;
    }, env);
  }

  // F31057
  function make31057(env) {
    return H.capture(function fn31057() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make959(void 0);
};
