// Metro 651 · processBackgroundImage
module.exports = function(H) {
  // F652
  function make652(env) {
    return H.capture(function module651(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      r17 = metroRequire;
      r6 = exports;
      r16 = dependencies;
      r5 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r9, r10, [r6, r8, r7]);
      r3 = void 0;
      r6.ERROR_MESSAGES = r3;
      r6.processBackgroundImage = r3;
      r7 = H.globalValue("RegExp");
      r8 = r16[0];
      r8 = Reflect.apply(r17, r3, [r8]);
      r10 = r8.CSS_NUMBER_PATTERN;
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r8 = "px$";
      r5 = "^";
      r33 = Reflect.apply(r9, r5, [r10, r8]);
      r14 = void 0;
      r34 = r14;
      r13 = Reflect.construct(r7, [r33]);
      r8 = [];
      r5 = {code: "(function invalidDirection_Pnpm_backgroundImageTs1(direction){return\"Invalid direction \\\"\"+direction+\"\\\" in background image.\";})"};
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = {code: "(function invalidPosition_Pnpm_backgroundImageTs2(position){return\"Invalid position \\\"\"+String(position)+\"\\\" in background image color stop.\";})"};
      r9 = {invalidDirection: null, invalidPosition: null, invalidShape: null, invalidSize: null, invalidRadialPosition: null, invalidTransitionHint: null, notEnoughColorStops: null};
      r7 = make20379(r3);
      r0 = 8391908048206.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r9.invalidDirection = r7;
      r8 = [];
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = {code: "(function invalidShape_Pnpm_backgroundImageTs3(shape){return\"Invalid shape \\\"\"+shape+\"\\\" in radial gradient.\";})"};
      r7 = make20380(r3);
      r0 = 86101785052.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r9.invalidPosition = r7;
      r8 = [];
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = {code: "(function invalidSize_Pnpm_backgroundImageTs4(size){return\"Invalid size \"+JSON.stringify(size)+\" in radial gradient.\";})"};
      r7 = make20381(r3);
      r0 = 5213940388048.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r9.invalidShape = r7;
      r8 = [];
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = {code: "(function invalidRadialPosition_Pnpm_backgroundImageTs5(position){return\"Invalid position \"+JSON.stringify(position)+\" in radial gradient.\";})"};
      r7 = make20382(r3);
      r0 = 10880037446499.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r9.invalidSize = r7;
      r8 = [];
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = {code: "(function invalidTransitionHint_Pnpm_backgroundImageTs6(position){return\"Invalid transition hint \\\"\"+String(position)+\"\\\" in background image: a hint must be placed between two color stops.\";})"};
      r7 = make20383(r3);
      r0 = 17095802691313.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r9.invalidRadialPosition = r7;
      r8 = [];
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = {code: "(function notEnoughColorStops_Pnpm_backgroundImageTs7(count){return\"Background image gradient must have at least two color stops, got \"+count+\".\";})"};
      r7 = make20384(r3);
      r0 = 15862895149450.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r9.invalidTransitionHint = r7;
      r8 = [];
      r8[0] = r5;
      r7 = r8;
      r5 = H.begin(r7);
      step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
      r8 = r5;
      r2 = r8 === r3;
      r8 = void 0;
      if (!(r2)) {
        r8 = r7;
      }
      if (!(r2)) {
        H.close(r5, false);
      }
      r7 = new RegExp("\\s+", "g");
      r5 = make20385(r3);
      r0 = 6814808022689.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r9.notEnoughColorStops = r5;
      r6.ERROR_MESSAGES = r9;
      r5 = [];
      r8 = {code: "(function pnpm_backgroundImageTs8(direction){let[WHITESPACE_NORMALIZE_REGEX]=this.__closure;switch(direction.replace(WHITESPACE_NORMALIZE_REGEX,' ')){case'to top':return{type:'angle',value:0};case'to right':return{type:'angle',value:90};case'to bottom':return{type:'angle',value:180};case'to left':return{type:'angle',value:270};case'to top right':case'to right top':return{type:'keyword',value:'to top right'};case'to bottom right':case'to right bottom':return{type:'keyword',value:'to bottom right'};case'to top left':case'to left top':return{type:'keyword',value:'to top left'};case'to bottom left':case'to left bottom':return{type:'keyword',value:'to bottom left'};default:return null;}})"};
      r5[0] = r8;
      r5[1] = r7;
      r7 = H.scope(env);
      r7[0] = r3;
      r11 = r5;
      r8 = H.begin(r11);
      r5 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r5 = r8;
      r2 = r5 === r3;
      r5 = void 0;
      if (!(r2)) {
        r5 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r11;
          r2 = r4;
        }
      }
      r7[0] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r7 = make20386(r7);
      r8 = [];
      r8[0] = r10;
      r7.__closure = r8;
      r0 = 1029907569958.0;
      r7.__workletHash = r0;
      r7.__initData = r5;
      r5 = [];
      r8 = {code: "(function pnpm_backgroundImageTs9(direction){let[getAngleInDegrees,getDirectionForKeyword]=this.__closure;const normalized=direction.toLowerCase();const angle=getAngleInDegrees(normalized);if(angle!==null){return{type:'angle',value:angle};}return getDirectionForKeyword(normalized);})"};
      r5[0] = r8;
      r8 = r16[0];
      r8 = Reflect.apply(r17, r3, [r8]);
      r8 = r8.getAngleInDegrees;
      r5[1] = r8;
      r5[2] = r7;
      r7 = H.scope(env);
      r7[0] = r3;
      r7[1] = r3;
      r12 = r5;
      r11 = H.begin(r12);
      r5 = r12;
      step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
      r5 = r11;
      r2 = r5 === r3;
      r5 = void 0;
      if (!(r2)) {
        r5 = r8;
      }
      r10 = void 0;
      if (!(r2)) {
        r8 = r12;
        step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
        r15 = r11;
        r4 = r15 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r8;
          r2 = r4;
        }
      }
      r7[0] = r10;
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r15 = r11;
        r4 = r15 === r3;
        r8 = void 0;
        r2 = r4;
        if (!(r4)) {
          r8 = r12;
          r2 = r4;
        }
      }
      r7[1] = r8;
      if (!(r2)) {
        H.close(r11, false);
      }
      r23 = {type: "angle", value: 180};
      r12 = make20387(r7);
      r7 = [];
      r7[0] = r10;
      r7[1] = r8;
      r12.__closure = r7;
      r0 = 16180684646153.0;
      r12.__workletHash = r0;
      r12.__initData = r5;
      r5 = [];
      r7 = {code: "(function pnpm_backgroundImageTs10(direction){let[DEFAULT_DIRECTION,parseDirection,ERROR_MESSAGES]=this.__closure;if(direction==null){return DEFAULT_DIRECTION;}const parsed=parseDirection(direction);if(parsed===null){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidDirection(direction));}return parsed;})"};
      r5[0] = r7;
      r5[1] = r23;
      r5[2] = r12;
      r5[3] = r9;
      r7 = H.scope(env);
      r7[0] = r3;
      r7[1] = r3;
      r7[2] = r3;
      r18 = r5;
      r11 = H.begin(r18);
      r5 = r18;
      step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
      r5 = r11;
      r2 = r5 === r3;
      r5 = void 0;
      if (!(r2)) {
        r5 = r8;
      }
      r15 = void 0;
      if (!(r2)) {
        r8 = r18;
        step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
        r10 = r11;
        r4 = r10 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r8;
          r2 = r4;
        }
      }
      r7[0] = r15;
      r10 = void 0;
      if (!(r2)) {
        r8 = r18;
        step = H.next(r11); if (step) { r8 = step.value; } else { r11 = r8 = void 0; };
        r19 = r11;
        r4 = r19 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r8;
          r2 = r4;
        }
      }
      r7[1] = r10;
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
        r19 = r11;
        r4 = r19 === r3;
        r8 = void 0;
        r2 = r4;
        if (!(r4)) {
          r8 = r18;
          r2 = r4;
        }
      }
      r7[2] = r8;
      if (!(r2)) {
        H.close(r11, false);
      }
      r11 = make20388(r7);
      r7 = [];
      r7[0] = r15;
      r7[1] = r10;
      r7[2] = r8;
      r11.__closure = r7;
      r0 = 14915841106540.0;
      r11.__workletHash = r0;
      r11.__initData = r5;
      r5 = [];
      r7 = {code: "(function pnpm_backgroundImageTs11(position){let[isPercentage]=this.__closure;return Number.isFinite(position)||isPercentage(position);})"};
      r5[0] = r7;
      r7 = r16[0];
      r7 = Reflect.apply(r17, r3, [r7]);
      r7 = r7.isPercentage;
      r5[1] = r7;
      r7 = H.scope(env);
      r7[0] = r3;
      r15 = r5;
      r10 = H.begin(r15);
      r5 = r15;
      step = H.next(r10); if (step) { r8 = step.value; } else { r10 = r8 = void 0; };
      r5 = r10;
      r2 = r5 === r3;
      r5 = void 0;
      if (!(r2)) {
        r5 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
        r18 = r10;
        r4 = r18 === r3;
        r8 = void 0;
        r2 = r4;
        if (!(r4)) {
          r8 = r15;
          r2 = r4;
        }
      }
      r7[0] = r8;
      if (!(r2)) {
        H.close(r10, false);
      }
      r10 = make20389(r7);
      r7 = [];
      r7[0] = r8;
      r10.__closure = r7;
      r0 = 11695717843571.0;
      r10.__workletHash = r0;
      r10.__initData = r5;
      r5 = [];
      r7 = {code: "(function pnpm_backgroundImageTs12(size){let[isValidPosition]=this.__closure;return isValidPosition(size)&&parseFloat(String(size))>=0;})"};
      r5[0] = r7;
      r5[1] = r10;
      r7 = H.scope(env);
      r7[0] = r3;
      r18 = r5;
      r8 = H.begin(r18);
      r5 = r18;
      step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
      r5 = r8;
      r2 = r5 === r3;
      r5 = void 0;
      if (!(r2)) {
        r5 = r15;
      }
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r18 = step.value; } else { r8 = r18 = void 0; };
        r19 = r8;
        r4 = r19 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r18;
          r2 = r4;
        }
      }
      r7[0] = r15;
      if (!(r2)) {
        H.close(r8, false);
      }
      r20 = {top: "50%", left: "50%"};
      r8 = make20390(r7);
      r7 = [];
      r7[0] = r15;
      r8.__closure = r7;
      r0 = 5657659523328.0;
      r8.__workletHash = r0;
      r8.__initData = r5;
      r7 = [];
      r5 = {code: "(function pnpm_backgroundImageTs13(position){let[DEFAULT_RADIAL_POSITION,isValidPosition,ERROR_MESSAGES]=this.__closure;if(position==null){return{...DEFAULT_RADIAL_POSITION};}for(const value of Object.values(position)){if(!isValidPosition(value)){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidRadialPosition(position));}}return position;})"};
      r7[0] = r5;
      r7[1] = r20;
      r7[2] = r10;
      r7[3] = r9;
      r5 = H.scope(env);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r22 = r7;
      r15 = H.begin(r22);
      r7 = r22;
      step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
      r7 = r15;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r18;
      }
      r21 = void 0;
      if (!(r2)) {
        r18 = r22;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r19 = r15;
        r4 = r19 === r3;
        r21 = void 0;
        r2 = r4;
        if (!(r4)) {
          r21 = r18;
          r2 = r4;
        }
      }
      r5[0] = r21;
      r19 = void 0;
      if (!(r2)) {
        r18 = r22;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r24 = r15;
        r4 = r24 === r3;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r18;
          r2 = r4;
        }
      }
      r5[1] = r19;
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r22 = step.value; } else { r15 = r22 = void 0; };
        r24 = r15;
        r4 = r24 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r22;
          r2 = r4;
        }
      }
      r5[2] = r18;
      if (!(r2)) {
        H.close(r15, false);
      }
      r5 = make20391(r5);
      r15 = [];
      r15[0] = r21;
      r15[1] = r19;
      r15[2] = r18;
      r5.__closure = r15;
      r0 = 9342310014518.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r7 = [];
      r15 = {code: "(function pnpm_backgroundImageTs14(colorStops,context){let[isValidPosition,ERROR_MESSAGES,processColor,MIN_COLOR_STOPS]=this.__closure;const result=[];for(const colorStop of colorStops){const{color:color,positions:positions}=colorStop;if(color==null&&(positions===null||positions===void 0?void 0:positions.length)===1){if(!isValidPosition(positions[0])){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidPosition(positions[0]));}result.push({color:null,position:positions[0]});continue;}const processedColor=processColor(color,context);if(!(positions!==null&&positions!==void 0&&positions.length)){result.push({color:processedColor,position:null});continue;}for(const position of positions){if(!isValidPosition(position)){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidPosition(position));}result.push({color:processedColor,position:position});}}for(let i=0;i<result.length;i++){const{color:color,position:position}=result[i];if(color===null&&(i===0||i===result.length-1||result[i-1].color===null)){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidTransitionHint(position));}}if(result.length<MIN_COLOR_STOPS){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.notEnoughColorStops(result.length));}return result;})"};
      r7[0] = r15;
      r7[1] = r10;
      r7[2] = r9;
      r10 = r16[1];
      r10 = Reflect.apply(r17, r3, [r10]);
      r10 = r10.processColor;
      r7[3] = r10;
      r0 = 2;
      r7[4] = r0;
      r10 = H.scope(env);
      r10[0] = r3;
      r10[1] = r3;
      r10[2] = r3;
      r10[3] = r3;
      r19 = r7;
      r15 = H.begin(r19);
      r7 = r19;
      step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
      r7 = r15;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r18;
      }
      r24 = void 0;
      if (!(r2)) {
        r18 = r19;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r21 = r15;
        r4 = r21 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r18;
          r2 = r4;
        }
      }
      r10[0] = r24;
      r22 = void 0;
      if (!(r2)) {
        r18 = r19;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r21 = r15;
        r4 = r21 === r3;
        r22 = void 0;
        r2 = r4;
        if (!(r4)) {
          r22 = r18;
          r2 = r4;
        }
      }
      r10[1] = r22;
      r21 = void 0;
      if (!(r2)) {
        r18 = r19;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r25 = r15;
        r4 = r25 === r3;
        r21 = void 0;
        r2 = r4;
        if (!(r4)) {
          r21 = r18;
          r2 = r4;
        }
      }
      r10[2] = r21;
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
        r25 = r15;
        r4 = r25 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r19;
          r2 = r4;
        }
      }
      r10[3] = r18;
      if (!(r2)) {
        H.close(r15, false);
      }
      r19 = ["closest-side", "closest-corner", "farthest-side", "farthest-corner"];
      r10 = make20392(r10);
      r15 = [];
      r15[0] = r24;
      r15[1] = r22;
      r15[2] = r21;
      r15[3] = r18;
      r10.__closure = r15;
      r1 = 972334392032.0;
      r10.__workletHash = r1;
      r10.__initData = r7;
      r7 = [];
      r15 = {code: "(function pnpm_backgroundImageTs15(size){let[DEFAULT_RADIAL_SIZE,RADIAL_SIZE_KEYWORDS,isValidRadialSize,ERROR_MESSAGES]=this.__closure;if(size==null){return DEFAULT_RADIAL_SIZE;}if(typeof size==='string'&&RADIAL_SIZE_KEYWORDS.includes(size)){return size;}if(typeof size==='object'&&isValidRadialSize(size.x)&&isValidRadialSize(size.y)){return{x:size.x,y:size.y};}throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidSize(size));})"};
      r7[0] = r15;
      r21 = "farthest-corner";
      r7[1] = r21;
      r7[2] = r19;
      r7[3] = r8;
      r7[4] = r9;
      r8 = H.scope(env);
      r8[0] = r3;
      r8[1] = r3;
      r8[2] = r3;
      r8[3] = r3;
      r26 = r7;
      r15 = H.begin(r26);
      r7 = r26;
      step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
      r7 = r15;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r18;
      }
      r25 = void 0;
      if (!(r2)) {
        r18 = r26;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r22 = r15;
        r4 = r22 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r18;
          r2 = r4;
        }
      }
      r8[0] = r25;
      r24 = void 0;
      if (!(r2)) {
        r18 = r26;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r22 = r15;
        r4 = r22 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r18;
          r2 = r4;
        }
      }
      r8[1] = r24;
      r22 = void 0;
      if (!(r2)) {
        r18 = r26;
        step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
        r27 = r15;
        r4 = r27 === r3;
        r22 = void 0;
        r2 = r4;
        if (!(r4)) {
          r22 = r18;
          r2 = r4;
        }
      }
      r8[2] = r22;
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r26 = step.value; } else { r15 = r26 = void 0; };
        r27 = r15;
        r4 = r27 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r26;
          r2 = r4;
        }
      }
      r8[3] = r18;
      if (!(r2)) {
        H.close(r15, false);
      }
      r8 = make20393(r8);
      r15 = [];
      r15[0] = r25;
      r15[1] = r24;
      r15[2] = r22;
      r15[3] = r18;
      r8.__closure = r15;
      r1 = 10051608756029.0;
      r8.__workletHash = r1;
      r8.__initData = r7;
      r7 = [];
      r15 = {code: "(function pnpm_backgroundImageTs16(shape){let[DEFAULT_RADIAL_SHAPE,ERROR_MESSAGES]=this.__closure;if(shape==null){return DEFAULT_RADIAL_SHAPE;}if(shape!=='circle'&&shape!=='ellipse'){throw new Error(\"[Reanimated] \"+ERROR_MESSAGES.invalidShape(shape));}return shape;})"};
      r7[0] = r15;
      r22 = "ellipse";
      r7[1] = r22;
      r7[2] = r9;
      r9 = H.scope(env);
      r9[0] = r3;
      r9[1] = r3;
      r25 = r7;
      r24 = H.begin(r25);
      r7 = r25;
      step = H.next(r24); if (step) { r15 = step.value; } else { r24 = r15 = void 0; };
      r7 = r24;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r15;
      }
      r18 = void 0;
      if (!(r2)) {
        r15 = r25;
        step = H.next(r24); if (step) { r15 = step.value; } else { r24 = r15 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r15;
          r2 = r4;
        }
      }
      r9[0] = r18;
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
        r26 = r24;
        r4 = r26 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r25;
          r2 = r4;
        }
      }
      r9[1] = r15;
      if (!(r2)) {
        H.close(r24, false);
      }
      r13 = H.isObject(r13) ? r13 : r14;
      r9 = make20394(r9);
      r14 = [];
      r14[0] = r18;
      r14[1] = r15;
      r9.__closure = r14;
      r1 = 9937690720737.0;
      r9.__workletHash = r1;
      r9.__initData = r7;
      r7 = [];
      r14 = {code: "(function pnpm_backgroundImageTs17(value){let[isPercentage,PX_LENGTH_REGEX]=this.__closure;if(isPercentage(value)){return value;}if(PX_LENGTH_REGEX.test(value)){return parseFloat(value);}return null;})"};
      r7[0] = r14;
      r14 = r16[0];
      r14 = Reflect.apply(r17, r3, [r14]);
      r14 = r14.isPercentage;
      r7[1] = r14;
      r7[2] = r13;
      r13 = H.scope(env);
      r13[0] = r3;
      r13[1] = r3;
      r24 = r7;
      r15 = H.begin(r24);
      r7 = r24;
      step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
      r7 = r15;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r14;
      }
      r18 = void 0;
      if (!(r2)) {
        r14 = r24;
        step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
        r25 = r15;
        r4 = r25 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r14;
          r2 = r4;
        }
      }
      r13[0] = r18;
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r15); if (step) { r24 = step.value; } else { r15 = r24 = void 0; };
        r25 = r15;
        r4 = r25 === r3;
        r14 = void 0;
        r2 = r4;
        if (!(r4)) {
          r14 = r24;
          r2 = r4;
        }
      }
      r13[1] = r14;
      if (!(r2)) {
        H.close(r15, false);
      }
      r15 = make20395(r13);
      r13 = [];
      r13[0] = r18;
      r13[1] = r14;
      r15.__closure = r13;
      r1 = 7317036303618.0;
      r15.__workletHash = r1;
      r15.__initData = r7;
      r7 = [];
      r13 = {code: "(function pnpm_backgroundImageTs18(color,context){let[processColorNumber,processColor]=this.__closure;if(processColorNumber(color)===null){return null;}return processColor(color,context);})"};
      r7[0] = r13;
      r13 = r16[1];
      r13 = Reflect.apply(r17, r3, [r13]);
      r13 = r13.processColorNumber;
      r7[1] = r13;
      r13 = r16[1];
      r13 = Reflect.apply(r17, r3, [r13]);
      r13 = r13.processColor;
      r7[2] = r13;
      r13 = H.scope(env);
      r13[0] = r3;
      r13[1] = r3;
      r25 = r7;
      r14 = H.begin(r25);
      r7 = r25;
      step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
      r7 = r14;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r18;
      }
      r24 = void 0;
      if (!(r2)) {
        r18 = r25;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r26 = r14;
        r4 = r26 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r18;
          r2 = r4;
        }
      }
      r13[0] = r24;
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r25 = step.value; } else { r14 = r25 = void 0; };
        r26 = r14;
        r4 = r26 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r25;
          r2 = r4;
        }
      }
      r13[1] = r18;
      if (!(r2)) {
        H.close(r14, false);
      }
      r13 = make20396(r13);
      r14 = [];
      r14[0] = r24;
      r14[1] = r18;
      r13.__closure = r14;
      r1 = 1773379740344.0;
      r13.__workletHash = r1;
      r13.__initData = r7;
      r18 = [];
      r7 = {code: "(function pnpm_backgroundImageTs19(token){return token.endsWith('px')||token.endsWith('%');})"};
      r18[0] = r7;
      r7 = r18;
      r14 = H.begin(r7);
      step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
      r7 = r14;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r18;
      }
      if (!(r2)) {
        H.close(r14, false);
      }
      r14 = new RegExp("\\S+\\([^)]*\\)|\\S+", "g");
      r18 = make20397(r3);
      r1 = 15582531966686.0;
      r18.__workletHash = r1;
      r18.__initData = r7;
      r7 = [];
      r24 = {code: "(function pnpm_backgroundImageTs20(parts,context){let[splitByComma,COLOR_STOP_PARTS_REGEX,parseCSSColor,getPositionFromCSSValue,MIN_COLOR_STOPS]=this.__closure;const stops=splitByComma(parts.join(','));const result=[];let previousWasHint=false;for(let i=0;i<stops.length;i++){const colorStopParts=stops[i].trim().match(COLOR_STOP_PARTS_REGEX);if(colorStopParts===null){return null;}if(colorStopParts.length===3){const color=parseCSSColor(colorStopParts[0],context);const position1=getPositionFromCSSValue(colorStopParts[1]);const position2=getPositionFromCSSValue(colorStopParts[2]);if(color===null||position1===null||position2===null){return null;}result.push({color:color,position:position1});result.push({color:color,position:position2});previousWasHint=false;}else if(colorStopParts.length===2){const color=parseCSSColor(colorStopParts[0],context);const position=getPositionFromCSSValue(colorStopParts[1]);if(color===null||position===null){return null;}result.push({color:color,position:position});previousWasHint=false;}else if(colorStopParts.length===1){const position=getPositionFromCSSValue(colorStopParts[0]);if(position!==null){if(previousWasHint||i===0||i===stops.length-1){return null;}result.push({color:null,position:position});previousWasHint=true;}else{const color=parseCSSColor(colorStopParts[0],context);if(color===null){return null;}result.push({color:color,position:null});previousWasHint=false;}}else{return null;}}if(result.length<MIN_COLOR_STOPS){return null;}return result;})"};
      r7[0] = r24;
      r24 = r16[0];
      r24 = Reflect.apply(r17, r3, [r24]);
      r24 = r24.splitByComma;
      r7[1] = r24;
      r7[2] = r14;
      r7[3] = r13;
      r7[4] = r15;
      r7[5] = r0;
      r13 = H.scope(env);
      r13[0] = r3;
      r13[1] = r3;
      r13[2] = r3;
      r13[3] = r3;
      r13[4] = r3;
      r24 = r7;
      r14 = H.begin(r24);
      r7 = r24;
      step = H.next(r14); if (step) { r25 = step.value; } else { r14 = r25 = void 0; };
      r7 = r14;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r25;
      }
      r29 = void 0;
      if (!(r2)) {
        r25 = r24;
        step = H.next(r14); if (step) { r25 = step.value; } else { r14 = r25 = void 0; };
        r26 = r14;
        r4 = r26 === r3;
        r29 = void 0;
        r2 = r4;
        if (!(r4)) {
          r29 = r25;
          r2 = r4;
        }
      }
      r13[0] = r29;
      r28 = void 0;
      if (!(r2)) {
        r25 = r24;
        step = H.next(r14); if (step) { r25 = step.value; } else { r14 = r25 = void 0; };
        r26 = r14;
        r4 = r26 === r3;
        r28 = void 0;
        r2 = r4;
        if (!(r4)) {
          r28 = r25;
          r2 = r4;
        }
      }
      r13[1] = r28;
      r27 = void 0;
      if (!(r2)) {
        r25 = r24;
        step = H.next(r14); if (step) { r25 = step.value; } else { r14 = r25 = void 0; };
        r26 = r14;
        r4 = r26 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r25;
          r2 = r4;
        }
      }
      r13[2] = r27;
      r26 = void 0;
      if (!(r2)) {
        r25 = r24;
        step = H.next(r14); if (step) { r25 = step.value; } else { r14 = r25 = void 0; };
        r30 = r14;
        r4 = r30 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r25;
          r2 = r4;
        }
      }
      r13[3] = r26;
      r25 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r24 = step.value; } else { r14 = r24 = void 0; };
        r30 = r14;
        r4 = r30 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r24;
          r2 = r4;
        }
      }
      r13[4] = r25;
      if (!(r2)) {
        H.close(r14, false);
      }
      r14 = new RegExp("^to\\s+(?:top|bottom|left|right)(?:\\s+(?:top|bottom|left|right))?", "");
      r13 = make20398(r13);
      r24 = [];
      r24[0] = r29;
      r24[1] = r28;
      r24[2] = r27;
      r24[3] = r26;
      r24[4] = r25;
      r13.__closure = r24;
      r0 = 7685749828866.0;
      r13.__workletHash = r0;
      r13.__initData = r7;
      r7 = [];
      r24 = {code: "(function pnpm_backgroundImageTs21(content,context){let[DEFAULT_DIRECTION,getAngleInDegrees,LINEAR_GRADIENT_DIRECTION_REGEX,parseDirection,parseColorStopsCSSString]=this.__closure;const parts=content.split(',');const firstPart=parts[0].trim();let direction=DEFAULT_DIRECTION;if(getAngleInDegrees(firstPart)!==null||LINEAR_GRADIENT_DIRECTION_REGEX.test(firstPart)){const parsed=parseDirection(firstPart);if(parsed===null){return null;}direction=parsed;parts.shift();}const colorStops=parseColorStopsCSSString(parts,context);if(colorStops===null){return null;}return{type:'linear-gradient',direction:direction,colorStops:colorStops};})"};
      r7[0] = r24;
      r7[1] = r23;
      r23 = r16[0];
      r23 = Reflect.apply(r17, r3, [r23]);
      r23 = r23.getAngleInDegrees;
      r7[2] = r23;
      r7[3] = r14;
      r7[4] = r12;
      r7[5] = r13;
      r12 = H.scope(env);
      r12[0] = r3;
      r12[1] = r3;
      r12[2] = r3;
      r12[3] = r3;
      r12[4] = r3;
      r28 = r7;
      r14 = H.begin(r28);
      r7 = r28;
      step = H.next(r14); if (step) { r23 = step.value; } else { r14 = r23 = void 0; };
      r7 = r14;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r23;
      }
      r27 = void 0;
      if (!(r2)) {
        r23 = r28;
        step = H.next(r14); if (step) { r23 = step.value; } else { r14 = r23 = void 0; };
        r24 = r14;
        r4 = r24 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r23;
          r2 = r4;
        }
      }
      r12[0] = r27;
      r26 = void 0;
      if (!(r2)) {
        r23 = r28;
        step = H.next(r14); if (step) { r23 = step.value; } else { r14 = r23 = void 0; };
        r24 = r14;
        r4 = r24 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r23;
          r2 = r4;
        }
      }
      r12[1] = r26;
      r25 = void 0;
      if (!(r2)) {
        r23 = r28;
        step = H.next(r14); if (step) { r23 = step.value; } else { r14 = r23 = void 0; };
        r24 = r14;
        r4 = r24 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r23;
          r2 = r4;
        }
      }
      r12[2] = r25;
      r24 = void 0;
      if (!(r2)) {
        r23 = r28;
        step = H.next(r14); if (step) { r23 = step.value; } else { r14 = r23 = void 0; };
        r29 = r14;
        r4 = r29 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r23;
          r2 = r4;
        }
      }
      r12[3] = r24;
      r23 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r28 = step.value; } else { r14 = r28 = void 0; };
        r29 = r14;
        r4 = r29 === r3;
        r23 = void 0;
        r2 = r4;
        if (!(r4)) {
          r23 = r28;
          r2 = r4;
        }
      }
      r12[4] = r23;
      if (!(r2)) {
        H.close(r14, false);
      }
      r12 = make20399(r12);
      r14 = [];
      r14[0] = r27;
      r14[1] = r26;
      r14[2] = r25;
      r14[3] = r24;
      r14[4] = r23;
      r12.__closure = r14;
      r0 = 16404058790445.0;
      r12.__workletHash = r0;
      r12.__initData = r7;
      r23 = [];
      r7 = {code: "(function pnpm_backgroundImageTs22(keywords,token){return Object.prototype.hasOwnProperty.call(keywords,token)?keywords[token]:null;})"};
      r23[0] = r7;
      r7 = r23;
      r14 = H.begin(r7);
      step = H.next(r14); if (step) { r23 = step.value; } else { r14 = r23 = void 0; };
      r7 = r14;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r23;
      }
      if (!(r2)) {
        H.close(r14, false);
      }
      r23 = {left: "0%", center: "50%", right: "100%"};
      r14 = {top: "0%", center: "50%", bottom: "100%"};
      r24 = make20400(r3);
      r0 = 12447353140404.0;
      r24.__workletHash = r0;
      r24.__initData = r7;
      r7 = [];
      r25 = {code: "(function pnpm_backgroundImageTs23(tokens){let[getKeywordPosition,HORIZONTAL_POSITION_KEYWORDS,VERTICAL_POSITION_KEYWORDS,isLengthOrPercentageToken,getPositionFromCSSValue]=this.__closure;let top;let left;let right;let bottom;if(tokens.length===1){const token=tokens[0];const horizontal=getKeywordPosition(HORIZONTAL_POSITION_KEYWORDS,token);const vertical=getKeywordPosition(VERTICAL_POSITION_KEYWORDS,token);if(horizontal!==null){left=horizontal;top='50%';}else if(vertical!==null){left='50%';top=vertical;}else if(isLengthOrPercentageToken(token)){const value=getPositionFromCSSValue(token);if(value===null){return null;}left=value;top='50%';}}else if(tokens.length===2){const[token1,token2]=tokens;const horizontal1=getKeywordPosition(HORIZONTAL_POSITION_KEYWORDS,token1);const vertical1=getKeywordPosition(VERTICAL_POSITION_KEYWORDS,token1);const horizontal2=getKeywordPosition(HORIZONTAL_POSITION_KEYWORDS,token2);const vertical2=getKeywordPosition(VERTICAL_POSITION_KEYWORDS,token2);if(horizontal1!==null&&vertical2!==null){left=horizontal1;top=vertical2;}else if(vertical1!==null&&horizontal2!==null){left=horizontal2;top=vertical1;}else{if(horizontal1!==null){left=horizontal1;}else if(isLengthOrPercentageToken(token1)){const value=getPositionFromCSSValue(token1);if(value===null){return null;}left=value;}else{return null;}if(vertical2!==null){top=vertical2;}else if(isLengthOrPercentageToken(token2)){const value=getPositionFromCSSValue(token2);if(value===null){return null;}top=value;}else{return null;}}}else if(tokens.length===4){for(const[keyword,rawValue]of[[tokens[0],tokens[1]],[tokens[2],tokens[3]]]){const value=getPositionFromCSSValue(rawValue);if(value===null){return null;}if(keyword==='left'){left=value;}else if(keyword==='right'){right=value;}else if(keyword==='top'){top=value;}else if(keyword==='bottom'){bottom=value;}else{return null;}}}if(top!=null&&left!=null){return{top:top,left:left};}if(bottom!=null&&right!=null){return{bottom:bottom,right:right};}if(top!=null&&right!=null){return{top:top,right:right};}if(bottom!=null&&left!=null){return{bottom:bottom,left:left};}return null;})"};
      r7[0] = r25;
      r7[1] = r24;
      r7[2] = r23;
      r7[3] = r14;
      r7[4] = r18;
      r7[5] = r15;
      r14 = H.scope(env);
      r14[0] = r3;
      r14[1] = r3;
      r14[2] = r3;
      r14[3] = r3;
      r14[4] = r3;
      r29 = r7;
      r23 = H.begin(r29);
      r7 = r29;
      step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
      r7 = r23;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r24;
      }
      r28 = void 0;
      if (!(r2)) {
        r24 = r29;
        step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
        r25 = r23;
        r4 = r25 === r3;
        r28 = void 0;
        r2 = r4;
        if (!(r4)) {
          r28 = r24;
          r2 = r4;
        }
      }
      r14[0] = r28;
      r27 = void 0;
      if (!(r2)) {
        r24 = r29;
        step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
        r25 = r23;
        r4 = r25 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r24;
          r2 = r4;
        }
      }
      r14[1] = r27;
      r26 = void 0;
      if (!(r2)) {
        r24 = r29;
        step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
        r25 = r23;
        r4 = r25 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r24;
          r2 = r4;
        }
      }
      r14[2] = r26;
      r25 = void 0;
      if (!(r2)) {
        r24 = r29;
        step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
        r30 = r23;
        r4 = r30 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r24;
          r2 = r4;
        }
      }
      r14[3] = r25;
      r24 = void 0;
      if (!(r2)) {
        step = H.next(r23); if (step) { r29 = step.value; } else { r23 = r29 = void 0; };
        r30 = r23;
        r4 = r30 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r29;
          r2 = r4;
        }
      }
      r14[4] = r24;
      if (!(r2)) {
        H.close(r23, false);
      }
      r14 = make20401(r14);
      r23 = [];
      r23[0] = r28;
      r23[1] = r27;
      r23[2] = r26;
      r23[3] = r25;
      r23[4] = r24;
      r14.__closure = r23;
      r0 = 11200946328527.0;
      r14.__workletHash = r0;
      r14.__initData = r7;
      r7 = [];
      r23 = {code: "(function pnpm_backgroundImageTs24(content,context){let[DEFAULT_RADIAL_SHAPE,DEFAULT_RADIAL_SIZE,DEFAULT_RADIAL_POSITION,splitByComma,splitByWhitespace,RADIAL_SIZE_KEYWORDS,isLengthOrPercentageToken,getPositionFromCSSValue,parseRadialPosition,parseColorStopsCSSString]=this.__closure;let shape=DEFAULT_RADIAL_SHAPE;let size=DEFAULT_RADIAL_SIZE;let position={...DEFAULT_RADIAL_POSITION};const parts=splitByComma(content);const tokens=splitByWhitespace(parts[0]);let hasShapeSizeOrPosition=false;let hasExplicitSingleSize=false;let hasExplicitShape=false;while(tokens.length>0){const token=tokens.shift();if(token==='circle'||token==='ellipse'){shape=token;hasShapeSizeOrPosition=true;hasExplicitShape=true;}else if(RADIAL_SIZE_KEYWORDS.includes(token)){size=token;hasShapeSizeOrPosition=true;}else if(isLengthOrPercentageToken(token)){const sizeX=getPositionFromCSSValue(token);if(sizeX===null||parseFloat(token)<0){return null;}hasShapeSizeOrPosition=true;size={x:sizeX,y:sizeX};const nextToken=tokens[0];if(nextToken!==undefined&&isLengthOrPercentageToken(nextToken)){tokens.shift();const sizeY=getPositionFromCSSValue(nextToken);if(sizeY===null||parseFloat(nextToken)<0){return null;}size={x:sizeX,y:sizeY};}else{hasExplicitSingleSize=true;}}else if(token==='at'){hasShapeSizeOrPosition=true;const parsedPosition=parseRadialPosition(tokens.splice(0));if(parsedPosition===null){return null;}position=parsedPosition;}if(!hasShapeSizeOrPosition){break;}}if(hasShapeSizeOrPosition){parts.shift();if(!hasExplicitShape&&hasExplicitSingleSize){shape='circle';}if(hasExplicitSingleSize&&hasExplicitShape&&shape==='ellipse'){return null;}}const colorStops=parseColorStopsCSSString(parts,context);if(colorStops===null){return null;}return{type:'radial-gradient',shape:shape,size:size,position:position,colorStops:colorStops};})"};
      r7[0] = r23;
      r7[1] = r22;
      r7[2] = r21;
      r7[3] = r20;
      r20 = r16[0];
      r20 = Reflect.apply(r17, r3, [r20]);
      r20 = r20.splitByComma;
      r7[4] = r20;
      r20 = r16[0];
      r20 = Reflect.apply(r17, r3, [r20]);
      r20 = r20.splitByWhitespace;
      r7[5] = r20;
      r7[6] = r19;
      r7[7] = r18;
      r7[8] = r15;
      r7[9] = r14;
      r7[10] = r13;
      r13 = H.scope(env);
      r13[0] = r3;
      r13[1] = r3;
      r13[2] = r3;
      r13[3] = r3;
      r13[4] = r3;
      r13[5] = r3;
      r13[6] = r3;
      r13[7] = r3;
      r13[8] = r3;
      r13[9] = r3;
      r15 = r7;
      r14 = H.begin(r15);
      r7 = r15;
      step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
      r7 = r14;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r18;
      }
      r28 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r28 = void 0;
        r2 = r4;
        if (!(r4)) {
          r28 = r18;
          r2 = r4;
        }
      }
      r13[0] = r28;
      r27 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r27 = void 0;
        r2 = r4;
        if (!(r4)) {
          r27 = r18;
          r2 = r4;
        }
      }
      r13[1] = r27;
      r26 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r26 = void 0;
        r2 = r4;
        if (!(r4)) {
          r26 = r18;
          r2 = r4;
        }
      }
      r13[2] = r26;
      r25 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r25 = void 0;
        r2 = r4;
        if (!(r4)) {
          r25 = r18;
          r2 = r4;
        }
      }
      r13[3] = r25;
      r24 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r24 = void 0;
        r2 = r4;
        if (!(r4)) {
          r24 = r18;
          r2 = r4;
        }
      }
      r13[4] = r24;
      r23 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r23 = void 0;
        r2 = r4;
        if (!(r4)) {
          r23 = r18;
          r2 = r4;
        }
      }
      r13[5] = r23;
      r22 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r22 = void 0;
        r2 = r4;
        if (!(r4)) {
          r22 = r18;
          r2 = r4;
        }
      }
      r13[6] = r22;
      r21 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r21 = void 0;
        r2 = r4;
        if (!(r4)) {
          r21 = r18;
          r2 = r4;
        }
      }
      r13[7] = r21;
      r20 = void 0;
      if (!(r2)) {
        r18 = r15;
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r4 = r19 === r3;
        r20 = void 0;
        r2 = r4;
        if (!(r4)) {
          r20 = r18;
          r2 = r4;
        }
      }
      r13[8] = r20;
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r18 = r14;
        r4 = r18 === r3;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r15;
          r2 = r4;
        }
      }
      r13[9] = r19;
      if (!(r2)) {
        H.close(r14, false);
      }
      r15 = new RegExp("\\n", "g");
      r14 = new RegExp("^(linear|radial)-gradient\\(((?:\\([^)]*\\)|[^()])*)\\)", "");
      r13 = make20402(r13);
      r18 = [];
      r18[0] = r28;
      r18[1] = r27;
      r18[2] = r26;
      r18[3] = r25;
      r18[4] = r24;
      r18[5] = r23;
      r18[6] = r22;
      r18[7] = r21;
      r18[8] = r20;
      r18[9] = r19;
      r13.__closure = r18;
      r0 = 3382413886485.0;
      r13.__workletHash = r0;
      r13.__initData = r7;
      r7 = [];
      r18 = {code: "(function pnpm_backgroundImageTs25(value,context){let[splitByComma,NEWLINE_REGEX,GRADIENT_REGEX,parseRadialGradientCSSString,parseLinearGradientCSSString]=this.__closure;const result=[];for(const gradientString of splitByComma(value.replace(NEWLINE_REGEX,' '))){const match=GRADIENT_REGEX.exec(gradientString.toLowerCase());if(!match){continue;}const[,type,content]=match;const gradient=type==='radial'?parseRadialGradientCSSString(content,context):parseLinearGradientCSSString(content,context);if(gradient!==null){result.push(gradient);}}return result;})"};
      r7[0] = r18;
      r16 = r16[0];
      r16 = Reflect.apply(r17, r3, [r16]);
      r16 = r16.splitByComma;
      r7[1] = r16;
      r7[2] = r15;
      r7[3] = r14;
      r7[4] = r13;
      r7[5] = r12;
      r12 = H.scope(env);
      r12[0] = r3;
      r12[1] = r3;
      r12[2] = r3;
      r12[3] = r3;
      r12[4] = r3;
      r19 = r7;
      r13 = H.begin(r19);
      r7 = r19;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r7 = r13;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r14;
      }
      r18 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r4 = r15 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r14;
          r2 = r4;
        }
      }
      r12[0] = r18;
      r17 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r4 = r15 === r3;
        r17 = void 0;
        r2 = r4;
        if (!(r4)) {
          r17 = r14;
          r2 = r4;
        }
      }
      r12[1] = r17;
      r16 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r4 = r15 === r3;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r14;
          r2 = r4;
        }
      }
      r12[2] = r16;
      r15 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r20 = r13;
        r4 = r20 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r14;
          r2 = r4;
        }
      }
      r12[3] = r15;
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r13); if (step) { r19 = step.value; } else { r13 = r19 = void 0; };
        r20 = r13;
        r4 = r20 === r3;
        r14 = void 0;
        r2 = r4;
        if (!(r4)) {
          r14 = r19;
          r2 = r4;
        }
      }
      r12[4] = r14;
      if (!(r2)) {
        H.close(r13, false);
      }
      r12 = make20403(r12);
      r13 = [];
      r13[0] = r18;
      r13[1] = r17;
      r13[2] = r16;
      r13[3] = r15;
      r13[4] = r14;
      r12.__closure = r13;
      r0 = 7120844516620.0;
      r12.__workletHash = r0;
      r12.__initData = r7;
      r7 = [];
      r13 = {code: "(function pnpm_backgroundImageTs26(value,context){let[parseBackgroundImageCSSString,processDirection,processColorStops,processRadialShape,processRadialSize,processRadialPosition]=this.__closure;if(typeof value==='string'){return parseBackgroundImageCSSString(value,context);}if(!Array.isArray(value)){return;}const result=[];for(const backgroundImage of value){if(backgroundImage.type==='linear-gradient'){result.push({type:'linear-gradient',direction:processDirection(backgroundImage.direction),colorStops:processColorStops(backgroundImage.colorStops,context)});}else if(backgroundImage.type==='radial-gradient'){result.push({type:'radial-gradient',shape:processRadialShape(backgroundImage.shape),size:processRadialSize(backgroundImage.size),position:processRadialPosition(backgroundImage.position),colorStops:processColorStops(backgroundImage.colorStops,context)});}}return result;})"};
      r7[0] = r13;
      r7[1] = r12;
      r7[2] = r11;
      r7[3] = r10;
      r7[4] = r9;
      r7[5] = r8;
      r7[6] = r5;
      r5 = H.scope(env);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r5[3] = r3;
      r5[4] = r3;
      r5[5] = r3;
      r15 = r7;
      r8 = H.begin(r15);
      r7 = r15;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9;
      }
      r14 = void 0;
      if (!(r2)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r4 = r10 === r3;
        r14 = void 0;
        r2 = r4;
        if (!(r4)) {
          r14 = r9;
          r2 = r4;
        }
      }
      r5[0] = r14;
      r13 = void 0;
      if (!(r2)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r4 = r10 === r3;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r9;
          r2 = r4;
        }
      }
      r5[1] = r13;
      r12 = void 0;
      if (!(r2)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r4 = r10 === r3;
        r12 = void 0;
        r2 = r4;
        if (!(r4)) {
          r12 = r9;
          r2 = r4;
        }
      }
      r5[2] = r12;
      r11 = void 0;
      if (!(r2)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r4 = r10 === r3;
        r11 = void 0;
        r2 = r4;
        if (!(r4)) {
          r11 = r9;
          r2 = r4;
        }
      }
      r5[3] = r11;
      r10 = void 0;
      if (!(r2)) {
        r9 = r15;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r16 = r8;
        r4 = r16 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r9;
          r2 = r4;
        }
      }
      r5[4] = r10;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r4 = r16 === r3;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r15;
          r2 = r4;
        }
      }
      r5[5] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r5 = make20404(r5);
      r8 = [];
      r8[0] = r14;
      r8[1] = r13;
      r8[2] = r12;
      r8[3] = r11;
      r8[4] = r10;
      r8[5] = r9;
      r5.__closure = r8;
      r0 = 6134667678453.0;
      r5.__workletHash = r0;
      r5.__initData = r7;
      r6.processBackgroundImage = r5;
      return r3;
    }, env);
  }

  // F20379 · invalidDirection
  function make20379(env) {
    return H.capture(function invalidDirection(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid direction \"", [arg1, "\" in background image."]);
    }, env);
  }

  // F20380 · invalidPosition
  function make20380(env) {
    return H.capture(function invalidPosition(arg1) {
      "use strict";
      const global_String = H.globalValue("String");
      const value = global_String(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid position \"", [value, "\" in background image color stop."]);
    }, env);
  }

  // F20381 · invalidShape
  function make20381(env) {
    return H.capture(function invalidShape(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid shape \"", [arg1, "\" in radial gradient."]);
    }, env);
  }

  // F20382 · invalidSize
  function make20382(env) {
    return H.capture(function invalidSize(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid size ", [value, " in radial gradient."]);
    }, env);
  }

  // F20383 · invalidRadialPosition
  function make20383(env) {
    return H.capture(function invalidRadialPosition(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid position ", [value, " in radial gradient."]);
    }, env);
  }

  // F20384 · invalidTransitionHint
  function make20384(env) {
    return H.capture(function invalidTransitionHint(arg1) {
      "use strict";
      const global_String = H.globalValue("String");
      const value = global_String(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid transition hint \"", [value, "\" in background image: a hint must be placed between two color stops."]);
    }, env);
  }

  // F20385 · notEnoughColorStops
  function make20385(env) {
    return H.capture(function notEnoughColorStops(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Background image gradient must have at least two color stops, got ", [arg1, "."]);
    }, env);
  }

  // F20386 · pnpm_backgroundImageTs8
  function make20386(env) {
    return H.capture(function pnpm_backgroundImageTs8(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.replace;
            r1 = env;
            r2 = r1[0];
            r1 = " ";
            r1 = Reflect.apply(r3, r4, [r2, r1]);
            switch (r1) {
              case "to top": block = 127; break;
              case "to right": block = 115; break;
              case "to bottom": block = 103; break;
              case "to left": block = 91; break;
              case "to top right": block = 79; break;
              case "to right top": block = 79; break;
              case "to bottom right": block = 67; break;
              case "to right bottom": block = 67; break;
              case "to top left": block = 55; break;
              case "to left top": block = 55; break;
              case "to bottom left": block = 43; break;
              case "to left bottom": block = 43; break;
              default: block = 139;
            }
            continue;
          case 43:
            r1 = {type: "keyword", value: "to bottom left"};
            return r1;
          case 55:
            r1 = {type: "keyword", value: "to top left"};
            return r1;
          case 67:
            r1 = {type: "keyword", value: "to bottom right"};
            return r1;
          case 79:
            r1 = {type: "keyword", value: "to top right"};
            return r1;
          case 91:
            r1 = {type: "angle", value: 270};
            return r1;
          case 103:
            r1 = {type: "angle", value: 180};
            return r1;
          case 115:
            r1 = {type: "angle", value: 90};
            return r1;
          case 127:
            r1 = {type: "angle", value: 0};
            return r1;
          case 139:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F20387 · pnpm_backgroundImageTs9
  function make20387(env) {
    return H.capture(function pnpm_backgroundImageTs9(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r3 = r4.toLowerCase;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r1 = null;
      if (!(!(r3 === r1))) {
        r2 = r2[1];
        r2 = Reflect.apply(r2, r0, [r4]);
        return r2;
      }
      r2 = {type: "angle", value: null};
      r2.value = r3;
      return r2;
    }, env);
  }

  // F20388 · pnpm_backgroundImageTs10
  function make20388(env) {
    return H.capture(function pnpm_backgroundImageTs10(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r7 = arg1;
      r1 = null;
      if (!(r7 == r1)) {
        r3 = r2[1];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r7]);
        if (!(r3 === r1)) {
          return r3;
        }
        r3 = globalThis;
        r5 = H.globalValue("Error");
        r6 = r2[2];
        r4 = r6.invalidDirection;
        r6 = Reflect.apply(r4, r6, [r7]);
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "[Reanimated] ";
        r8 = Reflect.apply(r4, r3, [r6]);
        r4 = void 0;
        r9 = r4;
        r3 = Reflect.construct(r5, [r8]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r2 = r2[0];
      return r2;
    }, env);
  }

  // F20389 · pnpm_backgroundImageTs11
  function make20389(env) {
    return H.capture(function pnpm_backgroundImageTs11(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Number");
      r1 = r2.isFinite;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r2 = env;
        r2 = r2[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F20390 · pnpm_backgroundImageTs12
  function make20390(env) {
    return H.capture(function pnpm_backgroundImageTs12(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = env;
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r5]);
      if (r2) {
        r3 = globalThis;
        r4 = H.globalValue("parseFloat");
        r3 = H.globalValue("String");
        r3 = Reflect.apply(r3, r1, [r5]);
        r3 = Reflect.apply(r4, r1, [r3]);
        r0 = 0;
        r2 = r3 >= r0;
      }
      return r2;
    }, env);
  }

  // F20391 · pnpm_backgroundImageTs13
  function make20391(env) {
    return H.capture(function pnpm_backgroundImageTs13(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r2 = null;
              if (r0 == r2) { block = 138; continue; }
              r5 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.values;
              r2 = Reflect.apply(r2, r3, [r0]);
              r4 = r2;
              r3 = H.begin(r4);
              r2 = void 0;
            case 41:
              handler = -1;
              r6 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r2) { block = 136; continue; }
              handler = 129;
              r6 = r1[1];
              r6 = Reflect.apply(r6, r2, [r7]);
              if (r6) { block = 127; continue; }
              r8 = H.globalValue("Error");
              r7 = r1[2];
              r6 = r7.invalidRadialPosition;
              r9 = Reflect.apply(r6, r7, [r0]);
              r6 = H.globalValue("HermesInternal");
              r7 = r6.concat;
              r6 = "[Reanimated] ";
              r11 = Reflect.apply(r7, r6, [r9]);
              r7 = void 0;
              r12 = r7;
              r6 = Reflect.construct(r8, [r11]);
              r6 = H.isObject(r6) ? r6 : r7;
              throw r6;
            case 127:
              handler = 129;
              block = 41; continue;
            case 129:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 136:
              handler = -1;
              return r0;
            case 138:
              handler = -1;
              r0 = {};
              r10 = r1[0];
              r11 = r0;
              r1 = H.spread(r11, r10);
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

  // F20392 · pnpm_backgroundImageTs14
  function make20392(env) {
    return H.capture(function pnpm_backgroundImageTs14(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = arg2;
              r4 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r2 = [];
              r0 = arg1;
              r3 = H.begin(r0);
              r7 = null;
              r6 = 1;
            case 31:
              handler = -1;
              r12 = r0;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r12 = r3;
              if (r12 === r4) { block = 422; continue; }
              handler = 415;
              r12 = r13.color;
              r11 = r12;
              r10 = r13.positions;
              if (!(r12 == r7)) { block = 90; continue; }
              r13 = r10;
              r14 = r13 == r7;
              r12 = void 0;
              if (r14) { block = 83; continue; }
              r12 = r13.length;
            case 83:
              handler = 415;
              if (r12 === r6) { block = 295; continue; }
            case 90:
              handler = 415;
              r13 = r1[2];
              r12 = r11;
              r9 = Reflect.apply(r13, r4, [r12, r5]);
              r13 = r10;
              r14 = r13 == r7;
              r12 = void 0;
              if (r14) { block = 120; continue; }
              r12 = r13.length;
            case 120:
              handler = 415;
              if (r12) { block = 148; continue; }
              r13 = r2.push;
              r12 = {color: null, position: null};
              r14 = r9;
              r12.color = r14;
              r12 = Reflect.apply(r13, r2, [r12]);
              block = 31; continue;
            case 148:
              handler = 415;
              r14 = r10;
              r12 = r14;
              r13 = H.begin(r12);
            case 157:
              handler = 415;
              r14 = r12;
              step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
              r14 = r13;
              if (r14 === r4) { block = 290; continue; }
              handler = 283;
              r8 = r15;
              r14 = r1[0];
              r14 = Reflect.apply(r14, r4, [r15]);
              if (r14) { block = 251; continue; }
              r14 = globalThis;
              r16 = H.globalValue("Error");
              r18 = r1[1];
              r17 = r18.invalidPosition;
              r15 = r8;
              r17 = Reflect.apply(r17, r18, [r15]);
              r14 = H.globalValue("HermesInternal");
              r15 = r14.concat;
              r14 = "[Reanimated] ";
              r20 = Reflect.apply(r15, r14, [r17]);
              r15 = void 0;
              r21 = r15;
              r14 = Reflect.construct(r16, [r20]);
              r14 = H.isObject(r14) ? r14 : r15;
              throw r14;
            case 251:
              handler = 283;
              r15 = r2.push;
              r14 = {color: null, position: null};
              r16 = r9;
              r14.color = r16;
              r16 = r8;
              r14.position = r16;
              r14 = Reflect.apply(r15, r2, [r14]);
              block = 157; continue;
            case 283:
              handler = 415;
              r12 = caught;
              H.close(r13, true);
              throw r12;
            case 290:
              handler = 415;
              block = 31; continue;
            case 295:
              handler = 415;
              r13 = r1[0];
              r12 = r10;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r4, [r12]);
              if (r12) { block = 383; continue; }
              r12 = globalThis;
              r14 = H.globalValue("Error");
              r16 = r1[1];
              r15 = r16.invalidPosition;
              r13 = r10;
              r13 = r13[0];
              r15 = Reflect.apply(r15, r16, [r13]);
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "[Reanimated] ";
              r20 = Reflect.apply(r13, r12, [r15]);
              r13 = void 0;
              r21 = r13;
              r12 = Reflect.construct(r14, [r20]);
              r12 = H.isObject(r12) ? r12 : r13;
              throw r12;
            case 383:
              handler = 415;
              r13 = r2.push;
              r12 = {color: null, position: null};
              r14 = r10;
              r14 = r14[0];
              r12.position = r14;
              r12 = Reflect.apply(r13, r2, [r12]);
              block = 31; continue;
            case 415:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 422:
              handler = -1;
              r0 = r2.length;
              r5 = 0;
              r0 = r5 < r0;
              r3 = 0;
              if (!r0) { block = 509; continue; }
            case 438:
              handler = -1;
              r0 = r2[r3];
              r8 = r0.color;
              r4 = r0.position;
              r0 = r3;
              if (!(r8 === r7)) { block = 496; continue; }
              if (r0 === r5) { block = 591; continue; }
              r8 = r2.length;
              r8 = r8 - r6;
              if (r0 === r8) { block = 591; continue; }
              r8 = r0 - r6;
              r8 = r2[r8];
              r8 = r8.color;
              if (r8 === r7) { block = 591; continue; }
            case 496:
              handler = -1;
              r3 = r0 + r6;
              r0 = r2.length;
              if (r3 < r0) { block = 438; continue; }
            case 509:
              handler = -1;
              r3 = r2.length;
              r0 = r1[3];
              if (r3 < r0) { block = 524; continue; }
              return r2;
            case 524:
              handler = -1;
              r0 = globalThis;
              r3 = H.globalValue("Error");
              r6 = r1[1];
              r5 = r6.notEnoughColorStops;
              r2 = r2.length;
              r5 = Reflect.apply(r5, r6, [r2]);
              r0 = H.globalValue("HermesInternal");
              r2 = r0.concat;
              r0 = "[Reanimated] ";
              r20 = Reflect.apply(r2, r0, [r5]);
              r2 = void 0;
              r21 = r2;
              r0 = Reflect.construct(r3, [r20]);
              r0 = H.isObject(r0) ? r0 : r2;
              throw r0;
            case 591:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r3 = r1[1];
              r1 = r3.invalidTransitionHint;
              r3 = Reflect.apply(r1, r3, [r4]);
              r0 = H.globalValue("HermesInternal");
              r1 = r0.concat;
              r0 = "[Reanimated] ";
              r20 = Reflect.apply(r1, r0, [r3]);
              r1 = void 0;
              r21 = r1;
              r0 = Reflect.construct(r2, [r20]);
              r0 = H.isObject(r0) ? r0 : r1;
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

  // F20393 · pnpm_backgroundImageTs15
  function make20393(env) {
    return H.capture(function pnpm_backgroundImageTs15(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            r0 = null;
            if (r2 == r0) { block = 173; continue; }
            if (!(typeof r2 === "string")) { block = 43; continue; }
            r4 = r1[1];
            r3 = r4.includes;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 171; continue; }
          case 43:
            if (!(typeof r2 === "object")) { block = 83; continue; }
            r4 = r1[2];
            r3 = r2.x;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            if (!r3) { block = 83; continue; }
            r3 = r2.y;
            r3 = Reflect.apply(r4, r0, [r3]);
            if (r3) { block = 145; continue; }
          case 83:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r6 = r1[3];
            r4 = r6.invalidSize;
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
          case 145:
            r3 = {x: null, y: null};
            r4 = r2.x;
            r3.x = r4;
            r4 = r2.y;
            r3.y = r4;
            return r3;
          case 171:
            return r2;
          case 173:
            r1 = r1[0];
            return r1;
        }
      }
    }, env);
  }

  // F20394 · pnpm_backgroundImageTs16
  function make20394(env) {
    return H.capture(function pnpm_backgroundImageTs16(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r6 = arg1;
            r0 = null;
            if (r6 == r0) { block = 92; continue; }
            r2 = "circle";
            if (r6 === r2) { block = 28; continue; }
            r2 = "ellipse";
            if (!(r6 === r2)) { block = 30; continue; }
          case 28:
            return r6;
          case 30:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r5 = r1[1];
            r3 = r5.invalidShape;
            r5 = Reflect.apply(r3, r5, [r6]);
            r2 = H.globalValue("HermesInternal");
            r3 = r2.concat;
            r2 = "[Reanimated] ";
            r7 = Reflect.apply(r3, r2, [r5]);
            r3 = void 0;
            r8 = r3;
            r2 = Reflect.construct(r4, [r7]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 92:
            r1 = r1[0];
            return r1;
        }
      }
    }, env);
  }

  // F20395 · pnpm_backgroundImageTs17
  function make20395(env) {
    return H.capture(function pnpm_backgroundImageTs17(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r2]);
      if (!(r4)) {
        r4 = r3[1];
        r3 = r4.test;
        r3 = Reflect.apply(r3, r4, [r2]);
        if (!(r3)) {
          r1 = null;
          return r1;
        }
        r3 = globalThis;
        r3 = H.globalValue("parseFloat");
        r3 = Reflect.apply(r3, r0, [r2]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F20396 · pnpm_backgroundImageTs18
  function make20396(env) {
    return H.capture(function pnpm_backgroundImageTs18(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r1 = null;
      if (!(r3 === r1)) {
        r3 = arg2;
        r2 = r2[1];
        r2 = Reflect.apply(r2, r0, [r4, r3]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F20397 · pnpm_backgroundImageTs19
  function make20397(env) {
    return H.capture(function pnpm_backgroundImageTs19(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3.endsWith;
      r0 = "px";
      r0 = Reflect.apply(r1, r3, [r0]);
      if (!(r0)) {
        r2 = r3.endsWith;
        r1 = "%";
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F20398 · pnpm_backgroundImageTs20
  function make20398(env) {
    return H.capture(function pnpm_backgroundImageTs20(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r19 = arg1;
            r18 = arg2;
            r16 = r15[0];
            r17 = r19.join;
            r14 = ",";
            r14 = Reflect.apply(r17, r19, [r14]);
            r8 = void 0;
            r17 = Reflect.apply(r16, r8, [r14]);
            r14 = [];
            r16 = r17.length;
            r4 = 0;
            r7 = r4 < r16;
            r1 = 1;
            r13 = null;
            r5 = 2;
            r6 = 3;
            r0 = 0;
            r9 = false;
            if (!r7) { block = 443; continue; }
          case 72:
            r19 = r17[r0];
            r16 = r19.trim;
            r20 = Reflect.apply(r16, r19, []);
            r19 = r20.match;
            r16 = r15[1];
            r16 = Reflect.apply(r19, r20, [r16]);
            r2 = r0;
            r12 = r9;
            if (r16 === r13) { block = 462; continue; }
            r19 = r16.length;
            if (r19 === r6) { block = 326; continue; }
            r19 = r16.length;
            if (r19 === r5) { block = 261; continue; }
            r19 = r16.length;
            if (r19 === r1) { block = 148; continue; }
            return r13;
          case 148:
            r20 = r15[3];
            r19 = r16[0];
            r21 = Reflect.apply(r20, r8, [r19]);
            if (!(r21 === r13)) { block = 212; continue; }
            r20 = r15[2];
            r19 = r16[0];
            r22 = Reflect.apply(r20, r8, [r19, r18]);
            if (r22 === r13) { block = 210; continue; }
            r20 = r14.push;
            r19 = {color: null, position: null};
            r19.color = r22;
            r19 = Reflect.apply(r20, r14, [r19]);
            r7 = false;
            block = 424; continue;
          case 210:
            return r13;
          case 212:
            if (r12) { block = 259; continue; }
            if (r2 === r4) { block = 259; continue; }
            r19 = r17.length;
            r3 = r19 - r1;
            if (r2 === r3) { block = 259; continue; }
            r20 = r14.push;
            r19 = {color: null, position: null};
            r19.position = r21;
            r19 = Reflect.apply(r20, r14, [r19]);
            r7 = true;
            block = 424; continue;
          case 259:
            return r13;
          case 261:
            r20 = r15[2];
            r19 = r16[0];
            r22 = Reflect.apply(r20, r8, [r19, r18]);
            r20 = r15[3];
            r19 = r16[1];
            r21 = Reflect.apply(r20, r8, [r19]);
            if (r22 === r13) { block = 324; continue; }
            if (r21 === r13) { block = 324; continue; }
            r20 = r14.push;
            r19 = {color: null, position: null};
            r19.color = r22;
            r19.position = r21;
            r19 = Reflect.apply(r20, r14, [r19]);
            r7 = false;
            block = 424; continue;
          case 324:
            return r13;
          case 326:
            r20 = r15[2];
            r19 = r16[0];
            r21 = Reflect.apply(r20, r8, [r19, r18]);
            r19 = r15[3];
            r20 = r16[1];
            r22 = Reflect.apply(r19, r8, [r20]);
            r16 = r16[2];
            r20 = Reflect.apply(r19, r8, [r16]);
            if (r21 === r13) { block = 460; continue; }
            if (r22 === r13) { block = 460; continue; }
            if (r20 === r13) { block = 460; continue; }
            r19 = r14.push;
            r16 = {color: null, position: null};
            r16.color = r21;
            r16.position = r22;
            r16 = Reflect.apply(r19, r14, [r16]);
            r19 = r14.push;
            r16 = {color: null, position: null};
            r16.color = r21;
            r16.position = r20;
            r16 = Reflect.apply(r19, r14, [r16]);
            r7 = false;
          case 424:
            r0 = r2 + r1;
            r16 = r17.length;
            r9 = r7;
            if (r0 < r16) { block = 72; continue; }
          case 443:
            r16 = r14.length;
            r15 = r15[4];
            if (r16 < r15) { block = 458; continue; }
            return r14;
          case 458:
            return r13;
          case 460:
            return r13;
          case 462:
            return r13;
        }
      }
    }, env);
  }

  // F20399 · pnpm_backgroundImageTs21
  function make20399(env) {
    return H.capture(function pnpm_backgroundImageTs21(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r4 = r5.split;
            r3 = ",";
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5[0];
            r3 = r4.trim;
            r6 = Reflect.apply(r3, r4, []);
            r4 = r2[0];
            r3 = r2[1];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r6]);
            r1 = null;
            if (!(r3 === r1)) { block = 73; continue; }
            r7 = r2[2];
            r3 = r7.test;
            r3 = Reflect.apply(r3, r7, [r6]);
            if (!r3) { block = 99; continue; }
          case 73:
            r3 = r2[3];
            r3 = Reflect.apply(r3, r0, [r6]);
            if (r3 === r1) { block = 138; continue; }
            r6 = r5.shift;
            r6 = Reflect.apply(r6, r5, []);
            r4 = r3;
          case 99:
            r3 = arg2;
            r2 = r2[4];
            r3 = Reflect.apply(r2, r0, [r5, r3]);
            if (r3 === r1) { block = 136; continue; }
            r2 = {type: "linear-gradient", direction: null, colorStops: null};
            r2.direction = r4;
            r2.colorStops = r3;
            return r2;
          case 136:
            return r1;
          case 138:
            return r1;
        }
      }
    }, env);
  }

  // F20400 · pnpm_backgroundImageTs22
  function make20400(env) {
    return H.capture(function pnpm_backgroundImageTs22(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("Object");
      r0 = r0.prototype;
      r0 = r0.hasOwnProperty;
      r3 = r0.call;
      if (!(r3 === Function.prototype.call)) {
        r3 = Reflect.apply(r3, r0, [r2, r1]);
      } else {
        r3 = Reflect.apply(r0, r2, [r1]);
      }
      r0 = null;
      if (r3) {
        r0 = r2[r1];
      }
      return r0;
    }, env);
  }

  // F20401 · pnpm_backgroundImageTs23
  function make20401(env) {
    return H.capture(function pnpm_backgroundImageTs23(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r0 = arg1;
              r9 = void 0;
              r2 = void 0;
              r1 = void 0;
              r3 = void 0;
              r4 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r6 = r0.length;
              r5 = 1;
              if (r6 === r5) { block = 543; continue; }
              r6 = r0.length;
              r5 = 2;
              if (r6 === r5) { block = 323; continue; }
              r6 = r0.length;
              r5 = 4;
              if (!(r6 === r5)) { block = 633; continue; }
              r5 = r0[0];
              r6 = [];
              r6[0] = r5;
              r5 = r0[1];
              r6[1] = r5;
              r5 = [];
              r5[0] = r6;
              r8 = r0[2];
              r6 = [];
              r6[0] = r8;
              r8 = r0[3];
              r6[1] = r8;
              r5[1] = r6;
              r13 = r5;
              r6 = H.begin(r13);
              r12 = "bottom";
              r11 = "top";
              r10 = "right";
              r8 = "left";
              r5 = null;
            case 143:
              handler = -1;
              r17 = r13;
              step = H.next(r6); if (step) { r18 = step.value; } else { r6 = r18 = void 0; };
              r17 = r6;
              if (r17 === r9) { block = 633; continue; }
              handler = 316;
              r20 = r18;
              r17 = H.begin(r20);
              r18 = r20;
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r18 = r17;
              r18 = r18 === r9;
              r19 = void 0;
              if (r18) { block = 188; continue; }
              r19 = r21;
            case 188:
              handler = 316;
              r16 = r19;
              r19 = void 0;
              if (r18) { block = 221; continue; }
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r20 = r17;
              r20 = r20 === r9;
              r19 = void 0;
              r18 = r20;
              if (r20) { block = 221; continue; }
              r19 = r21;
              r18 = r20;
            case 221:
              handler = 316;
              r15 = r19;
              if (r18) { block = 230; continue; }
              H.close(r17, false);
            case 230:
              handler = 316;
              r18 = r7[4];
              r17 = r15;
              r17 = Reflect.apply(r18, r9, [r17]);
              r14 = r17;
              if (r17 === r5) { block = 308; continue; }
              r17 = r16;
              if (r17 === r8) { block = 300; continue; }
              r17 = r16;
              if (r17 === r10) { block = 295; continue; }
              r17 = r16;
              if (r17 === r11) { block = 290; continue; }
              r17 = r16;
              if (r17 === r12) { block = 285; continue; }
              handler = -1;
              r17 = r6;
              H.close(r17, false);
              return r5;
            case 285:
              handler = 316;
              r4 = r14;
              block = 303; continue;
            case 290:
              handler = 316;
              r2 = r14;
              block = 303; continue;
            case 295:
              handler = 316;
              r3 = r14;
              block = 303; continue;
            case 300:
              handler = 316;
              r1 = r14;
            case 303:
              handler = 316;
              block = 143; continue;
            case 308:
              handler = -1;
              r8 = r6;
              H.close(r8, false);
              return r5;
            case 316:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 323:
              handler = -1;
              r8 = r0;
              r5 = H.begin(r8);
              r6 = r8;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r6 = r5;
              r6 = r6 === r9;
              r14 = void 0;
              if (r6) { block = 351; continue; }
              r14 = r10;
            case 351:
              handler = -1;
              r13 = void 0;
              if (r6) { block = 381; continue; }
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r8 = r5;
              r8 = r8 === r9;
              r13 = void 0;
              r6 = r8;
              if (r8) { block = 381; continue; }
              r13 = r10;
              r6 = r8;
            case 381:
              handler = -1;
              if (r6) { block = 387; continue; }
              H.close(r5, false);
            case 387:
              handler = -1;
              r11 = r7[0];
              r10 = r7[1];
              r6 = Reflect.apply(r11, r9, [r10, r14]);
              r5 = r7[2];
              r8 = Reflect.apply(r11, r9, [r5, r14]);
              r10 = Reflect.apply(r11, r9, [r10, r13]);
              r5 = Reflect.apply(r11, r9, [r5, r13]);
              r11 = null;
              r12 = r6 !== r11;
              if (!r12) { block = 436; continue; }
              if (!(r5 === r11)) { block = 535; continue; }
            case 436:
              handler = -1;
              if (r8 === r11) { block = 444; continue; }
              if (!(r10 === r11)) { block = 527; continue; }
            case 444:
              handler = -1;
              if (r12) { block = 481; continue; }
              r12 = r7[3];
              r12 = Reflect.apply(r12, r9, [r14]);
              if (r12) { block = 461; continue; }
              return r11;
            case 461:
              handler = -1;
              r12 = r7[4];
              r12 = Reflect.apply(r12, r9, [r14]);
              if (r12 === r11) { block = 479; continue; }
              r1 = r12;
              block = 484; continue;
            case 479:
              handler = -1;
              return r11;
            case 481:
              handler = -1;
              r1 = r6;
            case 484:
              handler = -1;
              if (!(r5 === r11)) { block = 522; continue; }
              r12 = r7[3];
              r12 = Reflect.apply(r12, r9, [r13]);
              if (r12) { block = 502; continue; }
              return r11;
            case 502:
              handler = -1;
              r12 = r7[4];
              r12 = Reflect.apply(r12, r9, [r13]);
              if (r12 === r11) { block = 520; continue; }
              r2 = r12;
              block = 633; continue;
            case 520:
              handler = -1;
              return r11;
            case 522:
              handler = -1;
              r2 = r5;
              block = 633; continue;
            case 527:
              handler = -1;
              r1 = r10;
              r2 = r8;
              block = 633; continue;
            case 535:
              handler = -1;
              r1 = r6;
              r2 = r5;
              block = 633; continue;
            case 543:
              handler = -1;
              r8 = r0[0];
              r6 = r7[0];
              r0 = r7[1];
              r0 = Reflect.apply(r6, r9, [r0, r8]);
              r5 = r7[2];
              r5 = Reflect.apply(r6, r9, [r5, r8]);
              r6 = null;
              if (!(r0 === r6)) { block = 626; continue; }
              if (!(r5 === r6)) { block = 617; continue; }
              r10 = r7[3];
              r10 = Reflect.apply(r10, r9, [r8]);
              if (!r10) { block = 633; continue; }
              r7 = r7[4];
              r7 = Reflect.apply(r7, r9, [r8]);
              if (r7 === r6) { block = 615; continue; }
              r1 = r7;
              r2 = "50%";
              block = 633; continue;
            case 615:
              handler = -1;
              return r6;
            case 617:
              handler = -1;
              r1 = "50%";
              r2 = r5;
              block = 633; continue;
            case 626:
              handler = -1;
              r1 = r0;
              r2 = "50%";
            case 633:
              handler = -1;
              r5 = r2;
              r0 = null;
              if (r5 == r0) { block = 649; continue; }
              r5 = r1;
              if (!(r5 == r0)) { block = 753; continue; }
            case 649:
              handler = -1;
              r5 = r4;
              if (r5 == r0) { block = 663; continue; }
              r5 = r3;
              if (!(r5 == r0)) { block = 737; continue; }
            case 663:
              handler = -1;
              r5 = r2;
              if (r5 == r0) { block = 677; continue; }
              r5 = r3;
              if (!(r5 == r0)) { block = 715; continue; }
            case 677:
              handler = -1;
              r5 = r4;
              if (r5 == r0) { block = 691; continue; }
              r5 = r1;
              if (!(r5 == r0)) { block = 693; continue; }
            case 691:
              handler = -1;
              return r0;
            case 693:
              handler = -1;
              r0 = {bottom: null, left: null};
              r5 = r4;
              r0.bottom = r5;
              r5 = r1;
              r0.left = r5;
              return r0;
            case 715:
              handler = -1;
              r0 = {top: null, right: null};
              r5 = r2;
              r0.top = r5;
              r5 = r3;
              r0.right = r5;
              return r0;
            case 737:
              handler = -1;
              r0 = {bottom: null, right: null};
              r0.bottom = r4;
              r0.right = r3;
              return r0;
            case 753:
              handler = -1;
              r0 = {top: null, left: null};
              r0.top = r2;
              r0.left = r1;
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

  // F20402 · pnpm_backgroundImageTs24
  function make20402(env) {
    return H.capture(function pnpm_backgroundImageTs24(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r17 = r16[0];
            r25 = r16[1];
            r18 = {};
            r39 = r16[2];
            r40 = r18;
            r20 = H.spread(r40, r39);
            r21 = r16[3];
            r4 = void 0;
            r20 = arg1;
            r21 = Reflect.apply(r21, r4, [r20]);
            r22 = r16[4];
            r20 = r21[0];
            r29 = Reflect.apply(r22, r4, [r20]);
            r20 = r29.length;
            r0 = 0;
            r3 = r20 > r0;
            r8 = false;
            r28 = globalThis;
            r15 = null;
            r27 = "at";
            r22 = "ellipse";
            r23 = "circle";
            r9 = false;
            r10 = false;
            r26 = r18;
            r20 = r17;
            r12 = false;
            r11 = false;
            r13 = false;
            r18 = r26;
            r19 = r25;
            r24 = r20;
            if (!r3) { block = 538; continue; }
          case 111:
            r17 = r29.shift;
            r38 = Reflect.apply(r17, r29, []);
            r6 = r8;
            r7 = r9;
            r14 = r10;
            r34 = r26;
            r36 = r25;
            r17 = r20;
            r1 = true;
            r2 = r7;
            r3 = true;
            r32 = r34;
            r31 = r36;
            r30 = r38;
            if (r38 === r23) { block = 469; continue; }
            r1 = true;
            r2 = r7;
            r3 = true;
            r32 = r34;
            r31 = r36;
            r30 = r38;
            if (r30 === r22) { block = 469; continue; }
            r35 = r16[5];
            r33 = r35.includes;
            r33 = Reflect.apply(r33, r35, [r38]);
            r1 = r6;
            r2 = r7;
            r3 = true;
            r32 = r34;
            r31 = r38;
            r30 = r17;
            if (r33) { block = 469; continue; }
            r35 = r16[6];
            r33 = Reflect.apply(r35, r4, [r38]);
            if (r33) { block = 302; continue; }
            r1 = r6;
            r2 = r7;
            r3 = r14;
            r32 = r34;
            r31 = r36;
            r30 = r17;
            if (!(r38 === r27)) { block = 469; continue; }
            r37 = r16[8];
            r33 = r29.splice;
            r33 = Reflect.apply(r33, r29, [r0]);
            r32 = Reflect.apply(r37, r4, [r33]);
            r1 = r6;
            r2 = r7;
            r3 = true;
            r31 = r36;
            r30 = r17;
            if (!(r32 === r15)) { block = 469; continue; }
            return r15;
          case 302:
            r33 = r16[7];
            r36 = Reflect.apply(r33, r4, [r38]);
            if (r36 === r15) { block = 467; continue; }
            r37 = H.globalValue("parseFloat");
            r37 = Reflect.apply(r37, r4, [r38]);
            if (r37 < r0) { block = 467; continue; }
            r38 = {x: null, y: null};
            r38.x = r36;
            r38.y = r36;
            r37 = r29[0];
            r1 = r6;
            r2 = true;
            r3 = true;
            r32 = r34;
            r31 = r38;
            r30 = r17;
            if (r37 === r4) { block = 469; continue; }
            r35 = Reflect.apply(r35, r4, [r37]);
            r1 = r6;
            r2 = true;
            r3 = true;
            r32 = r34;
            r31 = r38;
            r30 = r17;
            if (!r35) { block = 469; continue; }
            r35 = r29.shift;
            r35 = Reflect.apply(r35, r29, []);
            r35 = Reflect.apply(r33, r4, [r37]);
            if (r35 === r15) { block = 465; continue; }
            r33 = H.globalValue("parseFloat");
            r33 = Reflect.apply(r33, r4, [r37]);
            if (r33 < r0) { block = 465; continue; }
            r33 = {x: null, y: null};
            r33.x = r36;
            r33.y = r35;
            r1 = r6;
            r2 = r7;
            r3 = true;
            r32 = r34;
            r31 = r33;
            r30 = r17;
            block = 469; continue;
          case 465:
            return r15;
          case 467:
            return r15;
          case 469:
            r12 = r1;
            r11 = r2;
            r13 = r3;
            r18 = r32;
            r19 = r31;
            r24 = r30;
            if (!r3) { block = 538; continue; }
            r17 = r29.length;
            r8 = r1;
            r9 = r2;
            r10 = r3;
            r26 = r32;
            r25 = r31;
            r20 = r30;
            r12 = r8;
            r11 = r9;
            r13 = r10;
            r18 = r26;
            r19 = r25;
            r24 = r20;
            if (r17 > r0) { block = 111; continue; }
          case 538:
            r20 = r24;
            if (!r13) { block = 588; continue; }
            r17 = r21.shift;
            r17 = Reflect.apply(r17, r21, []);
            r17 = r24;
            if (r12) { block = 569; continue; }
            r17 = r24;
            if (!r11) { block = 569; continue; }
            r17 = r23;
          case 569:
            r20 = r17;
            if (!r11) { block = 588; continue; }
            r20 = r17;
            if (!r12) { block = 588; continue; }
            r20 = r17;
            if (r17 === r22) { block = 635; continue; }
          case 588:
            r17 = arg2;
            r16 = r16[9];
            r17 = Reflect.apply(r16, r4, [r21, r17]);
            if (r17 === r15) { block = 633; continue; }
            r16 = {type: "radial-gradient", shape: null, size: null, position: null, colorStops: null};
            r16.shape = r20;
            r16.size = r19;
            r16.position = r18;
            r16.colorStops = r17;
            return r16;
          case 633:
            return r15;
          case 635:
            return r15;
        }
      }
    }, env);
  }

  // F20403 · pnpm_backgroundImageTs25
  function make20403(env) {
    return H.capture(function pnpm_backgroundImageTs25(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r5 = arg1;
              r7 = arg2;
              r6 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r2 = r12[0];
              r4 = r5.replace;
              r3 = r12[1];
              r1 = " ";
              r1 = Reflect.apply(r4, r5, [r3, r1]);
              r1 = Reflect.apply(r2, r6, [r1]);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = null;
              r1 = "radial";
            case 65:
              handler = -1;
              r3 = r5;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r3 = r2;
              if (r3 === r6) { block = 288; continue; }
              handler = 281;
              r14 = r12[2];
              r13 = r14.exec;
              r3 = r15.toLowerCase;
              r3 = Reflect.apply(r3, r15, []);
              r3 = Reflect.apply(r13, r14, [r3]);
              r11 = r3;
              if (r3) { block = 113; continue; }
              block = 65; continue;
            case 113:
              handler = 281;
              r13 = r11;
              r15 = r13;
              r3 = H.begin(r15);
              r13 = r15;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r13 = r3;
              r13 = r13 === r6;
              r14 = void 0;
              if (r13) { block = 169; continue; }
              r16 = r15;
              step = H.next(r3); if (step) { r17 = step.value; } else { r3 = r17 = void 0; };
              r16 = r3;
              r16 = r16 === r6;
              r14 = void 0;
              r13 = r16;
              if (r16) { block = 169; continue; }
              r14 = r17;
              r13 = r16;
            case 169:
              handler = 281;
              r10 = r14;
              r14 = void 0;
              if (r13) { block = 202; continue; }
              step = H.next(r3); if (step) { r16 = step.value; } else { r3 = r16 = void 0; };
              r15 = r3;
              r15 = r15 === r6;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 202; continue; }
              r14 = r16;
              r13 = r15;
            case 202:
              handler = 281;
              r9 = r14;
              if (r13) { block = 214; continue; }
              r13 = r3;
              H.close(r13, false);
            case 214:
              handler = 281;
              r13 = r10;
              if (r13 === r1) { block = 236; continue; }
              r14 = r12[4];
              r13 = r9;
              r13 = Reflect.apply(r14, r6, [r13, r7]);
              block = 249; continue;
            case 236:
              handler = 281;
              r15 = r12[3];
              r14 = r9;
              r13 = Reflect.apply(r15, r6, [r14, r7]);
            case 249:
              handler = 281;
              r8 = r13;
              if (r13 === r4) { block = 269; continue; }
              r14 = r0.push;
              r13 = r8;
              r13 = Reflect.apply(r14, r0, [r13]);
            case 269:
              handler = 281;
              block = 65; continue;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 281:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 288:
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

  // F20404 · pnpm_backgroundImageTs26
  function make20404(env) {
    return H.capture(function pnpm_backgroundImageTs26(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r2 = arg2;
              r1 = void 0;
              r9 = void 0;
              if (typeof r3 === "string") { block = 286; continue; }
              r4 = globalThis;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r4 = Reflect.apply(r4, r5, [r3]);
              if (r4) { block = 44; continue; }
              return r1;
            case 44:
              handler = -1;
              r4 = [];
              r8 = r3;
              r6 = H.begin(r8);
              r7 = "radial-gradient";
              r5 = "linear-gradient";
            case 66:
              handler = -1;
              r10 = r8;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r1) { block = 284; continue; }
              handler = 277;
              r9 = r10;
              r10 = r10.type;
              if (r10 === r5) { block = 210; continue; }
              r10 = r9;
              r10 = r10.type;
              if (!(r10 === r7)) { block = 272; continue; }
              r11 = r4.push;
              r10 = {type: "radial-gradient", shape: null, size: null, position: null, colorStops: null};
              r14 = r0[3];
              r12 = r9;
              r13 = r12.shape;
              r13 = Reflect.apply(r14, r1, [r13]);
              r10.shape = r13;
              r14 = r0[4];
              r13 = r12.size;
              r13 = Reflect.apply(r14, r1, [r13]);
              r10.size = r13;
              r14 = r0[5];
              r13 = r12.position;
              r13 = Reflect.apply(r14, r1, [r13]);
              r10.position = r13;
              r13 = r0[2];
              r12 = r12.colorStops;
              r12 = Reflect.apply(r13, r1, [r12, r2]);
              r10.colorStops = r12;
              r10 = Reflect.apply(r11, r4, [r10]);
              block = 272; continue;
            case 210:
              handler = 277;
              r11 = r4.push;
              r10 = {type: "linear-gradient", direction: null, colorStops: null};
              r14 = r0[1];
              r12 = r9;
              r13 = r12.direction;
              r13 = Reflect.apply(r14, r1, [r13]);
              r10.direction = r13;
              r13 = r0[2];
              r12 = r12.colorStops;
              r12 = Reflect.apply(r13, r1, [r12, r2]);
              r10.colorStops = r12;
              r10 = Reflect.apply(r11, r4, [r10]);
            case 272:
              handler = 277;
              block = 66; continue;
            case 277:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 284:
              handler = -1;
              return r4;
            case 286:
              handler = -1;
              r0 = r0[0];
              r0 = Reflect.apply(r0, r1, [r3, r2]);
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

  return make652(void 0);
};
