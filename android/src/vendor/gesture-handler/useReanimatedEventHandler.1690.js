// Metro 1690 · useReanimatedEventHandler
module.exports = function(H) {
  // F1691
  function make1691(env) {
    return H.capture(function module1690(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = H.scope(env);
      r5 = metroRequire;
      r4[0] = r5;
      r7 = exports;
      r3 = dependencies;
      r4[1] = r3;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r7, r8, r6]);
      r6 = make11754(r4);
      r7.useReanimatedEventHandler = r6;
      r3 = r3[0];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r4[2] = r3;
      r3 = ["onGestureHandlerReanimatedEvent", "onGestureHandlerReanimatedStateChange", "onGestureHandlerReanimatedTouchEvent"];
      r4[3] = r3;
      r6 = [];
      r3 = {code: "(function pnpm_useReanimatedEventHandlerTs1(){})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make23298(r1);
      r0 = 2246818651254.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4[4] = r3;
      r6 = [];
      r3 = {code: "(function deleteHandlerEventEntry_Pnpm_useReanimatedEventHandlerTs2(map,handlerTag){if(map===undefined){return;}map.value.delete(handlerTag);})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make23299(r1);
      r0 = 2290858033333.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4[6] = r3;
      r3 = {code: "(function pnpm_useReanimatedEventHandlerTs3(event){let[updateEventMap,eventHandler,handlerTag,workletizedHandlers,changeEventCalculator,fillInDefaultValues]=this.__closure;if(updateEventMap===undefined){return;}let context=updateEventMap.value.get(event.handlerTag);if(context===undefined){context={lastUpdateEvent:undefined};updateEventMap.value.set(event.handlerTag,context);}eventHandler(handlerTag,event,workletizedHandlers,changeEventCalculator,context,false,fillInDefaultValues);})"};
      r4[7] = r3;
      return r1;
    }, env);
  }

  // F11754 · useReanimatedEventHandler
  function make11754(env) {
    return H.capture(function useReanimatedEventHandler(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r6 = env;
      r11 = H.scope(env);
      r10 = arg1;
      r11[0] = r10;
      r5 = arg2;
      r11[1] = r5;
      r12 = r6[2];
      r8 = r12.useMemo;
      r7 = [];
      r7[0] = r5;
      r2 = void 0;
      r5 = make23296(r11);
      r15 = Reflect.apply(r8, r2, [r5, r7]);
      r5 = r6[5];
      r4 = null;
      if (!(!(r5 == r4))) {
        r7 = r6[0];
        r5 = r6[1];
        r5 = r5[1];
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r5.createLastUpdateEventMap;
        r5 = Reflect.apply(r5, r2, []);
        r6[5] = r5;
      }
      r13 = arg4;
      r9 = arg5;
      r14 = r6[5];
      r11[2] = r14;
      r5 = r6[7];
      r7 = [];
      r7[0] = r5;
      r7[1] = r14;
      r8 = r6[0];
      r5 = r6[1];
      r16 = r5[3];
      r16 = Reflect.apply(r8, r2, [r16]);
      r16 = r16.eventHandler;
      r7[2] = r16;
      r7[3] = r10;
      r7[4] = r15;
      r7[5] = r13;
      r7[6] = r9;
      r9 = H.scope(null);
      r9[0] = r2;
      r9[1] = r2;
      r9[2] = r2;
      r9[3] = r2;
      r9[4] = r2;
      r9[5] = r2;
      r21 = r7;
      r13 = H.begin(r21);
      r7 = r21;
      step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
      r7 = r13;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r15;
      }
      r20 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r3 = r16 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r15;
          r1 = r3;
        }
      }
      r9[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r3 = r16 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r15;
          r1 = r3;
        }
      }
      r9[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r3 = r16 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r15;
          r1 = r3;
        }
      }
      r9[2] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r9[3] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r21;
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r22 = r13;
        r3 = r22 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r9[4] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r21 = step.value; } else { r13 = r21 = void 0; };
        r22 = r13;
        r3 = r22 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r21;
          r1 = r3;
        }
      }
      r9[5] = r15;
      if (!(r1)) {
        H.close(r13, false);
      }
      r9 = make32054(r9);
      r13 = [];
      r13[0] = r20;
      r13[1] = r19;
      r13[2] = r18;
      r13[3] = r17;
      r13[4] = r16;
      r13[5] = r15;
      r9.__closure = r13;
      r0 = 15949479082842.0;
      r9.__workletHash = r0;
      r9.__initData = r7;
      r7 = r12.useRef;
      r7 = Reflect.apply(r7, r2, [r10]);
      r11[3] = r7;
      r7 = r7.current;
      r13 = r12.useEffect;
      r12 = [];
      r12[0] = r10;
      r12[1] = r14;
      r11 = make23297(r11);
      r11 = Reflect.apply(r13, r2, [r11, r12]);
      r5 = r5[2];
      r5 = Reflect.apply(r8, r2, [r5]);
      r8 = r5.Reanimated;
      r1 = r8 == r4;
      r5 = void 0;
      if (!(r1)) {
        r1 = r7 !== r10;
        r7 = r8.useEvent;
        r6 = r6[3];
        if (!(r1)) {
          r11 = arg3;
          r4 = r11 == r4;
          r10 = void 0;
          if (!(r4)) {
            r10 = r11.doDependenciesDiffer;
          }
          r4 = !r10;
          r1 = !r4;
        }
        r5 = Reflect.apply(r7, r8, [r9, r6, r1]);
      }
      return r5;
    }, env);
  }

  // F23296
  function make23296(env) {
    return H.capture(function fn23296() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = env.p;
      r5 = r4[0];
      r3 = r4[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r7 = r3.Worklets;
      r1 = null;
      r1 = r7 == r1;
      r3 = void 0;
      if (!(r1)) {
        r6 = r7.isWorkletFunction;
        r5 = r2[1];
        r5 = r5.onUpdate;
        r3 = Reflect.apply(r6, r7, [r5]);
      }
      r2 = r2[1];
      if (!(r3)) {
        r3 = {};
        r9 = r3;
        r8 = r2;
        r5 = H.spread(r9, r8);
        r4 = r4[4];
        H.own(r3, "onUpdate", r4);
        return r3;
      }
      return r2;
    }, env);
  }

  // F23297
  function make23297(env) {
    return H.capture(function fn23297() {
      const value = env[3];
      const value2 = env[0];
      value.current = value2;
      return make32055(env);
    }, env);
  }

  // F23298 · pnpm_useReanimatedEventHandlerTs1
  function make23298(env) {
    return H.capture(function pnpm_useReanimatedEventHandlerTs1() {
      return void 0;
    }, env);
  }

  // F23299 · deleteHandlerEventEntry
  function make23299(env) {
    return H.capture(function deleteHandlerEventEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = void 0;
      if (!(r1 === r0)) {
        r3 = arg2;
        r2 = r1.value;
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F32054 · pnpm_useReanimatedEventHandlerTs3
  function make32054(env) {
    return H.capture(function pnpm_useReanimatedEventHandlerTs3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r4 = r2[0];
      r1 = void 0;
      if (!(r4 === r1)) {
        r8 = arg1;
        r6 = r4.value;
        r5 = r6.get;
        r3 = r8.handlerTag;
        r7 = Reflect.apply(r5, r6, [r3]);
        if (!(!(r7 === r1))) {
          r3 = {lastUpdateEvent: void 0};
          r6 = r4.value;
          r5 = r6.set;
          r4 = r8.handlerTag;
          r4 = Reflect.apply(r5, r6, [r4, r3]);
          r7 = r3;
        }
        r6 = r2[1];
        r15 = r2[2];
        r13 = r2[3];
        r12 = r2[4];
        r9 = r2[5];
        r10 = false;
        r16 = void 0;
        r14 = r8;
        r11 = r7;
        r2 = Reflect.apply(r6, r16, [r15, r14, r13, r12, r11, r10, r9]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F32055
  function make32055(env) {
    return H.capture(function fn32055() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env.p;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r6 = r2.Worklets;
      r1 = null;
      if (!(r6 == r1)) {
        r2 = env;
        r5 = r6.scheduleOnUI;
        r4 = r3[6];
        r3 = r2[2];
        r2 = r2[0];
        r2 = Reflect.apply(r5, r6, [r4, r3, r2]);
      }
      return r0;
    }, env);
  }

  return make1691(void 0);
};
