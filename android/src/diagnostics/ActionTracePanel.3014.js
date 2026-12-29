// Metro 3014 · ActionTracePanel
module.exports = function(H) {
  // F3015
  function make3015(env) {
    return H.capture(function module3014(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make19189(scope);
      scope[9] = make19190(scope);
      scope[10] = make19191(scope);
      scope[11] = make19192(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make19188(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      scope[7] = 6;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {line: null, logLine: null, hint: null, chips: null, chip: null, chipText: null, preview: null};
      const value14 = {fontSize: 10, fontVariant: null};
      const value15 = ["tabular-nums"];
      value14.fontVariant = value15;
      value13.line = value14;
      const value16 = {fontSize: 9, fontVariant: null};
      const value17 = ["tabular-nums"];
      value16.fontVariant = value17;
      value13.logLine = value16;
      const value18 = {fontSize: 9};
      value13.hint = value18;
      const value19 = {flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2};
      value13.chips = value19;
      const value20 = {paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, borderWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value20.borderWidth = get_hairlineWidth;
      value13.chip = value20;
      const value21 = {fontSize: 10};
      value13.chipText = value21;
      const value22 = {marginTop: 2, gap: 1};
      value13.preview = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[12] = value23;
      return void 0;
    }, env);
  }

  // F19188 · ActionTracePanel
  function make19188(env) {
    return H.capture(function ActionTracePanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r28 = H.scope(env);
            r5 = arg1;
            r20 = r6[0];
            r10 = r6[1];
            r7 = r10[7];
            r2 = void 0;
            r7 = Reflect.apply(r20, r2, [r7]);
            r7 = r7.c;
            r1 = 90;
            r7 = Reflect.apply(r7, r2, [r1]);
            r17 = r5.colors;
            r28[0] = r17;
            r23 = r5.onStart;
            r28[1] = r23;
            r5 = r10[8];
            r5 = Reflect.apply(r20, r2, [r5]);
            r5 = r5.useT;
            r16 = Reflect.apply(r5, r2, []);
            r28[2] = r16;
            r8 = r6[3];
            r9 = r8.useState;
            r5 = r6[10];
            r9 = Reflect.apply(r9, r2, [r5]);
            r11 = r9;
            r5 = H.begin(r11);
            r9 = r11;
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r12 = r5;
            r3 = r12 === r2;
            r21 = void 0;
            if (r3) { block = 128; continue; }
            r21 = r9;
          case 128:
            r9 = void 0;
            if (r3) { block = 158; continue; }
            step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
            r12 = r5;
            r4 = r12 === r2;
            r9 = void 0;
            r3 = r4;
            if (r4) { block = 158; continue; }
            r9 = r11;
            r3 = r4;
          case 158:
            r28[3] = r9;
            if (r3) { block = 168; continue; }
            H.close(r5, false);
          case 168:
            r5 = r8.useState;
            r3 = false;
            r9 = Reflect.apply(r5, r2, [r3]);
            r11 = r9;
            r5 = H.begin(r11);
            r9 = r11;
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r12 = r5;
            r3 = r12 === r2;
            r24 = void 0;
            if (r3) { block = 208; continue; }
            r24 = r9;
          case 208:
            r28[4] = r24;
            r9 = void 0;
            if (r3) { block = 242; continue; }
            step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
            r12 = r5;
            r4 = r12 === r2;
            r9 = void 0;
            r3 = r4;
            if (r4) { block = 242; continue; }
            r9 = r11;
            r3 = r4;
          case 242:
            r28[5] = r9;
            if (r3) { block = 252; continue; }
            H.close(r5, false);
          case 252:
            r9 = r8.useState;
            r5 = "idle";
            r9 = Reflect.apply(r9, r2, [r5]);
            r11 = r9;
            r5 = H.begin(r11);
            r9 = r11;
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r12 = r5;
            r3 = r12 === r2;
            r22 = void 0;
            if (r3) { block = 294; continue; }
            r22 = r9;
          case 294:
            r28[6] = r22;
            r9 = void 0;
            if (r3) { block = 328; continue; }
            step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
            r12 = r5;
            r4 = r12 === r2;
            r9 = void 0;
            r3 = r4;
            if (r4) { block = 328; continue; }
            r9 = r11;
            r3 = r4;
          case 328:
            r28[7] = r9;
            if (r3) { block = 338; continue; }
            H.close(r5, false);
          case 338:
            r9 = r8.useState;
            r5 = r10[9];
            r5 = Reflect.apply(r20, r2, [r5]);
            r5 = r5.actionTraceTargets;
            r5 = Reflect.apply(r9, r2, [r5]);
            r12 = r5;
            r9 = H.begin(r12);
            r5 = r12;
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r5 = r9;
            r3 = r5 === r2;
            r5 = void 0;
            if (r3) { block = 391; continue; }
            r5 = r11;
          case 391:
            r28[8] = r5;
            r11 = void 0;
            if (r3) { block = 425; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r4 = r13 === r2;
            r11 = void 0;
            r3 = r4;
            if (r4) { block = 425; continue; }
            r11 = r12;
            r3 = r4;
          case 425:
            r28[9] = r11;
            if (r3) { block = 435; continue; }
            H.close(r9, false);
          case 435:
            r11 = r7[0];
            r15 = globalThis;
            r12 = H.globalValue("Symbol");
            r9 = r12.for;
            r26 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r9, r12, [r26]);
            if (r11 === r9) { block = 475; continue; }
            r12 = r7[0];
            r11 = r7[1];
            block = 503; continue;
          case 475:
            r9 = make30347(r28);
            r13 = [];
            r1 = 0;
            r7[r1] = r9;
            r1 = 1;
            r7[r1] = r13;
            r11 = r13;
            r12 = r9;
          case 503:
            r9 = r8.useEffect;
            r9 = Reflect.apply(r9, r2, [r12, r11]);
            r9 = r7[2];
            if (!(r9 === r24)) { block = 532; continue; }
            r12 = r7[3];
            r11 = r7[4];
            block = 572; continue;
          case 532:
            r9 = make30348(r28);
            r13 = [];
            r13[0] = r24;
            r1 = 2;
            r7[r1] = r24;
            r1 = 3;
            r7[r1] = r9;
            r1 = 4;
            r7[r1] = r13;
            r11 = r13;
            r12 = r9;
          case 572:
            r9 = r8.useEffect;
            r9 = Reflect.apply(r9, r2, [r12, r11]);
            r9 = r7[5];
            if (!(r9 === r22)) { block = 601; continue; }
            r11 = r7[6];
            r9 = r7[7];
            block = 641; continue;
          case 601:
            r12 = make30349(r28);
            r13 = [];
            r13[0] = r22;
            r1 = 5;
            r7[r1] = r22;
            r1 = 6;
            r7[r1] = r12;
            r1 = 7;
            r7[r1] = r13;
            r9 = r13;
            r11 = r12;
          case 641:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r2, [r11, r9]);
            r9 = r7[8];
            r11 = H.globalValue("Symbol");
            r8 = r11.for;
            r8 = Reflect.apply(r8, r11, [r26]);
            if (r9 === r8) { block = 682; continue; }
            r14 = r7[8];
            block = 711; continue;
          case 682:
            r8 = r10[9];
            r8 = Reflect.apply(r20, r2, [r8]);
            r8 = r8.actionTraceActive;
            r8 = Reflect.apply(r8, r2, []);
            r1 = 8;
            r7[r1] = r8;
            r14 = r8;
          case 711:
            r28[10] = r14;
            r8 = r10[9];
            r8 = Reflect.apply(r20, r2, [r8]);
            r8 = r8.actionTraceStartedAt;
            r8 = Reflect.apply(r8, r2, []);
            r1 = 0;
            r4 = r8 > r1;
            r8 = r7[9];
            if (!(r8 === r17)) { block = 854; continue; }
            r8 = r7[10];
            if (!(r8 === r24)) { block = 854; continue; }
            r8 = r7[11];
            if (!(r8 === r23)) { block = 854; continue; }
            r8 = r7[12];
            if (!(r8 === r22)) { block = 854; continue; }
            r8 = r7[13];
            if (!(r8 === r5)) { block = 854; continue; }
            r9 = r7[14];
            r8 = r21.count;
            if (!(r9 === r8)) { block = 854; continue; }
            r9 = r7[15];
            r8 = r21.dropped;
            if (!(r9 === r8)) { block = 854; continue; }
            r9 = r7[16];
            r8 = r21.liveMs;
            if (!(r9 === r8)) { block = 854; continue; }
            r8 = r7[17];
            if (!(r8 === r16)) { block = 854; continue; }
            r13 = r7[18];
            r12 = r7[19];
            r11 = r7[20];
            r9 = r7[21];
            r8 = r7[22];
            block = 2840; continue;
          case 854:
            r18 = r21.count;
            if (r18 > r1) { block = 869; continue; }
            r30 = [];
            block = 893; continue;
          case 869:
            r18 = r10[9];
            r18 = Reflect.apply(r20, r2, [r18]);
            r18 = r18.actionTraceTail;
            r3 = r6[7];
            r30 = Reflect.apply(r18, r2, [r3]);
          case 893:
            r19 = r7[23];
            r25 = H.globalValue("Symbol");
            r18 = r25.for;
            r18 = Reflect.apply(r18, r25, [r26]);
            if (r19 === r18) { block = 923; continue; }
            r33 = r7[23];
            block = 968; continue;
          case 923:
            r18 = H.scope(r28);
            r19 = r6[2];
            r25 = r19.default;
            r19 = make35846(r18);
            r19 = Reflect.apply(r25, r2, [r19]);
            r18[0] = r19;
            r18 = make35847(r18);
            r0 = 23;
            r7[r0] = r18;
            r33 = r18;
          case 968:
            r32 = r6[8];
            r18 = r7[24];
            if (!(r18 === r22)) { block = 994; continue; }
            r18 = r7[25];
            if (!(r18 === r16)) { block = 994; continue; }
            r18 = r7[26];
            block = 1053; continue;
          case 994:
            r19 = H.scope(r28);
            r25 = r6[2];
            r26 = r25.default;
            r25 = make35848(r19);
            r25 = Reflect.apply(r26, r2, [r25]);
            r19[0] = r25;
            r19 = make35849(r19);
            r0 = 24;
            r7[r0] = r22;
            r0 = 25;
            r7[r0] = r16;
            r0 = 26;
            r7[r0] = r19;
            r18 = r19;
          case 1053:
            r19 = r7[27];
            if (!(r19 === r22)) { block = 1075; continue; }
            r19 = r7[28];
            if (!(r19 === r16)) { block = 1075; continue; }
            r25 = r7[29];
            block = 1165; continue;
          case 1075:
            r19 = "sending";
            if (r22 === r19) { block = 1132; continue; }
            r19 = "sent";
            if (r22 === r19) { block = 1121; continue; }
            r19 = "failed";
            if (r22 === r19) { block = 1110; continue; }
            r19 = "settings.debug.report";
            r19 = Reflect.apply(r16, r2, [r19]);
            block = 1119; continue;
          case 1110:
            r26 = "settings.debug.reportFailed";
            r19 = Reflect.apply(r16, r2, [r26]);
          case 1119:
            block = 1130; continue;
          case 1121:
            r26 = "settings.debug.reported";
            r19 = Reflect.apply(r16, r2, [r26]);
          case 1130:
            block = 1141; continue;
          case 1132:
            r26 = "settings.debug.reporting";
            r19 = Reflect.apply(r16, r2, [r26]);
          case 1141:
            r0 = 27;
            r7[r0] = r22;
            r0 = 28;
            r7[r0] = r16;
            r0 = 29;
            r7[r0] = r19;
            r25 = r19;
          case 1165:
            r26 = r7[30];
            r19 = r17.textSecondary;
            if (!(r26 === r19)) { block = 1184; continue; }
            r29 = r7[31];
            block = 1243; continue;
          case 1184:
            r19 = r6[12];
            r26 = r19.line;
            r19 = [];
            r19[0] = r26;
            r26 = {color: null};
            r27 = r17.textSecondary;
            r26.color = r27;
            r19[1] = r26;
            r26 = r17.textSecondary;
            r0 = 30;
            r7[r0] = r26;
            r0 = 31;
            r7[r0] = r19;
            r29 = r19;
          case 1243:
            r19 = r7[32];
            if (!(r19 === r16)) { block = 1257; continue; }
            r27 = r7[33];
            block = 1283; continue;
          case 1257:
            r19 = "settings.debug.scope";
            r19 = Reflect.apply(r16, r2, [r19]);
            r0 = 32;
            r7[r0] = r16;
            r0 = 33;
            r7[r0] = r19;
            r27 = r19;
          case 1283:
            r19 = r7[34];
            if (!(r19 === r29)) { block = 1305; continue; }
            r19 = r7[35];
            if (!(r19 === r27)) { block = 1305; continue; }
            r19 = r7[36];
            block = 1367; continue;
          case 1305:
            r26 = r6[6];
            r34 = r26.jsx;
            r26 = r6[5];
            r31 = r26.default;
            r26 = {style: null, children: null};
            r26.style = r29;
            r26.children = r27;
            r26 = Reflect.apply(r34, r2, [r31, r26]);
            r0 = 34;
            r7[r0] = r29;
            r0 = 35;
            r7[r0] = r27;
            r0 = 36;
            r7[r0] = r26;
            r19 = r26;
          case 1367:
            r26 = r7[37];
            if (!(r26 === r17)) { block = 1397; continue; }
            r26 = r7[38];
            if (!(r26 === r5)) { block = 1397; continue; }
            r26 = r7[39];
            if (!(r26 === r16)) { block = 1397; continue; }
            r26 = r7[40];
            block = 1458; continue;
          case 1397:
            r10 = r10[9];
            r10 = Reflect.apply(r20, r2, [r10]);
            r27 = r10.ACTION_TRACE_TARGETS;
            r20 = r27.map;
            r10 = make30350(r28);
            r10 = Reflect.apply(r20, r27, [r10]);
            r0 = 37;
            r7[r0] = r17;
            r0 = 38;
            r7[r0] = r5;
            r0 = 39;
            r7[r0] = r16;
            r0 = 40;
            r7[r0] = r10;
            r26 = r10;
          case 1458:
            r10 = r7[41];
            if (!(r10 === r26)) { block = 1472; continue; }
            r20 = r7[42];
            block = 1537; continue;
          case 1472:
            r10 = r6[6];
            r29 = r10.jsx;
            r10 = r6[4];
            r27 = r10.View;
            r10 = {style: null, children: null};
            r31 = r6[12];
            r31 = r31.chips;
            r10.style = r31;
            r10.children = r26;
            r10 = Reflect.apply(r29, r2, [r27, r10]);
            r0 = 41;
            r7[r0] = r26;
            r0 = 42;
            r7[r0] = r10;
            r20 = r10;
          case 1537:
            if (r14) { block = 1547; continue; }
            r26 = r17.textSecondary;
            block = 1553; continue;
          case 1547:
            r26 = r17.danger;
          case 1553:
            r10 = r7[43];
            if (!(r10 === r26)) { block = 1567; continue; }
            r27 = r7[44];
            block = 1616; continue;
          case 1567:
            r10 = r6[12];
            r29 = r10.line;
            r10 = [];
            r10[0] = r29;
            r29 = {color: null};
            r29.color = r26;
            r10[1] = r29;
            r0 = 43;
            r7[r0] = r26;
            r0 = 44;
            r7[r0] = r10;
            r27 = r10;
          case 1616:
            r26 = r7[45];
            r10 = r21.count;
            if (!(r26 === r10)) { block = 1674; continue; }
            r26 = r7[46];
            r10 = r21.dropped;
            if (!(r26 === r10)) { block = 1674; continue; }
            r26 = r7[47];
            r10 = r21.liveMs;
            if (!(r26 === r10)) { block = 1674; continue; }
            r10 = r7[48];
            if (!(r10 === r16)) { block = 1674; continue; }
            r26 = r7[49];
            block = 1848; continue;
          case 1674:
            if (r14) { block = 1728; continue; }
            if (r4) { block = 1691; continue; }
            r10 = "settings.debug.idle";
            r10 = Reflect.apply(r16, r2, [r10]);
            block = 1726; continue;
          case 1691:
            r31 = {count: null, dropped: null};
            r29 = r21.count;
            r31.count = r29;
            r29 = r21.dropped;
            r31.dropped = r29;
            r29 = "settings.debug.stopped";
            r10 = Reflect.apply(r16, r2, [r29, r31]);
          case 1726:
            block = 1793; continue;
          case 1728:
            r29 = {count: null, seconds: null};
            r31 = r21.count;
            r29.count = r31;
            r31 = H.globalValue("Math");
            r15 = r31.round;
            r34 = r21.liveMs;
            r0 = 100;
            r0 = r34 / r0;
            r15 = Reflect.apply(r15, r31, [r0]);
            r0 = 10;
            r0 = r15 / r0;
            r29.seconds = r0;
            r15 = "settings.debug.recording";
            r10 = Reflect.apply(r16, r2, [r15, r29]);
          case 1793:
            r15 = r21.count;
            r0 = 45;
            r7[r0] = r15;
            r15 = r21.dropped;
            r0 = 46;
            r7[r0] = r15;
            r15 = r21.liveMs;
            r0 = 47;
            r7[r0] = r15;
            r0 = 48;
            r7[r0] = r16;
            r0 = 49;
            r7[r0] = r10;
            r26 = r10;
          case 1848:
            r10 = r7[50];
            if (!(r10 === r27)) { block = 1870; continue; }
            r10 = r7[51];
            if (!(r10 === r26)) { block = 1870; continue; }
            r10 = r7[52];
            block = 1932; continue;
          case 1870:
            r15 = r6[6];
            r31 = r15.jsx;
            r15 = r6[5];
            r29 = r15.default;
            r15 = {style: null, children: null};
            r15.style = r27;
            r15.children = r26;
            r15 = Reflect.apply(r31, r2, [r29, r15]);
            r0 = 50;
            r7[r0] = r27;
            r0 = 51;
            r7[r0] = r26;
            r0 = 52;
            r7[r0] = r15;
            r10 = r15;
          case 1932:
            r15 = r7[53];
            if (!(r15 === r17)) { block = 1973; continue; }
            r15 = r7[54];
            if (!(r15 === r23)) { block = 1973; continue; }
            r15 = r7[55];
            if (!(r15 === r5)) { block = 1973; continue; }
            r15 = r7[56];
            if (!(r15 === r16)) { block = 1973; continue; }
            r29 = r7[57];
            block = 2116; continue;
          case 1973:
            r15 = r6[6];
            r31 = r15.jsx;
            r27 = r6[11];
            if (r14) { block = 2041; continue; }
            r15 = {colors: null, label: null, primary: true, disabled: null, onPress: null};
            r15.colors = r17;
            r26 = "settings.debug.start";
            r26 = Reflect.apply(r16, r2, [r26]);
            r15.label = r26;
            r26 = r5.length;
            r3 = !r26;
            r15.disabled = r3;
            r26 = make30351(r28);
            r15.onPress = r26;
            r15 = Reflect.apply(r31, r2, [r27, r15]);
            block = 2078; continue;
          case 2041:
            r26 = {colors: null, label: null, onPress: null};
            r26.colors = r17;
            r34 = "settings.debug.stop";
            r34 = Reflect.apply(r16, r2, [r34]);
            r26.label = r34;
            r26.onPress = r32;
            r15 = Reflect.apply(r31, r2, [r27, r26]);
          case 2078:
            r0 = 53;
            r7[r0] = r17;
            r0 = 54;
            r7[r0] = r23;
            r0 = 55;
            r7[r0] = r5;
            r0 = 56;
            r7[r0] = r16;
            r0 = 57;
            r7[r0] = r15;
            r29 = r15;
          case 2116:
            r15 = r7[58];
            if (!(r15 === r17)) { block = 2146; continue; }
            r15 = r7[59];
            if (!(r15 === r24)) { block = 2146; continue; }
            r15 = r7[60];
            if (!(r15 === r16)) { block = 2146; continue; }
            r27 = r7[61];
            block = 2239; continue;
          case 2146:
            r15 = null;
            if (!r4) { block = 2208; continue; }
            r26 = r6[6];
            r32 = r26.jsx;
            r31 = r6[11];
            r26 = {colors: null, label: null, onPress: null};
            r26.colors = r17;
            r34 = "settings.debug.copy";
            if (!r24) { block = 2189; continue; }
            r34 = "settings.debug.copied";
          case 2189:
            r34 = Reflect.apply(r16, r2, [r34]);
            r26.label = r34;
            r26.onPress = r33;
            r15 = Reflect.apply(r32, r2, [r31, r26]);
          case 2208:
            r0 = 58;
            r7[r0] = r17;
            r0 = 59;
            r7[r0] = r24;
            r0 = 60;
            r7[r0] = r16;
            r0 = 61;
            r7[r0] = r15;
            r27 = r15;
          case 2239:
            r15 = r7[62];
            if (!(r15 === r17)) { block = 2277; continue; }
            r15 = r7[63];
            if (!(r15 === r22)) { block = 2277; continue; }
            r15 = r7[64];
            if (!(r15 === r25)) { block = 2277; continue; }
            r15 = r7[65];
            if (!(r15 === r18)) { block = 2277; continue; }
            r26 = r7[66];
            block = 2378; continue;
          case 2277:
            r15 = null;
            if (!r4) { block = 2340; continue; }
            r15 = null;
            if (r14) { block = 2340; continue; }
            r31 = r6[6];
            r33 = r31.jsx;
            r32 = r6[11];
            r31 = {colors: null, label: null, primary: null, onPress: null};
            r31.colors = r17;
            r31.label = r25;
            r34 = "sent";
            r3 = r22 === r34;
            r31.primary = r3;
            r31.onPress = r18;
            r15 = Reflect.apply(r33, r2, [r32, r31]);
          case 2340:
            r0 = 62;
            r7[r0] = r17;
            r0 = 63;
            r7[r0] = r22;
            r0 = 64;
            r7[r0] = r25;
            r0 = 65;
            r7[r0] = r18;
            r0 = 66;
            r7[r0] = r15;
            r26 = r15;
          case 2378:
            r15 = r7[67];
            if (!(r15 === r17)) { block = 2400; continue; }
            r15 = r7[68];
            if (!(r15 === r16)) { block = 2400; continue; }
            r25 = r7[69];
            block = 2489; continue;
          case 2400:
            r15 = null;
            if (!r4) { block = 2465; continue; }
            r15 = null;
            if (r14) { block = 2465; continue; }
            r18 = r6[6];
            r32 = r18.jsx;
            r31 = r6[11];
            r18 = {colors: null, label: null, onPress: null};
            r18.colors = r17;
            r33 = "settings.debug.clear";
            r33 = Reflect.apply(r16, r2, [r33]);
            r18.label = r33;
            r33 = make30352(r28);
            r18.onPress = r33;
            r15 = Reflect.apply(r32, r2, [r31, r18]);
          case 2465:
            r0 = 67;
            r7[r0] = r17;
            r0 = 68;
            r7[r0] = r16;
            r0 = 69;
            r7[r0] = r15;
            r25 = r15;
          case 2489:
            r15 = r7[70];
            if (!(r15 === r29)) { block = 2527; continue; }
            r15 = r7[71];
            if (!(r15 === r27)) { block = 2527; continue; }
            r15 = r7[72];
            if (!(r15 === r26)) { block = 2527; continue; }
            r15 = r7[73];
            if (!(r15 === r25)) { block = 2527; continue; }
            r15 = r7[74];
            block = 2633; continue;
          case 2527:
            r18 = r6[6];
            r32 = r18.jsxs;
            r18 = r6[4];
            r31 = r18.View;
            r18 = {style: null, children: null};
            r33 = r6[12];
            r33 = r33.chips;
            r18.style = r33;
            r33 = [];
            r33[0] = r29;
            r33[1] = r27;
            r33[2] = r26;
            r33[3] = r25;
            r18.children = r33;
            r18 = Reflect.apply(r32, r2, [r31, r18]);
            r0 = 70;
            r7[r0] = r29;
            r0 = 71;
            r7[r0] = r27;
            r0 = 72;
            r7[r0] = r26;
            r0 = 73;
            r7[r0] = r25;
            r0 = 74;
            r7[r0] = r18;
            r15 = r18;
          case 2633:
            r18 = r30.length;
            r3 = r18 > r1;
            r18 = null;
            if (!r3) { block = 2710; continue; }
            r25 = r6[6];
            r27 = r25.jsx;
            r25 = r6[4];
            r26 = r25.View;
            r25 = {style: null, children: null};
            r29 = r6[12];
            r29 = r29.preview;
            r25.style = r29;
            r29 = r30.map;
            r28 = make30353(r28);
            r28 = Reflect.apply(r29, r30, [r28]);
            r25.children = r28;
            r18 = Reflect.apply(r27, r2, [r26, r25]);
          case 2710:
            r1 = 9;
            r7[r1] = r17;
            r1 = 10;
            r7[r1] = r24;
            r1 = 11;
            r7[r1] = r23;
            r1 = 12;
            r7[r1] = r22;
            r1 = 13;
            r7[r1] = r5;
            r22 = r21.count;
            r1 = 14;
            r7[r1] = r22;
            r22 = r21.dropped;
            r1 = 15;
            r7[r1] = r22;
            r21 = r21.liveMs;
            r1 = 16;
            r7[r1] = r21;
            r1 = 17;
            r7[r1] = r16;
            r1 = 18;
            r7[r1] = r10;
            r1 = 19;
            r7[r1] = r15;
            r1 = 20;
            r7[r1] = r18;
            r1 = 21;
            r7[r1] = r19;
            r1 = 22;
            r7[r1] = r20;
            r11 = r18;
            r8 = r20;
            r9 = r19;
            r12 = r15;
            r13 = r10;
          case 2840:
            r15 = r7[75];
            r10 = r17.textSecondary;
            if (!(r15 === r10)) { block = 2859; continue; }
            r15 = r7[76];
            block = 2917; continue;
          case 2859:
            r10 = r6[12];
            r18 = r10.hint;
            r10 = [];
            r10[0] = r18;
            r18 = {color: null};
            r19 = r17.textSecondary;
            r18.color = r19;
            r10[1] = r18;
            r17 = r17.textSecondary;
            r1 = 75;
            r7[r1] = r17;
            r1 = 76;
            r7[r1] = r10;
            r15 = r10;
          case 2917:
            r10 = "settings.debug.activeHint";
            if (r14) { block = 2943; continue; }
            r14 = r5.length;
            r5 = "settings.debug.selectHint";
            if (!r14) { block = 2940; continue; }
            r5 = "settings.debug.hint";
          case 2940:
            r10 = r5;
          case 2943:
            r5 = r7[77];
            if (!(r5 === r16)) { block = 2965; continue; }
            r5 = r7[78];
            if (!(r5 === r10)) { block = 2965; continue; }
            r14 = r7[79];
            block = 2994; continue;
          case 2965:
            r5 = Reflect.apply(r16, r2, [r10]);
            r1 = 77;
            r7[r1] = r16;
            r1 = 78;
            r7[r1] = r10;
            r1 = 79;
            r7[r1] = r5;
            r14 = r5;
          case 2994:
            r5 = r7[80];
            if (!(r5 === r15)) { block = 3016; continue; }
            r5 = r7[81];
            if (!(r5 === r14)) { block = 3016; continue; }
            r10 = r7[82];
            block = 3078; continue;
          case 3016:
            r5 = r6[6];
            r17 = r5.jsx;
            r5 = r6[5];
            r16 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r15;
            r5.children = r14;
            r5 = Reflect.apply(r17, r2, [r16, r5]);
            r1 = 80;
            r7[r1] = r15;
            r1 = 81;
            r7[r1] = r14;
            r1 = 82;
            r7[r1] = r5;
            r10 = r5;
          case 3078:
            r5 = r7[83];
            if (!(r5 === r13)) { block = 3132; continue; }
            r5 = r7[84];
            if (!(r5 === r12)) { block = 3132; continue; }
            r5 = r7[85];
            if (!(r5 === r11)) { block = 3132; continue; }
            r5 = r7[86];
            if (!(r5 === r10)) { block = 3132; continue; }
            r5 = r7[87];
            if (!(r5 === r9)) { block = 3132; continue; }
            r5 = r7[88];
            if (!(r5 === r8)) { block = 3132; continue; }
            r5 = r7[89];
            block = 3242; continue;
          case 3132:
            r6 = r6[6];
            r15 = r6.jsxs;
            r14 = r6.Fragment;
            r6 = {children: null};
            r16 = [];
            r16[0] = r9;
            r16[1] = r8;
            r16[2] = r13;
            r16[3] = r12;
            r16[4] = r11;
            r16[5] = r10;
            r6.children = r16;
            r6 = Reflect.apply(r15, r2, [r14, r6]);
            r1 = 83;
            r7[r1] = r13;
            r1 = 84;
            r7[r1] = r12;
            r1 = 85;
            r7[r1] = r11;
            r1 = 86;
            r7[r1] = r10;
            r1 = 87;
            r7[r1] = r9;
            r1 = 88;
            r7[r1] = r8;
            r1 = 89;
            r7[r1] = r6;
            r5 = r6;
          case 3242:
            return r5;
        }
      }
    }, env);
  }

  // F19189 · _temp2
  function make19189(env) {
    return H.capture(function _temp2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F19190 · _temp3
  function make19190(env) {
    return H.capture(function _temp3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30354(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F19191 · _temp
  function make19191(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_actionTraceStats = value4.actionTraceStats;
      return get_actionTraceStats();
    }, env);
  }

  // F19192 · Action
  function make19192(env) {
    return H.capture(function Action(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r5 = r4[0];
            r3 = r4[1];
            r3 = r3[7];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 21;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r7.colors;
            r11 = r7.label;
            r10 = r7.onPress;
            r8 = r7.primary;
            r6 = r7.disabled;
            r7 = r7.selected;
            r9 = false;
            if (r8 === r1) { block = 77; continue; }
            r9 = r8;
          case 77:
            r12 = false;
            if (r6 === r1) { block = 86; continue; }
            r12 = r6;
          case 86:
            r2 = r7 === r1;
            r8 = "checkbox";
            if (!r2) { block = 101; continue; }
            r8 = "button";
          case 101:
            r6 = r5[0];
            if (!(r6 === r7)) { block = 115; continue; }
            r13 = r5[1];
            block = 148; continue;
          case 115:
            if (r2) { block = 130; continue; }
            r6 = {checked: null};
            r6.checked = r7;
            block = 132; continue;
          case 130:
            r6 = {};
          case 132:
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r13 = r6;
          case 148:
            r6 = r5[2];
            if (!(r6 === r12)) { block = 170; continue; }
            r6 = r5[3];
            if (!(r6 === r13)) { block = 170; continue; }
            r7 = r5[4];
            block = 214; continue;
          case 170:
            r6 = {disabled: null};
            r6.disabled = r12;
            r18 = r6;
            r17 = r13;
            r14 = H.spread(r18, r17);
            r0 = 2;
            r5[r0] = r12;
            r0 = 3;
            r5[r0] = r13;
            r0 = 4;
            r5[r0] = r6;
            r7 = r6;
          case 214:
            if (r9) { block = 224; continue; }
            r14 = r3.border;
            block = 229; continue;
          case 224:
            r14 = r3.primary;
          case 229:
            r13 = r5[5];
            r6 = r3.cardBg;
            if (!(r13 === r6)) { block = 256; continue; }
            r6 = r5[6];
            if (!(r6 === r14)) { block = 256; continue; }
            r6 = r5[7];
            block = 326; continue;
          case 256:
            r13 = r4[12];
            r15 = r13.chip;
            r13 = [];
            r13[0] = r15;
            r15 = {borderColor: null, backgroundColor: null};
            r15.borderColor = r14;
            r16 = r3.cardBg;
            r15.backgroundColor = r16;
            r13[1] = r15;
            r15 = r3.cardBg;
            r0 = 5;
            r5[r0] = r15;
            r0 = 6;
            r5[r0] = r14;
            r0 = 7;
            r5[r0] = r13;
            r6 = r13;
          case 326:
            if (r9) { block = 336; continue; }
            r9 = r3.textSecondary;
            block = 341; continue;
          case 336:
            r9 = r3.primary;
          case 341:
            r3 = r5[8];
            if (!(r3 === r9)) { block = 355; continue; }
            r13 = r5[9];
            block = 404; continue;
          case 355:
            r3 = r4[12];
            r14 = r3.chipText;
            r3 = [];
            r3[0] = r14;
            r14 = {color: null};
            r14.color = r9;
            r3[1] = r14;
            r0 = 8;
            r5[r0] = r9;
            r0 = 9;
            r5[r0] = r3;
            r13 = r3;
          case 404:
            r3 = r5[10];
            if (!(r3 === r11)) { block = 426; continue; }
            r3 = r5[11];
            if (!(r3 === r13)) { block = 426; continue; }
            r9 = r5[12];
            block = 488; continue;
          case 426:
            r3 = r4[6];
            r15 = r3.jsx;
            r3 = r4[5];
            r14 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r13;
            r3.children = r11;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 10;
            r5[r0] = r11;
            r0 = 11;
            r5[r0] = r13;
            r0 = 12;
            r5[r0] = r3;
            r9 = r3;
          case 488:
            r3 = r5[13];
            if (!(r3 === r12)) { block = 550; continue; }
            r3 = r5[14];
            if (!(r3 === r11)) { block = 550; continue; }
            r3 = r5[15];
            if (!(r3 === r10)) { block = 550; continue; }
            r3 = r5[16];
            if (!(r3 === r9)) { block = 550; continue; }
            r3 = r5[17];
            if (!(r3 === r8)) { block = 550; continue; }
            r3 = r5[18];
            if (!(r3 === r7)) { block = 550; continue; }
            r3 = r5[19];
            if (!(r3 === r6)) { block = 550; continue; }
            r3 = r5[20];
            block = 671; continue;
          case 550:
            r13 = r4[6];
            r14 = r13.jsx;
            r4 = r4[4];
            r13 = r4.Pressable;
            r4 = {onPress: null, disabled: null, hitSlop: 4, accessibilityRole: null, accessibilityState: null, accessibilityLabel: null, style: null, children: null};
            r4.onPress = r10;
            r4.disabled = r12;
            r4.accessibilityRole = r8;
            r4.accessibilityState = r7;
            r4.accessibilityLabel = r11;
            r4.style = r6;
            r4.children = r9;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            r0 = 13;
            r5[r0] = r12;
            r0 = 14;
            r5[r0] = r11;
            r0 = 15;
            r5[r0] = r10;
            r0 = 16;
            r5[r0] = r9;
            r0 = 17;
            r5[r0] = r8;
            r0 = 18;
            r5[r0] = r7;
            r0 = 19;
            r5[r0] = r6;
            r0 = 20;
            r5[r0] = r4;
            r3 = r4;
          case 671:
            return r3;
        }
      }
    }, env);
  }

  // F30347 · t1
  function make30347(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_subscribeActionTrace = value4.subscribeActionTrace;
      const value5 = make35841(env);
      return get_subscribeActionTrace(value5);
    }, env);
  }

  // F30348 · t3
  function make30348(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[4];
      r1 = void 0;
      if (!(r2)) {
        return r1;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r0 = 1500;
      r3 = make35842(r3);
      r3 = Reflect.apply(r4, r1, [r3, r0]);
      r2[0] = r3;
      r2 = make35843(r2);
      return r2;
    }, env);
  }

  // F30349 · t5
  function make30349(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[6];
            r2 = "sent";
            if (r4 === r2) { block = 23; continue; }
            r2 = "failed";
            if (!(r4 === r2)) { block = 64; continue; }
          case 23:
            r2 = H.scope(env);
            r4 = globalThis;
            r4 = H.globalValue("setTimeout");
            r0 = 2500;
            r1 = void 0;
            r3 = make35844(r3);
            r3 = Reflect.apply(r4, r1, [r3, r0]);
            r2[0] = r3;
            r2 = make35845(r2);
            return r2;
          case 64:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F30350
  function make30350(env) {
    return H.capture(function fn30350(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[11];
      const value3 = {colors: null, label: null, primary: null, selected: null, disabled: null, onPress: null};
      const value4 = env[0];
      value3.colors = value4;
      const value5 = env[2];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "settings.debug.", [arg1]);
      const value7 = value5(value6);
      value3.label = value7;
      const value8 = env[8];
      const get_includes = value8.includes;
      const value9 = Reflect.apply(get_includes, value8, [arg1]);
      value3.primary = value9;
      const get_includes2 = value8.includes;
      const value10 = Reflect.apply(get_includes2, value8, [arg1]);
      value3.selected = value10;
      const value11 = env[10];
      value3.disabled = value11;
      value3.onPress = make35850(scope);
      return get_jsx(value2, value3, arg1);
    }, env);
  }

  // F30351 · onPress
  function make30351(env) {
    return H.capture(function onPress() {
      const value = env[5];
      value(false);
      const value2 = env[7];
      value2("idle");
      const value3 = env[1];
      const value4 = env[8];
      value3(value4);
      return void 0;
    }, env);
  }

  // F30352 · onPress
  function make30352(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_clearActionTrace = value4.clearActionTrace;
      get_clearActionTrace();
      const value5 = env[7];
      value5("idle");
      return void 0;
    }, env);
  }

  // F30353
  function make30353(env) {
    return H.capture(function fn30353(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[5];
      const get_default = value2.default;
      const value3 = {style: null, numberOfLines: 1, children: null};
      const value4 = get_p[12];
      const get_logLine = value4.logLine;
      const value5 = [];
      value5[0] = get_logLine;
      const value6 = {color: null};
      const value7 = env[0];
      const get_textSecondary = value7.textSecondary;
      value6.color = get_textSecondary;
      value5[1] = value6;
      value3.style = value5;
      const value8 = get_p[0];
      const value9 = get_p[1];
      const value10 = value9[9];
      const value11 = value8(value10);
      const get_actionLineText = value11.actionLineText;
      const value12 = get_actionLineText(arg1);
      value3.children = value12;
      const get_at = arg1.at;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value13 = Reflect.apply(get_concat, "", [get_at, "-", arg2]);
      return get_jsx(get_default, value3, value13);
    }, env);
  }

  // F30354
  function make30354(env) {
    return H.capture(function fn30354() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make35851(scope));
    }, env);
  }

  // F35841
  function make35841(env) {
    return H.capture(function fn35841() {
      const value = env[3];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_actionTraceStats = value5.actionTraceStats;
      const value6 = get_actionTraceStats();
      return value(value6);
    }, env);
  }

  // F35842
  function make35842(env) {
    return H.capture(function fn35842() {
      const value = env[5];
      return value(false);
    }, env);
  }

  // F35843
  function make35843(env) {
    return H.capture(function fn35843() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F35844
  function make35844(env) {
    return H.capture(function fn35844() {
      const value = env[7];
      return value("idle");
    }, env);
  }

  // F35845
  function make35845(env) {
    return H.capture(function fn35845() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F35846
  function make35846(env) {
    return H.capture(function fn35846() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make38038(scope));
    }, env);
  }

  // F35847 · _t
  function make35847(env) {
    return H.capture(function _t() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35848
  function make35848(env) {
    return H.capture(function fn35848() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make38039(scope));
    }, env);
  }

  // F35849 · _t2
  function make35849(env) {
    return H.capture(function _t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35850 · onPress
  function make35850(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = make38040(env);
      return value(value2);
    }, env);
  }

  // F35851 · ?anon_0_
  function make35851(env) {
    return H.capture(function fn35851() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 260; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 223; continue; }
              handler = 212;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 212;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 212;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 212;
              r5 = 1;
              if (r3 === r5) { block = 203; continue; }
              if (r3 === r4) { block = 184; continue; }
              r7 = env.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.finishActionTrace;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 184:
              handler = 212;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 203:
              handler = 212;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 212:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 223:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 246; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 246:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 258:
              handler = -1;
              throw r0;
            case 260:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38038 · ?anon_0_
  function make38038(env) {
    return H.capture(function fn38038() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 344; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 307; continue; }
              handler = 296;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 190; continue; }
              r5 = 1;
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 162; continue; }
              r5 = r1[0];
              r7 = r5.p.p;
              r8 = r7[4];
              r10 = r8.Clipboard;
              r9 = r10.setString;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r8 = void 0;
              r7 = Reflect.apply(r11, r8, [r7]);
              r7 = r7.actionTraceText;
              r7 = Reflect.apply(r7, r8, []);
              r7 = Reflect.apply(r9, r10, [r7]);
              r5 = r5.p;
              r7 = r5[5];
              r5 = true;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 162:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 181:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 190:
              handler = 296;
              r5 = 1;
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 268; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.flushActionTrace;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 268:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 287:
              handler = 296;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 296:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 307:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 330; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 330:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 342:
              handler = -1;
              throw r0;
            case 344:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38039 · ?anon_0_
  function make38039(env) {
    return H.capture(function fn38039() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 404; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = "sending";
              r13 = void 0;
              r12 = "settings.debug.reportContent";
              r11 = env.p;
              r10 = r11.p;
              r9 = "failed";
              r8 = "sent";
              if (r6 === r7) { block = 370; continue; }
            case 69:
              handler = 342;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r15 === r6) { block = 191; continue; }
              if (r5 === r6) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 119; continue; }
              r6 = r1[0];
              r6 = r6.p;
              r6 = r6[7];
              r6 = Reflect.apply(r6, r13, [r8]);
              r1[2] = r15;
              block = 172; continue;
            case 119:
              handler = 342;
              r1[2] = r15;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 142:
              handler = 342;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 151:
              handler = 342;
              r6 = r1[0];
              r1[2] = r15;
              r6 = r6.p;
              r6 = r6[7];
              r6 = Reflect.apply(r6, r13, [r9]);
            case 172:
              handler = 342;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 191:
              handler = 342;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r1[0] = r11;
              r6 = r10[6];
              if (r6 === r14) { block = 295; continue; }
              r6 = r10[7];
              r6 = Reflect.apply(r6, r13, [r14]);
              r1[2] = r5;
              r6 = r11.p.p;
              r16 = r6[0];
              r6 = r6[1];
              r6 = r6[10];
              r6 = Reflect.apply(r16, r13, [r6]);
              r16 = r6.reportActionTrace;
              r6 = r10[2];
              r6 = Reflect.apply(r6, r13, [r12]);
              r16 = Reflect.apply(r16, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 295:
              handler = 342;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 314:
              handler = 342;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 333:
              handler = 342;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 342:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r15 === r16) { block = 361; continue; }
              r1[1] = r5;
              block = 69; continue;
            case 361:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 370:
              handler = -1;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 390; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 390:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 402:
              handler = -1;
              throw r0;
            case 404:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38040
  function make38040(env) {
    return H.capture(function fn38040(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      r1 = r4.includes;
      r3 = r2[0];
      r1 = Reflect.apply(r1, r4, [r3]);
      if (!(r1)) {
        r1 = [];
        r5 = 0;
        r7 = r1;
        r6 = r4;
        r0 = H.append(r7, r6, r5);
        H.own(r1, r0, r3, true);
      } else {
        r3 = r4.filter;
        r2 = make38809(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F38809
  function make38809(env) {
    return H.capture(function fn38809(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  return make3015(void 0);
};
