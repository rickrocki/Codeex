// Metro 1687 · useGestureCallbacks
module.exports = function(H) {
  // F1688
  function make1688(env) {
    return H.capture(function module1687(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useGestureCallbacks = make11752(scope);
      const value2 = {};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F11752 · useGestureCallbacks
  function make11752(env) {
    return H.capture(function useGestureCallbacks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r7 = env;
      r10 = arg1;
      r2 = arg2;
      r6 = r7[0];
      r3 = r7[1];
      r4 = r3[0];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.useMemoizedGestureCallbacks;
      r9 = Reflect.apply(r4, r0, [r2]);
      r4 = r3[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.useGestureEventHandler;
      r5 = Reflect.apply(r4, r0, [r10, r9, r2]);
      r8 = r2.disableReanimated;
      r4 = void 0;
      if (!(r8)) {
        r8 = r2.runOnJS;
        r1 = true;
        if (!(!(r8 === r1))) {
          r9 = r7[2];
        }
        r7 = r3[2];
        r7 = Reflect.apply(r6, r0, [r7]);
        r11 = r7.Reanimated;
        r1 = null;
        r1 = r11 == r1;
        r8 = void 0;
        if (!(r1)) {
          r7 = r11.useHandler;
          r8 = Reflect.apply(r7, r11, [r9]);
        }
        r3 = r3[3];
        r3 = Reflect.apply(r6, r0, [r3]);
        r7 = r3.useReanimatedEventHandler;
        r13 = r2.changeEventCalculator;
        r12 = r2.fillInDefaultValues;
        r17 = void 0;
        r16 = r10;
        r15 = r9;
        r14 = r8;
        r4 = Reflect.apply(r7, r17, [r16, r15, r14, r13, r12]);
      }
      r6 = r2.dispatchesAnimatedEvents;
      r3 = void 0;
      if (r6) {
        r3 = r2.onUpdate;
      }
      r2 = {jsEventHandler: null, reanimatedEventHandler: null, animatedEventHandler: null};
      r2.jsEventHandler = r5;
      r2.reanimatedEventHandler = r4;
      r2.animatedEventHandler = r3;
      return r2;
    }, env);
  }

  return make1688(void 0);
};
