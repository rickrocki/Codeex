// Metro 1622 · useAnimatedGesture
module.exports = function(H) {
  // F1623
  function make1623(env) {
    return H.capture(function module1622(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r8 = exports;
      r4 = dependencies;
      r5[1] = r4;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r8, r9, r6]);
      r6 = make11568(r5);
      r8.useAnimatedGesture = r6;
      r6 = [];
      r8 = {code: "(function getHandler_Pnpm_useAnimatedGestureTs1(type,gesture){let[CallbackType]=this.__closure;switch(type){case CallbackType.BEGAN:return gesture.onBegin;case CallbackType.START:return gesture.onStart;case CallbackType.UPDATE:return gesture.onUpdate;case CallbackType.CHANGE:return gesture.onChange;case CallbackType.END:return gesture.onEnd;case CallbackType.FINALIZE:return gesture.onFinalize;case CallbackType.TOUCHES_DOWN:return gesture.onTouchesDown;case CallbackType.TOUCHES_MOVE:return gesture.onTouchesMove;case CallbackType.TOUCHES_UP:return gesture.onTouchesUp;case CallbackType.TOUCHES_CANCEL:return gesture.onTouchesCancelled;}})"};
      r6[0] = r8;
      r8 = r4[0];
      r2 = void 0;
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.CallbackType;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r11 = r6;
      r9 = H.begin(r11);
      r6 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r11;
          r1 = r3;
        }
      }
      r8[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r8 = make23184(r8);
      r9 = [];
      r9[0] = r10;
      r8.__closure = r9;
      r0 = 13207499817485.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r9 = [];
      r6 = {code: "(function touchEventTypeToCallbackType_Pnpm_useAnimatedGestureTs2(eventType){let[TouchEventType,CallbackType]=this.__closure;switch(eventType){case TouchEventType.TOUCHES_DOWN:return CallbackType.TOUCHES_DOWN;case TouchEventType.TOUCHES_MOVE:return CallbackType.TOUCHES_MOVE;case TouchEventType.TOUCHES_UP:return CallbackType.TOUCHES_UP;case TouchEventType.TOUCHES_CANCEL:return CallbackType.TOUCHES_CANCEL;}return CallbackType.UNDEFINED;})"};
      r9[0] = r6;
      r6 = r4[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.TouchEventType;
      r9[1] = r6;
      r6 = r4[0];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.CallbackType;
      r9[2] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r13 = r9;
      r10 = H.begin(r13);
      r9 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r13;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r6[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r13;
          r1 = r3;
        }
      }
      r6[1] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r6 = make23185(r6);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r6.__closure = r10;
      r0 = 16387699537692.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r5[2] = r6;
      r6 = [];
      r9 = {code: "(function runWorklet_Pnpm_useAnimatedGestureTs3(type,gesture,event,...args){let[getHandler,tagMessage]=this.__closure;const handler=getHandler(type,gesture);if(gesture.isWorklet[type]){handler===null||handler===void 0||handler(event,...args);}else if(handler){console.warn(tagMessage('Animated gesture callback must be a worklet'));}})"};
      r6[0] = r9;
      r6[1] = r8;
      r4 = r4[2];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.tagMessage;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r9 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make23186(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 10750272614259.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[3] = r4;
      r7 = [];
      r4 = {code: "(function isStateChangeEvent_Pnpm_useAnimatedGestureTs4(event){return event.oldState!=null;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make23187(r2);
      r0 = 5877109924999.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[4] = r4;
      r7 = [];
      r4 = {code: "(function isTouchEvent_Pnpm_useAnimatedGestureTs5(event){return event.eventType!=null;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make23188(r2);
      r0 = 12487944287542.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[5] = r4;
      r4 = {code: "(function pnpm_useAnimatedGestureTs6(event){let[sharedHandlersCallbacks,isStateChangeEvent,State,runWorklet,CallbackType,lastUpdateEvent,isTouchEvent,stateControllers,GestureStateManager,TouchEventType,touchEventTypeToCallbackType]=this.__closure;const currentCallback=sharedHandlersCallbacks.value;if(!currentCallback){return;}for(let i=0;i<currentCallback.length;i++){const gesture=currentCallback[i];if(event.handlerTag!==gesture.handlerTag){continue;}if(isStateChangeEvent(event)){if(event.oldState===State.UNDETERMINED&&event.state===State.BEGAN){runWorklet(CallbackType.BEGAN,gesture,event);}else if((event.oldState===State.BEGAN||event.oldState===State.UNDETERMINED)&&event.state===State.ACTIVE){runWorklet(CallbackType.START,gesture,event);lastUpdateEvent.value[gesture.handlerTag]=undefined;}else if(event.oldState!==event.state&&event.state===State.END){if(event.oldState===State.ACTIVE){runWorklet(CallbackType.END,gesture,event,true);}runWorklet(CallbackType.FINALIZE,gesture,event,true);}else if((event.state===State.FAILED||event.state===State.CANCELLED)&&event.state!==event.oldState){if(event.oldState===State.ACTIVE){runWorklet(CallbackType.END,gesture,event,false);}runWorklet(CallbackType.FINALIZE,gesture,event,false);}}else if(isTouchEvent(event)){if(!stateControllers[i]||stateControllers[i].handlerTag!==event.handlerTag){stateControllers[i]=GestureStateManager.create(event.handlerTag);}if(event.eventType!==TouchEventType.UNDETERMINED){runWorklet(touchEventTypeToCallbackType(event.eventType),gesture,event,stateControllers[i]);}}else{runWorklet(CallbackType.UPDATE,gesture,event);if(gesture.onChange&&gesture.changeEventCalculator){var _gesture$changeEventC;runWorklet(CallbackType.CHANGE,gesture,(_gesture$changeEventC=gesture.changeEventCalculator)===null||_gesture$changeEventC===void 0?void 0:_gesture$changeEventC.call(gesture,event,lastUpdateEvent.value[gesture.handlerTag]));lastUpdateEvent.value[gesture.handlerTag]=event;}}}})"};
      r5[6] = r4;
      return r2;
    }, env);
  }

  // F11568 · useAnimatedGesture
  function make11568(env) {
    return H.capture(function useAnimatedGesture(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r4 = env;
      r7 = r4[0];
      r6 = r4[1];
      r5 = r6[3];
      r2 = void 0;
      r5 = Reflect.apply(r7, r2, [r5]);
      r5 = r5.Reanimated;
      if (!(r5)) {
        return r2;
      }
      r5 = r6[3];
      r5 = Reflect.apply(r7, r2, [r5]);
      r8 = r5.Reanimated;
      r5 = r8.useSharedValue;
      r1 = null;
      r5 = Reflect.apply(r5, r8, [r1]);
      r8 = r6[3];
      r8 = Reflect.apply(r7, r2, [r8]);
      r10 = r8.Reanimated;
      r9 = r10.useSharedValue;
      r8 = [];
      r9 = Reflect.apply(r9, r10, [r8]);
      r10 = r4[6];
      r8 = [];
      r8[0] = r10;
      r8[1] = r5;
      r10 = r4[4];
      r8[2] = r10;
      r10 = r6[4];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.State;
      r8[3] = r10;
      r10 = r4[3];
      r8[4] = r10;
      r10 = r6[0];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.CallbackType;
      r8[5] = r10;
      r8[6] = r9;
      r9 = r4[5];
      r8[7] = r9;
      r9 = [];
      r8[8] = r9;
      r9 = r6[5];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.GestureStateManager;
      r8[9] = r9;
      r9 = r6[1];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.TouchEventType;
      r8[10] = r9;
      r4 = r4[2];
      r8[11] = r4;
      r9 = H.scope(null);
      r9[0] = r2;
      r9[1] = r2;
      r9[2] = r2;
      r9[3] = r2;
      r9[4] = r2;
      r9[5] = r2;
      r9[6] = r2;
      r9[7] = r2;
      r9[8] = r2;
      r9[9] = r2;
      r9[10] = r2;
      r10 = r8;
      r4 = H.begin(r10);
      r8 = r10;
      step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
      r8 = r4;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r11;
      }
      r22 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r11;
          r1 = r3;
        }
      }
      r9[0] = r22;
      r21 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r11;
          r1 = r3;
        }
      }
      r9[1] = r21;
      r20 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r11;
          r1 = r3;
        }
      }
      r9[2] = r20;
      r19 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r11;
          r1 = r3;
        }
      }
      r9[3] = r19;
      r18 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r11;
          r1 = r3;
        }
      }
      r9[4] = r18;
      r17 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r11;
          r1 = r3;
        }
      }
      r9[5] = r17;
      r16 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r11;
          r1 = r3;
        }
      }
      r9[6] = r16;
      r15 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r11;
          r1 = r3;
        }
      }
      r9[7] = r15;
      r14 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r9[8] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r9[9] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
        r11 = r4;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r9[10] = r12;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = arg1;
      r10 = arg2;
      r9 = make32022(r9);
      r11 = [];
      r11[0] = r22;
      r11[1] = r21;
      r11[2] = r20;
      r11[3] = r19;
      r11[4] = r18;
      r11[5] = r17;
      r11[6] = r16;
      r11[7] = r15;
      r11[8] = r14;
      r11[9] = r13;
      r11[10] = r12;
      r9.__closure = r11;
      r0 = 2837684349286.0;
      r9.__workletHash = r0;
      r9.__initData = r8;
      r6 = r6[3];
      r6 = Reflect.apply(r7, r2, [r6]);
      r8 = r6.Reanimated;
      r7 = r8.useEvent;
      r6 = ["onGestureHandlerStateChange", "onGestureHandlerEvent"];
      r6 = Reflect.apply(r7, r8, [r9, r6, r10]);
      r4.animatedEventHandler = r6;
      r4.animatedHandlers = r5;
      return r2;
    }, env);
  }

  // F23184 · getHandler
  function make23184(env) {
    return H.capture(function getHandler(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r1 = arg2;
      r2 = env;
      r2 = r2[0];
      r4 = r2.BEGAN;
      if (!(r4 === r3)) {
        r4 = r2.START;
        if (!(r4 === r3)) {
          r4 = r2.UPDATE;
          if (!(r4 === r3)) {
            r4 = r2.CHANGE;
            if (!(r4 === r3)) {
              r4 = r2.END;
              if (!(r4 === r3)) {
                r4 = r2.FINALIZE;
                if (!(r4 === r3)) {
                  r4 = r2.TOUCHES_DOWN;
                  if (!(r4 === r3)) {
                    r4 = r2.TOUCHES_MOVE;
                    if (!(r4 === r3)) {
                      r4 = r2.TOUCHES_UP;
                      if (!(r4 === r3)) {
                        r2 = r2.TOUCHES_CANCEL;
                        if (!(r2 === r3)) {
                          r0 = void 0;
                          return r0;
                        }
                        r2 = r1.onTouchesCancelled;
                        return r2;
                      }
                      r2 = r1.onTouchesUp;
                      return r2;
                    }
                    r2 = r1.onTouchesMove;
                    return r2;
                  }
                  r2 = r1.onTouchesDown;
                  return r2;
                }
                r2 = r1.onFinalize;
                return r2;
              }
              r2 = r1.onEnd;
              return r2;
            }
            r2 = r1.onChange;
            return r2;
          }
          r2 = r1.onUpdate;
          return r2;
        }
        r2 = r1.onStart;
        return r2;
      }
      r1 = r1.onBegin;
      return r1;
    }, env);
  }

  // F23185 · touchEventTypeToCallbackType
  function make23185(env) {
    return H.capture(function touchEventTypeToCallbackType(arg1) {
      var r0, r1, r2, r3;
      r0 = env;
      r2 = arg1;
      r1 = r0[0];
      r3 = r1.TOUCHES_DOWN;
      if (!(r3 === r2)) {
        r3 = r1.TOUCHES_MOVE;
        if (!(r3 === r2)) {
          r3 = r1.TOUCHES_UP;
          if (!(r3 === r2)) {
            r1 = r1.TOUCHES_CANCEL;
            if (!(r1 === r2)) {
              r1 = r0[1];
              r1 = r1.UNDEFINED;
              return r1;
            }
            r1 = r0[1];
            r1 = r1.TOUCHES_CANCEL;
            return r1;
          }
          r1 = r0[1];
          r1 = r1.TOUCHES_UP;
          return r1;
        }
        r1 = r0[1];
        r1 = r1.TOUCHES_MOVE;
        return r1;
      }
      r0 = r0[1];
      r0 = r0.TOUCHES_DOWN;
      return r0;
    }, env);
  }

  // F23186 · runWorklet
  function make23186(env) {
    return H.capture(function runWorklet(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r3 = arg2;
      r9 = 3;
      r5 = H.rest(arguments, r9);
      r4 = env;
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r6, r3]);
      r3 = r3.isWorklet;
      r3 = r3[r6];
      if (r3) {
        r2 = null;
        if (!(r4 == r2)) {
          r6 = arg3;
          r3 = [];
          r3[0] = r6;
          r7 = 1;
          r9 = r3;
          r8 = r5;
          r0 = H.append(r9, r8, r7);
          r9 = r4;
          r8 = r3;
          r7 = void 0;
          r3 = Reflect.apply(r9, r7, r8);
        }
      }
      return r1;
    }, env);
  }

  // F23187 · isStateChangeEvent
  function make23187(env) {
    return H.capture(function isStateChangeEvent(arg1) {
      const get_oldState = arg1.oldState;
      return get_oldState != null;
    }, env);
  }

  // F23188 · isTouchEvent
  function make23188(env) {
    return H.capture(function isTouchEvent(arg1) {
      const get_eventType = arg1.eventType;
      return get_eventType != null;
    }, env);
  }

  // F32022 · pnpm_useAnimatedGestureTs6
  function make32022(env) {
    return H.capture(function pnpm_useAnimatedGestureTs6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r10 = arg1;
            r8 = r11[0];
            r9 = r8.value;
            if (r9) { block = 22; continue; }
            r3 = void 0;
            return r3;
          case 22:
            r8 = r9.length;
            r0 = 0;
            r6 = r0 < r8;
            r2 = 1;
            r3 = void 0;
            r7 = null;
            if (!r6) { block = 744; continue; }
          case 46:
            r13 = r9[r0];
            r12 = r10.handlerTag;
            r8 = r13.handlerTag;
            r1 = r0;
            if (!(r12 === r8)) { block = 728; continue; }
            r8 = r11[1];
            r8 = Reflect.apply(r8, r3, [r10]);
            if (r8) { block = 342; continue; }
            r8 = r11[6];
            r8 = Reflect.apply(r8, r3, [r10]);
            if (r8) { block = 224; continue; }
            r14 = r11[3];
            r8 = r11[4];
            r12 = r8.UPDATE;
            r12 = Reflect.apply(r14, r3, [r12, r13, r10]);
            r12 = r13.onChange;
            if (!r12) { block = 728; continue; }
            r12 = r13.changeEventCalculator;
            if (!r12) { block = 728; continue; }
            r12 = r8.CHANGE;
            r16 = r13.changeEventCalculator;
            r6 = r16 == r7;
            r8 = void 0;
            if (r6) { block = 193; continue; }
            r15 = r11[5];
            r17 = r15.value;
            r15 = r13.handlerTag;
            r15 = r17[r15];
            r8 = Reflect.apply(r16, r13, [r10, r15]);
          case 193:
            r8 = Reflect.apply(r14, r3, [r12, r13, r8]);
            r8 = r11[5];
            r12 = r8.value;
            r8 = r13.handlerTag;
            r12[r8] = r10;
            block = 728; continue;
          case 224:
            r8 = r11[7];
            r12 = r8[r1];
            if (!r12) { block = 255; continue; }
            r12 = r8[r1];
            r14 = r12.handlerTag;
            r12 = r10.handlerTag;
            if (r14 === r12) { block = 279; continue; }
          case 255:
            r15 = r11[8];
            r14 = r15.create;
            r12 = r10.handlerTag;
            r12 = Reflect.apply(r14, r15, [r12]);
            r8[r1] = r12;
          case 279:
            r14 = r10.eventType;
            r12 = r11[9];
            r12 = r12.UNDETERMINED;
            if (r14 === r12) { block = 728; continue; }
            r14 = r11[3];
            r15 = r11[10];
            r12 = r10.eventType;
            r21 = Reflect.apply(r15, r3, [r12]);
            r18 = r8[r1];
            r22 = void 0;
            r20 = r13;
            r19 = r10;
            r8 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
            block = 728; continue;
          case 342:
            r14 = r10.oldState;
            r8 = r11[2];
            r12 = r8.UNDETERMINED;
            if (!(r14 === r12)) { block = 380; continue; }
            r14 = r10.state;
            r12 = r8.BEGAN;
            if (r14 === r12) { block = 707; continue; }
          case 380:
            r14 = r10.oldState;
            r12 = r8.BEGAN;
            if (r14 === r12) { block = 412; continue; }
            r14 = r10.oldState;
            r12 = r8.UNDETERMINED;
            if (!(r14 === r12)) { block = 430; continue; }
          case 412:
            r14 = r10.state;
            r12 = r8.ACTIVE;
            if (r14 === r12) { block = 665; continue; }
          case 430:
            r14 = r10.oldState;
            r12 = r10.state;
            if (r14 === r12) { block = 463; continue; }
            r14 = r10.state;
            r12 = r8.END;
            if (r14 === r12) { block = 591; continue; }
          case 463:
            r14 = r10.state;
            r12 = r8.FAILED;
            if (r14 === r12) { block = 496; continue; }
            r14 = r10.state;
            r12 = r8.CANCELLED;
            if (!(r14 === r12)) { block = 728; continue; }
          case 496:
            r14 = r10.state;
            r12 = r10.oldState;
            if (r14 === r12) { block = 728; continue; }
            r14 = r10.oldState;
            r12 = r8.ACTIVE;
            if (!(r14 === r12)) { block = 558; continue; }
            r14 = r11[3];
            r12 = r11[4];
            r21 = r12.END;
            r22 = void 0;
            r20 = r13;
            r19 = r10;
            r18 = false;
            r12 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
          case 558:
            r14 = r11[3];
            r12 = r11[4];
            r21 = r12.FINALIZE;
            r22 = void 0;
            r20 = r13;
            r19 = r10;
            r18 = false;
            r12 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
            block = 728; continue;
          case 591:
            r12 = r10.oldState;
            r8 = r8.ACTIVE;
            if (!(r12 === r8)) { block = 635; continue; }
            r12 = r11[3];
            r8 = r11[4];
            r21 = r8.END;
            r22 = void 0;
            r20 = r13;
            r19 = r10;
            r18 = true;
            r8 = Reflect.apply(r12, r22, [r21, r20, r19, r18]);
          case 635:
            r12 = r11[3];
            r8 = r11[4];
            r21 = r8.FINALIZE;
            r22 = void 0;
            r20 = r13;
            r19 = r10;
            r18 = true;
            r8 = Reflect.apply(r12, r22, [r21, r20, r19, r18]);
            block = 728; continue;
          case 665:
            r12 = r11[3];
            r8 = r11[4];
            r8 = r8.START;
            r8 = Reflect.apply(r12, r3, [r8, r13, r10]);
            r8 = r11[5];
            r12 = r8.value;
            r8 = r13.handlerTag;
            r12[r8] = r3;
            block = 728; continue;
          case 707:
            r12 = r11[3];
            r8 = r11[4];
            r8 = r8.BEGAN;
            r8 = Reflect.apply(r12, r3, [r8, r13, r10]);
          case 728:
            r0 = r1 + r2;
            r8 = r9.length;
            if (r0 < r8) { block = 46; continue; }
          case 744:
            return r3;
        }
      }
    }, env);
  }

  return make1623(void 0);
};
