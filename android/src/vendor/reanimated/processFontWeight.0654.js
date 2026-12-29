// Metro 654 · processFontWeight
module.exports = function(H) {
  // F655
  function make655(env) {
    return H.capture(function module654(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = exports;
      r6 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r5, r7, r4]);
      r2 = void 0;
      r5.ERROR_MESSAGES = r2;
      r5.processFontWeight = r2;
      r8 = [];
      r4 = {code: "(function invalidFontWeight_Pnpm_fontTs1(weight){return\"Invalid font weight value: \"+weight;})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r8 = r4;
      r1 = r8 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r8 = metroRequire;
      r7 = dependencies;
      r4 = {invalidFontWeight: null};
      r9 = make20417(r2);
      r0 = 7682570210510.0;
      r9.__workletHash = r0;
      r9.__initData = r10;
      r4.invalidFontWeight = r9;
      r5.ERROR_MESSAGES = r4;
      r9 = H.globalValue("Set");
      r11 = H.globalValue("Object");
      r10 = r11.values;
      r6 = r7[0];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.FONT_WEIGHT_MAPPINGS;
      r15 = Reflect.apply(r10, r11, [r6]);
      r10 = void 0;
      r16 = r10;
      r9 = Reflect.construct(r9, [r15]);
      r6 = [];
      r11 = {code: "(function pnpm_fontTs2(value){let[VALID_FONT_WEIGHTS,FONT_WEIGHT_MAPPINGS,ERROR_MESSAGES]=this.__closure;const stringValue=value.toString();if(VALID_FONT_WEIGHTS.has(stringValue)){return stringValue;}if(Object.prototype.hasOwnProperty.call(FONT_WEIGHT_MAPPINGS,stringValue)){return FONT_WEIGHT_MAPPINGS[stringValue];}throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidFontWeight(value));})"};
      r6[0] = r11;
      r9 = H.isObject(r9) ? r9 : r10;
      r6[1] = r9;
      r7 = r7[0];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.FONT_WEIGHT_MAPPINGS;
      r6[2] = r7;
      r6[3] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r11 = r6;
      r7 = H.begin(r11);
      r6 = r11;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r10 = void 0;
      if (!(r1)) {
        r8 = r11;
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
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r4[2] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20418(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 3256864803236.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processFontWeight = r4;
      return r2;
    }, env);
  }

  // F20417 · invalidFontWeight
  function make20417(env) {
    return H.capture(function invalidFontWeight(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid font weight value: ", [arg1]);
    }, env);
  }

  // F20418 · pnpm_fontTs2
  function make20418(env) {
    return H.capture(function pnpm_fontTs2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = arg1;
      r0 = r6.toString;
      r0 = Reflect.apply(r0, r6, []);
      r2 = r3[0];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        r2 = globalThis;
        r1 = H.globalValue("Object");
        r1 = r1.prototype;
        r5 = r1.hasOwnProperty;
        r4 = r5.call;
        r1 = r3[1];
        if (!(r4 === Function.prototype.call)) {
          r4 = Reflect.apply(r4, r5, [r1, r0]);
        } else {
          r4 = Reflect.apply(r5, r1, [r0]);
        }
        if (!(r4)) {
          r4 = H.globalValue("Error");
          r5 = r3[2];
          r3 = r5.invalidFontWeight;
          r5 = Reflect.apply(r3, r5, [r6]);
          r2 = H.globalValue("HermesInternal");
          r3 = r2.concat;
          r2 = "[Reanimated] ";
          r8 = Reflect.apply(r3, r2, [r5]);
          r3 = void 0;
          r9 = r3;
          r2 = Reflect.construct(r4, [r8]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
        r1 = r1[r0];
        return r1;
      }
      return r0;
    }, env);
  }

  return make655(void 0);
};
