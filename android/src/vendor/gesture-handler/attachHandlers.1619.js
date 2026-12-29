// Metro 1619 · attachHandlers
module.exports = function(H) {
  // F1620
  function make1620(env) {
    return H.capture(function module1619(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attachHandlers = make11565(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F11565 · attachHandlers
  function make11565(env) {
    return H.capture(function attachHandlers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r2 = H.scope(env);
              r0 = arg1;
              r1 = r0.preparedGesture;
              r2[0] = r1;
              r10 = r0.gestureConfig;
              r2[1] = r10;
              r4 = r0.gesturesToAttach;
              r2[2] = r4;
              r5 = r0.viewTag;
              r0 = r0.webEventHandlersRef;
              r0 = void 0;
              r6 = void 0;
              r3 = r10.initialize;
              r3 = Reflect.apply(r3, r10, []);
              r10 = r7[0];
              r9 = r10;
              r3 = r7[1];
              r8 = r3;
              r3 = r3[3];
              r3 = Reflect.apply(r10, r0, [r3]);
              r10 = r3.ghQueueMicrotask;
              r3 = make23178(r2);
              r3 = Reflect.apply(r10, r0, [r3]);
              r3 = r4;
              r10 = H.begin(r3);
            case 110:
              handler = -1;
              r11 = r3;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              if (r11 === r0) { block = 289; continue; }
              handler = 282;
              r12 = r7[0];
              r9 = r12;
              r11 = r7[1];
              r8 = r11;
              r13 = r11[4];
              r13 = Reflect.apply(r12, r0, [r13]);
              r13 = r13.checkGestureCallbacksForWorklets;
              r13 = Reflect.apply(r13, r0, [r14]);
              r13 = r7[2];
              r18 = r13.default;
              r17 = r18.createGestureHandler;
              r16 = r14.handlerName;
              r15 = r14.handlerTag;
              r13 = r11[5];
              r13 = Reflect.apply(r12, r0, [r13]);
              r20 = r13.filterConfig;
              r19 = r14.config;
              r13 = r11[4];
              r13 = Reflect.apply(r12, r0, [r13]);
              r13 = r13.ALLOWED_PROPS;
              r13 = Reflect.apply(r20, r0, [r19, r13]);
              r13 = Reflect.apply(r17, r18, [r16, r15, r13]);
              r11 = r11[6];
              r11 = Reflect.apply(r12, r0, [r11]);
              r13 = r11.registerHandler;
              r12 = r14.handlerTag;
              r11 = r14.config;
              r11 = r11.testId;
              r11 = Reflect.apply(r13, r0, [r12, r14, r11]);
              block = 110; continue;
            case 282:
              handler = -1;
              r3 = caught;
              H.close(r10, true);
              throw r3;
            case 289:
              handler = -1;
              r3 = true;
              r1.hasExternalRelations = r3;
              r10 = r7[0];
              r9 = r10;
              r3 = r7[1];
              r8 = r3;
              r3 = r3[3];
              r3 = Reflect.apply(r10, r0, [r3]);
              r3 = r3.ghQueueMicrotask;
              r2 = make23179(r2);
              r2 = Reflect.apply(r3, r0, [r2]);
              r1.attachedGestures = r4;
              r2 = r4;
              r3 = H.begin(r2);
            case 348:
              handler = -1;
              r10 = r2;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r0) { block = 495; continue; }
              handler = 488;
              r6 = r10;
              r11 = r10.shouldUseReanimated;
              r12 = r7[0];
              r9 = r12;
              r10 = r7[1];
              r8 = r10;
              r10 = r10[7];
              r10 = Reflect.apply(r12, r0, [r10]);
              r10 = r10.ActionType;
              if (r11) { block = 414; continue; }
              r14 = r10.JS_FUNCTION_NEW_API;
              block = 420; continue;
            case 414:
              handler = 488;
              r14 = r10.REANIMATED_WORKLET;
            case 420:
              handler = 488;
              r10 = r7[2];
              r13 = r10.default;
              r11 = r13.attachGestureHandler;
              r12 = r6;
              r10 = r12.handlerTag;
              r10 = Reflect.apply(r11, r13, [r10, r5, r14]);
              r11 = r9;
              r10 = r8;
              r10 = r10[8];
              r10 = Reflect.apply(r11, r0, [r10]);
              r11 = r10.MountRegistry;
              r10 = r11.gestureWillMount;
              r10 = Reflect.apply(r10, r11, [r12]);
              block = 348; continue;
            case 488:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 495:
              handler = -1;
              r2 = r1.animatedHandlers;
              if (!r2) { block = 546; continue; }
              r2 = r1.animatedHandlers;
              r3 = r4.filter;
              r1 = make23180(r0);
              r4 = Reflect.apply(r3, r4, [r1]);
              r3 = r4.map;
              r1 = make23181(r0);
              r1 = Reflect.apply(r3, r4, [r1]);
              r2.value = r1;
            case 546:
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

  // F23178
  function make23178(env) {
    return H.capture(function fn23178() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r2 = r2.isMounted;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = r1[1];
      r1 = r2.prepare;
      r1 = Reflect.apply(r1, r2, []);
      return r0;
    }, env);
  }

  // F23179
  function make23179(env) {
    return H.capture(function fn23179() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[0];
              r0 = r0.isMounted;
              if (r0) { block = 20; continue; }
              r0 = void 0;
              return r0;
            case 20:
              handler = -1;
              r0 = r2[2];
              r3 = r0;
              r4 = H.begin(r3);
              r1 = env.p;
              r0 = void 0;
            case 35:
              handler = -1;
              r5 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r5 = r4;
              if (r5 === r0) { block = 200; continue; }
              handler = 193;
              r5 = r1[2];
              r10 = r5.default;
              r8 = r10.setGestureHandlerConfig;
              r7 = r9.handlerTag;
              r11 = r1[0];
              r6 = r1[1];
              r6 = r6[5];
              r6 = Reflect.apply(r11, r0, [r6]);
              r12 = r6.filterConfig;
              r11 = r9.config;
              r13 = r1[0];
              r6 = r1[1];
              r6 = r6[4];
              r6 = Reflect.apply(r13, r0, [r6]);
              r6 = r6.ALLOWED_PROPS;
              r6 = Reflect.apply(r12, r0, [r11, r6]);
              r6 = Reflect.apply(r8, r10, [r7, r6]);
              r8 = r5.default;
              r7 = r8.configureRelations;
              r6 = r9.handlerTag;
              r10 = r1[0];
              r5 = r1[1];
              r5 = r5[4];
              r5 = Reflect.apply(r10, r0, [r5]);
              r5 = r5.extractGestureRelations;
              r5 = Reflect.apply(r5, r0, [r9]);
              r5 = Reflect.apply(r7, r8, [r6, r5]);
              block = 35; continue;
            case 193:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 200:
              handler = -1;
              r3 = r2[0];
              r5 = r1[0];
              r4 = r1[1];
              r4 = r4[4];
              r4 = Reflect.apply(r5, r0, [r4]);
              r4 = r4.hasExternalRelations;
              r2 = r2[2];
              r2 = Reflect.apply(r4, r0, [r2]);
              r3.hasExternalRelations = r2;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[5];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.scheduleFlushOperations;
              r1 = Reflect.apply(r1, r0, []);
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

  // F23180 · isAnimatedGesture
  function make23180(env) {
    return H.capture(function isAnimatedGesture(arg1) {
      return arg1.shouldUseReanimated;
    }, env);
  }

  // F23181
  function make23181(env) {
    return H.capture(function fn23181(arg1) {
      return arg1.handlers;
    }, env);
  }

  return make1620(void 0);
};
