// Metro 623 · withSpring
module.exports = function(H) {
  // F624
  function make624(env) {
    return H.capture(function module623(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r7 = metroRequire;
      r5 = exports;
      r4 = dependencies;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r5, r8, r6]);
      r2 = void 0;
      r5.withSpring = r2;
      r6 = [];
      r8 = {code: H.text[0]};
      r6[0] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.defineAnimation;
      r6[1] = r8;
      r8 = {code: H.text[1]};
      r6[2] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.GentleSpringConfig;
      r6[3] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.GentleSpringConfigWithDuration;
      r6[4] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.safeMergeConfigs;
      r6[5] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.checkIfConfigIsValid;
      r6[6] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.underDampedSpringCalculations;
      r6[7] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.criticallyDampedSpringCalculations;
      r6[8] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.isAnimationTerminatingCalculation;
      r6[9] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.calculateNewStiffnessToMatchDuration;
      r6[10] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.initialCalculations;
      r6[11] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.scaleZetaToMatchClamps;
      r6[12] = r8;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.getEnergy;
      r6[13] = r8;
      r4 = r4[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.getReduceMotionForAnimation;
      r6[14] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r4[9] = r2;
      r4[10] = r2;
      r4[11] = r2;
      r4[12] = r2;
      r4[13] = r2;
      r22 = r6;
      r7 = H.begin(r22);
      r6 = r22;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r21 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r8;
          r1 = r3;
        }
      }
      r4[0] = r21;
      r20 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r8;
          r1 = r3;
        }
      }
      r4[1] = r20;
      r19 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r8;
          r1 = r3;
        }
      }
      r4[2] = r19;
      r18 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r8;
          r1 = r3;
        }
      }
      r4[3] = r18;
      r17 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r8;
          r1 = r3;
        }
      }
      r4[4] = r17;
      r16 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r8;
          r1 = r3;
        }
      }
      r4[5] = r16;
      r15 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r8;
          r1 = r3;
        }
      }
      r4[6] = r15;
      r14 = void 0;
      if (!(r1)) {
        r8 = r22;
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
      r4[7] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r22;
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
      r4[8] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r22;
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
      r4[9] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r22;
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
      r4[10] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r22;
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
      r4[11] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r22;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r23 = r7;
        r3 = r23 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[12] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r22 = step.value; } else { r7 = r22 = void 0; };
        r23 = r7;
        r3 = r23 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r22;
          r1 = r3;
        }
      }
      r4[13] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20283(r4);
      r7 = [];
      r7[0] = r21;
      r7[1] = r20;
      r7[2] = r19;
      r7[3] = r18;
      r7[4] = r17;
      r7[5] = r16;
      r7[6] = r15;
      r7[7] = r14;
      r7[8] = r13;
      r7[9] = r12;
      r7[10] = r11;
      r7[11] = r10;
      r7[12] = r9;
      r7[13] = r8;
      r4.__closure = r7;
      r0 = 7858894309435.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withSpring = r4;
      return r2;
    }, env);
  }

  // F20283 · pnpm_springTs2
  function make20283(env) {
    return H.capture(function pnpm_springTs2(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      r7 = env;
      r6 = arg1;
      r5 = r7[0];
      r8 = r7[1];
      r4 = [];
      r4[0] = r8;
      r8 = r7[2];
      r4[1] = r8;
      r8 = r7[3];
      r4[2] = r8;
      r8 = r7[4];
      r4[3] = r8;
      r8 = arg2;
      r4[4] = r8;
      r8 = r7[5];
      r4[5] = r8;
      r8 = r7[6];
      r4[6] = r8;
      r8 = r7[7];
      r4[7] = r8;
      r8 = r7[8];
      r4[8] = r8;
      r8 = r7[9];
      r4[9] = r8;
      r8 = r7[10];
      r4[10] = r8;
      r8 = r7[11];
      r4[11] = r8;
      r8 = r7[12];
      r4[12] = r8;
      r4[13] = r6;
      r8 = arg3;
      r4[14] = r8;
      r7 = r7[13];
      r4[15] = r7;
      r24 = r4;
      r8 = H.begin(r24);
      r4 = r24;
      step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
      r7 = r8;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r4;
      }
      r23 = void 0;
      if (!(r1)) {
        r4 = r24;
        step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
        r9 = r8;
        r3 = r9 === r2;
        r23 = void 0;
        r1 = r3;
        if (!(r3)) {
          r23 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r23;
      r22 = void 0;
      if (!(r1)) {
        r9 = r24;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r9;
          r1 = r3;
        }
      }
      r4[1] = r22;
      r21 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[2] = r21;
      r20 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[3] = r20;
      r19 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[4] = r19;
      r18 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[5] = r18;
      r17 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[6] = r17;
      r16 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[7] = r16;
      r15 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[8] = r15;
      r14 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[9] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[10] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[11] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r24;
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
      r4[12] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r24;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r25 = r8;
        r3 = r25 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[13] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r24 = step.value; } else { r8 = r24 = void 0; };
        r25 = r8;
        r3 = r25 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r24;
          r1 = r3;
        }
      }
      r4[14] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36034(r4);
      r8 = [];
      r8[0] = r23;
      r8[1] = r22;
      r8[2] = r21;
      r8[3] = r20;
      r8[4] = r19;
      r8[5] = r18;
      r8[6] = r17;
      r8[7] = r16;
      r8[8] = r15;
      r8[9] = r14;
      r8[10] = r13;
      r8[11] = r12;
      r8[12] = r11;
      r8[13] = r10;
      r8[14] = r9;
      r4.__closure = r8;
      r0 = 13381173591538.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r2, [r6, r4]);
      return r4;
    }, env);
  }

  // F36034 · pnpm_springTs1
  function make36034(env) {
    return H.capture(function pnpm_springTs1() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r5 = {};
      r12 = r7[0];
      r13 = r5;
      r6 = H.spread(r13, r12);
      r12 = r7[1];
      r13 = r5;
      r6 = H.spread(r13, r12);
      r3 = false;
      H.own(r5, "overshootClamping", r3);
      r0 = 6e-09;
      H.own(r5, "energyThreshold", r0);
      r0 = 0;
      H.own(r5, "velocity", r0);
      r2 = void 0;
      H.own(r5, "reduceMotion", r2);
      H.own(r5, "clamp", r2);
      r9 = r7[2];
      r8 = {};
      r13 = r8;
      r12 = r5;
      r5 = H.spread(r13, r12);
      r6 = r7[3];
      r1 = null;
      r4 = r6 == r1;
      r10 = void 0;
      if (!(r4)) {
        r10 = r6.duration;
      }
      if (!(r10)) {
        r1 = r6 == r1;
        r5 = void 0;
        if (!(r1)) {
          r5 = r6.dampingRatio;
        }
        r10 = r5;
      }
      r5 = H.scope(env);
      r1 = !r10;
      r1 = !r1;
      H.own(r8, "useDuration", r1);
      H.own(r8, "skipAnimation", r3);
      r6 = Reflect.apply(r9, r2, [r8, r6]);
      r5[0] = r6;
      r8 = r7[4];
      r8 = Reflect.apply(r8, r2, [r6]);
      r3 = !r8;
      r6.skipAnimation = r3;
      r8 = r6.duration;
      if (!(!(r8 === r0))) {
        r3 = true;
        r6.skipAnimation = r3;
      }
      r9 = make38119(r5);
      r8 = make38120(r5);
      r5 = {onFrame: null, onStart: null, toValue: null, velocity: null, current: null, startValue: 0, callback: null, lastTimestamp: 0, startTimestamp: 0, zeta: 0, omega0: 0, omega1: 0, initialEnergy: 0, reduceMotion: null};
      r5.onFrame = r9;
      r5.onStart = r8;
      r8 = r7[12];
      r5.toValue = r8;
      r9 = r6.velocity;
      if (!(r9)) {
        r9 = 0;
      }
      r5.velocity = r9;
      r5.current = r8;
      r8 = r7[13];
      r5.callback = r8;
      r7 = r7[14];
      r6 = r6.reduceMotion;
      r6 = Reflect.apply(r7, r2, [r6]);
      r5.reduceMotion = r6;
      return r5;
    }, env);
  }

  // F38119 · springOnFrame
  function make38119(env) {
    return H.capture(function springOnFrame(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = arg1;
      r5 = r4.toValue;
      r6 = r4.current;
      r7 = env;
      r7 = r7[0];
      r8 = r7.skipAnimation;
      if (!(r8)) {
        r9 = arg2;
        r8 = r4.lastTimestamp;
        r13 = r4.velocity;
        r12 = globalThis;
        r11 = H.globalValue("Math");
        r10 = r11.min;
        r14 = H.globalValue("Math");
        r12 = r14.max;
        r8 = r9 - r8;
        r1 = 0;
        r8 = Reflect.apply(r12, r14, [r8, r1]);
        r0 = 64;
        r8 = Reflect.apply(r10, r11, [r8, r0]);
        r4.lastTimestamp = r9;
        r0 = 1000;
        r0 = r8 / r0;
        r12 = r6 - r5;
        r14 = r4.zeta;
        r11 = r4.omega0;
        r10 = r4.omega1;
        r2 = 1;
        if (!(r14 < r2)) {
          r6 = env.p;
          r8 = r6[6];
          r6 = {v0: null, x0: null, omega0: null, t: null};
          r6.v0 = r13;
          r6.x0 = r12;
          r6.omega0 = r11;
          r6.t = r0;
          r3 = void 0;
          r6 = Reflect.apply(r8, r3, [r4, r6]);
        } else {
          r8 = env.p;
          r9 = r8[5];
          r8 = {zeta: null, v0: null, x0: null, omega0: null, omega1: null, t: null};
          r8.zeta = r14;
          r8.v0 = r13;
          r8.x0 = r12;
          r8.omega0 = r11;
          r8.omega1 = r10;
          r8.t = r0;
          r3 = void 0;
          r6 = Reflect.apply(r9, r3, [r4, r8]);
        }
        r8 = r6.position;
        r6 = r6.velocity;
        r4.current = r8;
        r4.velocity = r6;
        r6 = env.p;
        r6 = r6[7];
        r3 = void 0;
        r6 = Reflect.apply(r6, r3, [r4, r7]);
        if (!(r6)) {
          r3 = false;
          return r3;
        }
        r4.velocity = r1;
        r4.current = r5;
        r4.lastTimestamp = r1;
        r3 = true;
        return r3;
      }
      r4.current = r5;
      r1 = 0;
      r4.lastTimestamp = r1;
      r3 = true;
      return r3;
    }, env);
  }

  // F38120 · onStart
  function make38120(env) {
    return H.capture(function onStart(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r9 = arg2;
            r8 = arg4;
            r5.current = r9;
            r4 = env;
            r4 = r4[0];
            r10 = r4.stiffness;
            r2 = null;
            r3 = r8 == r2;
            r1 = void 0;
            r6 = void 0;
            if (r3) { block = 47; continue; }
            r6 = r8.lastTimestamp;
          case 47:
            if (!r6) { block = 68; continue; }
            r3 = r8 == r2;
            r7 = void 0;
            if (r3) { block = 65; continue; }
            r7 = r8.startTimestamp;
          case 65:
            r6 = r7;
          case 68:
            if (!r6) { block = 96; continue; }
            r3 = r8 == r2;
            r11 = void 0;
            if (r3) { block = 86; continue; }
            r11 = r8.toValue;
          case 86:
            r7 = r5.toValue;
            r6 = r11 === r7;
          case 96:
            if (!r6) { block = 122; continue; }
            r3 = r8 == r2;
            r11 = void 0;
            if (r3) { block = 113; continue; }
            r11 = r8.duration;
          case 113:
            r7 = r5.duration;
            r6 = r11 === r7;
          case 122:
            if (!r6) { block = 150; continue; }
            r3 = r8 == r2;
            r11 = void 0;
            if (r3) { block = 140; continue; }
            r11 = r8.dampingRatio;
          case 140:
            r7 = r5.dampingRatio;
            r6 = r11 === r7;
          case 150:
            r12 = r4.duration;
            if (r6) { block = 170; continue; }
            r7 = r5.toValue;
            r11 = r9 - r7;
            block = 188; continue;
          case 170:
            r3 = r8 == r2;
            r7 = void 0;
            if (r3) { block = 185; continue; }
            r7 = r8.startValue;
          case 185:
            r11 = r7;
          case 188:
            r5.startValue = r11;
            if (r8) { block = 216; continue; }
            r7 = r4.velocity;
            if (r7) { block = 208; continue; }
            r7 = 0;
          case 208:
            r5.velocity = r7;
            block = 271; continue;
          case 216:
            r3 = r8 == r2;
            if (r6) { block = 246; continue; }
            r13 = void 0;
            if (r3) { block = 234; continue; }
            r13 = r8.velocity;
          case 234:
            r7 = r4.velocity;
            r7 = r13 + r7;
            block = 260; continue;
          case 246:
            r13 = void 0;
            if (r3) { block = 257; continue; }
            r13 = r8.velocity;
          case 257:
            r7 = r13;
          case 260:
            if (r7) { block = 265; continue; }
            r7 = 0;
          case 265:
            r5.velocity = r7;
          case 271:
            r7 = globalThis;
            r13 = H.globalValue("Number");
            r7 = r5.toValue;
            r7 = Reflect.apply(r13, r1, [r7]);
            if (!(r7 > r9)) { block = 306; continue; }
            r13 = r5.velocity;
            r0 = 0;
            if (r13 < r0) { block = 322; continue; }
          case 306:
            if (!(r7 < r9)) { block = 330; continue; }
            r7 = r5.velocity;
            r0 = 0;
            if (!(r7 > r0)) { block = 330; continue; }
          case 322:
            r0 = 0;
            r5.velocity = r0;
          case 330:
            if (r6) { block = 517; continue; }
            r7 = r4.useDuration;
            if (!r7) { block = 434; continue; }
            r7 = r12;
            if (!r6) { block = 399; continue; }
            r3 = r8 == r2;
            r13 = void 0;
            if (r3) { block = 366; continue; }
            r13 = r8.lastTimestamp;
          case 366:
            if (r13) { block = 371; continue; }
            r13 = 0;
          case 371:
            r3 = r8 == r2;
            r9 = void 0;
            if (r3) { block = 386; continue; }
            r9 = r8.startTimestamp;
          case 386:
            if (r9) { block = 391; continue; }
            r9 = 0;
          case 391:
            r9 = r13 - r9;
            r7 = r12 - r9;
          case 399:
            r4.duration = r7;
            r7 = env.p;
            r9 = r7[8];
            r7 = r5.velocity;
            r7 = Reflect.apply(r9, r1, [r11, r4, r7]);
            r4.stiffness = r7;
            r10 = r7;
          case 434:
            r7 = env.p;
            r9 = r7[9];
            r9 = Reflect.apply(r9, r1, [r10, r4]);
            r12 = r9.zeta;
            r10 = r9.omega0;
            r9 = r9.omega1;
            r5.zeta = r12;
            r5.omega0 = r10;
            r5.omega1 = r9;
            r9 = r4.clamp;
            if (r9 === r1) { block = 595; continue; }
            r9 = r7[10];
            r7 = r4.clamp;
            r7 = Reflect.apply(r9, r1, [r5, r7]);
            r5.zeta = r7;
            block = 595; continue;
          case 517:
            r3 = r8 == r2;
            r7 = void 0;
            if (r3) { block = 532; continue; }
            r7 = r8.zeta;
          case 532:
            if (r7) { block = 537; continue; }
            r7 = 0;
          case 537:
            r5.zeta = r7;
            r3 = r8 == r2;
            r7 = void 0;
            if (r3) { block = 558; continue; }
            r7 = r8.omega0;
          case 558:
            if (r7) { block = 563; continue; }
            r7 = 0;
          case 563:
            r5.omega0 = r7;
            r3 = r8 == r2;
            r7 = void 0;
            if (r3) { block = 584; continue; }
            r7 = r8.omega1;
          case 584:
            if (r7) { block = 589; continue; }
            r7 = 0;
          case 589:
            r5.omega1 = r7;
          case 595:
            r7 = env.p;
            r10 = r7[11];
            r17 = r4.velocity;
            r16 = r4.stiffness;
            r15 = r4.mass;
            r19 = void 0;
            r18 = r11;
            r4 = Reflect.apply(r10, r19, [r18, r17, r16, r15]);
            r5.initialEnergy = r4;
            r3 = r8 == r2;
            r4 = void 0;
            if (r3) { block = 650; continue; }
            r4 = r8.lastTimestamp;
          case 650:
            r7 = arg3;
            if (r4) { block = 659; continue; }
            r4 = r7;
          case 659:
            r5.lastTimestamp = r4;
            r4 = r7;
            if (!r6) { block = 695; continue; }
            r2 = r8 == r2;
            r6 = void 0;
            if (r2) { block = 686; continue; }
            r6 = r8.startTimestamp;
          case 686:
            if (r6) { block = 692; continue; }
            r6 = r7;
          case 692:
            r4 = r6;
          case 695:
            r5.startTimestamp = r4;
            return r1;
        }
      }
    }, env);
  }

  return make624(void 0);
};
