// Metro 2952 · HomeComposer
module.exports = function(H) {
  // F2953
  function make2953(env) {
    return H.capture(function module2952(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[15] = make18988(scope);
      scope[16] = make18990(scope);
      scope[17] = make18991(scope);
      scope[18] = make18992(scope);
      scope[19] = make18993(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18989(scope);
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
      const value24 = dependencies[0];
      const imported16 = metroRequire(value24);
      const get_default8 = imported16.default;
      const value25 = dependencies[10];
      const imported17 = metroRequire(value25);
      const value26 = Reflect.apply(get_default8, imported16, [imported17]);
      scope[10] = value26;
      const value27 = dependencies[2];
      const imported18 = metroRequire(value27);
      const get_default9 = imported18.default;
      const value28 = dependencies[11];
      const imported19 = metroRequire(value28);
      const value29 = Reflect.apply(get_default9, imported18, [imported19]);
      scope[11] = value29;
      const value30 = dependencies[0];
      const imported20 = metroRequire(value30);
      const get_default10 = imported20.default;
      const value31 = dependencies[12];
      const imported21 = metroRequire(value31);
      const value32 = Reflect.apply(get_default10, imported20, [imported21]);
      scope[12] = value32;
      const value33 = dependencies[13];
      const imported22 = metroRequire(value33);
      scope[13] = imported22;
      const value34 = {};
      scope[14] = value34;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value35 = {dockAnchor: null, dockStack: null, chipRow: null, chip: null, chipLabel: null, deviceChip: null, workspaceChip: null, stagedFilesMount: null, stagedFileRow: null, stagedFileName: null, stagedFileRemove: null, presetChip: null, recentPhotoSlot: null};
      const value36 = {position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10};
      value35.dockAnchor = value36;
      const value37 = {width: "100%", alignSelf: "center", maxWidth: null};
      const value38 = dependencies[42];
      const imported23 = metroRequire(value38);
      const get_ds = imported23.ds;
      const get_composerMaxWidth = get_ds.composerMaxWidth;
      const value39 = get_composerMaxWidth + 24;
      value37.maxWidth = value39;
      value35.dockStack = value37;
      const value40 = {flexDirection: "row", flexWrap: "nowrap", alignItems: "center", justifyContent: "flex-start", flex: 1, minWidth: 0, gap: 8, paddingRight: 12, marginBottom: 4};
      value35.chipRow = value40;
      const value41 = {flexDirection: "row", alignItems: "center", flexShrink: 1, minWidth: 0, minHeight: 28, paddingHorizontal: 8, borderRadius: 8, gap: 4};
      value35.chip = value41;
      const value42 = {flexShrink: 1, minWidth: 0, fontSize: 13, lineHeight: 20, fontWeight: "500"};
      value35.chipLabel = value42;
      const value43 = {maxWidth: "46%"};
      value35.deviceChip = value43;
      const value44 = {maxWidth: "34%"};
      value35.workspaceChip = value44;
      const value45 = {maxWidth: "100%", flexShrink: 1, gap: 4};
      value35.stagedFilesMount = value45;
      const value46 = {flexDirection: "row", alignItems: "center", gap: 8, maxWidth: "100%", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8};
      value35.stagedFileRow = value46;
      const value47 = {flexShrink: 1, fontSize: 13};
      value35.stagedFileName = value47;
      const value48 = {width: 20, height: 20, alignItems: "center", justifyContent: "center"};
      value35.stagedFileRemove = value48;
      const value49 = {maxWidth: "24%", flexShrink: 1, minWidth: 0};
      value35.presetChip = value49;
      const value50 = {position: "absolute", left: 14, bottom: 0, zIndex: 11, elevation: 11};
      value35.recentPhotoSlot = value50;
      const value51 = Reflect.apply(get_create, get_StyleSheet, [value35]);
      scope[20] = value51;
      return void 0;
    }, env);
  }

  // F18988 · StagedFilesRow
  function make18988(env) {
    return H.capture(function StagedFilesRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = H.scope(env);
            r7 = arg1;
            r6 = r9[0];
            r4 = r9[1];
            r5 = r4[14];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 11;
            r5 = Reflect.apply(r5, r1, [r0]);
            r8 = r7.files;
            r7 = r7.onRemove;
            r3[0] = r7;
            r10 = r4[15];
            r10 = Reflect.apply(r6, r1, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r1, []);
            r10 = r10.colors;
            r3[1] = r10;
            r4 = r4[16];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.useT;
            r4 = Reflect.apply(r4, r1, []);
            r3[2] = r4;
            r6 = r8.length;
            if (r6) { block = 118; continue; }
            r2 = null;
            return r2;
          case 118:
            r6 = r5[0];
            if (!(r6 === r10)) { block = 156; continue; }
            r6 = r5[1];
            if (!(r6 === r8)) { block = 156; continue; }
            r6 = r5[2];
            if (!(r6 === r7)) { block = 156; continue; }
            r6 = r5[3];
            if (!(r6 === r4)) { block = 156; continue; }
            r6 = r5[4];
            block = 269; continue;
          case 156:
            r11 = r5[5];
            if (!(r11 === r10)) { block = 186; continue; }
            r11 = r5[6];
            if (!(r11 === r7)) { block = 186; continue; }
            r11 = r5[7];
            if (!(r11 === r4)) { block = 186; continue; }
            r11 = r5[8];
            block = 222; continue;
          case 186:
            r3 = make29817(r3);
            r0 = 5;
            r5[r0] = r10;
            r0 = 6;
            r5[r0] = r7;
            r0 = 7;
            r5[r0] = r4;
            r0 = 8;
            r5[r0] = r3;
            r11 = r3;
          case 222:
            r3 = r8.map;
            r3 = Reflect.apply(r3, r8, [r11]);
            r0 = 0;
            r5[r0] = r10;
            r0 = 1;
            r5[r0] = r8;
            r0 = 2;
            r5[r0] = r7;
            r0 = 3;
            r5[r0] = r4;
            r0 = 4;
            r5[r0] = r3;
            r6 = r3;
          case 269:
            r3 = r5[9];
            if (!(r3 === r6)) { block = 283; continue; }
            r3 = r5[10];
            block = 348; continue;
          case 283:
            r4 = r9[13];
            r8 = r4.jsx;
            r4 = r9[4];
            r7 = r4.View;
            r4 = {style: null, children: null};
            r9 = r9[20];
            r9 = r9.stagedFilesMount;
            r4.style = r9;
            r4.children = r6;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r0 = 9;
            r5[r0] = r6;
            r0 = 10;
            r5[r0] = r4;
            r3 = r4;
          case 348:
            return r3;
        }
      }
    }, env);
  }

  // F18989 · HomeComposer
  function make18989(env) {
    return H.capture(function HomeComposer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r5 = arg1;
      r3 = r6[0];
      r2 = r6[1];
      r2 = r2[14];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r3 = r5.api;
        r7 = r6[13];
        r8 = r7.jsx;
        if (!(r3)) {
          r7 = r6[19];
          r3 = {};
          r11 = r3;
          r10 = r5;
          r9 = H.spread(r11, r10);
          r3 = Reflect.apply(r8, r1, [r7, r3]);
        } else {
          r7 = r6[18];
          r6 = {};
          r11 = r6;
          r10 = r5;
          r9 = H.spread(r11, r10);
          r9 = r5.api;
          H.own(r6, "api", r9);
          r3 = Reflect.apply(r8, r1, [r7, r6]);
        }
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18990 · ChipsRow
  function make18990(env) {
    return H.capture(function ChipsRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r13 = H.scope(env);
            r4 = arg1;
            r20 = r11[0];
            r3 = r11[1];
            r5 = r3[14];
            r1 = void 0;
            r5 = Reflect.apply(r20, r1, [r5]);
            r5 = r5.c;
            r0 = 72;
            r5 = Reflect.apply(r5, r1, [r0]);
            r24 = r4.deviceLabel;
            r21 = r4.workspaceLabel;
            r17 = r4.selectedHostPlatform;
            r14 = r4.deviceOffline;
            r16 = r4.deviceOpen;
            r15 = r4.workspaceOpen;
            r18 = r4.onOpenDevice;
            r8 = r4.onOpenWorkspace;
            r10 = r4.presetLabel;
            r9 = r4.presetOpen;
            r12 = r4.onOpenPreset;
            r4 = r3[15];
            r4 = Reflect.apply(r20, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r7 = r4.colors;
            r13[0] = r7;
            r4 = r3[16];
            r4 = Reflect.apply(r20, r1, [r4]);
            r4 = r4.useT;
            r4 = Reflect.apply(r4, r1, []);
            r6 = r3[18];
            r6 = Reflect.apply(r20, r1, [r6]);
            r6 = r6.useComposerMenuAnchor;
            r26 = Reflect.apply(r6, r1, [r18]);
            r6 = r3[18];
            r6 = Reflect.apply(r20, r1, [r6]);
            r6 = r6.useComposerMenuAnchor;
            r6 = Reflect.apply(r6, r1, [r8]);
            r8 = r5[0];
            if (!(r8 === r4)) { block = 206; continue; }
            r25 = r5[1];
            block = 231; continue;
          case 206:
            r8 = "drawer.newChat.pickDevice";
            r8 = Reflect.apply(r4, r1, [r8]);
            r0 = 0;
            r5[r0] = r4;
            r0 = 1;
            r5[r0] = r8;
            r25 = r8;
          case 231:
            r8 = r5[2];
            if (!(r8 === r24)) { block = 261; continue; }
            r8 = r5[3];
            if (!(r8 === r14)) { block = 261; continue; }
            r8 = r5[4];
            if (!(r8 === r4)) { block = 261; continue; }
            r18 = r5[5];
            block = 335; continue;
          case 261:
            r8 = r24;
            if (!r14) { block = 304; continue; }
            r19 = "devices.status.offline";
            r27 = Reflect.apply(r4, r1, [r19]);
            r19 = globalThis;
            r19 = H.globalValue("HermesInternal");
            r23 = r19.concat;
            r22 = " · ";
            r19 = "";
            r8 = Reflect.apply(r23, r19, [r24, r22, r27]);
          case 304:
            r0 = 2;
            r5[r0] = r24;
            r0 = 3;
            r5[r0] = r14;
            r0 = 4;
            r5[r0] = r4;
            r0 = 5;
            r5[r0] = r8;
            r18 = r8;
          case 335:
            r8 = r5[6];
            if (!(r8 === r18)) { block = 349; continue; }
            r22 = r5[7];
            block = 376; continue;
          case 349:
            r8 = {text: null};
            r8.text = r18;
            r0 = 6;
            r5[r0] = r18;
            r0 = 7;
            r5[r0] = r8;
            r22 = r8;
          case 376:
            r8 = r5[8];
            if (!(r8 === r16)) { block = 390; continue; }
            r19 = r5[9];
            block = 417; continue;
          case 390:
            r8 = {expanded: null};
            r8.expanded = r16;
            r0 = 8;
            r5[r0] = r16;
            r0 = 9;
            r5[r0] = r8;
            r19 = r8;
          case 417:
            r16 = r5[10];
            r8 = r7.surface;
            if (!(r16 === r8)) { block = 436; continue; }
            r18 = r5[11];
            block = 463; continue;
          case 436:
            r8 = make29818(r13);
            r16 = r7.surface;
            r0 = 10;
            r5[r0] = r16;
            r0 = 11;
            r5[r0] = r8;
            r18 = r8;
          case 463:
            r8 = r5[12];
            if (!(r8 === r17)) { block = 477; continue; }
            r16 = r5[13];
            block = 514; continue;
          case 477:
            r8 = r3[19];
            r8 = Reflect.apply(r20, r1, [r8]);
            r8 = r8.deviceIconKind;
            r8 = Reflect.apply(r8, r1, [r17]);
            r0 = 12;
            r5[r0] = r17;
            r0 = 13;
            r5[r0] = r8;
            r16 = r8;
          case 514:
            r17 = r5[14];
            r8 = r7.text;
            if (!(r17 === r8)) { block = 541; continue; }
            r8 = r5[15];
            if (!(r8 === r16)) { block = 541; continue; }
            r17 = r5[16];
            block = 623; continue;
          case 541:
            r8 = r11[13];
            r27 = r8.jsx;
            r8 = r3[20];
            r8 = Reflect.apply(r20, r1, [r8]);
            r23 = r8.DevicePlatformIcon;
            r8 = {kind: null, size: 15, color: null};
            r8.kind = r16;
            r28 = r7.text;
            r8.color = r28;
            r8 = Reflect.apply(r27, r1, [r23, r8]);
            r23 = r7.text;
            r0 = 14;
            r5[r0] = r23;
            r0 = 15;
            r5[r0] = r16;
            r0 = 16;
            r5[r0] = r8;
            r17 = r8;
          case 623:
            r16 = r5[17];
            r8 = r7.text;
            if (!(r16 === r8)) { block = 642; continue; }
            r23 = r5[18];
            block = 701; continue;
          case 642:
            r8 = r11[20];
            r16 = r8.chipLabel;
            r8 = [];
            r8[0] = r16;
            r16 = {color: null};
            r27 = r7.text;
            r16.color = r27;
            r8[1] = r16;
            r16 = r7.text;
            r0 = 17;
            r5[r0] = r16;
            r0 = 18;
            r5[r0] = r8;
            r23 = r8;
          case 701:
            r8 = r5[19];
            if (!(r8 === r24)) { block = 723; continue; }
            r8 = r5[20];
            if (!(r8 === r23)) { block = 723; continue; }
            r16 = r5[21];
            block = 789; continue;
          case 723:
            r8 = r11[13];
            r28 = r8.jsx;
            r8 = r11[12];
            r27 = r8.default;
            r8 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r8.style = r23;
            r8.children = r24;
            r8 = Reflect.apply(r28, r1, [r27, r8]);
            r0 = 19;
            r5[r0] = r24;
            r0 = 20;
            r5[r0] = r23;
            r0 = 21;
            r5[r0] = r8;
            r16 = r8;
          case 789:
            r23 = r5[22];
            r8 = r7.warn;
            if (!(r23 === r8)) { block = 817; continue; }
            r8 = r5[23];
            if (!(r8 === r14)) { block = 817; continue; }
            r24 = r5[24];
            block = 898; continue;
          case 817:
            r8 = null;
            if (!r14) { block = 868; continue; }
            r23 = r11[13];
            r28 = r23.jsx;
            r23 = r3[17];
            r23 = Reflect.apply(r20, r1, [r23]);
            r27 = r23.IconWarningOutline16;
            r23 = {size: 12, color: null};
            r29 = r7.warn;
            r23.color = r29;
            r8 = Reflect.apply(r28, r1, [r27, r23]);
          case 868:
            r23 = r7.warn;
            r0 = 22;
            r5[r0] = r23;
            r0 = 23;
            r5[r0] = r14;
            r0 = 24;
            r5[r0] = r8;
            r24 = r8;
          case 898:
            r14 = r5[25];
            r8 = r7.textMuted;
            if (!(r14 === r8)) { block = 917; continue; }
            r23 = r5[26];
            block = 984; continue;
          case 917:
            r8 = r11[13];
            r27 = r8.jsx;
            r8 = r3[17];
            r8 = Reflect.apply(r20, r1, [r8]);
            r14 = r8.IconChevronDownOutline14;
            r8 = {size: 12, color: null};
            r28 = r7.textMuted;
            r8.color = r28;
            r8 = Reflect.apply(r27, r1, [r14, r8]);
            r14 = r7.textMuted;
            r0 = 25;
            r5[r0] = r14;
            r0 = 26;
            r5[r0] = r8;
            r23 = r8;
          case 984:
            r8 = r5[27];
            if (!(r8 === r26)) { block = 1065; continue; }
            r8 = r5[28];
            if (!(r8 === r25)) { block = 1065; continue; }
            r8 = r5[29];
            if (!(r8 === r24)) { block = 1065; continue; }
            r8 = r5[30];
            if (!(r8 === r23)) { block = 1065; continue; }
            r8 = r5[31];
            if (!(r8 === r22)) { block = 1065; continue; }
            r8 = r5[32];
            if (!(r8 === r19)) { block = 1065; continue; }
            r8 = r5[33];
            if (!(r8 === r18)) { block = 1065; continue; }
            r8 = r5[34];
            if (!(r8 === r17)) { block = 1065; continue; }
            r8 = r5[35];
            if (!(r8 === r16)) { block = 1065; continue; }
            r8 = r5[36];
            block = 1226; continue;
          case 1065:
            r14 = r11[13];
            r28 = r14.jsxs;
            r14 = r11[2];
            r27 = r14.default;
            r14 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, accessibilityValue: null, accessibilityState: null};
            r14.accessibilityLabel = r25;
            r14.accessibilityValue = r22;
            r14.accessibilityState = r19;
            r32 = r14;
            r31 = r26;
            r29 = H.spread(r32, r31);
            H.own(r14, "style", r18);
            r29 = [];
            r29[0] = r17;
            r29[1] = r16;
            r29[2] = r24;
            r29[3] = r23;
            H.own(r14, "children", r29);
            r14 = Reflect.apply(r28, r1, [r27, r14]);
            r0 = 27;
            r5[r0] = r26;
            r0 = 28;
            r5[r0] = r25;
            r0 = 29;
            r5[r0] = r24;
            r0 = 30;
            r5[r0] = r23;
            r0 = 31;
            r5[r0] = r22;
            r0 = 32;
            r5[r0] = r19;
            r0 = 33;
            r5[r0] = r18;
            r0 = 34;
            r5[r0] = r17;
            r0 = 35;
            r5[r0] = r16;
            r0 = 36;
            r5[r0] = r14;
            r8 = r14;
          case 1226:
            r14 = r5[37];
            if (!(r14 === r4)) { block = 1240; continue; }
            r19 = r5[38];
            block = 1266; continue;
          case 1240:
            r14 = "chat.hero.chooseWorkspace";
            r14 = Reflect.apply(r4, r1, [r14]);
            r0 = 37;
            r5[r0] = r4;
            r0 = 38;
            r5[r0] = r14;
            r19 = r14;
          case 1266:
            r14 = r5[39];
            if (!(r14 === r21)) { block = 1280; continue; }
            r18 = r5[40];
            block = 1307; continue;
          case 1280:
            r14 = {text: null};
            r14.text = r21;
            r0 = 39;
            r5[r0] = r21;
            r0 = 40;
            r5[r0] = r14;
            r18 = r14;
          case 1307:
            r14 = r5[41];
            if (!(r14 === r15)) { block = 1321; continue; }
            r17 = r5[42];
            block = 1348; continue;
          case 1321:
            r14 = {expanded: null};
            r14.expanded = r15;
            r0 = 41;
            r5[r0] = r15;
            r0 = 42;
            r5[r0] = r14;
            r17 = r14;
          case 1348:
            r15 = r5[43];
            r14 = r7.surface;
            if (!(r15 === r14)) { block = 1367; continue; }
            r16 = r5[44];
            block = 1394; continue;
          case 1367:
            r13 = make29819(r13);
            r14 = r7.surface;
            r0 = 43;
            r5[r0] = r14;
            r0 = 44;
            r5[r0] = r13;
            r16 = r13;
          case 1394:
            r14 = r5[45];
            r13 = r7.text;
            if (!(r14 === r13)) { block = 1413; continue; }
            r15 = r5[46];
            block = 1484; continue;
          case 1413:
            r13 = r11[13];
            r22 = r13.jsx;
            r13 = r3[17];
            r13 = Reflect.apply(r20, r1, [r13]);
            r14 = r13.IconFolderOutline18;
            r13 = {size: 15, color: null};
            r23 = r7.text;
            r13.color = r23;
            r13 = Reflect.apply(r22, r1, [r14, r13]);
            r14 = r7.text;
            r0 = 45;
            r5[r0] = r14;
            r0 = 46;
            r5[r0] = r13;
            r15 = r13;
          case 1484:
            r14 = r5[47];
            r13 = r7.text;
            if (!(r14 === r13)) { block = 1503; continue; }
            r22 = r5[48];
            block = 1562; continue;
          case 1503:
            r13 = r11[20];
            r14 = r13.chipLabel;
            r13 = [];
            r13[0] = r14;
            r14 = {color: null};
            r23 = r7.text;
            r14.color = r23;
            r13[1] = r14;
            r14 = r7.text;
            r0 = 47;
            r5[r0] = r14;
            r0 = 48;
            r5[r0] = r13;
            r22 = r13;
          case 1562:
            r13 = r5[49];
            if (!(r13 === r22)) { block = 1584; continue; }
            r13 = r5[50];
            if (!(r13 === r21)) { block = 1584; continue; }
            r14 = r5[51];
            block = 1650; continue;
          case 1584:
            r13 = r11[13];
            r24 = r13.jsx;
            r13 = r11[12];
            r23 = r13.default;
            r13 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r13.style = r22;
            r13.children = r21;
            r13 = Reflect.apply(r24, r1, [r23, r13]);
            r0 = 49;
            r5[r0] = r22;
            r0 = 50;
            r5[r0] = r21;
            r0 = 51;
            r5[r0] = r13;
            r14 = r13;
          case 1650:
            r21 = r5[52];
            r13 = r7.textMuted;
            if (!(r21 === r13)) { block = 1669; continue; }
            r13 = r5[53];
            block = 1736; continue;
          case 1669:
            r21 = r11[13];
            r21 = r21.jsx;
            r3 = r3[17];
            r3 = Reflect.apply(r20, r1, [r3]);
            r20 = r3.IconChevronDownOutline14;
            r3 = {size: 12, color: null};
            r22 = r7.textMuted;
            r3.color = r22;
            r3 = Reflect.apply(r21, r1, [r20, r3]);
            r7 = r7.textMuted;
            r0 = 52;
            r5[r0] = r7;
            r0 = 53;
            r5[r0] = r3;
            r13 = r3;
          case 1736:
            r3 = r5[54];
            if (!(r3 === r19)) { block = 1809; continue; }
            r3 = r5[55];
            if (!(r3 === r18)) { block = 1809; continue; }
            r3 = r5[56];
            if (!(r3 === r17)) { block = 1809; continue; }
            r3 = r5[57];
            if (!(r3 === r16)) { block = 1809; continue; }
            r3 = r5[58];
            if (!(r3 === r15)) { block = 1809; continue; }
            r3 = r5[59];
            if (!(r3 === r14)) { block = 1809; continue; }
            r3 = r5[60];
            if (!(r3 === r13)) { block = 1809; continue; }
            r3 = r5[61];
            if (!(r3 === r6)) { block = 1809; continue; }
            r7 = r5[62];
            block = 1959; continue;
          case 1809:
            r3 = r11[13];
            r21 = r3.jsxs;
            r3 = r11[2];
            r20 = r3.default;
            r3 = {hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, accessibilityValue: null, accessibilityState: null};
            r3.accessibilityLabel = r19;
            r3.accessibilityValue = r18;
            r3.accessibilityState = r17;
            r32 = r3;
            r31 = r6;
            r22 = H.spread(r32, r31);
            H.own(r3, "style", r16);
            r22 = [];
            r22[0] = r15;
            r22[1] = r14;
            r22[2] = r13;
            H.own(r3, "children", r22);
            r3 = Reflect.apply(r21, r1, [r20, r3]);
            r0 = 54;
            r5[r0] = r19;
            r0 = 55;
            r5[r0] = r18;
            r0 = 56;
            r5[r0] = r17;
            r0 = 57;
            r5[r0] = r16;
            r0 = 58;
            r5[r0] = r15;
            r0 = 59;
            r5[r0] = r14;
            r0 = 60;
            r5[r0] = r13;
            r0 = 61;
            r5[r0] = r6;
            r0 = 62;
            r5[r0] = r3;
            r7 = r3;
          case 1959:
            r3 = r5[63];
            if (!(r3 === r12)) { block = 2000; continue; }
            r3 = r5[64];
            if (!(r3 === r10)) { block = 2000; continue; }
            r3 = r5[65];
            if (!(r3 === r9)) { block = 2000; continue; }
            r3 = r5[66];
            if (!(r3 === r4)) { block = 2000; continue; }
            r6 = r5[67];
            block = 2127; continue;
          case 2000:
            r3 = null;
            if (!r10) { block = 2089; continue; }
            r3 = null;
            if (!r12) { block = 2089; continue; }
            r13 = r11[13];
            r15 = r13.jsx;
            r13 = r11[11];
            r14 = r13.default;
            r13 = {label: null, style: null, open: null, onOpen: null, accessibilityHint: null};
            r13.label = r10;
            r16 = r11[20];
            r16 = r16.presetChip;
            r13.style = r16;
            r2 = !r9;
            r2 = !r2;
            r13.open = r2;
            r13.onOpen = r12;
            r16 = "chat.preset.seatHint";
            r16 = Reflect.apply(r4, r1, [r16]);
            r13.accessibilityHint = r16;
            r3 = Reflect.apply(r15, r1, [r14, r13]);
          case 2089:
            r0 = 63;
            r5[r0] = r12;
            r0 = 64;
            r5[r0] = r10;
            r0 = 65;
            r5[r0] = r9;
            r0 = 66;
            r5[r0] = r4;
            r0 = 67;
            r5[r0] = r3;
            r6 = r3;
          case 2127:
            r3 = r5[68];
            if (!(r3 === r8)) { block = 2157; continue; }
            r3 = r5[69];
            if (!(r3 === r7)) { block = 2157; continue; }
            r3 = r5[70];
            if (!(r3 === r6)) { block = 2157; continue; }
            r3 = r5[71];
            block = 2252; continue;
          case 2157:
            r4 = r11[13];
            r10 = r4.jsxs;
            r4 = r11[4];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r11 = r11[20];
            r11 = r11.chipRow;
            r4.style = r11;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r11[2] = r6;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 68;
            r5[r0] = r8;
            r0 = 69;
            r5[r0] = r7;
            r0 = 70;
            r5[r0] = r6;
            r0 = 71;
            r5[r0] = r4;
            r3 = r4;
          case 2252:
            return r3;
        }
      }
    }, env);
  }

  // F18991 · SelectorSheets
  function make18991(env) {
    return H.capture(function SelectorSheets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r17 = H.scope(env);
            r7 = arg1;
            r6 = r4[0];
            r3 = r4[1];
            r5 = r3[14];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 16;
            r5 = Reflect.apply(r5, r1, [r0]);
            r8 = r7.picker;
            r9 = r7.onClose;
            r15 = r7.deviceOptions;
            r11 = r7.selectedDeviceId;
            r17[0] = r11;
            r14 = r7.onPickDevice;
            r17[1] = r14;
            r10 = r7.workspaceRows;
            r13 = r7.onPickTarget;
            r17[2] = r13;
            r7 = r3[15];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r16 = r7.colors;
            r17[3] = r16;
            r3 = r3[16];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.useT;
            r18 = Reflect.apply(r3, r1, []);
            if (r8) { block = 147; continue; }
            r2 = null;
            return r2;
          case 147:
            r6 = r8.kind;
            r3 = "device";
            r2 = r6 === r3;
            r12 = r8.anchor;
            r6 = "misc.optionList.searchWorkspace";
            if (!r2) { block = 177; continue; }
            r6 = "misc.optionList.searchDevice";
          case 177:
            r3 = r5[0];
            if (!(r3 === r18)) { block = 199; continue; }
            r3 = r5[1];
            if (!(r3 === r6)) { block = 199; continue; }
            r7 = r5[2];
            block = 227; continue;
          case 199:
            r3 = Reflect.apply(r18, r1, [r6]);
            r0 = 0;
            r5[r0] = r18;
            r0 = 1;
            r5[r0] = r6;
            r0 = 2;
            r5[r0] = r3;
            r7 = r3;
          case 227:
            r3 = r5[3];
            if (!(r3 === r16)) { block = 289; continue; }
            r3 = r5[4];
            if (!(r3 === r2)) { block = 289; continue; }
            r3 = r5[5];
            if (!(r3 === r15)) { block = 289; continue; }
            r3 = r5[6];
            if (!(r3 === r14)) { block = 289; continue; }
            r3 = r5[7];
            if (!(r3 === r13)) { block = 289; continue; }
            r3 = r5[8];
            if (!(r3 === r11)) { block = 289; continue; }
            r3 = r5[9];
            if (!(r3 === r10)) { block = 289; continue; }
            r6 = r5[10];
            block = 383; continue;
          case 289:
            if (r2) { block = 309; continue; }
            r18 = r10.map;
            r3 = make29821(r17);
            r3 = Reflect.apply(r18, r10, [r3]);
            block = 324; continue;
          case 309:
            r18 = r15.map;
            r17 = make29820(r17);
            r3 = Reflect.apply(r18, r15, [r17]);
          case 324:
            r0 = 3;
            r5[r0] = r16;
            r0 = 4;
            r5[r0] = r2;
            r0 = 5;
            r5[r0] = r15;
            r0 = 6;
            r5[r0] = r14;
            r0 = 7;
            r5[r0] = r13;
            r0 = 8;
            r5[r0] = r11;
            r0 = 9;
            r5[r0] = r10;
            r0 = 10;
            r5[r0] = r3;
            r6 = r3;
          case 383:
            r3 = r5[11];
            if (!(r3 === r9)) { block = 427; continue; }
            r10 = r5[12];
            r3 = r8.anchor;
            if (!(r10 === r3)) { block = 427; continue; }
            r3 = r5[13];
            if (!(r3 === r7)) { block = 427; continue; }
            r3 = r5[14];
            if (!(r3 === r6)) { block = 427; continue; }
            r3 = r5[15];
            block = 521; continue;
          case 427:
            r10 = r4[13];
            r11 = r10.jsx;
            r4 = r4[9];
            r10 = r4.default;
            r4 = {anchor: null, onClose: null, searchPlaceholder: null, options: null};
            r4.anchor = r12;
            r4.onClose = r9;
            r4.searchPlaceholder = r7;
            r4.options = r6;
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 11;
            r5[r0] = r9;
            r8 = r8.anchor;
            r0 = 12;
            r5[r0] = r8;
            r0 = 13;
            r5[r0] = r7;
            r0 = 14;
            r5[r0] = r6;
            r0 = 15;
            r5[r0] = r4;
            r3 = r4;
          case 521:
            return r3;
        }
      }
    }, env);
  }

  // F18992 · HomeComposerLive
  function make18992(env) {
    return H.capture(function HomeComposerLive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, step;
      r9 = env;
      r16 = H.scope(env);
      r15 = arg1;
      r16[0] = r15;
      r14 = r15.api;
      r16[1] = r14;
      r13 = r15.catalogSessionId;
      r44 = r15.draftKey;
      r16[2] = r44;
      r52 = r15.deviceLabel;
      r34 = r15.workspaceLabel;
      r46 = r15.sending;
      r16[3] = r46;
      r47 = r15.onChangeInput;
      r6 = r15.onSend;
      r16[4] = r6;
      r6 = r15.openWithPhoto;
      r16[5] = r6;
      r24 = r15.deviceOptions;
      r23 = r15.selectedDeviceId;
      r16[6] = r23;
      r21 = r15.workspaceRows;
      r22 = r15.onPickDevice;
      r20 = r15.onPickTarget;
      r7 = r9[0];
      r6 = r9[1];
      r8 = r6[16];
      r2 = void 0;
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.useT;
      r8 = Reflect.apply(r8, r2, []);
      r16[7] = r8;
      r10 = r6[21];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.useTextScale;
      r17 = Reflect.apply(r10, r2, []);
      r10 = r9[3];
      r11 = r10.useState;
      r4 = null;
      r12 = Reflect.apply(r11, r2, [r4]);
      r18 = r12;
      r11 = H.begin(r18);
      r12 = r18;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r19 = r11;
      r3 = r19 === r2;
      r25 = void 0;
      if (!(r3)) {
        r25 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
        r19 = r11;
        r5 = r19 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r18;
          r3 = r5;
        }
      }
      r16[8] = r12;
      if (!(r3)) {
        H.close(r11, false);
      }
      r11 = r6[22];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useSharedValue;
      r11 = r6[23];
      r11 = Reflect.apply(r7, r2, [r11]);
      r11 = r11.composerStatsReservedHeight;
      r11 = Reflect.apply(r11, r2, [r17]);
      r0 = 2;
      r11 = r11 + r0;
      r31 = Reflect.apply(r12, r2, [r11]);
      r16[9] = r31;
      r17 = r10.useCallback;
      r12 = [];
      r12[0] = r31;
      r11 = make29822(r16);
      r39 = Reflect.apply(r17, r2, [r11, r12]);
      r11 = r15.cardTopShared;
      r16[10] = r11;
      r17 = r10.useCallback;
      r12 = [];
      r12[0] = r11;
      r11 = make29823(r16);
      r38 = Reflect.apply(r17, r2, [r11, r12]);
      r11 = r6[24];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useKeyboardDock;
      r11 = {coveredBottom: null, liftShared: null};
      r11.coveredBottom = r31;
      r15 = r15.liftShared;
      r11.liftShared = r15;
      r11 = Reflect.apply(r12, r2, [r11]);
      r18 = r11.floatingAnchorAnimatedStyle;
      r40 = r11.statsKeyboardStyle;
      r29 = r11.anchorBottomInset;
      r27 = r11.keyboardClaimed;
      r11 = r6[25];
      r11 = Reflect.apply(r7, r2, [r11]);
      r11 = r11.useSettledMeasured;
      r0 = 0;
      r28 = Reflect.apply(r11, r2, [r0]);
      r16[11] = r28;
      r11 = r6[26];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useChatModelChrome;
      r11 = {api: null, sessionId: "", readonlyNotice: null, pageKey: null};
      r11.api = r14;
      r15 = r6[27];
      r15 = Reflect.apply(r7, r2, [r15]);
      r15 = r15.HOME_PAGE_KEY;
      r11.pageKey = r15;
      r19 = Reflect.apply(r12, r2, [r11]);
      r16[12] = r19;
      r11 = r6[28];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useChatTeamMode;
      r11 = {api: null, sessionId: "", projection: void 0, refreshStats: null, pageKey: null};
      r11.api = r14;
      r15 = make29824(r2);
      r11.refreshStats = r15;
      r15 = r6[27];
      r15 = Reflect.apply(r7, r2, [r15]);
      r15 = r15.HOME_PAGE_KEY;
      r11.pageKey = r15;
      r26 = Reflect.apply(r12, r2, [r11]);
      r12 = r10.useState;
      r11 = make29825(r16);
      r12 = Reflect.apply(r12, r2, [r11]);
      r15 = r12;
      r11 = H.begin(r15);
      r12 = r15;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r17 = r11;
      r3 = r17 === r2;
      r17 = void 0;
      if (!(r3)) {
        r17 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r30 = r11;
        r5 = r30 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r15;
          r3 = r5;
        }
      }
      r16[13] = r12;
      if (!(r3)) {
        H.close(r11, false);
      }
      r15 = r10.useEffect;
      r12 = [];
      r12[0] = r14;
      r11 = make29826(r16);
      r11 = Reflect.apply(r15, r2, [r11, r12]);
      r11 = r6[30];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useChatPermission;
      r11 = {api: null, sessionId: "", title: "", forwardedKey: null, hostedPermission: null, hostedPlanMode: void 0, refreshStats: null, t: null};
      r11.api = r14;
      r15 = r6[27];
      r15 = Reflect.apply(r7, r2, [r15]);
      r15 = r15.HOME_PAGE_KEY;
      r11.forwardedKey = r15;
      r15 = r6[29];
      r15 = Reflect.apply(r7, r2, [r15]);
      r30 = r15.permissionSnapshot;
      r15 = r14.session;
      r15 = Reflect.apply(r30, r2, [r15]);
      if (!(!(r15 == r4))) {
        r15 = r17;
      }
      if (!(!(r15 == r4))) {
        r15 = void 0;
      }
      r11.hostedPermission = r15;
      r15 = make29827(r2);
      r11.refreshStats = r15;
      r11.t = r8;
      r41 = Reflect.apply(r12, r2, [r11]);
      r16[14] = r41;
      r11 = r6[31];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useChatCwdAndPresets;
      r11 = {api: null, sessionId: "", summaryCwd: null, forwardedKey: null, chatReady: true, messagesLength: 0, newSession: true, t: null};
      r11.api = r14;
      r15 = r6[27];
      r15 = Reflect.apply(r7, r2, [r15]);
      r15 = r15.HOME_PAGE_KEY;
      r11.forwardedKey = r15;
      r11.t = r8;
      r17 = Reflect.apply(r12, r2, [r11]);
      r16[15] = r17;
      r11 = r6[32];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useChatComposerMenus;
      r11 = {api: null, sessionId: null, t: null};
      r11.api = r14;
      r11.sessionId = r13;
      r11.t = r8;
      r42 = Reflect.apply(r12, r2, [r11]);
      r11 = r6[33];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useChatImageLimits;
      r11 = globalThis;
      r11 = H.globalValue("Boolean");
      r11 = Reflect.apply(r11, r2, [r13]);
      r13 = Reflect.apply(r12, r2, [r14, r13, r11]);
      r11 = r6[34];
      r11 = Reflect.apply(r7, r2, [r11]);
      r12 = r11.useChatMedia;
      r11 = {isSending: null, getAttachments: null, limitsRef: null, setError: null, setAttachments: null};
      r14 = make29828(r16);
      r11.isSending = r14;
      r14 = make29829(r16);
      r11.getAttachments = r14;
      r11.limitsRef = r13;
      r16.imageLimits = r13;
      r13 = make29830(r9);
      r11.setError = r13;
      r13 = make29831(r16);
      r11.setAttachments = r13;
      r43 = Reflect.apply(r12, r2, [r11]);
      r16[16] = r43;
      r12 = r10.useState;
      r11 = [];
      r12 = Reflect.apply(r12, r2, [r11]);
      r13 = r12;
      r11 = H.begin(r13);
      r12 = r13;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r14 = r11;
      r3 = r14 === r2;
      r48 = void 0;
      if (!(r3)) {
        r48 = r12;
      }
      r16[17] = r48;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r14 = r11;
        r5 = r14 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r13;
          r3 = r5;
        }
      }
      r16[18] = r12;
      if (!(r3)) {
        H.close(r11, false);
      }
      r11 = r10.useCallback;
      r10 = [];
      r10[0] = r8;
      r8 = make29832(r16);
      r45 = Reflect.apply(r11, r2, [r8, r10]);
      r10 = r24.find;
      r8 = make29833(r16);
      r51 = Reflect.apply(r10, r24, [r8]);
      r8 = r6[39];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.useRecentPhotoPreview;
      r8 = Reflect.apply(r8, r2, []);
      r6 = r6[40];
      r6 = Reflect.apply(r7, r2, [r6]);
      r7 = r6.useAlbumInbox;
      r6 = {enabled: null, attach: null};
      r6.enabled = r8;
      r8 = make29834(r16);
      r6.attach = r8;
      r36 = Reflect.apply(r7, r2, [r6]);
      r16[19] = r36;
      r14 = r9[13];
      r8 = r14.jsx;
      r30 = r9[4];
      r7 = r30.View;
      r6 = {style: null, pointerEvents: "box-none", children: null};
      r10 = r30.StyleSheet;
      r10 = r10.absoluteFill;
      r6.style = r10;
      r11 = r14.jsxs;
      r10 = r9[6];
      r10 = r10.default;
      r15 = r14.jsxs;
      r12 = r9[8];
      r13 = r12.default;
      r12 = {mode: "anchor", closedInset: null, coveredShared: null, paused: null, style: null, animatedFallback: null, onLayout: null, pointerEvents: "box-none", children: null};
      r12.closedInset = r29;
      r12.coveredShared = r31;
      r12.paused = r27;
      r33 = r9[20];
      r27 = r33.dockAnchor;
      r12.style = r27;
      r12.animatedFallback = r18;
      r18 = make29835(r16);
      r12.onLayout = r18;
      r31 = r14.jsxs;
      r27 = r30.View;
      r18 = {style: null, pointerEvents: "auto", onLayout: null, children: null};
      r32 = r33.dockStack;
      r18.style = r32;
      r32 = make29836(r16);
      r18.onLayout = r32;
      r37 = r14.jsx;
      r35 = r9[15];
      r32 = {files: null, onRemove: null};
      r32.files = r48;
      r48 = make29837(r16);
      r32.onRemove = r48;
      r35 = Reflect.apply(r37, r2, [r35, r32]);
      r32 = [];
      r32[0] = r35;
      r37 = r14.jsx;
      r35 = r9[5];
      r35 = r35.default;
      r50 = r14.jsx;
      r49 = r9[16];
      r48 = {deviceLabel: null, workspaceLabel: null, selectedHostPlatform: null, deviceOffline: null, deviceOpen: null, workspaceOpen: null, onOpenDevice: null, onOpenWorkspace: null, presetLabel: null, presetOpen: null, onOpenPreset: null};
      r48.deviceLabel = r52;
      r48.workspaceLabel = r34;
      r3 = r51 == r4;
      r34 = void 0;
      if (!(r3)) {
        r34 = r51.hostPlatform;
      }
      r48.selectedHostPlatform = r34;
      r3 = r51 == r4;
      r34 = void 0;
      if (!(r3)) {
        r34 = r51.online;
      }
      r3 = false;
      r3 = r34 === r3;
      r48.deviceOffline = r3;
      r3 = r25 == r4;
      r51 = void 0;
      if (!(r3)) {
        r51 = r25.kind;
      }
      r34 = "device";
      r3 = r51 === r34;
      r48.deviceOpen = r3;
      r3 = r25 == r4;
      r51 = void 0;
      if (!(r3)) {
        r51 = r25.kind;
      }
      r34 = "workspace";
      r3 = r51 === r34;
      r48.workspaceOpen = r3;
      r34 = make29838(r16);
      r48.onOpenDevice = r34;
      r34 = make29839(r16);
      r48.onOpenWorkspace = r34;
      r34 = r17.presetSelected;
      r3 = r34 == r4;
      r51 = void 0;
      if (!(r3)) {
        r51 = r34.label;
      }
      if (!(!(r51 == r4))) {
        r51 = "";
      }
      r34 = {cardHeader: null, draftKey: null, onChangeInput: null, sending: null, onSend: null, onPickImage: null, onPickCamera: null, onPickFile: null, attachmentsKey: null, onRemoveAttachment: null, onRetryAttachment: null, onComposerFocus: null, showRecentPhotoToggle: true, commands: null, modelLabel: null, modelBadge: null, modelBadgeTone: null, modelEffortLabel: null, modelEffortColor: null, modelOpen: null, onOpenModel: null, permissions: null, onPermissionChange: null, permissionPending: null, stats: null, statsKeyboardStyle: null, onBelowCardHeight: null, onCardTop: null};
      r48.presetLabel = r51;
      r51 = r17.presetMenuAnchor;
      r3 = !r51;
      r3 = !r3;
      r48.presetOpen = r3;
      r51 = make29840(r16);
      r48.onOpenPreset = r51;
      r48 = Reflect.apply(r50, r2, [r49, r48]);
      r34.cardHeader = r48;
      r34.draftKey = r44;
      r34.onChangeInput = r47;
      r34.sending = r46;
      r46 = make29841(r16);
      r34.onSend = r46;
      r46 = make29842(r16);
      r34.onPickImage = r46;
      r46 = make29843(r16);
      r34.onPickCamera = r46;
      r34.onPickFile = r45;
      r34.attachmentsKey = r44;
      r44 = r43.removeAttachment;
      r34.onRemoveAttachment = r44;
      r43 = r43.retryAttachment;
      r34.onRetryAttachment = r43;
      r43 = r36.check;
      r34.onComposerFocus = r43;
      r42 = r42.commandCatalog;
      r34.commands = r42;
      r42 = r19.modelLabel;
      r34.modelLabel = r42;
      r42 = r19.liveModelBadge;
      r34.modelBadge = r42;
      r42 = r19.liveModelBadgeTone;
      r34.modelBadgeTone = r42;
      r42 = r19.effortLabel;
      r34.modelEffortLabel = r42;
      r42 = r19.chipEffortColor;
      r34.modelEffortColor = r42;
      r42 = r19.modelOpen;
      r34.modelOpen = r42;
      r42 = r19.openModelPicker;
      r34.onOpenModel = r42;
      r42 = r41.permission;
      r34.permissions = r42;
      r42 = make29844(r16);
      r34.onPermissionChange = r42;
      r42 = r41.permissionPending;
      r41 = "";
      r3 = r42 !== r41;
      r34.permissionPending = r3;
      r41 = r9[14];
      r34.stats = r41;
      r34.statsKeyboardStyle = r40;
      r34.onBelowCardHeight = r39;
      if (arg1.onHomeHeight) r34.placeholder = "想让 Pilot 做什么？";
      r34.onCardTop = r38;
      r34 = Reflect.apply(r37, r2, [r35, r34]);
      r32[1] = r34;
      r18.children = r32;
      r27 = Reflect.apply(r31, r2, [r27, r18]);
      r18 = [];
      r18[0] = r27;
      r31 = r36.photo;
      r27 = null;
      if (r31) {
        r32 = r14.jsx;
        r31 = r30.View;
        r30 = {style: null, children: null};
        r34 = r33.recentPhotoSlot;
        r33 = [];
        r33[0] = r34;
        r34 = {transform: null};
        r37 = {translateY: null};
        r35 = r28.value;
        r1 = 8;
        r35 = r35 + r1;
        r1 = -r35;
        r37.translateY = r1;
        r35 = [];
        r35[0] = r37;
        r34.transform = r35;
        r33[1] = r34;
        r30.style = r33;
        r35 = r14.jsx;
        r33 = r9[7];
        r34 = r33.default;
        r33 = {photo: null, onAttach: null};
        r37 = r36.photo;
        r33.photo = r37;
        r36 = r36.attach;
        r33.onAttach = r36;
        r33 = Reflect.apply(r35, r2, [r34, r33]);
        r30.children = r33;
        r27 = Reflect.apply(r32, r2, [r31, r30]);
      }
      r18[1] = r27;
      r12.children = r18;
      r13 = Reflect.apply(r15, r2, [r13, r12]);
      r12 = [];
      r12[0] = r13;
      r18 = r14.jsx;
      r13 = r9[10];
      r15 = r13.default;
      r13 = {visible: null, bottomInset: null, anchor: null, pane: null, loading: null, groups: null, vendors: null, label: null, labelBadge: null, currentProviderId: null, currentModelId: null, currentVendor: null, currentReasoning: null, effectiveEffort: null, effortLabel: null, effortChoices: null, optionRows: null, allGroups: null, modelVisibility: null, onToggleModelHidden: null, teamAvailable: null, teamEnabled: null, teamPending: null, onToggleTeam: null, onClose: null, onPaneChange: null, onPickModel: null, onPickEffort: null, onPickOption: null};
      r27 = r19.modelOpen;
      r13.visible = r27;
      r27 = r28.value;
      r3 = r27 > r0;
      r27 = void 0;
      if (r3) {
        r28 = r28.value;
        r27 = r28 + r29;
      }
      r13.bottomInset = r27;
      r27 = r19.modelPickerAnchor;
      r13.anchor = r27;
      r27 = r19.modelPane;
      r13.pane = r27;
      r27 = r19.modelLoading;
      if (!(r27)) {
        r27 = r19.modelHydrating;
      }
      r13.loading = r27;
      r27 = r19.visibleModelGroups;
      r13.groups = r27;
      r27 = r19.modelVendors;
      r13.vendors = r27;
      r27 = r19.modelLabel;
      r13.label = r27;
      r27 = r19.liveModelBadge;
      r13.labelBadge = r27;
      r27 = r19.currentProviderId;
      r13.currentProviderId = r27;
      r27 = r19.currentModelId;
      r13.currentModelId = r27;
      r27 = r19.currentVendor;
      r13.currentVendor = r27;
      r27 = r19.currentReasoning;
      r13.currentReasoning = r27;
      r27 = r19.effectiveEffort;
      r13.effectiveEffort = r27;
      r27 = r19.effortLabel;
      r13.effortLabel = r27;
      r27 = r19.effortChoices;
      r13.effortChoices = r27;
      r27 = r19.optionRows;
      r13.optionRows = r27;
      r27 = r19.routableModelGroups;
      r13.allGroups = r27;
      r27 = r19.modelVisibility;
      r13.modelVisibility = r27;
      r27 = r19.toggleModelHidden;
      r13.onToggleModelHidden = r27;
      r27 = r26.available;
      r13.teamAvailable = r27;
      r27 = r26.enabled;
      r13.teamEnabled = r27;
      r27 = r26.pending;
      r13.teamPending = r27;
      r26 = r26.toggle;
      r13.onToggleTeam = r26;
      r26 = make29845(r16);
      r13.onClose = r26;
      r26 = r19.setModelPane;
      r13.onPaneChange = r26;
      r26 = r19.pickModel;
      r13.onPickModel = r26;
      r26 = r19.pickEffort;
      r13.onPickEffort = r26;
      r19 = r19.pickOption;
      r13.onPickOption = r19;
      r13 = Reflect.apply(r18, r2, [r15, r13]);
      r12[1] = r13;
      r13 = null;
      if (r25) {
        r19 = r14.jsx;
        r18 = r9[17];
        r15 = {picker: null, onClose: null, deviceOptions: null, selectedDeviceId: null, onPickDevice: null, workspaceRows: null, onPickTarget: null};
        r15.picker = r25;
        r25 = make29846(r16);
        r15.onClose = r25;
        r15.deviceOptions = r24;
        r15.selectedDeviceId = r23;
        r15.onPickDevice = r22;
        r15.workspaceRows = r21;
        r15.onPickTarget = r20;
        r13 = Reflect.apply(r19, r2, [r18, r15]);
      }
      r12[2] = r13;
      r15 = r17.presetSelected;
      r13 = null;
      if (r15) {
        r15 = r17.presetMenuAnchor;
        r13 = null;
        if (r15) {
          r15 = r14.jsx;
          r9 = r9[11];
          r14 = r9.AgentPresetMenu;
          r9 = {anchor: null, options: null, selectedId: null, onPick: null, onClose: null};
          r18 = r17.presetMenuAnchor;
          r9.anchor = r18;
          r18 = r17.presetOptions;
          r9.options = r18;
          r18 = r17.presetSelectedId;
          r9.selectedId = r18;
          r17 = r17.pickPreset;
          r9.onPick = r17;
          r16 = make29847(r16);
          r9.onClose = r16;
          r13 = Reflect.apply(r15, r2, [r14, r9]);
        }
      }
      r9 = {children: null};
      r12[3] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F18993 · HomeComposerPlain
  function make18993(env) {
    return H.capture(function HomeComposerPlain(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      r8 = env;
      r20 = H.scope(null);
      r9 = arg1;
      r20[0] = r9;
      r34 = r9.draftKey;
      r39 = r9.deviceLabel;
      r25 = r9.workspaceLabel;
      r33 = r9.sending;
      r32 = r9.onChangeInput;
      r31 = r9.onSend;
      r19 = r9.deviceOptions;
      r18 = r9.selectedDeviceId;
      r20[1] = r18;
      r16 = r9.workspaceRows;
      r17 = r9.onPickDevice;
      r15 = r9.onPickTarget;
      r7 = r8[0];
      r6 = r8[1];
      r5 = r6[21];
      r1 = void 0;
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r5.useTextScale;
      r11 = Reflect.apply(r5, r1, []);
      r5 = r6[22];
      r5 = Reflect.apply(r7, r1, [r5]);
      r10 = r5.useSharedValue;
      r5 = r6[23];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r5.composerStatsReservedHeight;
      r5 = Reflect.apply(r5, r1, [r11]);
      r0 = 2;
      r5 = r5 + r0;
      r26 = Reflect.apply(r10, r1, [r5]);
      r20[2] = r26;
      r5 = r8[3];
      r12 = r5.useCallback;
      r11 = [];
      r11[0] = r26;
      r10 = make29848(r20);
      r29 = Reflect.apply(r12, r1, [r10, r11]);
      r10 = r9.cardTopShared;
      r20[3] = r10;
      r12 = r5.useCallback;
      r11 = [];
      r11[0] = r10;
      r10 = make29849(r20);
      r28 = Reflect.apply(r12, r1, [r10, r11]);
      r6 = r6[24];
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r6.useKeyboardDock;
      r6 = {coveredBottom: null, liftShared: null};
      r6.coveredBottom = r26;
      r9 = r9.liftShared;
      r6.liftShared = r9;
      r6 = Reflect.apply(r7, r1, [r6]);
      r23 = r6.floatingAnchorAnimatedStyle;
      r30 = r6.statsKeyboardStyle;
      r27 = r6.anchorBottomInset;
      r24 = r6.keyboardClaimed;
      r5 = r5.useState;
      r3 = null;
      r6 = Reflect.apply(r5, r1, [r3]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r9 = r5;
      r2 = r9 === r1;
      r21 = void 0;
      if (!(r2)) {
        r21 = r6;
      }
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r9 = r5;
        r4 = r9 === r1;
        r6 = void 0;
        r2 = r4;
        if (!(r4)) {
          r6 = r7;
          r2 = r4;
        }
      }
      r20[4] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r6 = r19.find;
      r5 = make29850(r20);
      r38 = Reflect.apply(r6, r19, [r5]);
      r13 = r8[13];
      r7 = r13.jsx;
      r22 = r8[4];
      r6 = r22.View;
      r5 = {style: null, pointerEvents: "box-none", children: null};
      r9 = r22.StyleSheet;
      r9 = r9.absoluteFill;
      r5.style = r9;
      r10 = r13.jsxs;
      r9 = r8[6];
      r9 = r9.default;
      r14 = r13.jsx;
      r11 = r8[8];
      r12 = r11.default;
      r11 = {mode: "anchor", closedInset: null, coveredShared: null, paused: null, style: null, animatedFallback: null, onLayout: null, pointerEvents: "box-none", children: null};
      r11.closedInset = r27;
      r11.coveredShared = r26;
      r11.paused = r24;
      r26 = r8[20];
      r24 = r26.dockAnchor;
      r11.style = r24;
      r11.animatedFallback = r23;
      r23 = make29851(r20);
      r11.onLayout = r23;
      r24 = r13.jsx;
      r23 = r22.View;
      r22 = {style: null, pointerEvents: "auto", children: null};
      r26 = r26.dockStack;
      r22.style = r26;
      r27 = r13.jsx;
      r26 = r8[5];
      r26 = r26.default;
      r37 = r13.jsx;
      r36 = r8[16];
      r35 = {deviceLabel: null, workspaceLabel: null, selectedHostPlatform: null, deviceOpen: null, workspaceOpen: null, onOpenDevice: null, onOpenWorkspace: null};
      r35.deviceLabel = r39;
      r35.workspaceLabel = r25;
      r2 = r38 == r3;
      r25 = void 0;
      if (!(r2)) {
        r25 = r38.hostPlatform;
      }
      r35.selectedHostPlatform = r25;
      r2 = r21 == r3;
      r38 = void 0;
      if (!(r2)) {
        r38 = r21.kind;
      }
      r25 = "device";
      r2 = r38 === r25;
      r35.deviceOpen = r2;
      r2 = r21 == r3;
      r39 = void 0;
      if (!(r2)) {
        r39 = r21.kind;
      }
      r25 = {plain: true, cardHeader: null, draftKey: null, sending: null, onChangeInput: null, onSend: null, stats: null, statsKeyboardStyle: null, onBelowCardHeight: null, onCardTop: null};
      r38 = "workspace";
      r2 = r39 === r38;
      r35.workspaceOpen = r2;
      r38 = make29852(r20);
      r35.onOpenDevice = r38;
      r38 = make29853(r20);
      r35.onOpenWorkspace = r38;
      r35 = Reflect.apply(r37, r1, [r36, r35]);
      r25.cardHeader = r35;
      r25.draftKey = r34;
      r25.sending = r33;
      r25.onChangeInput = r32;
      r25.onSend = r31;
      r31 = r8[14];
      r25.stats = r31;
      r25.statsKeyboardStyle = r30;
      r25.onBelowCardHeight = r29;
      if (arg1.onHomeHeight) r25.placeholder = "想让 Pilot 做什么？";
      r25.onCardTop = r28;
      r25 = Reflect.apply(r27, r1, [r26, r25]);
      r22.children = r25;
      r22 = Reflect.apply(r24, r1, [r23, r22]);
      r11.children = r22;
      r12 = Reflect.apply(r14, r1, [r12, r11]);
      r11 = [];
      r11[0] = r12;
      r12 = null;
      if (r21) {
        r14 = r13.jsx;
        r13 = r8[17];
        r8 = {picker: null, onClose: null, deviceOptions: null, selectedDeviceId: null, onPickDevice: null, workspaceRows: null, onPickTarget: null};
        r8.picker = r21;
        r20 = make29854(r20);
        r8.onClose = r20;
        r8.deviceOptions = r19;
        r8.selectedDeviceId = r18;
        r8.onPickDevice = r17;
        r8.workspaceRows = r16;
        r8.onPickTarget = r15;
        r12 = Reflect.apply(r14, r1, [r13, r8]);
      }
      r8 = {children: null};
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F29817 · _t
  function make29817(env) {
    return H.capture(function _t(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_p = env.p;
      const value = get_p[13];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[20];
      const get_stagedFileRow = value4.stagedFileRow;
      const value5 = [];
      value5[0] = get_stagedFileRow;
      const value6 = {backgroundColor: null};
      const value7 = env[1];
      const get_innerBlockBg = value7.innerBlockBg;
      value6.backgroundColor = get_innerBlockBg;
      value5[1] = value6;
      value3.style = value5;
      const get_jsx = value.jsx;
      const value8 = get_p[12];
      const get_default = value8.default;
      const value9 = {style: null, numberOfLines: 1, children: null};
      const get_stagedFileName = value4.stagedFileName;
      const value10 = [];
      value10[0] = get_stagedFileName;
      const value11 = {color: null};
      const get_text = value7.text;
      value11.color = get_text;
      value10[1] = value11;
      value9.style = value10;
      const get_name = arg1.name;
      value9.children = get_name;
      const value12 = get_jsx(get_default, value9);
      const value13 = [];
      value13[0] = value12;
      const get_jsx2 = value.jsx;
      const value14 = get_p[2];
      const get_default2 = value14.default;
      const value15 = {style: null, onPress: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      const get_stagedFileRemove = value4.stagedFileRemove;
      value15.style = get_stagedFileRemove;
      value15.onPress = make35554(scope);
      const value16 = {top: 12, bottom: 12, left: 12, right: 12};
      value15.hitSlop = value16;
      const value17 = env[2];
      const value18 = {name: null};
      const get_name2 = arg1.name;
      value18.name = get_name2;
      const value19 = value17("chat.composer.removeAttachment", value18);
      value15.accessibilityLabel = value19;
      const get_jsx3 = value.jsx;
      const value20 = get_p[0];
      const value21 = get_p[1];
      const value22 = value21[17];
      const value23 = value20(value22);
      const get_IconCloseOutline16 = value23.IconCloseOutline16;
      const value24 = {size: 14, color: null};
      const get_text2 = value7.text;
      value24.color = get_text2;
      const value25 = get_jsx3(get_IconCloseOutline16, value24);
      value15.children = value25;
      const value26 = get_jsx2(get_default2, value15);
      value13[1] = value26;
      value3.children = value13;
      const get_uri = arg1.uri;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value27 = Reflect.apply(get_concat, "", [get_uri, "-", arg2]);
      return get_jsxs(get_View, value3, value27);
    }, env);
  }

  // F29818 · t5
  function make29818(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[20];
      r3 = r2.chip;
      r0 = [];
      r0[0] = r3;
      r2 = r2.deviceChip;
      r0[1] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F29819 · t16
  function make29819(env) {
    return H.capture(function t16(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[20];
      r3 = r2.chip;
      r0 = [];
      r0[0] = r3;
      r2 = r2.workspaceChip;
      r0[1] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F29820
  function make29820(env) {
    return H.capture(function fn29820(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {key: null, label: null, selected: null, lead: null, onPress: null};
      const get_deviceId = arg1.deviceId;
      value.key = get_deviceId;
      const get_name = arg1.name;
      value.label = get_name;
      const get_deviceId2 = arg1.deviceId;
      const value2 = env[0];
      const value3 = get_deviceId2 === value2;
      value.selected = value3;
      const get_p = env.p;
      const value4 = get_p[13];
      const get_jsx = value4.jsx;
      const value5 = get_p[0];
      const value6 = get_p[1];
      const value7 = value6[20];
      const value8 = value5(value7);
      const get_DevicePlatformIcon = value8.DevicePlatformIcon;
      const value9 = {kind: null, size: 15, color: null};
      const value10 = value6[19];
      const value11 = value5(value10);
      const get_deviceIconKind = value11.deviceIconKind;
      const get_hostPlatform = arg1.hostPlatform;
      const value12 = get_deviceIconKind(get_hostPlatform);
      value9.kind = value12;
      const value13 = env[3];
      const get_textMuted = value13.textMuted;
      value9.color = get_textMuted;
      const value14 = get_jsx(get_DevicePlatformIcon, value9);
      value.lead = value14;
      value.onPress = make35555(scope);
      return value;
    }, env);
  }

  // F29821
  function make29821(env) {
    return H.capture(function fn29821(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {key: null, label: null, selected: null, onPress: null};
      const get_key = arg1.key;
      value.key = get_key;
      const get_label = arg1.label;
      value.label = get_label;
      const get_selected = arg1.selected;
      value.selected = get_selected;
      value.onPress = make35556(scope);
      return value;
    }, env);
  }

  // F29822
  function make29822(env) {
    return H.capture(function fn29822(arg1) {
      const value = env[9];
      value.value = arg1;
      return void 0;
    }, env);
  }

  // F29823
  function make29823(env) {
    return H.capture(function fn29823(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[10];
      if (r2) {
        r1 = arg1;
        r2.value = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29824 · refreshStats
  function make29824(env) {
    return H.capture(function refreshStats() {
      return void 0;
    }, env);
  }

  // F29825
  function make29825(env) {
    return H.capture(function fn29825() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[29];
      const value4 = value(value3);
      const get_permissionSnapshot = value4.permissionSnapshot;
      const value5 = env[1];
      const get_session = value5.session;
      return get_permissionSnapshot(get_session);
    }, env);
  }

  // F29826
  function make29826(env) {
    return H.capture(function fn29826() {
      const scope = H.scope(env);
      scope[0] = false;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[29];
      const value4 = value(value3);
      const get_loadPermission = value4.loadPermission;
      const value5 = env[1];
      const get_session = value5.session;
      const value6 = get_loadPermission(get_session);
      const get_then = value6.then;
      const value7 = make35557(scope);
      const value8 = Reflect.apply(get_then, value6, [value7]);
      const get_catch = value8.catch;
      const value9 = make35558(void 0);
      Reflect.apply(get_catch, value8, [value9]);
      return make35559(scope);
    }, env);
  }

  // F29827 · refreshStats
  function make29827(env) {
    return H.capture(function refreshStats() {
      return void 0;
    }, env);
  }

  // F29828 · isSending
  function make29828(env) {
    return H.capture(function isSending() {
      return env[3];
    }, env);
  }

  // F29829 · getAttachments
  function make29829(env) {
    return H.capture(function getAttachments() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[35];
      const value4 = value(value3);
      const get_attachmentsOf = value4.attachmentsOf;
      const value5 = env[2];
      return get_attachmentsOf(value5);
    }, env);
  }

  // F29830 · setError
  function make29830(env) {
    return H.capture(function setError(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[36];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      value5.text = arg1;
      return get_showToast(value5);
    }, env);
  }

  // F29831 · setAttachments
  function make29831(env) {
    return H.capture(function setAttachments(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[35];
      const value4 = value(value3);
      const get_writeAttachments = value4.writeAttachments;
      const value5 = env[2];
      return get_writeAttachments(value5, arg1);
    }, env);
  }

  // F29832
  function make29832(env) {
    return H.capture(function fn29832(files) {
      // The media picker already supplies local videos. Only "File" needs a picker.
      if (Array.isArray(files)) return make35560(env)(files);
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[37];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.canPickLocalFiles;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        return r0;
      }
      r1 = env;
      r2 = r2[37];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.pickLocalFiles;
      r4 = Reflect.apply(r2, r0, []);
      r3 = r4.then;
      r2 = make35560(r1);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.catch;
      r1 = make35561(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F29833
  function make29833(env) {
    return H.capture(function fn29833(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[6];
      return get_deviceId === value;
    }, env);
  }

  // F29834 · attach
  function make29834(env) {
    return H.capture(function attach(arg1) {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value = env[5];
      const value2 = value(arg1);
      return Reflect.apply(get_resolve, global_Promise, [value2]);
    }, env);
  }

  // F29835 · onLayout
  function make29835(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[0];
      if (r2.onHomeHeight) r2.onHomeHeight(arg1.nativeEvent.layout.height);
      r1 = r2.heightShared;
      if (r1) {
        r1 = arg1;
        r2 = r2.heightShared;
        r1 = r1.nativeEvent;
        r1 = r1.layout;
        r1 = r1.height;
        r2.value = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29836 · onLayout
  function make29836(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[11];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return Reflect.apply(get_report, value, [get_height]);
    }, env);
  }

  // F29837 · onRemove
  function make29837(env) {
    return H.capture(function onRemove(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[18];
      const value2 = make35562(scope);
      return value(value2);
    }, env);
  }

  // F29838 · onOpenDevice
  function make29838(env) {
    return H.capture(function onOpenDevice(arg1) {
      const value = env[15];
      const get_setPresetMenuAnchor = value.setPresetMenuAnchor;
      Reflect.apply(get_setPresetMenuAnchor, value, [null]);
      const value2 = env[8];
      const value3 = {kind: "device", anchor: null};
      value3.anchor = arg1;
      value2(value3);
      return void 0;
    }, env);
  }

  // F29839 · onOpenWorkspace
  function make29839(env) {
    return H.capture(function onOpenWorkspace(arg1) {
      const value = env[15];
      const get_setPresetMenuAnchor = value.setPresetMenuAnchor;
      Reflect.apply(get_setPresetMenuAnchor, value, [null]);
      const value2 = env[8];
      const value3 = {kind: "workspace", anchor: null};
      value3.anchor = arg1;
      value2(value3);
      return void 0;
    }, env);
  }

  // F29840 · onOpenPreset
  function make29840(env) {
    return H.capture(function onOpenPreset(arg1) {
      const value = env[8];
      value(null);
      const value2 = env[15];
      const get_setPresetMenuAnchor = value2.setPresetMenuAnchor;
      Reflect.apply(get_setPresetMenuAnchor, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F29841 · onSend
  function make29841(env) {
    return H.capture(function onSend() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[12];
            r3 = r4.currentProviderId;
            if (!r3) { block = 25; continue; }
            r3 = r4.currentModelId;
            if (r3) { block = 39; continue; }
          case 25:
            r3 = r4.openModelPicker;
            r3 = Reflect.apply(r3, r4, []);
            r1 = void 0;
            return r1;
          case 39:
            r5 = r2[17];
            if (r2[0].onBoardSend) return r2[0].onBoardSend(r5, r2[18], r2.imageLimits.current);
            r3 = r5.length;
            r0 = 0;
            if (!(r3 > r0)) { block = 92; continue; }
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[41];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.stashHomeFiles;
            r3 = r2[2];
            r3 = Reflect.apply(r4, r1, [r3, r5]);
          case 92:
            r3 = r2[4];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, []);
            r3 = r2[18];
            r2 = [];
            r2 = Reflect.apply(r3, r1, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F29842 · onPickImage
  function make29842(env) {
    return H.capture(function onPickImage(arg1) {
      const value = env[19];
      const get_dismiss = value.dismiss;
      Reflect.apply(get_dismiss, value, []);
      const value2 = env[16];
      const get_pickImage = value2.pickImage;
      Reflect.apply(get_pickImage, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F29843 · onPickCamera
  function make29843(env) {
    return H.capture(function onPickCamera() {
      const value = env[19];
      const get_dismiss = value.dismiss;
      Reflect.apply(get_dismiss, value, []);
      const value2 = env[16];
      const get_captureImage = value2.captureImage;
      Reflect.apply(get_captureImage, value2, []);
      return void 0;
    }, env);
  }

  // F29844 · onPermissionChange
  function make29844(env) {
    return H.capture(function onPermissionChange(arg1) {
      const value = env[14];
      const get_changePermission = value.changePermission;
      Reflect.apply(get_changePermission, value, [arg1]);
      return void 0;
    }, env);
  }

  // F29845 · onClose
  function make29845(env) {
    return H.capture(function onClose() {
      const value = env[12];
      const get_setModelOpen = value.setModelOpen;
      return Reflect.apply(get_setModelOpen, value, [false]);
    }, env);
  }

  // F29846 · onClose
  function make29846(env) {
    return H.capture(function onClose() {
      const value = env[8];
      return value(null);
    }, env);
  }

  // F29847 · onClose
  function make29847(env) {
    return H.capture(function onClose() {
      const value = env[15];
      const get_setPresetMenuAnchor = value.setPresetMenuAnchor;
      return Reflect.apply(get_setPresetMenuAnchor, value, [null]);
    }, env);
  }

  // F29848
  function make29848(env) {
    return H.capture(function fn29848(arg1) {
      const value = env[2];
      value.value = arg1;
      return void 0;
    }, env);
  }

  // F29849
  function make29849(env) {
    return H.capture(function fn29849(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[3];
      if (r2) {
        r1 = arg1;
        r2.value = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29850
  function make29850(env) {
    return H.capture(function fn29850(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[1];
      return get_deviceId === value;
    }, env);
  }

  // F29851 · onLayout
  function make29851(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[0];
      if (r2.onHomeHeight) r2.onHomeHeight(arg1.nativeEvent.layout.height);
      r1 = r2.heightShared;
      if (r1) {
        r1 = arg1;
        r2 = r2.heightShared;
        r1 = r1.nativeEvent;
        r1 = r1.layout;
        r1 = r1.height;
        r2.value = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29852 · onOpenDevice
  function make29852(env) {
    return H.capture(function onOpenDevice(arg1) {
      const value = env[4];
      const value2 = {kind: "device", anchor: null};
      value2.anchor = arg1;
      return value(value2);
    }, env);
  }

  // F29853 · onOpenWorkspace
  function make29853(env) {
    return H.capture(function onOpenWorkspace(arg1) {
      const value = env[4];
      const value2 = {kind: "workspace", anchor: null};
      value2.anchor = arg1;
      return value(value2);
    }, env);
  }

  // F29854 · onClose
  function make29854(env) {
    return H.capture(function onClose() {
      const value = env[4];
      return value(null);
    }, env);
  }

  // F35554 · onPress
  function make35554(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35555 · onPress
  function make35555(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F35556 · onPress
  function make35556(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const get_target = value2.target;
      return value(get_target);
    }, env);
  }

  // F35557
  function make35557(env) {
    return H.capture(function fn35557(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r2 = arg1;
        if (r2) {
          r1 = env.p;
          r1 = r1[13];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35558
  function make35558(env) {
    return H.capture(function fn35558() {
      return void 0;
    }, env);
  }

  // F35559
  function make35559(env) {
    return H.capture(function fn35559() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35560
  function make35560(env) {
    return H.capture(function fn35560(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r3 = r3.length;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r3 = env;
        r3 = r3[18];
        r1 = void 0;
        r2 = make37957(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35561
  function make35561(env) {
    return H.capture(function fn35561(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[36];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = value2[38];
      const value7 = value(value6);
      const get_errMsg = value7.errMsg;
      const value8 = env[7];
      const value9 = get_errMsg(arg1, value8);
      value5.text = value9;
      return get_showToast(value5);
    }, env);
  }

  // F35562
  function make35562(env) {
    return H.capture(function fn35562(arg1) {
      const get_filter = arg1.filter;
      const value = make37958(env);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F37957
  function make37957(env) {
    return H.capture(function fn37957(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const value3 = env[0];
      const get_map = value3.map;
      const value4 = make38782(void 0);
      const value5 = Reflect.apply(get_map, value3, [value4]);
      H.append(value, value5, value2);
      return value;
    }, env);
  }

  // F37958
  function make37958(env) {
    return H.capture(function fn37958(arg1, arg2) {
      const value = env[0];
      return arg2 !== value;
    }, env);
  }

  // F38782
  function make38782(env) {
    return H.capture(function fn38782(arg1) {
      const value = {name: null, uri: null};
      const get_name = arg1.name;
      value.name = get_name;
      const get_uri = arg1.uri;
      value.uri = get_uri;
      return value;
    }, env);
  }

  return make2953(void 0);
};
