// Metro 657 · processTransform
module.exports = function(H) {
  // F658
  function make658(env) {
    return H.capture(function module657(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.ERROR_MESSAGES = r2;
      r5.processTransform = r2;
      r7 = [];
      r4 = {code: "(function invalidTransform_Pnpm_transformTs1(transform){return\"Invalid transform property: \"+transform;})"};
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
      r4 = {invalidTransform: null};
      r6 = make20424(r2);
      r0 = 10133863561085.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r4.invalidTransform = r6;
      r5.ERROR_MESSAGES = r4;
      r8 = [];
      r6 = {code: "(function parseValues_Pnpm_transformTs2(valueString){return valueString.split(',').map(function(value){const trimmedValue=value.trim();if(['deg','rad','%'].some(function(unit){return trimmedValue.endsWith(unit);})){return trimmedValue;}const numValue=parseFloat(trimmedValue);return isNaN(numValue)?trimmedValue:numValue;});})"};
      r8[0] = r6;
      r6 = r8;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r20 = metroRequire;
      r7 = dependencies;
      r19 = make20425(r2);
      r0 = 16792377556904.0;
      r19.__workletHash = r0;
      r19.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseTranslateX_Pnpm_transformTs3(values){let[isNumber,isPercentage]=this.__closure;return values.length===1&&(isNumber(values[0])||isPercentage(values[0]))?[{translateX:values[0]}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isNumber;
      r6[1] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isPercentage;
      r6[2] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r12 = r6;
      r11 = H.begin(r12);
      r6 = r12;
      step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r12;
        step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r8[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r12;
          r1 = r3;
        }
      }
      r8[1] = r9;
      if (!(r1)) {
        H.close(r11, false);
      }
      r17 = make20426(r8);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r17.__closure = r8;
      r0 = 1467157381340.0;
      r17.__workletHash = r0;
      r17.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseTranslateY_Pnpm_transformTs4(values){let[isNumber,isPercentage]=this.__closure;return values.length===1&&(isNumber(values[0])||isPercentage(values[0]))?[{translateY:values[0]}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isNumber;
      r6[1] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isPercentage;
      r6[2] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r12 = r6;
      r11 = H.begin(r12);
      r6 = r12;
      step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r12;
        step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r8[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r12;
          r1 = r3;
        }
      }
      r8[1] = r9;
      if (!(r1)) {
        H.close(r11, false);
      }
      r16 = make20427(r8);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r16.__closure = r8;
      r0 = 12094491490523.0;
      r16.__workletHash = r0;
      r16.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseTranslate_Pnpm_transformTs5(values){let[parseTranslateX,parseTranslateY]=this.__closure;var _values$;if(values.length>2){return[];}const result=parseTranslateX([values[0]]).concat(parseTranslateY([(_values$=values[1])!==null&&_values$!==void 0?_values$:0]));return result.length===2?result:[];})"};
      r6[0] = r8;
      r6[1] = r17;
      r6[2] = r16;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r12 = r6;
      r11 = H.begin(r12);
      r6 = r12;
      step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r12;
        step = H.next(r11); if (step) { r9 = step.value; } else { r11 = r9 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r8[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r12;
          r1 = r3;
        }
      }
      r8[1] = r9;
      if (!(r1)) {
        H.close(r11, false);
      }
      r18 = make20428(r8);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r18.__closure = r8;
      r0 = 428035541875.0;
      r18.__workletHash = r0;
      r18.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseScaleX_Pnpm_transformTs6(values){let[isNumber]=this.__closure;return values.length===1&&isNumber(values[0])?[{scaleX:values[0]}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isNumber;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r11 = r6;
      r10 = H.begin(r11);
      r6 = r11;
      step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
      r6 = r10;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r8[0] = r9;
      if (!(r1)) {
        H.close(r10, false);
      }
      r14 = make20429(r8);
      r8 = [];
      r8[0] = r9;
      r14.__closure = r8;
      r0 = 4770326947227.0;
      r14.__workletHash = r0;
      r14.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseScaleY_Pnpm_transformTs7(values){let[isNumber]=this.__closure;return values.length===1&&isNumber(values[0])?[{scaleY:values[0]}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isNumber;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r11 = r6;
      r10 = H.begin(r11);
      r6 = r11;
      step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
      r6 = r10;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r8[0] = r9;
      if (!(r1)) {
        H.close(r10, false);
      }
      r13 = make20430(r8);
      r8 = [];
      r8[0] = r9;
      r13.__closure = r8;
      r0 = 16489187686298.0;
      r13.__workletHash = r0;
      r13.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseScale_Pnpm_transformTs8(values){let[isNumber,parseScaleX,parseScaleY]=this.__closure;var _values$;if(values.length>2){return[];}if(values.length===1){return isNumber(values[0])?[{scale:values[0]}]:[];}const result=parseScaleX([values[0]]).concat(parseScaleY([(_values$=values[1])!==null&&_values$!==void 0?_values$:values[0]]));return result.length===2?result:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isNumber;
      r6[1] = r8;
      r6[2] = r14;
      r6[3] = r13;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r15 = r6;
      r12 = H.begin(r15);
      r6 = r15;
      step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
      r6 = r12;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r11 = void 0;
      if (!(r1)) {
        r9 = r15;
        step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
        r10 = r12;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r8[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r15;
        step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
        r21 = r12;
        r3 = r21 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r8[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
        r21 = r12;
        r3 = r21 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r15;
          r1 = r3;
        }
      }
      r8[2] = r9;
      if (!(r1)) {
        H.close(r12, false);
      }
      r15 = make20431(r8);
      r8 = [];
      r8[0] = r11;
      r8[1] = r10;
      r8[2] = r9;
      r15.__closure = r8;
      r0 = 14052166635821.0;
      r15.__workletHash = r0;
      r15.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseRotate_Pnpm_transformTs9(key,values){let[isAngle]=this.__closure;return values.length===1&&(isAngle(values[0])||values[0]===0)?[{[key]:values[0]===0?'0deg':values[0]}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isAngle;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r11 = r6;
      r10 = H.begin(r11);
      r6 = r11;
      step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
      r6 = r10;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r8[0] = r9;
      if (!(r1)) {
        H.close(r10, false);
      }
      r12 = make20432(r8);
      r8 = [];
      r8[0] = r9;
      r12.__closure = r8;
      r0 = 4222235264597.0;
      r12.__workletHash = r0;
      r12.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseSkewX_Pnpm_transformTs10(values){let[isAngle]=this.__closure;return values.length===1&&(isAngle(values[0])||values[0]===0)?[{skewX:values[0]===0?'0deg':values[0]}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isAngle;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r11 = r6;
      r10 = H.begin(r11);
      r6 = r11;
      step = H.next(r10); if (step) { r9 = step.value; } else { r10 = r9 = void 0; };
      r6 = r10;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r21 = r10;
        r3 = r21 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r8[0] = r9;
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = make20433(r8);
      r8 = [];
      r8[0] = r9;
      r10.__closure = r8;
      r0 = 8324667323742.0;
      r10.__workletHash = r0;
      r10.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseSkewY_Pnpm_transformTs11(values){let[isAngle]=this.__closure;return values.length===1&&(isAngle(values[0])||values[0]===0)?[{skewY:values[0]===0?'0deg':values[0]}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isAngle;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r21 = r6;
      r9 = H.begin(r21);
      r6 = r21;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r21 = step.value; } else { r9 = r21 = void 0; };
        r22 = r9;
        r3 = r22 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r21;
          r1 = r3;
        }
      }
      r8[0] = r11;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make20434(r8);
      r8 = [];
      r8[0] = r11;
      r9.__closure = r8;
      r0 = 8939039659071.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseSkew_Pnpm_transformTs12(values){let[parseSkewX,parseSkewY]=this.__closure;var _values$;if(values.length>2){return[];}const result=parseSkewX([values[0]]).concat(parseSkewY([(_values$=values[1])!==null&&_values$!==void 0?_values$:0]));return result.length===2?result:[];})"};
      r6[0] = r8;
      r6[1] = r10;
      r6[2] = r9;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r23 = r6;
      r11 = H.begin(r23);
      r6 = r23;
      step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r21;
      }
      r22 = void 0;
      if (!(r1)) {
        r21 = r23;
        step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
        r24 = r11;
        r3 = r24 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r21;
          r1 = r3;
        }
      }
      r8[0] = r22;
      r21 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r23 = step.value; } else { r11 = r23 = void 0; };
        r24 = r11;
        r3 = r24 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r23;
          r1 = r3;
        }
      }
      r8[1] = r21;
      if (!(r1)) {
        H.close(r11, false);
      }
      r11 = make20435(r8);
      r8 = [];
      r8[0] = r22;
      r8[1] = r21;
      r11.__closure = r8;
      r0 = 7685827480937.0;
      r11.__workletHash = r0;
      r11.__initData = r6;
      r6 = [];
      r8 = {code: "(function parseMatrix_Pnpm_transformTs13(values){let[isNumberArray]=this.__closure;let matrixValues=[];if(isNumberArray(values)){if(values.length===6){matrixValues=[values[0],values[1],0,0,values[2],values[3],0,0,0,0,1,0,values[4],values[5],0,1];}else if(values.length===16){matrixValues=values;}}return matrixValues.length>0?[{matrix:matrixValues}]:[];})"};
      r6[0] = r8;
      r8 = r7[0];
      r8 = Reflect.apply(r20, r2, [r8]);
      r8 = r8.isNumberArray;
      r6[1] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r23 = r6;
      r21 = H.begin(r23);
      r6 = r23;
      step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
      r6 = r21;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r22;
      }
      r22 = void 0;
      if (!(r1)) {
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r24 = r21;
        r3 = r24 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r23;
          r1 = r3;
        }
      }
      r8[0] = r22;
      if (!(r1)) {
        H.close(r21, false);
      }
      r8 = make20436(r8);
      r21 = [];
      r21[0] = r22;
      r8.__closure = r21;
      r0 = 9310173096838.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r6 = [];
      r21 = {code: "(function parsePerspective_Pnpm_transformTs14(values){let[isNumber]=this.__closure;return values.length===1&&isNumber(values[0])?[{perspective:values[0]}]:[];})"};
      r6[0] = r21;
      r7 = r7[0];
      r7 = Reflect.apply(r20, r2, [r7]);
      r7 = r7.isNumber;
      r6[1] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r22 = r6;
      r20 = H.begin(r22);
      r6 = r22;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r6 = r20;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r21;
      }
      r21 = void 0;
      if (!(r1)) {
        step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
        r23 = r20;
        r3 = r23 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r22;
          r1 = r3;
        }
      }
      r7[0] = r21;
      if (!(r1)) {
        H.close(r20, false);
      }
      r7 = make20437(r7);
      r20 = [];
      r20[0] = r21;
      r7.__closure = r20;
      r0 = 5067845823688.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r20 = {code: "(function pnpm_transformTs15(transform){let[parseValues,parseTranslate,parseTranslateX,parseTranslateY,parseScale,parseScaleX,parseScaleY,parseRotate,parseSkew,parseSkewX,parseSkewY,parseMatrix,parsePerspective]=this.__closure;const[key,valueString]=transform.split(/\\(\\s*/);const values=parseValues(valueString.replace(/\\)$/g,''));switch(key){case'translate':return parseTranslate(values);case'translateX':return parseTranslateX(values);case'translateY':return parseTranslateY(values);case'scale':return parseScale(values);case'scaleX':return parseScaleX(values);case'scaleY':return parseScaleY(values);case'rotate':case'rotateX':case'rotateY':case'rotateZ':return parseRotate(key,values);case'skew':return parseSkew(values);case'skewX':return parseSkewX(values);case'skewY':return parseSkewY(values);case'matrix':return parseMatrix(values);case'perspective':return parsePerspective(values);default:return[];}})"};
      r6[0] = r20;
      r6[1] = r19;
      r6[2] = r18;
      r6[3] = r17;
      r6[4] = r16;
      r6[5] = r15;
      r6[6] = r14;
      r6[7] = r13;
      r6[8] = r12;
      r6[9] = r11;
      r6[10] = r10;
      r6[11] = r9;
      r6[12] = r8;
      r6[13] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r7[5] = r2;
      r7[6] = r2;
      r7[7] = r2;
      r7[8] = r2;
      r7[9] = r2;
      r7[10] = r2;
      r7[11] = r2;
      r7[12] = r2;
      r22 = r6;
      r8 = H.begin(r22);
      r6 = r22;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r21 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r9;
          r1 = r3;
        }
      }
      r7[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r9;
          r1 = r3;
        }
      }
      r7[1] = r20;
      r19 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r9;
          r1 = r3;
        }
      }
      r7[2] = r19;
      r18 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r9;
          r1 = r3;
        }
      }
      r7[3] = r18;
      r17 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r9;
          r1 = r3;
        }
      }
      r7[4] = r17;
      r16 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r9;
          r1 = r3;
        }
      }
      r7[5] = r16;
      r15 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r9;
          r1 = r3;
        }
      }
      r7[6] = r15;
      r14 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r9;
          r1 = r3;
        }
      }
      r7[7] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r9;
          r1 = r3;
        }
      }
      r7[8] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r7[9] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r7[10] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r22;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r23 = r8;
        r3 = r23 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r7[11] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r22 = step.value; } else { r8 = r22 = void 0; };
        r23 = r8;
        r3 = r23 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r22;
          r1 = r3;
        }
      }
      r7[12] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r7 = make20438(r7);
      r8 = [];
      r8[0] = r21;
      r8[1] = r20;
      r8[2] = r19;
      r8[3] = r18;
      r8[4] = r17;
      r8[5] = r16;
      r8[6] = r15;
      r8[7] = r14;
      r8[8] = r13;
      r8[9] = r12;
      r8[10] = r11;
      r8[11] = r10;
      r8[12] = r9;
      r7.__closure = r8;
      r0 = 6060252501613.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r8 = {code: "(function pnpm_transformTs16(value){let[parseTransformProperty,ERROR_MESSAGES]=this.__closure;if(typeof value!=='string'){return value;}if(value==='none'){return[];}return value.split(/\\)\\s*/).filter(Boolean).flatMap(function(part){const parsed=parseTransformProperty(part);if(parsed.length===0){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidTransform(part+\")\"));}return parsed;});})"};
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
      r4 = make20439(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 3134845826437.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processTransform = r4;
      return r2;
    }, env);
  }

  // F20424 · invalidTransform
  function make20424(env) {
    return H.capture(function invalidTransform(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid transform property: ", [arg1]);
    }, env);
  }

  // F20425 · parseValues
  function make20425(env) {
    return H.capture(function parseValues(arg1) {
      "use strict";
      const get_split = arg1.split;
      const value = Reflect.apply(get_split, arg1, [","]);
      const get_map = value.map;
      const value2 = make30853(void 0);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F20426 · parseTranslateX
  function make20426(env) {
    return H.capture(function parseTranslateX(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 52; continue; }
            r2 = env;
            r5 = r2[0];
            r4 = r3[0];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            if (r4) { block = 58; continue; }
            r4 = r2[1];
            r2 = r3[0];
            r2 = Reflect.apply(r4, r1, [r2]);
            if (r2) { block = 58; continue; }
          case 52:
            r2 = [];
            block = 83; continue;
          case 58:
            r4 = {translateX: null};
            r3 = r3[0];
            r4.translateX = r3;
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 83:
            return r2;
        }
      }
    }, env);
  }

  // F20427 · parseTranslateY
  function make20427(env) {
    return H.capture(function parseTranslateY(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 52; continue; }
            r2 = env;
            r5 = r2[0];
            r4 = r3[0];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            if (r4) { block = 58; continue; }
            r4 = r2[1];
            r2 = r3[0];
            r2 = Reflect.apply(r4, r1, [r2]);
            if (r2) { block = 58; continue; }
          case 52:
            r2 = [];
            block = 83; continue;
          case 58:
            r4 = {translateY: null};
            r3 = r3[0];
            r4.translateY = r3;
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 83:
            return r2;
        }
      }
    }, env);
  }

  // F20428 · parseTranslate
  function make20428(env) {
    return H.capture(function parseTranslate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r5 = r4.length;
      r0 = 2;
      if (!(r5 > r0)) {
        r7 = env;
        r6 = r7[0];
        r8 = r4[0];
        r5 = [];
        r5[0] = r8;
        r2 = void 0;
        r6 = Reflect.apply(r6, r2, [r5]);
        r5 = r6.concat;
        r7 = r7[1];
        r8 = r4[1];
        r3 = null;
        if (!(!(r8 == r3))) {
          r8 = 0;
        }
        r4 = [];
        r4[0] = r8;
        r4 = Reflect.apply(r7, r2, [r4]);
        r4 = Reflect.apply(r5, r6, [r4]);
        r5 = r4.length;
        if (!(r5 === r0)) {
          r4 = [];
        }
        return r4;
      }
      r4 = [];
      return r4;
    }, env);
  }

  // F20429 · parseScaleX
  function make20429(env) {
    return H.capture(function parseScaleX(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 36; continue; }
            r2 = env;
            r4 = r2[0];
            r2 = r3[0];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            if (r2) { block = 42; continue; }
          case 36:
            r2 = [];
            block = 67; continue;
          case 42:
            r4 = {scaleX: null};
            r3 = r3[0];
            r4.scaleX = r3;
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 67:
            return r2;
        }
      }
    }, env);
  }

  // F20430 · parseScaleY
  function make20430(env) {
    return H.capture(function parseScaleY(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 36; continue; }
            r2 = env;
            r4 = r2[0];
            r2 = r3[0];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            if (r2) { block = 42; continue; }
          case 36:
            r2 = [];
            block = 67; continue;
          case 42:
            r4 = {scaleY: null};
            r3 = r3[0];
            r4.scaleY = r3;
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 67:
            return r2;
        }
      }
    }, env);
  }

  // F20431 · parseScale
  function make20431(env) {
    return H.capture(function parseScale(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r4 = r5.length;
      r1 = 2;
      if (!(r4 > r1)) {
        r4 = env;
        r6 = r5.length;
        r0 = 1;
        if (!(r6 === r0)) {
          r7 = r4[1];
          r8 = r5[0];
          r6 = [];
          r6[0] = r8;
          r2 = void 0;
          r8 = Reflect.apply(r7, r2, [r6]);
          r7 = r8.concat;
          r9 = r4[2];
          r10 = r5[1];
          r3 = null;
          if (!(!(r10 == r3))) {
            r10 = r5[0];
          }
          r6 = [];
          r6[0] = r10;
          r6 = Reflect.apply(r9, r2, [r6]);
          r6 = Reflect.apply(r7, r8, [r6]);
          r7 = r6.length;
          if (!(r7 === r1)) {
            r6 = [];
          }
          return r6;
        }
        r6 = r4[0];
        r4 = r5[0];
        r2 = void 0;
        r4 = Reflect.apply(r6, r2, [r4]);
        if (!(r4)) {
          r4 = [];
        } else {
          r6 = {scale: null};
          r5 = r5[0];
          r6.scale = r5;
          r5 = [];
          r5[0] = r6;
          r4 = r5;
        }
        return r4;
      }
      r4 = [];
      return r4;
    }, env);
  }

  // F20432 · parseRotate
  function make20432(env) {
    return H.capture(function parseRotate(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg2;
            r2 = r3.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 46; continue; }
            r2 = env;
            r4 = r2[0];
            r2 = r3[0];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            if (r2) { block = 52; continue; }
            r2 = r3[0];
            r0 = 0;
            if (r2 === r0) { block = 52; continue; }
          case 46:
            r2 = [];
            block = 93; continue;
          case 52:
            r4 = r3[0];
            r5 = "0deg";
            r0 = 0;
            if (r4 === r0) { block = 72; continue; }
            r5 = r3[0];
          case 72:
            r3 = arg1;
            r4 = {};
            H.own(r4, r3, r5, true);
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 93:
            return r2;
        }
      }
    }, env);
  }

  // F20433 · parseSkewX
  function make20433(env) {
    return H.capture(function parseSkewX(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = r4.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 46; continue; }
            r2 = env;
            r3 = r2[0];
            r2 = r4[0];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            if (r2) { block = 52; continue; }
            r2 = r4[0];
            r0 = 0;
            if (r2 === r0) { block = 52; continue; }
          case 46:
            r2 = [];
            block = 93; continue;
          case 52:
            r5 = r4[0];
            r3 = "0deg";
            r0 = 0;
            if (r5 === r0) { block = 72; continue; }
            r3 = r4[0];
          case 72:
            r4 = {skewX: null};
            r4.skewX = r3;
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 93:
            return r2;
        }
      }
    }, env);
  }

  // F20434 · parseSkewY
  function make20434(env) {
    return H.capture(function parseSkewY(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = r4.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 46; continue; }
            r2 = env;
            r3 = r2[0];
            r2 = r4[0];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            if (r2) { block = 52; continue; }
            r2 = r4[0];
            r0 = 0;
            if (r2 === r0) { block = 52; continue; }
          case 46:
            r2 = [];
            block = 93; continue;
          case 52:
            r5 = r4[0];
            r3 = "0deg";
            r0 = 0;
            if (r5 === r0) { block = 72; continue; }
            r3 = r4[0];
          case 72:
            r4 = {skewY: null};
            r4.skewY = r3;
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 93:
            return r2;
        }
      }
    }, env);
  }

  // F20435 · parseSkew
  function make20435(env) {
    return H.capture(function parseSkew(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r5 = r4.length;
      r0 = 2;
      if (!(r5 > r0)) {
        r7 = env;
        r6 = r7[0];
        r8 = r4[0];
        r5 = [];
        r5[0] = r8;
        r2 = void 0;
        r6 = Reflect.apply(r6, r2, [r5]);
        r5 = r6.concat;
        r7 = r7[1];
        r8 = r4[1];
        r3 = null;
        if (!(!(r8 == r3))) {
          r8 = 0;
        }
        r4 = [];
        r4[0] = r8;
        r4 = Reflect.apply(r7, r2, [r4]);
        r4 = Reflect.apply(r5, r6, [r4]);
        r5 = r4.length;
        if (!(r5 === r0)) {
          r4 = [];
        }
        return r4;
      }
      r4 = [];
      return r4;
    }, env);
  }

  // F20436 · parseMatrix
  function make20436(env) {
    return H.capture(function parseMatrix(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = [];
            r3 = env;
            r3 = r3[0];
            r2 = void 0;
            r3 = Reflect.apply(r3, r2, [r5]);
            r4 = r6;
            if (!r3) { block = 162; continue; }
            r3 = r5.length;
            r0 = 6;
            if (r3 === r0) { block = 62; continue; }
            r3 = r5.length;
            r0 = 16;
            r4 = r6;
            if (!(r3 === r0)) { block = 162; continue; }
            r4 = r5;
            block = 162; continue;
          case 62:
            r6 = r5[0];
            r3 = [];
            r3[0] = r6;
            r6 = r5[1];
            r3[1] = r6;
            r1 = 0;
            r3[2] = r1;
            r3[3] = r1;
            r6 = r5[2];
            r3[4] = r6;
            r6 = r5[3];
            r3[5] = r6;
            r3[6] = r1;
            r3[7] = r1;
            r3[8] = r1;
            r3[9] = r1;
            r0 = 1;
            r3[10] = r0;
            r3[11] = r1;
            r6 = r5[4];
            r3[12] = r6;
            r5 = r5[5];
            r3[13] = r5;
            r3[14] = r1;
            r3[15] = r0;
            r4 = r3;
          case 162:
            r3 = r4.length;
            r0 = 0;
            if (r3 > r0) { block = 179; continue; }
            r3 = [];
            block = 200; continue;
          case 179:
            r5 = {matrix: null};
            r5.matrix = r4;
            r4 = [];
            r4[0] = r5;
            r3 = r4;
          case 200:
            return r3;
        }
      }
    }, env);
  }

  // F20437 · parsePerspective
  function make20437(env) {
    return H.capture(function parsePerspective(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.length;
            r0 = 1;
            if (!(r2 === r0)) { block = 36; continue; }
            r2 = env;
            r4 = r2[0];
            r2 = r3[0];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            if (r2) { block = 42; continue; }
          case 36:
            r2 = [];
            block = 67; continue;
          case 42:
            r4 = {perspective: null};
            r3 = r3[0];
            r4.perspective = r3;
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 67:
            return r2;
        }
      }
    }, env);
  }

  // F20438 · pnpm_transformTs15
  function make20438(env) {
    return H.capture(function pnpm_transformTs15(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.split;
            r3 = new RegExp("\\(\\s*", "");
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5;
            r3 = H.begin(r4);
            r5 = r4;
            step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
            r6 = r3;
            r0 = void 0;
            r1 = r6 === r0;
            r6 = void 0;
            if (r1) { block = 57; continue; }
            r6 = r5;
          case 57:
            r9 = void 0;
            if (r1) { block = 87; continue; }
            step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
            r5 = r3;
            r2 = r5 === r0;
            r9 = void 0;
            r1 = r2;
            if (r2) { block = 87; continue; }
            r9 = r4;
            r1 = r2;
          case 87:
            if (r1) { block = 93; continue; }
            H.close(r3, false);
          case 93:
            r3 = env;
            r5 = r3[0];
            r8 = r9.replace;
            r7 = "";
            r4 = new RegExp("\\)$", "g");
            r4 = Reflect.apply(r8, r9, [r4, r7]);
            r4 = Reflect.apply(r5, r0, [r4]);
            switch (r6) {
              case "translate": block = 274; break;
              case "translateX": block = 263; break;
              case "translateY": block = 252; break;
              case "scale": block = 241; break;
              case "scaleX": block = 230; break;
              case "scaleY": block = 219; break;
              case "rotate": block = 207; break;
              case "rotateX": block = 207; break;
              case "rotateY": block = 207; break;
              case "rotateZ": block = 207; break;
              case "skew": block = 196; break;
              case "skewX": block = 185; break;
              case "skewY": block = 174; break;
              case "matrix": block = 163; break;
              case "perspective": block = 152; break;
              default: block = 285;
            }
            continue;
          case 152:
            r5 = r3[12];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 163:
            r5 = r3[11];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 174:
            r5 = r3[10];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 185:
            r5 = r3[9];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 196:
            r5 = r3[8];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 207:
            r5 = r3[7];
            r5 = Reflect.apply(r5, r0, [r6, r4]);
            return r5;
          case 219:
            r5 = r3[6];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 230:
            r5 = r3[5];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 241:
            r5 = r3[4];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 252:
            r5 = r3[3];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 263:
            r5 = r3[2];
            r5 = Reflect.apply(r5, r0, [r4]);
            return r5;
          case 274:
            r3 = r3[1];
            r3 = Reflect.apply(r3, r0, [r4]);
            return r3;
          case 285:
            r3 = [];
            return r3;
        }
      }
    }, env);
  }

  // F20439 · pnpm_transformTs16
  function make20439(env) {
    return H.capture(function pnpm_transformTs16(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = arg1;
      if (!(!(typeof r0 === "string"))) {
        r1 = "none";
        if (!(r0 === r1)) {
          r1 = env;
          r3 = r0.split;
          r2 = new RegExp("\\)\\s*", "");
          r4 = Reflect.apply(r3, r0, [r2]);
          r3 = r4.filter;
          r2 = globalThis;
          r2 = H.globalValue("Boolean");
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.flatMap;
          r1 = make30854(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
        r1 = [];
        return r1;
      }
      return r0;
    }, env);
  }

  // F30853
  function make30853(env) {
    return H.capture(function fn30853(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r3 = arg1;
      r1 = r3.trim;
      r1 = Reflect.apply(r1, r3, []);
      r2[0] = r1;
      r4 = ["deg", "rad", "%"];
      r3 = r4.some;
      r2 = make36045(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r3 = globalThis;
        r2 = H.globalValue("parseFloat");
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        r3 = H.globalValue("isNaN");
        r3 = Reflect.apply(r3, r0, [r2]);
        if (r3) {
          r2 = r1;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F30854
  function make30854(env) {
    return H.capture(function fn30854(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r9 = arg1;
      r2 = r3[0];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r9]);
      r4 = r2.length;
      r0 = 0;
      if (!(r4 === r0)) {
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3[1];
      r5 = r6.invalidTransform;
      r3 = H.globalValue("HermesInternal");
      r8 = r3.concat;
      r7 = ")";
      r3 = "";
      r3 = Reflect.apply(r8, r3, [r9, r7]);
      r5 = Reflect.apply(r5, r6, [r3]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "[Reanimated] ";
      r11 = Reflect.apply(r3, r2, [r5]);
      r3 = void 0;
      r12 = r3;
      r2 = Reflect.construct(r4, [r11]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F36045
  function make36045(env) {
    return H.capture(function fn36045(arg1) {
      "use strict";
      const value = env[0];
      const get_endsWith = value.endsWith;
      return Reflect.apply(get_endsWith, value, [arg1]);
    }, env);
  }

  return make658(void 0);
};
