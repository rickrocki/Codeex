// Metro 894 · useTimestamp
module.exports = function(H) {
  // F895
  function make895(env) {
    return H.capture(function module894(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useTimestamp = make7385(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function pnpm_useTimestampTs1({timeSinceFirstFrame:timeSinceFirstFrame}){let[timestamp]=this.__closure;timestamp.value=timeSinceFirstFrame;})"};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F7385 · useTimestamp
  function make7385(env) {
    return H.capture(function useTimestamp() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r9 = arguments[0];
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r9 = true;
      }
      r6 = env;
      r5 = H.scope(null);
      r5[0] = r9;
      r5[1] = r2;
      r8 = r6[0];
      r7 = r6[1];
      r4 = r7[1];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.useSharedValue;
      r0 = 0;
      r4 = Reflect.apply(r4, r2, [r0]);
      r7 = r7[2];
      r7 = Reflect.apply(r8, r2, [r7]);
      r8 = r7.useFrameCallback;
      r7 = r6[3];
      r10 = [];
      r10[0] = r7;
      r10[1] = r4;
      r7 = H.scope(null);
      r7[0] = r2;
      r13 = r10;
      r11 = H.begin(r13);
      r10 = r13;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r14 = r11;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r13;
          r1 = r3;
        }
      }
      r7[0] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r7 = make31049(r7);
      r11 = [];
      r11[0] = r12;
      r7.__closure = r11;
      r0 = 17202738437951.0;
      r7.__workletHash = r0;
      r7.__initData = r10;
      r8 = Reflect.apply(r8, r2, [r7, r9]);
      r5[1] = r8;
      r6 = r6[2];
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r9;
      r6[1] = r8;
      r5 = make20960(r5);
      r5 = Reflect.apply(r7, r2, [r5, r6]);
      return r4;
    }, env);
  }

  // F20960
  function make20960(env) {
    return H.capture(function fn20960() {
      "use strict";
      const value = env[1];
      const get_setActive = value.setActive;
      const value2 = env[0];
      Reflect.apply(get_setActive, value, [value2]);
      return void 0;
    }, env);
  }

  // F31049 · pnpm_useTimestampTs1
  function make31049(env) {
    return H.capture(function pnpm_useTimestampTs1(arg1) {
      "use strict";
      const get_timeSinceFirstFrame = arg1.timeSinceFirstFrame;
      const value = env[0];
      value.value = get_timeSinceFirstFrame;
      return void 0;
    }, env);
  }

  return make895(void 0);
};
