// Metro 648 · PlatformColor
module.exports = function(H) {
  // F649
  function make649(env) {
    return H.capture(function module648(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r6 = H.scope(env);
      r8 = metroRequire;
      r6[0] = r8;
      r5 = exports;
      r7 = dependencies;
      r6[1] = r7;
      r2 = void 0;
      r4 = make6180(r2);
      r6[5] = r4;
      r4 = make6181(r6);
      r6[7] = r4;
      r4 = make6182(r6);
      r6[8] = r4;
      r9 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r5, r10, r9]);
      r5.DynamicColorIOS = r2;
      r5.ERROR_MESSAGES = r2;
      r5.PlatformColor = r2;
      r5.processColor = r2;
      r5.processColorNumber = r2;
      r5.processColorsInProps = r2;
      r5.unprocessColor = r4;
      r4 = make6183(r6);
      r5.unprocessColorsInProps = r4;
      r9 = [];
      r4 = {code: "(function PlatformColor_Pnpm_colorsTs1(...names){let[IS_IOS]=this.__closure;return IS_IOS?{semantic:names}:{resource_paths:names};})"};
      r9[0] = r4;
      r4 = r7[0];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.IS_IOS;
      r9[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r12 = r9;
      r10 = H.begin(r12);
      r9 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r4[0] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r4 = make20339(r4);
      r10 = [];
      r10[0] = r11;
      r4.__closure = r10;
      r0 = 10379678763889.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r5.PlatformColor = r4;
      r4 = [];
      r9 = {code: "(function isPlatformColorObject_Pnpm_colorsTs2(value){let[isRecord]=this.__closure;return isRecord(value)&&(Array.isArray(value.semantic)||Array.isArray(value.resource_paths));})"};
      r4[0] = r9;
      r9 = r7[1];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.isRecord;
      r4[1] = r9;
      r9 = H.scope(env);
      r9[0] = r2;
      r12 = r4;
      r11 = H.begin(r12);
      r4 = r12;
      step = H.next(r11); if (step) { r10 = step.value; } else { r11 = r10 = void 0; };
      r4 = r11;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r9[0] = r10;
      if (!(r1)) {
        H.close(r11, false);
      }
      r11 = make20340(r9);
      r9 = [];
      r9[0] = r10;
      r11.__closure = r9;
      r0 = 5343726766594.0;
      r11.__workletHash = r0;
      r11.__initData = r4;
      r6[2] = r11;
      r10 = [];
      r4 = {code: "(function DynamicColorIOS_Pnpm_colorsTs3(tuple){return{dynamic:{light:tuple.light,dark:tuple.dark,highContrastLight:tuple.highContrastLight,highContrastDark:tuple.highContrastDark}};})"};
      r10[0] = r4;
      r9 = r10;
      r4 = H.begin(r9);
      step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
      r9 = r4;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r10;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20341(r2);
      r0 = 12574859383117.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r5.DynamicColorIOS = r4;
      r4 = [];
      r9 = {code: "(function isDynamicColorObjectIOS_Pnpm_colorsTs4(value){let[isRecord]=this.__closure;return isRecord(value)&&isRecord(value.dynamic)&&'light'in value.dynamic&&'dark'in value.dynamic;})"};
      r4[0] = r9;
      r9 = r7[1];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.isRecord;
      r4[1] = r9;
      r9 = H.scope(env);
      r9[0] = r2;
      r13 = r4;
      r10 = H.begin(r13);
      r4 = r13;
      step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
      r4 = r10;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r12;
      }
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r13;
          r1 = r3;
        }
      }
      r9[0] = r12;
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = make20342(r9);
      r9 = [];
      r9[0] = r12;
      r10.__closure = r9;
      r0 = 13530379233407.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r6[3] = r10;
      r12 = [];
      r4 = {code: "(function invalidColor_Pnpm_colorsTs5(color){return\"Invalid color value: \"+JSON.stringify(color);})"};
      r12[0] = r4;
      r9 = r12;
      r4 = H.begin(r9);
      step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
      r12 = r4;
      r1 = r12 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r9;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = {code: "(function invalidProcessedColor_Pnpm_colorsTs6(color){return\"Invalid processed color value: \"+JSON.stringify(color);})"};
      r9 = {invalidColor: null, invalidProcessedColor: null, dynamicNotAvailableOnPlatform: null};
      r12 = make20343(r2);
      r0 = 10171982994499.0;
      r12.__workletHash = r0;
      r12.__initData = r13;
      r9.invalidColor = r12;
      r13 = [];
      r13[0] = r4;
      r12 = r13;
      r4 = H.begin(r12);
      step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
      r13 = r4;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r12;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = {code: "(function dynamicNotAvailableOnPlatform_Pnpm_colorsTs7(){return'DynamicColorIOS is not available on this platform.';})"};
      r12 = make20344(r2);
      r0 = 10285187193184.0;
      r12.__workletHash = r0;
      r12.__initData = r13;
      r9.invalidProcessedColor = r12;
      r13 = [];
      r13[0] = r4;
      r12 = r13;
      r4 = H.begin(r12);
      step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
      r12 = r4;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r13;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20345(r2);
      r0 = 2024579873557.0;
      r4.__workletHash = r0;
      r4.__initData = r12;
      r9.dynamicNotAvailableOnPlatform = r4;
      r5.ERROR_MESSAGES = r9;
      r6[4] = r9;
      r4 = [];
      r12 = {code: "(function processColorNumber_Pnpm_colorsTs8(value){let[processColorInitially,IS_ANDROID]=this.__closure;let normalizedColor=processColorInitially(value);if(IS_ANDROID&&typeof normalizedColor=='number'){normalizedColor=normalizedColor|0x0;}return normalizedColor;})"};
      r4[0] = r12;
      r12 = r7[2];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.processColorInitially;
      r4[1] = r12;
      r12 = r7[0];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.IS_ANDROID;
      r4[2] = r12;
      r12 = H.scope(env);
      r12[0] = r2;
      r12[1] = r2;
      r16 = r4;
      r13 = H.begin(r16);
      r4 = r16;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r4 = r13;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r14;
      }
      r15 = void 0;
      if (!(r1)) {
        r14 = r16;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r12[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r16;
          r1 = r3;
        }
      }
      r12[1] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r12 = make20346(r12);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r12.__closure = r13;
      r0 = 7493092146691.0;
      r12.__workletHash = r0;
      r12.__initData = r4;
      r5.processColorNumber = r12;
      r4 = ["light", "dark", "highContrastLight", "highContrastDark"];
      r6[6] = r4;
      r6 = [];
      r13 = {code: "(function processDynamicColorObjectIOS_Pnpm_colorsTs9(value){let[DynamicColorIOSProperties,processColorNumber]=this.__closure;const result={};for(const property of DynamicColorIOSProperties){if(value.dynamic[property]===undefined){continue;}const processed=processColorNumber(value.dynamic[property]);if(processed===null){return null;}result[property]=processed;}return{dynamic:result};})"};
      r6[0] = r13;
      r6[1] = r4;
      r6[2] = r12;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r16 = r6;
      r13 = H.begin(r16);
      r6 = r16;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r6 = r13;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r14;
      }
      r15 = void 0;
      if (!(r1)) {
        r14 = r16;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r4[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r16;
          r1 = r3;
        }
      }
      r4[1] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r4 = make20347(r4);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r4.__closure = r13;
      r0 = 15541210186829.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r13 = {code: "(function processColor_Pnpm_colorsTs10(value,context){let[processColorNumber,ValueProcessorTarget,isPlatformColorObject,isDynamicColorObjectIOS,IS_IOS,ERROR_MESSAGES,processDynamicColorObjectIOS]=this.__closure;let result=processColorNumber(value);if(result){return result;}if(result===0){if((context===null||context===void 0?void 0:context.target)===ValueProcessorTarget.CSS&&value==='transparent'){return false;}return result;}if(isPlatformColorObject(value)){return value;}if(isDynamicColorObjectIOS(value)){if(!IS_IOS){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.dynamicNotAvailableOnPlatform());}result=processDynamicColorObjectIOS(value);}if(result===null){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidColor(value));}return result;})"};
      r6[0] = r13;
      r6[1] = r12;
      r12 = r7[3];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.ValueProcessorTarget;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r10 = r7[0];
      r10 = Reflect.apply(r8, r2, [r10]);
      r10 = r10.IS_IOS;
      r6[5] = r10;
      r6[6] = r9;
      r6[7] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r17 = r6;
      r9 = H.begin(r17);
      r6 = r17;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r16 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r10;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r10;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r10;
          r1 = r3;
        }
      }
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r10;
          r1 = r3;
        }
      }
      r4[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r4[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r18 = r9;
        r3 = r18 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[5] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
        r18 = r9;
        r3 = r18 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r17;
          r1 = r3;
        }
      }
      r4[6] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make20348(r4);
      r9 = [];
      r9[0] = r16;
      r9[1] = r15;
      r9[2] = r14;
      r9[3] = r13;
      r9[4] = r12;
      r9[5] = r11;
      r9[6] = r10;
      r4.__closure = r9;
      r0 = 7789291776954.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processColor = r4;
      r6 = [];
      r9 = {code: "(function pnpm_colorsTs11(value){let[processColor]=this.__closure;return Array.isArray(value)?value.map(function(color){return processColor(color);}):processColor(value);})"};
      r6[0] = r9;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r11 = r6;
      r9 = H.begin(r11);
      r6 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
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
      r4[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make20349(r4);
      r9 = [];
      r9[0] = r10;
      r4.__closure = r9;
      r0 = 13416349437474.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r9 = {code: "(function processColorsInProps_Pnpm_colorsTs12(props){let[ColorProperties,processStylePropInPlace,processColorOrColors]=this.__closure;for(const key in props){if(!ColorProperties.includes(key))continue;processStylePropInPlace(props,key,processColorOrColors);}})"};
      r6[0] = r9;
      r9 = r7[2];
      r9 = Reflect.apply(r8, r2, [r9]);
      r9 = r9.ColorProperties;
      r6[1] = r9;
      r7 = r7[4];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.processStylePropInPlace;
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
      r4 = make20350(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 5686813343018.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processColorsInProps = r4;
      return r2;
    }, env);
  }

  // F6180 · unprocessColorNumber
  function make6180(env) {
    return H.capture(function unprocessColorNumber(arg1) {
      "use strict";
      const value = arg1 >>> 24;
      const value2 = arg1 << 8;
      const value3 = arg1 << 16;
      const value4 = arg1 << 24;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = value4 >>> 24;
      const value6 = value3 >>> 24;
      const value7 = value2 >>> 24;
      const value8 = value / 255;
      return Reflect.apply(get_concat, "rgba(", [value7, ",", value6, ",", value5, ",", value8, ")"]);
    }, env);
  }

  // F6181 · unprocessDynamicColorObjectIOS
  function make6181(env) {
    return H.capture(function unprocessDynamicColorObjectIOS(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r5 = arg1;
              r4 = void 0;
              r6 = void 0;
              r1 = {};
              r0 = r7[6];
              r3 = r0;
              r2 = H.begin(r3);
              r0 = 0;
            case 24:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 90; continue; }
              handler = 83;
              r6 = r9;
              r8 = r5.dynamic;
              r8 = r8[r9];
              if (r8 === r4) { block = 81; continue; }
              r9 = r6;
              r10 = r7[5];
              r8 = r5.dynamic;
              r8 = r8[r9];
              r8 = Reflect.apply(r10, r0, [r8]);
              r1[r9] = r8;
            case 81:
              handler = 83;
              block = 24; continue;
            case 83:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 90:
              handler = -1;
              r0 = {dynamic: null};
              r0.dynamic = r1;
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

  // F6182 · unprocessColor
  function make6182(env) {
    return H.capture(function unprocessColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r7 = arg1;
      if (!(typeof r7 === "number")) {
        r8 = env;
        r9 = r8[2];
        if (!(typeof r9 === "function")) {
          r21 = "Trying to call a non-function";
          r10 = H.invalid(r21);
        }
        r9 = H.enclosing(r9);
        r9 = r9[0];
        r5 = void 0;
        r9 = Reflect.apply(r9, r5, [r7]);
        if (r9) {
          r11 = globalThis;
          r13 = H.globalValue("Array");
          r12 = r13.isArray;
          r10 = r7.semantic;
          r10 = Reflect.apply(r12, r13, [r10]);
          if (!(r10)) {
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r11 = r7.resource_paths;
            r10 = Reflect.apply(r12, r13, [r11]);
          }
          r9 = r10;
        }
        if (!(r9)) {
          r9 = r8[3];
          if (!(typeof r9 === "function")) {
            r21 = "Trying to call a non-function";
            r10 = H.invalid(r21);
          }
          r9 = H.enclosing(r9);
          r11 = r9[0];
          r9 = Reflect.apply(r11, r5, [r7]);
          if (r9) {
            r10 = r7.dynamic;
            r9 = Reflect.apply(r11, r5, [r10]);
          }
          if (r9) {
            r11 = r7.dynamic;
            r10 = "light";
            r9 = r10 in r11;
          }
          if (r9) {
            r11 = r7.dynamic;
            r10 = "dark";
            r9 = r10 in r11;
          }
          if (!(r9)) {
            r9 = globalThis;
            r11 = H.globalValue("Error");
            r12 = r8[4];
            r10 = r12.invalidProcessedColor;
            r12 = Reflect.apply(r10, r12, [r7]);
            r9 = H.globalValue("HermesInternal");
            r10 = r9.concat;
            r9 = "[Reanimated] ";
            r21 = Reflect.apply(r10, r9, [r12]);
            r10 = void 0;
            r22 = r10;
            r9 = Reflect.construct(r11, [r21]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          }
          r10 = r8[0];
          r9 = r8[1];
          r9 = r9[0];
          r9 = Reflect.apply(r10, r5, [r9]);
          r9 = r9.IS_IOS;
          if (!(r9)) {
            r9 = globalThis;
            r11 = H.globalValue("Error");
            r12 = r8[4];
            r10 = r12.dynamicNotAvailableOnPlatform;
            r12 = Reflect.apply(r10, r12, []);
            r9 = H.globalValue("HermesInternal");
            r10 = r9.concat;
            r9 = "[Reanimated] ";
            r21 = Reflect.apply(r10, r9, [r12]);
            r10 = void 0;
            r22 = r10;
            r9 = Reflect.construct(r11, [r21]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          }
          r8 = r8[7];
          r0 = 0;
          r8 = Reflect.apply(r8, r0, [r7]);
          return r8;
        }
        return r7;
      }
      r1 = 24;
      r4 = r7 >>> r1;
      r0 = 8;
      r0 = r7 << r0;
      r2 = 16;
      r2 = r7 << r2;
      r3 = r7 << r1;
      r7 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r10 = r7.concat;
      r14 = ")";
      r8 = ",";
      r22 = "rgba(";
      r17 = r3 >>> r1;
      r19 = r2 >>> r1;
      r21 = r0 >>> r1;
      r0 = 255;
      r15 = r4 / r0;
      r20 = r8;
      r18 = r8;
      r16 = r8;
      r7 = Reflect.apply(r10, r22, [r21, r20, r19, r18, r17, r16, r15, r14]);
      return r7;
    }, env);
  }

  // F6183 · unprocessColorsInProps
  function make6183(env) {
    return H.capture(function unprocessColorsInProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r5 = r7;
            r2 = void 0;
            r3 = globalThis;
            r6 = H.keys(r5); r0 = 0; r1 = r6 && r6.length;
            if (r6 === void 0) { block = 124; continue; }
          case 21:
            r4 = r6[r0++];
            if (r4 === void 0) { block = 124; continue; }
            r10 = r4;
            r11 = r8[0];
            r9 = r8[1];
            r9 = r9[2];
            r9 = Reflect.apply(r11, r2, [r9]);
            r11 = r9.ColorProperties;
            r9 = r11.includes;
            r9 = Reflect.apply(r9, r11, [r10]);
            if (!r9) { block = 21; continue; }
            r13 = r7[r10];
            r11 = H.globalValue("Array");
            r9 = r11.isArray;
            r9 = Reflect.apply(r9, r11, [r13]);
            if (r9) { block = 103; continue; }
            r9 = r8[8];
            r9 = Reflect.apply(r9, r2, [r13]);
            block = 118; continue;
          case 103:
            r12 = r13.map;
            r11 = make20338(r8);
            r9 = Reflect.apply(r12, r13, [r11]);
          case 118:
            r7[r10] = r9;
            block = 21; continue;
          case 124:
            return r2;
        }
      }
    }, env);
  }

  // F20338
  function make20338(env) {
    return H.capture(function fn20338(arg1) {
      "use strict";
      const value = env[8];
      return value(arg1);
    }, env);
  }

  // F20339 · PlatformColor
  function make20339(env) {
    return H.capture(function PlatformColor() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = 0;
      r3 = H.rest(arguments, r4);
      r1 = env;
      r1 = r1[0];
      if (!(r1)) {
        r1 = {resource_paths: null};
        r1.resource_paths = r3;
      } else {
        r2 = {semantic: null};
        r2.semantic = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F20340 · isPlatformColorObject
  function make20340(env) {
    return H.capture(function isPlatformColorObject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r3]);
      if (r1) {
        r4 = globalThis;
        r6 = H.globalValue("Array");
        r5 = r6.isArray;
        r2 = r3.semantic;
        r2 = Reflect.apply(r5, r6, [r2]);
        if (!(r2)) {
          r5 = H.globalValue("Array");
          r4 = r5.isArray;
          r3 = r3.resource_paths;
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F20341 · DynamicColorIOS
  function make20341(env) {
    return H.capture(function DynamicColorIOS(arg1) {
      "use strict";
      const value = {dynamic: null};
      const value2 = {light: null, dark: null, highContrastLight: null, highContrastDark: null};
      const get_light = arg1.light;
      value2.light = get_light;
      const get_dark = arg1.dark;
      value2.dark = get_dark;
      const get_highContrastLight = arg1.highContrastLight;
      value2.highContrastLight = get_highContrastLight;
      const get_highContrastDark = arg1.highContrastDark;
      value2.highContrastDark = get_highContrastDark;
      value.dynamic = value2;
      return value;
    }, env);
  }

  // F20342 · isDynamicColorObjectIOS
  function make20342(env) {
    return H.capture(function isDynamicColorObjectIOS(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = env;
      r4 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r2]);
      if (r1) {
        r3 = r2.dynamic;
        r1 = Reflect.apply(r4, r0, [r3]);
      }
      if (r1) {
        r4 = r2.dynamic;
        r3 = "light";
        r1 = r3 in r4;
      }
      if (r1) {
        r3 = r2.dynamic;
        r2 = "dark";
        r1 = r2 in r3;
      }
      return r1;
    }, env);
  }

  // F20343 · invalidColor
  function make20343(env) {
    return H.capture(function invalidColor(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid color value: ", [value]);
    }, env);
  }

  // F20344 · invalidProcessedColor
  function make20344(env) {
    return H.capture(function invalidProcessedColor(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid processed color value: ", [value]);
    }, env);
  }

  // F20345 · dynamicNotAvailableOnPlatform
  function make20345(env) {
    return H.capture(function dynamicNotAvailableOnPlatform() {
      "use strict";
      return "DynamicColorIOS is not available on this platform.";
    }, env);
  }

  // F20346 · processColorNumber
  function make20346(env) {
    return H.capture(function processColorNumber(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r1 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r2[1];
      r2 = r3;
      if (r4) {
        r2 = r3;
        if (!(!(typeof r2 === "number"))) {
          r2 = r3 | 0;
        }
      }
      return r2;
    }, env);
  }

  // F20347 · processDynamicColorObjectIOS
  function make20347(env) {
    return H.capture(function processDynamicColorObjectIOS(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r5 = arg1;
              r4 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = {};
              r0 = r8[0];
              r3 = r0;
              r2 = H.begin(r3);
              r0 = null;
            case 26:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r4) { block = 115; continue; }
              handler = 108;
              r7 = r10;
              r9 = r5.dynamic;
              r9 = r9[r10];
              if (r9 === r4) { block = 106; continue; }
              r10 = r8[1];
              r11 = r5.dynamic;
              r9 = r7;
              r9 = r11[r9];
              r9 = Reflect.apply(r10, r4, [r9]);
              r6 = r9;
              if (r9 === r0) { block = 98; continue; }
              r10 = r7;
              r9 = r6;
              r1[r10] = r9;
              block = 26; continue;
            case 98:
              handler = -1;
              r9 = r2;
              H.close(r9, false);
              return r0;
            case 106:
              handler = 108;
              block = 26; continue;
            case 108:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 115:
              handler = -1;
              r0 = {dynamic: null};
              r0.dynamic = r1;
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

  // F20348 · processColor
  function make20348(env) {
    return H.capture(function processColor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r3 = r4[0];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r5]);
            if (r3) { block = 258; continue; }
            r0 = 0;
            if (r3 === r0) { block = 211; continue; }
            r6 = r4[2];
            r6 = Reflect.apply(r6, r1, [r5]);
            if (r6) { block = 209; continue; }
            r6 = r4[3];
            r7 = Reflect.apply(r6, r1, [r5]);
            r6 = r3;
            if (!r7) { block = 139; continue; }
            r7 = r4[4];
            if (r7) { block = 130; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Error");
            r10 = r4[5];
            r8 = r10.dynamicNotAvailableOnPlatform;
            r10 = Reflect.apply(r8, r10, []);
            r7 = H.globalValue("HermesInternal");
            r8 = r7.concat;
            r7 = "[Reanimated] ";
            r11 = Reflect.apply(r8, r7, [r10]);
            r8 = void 0;
            r12 = r8;
            r7 = Reflect.construct(r9, [r11]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 130:
            r7 = r4[6];
            r6 = Reflect.apply(r7, r1, [r5]);
          case 139:
            r2 = null;
            if (r6 === r2) { block = 147; continue; }
            return r6;
          case 147:
            r6 = globalThis;
            r8 = H.globalValue("Error");
            r9 = r4[5];
            r7 = r9.invalidColor;
            r9 = Reflect.apply(r7, r9, [r5]);
            r6 = H.globalValue("HermesInternal");
            r7 = r6.concat;
            r6 = "[Reanimated] ";
            r11 = Reflect.apply(r7, r6, [r9]);
            r7 = void 0;
            r12 = r7;
            r6 = Reflect.construct(r8, [r11]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 209:
            return r5;
          case 211:
            r7 = arg2;
            r2 = null;
            r2 = r7 == r2;
            r6 = void 0;
            if (r2) { block = 230; continue; }
            r6 = r7.target;
          case 230:
            r4 = r4[1];
            r4 = r4.CSS;
            if (!(r6 === r4)) { block = 252; continue; }
            r4 = "transparent";
            if (r5 === r4) { block = 254; continue; }
          case 252:
            return r3;
          case 254:
            r2 = false;
            return r2;
          case 258:
            return r3;
        }
      }
    }, env);
  }

  // F20349 · pnpm_colorsTs11
  function make20349(env) {
    return H.capture(function pnpm_colorsTs11(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r1 = r2[0];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r4]);
      } else {
        r3 = r4.map;
        r2 = make30851(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F20350 · processColorsInProps
  function make20350(env) {
    return H.capture(function processColorsInProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r4 = r6;
            r2 = void 0;
            r5 = H.keys(r4); r0 = 0; r1 = r5 && r5.length;
            if (r5 === void 0) { block = 65; continue; }
          case 19:
            r3 = r5[r0++];
            if (r3 === void 0) { block = 65; continue; }
            r10 = r3;
            r9 = r7[0];
            r8 = r9.includes;
            r8 = Reflect.apply(r8, r9, [r10]);
            if (!r8) { block = 19; continue; }
            r9 = r7[1];
            r8 = r7[2];
            r8 = Reflect.apply(r9, r2, [r6, r10, r8]);
            block = 19; continue;
          case 65:
            return r2;
        }
      }
    }, env);
  }

  // F30851
  function make30851(env) {
    return H.capture(function fn30851(arg1) {
      "use strict";
      const value = env[0];
      return value(arg1);
    }, env);
  }

  return make649(void 0);
};
