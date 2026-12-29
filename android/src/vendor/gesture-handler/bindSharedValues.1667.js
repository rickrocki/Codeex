// Metro 1667 · bindSharedValues
module.exports = function(H) {
  // F1668
  function make1668(env) {
    return H.capture(function module1667(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r8 = H.scope(env);
      r7 = metroRequire;
      r8[0] = r7;
      r5 = exports;
      r4 = dependencies;
      r8[1] = r4;
      r6 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r5, r10, r9]);
      r2 = void 0;
      r5.SHARED_VALUE_OFFSET = r2;
      r9 = make11710(r8);
      r5.bindSharedValues = r9;
      r9 = make11712(r8);
      r5.hasWorkletEventHandlers = r9;
      r5.maybeUnpackValue = r2;
      r5.splitSingleOffset = r2;
      r9 = make11711(r8);
      r5.unbindSharedValues = r9;
      r11 = [];
      r9 = {code: "(function hash_Pnpm_reanimatedUtilsTs1(str){const len=str.length;let h=5381;for(let i=0;i<len;i++){h=h*33^str.charCodeAt(i);}return h>>>0;})"};
      r11[0] = r9;
      r10 = r11;
      r9 = H.begin(r10);
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r10 = r9;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r11;
      }
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make23241(r2);
      r0 = 16019670961817.0;
      r9.__workletHash = r0;
      r9.__initData = r10;
      r8[2] = r9;
      r0 = 1.618;
      r5.SHARED_VALUE_OFFSET = r0;
      r8[3] = r0;
      r10 = [];
      r9 = {code: "(function splitSingleOffset_Pnpm_reanimatedUtilsTs2(value){let[UNREACHABLE_OFFSET]=this.__closure;return value<0?[value,UNREACHABLE_OFFSET]:[-UNREACHABLE_OFFSET,value];})"};
      r10[0] = r9;
      r0 = 1000000000;
      r10[1] = r0;
      r9 = H.scope(env);
      r9[0] = r2;
      r13 = r10;
      r11 = H.begin(r13);
      r10 = r13;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r14 = r11;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r13;
          r1 = r3;
        }
      }
      r9[0] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r9 = make23242(r9);
      r11 = [];
      r11[0] = r12;
      r9.__closure = r11;
      r0 = 12128382883520.0;
      r9.__workletHash = r0;
      r9.__initData = r10;
      r5.splitSingleOffset = r9;
      r8[4] = r9;
      r10 = H.globalValue("Set");
      r9 = void 0;
      r17 = ["activeOffsetX", "activeOffsetY", "failOffsetX", "failOffsetY"];
      r18 = r9;
      r6 = Reflect.construct(r10, [r17]);
      r6 = H.isObject(r6) ? r6 : r9;
      r8[5] = r6;
      r6 = r4[0];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.NativeProxy;
      r6 = r6.updateGestureHandlerConfig;
      r8[6] = r6;
      r6 = {code: "(function pnpm_reanimatedUtilsTs3(sharedValue,configKey){let[hash,baseListenerId,updateGestureHandlerConfig,handlerTag,shouldUseReanimatedDetector,normalizeHitSlop,PAN_OFFSET_KEYS,splitSingleOffset]=this.__closure;const keyHash=hash(configKey);const listenerId=baseListenerId+keyHash;const sendUpdate=function(value){if(configKey==='runOnJS'){updateGestureHandlerConfig(handlerTag,{dispatchesReanimatedEvents:shouldUseReanimatedDetector&&!value});return;}if(configKey==='hitSlop'){updateGestureHandlerConfig(handlerTag,{hitSlop:normalizeHitSlop(value)});return;}if(PAN_OFFSET_KEYS.has(configKey)){const[start,end]=splitSingleOffset(value);updateGestureHandlerConfig(handlerTag,{[configKey+\"Start\"]:start,[configKey+\"End\"]:end});return;}updateGestureHandlerConfig(handlerTag,{[configKey]:value});};sharedValue.addListener(listenerId,sendUpdate);sendUpdate(sharedValue.value);})"};
      r8[7] = r6;
      r6 = {code: "(function pnpm_reanimatedUtilsTs4(){let[maybeSharedValue,listenerId]=this.__closure;maybeSharedValue.removeListener(listenerId);})"};
      r8[8] = r6;
      r6 = [];
      r8 = {code: "(function maybeUnpackValue_Pnpm_reanimatedUtilsTs5(v){let[Reanimated]=this.__closure;var _Reanimated;return(_Reanimated=Reanimated)!==null&&_Reanimated!==void 0&&_Reanimated.isSharedValue(v)?v.value:v;})"};
      r6[0] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.Reanimated;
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
      r4 = make23243(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 7965287535657.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.maybeUnpackValue = r4;
      return r2;
    }, env);
  }

  // F11710 · bindSharedValues
  function make11710(env) {
    return H.capture(function bindSharedValues(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r2 = r7[0];
              r9 = r2;
              r1 = r7[1];
              r8 = r1;
              r1 = r1[1];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.Worklets;
              r2 = null;
              r2 = r1 == r2;
              r4 = void 0;
              if (r2) { block = 55; continue; }
              r4 = r1.scheduleOnUI;
            case 55:
              handler = -1;
              r2 = r9;
              r1 = r8;
              r1 = r1[1];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.Reanimated;
              if (r1 === r0) { block = 390; continue; }
              if (r4 === r0) { block = 390; continue; }
              r10 = arg1;
              r3 = arg2;
              r1 = r7[3];
              r11 = r3 + r1;
              r1 = r10.shouldUseReanimatedDetector;
              r12 = r7[7];
              r2 = [];
              r2[0] = r12;
              r12 = r7[2];
              r2[1] = r12;
              r2[2] = r11;
              r11 = r7[6];
              r2[3] = r11;
              r2[4] = r3;
              r2[5] = r1;
              r3 = r9;
              r1 = r8;
              r1 = r1[2];
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = r1.normalizeHitSlop;
              r2[6] = r1;
              r1 = r7[5];
              r2[7] = r1;
              r1 = r7[4];
              r2[8] = r1;
              r1 = make23239(r0);
              r3 = Reflect.apply(r1, r0, [r2]);
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r10 = Reflect.apply(r1, r2, [r10]);
              r1 = r10;
              r2 = H.begin(r1);
            case 225:
              handler = -1;
              r10 = r1;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r0) { block = 388; continue; }
              handler = 381;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 270; continue; }
              r12 = r14;
            case 270:
              handler = 381;
              r6 = r12;
              r12 = void 0;
              if (r11) { block = 303; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r0;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 303; continue; }
              r12 = r14;
              r11 = r13;
            case 303:
              handler = 381;
              r5 = r12;
              if (r11) { block = 312; continue; }
              H.close(r10, false);
            case 312:
              handler = 381;
              r11 = r7[0];
              r9 = r11;
              r10 = r7[1];
              r8 = r10;
              r10 = r10[1];
              r10 = Reflect.apply(r11, r0, [r10]);
              r12 = r10.Reanimated;
              r11 = r12.isSharedValue;
              r10 = r5;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 363; continue; }
              block = 225; continue;
            case 363:
              handler = 381;
              r11 = r5;
              r10 = r6;
              r10 = Reflect.apply(r4, r0, [r3, r11, r10]);
              block = 225; continue;
            case 381:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 388:
              handler = -1;
              return r0;
            case 390:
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

  // F11711 · unbindSharedValues
  function make11711(env) {
    return H.capture(function unbindSharedValues(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r5 = void 0;
              r6 = r1[0];
              r3 = r1[1];
              r2 = r3[1];
              r2 = Reflect.apply(r6, r0, [r2]);
              r4 = r2.Worklets;
              r2 = null;
              r7 = r4 == r2;
              r2 = void 0;
              if (r7) { block = 47; continue; }
              r2 = r4.scheduleOnUI;
            case 47:
              handler = -1;
              r4 = H.scope(env);
              r4[0] = r2;
              r3 = r3[1];
              r3 = Reflect.apply(r6, r0, [r3]);
              r3 = r3.Reanimated;
              if (r3 === r0) { block = 239; continue; }
              if (r2 === r0) { block = 239; continue; }
              r6 = arg1;
              r2 = arg2;
              r1 = r1[3];
              r1 = r2 + r1;
              r4[1] = r1;
              r3 = make23240(r4);
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r6 = Reflect.apply(r1, r2, [r6]);
              r1 = r6;
              r2 = H.begin(r1);
            case 130:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 237; continue; }
              handler = 230;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 172; continue; }
              r8 = r10;
            case 172:
              handler = 230;
              r4[2] = r8;
              r8 = void 0;
              if (r7) { block = 206; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 206; continue; }
              r8 = r10;
              r7 = r9;
            case 206:
              handler = 230;
              r5 = r8;
              if (r7) { block = 215; continue; }
              H.close(r6, false);
            case 215:
              handler = 230;
              r6 = r5;
              r6 = Reflect.apply(r3, r0, [r6]);
              if (r6) { block = 228; continue; }
              block = 130; continue;
            case 228:
              handler = 230;
              block = 130; continue;
            case 230:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 237:
              handler = -1;
              return r0;
            case 239:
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

  // F11712 · hasWorkletEventHandlers
  function make11712(env) {
    return H.capture(function hasWorkletEventHandlers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = arg1;
              r3 = void 0;
              r5 = void 0;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[3];
              r0 = Reflect.apply(r1, r3, [r0]);
              r0 = r0.HandlerCallbacks;
              r2 = r0;
              r1 = H.begin(r2);
              r0 = "__workletHash";
            case 43:
              handler = -1;
              r6 = r2;
              step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
              r7 = r1;
              if (r7 === r3) { block = 101; continue; }
              handler = 94;
              r6 = r4[r6];
              r5 = r6;
              if (!(typeof r6 === "function")) { block = 82; continue; }
              r6 = r5;
              r6 = r0 in r6;
              if (r6) { block = 84; continue; }
            case 82:
              handler = 94;
              block = 43; continue;
            case 84:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 94:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 101:
              handler = -1;
              r0 = false;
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

  // F23239 · pnpm_reanimatedUtilsTs3Factory
  function make23239(env) {
    return H.capture(function pnpm_reanimatedUtilsTs3Factory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r15 = arg1;
      r6 = H.begin(r15);
      r4 = r15;
      step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
      r5 = r6;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4;
      }
      r14 = void 0;
      if (!(r1)) {
        r4 = r15;
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r7 = r6;
        r3 = r7 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(env);
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[6] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r15;
          r1 = r3;
        }
      }
      r4[7] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make32031(r4);
      r6 = [];
      r6[0] = r14;
      r6[1] = r13;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r8;
      r6[7] = r7;
      r4.__closure = r6;
      r0 = 1738246081333.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F23240 · _loop
  function make23240(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r12 = env.p;
            r11 = r12[0];
            r10 = r12[1];
            r10 = r10[1];
            r8 = void 0;
            r10 = Reflect.apply(r11, r8, [r10]);
            r11 = r10.Reanimated;
            r10 = r11.isSharedValue;
            r10 = Reflect.apply(r10, r11, [r13]);
            if (r10) { block = 50; continue; }
            r3 = 1;
            return r3;
          case 50:
            r11 = env;
            r10 = r12[2];
            r14 = r11[2];
            if (typeof r10 === "function") { block = 79; continue; }
            r18 = "Trying to call a non-function";
            r10 = H.invalid(r18);
          case 79:
            r10 = r14.length;
            r0 = 0;
            r7 = r0 < r10;
            r1 = 5381;
            r4 = 33;
            r5 = 1;
            r3 = r1;
            if (!r7) { block = 138; continue; }
          case 108:
            r15 = r14.charCodeAt;
            r15 = Reflect.apply(r15, r14, [r0]);
            r2 = r1 * r4;
            r1 = r2 ^ r15;
            r0 = r0 + r5;
            r3 = r1;
            if (r0 < r10) { block = 108; continue; }
          case 138:
            r3 = r3 >>> 0;
            r10 = r11[1];
            r11 = r11[0];
            r14 = r12[8];
            r12 = [];
            r12[0] = r14;
            r12[1] = r13;
            r10 = r10 + r3;
            r12[2] = r10;
            r10 = H.scope(null);
            r10[0] = r8;
            r10[1] = r8;
            r16 = r12;
            r13 = H.begin(r16);
            r12 = r16;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r12 = r13;
            r7 = r12 === r8;
            r12 = void 0;
            if (r7) { block = 215; continue; }
            r12 = r14;
          case 215:
            r15 = void 0;
            if (r7) { block = 248; continue; }
            r14 = r16;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r17 = r13;
            r9 = r17 === r8;
            r15 = void 0;
            r7 = r9;
            if (r9) { block = 248; continue; }
            r15 = r14;
            r7 = r9;
          case 248:
            r10[0] = r15;
            r14 = void 0;
            if (r7) { block = 282; continue; }
            step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
            r17 = r13;
            r9 = r17 === r8;
            r14 = void 0;
            r7 = r9;
            if (r9) { block = 282; continue; }
            r14 = r16;
            r7 = r9;
          case 282:
            r10[1] = r14;
            if (r7) { block = 292; continue; }
            H.close(r13, false);
          case 292:
            r10 = make36712(r10);
            r13 = [];
            r13[0] = r15;
            r13[1] = r14;
            r10.__closure = r13;
            r3 = 13009472633559.0;
            r10.__workletHash = r3;
            r10.__initData = r12;
            r10 = Reflect.apply(r11, r8, [r10]);
            return r8;
        }
      }
    }, env);
  }

  // F23241 · hash
  function make23241(env) {
    return H.capture(function hash(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = r9.length;
            r0 = 0;
            r7 = r0 < r8;
            r1 = 5381;
            r4 = 33;
            r5 = 1;
            r3 = r1;
            if (!r7) { block = 62; continue; }
          case 32:
            r10 = r9.charCodeAt;
            r10 = Reflect.apply(r10, r9, [r0]);
            r2 = r1 * r4;
            r1 = r2 ^ r10;
            r0 = r0 + r5;
            r3 = r1;
            if (r0 < r8) { block = 32; continue; }
          case 62:
            r3 = r3 >>> 0;
            return r3;
        }
      }
    }, env);
  }

  // F23242 · splitSingleOffset
  function make23242(env) {
    return H.capture(function splitSingleOffset(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = arg1;
      r0 = 0;
      if (!(r4 < r0)) {
        r1 = r3[0];
        r2 = -r1;
        r1 = [];
        r1[0] = r2;
        r1[1] = r4;
      } else {
        r2 = [];
        r2[0] = r4;
        r3 = r3[0];
        r2[1] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F23243 · maybeUnpackValue
  function make23243(env) {
    return H.capture(function maybeUnpackValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = env;
      r4 = r1[0];
      r0 = null;
      r0 = r4 == r0;
      r3 = void 0;
      if (!(r0)) {
        r1 = r4.isSharedValue;
        r3 = Reflect.apply(r1, r4, [r2]);
      }
      r1 = r2;
      if (r3) {
        r1 = r2.value;
      }
      return r1;
    }, env);
  }

  // F32031 · pnpm_reanimatedUtilsTs3
  function make32031(env) {
    return H.capture(function pnpm_reanimatedUtilsTs3(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = env[0];
      const value2 = value(arg2);
      const value3 = env[1];
      const value4 = value3 + value2;
      const fn_sendUpdate = make36711(scope);
      const get_addListener = arg1.addListener;
      Reflect.apply(get_addListener, arg1, [value4, fn_sendUpdate]);
      const get_value = arg1.value;
      fn_sendUpdate(get_value);
      return void 0;
    }, env);
  }

  // F36711 · sendUpdate
  function make36711(env) {
    return H.capture(function sendUpdate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r3 = arg1;
      r4 = env;
      r11 = r4[0];
      r4 = "runOnJS";
      if (!(r11 === r4)) {
        r4 = "hitSlop";
        if (!(r11 === r4)) {
          r4 = env.p;
          r6 = r4[6];
          r5 = r6.has;
          r5 = Reflect.apply(r5, r6, [r11]);
          if (!(r5)) {
            r7 = r4[2];
            r6 = r4[3];
            r5 = {};
            H.own(r5, r11, r3, true);
            r0 = void 0;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r0;
          }
          r5 = r4[7];
          r0 = void 0;
          r7 = Reflect.apply(r5, r0, [r3]);
          r6 = r7;
          r5 = H.begin(r6);
          r7 = r6;
          step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
          r8 = r5;
          r1 = r8 === r0;
          r12 = void 0;
          if (!(r1)) {
            r12 = r7;
          }
          r8 = void 0;
          if (!(r1)) {
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r7 = r5;
            r2 = r7 === r0;
            r8 = void 0;
            r1 = r2;
            if (!(r2)) {
              r8 = r6;
              r1 = r2;
            }
          }
          if (!(r1)) {
            H.close(r5, false);
          }
          r6 = r4[2];
          r5 = r4[3];
          r4 = {};
          r7 = globalThis;
          r9 = H.globalValue("HermesInternal");
          r13 = r9.concat;
          r9 = "Start";
          r10 = "";
          r9 = Reflect.apply(r13, r10, [r11, r9]);
          H.own(r4, r9, r12, true);
          r7 = H.globalValue("HermesInternal");
          r9 = r7.concat;
          r7 = "End";
          r7 = Reflect.apply(r9, r10, [r11, r7]);
          H.own(r4, r7, r8, true);
          r4 = Reflect.apply(r6, r0, [r5, r4]);
          return r0;
        }
        r7 = env.p;
        r6 = r7[2];
        r5 = r7[3];
        r4 = {hitSlop: null};
        r7 = r7[5];
        r0 = void 0;
        r7 = Reflect.apply(r7, r0, [r3]);
        r4.hitSlop = r7;
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        return r0;
      }
      r6 = env.p;
      r5 = r6[2];
      r4 = r6[3];
      r6 = r6[4];
      if (r6) {
        r6 = !r3;
      }
      r3 = {dispatchesReanimatedEvents: null};
      r3.dispatchesReanimatedEvents = r6;
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r0;
    }, env);
  }

  // F36712 · pnpm_reanimatedUtilsTs4
  function make36712(env) {
    return H.capture(function pnpm_reanimatedUtilsTs4() {
      const value = env[0];
      const get_removeListener = value.removeListener;
      const value2 = env[1];
      Reflect.apply(get_removeListener, value, [value2]);
      return void 0;
    }, env);
  }

  return make1668(void 0);
};
