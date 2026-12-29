// Metro 2834 · effortStrengthRank
module.exports = function(H) {
  // F2835
  function make2835(env) {
    return H.capture(function module2834(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = H.scope(env);
            r22 = exports;
            r18 = void 0;
            r21 = make18467(r18);
            r20[10] = r21;
            r24 = make18468(r20);
            r20[11] = r24;
            r23 = make18470(r20);
            r20[12] = r23;
            r21 = globalThis;
            r28 = H.globalValue("Object");
            r27 = r28.defineProperty;
            r26 = "__esModule";
            r25 = {value: true};
            r25 = Reflect.apply(r27, r28, [r22, r26, r25]);
            r22.EFFORT_ENERGY_END = r18;
            r22.EFFORT_ENERGY_START = r18;
            r22.EFFORT_FLING_TAU_SECONDS = r18;
            r22.EFFORT_KNOB_RADIUS = r18;
            r22.EFFORT_KNOB_SIZE = r18;
            r22.EFFORT_MOTION = r18;
            r22.EFFORT_REDUCED_MOTION_SLOWDOWN = r18;
            r22.EFFORT_STARS = r18;
            r22.EFFORT_STAR_COUNT = r18;
            r22.EFFORT_TRACK_HEIGHT = r18;
            r22.clamp01 = r18;
            r22.effortEnergy = r18;
            r22.effortFillMix = r18;
            r22.effortIndexFromFling = r18;
            r22.effortIndexFromPct = r18;
            r25 = make18472(r20);
            r22.effortMotionSettled = r25;
            r25 = make18473(r20);
            r22.effortMotionStep = r25;
            r22.effortOffset = r18;
            r22.effortPctAt = r18;
            r22.effortPctFromIndex = r18;
            r22.effortSafeIndex = r18;
            r22.effortSpeed = r18;
            r25 = make18464(r20);
            r22.effortStarBrightness = r25;
            r22.effortStarCount = r18;
            r22.effortStarCycleMs = r18;
            r22.effortStarCycleRate = r18;
            r25 = make18465(r20);
            r22.effortStarDurationMs = r25;
            r22.effortStarLayerOpacity = r18;
            r25 = make18462(r20);
            r22.effortStarPhase = r25;
            r25 = make18463(r20);
            r22.effortStarTop = r25;
            r22.effortStrengthRank = r24;
            r24 = make18471(r20);
            r22.effortTextColor = r24;
            r24 = make18466(r18);
            r22.isOffEffort = r24;
            r22.mixHexColor = r23;
            r23 = make18469(r20);
            r22.orderEffortsByStrength = r23;
            r11 = 28;
            r22.EFFORT_TRACK_HEIGHT = r11;
            r22.EFFORT_KNOB_SIZE = r11;
            r12 = 14;
            r22.EFFORT_KNOB_RADIUS = r12;
            r13 = 0.3333333333333333;
            r22.EFFORT_ENERGY_START = r13;
            r10 = 0.6666666666666666;
            r22.EFFORT_ENERGY_END = r10;
            r8 = 22;
            r22.EFFORT_STAR_COUNT = r8;
            r9 = 0.5;
            r20[0] = r9;
            r9 = 2;
            r20[1] = r9;
            r1 = 2.6;
            r22.EFFORT_REDUCED_MOTION_SLOWDOWN = r1;
            r25 = [];
            r23 = {code: "(function clamp01_effortSliderTs1(value){if(!(value>0))return 0;return value>1?1:value;})"};
            r25[0] = r23;
            r24 = r25;
            r23 = H.begin(r24);
            step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
            r24 = r23;
            r16 = r24 === r18;
            r24 = void 0;
            if (r16) { block = 473; continue; }
            r24 = r25;
          case 473:
            if (r16) { block = 479; continue; }
            H.close(r23, false);
          case 479:
            r23 = make29276(r18);
            r1 = 5038226783706.0;
            r23.__workletHash = r1;
            r23.__initData = r24;
            r22.clamp01 = r23;
            r20[2] = r23;
            r26 = [];
            r24 = {code: "(function clampAbs_effortSliderTs2(value,limit){if(value>limit)return limit;return value<-limit?-limit:value;})"};
            r26[0] = r24;
            r25 = r26;
            r24 = H.begin(r25);
            step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
            r25 = r24;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 559; continue; }
            r25 = r26;
          case 559:
            if (r16) { block = 565; continue; }
            H.close(r24, false);
          case 565:
            r24 = make29277(r18);
            r1 = 14308268988275.0;
            r24.__workletHash = r1;
            r24.__initData = r25;
            r20[3] = r24;
            r24 = H.scope(env);
            r27 = [];
            r24[0] = r27;
            r3 = 1;
            r6 = 0.6180339887498949;
            r1 = 0;
          case 622:
            r25 = r27.push;
            r4 = r1 + r3;
            r5 = r4 * r6;
            r5 = r5 % r3;
            r25 = Reflect.apply(r25, r27, [r5]);
            r1 = r4;
            if (r1 < r8) { block = 622; continue; }
            r26 = [];
            r1 = 0;
          case 657:
            r25 = r26.push;
            r25 = Reflect.apply(r25, r26, [r1]);
            r1 = r1 + r3;
            if (r1 < r8) { block = 657; continue; }
            r25 = r26.sort;
            r24 = make29278(r24);
            r24 = Reflect.apply(r25, r26, [r24]);
            r16 = null;
            r4 = 71;
            r6 = 4000;
            r1 = 3;
            r24 = null;
          case 706:
            r29 = H.scope(env);
            r29[0] = r4;
            r28 = [];
            r25 = r24;
            r5 = r4;
            r0 = 0;
          case 725:
            r30 = r28.push;
            r30 = Reflect.apply(r30, r28, [r0]);
            r0 = r0 + r3;
            if (r0 < r8) { block = 725; continue; }
            r30 = r28.sort;
            r29 = make35208(r29);
            r29 = Reflect.apply(r30, r28, [r29]);
            r0 = r3;
            r15 = true;
          case 763:
            r31 = H.globalValue("Math");
            r30 = r31.abs;
            r32 = r28[r0];
            r2 = r0 - r3;
            r29 = r28[r2];
            r29 = r32 - r29;
            r29 = Reflect.apply(r30, r31, [r29]);
            r2 = r0;
            r14 = r15;
            if (!(r29 < r1)) { block = 807; continue; }
            r14 = false;
          case 807:
            r2 = r2 + r3;
            if (!(r2 < r8)) { block = 824; continue; }
            r0 = r2;
            r15 = r14;
            if (r15) { block = 763; continue; }
          case 824:
            if (!r14) { block = 830; continue; }
            r25 = r28;
          case 830:
            r5 = r5 + r3;
            if (!(r5 < r6)) { block = 851; continue; }
            r24 = r25;
            r4 = r5;
            if (r25 === r16) { block = 706; continue; }
          case 851:
            if (!(r25 === r16)) { block = 893; continue; }
            r24 = [];
            r6 = 5;
            r1 = 0;
          case 864:
            r28 = r24.push;
            r4 = r1 * r6;
            r4 = r4 % r8;
            r28 = Reflect.apply(r28, r24, [r4]);
            r1 = r1 + r3;
            r25 = r24;
            if (r1 < r8) { block = 864; continue; }
          case 893:
            r24 = [];
            r5 = 21;
            r4 = 8;
            r6 = 84;
            r0 = 0;
          case 908:
            r29 = r24.push;
            r28 = {top: 0, phase: null};
            r30 = r27[r0];
            r28.phase = r30;
            r28 = Reflect.apply(r29, r24, [r28]);
            r0 = r0 + r3;
            r1 = 0;
            if (r0 < r8) { block = 908; continue; }
          case 946:
            r27 = r26[r1];
            r27 = r24[r27];
            r28 = r25[r1];
            r0 = r28 / r5;
            r0 = r0 * r6;
            r0 = r4 + r0;
            r27.top = r0;
            r1 = r1 + r3;
            if (r1 < r8) { block = 946; continue; }
            r22.EFFORT_STARS = r24;
            r20[4] = r24;
            r24 = [];
            r25 = {code: "(function effortEnergy_effortSliderTs3(pct){let[clamp01,EFFORT_ENERGY_START]=this.__closure;return clamp01((clamp01(pct)-EFFORT_ENERGY_START)/(1-EFFORT_ENERGY_START));})"};
            r24[0] = r25;
            r24[1] = r23;
            r24[2] = r13;
            r25 = H.scope(env);
            r25[0] = r18;
            r25[1] = r18;
            r29 = r24;
            r26 = H.begin(r29);
            r24 = r29;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r24 = r26;
            r16 = r24 === r18;
            r24 = void 0;
            if (r16) { block = 1059; continue; }
            r24 = r27;
          case 1059:
            r28 = void 0;
            if (r16) { block = 1092; continue; }
            r27 = r29;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r30 = r26;
            r17 = r30 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 1092; continue; }
            r28 = r27;
            r16 = r17;
          case 1092:
            r25[0] = r28;
            r27 = void 0;
            if (r16) { block = 1126; continue; }
            step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
            r30 = r26;
            r17 = r30 === r18;
            r27 = void 0;
            r16 = r17;
            if (r17) { block = 1126; continue; }
            r27 = r29;
            r16 = r17;
          case 1126:
            r25[1] = r27;
            if (r16) { block = 1136; continue; }
            H.close(r26, false);
          case 1136:
            r25 = make29279(r25);
            r26 = [];
            r26[0] = r28;
            r26[1] = r27;
            r25.__closure = r26;
            r1 = 5518144222804.0;
            r25.__workletHash = r1;
            r25.__initData = r24;
            r22.effortEnergy = r25;
            r20[5] = r25;
            r26 = [];
            r24 = {code: "(function effortSpeed_effortSliderTs4(pct){let[MAX_SPEED_FACTOR,clamp01]=this.__closure;return Math.min(MAX_SPEED_FACTOR,Math.max(0.35,3*clamp01(pct)-1));})"};
            r26[0] = r24;
            r26[1] = r9;
            r26[2] = r23;
            r24 = H.scope(env);
            r24[0] = r18;
            r24[1] = r18;
            r30 = r26;
            r27 = H.begin(r30);
            r26 = r30;
            step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
            r26 = r27;
            r16 = r26 === r18;
            r26 = void 0;
            if (r16) { block = 1256; continue; }
            r26 = r28;
          case 1256:
            r29 = void 0;
            if (r16) { block = 1289; continue; }
            r28 = r30;
            step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
            r31 = r27;
            r17 = r31 === r18;
            r29 = void 0;
            r16 = r17;
            if (r17) { block = 1289; continue; }
            r29 = r28;
            r16 = r17;
          case 1289:
            r24[0] = r29;
            r28 = void 0;
            if (r16) { block = 1323; continue; }
            step = H.next(r27); if (step) { r30 = step.value; } else { r27 = r30 = void 0; };
            r31 = r27;
            r17 = r31 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 1323; continue; }
            r28 = r30;
            r16 = r17;
          case 1323:
            r24[1] = r28;
            if (r16) { block = 1333; continue; }
            H.close(r27, false);
          case 1333:
            r24 = make29280(r24);
            r27 = [];
            r27[0] = r29;
            r27[1] = r28;
            r24.__closure = r27;
            r1 = 1629259008278.0;
            r24.__workletHash = r1;
            r24.__initData = r26;
            r22.effortSpeed = r24;
            r20[6] = r24;
            r27 = [];
            r26 = {code: "(function effortStarCount_effortSliderTs5(pct){let[effortEnergy,EFFORT_STAR_COUNT]=this.__closure;return Math.round(effortEnergy(pct)*EFFORT_STAR_COUNT);})"};
            r27[0] = r26;
            r27[1] = r25;
            r27[2] = r8;
            r26 = H.scope(env);
            r26[0] = r18;
            r26[1] = r18;
            r31 = r27;
            r28 = H.begin(r31);
            r27 = r31;
            step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
            r27 = r28;
            r16 = r27 === r18;
            r27 = void 0;
            if (r16) { block = 1453; continue; }
            r27 = r29;
          case 1453:
            r30 = void 0;
            if (r16) { block = 1486; continue; }
            r29 = r31;
            step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
            r32 = r28;
            r17 = r32 === r18;
            r30 = void 0;
            r16 = r17;
            if (r17) { block = 1486; continue; }
            r30 = r29;
            r16 = r17;
          case 1486:
            r26[0] = r30;
            r29 = void 0;
            if (r16) { block = 1520; continue; }
            step = H.next(r28); if (step) { r31 = step.value; } else { r28 = r31 = void 0; };
            r32 = r28;
            r17 = r32 === r18;
            r29 = void 0;
            r16 = r17;
            if (r17) { block = 1520; continue; }
            r29 = r31;
            r16 = r17;
          case 1520:
            r26[1] = r29;
            if (r16) { block = 1530; continue; }
            H.close(r28, false);
          case 1530:
            r26 = make29281(r26);
            r28 = [];
            r28[0] = r30;
            r28[1] = r29;
            r26.__closure = r28;
            r8 = 2512309157971.0;
            r26.__workletHash = r8;
            r26.__initData = r27;
            r22.effortStarCount = r26;
            r27 = [];
            r26 = {code: "(function effortStarLayerOpacity_effortSliderTs6(pct){let[effortEnergy]=this.__closure;return 0.6+0.4*effortEnergy(pct);})"};
            r27[0] = r26;
            r27[1] = r25;
            r25 = H.scope(env);
            r25[0] = r18;
            r28 = r27;
            r26 = H.begin(r28);
            r27 = r28;
            step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
            r27 = r26;
            r16 = r27 === r18;
            r27 = void 0;
            if (r16) { block = 1638; continue; }
            r27 = r29;
          case 1638:
            r29 = void 0;
            if (r16) { block = 1668; continue; }
            step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
            r30 = r26;
            r17 = r30 === r18;
            r29 = void 0;
            r16 = r17;
            if (r17) { block = 1668; continue; }
            r29 = r28;
            r16 = r17;
          case 1668:
            r25[0] = r29;
            if (r16) { block = 1678; continue; }
            H.close(r26, false);
          case 1678:
            r26 = make18461(r18);
            r25 = make29282(r25);
            r28 = [];
            r28[0] = r29;
            r25.__closure = r28;
            r8 = 8435417376657.0;
            r25.__workletHash = r8;
            r25.__initData = r27;
            r22.effortStarLayerOpacity = r25;
            r25 = [];
            r27 = {code: "(function effortStarCycleRate_effortSliderTs7(index){let[STAR_DURATION_SPREAD,starHash01,STAR_DURATION_MEAN_MS,MAX_SPEED_FACTOR]=this.__closure;const spread=1-STAR_DURATION_SPREAD+2*STAR_DURATION_SPREAD*starHash01(index,29);return 1/(STAR_DURATION_MEAN_MS*MAX_SPEED_FACTOR*spread);})"};
            r25[0] = r27;
            r8 = 0.08;
            r25[1] = r8;
            r25[2] = r26;
            r8 = 1500;
            r25[3] = r8;
            r25[4] = r9;
            r26 = H.scope(env);
            r26[0] = r18;
            r26[1] = r18;
            r26[2] = r18;
            r26[3] = r18;
            r32 = r25;
            r27 = H.begin(r32);
            r25 = r32;
            step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
            r25 = r27;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 1827; continue; }
            r25 = r28;
          case 1827:
            r31 = void 0;
            if (r16) { block = 1860; continue; }
            r28 = r32;
            step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
            r29 = r27;
            r17 = r29 === r18;
            r31 = void 0;
            r16 = r17;
            if (r17) { block = 1860; continue; }
            r31 = r28;
            r16 = r17;
          case 1860:
            r26[0] = r31;
            r30 = void 0;
            if (r16) { block = 1897; continue; }
            r28 = r32;
            step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
            r29 = r27;
            r17 = r29 === r18;
            r30 = void 0;
            r16 = r17;
            if (r17) { block = 1897; continue; }
            r30 = r28;
            r16 = r17;
          case 1897:
            r26[1] = r30;
            r29 = void 0;
            if (r16) { block = 1934; continue; }
            r28 = r32;
            step = H.next(r27); if (step) { r28 = step.value; } else { r27 = r28 = void 0; };
            r33 = r27;
            r17 = r33 === r18;
            r29 = void 0;
            r16 = r17;
            if (r17) { block = 1934; continue; }
            r29 = r28;
            r16 = r17;
          case 1934:
            r26[2] = r29;
            r28 = void 0;
            if (r16) { block = 1968; continue; }
            step = H.next(r27); if (step) { r32 = step.value; } else { r27 = r32 = void 0; };
            r33 = r27;
            r17 = r33 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 1968; continue; }
            r28 = r32;
            r16 = r17;
          case 1968:
            r26[3] = r28;
            if (r16) { block = 1978; continue; }
            H.close(r27, false);
          case 1978:
            r26 = make29283(r26);
            r27 = [];
            r27[0] = r31;
            r27[1] = r30;
            r27[2] = r29;
            r27[3] = r28;
            r26.__closure = r27;
            r9 = 12958415759410.0;
            r26.__workletHash = r9;
            r26.__initData = r25;
            r22.effortStarCycleRate = r26;
            r25 = [];
            r27 = {code: "(function effortStarCycleMs_effortSliderTs8(index,pct){let[effortStarCycleRate,effortSpeed]=this.__closure;return 1/(effortStarCycleRate(index)*effortSpeed(pct));})"};
            r25[0] = r27;
            r25[1] = r26;
            r25[2] = r24;
            r24 = H.scope(env);
            r24[0] = r18;
            r24[1] = r18;
            r29 = r25;
            r26 = H.begin(r29);
            r25 = r29;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r25 = r26;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 2102; continue; }
            r25 = r27;
          case 2102:
            r28 = void 0;
            if (r16) { block = 2135; continue; }
            r27 = r29;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r30 = r26;
            r17 = r30 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 2135; continue; }
            r28 = r27;
            r16 = r17;
          case 2135:
            r24[0] = r28;
            r27 = void 0;
            if (r16) { block = 2169; continue; }
            step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
            r30 = r26;
            r17 = r30 === r18;
            r27 = void 0;
            r16 = r17;
            if (r17) { block = 2169; continue; }
            r27 = r29;
            r16 = r17;
          case 2169:
            r24[1] = r27;
            if (r16) { block = 2179; continue; }
            H.close(r26, false);
          case 2179:
            r24 = make29284(r24);
            r26 = [];
            r26[0] = r28;
            r26[1] = r27;
            r24.__closure = r26;
            r9 = 9397118572412.0;
            r24.__workletHash = r9;
            r24.__initData = r25;
            r22.effortStarCycleMs = r24;
            r25 = [];
            r24 = {code: "(function effortIndexFromPct_effortSliderTs9(pct,count){let[clamp01]=this.__closure;if(count<=1)return 0;return Math.max(0,Math.min(count-1,Math.round(clamp01(pct)*(count-1))));})"};
            r25[0] = r24;
            r25[1] = r23;
            r24 = H.scope(env);
            r24[0] = r18;
            r28 = r25;
            r26 = H.begin(r28);
            r25 = r28;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r25 = r26;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 2287; continue; }
            r25 = r27;
          case 2287:
            r27 = void 0;
            if (r16) { block = 2317; continue; }
            step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
            r29 = r26;
            r17 = r29 === r18;
            r27 = void 0;
            r16 = r17;
            if (r17) { block = 2317; continue; }
            r27 = r28;
            r16 = r17;
          case 2317:
            r24[0] = r27;
            if (r16) { block = 2327; continue; }
            H.close(r26, false);
          case 2327:
            r24 = make29285(r24);
            r26 = [];
            r26[0] = r27;
            r24.__closure = r26;
            r9 = 9281647047095.0;
            r24.__workletHash = r9;
            r24.__initData = r25;
            r22.effortIndexFromPct = r24;
            r9 = 0.12;
            r22.EFFORT_FLING_TAU_SECONDS = r9;
            r25 = [];
            r26 = {code: "(function effortIndexFromFling_effortSliderTs10(pct,count,velocityX,width){let[EFFORT_KNOB_SIZE,clamp01,EFFORT_FLING_TAU_SECONDS,effortIndexFromPct]=this.__closure;if(count<=1)return 0;const usable=width-EFFORT_KNOB_SIZE;const projected=usable>0&&Number.isFinite(velocityX)?clamp01(clamp01(pct)+velocityX/usable*EFFORT_FLING_TAU_SECONDS):clamp01(pct);return effortIndexFromPct(projected,count);})"};
            r25[0] = r26;
            r25[1] = r11;
            r25[2] = r23;
            r25[3] = r9;
            r25[4] = r24;
            r24 = H.scope(env);
            r24[0] = r18;
            r24[1] = r18;
            r24[2] = r18;
            r24[3] = r18;
            r31 = r25;
            r26 = H.begin(r31);
            r25 = r31;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r25 = r26;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 2471; continue; }
            r25 = r27;
          case 2471:
            r30 = void 0;
            if (r16) { block = 2504; continue; }
            r27 = r31;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r28 = r26;
            r17 = r28 === r18;
            r30 = void 0;
            r16 = r17;
            if (r17) { block = 2504; continue; }
            r30 = r27;
            r16 = r17;
          case 2504:
            r24[0] = r30;
            r29 = void 0;
            if (r16) { block = 2541; continue; }
            r27 = r31;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r28 = r26;
            r17 = r28 === r18;
            r29 = void 0;
            r16 = r17;
            if (r17) { block = 2541; continue; }
            r29 = r27;
            r16 = r17;
          case 2541:
            r24[1] = r29;
            r28 = void 0;
            if (r16) { block = 2578; continue; }
            r27 = r31;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r32 = r26;
            r17 = r32 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 2578; continue; }
            r28 = r27;
            r16 = r17;
          case 2578:
            r24[2] = r28;
            r27 = void 0;
            if (r16) { block = 2612; continue; }
            step = H.next(r26); if (step) { r31 = step.value; } else { r26 = r31 = void 0; };
            r32 = r26;
            r17 = r32 === r18;
            r27 = void 0;
            r16 = r17;
            if (r17) { block = 2612; continue; }
            r27 = r31;
            r16 = r17;
          case 2612:
            r24[3] = r27;
            if (r16) { block = 2622; continue; }
            H.close(r26, false);
          case 2622:
            r24 = make29286(r24);
            r26 = [];
            r26[0] = r30;
            r26[1] = r29;
            r26[2] = r28;
            r26[3] = r27;
            r24.__closure = r26;
            r9 = 8207610821147.0;
            r24.__workletHash = r9;
            r24.__initData = r25;
            r22.effortIndexFromFling = r24;
            r26 = [];
            r24 = {code: "(function effortSafeIndex_effortSliderTs11(index,count){if(!(count>0))return 0;if(!(index>0))return 0;return Math.min(count-1,Math.round(index));})"};
            r26[0] = r24;
            r25 = r26;
            r24 = H.begin(r25);
            step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
            r25 = r24;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 2724; continue; }
            r25 = r26;
          case 2724:
            if (r16) { block = 2730; continue; }
            H.close(r24, false);
          case 2730:
            r24 = make29287(r18);
            r9 = 7702517410377.0;
            r24.__workletHash = r9;
            r24.__initData = r25;
            r22.effortSafeIndex = r24;
            r26 = [];
            r24 = {code: "(function effortPctFromIndex_effortSliderTs12(index,count){if(count<=0)return 0;if(count===1)return 1;const safe=Math.max(0,Math.min(count-1,index));return safe/(count-1);})"};
            r26[0] = r24;
            r25 = r26;
            r24 = H.begin(r25);
            step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
            r25 = r24;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 2806; continue; }
            r25 = r26;
          case 2806:
            if (r16) { block = 2812; continue; }
            H.close(r24, false);
          case 2812:
            r24 = make29288(r18);
            r9 = 4984414697523.0;
            r24.__workletHash = r9;
            r24.__initData = r25;
            r22.effortPctFromIndex = r24;
            r25 = [];
            r24 = {code: "(function effortPctAt_effortSliderTs13(x,width){let[EFFORT_KNOB_RADIUS,clamp01]=this.__closure;const usable=width-EFFORT_KNOB_RADIUS*2;if(!(usable>0))return 0;return clamp01((x-EFFORT_KNOB_RADIUS)/usable);})"};
            r25[0] = r24;
            r25[1] = r12;
            r25[2] = r23;
            r24 = H.scope(env);
            r24[0] = r18;
            r24[1] = r18;
            r29 = r25;
            r26 = H.begin(r29);
            r25 = r29;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r25 = r26;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 2910; continue; }
            r25 = r27;
          case 2910:
            r28 = void 0;
            if (r16) { block = 2943; continue; }
            r27 = r29;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r30 = r26;
            r17 = r30 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 2943; continue; }
            r28 = r27;
            r16 = r17;
          case 2943:
            r24[0] = r28;
            r27 = void 0;
            if (r16) { block = 2977; continue; }
            step = H.next(r26); if (step) { r29 = step.value; } else { r26 = r29 = void 0; };
            r30 = r26;
            r17 = r30 === r18;
            r27 = void 0;
            r16 = r17;
            if (r17) { block = 2977; continue; }
            r27 = r29;
            r16 = r17;
          case 2977:
            r24[1] = r27;
            if (r16) { block = 2987; continue; }
            H.close(r26, false);
          case 2987:
            r24 = make29289(r24);
            r26 = [];
            r26[0] = r28;
            r26[1] = r27;
            r24.__closure = r26;
            r9 = 3375134096062.0;
            r24.__workletHash = r9;
            r24.__initData = r25;
            r22.effortPctAt = r24;
            r25 = [];
            r24 = {code: "(function effortOffset_effortSliderTs14(width,pct){let[EFFORT_KNOB_RADIUS,EFFORT_KNOB_SIZE,clamp01]=this.__closure;return EFFORT_KNOB_RADIUS+Math.max(0,width-EFFORT_KNOB_SIZE)*clamp01(pct);})"};
            r25[0] = r24;
            r25[1] = r12;
            r25[2] = r11;
            r25[3] = r23;
            r24 = H.scope(env);
            r24[0] = r18;
            r24[1] = r18;
            r24[2] = r18;
            r30 = r25;
            r26 = H.begin(r30);
            r25 = r30;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r25 = r26;
            r16 = r25 === r18;
            r25 = void 0;
            if (r16) { block = 3111; continue; }
            r25 = r27;
          case 3111:
            r29 = void 0;
            if (r16) { block = 3144; continue; }
            r27 = r30;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r28 = r26;
            r17 = r28 === r18;
            r29 = void 0;
            r16 = r17;
            if (r17) { block = 3144; continue; }
            r29 = r27;
            r16 = r17;
          case 3144:
            r24[0] = r29;
            r28 = void 0;
            if (r16) { block = 3181; continue; }
            r27 = r30;
            step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
            r31 = r26;
            r17 = r31 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 3181; continue; }
            r28 = r27;
            r16 = r17;
          case 3181:
            r24[1] = r28;
            r27 = void 0;
            if (r16) { block = 3215; continue; }
            step = H.next(r26); if (step) { r30 = step.value; } else { r26 = r30 = void 0; };
            r31 = r26;
            r17 = r31 === r18;
            r27 = void 0;
            r16 = r17;
            if (r17) { block = 3215; continue; }
            r27 = r30;
            r16 = r17;
          case 3215:
            r24[2] = r27;
            if (r16) { block = 3225; continue; }
            H.close(r26, false);
          case 3225:
            r24 = make29290(r24);
            r26 = [];
            r26[0] = r29;
            r26[1] = r28;
            r26[2] = r27;
            r24.__closure = r26;
            r11 = 4570909714805.0;
            r24.__workletHash = r11;
            r24.__initData = r25;
            r22.effortOffset = r24;
            r24 = [];
            r25 = {code: "(function effortFillMix_effortSliderTs15(pct){let[clamp01,EFFORT_ENERGY_START,EFFORT_ENERGY_END]=this.__closure;const t=clamp01(pct);return{violet:clamp01((t-EFFORT_ENERGY_START)/EFFORT_ENERGY_START),deep:clamp01((t-EFFORT_ENERGY_END)/(1-EFFORT_ENERGY_END))};})"};
            r24[0] = r25;
            r24[1] = r23;
            r24[2] = r13;
            r24[3] = r10;
            r23 = H.scope(env);
            r23[0] = r18;
            r23[1] = r18;
            r23[2] = r18;
            r29 = r24;
            r25 = H.begin(r29);
            r24 = r29;
            step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
            r24 = r25;
            r16 = r24 === r18;
            r24 = void 0;
            if (r16) { block = 3353; continue; }
            r24 = r26;
          case 3353:
            r28 = void 0;
            if (r16) { block = 3386; continue; }
            r26 = r29;
            step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
            r27 = r25;
            r17 = r27 === r18;
            r28 = void 0;
            r16 = r17;
            if (r17) { block = 3386; continue; }
            r28 = r26;
            r16 = r17;
          case 3386:
            r23[0] = r28;
            r27 = void 0;
            if (r16) { block = 3423; continue; }
            r26 = r29;
            step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
            r30 = r25;
            r17 = r30 === r18;
            r27 = void 0;
            r16 = r17;
            if (r17) { block = 3423; continue; }
            r27 = r26;
            r16 = r17;
          case 3423:
            r23[1] = r27;
            r26 = void 0;
            if (r16) { block = 3457; continue; }
            step = H.next(r25); if (step) { r29 = step.value; } else { r25 = r29 = void 0; };
            r30 = r25;
            r17 = r30 === r18;
            r26 = void 0;
            r16 = r17;
            if (r17) { block = 3457; continue; }
            r26 = r29;
            r16 = r17;
          case 3457:
            r23[2] = r26;
            if (r16) { block = 3467; continue; }
            H.close(r25, false);
          case 3467:
            r23 = make29291(r23);
            r25 = [];
            r25[0] = r28;
            r25[1] = r27;
            r25[2] = r26;
            r23.__closure = r25;
            r10 = 4141314815115.0;
            r23.__workletHash = r10;
            r23.__initData = r24;
            r22.effortFillMix = r23;
            r23 = {off: 0, none: 0, minimal: 1, light: 2, low: 3, medium: 4, high: 5, on: 5, extra_high: 6, xhigh: 7, max: 8, ultra: 9};
            r20[7] = r23;
            r25 = H.globalValue("Set");
            r24 = void 0;
            r36 = ["关闭", "关闭思考", "无", "关"];
            r37 = r24;
            r23 = Reflect.construct(r25, [r36]);
            r23 = H.isObject(r23) ? r23 : r24;
            r20[8] = r23;
            r24 = H.globalValue("Set");
            r23 = void 0;
            r36 = ["开启", "开", "打开"];
            r37 = r23;
            r21 = Reflect.construct(r24, [r36]);
            r21 = H.isObject(r21) ? r21 : r23;
            r20[9] = r21;
            r21 = {K: 20, A: 120, k: 40, amax: 240, vmax: 6, epsX: 0.0015, epsV: 0.02};
            r22.EFFORT_MOTION = r21;
            r20[13] = r21;
            r10 = 0.05;
            r20[14] = r10;
            return r18;
        }
      }
    }, env);
  }

  // F18461 · starHash01
  function make18461(env) {
    return H.capture(function starHash01(arg1, arg2) {
      const value = arg1 + 1;
      const value2 = value * arg2;
      const get_0 = 4294967296.0;
      const get_02 = 2654435761.0;
      const value3 = value2 * get_02;
      const value4 = value3 % get_0;
      const value5 = value4 >>> 8;
      const value6 = value5 % 1000;
      return value6 / 1000;
    }, env);
  }

  // F18462 · effortStarPhase
  function make18462(env) {
    return H.capture(function effortStarPhase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r8 = arg1;
      r7 = env;
      r7 = r7[4];
      r9 = r7[r8];
      r7 = 0;
      if (r9) {
        r7 = r9.phase;
      }
      r1 = 1;
      r8 = r8 + r1;
      r6 = 0.03;
      r2 = 1000;
      r5 = 8;
      r4 = 4294967296.0;
      r3 = 2654435761.0;
      r0 = 53;
      r0 = r8 * r0;
      r0 = r0 * r3;
      r0 = r0 % r4;
      r0 = r0 >>> r5;
      r0 = r0 % r2;
      r0 = r0 / r2;
      r0 = r0 * r6;
      r7 = r7 + r0;
      r1 = r7 % r1;
      return r1;
    }, env);
  }

  // F18463 · effortStarTop
  function make18463(env) {
    return H.capture(function effortStarTop(arg1) {
      var r0, r1;
      r0 = env;
      r1 = r0[4];
      r0 = arg1;
      r1 = r1[r0];
      r0 = 50;
      if (r1) {
        r0 = r1.top;
      }
      return r0;
    }, env);
  }

  // F18464 · effortStarBrightness
  function make18464(env) {
    return H.capture(function effortStarBrightness(arg1) {
      const value = env[0];
      const value2 = arg1 + 1;
      const get_5 = 0.5;
      const get_0 = 4294967296.0;
      const get_02 = 2654435761.0;
      const value3 = value2 * 61;
      const value4 = value3 * get_02;
      const value5 = value4 % get_0;
      const value6 = value5 >>> 8;
      const value7 = value6 % 1000;
      const value8 = value7 / 1000;
      const value9 = get_5 * value8;
      return value + value9;
    }, env);
  }

  // F18465 · effortStarDurationMs
  function make18465(env) {
    return H.capture(function effortStarDurationMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r11 = env;
      r10 = globalThis;
      r13 = H.globalValue("Math");
      r12 = r13.min;
      r9 = r11[1];
      r15 = H.globalValue("Math");
      r14 = r15.max;
      r16 = r11[6];
      if (!(typeof r16 === "function")) {
        r23 = "Trying to call a non-function";
        r11 = H.invalid(r23);
      }
      r11 = arg1;
      r21 = arg2;
      r20 = H.enclosing(r16);
      r18 = H.globalValue("Math");
      r17 = r18.min;
      r16 = r20[0];
      r19 = H.globalValue("Math");
      r10 = r19.max;
      r20 = r20[1];
      r8 = void 0;
      r20 = Reflect.apply(r20, r8, [r21]);
      r0 = 3;
      r1 = r0 * r20;
      r2 = 0.35;
      r0 = 1;
      r1 = r1 - r0;
      r10 = Reflect.apply(r10, r19, [r2, r1]);
      r10 = Reflect.apply(r17, r18, [r16, r10]);
      r10 = Reflect.apply(r14, r15, [r2, r10]);
      r10 = Reflect.apply(r12, r13, [r9, r10]);
      r11 = r11 + r0;
      r2 = 3000;
      r1 = 0.92;
      r7 = 0.16;
      r3 = 1000;
      r6 = 8;
      r5 = 4294967296.0;
      r4 = 2654435761.0;
      r0 = 29;
      r0 = r11 * r0;
      r0 = r0 * r4;
      r0 = r0 % r5;
      r0 = r0 >>> r6;
      r0 = r0 % r3;
      r0 = r0 / r3;
      r0 = r7 * r0;
      r0 = r1 + r0;
      r0 = r2 * r0;
      r0 = r0 / r10;
      return r0;
    }, env);
  }

  // F18466 · isOffEffort
  function make18466(env) {
    return H.capture(function isOffEffort(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r7 = void 0;
              r9 = void 0;
              r8 = void 0;
              if (r1) { block = 16; continue; }
              r0 = false;
              return r0;
            case 16:
              handler = -1;
              r2 = r1.effort;
              r0 = [];
              r0[0] = r2;
              r1 = r1.label;
              r0[1] = r1;
              r6 = r0;
              r1 = H.begin(r6);
              r5 = "无";
              r4 = "关闭";
              r3 = "none";
              r2 = "";
              r0 = "off";
            case 65:
              handler = -1;
              r10 = r6;
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r11 = r1;
              if (r11 === r7) { block = 176; continue; }
              handler = 169;
              r9 = r10;
              if (!(typeof r10 === "string")) { block = 167; continue; }
              r12 = r9;
              r11 = r12.replace;
              r10 = new RegExp("\\s+", "g");
              r11 = Reflect.apply(r11, r12, [r10, r2]);
              r10 = r11.toLowerCase;
              r10 = Reflect.apply(r10, r11, []);
              r8 = r10;
              if (r10 === r0) { block = 157; continue; }
              r10 = r8;
              if (r10 === r3) { block = 157; continue; }
              r10 = r8;
              if (r10 === r4) { block = 157; continue; }
              r10 = r8;
              if (r10 === r5) { block = 157; continue; }
              block = 65; continue;
            case 157:
              handler = -1;
              r10 = r1;
              H.close(r10, false);
              r10 = true;
              return r10;
            case 167:
              handler = 169;
              block = 65; continue;
            case 169:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 176:
              handler = -1;
              r0 = false;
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

  // F18467 · normalizeEffortToken
  function make18467(env) {
    return H.capture(function normalizeEffortToken(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_toLowerCase = value.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, value, []);
      const get_replace = value2.replace;
      const value3 = new RegExp("[\\s-]+", "g");
      return Reflect.apply(get_replace, value2, [value3, "_"]);
    }, env);
  }

  // F18468 · effortStrengthRank
  function make18468(env) {
    return H.capture(function effortStrengthRank(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r2 = arg1;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              if (r2) { block = 17; continue; }
              return r0;
            case 17:
              handler = -1;
              r3 = r2.effort;
              r1 = [];
              r1[0] = r3;
              r2 = r2.label;
              r1[1] = r2;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = globalThis;
              r1 = 0;
            case 50:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 250; continue; }
              handler = 243;
              r6 = r8;
              if (!(typeof r8 === "string")) { block = 238; continue; }
              r9 = r7[10];
              r8 = r6;
              r8 = Reflect.apply(r9, r0, [r8]);
              r5 = r8;
              r8 = r8.length;
              if (r8 === r1) { block = 233; continue; }
              r8 = H.globalValue("Object");
              r8 = r8.prototype;
              r11 = r8.hasOwnProperty;
              r8 = r11.call;
              r9 = r7[7];
              r10 = r5;
              if (r8 === Function.prototype.call) { block = 146; continue; }
              r8 = Reflect.apply(r8, r11, [r9, r10]);
              block = 151; continue;
            case 146:
              handler = 243;
              r8 = Reflect.apply(r11, r9, [r10]);
            case 151:
              handler = 243;
              if (r8) { block = 218; continue; }
              r11 = r7[8];
              r10 = r11.has;
              r8 = r5;
              r8 = Reflect.apply(r10, r11, [r8]);
              if (r8) { block = 210; continue; }
              r11 = r7[9];
              r10 = r11.has;
              r8 = r5;
              r8 = Reflect.apply(r10, r11, [r8]);
              if (r8) { block = 199; continue; }
              block = 50; continue;
            case 199:
              handler = -1;
              r8 = r2;
              H.close(r8, false);
              r8 = 5;
              return r8;
            case 210:
              handler = -1;
              r8 = r2;
              H.close(r8, false);
              return r1;
            case 218:
              handler = 243;
              r8 = r5;
              r8 = r9[r8];
              handler = -1;
              r9 = r2;
              H.close(r9, false);
              return r8;
            case 233:
              handler = 243;
              block = 50; continue;
            case 238:
              handler = 243;
              block = 50; continue;
            case 243:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 250:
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

  // F18469 · orderEffortsByStrength
  function make18469(env) {
    return H.capture(function orderEffortsByStrength(arg1) {
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const value2 = [];
      scope[1] = value2;
      const value3 = [];
      scope[2] = value3;
      const get_forEach = arg1.forEach;
      const value4 = make29271(scope);
      Reflect.apply(get_forEach, arg1, [value4]);
      const get_sort = value2.sort;
      const value5 = make29272(void 0);
      Reflect.apply(get_sort, value2, [value5]);
      const value6 = [];
      const value7 = H.append(value6, value, 0);
      const get_map = value2.map;
      const value8 = make29273(void 0);
      const value9 = Reflect.apply(get_map, value2, [value8]);
      const value10 = H.append(value6, value9, value7);
      H.append(value6, value3, value10);
      return value6;
    }, env);
  }

  // F18470 · mixHexColor
  function make18470(env) {
    return H.capture(function mixHexColor(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = new RegExp("^#?([0-9a-f]{6})$", "i");
            r4 = r5.exec;
            r3 = r6.trim;
            r3 = Reflect.apply(r3, r6, []);
            r3 = Reflect.apply(r4, r5, [r3]);
            r5 = null;
            if (!r3) { block = 109; continue; }
            r4 = globalThis;
            r4 = H.globalValue("parseInt");
            r3 = r3[1];
            r0 = 16;
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r3, r0]);
            r1 = r4 >> r0;
            r3 = [];
            r0 = 255;
            r1 = r1 & r0;
            r3[0] = r1;
            r1 = 8;
            r1 = r4 >> r1;
            r1 = r1 & r0;
            r3[1] = r1;
            r0 = r4 & r0;
            r3[2] = r0;
            r5 = r3;
          case 109:
            r8 = arg2;
            r7 = new RegExp("^#?([0-9a-f]{6})$", "i");
            r4 = r7.exec;
            r3 = r8.trim;
            r3 = Reflect.apply(r3, r8, []);
            r3 = Reflect.apply(r4, r7, [r3]);
            r9 = null;
            if (!r3) { block = 218; continue; }
            r4 = globalThis;
            r4 = H.globalValue("parseInt");
            r3 = r3[1];
            r0 = 16;
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r3, r0]);
            r1 = r4 >> r0;
            r3 = [];
            r0 = 255;
            r1 = r1 & r0;
            r3[0] = r1;
            r1 = 8;
            r1 = r4 >> r1;
            r1 = r1 & r0;
            r3[1] = r1;
            r0 = r4 & r0;
            r3[2] = r0;
            r9 = r3;
          case 218:
            r4 = env;
            r3 = H.scope(null);
            r7 = arg3;
            r3[0] = r9;
            if (!r5) { block = 240; continue; }
            if (r9) { block = 299; continue; }
          case 240:
            r9 = r4[2];
            if (typeof r9 === "function") { block = 262; continue; }
            r12 = "Trying to call a non-function";
            r9 = H.invalid(r12);
          case 262:
            r9 = 0;
            r2 = r7 > r9;
            if (!r2) { block = 287; continue; }
            r10 = 1;
            r2 = r7 > r10;
            if (r2) { block = 284; continue; }
            r10 = r7;
          case 284:
            r9 = r10;
          case 287:
            r0 = 1;
            if (!(r9 >= r0)) { block = 297; continue; }
            r6 = r8;
          case 297:
            return r6;
          case 299:
            r4 = r4[2];
            if (typeof r4 === "function") { block = 321; continue; }
            r12 = "Trying to call a non-function";
            r4 = H.invalid(r12);
          case 321:
            r4 = 0;
            r2 = r7 > r4;
            if (!r2) { block = 346; continue; }
            r6 = 1;
            r2 = r7 > r6;
            if (r2) { block = 343; continue; }
            r6 = r7;
          case 343:
            r4 = r6;
          case 346:
            r3[1] = r4;
            r4 = r5.map;
            r3 = make29274(r3);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.map;
            r2 = void 0;
            r3 = make29275(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.join;
            r3 = "";
            r5 = Reflect.apply(r4, r5, [r3]);
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r4 = r3.concat;
            r3 = "#";
            r3 = Reflect.apply(r4, r3, [r5]);
            return r3;
        }
      }
    }, env);
  }

  // F18471 · effortTextColor
  function make18471(env) {
    return H.capture(function effortTextColor(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg2;
      if (!(r2)) {
        r2 = env;
        r3 = arg3;
        r5 = r2[12];
        r4 = r3.low;
        r3 = r3.textMax;
        r2 = r2[5];
        if (!(typeof r2 === "function")) {
          r10 = "Trying to call a non-function";
          r6 = H.invalid(r10);
        }
        r6 = arg1;
        r7 = H.enclosing(r2);
        r2 = r7[0];
        r1 = void 0;
        r6 = Reflect.apply(r2, r1, [r6]);
        r7 = r7[1];
        r6 = r6 - r7;
        r0 = 1;
        r0 = r0 - r7;
        r0 = r6 / r0;
        r2 = Reflect.apply(r2, r1, [r0]);
        r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F18472 · effortMotionSettled
  function make18472(env) {
    return H.capture(function effortMotionSettled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r3 = env;
        r2 = r3[13];
      }
      r3 = arg1;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.abs;
      r8 = r3.target;
      r5 = r3.x;
      r5 = r8 - r5;
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r2.epsX;
      r0 = r6 < r5;
      if (r0) {
        r5 = H.globalValue("Math");
        r4 = r5.abs;
        r3 = r3.v;
        r3 = Reflect.apply(r4, r5, [r3]);
        r2 = r2.epsV;
        r0 = r3 < r2;
      }
      return r0;
    }, env);
  }

  // F18473 · effortMotionStep
  function make18473(env) {
    return H.capture(function effortMotionStep(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = arguments[2];
            r2 = void 0;
            if (!(r5 === r2)) { block = 16; continue; }
            r5 = r7[13];
          case 16:
            r4 = arg1;
            r12 = arg2;
            r6 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.min;
            r3 = r7[14];
            r11 = H.globalValue("Math");
            r8 = r11.max;
            r1 = 0;
            r8 = Reflect.apply(r8, r11, [r1, r12]);
            r10 = Reflect.apply(r9, r10, [r3, r8]);
            r9 = r4.target;
            r8 = r4.x;
            r12 = r9 - r8;
            r14 = H.globalValue("Math");
            r13 = r14.min;
            r9 = r5.K;
            r11 = H.globalValue("Math");
            r8 = r11.abs;
            r8 = Reflect.apply(r8, r11, [r12]);
            r11 = r9 * r8;
            r9 = H.globalValue("Math");
            r8 = r9.sqrt;
            r15 = r5.A;
            r0 = 2;
            r0 = r0 * r15;
            r16 = H.globalValue("Math");
            r15 = r16.abs;
            r15 = Reflect.apply(r15, r16, [r12]);
            r0 = r0 * r15;
            r9 = Reflect.apply(r8, r9, [r0]);
            r8 = r5.vmax;
            r9 = Reflect.apply(r13, r14, [r11, r9, r8]);
            r13 = r9;
            if (r12 > r1) { block = 197; continue; }
            r8 = 0;
            if (!(r12 < r1)) { block = 194; continue; }
            r8 = -r9;
          case 194:
            r13 = r8;
          case 197:
            r8 = r7[3];
            r11 = r5.k;
            r9 = r4.v;
            r9 = r13 - r9;
            r11 = r11 * r9;
            r13 = r5.amax;
            if (typeof r8 === "function") { block = 245; continue; }
            r19 = "Trying to call a non-function";
            r9 = H.invalid(r19);
          case 245:
            r9 = r13;
            if (r11 > r9) { block = 265; continue; }
            r14 = -r13;
            if (!(r11 < r14)) { block = 262; continue; }
            r11 = -r13;
          case 262:
            r9 = r11;
          case 265:
            r4.a = r9;
            r11 = r4.v;
            r9 = r4.a;
            r9 = r9 * r10;
            r9 = r11 + r9;
            r11 = r5.vmax;
            if (typeof r8 === "function") { block = 315; continue; }
            r19 = "Trying to call a non-function";
            r8 = H.invalid(r19);
          case 315:
            r8 = r11;
            if (r9 > r8) { block = 335; continue; }
            r13 = -r11;
            if (!(r9 < r13)) { block = 332; continue; }
            r9 = -r11;
          case 332:
            r8 = r9;
          case 335:
            r4.v = r8;
            if (r12 === r1) { block = 394; continue; }
            r11 = H.globalValue("Math");
            r9 = r11.abs;
            r8 = r4.v;
            r8 = r8 * r10;
            r9 = Reflect.apply(r9, r11, [r8]);
            r11 = H.globalValue("Math");
            r8 = r11.abs;
            r8 = Reflect.apply(r8, r11, [r12]);
            if (r9 >= r8) { block = 602; continue; }
          case 394:
            r9 = r4.x;
            r8 = r4.v;
            r8 = r8 * r10;
            r9 = r9 + r8;
            r8 = 0;
            if (r9 < r8) { block = 432; continue; }
            r10 = 1;
            if (r9 > r10) { block = 429; continue; }
            r10 = r9;
          case 429:
            r8 = r10;
          case 432:
            if (r8 === r9) { block = 479; continue; }
            if (!(r8 === r1)) { block = 450; continue; }
            r9 = r4.v;
            if (r9 < r1) { block = 467; continue; }
          case 450:
            r0 = 1;
            if (!(r8 === r0)) { block = 479; continue; }
            r9 = r4.v;
            if (!(r9 > r1)) { block = 479; continue; }
          case 467:
            r4.v = r1;
            r4.a = r1;
          case 479:
            r4.x = r8;
            if (!(r5 === r2)) { block = 493; continue; }
            r5 = r7[13];
          case 493:
            r9 = H.globalValue("Math");
            r8 = r9.abs;
            r10 = r4.target;
            r7 = r4.x;
            r7 = r10 - r7;
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = r5.epsX;
            r2 = r8 < r7;
            if (!r2) { block = 568; continue; }
            r8 = H.globalValue("Math");
            r7 = r8.abs;
            r6 = r4.v;
            r6 = Reflect.apply(r7, r8, [r6]);
            r5 = r5.epsV;
            r2 = r6 < r5;
          case 568:
            if (r2) { block = 575; continue; }
            r2 = false;
            return r2;
          case 575:
            r5 = r4.target;
            r4.x = r5;
            r4.v = r1;
            r4.a = r1;
            r2 = true;
            return r2;
          case 602:
            r5 = r4.target;
            r4.x = r5;
            r4.v = r1;
            r4.a = r1;
            r2 = true;
            return r2;
        }
      }
    }, env);
  }

  // F29271
  function make29271(env) {
    return H.capture(function fn29271(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = arg1;
      r2 = r3.effort;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = env.p;
        r2 = r2[11];
        r7 = Reflect.apply(r2, r0, [r3]);
        if (!(r7 === r0)) {
          r6 = arg2;
          r5 = r1[1];
          r4 = r5.push;
          r2 = {choice: null, rank: null, index: null};
          r2.choice = r3;
          r2.rank = r7;
          r2.index = r6;
          r2 = Reflect.apply(r4, r5, [r2]);
        } else {
          r4 = r1[2];
          r2 = r4.push;
          r2 = Reflect.apply(r2, r4, [r3]);
        }
        return r0;
      }
      r2 = r1[0];
      r1 = r2.push;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F29272
  function make29272(env) {
    return H.capture(function fn29272(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.rank;
      r0 = r1.rank;
      if (!(r3 === r0)) {
        r3 = r2.rank;
        r0 = r1.rank;
        r0 = r3 - r0;
      } else {
        r2 = r2.index;
        r1 = r1.index;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F29273
  function make29273(env) {
    return H.capture(function fn29273(arg1) {
      return arg1.choice;
    }, env);
  }

  // F29274
  function make29274(env) {
    return H.capture(function fn29274(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = env[0];
      const value2 = value[arg2];
      const value3 = value2 - arg1;
      const value4 = env[1];
      const value5 = value3 * value4;
      const value6 = arg1 + value5;
      return Reflect.apply(get_round, global_Math, [value6]);
    }, env);
  }

  // F29275
  function make29275(env) {
    return H.capture(function fn29275(arg1) {
      const get_toString = arg1.toString;
      const value = Reflect.apply(get_toString, arg1, [16]);
      const get_padStart = value.padStart;
      return Reflect.apply(get_padStart, value, [2, "0"]);
    }, env);
  }

  // F29276 · clamp01
  function make29276(env) {
    return H.capture(function clamp01(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = 0;
      if (!(r3 > r0)) {
        return r0;
      }
      r2 = 1;
      r1 = r3 > r2;
      if (!(r1)) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F29277 · clampAbs
  function make29277(env) {
    return H.capture(function clampAbs(arg1, arg2) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = arg2;
      if (!(r1 > r0)) {
        r2 = -r0;
        if (!(!(r1 < r2))) {
          r1 = -r0;
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F29278
  function make29278(env) {
    return H.capture(function fn29278(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg1];
      const value3 = value[arg2];
      return value2 - value3;
    }, env);
  }

  // F29279 · effortEnergy
  function make29279(env) {
    return H.capture(function effortEnergy(arg1) {
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      const value4 = value2 - value3;
      const value5 = 1 - value3;
      const value6 = value4 / value5;
      return value(value6);
    }, env);
  }

  // F29280 · effortSpeed
  function make29280(env) {
    return H.capture(function effortSpeed(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = env[0];
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value2 = env[1];
      const value3 = value2(arg1);
      const value4 = 3 * value3;
      const get_35 = 0.35;
      const value5 = value4 - 1;
      const value6 = Reflect.apply(get_max, global_Math2, [get_35, value5]);
      return Reflect.apply(get_min, global_Math, [value, value6]);
    }, env);
  }

  // F29281 · effortStarCount
  function make29281(env) {
    return H.capture(function effortStarCount(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      const value4 = value2 * value3;
      return Reflect.apply(get_round, global_Math, [value4]);
    }, env);
  }

  // F29282 · effortStarLayerOpacity
  function make29282(env) {
    return H.capture(function effortStarLayerOpacity(arg1) {
      const value = env[0];
      const value2 = value(arg1);
      const get_4 = 0.4;
      const value3 = get_4 * value2;
      const get_6 = 0.6;
      return get_6 + value3;
    }, env);
  }

  // F29283 · effortStarCycleRate
  function make29283(env) {
    return H.capture(function effortStarCycleRate(arg1) {
      const value = env[0];
      const value2 = 1 - value;
      const value3 = 2 * value;
      const value4 = env[1];
      const value5 = value4(arg1, 29);
      const value6 = value3 * value5;
      const value7 = env[2];
      const value8 = env[3];
      const value9 = value7 * value8;
      const value10 = value2 + value6;
      const value11 = value9 * value10;
      return 1 / value11;
    }, env);
  }

  // F29284 · effortStarCycleMs
  function make29284(env) {
    return H.capture(function effortStarCycleMs(arg1, arg2) {
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      const value4 = value3(arg2);
      const value5 = value2 * value4;
      return 1 / value5;
    }, env);
  }

  // F29285 · effortIndexFromPct
  function make29285(env) {
    return H.capture(function effortIndexFromPct(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r10 = arg2;
      r0 = 1;
      if (!(r10 <= r0)) {
        r9 = env;
        r11 = arg1;
        r3 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.max;
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r1 = r10 - r0;
        r8 = H.globalValue("Math");
        r3 = r8.round;
        r9 = r9[0];
        r2 = void 0;
        r9 = Reflect.apply(r9, r2, [r11]);
        r0 = r10 - r0;
        r0 = r9 * r0;
        r3 = Reflect.apply(r3, r8, [r0]);
        r3 = Reflect.apply(r6, r7, [r1, r3]);
        r1 = 0;
        r3 = Reflect.apply(r4, r5, [r1, r3]);
        return r3;
      }
      r1 = 0;
      return r1;
    }, env);
  }

  // F29286 · effortIndexFromFling
  function make29286(env) {
    return H.capture(function effortIndexFromFling(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg2;
            r0 = 1;
            if (r4 <= r0) { block = 116; continue; }
            r2 = env;
            r7 = arg1;
            r5 = arg4;
            r3 = r2[0];
            r8 = r5 - r3;
            r0 = 0;
            if (!(r8 > r0)) { block = 57; continue; }
            r5 = arg3;
            r3 = globalThis;
            r6 = H.globalValue("Number");
            r3 = r6.isFinite;
            r3 = Reflect.apply(r3, r6, [r5]);
            if (r3) { block = 70; continue; }
          case 57:
            r3 = r2[1];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r7]);
            block = 102; continue;
          case 70:
            r6 = r2[1];
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            r8 = r5 / r8;
            r5 = r2[2];
            r5 = r8 * r5;
            r5 = r7 + r5;
            r3 = Reflect.apply(r6, r1, [r5]);
          case 102:
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r3, r4]);
            return r2;
          case 116:
            r0 = 0;
            return r0;
        }
      }
    }, env);
  }

  // F29287 · effortSafeIndex
  function make29287(env) {
    return H.capture(function effortSafeIndex(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      r0 = 0;
      if (!(r4 > r0)) {
        return r0;
      }
      r5 = arg1;
      if (!(r5 > r0)) {
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Math");
      r2 = r3.min;
      r0 = 1;
      r0 = r4 - r0;
      r4 = H.globalValue("Math");
      r1 = r4.round;
      r1 = Reflect.apply(r1, r4, [r5]);
      r1 = Reflect.apply(r2, r3, [r0, r1]);
      return r1;
    }, env);
  }

  // F29288 · effortPctFromIndex
  function make29288(env) {
    return H.capture(function effortPctFromIndex(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg2;
      r2 = 0;
      if (!(r4 <= r2)) {
        r1 = 1;
        if (!(r4 === r1)) {
          r8 = arg1;
          r3 = globalThis;
          r6 = H.globalValue("Math");
          r5 = r6.max;
          r7 = H.globalValue("Math");
          r3 = r7.min;
          r0 = r4 - r1;
          r3 = Reflect.apply(r3, r7, [r0, r8]);
          r3 = Reflect.apply(r5, r6, [r2, r3]);
          r0 = r4 - r1;
          r0 = r3 / r0;
          return r0;
        }
        return r1;
      }
      return r2;
    }, env);
  }

  // F29289 · effortPctAt
  function make29289(env) {
    return H.capture(function effortPctAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[0];
      r0 = 2;
      r0 = r5 * r0;
      r4 = arg2;
      r0 = r4 - r0;
      r1 = 0;
      if (!(r1 < r0)) {
        return r1;
      }
      r4 = arg1;
      r3 = r3[1];
      r4 = r4 - r5;
      r0 = r4 / r0;
      r2 = void 0;
      r3 = Reflect.apply(r3, r2, [r0]);
      return r3;
    }, env);
  }

  // F29290 · effortOffset
  function make29290(env) {
    return H.capture(function effortOffset(arg1, arg2) {
      const value = env[0];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value2 = env[1];
      const value3 = arg1 - value2;
      const value4 = Reflect.apply(get_max, global_Math, [0, value3]);
      const value5 = env[2];
      const value6 = value5(arg2);
      const value7 = value4 * value6;
      return value + value7;
    }, env);
  }

  // F29291 · effortFillMix
  function make29291(env) {
    return H.capture(function effortFillMix(arg1) {
      const value = env[0];
      const value2 = value(arg1);
      const value3 = {violet: null, deep: null};
      const value4 = env[1];
      const value5 = value2 - value4;
      const value6 = value5 / value4;
      const value7 = value(value6);
      value3.violet = value7;
      const value8 = env[2];
      const value9 = value2 - value8;
      const value10 = 1 - value8;
      const value11 = value9 / value10;
      const value12 = value(value11);
      value3.deep = value12;
      return value3;
    }, env);
  }

  // F35208
  function make35208(env) {
    return H.capture(function fn35208(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r9 = arg1;
      r8 = arg2;
      r7 = env;
      r0 = r7[0];
      r3 = 1;
      r7 = r9 + r3;
      r2 = 1000;
      r6 = 8;
      r5 = 4294967296.0;
      r4 = 2654435761.0;
      r1 = r7 * r0;
      r1 = r1 * r4;
      r1 = r1 % r5;
      r1 = r1 >>> r6;
      r1 = r1 % r2;
      r1 = r1 / r2;
      r7 = r8 + r3;
      r0 = r7 * r0;
      r0 = r0 * r4;
      r0 = r0 % r5;
      r0 = r0 >>> r6;
      r0 = r0 % r2;
      r0 = r0 / r2;
      if (!(r1 === r0)) {
        r7 = r1 - r0;
      } else {
        r7 = r9 - r8;
      }
      return r7;
    }, env);
  }

  return make2835(void 0);
};
