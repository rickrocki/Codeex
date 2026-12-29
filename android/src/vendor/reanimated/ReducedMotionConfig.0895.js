// Metro 895 · ReducedMotionConfig
module.exports = function(H) {
  // F896
  function make896(env) {
    return H.capture(function module895(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ReducedMotionConfig = make7386(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F7386 · ReducedMotionConfig
  function make7386(env) {
    return H.capture(function ReducedMotionConfig(arg1) {
      "use strict";
      const scope = H.scope(env);
      const get_mode = arg1.mode;
      scope[0] = get_mode;
      const value = env[2];
      const get_useEffect = value.useEffect;
      const value2 = [];
      const value3 = make20961(void 0);
      get_useEffect(value3, value2);
      const get_useEffect2 = value.useEffect;
      const value4 = [];
      value4[0] = get_mode;
      const value5 = make20962(scope);
      get_useEffect2(value5, value4);
      return null;
    }, env);
  }

  // F20961
  function make20961(env) {
    return H.capture(function fn20961() {
      "use strict";
      return void 0;
    }, env);
  }

  // F20962
  function make20962(env) {
    return H.capture(function fn20962() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r2 = H.scope(r3);
            r6 = r3[0];
            r3 = r3[1];
            r4 = r3[2];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.ReducedMotionManager;
            r4 = r4.jsValue;
            r2[0] = r4;
            r4 = env;
            r5 = r4[0];
            r4 = r3[3];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.ReduceMotion;
            r4 = r4.System;
            if (r4 === r5) { block = 187; continue; }
            r4 = r3[3];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.ReduceMotion;
            r4 = r4.Always;
            if (r4 === r5) { block = 157; continue; }
            r4 = r3[3];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.ReduceMotion;
            r4 = r4.Never;
            if (!(r4 === r5)) { block = 232; continue; }
            r4 = r3[2];
            r4 = Reflect.apply(r6, r0, [r4]);
            r5 = r4.ReducedMotionManager;
            r4 = r5.setEnabled;
            r1 = false;
            r4 = Reflect.apply(r4, r5, [r1]);
            block = 232; continue;
          case 157:
            r4 = r3[2];
            r4 = Reflect.apply(r6, r0, [r4]);
            r5 = r4.ReducedMotionManager;
            r4 = r5.setEnabled;
            r1 = true;
            r4 = Reflect.apply(r4, r5, [r1]);
            block = 232; continue;
          case 187:
            r4 = r3[2];
            r4 = Reflect.apply(r6, r0, [r4]);
            r5 = r4.ReducedMotionManager;
            r4 = r5.setEnabled;
            r3 = r3[2];
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.isReducedMotionEnabledInSystem;
            r3 = Reflect.apply(r3, r0, []);
            r3 = Reflect.apply(r4, r5, [r3]);
          case 232:
            r2 = make31050(r2);
            return r2;
        }
      }
    }, env);
  }

  // F31050
  function make31050(env) {
    return H.capture(function fn31050() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_ReducedMotionManager = value4.ReducedMotionManager;
      const get_setEnabled = get_ReducedMotionManager.setEnabled;
      const value5 = env[0];
      Reflect.apply(get_setEnabled, get_ReducedMotionManager, [value5]);
      return void 0;
    }, env);
  }

  return make896(void 0);
};
