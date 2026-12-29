// Metro 898 · startScreenTransition
module.exports = function(H) {
  // F899
  function make899(env) {
    return H.capture(function module898(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r7 = metroRequire;
      r5 = exports;
      r4 = dependencies;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r5, r8, r6]);
      r2 = void 0;
      r5.finishScreenTransition = r2;
      r5.startScreenTransition = r2;
      r8 = [];
      r6 = {code: "(function startScreenTransition_Pnpm_animationManagerTs1(screenTransitionConfig){let[applyStyle]=this.__closure;const{stackTag:stackTag,sharedEvent:sharedEvent}=screenTransitionConfig;sharedEvent.addListener(stackTag,function(){applyStyle(screenTransitionConfig,sharedEvent.value);});})"};
      r8[0] = r6;
      r6 = r4[0];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.applyStyle;
      r8[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r11 = r8;
      r9 = H.begin(r11);
      r8 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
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
      r6[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r6 = make20979(r6);
      r9 = [];
      r9[0] = r10;
      r6.__closure = r9;
      r0 = 1769952570137.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r5.startScreenTransition = r6;
      r9 = [];
      r6 = {code: "(function getLockAxis_Pnpm_animationManagerTs2(goBackGesture){if(['swipeRight','swipeLeft','horizontalSwipe'].includes(goBackGesture)){return'x';}else if(['swipeUp','swipeDown','verticalSwipe'].includes(goBackGesture)){return'y';}return undefined;})"};
      r9[0] = r6;
      r6 = r9;
      r8 = H.begin(r6);
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = make20980(r2);
      r0 = 10944975953983.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r6 = [];
      r9 = {code: "(function finishScreenTransition_Pnpm_animationManagerTs3(screenTransitionConfig){let[getLockAxis,getSwipeSimulator]=this.__closure;const{stackTag:stackTag,sharedEvent:sharedEvent,goBackGesture:goBackGesture}=screenTransitionConfig;sharedEvent.removeListener(stackTag);const lockAxis=getLockAxis(goBackGesture);const step=getSwipeSimulator(sharedEvent.value,screenTransitionConfig,lockAxis);step();})"};
      r6[0] = r9;
      r6[1] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.getSwipeSimulator;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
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
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20981(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 7933049368596.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.finishScreenTransition = r4;
      return r2;
    }, env);
  }

  // F20979 · startScreenTransition
  function make20979(env) {
    return H.capture(function startScreenTransition(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_stackTag = arg1.stackTag;
      const get_sharedEvent = arg1.sharedEvent;
      scope[1] = get_sharedEvent;
      const get_addListener = get_sharedEvent.addListener;
      const value = make31051(scope);
      Reflect.apply(get_addListener, get_sharedEvent, [get_stackTag, value]);
      return void 0;
    }, env);
  }

  // F20980 · getLockAxis
  function make20980(env) {
    return H.capture(function getLockAxis(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = ["swipeRight", "swipeLeft", "horizontalSwipe"];
      r1 = r2.includes;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r2 = ["swipeUp", "swipeDown", "verticalSwipe"];
        r1 = r2.includes;
        r1 = Reflect.apply(r1, r2, [r3]);
        if (!(r1)) {
          r0 = void 0;
          return r0;
        }
        r1 = "y";
        return r1;
      }
      r1 = "x";
      return r1;
    }, env);
  }

  // F20981 · finishScreenTransition
  function make20981(env) {
    return H.capture(function finishScreenTransition(arg1) {
      "use strict";
      const get_stackTag = arg1.stackTag;
      const get_sharedEvent = arg1.sharedEvent;
      const get_goBackGesture = arg1.goBackGesture;
      const get_removeListener = get_sharedEvent.removeListener;
      Reflect.apply(get_removeListener, get_sharedEvent, [get_stackTag]);
      const value = env[0];
      const value2 = value(get_goBackGesture);
      const value3 = env[1];
      const get_value = get_sharedEvent.value;
      const value4 = value3(get_value, arg1, value2);
      value4();
      return void 0;
    }, env);
  }

  // F31051
  function make31051(env) {
    return H.capture(function fn31051() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      value(value2, get_value);
      return void 0;
    }, env);
  }

  return make899(void 0);
};
