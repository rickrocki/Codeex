// Metro 777 · interpolate
module.exports = function(H) {
  // F778
  function make778(env) {
    return H.capture(function module777(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.Extrapolation = r2;
      r5.clamp = r2;
      r5.interpolate = r2;
      r8 = {};
      r4 = "identity";
      r8.IDENTITY = r4;
      r4 = "clamp";
      r8.CLAMP = r4;
      r4 = "extend";
      r8.EXTEND = r4;
      r5.Extrapolation = r8;
      r6 = [];
      r4 = {code: "(function getVal_Pnpm_interpolationTs1(type,coef,val,leftEdgeOutput,rightEdgeOutput,x){let[Extrapolation]=this.__closure;switch(type){case Extrapolation.IDENTITY:return x;case Extrapolation.CLAMP:if(coef*val<coef*leftEdgeOutput){return leftEdgeOutput;}return rightEdgeOutput;case Extrapolation.EXTEND:default:return val;}})"};
      r6[0] = r4;
      r6[1] = r8;
      r4 = H.scope(env);
      r4[0] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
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
      r4[0] = r9;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20805(r4);
      r7 = [];
      r7[0] = r9;
      r4.__closure = r7;
      r0 = 9746283677561.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r7 = {code: "(function isExtrapolate_Pnpm_interpolationTs2(value){let[Extrapolation]=this.__closure;return value===Extrapolation.EXTEND||value===Extrapolation.CLAMP||value===Extrapolation.IDENTITY;})"};
      r6[0] = r7;
      r6[1] = r8;
      r7 = H.scope(env);
      r7[0] = r2;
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
      r7[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r7 = make20806(r7);
      r9 = [];
      r9[0] = r10;
      r7.__closure = r9;
      r0 = 2614032807769.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r9 = {code: "(function validateType_Pnpm_interpolationTs3(type){let[Extrapolation,isExtrapolate]=this.__closure;const extrapolationConfig={extrapolateLeft:Extrapolation.EXTEND,extrapolateRight:Extrapolation.EXTEND};if(!type){return extrapolationConfig;}if(typeof type==='string'){if(!isExtrapolate(type)){throw new Error(\"[Reanimated] Unsupported value for \\\"interpolate\\\" \\nSupported values: [\\\"extend\\\", \\\"clamp\\\", \\\"identity\\\", Extrapolation.CLAMP, Extrapolation.EXTEND, Extrapolation.IDENTITY]\\n Valid example:\\n        interpolate(value, [inputRange], [outputRange], \\\"clamp\\\")\");}extrapolationConfig.extrapolateLeft=type;extrapolationConfig.extrapolateRight=type;return extrapolationConfig;}if(type.extrapolateLeft&&!isExtrapolate(type.extrapolateLeft)||type.extrapolateRight&&!isExtrapolate(type.extrapolateRight)){throw new Error(\"[Reanimated] Unsupported value for \\\"interpolate\\\" \\nSupported values: [\\\"extend\\\", \\\"clamp\\\", \\\"identity\\\", Extrapolation.CLAMP, Extrapolation.EXTEND, Extrapolation.IDENTITY]\\n Valid example:\\n      interpolate(value, [inputRange], [outputRange], {\\n        extrapolateLeft: Extrapolation.CLAMP,\\n        extrapolateRight: Extrapolation.IDENTITY\\n      }})\");}Object.assign(extrapolationConfig,type);return extrapolationConfig;})"};
      r6[0] = r9;
      r6[1] = r8;
      r6[2] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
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
      r7[0] = r10;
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
      r7[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r7 = make20807(r7);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r7.__closure = r8;
      r0 = 1861796590910.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r8 = {code: "(function internalInterpolate_Pnpm_interpolationTs4(x,narrowedInput,extrapolationConfig){let[getVal]=this.__closure;const{leftEdgeInput:leftEdgeInput,rightEdgeInput:rightEdgeInput,leftEdgeOutput:leftEdgeOutput,rightEdgeOutput:rightEdgeOutput}=narrowedInput;if(rightEdgeInput-leftEdgeInput===0){return leftEdgeOutput;}const progress=(x-leftEdgeInput)/(rightEdgeInput-leftEdgeInput);const val=leftEdgeOutput+progress*(rightEdgeOutput-leftEdgeOutput);const coef=rightEdgeOutput>=leftEdgeOutput?1:-1;if(coef*val<coef*leftEdgeOutput){return getVal(extrapolationConfig.extrapolateLeft,coef,val,leftEdgeOutput,rightEdgeOutput,x);}else if(coef*val>coef*rightEdgeOutput){return getVal(extrapolationConfig.extrapolateRight,coef,val,leftEdgeOutput,rightEdgeOutput,x);}return val;})"};
      r6[0] = r8;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r10 = r6;
      r8 = H.begin(r10);
      r6 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r4[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make20808(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 11943656015833.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r8 = {code: "(function interpolate_Pnpm_interpolationTs5(value,inputRange,outputRange,type){let[validateType,internalInterpolate]=this.__closure;if(inputRange.length<2||outputRange.length<2){throw new Error('[Reanimated] Interpolation input and output ranges should contain at least two values.');}const extrapolationConfig=validateType(type);const length=inputRange.length;let narrowedInput;if(value>inputRange[length-1]){narrowedInput={leftEdgeInput:inputRange[length-2],rightEdgeInput:inputRange[length-1],leftEdgeOutput:outputRange[length-2],rightEdgeOutput:outputRange[length-1]};}else{let left=1;let right=length-1;while(left<right){const mid=Math.floor((left+right)/2);if(value<=inputRange[mid]){right=mid;}else{left=mid+1;}}const segmentIndex=left;narrowedInput={leftEdgeInput:inputRange[segmentIndex-1],rightEdgeInput:inputRange[segmentIndex],leftEdgeOutput:outputRange[segmentIndex-1],rightEdgeOutput:outputRange[segmentIndex]};}return internalInterpolate(value,narrowedInput,extrapolationConfig);})"};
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
      r4 = make20809(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 5158302140286.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.interpolate = r4;
      r7 = [];
      r4 = {code: "(function clamp_Pnpm_interpolationTs6(value,min,max){return Math.min(Math.max(value,min),max);})"};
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
      r4 = make20810(r2);
      r0 = 9382877233223.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.clamp = r4;
      return r2;
    }, env);
  }

  // F20805 · getVal
  function make20805(env) {
    return H.capture(function getVal(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = env;
      r0 = r0[0];
      r1 = r0.IDENTITY;
      if (!(r1 === r3)) {
        r2 = arg3;
        r1 = r0.CLAMP;
        if (!(r1 === r3)) {
          r0 = r0.EXTEND;
          return r2;
        }
        r1 = arg2;
        r0 = arg4;
        r2 = r1 * r2;
        r1 = r1 * r0;
        if (!(r2 < r1)) {
          r1 = arg5;
          return r1;
        }
        return r0;
      }
      r0 = arg6;
      return r0;
    }, env);
  }

  // F20806 · isExtrapolate
  function make20806(env) {
    return H.capture(function isExtrapolate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r4 = r2.EXTEND;
      r0 = r3 === r4;
      if (!(r0)) {
        r4 = r2.CLAMP;
        r0 = r3 === r4;
      }
      if (!(r0)) {
        r2 = r2.IDENTITY;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F20807 · validateType
  function make20807(env) {
    return H.capture(function validateType(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r1 = {extrapolateLeft: null, extrapolateRight: null};
            r4 = r3[0];
            r5 = r4.EXTEND;
            r1.extrapolateLeft = r5;
            r4 = r4.EXTEND;
            r1.extrapolateRight = r4;
            if (r2) { block = 41; continue; }
            return r1;
          case 41:
            if (typeof r2 === "string") { block = 160; continue; }
            r4 = r2.extrapolateLeft;
            if (!r4) { block = 78; continue; }
            r5 = r3[1];
            r4 = r2.extrapolateLeft;
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            if (!r4) { block = 107; continue; }
          case 78:
            r4 = r2.extrapolateRight;
            if (!r4) { block = 138; continue; }
            r5 = r3[1];
            r4 = r2.extrapolateRight;
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            if (r4) { block = 138; continue; }
          case 107:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r8 = "[Reanimated] Unsupported value for \"interpolate\" \nSupported values: [\"extend\", \"clamp\", \"identity\", Extrapolation.CLAMP, Extrapolation.EXTEND, Extrapolation.IDENTITY]\n Valid example:\n      interpolate(value, [inputRange], [outputRange], {\n        extrapolateLeft: Extrapolation.CLAMP,\n        extrapolateRight: Extrapolation.IDENTITY\n      }})";
            r9 = r5;
            r4 = Reflect.construct(r6, [r8]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 138:
            r4 = globalThis;
            r5 = H.globalValue("Object");
            r4 = r5.assign;
            r4 = Reflect.apply(r4, r5, [r1, r2]);
            return r1;
          case 160:
            r3 = r3[1];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r2]);
            if (r3) { block = 205; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r8 = "[Reanimated] Unsupported value for \"interpolate\" \nSupported values: [\"extend\", \"clamp\", \"identity\", Extrapolation.CLAMP, Extrapolation.EXTEND, Extrapolation.IDENTITY]\n Valid example:\n        interpolate(value, [inputRange], [outputRange], \"clamp\")";
            r9 = r4;
            r3 = Reflect.construct(r5, [r8]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 205:
            r1.extrapolateLeft = r2;
            r1.extrapolateRight = r2;
            return r1;
        }
      }
    }, env);
  }

  // F20808 · internalInterpolate
  function make20808(env) {
    return H.capture(function internalInterpolate(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r6 = arg2;
      r7 = r6.leftEdgeInput;
      r5 = r6.rightEdgeInput;
      r4 = r6.leftEdgeOutput;
      r9 = r6.rightEdgeOutput;
      r6 = r5 - r7;
      r0 = 0;
      if (!(r6 === r0)) {
        r8 = arg1;
        r6 = r8 - r7;
        r5 = r5 - r7;
        r6 = r6 / r5;
        r5 = r9 - r4;
        r5 = r6 * r5;
        r7 = r4 + r5;
        r3 = r9 >= r4;
        r0 = -1;
        if (r3) {
          r0 = 1;
        }
        r6 = env;
        r5 = arg3;
        r1 = r0 * r7;
        r2 = r0 * r4;
        if (!(r1 < r2)) {
          r1 = r0 * r7;
          r2 = r0 * r9;
          if (!(r2 < r1)) {
            return r7;
          }
          r11 = r6[0];
          r17 = r5.extrapolateRight;
          r18 = void 0;
          r16 = r0;
          r15 = r7;
          r14 = r4;
          r13 = r9;
          r12 = r8;
          r10 = Reflect.apply(r11, r18, [r17, r16, r15, r14, r13, r12]);
          return r10;
        }
        r6 = r6[0];
        r17 = r5.extrapolateLeft;
        r18 = void 0;
        r16 = r0;
        r15 = r7;
        r14 = r4;
        r13 = r9;
        r12 = r8;
        r5 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13, r12]);
        return r5;
      }
      return r4;
    }, env);
  }

  // F20809 · interpolate
  function make20809(env) {
    return H.capture(function interpolate(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg2;
            r4 = r11.length;
            r2 = 2;
            if (r4 < r2) { block = 275; continue; }
            r9 = arg3;
            r4 = r9.length;
            if (r4 < r2) { block = 275; continue; }
            r4 = env;
            r7 = arg1;
            r6 = arg4;
            r5 = r4[0];
            r3 = void 0;
            r6 = Reflect.apply(r5, r3, [r6]);
            r10 = r11.length;
            r1 = 1;
            r0 = r10 - r1;
            r5 = r11[r0];
            if (r7 > r5) { block = 201; continue; }
            r13 = r10 - r1;
            r12 = globalThis;
            r5 = r1;
            r8 = r5;
            if (!(r8 < r13)) { block = 153; continue; }
          case 92:
            r15 = H.globalValue("Math");
            r14 = r15.floor;
            r16 = r5 + r13;
            r0 = r16 / r2;
            r16 = Reflect.apply(r14, r15, [r0]);
            r18 = r11[r16];
            r17 = r13;
            r15 = r5;
            r14 = r16;
            if (r7 <= r18) { block = 140; continue; }
            r15 = r16 + r1;
            r14 = r17;
          case 140:
            r13 = r14;
            r5 = r15;
            r8 = r5;
            if (r8 < r13) { block = 92; continue; }
          case 153:
            r5 = {leftEdgeInput: null, rightEdgeInput: null, leftEdgeOutput: null, rightEdgeOutput: null};
            r0 = r8 - r1;
            r12 = r11[r0];
            r5.leftEdgeInput = r12;
            r12 = r11[r8];
            r5.rightEdgeInput = r12;
            r12 = r9[r0];
            r5.leftEdgeOutput = r12;
            r8 = r9[r8];
            r5.rightEdgeOutput = r8;
            block = 262; continue;
          case 201:
            r8 = {leftEdgeInput: null, rightEdgeInput: null, leftEdgeOutput: null, rightEdgeOutput: null};
            r0 = r10 - r2;
            r12 = r11[r0];
            r8.leftEdgeInput = r12;
            r0 = r10 - r1;
            r11 = r11[r0];
            r8.rightEdgeInput = r11;
            r2 = r10 - r2;
            r11 = r9[r2];
            r8.leftEdgeOutput = r11;
            r1 = r10 - r1;
            r9 = r9[r1];
            r8.rightEdgeOutput = r9;
            r5 = r8;
          case 262:
            r4 = r4[1];
            r4 = Reflect.apply(r4, r3, [r7, r5, r6]);
            return r4;
          case 275:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r21 = "[Reanimated] Interpolation input and output ranges should contain at least two values.";
            r22 = r5;
            r4 = Reflect.construct(r6, [r21]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F20810 · clamp
  function make20810(env) {
    return H.capture(function clamp(arg1, arg2, arg3) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value = Reflect.apply(get_max, global_Math2, [arg1, arg2]);
      return Reflect.apply(get_min, global_Math, [value, arg3]);
    }, env);
  }

  return make778(void 0);
};
