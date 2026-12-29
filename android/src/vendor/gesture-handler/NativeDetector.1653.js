// Metro 1653 · NativeDetector
module.exports = function(H) {
  // F1654
  function make1654(env) {
    return H.capture(function module1653(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NativeDetector = make11676(scope);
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

  // F11676 · NativeDetector
  function make11676(env) {
    return H.capture(function NativeDetector(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r1 = env;
      r3 = H.scope(env);
      r2 = arg1;
      r8 = r2.gesture;
      r3[0] = r8;
      r4 = r2.children;
      r12 = r2.touchAction;
      r11 = r2.userSelect;
      r10 = r2.enableContextMenu;
      r6 = r1[0];
      r5 = r1[1];
      r2 = r5[6];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.useJSResponderHandler;
      r2 = Reflect.apply(r2, r0, [r8]);
      r13 = r2.handleStartShouldSetResponder;
      r2 = r8.config;
      r2 = r2.dispatchesAnimatedEvents;
      if (!(r2)) {
        r2 = r8.config;
        r2 = r2.shouldUseReanimatedDetector;
        if (!(r2)) {
          r2 = r1[3];
          r2 = r2.default;
        } else {
          r7 = r5[8];
          r7 = Reflect.apply(r6, r0, [r7]);
          r2 = r7.ReanimatedNativeDetector;
        }
      } else {
        r7 = r5[7];
        r7 = Reflect.apply(r6, r0, [r7]);
        r2 = r7.AnimatedNativeDetector;
      }
      r7 = r5[9];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = r7.ensureNativeDetectorComponent;
      r7 = Reflect.apply(r7, r0, [r2]);
      r7 = r5[10];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = r7.warnIfNativeGestureWrapsNativeWrapper;
      r7 = Reflect.apply(r7, r0, [r8, r4]);
      r7 = r5[11];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = r7.useGestureRelationsUpdater;
      r7 = Reflect.apply(r7, r0, [r8]);
      r7 = r1[2];
      r9 = r7.useMemo;
      r7 = [];
      r7[0] = r8;
      r3 = make23236(r3);
      r7 = Reflect.apply(r9, r0, [r3, r7]);
      r3 = r5[13];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.useDetectorAttachmentGuard;
      r3 = Reflect.apply(r3, r0, [r7]);
      r3 = r8.config;
      r9 = r3.shouldUseReanimatedDetector;
      r3 = r2;
      r2 = void 0;
      if (r9) {
        r9 = r8.detectorCallbacks;
        r2 = r9.reanimatedEventHandler;
      }
      r9 = {onGestureHandlerReanimatedEvent: null};
      r9.onGestureHandlerReanimatedEvent = r2;
      r1 = r1[4];
      r2 = r1.jsx;
      r1 = {onStartShouldSetResponderCapture: null, touchAction: null, userSelect: null, enableContextMenu: null, pointerEvents: "box-none", onGestureHandlerStateChange: null, onGestureHandlerEvent: null, onGestureHandlerTouchEvent: null, onGestureHandlerReanimatedStateChange: null, onGestureHandlerReanimatedEvent: null, onGestureHandlerReanimatedTouchEvent: null, onGestureHandlerAnimatedEvent: null, moduleId: null, handlerTags: null, style: null, children: null};
      r1.onStartShouldSetResponderCapture = r13;
      r1.touchAction = r12;
      r1.userSelect = r11;
      r1.enableContextMenu = r10;
      r10 = r8.detectorCallbacks;
      r10 = r10.jsEventHandler;
      r1.onGestureHandlerStateChange = r10;
      r10 = r8.detectorCallbacks;
      r10 = r10.jsEventHandler;
      r1.onGestureHandlerEvent = r10;
      r10 = r8.detectorCallbacks;
      r10 = r10.jsEventHandler;
      r1.onGestureHandlerTouchEvent = r10;
      r10 = r9.onGestureHandlerReanimatedStateChange;
      r1.onGestureHandlerReanimatedStateChange = r10;
      r10 = r9.onGestureHandlerReanimatedEvent;
      r1.onGestureHandlerReanimatedEvent = r10;
      r9 = r9.onGestureHandlerReanimatedTouchEvent;
      r1.onGestureHandlerReanimatedTouchEvent = r9;
      r8 = r8.detectorCallbacks;
      r8 = r8.animatedEventHandler;
      r1.onGestureHandlerAnimatedEvent = r8;
      r8 = r5[14];
      r8 = Reflect.apply(r6, r0, [r8]);
      r8 = r8.getModuleId;
      r8 = Reflect.apply(r8, r0, []);
      r1.moduleId = r8;
      r1.handlerTags = r7;
      r5 = r5[7];
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.nativeDetectorStyles;
      r5 = r5.detector;
      r1.style = r5;
      r1.children = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F23236
  function make23236(env) {
    return H.capture(function fn23236() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[12];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.isComposedGesture;
      r2 = env;
      r2 = r2[0];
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

  return make1654(void 0);
};
