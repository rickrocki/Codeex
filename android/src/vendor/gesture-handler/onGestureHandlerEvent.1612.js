// Metro 1612 · onGestureHandlerEvent
module.exports = function(H) {
  // F1613
  function make1613(env) {
    return H.capture(function module1612(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_onGestureHandlerEvent = make11555(scope);
      scope[7] = fn_onGestureHandlerEvent;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.onGestureHandlerEvent = fn_onGestureHandlerEvent;
      exports.startListening = make11556(scope);
      exports.stopListening = make11557(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = null;
      scope[4] = null;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[5] = value4;
      const value5 = [];
      scope[6] = value5;
      return void 0;
    }, env);
  }

  // F11555 · onGestureHandlerEvent
  function make11555(env) {
    return H.capture(function onGestureHandlerEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r8 = r4[0];
            r6 = r4[1];
            r3 = r6[1];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r7 = r3.findHandler;
            r3 = r5.handlerTag;
            r3 = Reflect.apply(r7, r0, [r3]);
            if (r3) { block = 125; continue; }
            r7 = r6[1];
            r7 = Reflect.apply(r8, r0, [r7]);
            r9 = r7.findOldGestureHandler;
            r7 = r5.handlerTag;
            r10 = Reflect.apply(r9, r0, [r7]);
            if (!r10) { block = 1230; continue; }
            r9 = {nativeEvent: null};
            r9.nativeEvent = r5;
            r7 = r5.oldState;
            r2 = null;
            if (!(r7 == r2)) { block = 112; continue; }
            r7 = r10.onGestureEvent;
            r7 = Reflect.apply(r7, r10, [r9]);
            block = 123; continue;
          case 112:
            r7 = r10.onGestureStateChange;
            r7 = Reflect.apply(r7, r10, [r9]);
          case 123:
            return r0;
          case 125:
            r7 = r5.oldState;
            r2 = null;
            if (!(r7 == r2)) { block = 653; continue; }
            r7 = r5.eventType;
            if (!(r7 == r2)) { block = 303; continue; }
            r9 = r3.handlers;
            r7 = r9.onUpdate;
            if (r7 == r2) { block = 174; continue; }
            r7 = Reflect.apply(r7, r9, [r5]);
          case 174:
            r7 = r3.handlers;
            r7 = r7.onChange;
            if (!r7) { block = 1230; continue; }
            r7 = r3.handlers;
            r7 = r7.changeEventCalculator;
            if (!r7) { block = 1230; continue; }
            r10 = r3.handlers;
            r9 = r10.onChange;
            if (r9 == r2) { block = 278; continue; }
            r13 = r3.handlers;
            r12 = r13.changeEventCalculator;
            r1 = r12 == r2;
            r7 = void 0;
            if (r1) { block = 273; continue; }
            r14 = r4[6];
            r11 = r3.handlers;
            r11 = r11.handlerTag;
            r11 = r14[r11];
            r7 = Reflect.apply(r12, r13, [r5, r11]);
          case 273:
            r7 = Reflect.apply(r9, r10, [r7]);
          case 278:
            r9 = r4[6];
            r7 = r3.handlers;
            r7 = r7.handlerTag;
            r9[r7] = r5;
            block = 1230; continue;
          case 303:
            r10 = r4[5];
            r9 = r10.has;
            r7 = r5.handlerTag;
            r7 = Reflect.apply(r9, r10, [r7]);
            if (r7) { block = 374; continue; }
            r11 = r10.set;
            r9 = r5.handlerTag;
            r7 = r6[3];
            r7 = Reflect.apply(r8, r0, [r7]);
            r13 = r7.GestureStateManager;
            r12 = r13.create;
            r7 = r5.handlerTag;
            r7 = Reflect.apply(r12, r13, [r7]);
            r7 = Reflect.apply(r11, r10, [r9, r7]);
          case 374:
            r9 = r10.get;
            r7 = r5.handlerTag;
            r10 = Reflect.apply(r9, r10, [r7]);
            r9 = r5.eventType;
            r7 = r6[4];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.TouchEventType;
            r7 = r7.TOUCHES_DOWN;
            if (r7 === r9) { block = 616; continue; }
            r7 = r6[4];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.TouchEventType;
            r7 = r7.TOUCHES_MOVE;
            if (r7 === r9) { block = 579; continue; }
            r7 = r6[4];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.TouchEventType;
            r7 = r7.TOUCHES_UP;
            if (r7 === r9) { block = 542; continue; }
            r7 = r6[4];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.TouchEventType;
            r7 = r7.TOUCHES_CANCEL;
            if (!(r7 === r9)) { block = 1230; continue; }
            r9 = r3.handlers;
            if (r9 == r2) { block = 1230; continue; }
            r7 = r9.onTouchesCancelled;
            if (r7 == r2) { block = 1230; continue; }
            r7 = Reflect.apply(r7, r9, [r5, r10]);
            block = 1230; continue;
          case 542:
            r9 = r3.handlers;
            if (r9 == r2) { block = 1230; continue; }
            r7 = r9.onTouchesUp;
            if (r7 == r2) { block = 1230; continue; }
            r7 = Reflect.apply(r7, r9, [r5, r10]);
            block = 1230; continue;
          case 579:
            r9 = r3.handlers;
            if (r9 == r2) { block = 1230; continue; }
            r7 = r9.onTouchesMove;
            if (r7 == r2) { block = 1230; continue; }
            r7 = Reflect.apply(r7, r9, [r5, r10]);
            block = 1230; continue;
          case 616:
            r9 = r3.handlers;
            if (r9 == r2) { block = 1230; continue; }
            r7 = r9.onTouchesDown;
            if (r7 == r2) { block = 1230; continue; }
            r7 = Reflect.apply(r7, r9, [r5, r10]);
            block = 1230; continue;
          case 653:
            r9 = r5.oldState;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.UNDETERMINED;
            if (!(r9 === r7)) { block = 717; continue; }
            r9 = r5.state;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.BEGAN;
            if (r9 === r7) { block = 1209; continue; }
          case 717:
            r9 = r5.oldState;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.BEGAN;
            if (r9 === r7) { block = 779; continue; }
            r9 = r5.oldState;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.UNDETERMINED;
            if (!(r9 === r7)) { block = 812; continue; }
          case 779:
            r9 = r5.state;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.ACTIVE;
            if (r9 === r7) { block = 1166; continue; }
          case 812:
            r9 = r5.oldState;
            r7 = r5.state;
            if (r9 === r7) { block = 860; continue; }
            r9 = r5.state;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.END;
            if (r9 === r7) { block = 1065; continue; }
          case 860:
            r9 = r5.state;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.FAILED;
            if (r9 === r7) { block = 923; continue; }
            r9 = r5.state;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.CANCELLED;
            if (!(r9 === r7)) { block = 1230; continue; }
          case 923:
            r9 = r5.oldState;
            r7 = r5.state;
            if (r9 === r7) { block = 1230; continue; }
            r9 = r5.oldState;
            r7 = r6[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.State;
            r7 = r7.ACTIVE;
            if (!(r9 === r7)) { block = 996; continue; }
            r9 = r3.handlers;
            r7 = r9.onEnd;
            if (r7 == r2) { block = 996; continue; }
            r1 = false;
            r7 = Reflect.apply(r7, r9, [r5, r1]);
          case 996:
            r9 = r3.handlers;
            r7 = r9.onFinalize;
            if (r7 == r2) { block = 1020; continue; }
            r1 = false;
            r7 = Reflect.apply(r7, r9, [r5, r1]);
          case 1020:
            r10 = r4[5];
            r9 = r10.delete;
            r7 = r5.handlerTag;
            r7 = Reflect.apply(r9, r10, [r7]);
            r9 = r4[6];
            r7 = r3.handlers;
            r7 = r7.handlerTag;
            r9[r7] = r0;
            block = 1230; continue;
          case 1065:
            r7 = r5.oldState;
            r6 = r6[2];
            r6 = Reflect.apply(r8, r0, [r6]);
            r6 = r6.State;
            r6 = r6.ACTIVE;
            if (!(r7 === r6)) { block = 1120; continue; }
            r7 = r3.handlers;
            r6 = r7.onEnd;
            if (r6 == r2) { block = 1120; continue; }
            r1 = true;
            r6 = Reflect.apply(r6, r7, [r5, r1]);
          case 1120:
            r7 = r3.handlers;
            r6 = r7.onFinalize;
            if (r6 == r2) { block = 1144; continue; }
            r1 = true;
            r6 = Reflect.apply(r6, r7, [r5, r1]);
          case 1144:
            r7 = r4[6];
            r6 = r3.handlers;
            r6 = r6.handlerTag;
            r7[r6] = r0;
            block = 1230; continue;
          case 1166:
            r7 = r3.handlers;
            r6 = r7.onStart;
            if (r6 == r2) { block = 1187; continue; }
            r6 = Reflect.apply(r6, r7, [r5]);
          case 1187:
            r6 = r4[6];
            r4 = r3.handlers;
            r4 = r4.handlerTag;
            r6[r4] = r5;
            block = 1230; continue;
          case 1209:
            r4 = r3.handlers;
            r3 = r4.onBegin;
            if (r3 == r2) { block = 1230; continue; }
            r3 = Reflect.apply(r3, r4, [r5]);
          case 1230:
            return r0;
        }
      }
    }, env);
  }

  // F11556 · startListening
  function make11556(env) {
    return H.capture(function startListening() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[3];
      if (r3) {
        r1 = r3.remove;
        r1 = Reflect.apply(r1, r3, []);
        r0 = null;
        r2[3] = r0;
      }
      r3 = r2[4];
      if (r3) {
        r1 = r3.remove;
        r1 = Reflect.apply(r1, r3, []);
        r0 = null;
        r2[4] = r0;
      }
      r1 = r2[2];
      r6 = r1.DeviceEventEmitter;
      r4 = r6.addListener;
      r5 = r2[7];
      r3 = "onGestureHandlerEvent";
      r3 = Reflect.apply(r4, r6, [r3, r5]);
      r2[3] = r3;
      r4 = r1.DeviceEventEmitter;
      r3 = r4.addListener;
      r1 = "onGestureHandlerStateChange";
      r1 = Reflect.apply(r3, r4, [r1, r5]);
      r2[4] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11557 · stopListening
  function make11557(env) {
    return H.capture(function stopListening() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[3];
      if (r3) {
        r2 = r3.remove;
        r2 = Reflect.apply(r2, r3, []);
        r0 = null;
        r1[3] = r0;
      }
      r3 = r1[4];
      if (r3) {
        r2 = r3.remove;
        r2 = Reflect.apply(r2, r3, []);
        r0 = null;
        r1[4] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1613(void 0);
};
