// Metro 899 · applyStyleForBelowTopScreen
module.exports = function(H) {
  // F900
  function make900(env) {
    return H.capture(function module899(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.applyStyle = r2;
      r5.applyStyleForBelowTopScreen = r2;
      r7 = [];
      r4 = {code: "(function createViewDescriptor_Pnpm_styleUpdaterTs1(screenId){return{shadowNodeWrapper:screenId};})"};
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
      r4 = dependencies;
      r9 = make20982(r2);
      r0 = 10842686220160.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r6 = [];
      r7 = {code: "(function applyStyleForTopScreen_Pnpm_styleUpdaterTs2(screenTransitionConfig,event){let[createViewDescriptor,updateProps]=this.__closure;const{screenDimensions:screenDimensions,topScreenId:topScreenId,screenTransition:screenTransition}=screenTransitionConfig;const{topScreenStyle:computeTopScreenStyle}=screenTransition;const topScreenStyle=computeTopScreenStyle(event,screenDimensions);const topScreenDescriptor={value:[createViewDescriptor(topScreenId)]};updateProps(topScreenDescriptor,topScreenStyle,undefined);})"};
      r6[0] = r7;
      r6[1] = r9;
      r7 = r4[0];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.updateProps;
      r6[2] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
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
      r7[0] = r12;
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
      r7[1] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r7 = make20983(r7);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r7.__closure = r10;
      r0 = 13369011521969.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r10 = {code: "(function applyStyleForBelowTopScreen_Pnpm_styleUpdaterTs3(screenTransitionConfig,event){let[createViewDescriptor,updateProps]=this.__closure;const{screenDimensions:screenDimensions,belowTopScreenId:belowTopScreenId,screenTransition:screenTransition}=screenTransitionConfig;const{belowTopScreenStyle:computeBelowTopScreenStyle}=screenTransition;const belowTopScreenStyle=computeBelowTopScreenStyle(event,screenDimensions);const belowTopScreenDescriptor={value:[createViewDescriptor(belowTopScreenId)]};updateProps(belowTopScreenDescriptor,belowTopScreenStyle,undefined);})"};
      r6[0] = r10;
      r6[1] = r9;
      r4 = r4[0];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.updateProps;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r11 = r6;
      r8 = H.begin(r11);
      r6 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r4[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make20984(r4);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r4.__closure = r8;
      r0 = 15881372991843.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.applyStyleForBelowTopScreen = r4;
      r6 = [];
      r8 = {code: "(function applyStyle_Pnpm_styleUpdaterTs4(screenTransitionConfig,event){let[applyStyleForTopScreen,applyStyleForBelowTopScreen]=this.__closure;applyStyleForTopScreen(screenTransitionConfig,event);applyStyleForBelowTopScreen(screenTransitionConfig,event);})"};
      r6[0] = r8;
      r6[1] = r7;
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
      r4 = make20985(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 6907100812805.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.applyStyle = r4;
      return r2;
    }, env);
  }

  // F20982 · createViewDescriptor
  function make20982(env) {
    return H.capture(function createViewDescriptor(arg1) {
      "use strict";
      const value = {shadowNodeWrapper: null};
      value.shadowNodeWrapper = arg1;
      return value;
    }, env);
  }

  // F20983 · applyStyleForTopScreen
  function make20983(env) {
    return H.capture(function applyStyleForTopScreen(arg1, arg2) {
      "use strict";
      const get_screenDimensions = arg1.screenDimensions;
      const get_topScreenId = arg1.topScreenId;
      const get_screenTransition = arg1.screenTransition;
      const get_topScreenStyle = get_screenTransition.topScreenStyle;
      const value = get_topScreenStyle(arg2, get_screenDimensions);
      const value2 = {value: null};
      const value3 = env[0];
      const value4 = value3(get_topScreenId);
      const value5 = [];
      value5[0] = value4;
      value2.value = value5;
      const value6 = env[1];
      value6(value2, value, void 0);
      return void 0;
    }, env);
  }

  // F20984 · applyStyleForBelowTopScreen
  function make20984(env) {
    return H.capture(function applyStyleForBelowTopScreen(arg1, arg2) {
      "use strict";
      const get_screenDimensions = arg1.screenDimensions;
      const get_belowTopScreenId = arg1.belowTopScreenId;
      const get_screenTransition = arg1.screenTransition;
      const get_belowTopScreenStyle = get_screenTransition.belowTopScreenStyle;
      const value = get_belowTopScreenStyle(arg2, get_screenDimensions);
      const value2 = {value: null};
      const value3 = env[0];
      const value4 = value3(get_belowTopScreenId);
      const value5 = [];
      value5[0] = value4;
      value2.value = value5;
      const value6 = env[1];
      value6(value2, value, void 0);
      return void 0;
    }, env);
  }

  // F20985 · applyStyle
  function make20985(env) {
    return H.capture(function applyStyle(arg1, arg2) {
      "use strict";
      const value = env[0];
      value(arg1, arg2);
      const value2 = env[1];
      value2(arg1, arg2);
      return void 0;
    }, env);
  }

  return make900(void 0);
};
