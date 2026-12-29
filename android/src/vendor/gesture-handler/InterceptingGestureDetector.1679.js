// Metro 1679 · InterceptingGestureDetector
module.exports = function(H) {
  // F1680
  function make1680(env) {
    return H.capture(function module1679(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.InterceptingGestureDetector = make11736(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[4];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      const value9 = dependencies[5];
      const imported5 = metroRequire(value9);
      scope[4] = imported5;
      return void 0;
    }, env);
  }

  // F11736 · InterceptingGestureDetector
  function make11736(env) {
    return H.capture(function InterceptingGestureDetector(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r4 = env;
      r5 = H.scope(env);
      r6 = arg1;
      r18 = r6.gesture;
      r5[0] = r18;
      r10 = r6.children;
      r21 = r6.touchAction;
      r20 = r6.userSelect;
      r19 = r6.enableContextMenu;
      r0 = void 0;
      r5[1] = r0;
      r5[2] = r0;
      r5[3] = r0;
      r5[4] = r0;
      r5[5] = r0;
      r5[6] = r0;
      r5[7] = r0;
      r5[8] = r0;
      r5[9] = r0;
      r12 = r4[0];
      r11 = r4[1];
      r6 = r11[6];
      r6 = Reflect.apply(r12, r0, [r6]);
      r6 = r6.useEnsureGestureHandlerRootView;
      r6 = Reflect.apply(r6, r0, []);
      r6 = r11[7];
      r6 = Reflect.apply(r12, r0, [r6]);
      r6 = r6.useJSResponderHandler;
      r1 = false;
      r6 = Reflect.apply(r6, r0, [r18, r1]);
      r14 = r6.handleStartShouldSetResponder;
      r6 = r4[2];
      r8 = r6.useState;
      r7 = make23267(r0);
      r7 = Reflect.apply(r8, r0, [r7]);
      r13 = r7;
      r8 = H.begin(r13);
      r7 = r13;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r5[1] = r7;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r15 = r8;
        r2 = r15 === r0;
        r9 = void 0;
        r1 = r2;
        if (!(r2)) {
          r9 = r13;
          r1 = r2;
        }
      }
      r5[2] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r13 = r6.useMemo;
      r9 = [];
      r9[0] = r7;
      r8 = make23268(r5);
      r13 = Reflect.apply(r13, r0, [r8, r9]);
      r9 = r6.useState;
      r2 = null;
      r1 = r18 == r2;
      r8 = void 0;
      if (!(r1)) {
        r15 = r18.config;
        r8 = r15.shouldUseReanimatedDetector;
      }
      if (!(r8)) {
        r1 = r18 == r2;
        r8 = void 0;
        if (!(r1)) {
          r15 = r18.config;
          r8 = r15.dispatchesAnimatedEvents;
        }
        r15 = r11[8];
        r15 = Reflect.apply(r12, r0, [r15]);
        r15 = r15.InterceptingDetectorMode;
        if (!(r8)) {
          r8 = r15.DEFAULT;
        } else {
          r8 = r15.ANIMATED;
        }
      } else {
        r15 = r11[8];
        r15 = Reflect.apply(r12, r0, [r15]);
        r15 = r15.InterceptingDetectorMode;
        r8 = r15.REANIMATED;
      }
      r9 = Reflect.apply(r9, r0, [r8]);
      r15 = r9;
      r8 = H.begin(r15);
      r9 = r15;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r16 = r8;
      r1 = r16 === r0;
      r22 = void 0;
      if (!(r1)) {
        r22 = r9;
      }
      r5[3] = r22;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r3 = r16 === r0;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r15;
          r1 = r3;
        }
      }
      r5[4] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r11[8];
      r8 = Reflect.apply(r12, r0, [r8]);
      r8 = r8.InterceptingDetectorMode;
      r8 = r8.REANIMATED;
      r1 = r22 === r8;
      r8 = r11[8];
      r8 = Reflect.apply(r12, r0, [r8]);
      r8 = r8.InterceptingDetectorMode;
      r8 = r8.ANIMATED;
      if (!(r22 === r8)) {
        if (!(r1)) {
          r8 = r4[3];
          r9 = r8.default;
        } else {
          r8 = r11[10];
          r8 = Reflect.apply(r12, r0, [r8]);
          r9 = r8.ReanimatedNativeDetector;
        }
      } else {
        r8 = r11[9];
        r8 = Reflect.apply(r12, r0, [r8]);
        r9 = r8.AnimatedNativeDetector;
      }
      r16 = r6.useCallback;
      r15 = [];
      r8 = make23269(r5);
      r17 = Reflect.apply(r16, r0, [r8, r15]);
      r5[5] = r17;
      r16 = r6.useCallback;
      r15 = [];
      r8 = make23270(r5);
      r8 = Reflect.apply(r16, r0, [r8, r15]);
      r5[6] = r8;
      r16 = r6.useMemo;
      r15 = [];
      r15[0] = r22;
      r15[1] = r17;
      r15[2] = r8;
      r8 = make23271(r5);
      r8 = Reflect.apply(r16, r0, [r8, r15]);
      r5[7] = r8;
      r17 = r6.useEffect;
      r16 = [];
      r16[0] = r8;
      r3 = r18 == r2;
      r15 = void 0;
      if (!(r3)) {
        r22 = r18.config;
        r3 = r22 == r2;
        r15 = void 0;
        if (!(r3)) {
          r15 = r22.dispatchesAnimatedEvents;
        }
      }
      r16[1] = r15;
      r3 = r18 == r2;
      r22 = void 0;
      if (!(r3)) {
        r15 = r18.config;
        r3 = r15 == r2;
        r22 = void 0;
        if (!(r3)) {
          r22 = r15.shouldUseReanimatedDetector;
        }
      }
      r15 = make23272(r5);
      r16[2] = r22;
      r15 = Reflect.apply(r17, r0, [r15, r16]);
      if (!(r9)) {
        r15 = globalThis;
        r17 = H.globalValue("Error");
        r15 = r11[11];
        r15 = Reflect.apply(r12, r0, [r15]);
        r16 = r15.tagMessage;
        r15 = "Gesture expects to run on the UI thread, but failed to create the Reanimated NativeDetector.";
        r24 = Reflect.apply(r16, r0, [r15]);
        r16 = void 0;
        r25 = r16;
        r15 = Reflect.construct(r17, [r24]);
        r15 = H.isObject(r15) ? r15 : r16;
        throw r15;
      }
      r17 = r6.useCallback;
      r16 = [];
      r16[0] = r18;
      r16[1] = r7;
      r15 = make23273(r5);
      r16 = Reflect.apply(r17, r0, [r15, r16]);
      r5[8] = r16;
      r17 = r6.useCallback;
      r15 = [];
      r15[0] = r7;
      r3 = r18 == r2;
      r22 = void 0;
      if (!(r3)) {
        r22 = r18.detectorCallbacks;
      }
      r7 = make23274(r5);
      r15[1] = r22;
      r7 = Reflect.apply(r17, r0, [r7, r15]);
      r5[9] = r7;
      r17 = r6.useMemo;
      r15 = [];
      r15[0] = r7;
      r7 = make23275(r5);
      r22 = Reflect.apply(r17, r0, [r7, r15]);
      r7 = r11[12];
      r7 = Reflect.apply(r12, r0, [r7]);
      r17 = r7.Reanimated;
      r3 = r17 == r2;
      r7 = void 0;
      if (!(r3)) {
        r15 = r17.useComposedEventHandler;
        r7 = Reflect.apply(r15, r17, [r22]);
      }
      r15 = r11[13];
      r15 = Reflect.apply(r12, r0, [r15]);
      r15 = r15.ensureNativeDetectorComponent;
      r15 = Reflect.apply(r15, r0, [r9]);
      r15 = r11[14];
      r15 = Reflect.apply(r12, r0, [r15]);
      r15 = r15.warnIfNativeGestureWrapsNativeWrapper;
      r15 = Reflect.apply(r15, r0, [r18, r10]);
      r15 = r11[15];
      r15 = Reflect.apply(r12, r0, [r15]);
      r15 = r15.useGestureRelationsUpdater;
      r15 = Reflect.apply(r15, r0, [r18]);
      r22 = r6.useMemo;
      r17 = [];
      r17[0] = r18;
      r15 = make23276(r5);
      r15 = Reflect.apply(r22, r0, [r15, r17]);
      r17 = r11[17];
      r17 = Reflect.apply(r12, r0, [r17]);
      r17 = r17.useDetectorAttachmentGuard;
      r17 = Reflect.apply(r17, r0, [r15]);
      r17 = {onGestureHandlerReanimatedEvent: null};
      r17.onGestureHandlerReanimatedEvent = r7;
      r7 = r6.useMemo;
      r6 = [];
      r6[0] = r16;
      r5 = make23277(r5);
      r16 = Reflect.apply(r7, r0, [r5, r6]);
      r7 = r4[4];
      r6 = r7.jsx;
      r4 = r11[8];
      r4 = Reflect.apply(r12, r0, [r4]);
      r5 = r4.InterceptingDetectorContext;
      r4 = {value: null, children: null};
      r4.value = r8;
      r8 = r7.jsx;
      r7 = {touchAction: null, userSelect: null, enableContextMenu: null, pointerEvents: "box-none", onGestureHandlerStateChange: null, onGestureHandlerEvent: null, onGestureHandlerTouchEvent: null, onGestureHandlerAnimatedEvent: null, onGestureHandlerReanimatedStateChange: null, onGestureHandlerReanimatedEvent: null, onGestureHandlerReanimatedTouchEvent: null, handlerTags: null, onStartShouldSetResponderCapture: null, style: null, virtualChildren: null, moduleId: null, children: null};
      r7.touchAction = r21;
      r7.userSelect = r20;
      r7.enableContextMenu = r19;
      r7.onGestureHandlerStateChange = r16;
      r7.onGestureHandlerEvent = r16;
      r7.onGestureHandlerTouchEvent = r16;
      r2 = r18 == r2;
      r16 = void 0;
      if (!(r2)) {
        r18 = r18.detectorCallbacks;
        r16 = r18.animatedEventHandler;
      }
      r7.onGestureHandlerAnimatedEvent = r16;
      r16 = void 0;
      if (r1) {
        r16 = r17.onGestureHandlerReanimatedStateChange;
      }
      r7.onGestureHandlerReanimatedStateChange = r16;
      r16 = void 0;
      if (r1) {
        r16 = r17.onGestureHandlerReanimatedEvent;
      }
      r7.onGestureHandlerReanimatedEvent = r16;
      r16 = void 0;
      if (r1) {
        r16 = r17.onGestureHandlerReanimatedTouchEvent;
      }
      r7.onGestureHandlerReanimatedTouchEvent = r16;
      r7.handlerTags = r15;
      r7.onStartShouldSetResponderCapture = r14;
      r14 = r11[9];
      r14 = Reflect.apply(r12, r0, [r14]);
      r14 = r14.nativeDetectorStyles;
      r14 = r14.detector;
      r7.style = r14;
      r7.virtualChildren = r13;
      r11 = r11[18];
      r11 = Reflect.apply(r12, r0, [r11]);
      r11 = r11.getModuleId;
      r11 = Reflect.apply(r11, r0, []);
      r7.moduleId = r11;
      r7.children = r10;
      r7 = Reflect.apply(r8, r0, [r9, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F23267
  function make23267(env) {
    return H.capture(function fn23267() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F23268
  function make23268(env) {
    return H.capture(function fn23268() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[1];
      const value2 = Reflect.apply(get_from, global_Array, [value]);
      const get_map = value2.map;
      const value3 = make32042(void 0);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F23269
  function make23269(env) {
    return H.capture(function fn23269(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const value2 = make32043(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F23270
  function make23270(env) {
    return H.capture(function fn23270(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const value2 = make32044(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F23271
  function make23271(env) {
    return H.capture(function fn23271() {
      const value = {mode: null, setMode: null, register: null, unregister: null};
      const value2 = env[3];
      value.mode = value2;
      value.setMode = make32045(env);
      const value3 = env[5];
      value.register = value3;
      const value4 = env[6];
      value.unregister = value4;
      return value;
    }, env);
  }

  // F23272
  function make23272(env) {
    return H.capture(function fn23272() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r1 = null;
            r2 = r5 == r1;
            r0 = void 0;
            r4 = void 0;
            if (r2) { block = 41; continue; }
            r6 = r5.config;
            r2 = r6 == r1;
            r4 = void 0;
            if (r2) { block = 41; continue; }
            r4 = r6.dispatchesAnimatedEvents;
          case 41:
            if (r4) { block = 126; continue; }
            r2 = r5 == r1;
            r4 = void 0;
            if (r2) { block = 74; continue; }
            r5 = r5.config;
            r1 = r5 == r1;
            r4 = void 0;
            if (r1) { block = 74; continue; }
            r4 = r5.shouldUseReanimatedDetector;
          case 74:
            if (!r4) { block = 173; continue; }
            r6 = r3[7];
            r5 = r6.setMode;
            r4 = env.p;
            r7 = r4[0];
            r4 = r4[1];
            r4 = r4[8];
            r4 = Reflect.apply(r7, r0, [r4]);
            r4 = r4.InterceptingDetectorMode;
            r4 = r4.REANIMATED;
            r4 = Reflect.apply(r5, r6, [r4]);
            block = 173; continue;
          case 126:
            r5 = r3[7];
            r4 = r5.setMode;
            r3 = env.p;
            r6 = r3[0];
            r3 = r3[1];
            r3 = r3[8];
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.InterceptingDetectorMode;
            r3 = r3.ANIMATED;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 173:
            return r0;
        }
      }
    }, env);
  }

  // F23273
  function make23273(env) {
    return H.capture(function fn23273(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      return make32046(scope);
    }, env);
  }

  // F23274
  function make23274(env) {
    return H.capture(function fn23274(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = H.scope(null);
      r6 = arg1;
      r2[0] = r6;
      r1 = [];
      r2[1] = r1;
      r4 = r3[0];
      r0 = null;
      r0 = r4 == r0;
      r5 = void 0;
      if (!(r0)) {
        r7 = r4.detectorCallbacks;
        r5 = r7[r6];
      }
      if (r5) {
        r5 = r1.push;
        r4 = r4.detectorCallbacks;
        r4 = r4[r6];
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r4 = r3[1];
      r3 = r4.forEach;
      r2 = make32047(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F23275
  function make23275(env) {
    return H.capture(function fn23275() {
      const value = env[9];
      return value("reanimatedEventHandler");
    }, env);
  }

  // F23276
  function make23276(env) {
    return H.capture(function fn23276() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      if (!(r2)) {
        r1 = [];
        return r1;
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.isComposedGesture;
      r1 = Reflect.apply(r1, r0, [r2]);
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

  // F23277
  function make23277(env) {
    return H.capture(function fn23277() {
      const value = env[8];
      return value("jsEventHandler");
    }, env);
  }

  // F32042
  function make32042(env) {
    return H.capture(function fn32042(arg1) {
      const value = {viewTag: null, handlerTags: null};
      const get_viewTag = arg1.viewTag;
      value.viewTag = get_viewTag;
      const get_handlerTags = arg1.handlerTags;
      value.handlerTags = get_handlerTags;
      return value;
    }, env);
  }

  // F32043
  function make32043(env) {
    return H.capture(function fn32043(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_add = value2.add;
      const value3 = env[0];
      Reflect.apply(get_add, value2, [value3]);
      return value2;
    }, env);
  }

  // F32044
  function make32044(env) {
    return H.capture(function fn32044(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return value2;
    }, env);
  }

  // F32045 · setMode
  function make32045(env) {
    return H.capture(function setMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r5 = r1[8];
            r0 = void 0;
            r5 = Reflect.apply(r2, r0, [r5]);
            r5 = r5.InterceptingDetectorMode;
            r5 = r5.REANIMATED;
            if (!(r4 === r5)) { block = 73; continue; }
            r6 = r3[3];
            r5 = r1[8];
            r5 = Reflect.apply(r2, r0, [r5]);
            r5 = r5.InterceptingDetectorMode;
            r5 = r5.ANIMATED;
            if (r6 === r5) { block = 138; continue; }
          case 73:
            r5 = r1[8];
            r5 = Reflect.apply(r2, r0, [r5]);
            r5 = r5.InterceptingDetectorMode;
            r5 = r5.ANIMATED;
            if (!(r4 === r5)) { block = 127; continue; }
            r6 = r3[3];
            r5 = r1[8];
            r5 = Reflect.apply(r2, r0, [r5]);
            r5 = r5.InterceptingDetectorMode;
            r5 = r5.REANIMATED;
            if (r6 === r5) { block = 138; continue; }
          case 127:
            r3 = r3[4];
            r3 = Reflect.apply(r3, r0, [r4]);
            return r0;
          case 138:
            r3 = globalThis;
            r3 = H.globalValue("Error");
            r1 = r1[11];
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.tagMessage;
            r1 = "InterceptingGestureDetector can only handle either Reanimated or Animated events.";
            r7 = Reflect.apply(r2, r0, [r1]);
            r2 = void 0;
            r8 = r2;
            r1 = Reflect.construct(r3, [r7]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F32046
  function make32046(env) {
    return H.capture(function fn32046(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r3 = env.p;
      r5 = r3[0];
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r7 = void 0;
      if (!(r1)) {
        r9 = r5.detectorCallbacks;
        r8 = r4[0];
        r7 = r9[r8];
      }
      if (!(!(typeof r7 === "function"))) {
        r5 = r5.detectorCallbacks;
        r4 = r4[0];
        r4 = r5[r4];
        r4 = Reflect.apply(r4, r5, [r6]);
      }
      r4 = r3[1];
      r3 = r4.forEach;
      r2 = make36715(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F32047
  function make32047(env) {
    return H.capture(function fn32047(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r2.methods;
      r2 = r1[0];
      r3 = r3[r2];
      if (r3) {
        r2 = r1[1];
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36715
  function make36715(env) {
    return H.capture(function fn36715(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r2 = r1.methods;
      r1 = env.p;
      r1 = r1[0];
      r2 = r2[r1];
      if (!(!(typeof r2 === "function"))) {
        r1 = env;
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1680(void 0);
};
