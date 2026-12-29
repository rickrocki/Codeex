// Metro 866 · initializeLayoutAnimationsManager
module.exports = function(H) {
  // F867
  function make867(env) {
    return H.capture(function module866(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r7 = H.scope(env);
      r6 = global;
      r7[0] = r6;
      r11 = metroRequire;
      r7[1] = r11;
      r8 = exports;
      r10 = dependencies;
      r7[2] = r10;
      r6 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r12, r13, [r8, r9, r6]);
      r6 = make7330(r7);
      r8.initializeLayoutAnimationsManager = r6;
      r6 = [];
      r8 = {code: "(function makeMutableUI_Pnpm_animationsManagerNativeTs1(initial){let[mutableHostDecorator]=this.__closure;return mutableHostDecorator({value:initial});})"};
      r6[0] = r8;
      r8 = r10[0];
      r3 = void 0;
      r8 = Reflect.apply(r11, r3, [r8]);
      r8 = r8.mutableHostDecorator;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r3;
      r13 = r6;
      r12 = H.begin(r13);
      r6 = r13;
      step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
      r6 = r12;
      r4 = r6 === r3;
      r6 = void 0;
      if (!(r4)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r4)) {
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r2 = r14 === r3;
        r9 = void 0;
        r4 = r2;
        if (!(r2)) {
          r9 = r13;
          r4 = r2;
        }
      }
      r8[0] = r9;
      if (!(r4)) {
        H.close(r12, false);
      }
      r13 = make20905(r8);
      r8 = [];
      r8[0] = r9;
      r13.__closure = r8;
      r1 = 1961774605498.0;
      r13.__workletHash = r1;
      r13.__initData = r6;
      r6 = r10[1];
      r6 = Reflect.apply(r11, r3, [r6]);
      r8 = r6.getStaticFeatureFlag;
      r6 = "USE_ANIMATION_BACKEND";
      r15 = Reflect.apply(r8, r3, [r6]);
      r8 = [];
      r6 = {code: "(function startObservingProgress_Pnpm_animationsManagerNativeTs2(tag,sharedValue,scheduleFlush){let[TAG_OFFSET]=this.__closure;sharedValue.addListener(tag+TAG_OFFSET,function(){global._notifyAboutProgress(tag,sharedValue.value);scheduleFlush();});})"};
      r8[0] = r6;
      r1 = 1000000000;
      r8[1] = r1;
      r6 = H.scope(r7);
      r6[0] = r3;
      r14 = r8;
      r9 = H.begin(r14);
      r8 = r14;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r8 = r9;
      r4 = r8 === r3;
      r8 = void 0;
      if (!(r4)) {
        r8 = r12;
      }
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r16 = r9;
        r2 = r16 === r3;
        r12 = void 0;
        r4 = r2;
        if (!(r2)) {
          r12 = r14;
          r4 = r2;
        }
      }
      r6[0] = r12;
      if (!(r4)) {
        H.close(r9, false);
      }
      r6 = make20906(r6);
      r9 = [];
      r9[0] = r12;
      r6.__closure = r9;
      r0 = 16048404374493.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r8 = [];
      r9 = {code: "(function removeProgressListener_Pnpm_animationsManagerNativeTs3(tag,sharedValue){let[TAG_OFFSET]=this.__closure;sharedValue.removeListener(tag+TAG_OFFSET);})"};
      r8[0] = r9;
      r8[1] = r1;
      r9 = H.scope(env);
      r9[0] = r3;
      r16 = r8;
      r12 = H.begin(r16);
      r8 = r16;
      step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
      r8 = r12;
      r4 = r8 === r3;
      r8 = void 0;
      if (!(r4)) {
        r8 = r14;
      }
      r14 = void 0;
      if (!(r4)) {
        step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
        r17 = r12;
        r2 = r17 === r3;
        r14 = void 0;
        r4 = r2;
        if (!(r2)) {
          r14 = r16;
          r4 = r2;
        }
      }
      r9[0] = r14;
      if (!(r4)) {
        H.close(r12, false);
      }
      r12 = make20907(r9);
      r9 = [];
      r9[0] = r14;
      r12.__closure = r9;
      r0 = 9549605636265.0;
      r12.__workletHash = r0;
      r12.__initData = r8;
      r8 = [];
      r9 = {code: "(function stopObservingProgress_Pnpm_animationsManagerNativeTs4(tag,sharedValue,scheduleFlush,removeView=false){let[removeProgressListener]=this.__closure;removeProgressListener(tag,sharedValue);global._notifyAboutEnd(tag,removeView);scheduleFlush();})"};
      r8[0] = r9;
      r8[1] = r12;
      r9 = H.scope(r7);
      r9[0] = r3;
      r17 = r8;
      r14 = H.begin(r17);
      r8 = r17;
      step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
      r8 = r14;
      r4 = r8 === r3;
      r8 = void 0;
      if (!(r4)) {
        r8 = r16;
      }
      r16 = void 0;
      if (!(r4)) {
        step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
        r18 = r14;
        r2 = r18 === r3;
        r16 = void 0;
        r4 = r2;
        if (!(r2)) {
          r16 = r17;
          r4 = r2;
        }
      }
      r9[0] = r16;
      if (!(r4)) {
        H.close(r14, false);
      }
      r9 = make20908(r9);
      r14 = [];
      r14[0] = r16;
      r9.__closure = r14;
      r0 = 13615757416133.0;
      r9.__workletHash = r0;
      r9.__initData = r8;
      r8 = [];
      r14 = {code: "(function warnAboutUnsupportedProps_Pnpm_animationsManagerNativeTs5(animations){let[isValidLayoutAnimationProp,logger]=this.__closure;for(const propName in animations){if(!isValidLayoutAnimationProp(propName.trim())){logger.warn(\"'\"+propName+\"' property is not officially supported for layout animations. It may not work as expected.\");}}})"};
      r8[0] = r14;
      r14 = r10[2];
      r14 = Reflect.apply(r11, r3, [r14]);
      r14 = r14.isValidLayoutAnimationProp;
      r8[1] = r14;
      r14 = r10[3];
      r14 = Reflect.apply(r11, r3, [r14]);
      r14 = r14.logger;
      r8[2] = r14;
      r14 = H.scope(env);
      r14[0] = r3;
      r14[1] = r3;
      r19 = r8;
      r16 = H.begin(r19);
      r8 = r19;
      step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
      r8 = r16;
      r4 = r8 === r3;
      r8 = void 0;
      if (!(r4)) {
        r8 = r17;
      }
      r18 = void 0;
      if (!(r4)) {
        r17 = r19;
        step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
        r20 = r16;
        r2 = r20 === r3;
        r18 = void 0;
        r4 = r2;
        if (!(r2)) {
          r18 = r17;
          r4 = r2;
        }
      }
      r14[0] = r18;
      r17 = void 0;
      if (!(r4)) {
        step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
        r20 = r16;
        r2 = r20 === r3;
        r17 = void 0;
        r4 = r2;
        if (!(r2)) {
          r17 = r19;
          r4 = r2;
        }
      }
      r14[1] = r17;
      if (!(r4)) {
        H.close(r16, false);
      }
      r14 = make20909(r14);
      r16 = [];
      r16[0] = r18;
      r16[1] = r17;
      r14.__closure = r16;
      r0 = 6042741061928.0;
      r14.__workletHash = r0;
      r14.__initData = r8;
      r8 = [];
      r16 = {code: H.text[13]};
      r8[0] = r16;
      r8[1] = r15;
      r8[2] = r1;
      r15 = r10[4];
      r15 = Reflect.apply(r11, r3, [r15]);
      r15 = r15.cancelAnimation;
      r8[3] = r15;
      r4 = false;
      r8[4] = r4;
      r15 = r10[5];
      r15 = Reflect.apply(r11, r3, [r15]);
      r15 = r15.LayoutAnimationType;
      r8[5] = r15;
      r8[6] = r14;
      r8[7] = r13;
      r8[8] = r12;
      r10 = r10[4];
      r10 = Reflect.apply(r11, r3, [r10]);
      r10 = r10.withStyleAnimation;
      r8[9] = r10;
      r8[10] = r9;
      r8[11] = r6;
      r6 = H.scope(r7);
      r6[0] = r3;
      r6[1] = r3;
      r6[2] = r3;
      r6[3] = r3;
      r6[4] = r3;
      r6[5] = r3;
      r6[6] = r3;
      r6[7] = r3;
      r6[8] = r3;
      r6[9] = r3;
      r6[10] = r3;
      r21 = r8;
      r9 = H.begin(r21);
      r8 = r21;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r10;
      }
      r20 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r20 = void 0;
        r2 = r5;
        if (!(r5)) {
          r20 = r10;
          r2 = r5;
        }
      }
      r6[0] = r20;
      r19 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r19 = void 0;
        r2 = r5;
        if (!(r5)) {
          r19 = r10;
          r2 = r5;
        }
      }
      r6[1] = r19;
      r18 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r18 = void 0;
        r2 = r5;
        if (!(r5)) {
          r18 = r10;
          r2 = r5;
        }
      }
      r6[2] = r18;
      r17 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r17 = void 0;
        r2 = r5;
        if (!(r5)) {
          r17 = r10;
          r2 = r5;
        }
      }
      r6[3] = r17;
      r16 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r16 = void 0;
        r2 = r5;
        if (!(r5)) {
          r16 = r10;
          r2 = r5;
        }
      }
      r6[4] = r16;
      r15 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r15 = void 0;
        r2 = r5;
        if (!(r5)) {
          r15 = r10;
          r2 = r5;
        }
      }
      r6[5] = r15;
      r14 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r14 = void 0;
        r2 = r5;
        if (!(r5)) {
          r14 = r10;
          r2 = r5;
        }
      }
      r6[6] = r14;
      r13 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r13 = void 0;
        r2 = r5;
        if (!(r5)) {
          r13 = r10;
          r2 = r5;
        }
      }
      r6[7] = r13;
      r12 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r5 = r11 === r3;
        r12 = void 0;
        r2 = r5;
        if (!(r5)) {
          r12 = r10;
          r2 = r5;
        }
      }
      r6[8] = r12;
      r11 = void 0;
      if (!(r2)) {
        r10 = r21;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r22 = r9;
        r5 = r22 === r3;
        r11 = void 0;
        r2 = r5;
        if (!(r5)) {
          r11 = r10;
          r2 = r5;
        }
      }
      r6[9] = r11;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r21 = step.value; } else { r9 = r21 = void 0; };
        r22 = r9;
        r5 = r22 === r3;
        r10 = void 0;
        r2 = r5;
        if (!(r5)) {
          r10 = r21;
          r2 = r5;
        }
      }
      r6[10] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r6 = make20910(r6);
      r9 = [];
      r9[0] = r20;
      r9[1] = r19;
      r9[2] = r18;
      r9[3] = r17;
      r9[4] = r16;
      r9[5] = r15;
      r9[6] = r14;
      r9[7] = r13;
      r9[8] = r12;
      r9[9] = r11;
      r9[10] = r10;
      r6.__closure = r9;
      r1 = 2541498106518.0;
      r6.__workletHash = r1;
      r6.__initData = r8;
      r7[3] = r6;
      r7[4] = r4;
      r6 = {code: "(function pnpm_animationsManagerNativeTs7(){let[createLayoutAnimationManager]=this.__closure;global.LayoutAnimationsManager=createLayoutAnimationManager();})"};
      r7[5] = r6;
      return r3;
    }, env);
  }

  // F7330 · initializeLayoutAnimationsManager
  function make7330(env) {
    return H.capture(function initializeLayoutAnimationsManager() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r4 = env;
      r1 = r4[4];
      r2 = void 0;
      if (!(r1)) {
        r6 = r4[1];
        r5 = r4[2];
        r5 = r5[6];
        r5 = Reflect.apply(r6, r2, [r5]);
        r6 = r5.runOnUISync;
        r5 = r4[5];
        r7 = [];
        r7[0] = r5;
        r5 = r4[3];
        r7[1] = r5;
        r5 = H.scope(env);
        r5[0] = r2;
        r10 = r7;
        r8 = H.begin(r10);
        r7 = r10;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r7 = r8;
        r1 = r7 === r2;
        r7 = void 0;
        if (!(r1)) {
          r7 = r9;
        }
        r9 = void 0;
        if (!(r1)) {
          step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
          r11 = r8;
          r3 = r11 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r10;
            r1 = r3;
          }
        }
        r5[0] = r9;
        if (!(r1)) {
          H.close(r8, false);
        }
        r5 = make31002(r5);
        r8 = [];
        r8[0] = r9;
        r5.__closure = r8;
        r0 = 6549623741842.0;
        r5.__workletHash = r0;
        r5.__initData = r7;
        r5 = Reflect.apply(r6, r2, [r5]);
        r1 = true;
        r4[4] = r1;
        return r2;
      }
      return r2;
    }, env);
  }

  // F20905 · makeMutableUI
  function make20905(env) {
    return H.capture(function makeMutableUI(arg1) {
      "use strict";
      const value = env[0];
      const value2 = {value: null};
      value2.value = arg1;
      return value(value2);
    }, env);
  }

  // F20906 · startObservingProgress
  function make20906(env) {
    return H.capture(function startObservingProgress(arg1, arg2, arg3) {
      "use strict";
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const get_addListener = arg2.addListener;
      const value = env[0];
      const value2 = arg1 + value;
      const value3 = make31003(scope);
      Reflect.apply(get_addListener, arg2, [value2, value3]);
      return void 0;
    }, env);
  }

  // F20907 · removeProgressListener
  function make20907(env) {
    return H.capture(function removeProgressListener(arg1, arg2) {
      "use strict";
      const get_removeListener = arg2.removeListener;
      const value = env[0];
      const value2 = arg1 + value;
      Reflect.apply(get_removeListener, arg2, [value2]);
      return void 0;
    }, env);
  }

  // F20908 · stopObservingProgress
  function make20908(env) {
    return H.capture(function stopObservingProgress(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[3];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = false;
      }
      r3 = env;
      r5 = arg1;
      r4 = arg2;
      r2 = arg3;
      r3 = r3[0];
      r3 = Reflect.apply(r3, r0, [r5, r4]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r4._notifyAboutEnd;
      r3 = Reflect.apply(r3, r4, [r5, r6]);
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F20909 · warnAboutUnsupportedProps
  function make20909(env) {
    return H.capture(function warnAboutUnsupportedProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r7 = arg1;
            r5 = globalThis;
            r4 = "' property is not officially supported for layout animations. It may not work as expected.";
            r3 = "'";
            r2 = void 0;
            r8 = H.keys(r7); r0 = 0; r1 = r8 && r8.length;
            if (r8 === void 0) { block = 97; continue; }
          case 30:
            r6 = r8[r0++];
            if (r6 === void 0) { block = 97; continue; }
            r13 = r6;
            r11 = r9[0];
            r10 = r13.trim;
            r10 = Reflect.apply(r10, r13, []);
            r10 = Reflect.apply(r11, r2, [r10]);
            if (r10) { block = 30; continue; }
            r12 = r9[1];
            r11 = r12.warn;
            r10 = H.globalValue("HermesInternal");
            r10 = r10.concat;
            r10 = Reflect.apply(r10, r3, [r13, r4]);
            r10 = Reflect.apply(r11, r12, [r10]);
            block = 30; continue;
          case 97:
            return r2;
        }
      }
    }, env);
  }

  // F20910 · createLayoutAnimationManager
  function make20910(env) {
    return H.capture(function createLayoutAnimationManager() {
      "use strict";
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_Map2 = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map2, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      scope[3] = make31004(scope);
      scope[4] = false;
      scope[5] = make31005(scope);
      const fn_stop = make31006(scope);
      scope[6] = fn_stop;
      const value5 = {start: null, stop: null};
      value5.start = make31007(scope);
      value5.stop = fn_stop;
      return value5;
    }, env);
  }

  // F31002 · pnpm_animationsManagerNativeTs7
  function make31002(env) {
    return H.capture(function pnpm_animationsManagerNativeTs7() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = value2();
      value.LayoutAnimationsManager = value3;
      return void 0;
    }, env);
  }

  // F31003
  function make31003(env) {
    return H.capture(function fn31003() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__notifyAboutProgress = value._notifyAboutProgress;
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      Reflect.apply(get__notifyAboutProgress, value, [value2, get_value]);
      const value4 = env[2];
      value4();
      return void 0;
    }, env);
  }

  // F31004 · getLayoutAnimationStartTimestamp
  function make31004(env) {
    return H.capture(function getLayoutAnimationStartTimestamp() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[2];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = env.p.p;
        r3 = r2[0];
        r2 = r3._getAnimationTimestamp;
        r2 = Reflect.apply(r2, r3, []);
        r1[2] = r2;
        r2 = globalThis;
        r4 = H.globalValue("globalThis");
        r3 = r4.requestAnimationFrameFinalizer;
        r2 = make36195(r1);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = r1[2];
      return r1;
    }, env);
  }

  // F31005 · scheduleFlush
  function make31005(env) {
    return H.capture(function scheduleFlush() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r1 = r1[0];
      if (!(r1)) {
        r1 = env;
        r0 = r1[4];
        if (!(r0)) {
          r0 = true;
          r1[4] = r0;
          r2 = globalThis;
          r3 = H.globalValue("globalThis");
          r2 = r3.requestAnimationFrameFinalizer;
          r1 = make36196(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31006 · stop
  function make31006(env) {
    return H.capture(function stop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r2 = r1[1];
              r0 = r2.get;
              r5 = Reflect.apply(r0, r2, [r3]);
              if (r5) { block = 27; continue; }
              r0 = void 0;
              return r0;
            case 27:
              handler = -1;
              r6 = r5.removeListener;
              r0 = env.p;
              r4 = r0[1];
              r4 = r3 + r4;
              r4 = Reflect.apply(r6, r5, [r4]);
              handler = 86;
              r4 = r0[2];
              r0 = void 0;
              r4 = Reflect.apply(r4, r0, [r5]);
              handler = -1;
              r5 = r1[0];
              r4 = r5.delete;
              r4 = Reflect.apply(r4, r5, [r3]);
              r4 = r2.delete;
              r4 = Reflect.apply(r4, r2, [r3]);
              return r0;
            case 86:
              handler = -1;
              r0 = caught;
              r4 = r1[0];
              r1 = r4.delete;
              r1 = Reflect.apply(r1, r4, [r3]);
              r1 = r2.delete;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F31007 · start
  function make31007(env) {
    return H.capture(function start(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = H.scope(env);
              r3 = arg1;
              r7[0] = r3;
              r11 = arg2;
              r7[1] = r11;
              r2 = void 0;
              r9 = void 0;
              r8 = void 0;
              r12 = void 0;
              r6 = void 0;
              r0 = void 0;
              r4 = void 0;
              handler = 387;
              r10 = arg3;
              r5 = arg4;
              r5 = Reflect.apply(r5, r2, [r10]);
              r9 = r5;
              r7[2] = r5;
              r5 = env.p;
              r10 = r5[3];
              if (!r10) { block = 94; continue; }
              r10 = r5[4];
              r10 = r10.SHARED_ELEMENT_TRANSITION;
              if (r11 === r10) { block = 94; continue; }
              r13 = r5[5];
              r10 = r9;
              r10 = r10.animations;
              r10 = Reflect.apply(r13, r2, [r10]);
            case 94:
              handler = 387;
              r10 = r9;
              r8 = r10.animations;
              r13 = r1[0];
              r10 = r13.get;
              r10 = Reflect.apply(r10, r13, [r3]);
              r12 = r10;
              if (!r10) { block = 168; continue; }
              r10 = r5[4];
              r10 = r10.SHARED_ELEMENT_TRANSITION;
              if (r11 === r10) { block = 168; continue; }
              r10 = {};
              r15 = r12;
              r16 = r10;
              r12 = H.spread(r16, r15);
              r12 = r9;
              r15 = r12.animations;
              r16 = r10;
              r12 = H.spread(r16, r15);
              r8 = r10;
            case 168:
              handler = 387;
              r12 = r13.set;
              r10 = r8;
              r10 = Reflect.apply(r12, r13, [r3, r10]);
              r12 = r1[1];
              r10 = r12.get;
              r10 = Reflect.apply(r10, r12, [r3]);
              r6 = r10;
              r7[3] = r10;
              if (r10 === r2) { block = 236; continue; }
              r10 = r5[7];
              r13 = r6;
              r10 = Reflect.apply(r10, r2, [r3, r13]);
              r10 = r9;
              r10 = r10.initialValues;
              r13._value = r10;
              block = 268; continue;
            case 236:
              handler = 387;
              r10 = r5[6];
              r9 = r9.initialValues;
              r10 = Reflect.apply(r10, r2, [r9]);
              r6 = r10;
              r7[3] = r10;
              r9 = r12.set;
              r9 = Reflect.apply(r9, r12, [r3, r10]);
            case 268:
              handler = 387;
              r10 = r5[8];
              r9 = r8;
              r8 = r5[4];
              r8 = r8.EXITING;
              r8 = r11 === r8;
              r7 = make36197(r7);
              r0 = Reflect.apply(r10, r2, [r9, r7, r8]);
              r8 = r5[10];
              r7 = r6;
              r5 = r1[5];
              r5 = Reflect.apply(r8, r2, [r3, r7, r5]);
              r5 = env.p.p;
              r5 = r5[0];
              r4 = r5.__frameTimestamp;
              r8 = r5.__frameTimestamp;
              r7 = null;
              if (!(r8 == r7)) { block = 360; continue; }
              r8 = r1[3];
              r7 = 0;
              r7 = Reflect.apply(r8, r7, []);
              r5.__frameTimestamp = r7;
            case 360:
              handler = 377;
              r6.value = r0;
              handler = 387;
              r0 = r4;
              r5.__frameTimestamp = r0;
              handler = -1;
              return r2;
            case 377:
              handler = 387;
              r0 = caught;
              r5.__frameTimestamp = r4;
              throw r0;
            case 387:
              handler = -1;
              r0 = caught;
              handler = 400;
              r1 = r1[6];
              r1 = Reflect.apply(r1, r2, [r3]);
              handler = -1;
              throw r0;
            case 400:
              handler = -1;
              r1 = caught;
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

  // F36195
  function make36195(env) {
    return H.capture(function fn36195() {
      "use strict";
      env[2] = void 0;
      return void 0;
    }, env);
  }

  // F36196
  function make36196(env) {
    return H.capture(function fn36196() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r0 = false;
      r1 = env;
      r1[4] = r0;
      r1 = env.p.p;
      r2 = r1[0];
      r1 = r2.__mapperRun;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r1 = r2._maybeFlushUIUpdatesQueue;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36197
  function make36197(env) {
    return H.capture(function fn36197(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r4 = arg1;
      if (r4) {
        r3 = env.p;
        r6 = r3[0];
        r5 = r6.delete;
        r7 = r2[0];
        r5 = Reflect.apply(r5, r6, [r7]);
        r6 = r3[1];
        r5 = r6.delete;
        r5 = Reflect.apply(r5, r6, [r7]);
        r9 = r2[1];
        r5 = env.p.p;
        r6 = r5[4];
        r8 = r6.EXITING;
        r6 = r5[9];
        r12 = r2[3];
        r11 = r3[5];
        r14 = void 0;
        r10 = r9 === r8;
        r13 = r7;
        r3 = Reflect.apply(r6, r14, [r13, r12, r11, r10]);
      }
      r3 = r2[2];
      r2 = r3.callback;
      if (r2) {
        r2 = r3.callback;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make867(void 0);
};
