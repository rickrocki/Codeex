// Metro 625 · initialUpdaterRun
module.exports = function(H) {
  // F626
  function make626(env) {
    return H.capture(function module625(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r6 = H.scope(env);
      r5 = exports;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r5, r7, r4]);
      r2 = void 0;
      r5.IN_STYLE_UPDATER = r2;
      r5.decorateAnimation = r2;
      r5.getReduceMotionForAnimation = r2;
      r5.getReduceMotionFromConfig = r2;
      r4 = make6128(r6);
      r5.initialUpdaterRun = r4;
      r5.isValidLayoutAnimationProp = r2;
      r5.recognizePrefixSuffix = r2;
      r4 = {current: false};
      r5.IN_STYLE_UPDATER = r4;
      r6[0] = r4;
      r6 = [];
      r4 = {code: "(function isValidLayoutAnimationProp_Pnpm_utilCommonTs1(prop){let[LAYOUT_ANIMATION_SUPPORTED_PROPS]=this.__closure;return prop in LAYOUT_ANIMATION_SUPPORTED_PROPS;})"};
      r6[0] = r4;
      r4 = {originX: true, originY: true, width: true, height: true, borderRadius: true, globalOriginX: true, globalOriginY: true, opacity: true, transform: true, backgroundColor: true, contentOpacity: true, sharedTransitionGeometryProgress: true, sharedTransitionClipProgress: true, clipOriginX: true, clipOriginY: true, clipWidth: true, clipHeight: true, clipBorderRadius: true};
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
      r4 = make20287(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 3692039011472.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isValidLayoutAnimationProp = r4;
      r7 = [];
      r4 = {code: "(function recognizePrefixSuffix_Pnpm_utilCommonTs2(value){if(typeof value==='string'){var _match$;const match=value.match(/([A-Za-z]*)(-?\\d*\\.?\\d*)([eE][-+]?[0-9]+)?([A-Za-z%]*)/);if(!match){throw new Error(\"[Reanimated] Couldn't parse animation value.\");}const prefix=match[1];const suffix=match[4];const number=match[2]+((_match$=match[3])!==null&&_match$!==void 0?_match$:'');return{prefix:prefix,suffix:suffix,strippedValue:parseFloat(number)};}else{return{strippedValue:value};}})"};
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
      r7 = metroRequire;
      r4 = dependencies;
      r8 = make20288(r2);
      r0 = 15666383332526.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r5.recognizePrefixSuffix = r8;
      r6 = r4[0];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.ReducedMotionManager;
      r9 = r6.uiValue;
      r6 = [];
      r10 = {code: "(function getReduceMotionFromConfig_Pnpm_utilCommonTs3(config){let[ReduceMotion,isReduceMotionOnUI]=this.__closure;return!config||config===ReduceMotion.System?isReduceMotionOnUI.value:config===ReduceMotion.Always;})"};
      r6[0] = r10;
      r10 = r4[1];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.ReduceMotion;
      r6[1] = r10;
      r6[2] = r9;
      r9 = H.scope(env);
      r9[0] = r2;
      r9[1] = r2;
      r13 = r6;
      r10 = H.begin(r13);
      r6 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r6 = r10;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r11;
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
      r9[0] = r12;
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
      r9[1] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r9 = make20289(r9);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r9.__closure = r10;
      r0 = 240605741019.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r5.getReduceMotionFromConfig = r9;
      r10 = [];
      r6 = {code: "(function getReduceMotionForAnimation_Pnpm_utilCommonTs4(config){let[getReduceMotionFromConfig]=this.__closure;if(!config){return undefined;}return getReduceMotionFromConfig(config);})"};
      r10[0] = r6;
      r10[1] = r9;
      r6 = H.scope(env);
      r6[0] = r2;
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
      r6[0] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r6 = make20290(r6);
      r11 = [];
      r11[0] = r12;
      r6.__closure = r11;
      r0 = 17394846570243.0;
      r6.__workletHash = r0;
      r6.__initData = r10;
      r5.getReduceMotionForAnimation = r6;
      r6 = [];
      r10 = {code: H.text[2]};
      r6[0] = r10;
      r6[1] = r9;
      r6[2] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.isColor;
      r6[3] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.toLinearSpace;
      r6[4] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.convertToRGBA;
      r6[5] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.clampRGBA;
      r6[6] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.rgbaArrayToRGBAColor;
      r6[7] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.toGammaSpace;
      r6[8] = r8;
      r8 = r4[3];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.prepareMatrixInterpolation;
      r6[9] = r8;
      r8 = r4[3];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.interpolateMatrix;
      r6[10] = r8;
      r4 = r4[3];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.isAffineMatrixFlat;
      r6[11] = r4;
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
      r4[9] = r2;
      r4[10] = r2;
      r19 = r6;
      r7 = H.begin(r19);
      r6 = r19;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r18 = void 0;
      if (!(r1)) {
        r8 = r19;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r8;
          r1 = r3;
        }
      }
      r4[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r8 = r19;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r8;
          r1 = r3;
        }
      }
      r4[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r8 = r19;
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
      r4[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        r8 = r19;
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
      r4[3] = r15;
      r14 = void 0;
      if (!(r1)) {
        r8 = r19;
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
      r4[4] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r19;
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
      r4[5] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r19;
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
      r4[6] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r19;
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
      r4[7] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r19;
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
      r4[8] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r19;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r20 = r7;
        r3 = r20 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[9] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r19 = step.value; } else { r7 = r19 = void 0; };
        r20 = r7;
        r3 = r20 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r19;
          r1 = r3;
        }
      }
      r4[10] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20291(r4);
      r7 = [];
      r7[0] = r18;
      r7[1] = r17;
      r7[2] = r16;
      r7[3] = r15;
      r7[4] = r14;
      r7[5] = r13;
      r7[6] = r12;
      r7[7] = r11;
      r7[8] = r10;
      r7[9] = r9;
      r7[10] = r8;
      r4.__closure = r7;
      r0 = 6668915304123.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.decorateAnimation = r4;
      return r2;
    }, env);
  }

  // F6128 · initialUpdaterRun
  function make6128(env) {
    return H.capture(function initialUpdaterRun(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[0];
              r0 = true;
              r2.current = r0;
              handler = 34;
              r1 = arg1;
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
              handler = -1;
              r1 = false;
              r2.current = r1;
              return r0;
            case 34:
              handler = -1;
              r0 = caught;
              r1 = false;
              r2.current = r1;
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

  // F20287 · isValidLayoutAnimationProp
  function make20287(env) {
    return H.capture(function isValidLayoutAnimationProp(arg1) {
      "use strict";
      const value = env[0];
      return arg1 in value;
    }, env);
  }

  // F20288 · recognizePrefixSuffix
  function make20288(env) {
    return H.capture(function recognizePrefixSuffix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      if (!(typeof r3 === "string")) {
        r1 = {strippedValue: null};
        r1.strippedValue = r3;
        return r1;
      }
      r2 = r3.match;
      r1 = new RegExp("([A-Za-z]*)(-?\\d*\\.?\\d*)([eE][-+]?[0-9]+)?([A-Za-z%]*)", "");
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r6 = "[Reanimated] Couldn't parse animation value.";
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r4 = r1[1];
      r2 = r1[4];
      r3 = r1[2];
      r1 = r1[3];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      r3 = r3 + r1;
      r1 = {prefix: null, suffix: null, strippedValue: null};
      r1.prefix = r4;
      r1.suffix = r2;
      r2 = globalThis;
      r2 = H.globalValue("parseFloat");
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      r1.strippedValue = r2;
      return r1;
    }, env);
  }

  // F20289 · getReduceMotionFromConfig
  function make20289(env) {
    return H.capture(function getReduceMotionFromConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            if (!r2) { block = 35; continue; }
            r0 = r1[0];
            r3 = r0.System;
            if (r2 === r3) { block = 35; continue; }
            r0 = r0.Always;
            r0 = r2 === r0;
            block = 44; continue;
          case 35:
            r1 = r1[1];
            r0 = r1.value;
          case 44:
            return r0;
        }
      }
    }, env);
  }

  // F20290 · getReduceMotionForAnimation
  function make20290(env) {
    return H.capture(function getReduceMotionForAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = env;
      r1 = r1[0];
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F20291 · decorateAnimation
  function make20291(env) {
    return H.capture(function decorateAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = H.scope(env);
      r2 = arg1;
      r3 = r2.onStart;
      r1[0] = r3;
      r3 = r2.onFrame;
      r1[1] = r3;
      r3 = r2.isHigherOrder;
      if (!(r3)) {
        r3 = env;
        r4 = globalThis;
        r6 = H.globalValue("Object");
        r5 = r6.assign;
        r4 = {};
        r5 = Reflect.apply(r5, r6, [r4, r2]);
        r1[2] = r5;
        r4 = "callback";
        r0 = delete r5[r4];
        r4 = make30812(r1);
        r1[3] = r4;
        r4 = make30813(r1);
        r1[4] = r4;
        r4 = ["R", "G", "B", "A"];
        r1[5] = r4;
        r4 = make30814(r1);
        r1[6] = r4;
        r4 = make30815(r1);
        r1[7] = r4;
        r4 = make30816(r1);
        r1[8] = r4;
        r3 = make30817(r3);
        r1[9] = r3;
        r3 = make30818(r1);
        r1[10] = r3;
        r0 = void 0;
        r3 = make30819(r0);
        r1[11] = r3;
        r3 = make30820(r1);
        r1[12] = r3;
        r3 = make30821(r0);
        r1[13] = r3;
        r3 = make30822(r1);
        r2.onStart = r3;
        return r0;
      }
      r1 = make30811(r1);
      r2.onStart = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30811
  function make30811(env) {
    return H.capture(function fn30811(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r1 = r5.reduceMotion;
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = env.p;
        r1 = r1[0];
        r1 = Reflect.apply(r1, r0, []);
        r5.reduceMotion = r1;
      }
      r1 = env;
      r8 = arg2;
      r7 = arg3;
      r6 = arg4;
      r1 = r1[0];
      r10 = void 0;
      r9 = r5;
      r1 = Reflect.apply(r1, r10, [r9, r8, r7, r6]);
      return r1;
    }, env);
  }

  // F30812 · prefNumberSuffOnStart
  function make30812(env) {
    return H.capture(function prefNumberSuffOnStart(arg1, arg2, arg3, arg4) {
      "use strict";
    }, env);
  }

  // F30813 · prefNumberSuffOnFrame
  function make30813(env) {
    return H.capture(function prefNumberSuffOnFrame(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = r3.strippedCurrent;
      r3.current = r1;
      r1 = env;
      r2 = r1[1];
      r0 = void 0;
      r1 = arg2;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      r2 = r3.current;
      r3.strippedCurrent = r2;
      r4 = r3.__prefix;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r2 = r3.current;
      r4 = r4 + r2;
      r2 = r3.__suffix;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r2 = r4 + r2;
      r3.current = r2;
      return r1;
    }, env);
  }

  // F30814 · colorOnStart
  function make30814(env) {
    return H.capture(function colorOnStart(arg1, arg2, arg3, arg4) {
      "use strict";
    }, env);
  }

  // F30815 · colorOnFrame
  function make30815(env) {
    return H.capture(function colorOnFrame(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = [];
      scope[2] = value;
      scope[3] = true;
      const get_nonscaledCurrent = arg1.nonscaledCurrent;
      arg1.current = get_nonscaledCurrent;
      const value2 = env[5];
      const get_forEach = value2.forEach;
      const value3 = make36038(scope);
      Reflect.apply(get_forEach, value2, [value3]);
      const get_p = env.p;
      const value4 = get_p[5];
      value4(value);
      arg1.nonscaledCurrent = value;
      const value5 = get_p[6];
      const value6 = get_p[7];
      const value7 = value6(value);
      const value8 = value5(value7);
      arg1.current = value8;
      return scope[3];
    }, env);
  }

  // F30816 · transformationMatrixOnStart
  function make30816(env) {
    return H.capture(function transformationMatrixOnStart(arg1, arg2, arg3, arg4) {
      "use strict";
    }, env);
  }

  // F30817 · transformationMatrixOnFrame
  function make30817(env) {
    return H.capture(function transformationMatrixOnFrame(arg1, arg2) {
      "use strict";
      const value = arg1[0];
      const get_onFrame = value.onFrame;
      const value2 = arg1[0];
      const value3 = Reflect.apply(get_onFrame, value, [value2, arg2]);
      const value4 = arg1[0];
      const get_current = value4.current;
      const value5 = get_current / 100;
      const value6 = env[9];
      const get_matrixInterpolation = arg1.matrixInterpolation;
      const value7 = value6(value5, get_matrixInterpolation);
      arg1.current = value7;
      return value3;
    }, env);
  }

  // F30818 · arrayOnStart
  function make30818(env) {
    return H.capture(function arrayOnStart(arg1, arg2, arg3, arg4) {
      "use strict";
    }, env);
  }

  // F30819 · arrayOnFrame
  function make30819(env) {
    return H.capture(function arrayOnFrame(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = true;
      const get_current = arg1.current;
      const get_forEach = get_current.forEach;
      const value = make36040(scope);
      Reflect.apply(get_forEach, get_current, [value]);
      return scope[2];
    }, env);
  }

  // F30820 · objectOnStart
  function make30820(env) {
    return H.capture(function objectOnStart(arg1, arg2, arg3, arg4) {
      "use strict";
    }, env);
  }

  // F30821 · objectOnFrame
  function make30821(env) {
    return H.capture(function objectOnFrame(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r10 = arg2;
            r4 = {};
            r8 = r5.current;
            r6 = true;
            r3 = true;
            r9 = H.keys(r8); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 90; continue; }
          case 25:
            r14 = r6;
            r3 = r14;
            r7 = r9[r0++];
            if (r7 === void 0) { block = 90; continue; }
            r13 = r7;
            r15 = r5[r13];
            r12 = r15.onFrame;
            r11 = r5[r13];
            r12 = Reflect.apply(r12, r15, [r11, r10]);
            r11 = r14;
            if (!r14) { block = 72; continue; }
            r11 = r12;
          case 72:
            r12 = r5[r13];
            r12 = r12.current;
            r4[r13] = r12;
            r6 = r11;
            block = 25; continue;
          case 90:
            r5.current = r4;
            return r3;
        }
      }
    }, env);
  }

  // F30822
  function make30822(env) {
    return H.capture(function fn30822(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.reduceMotion;
            r2 = void 0;
            if (!(r4 === r2)) { block = 32; continue; }
            r4 = env.p;
            r4 = r4[0];
            r4 = Reflect.apply(r4, r2, []);
            r5.reduceMotion = r4;
          case 32:
            r4 = env;
            r8 = arg2;
            r7 = arg3;
            r6 = arg4;
            r9 = r5.reduceMotion;
            if (r9) { block = 1088; continue; }
            r9 = env.p;
            r12 = r9[2];
            r10 = Reflect.apply(r12, r2, [r8]);
            if (r10) { block = 893; continue; }
            r10 = r9[10];
            r10 = Reflect.apply(r10, r2, [r8]);
            if (r10) { block = 735; continue; }
            r14 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r10 = Reflect.apply(r10, r11, [r8]);
            if (r10) { block = 649; continue; }
            if (typeof r8 === "string") { block = 357; continue; }
            if (!(typeof r8 === "object")) { block = 135; continue; }
            r3 = null;
            if (!(r8 === r3)) { block = 159; continue; }
          case 135:
            r10 = r4[0];
            r25 = void 0;
            r24 = r5;
            r23 = r8;
            r22 = r7;
            r21 = r6;
            r10 = Reflect.apply(r10, r25, [r24, r23, r22, r21]);
            return r2;
          case 159:
            r10 = r4[12];
            if (typeof r10 === "function") { block = 181; continue; }
            r24 = "Trying to call a non-function";
            r10 = H.invalid(r24);
          case 181:
            r11 = r8;
            r13 = H.keys(r11); r1 = 0; r0 = r13 && r13.length;
            if (r13 === void 0) { block = 339; continue; }
          case 195:
            r10 = r13[r1++];
            if (r10 === void 0) { block = 339; continue; }
            r20 = r10;
            r18 = H.globalValue("Object");
            r17 = r18.assign;
            r16 = r4[2];
            r15 = {};
            r15 = Reflect.apply(r17, r18, [r15, r16]);
            r5[r20] = r15;
            r16 = r5[r20];
            r15 = r5.onStart;
            r16.onStart = r15;
            r16 = r5[r20];
            r15 = r8[r20];
            r16.current = r15;
            r16 = r5[r20];
            r15 = r5.toValue;
            r15 = r15[r20];
            r16.toValue = r15;
            r19 = r5[r20];
            r18 = r19.onStart;
            r17 = r5[r20];
            r16 = r8[r20];
            r15 = void 0;
            if (!r6) { block = 315; continue; }
            r15 = r6[r20];
          case 315:
            r25 = r19;
            r24 = r17;
            r23 = r16;
            r22 = r7;
            r21 = r15;
            r15 = Reflect.apply(r18, r25, [r24, r23, r22, r21]);
            block = 195; continue;
          case 339:
            r5.current = r8;
            r10 = r4[13];
            r5.onFrame = r10;
            return r2;
          case 357:
            r10 = r4[3];
            if (typeof r10 === "function") { block = 379; continue; }
            r24 = "Trying to call a non-function";
            r10 = H.invalid(r24);
          case 379:
            r13 = r9[1];
            r11 = Reflect.apply(r13, r2, [r8]);
            r14 = r11.prefix;
            r10 = r11.suffix;
            r11 = r11.strippedValue;
            r5.__prefix = r14;
            r5.__suffix = r10;
            r5.strippedCurrent = r11;
            r10 = r5.toValue;
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.strippedValue;
            r5.current = r11;
            r5.startValue = r11;
            r5.toValue = r10;
            if (!r6) { block = 512; continue; }
            if (r6 === r5) { block = 512; continue; }
            r10 = r6.current;
            r14 = Reflect.apply(r13, r2, [r10]);
            r13 = r14.prefix;
            r10 = r14.suffix;
            r14 = r14.strippedValue;
            r6.current = r14;
            r6.__prefix = r13;
            r6.__suffix = r10;
          case 512:
            r10 = r4[0];
            r25 = void 0;
            r24 = r5;
            r23 = r11;
            r22 = r7;
            r21 = r6;
            r10 = Reflect.apply(r10, r25, [r24, r23, r22, r21]);
            r11 = r5.__prefix;
            r3 = null;
            if (!(r11 == r3)) { block = 550; continue; }
            r11 = "";
          case 550:
            r10 = r5.current;
            r11 = r11 + r10;
            r10 = r5.__suffix;
            if (!(r10 == r3)) { block = 573; continue; }
            r10 = "";
          case 573:
            r10 = r11 + r10;
            r5.current = r10;
            if (!r6) { block = 637; continue; }
            if (r6 === r5) { block = 637; continue; }
            r11 = r6.__prefix;
            if (!(r11 == r3)) { block = 604; continue; }
            r11 = "";
          case 604:
            r10 = r6.current;
            r11 = r11 + r10;
            r10 = r6.__suffix;
            if (!(r10 == r3)) { block = 627; continue; }
            r10 = "";
          case 627:
            r10 = r11 + r10;
            r6.current = r10;
          case 637:
            r10 = r4[4];
            r5.onFrame = r10;
            return r2;
          case 649:
            r10 = r4[10];
            if (typeof r10 === "function") { block = 671; continue; }
            r24 = "Trying to call a non-function";
            r10 = H.invalid(r24);
          case 671:
            r10 = H.scope(env);
            r10[0] = r5;
            r10[1] = r7;
            r10[2] = r6;
            r11 = r8.forEach;
            r10 = make36039(r10);
            r10 = Reflect.apply(r11, r8, [r10]);
            r10 = [];
            r22 = 0;
            r24 = r10;
            r23 = r8;
            r0 = H.append(r24, r23, r22);
            r5.current = r10;
            r10 = r4[11];
            r5.onFrame = r10;
            return r2;
          case 735:
            r10 = r4[8];
            if (typeof r10 === "function") { block = 757; continue; }
            r24 = "Trying to call a non-function";
            r10 = H.invalid(r24);
          case 757:
            r11 = r5.toValue;
            r10 = r9[8];
            r10 = Reflect.apply(r10, r2, [r8, r11]);
            r5.matrixInterpolation = r10;
            r10 = globalThis;
            r14 = H.globalValue("Object");
            r13 = r14.assign;
            r11 = r4[2];
            r10 = {};
            r10 = Reflect.apply(r13, r14, [r10, r11]);
            r0 = 0;
            r5[r0] = r10;
            r10 = r5[0];
            r10.current = r0;
            r10 = r5[0];
            r1 = 100;
            r10.toValue = r1;
            r14 = r5[0];
            r13 = r14.onStart;
            r11 = r5[0];
            r10 = void 0;
            if (!r6) { block = 857; continue; }
            r10 = r6[0];
          case 857:
            r25 = r14;
            r24 = r11;
            r23 = 0;
            r22 = r7;
            r21 = r10;
            r10 = Reflect.apply(r13, r25, [r24, r23, r22, r21]);
            r5.current = r8;
            r10 = r4[9];
            r5.onFrame = r10;
            return r2;
          case 893:
            r10 = r4[6];
            if (typeof r10 === "function") { block = 915; continue; }
            r24 = "Trying to call a non-function";
            r10 = H.invalid(r24);
          case 915:
            r10 = H.scope(env);
            r10[0] = r5;
            r10[1] = r7;
            r10[2] = r6;
            r11 = [];
            r10[6] = r11;
            r12 = Reflect.apply(r12, r2, [r8]);
            if (!r12) { block = 1016; continue; }
            r13 = r9[3];
            r14 = r9[4];
            r12 = r5.current;
            r12 = Reflect.apply(r14, r2, [r12]);
            r12 = Reflect.apply(r13, r2, [r12]);
            r10[4] = r12;
            r12 = Reflect.apply(r14, r2, [r8]);
            r12 = Reflect.apply(r13, r2, [r12]);
            r10[3] = r12;
            r12 = r5.toValue;
            if (!r12) { block = 1016; continue; }
            r12 = r5.toValue;
            r12 = Reflect.apply(r14, r2, [r12]);
            r12 = Reflect.apply(r13, r2, [r12]);
            r10[5] = r12;
          case 1016:
            r13 = r4[5];
            r12 = r13.forEach;
            r10 = make36037(r10);
            r10 = Reflect.apply(r12, r13, [r10]);
            r5.unroundedCurrent = r11;
            r10 = r9[5];
            r10 = Reflect.apply(r10, r2, [r11]);
            r10 = r9[6];
            r9 = r9[7];
            r9 = Reflect.apply(r9, r2, [r11]);
            r9 = Reflect.apply(r10, r2, [r9]);
            r5.current = r9;
            r9 = r4[7];
            r5.onFrame = r9;
            return r2;
          case 1088:
            r9 = r5.toValue;
            if (!(r9 === r2)) { block = 1122; continue; }
            r4 = r4[0];
            r25 = void 0;
            r24 = r5;
            r23 = r8;
            r22 = r7;
            r21 = r6;
            r4 = Reflect.apply(r4, r25, [r24, r23, r22, r21]);
            block = 1134; continue;
          case 1122:
            r4 = r5.toValue;
            r5.current = r4;
          case 1134:
            r0 = 0;
            r5.startTime = r0;
            r4 = make36041(r2);
            r5.onFrame = r4;
            return r2;
        }
      }
    }, env);
  }

  // F36037
  function make36037(env) {
    return H.capture(function fn36037(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r4 = arg1;
      r5 = arg2;
      r1 = r2[0];
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.assign;
      r3 = env.p;
      r6 = r3[2];
      r3 = {};
      r3 = Reflect.apply(r7, r8, [r3, r6]);
      r1[r4] = r3;
      r6 = r1[r4];
      r3 = r2[4];
      r3 = r3[r5];
      r6.current = r3;
      r6 = r1[r4];
      r7 = r2[5];
      r0 = void 0;
      r3 = void 0;
      if (r7) {
        r3 = r7[r5];
      }
      r6.toValue = r3;
      r9 = r1[r4];
      r8 = r9.onStart;
      r7 = r1[r4];
      r3 = r2[3];
      r6 = r3[r5];
      r5 = r2[1];
      r10 = r2[2];
      r3 = void 0;
      if (r10) {
        r3 = r10[r4];
      }
      r15 = r9;
      r14 = r7;
      r13 = r6;
      r12 = r5;
      r11 = r3;
      r3 = Reflect.apply(r8, r15, [r14, r13, r12, r11]);
      r3 = r2[6];
      r2 = r3.push;
      r1 = r1[r4];
      r1 = r1.current;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F36038
  function make36038(env) {
    return H.capture(function fn36038(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = arg1;
      r1 = r2[0];
      r7 = r1[r4];
      r6 = r7.onFrame;
      r5 = r1[r4];
      r3 = r2[1];
      r5 = Reflect.apply(r6, r7, [r5, r3]);
      r3 = r2[3];
      if (r3) {
        r3 = r5;
      }
      r2[3] = r3;
      r3 = r2[2];
      r2 = r3.push;
      r1 = r1[r4];
      r1 = r1.current;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36039
  function make36039(env) {
    return H.capture(function fn36039(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r6 = arg1;
      r8 = arg2;
      r2 = r1[0];
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r5 = r7.assign;
      r3 = env.p;
      r4 = r3[2];
      r3 = {};
      r3 = Reflect.apply(r5, r7, [r3, r4]);
      r2[r8] = r3;
      r3 = r2[r8];
      r3.current = r6;
      r4 = r2[r8];
      r3 = r2.toValue;
      r3 = r3[r8];
      r4.toValue = r3;
      r5 = r2[r8];
      r4 = r5.onStart;
      r3 = r2[r8];
      r2 = r1[1];
      r7 = r1[2];
      r0 = void 0;
      r1 = void 0;
      if (r7) {
        r1 = r7[r8];
      }
      r13 = r5;
      r12 = r3;
      r11 = r6;
      r10 = r2;
      r9 = r1;
      r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
      return r0;
    }, env);
  }

  // F36040
  function make36040(env) {
    return H.capture(function fn36040(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = arg2;
      r1 = r4[0];
      r7 = r1[r3];
      r6 = r7.onFrame;
      r5 = r1[r3];
      r2 = r4[1];
      r5 = Reflect.apply(r6, r7, [r5, r2]);
      r2 = r4[2];
      if (r2) {
        r2 = r5;
      }
      r4[2] = r2;
      r2 = r1.current;
      r1 = r1[r3];
      r1 = r1.current;
      r2[r3] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36041
  function make36041(env) {
    return H.capture(function fn36041() {
      "use strict";
      return true;
    }, env);
  }

  return make626(void 0);
};
