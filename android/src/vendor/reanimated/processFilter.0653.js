// Metro 653 · processFilter
module.exports = function(H) {
  // F654
  function make654(env) {
    return H.capture(function module653(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r8 = metroRequire;
      r5 = exports;
      r7 = dependencies;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r5, r9, r6]);
      r2 = void 0;
      r5.ERROR_MESSAGES = r2;
      r5.processFilter = r2;
      r6 = H.globalValue("RegExp");
      r9 = r7[0];
      r9 = Reflect.apply(r8, r2, [r9]);
      r11 = r9.CSS_NUMBER_PATTERN;
      r4 = H.globalValue("HermesInternal");
      r10 = r4.concat;
      r9 = ")([a-z%]*)$";
      r4 = "^(";
      r22 = Reflect.apply(r10, r4, [r11, r9]);
      r11 = void 0;
      r23 = r11;
      r6 = Reflect.construct(r6, [r22]);
      r10 = [];
      r4 = {code: "(function pnpm_filterTs1(value){const{numberValue:numberValue,unit:unit}=value;if(numberValue!==0&&unit!=='deg'&&unit!=='rad'){return null;}return unit==='rad'?180*numberValue/Math.PI:numberValue;})"};
      r10[0] = r4;
      r4 = r10;
      r9 = H.begin(r4);
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r4 = r9;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r10;
      }
      if (!(r1)) {
        H.close(r9, false);
      }
      r10 = make20407(r2);
      r0 = 6457946423977.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r12 = [];
      r4 = {code: "(function pnpm_filterTs2(value){const{numberValue:numberValue,unit:unit}=value;if(unit&&unit!=='px'||numberValue<0){return null;}return numberValue;})"};
      r12[0] = r4;
      r4 = r12;
      r9 = H.begin(r4);
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r4 = r9;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r12;
      }
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make20408(r2);
      r0 = 1945432449109.0;
      r9.__workletHash = r0;
      r9.__initData = r4;
      r13 = [];
      r4 = {code: "(function pnpm_filterTs3(value){const{numberValue:numberValue,unit:unit}=value;if(unit&&unit!=='%'||numberValue<0){return null;}return unit==='%'?numberValue/100:numberValue;})"};
      r13[0] = r4;
      r4 = r13;
      r12 = H.begin(r4);
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r4 = r12;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r13;
      }
      if (!(r1)) {
        H.close(r12, false);
      }
      r11 = H.isObject(r6) ? r6 : r11;
      r12 = new RegExp("[^,\\s()]+(?:\\([^()]*\\))?", "g");
      r6 = make20409(r2);
      r0 = 1656991056212.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r4 = [];
      r13 = {code: "(function pnpm_filterTs4(value){let[DROP_SHADOW_REGEX,isLength,FILTER_VALUE_REGEX,LENGTH_MAPPINGS]=this.__closure;var _value$match;const match=(_value$match=value.match(DROP_SHADOW_REGEX))!==null&&_value$match!==void 0?_value$match:[];const result={offsetX:0,offsetY:0};let foundLengthsCount=0;for(const part of match){if(isLength(part)){if(!part.trim().match(FILTER_VALUE_REGEX)){return null;}result[LENGTH_MAPPINGS[foundLengthsCount++]]=parseFloat(part);}else{result.color=part.trim();}}return result;})"};
      r4[0] = r13;
      r4[1] = r12;
      r12 = r7[1];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.isLength;
      r4[2] = r12;
      r4[3] = r11;
      r12 = ["offsetX", "offsetY", "standardDeviation"];
      r4[4] = r12;
      r12 = H.scope(env);
      r12[0] = r2;
      r12[1] = r2;
      r12[2] = r2;
      r12[3] = r2;
      r18 = r4;
      r13 = H.begin(r18);
      r4 = r18;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r4 = r13;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r14;
      }
      r17 = void 0;
      if (!(r1)) {
        r14 = r18;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r14;
          r1 = r3;
        }
      }
      r12[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        r14 = r18;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r12[1] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r18;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r19 = r13;
        r3 = r19 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r12[2] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
        r19 = r13;
        r3 = r19 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r18;
          r1 = r3;
        }
      }
      r12[3] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r12 = make20410(r12);
      r13 = [];
      r13[0] = r17;
      r13[1] = r16;
      r13[2] = r15;
      r13[3] = r14;
      r12.__closure = r13;
      r0 = 2834834895560.0;
      r12.__workletHash = r0;
      r12.__initData = r4;
      r4 = [];
      r13 = {code: "(function pnpm_filterTs5(value,context){let[parseDropShadowString,processColor]=this.__closure;const dropShadow=typeof value==='string'?parseDropShadowString(value):value;if(dropShadow===null){return null;}const{color='#000',offsetX=0,offsetY=0,standardDeviation=0}=dropShadow;const parsedStdDev=parseFloat(standardDeviation);if(parsedStdDev<0){return null;}return{color:processColor(color,context),offsetX:parseFloat(offsetX),offsetY:parseFloat(offsetY),standardDeviation:parsedStdDev};})"};
      r4[0] = r13;
      r4[1] = r12;
      r12 = r7[2];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.processColor;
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
      r12 = make20411(r12);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r12.__closure = r13;
      r0 = 1134362439880.0;
      r12.__workletHash = r0;
      r12.__initData = r4;
      r4 = [];
      r13 = {code: "(function pnpm_filterTs6(filterName,filterValue,context){let[parseDropShadow,isNumber,FILTER_VALUE_REGEX,parseHueRotate,parseBlur,parsePercentageFilter]=this.__closure;if(filterName==='dropShadow'){const dropShadow=parseDropShadow(filterValue,context);if(dropShadow===null){return null;}return{dropShadow:dropShadow};}let numberValue;let unit;if(isNumber(filterValue)){if(filterName==='hueRotate'){return{hueRotate:filterValue};}numberValue=filterValue;unit='';}else{const stringValue=filterValue;const match=stringValue.match(FILTER_VALUE_REGEX);if(!match){return null;}numberValue=parseFloat(match[1]);unit=match[2];}let amount;switch(filterName){case'hueRotate':amount=parseHueRotate({numberValue:numberValue,unit:unit});break;case'blur':amount=parseBlur({numberValue:numberValue,unit:unit});break;case'brightness':case'contrast':case'grayscale':case'invert':case'opacity':case'saturate':case'sepia':amount=parsePercentageFilter({numberValue:numberValue,unit:unit});break;default:return null;}if(amount===null){return null;}return{[filterName]:amount};})"};
      r4[0] = r13;
      r4[1] = r12;
      r12 = r7[1];
      r12 = Reflect.apply(r8, r2, [r12]);
      r12 = r12.isNumber;
      r4[2] = r12;
      r4[3] = r11;
      r4[4] = r10;
      r4[5] = r9;
      r4[6] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r6[5] = r2;
      r10 = r4;
      r9 = H.begin(r10);
      r4 = r10;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r4 = r9;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r11;
      }
      r16 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r11;
          r1 = r3;
        }
      }
      r6[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r11;
          r1 = r3;
        }
      }
      r6[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r6[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r6[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r17 = r9;
        r3 = r17 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r6[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r17 = r9;
        r3 = r17 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r6[5] = r11;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = new RegExp("([\\w-]+)\\(([^()]*|\\([^()]*\\)|[^()]*\\([^()]*\\)[^()]*)\\)", "g");
      r6 = make20412(r6);
      r10 = [];
      r10[0] = r16;
      r10[1] = r15;
      r10[2] = r14;
      r10[3] = r13;
      r10[4] = r12;
      r10[5] = r11;
      r6.__closure = r10;
      r0 = 5250098115648.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r4 = [];
      r10 = {code: "(function pnpm_filterTs7(value,context){let[FILTER_REGEX,parseFilterProperty,camelizeKebabCase]=this.__closure;const matches=Array.from(value.matchAll(FILTER_REGEX));const filterArray=[];for(const match of matches){const[,name,content]=match;if(!name||!content){return[];}const parsed=parseFilterProperty(camelizeKebabCase(name),content,context);if(parsed===null){return[];}filterArray.push(parsed);}return filterArray;})"};
      r4[0] = r10;
      r4[1] = r9;
      r4[2] = r6;
      r7 = r7[3];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.camelizeKebabCase;
      r4[3] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r12 = r4;
      r8 = H.begin(r12);
      r4 = r12;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r4 = r8;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r9;
      }
      r11 = void 0;
      if (!(r1)) {
        r9 = r12;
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
      r7[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r12;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r13 = r8;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r7[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r13 = r8;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r12;
          r1 = r3;
        }
      }
      r7[2] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = make20413(r7);
      r7 = [];
      r7[0] = r11;
      r7[1] = r10;
      r7[2] = r9;
      r8.__closure = r7;
      r0 = 10930848866065.0;
      r8.__workletHash = r0;
      r8.__initData = r4;
      r4 = [];
      r7 = {code: "(function pnpm_filterTs8(value,context){let[parseFilterProperty]=this.__closure;const filterArray=[];for(const filter of value){const entries=Object.entries(filter);const parsed=entries.length===1?parseFilterProperty(entries[0][0],entries[0][1],context):null;if(parsed===null){return[];}filterArray.push(parsed);}return filterArray;})"};
      r4[0] = r7;
      r4[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r10 = r4;
      r7 = H.begin(r10);
      r4 = r10;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r6[0] = r9;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20414(r6);
      r6 = [];
      r6[0] = r9;
      r7.__closure = r6;
      r0 = 12944320054111.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r9 = [];
      r4 = {code: "(function invalidFilter_Pnpm_filterTs9(value){return\"Invalid filter value: \"+JSON.stringify(value);})"};
      r9[0] = r4;
      r6 = r9;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r9 = r4;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r6;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = {invalidFilter: null};
      r6 = make20415(r2);
      r0 = 1745758076929.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r4.invalidFilter = r6;
      r5.ERROR_MESSAGES = r4;
      r6 = [];
      r9 = {code: "(function pnpm_filterTs10(value,context){let[parseFilterString,parseFilterArray,ERROR_MESSAGES]=this.__closure;if(value==='none'||value.length===0){return[];}const filterArray=typeof value==='string'?parseFilterString(value,context):parseFilterArray(value,context);if(filterArray.length===0){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidFilter(value));}return filterArray;})"};
      r6[0] = r9;
      r6[1] = r8;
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
      r4 = make20416(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 9489959588097.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processFilter = r4;
      return r2;
    }, env);
  }

  // F20407 · pnpm_filterTs1
  function make20407(env) {
    return H.capture(function pnpm_filterTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.numberValue;
            r5 = r2.unit;
            r0 = 0;
            if (r3 === r0) { block = 41; continue; }
            r2 = "deg";
            if (r5 === r2) { block = 41; continue; }
            r2 = "rad";
            if (!(r5 === r2)) { block = 81; continue; }
          case 41:
            r4 = "rad";
            r2 = r3;
            if (!(r5 === r4)) { block = 79; continue; }
            r0 = 180;
            r0 = r0 * r3;
            r3 = globalThis;
            r3 = H.globalValue("Math");
            r3 = r3.PI;
            r2 = r0 / r3;
          case 79:
            return r2;
          case 81:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F20408 · pnpm_filterTs2
  function make20408(env) {
    return H.capture(function pnpm_filterTs2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.numberValue;
            r4 = r3.unit;
            if (!r4) { block = 28; continue; }
            r3 = "px";
            if (!(r4 === r3)) { block = 36; continue; }
          case 28:
            r0 = 0;
            if (r2 < r0) { block = 36; continue; }
            return r2;
          case 36:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F20409 · pnpm_filterTs3
  function make20409(env) {
    return H.capture(function pnpm_filterTs3(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.numberValue;
            r5 = r2.unit;
            if (!r5) { block = 28; continue; }
            r2 = "%";
            if (!(r5 === r2)) { block = 56; continue; }
          case 28:
            r0 = 0;
            if (r3 < r0) { block = 56; continue; }
            r4 = "%";
            r2 = r3;
            if (!(r5 === r4)) { block = 54; continue; }
            r0 = 100;
            r2 = r3 / r0;
          case 54:
            return r2;
          case 56:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F20410 · pnpm_filterTs4
  function make20410(env) {
    return H.capture(function pnpm_filterTs4(arg1) {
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
              r2 = arg1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = r2.match;
              r0 = r8[0];
              r1 = Reflect.apply(r1, r2, [r0]);
              r4 = null;
              if (!(r1 == r4)) { block = 37; continue; }
              r1 = [];
            case 37:
              handler = -1;
              r0 = {offsetX: 0, offsetY: 0};
              r7 = 0;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = globalThis;
            case 57:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 176; continue; }
              handler = 169;
              r6 = r10;
              r9 = r8[1];
              r9 = Reflect.apply(r9, r5, [r10]);
              r11 = r6;
              r10 = r11.trim;
              r11 = Reflect.apply(r10, r11, []);
              if (r9) { block = 106; continue; }
              r0.color = r11;
              block = 167; continue;
            case 106:
              handler = 169;
              r10 = r11.match;
              r9 = r8[2];
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 132; continue; }
              handler = -1;
              r9 = r2;
              H.close(r9, false);
              return r4;
            case 132:
              handler = 169;
              r10 = r8[3];
              r9 = r7;
              r9 = H.numeric(r9);
              r7 = H.inc(r9);
              r10 = r10[r9];
              r11 = H.globalValue("parseFloat");
              r9 = r6;
              r9 = Reflect.apply(r11, r5, [r9]);
              r0[r10] = r9;
            case 167:
              handler = 169;
              block = 57; continue;
            case 169:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 176:
              handler = -1;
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

  // F20411 · pnpm_filterTs5
  function make20411(env) {
    return H.capture(function pnpm_filterTs5(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r5 = arg1;
      r3 = r5;
      if (!(!(typeof r3 === "string"))) {
        r4 = r7[0];
        r2 = void 0;
        r3 = Reflect.apply(r4, r2, [r5]);
      }
      r2 = null;
      if (!(r3 === r2)) {
        r10 = r3.color;
        r1 = void 0;
        if (!(!(r10 === r1))) {
          r10 = "#000";
        }
        r8 = r3.offsetX;
        if (!(!(r8 === r1))) {
          r8 = 0;
        }
        r6 = r3.offsetY;
        if (!(!(r6 === r1))) {
          r6 = 0;
        }
        r4 = r3.standardDeviation;
        if (!(!(r4 === r1))) {
          r4 = 0;
        }
        r5 = globalThis;
        r3 = H.globalValue("parseFloat");
        r4 = Reflect.apply(r3, r1, [r4]);
        r0 = 0;
        if (!(r4 < r0)) {
          r9 = arg2;
          r3 = {color: null, offsetX: null, offsetY: null, standardDeviation: null};
          r7 = r7[1];
          r7 = Reflect.apply(r7, r1, [r10, r9]);
          r3.color = r7;
          r7 = H.globalValue("parseFloat");
          r7 = Reflect.apply(r7, r1, [r8]);
          r3.offsetX = r7;
          r5 = H.globalValue("parseFloat");
          r5 = Reflect.apply(r5, r1, [r6]);
          r3.offsetY = r5;
          r3.standardDeviation = r4;
          return r3;
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F20412 · pnpm_filterTs6
  function make20412(env) {
    return H.capture(function pnpm_filterTs6(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            r4 = arg2;
            r3 = "dropShadow";
            if (r6 === r3) { block = 284; continue; }
            r3 = r2[1];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
            if (r3) { block = 79; continue; }
            r5 = r4.match;
            r3 = r2[2];
            r5 = Reflect.apply(r5, r4, [r3]);
            if (r5) { block = 56; continue; }
            r1 = null;
            return r1;
          case 56:
            r3 = globalThis;
            r7 = H.globalValue("parseFloat");
            r3 = r5[1];
            r9 = Reflect.apply(r7, r0, [r3]);
            r8 = r5[2];
            block = 97; continue;
          case 79:
            r8 = "";
            r3 = "hueRotate";
            r9 = r4;
            if (r6 === r3) { block = 272; continue; }
          case 97:
            r3 = "hueRotate";
            if (r3 === r6) { block = 232; continue; }
            r3 = "blur";
            if (r3 === r6) { block = 207; continue; }
            r3 = "brightness";
            if (r3 === r6) { block = 182; continue; }
            r3 = "contrast";
            if (r3 === r6) { block = 182; continue; }
            r3 = "grayscale";
            if (r3 === r6) { block = 182; continue; }
            r3 = "invert";
            if (r3 === r6) { block = 182; continue; }
            r3 = "opacity";
            if (r3 === r6) { block = 182; continue; }
            r3 = "saturate";
            if (r3 === r6) { block = 182; continue; }
            r3 = "sepia";
            if (r3 === r6) { block = 182; continue; }
            r1 = null;
            return r1;
          case 182:
            r5 = r2[5];
            r3 = {numberValue: null, unit: null};
            r3.numberValue = r9;
            r3.unit = r8;
            r5 = Reflect.apply(r5, r0, [r3]);
            block = 255; continue;
          case 207:
            r7 = r2[4];
            r3 = {numberValue: null, unit: null};
            r3.numberValue = r9;
            r3.unit = r8;
            r5 = Reflect.apply(r7, r0, [r3]);
            block = 255; continue;
          case 232:
            r7 = r2[3];
            r3 = {numberValue: null, unit: null};
            r3.numberValue = r9;
            r3.unit = r8;
            r5 = Reflect.apply(r7, r0, [r3]);
          case 255:
            r0 = null;
            if (r5 === r0) { block = 270; continue; }
            r3 = {};
            H.own(r3, r6, r5, true);
            return r3;
          case 270:
            return r0;
          case 272:
            r3 = {hueRotate: null};
            r3.hueRotate = r4;
            return r3;
          case 284:
            r3 = arg3;
            r2 = r2[0];
            r0 = void 0;
            r3 = Reflect.apply(r2, r0, [r4, r3]);
            r0 = null;
            if (r3 === r0) { block = 317; continue; }
            r2 = {dropShadow: null};
            r2.dropShadow = r3;
            return r2;
          case 317:
            return r0;
        }
      }
    }, env);
  }

  // F20413 · pnpm_filterTs7
  function make20413(env) {
    return H.capture(function pnpm_filterTs7(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r4 = arg1;
              r6 = arg2;
              r5 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r3 = r4.matchAll;
              r0 = r10[0];
              r0 = Reflect.apply(r3, r4, [r0]);
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = [];
              r4 = r1;
              r2 = H.begin(r4);
              r1 = null;
            case 62:
              handler = -1;
              r3 = r4;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r3 = r2;
              if (r3 === r5) { block = 278; continue; }
              handler = 271;
              r13 = r11;
              r3 = H.begin(r13);
              r11 = r13;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r11 = r3;
              r11 = r11 === r5;
              r12 = void 0;
              if (r11) { block = 132; continue; }
              r14 = r13;
              step = H.next(r3); if (step) { r15 = step.value; } else { r3 = r15 = void 0; };
              r14 = r3;
              r14 = r14 === r5;
              r12 = void 0;
              r11 = r14;
              if (r14) { block = 132; continue; }
              r12 = r15;
              r11 = r14;
            case 132:
              handler = 271;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 165; continue; }
              step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
              r13 = r3;
              r13 = r13 === r5;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 165; continue; }
              r12 = r14;
              r11 = r13;
            case 165:
              handler = 271;
              r8 = r12;
              if (r11) { block = 177; continue; }
              r11 = r3;
              H.close(r11, false);
            case 177:
              handler = 271;
              r11 = r9;
              if (!r11) { block = 189; continue; }
              r11 = r8;
              if (r11) { block = 201; continue; }
            case 189:
              handler = -1;
              r11 = [];
              r12 = r2;
              H.close(r12, false);
              return r11;
            case 201:
              handler = 271;
              r13 = r10[1];
              r12 = r10[2];
              r11 = r9;
              r12 = Reflect.apply(r12, r5, [r11]);
              r11 = r8;
              r11 = Reflect.apply(r13, r5, [r12, r11, r6]);
              r7 = r11;
              if (r11 === r1) { block = 252; continue; }
              r12 = r0.push;
              r11 = r7;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 62; continue;
            case 252:
              handler = -1;
              r1 = [];
              r4 = r2;
              H.close(r4, false);
              return r1;
              handler = 271;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 271:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 278:
              handler = -1;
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

  // F20414 · pnpm_filterTs8
  function make20414(env) {
    return H.capture(function pnpm_filterTs8(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r7 = arg2;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r5 = arg1;
              r2 = H.begin(r5);
              r4 = null;
              r3 = globalThis;
              r1 = 1;
            case 29:
              handler = -1;
              r11 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r11 = r2;
              if (r11 === r6) { block = 144; continue; }
              handler = 137;
              r12 = H.globalValue("Object");
              r11 = r12.entries;
              r11 = Reflect.apply(r11, r12, [r13]);
              r9 = r11;
              r12 = r11.length;
              r11 = null;
              if (!(r12 === r1)) { block = 103; continue; }
              r14 = r10[0];
              r12 = r9;
              r13 = r12[0];
              r13 = r13[0];
              r12 = r12[0];
              r12 = r12[1];
              r11 = Reflect.apply(r14, r6, [r13, r12, r7]);
            case 103:
              handler = 137;
              r8 = r11;
              if (r11 === r4) { block = 125; continue; }
              r12 = r0.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 29; continue;
            case 125:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 137:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 144:
              handler = -1;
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

  // F20415 · invalidFilter
  function make20415(env) {
    return H.capture(function invalidFilter(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid filter value: ", [value]);
    }, env);
  }

  // F20416 · pnpm_filterTs10
  function make20416(env) {
    return H.capture(function pnpm_filterTs10(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r2 = "none";
      if (!(r6 === r2)) {
        r2 = r6.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r3 = env;
          r5 = arg2;
          if (!(typeof r6 === "string")) {
            r2 = r3[1];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r6, r5]);
          } else {
            r4 = r3[0];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r6, r5]);
          }
          r4 = r2.length;
          if (!(r4 === r0)) {
            return r2;
          }
          r2 = globalThis;
          r4 = H.globalValue("Error");
          r5 = r3[2];
          r3 = r5.invalidFilter;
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
      }
      r2 = [];
      return r2;
    }, env);
  }

  return make654(void 0);
};
