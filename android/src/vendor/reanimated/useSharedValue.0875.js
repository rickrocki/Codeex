// Metro 875 · useSharedValue
module.exports = function(H) {
  // F876
  function make876(env) {
    return H.capture(function module875(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSharedValue = make7358(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F7358 · useSharedValue
  function make7358(env) {
    return H.capture(function useSharedValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r2 = env;
      r4 = r2[2];
      r5 = r4.useState;
      r0 = void 0;
      r2 = make20929(r3);
      r6 = Reflect.apply(r5, r0, [r2]);
      r2 = r6;
      r5 = H.begin(r2);
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r2 = r5;
      r1 = r2 === r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r6;
      }
      r3[1] = r2;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r4.useEffect;
      r4 = [];
      r4[0] = r2;
      r3 = make20930(r3);
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      return r2;
    }, env);
  }

  // F20929
  function make20929(env) {
    return H.capture(function fn20929() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1;
      if (!(!(typeof r2 === "function"))) {
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, []);
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.makeMutable;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F20930
  function make20930(env) {
    return H.capture(function fn20930() {
      "use strict";
      return make31026(env);
    }, env);
  }

  // F31026
  function make31026(env) {
    return H.capture(function fn31026() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_cancelAnimation = value4.cancelAnimation;
      const value5 = env[1];
      get_cancelAnimation(value5);
      return void 0;
    }, env);
  }

  return make876(void 0);
};
