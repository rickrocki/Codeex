// Metro 650 · processAspectRatio
module.exports = function(H) {
  // F651
  function make651(env) {
    return H.capture(function module650(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.ERROR_MESSAGES = r2;
      r5.processAspectRatio = r2;
      r5.processGap = r2;
      r7 = [];
      r4 = {code: "(function unsupportedAspectRatio_Pnpm_othersTs1(ratio){return\"Unsupported aspect ratio: \"+ratio+\". Expected a number or a string in \\\"a/b\\\" format.\";})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = {unsupportedAspectRatio: null};
      r6 = make20376(r2);
      r0 = 11909462569591.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r4.unsupportedAspectRatio = r6;
      r5.ERROR_MESSAGES = r4;
      r6 = [];
      r7 = {code: "(function pnpm_othersTs2(value){let[ERROR_MESSAGES]=this.__closure;if(typeof value==='number'||!isNaN(+value)){return+value;}else if(typeof value==='string'){const parts=value.split('/');if(parts.length===2){const numerator=parseFloat(parts[0]);const denominator=parseFloat(parts[1]);if(!isNaN(numerator)&&!isNaN(denominator)&&denominator!==0){return numerator/denominator;}}}throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.unsupportedAspectRatio(value));})"};
      r6[0] = r7;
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
      r4 = make20377(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 15312592088284.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processAspectRatio = r4;
      r7 = [];
      r4 = {code: "(function pnpm_othersTs3(value){return{rowGap:value,columnGap:value};})"};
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
      r4 = make20378(r2);
      r0 = 11698905069776.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processGap = r4;
      return r2;
    }, env);
  }

  // F20376 · unsupportedAspectRatio
  function make20376(env) {
    return H.capture(function unsupportedAspectRatio(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Unsupported aspect ratio: ", [arg1, ". Expected a number or a string in \"a/b\" format."]);
    }, env);
  }

  // F20377 · pnpm_othersTs2
  function make20377(env) {
    return H.capture(function pnpm_othersTs2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(typeof r2 === "number")) {
        r3 = globalThis;
        r4 = H.globalValue("isNaN");
        r0 = +r2;
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r0]);
        if (r4) {
          if (!(!(typeof r2 === "string"))) {
            r5 = r2.split;
            r4 = "/";
            r4 = Reflect.apply(r5, r2, [r4]);
            r5 = r4.length;
            r0 = 2;
            if (!(!(r5 === r0))) {
              r6 = H.globalValue("parseFloat");
              r5 = r4[0];
              r5 = Reflect.apply(r6, r1, [r5]);
              r6 = H.globalValue("parseFloat");
              r4 = r4[1];
              r4 = Reflect.apply(r6, r1, [r4]);
              r6 = H.globalValue("isNaN");
              r6 = Reflect.apply(r6, r1, [r5]);
              if (!(r6)) {
                r6 = H.globalValue("isNaN");
                r6 = Reflect.apply(r6, r1, [r4]);
                if (!(r6)) {
                  r0 = 0;
                  if (!(r4 === r0)) {
                    r4 = r5 / r4;
                    return r4;
                  }
                }
              }
            }
          }
          r4 = env;
          r5 = H.globalValue("Error");
          r6 = r4[0];
          r4 = r6.unsupportedAspectRatio;
          r6 = Reflect.apply(r4, r6, [r2]);
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = "[Reanimated] ";
          r7 = Reflect.apply(r4, r3, [r6]);
          r4 = void 0;
          r8 = r4;
          r3 = Reflect.construct(r5, [r7]);
          r3 = H.isObject(r3) ? r3 : r4;
          throw r3;
        }
      }
      r0 = +r2;
      return r0;
    }, env);
  }

  // F20378 · pnpm_othersTs3
  function make20378(env) {
    return H.capture(function pnpm_othersTs3(arg1) {
      "use strict";
      const value = {rowGap: null, columnGap: null};
      value.rowGap = arg1;
      value.columnGap = arg1;
      return value;
    }, env);
  }

  return make651(void 0);
};
