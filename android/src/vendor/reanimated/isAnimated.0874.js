// Metro 874 · isAnimated
module.exports = function(H) {
  // F875
  function make875(env) {
    return H.capture(function module874(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.isAnimated = r1;
      r4.shallowEqual = r1;
      r4.validateAnimatedStyles = r1;
      r6 = [];
      r3 = {code: "(function isAnimated_Pnpm_utilsTs1(prop){const isAnimated_Pnpm_utilsTs1=this._recur;if(Array.isArray(prop)){return prop.some(isAnimated_Pnpm_utilsTs1);}else if(typeof prop==='object'&&prop!==null){if(prop.onFrame!==undefined){return true;}else{return Object.values(prop).some(isAnimated_Pnpm_utilsTs1);}}return false;})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r6 = H.scope(env);
      r3 = make20926(r6);
      r6[0] = r3;
      r0 = 13904973389953.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.isAnimated = r3;
      r6 = [];
      r3 = {code: "(function shallowEqual_Pnpm_utilsTs2(a,b){const aKeys=Object.keys(a);const bKeys=Object.keys(b);if(aKeys.length!==bKeys.length){return false;}for(let i=0;i<aKeys.length;i++){if(a[aKeys[i]]!==b[aKeys[i]]){return false;}}return true;})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20927(r1);
      r0 = 7180778618090.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.shallowEqual = r3;
      r6 = [];
      r3 = {code: "(function validateAnimatedStyles_Pnpm_utilsTs3(styles){if(typeof styles!=='object'){throw new Error(\"[Reanimated] `useAnimatedStyle` has to return an object, found \"+typeof styles+\" instead.\");}else if(Array.isArray(styles)){throw new Error('[Reanimated] `useAnimatedStyle` has to return an object and cannot return static styles combined with dynamic ones. Please do merging where a component receives props.');}})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20928(r1);
      r0 = 1141515875736.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.validateAnimatedStyles = r3;
      return r1;
    }, env);
  }

  // F20926 · isAnimated
  function make20926(env) {
    return H.capture(function isAnimated(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r2 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 93; continue; }
            if (!(typeof r3 === "object")) { block = 41; continue; }
            r0 = null;
            if (!(r3 === r0)) { block = 45; continue; }
          case 41:
            r0 = false;
            return r0;
          case 45:
            r4 = r3.onFrame;
            r0 = void 0;
            if (!(r4 === r0)) { block = 89; continue; }
            r4 = H.globalValue("Object");
            r2 = r4.values;
            r5 = Reflect.apply(r2, r4, [r3]);
            r4 = r5.some;
            r2 = r1[0];
            r2 = Reflect.apply(r4, r5, [r2]);
            return r2;
          case 89:
            r0 = true;
            return r0;
          case 93:
            r2 = r3.some;
            r1 = r1[0];
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F20927 · shallowEqual
  function make20927(env) {
    return H.capture(function shallowEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = arg2;
            r4 = globalThis;
            r8 = H.globalValue("Object");
            r5 = r8.keys;
            r5 = Reflect.apply(r5, r8, [r7]);
            r8 = H.globalValue("Object");
            r4 = r8.keys;
            r4 = Reflect.apply(r4, r8, [r6]);
            r8 = r5.length;
            r4 = r4.length;
            if (!(r8 === r4)) { block = 115; continue; }
            r4 = r5.length;
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 107; continue; }
          case 71:
            r4 = r5[r0];
            r8 = r7[r4];
            r4 = r5[r0];
            r4 = r6[r4];
            r1 = r0;
            if (!(r8 === r4)) { block = 111; continue; }
            r0 = r1 + r2;
            r4 = r5.length;
            if (r0 < r4) { block = 71; continue; }
          case 107:
            r3 = true;
            return r3;
          case 111:
            r3 = false;
            return r3;
          case 115:
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  // F20928 · validateAnimatedStyles
  function make20928(env) {
    return H.capture(function validateAnimatedStyles(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      if (!(!(typeof r1 === "object"))) {
        r2 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.isArray;
        r3 = Reflect.apply(r3, r4, [r1]);
        if (!(r3)) {
          r0 = void 0;
          return r0;
        }
        r4 = H.globalValue("Error");
        r3 = void 0;
        r7 = "[Reanimated] `useAnimatedStyle` has to return an object and cannot return static styles combined with dynamic ones. Please do merging where a component receives props.";
        r8 = r3;
        r2 = Reflect.construct(r4, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Error");
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r4 = " instead.";
      r2 = "[Reanimated] `useAnimatedStyle` has to return an object, found ";
      r1 = typeof r1;
      r7 = Reflect.apply(r5, r2, [r1, r4]);
      r2 = void 0;
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  return make875(void 0);
};
