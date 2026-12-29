// Metro 1681 · VirtualDetector
module.exports = function(H) {
  // F1682
  function make1682(env) {
    return H.capture(function module1681(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VirtualDetector = make11738(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[4] = imported3;
      return void 0;
    }, env);
  }

  // F11738 · VirtualDetector
  function make11738(env) {
    return H.capture(function VirtualDetector(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r6 = env;
      r10 = H.scope(env);
      r7 = arg1;
      r10[0] = r7;
      r5 = r6[0];
      r4 = r6[1];
      r8 = r4[3];
      r1 = void 0;
      r8 = Reflect.apply(r5, r1, [r8]);
      r8 = r8.useInterceptingDetectorContext;
      r8 = Reflect.apply(r8, r1, []);
      if (!(r8)) {
        r9 = globalThis;
        r12 = H.globalValue("Error");
        r9 = r4[4];
        r9 = Reflect.apply(r5, r1, [r9]);
        r11 = r9.tagMessage;
        r9 = "VirtualGestureDetector must be a descendant of an InterceptingGestureDetector";
        r21 = Reflect.apply(r11, r1, [r9]);
        r11 = void 0;
        r22 = r11;
        r9 = Reflect.construct(r12, [r21]);
        r9 = H.isObject(r9) ? r9 : r11;
        throw r9;
      }
      r15 = r8.register;
      r10[1] = r15;
      r14 = r8.unregister;
      r10[2] = r14;
      r13 = r8.setMode;
      r10[3] = r13;
      r8 = r4[5];
      r8 = Reflect.apply(r5, r1, [r8]);
      r9 = r8.useJSResponderHandler;
      r8 = r7.gesture;
      r8 = Reflect.apply(r9, r1, [r8]);
      r8 = r8.handleStartShouldSetResponder;
      r11 = r6[2];
      r9 = r11.useRef;
      r2 = null;
      r18 = Reflect.apply(r9, r1, [r2]);
      r10[4] = r18;
      r9 = r11.useState;
      r0 = -1;
      r12 = Reflect.apply(r9, r1, [r0]);
      r16 = r12;
      r9 = H.begin(r16);
      r12 = r16;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r17 = r9;
      r2 = r17 === r1;
      r17 = void 0;
      if (!(r2)) {
        r17 = r12;
      }
      r10[5] = r17;
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
        r19 = r9;
        r3 = r19 === r1;
        r12 = void 0;
        r2 = r3;
        if (!(r3)) {
          r12 = r16;
          r2 = r3;
        }
      }
      r10[6] = r12;
      if (!(r2)) {
        H.close(r9, false);
      }
      r16 = r11.useCallback;
      r9 = r7.children;
      r12 = [];
      r12[0] = r9;
      r9 = make23278(r10);
      r9 = Reflect.apply(r16, r1, [r9, r12]);
      r12 = r4[6];
      r12 = Reflect.apply(r5, r1, [r12]);
      r16 = r12.useNativeGestureRole;
      r12 = r7.children;
      r12 = Reflect.apply(r16, r1, [r18, r12]);
      r12 = r4[7];
      r12 = Reflect.apply(r5, r1, [r12]);
      r18 = r12.warnIfNativeGestureWrapsNativeWrapper;
      r16 = r7.gesture;
      r12 = r7.children;
      r12 = Reflect.apply(r18, r1, [r16, r12]);
      r12 = r11.useRef;
      r2 = false;
      r12 = Reflect.apply(r12, r1, [r2]);
      r16 = r11.useEffect;
      r12 = make23279(r1);
      r12 = Reflect.apply(r16, r1, [r12]);
      r18 = r11.useMemo;
      r12 = r7.gesture;
      r16 = [];
      r16[0] = r12;
      r12 = make23280(r10);
      r16 = Reflect.apply(r18, r1, [r12, r16]);
      r10[7] = r16;
      r12 = r4[9];
      r12 = Reflect.apply(r5, r1, [r12]);
      r12 = r12.useDetectorAttachmentGuard;
      r12 = Reflect.apply(r12, r1, [r16]);
      r12 = r11.useEffect;
      r11 = [];
      r11[0] = r17;
      r17 = r7.gesture;
      r11[1] = r17;
      r11[2] = r16;
      r16 = r7.userSelect;
      r11[3] = r16;
      r16 = r7.touchAction;
      r11[4] = r16;
      r16 = r7.enableContextMenu;
      r11[5] = r16;
      r11[6] = r15;
      r11[7] = r14;
      r11[8] = r13;
      r10 = make23281(r10);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r10 = r4[10];
      r10 = Reflect.apply(r5, r1, [r10]);
      r11 = r10.useGestureRelationsUpdater;
      r10 = r7.gesture;
      r10 = Reflect.apply(r11, r1, [r10]);
      r6 = r6[4];
      r6 = r6.jsx;
      r4 = r4[11];
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.Wrap;
      r4 = {ref: null, onStartShouldSetResponderCapture: null, children: null};
      r4.ref = r9;
      r4.onStartShouldSetResponderCapture = r8;
      r7 = r7.children;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F23278
  function make23278(env) {
    return H.capture(function fn23278(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r5 = arg1;
      r3 = r4[4];
      r3.current = r5;
      if (!(r5)) {
        r3 = r4[6];
        r0 = -1;
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r0]);
      } else {
        r3 = env.p;
        r3 = r3[3];
        r3 = r3.findNodeHandle;
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r5]);
        r4 = r4[6];
        r2 = null;
        if (!(!(r3 == r2))) {
          r3 = -1;
        }
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23279
  function make23279(env) {
    return H.capture(function fn23279() {
      return void 0;
    }, env);
  }

  // F23280
  function make23280(env) {
    return H.capture(function fn23280() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[8];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.isComposedGesture;
      r1 = env;
      r2 = r1[0];
      r1 = r2.gesture;
      r1 = Reflect.apply(r3, r0, [r1]);
      r2 = r2.gesture;
      if (!(r1)) {
        r3 = r2.handlerTag;
        r1 = [];
        r1[0] = r3;
      } else {
        r1 = r2.handlerTags;
      }
      return r1;
    }, env);
  }

  // F23281
  function make23281(env) {
    return H.capture(function fn23281() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = r3[5];
      r0 = -1;
      if (!(r6 === r0)) {
        r5 = r3[0];
        r2 = r5.gesture;
        r2 = r2.config;
        r2 = r2.dispatchesAnimatedEvents;
        if (!(r2)) {
          r2 = r5.gesture;
          r2 = r2.config;
          r2 = r2.shouldUseReanimatedDetector;
          if (r2) {
            r4 = r3[3];
            r2 = env.p;
            r7 = r2[0];
            r2 = r2[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.InterceptingDetectorMode;
            r2 = r2.REANIMATED;
            r2 = Reflect.apply(r4, r1, [r2]);
          }
          r2 = H.scope(env);
          r4 = {viewTag: null, handlerTags: null, methods: null, viewRef: void 0, userSelect: null, touchAction: null, enableContextMenu: null};
          r4.viewTag = r6;
          r6 = r3[7];
          r4.handlerTags = r6;
          r6 = r5.gesture;
          r6 = r6.detectorCallbacks;
          r4.methods = r6;
          r6 = r5.userSelect;
          r4.userSelect = r6;
          r6 = r5.touchAction;
          r4.touchAction = r6;
          r5 = r5.enableContextMenu;
          r4.enableContextMenu = r5;
          r2[0] = r4;
          r3 = r3[1];
          r1 = void 0;
          r3 = Reflect.apply(r3, r1, [r4]);
          r2 = make32048(r2);
          return r2;
        }
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[4];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        r3 = r2.tagMessage;
        r2 = "VirtualGestureDetector cannot handle Animated events with native driver when used inside InterceptingGestureDetector. Use Reanimated or Animated events without native driver instead.";
        r8 = Reflect.apply(r3, r1, [r2]);
        r3 = void 0;
        r9 = r3;
        r2 = Reflect.construct(r4, [r8]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F32048
  function make32048(env) {
    return H.capture(function fn32048() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  return make1682(void 0);
};
