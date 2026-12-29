// Metro 893 · useScrollOffset
module.exports = function(H) {
  // F894
  function make894(env) {
    return H.capture(function module893(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useScrollOffset = make7384(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = "animatedRef is not initialized in useScrollOffset. Make sure to pass the animated ref to the scrollable component to get scroll offset updates.";
      const value3 = ["onScroll", "onScrollBeginDrag", "onScrollEndDrag", "onMomentumScrollBegin", "onMomentumScrollEnd"];
      scope[4] = value3;
      const value4 = {code: "(function pnpm_useScrollOffsetNativeTs1(event){let[offset]=this.__closure;offset.value=event.contentOffset.x===0?event.contentOffset.y:event.contentOffset.x;})"};
      scope[5] = value4;
      return void 0;
    }, env);
  }

  // F7384 · useScrollOffset
  function make7384(env) {
    return H.capture(function useScrollOffset(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r7 = env;
      r5 = H.scope(env);
      r9 = arg1;
      r5[0] = r9;
      r11 = arg2;
      r10 = r7[0];
      r8 = r7[1];
      r4 = r8[1];
      r2 = void 0;
      r4 = Reflect.apply(r10, r2, [r4]);
      r4 = r4.useSharedValue;
      r0 = 0;
      r12 = Reflect.apply(r4, r2, [r0]);
      r6 = r7[2];
      r4 = r6.useRef;
      r1 = null;
      if (!(!(r11 == r1))) {
        r11 = r12;
      }
      r4 = Reflect.apply(r4, r2, [r11]);
      r4 = r4.current;
      r8 = r8[2];
      r8 = Reflect.apply(r10, r2, [r8]);
      r10 = r8.useEvent;
      r8 = r7[5];
      r11 = [];
      r11[0] = r8;
      r11[1] = r4;
      r8 = H.scope(null);
      r8[0] = r2;
      r14 = r11;
      r12 = H.begin(r14);
      r11 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r14;
          r1 = r3;
        }
      }
      r8[0] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r8 = make31047(r8);
      r12 = [];
      r12[0] = r13;
      r8.__closure = r12;
      r0 = 13911422777369.0;
      r8.__workletHash = r0;
      r8.__initData = r11;
      r7 = r7[4];
      r8 = Reflect.apply(r10, r2, [r8, r7]);
      r5[1] = r8;
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r9;
      r6[1] = r8;
      r5 = make20959(r5);
      r5 = Reflect.apply(r7, r2, [r5, r6]);
      return r4;
    }, env);
  }

  // F20959
  function make20959(env) {
    return H.capture(function fn20959() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r2 = r3.observe;
      r1 = make31048(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F31047 · pnpm_useScrollOffsetNativeTs1
  function make31047(env) {
    return H.capture(function pnpm_useScrollOffsetNativeTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r2 = env;
      r3 = r2[0];
      r2 = r4.contentOffset;
      r2 = r2.x;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = r4.contentOffset;
        r2 = r2.x;
      } else {
        r4 = r4.contentOffset;
        r2 = r4.y;
      }
      r3.value = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31048
  function make31048(env) {
    return H.capture(function fn31048(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r4 = arg1;
      r1[0] = r4;
      if (!(r4)) {
        r2 = env.p;
        r5 = r2[0];
        r3 = r2[1];
        r3 = r3[3];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.logger;
        r3 = r5.warn;
        r2 = r2[3];
        r2 = Reflect.apply(r3, r5, [r2]);
        return r0;
      }
      r2 = env;
      r2 = r2[1];
      r3 = r2.workletEventHandler;
      r2 = r3.registerForEvents;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make36208(r1);
      return r1;
    }, env);
  }

  // F36208
  function make36208(env) {
    return H.capture(function fn36208() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_workletEventHandler = value.workletEventHandler;
      const get_unregisterFromEvents = get_workletEventHandler.unregisterFromEvents;
      const value2 = env[0];
      Reflect.apply(get_unregisterFromEvents, get_workletEventHandler, [value2]);
      return void 0;
    }, env);
  }

  return make894(void 0);
};
