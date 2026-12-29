// Metro 1864 · PluginUpdatesOverview
module.exports = function(H) {
  // F1865
  function make1865(env) {
    return H.capture(function module1864(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make12992(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make12993(scope);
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
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {container: null, summary: null, batchRow: null, batchBtn: null, list: null, card: null, row1: null, nameWrap: null, dot: null, name: null, autoWrap: null, autoLabel: null, hint: null, verRow: null, ver: null, verStrong: null, badge: null, notesBox: null, notesTitle: null, notesText: null, result: null, actions: null, actionBtn: null};
      const value23 = {flex: 1};
      value22.container = value23;
      const value24 = {fontSize: 13, paddingHorizontal: 18, paddingBottom: 10};
      value22.summary = value24;
      const value25 = {flexDirection: "row", paddingHorizontal: 16, paddingBottom: 10};
      value22.batchRow = value25;
      const value26 = {flexGrow: 1, flexShrink: 1, minWidth: 0};
      value22.batchBtn = value26;
      const value27 = {paddingHorizontal: 16, paddingTop: 2};
      value22.list = value27;
      const value28 = {borderRadius: 16, borderWidth: null, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 10};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value28.borderWidth = get_hairlineWidth;
      value22.card = value28;
      const value29 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10};
      value22.row1 = value29;
      const value30 = {flexDirection: "row", alignItems: "center", gap: 8, minWidth: 0, flexShrink: 1};
      value22.nameWrap = value30;
      const value31 = {width: 8, height: 8, borderRadius: 4};
      value22.dot = value31;
      const value32 = {fontSize: 15, fontWeight: "700", flexShrink: 1};
      value22.name = value32;
      const value33 = {flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 0};
      value22.autoWrap = value33;
      const value34 = {fontSize: 12};
      value22.autoLabel = value34;
      const value35 = {fontSize: 12.5, lineHeight: 18, paddingTop: 8};
      value22.hint = value35;
      const value36 = {flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap"};
      value22.verRow = value36;
      const value37 = {fontSize: 13};
      value22.ver = value37;
      const value38 = {fontWeight: "700"};
      value22.verStrong = value38;
      const value39 = {fontSize: 11, fontWeight: "700", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, overflow: "hidden"};
      value22.badge = value39;
      const value40 = {marginTop: 10, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9};
      value22.notesBox = value40;
      const value41 = {fontSize: 12, fontWeight: "600", marginBottom: 3};
      value22.notesTitle = value41;
      const value42 = {fontSize: 12.5, lineHeight: 18};
      value22.notesText = value42;
      const value43 = {fontSize: 12, lineHeight: 17, marginTop: 8};
      value22.result = value43;
      const value44 = {flexDirection: "row", gap: 9, marginTop: 12};
      value22.actions = value44;
      const value45 = {flexGrow: 1, flexShrink: 1, minWidth: 0};
      value22.actionBtn = value45;
      const value46 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[11] = value46;
      return void 0;
    }, env);
  }

  // F12992 · OverviewRow
  function make12992(env) {
    return H.capture(function OverviewRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r13 = H.scope(env);
            r7 = arg1;
            r9 = r7.device;
            r13[0] = r9;
            r12 = r7.api;
            r13[1] = r12;
            r8 = r7.onUpdatable;
            r13[2] = r8;
            r6 = r7.registerApply;
            r13[3] = r6;
            r7 = r7.onClose;
            r13[4] = r7;
            r0 = void 0;
            r13[5] = r0;
            r13[6] = r0;
            r13[7] = r0;
            r13[8] = r0;
            r13[9] = r0;
            r13[10] = r0;
            r13[11] = r0;
            r13[12] = r0;
            r13[13] = r0;
            r13[14] = r0;
            r7 = make24110(r13);
            r13[15] = r7;
            r7 = make24111(r13);
            r13[16] = r7;
            r7 = make24112(r13);
            r13[17] = r7;
            r7 = make24113(r13);
            r13[18] = r7;
            r15 = r10[0];
            r11 = r10[1];
            r7 = r11[10];
            r7 = Reflect.apply(r15, r0, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r0, []);
            r20 = r7.colors;
            r7 = r11[11];
            r7 = Reflect.apply(r15, r0, [r7]);
            r7 = r7.useT;
            r28 = Reflect.apply(r7, r0, []);
            r13[5] = r28;
            r7 = r11[11];
            r7 = Reflect.apply(r15, r0, [r7]);
            r7 = r7.useLanguage;
            r16 = Reflect.apply(r7, r0, []);
            r7 = r11[12];
            r7 = Reflect.apply(r15, r0, [r7]);
            r7 = r7.useDialog;
            r7 = Reflect.apply(r7, r0, []);
            r7 = r7.confirm;
            r13[6] = r7;
            r7 = r11[13];
            r7 = Reflect.apply(r15, r0, [r7]);
            r7 = r7.usePluginUpdate;
            r27 = Reflect.apply(r7, r0, [r12]);
            r13[7] = r27;
            r14 = H.scope(null);
            r14[0] = r12;
            r14[1] = r0;
            r14[2] = r0;
            r7 = r10[3];
            r17 = r7.useState;
            r3 = null;
            r18 = Reflect.apply(r17, r0, [r3]);
            r21 = r18;
            r17 = H.begin(r21);
            r18 = r21;
            step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
            r18 = r17;
            r1 = r18 === r0;
            r18 = void 0;
            if (r1) { block = 323; continue; }
            r18 = r19;
          case 323:
            r19 = void 0;
            if (r1) { block = 353; continue; }
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r22 = r17;
            r2 = r22 === r0;
            r19 = void 0;
            r1 = r2;
            if (r2) { block = 353; continue; }
            r19 = r21;
            r1 = r2;
          case 353:
            r14[1] = r19;
            if (r1) { block = 363; continue; }
            H.close(r17, false);
          case 363:
            r17 = r7.useState;
            r1 = false;
            r17 = Reflect.apply(r17, r0, [r1]);
            r22 = r17;
            r19 = H.begin(r22);
            r17 = r22;
            step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
            r17 = r19;
            r2 = r17 === r0;
            r17 = void 0;
            if (r2) { block = 403; continue; }
            r17 = r21;
          case 403:
            r21 = void 0;
            if (r2) { block = 433; continue; }
            step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
            r23 = r19;
            r4 = r23 === r0;
            r21 = void 0;
            r2 = r4;
            if (r4) { block = 433; continue; }
            r21 = r22;
            r2 = r4;
          case 433:
            r14[2] = r21;
            if (r2) { block = 443; continue; }
            H.close(r19, false);
          case 443:
            r22 = r7.useEffect;
            r21 = [];
            r21[0] = r12;
            r19 = make24109(r14);
            r19 = Reflect.apply(r22, r0, [r19, r21]);
            r21 = r7.useCallback;
            r14 = H.scope(r14);
            r14[0] = r0;
            r19 = r10[2];
            r22 = r19.default;
            r19 = make32540(r14);
            r19 = Reflect.apply(r22, r0, [r19]);
            r14[0] = r19;
            r19 = [];
            r19[0] = r12;
            r14 = make32541(r14);
            r14 = Reflect.apply(r21, r0, [r14, r19]);
            r35 = {value: null, busy: null, toggle: null};
            r35.value = r18;
            r35.busy = r17;
            r35.toggle = r14;
            r13[8] = r35;
            r14 = r7.useState;
            r14 = Reflect.apply(r14, r0, [r1]);
            r19 = r14;
            r17 = H.begin(r19);
            r14 = r19;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r14 = r17;
            r1 = r14 === r0;
            r14 = void 0;
            if (r1) { block = 589; continue; }
            r14 = r18;
          case 589:
            r18 = void 0;
            if (r1) { block = 619; continue; }
            step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
            r21 = r17;
            r2 = r21 === r0;
            r18 = void 0;
            r1 = r2;
            if (r2) { block = 619; continue; }
            r18 = r19;
            r1 = r2;
          case 619:
            r13[9] = r18;
            if (r1) { block = 629; continue; }
            H.close(r17, false);
          case 629:
            r4 = !r12;
            r30 = r9.label;
            if (r30) { block = 646; continue; }
            r30 = r9.hostName;
          case 646:
            if (r30) { block = 654; continue; }
            r30 = r9.deviceId;
          case 654:
            r13[10] = r30;
            r18 = r7.useRef;
            r17 = r27.check;
            r18 = Reflect.apply(r18, r0, [r17]);
            r13[11] = r18;
            r17 = r27.check;
            r18.current = r17;
            r19 = r7.useEffect;
            r18 = [];
            r18[0] = r12;
            r17 = make24114(r13);
            r17 = Reflect.apply(r19, r0, [r17, r18]);
            r17 = r11[14];
            r17 = Reflect.apply(r15, r0, [r17]);
            r18 = r17.pluginUpdateBadge;
            r19 = r27.update;
            r1 = r19 == r3;
            r17 = void 0;
            if (r1) { block = 750; continue; }
            r17 = r19.kinds;
          case 750:
            r34 = Reflect.apply(r18, r0, [r17]);
            r17 = r27.update;
            r32 = null;
            if (!r17) { block = 799; continue; }
            r11 = r11[15];
            r11 = Reflect.apply(r15, r0, [r11]);
            r15 = r11.pickLocalizedText;
            r11 = r27.update;
            r11 = r11.releaseNotes;
            r32 = Reflect.apply(r15, r0, [r11, r16]);
          case 799:
            r11 = r27.status;
            r1 = r11 == r3;
            r38 = void 0;
            if (r1) { block = 819; continue; }
            r38 = r11.runningVersion;
          case 819:
            if (!(r38 == r3)) { block = 825; continue; }
            r38 = null;
          case 825:
            r11 = r27.update;
            r1 = r11 == r3;
            r39 = void 0;
            if (r1) { block = 846; continue; }
            r39 = r11.latestVersion;
          case 846:
            if (!(r39 == r3)) { block = 852; continue; }
            r39 = null;
          case 852:
            r15 = r27.update;
            r1 = r15 == r3;
            r11 = void 0;
            if (r1) { block = 873; continue; }
            r11 = r15.updateAvailable;
          case 873:
            r1 = true;
            r2 = r11 === r1;
            r13[12] = r2;
            r15 = r27.phase;
            r11 = "installing";
            r1 = r15 === r11;
            if (r1) { block = 914; continue; }
            r15 = r27.phase;
            r11 = "reconnecting";
            r1 = r15 === r11;
          case 914:
            r15 = r7.useEffect;
            r16 = r9.deviceId;
            r11 = [];
            r11[0] = r16;
            r11[1] = r2;
            r11[2] = r8;
            r8 = make24115(r13);
            r8 = Reflect.apply(r15, r0, [r8, r11]);
            r11 = r7.useRef;
            r8 = r27.apply;
            r11 = Reflect.apply(r11, r0, [r8]);
            r13[13] = r11;
            r8 = r27.apply;
            r11.current = r8;
            r11 = !r4;
            if (!r12) { block = 990; continue; }
            r11 = r2;
          case 990:
            if (!r11) { block = 999; continue; }
            r11 = r27.canApply;
          case 999:
            r13[14] = r11;
            r8 = r7.useEffect;
            r7 = [];
            r7[0] = r11;
            r9 = r9.deviceId;
            r7[1] = r9;
            r7[2] = r6;
            r6 = make24116(r13);
            r6 = Reflect.apply(r8, r0, [r6, r7]);
            r11 = r10[9];
            r8 = r11.jsxs;
            r15 = r10[4];
            r7 = r15.View;
            r6 = {style: null, children: null};
            r26 = r10[11];
            r16 = r26.card;
            r9 = [];
            r9[0] = r16;
            r16 = {backgroundColor: null, borderColor: null};
            r17 = r20.cardBg;
            r16.backgroundColor = r17;
            r17 = r20.border;
            r16.borderColor = r17;
            r9[1] = r16;
            r6.style = r9;
            r17 = r11.jsxs;
            r16 = r15.View;
            r9 = {style: null, children: null};
            r18 = r26.row1;
            r9.style = r18;
            r22 = r11.jsxs;
            r19 = r15.View;
            r18 = {style: null, children: null};
            r21 = r26.nameWrap;
            r18.style = r21;
            r24 = r11.jsx;
            r23 = r15.View;
            r21 = r26.dot;
            r25 = [];
            r25[0] = r21;
            if (r12) { block = 1199; continue; }
            r31 = r20.textMuted;
            block = 1205; continue;
          case 1199:
            r31 = r20.success;
          case 1205:
            r21 = {style: null};
            r29 = {backgroundColor: null};
            r29.backgroundColor = r31;
            r25[1] = r29;
            r21.style = r25;
            r21 = Reflect.apply(r24, r0, [r23, r21]);
            r23 = [];
            r23[0] = r21;
            r29 = r11.jsx;
            r21 = r10[8];
            r25 = r21.default;
            r24 = {style: null, numberOfLines: 1, children: null};
            r33 = r26.name;
            r31 = [];
            r31[0] = r33;
            r33 = {color: null};
            r36 = r20.text;
            r33.color = r36;
            r31[1] = r33;
            r24.style = r31;
            r24.children = r30;
            r24 = Reflect.apply(r29, r0, [r25, r24]);
            r23[1] = r24;
            r18.children = r23;
            r19 = Reflect.apply(r22, r0, [r19, r18]);
            r18 = [];
            r18[0] = r19;
            r19 = null;
            if (!r12) { block = 1543; continue; }
            r22 = r35.value;
            r19 = null;
            if (r22 === r3) { block = 1543; continue; }
            r24 = r11.jsxs;
            r23 = r15.View;
            r22 = {style: null, children: null};
            r25 = r26.autoWrap;
            r22.style = r25;
            r30 = r11.jsx;
            r29 = r21.default;
            r25 = {style: null, children: null};
            r33 = r26.autoLabel;
            r31 = [];
            r31[0] = r33;
            r33 = {color: null};
            r36 = r20.textMuted;
            r33.color = r36;
            r31[1] = r33;
            r25.style = r31;
            r33 = "pluginUpdates.autoUpdate";
            r31 = Reflect.apply(r28, r0, [r33]);
            r25.children = r31;
            r29 = Reflect.apply(r30, r0, [r29, r25]);
            r25 = [];
            r25[0] = r29;
            r31 = r11.jsx;
            r29 = r10[6];
            r30 = r29.default;
            r29 = {compact: true, value: null, disabled: null, onValueChange: null, accessibilityLabel: null};
            r36 = r35.value;
            r29.value = r36;
            r35 = r35.busy;
            r29.disabled = r35;
            r35 = make24117(r13);
            r29.onValueChange = r35;
            r33 = Reflect.apply(r28, r0, [r33]);
            r29.accessibilityLabel = r33;
            r29 = Reflect.apply(r31, r0, [r30, r29]);
            r25[1] = r29;
            r22.children = r25;
            r19 = Reflect.apply(r24, r0, [r23, r22]);
          case 1543:
            r18[1] = r19;
            r9.children = r18;
            r16 = Reflect.apply(r17, r0, [r16, r9]);
            r9 = [];
            r9[0] = r16;
            if (r12) { block = 1644; continue; }
            r17 = r11.jsx;
            r16 = r21.default;
            r12 = {style: null, children: null};
            r19 = r26.hint;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r22 = r20.textMuted;
            r19.color = r22;
            r18[1] = r19;
            r12.style = r18;
            r18 = "settings.plugins.offline";
            r18 = Reflect.apply(r28, r0, [r18]);
            r12.children = r18;
            r12 = Reflect.apply(r17, r0, [r16, r12]);
            block = 3032; continue;
          case 1644:
            r17 = r11.jsxs;
            r16 = r11.Fragment;
            r22 = r11.jsxs;
            r19 = r15.View;
            r18 = {style: null, children: null};
            r23 = r26.verRow;
            r18.style = r23;
            if (r1) { block = 2137; continue; }
            r23 = r27.update;
            if (r23 === r3) { block = 2063; continue; }
            if (r2) { block = 1839; continue; }
            r25 = r11.jsx;
            r24 = r21.default;
            r23 = {style: null, children: null};
            r30 = r26.ver;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r20.success;
            r30.color = r31;
            r29[1] = r30;
            r23.style = r29;
            r29 = "pluginUpdates.upToDate";
            r33 = Reflect.apply(r28, r0, [r29]);
            r31 = "";
            if (!r38) { block = 1799; continue; }
            r29 = globalThis;
            r29 = H.globalValue("HermesInternal");
            r30 = r29.concat;
            r29 = " v";
            r31 = Reflect.apply(r30, r29, [r38]);
          case 1799:
            r29 = globalThis;
            r29 = H.globalValue("HermesInternal");
            r30 = r29.concat;
            r29 = "✓ ";
            r29 = Reflect.apply(r30, r29, [r33, r31]);
            r23.children = r29;
            r24 = Reflect.apply(r25, r0, [r24, r23]);
            block = 2061; continue;
          case 1839:
            r29 = r11.jsxs;
            r25 = r21.default;
            r23 = {style: null, children: null};
            r31 = r26.ver;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r33 = r20.textSecondary;
            r31.color = r33;
            r30[1] = r31;
            r23.style = r30;
            r33 = r11.jsx;
            r31 = r21.default;
            r30 = {style: null, children: null};
            r35 = r26.verStrong;
            r30.style = r35;
            if (r38) { block = 1932; continue; }
            r35 = "settings.plugins.reading";
            r35 = Reflect.apply(r28, r0, [r35]);
            block = 1954; continue;
          case 1932:
            r36 = globalThis;
            r36 = H.globalValue("HermesInternal");
            r37 = r36.concat;
            r36 = "v";
            r35 = Reflect.apply(r37, r36, [r38]);
          case 1954:
            r30.children = r35;
            r31 = Reflect.apply(r33, r0, [r31, r30]);
            r30 = [];
            r30[0] = r31;
            r31 = "  →  ";
            r30[1] = r31;
            r35 = r11.jsx;
            r33 = r21.default;
            r31 = {style: null, children: null};
            r36 = r26.verStrong;
            r31.style = r36;
            r36 = "";
            if (!r39) { block = 2037; continue; }
            r37 = globalThis;
            r37 = H.globalValue("HermesInternal");
            r38 = r37.concat;
            r37 = "v";
            r36 = Reflect.apply(r38, r37, [r39]);
          case 2037:
            r31.children = r36;
            r31 = Reflect.apply(r35, r0, [r33, r31]);
            r30[2] = r31;
            r23.children = r30;
            r24 = Reflect.apply(r29, r0, [r25, r23]);
          case 2061:
            block = 2135; continue;
          case 2063:
            r29 = r11.jsx;
            r25 = r21.default;
            r23 = {style: null, children: null};
            r31 = r26.ver;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r33 = r20.textMuted;
            r31.color = r33;
            r30[1] = r31;
            r23.style = r30;
            r30 = "settings.plugins.reading";
            r30 = Reflect.apply(r28, r0, [r30]);
            r23.children = r30;
            r24 = Reflect.apply(r29, r0, [r25, r23]);
          case 2135:
            block = 2235; continue;
          case 2137:
            r29 = r11.jsx;
            r25 = r21.default;
            r23 = {style: null, children: null};
            r31 = r26.ver;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r33 = r20.textMuted;
            r31.color = r33;
            r30[1] = r31;
            r23.style = r30;
            r31 = r27.phase;
            r30 = "reconnecting";
            if (r31 === r30) { block = 2216; continue; }
            r30 = "settings.plugins.installing";
            r30 = Reflect.apply(r28, r0, [r30]);
            block = 2225; continue;
          case 2216:
            r31 = "settings.plugins.reconnecting";
            r30 = Reflect.apply(r28, r0, [r31]);
          case 2225:
            r23.children = r30;
            r24 = Reflect.apply(r29, r0, [r25, r23]);
          case 2235:
            r23 = [];
            r23[0] = r24;
            r24 = null;
            if (!r34) { block = 2434; continue; }
            r30 = r11.jsx;
            r29 = r21.default;
            r25 = r26.badge;
            r31 = [];
            r31[0] = r25;
            r25 = "security";
            if (r34 === r25) { block = 2353; continue; }
            r25 = "feature";
            if (r34 === r25) { block = 2322; continue; }
            r33 = {color: null, backgroundColor: null};
            r25 = r20.textMuted;
            r33.color = r25;
            r25 = r20.sunkenBg;
            r33.backgroundColor = r25;
            block = 2381; continue;
          case 2322:
            r25 = {color: null, backgroundColor: null};
            r35 = r20.badgeText;
            r25.color = r35;
            r35 = r20.badgeBg;
            r25.backgroundColor = r35;
            r33 = r25;
            block = 2381; continue;
          case 2353:
            r25 = {color: null, backgroundColor: null};
            r35 = r20.error;
            r25.color = r35;
            r35 = r20.errorBg;
            r25.backgroundColor = r35;
            r33 = r25;
          case 2381:
            r25 = {style: null, children: null};
            r31[1] = r33;
            r25.style = r31;
            r31 = globalThis;
            r31 = H.globalValue("HermesInternal");
            r33 = r31.concat;
            r31 = "pluginUpdate.badge.";
            r31 = Reflect.apply(r33, r31, [r34]);
            r31 = Reflect.apply(r28, r0, [r31]);
            r25.children = r31;
            r24 = Reflect.apply(r30, r0, [r29, r25]);
          case 2434:
            r23[1] = r24;
            r18.children = r23;
            r19 = Reflect.apply(r22, r0, [r19, r18]);
            r18 = [];
            r18[0] = r19;
            r19 = null;
            if (!r2) { block = 2687; continue; }
            r24 = r11.jsxs;
            r23 = r15.View;
            r22 = {style: null, children: null};
            r29 = r26.notesBox;
            r25 = [];
            r25[0] = r29;
            r29 = {backgroundColor: null};
            r30 = r20.sunkenBg;
            r29.backgroundColor = r30;
            r25[1] = r29;
            r22.style = r25;
            r30 = r11.jsx;
            r29 = r21.default;
            r25 = {style: null, children: null};
            r33 = r26.notesTitle;
            r31 = [];
            r31[0] = r33;
            r33 = {color: null};
            r34 = r20.textSecondary;
            r33.color = r34;
            r31[1] = r33;
            r25.style = r31;
            r31 = "pluginUpdate.notesTitle";
            r31 = Reflect.apply(r28, r0, [r31]);
            r25.children = r31;
            r29 = Reflect.apply(r30, r0, [r29, r25]);
            r25 = [];
            r25[0] = r29;
            r31 = r11.jsx;
            r30 = r21.default;
            r29 = {style: null, children: null};
            r34 = r26.notesText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r20.textMuted;
            r34.color = r35;
            r33[1] = r34;
            r29.style = r33;
            if (r32) { block = 2663; continue; }
            r33 = "pluginUpdate.notesEmpty";
            r32 = Reflect.apply(r28, r0, [r33]);
          case 2663:
            r29.children = r32;
            r29 = Reflect.apply(r31, r0, [r30, r29]);
            r25[1] = r29;
            r22.children = r25;
            r19 = Reflect.apply(r24, r0, [r23, r22]);
          case 2687:
            r18[1] = r19;
            r22 = r27.text;
            r19 = null;
            if (!r22) { block = 2795; continue; }
            r19 = null;
            if (r1) { block = 2795; continue; }
            r22 = r11.jsx;
            r21 = r21.default;
            r24 = r26.result;
            r23 = [];
            r23[0] = r24;
            r25 = r27.textKind;
            r24 = "error";
            if (r25 === r24) { block = 2751; continue; }
            r25 = r20.textMuted;
            block = 2756; continue;
          case 2751:
            r25 = r20.error;
          case 2756:
            r20 = {style: null, children: null};
            r24 = {color: null};
            r24.color = r25;
            r23[1] = r24;
            r20.style = r23;
            r23 = r27.text;
            r20.children = r23;
            r19 = Reflect.apply(r22, r0, [r21, r20]);
          case 2795:
            r18[2] = r19;
            r19 = null;
            if (!r2) { block = 3012; continue; }
            r21 = r11.jsxs;
            r20 = r15.View;
            r15 = {style: null, children: null};
            r22 = r26.actions;
            r15.style = r22;
            r25 = r11.jsx;
            r23 = r10[5];
            r24 = r23.default;
            if (r1) { block = 2861; continue; }
            r22 = "settings.plugins.applyShort";
            r29 = Reflect.apply(r28, r0, [r22]);
            block = 2870; continue;
          case 2861:
            r22 = "settings.plugins.updating";
            r29 = Reflect.apply(r28, r0, [r22]);
          case 2870:
            r22 = {title: null, onPress: null, disabled: null, loading: null, style: null};
            r22.title = r29;
            r29 = make24118(r13);
            r22.onPress = r29;
            r27 = r27.canApply;
            r2 = !r27;
            if (!r27) { block = 2908; continue; }
            r2 = r1;
          case 2908:
            r22.disabled = r2;
            r22.loading = r1;
            r27 = r26.actionBtn;
            r22.style = r27;
            r24 = Reflect.apply(r25, r0, [r24, r22]);
            r22 = [];
            r22[0] = r24;
            r25 = r11.jsx;
            r24 = r23.default;
            r23 = {title: null, variant: "ghost", onPress: null, style: null};
            r27 = "pluginUpdates.later";
            r27 = Reflect.apply(r28, r0, [r27]);
            r23.title = r27;
            r27 = make24119(r13);
            r23.onPress = r27;
            r26 = r26.actionBtn;
            r23.style = r26;
            r23 = Reflect.apply(r25, r0, [r24, r23]);
            r22[1] = r23;
            r15.children = r22;
            r19 = Reflect.apply(r21, r0, [r20, r15]);
          case 3012:
            r15 = {children: null};
            r18[3] = r19;
            r15.children = r18;
            r12 = Reflect.apply(r17, r0, [r16, r15]);
          case 3032:
            r9[1] = r12;
            r12 = r11.jsx;
            r10 = r10[7];
            r11 = r10.default;
            r10 = {visible: null, onCancel: null, onPick: null};
            r10.visible = r14;
            r14 = make24120(r13);
            r10.onCancel = r14;
            r13 = make24121(r13);
            r10.onPick = r13;
            r10 = Reflect.apply(r12, r0, [r11, r10]);
            r9[2] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            return r6;
        }
      }
    }, env);
  }

  // F12993 · PluginUpdatesOverview
  function make12993(env) {
    return H.capture(function PluginUpdatesOverview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r4 = arg1;
      r13 = r4.devices;
      r1 = void 0;
      if (!(!(r13 === r1))) {
        r13 = [];
      }
      r19 = env;
      r11 = H.scope(env);
      r5 = r4.deviceApis;
      r11[0] = r5;
      r4 = r4.onClose;
      r11[1] = r4;
      r11[2] = r1;
      r11[3] = r1;
      r11[4] = r1;
      r11[5] = r1;
      r11[6] = r1;
      r11[7] = r1;
      r11[8] = r1;
      r11[9] = r1;
      r4 = make24122(r11);
      r11[10] = r4;
      r4 = make24123(r11);
      r11[11] = r4;
      r5 = r19[0];
      r4 = r19[1];
      r6 = r4[10];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r20 = r6.colors;
      r6 = r4[11];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.useT;
      r23 = Reflect.apply(r6, r1, []);
      r11[2] = r23;
      r6 = r4[12];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.useDialog;
      r6 = Reflect.apply(r6, r1, []);
      r6 = r6.confirm;
      r11[3] = r6;
      r4 = r4[16];
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.useSafeAreaInsets;
      r15 = Reflect.apply(r4, r1, []);
      r4 = r19[3];
      r7 = r4.useState;
      r5 = globalThis;
      r6 = H.globalValue("Set");
      r8 = void 0;
      r26 = r8;
      r6 = Reflect.construct(r6, []);
      r6 = H.isObject(r6) ? r6 : r8;
      r7 = Reflect.apply(r7, r1, [r6]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r9 = r6;
      r2 = r9 === r1;
      r18 = void 0;
      if (!(r2)) {
        r18 = r7;
      }
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r1;
        r7 = void 0;
        r2 = r3;
        if (!(r3)) {
          r7 = r8;
          r2 = r3;
        }
      }
      r11[4] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r4.useRef;
      r5 = H.globalValue("Map");
      r7 = void 0;
      r26 = r7;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r7;
      r5 = Reflect.apply(r6, r1, [r5]);
      r11[5] = r5;
      r5 = r4.useState;
      r2 = false;
      r6 = Reflect.apply(r5, r1, [r2]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r2 = r8 === r1;
      r21 = void 0;
      if (!(r2)) {
        r21 = r6;
      }
      r11[6] = r21;
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r3 = r8 === r1;
        r6 = void 0;
        r2 = r3;
        if (!(r3)) {
          r6 = r7;
          r2 = r3;
        }
      }
      r11[7] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r7 = r4.useCallback;
      r6 = [];
      r5 = make24124(r11);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      r11[8] = r5;
      r6 = r4.useCallback;
      r5 = [];
      r4 = make24125(r11);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      r11[9] = r4;
      r9 = r19[9];
      r6 = r9.jsxs;
      r8 = r19[4];
      r5 = r8.View;
      r4 = {style: null, children: null};
      r12 = r19[11];
      r7 = r12.container;
      r4.style = r7;
      r14 = r9.jsx;
      r7 = r19[8];
      r10 = r7.default;
      r7 = {style: null, children: null};
      r17 = r12.summary;
      r16 = [];
      r16[0] = r17;
      r17 = {color: null};
      r20 = r20.textMuted;
      r17.color = r20;
      r16[1] = r17;
      r7.style = r16;
      r17 = {updatable: null, total: null};
      r16 = r18.size;
      r17.updatable = r16;
      r16 = r13.length;
      r17.total = r16;
      r16 = "pluginUpdates.summary";
      r16 = Reflect.apply(r23, r1, [r16, r17]);
      r7.children = r16;
      r10 = Reflect.apply(r14, r1, [r10, r7]);
      r7 = [];
      r7[0] = r10;
      r10 = r18.size;
      r0 = 0;
      r2 = r10 > r0;
      r10 = null;
      if (r2) {
        r17 = r9.jsx;
        r16 = r8.View;
        r14 = {style: null, children: null};
        r20 = r12.batchRow;
        r14.style = r20;
        r20 = r9.jsx;
        r19 = r19[5];
        r19 = r19.default;
        if (!(r21)) {
          r22 = {count: null};
          r18 = r18.size;
          r22.count = r18;
          r18 = "pluginUpdates.updateAll";
          r22 = Reflect.apply(r23, r1, [r18, r22]);
        } else {
          r18 = "settings.plugins.updating";
          r22 = Reflect.apply(r23, r1, [r18]);
        }
        r18 = {title: null, onPress: null, disabled: null, loading: null, style: null};
        r18.title = r22;
        r22 = make24126(r11);
        r18.onPress = r22;
        r18.disabled = r21;
        r18.loading = r21;
        r21 = r12.batchBtn;
        r18.style = r21;
        r18 = Reflect.apply(r20, r1, [r19, r18]);
        r14.children = r18;
        r10 = Reflect.apply(r17, r1, [r16, r14]);
      }
      r7[1] = r10;
      r10 = r9.jsx;
      r9 = r8.ScrollView;
      r8 = {showsVerticalScrollIndicator: false, contentContainerStyle: null, children: null};
      r14 = r12.list;
      r12 = [];
      r12[0] = r14;
      r14 = {paddingBottom: null};
      r15 = r15.bottom;
      r0 = 24;
      r15 = r15 + r0;
      r14.paddingBottom = r15;
      r12[1] = r14;
      r8.contentContainerStyle = r12;
      r12 = r13.map;
      r11 = make24127(r11);
      r11 = Reflect.apply(r12, r13, [r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[2] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F24109
  function make24109(env) {
    return H.capture(function fn24109() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = H.scope(env);
      r0 = true;
      r2[0] = r0;
      r4 = r3[0];
      if (!(r4)) {
        r3 = r3[1];
        r1 = null;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = make32536(r2);
        return r3;
      }
      r3 = r4.pluginSelf;
      r5 = Reflect.apply(r3, r4, []);
      r4 = r5.then;
      r3 = make32537(r2);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.catch;
      r3 = make32538(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = make32539(r2);
      return r2;
    }, env);
  }

  // F24110 · doApply
  function make24110(env) {
    return H.capture(function doApply() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F24111 · _doApply
  function make24111(env) {
    return H.capture(function _doApply() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32542(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F24112 · onPressUpdate
  function make24112(env) {
    return H.capture(function onPressUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F24113 · _onPressUpdate
  function make24113(env) {
    return H.capture(function _onPressUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32543(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F24114
  function make24114(env) {
    return H.capture(function fn24114() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r2 = r1[11];
        r1 = r2.current;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24115
  function make24115(env) {
    return H.capture(function fn24115() {
      const value = env[2];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = env[12];
      value(get_deviceId, value3);
      return void 0;
    }, env);
  }

  // F24116
  function make24116(env) {
    return H.capture(function fn24116() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[14];
      r5 = r2[3];
      r4 = r2[0];
      r4 = r4.deviceId;
      r0 = void 0;
      if (!(r3)) {
        r1 = null;
        r3 = Reflect.apply(r5, r0, [r4, r1]);
        return r0;
      }
      r3 = make32544(r2);
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r2 = make32545(r2);
      return r2;
    }, env);
  }

  // F24117 · onValueChange
  function make24117(env) {
    return H.capture(function onValueChange(arg1) {
      const value = env[8];
      const get_toggle = value.toggle;
      Reflect.apply(get_toggle, value, [arg1]);
      return void 0;
    }, env);
  }

  // F24118 · onPress
  function make24118(env) {
    return H.capture(function onPress() {
      const value = env[17];
      value();
      return void 0;
    }, env);
  }

  // F24119 · onPress
  function make24119(env) {
    return H.capture(function onPress() {
      const value = env[9];
      return value(true);
    }, env);
  }

  // F24120 · onCancel
  function make24120(env) {
    return H.capture(function onCancel() {
      const value = env[9];
      return value(false);
    }, env);
  }

  // F24121 · onPick
  function make24121(env) {
    return H.capture(function onPick(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[9];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r5 = r2[1];
      r1 = null;
      if (!(r5 == r1)) {
        r4 = arg1;
        r3 = r5.pluginUpdateDefer;
        r5 = Reflect.apply(r3, r5, [r4]);
        r4 = r5.catch;
        r3 = make32546(r0);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r2 = r2[4];
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F24122 · updateAll
  function make24122(env) {
    return H.capture(function updateAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F24123 · _updateAll
  function make24123(env) {
    return H.capture(function _updateAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32547(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F24124
  function make24124(env) {
    return H.capture(function fn24124(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = arg2;
      r1 = env;
      r1 = r1[5];
      r2 = r1.current;
      if (!(r3)) {
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r4]);
      } else {
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24125
  function make24125(env) {
    return H.capture(function fn24125(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[4];
      const value2 = make32548(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24126 · onPress
  function make24126(env) {
    return H.capture(function onPress() {
      const value = env[10];
      value();
      return void 0;
    }, env);
  }

  // F24127
  function make24127(env) {
    return H.capture(function fn24127(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r2 = arg1;
      r3 = env.p;
      r4 = r3[9];
      r5 = r4.jsx;
      r4 = r3[10];
      r3 = {device: null, api: null, onUpdatable: null, registerApply: null, onClose: null};
      r3.device = r2;
      r10 = r6[0];
      r0 = null;
      r1 = r10 == r0;
      r0 = void 0;
      r7 = void 0;
      if (!(r1)) {
        r9 = r10.get;
        r8 = r2.deviceId;
        r7 = Reflect.apply(r9, r10, [r8]);
      }
      r3.api = r7;
      r7 = r6[9];
      r3.onUpdatable = r7;
      r7 = r6[8];
      r3.registerApply = r7;
      r6 = r6[1];
      r3.onClose = r6;
      r2 = r2.deviceId;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F32536
  function make32536(env) {
    return H.capture(function fn32536() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F32537
  function make32537(env) {
    return H.capture(function fn32537(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r3 = arg1;
        r1 = env.p;
        r2 = r1[1];
        r1 = null;
        if (r3) {
          r1 = r3.autoUpdate;
        }
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32538
  function make32538(env) {
    return H.capture(function fn32538() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (r0) {
        r2 = env.p;
        r2 = r2[1];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32539
  function make32539(env) {
    return H.capture(function fn32539() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F32540
  function make32540(env) {
    return H.capture(function fn32540(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make36906(scope));
    }, env);
  }

  // F32541
  function make32541(env) {
    return H.capture(function fn32541(arg1) {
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

  // F32542
  function make32542(env) {
    return H.capture(function fn32542() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make36907(scope));
    }, env);
  }

  // F32543
  function make32543(env) {
    return H.capture(function fn32543() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make36908(scope));
    }, env);
  }

  // F32544
  function make32544(env) {
    return H.capture(function fn32544() {
      const value = env[13];
      const get_current = value.current;
      return Reflect.apply(get_current, value, []);
    }, env);
  }

  // F32545
  function make32545(env) {
    return H.capture(function fn32545() {
      const value = env[3];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId, null);
    }, env);
  }

  // F32546
  function make32546(env) {
    return H.capture(function fn32546() {
      return void 0;
    }, env);
  }

  // F32547
  function make32547(env) {
    return H.capture(function fn32547() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make36909(scope));
    }, env);
  }

  // F32548
  function make32548(env) {
    return H.capture(function fn32548(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = arg1;
      r1 = r0.has;
      r3 = r2[0];
      r1 = Reflect.apply(r1, r0, [r3]);
      r2 = r2[1];
      if (!(r2 === r1)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r4 = void 0;
        r6 = r4;
        r5 = r0;
        r1 = Reflect.construct(r1, [r5]);
        r1 = H.isObject(r1) ? r1 : r4;
        if (!(r2)) {
          r2 = r1.delete;
          r2 = Reflect.apply(r2, r1, [r3]);
        } else {
          r2 = r1.add;
          r2 = Reflect.apply(r2, r1, [r3]);
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F36906 · ?anon_0_
  function make36906(env) {
    return H.capture(function fn36906(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 698; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = true;
              r13 = 4;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = 5;
              if (r17 === r7) { block = 664; continue; }
            case 63:
              handler = 603;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 448; continue; }
              if (r5 === r17) { block = 418; continue; }
              if (r4 === r17) { block = 365; continue; }
              if (r7 === r17) { block = 321; continue; }
              if (r13 === r17) { block = 216; continue; }
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 167; continue; }
              r19 = r1[1];
              r17 = r1[2];
              r19[1] = r0;
              r17 = r17.p;
              r18 = r17[1];
              r20 = r19[1];
              r17 = null;
              if (!r20) { block = 153; continue; }
              r19 = r19[1];
              r17 = r19.autoUpdate;
            case 153:
              handler = 603;
              r17 = Reflect.apply(r18, r15, [r17]);
              r1[4] = r5;
              block = 325; continue;
            case 167:
              handler = 603;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[2];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 207:
              handler = 603;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 216:
              handler = 603;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 272; continue; }
              r17 = r1[1];
              r17[0] = r0;
              r18 = r17[0];
              if (!r18) { block = 266; continue; }
              r18 = r1[2];
              r18 = r18.p;
              r18 = r18[1];
              r17 = r17[0];
              r17 = r17.autoUpdate;
              r17 = Reflect.apply(r18, r15, [r17]);
            case 266:
              handler = 603;
              r1[4] = r5;
              block = 325; continue;
            case 272:
              handler = 603;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[2];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 312:
              handler = 603;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 321:
              handler = 603;
              r1[4] = r5;
            case 325:
              handler = 603;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[2];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 365:
              handler = 603;
              r17 = r1[2];
              r1[4] = r7;
              r17 = r17.p;
              r18 = r17[0];
              r17 = r18.pluginSelf;
              r18 = Reflect.apply(r17, r18, []);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 418:
              handler = 603;
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r18 = r18.p;
              r18 = r18[2];
              r18 = Reflect.apply(r18, r15, [r10]);
              throw r17;
            case 448:
              handler = 603;
              if (r3 === r5) { block = 594; continue; }
              if (r3 === r4) { block = 575; continue; }
              r1[2] = r12;
              r17 = H.scope(null);
              r1[1] = r17;
              r19 = r1[0];
              r17[0] = r15;
              r17[1] = r15;
              r17 = r11[0];
              if (r17) { block = 511; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 511:
              handler = 603;
              r17 = r11[1];
              r17 = Reflect.apply(r17, r15, [r19]);
              r17 = r11[2];
              r17 = Reflect.apply(r17, r15, [r14]);
              r1[4] = r4;
              r18 = r11[0];
              r17 = r18.pluginSelfAuto;
              r18 = Reflect.apply(r17, r18, [r19]);
              r1[5] = r13;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 575:
              handler = 603;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 594:
              handler = 603;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 603:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 655; continue; }
              if (r5 === r17) { block = 646; continue; }
              if (r4 === r17) { block = 637; continue; }
              r1[5] = r7;
              block = 63; continue;
            case 637:
              handler = -1;
              r1[5] = r4;
              block = 63; continue;
            case 646:
              handler = -1;
              r1[5] = r5;
              block = 63; continue;
            case 655:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 664:
              handler = -1;
              if (r3 === r5) { block = 696; continue; }
              if (r3 === r4) { block = 684; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 684:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 696:
              handler = -1;
              throw r0;
            case 698:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36907 · ?anon_0_
  function make36907(env) {
    return H.capture(function fn36907() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 244; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 207; continue; }
              handler = 196;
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
              handler = 196;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 196;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 196;
              r5 = 1;
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 168; continue; }
              r7 = env.p;
              r8 = r7[7];
              r7 = r8.apply;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 168:
              handler = 196;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 187:
              handler = 196;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 196:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 207:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 230; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 230:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 242:
              handler = -1;
              throw r0;
            case 244:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36908 · ?anon_0_
  function make36908(env) {
    return H.capture(function fn36908() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 452; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 415; continue; }
              handler = 404;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 232; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 404;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              if (r7) { block = 163; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 163:
              handler = 404;
              r7 = r1[1];
              r8 = r7[15];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 204:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 223:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 232:
              handler = 404;
              r5 = 1;
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 376; continue; }
              r10 = env.p;
              r1[1] = r10;
              r7 = H.scope(null);
              r1[0] = r7;
              r9 = void 0;
              r7[0] = r9;
              r8 = r10[6];
              r7 = {title: null, message: null, confirmText: null};
              r11 = r10[5];
              r12 = "settings.plugins.confirmTitle";
              r12 = Reflect.apply(r11, r9, [r12]);
              r7.title = r12;
              r12 = {name: null};
              r10 = r10[10];
              r12.name = r10;
              r10 = "settings.plugins.confirmMessage";
              r10 = Reflect.apply(r11, r9, [r10, r12]);
              r7.message = r10;
              r10 = "settings.plugins.confirmAction";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 376:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 395:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 404:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 415:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 438; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 438:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 450:
              handler = -1;
              throw r0;
            case 452:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36909 · ?anon_0_
  function make36909(env) {
    return H.capture(function fn36909() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 671; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = "pluginUpdates.updateAllTitle";
              r14 = void 0;
              r13 = "pluginUpdates.updateAllBody";
              r12 = "settings.plugins.confirmAction";
              r5 = 1;
              r11 = env.p;
              r10 = true;
              r9 = globalThis;
              r8 = false;
              if (r17 === r7) { block = 637; continue; }
            case 67:
              handler = 602;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 365; continue; }
              if (r5 === r17) { block = 208; continue; }
              if (r4 === r17) { block = 182; continue; }
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 137; continue; }
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17[7];
              r17 = Reflect.apply(r17, r14, [r8]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 137:
              handler = 602;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17[7];
              r17 = Reflect.apply(r17, r14, [r8]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 173:
              handler = 602;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 182:
              handler = 602;
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r18 = r18[7];
              r18 = Reflect.apply(r18, r14, [r8]);
              throw r17;
            case 208:
              handler = 602;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 337; continue; }
              r17 = r1[1];
              r17[1] = r0;
              r17 = r17[1];
              if (r17) { block = 253; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 253:
              handler = 602;
              r17 = r1[2];
              r17 = r17[7];
              r17 = Reflect.apply(r17, r14, [r10]);
              r17 = r1[1];
              r1[4] = r5;
              r19 = H.globalValue("Promise");
              r18 = r19.all;
              r21 = r17[0];
              r20 = r21.map;
              r17 = make38397(r14);
              r17 = Reflect.apply(r20, r21, [r17]);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 337:
              handler = 602;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 356:
              handler = 602;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 365:
              handler = 602;
              if (r3 === r5) { block = 593; continue; }
              if (r3 === r4) { block = 574; continue; }
              r1[2] = r11;
              r17 = H.scope(null);
              r1[1] = r17;
              r17[0] = r14;
              r17[1] = r14;
              r1[0] = r16;
              r18 = r11[5];
              r19 = r18.current;
              r18 = r19.entries;
              r23 = Reflect.apply(r18, r19, []);
              r21 = [];
              r22 = r1[0];
              r24 = r21;
              r18 = H.append(r24, r23, r22);
              r1[0] = r18;
              r17[0] = r21;
              r17 = r21.length;
              if (r17 === r16) { block = 555; continue; }
              r17 = r11[6];
              if (r17) { block = 555; continue; }
              r18 = r11[3];
              r17 = {title: null, message: null, confirmText: null};
              r19 = r11[2];
              r20 = Reflect.apply(r19, r14, [r15]);
              r17.title = r20;
              r20 = {count: null};
              r21 = r21.length;
              r20.count = r21;
              r20 = Reflect.apply(r19, r14, [r13, r20]);
              r17.message = r20;
              r19 = Reflect.apply(r19, r14, [r12]);
              r17.confirmText = r19;
              r18 = Reflect.apply(r18, r14, [r17]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 555:
              handler = 602;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 574:
              handler = 602;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 593:
              handler = 602;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 602:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 628; continue; }
              r1[5] = r4;
              block = 67; continue;
            case 628:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 637:
              handler = -1;
              if (r3 === r5) { block = 669; continue; }
              if (r3 === r4) { block = 657; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 657:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 669:
              handler = -1;
              throw r0;
            case 671:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38397
  function make38397(env) {
    return H.capture(function fn38397(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step, caught;
      r4 = arg1;
      r1 = H.begin(r4);
      r0 = r4;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r2 = r1;
      r0 = void 0;
      r3 = r2 === r0;
      r2 = void 0;
      if (!(r3)) {
        step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
        r4 = r1;
        r4 = r4 === r0;
        r2 = void 0;
        r3 = r4;
        if (!(r4)) {
          r2 = r5;
          r3 = r4;
        }
      }
      if (!(r3)) {
        r3 = r1;
        H.close(r3, false);
      }
      r3 = Reflect.apply(r2, r0, []);
      r2 = r3.catch;
      r0 = make38953(r0);
      r0 = Reflect.apply(r2, r3, [r0]);
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F38953
  function make38953(env) {
    return H.capture(function fn38953() {
      return void 0;
    }, env);
  }

  return make1865(void 0);
};
