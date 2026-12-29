// Metro 2691 · ChatStreamFooter
module.exports = function(H) {
  // F2692
  function make2692(env) {
    return H.capture(function module2691(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17957(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {stoppedChip: null, stoppedChipText: null};
      const value14 = {alignSelf: "flex-start", backgroundColor: null, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 1, marginBottom: 16};
      const value15 = dependencies[14];
      const imported9 = metroRequire(value15);
      const get_colors = imported9.colors;
      const get_border = get_colors.border;
      value14.backgroundColor = get_border;
      value13.stoppedChip = value14;
      const value16 = {fontSize: 11, lineHeight: 18};
      value13.stoppedChipText = value16;
      const value17 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value17;
      return void 0;
    }, env);
  }

  // F17957 · ChatStreamFooter
  function make17957(env) {
    return H.capture(function ChatStreamFooter(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = env;
            r14 = H.scope(env);
            r15 = arg1;
            r45 = r15.interrupted;
            r14[0] = r45;
            r44 = r15.stopAck;
            r14[1] = r44;
            r41 = r15.tail;
            r14[2] = r41;
            r35 = r15.turnRunning;
            r14[3] = r35;
            r33 = r15.turnStartMs;
            r31 = r15.processExpanded;
            r30 = r15.onToggleProcess;
            r29 = r15.api;
            r28 = r15.sessionId;
            r14[4] = r28;
            r27 = r15.deviceId;
            r26 = r15.linkDown;
            r25 = r15.address;
            r13 = r15.facts;
            r23 = r15.switchLoadingCovered;
            r8 = void 0;
            r14[5] = r8;
            r14[6] = r8;
            r14[7] = r8;
            r14[8] = r8;
            r14[9] = r8;
            r14[10] = r8;
            r14[11] = r8;
            r18 = r20[0];
            r17 = r20[1];
            r15 = r17[6];
            r15 = Reflect.apply(r18, r8, [r15]);
            r15 = r15.useTheme;
            r15 = Reflect.apply(r15, r8, []);
            r46 = r15.colors;
            r15 = r17[7];
            r15 = Reflect.apply(r18, r8, [r15]);
            r15 = r15.useT;
            r21 = Reflect.apply(r15, r8, []);
            r15 = r20[2];
            r24 = r15.default;
            r22 = r24.useCallback;
            r19 = [];
            r19[0] = r28;
            r16 = make28448(r14);
            r24 = Reflect.apply(r22, r24, [r16, r19]);
            r22 = r15.default;
            r19 = r22.useSyncExternalStore;
            r16 = r17[8];
            r16 = Reflect.apply(r18, r8, [r16]);
            r16 = r16.subscribeLiveSteps;
            r16 = Reflect.apply(r19, r22, [r16, r24, r24]);
            r14[5] = r16;
            r24 = r15.default;
            r22 = r24.useMemo;
            r19 = [];
            r19[0] = r16;
            r16 = make28449(r14);
            r32 = Reflect.apply(r22, r24, [r16, r19]);
            r14[6] = r32;
            r22 = r15.default;
            r16 = r22.useRef;
            r19 = "";
            r16 = Reflect.apply(r16, r22, [r19]);
            r14[7] = r16;
            r22 = r32.length;
            r6 = 0;
            r11 = r22 > r6;
            if (!r11) { block = 338; continue; }
            r16 = r16.current;
            r11 = r16 !== r28;
          case 338:
            r34 = r15.default;
            r24 = r34.useEffect;
            r22 = [];
            r22[0] = r28;
            r16 = r32.length;
            r22[1] = r16;
            r16 = make28450(r14);
            r16 = Reflect.apply(r24, r34, [r16, r22]);
            r16 = r17[9];
            r16 = Reflect.apply(r18, r8, [r16]);
            r16 = r16.useStreamDraft;
            r16 = Reflect.apply(r16, r8, [r28]);
            r37 = r16.text;
            r34 = r16.reasoning;
            r24 = r16.toolCalls;
            r16 = r17[10];
            r16 = Reflect.apply(r18, r8, [r16]);
            r16 = r16.useStreamRevealGate;
            r16 = Reflect.apply(r16, r8, [r28, r45]);
            r16 = r17[10];
            r16 = Reflect.apply(r18, r8, [r16]);
            r16 = r16.useStreamReveal;
            r42 = Reflect.apply(r16, r8, [r28]);
            r12 = null;
            r7 = r42 == r12;
            r22 = void 0;
            if (r7) { block = 470; continue; }
            r22 = r42.text;
          case 470:
            if (!(r22 == r12)) { block = 477; continue; }
            r22 = r37;
          case 477:
            r16 = r35;
            if (r35) { block = 486; continue; }
            r16 = r45;
          case 486:
            if (!r16) { block = 502; continue; }
            r38 = r41.role;
            r36 = "assistant";
            r16 = r38 === r36;
          case 502:
            if (!r16) { block = 514; continue; }
            r36 = r37.length;
            r16 = r36 > r6;
          case 514:
            if (!r16) { block = 1269; continue; }
            r36 = r41.text;
            r38 = r36.length;
            r7 = r6 < r38;
            r4 = 0;
            if (!r7) { block = 693; continue; }
            r39 = r36[0];
            r47 = " ";
            r7 = r39 === r47;
            if (r7) { block = 565; continue; }
            r38 = "\n";
            r7 = r39 === r38;
          case 565:
            if (r7) { block = 578; continue; }
            r38 = "\r";
            r7 = r39 === r38;
          case 578:
            if (r7) { block = 591; continue; }
            r38 = "\t";
            r7 = r39 === r38;
          case 591:
            if (r7) { block = 602; continue; }
            r38 = " ";
            r7 = r39 === r38;
          case 602:
            r43 = " ";
            r40 = "\t";
            r39 = "\r";
            r38 = "\n";
            r2 = 1;
            r0 = 0;
            r4 = 0;
            if (!r7) { block = 693; continue; }
          case 632:
            r1 = r0 + r2;
            r48 = r36.length;
            r4 = r1;
            if (!(r1 < r48)) { block = 693; continue; }
            r48 = r36[r1];
            r7 = r48 === r47;
            if (r7) { block = 663; continue; }
            r7 = r48 === r38;
          case 663:
            if (r7) { block = 670; continue; }
            r7 = r48 === r39;
          case 670:
            if (r7) { block = 677; continue; }
            r7 = r48 === r40;
          case 677:
            if (r7) { block = 684; continue; }
            r7 = r48 === r43;
          case 684:
            r0 = r1;
            r4 = r0;
            if (r7) { block = 632; continue; }
          case 693:
            r50 = r36.length;
            r38 = r50;
            if (!(r50 > r4)) { block = 864; continue; }
            r0 = 1;
            r2 = r50 - r0;
            r40 = r36[r2];
            r49 = " ";
            r7 = r40 === r49;
            if (r7) { block = 738; continue; }
            r39 = "\n";
            r7 = r40 === r39;
          case 738:
            if (r7) { block = 751; continue; }
            r39 = "\r";
            r7 = r40 === r39;
          case 751:
            if (r7) { block = 764; continue; }
            r39 = "\t";
            r7 = r40 === r39;
          case 764:
            if (r7) { block = 775; continue; }
            r39 = " ";
            r7 = r40 === r39;
          case 775:
            r48 = " ";
            r47 = "\t";
            r43 = "\r";
            r40 = "\n";
            r39 = r50;
            r38 = r39;
            if (!r7) { block = 864; continue; }
          case 804:
            r2 = r39 - r0;
            r38 = r2;
            if (!(r4 < r2)) { block = 864; continue; }
            r1 = r2 - r0;
            r50 = r36[r1];
            r7 = r50 === r49;
            if (r7) { block = 834; continue; }
            r7 = r50 === r40;
          case 834:
            if (r7) { block = 841; continue; }
            r7 = r50 === r43;
          case 841:
            if (r7) { block = 848; continue; }
            r7 = r50 === r47;
          case 848:
            if (r7) { block = 855; continue; }
            r7 = r50 === r48;
          case 855:
            r39 = r2;
            r38 = r39;
            if (r7) { block = 804; continue; }
          case 864:
            r39 = r37.length;
            r7 = r6 < r39;
            r5 = 0;
            if (!r7) { block = 1032; continue; }
            r40 = r37[0];
            r48 = " ";
            r7 = r40 === r48;
            if (r7) { block = 904; continue; }
            r39 = "\n";
            r7 = r40 === r39;
          case 904:
            if (r7) { block = 917; continue; }
            r39 = "\r";
            r7 = r40 === r39;
          case 917:
            if (r7) { block = 930; continue; }
            r39 = "\t";
            r7 = r40 === r39;
          case 930:
            if (r7) { block = 941; continue; }
            r39 = " ";
            r7 = r40 === r39;
          case 941:
            r47 = " ";
            r43 = "\t";
            r40 = "\r";
            r39 = "\n";
            r2 = 1;
            r0 = 0;
            r5 = 0;
            if (!r7) { block = 1032; continue; }
          case 971:
            r1 = r0 + r2;
            r49 = r37.length;
            r5 = r1;
            if (!(r1 < r49)) { block = 1032; continue; }
            r49 = r37[r1];
            r7 = r49 === r48;
            if (r7) { block = 1002; continue; }
            r7 = r49 === r39;
          case 1002:
            if (r7) { block = 1009; continue; }
            r7 = r49 === r40;
          case 1009:
            if (r7) { block = 1016; continue; }
            r7 = r49 === r43;
          case 1016:
            if (r7) { block = 1023; continue; }
            r7 = r49 === r47;
          case 1023:
            r0 = r1;
            r5 = r0;
            if (r7) { block = 971; continue; }
          case 1032:
            r51 = r37.length;
            r39 = r51;
            if (!(r51 > r5)) { block = 1203; continue; }
            r0 = 1;
            r2 = r51 - r0;
            r43 = r37[r2];
            r50 = " ";
            r7 = r43 === r50;
            if (r7) { block = 1077; continue; }
            r40 = "\n";
            r7 = r43 === r40;
          case 1077:
            if (r7) { block = 1090; continue; }
            r40 = "\r";
            r7 = r43 === r40;
          case 1090:
            if (r7) { block = 1103; continue; }
            r40 = "\t";
            r7 = r43 === r40;
          case 1103:
            if (r7) { block = 1114; continue; }
            r40 = " ";
            r7 = r43 === r40;
          case 1114:
            r49 = " ";
            r48 = "\t";
            r47 = "\r";
            r43 = "\n";
            r40 = r51;
            r39 = r40;
            if (!r7) { block = 1203; continue; }
          case 1143:
            r2 = r40 - r0;
            r39 = r2;
            if (!(r5 < r2)) { block = 1203; continue; }
            r1 = r2 - r0;
            r51 = r37[r1];
            r7 = r51 === r50;
            if (r7) { block = 1173; continue; }
            r7 = r51 === r43;
          case 1173:
            if (r7) { block = 1180; continue; }
            r7 = r51 === r47;
          case 1180:
            if (r7) { block = 1187; continue; }
            r7 = r51 === r48;
          case 1187:
            if (r7) { block = 1194; continue; }
            r7 = r51 === r49;
          case 1194:
            r40 = r2;
            r39 = r40;
            if (r7) { block = 1143; continue; }
          case 1203:
            r1 = r39 - r5;
            r0 = r4 + r1;
            r9 = r0 > r38;
            r7 = false;
            if (r9) { block = 1266; continue; }
            r2 = 1;
            r7 = true;
            r0 = 0;
            if (!(r0 < r1)) { block = 1266; continue; }
          case 1231:
            r3 = r4 + r0;
            r39 = r36[r3];
            r3 = r5 + r0;
            r38 = r37[r3];
            r3 = r0;
            r7 = false;
            if (!(r39 === r38)) { block = 1266; continue; }
            r0 = r3 + r2;
            r7 = true;
            if (r0 < r1) { block = 1231; continue; }
          case 1266:
            r16 = r7;
          case 1269:
            r40 = r19;
            if (r16) { block = 1278; continue; }
            r40 = r22;
          case 1278:
            r36 = r35;
            if (r35) { block = 1288; continue; }
            r36 = r42 !== r12;
          case 1288:
            if (!r36) { block = 1316; continue; }
            r19 = r16;
            if (!r19) { block = 1301; continue; }
            r19 = r34 === r12;
          case 1301:
            if (!r19) { block = 1313; continue; }
            r24 = r24.length;
            r19 = r24 === r6;
          case 1313:
            r36 = !r19;
          case 1316:
            r38 = r45;
            if (!r45) { block = 1335; continue; }
            r19 = globalThis;
            r19 = H.globalValue("Boolean");
            r38 = Reflect.apply(r19, r8, [r22]);
          case 1335:
            if (!r38) { block = 1341; continue; }
            r38 = !r16;
          case 1341:
            r16 = globalThis;
            r19 = H.globalValue("Boolean");
            r24 = Reflect.apply(r19, r8, [r40]);
            if (r24) { block = 1389; continue; }
            r22 = r41.role;
            r19 = "user";
            r7 = r22 !== r19;
            if (!r7) { block = 1386; continue; }
            r22 = r41.role;
            r19 = "none";
            r7 = r22 !== r19;
          case 1386:
            r24 = r7;
          case 1389:
            r19 = "requested";
            if (r44 === r19) { block = 1446; continue; }
            r19 = "alive";
            if (r44 === r19) { block = 1435; continue; }
            r19 = "unknown";
            if (r44 === r19) { block = 1424; continue; }
            r19 = "chat.stream.stopped";
            r43 = Reflect.apply(r21, r8, [r19]);
            block = 1433; continue;
          case 1424:
            r19 = "chat.stream.stopUnconfirmed";
            r43 = Reflect.apply(r21, r8, [r19]);
          case 1433:
            block = 1444; continue;
          case 1435:
            r19 = "chat.stream.stopStillRunning";
            r43 = Reflect.apply(r21, r8, [r19]);
          case 1444:
            block = 1455; continue;
          case 1446:
            r19 = "chat.stream.stopRequested";
            r43 = Reflect.apply(r21, r8, [r19]);
          case 1455:
            r37 = r45;
            if (r37) { block = 1469; continue; }
            r19 = "idle";
            r37 = r44 !== r19;
          case 1469:
            r39 = r15.default;
            r34 = r39.useSyncExternalStore;
            r19 = r17[11];
            r19 = Reflect.apply(r18, r8, [r19]);
            r22 = r19.subscribeSendAwaiting;
            r21 = make28452(r14);
            r19 = make28451(r14);
            r22 = Reflect.apply(r34, r39, [r22, r19, r21]);
            r14[8] = r22;
            r34 = r15.default;
            r21 = r34.useState;
            r19 = make28453(r8);
            r19 = Reflect.apply(r21, r34, [r19]);
            r39 = r19;
            r21 = H.begin(r39);
            r19 = r39;
            step = H.next(r21); if (step) { r34 = step.value; } else { r21 = r34 = void 0; };
            r19 = r21;
            r7 = r19 === r8;
            r19 = void 0;
            if (r7) { block = 1564; continue; }
            r19 = r34;
          case 1564:
            r14[9] = r19;
            r34 = void 0;
            if (r7) { block = 1598; continue; }
            step = H.next(r21); if (step) { r39 = step.value; } else { r21 = r39 = void 0; };
            r47 = r21;
            r9 = r47 === r8;
            r34 = void 0;
            r7 = r9;
            if (r9) { block = 1598; continue; }
            r34 = r39;
            r7 = r9;
          case 1598:
            r14[10] = r34;
            if (r7) { block = 1608; continue; }
            H.close(r21, false);
          case 1608:
            r39 = r15.default;
            r34 = r39.useMemo;
            r21 = [];
            r21[0] = r35;
            r21[1] = r45;
            r21[2] = r44;
            r21[3] = r22;
            r21[4] = r41;
            r21[5] = r19;
            r19 = make28454(r14);
            r34 = Reflect.apply(r34, r39, [r19, r21]);
            r14[11] = r34;
            r41 = r15.default;
            r39 = r41.useEffect;
            r21 = [];
            r21[0] = r22;
            r19 = make28455(r14);
            r19 = Reflect.apply(r39, r41, [r19, r21]);
            r21 = r15.default;
            r19 = r21.useEffect;
            r15 = [];
            r15[0] = r34;
            r15[1] = r22;
            r14 = make28456(r14);
            r14 = Reflect.apply(r19, r21, [r14, r15]);
            r21 = r20[6];
            r15 = r21.jsxs;
            r14 = r21.Fragment;
            r22 = r21.jsx;
            r19 = r17[12];
            r19 = Reflect.apply(r18, r8, [r19]);
            r19 = r19.SpringFold;
            if (r36) { block = 1763; continue; }
            r36 = r38;
          case 1763:
            if (!r36) { block = 1777; continue; }
            r16 = H.globalValue("Boolean");
            r36 = Reflect.apply(r16, r8, [r40]);
          case 1777:
            r16 = {open: null, snapClose: true, children: null};
            r16.open = r36;
            r39 = r21.jsx;
            r36 = r17[13];
            r36 = Reflect.apply(r18, r8, [r36]);
            r38 = r36.DraftBubble;
            r36 = {text: null, caret: null};
            r36.text = r40;
            r40 = r35;
            if (r35) { block = 1843; continue; }
            r7 = r42 == r12;
            r41 = void 0;
            if (r7) { block = 1837; continue; }
            r41 = r42.pending;
          case 1837:
            r7 = true;
            r40 = r41 === r7;
          case 1843:
            r36.caret = r40;
            r36 = Reflect.apply(r39, r8, [r38, r36]);
            r16.children = r36;
            r19 = Reflect.apply(r22, r8, [r19, r16]);
            r16 = [];
            r16[0] = r19;
            r36 = r21.jsx;
            r19 = r17[12];
            r19 = Reflect.apply(r18, r8, [r19]);
            r22 = r19.SpringFold;
            r19 = {open: null, children: null};
            r19.open = r37;
            r39 = r21.jsx;
            r37 = r20[3];
            r38 = r37.View;
            r37 = {style: null, children: null};
            r44 = r20[7];
            r41 = r44.stoppedChip;
            r40 = [];
            r40[0] = r41;
            r41 = {backgroundColor: null};
            r42 = r46.surface;
            r41.backgroundColor = r42;
            r40[1] = r41;
            r37.style = r40;
            r42 = r21.jsx;
            r40 = r20[5];
            r41 = r40.default;
            r40 = {style: null, children: null};
            r45 = r44.stoppedChipText;
            r44 = [];
            r44[0] = r45;
            r45 = {color: null};
            r46 = r46.textMuted;
            r45.color = r46;
            r44[1] = r45;
            r40.style = r44;
            r40.children = r43;
            r40 = Reflect.apply(r42, r8, [r41, r40]);
            r37.children = r40;
            r37 = Reflect.apply(r39, r8, [r38, r37]);
            r19.children = r37;
            r19 = Reflect.apply(r36, r8, [r22, r19]);
            r16[1] = r19;
            r19 = r21.jsx;
            r17 = r17[12];
            r17 = Reflect.apply(r18, r8, [r17]);
            r18 = r17.SpringFold;
            r22 = r35;
            if (r22) { block = 2083; continue; }
            r22 = r34 !== r12;
          case 2083:
            r17 = {open: null, anchor: "bottom", snapClose: true, instant: null, children: null};
            r17.open = r22;
            r17.instant = r23;
            r22 = r21.jsx;
            r20 = r20[4];
            r21 = r20.default;
            r20 = {running: null, awaiting: null, startMs: null, covered: null, steps: null, processExpanded: null, onToggleProcess: null, api: null, sessionId: null, deviceId: null, linkDown: null, address: null, divider: null, facts: null, instant: null};
            r20.running = r35;
            r20.awaiting = r34;
            r20.startMs = r33;
            r20.covered = r23;
            r20.steps = r32;
            r20.processExpanded = r31;
            r20.onToggleProcess = r30;
            r20.api = r29;
            r20.sessionId = r28;
            r20.deviceId = r27;
            r20.linkDown = r26;
            r20.address = r25;
            r20.divider = r24;
            r20.facts = r13;
            if (r23) { block = 2187; continue; }
            r23 = r11;
          case 2187:
            r13 = {children: null};
            r20.instant = r23;
            r20 = Reflect.apply(r22, r8, [r21, r20]);
            r17.children = r20;
            r17 = Reflect.apply(r19, r8, [r18, r17]);
            r16[2] = r17;
            r13.children = r16;
            r13 = Reflect.apply(r15, r8, [r14, r13]);
            return r13;
        }
      }
    }, env);
  }

  // F28448
  function make28448(env) {
    return H.capture(function fn28448() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_liveStepsSnapshot = value4.liveStepsSnapshot;
      const value5 = env[4];
      return get_liveStepsSnapshot(value5);
    }, env);
  }

  // F28449
  function make28449(env) {
    return H.capture(function fn28449() {
      const value = env[5];
      const get_map = value.map;
      const value2 = make34809(void 0);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F28450
  function make28450(env) {
    return H.capture(function fn28450() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[6];
      r3 = r3.length;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r3 = r2[7];
        r2 = r2[4];
        r3.current = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28451
  function make28451(env) {
    return H.capture(function fn28451() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_sendAwaitingOf = value4.sendAwaitingOf;
      const value5 = env[4];
      return get_sendAwaitingOf(value5);
    }, env);
  }

  // F28452
  function make28452(env) {
    return H.capture(function fn28452() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_sendAwaitingOf = value4.sendAwaitingOf;
      const value5 = env[4];
      return get_sendAwaitingOf(value5);
    }, env);
  }

  // F28453
  function make28453(env) {
    return H.capture(function fn28453() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  // F28454
  function make28454(env) {
    return H.capture(function fn28454() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_awaitingPhaseOf = value4.awaitingPhaseOf;
      const value5 = {running: null, interrupted: null, stopAck: null, entry: null, tail: null, now: null};
      const value6 = env[3];
      value5.running = value6;
      const value7 = env[0];
      value5.interrupted = value7;
      const value8 = env[1];
      value5.stopAck = value8;
      const value9 = env[8];
      value5.entry = value9;
      const value10 = env[2];
      value5.tail = value10;
      const value11 = env[9];
      value5.now = value11;
      return get_awaitingPhaseOf(value5);
    }, env);
  }

  // F28455
  function make28455(env) {
    return H.capture(function fn28455() {
      const value = env[10];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value(value2);
      return void 0;
    }, env);
  }

  // F28456
  function make28456(env) {
    return H.capture(function fn28456() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[11];
            if (!r2) { block = 17; continue; }
            r4 = r3[8];
            if (r4) { block = 21; continue; }
          case 17:
            r1 = void 0;
            return r1;
          case 21:
            r2 = env.p;
            r5 = r2[0];
            r2 = r2[1];
            r2 = r2[11];
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, [r2]);
            r5 = r2.SEND_AWAITING_TTL_MS;
            r2 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            r4 = r4.at;
            r4 = r6 - r4;
            r5 = r5 - r4;
            r0 = 0;
            if (r5 <= r0) { block = 123; continue; }
            r4 = H.scope(env);
            r6 = H.globalValue("setTimeout");
            r0 = 100;
            r0 = r5 + r0;
            r5 = make34810(r3);
            r5 = Reflect.apply(r6, r1, [r5, r0]);
            r4[0] = r5;
            r4 = make34811(r4);
            return r4;
          case 123:
            r3 = r3[10];
            r4 = H.globalValue("Date");
            r2 = r4.now;
            r2 = Reflect.apply(r2, r4, []);
            r2 = Reflect.apply(r3, r1, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F34809
  function make34809(env) {
    return H.capture(function fn34809(arg1) {
      return arg1.step;
    }, env);
  }

  // F34810
  function make34810(env) {
    return H.capture(function fn34810() {
      const value = env[10];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      return value(value2);
    }, env);
  }

  // F34811
  function make34811(env) {
    return H.capture(function fn34811() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make2692(void 0);
};
