// Metro 1185 · UpdateModal
module.exports = function(H) {
  // F1186
  function make1186(env) {
    return H.capture(function module1185(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make8974(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make8975(scope);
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
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[0];
      const imported14 = metroRequire(value21);
      const get_default7 = imported14.default;
      const value22 = dependencies[9];
      const imported15 = metroRequire(value22);
      const value23 = Reflect.apply(get_default7, imported14, [imported15]);
      scope[9] = value23;
      const value24 = dependencies[10];
      const imported16 = metroRequire(value24);
      scope[10] = imported16;
      return void 0;
    }, env);
  }

  // F8974 · errorText
  function make8974(env) {
    return H.capture(function errorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 38; continue; }
            if (!(typeof r2 === "object")) { block = 38; continue; }
            r1 = "message";
            r0 = r1 in r2;
            if (!r0) { block = 38; continue; }
            r1 = r2.message;
            if (typeof r1 === "string") { block = 55; continue; }
          case 38:
            r1 = globalThis;
            r1 = H.globalValue("String");
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
            block = 60; continue;
          case 55:
            r1 = r2.message;
          case 60:
            return r1;
        }
      }
    }, env);
  }

  // F8975 · UpdateModal
  function make8975(env) {
    return H.capture(function UpdateModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = env;
            r25 = H.scope(env);
            r11 = arg1;
            r32 = r11.info;
            r25[0] = r32;
            r12 = r11.onClose;
            r25[1] = r12;
            r11 = r11.onBackgroundClose;
            r25[2] = r11;
            r3 = void 0;
            r25[3] = r3;
            r25[4] = r3;
            r25[5] = r3;
            r25[6] = r3;
            r25[7] = r3;
            r25[8] = r3;
            r25[9] = r3;
            r25[10] = r3;
            r25[11] = r3;
            r25[12] = r3;
            r25[13] = r3;
            r25[14] = r3;
            r25[15] = r3;
            r25[16] = r3;
            r25[17] = r3;
            r25[18] = r3;
            r25[19] = r3;
            r25[20] = r3;
            r25[21] = r3;
            r25[22] = r3;
            r25[23] = r3;
            r25[24] = r3;
            r25[25] = r3;
            r25[26] = r3;
            r25[27] = r3;
            r38 = make21682(r25);
            r25[28] = r38;
            r11 = make21683(r25);
            r25[29] = r11;
            r49 = r22[0];
            r44 = r22[1];
            r11 = r44[11];
            r11 = Reflect.apply(r49, r3, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r3, []);
            r52 = r11.colors;
            r11 = r44[12];
            r11 = Reflect.apply(r49, r3, [r11]);
            r11 = r11.useT;
            r27 = Reflect.apply(r11, r3, []);
            r25[3] = r27;
            r11 = r44[13];
            r11 = Reflect.apply(r49, r3, [r11]);
            r11 = r11.useFeedbackScreenVisible;
            r11 = Reflect.apply(r11, r3, []);
            r21 = r22[5];
            r14 = r21.StyleSheet;
            r13 = r14.create;
            r12 = {backdrop: null, card: null, title: null, policyRow: null, policyBadge: null, betaBadge: null, notesScroll: null, notes: null, desc: null, progressText: null, readyText: null, errorText: null, actions: null, actionBtn: null};
            r15 = {flex: 1, backgroundColor: null, alignItems: "center", justifyContent: "center", padding: 24};
            r16 = r44[25];
            r16 = Reflect.apply(r49, r3, [r16]);
            r16 = r16.overlay;
            r16 = r16.dimMedium;
            r15.backgroundColor = r16;
            r12.backdrop = r15;
            r15 = {width: "100%", maxWidth: 420, backgroundColor: null, borderRadius: 18, borderCurve: "continuous", padding: 22};
            r16 = r52.menuBg;
            r15.backgroundColor = r16;
            r12.card = r15;
            r15 = {fontSize: 18, fontWeight: "700", color: null};
            r16 = r52.text;
            r15.color = r16;
            r12.title = r15;
            r15 = {marginTop: 6, flexDirection: "row", alignItems: "center", gap: 4};
            r12.policyRow = r15;
            r15 = {fontSize: 12, fontWeight: "600", color: null};
            r16 = r52.textSecondary;
            r15.color = r16;
            r12.policyBadge = r15;
            r15 = {fontSize: 12, fontWeight: "700", color: null};
            r16 = r52.primary;
            r15.color = r16;
            r12.betaBadge = r15;
            r15 = {marginTop: 10, maxHeight: 180};
            r12.notesScroll = r15;
            r15 = {fontSize: 13, lineHeight: 20, color: null};
            r16 = r52.textSecondary;
            r15.color = r16;
            r12.notes = r15;
            r15 = {marginTop: 10, fontSize: 13, color: null};
            r16 = r52.textSecondary;
            r15.color = r16;
            r12.desc = r15;
            r15 = {marginTop: 14, fontSize: 12, color: null};
            r16 = r52.textSecondary;
            r15.color = r16;
            r12.progressText = r15;
            r15 = {marginTop: 14, fontSize: 14, fontWeight: "600", color: null};
            r16 = r52.successBannerText;
            r15.color = r16;
            r12.readyText = r15;
            r15 = {marginTop: 14, fontSize: 13, color: null};
            r16 = r52.error;
            r15.color = r16;
            r12.errorText = r15;
            r15 = {marginTop: 20, flexDirection: "row", gap: 10};
            r12.actions = r15;
            r15 = {flex: 1};
            r12.actionBtn = r15;
            r40 = Reflect.apply(r13, r14, [r12]);
            r13 = r22[3];
            r12 = r13.useState;
            r45 = "idle";
            r14 = Reflect.apply(r12, r3, [r45]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r4 = r16 === r3;
            r31 = void 0;
            if (r4) { block = 610; continue; }
            r31 = r14;
          case 610:
            r25[4] = r31;
            r14 = void 0;
            if (r4) { block = 644; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r5 = r16 === r3;
            r14 = void 0;
            r4 = r5;
            if (r5) { block = 644; continue; }
            r14 = r15;
            r4 = r5;
          case 644:
            r25[5] = r14;
            if (r4) { block = 654; continue; }
            H.close(r12, false);
          case 654:
            r14 = r13.useState;
            r12 = make21688(r25);
            r12 = Reflect.apply(r14, r3, [r12]);
            r16 = r12;
            r14 = H.begin(r16);
            r12 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r12 = r14;
            r4 = r12 === r3;
            r12 = void 0;
            if (r4) { block = 697; continue; }
            r12 = r15;
          case 697:
            r15 = void 0;
            if (r4) { block = 727; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r5 = r17 === r3;
            r15 = void 0;
            r4 = r5;
            if (r5) { block = 727; continue; }
            r15 = r16;
            r4 = r5;
          case 727:
            r25[6] = r15;
            if (r4) { block = 737; continue; }
            H.close(r14, false);
          case 737:
            r16 = r13.useMemo;
            r15 = [];
            r15[0] = r32;
            r14 = make21689(r25);
            r50 = Reflect.apply(r16, r3, [r14, r15]);
            r51 = r12.received;
            r48 = r12.total;
            r41 = r12.line;
            r12 = r13.useState;
            r30 = "";
            r14 = Reflect.apply(r12, r3, [r30]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r4 = r16 === r3;
            r26 = void 0;
            if (r4) { block = 820; continue; }
            r26 = r14;
          case 820:
            r14 = void 0;
            if (r4) { block = 850; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r5 = r16 === r3;
            r14 = void 0;
            r4 = r5;
            if (r5) { block = 850; continue; }
            r14 = r15;
            r4 = r5;
          case 850:
            r25[7] = r14;
            if (r4) { block = 860; continue; }
            H.close(r12, false);
          case 860:
            r12 = r13.useState;
            r6 = false;
            r14 = Reflect.apply(r12, r3, [r6]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r4 = r16 === r3;
            r24 = void 0;
            if (r4) { block = 900; continue; }
            r24 = r14;
          case 900:
            r25[8] = r24;
            r14 = void 0;
            if (r4) { block = 934; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r5 = r16 === r3;
            r14 = void 0;
            r4 = r5;
            if (r5) { block = 934; continue; }
            r14 = r15;
            r4 = r5;
          case 934:
            r25[9] = r14;
            if (r4) { block = 944; continue; }
            H.close(r12, false);
          case 944:
            r14 = r13.useState;
            r12 = make21690(r25);
            r14 = Reflect.apply(r14, r3, [r12]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r14 = r12;
            r4 = r14 === r3;
            r14 = void 0;
            if (r4) { block = 987; continue; }
            r14 = r16;
          case 987:
            r25[10] = r14;
            r14 = void 0;
            if (r4) { block = 1021; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r5 = r16 === r3;
            r14 = void 0;
            r4 = r5;
            if (r5) { block = 1021; continue; }
            r14 = r15;
            r4 = r5;
          case 1021:
            r25[11] = r14;
            if (r4) { block = 1031; continue; }
            H.close(r12, false);
          case 1031:
            r12 = r13.useState;
            r5 = true;
            r14 = Reflect.apply(r12, r3, [r5]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r16 = r12;
            r4 = r16 === r3;
            r19 = void 0;
            if (r4) { block = 1071; continue; }
            r19 = r14;
          case 1071:
            r14 = void 0;
            if (r4) { block = 1101; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r16 = r12;
            r7 = r16 === r3;
            r14 = void 0;
            r4 = r7;
            if (r7) { block = 1101; continue; }
            r14 = r15;
            r4 = r7;
          case 1101:
            r25[12] = r14;
            if (r4) { block = 1111; continue; }
            H.close(r12, false);
          case 1111:
            r12 = r13.useRef;
            r4 = null;
            r12 = Reflect.apply(r12, r3, [r4]);
            r25[13] = r12;
            r12 = r13.useRef;
            r12 = Reflect.apply(r12, r3, [r4]);
            r25[14] = r12;
            r12 = r13.useRef;
            r12 = Reflect.apply(r12, r3, [r6]);
            r25[15] = r12;
            r12 = r13.useRef;
            r12 = Reflect.apply(r12, r3, [r5]);
            r25[16] = r12;
            r12 = r13.useRef;
            r14 = Reflect.apply(r12, r3, [r4]);
            r25[17] = r14;
            r15 = r13.useRef;
            r12 = r32.fileSize;
            if (r12) { block = 1199; continue; }
            r12 = 0;
          case 1199:
            r15 = Reflect.apply(r15, r3, [r12]);
            r25[18] = r15;
            r12 = r32.fileSize;
            if (r12) { block = 1219; continue; }
            r12 = 0;
          case 1219:
            r15.current = r12;
            r12 = r14.current;
            if (!(r12 === r4)) { block = 1291; continue; }
            r12 = r44[17];
            r12 = Reflect.apply(r49, r3, [r12]);
            r16 = r12.createProgressThrottle;
            r15 = {intervalMs: null};
            r12 = r44[18];
            r12 = Reflect.apply(r49, r3, [r12]);
            r12 = r12.OTA_PROGRESS_INTERVAL_MS;
            r15.intervalMs = r12;
            r12 = make21691(r25);
            r12 = Reflect.apply(r16, r3, [r12, r15]);
            r14.current = r12;
          case 1291:
            r15 = r13.useEffect;
            r14 = [];
            r12 = make21692(r25);
            r12 = Reflect.apply(r15, r3, [r12, r14]);
            r12 = r44[19];
            r12 = Reflect.apply(r49, r3, [r12]);
            r14 = r12.useSpringPresence;
            r12 = {fromScale: 0.96, fade: false};
            r28 = Reflect.apply(r14, r3, [r19, r12]);
            r12 = r32.kind;
            r15 = "ota";
            r5 = r12 === r15;
            if (!r5) { block = 1369; continue; }
            r12 = r21.NativeModules;
            r6 = !r12;
            r5 = !r6;
          case 1369:
            if (!r5) { block = 1389; continue; }
            r12 = r21.NativeModules;
            r12 = r12.DSHRestart;
            r6 = !r12;
            r5 = !r6;
          case 1389:
            r25[19] = r5;
            r12 = r21.NativeModules;
            r12 = r12.DSHInstaller;
            r25[20] = r12;
            r6 = r12 == r4;
            r14 = void 0;
            if (r6) { block = 1425; continue; }
            r14 = r12.installApk;
          case 1425:
            r6 = typeof r14 === "function";
            if (typeof r14 === "function") { block = 1487; continue; }
            r14 = r44[20];
            r14 = Reflect.apply(r49, r3, [r14]);
            r14 = r14.channelIsPaid;
            r14 = Reflect.apply(r14, r3, []);
            r7 = !r14;
            if (r14) { block = 1484; continue; }
            r9 = r12 == r4;
            r14 = void 0;
            if (r9) { block = 1478; continue; }
            r14 = r12.canInstallPackages;
          case 1478:
            r9 = !r14;
            r7 = !r9;
          case 1484:
            r6 = r7;
          case 1487:
            r14 = r32.kind;
            r42 = "full";
            r8 = r14 === r42;
            if (!r8) { block = 1506; continue; }
            r8 = !r6;
          case 1506:
            r37 = r32.forceUpdate;
            if (!r37) { block = 1542; continue; }
            r6 = r8;
            if (r8) { block = 1539; continue; }
            r14 = r32.kind;
            r7 = r14 === r15;
            if (!r7) { block = 1536; continue; }
            r7 = !r5;
          case 1536:
            r6 = r7;
          case 1539:
            r37 = r6;
          case 1542:
            r25[21] = r37;
            r15 = r13.useEffect;
            r16 = r32.kind;
            r14 = [];
            r14[0] = r16;
            r14[1] = r12;
            r14[2] = r24;
            r12 = make21693(r25);
            r12 = Reflect.apply(r15, r3, [r12, r14]);
            r15 = r13.useEffect;
            r14 = [];
            r12 = make21694(r25);
            r12 = Reflect.apply(r15, r3, [r12, r14]);
            r15 = r13.useCallback;
            r14 = [];
            r12 = make21695(r25);
            r16 = Reflect.apply(r15, r3, [r12, r14]);
            r25[22] = r16;
            r15 = r13.useCallback;
            r14 = [];
            r14[0] = r32;
            r14[1] = r27;
            r12 = make21696(r25);
            r12 = Reflect.apply(r15, r3, [r12, r14]);
            r25[23] = r12;
            r17 = r13.useCallback;
            r15 = [];
            r15[0] = r5;
            r15[1] = r32;
            r15[2] = r27;
            r14 = make21697(r25);
            r14 = Reflect.apply(r17, r3, [r14, r15]);
            r25[24] = r14;
            r15 = r13.useEffect;
            r14 = [];
            r14[0] = r32;
            r14[1] = r16;
            r14[2] = r12;
            r12 = make21698(r25);
            r12 = Reflect.apply(r15, r3, [r12, r14]);
            r12 = r44[22];
            r12 = Reflect.apply(r49, r3, [r12]);
            r12 = r12.useRetryFeedback;
            r14 = Reflect.apply(r12, r3, [r32]);
            r12 = r14.begin;
            r25[25] = r12;
            r12 = r14.finish;
            r25[26] = r12;
            r14 = r14.cancel;
            r25[27] = r14;
            r14 = r13.useEffect;
            r13 = [];
            r13[0] = r31;
            r13[1] = r12;
            r13[2] = r27;
            r12 = make21699(r25);
            r12 = Reflect.apply(r14, r3, [r12, r13]);
            r0 = 0;
            r6 = r48 > r0;
            r47 = 0;
            if (!r6) { block = 1878; continue; }
            r12 = "downloading";
            r47 = 0;
            if (!(r31 === r12)) { block = 1878; continue; }
            r12 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.min;
            r15 = H.globalValue("Math");
            r12 = r15.round;
            r16 = r51 / r48;
            r1 = 100;
            r2 = r16 * r1;
            r12 = Reflect.apply(r12, r15, [r2]);
            r47 = Reflect.apply(r13, r14, [r1, r12]);
          case 1878:
            if (r11) { block = 4551; continue; }
            r11 = r28.mounted;
            if (!r11) { block = 4551; continue; }
            r39 = make21686(r25);
            r23 = r22[10];
            r13 = r23.jsx;
            r12 = r21.Modal;
            r11 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r11.visible = r19;
            r11.onRequestClose = r39;
            r16 = r23.jsx;
            r17 = r22[6];
            r14 = r17.default;
            r15 = r14.View;
            r14 = {style: null, pointerEvents: null, children: null};
            r20 = r40.backdrop;
            r18 = [];
            r18[0] = r20;
            r20 = r28.backdropStyle;
            r18[1] = r20;
            r14.style = r18;
            r18 = "none";
            if (!r19) { block = 2002; continue; }
            r18 = "auto";
          case 2002:
            r14.pointerEvents = r18;
            r19 = r23.jsxs;
            r17 = r17.default;
            r18 = r17.View;
            r17 = {style: null, children: null};
            r29 = r40.card;
            r20 = [];
            r20[0] = r29;
            r28 = r28.contentStyle;
            r20[1] = r28;
            r17.style = r20;
            r33 = r23.jsx;
            r29 = r22[9];
            r28 = r29.default;
            r20 = {style: null, children: null};
            r34 = r40.title;
            r20.style = r34;
            r35 = {version: null};
            r34 = r32.versionName;
            r35.version = r34;
            r34 = "update.titleWithVersion";
            r34 = Reflect.apply(r27, r3, [r34, r35]);
            r20.children = r34;
            r28 = Reflect.apply(r33, r3, [r28, r20]);
            r20 = [];
            r20[0] = r28;
            r34 = r23.jsxs;
            r33 = r21.View;
            r28 = {style: null, children: null};
            r35 = r40.policyRow;
            r28.style = r35;
            r35 = r32.updatePolicy;
            r54 = "mandatory";
            r36 = null;
            if (!(r35 === r54)) { block = 2216; continue; }
            r46 = r23.jsx;
            r35 = r44[23];
            r35 = Reflect.apply(r49, r3, [r35]);
            r43 = r35.IconWarningOutline16;
            r35 = {size: 14, color: null};
            r52 = r52.error;
            r35.color = r52;
            r36 = Reflect.apply(r46, r3, [r43, r35]);
          case 2216:
            r35 = [];
            r35[0] = r36;
            r46 = r23.jsx;
            r43 = r29.default;
            r36 = {style: null, children: null};
            r52 = r40.policyBadge;
            r36.style = r52;
            r52 = r32.kind;
            if (r52 === r42) { block = 2270; continue; }
            r52 = "update.kind.ota";
            r52 = Reflect.apply(r27, r3, [r52]);
            block = 2279; continue;
          case 2270:
            r53 = "update.kind.full";
            r52 = Reflect.apply(r27, r3, [r53]);
          case 2279:
            r53 = {kind: null, policy: null, build: null};
            r53.kind = r52;
            r52 = r32.updatePolicy;
            if (r52 === r54) { block = 2314; continue; }
            r52 = "update.policy.suggested";
            r52 = Reflect.apply(r27, r3, [r52]);
            block = 2323; continue;
          case 2314:
            r54 = "update.policy.mandatory";
            r52 = Reflect.apply(r27, r3, [r54]);
          case 2323:
            r53.policy = r52;
            r52 = r32.buildNumber;
            r53.build = r52;
            r52 = "update.policy.line";
            r52 = Reflect.apply(r27, r3, [r52, r53]);
            r36.children = r52;
            r36 = Reflect.apply(r46, r3, [r43, r36]);
            r35[1] = r36;
            r46 = r32.releaseChannel;
            r43 = "beta";
            r36 = null;
            if (!(r46 === r43)) { block = 2424; continue; }
            r52 = r23.jsx;
            r46 = r29.default;
            r43 = {style: null, children: null};
            r53 = r40.betaBadge;
            r43.style = r53;
            r53 = "update.beta.badge";
            r53 = Reflect.apply(r27, r3, [r53]);
            r43.children = r53;
            r36 = Reflect.apply(r52, r3, [r46, r43]);
          case 2424:
            r35[2] = r36;
            r28.children = r35;
            r28 = Reflect.apply(r34, r3, [r33, r28]);
            r20[1] = r28;
            r28 = null;
            if (!r50) { block = 2524; continue; }
            r35 = r23.jsx;
            r34 = r21.ScrollView;
            r33 = {style: null, showsVerticalScrollIndicator: false, children: null};
            r36 = r40.notesScroll;
            r33.style = r36;
            r46 = r23.jsx;
            r43 = r29.default;
            r36 = {style: null, children: null};
            r52 = r40.notes;
            r36.style = r52;
            r36.children = r50;
            r36 = Reflect.apply(r46, r3, [r43, r36]);
            r33.children = r36;
            r28 = Reflect.apply(r35, r3, [r34, r33]);
          case 2524:
            r20[2] = r28;
            r10 = r31 === r45;
            r28 = r10;
            if (!r28) { block = 2541; continue; }
            r28 = !r24;
          case 2541:
            if (!r28) { block = 2563; continue; }
            r6 = r8;
            if (r6) { block = 2560; continue; }
            r33 = r32.fileSize;
            r6 = r33 > r0;
          case 2560:
            r28 = r6;
          case 2563:
            if (!r28) { block = 2675; continue; }
            r35 = r23.jsx;
            r34 = r29.default;
            r33 = {style: null, children: null};
            r36 = r40.desc;
            r33.style = r36;
            if (r8) { block = 2656; continue; }
            r36 = "update.size";
            r50 = Reflect.apply(r27, r3, [r36]);
            r36 = r44[24];
            r36 = Reflect.apply(r49, r3, [r36]);
            r43 = r36.fmtBytes;
            r36 = r32.fileSize;
            r46 = Reflect.apply(r43, r3, [r36]);
            r36 = globalThis;
            r36 = H.globalValue("HermesInternal");
            r43 = r36.concat;
            r36 = " ";
            r36 = Reflect.apply(r43, r30, [r50, r36, r46]);
            block = 2665; continue;
          case 2656:
            r43 = "update.noInstaller";
            r36 = Reflect.apply(r27, r3, [r43]);
          case 2665:
            r33.children = r36;
            r28 = Reflect.apply(r35, r3, [r34, r33]);
          case 2675:
            r20[3] = r28;
            r28 = r24;
            if (!r28) { block = 2730; continue; }
            r35 = r23.jsx;
            r34 = r29.default;
            r33 = {style: null, children: null};
            r36 = r40.desc;
            r33.style = r36;
            r36 = "update.permission.detail";
            r36 = Reflect.apply(r27, r3, [r36]);
            r33.children = r36;
            r28 = Reflect.apply(r35, r3, [r34, r33]);
          case 2730:
            r20[4] = r28;
            r43 = "downloading";
            r6 = r31 === r43;
            r28 = r6;
            if (!r28) { block = 2887; continue; }
            r35 = r23.jsxs;
            r34 = r29.default;
            r33 = {style: null, children: null};
            r36 = r40.progressText;
            r33.style = r36;
            if (r41) { block = 2791; continue; }
            r36 = "update.preparing";
            r41 = Reflect.apply(r27, r3, [r36]);
          case 2791:
            r36 = [];
            r36[0] = r41;
            r7 = r48 > r0;
            r41 = r30;
            if (!r7) { block = 2873; continue; }
            r46 = {received: null, total: null};
            r50 = r44[24];
            r50 = Reflect.apply(r49, r3, [r50]);
            r50 = r50.fmtBytes;
            r50 = Reflect.apply(r50, r3, [r51]);
            r46.received = r50;
            r44 = r44[24];
            r44 = Reflect.apply(r49, r3, [r44]);
            r44 = r44.fmtBytes;
            r44 = Reflect.apply(r44, r3, [r48]);
            r46.total = r44;
            r44 = "update.progressDetail";
            r41 = Reflect.apply(r27, r3, [r44, r46]);
          case 2873:
            r36[1] = r41;
            r33.children = r36;
            r28 = Reflect.apply(r35, r3, [r34, r33]);
          case 2887:
            r20[5] = r28;
            r28 = "staged";
            r9 = r31 === r28;
            r28 = r9;
            if (!r28) { block = 2950; continue; }
            r35 = r23.jsx;
            r34 = r29.default;
            r33 = {style: null, children: null};
            r36 = r40.readyText;
            r33.style = r36;
            r36 = "update.staged.hint";
            r36 = Reflect.apply(r27, r3, [r36]);
            r33.children = r36;
            r28 = Reflect.apply(r35, r3, [r34, r33]);
          case 2950:
            r20[6] = r28;
            r28 = "ready";
            r7 = r31 === r28;
            r28 = r7;
            if (!r28) { block = 3047; continue; }
            r35 = r23.jsx;
            r34 = r29.default;
            r33 = {style: null, children: null};
            r36 = r40.readyText;
            r33.style = r36;
            r36 = r32.kind;
            if (r36 === r42) { block = 3028; continue; }
            if (r5) { block = 3017; continue; }
            r36 = "update.ready.manual";
            r36 = Reflect.apply(r27, r3, [r36]);
            block = 3026; continue;
          case 3017:
            r41 = "update.ready.restart";
            r36 = Reflect.apply(r27, r3, [r41]);
          case 3026:
            block = 3037; continue;
          case 3028:
            r41 = "update.ready.full";
            r36 = Reflect.apply(r27, r3, [r41]);
          case 3037:
            r33.children = r36;
            r28 = Reflect.apply(r35, r3, [r34, r33]);
          case 3047:
            r20[7] = r28;
            r28 = "error";
            r5 = r31 === r28;
            r28 = r5;
            if (!r5) { block = 3121; continue; }
            r34 = r23.jsx;
            r33 = r29.default;
            r31 = {style: null, children: null};
            r35 = r40.errorText;
            r31.style = r35;
            r36 = {error: null};
            r36.error = r26;
            r35 = "update.errorLine";
            r35 = Reflect.apply(r27, r3, [r35, r36]);
            r31.children = r35;
            r28 = Reflect.apply(r34, r3, [r33, r31]);
          case 3121:
            r20[8] = r28;
            r28 = r5;
            if (!r28) { block = 3176; continue; }
            r33 = r23.jsx;
            r31 = r29.default;
            r29 = {style: null, children: null};
            r34 = r40.desc;
            r29.style = r34;
            r34 = "update.errorHelp";
            r34 = Reflect.apply(r27, r3, [r34]);
            r29.children = r34;
            r28 = Reflect.apply(r33, r3, [r31, r29]);
          case 3176:
            r20[9] = r28;
            r29 = r23.jsx;
            r28 = r21.View;
            r21 = {style: null, children: null};
            r31 = r40.actions;
            r21.style = r31;
            if (!r8) { block = 3215; continue; }
            if (r10) { block = 4177; continue; }
          case 3215:
            if (!r24) { block = 3224; continue; }
            if (r10) { block = 4110; continue; }
          case 3224:
            r35 = r23.jsxs;
            r34 = r23.Fragment;
            r33 = {children: null};
            r41 = r23.jsx;
            if (r5) { block = 3892; continue; }
            r31 = r22[8];
            r36 = r31.default;
            r31 = {style: null, state: null, label: null, percent: null, doneLabel: null, accessibilityLabel: null, onPress: null};
            r44 = r40.actionBtn;
            r31.style = r44;
            if (r6) { block = 3296; continue; }
            r44 = "done";
            if (!r10) { block = 3293; continue; }
            r44 = r45;
          case 3293:
            r43 = r44;
          case 3296:
            r31.state = r43;
            r43 = "update.nowShort";
            r43 = Reflect.apply(r27, r3, [r43]);
            r31.label = r43;
            r31.percent = r47;
            if (r9) { block = 3351; continue; }
            r43 = r32.kind;
            if (r43 === r42) { block = 3340; continue; }
            r43 = "update.ok";
            r43 = Reflect.apply(r27, r3, [r43]);
            block = 3349; continue;
          case 3340:
            r44 = "update.installApk";
            r43 = Reflect.apply(r27, r3, [r44]);
          case 3349:
            block = 3360; continue;
          case 3351:
            r44 = "update.staged.action";
            r43 = Reflect.apply(r27, r3, [r44]);
          case 3360:
            r31.doneLabel = r43;
            if (r10) { block = 3475; continue; }
            if (r6) { block = 3415; continue; }
            if (r9) { block = 3404; continue; }
            r43 = r32.kind;
            if (r43 === r42) { block = 3393; continue; }
            r43 = "update.ok";
            r43 = Reflect.apply(r27, r3, [r43]);
            block = 3402; continue;
          case 3393:
            r44 = "update.installApk";
            r43 = Reflect.apply(r27, r3, [r44]);
          case 3402:
            block = 3413; continue;
          case 3404:
            r44 = "update.staged.action";
            r43 = Reflect.apply(r27, r3, [r44]);
          case 3413:
            block = 3473; continue;
          case 3415:
            r44 = "update.now";
            r48 = Reflect.apply(r27, r3, [r44]);
            r44 = globalThis;
            r46 = H.globalValue("Math");
            r45 = r46.round;
            r56 = Reflect.apply(r45, r46, [r47]);
            r44 = H.globalValue("HermesInternal");
            r46 = r44.concat;
            r55 = "%";
            r57 = " ";
            r59 = r30;
            r58 = r48;
            r43 = Reflect.apply(r46, r59, [r58, r57, r56, r55]);
          case 3473:
            block = 3484; continue;
          case 3475:
            r44 = "update.now";
            r43 = Reflect.apply(r27, r3, [r44]);
          case 3484:
            r31.accessibilityLabel = r43;
            if (r10) { block = 3530; continue; }
            r43 = void 0;
            if (r6) { block = 3527; continue; }
            r44 = make21684(r25);
            if (r9) { block = 3524; continue; }
            r46 = r32.kind;
            r45 = r39;
            if (!(r46 === r42)) { block = 3521; continue; }
            r45 = make21685(r25);
          case 3521:
            r44 = r45;
          case 3524:
            r43 = r44;
          case 3527:
            r38 = r43;
          case 3530:
            r31.onPress = r38;
            r36 = Reflect.apply(r41, r3, [r36, r31]);
            r31 = [];
            r31[0] = r36;
            r36 = null;
            if (!r10) { block = 3621; continue; }
            r38 = r32.forceUpdate;
            r36 = null;
            if (r38) { block = 3621; continue; }
            r44 = r23.jsx;
            r38 = r22[7];
            r43 = r38.default;
            r38 = {style: null, variant: "ghost", title: null, onPress: null};
            r45 = r40.actionBtn;
            r38.style = r45;
            r45 = "update.notNow";
            r45 = Reflect.apply(r27, r3, [r45]);
            r38.title = r45;
            r38.onPress = r39;
            r36 = Reflect.apply(r44, r3, [r43, r38]);
          case 3621:
            r31[1] = r36;
            r36 = null;
            if (!r9) { block = 3701; continue; }
            r38 = r32.forceUpdate;
            if (!r38) { block = 3644; continue; }
            r36 = null;
            if (!r37) { block = 3701; continue; }
          case 3644:
            r43 = r23.jsx;
            r37 = r22[7];
            r38 = r37.default;
            r37 = {style: null, variant: "ghost", title: null, onPress: null};
            r44 = r40.actionBtn;
            r37.style = r44;
            r44 = "update.notNow";
            r44 = Reflect.apply(r27, r3, [r44]);
            r37.title = r44;
            r37.onPress = r39;
            r36 = Reflect.apply(r43, r3, [r38, r37]);
          case 3701:
            r31[2] = r36;
            r36 = null;
            if (!r7) { block = 3778; continue; }
            r37 = r32.forceUpdate;
            r36 = null;
            if (r37) { block = 3778; continue; }
            r43 = r23.jsx;
            r37 = r22[7];
            r38 = r37.default;
            r37 = {style: null, variant: "ghost", title: null, onPress: null};
            r44 = r40.actionBtn;
            r37.style = r44;
            r44 = "update.notNow";
            r44 = Reflect.apply(r27, r3, [r44]);
            r37.title = r44;
            r37.onPress = r39;
            r36 = Reflect.apply(r43, r3, [r38, r37]);
          case 3778:
            r31[3] = r36;
            r36 = null;
            if (!r6) { block = 3873; continue; }
            r37 = r32.forceUpdate;
            r36 = null;
            if (r37) { block = 3873; continue; }
            r44 = make21687(r25);
            r43 = r23.jsx;
            r37 = r22[7];
            r38 = r37.default;
            r37 = {style: null, variant: "ghost", title: null, accessibilityLabel: null, onPress: null};
            r45 = r40.actionBtn;
            r37.style = r45;
            r45 = "update.downloadBgShort";
            r45 = Reflect.apply(r27, r3, [r45]);
            r37.title = r45;
            r45 = "update.downloadBg";
            r45 = Reflect.apply(r27, r3, [r45]);
            r37.accessibilityLabel = r45;
            r37.onPress = r44;
            r36 = Reflect.apply(r43, r3, [r38, r37]);
          case 3873:
            r31[4] = r36;
            r33.children = r31;
            r31 = Reflect.apply(r35, r3, [r34, r33]);
            block = 4108; continue;
          case 3892:
            r38 = r22[7];
            r37 = r38.default;
            r36 = {style: null, title: null, onPress: null};
            r43 = r40.actionBtn;
            r36.style = r43;
            r43 = "update.retry";
            r43 = Reflect.apply(r27, r3, [r43]);
            r36.title = r43;
            r43 = make21701(r25);
            r36.onPress = r43;
            r37 = Reflect.apply(r41, r3, [r37, r36]);
            r36 = [];
            r36[0] = r37;
            r41 = r32.kind;
            r37 = null;
            if (!(r41 === r42)) { block = 4026; continue; }
            r43 = r23.jsx;
            r42 = r38.default;
            r41 = {style: null, variant: "ghost", title: null, onPress: null};
            r44 = r40.actionBtn;
            r41.style = r44;
            r44 = "update.openWebsite";
            r44 = Reflect.apply(r27, r3, [r44]);
            r41.title = r44;
            r44 = make21702(r22);
            r41.onPress = r44;
            r37 = Reflect.apply(r43, r3, [r42, r41]);
          case 4026:
            r36[1] = r37;
            r41 = r32.forceUpdate;
            r37 = null;
            if (r41) { block = 4094; continue; }
            r42 = r23.jsx;
            r41 = r38.default;
            r38 = {style: null, variant: "ghost", title: null, onPress: null};
            r43 = r40.actionBtn;
            r38.style = r43;
            r43 = "update.notNow";
            r43 = Reflect.apply(r27, r3, [r43]);
            r38.title = r43;
            r38.onPress = r39;
            r37 = Reflect.apply(r42, r3, [r41, r38]);
          case 4094:
            r36[2] = r37;
            r33.children = r36;
            r31 = Reflect.apply(r35, r3, [r34, r33]);
          case 4108:
            block = 4172; continue;
          case 4110:
            r35 = r23.jsx;
            r33 = r22[7];
            r34 = r33.default;
            r33 = {style: null, title: null, onPress: null};
            r36 = r40.actionBtn;
            r33.style = r36;
            r36 = "update.openInstallSettings";
            r36 = Reflect.apply(r27, r3, [r36]);
            r33.title = r36;
            r36 = make21700(r25);
            r33.onPress = r36;
            r31 = Reflect.apply(r35, r3, [r34, r33]);
          case 4172:
            block = 4383; continue;
          case 4177:
            r34 = r23.jsxs;
            r33 = r23.Fragment;
            r38 = r23.jsx;
            r36 = r22[7];
            r37 = r36.default;
            r35 = {style: null, title: null, accessibilityLabel: null, onPress: null};
            r41 = r40.actionBtn;
            r35.style = r41;
            r41 = r32.testflightJoinUrl;
            if (r41) { block = 4241; continue; }
            r41 = "update.appStoreShort";
            r41 = Reflect.apply(r27, r3, [r41]);
            block = 4250; continue;
          case 4241:
            r42 = "update.testflightShort";
            r41 = Reflect.apply(r27, r3, [r42]);
          case 4250:
            r35.title = r41;
            r32 = r32.testflightJoinUrl;
            if (r32) { block = 4274; continue; }
            r32 = "update.appStore";
            r42 = Reflect.apply(r27, r3, [r32]);
            block = 4283; continue;
          case 4274:
            r32 = "update.testflight";
            r42 = Reflect.apply(r27, r3, [r32]);
          case 4283:
            r41 = make21681(r25);
            r32 = {children: null};
            r35.accessibilityLabel = r42;
            r35.onPress = r41;
            r37 = Reflect.apply(r38, r3, [r37, r35]);
            r35 = [];
            r35[0] = r37;
            r38 = r23.jsx;
            r37 = r36.default;
            r36 = {style: null, variant: "ghost", title: null, onPress: null};
            r40 = r40.actionBtn;
            r36.style = r40;
            r40 = "update.ok";
            r40 = Reflect.apply(r27, r3, [r40]);
            r36.title = r40;
            r36.onPress = r39;
            r36 = Reflect.apply(r38, r3, [r37, r36]);
            r35[1] = r36;
            r32.children = r35;
            r31 = Reflect.apply(r34, r3, [r33, r32]);
          case 4383:
            r21.children = r31;
            r21 = Reflect.apply(r29, r3, [r28, r21]);
            r20[10] = r21;
            if (r5) { block = 4421; continue; }
            r21 = globalThis;
            r21 = H.globalValue("Boolean");
            r21 = Reflect.apply(r21, r3, [r26]);
            if (r21) { block = 4421; continue; }
            r21 = null;
            if (!r24) { block = 4515; continue; }
          case 4421:
            r24 = r23.jsx;
            r22 = r22[7];
            r23 = r22.default;
            r22 = {variant: "text", title: null, accessibilityLabel: null, onPress: null};
            r26 = "feedback.sendThisIssue";
            r28 = Reflect.apply(r27, r3, [r26]);
            r22.title = r28;
            r29 = Reflect.apply(r27, r3, [r26]);
            r26 = "feedback.sceneRecorded";
            r28 = Reflect.apply(r27, r3, [r26]);
            r26 = globalThis;
            r26 = H.globalValue("HermesInternal");
            r27 = r26.concat;
            r26 = " · ";
            r26 = Reflect.apply(r27, r30, [r29, r26, r28]);
            r22.accessibilityLabel = r26;
            r25 = make21703(r25);
            r22.onPress = r25;
            r21 = Reflect.apply(r24, r3, [r23, r22]);
          case 4515:
            r20[11] = r21;
            r17.children = r20;
            r17 = Reflect.apply(r19, r3, [r18, r17]);
            r14.children = r17;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            r11.children = r14;
            r11 = Reflect.apply(r13, r3, [r12, r11]);
            return r11;
          case 4551:
            return r4;
        }
      }
    }, env);
  }

  // F21681 · openStore
  function make21681(env) {
    return H.capture(function openStore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r1 = r1[0];
      r5 = r1.testflightJoinUrl;
      r4 = env.p;
      r2 = r4[5];
      r3 = r2.Linking;
      r2 = r3.openURL;
      if (!(r5)) {
        r5 = "market://details?id=com.dsh.mobile";
        r6 = Reflect.apply(r2, r3, [r5]);
        r5 = r6.catch;
        r4 = make31254(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
        r0 = void 0;
        return r0;
      }
      r1 = r1.testflightJoinUrl;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21682 · start
  function make21682(env) {
    return H.capture(function start() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F21683 · _start
  function make21683(env) {
    return H.capture(function _start() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31255(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F21684 · restartStaged
  function make21684(env) {
    return H.capture(function restartStaged() {
      const value = env[5];
      value("ready");
      const value2 = env[24];
      value2();
      return void 0;
    }, env);
  }

  // F21685 · installApk
  function make21685(env) {
    return H.capture(function installApk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r4 = r0.current;
              r0 = void 0;
              if (r4) { block = 19; continue; }
              return r0;
            case 19:
              handler = -1;
              r3 = r1[20];
              r2 = null;
              r5 = r3 == r2;
              r2 = void 0;
              if (r5) { block = 40; continue; }
              r2 = r3.installApk;
            case 40:
              handler = -1;
              if (typeof r2 === "function") { block = 101; continue; }
              r2 = env.p;
              r2 = r2[4];
              r2 = r2.default;
              r6 = r2.android;
              r5 = r6.actionViewIntent;
              r2 = "application/vnd.android.package-archive";
              r6 = Reflect.apply(r5, r6, [r4, r2]);
              r5 = r6.catch;
              r2 = make31256(r1);
              r2 = Reflect.apply(r5, r6, [r2]);
              return r0;
            case 101:
              handler = 117;
              r2 = r3.installApk;
              r2 = Reflect.apply(r2, r3, [r4]);
              block = 295; continue;
            case 117:
              handler = -1;
              r5 = caught;
              r3 = r1[5];
              r2 = "error";
              r2 = Reflect.apply(r3, r0, [r2]);
              r4 = r1[7];
              r3 = globalThis;
              r2 = H.globalValue("Error");
              r2 = r5 instanceof r2;
              if (r2) { block = 164; continue; }
              r2 = H.globalValue("String");
              r2 = Reflect.apply(r2, r0, [r5]);
              block = 169; continue;
            case 164:
              handler = -1;
              r2 = r5.message;
            case 169:
              handler = -1;
              r2 = Reflect.apply(r4, r0, [r2]);
              r2 = r1[11];
              r4 = env.p;
              r5 = r4[0];
              r4 = r4[1];
              r4 = r4[16];
              r4 = Reflect.apply(r5, r0, [r4]);
              r6 = r4.feedbackScene;
              r4 = H.globalValue("Date");
              r3 = r4.now;
              r5 = Reflect.apply(r3, r4, []);
              r7 = r1[3];
              r4 = {version: null};
              r1 = r1[0];
              r3 = r1.versionName;
              r4.version = r3;
              r3 = "update.titleWithVersion";
              r9 = Reflect.apply(r7, r0, [r3, r4]);
              r3 = {stage: "install", code: null};
              r1 = r1.kind;
              r3.code = r1;
              r11 = "update.failed";
              r12 = void 0;
              r10 = r5;
              r8 = r3;
              r1 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
              r1 = Reflect.apply(r2, r0, [r1]);
            case 295:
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

  // F21686 · requestClose
  function make21686(env) {
    return H.capture(function requestClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r3 = r3.forceUpdate;
      if (r3) {
        r3 = r2[21];
        if (!(r3)) {
          r0 = void 0;
          return r0;
        }
      }
      r3 = r2[12];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[1];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F21687 · closeForBackground
  function make21687(env) {
    return H.capture(function closeForBackground() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r2 = r3[12];
      r0 = false;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0]);
      r2 = r3[2];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r3[1];
      }
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  // F21688
  function make21688(env) {
    return H.capture(function fn21688() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r2 = r1.fileSize;
      if (!(r2)) {
        r2 = 0;
      }
      r1 = {received: 0, total: null, line: ""};
      r1.total = r2;
      return r1;
    }, env);
  }

  // F21689
  function make21689(env) {
    return H.capture(function fn21689() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_pickLocalizedText = value4.pickLocalizedText;
      const value5 = env[0];
      const get_releaseNotes = value5.releaseNotes;
      const value6 = value2[15];
      const value7 = value(value6);
      const get_getLanguage = value7.getLanguage;
      const value8 = get_getLanguage();
      return get_pickLocalizedText(get_releaseNotes, value8);
    }, env);
  }

  // F21690
  function make21690(env) {
    return H.capture(function fn21690() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_feedbackScene = value4.feedbackScene;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value5 = Reflect.apply(get_now, global_Date, []);
      const value6 = env[3];
      const value7 = {version: null};
      const value8 = env[0];
      const get_versionName = value8.versionName;
      value7.version = get_versionName;
      const value9 = value6("update.titleWithVersion", value7);
      const value10 = {stage: "update", code: null};
      const get_kind = value8.kind;
      value10.code = get_kind;
      return get_feedbackScene("update.failed", value5, value9, value10);
    }, env);
  }

  // F21691
  function make21691(env) {
    return H.capture(function fn21691(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[16];
      r1 = r1.current;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r5 = arg1;
      r4 = arg2;
      r2 = r3[6];
      r1 = {received: null, total: null, line: null};
      r1.received = r5;
      if (!(r4)) {
        r3 = r3[18];
        r4 = r3.current;
      }
      r3 = arg3;
      r1.total = r4;
      r1.line = r3;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F21692
  function make21692(env) {
    return H.capture(function fn21692() {
      return make31257(env);
    }, env);
  }

  // F21693
  function make21693(env) {
    return H.capture(function fn21693() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[0];
      r3 = r1.kind;
      r1 = "full";
      if (!(!(r3 === r1))) {
        r1 = r2[8];
        if (r1) {
          r1 = H.scope(env);
          r3 = env.p;
          r3 = r3[5];
          r5 = r3.AppState;
          r4 = r5.addEventListener;
          r3 = "change";
          r2 = make31258(r2);
          r2 = Reflect.apply(r4, r5, [r3, r2]);
          r1[0] = r2;
          r1 = make31259(r1);
          return r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21694
  function make21694(env) {
    return H.capture(function fn21694() {
      return make31260(env);
    }, env);
  }

  // F21695
  function make21695(env) {
    return H.capture(function fn21695(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[17];
      r5 = r1.current;
      r0 = null;
      if (!(r5 == r0)) {
        r4 = arg1;
        r3 = arg2;
        r2 = arg3;
        r1 = r5.push;
        r1 = Reflect.apply(r1, r5, [r4, r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21696
  function make21696(env) {
    return H.capture(function fn21696(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[16];
            r1 = r1.current;
            if (r1) { block = 19; continue; }
            r0 = void 0;
            return r0;
          case 19:
            r1 = arg1;
            if (!r1) { block = 57; continue; }
            if (!(typeof r1 === "object")) { block = 57; continue; }
            r3 = "message";
            r0 = r3 in r1;
            if (!r0) { block = 57; continue; }
            r3 = r1.message;
            if (typeof r3 === "string") { block = 74; continue; }
          case 57:
            r3 = globalThis;
            r3 = H.globalValue("String");
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
            block = 79; continue;
          case 74:
            r3 = r1.message;
          case 79:
            r4 = r2[5];
            r1 = "error";
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = r2[7];
            r1 = Reflect.apply(r1, r0, [r3]);
            r6 = r2[11];
            r1 = env.p;
            r4 = r1[0];
            r1 = r1[1];
            r5 = r1[16];
            r5 = Reflect.apply(r4, r0, [r5]);
            r10 = r5.feedbackScene;
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r9 = Reflect.apply(r5, r7, []);
            r8 = r2[3];
            r7 = {version: null};
            r2 = r2[0];
            r5 = r2.versionName;
            r7.version = r5;
            r5 = "update.titleWithVersion";
            r12 = Reflect.apply(r8, r0, [r5, r7]);
            r7 = {stage: "download", code: null};
            r5 = r2.kind;
            r7.code = r5;
            r14 = "update.failed";
            r15 = void 0;
            r13 = r9;
            r11 = r7;
            r5 = Reflect.apply(r10, r15, [r14, r13, r12, r11]);
            r5 = Reflect.apply(r6, r0, [r5]);
            r1 = r1[21];
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = r1.reportDownloadFailed;
            r3 = Reflect.apply(r1, r0, [r2, r3]);
            r2 = r3.catch;
            r1 = make31261(r0);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F21697
  function make21697(env) {
    return H.capture(function fn21697() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[19];
      if (r1) {
        r3 = r2[13];
        r4 = r3.current;
        if (!(r4)) {
          r4 = globalThis;
          r4 = H.globalValue("setTimeout");
          r0 = 1200;
          r1 = void 0;
          r2 = make31262(r2);
          r2 = Reflect.apply(r4, r1, [r2, r0]);
          r3.current = r2;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21698
  function make21698(env) {
    return H.capture(function fn21698() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1.kind;
      r1 = "ota";
      if (!(!(r2 === r1))) {
        r1 = H.scope(env);
        r0 = false;
        r1[0] = r0;
        r2 = globalThis;
        r2 = H.globalValue("AbortController");
        r3 = void 0;
        r5 = r3;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r3;
        r1[1] = r2;
        r2 = env.p;
        r2 = r2[2];
        r3 = r2.default;
        r0 = void 0;
        r2 = make31263(r1);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r1 = make31264(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21699
  function make21699(env) {
    return H.capture(function fn21699() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[4];
            r3 = "ready";
            if (r4 === r3) { block = 23; continue; }
            r3 = "staged";
            if (!(r4 === r3)) { block = 50; continue; }
          case 23:
            r5 = r2[26];
            r6 = r2[3];
            r3 = "update.staged.hint";
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r1 = true;
            r3 = Reflect.apply(r5, r0, [r1, r3]);
          case 50:
            r3 = "error";
            if (!(r4 === r3)) { block = 71; continue; }
            r2 = r2[26];
            r0 = false;
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r0]);
          case 71:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F21700 · onPress
  function make21700(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r5 = r3[20];
      r0 = null;
      r2 = r5 == r0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r5.openInstallPermissionSettings;
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = Reflect.apply(r4, r5, []);
        }
      }
      return r3;
    }, env);
  }

  // F21701 · onPress
  function make21701(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[25];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r1 = r1[28];
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F21702 · onPress
  function make21702(env) {
    return H.capture(function onPress() {
      const value = env[5];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      Reflect.apply(get_openURL, get_Linking, ["https://app.wnluo.com/android/"]);
      return void 0;
    }, env);
  }

  // F21703 · onPress
  function make21703(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r3 = r3.forceUpdate;
            if (!r3) { block = 23; continue; }
            r3 = r2[21];
            if (!r3) { block = 44; continue; }
          case 23:
            r3 = r2[12];
            r1 = false;
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
            r3 = r2[1];
            r3 = Reflect.apply(r3, r0, []);
          case 44:
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[13];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.openFeedbackPage;
            r2 = r2[10];
            r2 = Reflect.apply(r3, r0, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F31254
  function make31254(env) {
    return H.capture(function fn31254() {
      const value = env[5];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      Reflect.apply(get_openURL, get_Linking, ["https://play.google.com/store/apps/details?id=com.dsh.mobile"]);
      return void 0;
    }, env);
  }

  // F31255
  function make31255(env) {
    return H.capture(function fn31255() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36291(scope));
    }, env);
  }

  // F31256
  function make31256(env) {
    return H.capture(function fn31256(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r6 = arg1;
      r4 = r2[5];
      r3 = "error";
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r2[7];
      r4 = globalThis;
      r3 = H.globalValue("Error");
      r1 = r6 instanceof r3;
      if (!(r1)) {
        r3 = H.globalValue("String");
        r3 = Reflect.apply(r3, r0, [r6]);
      } else {
        r3 = r6.message;
      }
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r2[11];
      r5 = env.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[16];
      r5 = Reflect.apply(r6, r0, [r5]);
      r7 = r5.feedbackScene;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r6 = Reflect.apply(r4, r5, []);
      r8 = r2[3];
      r5 = {version: null};
      r2 = r2[0];
      r4 = r2.versionName;
      r5.version = r4;
      r4 = "update.titleWithVersion";
      r10 = Reflect.apply(r8, r0, [r4, r5]);
      r4 = {stage: "install", code: null};
      r2 = r2.kind;
      r4.code = r2;
      r12 = "update.failed";
      r13 = void 0;
      r11 = r6;
      r9 = r4;
      r2 = Reflect.apply(r7, r13, [r12, r11, r10, r9]);
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F31257
  function make31257(env) {
    return H.capture(function fn31257() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[16];
      r0 = false;
      r2.current = r0;
      r1 = r1[17];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.cancel;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31258
  function make31258(env) {
    return H.capture(function fn31258(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = "active";
      r3 = arg1;
      if (!(!(r3 === r4))) {
        r3 = env;
        r6 = r3[20];
        r0 = null;
        r2 = r6 == r0;
        r1 = void 0;
        r4 = void 0;
        if (!(r2)) {
          r5 = r6.canInstallPackages;
          r0 = r5 == r0;
          r4 = void 0;
          if (!(r0)) {
            r4 = Reflect.apply(r5, r6, []);
          }
        }
        if (r4) {
          r3 = r3[9];
          r0 = false;
          r3 = Reflect.apply(r3, r1, [r0]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31259
  function make31259(env) {
    return H.capture(function fn31259() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F31260
  function make31260(env) {
    return H.capture(function fn31260() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[13];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31261
  function make31261(env) {
    return H.capture(function fn31261() {
      return void 0;
    }, env);
  }

  // F31262
  function make31262(env) {
    return H.capture(function fn31262() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[13];
              r1 = null;
              r2.current = r1;
              handler = 48;
              r1 = env.p;
              r1 = r1[5];
              r1 = r1.NativeModules;
              r2 = r1.DSHRestart;
              r1 = r2.restartApp;
              r1 = Reflect.apply(r1, r2, []);
              block = 206; continue;
            case 48:
              handler = -1;
              r5 = caught;
              r3 = r0[5];
              r1 = "error";
              r2 = void 0;
              r1 = Reflect.apply(r3, r2, [r1]);
              r4 = r0[7];
              r3 = env.p;
              r1 = r3[11];
              r1 = Reflect.apply(r1, r2, [r5]);
              r1 = Reflect.apply(r4, r2, [r1]);
              r1 = r0[11];
              r4 = r3[0];
              r3 = r3[1];
              r3 = r3[16];
              r3 = Reflect.apply(r4, r2, [r3]);
              r6 = r3.feedbackScene;
              r3 = globalThis;
              r4 = H.globalValue("Date");
              r3 = r4.now;
              r5 = Reflect.apply(r3, r4, []);
              r7 = r0[3];
              r4 = {version: null};
              r0 = r0[0];
              r3 = r0.versionName;
              r4.version = r3;
              r3 = "update.titleWithVersion";
              r9 = Reflect.apply(r7, r2, [r3, r4]);
              r3 = {stage: "restart", code: null};
              r0 = r0.kind;
              r3.code = r0;
              r11 = "update.failed";
              r12 = void 0;
              r10 = r5;
              r8 = r3;
              r0 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
              r0 = Reflect.apply(r1, r2, [r0]);
            case 206:
              handler = -1;
              r0 = void 0;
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

  // F31263
  function make31263(env) {
    return H.capture(function fn31263() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36292(scope));
    }, env);
  }

  // F31264
  function make31264(env) {
    return H.capture(function fn31264() {
      env[0] = true;
      const value = env[1];
      const get_abort = value.abort;
      Reflect.apply(get_abort, value, []);
      return void 0;
    }, env);
  }

  // F36291 · ?anon_0_
  function make36291(env) {
    return H.capture(function fn36291() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1163; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = "downloading";
              r17 = void 0;
              r16 = "user";
              r15 = 4;
              r14 = true;
              r13 = "full";
              r12 = null;
              r11 = env.p;
              r10 = "";
              r9 = "ready";
              r8 = 5;
              if (r20 === r7) { block = 1129; continue; }
            case 81:
              handler = 1081;
              r2 = r4;
              r1[5] = r4;
              r20 = r1[4];
              if (r19 === r20) { block = 747; continue; }
              if (r5 === r20) { block = 661; continue; }
              if (r4 === r20) { block = 618; continue; }
              if (r7 === r20) { block = 444; continue; }
              if (r15 === r20) { block = 233; continue; }
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 201; continue; }
              r20 = r1[1];
              r20 = r20[16];
              r20 = r20.current;
              if (r20) { block = 171; continue; }
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 171:
              handler = 1081;
              r20 = r1[1];
              r21 = r20[5];
              r21 = Reflect.apply(r21, r17, [r9]);
              r20 = r20[24];
              r20 = Reflect.apply(r20, r17, []);
              r1[3] = r19;
              block = 642; continue;
            case 201:
              handler = 1081;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 224:
              handler = 1081;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 233:
              handler = 1081;
              if (r3 === r5) { block = 435; continue; }
              if (r3 === r4) { block = 412; continue; }
              r20 = r1[1];
              if (r0) { block = 333; continue; }
              r21 = r20.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[18];
              r21 = Reflect.apply(r22, r17, [r21]);
              r24 = r21.ensureDownloaded;
              r23 = r20[0];
              r22 = r20[22];
              r21 = {priority: "user"};
              r22 = Reflect.apply(r24, r17, [r23, r22, r21]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 333:
              handler = 1081;
              r20 = r20[16];
              r20 = r20.current;
              if (r20) { block = 368; continue; }
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 368:
              handler = 1081;
              r20 = r1[1];
              r21 = r20[5];
              r21 = Reflect.apply(r21, r17, [r9]);
              r20 = r20[24];
              r20 = Reflect.apply(r20, r17, []);
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 412:
              handler = 1081;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 435:
              handler = 1081;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 444:
              handler = 1081;
              if (r3 === r5) { block = 609; continue; }
              if (r3 === r4) { block = 586; continue; }
              r21 = r1[0];
              r20 = r1[1];
              r21[0] = r0;
              r20 = r20[17];
              r21 = r20.current;
              if (r21 == r12) { block = 493; continue; }
              r20 = r21.flush;
              r20 = Reflect.apply(r20, r21, []);
            case 493:
              handler = 1081;
              r23 = r1[0];
              r20 = r1[1];
              r22 = r20[14];
              r24 = r23[0];
              r21 = null;
              if (!(typeof r24 === "string")) { block = 523; continue; }
              r21 = r23[0];
            case 523:
              handler = 1081;
              r22.current = r21;
              r20 = r20[16];
              r20 = r20.current;
              if (r20) { block = 564; continue; }
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 564:
              handler = 1081;
              r20 = r1[1];
              r20 = r20[5];
              r20 = Reflect.apply(r20, r17, [r9]);
              r1[3] = r19;
              block = 728; continue;
            case 586:
              handler = 1081;
              r1[3] = r19;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 609:
              handler = 1081;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 618:
              handler = 1081;
              r20 = r1[1];
              r21 = r1[2];
              r6 = r21;
              r1[3] = r19;
              r20 = r20[23];
              r20 = Reflect.apply(r20, r17, [r21]);
            case 642:
              handler = 1081;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 661:
              handler = 1081;
              r22 = r1[0];
              r20 = r1[1];
              r21 = r1[2];
              r6 = r21;
              r1[3] = r19;
              r22[1] = r21;
              r20 = r20[17];
              r21 = r20.current;
              if (r21 == r12) { block = 707; continue; }
              r20 = r21.flush;
              r20 = Reflect.apply(r20, r21, []);
            case 707:
              handler = 1081;
              r20 = r1[0];
              r21 = r1[1];
              r21 = r21[23];
              r20 = r20[1];
              r20 = Reflect.apply(r21, r17, [r20]);
            case 728:
              handler = 1081;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 747:
              handler = 1081;
              if (r3 === r5) { block = 1072; continue; }
              if (r3 === r4) { block = 1053; continue; }
              r1[1] = r11;
              r20 = H.scope(null);
              r1[0] = r20;
              r20[0] = r17;
              r20 = r11[7];
              r20 = Reflect.apply(r20, r17, [r10]);
              r20 = r11[0];
              r20 = r20.kind;
              if (!(r20 === r13)) { block = 872; continue; }
              r21 = r11[20];
              r22 = r21 == r12;
              r20 = void 0;
              if (r22) { block = 820; continue; }
              r20 = r21.canInstallPackages;
            case 820:
              handler = 1081;
              if (!r20) { block = 872; continue; }
              r20 = r21.canInstallPackages;
              r20 = Reflect.apply(r20, r21, []);
              if (r20) { block = 872; continue; }
              r20 = r11[27];
              r20 = Reflect.apply(r20, r17, []);
              r20 = r11[9];
              r20 = Reflect.apply(r20, r17, [r14]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 872:
              handler = 1081;
              r20 = r11[15];
              r20.current = r14;
              r20 = r11[0];
              r20 = r20.kind;
              if (r20 === r13) { block = 971; continue; }
              r20 = r11[5];
              r20 = Reflect.apply(r20, r17, [r18]);
              r1[3] = r4;
              r20 = r11.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[18];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.isOtaStaged;
              r20 = r11[0];
              r21 = Reflect.apply(r21, r17, [r20]);
              r1[4] = r15;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 971:
              handler = 1081;
              r20 = r11[5];
              r20 = Reflect.apply(r20, r17, [r18]);
              r1[3] = r5;
              r20 = r11.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[21];
              r20 = Reflect.apply(r21, r17, [r20]);
              r22 = r20.downloadUpdate;
              r21 = r11[0];
              r20 = r11[22];
              r21 = Reflect.apply(r22, r17, [r21, r20, r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1053:
              handler = 1081;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1072:
              handler = 1081;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1081:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[2] = r20;
              r20 = r1[3];
              if (r19 === r20) { block = 1120; continue; }
              if (r5 === r20) { block = 1111; continue; }
              r1[4] = r4;
              block = 81; continue;
            case 1111:
              handler = -1;
              r1[4] = r5;
              block = 81; continue;
            case 1120:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1129:
              handler = -1;
              if (r3 === r5) { block = 1161; continue; }
              if (r3 === r4) { block = 1149; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1149:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1161:
              handler = -1;
              throw r0;
            case 1163:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36292 · ?anon_0_
  function make36292(env) {
    return H.capture(function fn36292() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 730; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = env.p;
              r12 = r13.p.p;
              r11 = void 0;
              r10 = r13.p;
              r5 = 1;
              r9 = "staged";
              r8 = "downloading";
              if (r15 === r7) { block = 696; continue; }
            case 67:
              handler = 661;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 552; continue; }
              if (r5 === r15) { block = 271; continue; }
              if (r4 === r15) { block = 209; continue; }
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 177; continue; }
              r15 = r1[1];
              r16 = r15[0];
              if (r16) { block = 154; continue; }
              r15 = r15.p;
              r15 = r15[15];
              r15 = r15.current;
              if (r15) { block = 154; continue; }
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[5];
              r15 = Reflect.apply(r15, r11, [r9]);
              r1[3] = r14;
              block = 252; continue;
            case 154:
              handler = 661;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 177:
              handler = 661;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 200:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 209:
              handler = 661;
              r17 = r1[0];
              r15 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r14;
              r17[0] = r16;
              r17 = r15[0];
              if (r17) { block = 252; continue; }
              r15 = r15.p;
              r15 = r15[23];
              r15 = Reflect.apply(r15, r11, [r16]);
            case 252:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 271:
              handler = 661;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r15 = r1[1];
              if (r0) { block = 485; continue; }
              r16 = r15.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[18];
              r16 = Reflect.apply(r17, r11, [r16]);
              r17 = r16.getOtaDownloadState;
              r16 = r15.p;
              r16 = r16[0];
              r16 = Reflect.apply(r17, r11, [r16]);
              if (!(r16 === r8)) { block = 466; continue; }
              r16 = r1[1];
              r17 = r16[0];
              if (r17) { block = 466; continue; }
              r16 = r16.p;
              r16 = r16[5];
              r16 = Reflect.apply(r16, r11, [r8]);
              r20 = r1[1];
              r1[3] = r5;
              r16 = r20.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[18];
              r16 = Reflect.apply(r17, r11, [r16]);
              r19 = r16.ensureDownloaded;
              r16 = r20.p;
              r18 = r16[0];
              r17 = r16[22];
              r16 = {signal: null};
              r20 = r20[1];
              r20 = r20.signal;
              r16.signal = r20;
              r17 = Reflect.apply(r19, r11, [r18, r17, r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 466:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 485:
              handler = 661;
              r16 = r15[0];
              if (r16) { block = 505; continue; }
              r15 = r15.p;
              r15 = r15[5];
              r15 = Reflect.apply(r15, r11, [r9]);
            case 505:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 524:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 543:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 552:
              handler = 661;
              if (r3 === r5) { block = 652; continue; }
              if (r3 === r4) { block = 633; continue; }
              r1[1] = r13;
              r15 = H.scope(null);
              r1[0] = r15;
              r16 = r12[0];
              r15 = r12[1];
              r15 = r15[18];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.isOtaStaged;
              r15 = r10[0];
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 633:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 652:
              handler = 661;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 661:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 687; continue; }
              r1[4] = r4;
              block = 67; continue;
            case 687:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 696:
              handler = -1;
              if (r3 === r5) { block = 728; continue; }
              if (r3 === r4) { block = 716; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 716:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 728:
              handler = -1;
              throw r0;
            case 730:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1186(void 0);
};
