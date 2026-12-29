// Metro 888 · useDerivedValueBase
module.exports = function(H) {
  // F889
  function make889(env) {
    return H.capture(function module888(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDerivedValueBase = make7377(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function pnpm_useDerivedValueCommonTs1(){let[sharedValue,updater]=this.__closure;sharedValue.value=updater();})"};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F7377 · useDerivedValueBase
  function make7377(env) {
    return H.capture(function useDerivedValueBase(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r4 = H.scope(env);
      r9 = arg1;
      r4[0] = r9;
      r8 = arg2;
      r10 = arg3;
      r4[1] = r10;
      r5 = r7[2];
      r3 = r5.useRef;
      r2 = null;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r2]);
      if (!(r8 === r1)) {
        r6 = [];
        r11 = 0;
        r13 = r6;
        r12 = r8;
        r0 = H.append(r13, r12, r11);
        r8 = r9.__workletHash;
        H.own(r6, r0, r8, true);
      } else {
        r8 = [];
        r11 = 0;
        r13 = r8;
        r12 = r10;
        r0 = H.append(r13, r12, r11);
        r10 = r9.__workletHash;
        H.own(r8, r0, r10, true);
        r6 = r8;
      }
      r8 = r3.current;
      if (!(!(r8 === r2))) {
        r10 = r7[0];
        r7 = r7[1];
        r8 = r7[1];
        r8 = Reflect.apply(r10, r1, [r8]);
        r8 = r8.makeMutable;
        r7 = r7[2];
        r7 = Reflect.apply(r10, r1, [r7]);
        r7 = r7.initialUpdaterRun;
        r7 = Reflect.apply(r7, r1, [r9]);
        r7 = Reflect.apply(r8, r1, [r7]);
        r3.current = r7;
      }
      r3 = r3.current;
      r4[2] = r3;
      r5 = r5.useEffect;
      r4 = make20955(r4);
      r4 = Reflect.apply(r5, r1, [r4, r6]);
      return r3;
    }, env);
  }

  // F20955
  function make20955(env) {
    return H.capture(function fn20955() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = env;
      r6 = env.p;
      r4 = r6[3];
      r7 = [];
      r7[0] = r4;
      r9 = r5[2];
      r7[1] = r9;
      r4 = r5[0];
      r7[2] = r4;
      r10 = r7;
      r4 = H.begin(r10);
      r7 = r10;
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      r12 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r11 = r4;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(null);
      r8[0] = r12;
      r11 = void 0;
      if (!(r1)) {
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
      r8[1] = r11;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = H.scope(r6);
      r8 = make36206(r8);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r8.__closure = r10;
      r0 = 17204305388875.0;
      r8.__workletHash = r0;
      r8.__initData = r7;
      r7 = r6[0];
      r6 = r6[1];
      r6 = r6[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r7 = r6.startMapper;
      r6 = r5[1];
      r5 = [];
      r5[0] = r9;
      r5 = Reflect.apply(r7, r2, [r8, r6, r5]);
      r4[0] = r5;
      r4 = make31038(r4);
      return r4;
    }, env);
  }

  // F31038
  function make31038(env) {
    return H.capture(function fn31038() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_stopMapper = value4.stopMapper;
      const value5 = env[0];
      get_stopMapper(value5);
      return void 0;
    }, env);
  }

  // F36206 · pnpm_useDerivedValueCommonTs1
  function make36206(env) {
    return H.capture(function pnpm_useDerivedValueCommonTs1() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2();
      value.value = value3;
      return void 0;
    }, env);
  }

  return make889(void 0);
};
