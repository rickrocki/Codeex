// Metro 81 · EventTarget
module.exports = function(H) {
  // F82
  function make82(env) {
    return H.capture(function module81(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = H.scope(env);
      r2 = global;
      r3[0] = r2;
      r6 = metroRequire;
      r3[1] = r6;
      r7 = exports;
      r4 = dependencies;
      r3[2] = r4;
      r2 = make3814(r3);
      r3[5] = r2;
      r2 = make3815(r3);
      r3[6] = r2;
      r2 = make3816(r3);
      r3[7] = r2;
      r2 = make3817(r3);
      r3[8] = r2;
      r2 = make3818(r3);
      r3[11] = r2;
      r2 = make3819(r3);
      r3[13] = r2;
      r1 = void 0;
      r2 = make3820(r1);
      r3[14] = r2;
      r2 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r10, [r7, r8, r5]);
      r7.default = r1;
      r5 = r4[0];
      r9 = Reflect.apply(r6, r1, [r5]);
      r8 = r9.default;
      r5 = r4[1];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r3[3] = r5;
      r5 = r4[2];
      r9 = Reflect.apply(r6, r1, [r5]);
      r8 = r9.default;
      r5 = r4[3];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = Reflect.apply(r8, r9, [r5]);
      r3[4] = r5;
      r5 = make3821(r1); r8 = r5.prototype;
      r10 = r8;
      r9 = "addEventListener";
      r8 = make3822(r3);
      H.own(r10, r9, r8, false);
      r9 = "removeEventListener";
      r8 = make3823(r3);
      H.own(r10, r9, r8, false);
      r9 = "dispatchEvent";
      r8 = make3824(r3);
      H.own(r10, r9, r8, false);
      r8 = r4[5];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.EVENT_TARGET_GET_DECLARATIVE_LISTENER_KEY;
      r9 = H.keyOf(r8);
      r8 = make3825(r1);
      r14 = r8;
      r13 = r9;
      r12 = 0;
      r11 = H.nameFunction(r14, r13, r12);
      H.own(r10, r9, r8, false);
      r8 = r4[5];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.EVENT_TARGET_GET_THE_PARENT_KEY;
      r9 = H.keyOf(r8);
      r8 = make3826(r1);
      r14 = r8;
      r13 = r9;
      r11 = H.nameFunction(r14, r13, r12);
      H.own(r10, r9, r8, false);
      r8 = r4[5];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.INTERNAL_DISPATCH_METHOD_KEY;
      r9 = H.keyOf(r8);
      r8 = make3827(r3);
      r14 = r8;
      r13 = r9;
      r11 = H.nameFunction(r14, r13, r12);
      H.own(r10, r9, r8, false);
      r7.default = r5;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperties;
      r8 = r5.prototype;
      r7 = {addEventListener: null, removeEventListener: null, dispatchEvent: null};
      r11 = {enumerable: true};
      r7.addEventListener = r11;
      r11 = {enumerable: true};
      r7.removeEventListener = r11;
      r11 = {enumerable: true};
      r7.dispatchEvent = r11;
      r7 = Reflect.apply(r9, r10, [r8, r7]);
      r4 = r4[6];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.setPlatformObject;
      r4 = Reflect.apply(r4, r1, [r5]);
      r5 = H.globalValue("Symbol");
      r4 = "capturingListeners";
      r4 = Reflect.apply(r5, r1, [r4]);
      r3[9] = r4;
      r5 = H.globalValue("Symbol");
      r4 = "bubblingListeners";
      r4 = Reflect.apply(r5, r1, [r4]);
      r3[10] = r4;
      r4 = H.globalValue("Symbol");
      r2 = "Event.dispatch";
      r2 = Reflect.apply(r4, r1, [r2]);
      r3[12] = r2;
      return r1;
    }, env);
  }

  // F3814 · dispatch
  function make3814(env) {
    return H.capture(function dispatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r10 = arg1;
              r5 = arg2;
              r1 = void 0;
              r11 = void 0;
              r2 = r4[13];
              r0 = true;
              r0 = Reflect.apply(r2, r1, [r5, r0]);
              r0 = r4[6];
              r12 = Reflect.apply(r0, r1, [r10, r5]);
              r2 = r4[1];
              r3 = r2;
              r0 = r4[2];
              r7 = r0;
              r6 = r0[4];
              r6 = Reflect.apply(r2, r1, [r6]);
              r6 = r6.setComposedPath;
              r6 = Reflect.apply(r6, r1, [r5, r12]);
              r0 = r0[4];
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = r0.setTarget;
              r0 = Reflect.apply(r0, r1, [r5, r10]);
              r2 = null;
              r6 = arg3;
              r0 = null;
              if (!r6) { block = 111; continue; }
              r0 = {hasError: false, error: void 0};
            case 111:
              handler = -1;
              r6 = r12.length;
              r13 = 1;
              r8 = r6 - r13;
              r6 = 0;
              if (!(r6 <= r8)) { block = 289; continue; }
            case 132:
              handler = -1;
              r15 = r4[1];
              r3 = r15;
              r14 = r4[2];
              r7 = r14;
              r14 = r14[4];
              r14 = Reflect.apply(r15, r1, [r14]);
              r14 = r14.getStopPropagationFlag;
              r15 = Reflect.apply(r14, r1, [r5]);
              r14 = r8;
              if (r15) { block = 289; continue; }
              r17 = r12[r14];
              r16 = r3;
              r15 = r7;
              r15 = r15[4];
              r15 = Reflect.apply(r16, r1, [r15]);
              r16 = r15.setEventPhase;
              if (r17 === r10) { block = 221; continue; }
              r15 = r4[4];
              r9 = r15;
              r15 = r15.default;
              r15 = r15.CAPTURING_PHASE;
              block = 239; continue;
            case 221:
              handler = -1;
              r18 = r4[4];
              r9 = r18;
              r18 = r18.default;
              r15 = r18.AT_TARGET;
            case 239:
              handler = -1;
              r15 = Reflect.apply(r16, r1, [r5, r15]);
              r16 = r4[7];
              r15 = r9;
              r15 = r15.default;
              r20 = r15.CAPTURING_PHASE;
              r23 = void 0;
              r22 = r17;
              r21 = r5;
              r19 = r0;
              r15 = Reflect.apply(r16, r23, [r22, r21, r20, r19]);
              r8 = r14 - r13;
              if (r6 <= r8) { block = 132; continue; }
            case 289:
              handler = -1;
              r6 = r12;
              r8 = H.begin(r6);
            case 295:
              handler = -1;
              r12 = r6;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r13 = r8;
              if (r13 === r1) { block = 507; continue; }
              handler = 500;
              r11 = r12;
              r13 = r4[1];
              r3 = r13;
              r12 = r4[2];
              r7 = r12;
              r12 = r12[4];
              r12 = Reflect.apply(r13, r1, [r12]);
              r12 = r12.getStopPropagationFlag;
              r12 = Reflect.apply(r12, r1, [r5]);
              if (r12) { block = 492; continue; }
              r12 = r5.bubbles;
              if (r12) { block = 382; continue; }
              r12 = r11;
              if (r12 === r10) { block = 382; continue; }
              handler = -1;
              r12 = r8;
              H.close(r12, false);
              block = 507; continue;
            case 382:
              handler = 500;
              r13 = r3;
              r12 = r7;
              r12 = r12[4];
              r12 = Reflect.apply(r13, r1, [r12]);
              r13 = r12.setEventPhase;
              r12 = r11;
              if (r12 === r10) { block = 430; continue; }
              r12 = r4[4];
              r9 = r12;
              r12 = r12.default;
              r12 = r12.BUBBLING_PHASE;
              block = 448; continue;
            case 430:
              handler = 500;
              r14 = r4[4];
              r9 = r14;
              r14 = r14.default;
              r12 = r14.AT_TARGET;
            case 448:
              handler = 500;
              r12 = Reflect.apply(r13, r1, [r5, r12]);
              r14 = r4[7];
              r22 = r11;
              r12 = r9;
              r12 = r12.default;
              r20 = r12.BUBBLING_PHASE;
              r23 = void 0;
              r21 = r5;
              r19 = r0;
              r12 = Reflect.apply(r14, r23, [r22, r21, r20, r19]);
              block = 295; continue;
            case 492:
              handler = -1;
              r6 = r8;
              H.close(r6, false);
              block = 507; continue;
            case 500:
              handler = -1;
              r6 = caught;
              H.close(r8, true);
              throw r6;
            case 507:
              handler = -1;
              r6 = r4[1];
              r3 = r6;
              r3 = r4[2];
              r7 = r3;
              r7 = r3[4];
              r7 = Reflect.apply(r6, r1, [r7]);
              r8 = r7.setEventPhase;
              r7 = r4[4];
              r9 = r7;
              r7 = r7.default;
              r7 = r7.NONE;
              r7 = Reflect.apply(r8, r1, [r5, r7]);
              r7 = r3[4];
              r7 = Reflect.apply(r6, r1, [r7]);
              r7 = r7.setCurrentTarget;
              r7 = Reflect.apply(r7, r1, [r5, r2]);
              r7 = r3[4];
              r7 = Reflect.apply(r6, r1, [r7]);
              r8 = r7.setComposedPath;
              r7 = [];
              r7 = Reflect.apply(r8, r1, [r5, r7]);
              r7 = r4[13];
              r4 = false;
              r7 = Reflect.apply(r7, r1, [r5, r4]);
              r7 = r3[4];
              r7 = Reflect.apply(r6, r1, [r7]);
              r7 = r7.setStopImmediatePropagationFlag;
              r7 = Reflect.apply(r7, r1, [r5, r4]);
              r3 = r3[4];
              r3 = Reflect.apply(r6, r1, [r3]);
              r3 = r3.setStopPropagationFlag;
              r3 = Reflect.apply(r3, r1, [r5, r4]);
              if (r0 == r2) { block = 673; continue; }
              r2 = r0.hasError;
              if (r2) { block = 675; continue; }
            case 673:
              handler = -1;
              return r1;
            case 675:
              handler = -1;
              r0 = r0.error;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F3815 · getEventPath
  function make3815(env) {
    return H.capture(function getEventPath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = arg1;
            r2 = arg2;
            r2 = r2.rnIsDirect;
            if (r2) { block = 77; continue; }
            r2 = [];
            r1 = null;
            r0 = void 0;
            r4 = r3;
            if (r4 == r1) { block = 75; continue; }
          case 33:
            r6 = r2.push;
            r6 = Reflect.apply(r6, r2, [r4]);
            r7 = r5[1];
            r6 = r5[2];
            r6 = r6[5];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.getEventTargetParent;
            r4 = Reflect.apply(r6, r0, [r4]);
            if (!(r4 == r1)) { block = 33; continue; }
          case 75:
            return r2;
          case 77:
            r2 = [];
            r2[0] = r3;
            return r2;
        }
      }
    }, env);
  }

  // F3816 · invoke
  function make3816(env) {
    return H.capture(function invoke(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r7 = arg1;
              r6 = arg2;
              r5 = arg4;
              r0 = r3[4];
              r0 = r0.default;
              r1 = r0.CAPTURING_PHASE;
              r0 = arg3;
              r9 = r0 === r1;
              r2 = r3[1];
              r1 = r3[2];
              r4 = r1[4];
              r0 = void 0;
              r4 = Reflect.apply(r2, r0, [r4]);
              r4 = r4.setCurrentTarget;
              r4 = Reflect.apply(r4, r0, [r6, r7]);
              r8 = r3[3];
              r4 = r8.enableNativeEventTargetEventDispatching;
              r4 = Reflect.apply(r4, r8, []);
              if (r4) { block = 175; continue; }
              r4 = r3[11];
              r11 = Reflect.apply(r4, r0, [r7, r9]);
              r4 = null;
              r8 = r11 == r4;
              r12 = void 0;
              if (r8) { block = 118; continue; }
              r10 = r11.get;
              r8 = r6.type;
              r12 = Reflect.apply(r10, r11, [r8]);
            case 118:
              handler = -1;
              if (r12 == r4) { block = 173; continue; }
              r8 = r3[8];
              r4 = globalThis;
              r11 = H.globalValue("Array");
              r10 = r11.from;
              r4 = r12.values;
              r4 = Reflect.apply(r4, r12, []);
              r15 = Reflect.apply(r10, r11, [r4]);
              r18 = void 0;
              r17 = r7;
              r16 = r6;
              r14 = r9;
              r13 = r5;
              r4 = Reflect.apply(r8, r18, [r17, r16, r15, r14, r13]);
              return r0;
            case 173:
              handler = -1;
              return r0;
            case 175:
              handler = -1;
              r1 = r1[5];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.EVENT_TARGET_GET_DECLARATIVE_LISTENER_KEY;
              r1 = r7[r1];
              r4 = Reflect.apply(r1, r7, [r6, r9]);
              r1 = r3[11];
              r11 = Reflect.apply(r1, r0, [r7, r9]);
              r1 = null;
              r2 = r11 == r1;
              r10 = void 0;
              if (r2) { block = 236; continue; }
              r8 = r11.get;
              r2 = r6.type;
              r10 = Reflect.apply(r8, r11, [r2]);
            case 236:
              handler = -1;
              if (r10 == r1) { block = 347; continue; }
              r8 = [];
              if (r4 == r1) { block = 272; continue; }
              r11 = r8.push;
              r2 = {callback: null, passive: false, once: false, removed: false};
              r2.callback = r4;
              r2 = Reflect.apply(r11, r8, [r2]);
            case 272:
              handler = -1;
              r2 = r10.values;
              r11 = Reflect.apply(r2, r10, []);
              r2 = r11;
              r10 = H.begin(r2);
            case 287:
              handler = -1;
              r11 = r2;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10;
              if (r11 === r0) { block = 320; continue; }
              handler = 313;
              r11 = r8.push;
              r11 = Reflect.apply(r11, r8, [r12]);
              block = 287; continue;
            case 313:
              handler = -1;
              r2 = caught;
              H.close(r10, true);
              throw r2;
            case 320:
              handler = -1;
              r2 = r3[8];
              r18 = void 0;
              r17 = r7;
              r16 = r6;
              r15 = r8;
              r14 = r9;
              r13 = r5;
              r2 = Reflect.apply(r2, r18, [r17, r16, r15, r14, r13]);
              return r0;
            case 347:
              handler = -1;
              if (r4 == r1) { block = 411; continue; }
              r2 = r3[0];
              r1 = r2.event;
              r2.event = r6;
              handler = 391;
              r8 = r4.call;
              if (r8 === Function.prototype.call) { block = 384; continue; }
              r8 = Reflect.apply(r8, r4, [r7, r6]);
              block = 389; continue;
            case 384:
              handler = 391;
              r4 = Reflect.apply(r4, r7, [r6]);
            case 389:
              handler = 391;
              block = 403; continue;
            case 391:
              handler = -1;
              r4 = caught;
              r3 = r3[14];
              r3 = Reflect.apply(r3, r0, [r4, r5]);
            case 403:
              handler = -1;
              r2.event = r1;
              return r0;
            case 411:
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

  // F3817 · invokeListeners
  function make3817(env) {
    return H.capture(function invokeListeners(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r8 = arg1;
              r7 = arg2;
              r6 = arg4;
              r5 = arg5;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r4 = arg3;
              r2 = H.begin(r4);
              r3 = false;
              r1 = true;
            case 33:
              handler = -1;
              r13 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r0) { block = 357; continue; }
              handler = 350;
              r11 = r13;
              r13 = r13.removed;
              if (r13) { block = 345; continue; }
              r13 = r11;
              r13 = r13.once;
              if (!r13) { block = 103; continue; }
              r15 = r8.removeEventListener;
              r14 = r7.type;
              r13 = r11;
              r13 = r13.callback;
              r13 = Reflect.apply(r15, r8, [r14, r13, r6]);
            case 103:
              handler = 350;
              r13 = r11;
              r13 = r13.passive;
              if (!r13) { block = 144; continue; }
              r14 = r12[1];
              r13 = r12[2];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r0, [r13]);
              r13 = r13.setInPassiveListenerFlag;
              r13 = Reflect.apply(r13, r0, [r7, r1]);
            case 144:
              handler = 350;
              r14 = r12[0];
              r10 = r14.event;
              r14.event = r7;
              r13 = r11;
              r9 = r13.callback;
              handler = 239;
              r13 = r9;
              if (typeof r13 === "function") { block = 212; continue; }
              r13 = r9;
              r13 = r13.handleEvent;
              if (!(typeof r13 === "function")) { block = 237; continue; }
              r15 = r9;
              r13 = r15.handleEvent;
              r13 = Reflect.apply(r13, r15, [r7]);
              block = 237; continue;
            case 212:
              handler = 239;
              r13 = r9;
              r15 = r13.call;
              if (r15 === Function.prototype.call) { block = 232; continue; }
              r15 = Reflect.apply(r15, r13, [r8, r7]);
              block = 237; continue;
            case 232:
              handler = 239;
              r13 = Reflect.apply(r13, r8, [r7]);
            case 237:
              handler = 239;
              block = 251; continue;
            case 239:
              handler = 350;
              r15 = caught;
              r13 = r12[14];
              r13 = Reflect.apply(r13, r0, [r15, r5]);
            case 251:
              handler = 350;
              r13 = r11;
              r13 = r13.passive;
              if (!r13) { block = 292; continue; }
              r15 = r12[1];
              r13 = r12[2];
              r13 = r13[4];
              r13 = Reflect.apply(r15, r0, [r13]);
              r13 = r13.setInPassiveListenerFlag;
              r13 = Reflect.apply(r13, r0, [r7, r3]);
            case 292:
              handler = 350;
              r13 = r10;
              r14.event = r13;
              r14 = r12[1];
              r13 = r12[2];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r0, [r13]);
              r13 = r13.getStopImmediatePropagationFlag;
              r13 = Reflect.apply(r13, r0, [r7]);
              if (r13) { block = 337; continue; }
              block = 33; continue;
            case 337:
              handler = -1;
              r13 = r2;
              H.close(r13, false);
              block = 357; continue;
            case 345:
              handler = 350;
              block = 33; continue;
            case 350:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 357:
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

  // F3818 · getListenersForPhase
  function make3818(env) {
    return H.capture(function getListenersForPhase(arg1, arg2) {
      var r0, r1, r2;
      r1 = env;
      r2 = arg1;
      r0 = arg2;
      if (!(r0)) {
        r0 = r1[10];
        r0 = r2[r0];
      } else {
        r1 = r1[9];
        r0 = r2[r1];
      }
      return r0;
    }, env);
  }

  // F3819 · setEventDispatchFlag
  function make3819(env) {
    return H.capture(function setEventDispatchFlag(arg1, arg2) {
      const value = env[12];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3820 · handleListenerError
  function make3820(env) {
    return H.capture(function handleListenerError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = arg2;
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = H.scope(env);
        r4[0] = r3;
        r5 = globalThis;
        r5 = H.globalValue("setTimeout");
        r0 = 0;
        r1 = void 0;
        r4 = make19364(r4);
        r4 = Reflect.apply(r5, r1, [r4, r0]);
        return r1;
      }
      r4 = r2.hasError;
      if (!(r4)) {
        r1 = true;
        r2.hasError = r1;
        r2.error = r3;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F3821 · EventTarget
  function make3821(env) {
    return H.capture(function EventTarget() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F3822 · addEventListener
  function make3822(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = void 0;
            r5 = void 0;
            r4 = H.scope(null);
            r10 = arg2;
            r4[0] = r10;
            r15 = arguments[2];
            if (!(r15 === r1)) { block = 26; continue; }
            r15 = {};
          case 26:
            r4[1] = r1;
            r4[2] = r1;
            r6 = r5;
            r6 = arguments.length;
            r0 = 2;
            if (r6 < r0) { block = 591; continue; }
            r2 = null;
            if (r10 == r2) { block = 589; continue; }
            if (typeof r10 === "function") { block = 75; continue; }
            if (!(typeof r10 === "object")) { block = 531; continue; }
          case 75:
            r7 = arg1;
            r8 = globalThis;
            r6 = H.globalValue("String");
            r14 = Reflect.apply(r6, r1, [r7]);
            if (r15 == r2) { block = 111; continue; }
            if (typeof r15 === "object") { block = 133; continue; }
            if (typeof r15 === "function") { block = 133; continue; }
          case 111:
            r6 = H.globalValue("Boolean");
            r17 = Reflect.apply(r6, r1, [r15]);
            r7 = false;
            r9 = null;
            r11 = false;
            block = 274; continue;
          case 133:
            r12 = H.globalValue("Boolean");
            r6 = r15.capture;
            r6 = Reflect.apply(r12, r1, [r6]);
            r12 = r15.passive;
            r3 = r12 == r2;
            r12 = false;
            if (r3) { block = 182; continue; }
            r16 = H.globalValue("Boolean");
            r13 = r15.passive;
            r12 = Reflect.apply(r16, r1, [r13]);
          case 182:
            r16 = H.globalValue("Boolean");
            r13 = r15.once;
            r13 = Reflect.apply(r16, r1, [r13]);
            r15 = r15.signal;
            r9 = r15;
            r7 = r13;
            r11 = r12;
            r17 = r6;
            if (r15 === r1) { block = 274; continue; }
            r16 = H.globalValue("AbortSignal");
            r3 = r15 instanceof r16;
            r9 = r15;
            r7 = r13;
            r11 = r12;
            r17 = r6;
            if (r3) { block = 274; continue; }
            r13 = H.globalValue("TypeError");
            r12 = void 0;
            r21 = "Failed to execute 'addEventListener' on 'EventTarget': Failed to read the 'signal' property from 'AddEventListenerOptions': Failed to convert value to 'AbortSignal'.";
            r22 = r12;
            r6 = Reflect.construct(r13, [r21]);
            r6 = H.isObject(r6) ? r6 : r12;
            throw r6;
          case 274:
            r3 = r9 == r2;
            r6 = void 0;
            if (r3) { block = 289; continue; }
            r6 = r9.aborted;
          case 289:
            if (r6) { block = 529; continue; }
            r16 = this;
            r15 = env;
            if (r17) { block = 314; continue; }
            r6 = r15[10];
            r12 = r16[r6];
            block = 322; continue;
          case 314:
            r6 = r15[9];
            r12 = r16[r6];
          case 322:
            r3 = r12 == r2;
            r6 = void 0;
            if (r3) { block = 341; continue; }
            r13 = r12.get;
            r6 = Reflect.apply(r13, r12, [r14]);
          case 341:
            if (r6 == r2) { block = 360; continue; }
            r13 = r6.has;
            r13 = Reflect.apply(r13, r6, [r10]);
            if (!r13) { block = 450; continue; }
            return r1;
          case 360:
            r13 = r12;
            if (!(r13 == r2)) { block = 415; continue; }
            r12 = H.globalValue("Map");
            r18 = void 0;
            r22 = r18;
            r12 = Reflect.construct(r12, []);
            r12 = H.isObject(r12) ? r12 : r18;
            if (r17) { block = 404; continue; }
            r17 = r15[10];
            r16[r17] = r12;
            r13 = r12;
            block = 415; continue;
          case 404:
            r15 = r15[9];
            r16[r15] = r12;
            r13 = r12;
          case 415:
            r8 = H.globalValue("Map");
            r12 = void 0;
            r22 = r12;
            r8 = Reflect.construct(r8, []);
            r8 = H.isObject(r8) ? r8 : r12;
            r12 = r13.set;
            r12 = Reflect.apply(r12, r13, [r14, r8]);
            r6 = r8;
          case 450:
            r8 = {callback: null, passive: null, once: null, removed: false};
            r8.callback = r10;
            r8.passive = r11;
            r8.once = r7;
            r4[1] = r8;
            r7 = r6.set;
            r7 = Reflect.apply(r7, r6, [r10, r8]);
            r4[2] = r6;
            if (r9 == r2) { block = 527; continue; }
            r8 = r9.addEventListener;
            r7 = "abort";
            r6 = {once: true};
            r4 = make19365(r4);
            r4 = Reflect.apply(r8, r9, [r7, r4, r6]);
          case 527:
            return r1;
          case 529:
            return r1;
          case 531:
            r4 = globalThis;
            r7 = H.globalValue("TypeError");
            r4 = H.globalValue("HermesInternal");
            r9 = r4.concat;
            r8 = "' on 'EventTarget': parameter 2 is not of type 'Object'.";
            r6 = "addEventListener";
            r4 = "Failed to execute '";
            r21 = Reflect.apply(r9, r4, [r6, r8]);
            r6 = void 0;
            r22 = r6;
            r4 = Reflect.construct(r7, [r21]);
            r4 = H.isObject(r4) ? r4 : r6;
            throw r4;
          case 589:
            return r1;
          case 591:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r8 = arguments.length;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = " present.";
            r4 = "Failed to execute 'addEventListener' on 'EventTarget': 2 arguments required, but only ";
            r21 = Reflect.apply(r7, r4, [r8, r5]);
            r5 = void 0;
            r22 = r5;
            r4 = Reflect.construct(r6, [r21]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F3823 · removeEventListener
  function make3823(env) {
    return H.capture(function removeEventListener(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = void 0;
            r5 = void 0;
            r4 = arguments[2];
            if (!(r4 === r1)) { block = 13; continue; }
            r4 = {};
          case 13:
            r6 = r5;
            r6 = arguments.length;
            r0 = 2;
            if (r6 < r0) { block = 247; continue; }
            r7 = arg2;
            r2 = null;
            if (r7 == r2) { block = 245; continue; }
            if (typeof r7 === "function") { block = 57; continue; }
            if (!(typeof r7 === "object")) { block = 187; continue; }
          case 57:
            r9 = arg1;
            r6 = globalThis;
            r8 = H.globalValue("String");
            r9 = Reflect.apply(r8, r1, [r9]);
            r8 = r4;
            if (typeof r8 === "boolean") { block = 101; continue; }
            r6 = H.globalValue("Boolean");
            r4 = r4.capture;
            r8 = Reflect.apply(r6, r1, [r4]);
          case 101:
            r6 = this;
            r4 = env;
            if (r8) { block = 120; continue; }
            r8 = r4[10];
            r8 = r6[r8];
            block = 128; continue;
          case 120:
            r4 = r4[9];
            r8 = r6[r4];
          case 128:
            r3 = r8 == r2;
            r6 = void 0;
            if (r3) { block = 147; continue; }
            r4 = r8.get;
            r6 = Reflect.apply(r4, r8, [r9]);
          case 147:
            if (r6 == r2) { block = 185; continue; }
            r4 = r6.get;
            r4 = Reflect.apply(r4, r6, [r7]);
            if (r4 == r2) { block = 183; continue; }
            r2 = true;
            r4.removed = r2;
            r4 = r6.delete;
            r4 = Reflect.apply(r4, r6, [r7]);
          case 183:
            return r1;
          case 185:
            return r1;
          case 187:
            r4 = globalThis;
            r7 = H.globalValue("TypeError");
            r4 = H.globalValue("HermesInternal");
            r9 = r4.concat;
            r8 = "' on 'EventTarget': parameter 2 is not of type 'Object'.";
            r6 = "removeEventListener";
            r4 = "Failed to execute '";
            r11 = Reflect.apply(r9, r4, [r6, r8]);
            r6 = void 0;
            r12 = r6;
            r4 = Reflect.construct(r7, [r11]);
            r4 = H.isObject(r4) ? r4 : r6;
            throw r4;
          case 245:
            return r1;
          case 247:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r8 = arguments.length;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = " present.";
            r4 = "Failed to execute 'removeEventListener' on 'EventTarget': 2 arguments required, but only ";
            r11 = Reflect.apply(r7, r4, [r8, r5]);
            r5 = void 0;
            r12 = r5;
            r4 = Reflect.construct(r6, [r11]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F3824 · dispatchEvent
  function make3824(env) {
    return H.capture(function dispatchEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = arg1;
      r4 = r3[4];
      r4 = r4.default;
      r0 = r2 instanceof r4;
      if (!(r0)) {
        r4 = globalThis;
        r6 = H.globalValue("TypeError");
        r5 = void 0;
        r9 = "Failed to execute 'dispatchEvent' on 'EventTarget': parameter 1 is not of type 'Event'.";
        r10 = r5;
        r4 = Reflect.construct(r6, [r9]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r4 = r3[12];
      r4 = r2[r4];
      if (!(r4)) {
        r4 = this;
        r6 = r3[1];
        r5 = r3[2];
        r5 = r5[4];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.setIsTrusted;
        r0 = false;
        r5 = Reflect.apply(r5, r1, [r2, r0]);
        r3 = r3[5];
        r0 = Reflect.apply(r3, r1, [r4, r2, r0]);
        r2 = r2.defaultPrevented;
        r0 = !r2;
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r9 = "Failed to execute 'dispatchEvent' on 'EventTarget': The event is already being dispatched.";
      r10 = r3;
      r2 = Reflect.construct(r4, [r9]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F3825
  function make3825(env) {
    return H.capture(function fn3825(arg1, arg2) {
      "use strict";
      return null;
    }, env);
  }

  // F3826
  function make3826(env) {
    return H.capture(function fn3826() {
      "use strict";
      return null;
    }, env);
  }

  // F3827
  function make3827(env) {
    return H.capture(function fn3827(arg1, arg2) {
      "use strict";
      const value = env[5];
      const value2 = arg2 === true;
      value(this, arg1, value2);
      const get_defaultPrevented = arg1.defaultPrevented;
      return !get_defaultPrevented;
    }, env);
  }

  // F19364
  function make19364(env) {
    return H.capture(function fn19364() {
      const value = env[0];
      throw value;
    }, env);
  }

  // F19365
  function make19365(env) {
    return H.capture(function fn19365() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[1];
      r0 = true;
      r4.removed = r0;
      r3 = r2[2];
      r1 = r3.get;
      r2 = r2[0];
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(!(r1 === r4))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make82(void 0);
};
