// Metro 1668 · checkMappingForChangeProperties
module.exports = function(H) {
  // F1669
  function make1669(env) {
    return H.capture(function module1668(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = H.scope(env);
      r5 = metroRequire;
      r4[0] = r5;
      r5 = exports;
      r6 = dependencies;
      r4[1] = r6;
      r6 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r5, r7, r6]);
      r4 = make11713(r4);
      r5.checkMappingForChangeProperties = r4;
      r1 = void 0;
      r5.flattenAndFilterEvent = r1;
      r5.getChangeEventCalculator = r1;
      r5.isEventForHandlerWithTag = r1;
      r5.isNativeAnimatedEvent = r1;
      r5.isStateChangeEvent = r1;
      r5.isTouchEvent = r1;
      r5.maybeExtractNativeEvent = r1;
      r4 = make11714(r1);
      r5.shouldHandleTouchEvents = r4;
      r7 = [];
      r4 = {code: "(function isNativeEvent_Pnpm_eventUtilsTs1(event){return'nativeEvent'in event;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make23244(r1);
      r0 = 15362178657057.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r7 = {code: "(function maybeExtractNativeEvent_Pnpm_eventUtilsTs2(event){let[isNativeEvent]=this.__closure;return isNativeEvent(event)?event.nativeEvent:event;})"};
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r1;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r9;
          r2 = r3;
        }
      }
      r4[0] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r4 = make23245(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 8565768686798.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.maybeExtractNativeEvent = r4;
      r7 = [];
      r4 = {code: "(function flattenAndFilterEvent_Pnpm_eventUtilsTs3(event){return{handlerTag:event.handlerTag,...event.handlerData};})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make23246(r1);
      r0 = 8588179721731.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.flattenAndFilterEvent = r4;
      r7 = [];
      r4 = {code: "(function isEventForHandlerWithTag_Pnpm_eventUtilsTs4(handlerTag,event){return event.handlerTag===handlerTag;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make23247(r1);
      r0 = 1815779633289.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isEventForHandlerWithTag = r4;
      r7 = [];
      r4 = {code: "(function isNativeAnimatedEvent_Pnpm_eventUtilsTs5(callback){return!!callback&&'_argMapping'in callback;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make23248(r1);
      r0 = 15793996954617.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isNativeAnimatedEvent = r4;
      r6 = [];
      r4 = {code: "(function getChangeEventCalculator_Pnpm_eventUtilsTs7(diffCalculator){let[_worklet_2411660050288_init_data]=this.__closure;return function getChangeEventCalculator_Pnpm_eventUtilsTs7([_worklet_2411660050288_init_data,diffCalculator]){const pnpm_eventUtilsTs6=function(current,previous){const currentEventData=current.handlerData;if(currentEventData===undefined){return current;}const previousEventData=previous?previous.handlerData:null;const changePayload=diffCalculator(currentEventData,previousEventData);current.handlerData={...currentEventData,...changePayload};return current;};pnpm_eventUtilsTs6.__closure=[diffCalculator];pnpm_eventUtilsTs6.__workletHash=2411660050288;pnpm_eventUtilsTs6.__initData=_worklet_2411660050288_init_data;return pnpm_eventUtilsTs6;}([_worklet_2411660050288_init_data,diffCalculator]);})"};
      r6[0] = r4;
      r4 = {code: "(function pnpm_eventUtilsTs6(current,previous){let[diffCalculator]=this.__closure;const currentEventData=current.handlerData;if(currentEventData===undefined){return current;}const previousEventData=previous?previous.handlerData:null;const changePayload=diffCalculator(currentEventData,previousEventData);current.handlerData={...currentEventData,...changePayload};return current;})"};
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r1;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r9;
          r2 = r3;
        }
      }
      r4[0] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r4 = make23249(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 7026427133577.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.getChangeEventCalculator = r4;
      r7 = [];
      r4 = {code: "(function isTouchEvent_Pnpm_eventUtilsTs8(event){return'allTouches'in event;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make23250(r1);
      r0 = 8934495008819.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isTouchEvent = r4;
      r7 = [];
      r4 = {code: "(function isStateChangeEvent_Pnpm_eventUtilsTs9(event){return'oldState'in event&&event.oldState!==undefined;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make23251(r1);
      r0 = 5274026388461.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isStateChangeEvent = r4;
      return r1;
    }, env);
  }

  // F11713 · checkMappingForChangeProperties
  function make11713(env) {
    return H.capture(function checkMappingForChangeProperties(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = arg1;
              r1 = r1._argMapping;
              r5 = r1;
              r2 = H.begin(r5);
              r4 = "change";
              r3 = "handlerData";
              r1 = "nativeEvent";
            case 33:
              handler = -1;
              r8 = r5;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 231; continue; }
              handler = 224;
              r7 = r8;
              if (!r8) { block = 81; continue; }
              r8 = r7;
              r8 = r1 in r8;
              if (!r8) { block = 81; continue; }
              r8 = r7;
              r8 = r8.nativeEvent;
              r8 = r3 in r8;
              if (r8) { block = 83; continue; }
            case 81:
              handler = 224;
              block = 33; continue;
            case 83:
              handler = 224;
              r8 = r7;
              r8 = r8.nativeEvent;
              r12 = r8.handlerData;
              r13 = H.keys(r12); r11 = 0; r10 = r13 && r13.length;
              if (r13 === void 0) { block = 219; continue; }
            case 105:
              handler = 224;
              r9 = r13[r11++];
              if (r9 === void 0) { block = 219; continue; }
              r14 = r9;
              r6 = r14;
              r8 = r14.startsWith;
              r8 = Reflect.apply(r8, r14, [r4]);
              if (!r8) { block = 105; continue; }
              r9 = env;
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[0];
              r9 = Reflect.apply(r11, r0, [r9]);
              r9 = r9.tagMessage;
              r13 = r6;
              r8 = H.globalValue("HermesInternal");
              r12 = r8.concat;
              r11 = " is not available when using Animated.Event.";
              r8 = "";
              r8 = Reflect.apply(r12, r8, [r13, r11]);
              r16 = Reflect.apply(r9, r0, [r8]);
              r9 = void 0;
              r17 = r9;
              r8 = Reflect.construct(r10, [r16]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 219:
              handler = 224;
              block = 33; continue;
            case 224:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 231:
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

  // F11714 · shouldHandleTouchEvents
  function make11714(env) {
    return H.capture(function shouldHandleTouchEvents(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.onTouchesDown;
      r0 = !r3;
      r0 = !r0;
      if (!(r0)) {
        r3 = r2.onTouchesMove;
        r1 = !r3;
        r0 = !r1;
      }
      if (!(r0)) {
        r3 = r2.onTouchesUp;
        r1 = !r3;
        r0 = !r1;
      }
      if (!(r0)) {
        r2 = r2.onTouchesCancel;
        r1 = !r2;
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  // F23244 · isNativeEvent
  function make23244(env) {
    return H.capture(function isNativeEvent(arg1) {
      return "nativeEvent" in arg1;
    }, env);
  }

  // F23245 · maybeExtractNativeEvent
  function make23245(env) {
    return H.capture(function maybeExtractNativeEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      r3 = Reflect.apply(r1, r0, [r2]);
      r1 = r2;
      if (r3) {
        r1 = r2.nativeEvent;
      }
      return r1;
    }, env);
  }

  // F23246 · flattenAndFilterEvent
  function make23246(env) {
    return H.capture(function flattenAndFilterEvent(arg1) {
      const value = {handlerTag: null};
      const get_handlerTag = arg1.handlerTag;
      value.handlerTag = get_handlerTag;
      const get_handlerData = arg1.handlerData;
      H.spread(value, get_handlerData);
      return value;
    }, env);
  }

  // F23247 · isEventForHandlerWithTag
  function make23247(env) {
    return H.capture(function isEventForHandlerWithTag(arg1, arg2) {
      const get_handlerTag = arg2.handlerTag;
      return get_handlerTag === arg1;
    }, env);
  }

  // F23248 · isNativeAnimatedEvent
  function make23248(env) {
    return H.capture(function isNativeAnimatedEvent(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = !r3;
      r0 = !r0;
      if (r0) {
        r2 = "_argMapping";
        r0 = r2 in r3;
      }
      return r0;
    }, env);
  }

  // F23249 · getChangeEventCalculator
  function make23249(env) {
    return H.capture(function getChangeEventCalculator(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      r4 = env;
      r4 = r4[0];
      r5 = [];
      r5[0] = r4;
      r4 = arg1;
      r5[1] = r4;
      r4 = r5;
      r6 = H.begin(r4);
      r5 = r4;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36713(r4);
      r6 = [];
      r6[0] = r7;
      r4.__closure = r6;
      r0 = 2411660050288.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F23250 · isTouchEvent
  function make23250(env) {
    return H.capture(function isTouchEvent(arg1) {
      return "allTouches" in arg1;
    }, env);
  }

  // F23251 · isStateChangeEvent
  function make23251(env) {
    return H.capture(function isStateChangeEvent(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = "oldState";
      r0 = r3 in r2;
      if (r0) {
        r2 = r2.oldState;
        r1 = void 0;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F36713 · pnpm_eventUtilsTs6
  function make36713(env) {
    return H.capture(function pnpm_eventUtilsTs6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r4 = r1.handlerData;
      r0 = void 0;
      if (!(r4 === r0)) {
        r2 = arg2;
        r3 = null;
        if (r2) {
          r3 = r2.handlerData;
        }
        r2 = env;
        r2 = r2[0];
        r3 = Reflect.apply(r2, r0, [r4, r3]);
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r6 = r2;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r1.handlerData = r2;
        return r1;
      }
      return r1;
    }, env);
  }

  return make1669(void 0);
};
