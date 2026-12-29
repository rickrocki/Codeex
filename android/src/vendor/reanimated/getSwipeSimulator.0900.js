// Metro 900 · getSwipeSimulator
module.exports = function(H) {
  // F901
  function make901(env) {
    return H.capture(function module900(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.getSwipeSimulator = r2;
      r7 = [];
      r4 = {code: "(function computeEasingProgress_Pnpm_swipeSimulatorTs1(startingTimestamp,distance,velocity){if(Math.abs(distance)<1){return 1;}const elapsedTime=(globalThis._getAnimationTimestamp()-startingTimestamp)/1000;const currentPosition=velocity*elapsedTime;const progress=currentPosition/distance;return progress;})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r10 = make20986(r2);
      r0 = 10823561962808.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r7 = [];
      r4 = {code: "(function easing_Pnpm_swipeSimulatorTs2(x){return 1-Math.pow(1-x,5);})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r9 = make20987(r2);
      r0 = 8547951666307.0;
      r9.__workletHash = r0;
      r9.__initData = r4;
      r7 = [];
      r4 = {code: "(function computeProgress_Pnpm_swipeSimulatorTs3(screenTransitionConfig,event,isTransitionCanceled){const screenDimensions=screenTransitionConfig.screenDimensions;const progressX=Math.abs(event.translationX/screenDimensions.width);const progressY=Math.abs(event.translationY/screenDimensions.height);const maxProgress=Math.max(progressX,progressY);const progress=isTransitionCanceled?maxProgress/2:maxProgress;return progress;})"};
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
      r8 = metroRequire;
      r7 = dependencies;
      r4 = make20988(r2);
      r0 = 3250448079420.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r11 = {code: "(function maybeScheduleNextFrame_Pnpm_swipeSimulatorTs4(step,didScreenReachDestination,screenTransitionConfig,event,isTransitionCanceled){let[computeProgress,RNScreensTurboModule]=this.__closure;if(!didScreenReachDestination){const stackTag=screenTransitionConfig.stackTag;const progress=computeProgress(screenTransitionConfig,event,isTransitionCanceled);RNScreensTurboModule.updateTransition(stackTag,progress);requestAnimationFrame(step);}else{var _screenTransitionConf;(_screenTransitionConf=screenTransitionConfig.onFinishAnimation)===null||_screenTransitionConf===void 0||_screenTransitionConf.call(screenTransitionConfig);}})"};
      r6[0] = r11;
      r6[1] = r4;
      r4 = r7[0];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.RNScreensTurboModule;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r14 = r6;
      r11 = H.begin(r14);
      r6 = r14;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      r13 = void 0;
      if (!(r1)) {
        r12 = r14;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r15 = r11;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r15 = r11;
        r3 = r15 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r14;
          r1 = r3;
        }
      }
      r4[1] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r4 = make20989(r4);
      r11 = [];
      r11[0] = r13;
      r11[1] = r12;
      r4.__closure = r11;
      r0 = 12629583605925.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r11 = {code: H.text[14]};
      r6[0] = r11;
      r0 = 400;
      r6[1] = r0;
      r6[2] = r0;
      r0 = 500;
      r6[3] = r0;
      r0 = 600;
      r6[4] = r0;
      r11 = r7[1];
      r11 = Reflect.apply(r8, r2, [r11]);
      r11 = r11.applyStyleForBelowTopScreen;
      r6[5] = r11;
      r6[6] = r10;
      r6[7] = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.applyStyle;
      r6[8] = r7;
      r6[9] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r17 = r6;
      r7 = H.begin(r17);
      r6 = r17;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r16 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r8;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r8;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r8 = r17;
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
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r17;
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
      r4[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r17;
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
      r4[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r17;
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
      r4[5] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r17;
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
      r4[6] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r18 = r7;
        r3 = r18 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[7] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
        r18 = r7;
        r3 = r18 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r17;
          r1 = r3;
        }
      }
      r4[8] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20990(r4);
      r7 = [];
      r7[0] = r16;
      r7[1] = r15;
      r7[2] = r14;
      r7[3] = r13;
      r7[4] = r12;
      r7[5] = r11;
      r7[6] = r10;
      r7[7] = r9;
      r7[8] = r8;
      r4.__closure = r7;
      r0 = 2686028074672.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.getSwipeSimulator = r4;
      return r2;
    }, env);
  }

  // F20986 · computeEasingProgress
  function make20986(env) {
    return H.capture(function computeEasingProgress(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r3 = r5.abs;
      r3 = Reflect.apply(r3, r5, [r2]);
      r1 = 1;
      if (!(r3 < r1)) {
        r5 = arg1;
        r3 = arg3;
        r6 = H.globalValue("globalThis");
        r4 = r6._getAnimationTimestamp;
        r4 = Reflect.apply(r4, r6, []);
        r4 = r4 - r5;
        r0 = 1000;
        r0 = r4 / r0;
        r0 = r3 * r0;
        r0 = r0 / r2;
        return r0;
      }
      return r1;
    }, env);
  }

  // F20987 · easing
  function make20987(env) {
    return H.capture(function easing(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_pow = global_Math.pow;
      const value = 1 - arg1;
      const value2 = Reflect.apply(get_pow, global_Math, [value, 5]);
      return 1 - value2;
    }, env);
  }

  // F20988 · computeProgress
  function make20988(env) {
    return H.capture(function computeProgress(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg2;
      r1 = arg1;
      r2 = r1.screenDimensions;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r7 = r6.translationX;
      r3 = r2.width;
      r3 = r7 / r3;
      r4 = Reflect.apply(r4, r5, [r3]);
      r5 = H.globalValue("Math");
      r3 = r5.abs;
      r6 = r6.translationY;
      r2 = r2.height;
      r2 = r6 / r2;
      r3 = Reflect.apply(r3, r5, [r2]);
      r2 = H.globalValue("Math");
      r1 = r2.max;
      r2 = Reflect.apply(r1, r2, [r4, r3]);
      r3 = arg3;
      r1 = r2;
      if (r3) {
        r0 = 2;
        r1 = r2 / r0;
      }
      return r1;
    }, env);
  }

  // F20989 · maybeScheduleNextFrame
  function make20989(env) {
    return H.capture(function maybeScheduleNextFrame(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg3;
      r1 = arg2;
      if (!(r1)) {
        r1 = env;
        r3 = arg1;
        r7 = arg4;
        r5 = arg5;
        r6 = r2.stackTag;
        r4 = r1[0];
        r0 = void 0;
        r5 = Reflect.apply(r4, r0, [r2, r7, r5]);
        r4 = r1[1];
        r1 = r4.updateTransition;
        r1 = Reflect.apply(r1, r4, [r6, r5]);
        r1 = globalThis;
        r1 = H.globalValue("requestAnimationFrame");
        r1 = Reflect.apply(r1, r0, [r3]);
      } else {
        r1 = r2.onFinishAnimation;
        r0 = null;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20990 · getSwipeSimulator
  function make20990(env) {
    return H.capture(function getSwipeSimulator(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r6 = arg1;
            r4[0] = r6;
            r3 = arg2;
            r4[1] = r3;
            r13 = arg3;
            r4[2] = r13;
            r5 = r3.screenDimensions;
            r4[3] = r5;
            r11 = globalThis;
            r8 = H.globalValue("globalThis");
            r7 = r8._getAnimationTimestamp;
            r7 = Reflect.apply(r7, r8, []);
            r4[4] = r7;
            r3 = r3.isTransitionCanceled;
            r4[5] = r3;
            r7 = {x: null, y: null};
            r8 = r6.translationX;
            r7.x = r8;
            r8 = r6.translationY;
            r7.y = r8;
            r4[6] = r7;
            r8 = {x: null, y: null};
            r12 = H.globalValue("Math");
            r10 = r12.sign;
            r9 = r6.translationX;
            r9 = Reflect.apply(r10, r12, [r9]);
            r8.x = r9;
            r10 = H.globalValue("Math");
            r9 = r10.sign;
            r6 = r6.translationY;
            r6 = Reflect.apply(r9, r10, [r6]);
            r8.y = r6;
            r4[7] = r8;
            if (r3) { block = 209; continue; }
            r6 = {x: null, y: null};
            r10 = r8.x;
            r9 = r5.width;
            r9 = r10 * r9;
            r6.x = r9;
            r9 = r8.y;
            r8 = r5.height;
            r8 = r9 * r8;
            r6.y = r8;
            block = 219; continue;
          case 209:
            r6 = {x: 0, y: 0};
          case 219:
            r9 = env;
            r8 = {x: null, y: null};
            r14 = H.globalValue("Math");
            r12 = r14.abs;
            r15 = r6.x;
            r10 = r7.x;
            r10 = r15 - r10;
            r10 = Reflect.apply(r12, r14, [r10]);
            r8.x = r10;
            r12 = H.globalValue("Math");
            r10 = r12.abs;
            r14 = r6.y;
            r6 = r7.y;
            r6 = r14 - r6;
            r6 = Reflect.apply(r10, r12, [r6]);
            r8.y = r6;
            r4[8] = r8;
            r6 = {x: false, y: false};
            r4[9] = r6;
            r6 = {x: null, y: null};
            r12 = r9[0];
            r6.x = r12;
            r6.y = r12;
            r4[10] = r6;
            r10 = "x";
            if (r13 === r10) { block = 650; continue; }
            r10 = "y";
            if (r13 === r10) { block = 603; continue; }
            r13 = H.globalValue("Math");
            r10 = r13.sqrt;
            r17 = r8.x;
            r0 = 2;
            r16 = r0;
            r2 = r17 ** r16;
            r17 = r8.y;
            r1 = r17 ** r16;
            r1 = r2 + r1;
            r14 = Reflect.apply(r10, r13, [r1]);
            r13 = H.globalValue("Math");
            r10 = r13.sqrt;
            r17 = r5.width;
            r1 = r17 ** r16;
            r17 = r5.height;
            r0 = r17 ** r16;
            r0 = r1 + r0;
            r13 = Reflect.apply(r10, r13, [r0]);
            r10 = r9[3];
            r10 = r10 * r14;
            r10 = r10 / r13;
            r10 = r12 + r10;
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r12 = r7.x;
            r13 = Reflect.apply(r13, r14, [r12]);
            r15 = H.globalValue("Math");
            r14 = r15.abs;
            r12 = r7.y;
            r12 = Reflect.apply(r14, r15, [r12]);
            if (r13 > r12) { block = 555; continue; }
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r15 = r7.x;
            r12 = r7.y;
            r12 = r15 / r12;
            r12 = Reflect.apply(r13, r14, [r12]);
            r12 = r10 * r12;
            r6.x = r12;
            r6.y = r10;
            block = 695; continue;
          case 555:
            r6.x = r10;
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r13 = r7.y;
            r7 = r7.x;
            r7 = r13 / r7;
            r7 = Reflect.apply(r11, r12, [r7]);
            r7 = r10 * r7;
            r6.y = r7;
            block = 695; continue;
          case 603:
            r0 = 0;
            r6.x = r0;
            r10 = r6.y;
            r11 = r9[2];
            r7 = r8.y;
            r11 = r11 * r7;
            r7 = r5.height;
            r7 = r11 / r7;
            r7 = r10 + r7;
            r6.y = r7;
            block = 695; continue;
          case 650:
            r0 = 0;
            r6.y = r0;
            r7 = r6.x;
            r9 = r9[1];
            r8 = r8.x;
            r8 = r9 * r8;
            r5 = r5.width;
            r5 = r8 / r5;
            r5 = r7 + r5;
            r6.x = r5;
          case 695:
            if (r3) { block = 709; continue; }
            r3 = make31053(r4);
            r4[12] = r3;
            return r3;
          case 709:
            r3 = make31052(r4);
            r4[11] = r3;
            return r3;
        }
      }
    }, env);
  }

  // F31052 · computeFrame
  function make31052(env) {
    return H.capture(function computeFrame() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = env.p;
            r9 = r4[5];
            r8 = r3[4];
            r7 = r3[8];
            r10 = r7.x;
            r5 = r3[10];
            r6 = r5.x;
            r1 = void 0;
            r11 = Reflect.apply(r9, r1, [r8, r10, r6]);
            r6 = r7.y;
            r5 = r5.y;
            r10 = Reflect.apply(r9, r1, [r8, r6, r5]);
            r8 = r3[0];
            r6 = r3[6];
            r12 = r6.x;
            r9 = r3[7];
            r13 = r9.x;
            r5 = r7.x;
            r13 = r13 * r5;
            r5 = r4[6];
            r11 = Reflect.apply(r5, r1, [r11]);
            r11 = r13 * r11;
            r11 = r12 - r11;
            r8.translationX = r11;
            r6 = r6.y;
            r11 = r9.y;
            r7 = r7.y;
            r7 = r11 * r7;
            r5 = Reflect.apply(r5, r1, [r10]);
            r5 = r7 * r5;
            r5 = r6 - r5;
            r8.translationY = r5;
            r5 = r9.x;
            r0 = 0;
            if (r5 > r0) { block = 191; continue; }
            r5 = r8.translationX;
            if (!(r5 >= r0)) { block = 219; continue; }
            r5 = r3[9];
            r2 = true;
            r5.x = r2;
            r8.translationX = r0;
            block = 219; continue;
          case 191:
            r5 = r8.translationX;
            if (!(r5 <= r0)) { block = 219; continue; }
            r5 = r3[9];
            r2 = true;
            r5.x = r2;
            r8.translationX = r0;
          case 219:
            r5 = r9.y;
            if (r5 > r0) { block = 258; continue; }
            r5 = r8.translationY;
            if (!(r5 >= r0)) { block = 286; continue; }
            r5 = r3[9];
            r2 = true;
            r5.y = r2;
            r8.translationY = r0;
            block = 286; continue;
          case 258:
            r5 = r8.translationY;
            if (!(r5 <= r0)) { block = 286; continue; }
            r5 = r3[9];
            r2 = true;
            r5.y = r2;
            r8.translationY = r0;
          case 286:
            r5 = r4[7];
            r7 = r3[1];
            r5 = Reflect.apply(r5, r1, [r7, r8]);
            r6 = r3[2];
            r5 = "x";
            if (r6 === r5) { block = 350; continue; }
            r5 = "y";
            if (r6 === r5) { block = 339; continue; }
            r5 = r3[9];
            r6 = r5.x;
            if (!r6) { block = 337; continue; }
            r6 = r5.y;
          case 337:
            block = 359; continue;
          case 339:
            r5 = r3[9];
            r6 = r5.y;
            block = 359; continue;
          case 350:
            r5 = r3[9];
            r6 = r5.x;
          case 359:
            if (!r6) { block = 416; continue; }
            r11 = r9.x;
            r5 = r3[3];
            r10 = r5.width;
            r10 = r11 * r10;
            r8.translationX = r10;
            r9 = r9.y;
            r5 = r5.height;
            r5 = r9 * r5;
            r8.translationY = r5;
            r5 = r4[4];
            r5 = Reflect.apply(r5, r1, [r7, r8]);
          case 416:
            r5 = r4[8];
            r18 = r3[11];
            r14 = r3[5];
            r19 = void 0;
            r17 = r6;
            r16 = r7;
            r15 = r8;
            r3 = Reflect.apply(r5, r19, [r18, r17, r16, r15, r14]);
            return r1;
        }
      }
    }, env);
  }

  // F31053 · _computeFrame
  function make31053(env) {
    return H.capture(function _computeFrame() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = env.p;
            r8 = r4[5];
            r7 = r3[4];
            r9 = r3[8];
            r10 = r9.x;
            r5 = r3[10];
            r6 = r5.x;
            r1 = void 0;
            r11 = Reflect.apply(r8, r1, [r7, r10, r6]);
            r6 = r9.y;
            r5 = r5.y;
            r10 = Reflect.apply(r8, r1, [r7, r6, r5]);
            r8 = r3[0];
            r7 = r3[6];
            r12 = r7.x;
            r6 = r3[7];
            r13 = r6.x;
            r5 = r9.x;
            r13 = r13 * r5;
            r5 = r4[6];
            r11 = Reflect.apply(r5, r1, [r11]);
            r11 = r13 * r11;
            r11 = r12 + r11;
            r8.translationX = r11;
            r7 = r7.y;
            r11 = r6.y;
            r9 = r9.y;
            r9 = r11 * r9;
            r5 = Reflect.apply(r5, r1, [r10]);
            r5 = r9 * r5;
            r5 = r7 + r5;
            r8.translationY = r5;
            r5 = r6.x;
            r0 = 0;
            if (r5 > r0) { block = 217; continue; }
            r10 = r8.translationX;
            r7 = r3[3];
            r5 = r7.width;
            r9 = -r5;
            r5 = r7;
            if (!(r10 <= r9)) { block = 265; continue; }
            r9 = r3[9];
            r2 = true;
            r9.x = r2;
            r9 = r7.width;
            r9 = -r9;
            r8.translationX = r9;
            r5 = r7;
            block = 265; continue;
          case 217:
            r10 = r8.translationX;
            r7 = r3[3];
            r9 = r7.width;
            r5 = r7;
            if (!(r10 >= r9)) { block = 265; continue; }
            r9 = r3[9];
            r2 = true;
            r9.x = r2;
            r9 = r7.width;
            r8.translationX = r9;
            r5 = r7;
          case 265:
            r6 = r6.y;
            if (r6 > r0) { block = 320; continue; }
            r7 = r8.translationY;
            r6 = r5.height;
            r6 = -r6;
            if (!(r7 <= r6)) { block = 358; continue; }
            r6 = r3[9];
            r2 = true;
            r6.y = r2;
            r6 = r5.height;
            r6 = -r6;
            r8.translationY = r6;
            block = 358; continue;
          case 320:
            r7 = r8.translationY;
            r6 = r5.height;
            if (!(r7 >= r6)) { block = 358; continue; }
            r6 = r3[9];
            r2 = true;
            r6.y = r2;
            r5 = r5.height;
            r8.translationY = r5;
          case 358:
            r5 = r4[7];
            r7 = r3[1];
            r5 = Reflect.apply(r5, r1, [r7, r8]);
            r6 = r4[8];
            r5 = r3[12];
            r9 = r3[9];
            r4 = r9.x;
            if (r4) { block = 397; continue; }
            r4 = r9.y;
          case 397:
            r14 = r3[5];
            r19 = void 0;
            r18 = r5;
            r17 = r4;
            r16 = r7;
            r15 = r8;
            r3 = Reflect.apply(r6, r19, [r18, r17, r16, r15, r14]);
            return r1;
        }
      }
    }, env);
  }

  return make901(void 0);
};
