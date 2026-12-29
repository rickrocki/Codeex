// Metro 751 · Bezier
module.exports = function(H) {
  // F752
  function make752(env) {
    return H.capture(function module751(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r5.Bezier = r2;
      r7 = [];
      r4 = {code: "(function solveTForX_Pnpm_BezierTs1(x,a,b,c){const j=1/Math.max(c,Math.sqrt(x));const k=x*j;const l=k*j;const s=c*j;const q=b*l;const m=s*s+q;const h=-s*(s*s+1.5*q)-a*k*l;const D=h*h-m*m*m;let v;if(m===0||D>1e-12*h*h){const U=-Math.cbrt(h<0?h-Math.sqrt(D):h+Math.sqrt(D));v=U+m/U||0;}else{const r=Math.sqrt(m);v=2*r*Math.cos(Math.acos(Math.max(-1,Math.min(1,-h/(m*r))))/3);}return Math.min(1,k/(v+s));})"};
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
      r4 = make20656(r2);
      r0 = 7806626643803.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r7 = {code: "(function Bezier_Pnpm_BezierTs4(mX1,mY1,mX2,mY2){let[_worklet_191332468781_init_data,_worklet_1591445944816_init_data,solveTForX]=this.__closure;const LinearEasing=function Bezier_Pnpm_BezierTs4([_worklet_191332468781_init_data]){const LinearEasing=function(x){return x;};LinearEasing.__workletHash=191332468781;LinearEasing.__initData=_worklet_191332468781_init_data;return LinearEasing;}([_worklet_191332468781_init_data]);if(!(mX1>=0&&mX1<=1&&mX2>=0&&mX2<=1)){throw new Error('[Reanimated] Bezier x values must be in [0, 1] range.');}if(mX1===mY1&&mX2===mY2){return LinearEasing;}const a=(3*mX1-3*mX2+1)/2;const b=mX2-2*mX1;const c=mX1;const ay=3*mY1-3*mY2+1;const by=3*(mY2-2*mY1);const cy=3*mY1;return function BezierEasing_Pnpm_BezierTs3Factory([_worklet_1591445944816_init_data,solveTForX,a,b,c,ay,by,cy]){const BezierEasing=function(x){if(x<=0){return 0;}if(x>=1){return 1;}const t=solveTForX(x,a,b,c);return((ay*t+by)*t+cy)*t;};BezierEasing.__closure=[solveTForX,a,b,c,ay,by,cy];BezierEasing.__workletHash=1591445944816;BezierEasing.__initData=_worklet_1591445944816_init_data;return BezierEasing;}([_worklet_1591445944816_init_data,solveTForX,a,b,c,ay,by,cy]);})"};
      r6[0] = r7;
      r7 = {code: "(function LinearEasing_Pnpm_BezierTs2(x){return x;})"};
      r6[1] = r7;
      r7 = {code: "(function BezierEasing_Pnpm_BezierTs3(x){let[solveTForX,a,b,c,ay,by,cy]=this.__closure;if(x<=0){return 0;}if(x>=1){return 1;}const t=solveTForX(x,a,b,c);return((ay*t+by)*t+cy)*t;})"};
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
      r4 = make20657(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 8786803679344.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.Bezier = r4;
      return r2;
    }, env);
  }

  // F20656 · solveTForX
  function make20656(env) {
    return H.capture(function solveTForX(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r11 = arg4;
            r10 = globalThis;
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r16 = H.globalValue("Math");
            r13 = r16.sqrt;
            r13 = Reflect.apply(r13, r16, [r12]);
            r13 = Reflect.apply(r14, r15, [r11, r13]);
            r8 = 1;
            r0 = r8 / r13;
            r7 = r12 * r0;
            r4 = r7 * r0;
            r6 = r11 * r0;
            r11 = arg3;
            r5 = r11 * r4;
            r2 = r6 * r6;
            r1 = r2 + r5;
            r11 = arg2;
            r0 = r11 * r7;
            r4 = r0 * r4;
            r0 = 1.5;
            r0 = r0 * r5;
            r2 = r2 + r0;
            r0 = -r6;
            r0 = r0 * r2;
            r2 = r0 - r4;
            r0 = r1 * r1;
            r4 = r0 * r1;
            r0 = r2 * r2;
            r5 = r0 - r4;
            r4 = 0;
            if (r1 === r4) { block = 288; continue; }
            r0 = 1e-12;
            r0 = r0 * r2;
            r0 = r0 * r2;
            if (r0 < r5) { block = 288; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.sqrt;
            r19 = Reflect.apply(r11, r12, [r1]);
            r0 = 2;
            r0 = r0 * r19;
            r12 = H.globalValue("Math");
            r11 = r12.cos;
            r15 = H.globalValue("Math");
            r14 = r15.acos;
            r17 = H.globalValue("Math");
            r16 = r17.max;
            r18 = H.globalValue("Math");
            r13 = r18.min;
            r9 = r1 * r19;
            r3 = -r2;
            r3 = r3 / r9;
            r13 = Reflect.apply(r13, r18, [r8, r3]);
            r3 = -1;
            r13 = Reflect.apply(r16, r17, [r3, r13]);
            r13 = Reflect.apply(r14, r15, [r13]);
            r3 = 3;
            r3 = r13 / r3;
            r11 = Reflect.apply(r11, r12, [r3]);
            r0 = r0 * r11;
            block = 372; continue;
          case 288:
            r13 = H.globalValue("Math");
            r12 = r13.cbrt;
            if (r2 < r4) { block = 327; continue; }
            r14 = H.globalValue("Math");
            r11 = r14.sqrt;
            r11 = Reflect.apply(r11, r14, [r5]);
            r11 = r2 + r11;
            block = 348; continue;
          case 327:
            r15 = H.globalValue("Math");
            r14 = r15.sqrt;
            r14 = Reflect.apply(r14, r15, [r5]);
            r11 = r2 - r14;
          case 348:
            r11 = Reflect.apply(r12, r13, [r11]);
            r11 = -r11;
            r1 = r1 / r11;
            r1 = r11 + r1;
            if (r1) { block = 369; continue; }
            r1 = 0;
          case 369:
            r0 = r1;
          case 372:
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r0 = r0 + r6;
            r0 = r7 / r0;
            r10 = Reflect.apply(r10, r11, [r8, r0]);
            return r10;
        }
      }
    }, env);
  }

  // F20657 · Bezier
  function make20657(env) {
    return H.capture(function Bezier(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r13 = r16[0];
            r15 = [];
            r15[0] = r13;
            r14 = r15;
            r13 = H.begin(r14);
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r15 = r13;
            r11 = void 0;
            r10 = r15 === r11;
            r15 = void 0;
            if (r10) { block = 42; continue; }
            r15 = r14;
          case 42:
            if (r10) { block = 48; continue; }
            H.close(r13, false);
          case 48:
            r14 = arg1;
            r13 = make36089(r11);
            r0 = 191332468781.0;
            r13.__workletHash = r0;
            r13.__initData = r15;
            r0 = 0;
            if (!(r14 >= r0)) { block = 102; continue; }
            r5 = 1;
            if (!(r14 <= r5)) { block = 102; continue; }
            r18 = arg3;
            if (!(r18 >= r0)) { block = 102; continue; }
            if (r18 <= r5) { block = 133; continue; }
          case 102:
            r15 = globalThis;
            r19 = H.globalValue("Error");
            r17 = void 0;
            r26 = "[Reanimated] Bezier x values must be in [0, 1] range.";
            r27 = r17;
            r15 = Reflect.construct(r19, [r26]);
            r15 = H.isObject(r15) ? r15 : r17;
            throw r15;
          case 133:
            r15 = arg2;
            r17 = arg4;
            if (!(r14 === r15)) { block = 150; continue; }
            if (r18 === r17) { block = 651; continue; }
          case 150:
            r2 = 3;
            r7 = r2 * r14;
            r1 = r2 * r18;
            r4 = 2;
            r0 = r4 * r14;
            r9 = r18 - r0;
            r8 = r2 * r15;
            r3 = r2 * r17;
            r0 = r4 * r15;
            r6 = r17 - r0;
            r0 = r2 * r15;
            r17 = r16[1];
            r15 = [];
            r15[0] = r17;
            r16 = r16[2];
            r15[1] = r16;
            r1 = r7 - r1;
            r1 = r1 + r5;
            r1 = r1 / r4;
            r15[2] = r1;
            r15[3] = r9;
            r15[4] = r14;
            r3 = r8 - r3;
            r3 = r3 + r5;
            r15[5] = r3;
            r6 = r2 * r6;
            r15[6] = r6;
            r15[7] = r0;
            r14 = H.scope(null);
            r14[0] = r11;
            r14[1] = r11;
            r14[2] = r11;
            r14[3] = r11;
            r14[4] = r11;
            r14[5] = r11;
            r14[6] = r11;
            r24 = r15;
            r16 = H.begin(r24);
            r15 = r24;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r15 = r16;
            r10 = r15 === r11;
            r15 = void 0;
            if (r10) { block = 322; continue; }
            r15 = r17;
          case 322:
            r23 = void 0;
            if (r10) { block = 355; continue; }
            r17 = r24;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r12 = r18 === r11;
            r23 = void 0;
            r10 = r12;
            if (r12) { block = 355; continue; }
            r23 = r17;
            r10 = r12;
          case 355:
            r14[0] = r23;
            r22 = void 0;
            if (r10) { block = 392; continue; }
            r17 = r24;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r12 = r18 === r11;
            r22 = void 0;
            r10 = r12;
            if (r12) { block = 392; continue; }
            r22 = r17;
            r10 = r12;
          case 392:
            r14[1] = r22;
            r21 = void 0;
            if (r10) { block = 429; continue; }
            r17 = r24;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r12 = r18 === r11;
            r21 = void 0;
            r10 = r12;
            if (r12) { block = 429; continue; }
            r21 = r17;
            r10 = r12;
          case 429:
            r14[2] = r21;
            r20 = void 0;
            if (r10) { block = 466; continue; }
            r17 = r24;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r12 = r18 === r11;
            r20 = void 0;
            r10 = r12;
            if (r12) { block = 466; continue; }
            r20 = r17;
            r10 = r12;
          case 466:
            r14[3] = r20;
            r19 = void 0;
            if (r10) { block = 503; continue; }
            r17 = r24;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r12 = r18 === r11;
            r19 = void 0;
            r10 = r12;
            if (r12) { block = 503; continue; }
            r19 = r17;
            r10 = r12;
          case 503:
            r14[4] = r19;
            r18 = void 0;
            if (r10) { block = 540; continue; }
            r17 = r24;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r25 = r16;
            r12 = r25 === r11;
            r18 = void 0;
            r10 = r12;
            if (r12) { block = 540; continue; }
            r18 = r17;
            r10 = r12;
          case 540:
            r14[5] = r18;
            r17 = void 0;
            if (r10) { block = 574; continue; }
            step = H.next(r16); if (step) { r24 = step.value; } else { r16 = r24 = void 0; };
            r25 = r16;
            r12 = r25 === r11;
            r17 = void 0;
            r10 = r12;
            if (r12) { block = 574; continue; }
            r17 = r24;
            r10 = r12;
          case 574:
            r14[6] = r17;
            if (r10) { block = 584; continue; }
            H.close(r16, false);
          case 584:
            r14 = make36090(r14);
            r16 = [];
            r16[0] = r23;
            r16[1] = r22;
            r16[2] = r21;
            r16[3] = r20;
            r16[4] = r19;
            r16[5] = r18;
            r16[6] = r17;
            r14.__closure = r16;
            r0 = 1591445944816.0;
            r14.__workletHash = r0;
            r14.__initData = r15;
            return r14;
          case 651:
            return r13;
        }
      }
    }, env);
  }

  // F36089 · LinearEasing
  function make36089(env) {
    return H.capture(function LinearEasing(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  // F36090 · BezierEasing
  function make36090(env) {
    return H.capture(function BezierEasing(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = arg1;
      r1 = 0;
      if (!(r8 <= r1)) {
        r0 = 1;
        if (!(r8 >= r0)) {
          r3 = env;
          r7 = r3[0];
          r11 = r3[1];
          r10 = r3[2];
          r9 = r3[3];
          r13 = void 0;
          r12 = r8;
          r4 = Reflect.apply(r7, r13, [r12, r11, r10, r9]);
          r5 = r3[4];
          r6 = r5 * r4;
          r5 = r3[5];
          r5 = r6 + r5;
          r5 = r5 * r4;
          r3 = r3[6];
          r3 = r5 + r3;
          r3 = r3 * r4;
          return r3;
        }
        return r0;
      }
      return r1;
    }, env);
  }

  return make752(void 0);
};
