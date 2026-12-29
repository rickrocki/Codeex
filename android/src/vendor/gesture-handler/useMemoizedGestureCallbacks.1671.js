// Metro 1671 · useMemoizedGestureCallbacks
module.exports = function(H) {
  // F1672
  function make1672(env) {
    return H.capture(function module1671(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r7 = H.scope(env);
      r8 = metroRequire;
      r5 = exports;
      r6 = dependencies;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r10, r11, [r5, r9, r4]);
      r2 = void 0;
      r5.runCallback = r2;
      r5.touchEventTypeToCallbackType = r2;
      r4 = make11722(r7);
      r5.useMemoizedGestureCallbacks = r4;
      r4 = r6[0];
      r4 = Reflect.apply(r8, r2, [r4]);
      r7[0] = r4;
      r7 = [];
      r4 = {code: "(function getHandler_Pnpm_eventHandlersUtilsTs1(type,callbacks){let[CallbackType]=this.__closure;switch(type){case CallbackType.BEGAN:return callbacks.onBegin;case CallbackType.START:return callbacks.onActivate;case CallbackType.UPDATE:return callbacks.onUpdate;case CallbackType.END:return callbacks.onDeactivate;case CallbackType.FINALIZE:return callbacks.onFinalize;case CallbackType.TOUCHES_DOWN:return callbacks.onTouchesDown;case CallbackType.TOUCHES_MOVE:return callbacks.onTouchesMove;case CallbackType.TOUCHES_UP:return callbacks.onTouchesUp;case CallbackType.TOUCHES_CANCEL:return callbacks.onTouchesCancel;}})"};
      r7[0] = r4;
      r4 = r6[1];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.CallbackType;
      r7[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r11 = r7;
      r9 = H.begin(r11);
      r7 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r7 = r9;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r10;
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
      r4[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make23257(r4);
      r9 = [];
      r9[0] = r10;
      r4.__closure = r9;
      r0 = 13046541192109.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r7 = [];
      r9 = {code: "(function touchEventTypeToCallbackType_Pnpm_eventHandlersUtilsTs2(eventType){let[TouchEventType,CallbackType]=this.__closure;switch(eventType){case TouchEventType.TOUCHES_DOWN:return CallbackType.TOUCHES_DOWN;case TouchEventType.TOUCHES_MOVE:return CallbackType.TOUCHES_MOVE;case TouchEventType.TOUCHES_UP:return CallbackType.TOUCHES_UP;case TouchEventType.TOUCHES_CANCEL:return CallbackType.TOUCHES_CANCEL;}return CallbackType.UNDEFINED;})"};
      r7[0] = r9;
      r9 = r6[2];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.TouchEventType;
      r7[1] = r9;
      r6 = r6[1];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.CallbackType;
      r7[2] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r6[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r6[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r6 = make23258(r6);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r6.__closure = r8;
      r0 = 6698033145431.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.touchEventTypeToCallbackType = r6;
      r6 = [];
      r7 = {code: "(function runCallback_Pnpm_eventHandlersUtilsTs3(type,callbacks,event){let[getHandler]=this.__closure;const handler=getHandler(type,callbacks);if(!handler){return;}handler(event);})"};
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make23259(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 179583064692.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.runCallback = r4;
      return r2;
    }, env);
  }

  // F11722 · useMemoizedGestureCallbacks
  function make11722(env) {
    return H.capture(function useMemoizedGestureCallbacks(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const get_useMemo = value.useMemo;
      const get_onActivate = arg1.onActivate;
      const value2 = [];
      value2[0] = get_onActivate;
      const get_onBegin = arg1.onBegin;
      value2[1] = get_onBegin;
      const get_onDeactivate = arg1.onDeactivate;
      value2[2] = get_onDeactivate;
      const get_onFinalize = arg1.onFinalize;
      value2[3] = get_onFinalize;
      const get_onTouchesCancel = arg1.onTouchesCancel;
      value2[4] = get_onTouchesCancel;
      const get_onTouchesDown = arg1.onTouchesDown;
      value2[5] = get_onTouchesDown;
      const get_onTouchesMove = arg1.onTouchesMove;
      value2[6] = get_onTouchesMove;
      const get_onTouchesUp = arg1.onTouchesUp;
      value2[7] = get_onTouchesUp;
      const get_onUpdate = arg1.onUpdate;
      value2[8] = get_onUpdate;
      const value3 = make23256(scope);
      return get_useMemo(value3, value2);
    }, env);
  }

  // F23256
  function make23256(env) {
    return H.capture(function fn23256() {
      var r0, r1, r2;
      r0 = {};
      r1 = env;
      r1 = r1[0];
      r2 = r1.onBegin;
      if (r2) {
        r2 = r1.onBegin;
        r0.onBegin = r2;
      }
      r2 = r1.onActivate;
      if (r2) {
        r2 = r1.onActivate;
        r0.onActivate = r2;
      }
      r2 = r1.onDeactivate;
      if (r2) {
        r2 = r1.onDeactivate;
        r0.onDeactivate = r2;
      }
      r2 = r1.onFinalize;
      if (r2) {
        r2 = r1.onFinalize;
        r0.onFinalize = r2;
      }
      r2 = r1.onUpdate;
      if (r2) {
        r2 = r1.onUpdate;
        r0.onUpdate = r2;
      }
      r2 = r1.onTouchesDown;
      if (r2) {
        r2 = r1.onTouchesDown;
        r0.onTouchesDown = r2;
      }
      r2 = r1.onTouchesMove;
      if (r2) {
        r2 = r1.onTouchesMove;
        r0.onTouchesMove = r2;
      }
      r2 = r1.onTouchesUp;
      if (r2) {
        r2 = r1.onTouchesUp;
        r0.onTouchesUp = r2;
      }
      r2 = r1.onTouchesCancel;
      if (r2) {
        r1 = r1.onTouchesCancel;
        r0.onTouchesCancel = r1;
      }
      return r0;
    }, env);
  }

  // F23257 · getHandler
  function make23257(env) {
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
                      r2 = r1.onTouchesCancel;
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
            r2 = r1.onDeactivate;
            return r2;
          }
          r2 = r1.onUpdate;
          return r2;
        }
        r2 = r1.onActivate;
        return r2;
      }
      r1 = r1.onBegin;
      return r1;
    }, env);
  }

  // F23258 · touchEventTypeToCallbackType
  function make23258(env) {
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

  // F23259 · runCallback
  function make23259(env) {
    return H.capture(function runCallback(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r0 = void 0;
      r2 = arg2;
      r1 = arg1;
      r2 = Reflect.apply(r3, r0, [r1, r2]);
      if (!(r2)) {
        return r0;
      }
      r1 = arg3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make1672(void 0);
};
