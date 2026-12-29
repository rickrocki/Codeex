// Metro 1604 · GestureDetector
module.exports = function(H) {
  // F1605
  function make1605(env) {
    return H.capture(function module1604(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11539(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GestureDetector = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      exports.GestureDetector = make11540(scope);
      return void 0;
    }, env);
  }

  // F11539 · propagateDetectorConfig
  function make11539(env) {
    return H.capture(function propagateDetectorConfig(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = ["userSelect", "enableContextMenu", "touchAction"];
              r2 = H.begin(r1);
            case 25:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 119; continue; }
              handler = 112;
              r6 = r7;
              r7 = r4[r7];
              r5 = r7;
              if (r7 === r0) { block = 110; continue; }
              r7 = r3.toGestureArray;
              r9 = Reflect.apply(r7, r3, []);
              r7 = r9;
              r8 = H.begin(r7);
            case 69:
              handler = 112;
              r9 = r7;
              step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
              r10 = r8;
              if (r10 === r0) { block = 108; continue; }
              handler = 101;
              r11 = r9.config;
              r10 = r6;
              r9 = r5;
              r11[r10] = r9;
              block = 69; continue;
            case 101:
              handler = 112;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 108:
              handler = 112;
              block = 25; continue;
            case 110:
              handler = 112;
              block = 25; continue;
            case 112:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 119:
              handler = -1;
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

  // F11540 · GestureDetector
  function make11540(env) {
    return H.capture(function GestureDetector(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r5 = arg1;
      r2 = r5.gesture;
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r21 = "GestureDetector must have a gesture prop provided.";
        r22 = r3;
        r2 = Reflect.construct(r4, [r21]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r4 = env;
      r9 = H.scope(env);
      r13 = r5.gesture;
      r9[0] = r13;
      r2 = r4[5];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r5, r13]);
      r11 = r4[2];
      r6 = r11.useMemo;
      r3 = [];
      r3[0] = r13;
      r2 = make23158(r9);
      r15 = Reflect.apply(r6, r0, [r2, r3]);
      r9[1] = r15;
      r3 = r15.some;
      r2 = make23159(r0);
      r3 = Reflect.apply(r3, r15, [r2]);
      r8 = r4[0];
      r2 = r4[1];
      r6 = r2[5];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = r6.useWebEventHandlers;
      r10 = Reflect.apply(r6, r0, []);
      r9[2] = r10;
      r7 = r11.useRef;
      r6 = {firstRender: true, viewRef: null, previousViewTag: -1, forceRebuildReanimatedEvent: false};
      r6 = Reflect.apply(r7, r0, [r6]);
      r12 = r6.current;
      r9[3] = r12;
      r14 = r11.default;
      r7 = r14.useRef;
      r6 = {attachedGestures: null, animatedEventHandler: null, animatedHandlers: null, shouldUseReanimated: null, isMounted: false, hasExternalRelations: true};
      r16 = [];
      r6.attachedGestures = r16;
      r6.shouldUseReanimated = r3;
      r6 = Reflect.apply(r7, r14, [r6]);
      r6 = r6.current;
      r9[4] = r6;
      r7 = r2[6];
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r7.useDetectorUpdater;
      r22 = void 0;
      r21 = r12;
      r20 = r6;
      r19 = r15;
      r18 = r13;
      r17 = r10;
      r10 = Reflect.apply(r7, r22, [r21, r20, r19, r18, r17]);
      r9[5] = r10;
      r7 = r2[7];
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r7.useViewRefHandler;
      r7 = Reflect.apply(r7, r0, [r12, r10]);
      r13 = r12.firstRender;
      if (!(r13)) {
        r13 = r12.forceRebuildReanimatedEvent;
      }
      if (!(r13)) {
        r14 = r2[8];
        r14 = Reflect.apply(r8, r0, [r14]);
        r14 = r14.needsToReattach;
        r13 = Reflect.apply(r14, r0, [r6, r15]);
      }
      r1 = false;
      r12.forceRebuildReanimatedEvent = r1;
      r12 = r2[9];
      r12 = Reflect.apply(r8, r0, [r12]);
      r12 = r12.useAnimatedGesture;
      r12 = Reflect.apply(r12, r0, [r6, r13]);
      r12 = r2[10];
      r12 = Reflect.apply(r8, r0, [r12]);
      r14 = r12.useIsomorphicLayoutEffect;
      r13 = [];
      r12 = make23160(r9);
      r12 = Reflect.apply(r14, r0, [r12, r13]);
      r12 = r11.useEffect;
      r11 = [];
      r11[0] = r5;
      r9 = make23161(r9);
      r9 = Reflect.apply(r12, r0, [r9, r11]);
      r9 = r2[14];
      r9 = Reflect.apply(r8, r0, [r9]);
      r9 = r9.useMountReactions;
      r9 = Reflect.apply(r9, r0, [r10, r6]);
      r4 = r4[4];
      r4 = r4.jsx;
      r2 = r2[15];
      r2 = Reflect.apply(r8, r0, [r2]);
      if (!(r3)) {
        r8 = r2.Wrap;
        r3 = {ref: null, children: null};
        r3.ref = r7;
        r9 = r5.children;
        r3.children = r9;
        r3 = Reflect.apply(r4, r0, [r8, r3]);
        return r3;
      }
      r3 = r2.AnimatedWrap;
      r2 = {ref: null, onGestureHandlerEvent: null, children: null};
      r2.ref = r7;
      r6 = r6.animatedEventHandler;
      r2.onGestureHandlerEvent = r6;
      r5 = r5.children;
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F23158
  function make23158(env) {
    return H.capture(function fn23158() {
      const value = env[0];
      const get_toGestureArray = value.toGestureArray;
      return Reflect.apply(get_toGestureArray, value, []);
    }, env);
  }

  // F23159
  function make23159(env) {
    return H.capture(function fn23159(arg1) {
      return arg1.shouldUseReanimated;
    }, env);
  }

  // F23160
  function make23160(env) {
    return H.capture(function fn23160() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_resolveHostInstance = value5.resolveHostInstance;
      const value6 = env[3];
      const get_viewRef = value6.viewRef;
      const value7 = get_resolveHostInstance(get_viewRef);
      const value8 = get_default(value7);
      const value9 = env[4];
      value9.isMounted = true;
      const value10 = value3[12];
      const value11 = value2(value10);
      const get_attachHandlers = value11.attachHandlers;
      const value12 = {preparedGesture: null, gestureConfig: null, gesturesToAttach: null, webEventHandlersRef: null, viewTag: null};
      value12.preparedGesture = value9;
      const value13 = env[0];
      value12.gestureConfig = value13;
      const value14 = env[1];
      value12.gesturesToAttach = value14;
      const value15 = env[2];
      value12.webEventHandlersRef = value15;
      value12.viewTag = value8;
      get_attachHandlers(value12);
      return make32019(env);
    }, env);
  }

  // F23161
  function make23161(env) {
    return H.capture(function fn23161() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r1 = r2[3];
      r3 = r1.firstRender;
      if (!(r3)) {
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
      } else {
        r0 = false;
        r1.firstRender = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32019
  function make32019(env) {
    return H.capture(function fn32019() {
      const value = env[4];
      value.isMounted = false;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[13];
      const value5 = value2(value4);
      const get_dropHandlers = value5.dropHandlers;
      get_dropHandlers(value);
      return void 0;
    }, env);
  }

  return make1605(void 0);
};
