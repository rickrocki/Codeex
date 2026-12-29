// Metro 837 · filterCSSAndStyleProperties
module.exports = function(H) {
  // F838
  function make838(env) {
    return H.capture(function module837(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.filterCSSAndStyleProperties = make7195(scope);
      exports.splitCSSCallbacks = make7196(scope);
      return void 0;
    }, env);
  }

  // F7195 · filterCSSAndStyleProperties
  function make7195(env) {
    return H.capture(function filterCSSAndStyleProperties(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r17 = arg1;
            r12 = {};
            r8 = {};
            r6 = {};
            r5 = {};
            r15 = r17;
            r13 = "transition";
            r7 = null;
            r10 = "default";
            r4 = void 0;
            r11 = r8;
            r16 = H.keys(r15); r3 = 0; r2 = r16 && r16.length;
            if (r16 === void 0) { block = 453; continue; }
          case 43:
            r18 = r8;
            r11 = r18;
            r14 = r16[r3++];
            if (r14 === void 0) { block = 453; continue; }
            r20 = r14;
            r19 = r17[r20];
            r8 = r18;
            if (r19 === r4) { block = 43; continue; }
            r22 = r9[0];
            r21 = r9[1];
            r23 = r21[0];
            r23 = Reflect.apply(r22, r4, [r23]);
            r23 = r23.isAnimationProp;
            r23 = Reflect.apply(r23, r4, [r20]);
            if (r23) { block = 441; continue; }
            r23 = r21[0];
            r23 = Reflect.apply(r22, r4, [r23]);
            r23 = r23.isTransitionProp;
            r23 = Reflect.apply(r23, r4, [r20]);
            if (r23) { block = 407; continue; }
            r23 = r21[1];
            r23 = Reflect.apply(r22, r4, [r23]);
            r23 = r23.isSharedValue;
            r23 = Reflect.apply(r23, r4, [r19]);
            r8 = r18;
            if (r23) { block = 43; continue; }
            r23 = r21[0];
            r23 = Reflect.apply(r22, r4, [r23]);
            r23 = r23.isPseudoSelectorValue;
            r23 = Reflect.apply(r23, r4, [r19]);
            if (r23) { block = 296; continue; }
            r23 = r21[2];
            r23 = Reflect.apply(r22, r4, [r23]);
            r23 = r23.isEmptyObject;
            r23 = Reflect.apply(r23, r4, [r19]);
            if (!r23) { block = 230; continue; }
            r21 = r21[2];
            r21 = Reflect.apply(r22, r4, [r21]);
            r21 = r21.isSupportedStyleProp;
            r21 = Reflect.apply(r21, r4, [r20]);
            if (r21) { block = 242; continue; }
          case 230:
            r6[r20] = r19;
            r8 = r18;
            block = 43; continue;
          case 242:
            r21 = globalThis;
            r23 = H.globalValue("Error");
            r21 = H.globalValue("HermesInternal");
            r24 = r21.concat;
            r22 = "\": an empty object is not a valid style value.";
            r21 = "[Reanimated] Invalid value for \"";
            r30 = Reflect.apply(r24, r21, [r20, r22]);
            r22 = void 0;
            r31 = r22;
            r21 = Reflect.construct(r23, [r30]);
            r21 = H.isObject(r21) ? r21 : r22;
            throw r21;
          case 296:
            r24 = r19.default;
            if (r24 === r4) { block = 309; continue; }
            r6[r20] = r24;
          case 309:
            r22 = r19;
            r8 = r18;
            r23 = H.keys(r22); r0 = 0; r1 = r23 && r23.length;
            if (r23 === void 0) { block = 43; continue; }
          case 326:
            r8 = r18;
            r21 = r23[r0++];
            if (r21 === void 0) { block = 43; continue; }
            r26 = r21;
            if (r26 === r10) { block = 326; continue; }
            r25 = r5[r26];
            if (!(r25 == r7)) { block = 381; continue; }
            r27 = {selectorStyle: null, defaultStyle: null};
            r28 = {};
            r27.selectorStyle = r28;
            r28 = {};
            r27.defaultStyle = r28;
            r5[r26] = r27;
            r25 = r27;
          case 381:
            r27 = r25.selectorStyle;
            r26 = r19[r26];
            r27[r20] = r26;
            r25 = r25.defaultStyle;
            r25[r20] = r24;
            block = 326; continue;
          case 407:
            if (r20 === r13) { block = 423; continue; }
            r18[r20] = r19;
            r8 = r18;
            block = 43; continue;
          case 423:
            r21 = {transition: null};
            r21.transition = r19;
            r8 = r21;
            block = 43; continue;
          case 441:
            r12[r20] = r19;
            r8 = r18;
            block = 43; continue;
          case 453:
            r10 = r12.animationName;
            if (r10) { block = 468; continue; }
            r14 = [];
            block = 506; continue;
          case 468:
            r8 = globalThis;
            r13 = H.globalValue("Array");
            r8 = r13.isArray;
            r13 = Reflect.apply(r8, r13, [r10]);
            r8 = r10;
            if (r13) { block = 503; continue; }
            r13 = [];
            r13[0] = r10;
            r8 = r13;
          case 503:
            r14 = r8;
          case 506:
            r8 = r14.length;
            r2 = 0;
            r8 = r8 > r2;
            if (!r8) { block = 536; continue; }
            r13 = r14.every;
            r9 = make20858(r9);
            r8 = Reflect.apply(r13, r14, [r9]);
          case 536:
            r9 = null;
            if (!r8) { block = 562; continue; }
            r8 = {};
            r30 = r8;
            r29 = r12;
            r12 = H.spread(r30, r29);
            H.own(r8, "animationName", r10);
            r9 = r8;
          case 562:
            r10 = globalThis;
            r12 = H.globalValue("Object");
            r8 = r12.keys;
            r8 = Reflect.apply(r8, r12, [r11]);
            r8 = r8.length;
            r4 = r8 > r2;
            r8 = null;
            if (!r4) { block = 597; continue; }
            r8 = r11;
          case 597:
            r11 = H.globalValue("Object");
            r10 = r11.keys;
            r10 = Reflect.apply(r10, r11, [r5]);
            r10 = r10.length;
            r4 = r10 > r2;
            r7 = null;
            if (!r4) { block = 630; continue; }
            r7 = r5;
          case 630:
            r5 = [];
            r5[0] = r9;
            r5[1] = r8;
            r5[2] = r7;
            r5[3] = r6;
            return r5;
        }
      }
    }, env);
  }

  // F7196 · splitCSSCallbacks
  function make7196(env) {
    return H.capture(function splitCSSCallbacks(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r8 = arg1;
              r7 = void 0;
              r13 = void 0;
              r12 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = {};
              r2 = {};
              r1 = false;
              r3 = false;
              r6 = r4[0];
              r5 = r4[1];
              r5 = r5[0];
              r5 = Reflect.apply(r6, r7, [r5]);
              r6 = r5.ANIMATION_CALLBACK_PROPS;
              r5 = r6;
              r11 = H.begin(r5);
            case 53:
              handler = -1;
              r14 = r5;
              step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
              r15 = r11;
              if (r15 === r7) { block = 102; continue; }
              handler = 95;
              r13 = r14;
              r14 = r8[r14];
              r12 = r14;
              if (r14 === r7) { block = 93; continue; }
              r15 = r13;
              r14 = r12;
              r0[r15] = r14;
              r1 = true;
            case 93:
              handler = 95;
              block = 53; continue;
            case 95:
              handler = -1;
              r5 = caught;
              H.close(r11, true);
              throw r5;
            case 102:
              handler = -1;
              r5 = r4[0];
              r4 = r4[1];
              r4 = r4[0];
              r4 = Reflect.apply(r5, r7, [r4]);
              r11 = r4.TRANSITION_CALLBACK_PROPS;
              r4 = r11;
              r5 = H.begin(r4);
            case 131:
              handler = -1;
              r11 = r4;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r12 = r5;
              if (r12 === r7) { block = 180; continue; }
              handler = 173;
              r10 = r11;
              r11 = r8[r11];
              r9 = r11;
              if (r11 === r7) { block = 171; continue; }
              r12 = r10;
              r11 = r9;
              r2[r12] = r11;
              r3 = true;
            case 171:
              handler = 173;
              block = 131; continue;
            case 173:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 180:
              handler = -1;
              r5 = r1;
              r4 = null;
              if (!r5) { block = 191; continue; }
              r4 = r0;
            case 191:
              handler = -1;
              r0 = [];
              r0[0] = r4;
              r1 = null;
              if (!r3) { block = 207; continue; }
              r1 = r2;
            case 207:
              handler = -1;
              r0[1] = r1;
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

  // F20858
  function make20858(env) {
    return H.capture(function fn20858(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = "none";
      r1 = false;
      if (!(r4 === r2)) {
        r2 = env;
        r5 = r2[0];
        r3 = r2[1];
        r2 = r3[0];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.isCSSKeyframesRule;
        r2 = Reflect.apply(r2, r0, [r4]);
        if (!(r2)) {
          r3 = r3[0];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.isCSSKeyframesObject;
          r2 = Reflect.apply(r3, r0, [r4]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make838(void 0);
};
