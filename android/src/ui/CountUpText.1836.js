// Metro 1836 · CountUpText
module.exports = function(H) {
  // F1837
  function make1837(env) {
    return H.capture(function module1836(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r5 = exports;
      r3 = dependencies;
      r4[1] = r3;
      r7 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r9, r10, [r5, r8, r7]);
      r7 = make12712(r4);
      r5.CountUpText = r7;
      r1 = void 0;
      r5.easedProgress = r1;
      r7 = r3[0];
      r9 = Reflect.apply(r6, r1, [r7]);
      r8 = r9.default;
      r7 = r3[1];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r4[2] = r7;
      r7 = r3[2];
      r9 = Reflect.apply(r6, r1, [r7]);
      r8 = r9.default;
      r7 = r3[3];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r4[3] = r7;
      r3 = r3[4];
      r3 = Reflect.apply(r6, r1, [r3]);
      r4[4] = r3;
      r0 = 40;
      r4[5] = r0;
      r0 = 720;
      r4[6] = r0;
      r7 = [];
      r3 = {code: "(function easedProgress_CountUpTextTsx1(t){const clamped=Math.min(1,Math.max(0,t));return 1-(1+8*clamped)*Math.exp(-8*clamped);})"};
      r7[0] = r3;
      r6 = r7;
      r3 = H.begin(r6);
      step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
      r6 = r3;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make23979(r1);
      r0 = 16655626732559.0;
      r3.__workletHash = r0;
      r3.__initData = r6;
      r5.easedProgress = r3;
      r4[7] = r3;
      return r1;
    }, env);
  }

  // F12712 · CountUpText
  function make12712(env) {
    return H.capture(function CountUpText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r20 = arg1;
            r10 = r5[0];
            r7 = r5[1];
            r4 = r7[5];
            r2 = void 0;
            r4 = Reflect.apply(r10, r2, [r4]);
            r4 = r4.c;
            r0 = 19;
            r6 = Reflect.apply(r4, r2, [r0]);
            r4 = r6[0];
            if (!(r4 === r20)) { block = 72; continue; }
            r11 = r6[1];
            r9 = r6[2];
            r8 = r6[3];
            r17 = r6[4];
            r12 = r6[5];
            r4 = r6[6];
            block = 188; continue;
          case 72:
            r19 = r20.value;
            r13 = r20.format;
            r15 = r20.style;
            r16 = r20.durationMs;
            r18 = r20.animateOnMount;
            r24 = {};
            r1 = null;
            r22 = Object.setPrototypeOf({value: 0, format: 0, style: 0, durationMs: 0, animateOnMount: 0}, r1);
            r23 = r20;
            r14 = H.spread(r24, r23, r22);
            r0 = 0;
            r6[r0] = r20;
            r0 = 1;
            r6[r0] = r13;
            r0 = 2;
            r6[r0] = r14;
            r0 = 3;
            r6[r0] = r15;
            r0 = 4;
            r6[r0] = r16;
            r0 = 5;
            r6[r0] = r18;
            r0 = 6;
            r6[r0] = r19;
            r4 = r19;
            r12 = r18;
            r17 = r16;
            r8 = r15;
            r9 = r14;
            r11 = r13;
          case 188:
            if (!(r17 === r2)) { block = 196; continue; }
            r17 = r5[6];
          case 196:
            r13 = H.scope(env);
            r13[0] = r17;
            r14 = false;
            if (r12 === r2) { block = 212; continue; }
            r14 = r12;
          case 212:
            r7 = r7[6];
            r7 = Reflect.apply(r10, r2, [r7]);
            r7 = r7.useReduceMotionPreference;
            r16 = Reflect.apply(r7, r2, []);
            r13[1] = r16;
            r7 = globalThis;
            r10 = H.globalValue("Number");
            r7 = r10.isFinite;
            r7 = Reflect.apply(r7, r10, [r4]);
            r15 = 0;
            if (!r7) { block = 261; continue; }
            r15 = r4;
          case 261:
            r13[2] = r15;
            if (!r14) { block = 274; continue; }
            r1 = true;
            r14 = r16 !== r1;
          case 274:
            r4 = r5[2];
            r10 = r4.useState;
            r7 = 0;
            if (r14) { block = 291; continue; }
            r7 = r15;
          case 291:
            r10 = Reflect.apply(r10, r2, [r7]);
            r19 = r10;
            r7 = H.begin(r19);
            r10 = r19;
            step = H.next(r7); if (step) { r18 = step.value; } else { r7 = r18 = void 0; };
            r10 = r7;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 324; continue; }
            r10 = r18;
          case 324:
            r18 = void 0;
            if (r1) { block = 354; continue; }
            step = H.next(r7); if (step) { r19 = step.value; } else { r7 = r19 = void 0; };
            r20 = r7;
            r3 = r20 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 354; continue; }
            r18 = r19;
            r1 = r3;
          case 354:
            r13[3] = r18;
            if (r1) { block = 364; continue; }
            H.close(r7, false);
          case 364:
            r7 = r4.useRef;
            r12 = 0;
            if (r14) { block = 377; continue; }
            r12 = r15;
          case 377:
            r7 = Reflect.apply(r7, r2, [r12]);
            r13[4] = r7;
            r7 = r6[7];
            if (!(r7 === r17)) { block = 420; continue; }
            r7 = r6[8];
            if (!(r7 === r16)) { block = 420; continue; }
            r7 = r6[9];
            if (!(r7 === r15)) { block = 420; continue; }
            r12 = r6[10];
            r7 = r6[11];
            block = 482; continue;
          case 420:
            r13 = make23978(r13);
            r14 = [];
            r14[0] = r15;
            r14[1] = r17;
            r14[2] = r16;
            r0 = 7;
            r6[r0] = r17;
            r0 = 8;
            r6[r0] = r16;
            r0 = 9;
            r6[r0] = r15;
            r0 = 10;
            r6[r0] = r13;
            r0 = 11;
            r6[r0] = r14;
            r7 = r14;
            r12 = r13;
          case 482:
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r2, [r12, r7]);
            r4 = r6[12];
            if (!(r4 === r11)) { block = 515; continue; }
            r4 = r6[13];
            if (!(r4 === r10)) { block = 515; continue; }
            r7 = r6[14];
            block = 544; continue;
          case 515:
            r4 = Reflect.apply(r11, r2, [r10]);
            r0 = 12;
            r6[r0] = r11;
            r0 = 13;
            r6[r0] = r10;
            r0 = 14;
            r6[r0] = r4;
            r7 = r4;
          case 544:
            r4 = r6[15];
            if (!(r4 === r9)) { block = 574; continue; }
            r4 = r6[16];
            if (!(r4 === r8)) { block = 574; continue; }
            r4 = r6[17];
            if (!(r4 === r7)) { block = 574; continue; }
            r4 = r6[18];
            block = 655; continue;
          case 574:
            r10 = r5[4];
            r11 = r10.jsx;
            r5 = r5[3];
            r10 = r5.default;
            r5 = {style: null};
            r5.style = r8;
            r24 = r5;
            r23 = r9;
            r12 = H.spread(r24, r23);
            H.own(r5, "children", r7);
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r0 = 15;
            r6[r0] = r9;
            r0 = 16;
            r6[r0] = r8;
            r0 = 17;
            r6[r0] = r7;
            r0 = 18;
            r6[r0] = r5;
            r4 = r5;
          case 655:
            return r4;
        }
      }
    }, env);
  }

  // F23978 · t3
  function make23978(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r5 = env;
      r7 = H.scope(env);
      r8 = r5[4];
      r11 = r8.current;
      r7[0] = r11;
      r6 = r5[2];
      r8.current = r6;
      r8 = r5[1];
      if (!(r8)) {
        if (!(r11 === r6)) {
          r8 = globalThis;
          r10 = H.globalValue("Number");
          r9 = r10.isFinite;
          r9 = Reflect.apply(r9, r10, [r11]);
          if (r9) {
            r10 = H.globalValue("Date");
            r9 = r10.now;
            r12 = Reflect.apply(r9, r10, []);
            r7[1] = r12;
            r3 = null;
            r7[2] = r3;
            r9 = make32450(r7);
            r7[3] = r9;
            r13 = H.globalValue("Date");
            r10 = r13.now;
            r10 = Reflect.apply(r10, r13, []);
            r12 = r10 - r12;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r10 = r5[0];
            r1 = 1;
            r10 = Reflect.apply(r13, r14, [r1, r10]);
            r18 = r12 / r10;
            if (!(r18 >= r1)) {
              r12 = r5[3];
              r13 = r6 - r11;
              r10 = env.p;
              r14 = r10[7];
              if (!(typeof r14 === "function")) {
                r20 = "Trying to call a non-function";
                r14 = H.invalid(r20);
              }
              r16 = H.globalValue("Math");
              r15 = r16.min;
              r17 = H.globalValue("Math");
              r14 = r17.max;
              r0 = 0;
              r14 = Reflect.apply(r14, r17, [r0, r18]);
              r16 = Reflect.apply(r15, r16, [r1, r14]);
              r0 = 8;
              r0 = r0 * r16;
              r15 = H.globalValue("Math");
              r14 = r15.exp;
              r2 = -8;
              r2 = r2 * r16;
              r14 = Reflect.apply(r14, r15, [r2]);
              r0 = r1 + r0;
              r0 = r0 * r14;
              r0 = r1 - r0;
              r0 = r13 * r0;
              r11 = r11 + r0;
              r4 = void 0;
              r11 = Reflect.apply(r12, r4, [r11]);
              r8 = H.globalValue("setTimeout");
              r3 = r10[5];
              r8 = Reflect.apply(r8, r4, [r9, r3]);
              r7[2] = r8;
            } else {
              r8 = r5[3];
              r3 = void 0;
              r8 = Reflect.apply(r8, r3, [r6]);
            }
            r7 = make32451(r7);
            return r7;
          }
        }
      }
      r5 = r5[3];
      r3 = void 0;
      r5 = Reflect.apply(r5, r3, [r6]);
      return r3;
    }, env);
  }

  // F23979 · easedProgress
  function make23979(env) {
    return H.capture(function easedProgress(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value = Reflect.apply(get_max, global_Math2, [0, arg1]);
      const value2 = Reflect.apply(get_min, global_Math, [1, value]);
      const value3 = 8 * value2;
      const global_Math3 = H.globalValue("Math");
      const get_exp = global_Math3.exp;
      const value4 = -8;
      const value5 = value4 * value2;
      const value6 = Reflect.apply(get_exp, global_Math3, [value5]);
      const value7 = 1 + value3;
      const value8 = value7 * value6;
      return 1 - value8;
    }, env);
  }

  // F32450 · step
  function make32450(env) {
    return H.capture(function step() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r7 = env;
      r6 = globalThis;
      r8 = H.globalValue("Date");
      r5 = r8.now;
      r8 = Reflect.apply(r5, r8, []);
      r5 = r7[1];
      r9 = r8 - r5;
      r11 = H.globalValue("Math");
      r10 = r11.max;
      r5 = env.p;
      r8 = r5[0];
      r1 = 1;
      r8 = Reflect.apply(r10, r11, [r1, r8]);
      r16 = r9 / r8;
      if (!(r16 >= r1)) {
        r10 = r5[3];
        r8 = r7[0];
        r9 = r5[2];
        r11 = r9 - r8;
        r9 = env.p.p;
        r12 = r9[7];
        if (!(typeof r12 === "function")) {
          r18 = "Trying to call a non-function";
          r12 = H.invalid(r18);
        }
        r14 = H.globalValue("Math");
        r13 = r14.min;
        r15 = H.globalValue("Math");
        r12 = r15.max;
        r0 = 0;
        r12 = Reflect.apply(r12, r15, [r0, r16]);
        r14 = Reflect.apply(r13, r14, [r1, r12]);
        r0 = 8;
        r0 = r0 * r14;
        r13 = H.globalValue("Math");
        r12 = r13.exp;
        r2 = -8;
        r2 = r2 * r14;
        r12 = Reflect.apply(r12, r13, [r2]);
        r0 = r1 + r0;
        r0 = r0 * r12;
        r0 = r1 - r0;
        r0 = r11 * r0;
        r8 = r8 + r0;
        r3 = void 0;
        r8 = Reflect.apply(r10, r3, [r8]);
        r8 = H.globalValue("setTimeout");
        r6 = r7[3];
        r4 = r9[5];
        r6 = Reflect.apply(r8, r3, [r6, r4]);
        r7[2] = r6;
        return r3;
      }
      r6 = r5[3];
      r5 = r5[2];
      r3 = void 0;
      r5 = Reflect.apply(r6, r3, [r5]);
      return r3;
    }, env);
  }

  // F32451
  function make32451(env) {
    return H.capture(function fn32451() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1837(void 0);
};
