// Metro 773 · interpolateColor
module.exports = function(H) {
  // F774
  function make774(env) {
    return H.capture(function module773(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r13 = metroRequire;
      r5 = exports;
      r12 = dependencies;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.Extrapolate = r2;
      r5.interpolateColor = r2;
      r4 = r12[0];
      r7 = Reflect.apply(r13, r2, [r4]);
      r6 = r7.default;
      r4 = r12[1];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r6 = r12[2];
      r6 = Reflect.apply(r13, r2, [r6]);
      r6 = r6.Extrapolation;
      r5.Extrapolate = r6;
      r6 = [];
      r7 = {code: "(function pnpm_interpolateColorTs1(value,inputRange,colors,options){let[interpolate,Extrapolation,hsvToColor]=this.__closure;let h=0;const{useCorrectedHSVInterpolation=true}=options;if(useCorrectedHSVInterpolation){const correctedInputRange=[inputRange[0]];const originalH=colors.h;const correctedH=[originalH[0]];for(let i=1;i<originalH.length;++i){const d=originalH[i]-originalH[i-1];if(originalH[i]>originalH[i-1]&&d>0.5){correctedInputRange.push(inputRange[i]);correctedInputRange.push(inputRange[i]+0.00001);correctedH.push(originalH[i]-1);correctedH.push(originalH[i]);}else if(originalH[i]<originalH[i-1]&&d<-0.5){correctedInputRange.push(inputRange[i]);correctedInputRange.push(inputRange[i]+0.00001);correctedH.push(originalH[i]+1);correctedH.push(originalH[i]);}else{correctedInputRange.push(inputRange[i]);correctedH.push(originalH[i]);}}h=(interpolate(value,correctedInputRange,correctedH,Extrapolation.CLAMP)+1)%1;}else{h=interpolate(value,inputRange,colors.h,Extrapolation.CLAMP);}const s=interpolate(value,inputRange,colors.s,Extrapolation.CLAMP);const v=interpolate(value,inputRange,colors.v,Extrapolation.CLAMP);const a=interpolate(value,inputRange,colors.a,Extrapolation.CLAMP);return hsvToColor(h,s,v,a);})"};
      r6[0] = r7;
      r7 = r12[2];
      r7 = Reflect.apply(r13, r2, [r7]);
      r7 = r7.interpolate;
      r6[1] = r7;
      r7 = r12[2];
      r7 = Reflect.apply(r13, r2, [r7]);
      r7 = r7.Extrapolation;
      r6[2] = r7;
      r7 = r12[3];
      r7 = Reflect.apply(r13, r2, [r7]);
      r7 = r7.hsvToColor;
      r6[3] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r14 = r6;
      r11 = H.begin(r14);
      r6 = r14;
      step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
      r6 = r11;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r10 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
        r9 = r11;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r7[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r14;
        step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
        r15 = r11;
        r3 = r15 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r7[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r15 = r11;
        r3 = r15 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r14;
          r1 = r3;
        }
      }
      r7[2] = r8;
      if (!(r1)) {
        H.close(r11, false);
      }
      r11 = make20786(r7);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r11.__closure = r7;
      r0 = 1153403873279.0;
      r11.__workletHash = r0;
      r11.__initData = r6;
      r8 = [];
      r6 = {code: "(function pnpm_interpolateColorTs2(x,gamma){return x.map(function(v){return Math.pow(v/255,gamma);});})"};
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
      r8 = make20787(r2);
      r0 = 2423489958508.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r9 = [];
      r6 = {code: "(function pnpm_interpolateColorTs3(x,gamma){return Math.round(Math.pow(x,1/gamma)*255);})"};
      r9[0] = r6;
      r6 = r9;
      r7 = H.begin(r6);
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20788(r2);
      r0 = 6994848284684.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r9 = {code: "(function pnpm_interpolateColorTs4(value,inputRange,colors,options){let[toLinearSpace,interpolate,Extrapolation,rgbaColor,toGammaSpace]=this.__closure;const{gamma=2.2}=options;let{r:outputR,g:outputG,b:outputB}=colors;if(gamma!==1){outputR=toLinearSpace(outputR,gamma);outputG=toLinearSpace(outputG,gamma);outputB=toLinearSpace(outputB,gamma);}const r=interpolate(value,inputRange,outputR,Extrapolation.CLAMP);const g=interpolate(value,inputRange,outputG,Extrapolation.CLAMP);const b=interpolate(value,inputRange,outputB,Extrapolation.CLAMP);const a=interpolate(value,inputRange,colors.a,Extrapolation.CLAMP);if(gamma===1){return rgbaColor(r,g,b,a);}return rgbaColor(toGammaSpace(r,gamma),toGammaSpace(g,gamma),toGammaSpace(b,gamma),a);})"};
      r6[0] = r9;
      r6[1] = r8;
      r8 = r12[2];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.interpolate;
      r6[2] = r8;
      r8 = r12[2];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.Extrapolation;
      r6[3] = r8;
      r8 = r12[3];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.rgbaColor;
      r6[4] = r8;
      r6[5] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r17 = r6;
      r9 = H.begin(r17);
      r6 = r17;
      step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
      r6 = r9;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r16 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
        r10 = r9;
        r3 = r10 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r8;
          r1 = r3;
        }
      }
      r7[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
        r10 = r9;
        r3 = r10 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r8;
          r1 = r3;
        }
      }
      r7[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
        r10 = r9;
        r3 = r10 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r7[2] = r14;
      r10 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
        r18 = r9;
        r3 = r18 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r7[3] = r10;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
        r18 = r9;
        r3 = r18 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r17;
          r1 = r3;
        }
      }
      r7[4] = r8;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make20789(r7);
      r7 = [];
      r7[0] = r16;
      r7[1] = r15;
      r7[2] = r14;
      r7[3] = r10;
      r7[4] = r8;
      r9.__closure = r7;
      r0 = 6202101295528.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r6 = [];
      r7 = {code: "(function pnpm_interpolateColorTs5(value,inputRange,colors,_options){let[interpolate,Extrapolation,culori,rgbaColor]=this.__closure;const l=interpolate(value,inputRange,colors.l,Extrapolation.CLAMP);const a=interpolate(value,inputRange,colors.a,Extrapolation.CLAMP);const b=interpolate(value,inputRange,colors.b,Extrapolation.CLAMP);const alpha=interpolate(value,inputRange,colors.alpha,Extrapolation.CLAMP);const{r:_r,g:_g,b:_b,alpha:_alpha}=culori.oklab.convert.toRgb({l:l,a:a,b:b,alpha:alpha});return rgbaColor(_r,_g,_b,_alpha);})"};
      r6[0] = r7;
      r7 = r12[2];
      r7 = Reflect.apply(r13, r2, [r7]);
      r7 = r7.interpolate;
      r6[1] = r7;
      r7 = r12[2];
      r7 = Reflect.apply(r13, r2, [r7]);
      r7 = r7.Extrapolation;
      r6[2] = r7;
      r7 = r4.default;
      r6[3] = r7;
      r7 = r12[3];
      r7 = Reflect.apply(r13, r2, [r7]);
      r7 = r7.rgbaColor;
      r6[4] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r17 = r6;
      r8 = H.begin(r17);
      r6 = r17;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r16 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r10;
          r1 = r3;
        }
      }
      r7[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r10;
          r1 = r3;
        }
      }
      r7[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r10 = r17;
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r18 = r8;
        r3 = r18 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r10;
          r1 = r3;
        }
      }
      r7[2] = r14;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
        r18 = r8;
        r3 = r18 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r17;
          r1 = r3;
        }
      }
      r7[3] = r10;
      if (!(r1)) {
        H.close(r8, false);
      }
      r7 = make20790(r7);
      r8 = [];
      r8[0] = r16;
      r8[1] = r15;
      r8[2] = r14;
      r8[3] = r10;
      r7.__closure = r8;
      r0 = 15661320741184.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r8 = {code: "(function pnpm_interpolateColorTs6(processedColors,convFromRgb){let[red,green,blue,opacity]=this.__closure;const ch1=[];const ch2=[];const ch3=[];const alpha=[];for(const processedColor of processedColors){const convertedColor=convFromRgb({r:red(processedColor),g:green(processedColor),b:blue(processedColor)});ch1.push(convertedColor.ch1);ch2.push(convertedColor.ch2);ch3.push(convertedColor.ch3);alpha.push(opacity(processedColor));}return{ch1:ch1,ch2:ch2,ch3:ch3,alpha:alpha};})"};
      r6[0] = r8;
      r8 = r12[3];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.red;
      r6[1] = r8;
      r8 = r12[3];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.green;
      r6[2] = r8;
      r8 = r12[3];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.blue;
      r6[3] = r8;
      r8 = r12[3];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.opacity;
      r6[4] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r18 = r6;
      r14 = H.begin(r18);
      r6 = r18;
      step = H.next(r14); if (step) { r10 = step.value; } else { r14 = r10 = void 0; };
      r6 = r14;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r17 = void 0;
      if (!(r1)) {
        r10 = r18;
        step = H.next(r14); if (step) { r10 = step.value; } else { r14 = r10 = void 0; };
        r15 = r14;
        r3 = r15 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r10;
          r1 = r3;
        }
      }
      r8[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        r10 = r18;
        step = H.next(r14); if (step) { r10 = step.value; } else { r14 = r10 = void 0; };
        r15 = r14;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r10;
          r1 = r3;
        }
      }
      r8[1] = r16;
      r15 = void 0;
      if (!(r1)) {
        r10 = r18;
        step = H.next(r14); if (step) { r10 = step.value; } else { r14 = r10 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r10;
          r1 = r3;
        }
      }
      r8[2] = r15;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r3 = r19 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r18;
          r1 = r3;
        }
      }
      r8[3] = r10;
      if (!(r1)) {
        H.close(r14, false);
      }
      r14 = make20791(r8);
      r8 = [];
      r8[0] = r17;
      r8[1] = r16;
      r8[2] = r15;
      r8[3] = r10;
      r14.__closure = r8;
      r0 = 8600454044240.0;
      r14.__workletHash = r0;
      r14.__initData = r6;
      r6 = [];
      r8 = {code: "(function pnpm_interpolateColorTs7(processedColors){let[_splitColorsIntoChannels]=this.__closure;const{ch1:ch1,ch2:ch2,ch3:ch3,alpha:alpha}=_splitColorsIntoChannels(processedColors,function(color){return{ch1:color.r,ch2:color.g,ch3:color.b};});return{r:ch1,g:ch2,b:ch3,a:alpha};})"};
      r6[0] = r8;
      r6[1] = r14;
      r8 = H.scope(env);
      r8[0] = r2;
      r16 = r6;
      r10 = H.begin(r16);
      r6 = r16;
      step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
      r6 = r10;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r15;
      }
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
        r17 = r10;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r16;
          r1 = r3;
        }
      }
      r8[0] = r15;
      if (!(r1)) {
        H.close(r10, false);
      }
      r8 = make20792(r8);
      r10 = [];
      r10[0] = r15;
      r8.__closure = r10;
      r0 = 12146608615261.0;
      r8.__workletHash = r0;
      r8.__initData = r6;
      r6 = [];
      r10 = {code: "(function pnpm_interpolateColorTs8(processedColors){let[_splitColorsIntoChannels,RGBtoHSV]=this.__closure;const{ch1:ch1,ch2:ch2,ch3:ch3,alpha:alpha}=_splitColorsIntoChannels(processedColors,function(color){const hsvColor=RGBtoHSV(color.r,color.g,color.b);return{ch1:hsvColor.h,ch2:hsvColor.s,ch3:hsvColor.v};});return{h:ch1,s:ch2,v:ch3,a:alpha};})"};
      r6[0] = r10;
      r6[1] = r14;
      r10 = r12[3];
      r10 = Reflect.apply(r13, r2, [r10]);
      r10 = r10.RGBtoHSV;
      r6[2] = r10;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r18 = r6;
      r15 = H.begin(r18);
      r6 = r18;
      step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
      r6 = r15;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r16;
      }
      r17 = void 0;
      if (!(r1)) {
        r16 = r18;
        step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
        r19 = r15;
        r3 = r19 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r16;
          r1 = r3;
        }
      }
      r10[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r19 = r15;
        r3 = r19 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r18;
          r1 = r3;
        }
      }
      r10[1] = r16;
      if (!(r1)) {
        H.close(r15, false);
      }
      r10 = make20793(r10);
      r15 = [];
      r15[0] = r17;
      r15[1] = r16;
      r10.__closure = r15;
      r0 = 572495119813.0;
      r10.__workletHash = r0;
      r10.__initData = r6;
      r6 = [];
      r15 = {code: "(function pnpm_interpolateColorTs9(processedColors){let[_splitColorsIntoChannels,culori]=this.__closure;const{ch1:ch1,ch2:ch2,ch3:ch3,alpha:alpha}=_splitColorsIntoChannels(processedColors,function(color){const labColor=culori.oklab.convert.fromRgb(color);return{ch1:labColor.l,ch2:labColor.a,ch3:labColor.b};});return{l:ch1,a:ch2,b:ch3,alpha:alpha};})"};
      r6[0] = r15;
      r6[1] = r14;
      r4 = r4.default;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r17 = r6;
      r14 = H.begin(r17);
      r6 = r17;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r6 = r14;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r15;
      }
      r16 = void 0;
      if (!(r1)) {
        r15 = r17;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r18 = r14;
        r3 = r18 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
        r18 = r14;
        r3 = r18 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r17;
          r1 = r3;
        }
      }
      r4[1] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r4 = make20794(r4);
      r14 = [];
      r14[0] = r16;
      r14[1] = r15;
      r4.__closure = r14;
      r0 = 6103883922043.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r14 = {code: "(function processColorRanges_Pnpm_interpolateColorTs10(inputRange,outputRange){let[processColor,TRANSPARENCY_MASK]=this.__closure;const processedInputRange=[];const processedOutputRange=[];let isPrevTransparent=false;for(let i=0;i<inputRange.length;i++){const color=outputRange[i];const processedColor=processColor(color);const isTransparent=color==='transparent';if(!isTransparent){if(isPrevTransparent){processedInputRange.push(inputRange[i-1]);processedOutputRange.push(processedColor&TRANSPARENCY_MASK);}processedInputRange.push(inputRange[i]);processedOutputRange.push(processedColor);}else if(!isPrevTransparent){if(isTransparent&&i>0){const lastProcessedColor=processedOutputRange[processedOutputRange.length-1];processedInputRange.push(inputRange[i]);processedOutputRange.push(lastProcessedColor&TRANSPARENCY_MASK);}}else if(i===inputRange.length-1&&!processedOutputRange.length){const lastindex=inputRange.length-1;processedInputRange.push(inputRange[0],inputRange[lastindex]);processedOutputRange.push(0,0);}isPrevTransparent=isTransparent;}return[processedInputRange,processedOutputRange];})"};
      r6[0] = r14;
      r12 = r12[4];
      r12 = Reflect.apply(r13, r2, [r12]);
      r12 = r12.processColor;
      r6[1] = r12;
      r0 = 16777215;
      r6[2] = r0;
      r12 = H.scope(env);
      r12[0] = r2;
      r12[1] = r2;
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
      r12 = make20795(r12);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r12.__closure = r13;
      r0 = 3625362273837.0;
      r12.__workletHash = r0;
      r12.__initData = r6;
      r6 = [];
      r13 = {code: "(function interpolateColor_Pnpm_interpolateColorTs11(value,inputRange,outputRange,colorSpace='RGB',options={}){let[processColorRanges,interpolateColorsHSV,getInterpolateHSV,interpolateColorsRGB,getInterpolateRGB,interpolateColorsLAB,getInterpolateLAB]=this.__closure;const[processedInputRange,processedOutputRange]=processColorRanges(inputRange,outputRange);if(colorSpace==='HSV'){return interpolateColorsHSV(value,processedInputRange,getInterpolateHSV(processedOutputRange),options);}else if(colorSpace==='RGB'){return interpolateColorsRGB(value,processedInputRange,getInterpolateRGB(processedOutputRange),options);}else if(colorSpace==='LAB'){return interpolateColorsLAB(value,processedInputRange,getInterpolateLAB(processedOutputRange),options);}throw new Error(\"[Reanimated] Invalid color space provided: \"+colorSpace+\". Supported values are: ['RGB', 'HSV', 'LAB'].\");})"};
      r6[0] = r13;
      r6[1] = r12;
      r6[2] = r11;
      r6[3] = r10;
      r6[4] = r9;
      r6[5] = r8;
      r6[6] = r7;
      r6[7] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r15 = r6;
      r7 = H.begin(r15);
      r6 = r15;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r14 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r15;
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
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r15;
          r1 = r3;
        }
      }
      r4[6] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20796(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 9257625282200.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.interpolateColor = r4;
      return r2;
    }, env);
  }

  // F20786 · pnpm_interpolateColorTs1
  function make20786(env) {
    return H.capture(function pnpm_interpolateColorTs1(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg4;
            r10 = r9.useCorrectedHSVInterpolation;
            r7 = void 0;
            if (!(r10 === r7)) { block = 19; continue; }
            r10 = true;
          case 19:
            r9 = env;
            r17 = arg1;
            r16 = arg2;
            r14 = arg3;
            if (r10) { block = 74; continue; }
            r11 = r9[0];
            r23 = r14.h;
            r10 = r9[1];
            r22 = r10.CLAMP;
            r26 = void 0;
            r25 = r17;
            r24 = r16;
            r13 = Reflect.apply(r11, r26, [r25, r24, r23, r22]);
            r15 = r11;
            block = 428; continue;
          case 74:
            r11 = r16[0];
            r20 = [];
            r20[0] = r11;
            r12 = r14.h;
            r11 = r12[0];
            r19 = [];
            r19[0] = r11;
            r11 = r12.length;
            r3 = 1;
            r8 = r3 < r11;
            r4 = 1e-05;
            r5 = -0.5;
            r6 = 0.5;
            r1 = r3;
            if (!r8) { block = 385; continue; }
          case 155:
            r18 = r12[r1];
            r2 = r1 - r3;
            r11 = r12[r2];
            r11 = r18 - r11;
            r21 = r12[r1];
            r18 = r12[r2];
            r0 = r1;
            if (!(r21 > r18)) { block = 190; continue; }
            if (r11 > r6) { block = 305; continue; }
          case 190:
            r21 = r12[r0];
            r18 = r12[r2];
            if (!(r21 < r18)) { block = 206; continue; }
            if (r11 < r5) { block = 239; continue; }
          case 206:
            r18 = r20.push;
            r11 = r16[r0];
            r11 = Reflect.apply(r18, r20, [r11]);
            r18 = r19.push;
            r11 = r12[r0];
            r11 = Reflect.apply(r18, r19, [r11]);
            block = 369; continue;
          case 239:
            r18 = r20.push;
            r11 = r16[r0];
            r11 = Reflect.apply(r18, r20, [r11]);
            r18 = r20.push;
            r11 = r16[r0];
            r11 = r11 + r4;
            r11 = Reflect.apply(r18, r20, [r11]);
            r18 = r19.push;
            r11 = r12[r0];
            r11 = r11 + r3;
            r11 = Reflect.apply(r18, r19, [r11]);
            r18 = r19.push;
            r11 = r12[r0];
            r11 = Reflect.apply(r18, r19, [r11]);
            block = 369; continue;
          case 305:
            r18 = r20.push;
            r11 = r16[r0];
            r11 = Reflect.apply(r18, r20, [r11]);
            r18 = r20.push;
            r11 = r16[r0];
            r11 = r11 + r4;
            r11 = Reflect.apply(r18, r20, [r11]);
            r11 = r19.push;
            r18 = r12[r0];
            r2 = r18 - r3;
            r11 = Reflect.apply(r11, r19, [r2]);
            r18 = r19.push;
            r11 = r12[r0];
            r11 = Reflect.apply(r18, r19, [r11]);
          case 369:
            r1 = r0 + r3;
            r11 = r12.length;
            if (r1 < r11) { block = 155; continue; }
          case 385:
            r11 = r9[0];
            r12 = r9[1];
            r22 = r12.CLAMP;
            r26 = void 0;
            r25 = r17;
            r24 = r20;
            r23 = r19;
            r18 = Reflect.apply(r11, r26, [r25, r24, r23, r22]);
            r18 = r18 + r3;
            r13 = r18 % r3;
            r10 = r12;
            r15 = r11;
          case 428:
            r23 = r14.s;
            r22 = r10.CLAMP;
            r26 = void 0;
            r25 = r17;
            r24 = r16;
            r12 = Reflect.apply(r15, r26, [r25, r24, r23, r22]);
            r23 = r14.v;
            r22 = r10.CLAMP;
            r25 = r17;
            r24 = r16;
            r11 = Reflect.apply(r15, r26, [r25, r24, r23, r22]);
            r23 = r14.a;
            r22 = r10.CLAMP;
            r25 = r17;
            r24 = r16;
            r22 = Reflect.apply(r15, r26, [r25, r24, r23, r22]);
            r9 = r9[2];
            r25 = r13;
            r24 = r12;
            r23 = r11;
            r9 = Reflect.apply(r9, r26, [r25, r24, r23, r22]);
            return r9;
        }
      }
    }, env);
  }

  // F20787 · pnpm_interpolateColorTs2
  function make20787(env) {
    return H.capture(function pnpm_interpolateColorTs2(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make30966(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F20788 · pnpm_interpolateColorTs3
  function make20788(env) {
    return H.capture(function pnpm_interpolateColorTs3(arg1, arg2) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const global_Math2 = H.globalValue("Math");
      const get_pow = global_Math2.pow;
      const value = 1 / arg2;
      const value2 = Reflect.apply(get_pow, global_Math2, [arg1, value]);
      const value3 = value2 * 255;
      return Reflect.apply(get_round, global_Math, [value3]);
    }, env);
  }

  // F20789 · pnpm_interpolateColorTs4
  function make20789(env) {
    return H.capture(function pnpm_interpolateColorTs4(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = arg4;
      r11 = r2.gamma;
      r1 = void 0;
      if (!(!(r11 === r1))) {
        r11 = 2.2;
      }
      r2 = env;
      r7 = arg3;
      r3 = r7.r;
      r4 = r7.g;
      r9 = r7.b;
      r0 = 1;
      r12 = r9;
      r5 = r4;
      r6 = r3;
      if (!(r11 === r0)) {
        r8 = r2[0];
        r6 = Reflect.apply(r8, r1, [r3, r11]);
        r5 = Reflect.apply(r8, r1, [r4, r11]);
        r12 = Reflect.apply(r8, r1, [r9, r11]);
      }
      r10 = arg1;
      r9 = arg2;
      r8 = r2[1];
      r3 = r2[2];
      r13 = r3.CLAMP;
      r17 = void 0;
      r16 = r10;
      r15 = r9;
      r14 = r6;
      r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13]);
      r13 = r3.CLAMP;
      r16 = r10;
      r15 = r9;
      r14 = r5;
      r5 = Reflect.apply(r8, r17, [r16, r15, r14, r13]);
      r13 = r3.CLAMP;
      r16 = r10;
      r15 = r9;
      r14 = r12;
      r4 = Reflect.apply(r8, r17, [r16, r15, r14, r13]);
      r14 = r7.a;
      r13 = r3.CLAMP;
      r16 = r10;
      r15 = r9;
      r3 = Reflect.apply(r8, r17, [r16, r15, r14, r13]);
      if (!(r11 === r0)) {
        r10 = r2[3];
        r7 = r2[4];
        r9 = Reflect.apply(r7, r1, [r6, r11]);
        r8 = Reflect.apply(r7, r1, [r5, r11]);
        r14 = Reflect.apply(r7, r1, [r4, r11]);
        r17 = void 0;
        r16 = r9;
        r15 = r8;
        r13 = r3;
        r7 = Reflect.apply(r10, r17, [r16, r15, r14, r13]);
        return r7;
      }
      r2 = r2[3];
      r17 = void 0;
      r16 = r6;
      r15 = r5;
      r14 = r4;
      r13 = r3;
      r2 = Reflect.apply(r2, r17, [r16, r15, r14, r13]);
      return r2;
    }, env);
  }

  // F20790 · pnpm_interpolateColorTs5
  function make20790(env) {
    return H.capture(function pnpm_interpolateColorTs5(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[0];
      const get_l = arg3.l;
      const value2 = env[1];
      const get_CLAMP = value2.CLAMP;
      const value3 = value(arg1, arg2, get_l, get_CLAMP);
      const get_a = arg3.a;
      const get_CLAMP2 = value2.CLAMP;
      const value4 = value(arg1, arg2, get_a, get_CLAMP2);
      const get_b = arg3.b;
      const get_CLAMP3 = value2.CLAMP;
      const value5 = value(arg1, arg2, get_b, get_CLAMP3);
      const get_alpha = arg3.alpha;
      const get_CLAMP4 = value2.CLAMP;
      const value6 = value(arg1, arg2, get_alpha, get_CLAMP4);
      const value7 = env[2];
      const get_oklab = value7.oklab;
      const get_convert = get_oklab.convert;
      const get_toRgb = get_convert.toRgb;
      const value8 = {l: null, a: null, b: null, alpha: null};
      value8.l = value3;
      value8.a = value4;
      value8.b = value5;
      value8.alpha = value6;
      const value9 = Reflect.apply(get_toRgb, get_convert, [value8]);
      const get_r = value9.r;
      const get_g = value9.g;
      const get_b2 = value9.b;
      const get_alpha2 = value9.alpha;
      const value10 = env[3];
      return value10(get_r, get_g, get_b2, get_alpha2);
    }, env);
  }

  // F20791 · pnpm_interpolateColorTs6
  function make20791(env) {
    return H.capture(function pnpm_interpolateColorTs6(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r7 = arg2;
              r4 = [];
              r3 = [];
              r2 = [];
              r1 = [];
              r6 = arg1;
              r5 = H.begin(r6);
              r0 = void 0;
            case 30:
              handler = -1;
              r9 = r6;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 180; continue; }
              handler = 173;
              r9 = {r: null, g: null, b: null};
              r10 = r8[0];
              r10 = Reflect.apply(r10, r0, [r11]);
              r9.r = r10;
              r10 = r8[1];
              r10 = Reflect.apply(r10, r0, [r11]);
              r9.g = r10;
              r10 = r8[2];
              r10 = Reflect.apply(r10, r0, [r11]);
              r9.b = r10;
              r9 = Reflect.apply(r7, r0, [r9]);
              r12 = r4.push;
              r10 = r9.ch1;
              r10 = Reflect.apply(r12, r4, [r10]);
              r12 = r3.push;
              r10 = r9.ch2;
              r10 = Reflect.apply(r12, r3, [r10]);
              r10 = r2.push;
              r9 = r9.ch3;
              r9 = Reflect.apply(r10, r2, [r9]);
              r10 = r1.push;
              r9 = r8[3];
              r9 = Reflect.apply(r9, r0, [r11]);
              r9 = Reflect.apply(r10, r1, [r9]);
              block = 30; continue;
            case 173:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 180:
              handler = -1;
              r0 = {ch1: null, ch2: null, ch3: null, alpha: null};
              r0.ch1 = r4;
              r0.ch2 = r3;
              r0.ch3 = r2;
              r0.alpha = r1;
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

  // F20792 · pnpm_interpolateColorTs7
  function make20792(env) {
    return H.capture(function pnpm_interpolateColorTs7(arg1) {
      "use strict";
      const value = env[0];
      const value2 = make30967(void 0);
      const value3 = value(arg1, value2);
      const get_ch1 = value3.ch1;
      const get_ch2 = value3.ch2;
      const get_ch3 = value3.ch3;
      const get_alpha = value3.alpha;
      const value4 = {r: null, g: null, b: null, a: null};
      value4.r = get_ch1;
      value4.g = get_ch2;
      value4.b = get_ch3;
      value4.a = get_alpha;
      return value4;
    }, env);
  }

  // F20793 · pnpm_interpolateColorTs8
  function make20793(env) {
    return H.capture(function pnpm_interpolateColorTs8(arg1) {
      "use strict";
      const value = env[0];
      const value2 = make30968(env);
      const value3 = value(arg1, value2);
      const get_ch1 = value3.ch1;
      const get_ch2 = value3.ch2;
      const get_ch3 = value3.ch3;
      const get_alpha = value3.alpha;
      const value4 = {h: null, s: null, v: null, a: null};
      value4.h = get_ch1;
      value4.s = get_ch2;
      value4.v = get_ch3;
      value4.a = get_alpha;
      return value4;
    }, env);
  }

  // F20794 · pnpm_interpolateColorTs9
  function make20794(env) {
    return H.capture(function pnpm_interpolateColorTs9(arg1) {
      "use strict";
      const value = env[0];
      const value2 = make30969(env);
      const value3 = value(arg1, value2);
      const get_ch1 = value3.ch1;
      const get_ch2 = value3.ch2;
      const get_ch3 = value3.ch3;
      const get_alpha = value3.alpha;
      const value4 = {l: null, a: null, b: null, alpha: null};
      value4.l = get_ch1;
      value4.a = get_ch2;
      value4.b = get_ch3;
      value4.alpha = get_alpha;
      return value4;
    }, env);
  }

  // F20795 · processColorRanges
  function make20795(env) {
    return H.capture(function processColorRanges(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r14 = arg1;
            r13 = arg2;
            r11 = [];
            r10 = [];
            r9 = r14.length;
            r4 = 0;
            r6 = r4 < r9;
            r2 = 1;
            r7 = void 0;
            r12 = "transparent";
            r1 = 0;
            r5 = false;
            if (!r6) { block = 274; continue; }
          case 47:
            r9 = r13[r1];
            r16 = r15[0];
            r16 = Reflect.apply(r16, r7, [r9]);
            r6 = r9 === r12;
            r3 = r1;
            r8 = r5;
            if (r6) { block = 138; continue; }
            if (!r8) { block = 112; continue; }
            r17 = r11.push;
            r0 = r3 - r2;
            r9 = r14[r0];
            r9 = Reflect.apply(r17, r11, [r9]);
            r17 = r10.push;
            r9 = r15[1];
            r9 = r16 & r9;
            r9 = Reflect.apply(r17, r10, [r9]);
          case 112:
            r17 = r11.push;
            r9 = r14[r3];
            r9 = Reflect.apply(r17, r11, [r9]);
            r9 = r10.push;
            r9 = Reflect.apply(r9, r10, [r16]);
            block = 255; continue;
          case 138:
            if (r8) { block = 195; continue; }
            if (!r6) { block = 255; continue; }
            if (!(r4 < r3)) { block = 255; continue; }
            r9 = r10.length;
            r0 = r9 - r2;
            r17 = r10[r0];
            r16 = r11.push;
            r9 = r14[r3];
            r9 = Reflect.apply(r16, r11, [r9]);
            r16 = r10.push;
            r9 = r15[1];
            r9 = r17 & r9;
            r9 = Reflect.apply(r16, r10, [r9]);
            block = 255; continue;
          case 195:
            r9 = r14.length;
            r0 = r9 - r2;
            if (!(r3 === r0)) { block = 255; continue; }
            r9 = r10.length;
            if (r9) { block = 255; continue; }
            r9 = r14.length;
            r0 = r9 - r2;
            r17 = r11.push;
            r16 = r14[0];
            r9 = r14[r0];
            r9 = Reflect.apply(r17, r11, [r16, r9]);
            r9 = r10.push;
            r9 = Reflect.apply(r9, r10, [r4, r4]);
          case 255:
            r1 = r3 + r2;
            r9 = r14.length;
            r5 = r6;
            if (r1 < r9) { block = 47; continue; }
          case 274:
            r9 = [];
            r9[0] = r11;
            r9[1] = r10;
            return r9;
        }
      }
    }, env);
  }

  // F20796 · interpolateColor
  function make20796(env) {
    return H.capture(function interpolateColor(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r12 = arguments[3];
      r0 = void 0;
      if (!(!(r12 === r0))) {
        r12 = "RGB";
      }
      r7 = arguments[4];
      if (!(!(r7 === r0))) {
        r7 = {};
      }
      r3 = env;
      r6 = arg2;
      r5 = arg3;
      r4 = r3[0];
      r6 = Reflect.apply(r4, r0, [r6, r5]);
      r5 = r6;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r6 = r4;
      r1 = r6 === r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r9 = r4;
        r2 = r9 === r0;
        r8 = void 0;
        r1 = r2;
        if (!(r2)) {
          r8 = r5;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r5 = arg1;
      r4 = "HSV";
      if (!(r12 === r4)) {
        r4 = "RGB";
        if (!(r12 === r4)) {
          r4 = "LAB";
          if (!(r12 === r4)) {
            r4 = globalThis;
            r10 = H.globalValue("Error");
            r4 = H.globalValue("HermesInternal");
            r11 = r4.concat;
            r9 = ". Supported values are: ['RGB', 'HSV', 'LAB'].";
            r4 = "[Reanimated] Invalid color space provided: ";
            r16 = Reflect.apply(r11, r4, [r12, r9]);
            r9 = void 0;
            r17 = r9;
            r4 = Reflect.construct(r10, [r16]);
            r4 = H.isObject(r4) ? r4 : r9;
            throw r4;
          }
          r9 = r3[5];
          r4 = r3[6];
          r14 = Reflect.apply(r4, r0, [r8]);
          r17 = void 0;
          r16 = r5;
          r15 = r6;
          r13 = r7;
          r4 = Reflect.apply(r9, r17, [r16, r15, r14, r13]);
          return r4;
        }
        r9 = r3[3];
        r4 = r3[4];
        r14 = Reflect.apply(r4, r0, [r8]);
        r17 = void 0;
        r16 = r5;
        r15 = r6;
        r13 = r7;
        r4 = Reflect.apply(r9, r17, [r16, r15, r14, r13]);
        return r4;
      }
      r4 = r3[1];
      r3 = r3[2];
      r14 = Reflect.apply(r3, r0, [r8]);
      r17 = void 0;
      r16 = r5;
      r15 = r6;
      r13 = r7;
      r3 = Reflect.apply(r4, r17, [r16, r15, r14, r13]);
      return r3;
    }, env);
  }

  // F30966
  function make30966(env) {
    return H.capture(function fn30966(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_pow = global_Math.pow;
      const value = arg1 / 255;
      const value2 = env[0];
      return Reflect.apply(get_pow, global_Math, [value, value2]);
    }, env);
  }

  // F30967
  function make30967(env) {
    return H.capture(function fn30967(arg1) {
      "use strict";
      const value = {ch1: null, ch2: null, ch3: null};
      const get_r = arg1.r;
      value.ch1 = get_r;
      const get_g = arg1.g;
      value.ch2 = get_g;
      const get_b = arg1.b;
      value.ch3 = get_b;
      return value;
    }, env);
  }

  // F30968
  function make30968(env) {
    return H.capture(function fn30968(arg1) {
      "use strict";
      const value = env[1];
      const get_r = arg1.r;
      const get_g = arg1.g;
      const get_b = arg1.b;
      const value2 = value(get_r, get_g, get_b);
      const value3 = {ch1: null, ch2: null, ch3: null};
      const get_h = value2.h;
      value3.ch1 = get_h;
      const get_s = value2.s;
      value3.ch2 = get_s;
      const get_v = value2.v;
      value3.ch3 = get_v;
      return value3;
    }, env);
  }

  // F30969
  function make30969(env) {
    return H.capture(function fn30969(arg1) {
      "use strict";
      const value = env[1];
      const get_oklab = value.oklab;
      const get_convert = get_oklab.convert;
      const get_fromRgb = get_convert.fromRgb;
      const value2 = Reflect.apply(get_fromRgb, get_convert, [arg1]);
      const value3 = {ch1: null, ch2: null, ch3: null};
      const get_l = value2.l;
      value3.ch1 = get_l;
      const get_a = value2.a;
      value3.ch2 = get_a;
      const get_b = value2.b;
      value3.ch3 = get_b;
      return value3;
    }, env);
  }

  return make774(void 0);
};
