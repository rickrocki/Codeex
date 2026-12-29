// Metro 2817 · InputPopover
module.exports = function(H) {
  // F2818
  function make2818(env) {
    return H.capture(function module2817(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[15] = make18404(scope);
      scope[16] = make18406(void 0);
      scope[17] = make18407(void 0);
      scope[18] = make18408(void 0);
      scope[19] = make18409(void 0);
      scope[20] = make18410(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COMMAND_MENU_MAX_HEIGHT = void 0;
      exports.default = make18405(scope);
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
      const value8 = dependencies[2];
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
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      exports.COMMAND_MENU_MAX_HEIGHT = 360;
      scope[9] = 360;
      const value19 = [true, false];
      scope[10] = value19;
      scope[11] = 14;
      scope[12] = 22;
      scope[13] = 150;
      const value20 = {code: "(function InputPopoverTsx1(){let[progress,ROW_SLIDE]=this.__closure;return{opacity:progress.value,transform:[{translateX:ROW_SLIDE*(1-progress.value)}]};})"};
      scope[14] = value20;
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {commandMenu: null, commandScroll: null, mentionScroll: null, commandRow: null, commandRowLocked: null, commandSectionHeader: null, commandLabelGroup: null, commandName: null, commandId: null, commandRowDescription: null, commandDescription: null, emptyText: null, measureBox: null, measureRow: null, rightControls: null, recentPhotoChip: null, recentPhotoLabel: null, segmented: null, segment: null, segmentLabel: null, mentionHeader: null, mentionName: null};
      const value22 = {padding: 4};
      value21.commandMenu = value22;
      const value23 = {maxHeight: 360};
      value21.commandScroll = value23;
      const value24 = {maxHeight: 320};
      value21.mentionScroll = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 10, minHeight: 36, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8};
      value21.commandRow = value25;
      const value26 = {opacity: 0.45};
      value21.commandRowLocked = value26;
      const value27 = {fontSize: 11, fontWeight: "600", paddingHorizontal: 10, paddingTop: 8, paddingBottom: 2};
      value21.commandSectionHeader = value27;
      const value28 = {flexDirection: "row", alignItems: "baseline", gap: 6, flexGrow: 1, flexShrink: 0, flexBasis: "auto", minWidth: 0};
      value21.commandLabelGroup = value28;
      const value29 = {fontSize: 14, fontWeight: "600", flexShrink: 1, minWidth: 0};
      value21.commandName = value29;
      const value30 = {fontSize: 12, flexShrink: 1, minWidth: 0};
      value21.commandId = value30;
      const value31 = {};
      const value32 = dependencies[17];
      const imported13 = metroRequire(value32);
      const get_TYPE_SCALE = imported13.TYPE_SCALE;
      const get_label = get_TYPE_SCALE.label;
      H.spread(value31, get_label);
      H.own(value31, "flexShrink", 1);
      H.own(value31, "textAlign", "right");
      value21.commandRowDescription = value31;
      const value33 = {fontSize: 12, flex: 1};
      value21.commandDescription = value33;
      const value34 = {fontSize: 12, padding: 10};
      value21.emptyText = value34;
      const value35 = {position: "absolute", left: 0, top: 0, opacity: 0};
      value21.measureBox = value35;
      const value36 = {alignSelf: "flex-start"};
      value21.measureRow = value36;
      const value37 = {flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 0};
      value21.rightControls = value37;
      const value38 = {minHeight: 20, borderRadius: 6, borderWidth: null, alignItems: "center", justifyContent: "center", paddingHorizontal: 5};
      const get_StyleSheet2 = imported7.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value38.borderWidth = get_hairlineWidth;
      value21.recentPhotoChip = value38;
      const value39 = {fontSize: 11, fontWeight: "600"};
      value21.recentPhotoLabel = value39;
      const value40 = {flexDirection: "row", gap: 2, padding: 2, borderRadius: 8, borderWidth: null};
      const get_StyleSheet3 = imported7.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value40.borderWidth = get_hairlineWidth2;
      value21.segmented = value40;
      const value41 = {minHeight: 20, borderRadius: 6, alignItems: "center", justifyContent: "center", paddingHorizontal: 5};
      value21.segment = value41;
      const value42 = {fontSize: 11, fontWeight: "600"};
      value21.segmentLabel = value42;
      const value43 = {fontSize: 11, fontWeight: "600", paddingHorizontal: 10, paddingTop: 8, paddingBottom: 2};
      value21.mentionHeader = value43;
      const value44 = {fontSize: 13, fontWeight: "500", flex: 1, minWidth: 0};
      value21.mentionName = value44;
      const value45 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[21] = value45;
      return void 0;
    }, env);
  }

  // F18404 · LauncherRow
  function make18404(env) {
    return H.capture(function LauncherRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r12 = H.scope(env);
            r7 = arg1;
            r5 = r9[0];
            r4 = r9[1];
            r6 = r4[9];
            r2 = void 0;
            r6 = Reflect.apply(r5, r2, [r6]);
            r6 = r6.c;
            r0 = 9;
            r6 = Reflect.apply(r6, r2, [r0]);
            r16 = r7.index;
            r12[0] = r16;
            r15 = r7.open;
            r12[1] = r15;
            r8 = r7.children;
            r4 = r4[10];
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r4.useReduceMotionPreference;
            r14 = Reflect.apply(r4, r2, []);
            r12[2] = r14;
            r5 = r9[4];
            r4 = r5.useSharedValue;
            r0 = 0;
            r4 = Reflect.apply(r4, r2, [r0]);
            r12[3] = r4;
            r7 = r9[3];
            r10 = r7.useRef;
            r1 = false;
            r10 = Reflect.apply(r10, r2, [r1]);
            r12[4] = r10;
            r10 = r6[0];
            if (!(r10 === r16)) { block = 170; continue; }
            r10 = r6[1];
            if (!(r10 === r15)) { block = 170; continue; }
            r10 = r6[2];
            if (!(r10 === r4)) { block = 170; continue; }
            r10 = r6[3];
            if (!(r10 === r14)) { block = 170; continue; }
            r11 = r6[4];
            r10 = r6[5];
            block = 240; continue;
          case 170:
            r12 = make29208(r12);
            r13 = [];
            r13[0] = r15;
            r13[1] = r16;
            r13[2] = r4;
            r13[3] = r14;
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r15;
            r0 = 2;
            r6[r0] = r4;
            r0 = 3;
            r6[r0] = r14;
            r0 = 4;
            r6[r0] = r12;
            r0 = 5;
            r6[r0] = r13;
            r10 = r13;
            r11 = r12;
          case 240:
            r7 = r7.useEffect;
            r7 = Reflect.apply(r7, r2, [r11, r10]);
            r7 = r5.useAnimatedStyle;
            r11 = r9[14];
            r10 = [];
            r10[0] = r11;
            r10[1] = r4;
            r1 = r9[11];
            r10[2] = r1;
            r4 = H.scope(null);
            r4[0] = r2;
            r4[1] = r2;
            r14 = r10;
            r11 = H.begin(r14);
            r10 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r10 = r11;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 323; continue; }
            r10 = r12;
          case 323:
            r13 = void 0;
            if (r1) { block = 356; continue; }
            r12 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r3 = r15 === r2;
            r13 = void 0;
            r1 = r3;
            if (r3) { block = 356; continue; }
            r13 = r12;
            r1 = r3;
          case 356:
            r4[0] = r13;
            r12 = void 0;
            if (r1) { block = 390; continue; }
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r15 = r11;
            r3 = r15 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 390; continue; }
            r12 = r14;
            r1 = r3;
          case 390:
            r4[1] = r12;
            if (r1) { block = 400; continue; }
            H.close(r11, false);
          case 400:
            r4 = make35162(r4);
            r11 = [];
            r11[0] = r13;
            r11[1] = r12;
            r4.__closure = r11;
            r0 = 8217616770642.0;
            r4.__workletHash = r0;
            r4.__initData = r10;
            r7 = Reflect.apply(r7, r2, [r4]);
            r4 = r6[6];
            if (!(r4 === r8)) { block = 472; continue; }
            r4 = r6[7];
            if (!(r4 === r7)) { block = 472; continue; }
            r4 = r6[8];
            block = 535; continue;
          case 472:
            r9 = r9[8];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r7;
            r0 = 8;
            r6[r0] = r5;
            r4 = r5;
          case 535:
            return r4;
        }
      }
    }, env);
  }

  // F18405 · InputPopover
  function make18405(env) {
    return H.capture(function InputPopover(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r9 = H.scope(env);
            r4 = arg1;
            r16 = r5[0];
            r7 = r5[1];
            r6 = r7[9];
            r1 = void 0;
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.c;
            r0 = 36;
            r6 = Reflect.apply(r6, r1, [r0]);
            r24 = r4.menuVisible;
            r9[0] = r24;
            r20 = r4.sections;
            r9[1] = r20;
            r29 = r4.launcherEmpty;
            r9[2] = r29;
            r30 = r4.commandCount;
            r9[3] = r30;
            r15 = r4.anchor;
            r14 = r4.attachAnchor;
            r12 = r4.onClose;
            r22 = r4.onPressEntry;
            r9[4] = r22;
            r11 = r4.onToggleEntry;
            r9[5] = r11;
            r10 = r4.onToggleRecentPhoto;
            r9[6] = r10;
            r25 = r4.mentionVisible;
            r9[7] = r25;
            r26 = r4.mentionRows;
            r9[8] = r26;
            r27 = r4.mentionLoading;
            r9[9] = r27;
            r28 = r4.mentionError;
            r9[10] = r28;
            r23 = r4.onChooseMention;
            r9[11] = r23;
            r8 = r4.fanLauncher;
            r9[12] = r8;
            r4 = r7[11];
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.useT;
            r19 = Reflect.apply(r4, r1, []);
            r9[13] = r19;
            r4 = r7[12];
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r18 = r4.colors;
            r9[14] = r18;
            r4 = r7[13];
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.useWindowSize;
            r4 = Reflect.apply(r4, r1, []);
            r17 = r4.width;
            r9[15] = r17;
            r21 = r6[0];
            r4 = globalThis;
            r31 = H.globalValue("Symbol");
            r13 = r31.for;
            r32 = "react.memo_cache_sentinel";
            r13 = Reflect.apply(r13, r31, [r32]);
            if (r21 === r13) { block = 302; continue; }
            r31 = r6[0];
            block = 332; continue;
          case 302:
            r13 = H.globalValue("Map");
            r21 = void 0;
            r37 = r21;
            r13 = Reflect.construct(r13, []);
            r13 = H.isObject(r13) ? r13 : r21;
            r0 = 0;
            r6[r0] = r13;
            r31 = r13;
          case 332:
            r13 = r5[3];
            r21 = r13.useRef;
            r21 = Reflect.apply(r21, r1, [r31]);
            r9[16] = r21;
            r13 = r13.useState;
            r0 = 0;
            r13 = Reflect.apply(r13, r1, [r0]);
            r33 = r13;
            r21 = H.begin(r33);
            r13 = r33;
            step = H.next(r21); if (step) { r31 = step.value; } else { r21 = r31 = void 0; };
            r13 = r21;
            r2 = r13 === r1;
            r13 = void 0;
            if (r2) { block = 390; continue; }
            r13 = r31;
          case 390:
            r31 = void 0;
            if (r2) { block = 420; continue; }
            step = H.next(r21); if (step) { r33 = step.value; } else { r21 = r33 = void 0; };
            r34 = r21;
            r3 = r34 === r1;
            r31 = void 0;
            r2 = r3;
            if (r3) { block = 420; continue; }
            r31 = r33;
            r2 = r3;
          case 420:
            r9[17] = r31;
            if (r2) { block = 430; continue; }
            H.close(r21, false);
          case 430:
            r21 = r6[1];
            r31 = H.globalValue("Symbol");
            r4 = r31.for;
            r4 = Reflect.apply(r4, r31, [r32]);
            if (r21 === r4) { block = 460; continue; }
            r4 = r6[1];
            block = 475; continue;
          case 460:
            r21 = make29209(r9);
            r0 = 1;
            r6[r0] = r21;
            r4 = r21;
          case 475:
            r9[18] = r4;
            r4 = r6[2];
            if (!(r4 === r11)) { block = 509; continue; }
            r4 = r6[3];
            if (!(r4 === r10)) { block = 509; continue; }
            r4 = r6[4];
            if (!(r4 === r18)) { block = 509; continue; }
            r21 = r6[5];
            block = 545; continue;
          case 509:
            r4 = make29210(r9);
            r0 = 2;
            r6[r0] = r11;
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r18;
            r0 = 5;
            r6[r0] = r4;
            r21 = r4;
          case 545:
            r9[19] = r21;
            if (r8) { block = 967; continue; }
            r11 = r24;
            if (r11) { block = 564; continue; }
            r11 = r25;
          case 564:
            r4 = r6[14];
            if (!(r4 === r30)) { block = 682; continue; }
            r4 = r6[15];
            if (!(r4 === r29)) { block = 682; continue; }
            r4 = r6[16];
            if (!(r4 === r28)) { block = 682; continue; }
            r4 = r6[17];
            if (!(r4 === r27)) { block = 682; continue; }
            r4 = r6[18];
            if (!(r4 === r26)) { block = 682; continue; }
            r4 = r6[19];
            if (!(r4 === r25)) { block = 682; continue; }
            r4 = r6[20];
            if (!(r4 === r24)) { block = 682; continue; }
            r4 = r6[21];
            if (!(r4 === r23)) { block = 682; continue; }
            r4 = r6[22];
            if (!(r4 === r22)) { block = 682; continue; }
            r4 = r6[23];
            if (!(r4 === r21)) { block = 682; continue; }
            r4 = r6[24];
            if (!(r4 === r20)) { block = 682; continue; }
            r4 = r6[25];
            if (!(r4 === r19)) { block = 682; continue; }
            r4 = r6[26];
            if (!(r4 === r18)) { block = 682; continue; }
            r4 = r6[27];
            if (!(r4 === r17)) { block = 682; continue; }
            r10 = r6[28];
            block = 795; continue;
          case 682:
            r4 = make29212(r9);
            r0 = 14;
            r6[r0] = r30;
            r0 = 15;
            r6[r0] = r29;
            r0 = 16;
            r6[r0] = r28;
            r0 = 17;
            r6[r0] = r27;
            r0 = 18;
            r6[r0] = r26;
            r0 = 19;
            r6[r0] = r25;
            r0 = 20;
            r6[r0] = r24;
            r0 = 21;
            r6[r0] = r23;
            r0 = 22;
            r6[r0] = r22;
            r0 = 23;
            r6[r0] = r21;
            r0 = 24;
            r6[r0] = r20;
            r0 = 25;
            r6[r0] = r19;
            r0 = 26;
            r6[r0] = r18;
            r0 = 27;
            r6[r0] = r17;
            r0 = 28;
            r6[r0] = r4;
            r10 = r4;
          case 795:
            r4 = r6[29];
            if (!(r4 === r15)) { block = 849; continue; }
            r4 = r6[30];
            if (!(r4 === r14)) { block = 849; continue; }
            r4 = r6[31];
            if (!(r4 === r13)) { block = 849; continue; }
            r4 = r6[32];
            if (!(r4 === r12)) { block = 849; continue; }
            r4 = r6[33];
            if (!(r4 === r11)) { block = 849; continue; }
            r4 = r6[34];
            if (!(r4 === r10)) { block = 849; continue; }
            r4 = r6[35];
            block = 965; continue;
          case 849:
            r17 = r5[8];
            r17 = r17.jsx;
            r7 = r7[16];
            r7 = Reflect.apply(r16, r1, [r7]);
            r16 = r7.ComposerPopover;
            r7 = {anchor: null, attachAnchor: null, contentWidth: null, open: null, onClose: null, children: null};
            r7.anchor = r15;
            r7.attachAnchor = r14;
            r7.contentWidth = r13;
            r7.open = r11;
            r7.onClose = r12;
            r7.children = r10;
            r7 = Reflect.apply(r17, r1, [r16, r7]);
            r0 = 29;
            r6[r0] = r15;
            r0 = 30;
            r6[r0] = r14;
            r0 = 31;
            r6[r0] = r13;
            r0 = 32;
            r6[r0] = r12;
            r0 = 33;
            r6[r0] = r11;
            r0 = 34;
            r6[r0] = r10;
            r0 = 35;
            r6[r0] = r7;
            r4 = r7;
          case 965:
            return r4;
          case 967:
            r4 = r6[6];
            if (!(r4 === r8)) { block = 981; continue; }
            r7 = r6[7];
            block = 1014; continue;
          case 981:
            r10 = r8.onPickMedia;
            r4 = void 0;
            if (!r10) { block = 997; continue; }
            r4 = make29211(r9);
          case 997:
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r4;
            r7 = r4;
          case 1014:
            r9 = r6[8];
            r4 = r8.anchor;
            if (!(r9 === r4)) { block = 1087; continue; }
            r9 = r6[9];
            r4 = r8.onClose;
            if (!(r9 === r4)) { block = 1087; continue; }
            r9 = r6[10];
            r4 = r8.onPickFile;
            if (!(r9 === r4)) { block = 1087; continue; }
            r9 = r6[11];
            r4 = r8.open;
            if (!(r9 === r4)) { block = 1087; continue; }
            r4 = r6[12];
            if (!(r4 === r7)) { block = 1087; continue; }
            r4 = r6[13];
            block = 1234; continue;
          case 1087:
            r9 = r5[8];
            r10 = r9.jsx;
            r5 = r5[6];
            r9 = r5.default;
            r5 = {open: null, anchor: null, onClose: null, onPickMedia: null, onPickFile: null};
            r11 = r8.open;
            r5.open = r11;
            r11 = r8.anchor;
            r5.anchor = r11;
            r11 = r8.onClose;
            r5.onClose = r11;
            r5.onPickMedia = r7;
            r11 = r8.onPickFile;
            r5.onPickFile = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r9 = r8.anchor;
            r0 = 8;
            r6[r0] = r9;
            r9 = r8.onClose;
            r0 = 9;
            r6[r0] = r9;
            r9 = r8.onPickFile;
            r0 = 10;
            r6[r0] = r9;
            r8 = r8.open;
            r0 = 11;
            r6[r0] = r8;
            r0 = 12;
            r6[r0] = r7;
            r0 = 13;
            r6[r0] = r5;
            r4 = r5;
          case 1234:
            return r4;
        }
      }
    }, env);
  }

  // F18406 · _temp5
  function make18406(env) {
    return H.capture(function _temp5(arg1, arg2) {
      const get_entries = arg2.entries;
      const get_length = get_entries.length;
      return arg1 + get_length;
    }, env);
  }

  // F18407 · _temp4
  function make18407(env) {
    return H.capture(function _temp4(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F18408 · _temp3
  function make18408(env) {
    return H.capture(function _temp3(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F18409 · _temp2
  function make18409(env) {
    return H.capture(function _temp2(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F18410 · _temp
  function make18410(env) {
    return H.capture(function _temp(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F29208 · t1
  function make29208(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r6 = r3[1];
      r4 = r6;
      if (r4) {
        r5 = r3[4];
        r5 = r5.current;
        r4 = !r5;
      }
      r5 = r3[4];
      r5.current = r6;
      r5 = r3[2];
      r2 = false;
      if (!(!(r5 === r2))) {
        if (r4) {
          r4 = r3[3];
          r0 = 0;
          r4.value = r0;
        }
        r5 = r3[3];
        r4 = 0;
        if (r6) {
          r9 = env.p;
          r6 = r9[4];
          r7 = r6.withDelay;
          r8 = r3[0];
          r2 = r9[12];
          r0 = r8 * r2;
          r8 = r6.withTiming;
          r6 = {duration: null};
          r2 = r9[13];
          r6.duration = r2;
          r1 = 1;
          r2 = void 0;
          r6 = Reflect.apply(r8, r2, [r1, r6]);
          r4 = Reflect.apply(r7, r2, [r0, r6]);
        }
        r5.value = r4;
        r2 = void 0;
        return r2;
      }
      r3 = r3[3];
      r0 = 1;
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F29209 · t2
  function make29209(env) {
    return H.capture(function t2(arg1, arg2) {
      const scope = H.scope(null);
      const value = env[16];
      const get_current = value.current;
      const get_set = get_current.set;
      Reflect.apply(get_set, get_current, [arg1, arg2]);
      scope[0] = 0;
      const get_current2 = value.current;
      const get_forEach = get_current2.forEach;
      const value2 = make35163(scope);
      Reflect.apply(get_forEach, get_current2, [value2]);
      const global_Math = H.globalValue("Math");
      const get_ceil = global_Math.ceil;
      const value3 = scope[0];
      const value4 = Reflect.apply(get_ceil, global_Math, [value3]);
      const value5 = value4 + 8;
      const get_p = env.p;
      const value6 = get_p[5];
      const get_StyleSheet = value6.StyleSheet;
      const get_hairlineWidth = get_StyleSheet.hairlineWidth;
      const value7 = get_hairlineWidth * 2;
      const value8 = value5 + value7;
      scope[1] = value8;
      const value9 = env[17];
      const value10 = make35164(scope);
      value9(value10);
      return void 0;
    }, env);
  }

  // F29210 · t3
  function make29210(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r20 = env;
      r12 = H.scope(env);
      r14 = arg1;
      r12[0] = r14;
      r13 = env.p;
      r10 = r13[8];
      r3 = r10.jsxs;
      r2 = r10.Fragment;
      r4 = r14.icon;
      r1 = null;
      if (r4) {
        r6 = r10.jsx;
        r5 = r13[0];
        r4 = r13[1];
        r4 = r4[14];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.LauncherMenuIcon;
        r4 = {name: null, size: 16, color: null};
        r7 = r14.icon;
        r4.name = r7;
        r7 = r20[14];
        r7 = r7.textSecondary;
        r4.color = r7;
        r1 = Reflect.apply(r6, r0, [r5, r4]);
      }
      r4 = [];
      r4[0] = r1;
      r6 = r10.jsxs;
      r9 = r13[5];
      r5 = r9.View;
      r1 = {style: null, children: null};
      r15 = r13[21];
      r7 = r15.commandLabelGroup;
      r1.style = r7;
      r11 = r10.jsx;
      r19 = r13[7];
      r8 = r19.default;
      r7 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
      r17 = r15.commandName;
      r16 = [];
      r16[0] = r17;
      r18 = {color: null};
      r17 = r20[14];
      r21 = r17.text;
      r18.color = r21;
      r16[1] = r18;
      r7.style = r16;
      r16 = r14.primary;
      r7.children = r16;
      r0 = void 0;
      r8 = Reflect.apply(r11, r0, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r11 = r14.secondary;
      r8 = null;
      if (r11) {
        r18 = r10.jsx;
        r16 = r19.default;
        r11 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
        r23 = r15.commandId;
        r21 = [];
        r21[0] = r23;
        r23 = {color: null};
        r24 = r17.textMuted;
        r23.color = r24;
        r21[1] = r23;
        r11.style = r21;
        r21 = r14.secondary;
        r11.children = r21;
        r8 = Reflect.apply(r18, r0, [r16, r11]);
      }
      r7[1] = r8;
      r1.children = r7;
      r1 = Reflect.apply(r6, r0, [r5, r1]);
      r4[1] = r1;
      r1 = r14.toggle;
      if (!(r1)) {
        r6 = r10.jsx;
        r5 = r19.default;
        r1 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
        r8 = r15.commandRowDescription;
        r7 = [];
        r7[0] = r8;
        r8 = {color: null};
        r11 = r17.textSecondary;
        r8.color = r11;
        r7[1] = r8;
        r1.style = r7;
        r7 = r14.description;
        r1.children = r7;
        r5 = Reflect.apply(r6, r0, [r5, r1]);
      } else {
        r7 = r10.jsxs;
        r6 = r9.View;
        r1 = {style: null, children: null};
        r8 = r15.rightControls;
        r1.style = r8;
        r16 = r14.kind;
        r8 = "media";
        r11 = null;
        if (!(!(r16 === r8))) {
          r8 = r14.recentPhoto;
          r11 = null;
          if (r8) {
            r18 = r10.jsx;
            r8 = r13[2];
            r16 = r8.default;
            r8 = r15.recentPhotoChip;
            r21 = [];
            r21[0] = r8;
            r8 = {borderColor: null};
            r23 = r17.border;
            r8.borderColor = r23;
            r21[1] = r8;
            r8 = r14.recentPhoto;
            r8 = r8.on;
            r22 = null;
            if (r8) {
              r8 = {backgroundColor: null};
              r23 = r17.cardBg;
              r8.backgroundColor = r23;
              r22 = r8;
            }
            r8 = {style: null, onPressIn: null, onPressOut: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "switch", accessibilityState: null, accessibilityLabel: null, children: null};
            r21[2] = r22;
            r8.style = r21;
            r21 = r13[20];
            r8.onPressIn = r21;
            r21 = r13[19];
            r8.onPressOut = r21;
            r20 = make35165(r20);
            r8.onPress = r20;
            r20 = {checked: null};
            r21 = r14.recentPhoto;
            r21 = r21.on;
            r20.checked = r21;
            r8.accessibilityState = r20;
            r20 = r14.recentPhoto;
            r20 = r20.a11y;
            r8.accessibilityLabel = r20;
            r21 = r10.jsx;
            r20 = r19.default;
            r19 = r15.recentPhotoLabel;
            r22 = [];
            r22[0] = r19;
            r19 = r14.recentPhoto;
            r19 = r19.on;
            if (!(r19)) {
              r24 = r17.textMuted;
            } else {
              r24 = r17.text;
            }
            r19 = {style: null, numberOfLines: 1, children: null};
            r23 = {color: null};
            r23.color = r24;
            r22[1] = r23;
            r19.style = r22;
            r22 = r14.recentPhoto;
            r22 = r22.label;
            r19.children = r22;
            r19 = Reflect.apply(r21, r0, [r20, r19]);
            r8.children = r19;
            r11 = Reflect.apply(r18, r0, [r16, r8]);
          }
        }
        r8 = [];
        r8[0] = r11;
        r11 = r10.jsx;
        r10 = r9.View;
        r9 = {style: null, accessibilityRole: "radiogroup", accessibilityLabel: null, children: null};
        r16 = r15.segmented;
        r15 = [];
        r15[0] = r16;
        r16 = {backgroundColor: null, borderColor: null};
        r18 = r17.sunkenBg;
        r16.backgroundColor = r18;
        r17 = r17.border;
        r16.borderColor = r17;
        r15[1] = r16;
        r9.style = r15;
        r14 = r14.toggle;
        r14 = r14.label;
        r9.accessibilityLabel = r14;
        r14 = r13[10];
        r13 = r14.map;
        r12 = make35166(r12);
        r12 = Reflect.apply(r13, r14, [r12]);
        r9.children = r12;
        r9 = Reflect.apply(r11, r0, [r10, r9]);
        r8[1] = r9;
        r1.children = r8;
        r5 = Reflect.apply(r7, r0, [r6, r1]);
      }
      r1 = {children: null};
      r4[2] = r5;
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F29211
  function make29211(env) {
    return H.capture(function fn29211() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[12];
      r2 = r3.onPickMedia;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F29212 · t5
  function make29212(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      r10 = env;
      r26 = arg1;
      r23 = env.p;
      r8 = r23[8];
      r5 = r8.jsxs;
      r4 = r8.Fragment;
      r15 = r8.jsx;
      r13 = r23[0];
      r9 = r23[1];
      r3 = r9[15];
      r1 = void 0;
      r3 = Reflect.apply(r13, r1, [r3]);
      r14 = r3.SpringFold;
      r6 = {open: null, children: null};
      r3 = r10[0];
      r6.open = r3;
      r18 = r8.jsx;
      r3 = r23[5];
      r17 = r3.View;
      r16 = {style: null, children: null};
      r11 = r23[21];
      r7 = r11.commandMenu;
      r16.style = r7;
      r21 = r8.jsxs;
      r20 = r3.ScrollView;
      r19 = {style: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
      r12 = r11.commandScroll;
      r7 = [];
      r7[0] = r12;
      r12 = {maxHeight: null};
      r24 = globalThis;
      r25 = H.globalValue("Math");
      r22 = r25.min;
      r2 = r23[9];
      r22 = Reflect.apply(r22, r25, [r2, r26]);
      r12.maxHeight = r22;
      r7[1] = r12;
      r19.style = r7;
      r12 = r10[1];
      r22 = r12.map;
      r7 = make35167(r10);
      r7 = Reflect.apply(r22, r12, [r7]);
      r22 = [];
      r22[0] = r7;
      r27 = r10[2];
      r25 = null;
      if (r27) {
        r29 = r8.jsx;
        r27 = r23[7];
        r28 = r27.default;
        r27 = {style: null, children: null};
        r31 = r11.emptyText;
        r30 = [];
        r30[0] = r31;
        r31 = {color: null};
        r32 = r10[14];
        r32 = r32.textMuted;
        r31.color = r32;
        r30[1] = r31;
        r27.style = r30;
        r30 = r10[3];
        r0 = 0;
        if (!(r30 === r0)) {
          r31 = r10[13];
          r30 = "chat.composer.noMatchingCommands";
          r30 = Reflect.apply(r31, r1, [r30]);
        } else {
          r32 = r10[13];
          r31 = "chat.composer.noCommands";
          r30 = Reflect.apply(r32, r1, [r31]);
        }
        r27.children = r30;
        r25 = Reflect.apply(r29, r1, [r28, r27]);
      }
      r22[1] = r25;
      r19.children = r22;
      r19 = Reflect.apply(r21, r1, [r20, r19]);
      r16.children = r19;
      r16 = Reflect.apply(r18, r1, [r17, r16]);
      r6.children = r16;
      r14 = Reflect.apply(r15, r1, [r14, r6]);
      r6 = [];
      r6[0] = r14;
      r14 = r8.jsx;
      r9 = r9[15];
      r9 = Reflect.apply(r13, r1, [r9]);
      r13 = r9.SpringFold;
      r9 = {open: null, accessibilityLabel: null, children: null};
      r15 = r10[7];
      r9.open = r15;
      r28 = r10[13];
      r15 = "chat.composer.mentionList";
      r15 = Reflect.apply(r28, r1, [r15]);
      r9.accessibilityLabel = r15;
      r17 = r8.jsx;
      r16 = r3.View;
      r15 = {style: null, children: null};
      r18 = r11.commandMenu;
      r15.style = r18;
      r20 = r8.jsxs;
      r19 = r3.ScrollView;
      r18 = {style: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
      r22 = r11.mentionScroll;
      r21 = [];
      r21[0] = r22;
      r22 = {maxHeight: null};
      r25 = H.globalValue("Math");
      r24 = r25.min;
      r0 = 320;
      r24 = Reflect.apply(r24, r25, [r0, r26]);
      r22.maxHeight = r24;
      r21[1] = r22;
      r18.style = r21;
      r24 = r10[8];
      r22 = r24.map;
      r21 = make35168(r10);
      r22 = Reflect.apply(r22, r24, [r21]);
      r21 = [];
      r21[0] = r22;
      r25 = r10[9];
      r22 = null;
      if (r25) {
        r26 = r24.length;
        r0 = 0;
        r22 = null;
        if (!(!(r26 === r0))) {
          r29 = r8.jsx;
          r26 = r23[7];
          r27 = r26.default;
          r26 = {style: null, children: null};
          r31 = r11.emptyText;
          r30 = [];
          r30[0] = r31;
          r31 = {color: null};
          r32 = r10[14];
          r32 = r32.textMuted;
          r31.color = r32;
          r30[1] = r31;
          r26.style = r30;
          r30 = "chat.composer.searching";
          r30 = Reflect.apply(r28, r1, [r30]);
          r26.children = r30;
          r22 = Reflect.apply(r29, r1, [r27, r26]);
        }
      }
      r21[1] = r22;
      r22 = null;
      if (!(r25)) {
        r24 = r24.length;
        r0 = 0;
        r22 = null;
        if (!(!(r24 === r0))) {
          r25 = r8.jsx;
          r23 = r23[7];
          r24 = r23.default;
          r23 = r11.emptyText;
          r27 = [];
          r27[0] = r23;
          r26 = r10[10];
          r23 = r10[14];
          if (!(r26)) {
            r30 = r23.textMuted;
          } else {
            r30 = r23.textSecondary;
          }
          r23 = {style: null, children: null};
          r29 = {color: null};
          r29.color = r30;
          r27[1] = r29;
          r23.style = r27;
          if (!(r26)) {
            r27 = "svc.mention.empty";
            r26 = Reflect.apply(r28, r1, [r27]);
          }
          r23.children = r26;
          r22 = Reflect.apply(r25, r1, [r24, r23]);
        }
      }
      r21[2] = r22;
      r18.children = r21;
      r18 = Reflect.apply(r20, r1, [r19, r18]);
      r15.children = r18;
      r15 = Reflect.apply(r17, r1, [r16, r15]);
      r9.children = r15;
      r9 = Reflect.apply(r14, r1, [r13, r9]);
      r6[1] = r9;
      r9 = r12.length;
      r0 = 0;
      r2 = r9 > r0;
      r7 = null;
      if (r2) {
        r9 = r8.jsx;
        r8 = r3.View;
        r3 = {pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no", style: null, children: null};
        r13 = r11.measureBox;
        r11 = [];
        r11[0] = r13;
        r13 = {width: null};
        r14 = r10[15];
        r13.width = r14;
        r11[1] = r13;
        r3.style = r11;
        r11 = r12.map;
        r10 = make35169(r10);
        r10 = Reflect.apply(r11, r12, [r10]);
        r3.children = r10;
        r7 = Reflect.apply(r9, r1, [r8, r3]);
      }
      r3 = {children: null};
      r6[2] = r7;
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F35162 · InputPopoverTsx1
  function make35162(env) {
    return H.capture(function InputPopoverTsx1() {
      const value = {opacity: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = {translateX: null};
      const value4 = env[1];
      const get_value2 = value2.value;
      const value5 = 1 - get_value2;
      const value6 = value4 * value5;
      value3.translateX = value6;
      const value7 = [];
      value7[0] = value3;
      value.transform = value7;
      return value;
    }, env);
  }

  // F35163
  function make35163(env) {
    return H.capture(function fn35163(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r1 = arg1;
      r3 = r2[0];
      if (!(!(r1 > r3))) {
        r2[0] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35164
  function make35164(env) {
    return H.capture(function fn35164(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = env;
      r1 = r1[1];
      if (!(!(r1 > r0))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F35165 · onPress
  function make35165(env) {
    return H.capture(function onPress(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      Reflect.apply(get_stopPropagation, arg1, []);
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  // F35166
  function make35166(env) {
    return H.capture(function fn35166(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = env;
      r10 = r3[0];
      r4 = r10.toggle;
      r1 = null;
      r2 = r4 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.raw;
      }
      r11 = H.scope(env);
      r7 = arg1;
      r2 = r3 === r7;
      r11[0] = r2;
      r8 = env.p.p;
      r9 = r8[8];
      r6 = r9.jsx;
      r3 = r8[2];
      r5 = r3.default;
      r3 = r8[21];
      r4 = r3.segment;
      r12 = [];
      r12[0] = r4;
      r13 = null;
      if (r2) {
        r4 = {backgroundColor: null};
        r14 = env.p;
        r14 = r14[14];
        r14 = r14.cardBg;
        r4.backgroundColor = r14;
        r13 = r4;
      }
      r4 = {style: null, feedbackDisabled: null, onPressIn: null, onPressOut: null, onPress: null, activeOpacity: 0.8, accessibilityRole: "radio", accessibilityState: null, children: null};
      r12[1] = r13;
      r4.style = r12;
      r4.feedbackDisabled = r2;
      r12 = r8[18];
      r4.onPressIn = r12;
      r12 = r8[17];
      r4.onPressOut = r12;
      r11 = make37863(r11);
      r4.onPress = r11;
      r11 = {selected: null};
      r11.selected = r2;
      r4.accessibilityState = r11;
      r9 = r9.jsx;
      r8 = r8[7];
      r8 = r8.default;
      r3 = r3.segmentLabel;
      r11 = [];
      r11[0] = r3;
      r3 = env.p;
      r3 = r3[14];
      if (!(r2)) {
        r13 = r3.textMuted;
      } else {
        r13 = r3.text;
      }
      r3 = {style: null, numberOfLines: 1, children: null};
      r12 = {color: null};
      r12.color = r13;
      r11[1] = r12;
      r3.style = r11;
      r12 = r10.toggle;
      r1 = r12 == r1;
      if (!(r7)) {
        r10 = void 0;
        if (!(r1)) {
          r10 = r12.compressedLabel;
        }
      } else {
        r11 = void 0;
        if (!(r1)) {
          r11 = r12.rawLabel;
        }
        r10 = r11;
      }
      r3.children = r10;
      r3 = Reflect.apply(r9, r0, [r8, r3]);
      r4.children = r3;
      r3 = "compressed";
      if (r7) {
        r3 = "raw";
      }
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F35167
  function make35167(env) {
    return H.capture(function fn35167(arg1, arg2) {
      const scope = H.scope(env);
      const value = env[1];
      const get_slice = value.slice;
      const value2 = Reflect.apply(get_slice, value, [0, arg2]);
      const get_reduce = value2.reduce;
      const get_p = env.p;
      const value3 = get_p[16];
      const value4 = Reflect.apply(get_reduce, value2, [value3, 0]);
      scope[0] = value4;
      const value5 = get_p[8];
      const get_jsxs = value5.jsxs;
      const value6 = get_p[5];
      const get_View = value6.View;
      const value7 = {children: null};
      const get_jsx = value5.jsx;
      const value8 = get_p[7];
      const get_default = value8.default;
      const value9 = {style: null, numberOfLines: 1, children: null};
      const value10 = get_p[21];
      const get_commandSectionHeader = value10.commandSectionHeader;
      const value11 = [];
      value11[0] = get_commandSectionHeader;
      const value12 = {color: null};
      const value13 = env[14];
      const get_textMuted = value13.textMuted;
      value12.color = get_textMuted;
      value11[1] = value12;
      value9.style = value11;
      const get_title = arg1.title;
      value9.children = get_title;
      const value14 = get_jsx(get_default, value9);
      const value15 = [];
      value15[0] = value14;
      const get_entries = arg1.entries;
      const get_map = get_entries.map;
      const value16 = make37864(scope);
      const value17 = Reflect.apply(get_map, get_entries, [value16]);
      value15[1] = value17;
      value7.children = value15;
      const get_id = arg1.id;
      return get_jsxs(get_View, value7, get_id);
    }, env);
  }

  // F35168
  function make35168(env) {
    return H.capture(function fn35168(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r9 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r5 = r3.type;
      r4 = "header";
      if (!(r5 === r4)) {
        r12 = env.p;
        r4 = r12[8];
        r6 = r4.jsxs;
        r4 = r12[2];
        r5 = r4.default;
        r4 = {style: null, onPress: null, accessibilityLabel: null, children: null};
        r7 = r12[21];
        r7 = r7.commandRow;
        r4.style = r7;
        r2 = make37865(r2);
        r4.onPress = r2;
        r7 = r3.type;
        r2 = "session";
        if (!(r7 === r2)) {
          r8 = r9[13];
          r7 = {name: null};
          r2 = r3.label;
          r7.name = r2;
          r2 = "chat.composer.mentionFile";
          r0 = void 0;
          r2 = Reflect.apply(r8, r0, [r2, r7]);
        } else {
          r10 = r9[13];
          r8 = {name: null};
          r7 = r3.label;
          r8.name = r7;
          r7 = "chat.composer.mentionSession";
          r0 = void 0;
          r2 = Reflect.apply(r10, r0, [r7, r8]);
        }
        r4.accessibilityLabel = r2;
        r2 = r12[8];
        r8 = r2.jsx;
        r2 = r12[7];
        r7 = r2.default;
        r2 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
        r10 = r12[21];
        r11 = r10.mentionName;
        r10 = [];
        r10[0] = r11;
        r11 = {color: null};
        r14 = r9[14];
        r13 = r14.text;
        r11.color = r13;
        r10[1] = r11;
        r2.style = r10;
        r10 = r3.label;
        r2.children = r10;
        r0 = void 0;
        r7 = Reflect.apply(r8, r0, [r7, r2]);
        r2 = [];
        r2[0] = r7;
        r8 = r3.hint;
        r7 = null;
        if (r8) {
          r10 = r3.hint;
          r8 = r3.label;
          r7 = null;
          if (!(r10 === r8)) {
            r8 = r12[8];
            r11 = r8.jsx;
            r8 = r12[7];
            r10 = r8.default;
            r8 = {style: null, numberOfLines: 1, children: null};
            r12 = r12[21];
            r13 = r12.commandDescription;
            r12 = [];
            r12[0] = r13;
            r13 = {color: null};
            r14 = r14.textSecondary;
            r13.color = r14;
            r12[1] = r13;
            r8.style = r12;
            r12 = r3.hint;
            r8.children = r12;
            r7 = Reflect.apply(r11, r0, [r10, r8]);
          }
        }
        r2[1] = r7;
        r4.children = r2;
        r2 = r3.key;
        r2 = Reflect.apply(r6, r0, [r5, r4, r2]);
      } else {
        r7 = env.p;
        r4 = r7[8];
        r6 = r4.jsx;
        r4 = r7[7];
        r5 = r4.default;
        r4 = {style: null, children: null};
        r7 = r7[21];
        r8 = r7.mentionHeader;
        r7 = [];
        r7[0] = r8;
        r8 = {color: null};
        r9 = r9[14];
        r9 = r9.textMuted;
        r8.color = r9;
        r7[1] = r8;
        r4.style = r7;
        r7 = r3.label;
        r4.children = r7;
        r3 = r3.key;
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r5, r4, r3]);
      }
      return r2;
    }, env);
  }

  // F35169
  function make35169(env) {
    return H.capture(function fn35169(arg1) {
      const get_entries = arg1.entries;
      const get_map = get_entries.map;
      const value = make37866(env);
      return Reflect.apply(get_map, get_entries, [value]);
    }, env);
  }

  // F37863 · onPress
  function make37863(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = r2.stopPropagation;
      r1 = Reflect.apply(r1, r2, []);
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r1 = env.p.p;
        r2 = r1[5];
        r1 = env.p;
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37864
  function make37864(env) {
    return H.capture(function fn37864(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = env.p;
      r9 = H.scope(r8);
      r1 = arg1;
      r9[0] = r1;
      r2 = r1.locked;
      r0 = true;
      r0 = r2 === r0;
      r5 = env.p.p;
      r6 = r5[8];
      r4 = r6.jsx;
      r3 = r5[15];
      r2 = {index: null, open: null, children: null};
      r7 = env;
      r10 = r7[0];
      r7 = arg2;
      r7 = r10 + r7;
      r2.index = r7;
      r7 = r8[0];
      r2.open = r7;
      r7 = r6.jsx;
      r6 = r5[2];
      r6 = r6.default;
      r5 = r5[21];
      r11 = r5.commandRow;
      r10 = [];
      r10[0] = r11;
      r11 = r0;
      if (r11) {
        r11 = r5.commandRowLocked;
      }
      r5 = {style: null, disabled: null, onPress: null, accessibilityLabel: null, children: null};
      r10[1] = r11;
      r5.style = r10;
      r5.disabled = r0;
      r9 = make38758(r9);
      r5.onPress = r9;
      r10 = r1.kind;
      r9 = "camera";
      if (!(r10 === r9)) {
        r10 = r1.kind;
        r9 = "media";
        if (!(r10 === r9)) {
          r11 = r1.kind;
          r0 = void 0;
          r10 = "file";
          r9 = void 0;
          if (!(!(r11 === r10))) {
            r11 = r8[13];
            r10 = "chat.composer.addFile";
            r9 = Reflect.apply(r11, r0, [r10]);
          }
        } else {
          r11 = r8[13];
          r10 = "chat.composer.addMedia";
          r0 = void 0;
          r9 = Reflect.apply(r11, r0, [r10]);
        }
      } else {
        r11 = r8[13];
        r10 = "chat.composer.addCamera";
        r0 = void 0;
        r9 = Reflect.apply(r11, r0, [r10]);
      }
      r5.accessibilityLabel = r9;
      r8 = r8[19];
      r0 = void 0;
      r8 = Reflect.apply(r8, r0, [r1]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F37865 · onPress
  function make37865(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[11];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F37866
  function make37866(env) {
    return H.capture(function fn37866(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[5];
      const get_View = value2.View;
      const value3 = {style: null, onLayout: null, children: null};
      const value4 = get_p[21];
      const get_commandRow = value4.commandRow;
      const value5 = [];
      value5[0] = get_commandRow;
      const get_measureRow = value4.measureRow;
      value5[1] = get_measureRow;
      value3.style = value5;
      value3.onLayout = make38759(scope);
      const value6 = env[19];
      const value7 = value6(arg1);
      value3.children = value7;
      const get_key = arg1.key;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "measure:", [get_key]);
      return get_jsx(get_View, value3, value8);
    }, env);
  }

  // F38758 · onPress
  function make38758(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F38759 · onLayout
  function make38759(env) {
    return H.capture(function onLayout(arg1) {
      const get_p = env.p;
      const value = get_p[18];
      const value2 = env[0];
      const get_key = value2.key;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return value(get_key, get_width);
    }, env);
  }

  return make2818(void 0);
};
