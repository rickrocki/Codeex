// Metro 1689 · handleUpdateEvent
module.exports = function(H) {
  // F1690
  function make1690(env) {
    return H.capture(function module1689(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r9 = metroRequire;
      r5 = exports;
      r8 = dependencies;
      r4 = globalThis;
      r10 = H.globalValue("Object");
      r7 = r10.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r10, [r5, r6, r4]);
      r2 = void 0;
      r5.eventHandler = r2;
      r5.handleTouchEvent = r2;
      r5.handleUpdateEvent = r2;
      r4 = [];
      r6 = {code: "(function handleStateChangeEvent_Pnpm_eventHandlerTs1(eventWithData,callbacks,context,fillInDefaultValues){let[flattenAndFilterEvent,State,runCallback,CallbackType]=this.__closure;const{oldState:oldState,state:state}=eventWithData;const event=flattenAndFilterEvent(eventWithData);if(oldState===State.UNDETERMINED&&state===State.BEGAN){runCallback(CallbackType.BEGAN,callbacks,event);}else if((oldState===State.BEGAN||oldState===State.UNDETERMINED)&&state===State.ACTIVE){fillInDefaultValues===null||fillInDefaultValues===void 0||fillInDefaultValues(event);runCallback(CallbackType.START,callbacks,event);}else if(oldState!==state&&(state===State.END||state===State.FAILED||state===State.CANCELLED)){const canceled=state===State.FAILED||state===State.CANCELLED;const endEvent={...event,canceled:canceled};if(oldState===State.ACTIVE){fillInDefaultValues===null||fillInDefaultValues===void 0||fillInDefaultValues(endEvent);runCallback(CallbackType.END,callbacks,endEvent);}runCallback(CallbackType.FINALIZE,callbacks,endEvent);if(context){context.lastUpdateEvent=undefined;}}})"};
      r4[0] = r6;
      r6 = r8[0];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.flattenAndFilterEvent;
      r4[1] = r6;
      r6 = r8[1];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.State;
      r4[2] = r6;
      r6 = r8[0];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.runCallback;
      r4[3] = r6;
      r6 = r8[2];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.CallbackType;
      r4[4] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r14 = r4;
      r10 = H.begin(r14);
      r4 = r14;
      step = H.next(r10); if (step) { r7 = step.value; } else { r10 = r7 = void 0; };
      r4 = r10;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r13 = void 0;
      if (!(r1)) {
        r7 = r14;
        step = H.next(r10); if (step) { r7 = step.value; } else { r10 = r7 = void 0; };
        r11 = r10;
        r3 = r11 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r6[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r14;
        step = H.next(r10); if (step) { r7 = step.value; } else { r10 = r7 = void 0; };
        r11 = r10;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r6[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r14;
        step = H.next(r10); if (step) { r7 = step.value; } else { r10 = r7 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r6[2] = r11;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r14;
          r1 = r3;
        }
      }
      r6[3] = r7;
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = make23292(r6);
      r6 = [];
      r6[0] = r13;
      r6[1] = r12;
      r6[2] = r11;
      r6[3] = r7;
      r10.__closure = r6;
      r0 = 9978570480356.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r6 = [];
      r4 = {code: "(function handleUpdateEvent_Pnpm_eventHandlerTs2(eventWithData,handlers,changeEventCalculator,context){let[flattenAndFilterEvent,runCallback,CallbackType]=this.__closure;const eventWithChanges=changeEventCalculator?changeEventCalculator(eventWithData,context?context.lastUpdateEvent:undefined):eventWithData;const event=flattenAndFilterEvent(eventWithChanges);runCallback(CallbackType.UPDATE,handlers,event);if(context){context.lastUpdateEvent=eventWithData;}})"};
      r6[0] = r4;
      r4 = r8[0];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.flattenAndFilterEvent;
      r6[1] = r4;
      r4 = r8[0];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.runCallback;
      r6[2] = r4;
      r4 = r8[2];
      r4 = Reflect.apply(r9, r2, [r4]);
      r4 = r4.CallbackType;
      r6[3] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r14 = r6;
      r7 = H.begin(r14);
      r6 = r14;
      step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r11;
      }
      r13 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r14;
          r1 = r3;
        }
      }
      r4[2] = r11;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make23293(r4);
      r7 = [];
      r7[0] = r13;
      r7[1] = r12;
      r7[2] = r11;
      r4.__closure = r7;
      r0 = 8347724557322.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.handleUpdateEvent = r4;
      r6 = [];
      r7 = {code: "(function handleTouchEvent_Pnpm_eventHandlerTs3(event,handlers){let[TouchEventType,runCallback,touchEventTypeToCallbackType]=this.__closure;if(event.eventType!==TouchEventType.UNDETERMINED){runCallback(touchEventTypeToCallbackType(event.eventType),handlers,event);}})"};
      r6[0] = r7;
      r7 = r8[3];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.TouchEventType;
      r6[1] = r7;
      r7 = r8[0];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.runCallback;
      r6[2] = r7;
      r7 = r8[0];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.touchEventTypeToCallbackType;
      r6[3] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r15 = r6;
      r11 = H.begin(r15);
      r6 = r15;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r7[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r7[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r15;
          r1 = r3;
        }
      }
      r7[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r7 = make23294(r7);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r7.__closure = r11;
      r0 = 5177559056645.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r5.handleTouchEvent = r7;
      r6 = [];
      r11 = {code: "(function eventHandler_Pnpm_eventHandlerTs4(handlerTag,sourceEvent,handlers,changeEventCalculator,jsContext,dispatchesAnimatedEvents,fillInDefaultValues){let[maybeExtractNativeEvent,isEventForHandlerWithTag,isStateChangeEvent,handleStateChangeEvent,isTouchEvent,handleTouchEvent,handleUpdateEvent]=this.__closure;const eventWithData=maybeExtractNativeEvent(sourceEvent);if(!isEventForHandlerWithTag(handlerTag,eventWithData)){return;}if(isStateChangeEvent(eventWithData)){handleStateChangeEvent(eventWithData,handlers,jsContext,fillInDefaultValues);return;}if(isTouchEvent(eventWithData)){handleTouchEvent(eventWithData,handlers);return;}if(eventWithData.handlerData===undefined){return;}if(!dispatchesAnimatedEvents){handleUpdateEvent(eventWithData,handlers,changeEventCalculator,jsContext);}})"};
      r6[0] = r11;
      r11 = r8[0];
      r11 = Reflect.apply(r9, r2, [r11]);
      r11 = r11.maybeExtractNativeEvent;
      r6[1] = r11;
      r11 = r8[0];
      r11 = Reflect.apply(r9, r2, [r11]);
      r11 = r11.isEventForHandlerWithTag;
      r6[2] = r11;
      r11 = r8[4];
      r11 = Reflect.apply(r9, r2, [r11]);
      r11 = r11.isStateChangeEvent;
      r6[3] = r11;
      r6[4] = r10;
      r8 = r8[4];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.isTouchEvent;
      r6[5] = r8;
      r6[6] = r7;
      r6[7] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r15 = r6;
      r7 = H.begin(r15);
      r6 = r15;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r14 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r15;
          r1 = r3;
        }
      }
      r4[6] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make23295(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 15212308347969.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.eventHandler = r4;
      return r2;
    }, env);
  }

  // F23292 · handleStateChangeEvent
  function make23292(env) {
    return H.capture(function handleStateChangeEvent(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r6 = arg2;
            r8 = r5.oldState;
            r10 = r5.state;
            r4 = r3[0];
            r1 = void 0;
            r5 = Reflect.apply(r4, r1, [r5]);
            r7 = r3[1];
            r4 = r7.UNDETERMINED;
            if (!(r8 === r4)) { block = 58; continue; }
            r4 = r7.BEGAN;
            if (r10 === r4) { block = 286; continue; }
          case 58:
            r4 = arg4;
            r9 = r7.BEGAN;
            if (r8 === r9) { block = 81; continue; }
            r9 = r7.UNDETERMINED;
            if (!(r8 === r9)) { block = 94; continue; }
          case 81:
            r9 = r7.ACTIVE;
            if (r10 === r9) { block = 252; continue; }
          case 94:
            if (r8 === r10) { block = 307; continue; }
            r9 = r7.END;
            if (r10 === r9) { block = 134; continue; }
            r9 = r7.FAILED;
            if (r10 === r9) { block = 134; continue; }
            r9 = r7.CANCELLED;
            if (!(r10 === r9)) { block = 307; continue; }
          case 134:
            r9 = r7.FAILED;
            r0 = r10 === r9;
            if (r0) { block = 157; continue; }
            r9 = r7.CANCELLED;
            r0 = r10 === r9;
          case 157:
            r10 = {};
            r13 = r10;
            r12 = r5;
            r9 = H.spread(r13, r12);
            H.own(r10, "canceled", r0);
            r7 = r7.ACTIVE;
            if (!(r8 === r7)) { block = 217; continue; }
            r0 = null;
            if (r4 == r0) { block = 196; continue; }
            r7 = Reflect.apply(r4, r1, [r10]);
          case 196:
            r8 = r3[2];
            r7 = r3[3];
            r7 = r7.END;
            r7 = Reflect.apply(r8, r1, [r7, r6, r10]);
          case 217:
            r7 = arg3;
            r9 = r3[2];
            r8 = r3[3];
            r8 = r8.FINALIZE;
            r8 = Reflect.apply(r9, r1, [r8, r6, r10]);
            if (!r7) { block = 307; continue; }
            r7.lastUpdateEvent = r1;
            block = 307; continue;
          case 252:
            r0 = null;
            if (r4 == r0) { block = 263; continue; }
            r4 = Reflect.apply(r4, r1, [r5]);
          case 263:
            r7 = r3[2];
            r4 = r3[3];
            r4 = r4.START;
            r4 = Reflect.apply(r7, r1, [r4, r6, r5]);
            block = 307; continue;
          case 286:
            r4 = r3[2];
            r3 = r3[3];
            r3 = r3.BEGAN;
            r3 = Reflect.apply(r4, r1, [r3, r6, r5]);
          case 307:
            return r1;
        }
      }
    }, env);
  }

  // F23293 · handleUpdateEvent
  function make23293(env) {
    return H.capture(function handleUpdateEvent(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r4 = arg3;
      r1 = arg4;
      r5 = r2;
      if (r4) {
        r0 = void 0;
        r3 = void 0;
        if (r1) {
          r3 = r1.lastUpdateEvent;
        }
        r5 = Reflect.apply(r4, r0, [r2, r3]);
      }
      r3 = env;
      r6 = arg2;
      r4 = r3[0];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r4 = r3[1];
      r3 = r3[2];
      r3 = r3.UPDATE;
      r3 = Reflect.apply(r4, r0, [r3, r6, r5]);
      if (r1) {
        r1.lastUpdateEvent = r2;
      }
      return r0;
    }, env);
  }

  // F23294 · handleTouchEvent
  function make23294(env) {
    return H.capture(function handleTouchEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      r3 = r4.eventType;
      r2 = r1[0];
      r2 = r2.UNDETERMINED;
      if (!(r3 === r2)) {
        r3 = arg2;
        r2 = r1[1];
        r5 = r1[2];
        r1 = r4.eventType;
        r0 = void 0;
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = Reflect.apply(r2, r0, [r1, r3, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23295 · eventHandler
  function make23295(env) {
    return H.capture(function eventHandler(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r3 = r1[0];
      r0 = void 0;
      r2 = arg2;
      r5 = Reflect.apply(r3, r0, [r2]);
      r3 = r1[1];
      r2 = arg1;
      r2 = Reflect.apply(r3, r0, [r2, r5]);
      if (!(r2)) {
        return r0;
      }
      r4 = arg3;
      r3 = arg5;
      r2 = r1[2];
      r2 = Reflect.apply(r2, r0, [r5]);
      if (!(r2)) {
        r2 = r1[4];
        r2 = Reflect.apply(r2, r0, [r5]);
        if (!(r2)) {
          r2 = r5.handlerData;
          if (!(r2 === r0)) {
            r2 = arg6;
            if (!(r2)) {
              r8 = arg4;
              r2 = r1[6];
              r11 = void 0;
              r10 = r5;
              r9 = r4;
              r7 = r3;
              r2 = Reflect.apply(r2, r11, [r10, r9, r8, r7]);
            }
            return r0;
          }
          return r0;
        }
        r2 = r1[5];
        r2 = Reflect.apply(r2, r0, [r5, r4]);
        return r0;
      }
      r7 = arg7;
      r1 = r1[3];
      r11 = void 0;
      r10 = r5;
      r9 = r4;
      r8 = r3;
      r1 = Reflect.apply(r1, r11, [r10, r9, r8, r7]);
      return r0;
    }, env);
  }

  return make1690(void 0);
};
