// Metro 849 · CSSManager
module.exports = function(H) {
  // F850
  function make850(env) {
    return H.capture(function module849(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.default = r0;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[2] = r4;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[2];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[3] = r4;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[3];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[4] = r4;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[5] = r1;
      r1 = make7243(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "update";
      r4 = make7244(r3);
      H.own(r5, r6, r4, false);
      r6 = "unmountCleanup";
      r4 = make7245(r0);
      H.own(r5, r6, r4, false);
      r4 = "syncCallbacks";
      r3 = make7246(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7243 · CSSManager
  function make7243(env) {
    return H.capture(function CSSManager(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = new.target;
      r1 = r1.prototype;
      r2 = arg1;
      r7 = r2.shadowNodeWrapper;
      r6 = r2.viewTag;
      r9 = r2.reactViewName;
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = "RCTView";
      }
      r8 = arguments[1];
      if (!(!(r8 === r0))) {
        r8 = "";
      }
      r2 = env;
      r1 = Object.setPrototypeOf({cssCallbacksManager: null, hadTransitionLastUpdate: false}, r1);
      r1.viewTag = r6;
      r4 = r2[0];
      r3 = r2[1];
      r5 = r3[5];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.getCompoundComponentName;
      r5 = Reflect.apply(r5, r0, [r9, r8]);
      r3 = r3[5];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.getPropsBuilder;
      r3 = Reflect.apply(r3, r0, [r5]);
      r1.propsBuilder = r3;
      r3 = r2[2];
      r3 = r3.default;
      r4 = void 0;
      r14 = r4;
      r13 = r7;
      r12 = r6;
      r11 = r5;
      r3 = Reflect.construct(r3, [r13, r12, r11]);
      r3 = H.isObject(r3) ? r3 : r4;
      r1.cssAnimationsManager = r3;
      r3 = r2[5];
      r3 = r3.default;
      r4 = void 0;
      r14 = r4;
      r13 = r7;
      r12 = r6;
      r3 = Reflect.construct(r3, [r13, r12]);
      r3 = H.isObject(r3) ? r3 : r4;
      r1.cssTransitionsManager = r3;
      r2 = r2[4];
      r4 = r2.default;
      r11 = r1.propsBuilder;
      r3 = void 0;
      r14 = r3;
      r13 = r7;
      r12 = r6;
      r10 = r5;
      r2 = Reflect.construct(r4, [r13, r12, r11, r10]);
      r2 = H.isObject(r2) ? r2 : r3;
      r1.cssPseudoStylesManager = r2;
      return r1;
    }, env);
  }

  // F7244 · update
  function make7244(env) {
    return H.capture(function update(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arguments[1];
            r1 = void 0;
            if (!(r10 === r1)) { block = 11; continue; }
            r10 = {};
          case 11:
            r3 = env;
            r6 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r3 = r4[6];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.filterCSSAndStyleProperties;
            r6 = Reflect.apply(r3, r1, [r6]);
            r8 = r6;
            r3 = H.begin(r8);
            r6 = r8;
            step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
            r7 = r3;
            r0 = r7 === r1;
            r9 = void 0;
            if (r0) { block = 73; continue; }
            r9 = r6;
          case 73:
            r7 = void 0;
            if (r0) { block = 106; continue; }
            r6 = r8;
            step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
            r11 = r3;
            r2 = r11 === r1;
            r7 = void 0;
            r0 = r2;
            if (r2) { block = 106; continue; }
            r7 = r6;
            r0 = r2;
          case 106:
            r6 = void 0;
            if (r0) { block = 139; continue; }
            r11 = r8;
            step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
            r12 = r3;
            r2 = r12 === r1;
            r6 = void 0;
            r0 = r2;
            if (r2) { block = 139; continue; }
            r6 = r11;
            r0 = r2;
          case 139:
            r15 = void 0;
            if (r0) { block = 169; continue; }
            step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
            r11 = r3;
            r2 = r11 === r1;
            r15 = void 0;
            r0 = r2;
            if (r2) { block = 169; continue; }
            r15 = r8;
            r0 = r2;
          case 169:
            if (r0) { block = 175; continue; }
            H.close(r3, false);
          case 175:
            r3 = this;
            r11 = r3.cssAnimationsManager;
            r8 = r11.hasAttachedAnimations;
            r12 = Reflect.apply(r8, r11, []);
            r8 = r4[6];
            r8 = Reflect.apply(r5, r1, [r8]);
            r8 = r8.splitCSSCallbacks;
            r10 = Reflect.apply(r8, r1, [r10]);
            r13 = r10;
            r8 = H.begin(r13);
            r10 = r13;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r11 = r8;
            r0 = r11 === r1;
            r11 = void 0;
            if (r0) { block = 242; continue; }
            r11 = r10;
          case 242:
            r10 = void 0;
            if (r0) { block = 272; continue; }
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r14 = r8;
            r2 = r14 === r1;
            r10 = void 0;
            r0 = r2;
            if (r2) { block = 272; continue; }
            r10 = r13;
            r0 = r2;
          case 272:
            if (r0) { block = 278; continue; }
            H.close(r8, false);
          case 278:
            r0 = null;
            r2 = r9 !== r0;
            r0 = r7 !== r0;
            r8 = r3.syncCallbacks;
            r10 = Reflect.apply(r8, r3, [r11, r10]);
            r8 = r10.animationEventMask;
            r14 = r10.transitionEventMask;
            if (r2) { block = 352; continue; }
            if (r0) { block = 352; continue; }
            if (r12) { block = 352; continue; }
            r10 = r4[5];
            r10 = Reflect.apply(r5, r1, [r10]);
            r11 = r10.IS_ANDROID;
            r10 = void 0;
            if (!r11) { block = 369; continue; }
            r11 = r3.hadTransitionLastUpdate;
            r10 = void 0;
            if (!r11) { block = 369; continue; }
          case 352:
            r13 = r3.propsBuilder;
            r11 = r13.build;
            r10 = Reflect.apply(r11, r13, [r15]);
          case 369:
            r13 = r3.cssTransitionsManager;
            r11 = r13.update;
            r11 = Reflect.apply(r11, r13, [r7, r10, r14]);
            if (!r10) { block = 448; continue; }
            if (r2) { block = 421; continue; }
            if (r12) { block = 421; continue; }
            r12 = r4[5];
            r12 = Reflect.apply(r5, r1, [r12]);
            r12 = r12.IS_ANDROID;
            if (!r12) { block = 448; continue; }
            if (r0) { block = 421; continue; }
            if (!r11) { block = 448; continue; }
          case 421:
            r4 = r4[7];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.setViewStyle;
            r4 = r3.viewTag;
            r4 = Reflect.apply(r5, r1, [r4, r10]);
          case 448:
            r5 = r3.cssAnimationsManager;
            r4 = r5.update;
            r4 = Reflect.apply(r4, r5, [r9, r8]);
            r5 = r3.cssPseudoStylesManager;
            r4 = r5.update;
            r4 = Reflect.apply(r4, r5, [r6, r7]);
            r3.hadTransitionLastUpdate = r0;
            return r1;
        }
      }
    }, env);
  }

  // F7245 · unmountCleanup
  function make7245(env) {
    return H.capture(function unmountCleanup() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r3 = r1.cssCallbacksManager;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.retire;
        r2 = Reflect.apply(r2, r3, []);
      }
      r3 = r1.cssAnimationsManager;
      r2 = r3.unmountCleanup;
      r2 = Reflect.apply(r2, r3, []);
      r3 = r1.cssTransitionsManager;
      r2 = r3.unmountCleanup;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r1.cssPseudoStylesManager;
      r1 = r2.unmountCleanup;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7246 · syncCallbacks
  function make7246(env) {
    return H.capture(function syncCallbacks(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r4 = arg1;
      r3 = arg2;
      r0 = r1.cssCallbacksManager;
      if (!(r0)) {
        if (!(r4)) {
          if (!(r3)) {
            r0 = {animationEventMask: 0, transitionEventMask: 0};
            return r0;
          }
        }
        r0 = env;
        r0 = r0[3];
        r5 = r0.default;
        r6 = r1.viewTag;
        r2 = void 0;
        r7 = r2;
        r0 = Reflect.construct(r5, [r6]);
        r0 = H.isObject(r0) ? r0 : r2;
        r1.cssCallbacksManager = r0;
      }
      r2 = r1.cssCallbacksManager;
      r0 = r2.syncAnimationCallbacks;
      r0 = Reflect.apply(r0, r2, [r4]);
      r2 = r1.cssCallbacksManager;
      r0 = r2.syncTransitionCallbacks;
      r0 = Reflect.apply(r0, r2, [r3]);
      r0 = {animationEventMask: null, transitionEventMask: null};
      r3 = r1.cssCallbacksManager;
      r2 = r3.getAnimationEventMask;
      r2 = Reflect.apply(r2, r3, []);
      r0.animationEventMask = r2;
      r2 = r1.cssCallbacksManager;
      r1 = r2.getTransitionEventMask;
      r1 = Reflect.apply(r1, r2, []);
      r0.transitionEventMask = r1;
      return r0;
    }, env);
  }

  return make850(void 0);
};
