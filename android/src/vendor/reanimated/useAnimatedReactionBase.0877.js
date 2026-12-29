// Metro 877 · useAnimatedReactionBase
module.exports = function(H) {
  // F878
  function make878(env) {
    return H.capture(function module877(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedReactionBase = make7360(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function pnpm_useAnimatedReactionCommonTs1(){let[prepare,react,previous]=this.__closure;const input=prepare();react(input,previous.value);previous.value=input;})"};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F7360 · useAnimatedReactionBase
  function make7360(env) {
    return H.capture(function useAnimatedReactionBase(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r4 = H.scope(env);
      r9 = arg1;
      r4[0] = r9;
      r8 = arg2;
      r4[1] = r8;
      r7 = arg3;
      r6 = arg4;
      r4[2] = r6;
      r10 = r5[0];
      r6 = r5[1];
      r6 = r6[1];
      r2 = void 0;
      r6 = Reflect.apply(r10, r2, [r6]);
      r6 = r6.useSharedValue;
      r3 = null;
      r6 = Reflect.apply(r6, r2, [r3]);
      r4[3] = r6;
      if (!(r7 === r2)) {
        r6 = [];
        r12 = 0;
        r14 = r6;
        r13 = r7;
        r1 = H.append(r14, r13, r12);
        r7 = r9.__workletHash;
        H.own(r6, r1, r7, true);
        r7 = r8.__workletHash;
        r0 = 1;
        r0 = r1 + r0;
        H.own(r6, r0, r7, true);
      } else {
        r10 = r9.__closure;
        if (!(!(r10 == r3))) {
          r10 = [];
        }
        r7 = [];
        r12 = 0;
        r14 = r7;
        r13 = r10;
        r0 = H.append(r14, r13, r12);
        r10 = r8.__closure;
        if (!(!(r10 == r3))) {
          r10 = [];
        }
        r14 = r7;
        r13 = r10;
        r12 = r0;
        r1 = H.append(r14, r13, r12);
        r9 = r9.__workletHash;
        H.own(r7, r1, r9, true);
        r8 = r8.__workletHash;
        r0 = 1;
        r0 = r1 + r0;
        H.own(r7, r0, r8, true);
        r6 = r7;
      }
      r5 = r5[2];
      r5 = r5.useEffect;
      r4 = make20931(r4);
      r4 = Reflect.apply(r5, r2, [r4, r6]);
      return r2;
    }, env);
  }

  // F20931
  function make20931(env) {
    return H.capture(function fn20931() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = env;
      r6 = env.p;
      r4 = r6[3];
      r7 = [];
      r7[0] = r4;
      r4 = r5[0];
      r7[1] = r4;
      r4 = r5[1];
      r7[2] = r4;
      r4 = r5[3];
      r7[3] = r4;
      r9 = r7;
      r4 = H.begin(r9);
      r7 = r9;
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r8 = r4;
      r2 = void 0;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r7;
      }
      r12 = void 0;
      if (!(r1)) {
        r7 = r9;
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r10 = r4;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r7 = H.scope(null);
      r7[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r9;
        step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r7[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r7[2] = r10;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = H.scope(r6);
      r7 = make36201(r7);
      r9 = [];
      r9[0] = r12;
      r9[1] = r11;
      r9[2] = r10;
      r7.__closure = r9;
      r0 = 15168030966528.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r8 = r6[0];
      r6 = r6[1];
      r6 = r6[2];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.startMapper;
      r5 = r5[2];
      r5 = Reflect.apply(r6, r2, [r7, r5]);
      r4[0] = r5;
      r4 = make31027(r4);
      return r4;
    }, env);
  }

  // F31027
  function make31027(env) {
    return H.capture(function fn31027() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_stopMapper = value4.stopMapper;
      const value5 = env[0];
      get_stopMapper(value5);
      return void 0;
    }, env);
  }

  // F36201 · pnpm_useAnimatedReactionCommonTs1
  function make36201(env) {
    return H.capture(function pnpm_useAnimatedReactionCommonTs1() {
      "use strict";
      const value = env[0];
      const value2 = value();
      const value3 = env[1];
      const value4 = env[2];
      const get_value = value4.value;
      value3(value2, get_value);
      value4.value = value2;
      return void 0;
    }, env);
  }

  return make878(void 0);
};
