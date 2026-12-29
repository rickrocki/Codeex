// Metro 878 · useAnimatedRef
module.exports = function(H) {
  // F879
  function make879(env) {
    return H.capture(function module878(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedRef = make7361(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function pnpm_useAnimatedRefNativeTs1(){let[sharedWrapper,uiWrapper]=this.__closure;sharedWrapper.value=uiWrapper;})"};
      scope[3] = value3;
      const value4 = {code: "(function pnpm_useAnimatedRefNativeTs2(){let[sharedWrapper]=this.__closure;sharedWrapper.value=null;})"};
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F7361 · useAnimatedRef
  function make7361(env) {
    return H.capture(function useAnimatedRef() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r3 = env;
      r2 = r3[2];
      r4 = r2.useState;
      r0 = void 0;
      r2 = make20932(r3);
      r4 = Reflect.apply(r4, r0, [r2]);
      r2 = r4;
      r5 = H.begin(r2);
      step = H.next(r5); if (step) { r2 = step.value; } else { r5 = r2 = void 0; };
      r4 = r5;
      r1 = r4 === r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r2;
      }
      r2 = H.scope(env);
      r2[0] = r4;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r3[0];
      r3 = r3[1];
      r6 = r3[2];
      r6 = Reflect.apply(r5, r0, [r6]);
      r7 = r6.useAnimatedRefBase;
      r6 = make20934(r2);
      r2 = make20933(r2);
      r2 = Reflect.apply(r7, r0, [r2, r6]);
      r6 = r3[1];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.hasSerializableMapping;
      r6 = Reflect.apply(r6, r0, [r2]);
      if (!(r6)) {
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.setSerializableMapping;
        r3 = Reflect.apply(r3, r0, [r2, r4]);
      }
      return r2;
    }, env);
  }

  // F20932
  function make20932(env) {
    return H.capture(function fn20932() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_createShareable = value4.createShareable;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_UIRuntimeId = value6.UIRuntimeId;
      return get_createShareable(get_UIRuntimeId, null);
    }, env);
  }

  // F20933
  function make20933(env) {
    return H.capture(function fn20933(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r7 = env.p;
      r8 = r7[0];
      r6 = r7[1];
      r4 = r6[3];
      r2 = void 0;
      r4 = Reflect.apply(r8, r2, [r4]);
      r5 = r4.getShadowNodeWrapperFromRef;
      r4 = arg1;
      r4 = Reflect.apply(r5, r2, [r4]);
      r5 = r6[4];
      r5 = Reflect.apply(r8, r2, [r5]);
      r9 = r5.ReanimatedModule;
      r5 = r9.createDetachedShadowNodeWrapper;
      r5 = Reflect.apply(r5, r9, [r4]);
      r6 = r6[1];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.scheduleOnUI;
      r8 = r7[3];
      r7 = [];
      r7[0] = r8;
      r8 = env;
      r8 = r8[0];
      r7[1] = r8;
      r7[2] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r5[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r5[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r5 = make36202(r5);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r5.__closure = r8;
      r0 = 2440134087918.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r5 = Reflect.apply(r6, r2, [r5]);
      return r4;
    }, env);
  }

  // F20934
  function make20934(env) {
    return H.capture(function fn20934() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = env.p;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.scheduleOnUI;
      r4 = r4[4];
      r6 = [];
      r6[0] = r4;
      r4 = env;
      r4 = r4[0];
      r6[1] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make36203(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 17212335573690.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F36202 · pnpm_useAnimatedRefNativeTs1
  function make36202(env) {
    return H.capture(function pnpm_useAnimatedRefNativeTs1() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      value.value = value2;
      return void 0;
    }, env);
  }

  // F36203 · pnpm_useAnimatedRefNativeTs2
  function make36203(env) {
    return H.capture(function pnpm_useAnimatedRefNativeTs2() {
      "use strict";
      const value = env[0];
      value.value = null;
      return void 0;
    }, env);
  }

  return make879(void 0);
};
