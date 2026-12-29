// Metro 658 · processTransformOrigin
module.exports = function(H) {
  // F659
  function make659(env) {
    return H.capture(function module658(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.ERROR_MESSAGES = r2;
      r5.processTransformOrigin = r2;
      r7 = {left: 0, center: "50%", right: "100%"};
      r4 = {top: 0, center: "50%", bottom: "100%"};
      r8 = [];
      r6 = {code: "(function getAllowedValues_Pnpm_transformOriginTs1(axis,isArray){let[HORIZONTAL_CONVERSIONS,VERTICAL_CONVERSIONS]=this.__closure;const allowed=[];if(isArray){allowed.push('numbers');}else{allowed.push('numbers with px unit');}allowed.push('percentages');let keywords=[];switch(axis){case'x':keywords=Object.keys(HORIZONTAL_CONVERSIONS);break;case'y':keywords=Object.keys(VERTICAL_CONVERSIONS);break;}if(keywords.length){allowed.push(\"keywords (\"+keywords.join(', ')+\")\");}allowed[allowed.length-1]=\"or \"+allowed[allowed.length-1];return allowed.join(', ');})"};
      r8[0] = r6;
      r8[1] = r7;
      r8[2] = r4;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r12;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r6[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r6[1] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r6 = make20440(r6);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r6.__closure = r9;
      r0 = 16372008677436.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r10 = [];
      r8 = {code: "(function pnpm_transformOriginTs2(value){return\"Invalid transformOrigin: \"+JSON.stringify(value)+\". Expected 1-3 values.\";})"};
      r10[0] = r8;
      r9 = r10;
      r8 = H.begin(r9);
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r10 = r8;
      r1 = r10 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r9;
      }
      if (!(r1)) {
        H.close(r8, false);
      }
      r9 = {code: "(function pnpm_transformOriginTs3(value,axis,origin,isArray){let[getAllowedValues]=this.__closure;return\"Invalid value \\\"\"+value+\"\\\" for the \"+axis+\"-axis in transformOrigin \"+JSON.stringify(origin)+\". Allowed values: \"+getAllowedValues(axis,isArray)+\".\";})"};
      r10 = {invalidTransformOrigin: null, invalidValue: null};
      r8 = make20441(r2);
      r0 = 12318349369709.0;
      r8.__workletHash = r0;
      r8.__initData = r11;
      r10.invalidTransformOrigin = r8;
      r8 = [];
      r8[0] = r9;
      r8[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r6[0] = r11;
      if (!(r1)) {
        H.close(r9, false);
      }
      r6 = make20442(r6);
      r9 = [];
      r9[0] = r11;
      r6.__closure = r9;
      r0 = 5048846349923.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r10.invalidValue = r6;
      r5.ERROR_MESSAGES = r10;
      r6 = [];
      r8 = {code: "(function maybeSwapComponents_Pnpm_transformOriginTs4(components){let[VERTICAL_CONVERSIONS,HORIZONTAL_CONVERSIONS]=this.__closure;if(Object.prototype.hasOwnProperty.call(VERTICAL_CONVERSIONS,components[0])&&(components[1]===undefined||Object.prototype.hasOwnProperty.call(HORIZONTAL_CONVERSIONS,components[1]))){const copy=[...components];[copy[0],copy[1]]=[copy[1],copy[0]];return copy;}return components;})"};
      r6[0] = r8;
      r6[1] = r4;
      r6[2] = r7;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r13 = r6;
      r9 = H.begin(r13);
      r6 = r13;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r13;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r14 = r9;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r8[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
        r14 = r9;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r13;
          r1 = r3;
        }
      }
      r8[1] = r11;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make20443(r8);
      r8 = [];
      r8[0] = r12;
      r8[1] = r11;
      r9.__closure = r8;
      r0 = 1025039578605.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r11 = [];
      r6 = {code: "(function parseValue_Pnpm_transformOriginTs5(value,allowPercentages,customParse,getError,keywordConversions){if(typeof value==='number'){return value;}if(keywordConversions&&Object.prototype.hasOwnProperty.call(keywordConversions,value)){return keywordConversions[value];}if(allowPercentages&&value.endsWith('%')){const num=parseFloat(value);if(num===0){return 0;}if(!isNaN(num)){return num+\"%\";}}const parsed=customParse(value);if(parsed===null){throw new Error(\"[Reanimated] \"+getError());}return parsed;})"};
      r11[0] = r6;
      r6 = r11;
      r8 = H.begin(r6);
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r11;
      }
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = make20444(r2);
      r0 = 9665217514367.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r12 = [];
      r6 = {code: "(function parsePx_Pnpm_transformOriginTs6(component){if(component.endsWith('px')||component==='0'){const num=parseFloat(component);if(!isNaN(num)){return num;}}return null;})"};
      r12[0] = r6;
      r6 = r12;
      r11 = H.begin(r6);
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12;
      }
      if (!(r1)) {
        H.close(r11, false);
      }
      r11 = make20445(r2);
      r0 = 3767372639537.0;
      r11.__workletHash = r0;
      r11.__initData = r6;
      r6 = [];
      r12 = {code: "(function pnpm_transformOriginTs7(value){let[parsePx,ERROR_MESSAGES,maybeSwapComponents,parseValue,HORIZONTAL_CONVERSIONS,VERTICAL_CONVERSIONS]=this.__closure;var _components$,_components$2,_components$3;const isArray=Array.isArray(value);let components=typeof value==='string'?value.split(/\\s+/):value;const customParse=isArray?function(){return null;}:parsePx;if(components.length<1||components.length>3){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidTransformOrigin(value));}components=maybeSwapComponents(components);return[parseValue((_components$=components[0])!==null&&_components$!==void 0?_components$:'50%',true,customParse,function(){return ERROR_MESSAGES.invalidValue(components[0],'x',value,isArray);},HORIZONTAL_CONVERSIONS),parseValue((_components$2=components[1])!==null&&_components$2!==void 0?_components$2:'50%',true,customParse,function(){return ERROR_MESSAGES.invalidValue(components[1],'y',value,isArray);},VERTICAL_CONVERSIONS),parseValue((_components$3=components[2])!==null&&_components$3!==void 0?_components$3:0,false,customParse,function(){return ERROR_MESSAGES.invalidValue(components[2],'z',value,isArray);})];})"};
      r6[0] = r12;
      r6[1] = r11;
      r6[2] = r10;
      r6[3] = r9;
      r6[4] = r8;
      r6[5] = r7;
      r6[6] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r14 = r6;
      r7 = H.begin(r14);
      r6 = r14;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r13 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r14;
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
      r4[3] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[4] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r3 = r15 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r14;
          r1 = r3;
        }
      }
      r4[5] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20446(r4);
      r7 = [];
      r7[0] = r13;
      r7[1] = r12;
      r7[2] = r11;
      r7[3] = r10;
      r7[4] = r9;
      r7[5] = r8;
      r4.__closure = r7;
      r0 = 9922296706760.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.processTransformOrigin = r4;
      return r2;
    }, env);
  }

  // F20440 · getAllowedValues
  function make20440(env) {
    return H.capture(function getAllowedValues(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = [];
            r3 = r4.push;
            r2 = arg2;
            if (r2) { block = 28; continue; }
            r2 = "numbers with px unit";
            r2 = Reflect.apply(r3, r4, [r2]);
            block = 37; continue;
          case 28:
            r2 = "numbers";
            r2 = Reflect.apply(r3, r4, [r2]);
          case 37:
            r3 = r4.push;
            r2 = "percentages";
            r2 = Reflect.apply(r3, r4, [r2]);
            r2 = env;
            r5 = arg1;
            r3 = "x";
            if (r3 === r5) { block = 103; continue; }
            r6 = [];
            r3 = "y";
            if (!(r3 === r5)) { block = 125; continue; }
            r3 = globalThis;
            r7 = H.globalValue("Object");
            r5 = r7.keys;
            r3 = r2[1];
            r6 = Reflect.apply(r5, r7, [r3]);
            block = 125; continue;
          case 103:
            r3 = globalThis;
            r5 = H.globalValue("Object");
            r3 = r5.keys;
            r2 = r2[0];
            r6 = Reflect.apply(r3, r5, [r2]);
          case 125:
            r2 = r6.length;
            if (!r2) { block = 188; continue; }
            r3 = r4.push;
            r5 = r6.join;
            r2 = ", ";
            r7 = Reflect.apply(r5, r6, [r2]);
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r5 = ")";
            r2 = "keywords (";
            r2 = Reflect.apply(r6, r2, [r7, r5]);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 188:
            r2 = r4.length;
            r0 = 1;
            r1 = r2 - r0;
            r2 = r4.length;
            r0 = r2 - r0;
            r5 = r4[r0];
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r3 = r2.concat;
            r2 = "or ";
            r2 = Reflect.apply(r3, r2, [r5]);
            r4[r1] = r2;
            r3 = r4.join;
            r2 = ", ";
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F20441 · pnpm_transformOriginTs2
  function make20441(env) {
    return H.capture(function pnpm_transformOriginTs2(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid transformOrigin: ", [value, ". Expected 1-3 values."]);
    }, env);
  }

  // F20442 · pnpm_transformOriginTs3
  function make20442(env) {
    return H.capture(function pnpm_transformOriginTs3(arg1, arg2, arg3, arg4) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg3]);
      const value2 = env[0];
      const value3 = value2(arg2, arg4);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid value \"", [arg1, "\" for the ", arg2, "-axis in transformOrigin ", value, ". Allowed values: ", value3, "."]);
    }, env);
  }

  // F20443 · maybeSwapComponents
  function make20443(env) {
    return H.capture(function maybeSwapComponents(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = arg1;
              r0 = globalThis;
              r3 = H.globalValue("Object");
              r3 = r3.prototype;
              r6 = r3.hasOwnProperty;
              r3 = r6.call;
              r5 = r2[0];
              r4 = r1[0];
              if (r3 === Function.prototype.call) { block = 50; continue; }
              r3 = Reflect.apply(r3, r6, [r5, r4]);
              block = 55; continue;
            case 50:
              handler = -1;
              r3 = Reflect.apply(r6, r5, [r4]);
            case 55:
              handler = -1;
              if (!r3) { block = 118; continue; }
              r4 = r1[1];
              r3 = void 0;
              if (r4 === r3) { block = 120; continue; }
              r0 = H.globalValue("Object");
              r0 = r0.prototype;
              r5 = r0.hasOwnProperty;
              r0 = r5.call;
              r4 = r2[1];
              r2 = r1[1];
              if (r0 === Function.prototype.call) { block = 110; continue; }
              r0 = Reflect.apply(r0, r5, [r4, r2]);
              block = 115; continue;
            case 110:
              handler = -1;
              r0 = Reflect.apply(r5, r4, [r2]);
            case 115:
              handler = -1;
              if (r0) { block = 120; continue; }
            case 118:
              handler = -1;
              return r1;
            case 120:
              handler = -1;
              r0 = [];
              r6 = 0;
              r10 = r0;
              r9 = r1;
              r8 = 0;
              r1 = H.append(r10, r9, r8);
              r1 = r0[1];
              r2 = [];
              r2[0] = r1;
              r1 = r0[0];
              r2[1] = r1;
              r5 = r2;
              r1 = H.begin(r5);
              r2 = r5;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r2 = r1;
              r4 = r2 === r3;
              r2 = void 0;
              if (r4) { block = 186; continue; }
              r2 = r7;
            case 186:
              handler = 245;
              r0[r6] = r2;
              handler = -1;
              r6 = void 0;
              r2 = r4;
              if (r4) { block = 223; continue; }
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r5 = r1;
              r5 = r5 === r3;
              r6 = void 0;
              r2 = r5;
              if (r5) { block = 223; continue; }
              r6 = r7;
              r2 = r5;
            case 223:
              handler = 241;
              r5 = 1;
              r0[r5] = r6;
              handler = -1;
              if (r2) { block = 239; continue; }
              r5 = r1;
              H.close(r5, false);
            case 239:
              handler = -1;
              return r0;
            case 241:
              handler = -1;
              r0 = caught;
              block = 256; continue;
            case 245:
              handler = -1;
              r0 = caught;
              r2 = r4;
              block = 256; continue;
              r0 = caught;
              r2 = void 0;
            case 256:
              handler = -1;
              if (r2) { block = 262; continue; }
              H.close(r1, true);
            case 262:
              handler = -1;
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

  // F20444 · parseValue
  function make20444(env) {
    return H.capture(function parseValue(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (typeof r3 === "number") { block = 228; continue; }
            r4 = arg5;
            if (!r4) { block = 64; continue; }
            r5 = globalThis;
            r5 = H.globalValue("Object");
            r5 = r5.prototype;
            r6 = r5.hasOwnProperty;
            r5 = r6.call;
            if (r5 === Function.prototype.call) { block = 53; continue; }
            r5 = Reflect.apply(r5, r6, [r4, r3]);
            block = 58; continue;
          case 53:
            r5 = Reflect.apply(r6, r4, [r3]);
          case 58:
            if (r5) { block = 222; continue; }
          case 64:
            r5 = arg2;
            if (!r5) { block = 148; continue; }
            r5 = r3.endsWith;
            r8 = "%";
            r5 = Reflect.apply(r5, r3, [r8]);
            if (!r5) { block = 148; continue; }
            r5 = globalThis;
            r6 = H.globalValue("parseFloat");
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r3]);
            r0 = 0;
            if (r7 === r0) { block = 220; continue; }
            r6 = H.globalValue("isNaN");
            r6 = Reflect.apply(r6, r1, [r7]);
            if (r6) { block = 148; continue; }
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "";
            r5 = Reflect.apply(r6, r5, [r7, r8]);
            return r5;
          case 148:
            r5 = arg3;
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, [r3]);
            r2 = null;
            if (r5 === r2) { block = 166; continue; }
            return r5;
          case 166:
            r6 = arg4;
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r8 = Reflect.apply(r6, r1, []);
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "[Reanimated] ";
            r10 = Reflect.apply(r6, r5, [r8]);
            r6 = void 0;
            r11 = r6;
            r5 = Reflect.construct(r7, [r10]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 220:
            return r0;
          case 222:
            r4 = r4[r3];
            return r4;
          case 228:
            return r3;
        }
      }
    }, env);
  }

  // F20445 · parsePx
  function make20445(env) {
    return H.capture(function parsePx(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.endsWith;
            r1 = "px";
            r1 = Reflect.apply(r2, r3, [r1]);
            if (r1) { block = 33; continue; }
            r1 = "0";
            if (!(r3 === r1)) { block = 64; continue; }
          case 33:
            r2 = globalThis;
            r1 = H.globalValue("parseFloat");
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r3]);
            r2 = H.globalValue("isNaN");
            r2 = Reflect.apply(r2, r0, [r1]);
            if (r2) { block = 64; continue; }
            return r1;
          case 64:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F20446 · pnpm_transformOriginTs7
  function make20446(env) {
    return H.capture(function pnpm_transformOriginTs7(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r7 = H.scope(env);
      r8 = arg1;
      r7[0] = r8;
      r4 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r6 = Reflect.apply(r5, r6, [r8]);
      r7[1] = r6;
      r9 = r8;
      if (!(!(typeof r9 === "string"))) {
        r10 = r8.split;
        r5 = new RegExp("\\s+", "");
        r9 = Reflect.apply(r10, r8, [r5]);
      }
      r5 = env;
      r7[2] = r9;
      if (!(r6)) {
        r11 = r5[0];
      } else {
        r2 = void 0;
        r11 = make30855(r2);
      }
      r6 = r9.length;
      r0 = 1;
      if (!(r6 < r0)) {
        r6 = r9.length;
        r0 = 3;
        if (!(r6 > r0)) {
          r6 = r5[2];
          r1 = void 0;
          r9 = Reflect.apply(r6, r1, [r9]);
          r7[2] = r9;
          r10 = r5[3];
          r13 = r9[0];
          r2 = null;
          if (!(!(r13 == r2))) {
            r13 = "50%";
          }
          r15 = r5[4];
          r16 = make30856(r7);
          r20 = void 0;
          r19 = r13;
          r18 = true;
          r17 = r11;
          r12 = Reflect.apply(r10, r20, [r19, r18, r17, r16, r15]);
          r6 = [];
          r6[0] = r12;
          r14 = r9[1];
          if (!(!(r14 == r2))) {
            r14 = "50%";
          }
          r15 = r5[5];
          r16 = make30857(r7);
          r20 = void 0;
          r19 = r14;
          r18 = true;
          r17 = r11;
          r12 = Reflect.apply(r10, r20, [r19, r18, r17, r16, r15]);
          r6[1] = r12;
          r9 = r9[2];
          if (!(!(r9 == r2))) {
            r9 = 0;
          }
          r18 = false;
          r16 = make30858(r7);
          r20 = void 0;
          r19 = r9;
          r17 = r11;
          r7 = Reflect.apply(r10, r20, [r19, r18, r17, r16]);
          r6[2] = r7;
          return r6;
        }
      }
      r6 = H.globalValue("Error");
      r7 = r5[1];
      r5 = r7.invalidTransformOrigin;
      r7 = Reflect.apply(r5, r7, [r8]);
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "[Reanimated] ";
      r19 = Reflect.apply(r5, r4, [r7]);
      r5 = void 0;
      r20 = r5;
      r4 = Reflect.construct(r6, [r19]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F30855
  function make30855(env) {
    return H.capture(function fn30855() {
      "use strict";
      return null;
    }, env);
  }

  // F30856
  function make30856(env) {
    return H.capture(function fn30856() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_invalidValue = value.invalidValue;
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = env[0];
      const value5 = env[1];
      return Reflect.apply(get_invalidValue, value, [value3, "x", value4, value5]);
    }, env);
  }

  // F30857
  function make30857(env) {
    return H.capture(function fn30857() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_invalidValue = value.invalidValue;
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = env[0];
      const value5 = env[1];
      return Reflect.apply(get_invalidValue, value, [value3, "y", value4, value5]);
    }, env);
  }

  // F30858
  function make30858(env) {
    return H.capture(function fn30858() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_invalidValue = value.invalidValue;
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = env[0];
      const value5 = env[1];
      return Reflect.apply(get_invalidValue, value, [value3, "z", value4, value5]);
    }, env);
  }

  return make659(void 0);
};
