// Metro 1605 · useForceRender
module.exports = function(H) {
  // F1606
  function make1606(env) {
    return H.capture(function module1605(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r7 = H.scope(env);
      r6 = metroRequire;
      r7[0] = r6;
      r4 = exports;
      r5 = dependencies;
      r7[1] = r5;
      r3 = make11541(r7);
      r7[3] = r3;
      r3 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r9, r10, [r4, r8, r3]);
      r1 = void 0;
      r4.ALLOWED_PROPS = r1;
      r3 = make11544(r1);
      r4.checkGestureCallbacksForWorklets = r3;
      r3 = make11543(r7);
      r4.extractGestureRelations = r3;
      r3 = make11542(r7);
      r4.hasExternalRelations = r3;
      r3 = make11545(r7);
      r4.useForceRender = r3;
      r3 = make11546(r7);
      r4.useWebEventHandlers = r3;
      r3 = r5[0];
      r3 = Reflect.apply(r6, r1, [r3]);
      r7[2] = r3;
      r3 = r5[1];
      r3 = Reflect.apply(r6, r1, [r3]);
      r12 = r3.baseGestureHandlerWithDetectorProps;
      r3 = [];
      r11 = 0;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r7 = r5[2];
      r7 = Reflect.apply(r6, r1, [r7]);
      r12 = r7.tapGestureHandlerProps;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r7 = r5[3];
      r7 = Reflect.apply(r6, r1, [r7]);
      r12 = r7.panGestureHandlerProps;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r7 = r5[3];
      r7 = Reflect.apply(r6, r1, [r7]);
      r12 = r7.panGestureHandlerCustomNativeProps;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r7 = r5[4];
      r7 = Reflect.apply(r6, r1, [r7]);
      r12 = r7.longPressGestureHandlerProps;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r7 = r5[5];
      r7 = Reflect.apply(r6, r1, [r7]);
      r12 = r7.forceTouchGestureHandlerProps;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r7 = r5[6];
      r7 = Reflect.apply(r6, r1, [r7]);
      r12 = r7.flingGestureHandlerProps;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r7 = r5[7];
      r7 = Reflect.apply(r6, r1, [r7]);
      r12 = r7.hoverGestureHandlerProps;
      r13 = r3;
      r11 = H.append(r13, r12, r11);
      r5 = r5[8];
      r5 = Reflect.apply(r6, r1, [r5]);
      r12 = r5.nativeViewGestureHandlerProps;
      r13 = r3;
      r0 = H.append(r13, r12, r11);
      r4.ALLOWED_PROPS = r3;
      r5 = [];
      r3 = {code: "(function emptyWorklet_Pnpm_utilsTs1(){})"};
      r5[0] = r3;
      r4 = r5;
      r3 = H.begin(r4);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r4 = r3;
      r2 = r4 === r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make23167(r1);
      r0 = 14308112991912.0;
      r3.__workletHash = r0;
      r3.__initData = r4;
      r3 = r3.__workletHash;
      return r1;
    }, env);
  }

  // F11541 · convertToHandlerTag
  function make11541(env) {
    return H.capture(function convertToHandlerTag(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(typeof r4 === "number")) {
        r5 = env;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[9];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.BaseGesture;
        r2 = r4 instanceof r5;
        if (!(r2)) {
          r6 = r4.current;
          r2 = null;
          r3 = r6 == r2;
          r5 = void 0;
          if (!(r3)) {
            r5 = r6.handlerTag;
          }
          if (!(!(r5 == r2))) {
            r5 = -1;
          }
          return r5;
        }
        r5 = r4.handlerTag;
        return r5;
      }
      return r4;
    }, env);
  }

  // F11542 · hasExternalRelations
  function make11542(env) {
    return H.capture(function hasExternalRelations(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r7 = arg1;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r15 = r1;
              r14 = r7;
              r0 = Reflect.construct(r0, [r14]);
              r2 = H.isObject(r0) ? r0 : r1;
              r0 = r7;
              r1 = H.begin(r0);
            case 44:
              handler = -1;
              r7 = r0;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r8 = r1;
              if (r8 === r3) { block = 291; continue; }
              handler = 284;
              r8 = r7.config;
              r8 = r8.blocksHandlers;
              r9 = [];
              r9[0] = r8;
              r8 = r7.config;
              r8 = r8.requireToFail;
              r9[1] = r8;
              r7 = r7.config;
              r7 = r7.simultaneousWith;
              r9[2] = r7;
              r7 = r9;
              r8 = H.begin(r7);
            case 119:
              handler = 284;
              r9 = r7;
              step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
              r10 = r8;
              if (r10 === r3) { block = 279; continue; }
              handler = 272;
              r5 = r9;
              if (r9 === r3) { block = 267; continue; }
              r11 = r5;
              r9 = r11;
              r10 = H.begin(r9);
            case 155:
              handler = 272;
              r11 = r9;
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r12 = r10;
              if (r12 === r3) { block = 262; continue; }
              handler = 255;
              r4 = r11;
              if (typeof r11 === "number") { block = 253; continue; }
              r12 = r4;
              r13 = r6[0];
              r11 = r6[1];
              r11 = r11[9];
              r11 = Reflect.apply(r13, r3, [r11]);
              r11 = r11.BaseGesture;
              r11 = r12 instanceof r11;
              if (!r11) { block = 229; continue; }
              r12 = r2.has;
              r11 = r4;
              r11 = Reflect.apply(r12, r2, [r11]);
              if (r11) { block = 251; continue; }
            case 229:
              handler = 272;
              r11 = r10;
              H.close(r11, false);
              handler = 284;
              r11 = r8;
              H.close(r11, false);
              handler = -1;
              r11 = r1;
              H.close(r11, false);
              r11 = true;
              return r11;
            case 251:
              handler = 255;
              block = 155; continue;
            case 253:
              handler = 255;
              block = 155; continue;
            case 255:
              handler = 272;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 262:
              handler = 272;
              block = 119; continue;
            case 267:
              handler = 272;
              block = 119; continue;
            case 272:
              handler = 284;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 279:
              handler = 284;
              block = 44; continue;
            case 284:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 291:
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

  // F11543 · extractGestureRelations
  function make11543(env) {
    return H.capture(function extractGestureRelations(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = env;
      r4 = arg1;
      r3 = r4.config;
      r12 = r3.requireToFail;
      r3 = globalThis;
      r7 = H.globalValue("Array");
      r6 = r7.from;
      r10 = H.globalValue("Set");
      r1 = null;
      r2 = r12 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r11 = r12.map;
        r9 = r8[3];
        r12 = Reflect.apply(r11, r12, [r9]);
        r2 = r12 == r1;
        r5 = void 0;
        if (!(r2)) {
          r11 = r12.filter;
          r9 = make23162(r0);
          r5 = Reflect.apply(r11, r12, [r9]);
        }
      }
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r9 = void 0;
      r15 = r9;
      r14 = r5;
      r5 = Reflect.construct(r10, [r14]);
      r5 = H.isObject(r5) ? r5 : r9;
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r4.config;
      r13 = r5.simultaneousWith;
      r9 = H.globalValue("Array");
      r7 = r9.from;
      r11 = H.globalValue("Set");
      r2 = r13 == r1;
      r5 = void 0;
      if (!(r2)) {
        r12 = r13.map;
        r10 = r8[3];
        r13 = Reflect.apply(r12, r13, [r10]);
        r2 = r13 == r1;
        r5 = void 0;
        if (!(r2)) {
          r12 = r13.filter;
          r10 = make23162(r0);
          r5 = Reflect.apply(r12, r13, [r10]);
        }
      }
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r10 = void 0;
      r15 = r10;
      r14 = r5;
      r5 = Reflect.construct(r11, [r14]);
      r5 = H.isObject(r5) ? r5 : r10;
      r5 = Reflect.apply(r7, r9, [r5]);
      r4 = r4.config;
      r11 = r4.blocksHandlers;
      r7 = H.globalValue("Array");
      r4 = r7.from;
      r9 = H.globalValue("Set");
      r2 = r11 == r1;
      r3 = void 0;
      if (!(r2)) {
        r10 = r11.map;
        r8 = r8[3];
        r11 = Reflect.apply(r10, r11, [r8]);
        r2 = r11 == r1;
        r3 = void 0;
        if (!(r2)) {
          r10 = r11.filter;
          r8 = make23162(r0);
          r3 = Reflect.apply(r10, r11, [r8]);
        }
      }
      if (!(!(r3 == r1))) {
        r3 = [];
      }
      r8 = void 0;
      r15 = r8;
      r14 = r3;
      r3 = Reflect.construct(r9, [r14]);
      r3 = H.isObject(r3) ? r3 : r8;
      r4 = Reflect.apply(r4, r7, [r3]);
      r3 = {waitFor: null, simultaneousHandlers: null, blocksHandlers: null};
      r3.waitFor = r6;
      r3.simultaneousHandlers = r5;
      r3.blocksHandlers = r4;
      return r3;
    }, env);
  }

  // F11544 · checkGestureCallbacksForWorklets
  function make11544(env) {
    return H.capture(function checkGestureCallbacksForWorklets(arg1) {
      return void 0;
    }, env);
  }

  // F11545 · useForceRender
  function make11545(env) {
    return H.capture(function useForceRender() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = env;
      r4 = r3[2];
      r3 = r4.useState;
      r0 = false;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      r8 = r3;
      r5 = H.begin(r8);
      r3 = r8;
      step = H.next(r5); if (step) { r3 = step.value; } else { r5 = r3 = void 0; };
      r6 = r5;
      r0 = r6 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r3;
      }
      r3 = H.scope(null);
      r3[0] = r7;
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
        r9 = r5;
        r2 = r9 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r8;
          r0 = r2;
        }
      }
      r3[1] = r6;
      if (!(r0)) {
        H.close(r5, false);
      }
      r5 = r4.useCallback;
      r4 = [];
      r4[0] = r7;
      r4[1] = r6;
      r3 = make23163(r3);
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      return r3;
    }, env);
  }

  // F11546 · useWebEventHandlers
  function make11546(env) {
    return H.capture(function useWebEventHandlers() {
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = {onGestureHandlerEvent: null, onGestureHandlerStateChange: null, onGestureHandlerTouchEvent: null};
      value2.onGestureHandlerEvent = make23164(env);
      value2.onGestureHandlerStateChange = make23165(env);
      value2.onGestureHandlerTouchEvent = make23166(void 0);
      return get_useRef(value2);
    }, env);
  }

  // F23162
  function make23162(env) {
    return H.capture(function fn23162(arg1) {
      return arg1 > 0;
    }, env);
  }

  // F23163
  function make23163(env) {
    return H.capture(function fn23163() {
      const value = env[1];
      const value2 = env[0];
      const value3 = !value2;
      value(value3);
      return void 0;
    }, env);
  }

  // F23164 · onGestureHandlerEvent
  function make23164(env) {
    return H.capture(function onGestureHandlerEvent(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_onGestureHandlerEvent = value4.onGestureHandlerEvent;
      const get_nativeEvent = arg1.nativeEvent;
      get_onGestureHandlerEvent(get_nativeEvent);
      return void 0;
    }, env);
  }

  // F23165 · onGestureHandlerStateChange
  function make23165(env) {
    return H.capture(function onGestureHandlerStateChange(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_onGestureHandlerEvent = value4.onGestureHandlerEvent;
      const get_nativeEvent = arg1.nativeEvent;
      get_onGestureHandlerEvent(get_nativeEvent);
      return void 0;
    }, env);
  }

  // F23166 · onGestureHandlerTouchEvent
  function make23166(env) {
    return H.capture(function onGestureHandlerTouchEvent() {
      return void 0;
    }, env);
  }

  // F23167 · emptyWorklet
  function make23167(env) {
    return H.capture(function emptyWorklet() {
      return void 0;
    }, env);
  }

  return make1606(void 0);
};
