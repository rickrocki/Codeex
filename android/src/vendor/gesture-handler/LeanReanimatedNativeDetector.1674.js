// Metro 1674 · LeanReanimatedNativeDetector
module.exports = function(H) {
  // F1675
  function make1675(env) {
    return H.capture(function module1674(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r6 = metroRequire;
              r2 = exports;
              r5 = dependencies;
              r0 = void 0;
              r7 = void 0;
              r3 = globalThis;
              r9 = H.globalValue("Object");
              r8 = r9.defineProperty;
              r4 = "__esModule";
              r3 = {value: true};
              r3 = Reflect.apply(r8, r9, [r2, r4, r3]);
              r2.ReanimatedNativeDetector = r0;
              r3 = r5[0];
              r3 = Reflect.apply(r6, r0, [r3]);
              r1[0] = r3;
              r3 = r5[1];
              r3 = Reflect.apply(r6, r0, [r3]);
              r1[1] = r3;
              r3 = r5[2];
              r8 = Reflect.apply(r6, r0, [r3]);
              r4 = r8.default;
              r3 = r5[3];
              r3 = Reflect.apply(r6, r0, [r3]);
              r4 = Reflect.apply(r4, r8, [r3]);
              r1[2] = r4;
              r3 = r5[4];
              r3 = Reflect.apply(r6, r0, [r3]);
              r1[3] = r3;
              r3 = r5[5];
              r3 = Reflect.apply(r6, r0, [r3]);
              r9 = r3.Reanimated;
              r3 = null;
              r10 = r9 == r3;
              r8 = void 0;
              if (r10) { block = 159; continue; }
              r8 = r9.NativeEventsManager;
            case 159:
              handler = -1;
              r7 = r8;
              r1[4] = r8;
              if (r8) { block = 195; continue; }
              handler = 193;
              r8 = r5[6];
              r8 = Reflect.apply(r6, r0, [r8]);
              r8 = r8.NativeEventsManager;
              r7 = r8;
              r1[4] = r8;
              block = 195; continue;
            case 193:
              handler = -1;
              r8 = caught;
            case 195:
              handler = -1;
              r1 = make11727(r1);
              if (r7) { block = 251; continue; }
              r5 = r5[5];
              r5 = Reflect.apply(r6, r0, [r5]);
              r5 = r5.Reanimated;
              r6 = r5 == r3;
              r3 = void 0;
              if (r6) { block = 248; continue; }
              r6 = r5.default;
              r5 = r6.createAnimatedComponent;
              r4 = r4.default;
              r3 = Reflect.apply(r5, r6, [r4]);
            case 248:
              handler = -1;
              r1 = r3;
            case 251:
              handler = -1;
              r2.ReanimatedNativeDetector = r1;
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

  // F11727 · LeanReanimatedNativeDetector
  function make11727(env) {
    return H.capture(function LeanReanimatedNativeDetector(arg1) {
      const scope = H.scope(env);
      const value = env[0];
      const get_useRef = value.useRef;
      const value2 = get_useRef(null);
      scope[0] = value2;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(null);
      scope[1] = value3;
      const get_useRef3 = value.useRef;
      const value4 = get_useRef3(null);
      scope[2] = value4;
      const get_onGestureHandlerReanimatedStateChange = arg1.onGestureHandlerReanimatedStateChange;
      scope[3] = get_onGestureHandlerReanimatedStateChange;
      const get_onGestureHandlerReanimatedEvent = arg1.onGestureHandlerReanimatedEvent;
      scope[4] = get_onGestureHandlerReanimatedEvent;
      const get_onGestureHandlerReanimatedTouchEvent = arg1.onGestureHandlerReanimatedTouchEvent;
      scope[5] = get_onGestureHandlerReanimatedTouchEvent;
      const value5 = {};
      const value6 = Object.setPrototypeOf({onGestureHandlerReanimatedStateChange: 0, onGestureHandlerReanimatedEvent: 0, onGestureHandlerReanimatedTouchEvent: 0}, null);
      const value7 = H.spread(value5, arg1, value6);
      const get_useMemo = value.useMemo;
      const value8 = [];
      value8[0] = get_onGestureHandlerReanimatedEvent;
      value8[1] = get_onGestureHandlerReanimatedStateChange;
      value8[2] = get_onGestureHandlerReanimatedTouchEvent;
      const value9 = make23260(scope);
      const value10 = get_useMemo(value9, value8);
      scope[6] = value10;
      const get_useRef4 = value.useRef;
      const value11 = get_useRef4(value10);
      scope[7] = value11;
      const get_useEffect = value.useEffect;
      const value12 = [];
      const value13 = make23261(scope);
      get_useEffect(value13, value12);
      const get_useEffect2 = value.useEffect;
      const value14 = [];
      value14[0] = value10;
      const value15 = make23262(scope);
      get_useEffect2(value15, value14);
      const value16 = env[3];
      const get_jsx = value16.jsx;
      const value17 = env[2];
      const get_default = value17.default;
      const value18 = {ref: null};
      value18.ref = value4;
      H.spread(value18, value7);
      return get_jsx(get_default, value18);
    }, env);
  }

  // F23260
  function make23260(env) {
    return H.capture(function fn23260() {
      const value = {onGestureHandlerReanimatedStateChange: null, onGestureHandlerReanimatedEvent: null, onGestureHandlerReanimatedTouchEvent: null};
      const value2 = env[3];
      value.onGestureHandlerReanimatedStateChange = value2;
      const value3 = env[4];
      value.onGestureHandlerReanimatedEvent = value3;
      const value4 = env[5];
      value.onGestureHandlerReanimatedTouchEvent = value4;
      return value;
    }, env);
  }

  // F23261
  function make23261(env) {
    return H.capture(function fn23261() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r5 = r3[7];
      r4 = r3[6];
      r5.current = r4;
      r4 = r3[0];
      r2 = null;
      r4.current = r2;
      r5 = env.p;
      r4 = r5[1];
      r6 = r4.findNodeHandle;
      r9 = r3[2];
      r4 = r9.current;
      r1 = void 0;
      r8 = Reflect.apply(r6, r1, [r4]);
      if (!(!(r8 == r2))) {
        r8 = -1;
      }
      r6 = H.scope(env);
      r6[0] = r8;
      r9.__nativeTag = r8;
      r4 = r3[1];
      r7 = r5[4];
      r5 = {};
      r11 = "props";
      r10 = make32032(r3);
      H.accessors(r5, r11, r10, r1, true);
      H.own(r5, "_componentRef", r9);
      H.own(r5, "_componentViewTag", r8);
      r6 = make32033(r6);
      H.own(r5, "getComponentViewTag", r6);
      r6 = void 0;
      r13 = r6;
      r12 = r5;
      r5 = Reflect.construct(r7, [r12]);
      r5 = H.isObject(r5) ? r5 : r6;
      r4.current = r5;
      r5 = r4.current;
      r4 = r5.attachEvents;
      r4 = Reflect.apply(r4, r5, []);
      r3 = make32034(r3);
      return r3;
    }, env);
  }

  // F23262
  function make23262(env) {
    return H.capture(function fn23262() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[7];
      r2 = r3[6];
      r1.current = r2;
      r1 = r3[0];
      r4 = r1.current;
      if (r4) {
        r3 = r3[1];
        r5 = r3.current;
        r0 = null;
        if (!(r5 == r0)) {
          r4 = r5.updateEvents;
          r3 = r1.current;
          r3 = Reflect.apply(r4, r5, [r3]);
        }
      }
      r1.current = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32032 · get props
  function make32032(env) {
    return H.capture(function fn32032() {
      const value = env[7];
      return value.current;
    }, env);
  }

  // F32033 · getComponentViewTag
  function make32033(env) {
    return H.capture(function getComponentViewTag() {
      return env[0];
    }, env);
  }

  // F32034
  function make32034(env) {
    return H.capture(function fn32034() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[1];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.detachEvents;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1675(void 0);
};
