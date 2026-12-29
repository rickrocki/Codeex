// Metro 872 · useAnimatedStyle
module.exports = function(H) {
  // F873
  function make873(env) {
    return H.capture(function module872(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedStyle = make7354(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function pnpm_useAnimatedStyleNativeTs1(){let[updater,adaptersArray]=this.__closure;const newValues=updater();adaptersArray.forEach(function(adapter){adapter(newValues);});return newValues;})"};
      scope[3] = value3;
      const value4 = {code: "(function pnpm_useAnimatedStyleNativeTs2(forceUpdate){let[styleUpdater,shareableViewDescriptors,updaterFn,remoteState,areAnimationsActive,isAnimatedProps]=this.__closure;styleUpdater(shareableViewDescriptors,updaterFn,remoteState,areAnimationsActive,isAnimatedProps,forceUpdate);})"};
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F7354 · useAnimatedStyle
  function make7354(env) {
    return H.capture(function useAnimatedStyle(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = H.scope(env);
      r11 = arg1;
      r10[0] = r11;
      r6 = arg3;
      r10[1] = r6;
      r4 = arguments[3];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = false;
      }
      r5 = env;
      r10[2] = r4;
      r10[3] = r1;
      r10[4] = r1;
      r10[5] = r1;
      r10[6] = r1;
      r10[7] = r1;
      r10[8] = r1;
      r4 = r5[2];
      r7 = r4.useRef;
      r2 = null;
      r7 = Reflect.apply(r7, r1, [r2]);
      r10[3] = r7;
      r8 = r11.__closure;
      if (!(!(r8 == r2))) {
        r8 = [];
      }
      r10[4] = r8;
      if (!(r6)) {
        r12 = [];
      } else {
        r9 = globalThis;
        r13 = H.globalValue("Array");
        r9 = r13.isArray;
        r13 = Reflect.apply(r9, r13, [r6]);
        r9 = r6;
        if (!(r13)) {
          r13 = [];
          r13[0] = r6;
          r9 = r13;
        }
        r12 = r9;
      }
      r10[5] = r12;
      r9 = null;
      if (r6) {
        r13 = r5[0];
        r6 = r5[1];
        r6 = r6[1];
        r6 = Reflect.apply(r13, r1, [r6]);
        r6 = r6.buildWorkletsHash;
        r9 = Reflect.apply(r6, r1, [r12]);
      }
      r6 = r5[0];
      r5 = r5[1];
      r12 = r5[2];
      r12 = Reflect.apply(r6, r1, [r12]);
      r12 = r12.useSharedValue;
      r3 = true;
      r13 = Reflect.apply(r12, r1, [r3]);
      r10[6] = r13;
      r14 = [];
      r15 = 0;
      r17 = r14;
      r16 = r8;
      r0 = H.append(r17, r16, r15);
      r8 = r11.__workletHash;
      H.own(r14, r0, r8, true);
      if (r9) {
        r8 = r14.push;
        r8 = Reflect.apply(r8, r14, [r9]);
      }
      r8 = r7.current;
      if (!(r8)) {
        r8 = r5[3];
        r8 = Reflect.apply(r6, r1, [r8]);
        r8 = r8.initialUpdaterRun;
        r12 = Reflect.apply(r8, r1, [r11]);
        r8 = {initial: null, remoteState: null, viewDescriptors: null, styleUpdaterContainer: null};
        r9 = {value: null, updater: null};
        r9.value = r12;
        r9.updater = r11;
        r8.initial = r9;
        r9 = r5[4];
        r9 = Reflect.apply(r6, r1, [r9]);
        r11 = r9.makeShareable;
        r9 = {last: null, animations: null, isAnimationCancelled: false, isAnimationRunning: false};
        r9.last = r12;
        r12 = {};
        r9.animations = r12;
        r9 = Reflect.apply(r11, r1, [r9]);
        r8.remoteState = r9;
        r9 = r5[5];
        r9 = Reflect.apply(r6, r1, [r9]);
        r9 = r9.makeViewDescriptorsSet;
        r9 = Reflect.apply(r9, r1, []);
        r8.viewDescriptors = r9;
        r9 = {current: void 0};
        r8.styleUpdaterContainer = r9;
        r7.current = r8;
      }
      r9 = r7.current;
      r8 = r9.initial;
      r11 = r9.remoteState;
      r10[7] = r11;
      r9 = r9.viewDescriptors;
      r12 = r9.shareableViewDescriptors;
      r10[8] = r12;
      r11 = r14.push;
      r11 = Reflect.apply(r11, r14, [r12]);
      r12 = r4.useEffect;
      r11 = make20920(r10);
      r11 = Reflect.apply(r12, r1, [r11, r14]);
      r12 = r4.useEffect;
      r11 = [];
      r11[0] = r13;
      r10 = make20921(r10);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r4 = r4.useRef;
      r4 = Reflect.apply(r4, r1, [r2]);
      r10 = r4.current;
      if (!(r10)) {
        r7 = r7.current;
        r7 = r7.styleUpdaterContainer;
        r5 = r5[1];
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r5.createAnimatedStyleHandle;
        r5 = {viewDescriptors: null, initial: null};
        r5.viewDescriptors = r9;
        r5.initial = r8;
        r5 = Reflect.apply(r6, r1, [r5, r7]);
        r4.current = r5;
      }
      r4 = r4.current;
      return r4;
    }, env);
  }

  // F20920
  function make20920(env) {
    return H.capture(function fn20920() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r5 = env;
      r4 = env.p;
      r8 = r5[0];
      r6 = r5[1];
      r7 = r8;
      if (r6) {
        r9 = r4[3];
        r6 = [];
        r6[0] = r9;
        r6[1] = r8;
        r8 = r5[5];
        r6[2] = r8;
        r12 = r6;
        r9 = H.begin(r12);
        r6 = r12;
        step = H.next(r9); if (step) { r6 = step.value; } else { r9 = r6 = void 0; };
        r8 = r9;
        r3 = void 0;
        r2 = r8 === r3;
        r8 = void 0;
        if (!(r2)) {
          r8 = r6;
        }
        r11 = void 0;
        if (!(r2)) {
          r6 = r12;
          step = H.next(r9); if (step) { r6 = step.value; } else { r9 = r6 = void 0; };
          r10 = r9;
          r1 = r10 === r3;
          r11 = void 0;
          r2 = r1;
          if (!(r1)) {
            r11 = r6;
            r2 = r1;
          }
        }
        r6 = H.scope(null);
        r6[0] = r11;
        r10 = void 0;
        if (!(r2)) {
          step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
          r13 = r9;
          r1 = r13 === r3;
          r10 = void 0;
          r2 = r1;
          if (!(r1)) {
            r10 = r12;
            r2 = r1;
          }
        }
        r6[1] = r10;
        if (!(r2)) {
          H.close(r9, false);
        }
        r6 = make36199(r6);
        r9 = [];
        r9[0] = r11;
        r9[1] = r10;
        r6.__closure = r9;
        r0 = 14298306573507.0;
        r6.__workletHash = r0;
        r6.__initData = r8;
        r7 = r6;
      }
      r6 = r4[4];
      r9 = [];
      r9[0] = r6;
      r8 = r4[0];
      r6 = r4[1];
      r10 = r6[1];
      r2 = void 0;
      r10 = Reflect.apply(r8, r2, [r10]);
      r10 = r10.styleUpdater;
      r9[1] = r10;
      r10 = r5[8];
      r9[2] = r10;
      r9[3] = r7;
      r7 = r5[7];
      r9[4] = r7;
      r7 = r5[6];
      r9[5] = r7;
      r7 = r5[2];
      r9[6] = r7;
      r7 = H.scope(null);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r7[5] = r2;
      r17 = r9;
      r10 = H.begin(r17);
      r9 = r17;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r16 = void 0;
      if (!(r1)) {
        r11 = r17;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r11;
          r1 = r3;
        }
      }
      r7[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r11 = r17;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r11;
          r1 = r3;
        }
      }
      r7[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r11 = r17;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r7[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r17;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r7[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r17;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r18 = r10;
        r3 = r18 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r7[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
        r18 = r10;
        r3 = r18 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r17;
          r1 = r3;
        }
      }
      r7[5] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r7 = make36200(r7);
      r10 = [];
      r10[0] = r16;
      r10[1] = r15;
      r10[2] = r14;
      r10[3] = r13;
      r10[4] = r12;
      r10[5] = r11;
      r7.__closure = r10;
      r0 = 13981556691006.0;
      r7.__workletHash = r0;
      r7.__initData = r9;
      r9 = r5[3];
      r10 = r9.current;
      if (r10) {
        r9 = r9.current;
        r9 = r9.styleUpdaterContainer;
        r9.current = r7;
      }
      r4 = H.scope(r4);
      r6 = r6[6];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.startMapper;
      r5 = r5[4];
      r5 = Reflect.apply(r6, r2, [r7, r5]);
      r4[0] = r5;
      r4 = make31018(r4);
      return r4;
    }, env);
  }

  // F20921
  function make20921(env) {
    return H.capture(function fn20921() {
      "use strict";
      const value = env[6];
      value.value = true;
      return make31019(env);
    }, env);
  }

  // F31018
  function make31018(env) {
    return H.capture(function fn31018() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_stopMapper = value4.stopMapper;
      const value5 = env[0];
      get_stopMapper(value5);
      return void 0;
    }, env);
  }

  // F31019
  function make31019(env) {
    return H.capture(function fn31019() {
      "use strict";
      const value = env[6];
      value.value = false;
      return void 0;
    }, env);
  }

  // F36199 · pnpm_useAnimatedStyleNativeTs1
  function make36199(env) {
    return H.capture(function pnpm_useAnimatedStyleNativeTs1() {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      const value2 = value();
      scope[0] = value2;
      const value3 = env[1];
      const get_forEach = value3.forEach;
      const value4 = make38173(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      return value2;
    }, env);
  }

  // F36200 · pnpm_useAnimatedStyleNativeTs2
  function make36200(env) {
    return H.capture(function pnpm_useAnimatedStyleNativeTs2(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const value4 = env[3];
      const value5 = env[4];
      const value6 = env[5];
      value(value2, value3, value4, value5, value6, arg1);
      return void 0;
    }, env);
  }

  // F38173
  function make38173(env) {
    return H.capture(function fn38173(arg1) {
      "use strict";
      const value = env[0];
      arg1(value);
      return void 0;
    }, env);
  }

  return make873(void 0);
};
