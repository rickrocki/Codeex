// Metro 2213 · PermissionsScreen
module.exports = function(H) {
  // F2214
  function make2214(env) {
    return H.capture(function module2213(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make15610(scope);
      scope[14] = make15611(scope);
      scope[15] = make15612(scope);
      scope[16] = make15613(scope);
      scope[17] = make15614(scope);
      scope[18] = make15615(scope);
      scope[19] = make15616(scope);
      scope[20] = make15617(scope);
      scope[21] = make15618(scope);
      scope[22] = make15619(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15609(scope);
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
      const value22 = {high: "settings.permissions.importanceHigh", default: "settings.permissions.importanceDefault", low: "settings.permissions.importanceLow", off: "settings.permissions.importanceOff"};
      scope[10] = value22;
      const value23 = {public: "settings.permissions.lockscreenPublic", private: "settings.permissions.lockscreenPrivate", secret: "settings.permissions.lockscreenSecret", system: "settings.permissions.lockscreenSystem"};
      scope[11] = value23;
      const value24 = {keepalive: "settings.permissions.channelKeepalive", live: "settings.permissions.channelLive", done: "settings.permissions.channelDone", attention: "settings.permissions.channelAttention", summary: "settings.permissions.channelSummaryGroup", other: "settings.permissions.channelOther"};
      scope[12] = value24;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value25 = {flex: null, container: null, groupTitle: null, card: null, separator: null, hint: null, notice: null};
      const value26 = {flex: 1};
      value25.flex = value26;
      const value27 = {flexGrow: 1, padding: 16, paddingBottom: 32};
      value25.container = value27;
      const value28 = {width: "100%", fontSize: 13, fontWeight: "700", marginBottom: 8, marginTop: 8, paddingHorizontal: 4};
      value25.groupTitle = value28;
      const value29 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 8, marginBottom: 8, overflow: "hidden"};
      value25.card = value29;
      const value30 = {height: null, marginLeft: 46};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value30.height = get_hairlineWidth;
      value25.separator = value30;
      const value31 = {fontSize: 12, lineHeight: 18, marginBottom: 12, paddingHorizontal: 4};
      value25.hint = value31;
      const value32 = {fontSize: 12, marginTop: 4, paddingHorizontal: 4};
      value25.notice = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value25]);
      scope[23] = value33;
      return void 0;
    }, env);
  }

  // F15609 · PermissionsScreen
  function make15609(env) {
    return H.capture(function PermissionsScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r49 = H.scope(env);
            r56 = r7[0];
            r39 = r7[1];
            r6 = r39[10];
            r1 = void 0;
            r6 = Reflect.apply(r56, r1, [r6]);
            r6 = r6.c;
            r0 = 61;
            r8 = Reflect.apply(r6, r1, [r0]);
            r6 = arg1;
            r26 = r6.onBack;
            r6 = r39[11];
            r6 = Reflect.apply(r56, r1, [r6]);
            r6 = r6.useT;
            r27 = Reflect.apply(r6, r1, []);
            r49[0] = r27;
            r6 = r39[12];
            r6 = Reflect.apply(r56, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r20 = r6.colors;
            r49[1] = r20;
            r6 = r7[3];
            r9 = r6.useState;
            r3 = null;
            r10 = Reflect.apply(r9, r1, [r3]);
            r11 = r10;
            r9 = H.begin(r11);
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r4 = r12 === r1;
            r28 = void 0;
            if (r4) { block = 140; continue; }
            r28 = r10;
          case 140:
            r10 = void 0;
            if (r4) { block = 170; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r10 = void 0;
            r4 = r2;
            if (r2) { block = 170; continue; }
            r10 = r11;
            r4 = r2;
          case 170:
            r49[2] = r10;
            if (r4) { block = 180; continue; }
            H.close(r9, false);
          case 180:
            r9 = r6.useState;
            r9 = Reflect.apply(r9, r1, [r3]);
            r12 = r9;
            r10 = H.begin(r12);
            r9 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r9 = r10;
            r4 = r9 === r1;
            r9 = void 0;
            if (r4) { block = 218; continue; }
            r9 = r11;
          case 218:
            r11 = void 0;
            if (r4) { block = 248; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r11 = void 0;
            r4 = r2;
            if (r2) { block = 248; continue; }
            r11 = r12;
            r4 = r2;
          case 248:
            r49[3] = r11;
            if (r4) { block = 258; continue; }
            H.close(r10, false);
          case 258:
            r10 = r6.useRef;
            r10 = Reflect.apply(r10, r1, [r3]);
            r49[4] = r10;
            r10 = r6.useState;
            r4 = false;
            r11 = Reflect.apply(r10, r1, [r4]);
            r12 = r11;
            r10 = H.begin(r12);
            r11 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r32 = void 0;
            if (r2) { block = 312; continue; }
            r32 = r11;
          case 312:
            r11 = void 0;
            if (r2) { block = 342; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r5 = r13 === r1;
            r11 = void 0;
            r2 = r5;
            if (r5) { block = 342; continue; }
            r11 = r12;
            r2 = r5;
          case 342:
            r49[5] = r11;
            if (r2) { block = 352; continue; }
            H.close(r10, false);
          case 352:
            r10 = r6.useState;
            r2 = true;
            r11 = Reflect.apply(r10, r1, [r2]);
            r12 = r11;
            r10 = H.begin(r12);
            r11 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r31 = void 0;
            if (r2) { block = 392; continue; }
            r31 = r11;
          case 392:
            r11 = void 0;
            if (r2) { block = 422; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r5 = r13 === r1;
            r11 = void 0;
            r2 = r5;
            if (r5) { block = 422; continue; }
            r11 = r12;
            r2 = r5;
          case 422:
            r49[6] = r11;
            if (r2) { block = 432; continue; }
            H.close(r10, false);
          case 432:
            r10 = r6.useState;
            r11 = Reflect.apply(r10, r1, [r4]);
            r12 = r11;
            r10 = H.begin(r12);
            r11 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r13 = r10;
            r2 = r13 === r1;
            r30 = void 0;
            if (r2) { block = 470; continue; }
            r30 = r11;
          case 470:
            r11 = void 0;
            if (r2) { block = 500; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r5 = r13 === r1;
            r11 = void 0;
            r2 = r5;
            if (r5) { block = 500; continue; }
            r11 = r12;
            r2 = r5;
          case 500:
            r49[7] = r11;
            if (r2) { block = 510; continue; }
            H.close(r10, false);
          case 510:
            r12 = r8[0];
            r10 = globalThis;
            r14 = H.globalValue("Symbol");
            r11 = r14.for;
            r13 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r11, r14, [r13]);
            if (r12 === r11) { block = 550; continue; }
            r14 = r8[0];
            r12 = r8[1];
            block = 578; continue;
          case 550:
            r11 = make26085(r49);
            r15 = [];
            r0 = 0;
            r8[r0] = r11;
            r0 = 1;
            r8[r0] = r15;
            r12 = r15;
            r14 = r11;
          case 578:
            r11 = r6.useEffect;
            r11 = Reflect.apply(r11, r1, [r14, r12]);
            r12 = r8[2];
            r14 = H.globalValue("Symbol");
            r11 = r14.for;
            r11 = Reflect.apply(r11, r14, [r13]);
            if (r12 === r11) { block = 619; continue; }
            r62 = r8[2];
            block = 634; continue;
          case 619:
            r11 = make26086(r49);
            r0 = 2;
            r8[r0] = r11;
            r62 = r11;
          case 634:
            r12 = r8[3];
            r14 = H.globalValue("Symbol");
            r11 = r14.for;
            r11 = Reflect.apply(r11, r14, [r13]);
            if (r12 === r11) { block = 664; continue; }
            r11 = r8[3];
            block = 679; continue;
          case 664:
            r12 = make26087(r49);
            r0 = 3;
            r8[r0] = r12;
            r11 = r12;
          case 679:
            r49[8] = r11;
            r11 = r8[4];
            if (!(r11 === r27)) { block = 697; continue; }
            r16 = r8[5];
            block = 749; continue;
          case 697:
            r11 = H.scope(r49);
            r12 = r7[2];
            r14 = r12.default;
            r12 = make33565(r11);
            r12 = Reflect.apply(r14, r1, [r12]);
            r11[0] = r12;
            r11 = make33566(r11);
            r0 = 4;
            r8[r0] = r27;
            r0 = 5;
            r8[r0] = r11;
            r16 = r11;
          case 749:
            r49[9] = r16;
            r11 = r8[6];
            if (!(r11 === r16)) { block = 775; continue; }
            r11 = r8[7];
            if (!(r11 === r27)) { block = 775; continue; }
            r29 = r8[8];
            block = 834; continue;
          case 775:
            r11 = H.scope(r49);
            r12 = r7[2];
            r14 = r12.default;
            r12 = make33567(r11);
            r12 = Reflect.apply(r14, r1, [r12]);
            r11[0] = r12;
            r11 = make33568(r11);
            r0 = 6;
            r8[r0] = r16;
            r0 = 7;
            r8[r0] = r27;
            r0 = 8;
            r8[r0] = r11;
            r29 = r11;
          case 834:
            r11 = r8[9];
            if (!(r11 === r16)) { block = 852; continue; }
            r14 = r8[10];
            r12 = r8[11];
            block = 892; continue;
          case 852:
            r11 = make26088(r49);
            r15 = [];
            r15[0] = r16;
            r0 = 9;
            r8[r0] = r16;
            r0 = 10;
            r8[r0] = r11;
            r0 = 11;
            r8[r0] = r15;
            r12 = r15;
            r14 = r11;
          case 892:
            r11 = r6.useEffect;
            r11 = Reflect.apply(r11, r1, [r14, r12]);
            r11 = r8[12];
            if (!(r11 === r16)) { block = 921; continue; }
            r14 = r8[13];
            r12 = r8[14];
            block = 961; continue;
          case 921:
            r15 = make26089(r49);
            r11 = [];
            r11[0] = r16;
            r0 = 12;
            r8[r0] = r16;
            r0 = 13;
            r8[r0] = r11;
            r0 = 14;
            r8[r0] = r15;
            r12 = r15;
            r14 = r11;
          case 961:
            r11 = r6.useEffect;
            r11 = Reflect.apply(r11, r1, [r12, r14]);
            r11 = r8[15];
            r12 = H.globalValue("Symbol");
            r10 = r12.for;
            r10 = Reflect.apply(r10, r12, [r13]);
            if (r11 === r10) { block = 1006; continue; }
            r11 = r8[15];
            r10 = r8[16];
            block = 1035; continue;
          case 1006:
            r12 = make26090(r49);
            r13 = [];
            r0 = 15;
            r8[r0] = r12;
            r0 = 16;
            r8[r0] = r13;
            r10 = r13;
            r11 = r12;
          case 1035:
            r6 = r6.useEffect;
            r6 = Reflect.apply(r6, r1, [r11, r10]);
            r6 = r8[17];
            if (!(r6 === r20)) { block = 1151; continue; }
            r6 = r8[18];
            if (!(r6 === r32)) { block = 1151; continue; }
            r6 = r8[19];
            if (!(r6 === r31)) { block = 1151; continue; }
            r6 = r8[20];
            if (!(r6 === r30)) { block = 1151; continue; }
            r6 = r8[21];
            if (!(r6 === r26)) { block = 1151; continue; }
            r6 = r8[22];
            if (!(r6 === r29)) { block = 1151; continue; }
            r6 = r8[23];
            if (!(r6 === r28)) { block = 1151; continue; }
            r6 = r8[24];
            if (!(r6 === r27)) { block = 1151; continue; }
            r19 = r8[25];
            r12 = r8[26];
            r18 = r8[27];
            r17 = r8[28];
            r16 = r8[29];
            r15 = r8[30];
            r14 = r8[31];
            r11 = r8[32];
            r10 = r8[33];
            block = 5589; continue;
          case 1151:
            r58 = null;
            if (!r28) { block = 1176; continue; }
            r6 = r39[16];
            r6 = Reflect.apply(r56, r1, [r6]);
            r6 = r6.buildPermissionReport;
            r58 = Reflect.apply(r6, r1, [r28]);
          case 1176:
            r49[10] = r58;
            r6 = make26091(r49);
            r49[11] = r6;
            r6 = r8[34];
            if (!(r6 === r27)) { block = 1203; continue; }
            r6 = r8[35];
            block = 1225; continue;
          case 1203:
            r13 = make26092(r49);
            r0 = 34;
            r8[r0] = r27;
            r0 = 35;
            r8[r0] = r13;
            r6 = r13;
          case 1225:
            r49[12] = r6;
            r6 = r8[36];
            if (!(r6 === r27)) { block = 1243; continue; }
            r6 = r8[37];
            block = 1265; continue;
          case 1243:
            r13 = make26093(r49);
            r0 = 36;
            r8[r0] = r27;
            r0 = 37;
            r8[r0] = r13;
            r6 = r13;
          case 1265:
            r49[13] = r6;
            r6 = r8[38];
            if (!(r6 === r27)) { block = 1283; continue; }
            r6 = r8[39];
            block = 1305; continue;
          case 1283:
            r13 = make26094(r49);
            r0 = 38;
            r8[r0] = r27;
            r0 = 39;
            r8[r0] = r13;
            r6 = r13;
          case 1305:
            r49[14] = r6;
            r6 = r7[5];
            r13 = r6.default;
            r6 = r8[40];
            if (!(r6 === r27)) { block = 1332; continue; }
            r25 = r8[41];
            block = 1358; continue;
          case 1332:
            r6 = "settings.permissions.title";
            r6 = Reflect.apply(r27, r1, [r6]);
            r0 = 40;
            r8[r0] = r27;
            r0 = 41;
            r8[r0] = r6;
            r25 = r6;
          case 1358:
            r52 = r7[4];
            r6 = r52.ScrollView;
            r40 = r7[23];
            r21 = r40.flex;
            r22 = r40.container;
            r23 = r8[42];
            if (!(r23 === r20)) { block = 1408; continue; }
            r23 = r8[43];
            if (!(r23 === r27)) { block = 1408; continue; }
            r23 = r8[44];
            block = 1596; continue;
          case 1408:
            r36 = r7[9];
            r34 = r36.jsxs;
            r33 = r36.Fragment;
            r24 = {children: null};
            r38 = r36.jsx;
            r35 = r7[8];
            r37 = r35.default;
            r35 = {style: null, children: null};
            r42 = r40.groupTitle;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r43 = r20.textMuted;
            r42.color = r43;
            r41[1] = r42;
            r35.style = r41;
            r41 = "taskNotifications.title";
            r41 = Reflect.apply(r27, r1, [r41]);
            r35.children = r41;
            r37 = Reflect.apply(r38, r1, [r37, r35]);
            r35 = [];
            r35[0] = r37;
            r38 = r36.jsx;
            r36 = r39[17];
            r36 = Reflect.apply(r56, r1, [r36]);
            r37 = r36.TaskNotificationPreferencesRows;
            r36 = {scope: null};
            r41 = {kind: "global"};
            r36.scope = r41;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r35[1] = r36;
            r35[2] = require('../notifications/headsUp').shortcuts(r56, r20);
            r24.children = r35;
            r24 = Reflect.apply(r34, r1, [r33, r24]);
            r0 = 42;
            r8[r0] = r20;
            r0 = 43;
            r8[r0] = r27;
            r0 = 44;
            r8[r0] = r24;
            r23 = r24;
          case 1596:
            r24 = null;
            if (!r28) { block = 5444; continue; }
            r24 = null;
            if (!r58) { block = 5444; continue; }
            r38 = r7[9];
            r35 = r38.jsxs;
            r34 = r38.Fragment;
            r41 = r38.jsx;
            r33 = r7[8];
            r37 = r33.default;
            r36 = {style: null, children: null};
            r43 = r40.groupTitle;
            r42 = [];
            r42[0] = r43;
            r43 = {color: null};
            r44 = r20.textMuted;
            r43.color = r44;
            r42[1] = r43;
            r36.style = r42;
            r42 = "settings.permissions.groupNotify";
            r42 = Reflect.apply(r27, r1, [r42]);
            r36.children = r42;
            r37 = Reflect.apply(r41, r1, [r37, r36]);
            r36 = [];
            r36[0] = r37;
            r42 = r38.jsxs;
            r41 = r52.View;
            r37 = {style: null, children: null};
            r44 = r40.card;
            r43 = [];
            r43[0] = r44;
            r44 = {backgroundColor: null};
            r45 = r20.cardBg;
            r44.backgroundColor = r45;
            r43[1] = r44;
            r37.style = r43;
            r45 = r38.jsx;
            r43 = r39[18];
            r43 = Reflect.apply(r56, r1, [r43]);
            r44 = r43.SettingRow;
            r43 = {icon: null, title: null, summary: null, flag: null, onPress: void 0, colors: null, children: null};
            r46 = r39[19];
            r46 = Reflect.apply(r56, r1, [r46]);
            r46 = r46.IconSettingsOutline16;
            r43.icon = r46;
            r46 = "settings.permissions.allowTitle";
            r46 = Reflect.apply(r27, r1, [r46]);
            r43.title = r46;
            r46 = r58.notifications;
            r54 = "on";
            if (r46 === r54) { block = 1849; continue; }
            r46 = "settings.permissions.allowSummaryOff";
            r46 = Reflect.apply(r27, r1, [r46]);
            block = 1858; continue;
          case 1849:
            r47 = "settings.permissions.allowSummaryOn";
            r46 = Reflect.apply(r27, r1, [r47]);
          case 1858:
            r43.summary = r46;
            r2 = r58 == r3;
            r47 = void 0;
            if (r2) { block = 1886; continue; }
            r48 = r58.needsAttention;
            r46 = "notifications";
            r47 = Reflect.apply(r48, r58, [r46]);
          case 1886:
            r46 = void 0;
            if (!r47) { block = 1900; continue; }
            r47 = "settings.permissions.fixFlag";
            r46 = Reflect.apply(r27, r1, [r47]);
          case 1900:
            r43.flag = r46;
            r43.colors = r20;
            r48 = r38.jsx;
            r51 = r7[6];
            r47 = r51.default;
            r46 = {variant: "ghost", compact: true, title: null, onPress: null};
            r50 = "settings.permissions.open";
            r50 = Reflect.apply(r27, r1, [r50]);
            r46.title = r50;
            r50 = r7[20];
            r46.onPress = r50;
            r46 = Reflect.apply(r48, r1, [r47, r46]);
            r43.children = r46;
            r44 = Reflect.apply(r45, r1, [r44, r43]);
            r43 = [];
            r43[0] = r44;
            if (r32) { block = 2186; continue; }
            r44 = null;
            if (!r30) { block = 2181; continue; }
            r47 = r38.jsxs;
            r46 = r38.Fragment;
            r45 = {children: null};
            r53 = r38.jsx;
            r50 = r52.View;
            r48 = {style: null};
            r57 = r40.separator;
            r55 = [];
            r55[0] = r57;
            r57 = {backgroundColor: null};
            r59 = r20.border;
            r57.backgroundColor = r59;
            r55[1] = r57;
            r48.style = r55;
            r50 = Reflect.apply(r53, r1, [r50, r48]);
            r48 = [];
            r48[0] = r50;
            r55 = r38.jsx;
            r50 = r39[18];
            r50 = Reflect.apply(r56, r1, [r50]);
            r53 = r50.SettingRow;
            r50 = {icon: null, title: null, summary: null, onPress: null, colors: null};
            r57 = r39[19];
            r57 = Reflect.apply(r56, r1, [r57]);
            r57 = r57.IconSettingsOutline16;
            r50.icon = r57;
            r57 = "settings.alert.liveActivity.title";
            r57 = Reflect.apply(r27, r1, [r57]);
            r50.title = r57;
            r57 = "settings.alert.liveActivity.systemOff";
            r57 = Reflect.apply(r27, r1, [r57]);
            r50.summary = r57;
            r57 = r7[19];
            r50.onPress = r57;
            r50.colors = r20;
            r50 = Reflect.apply(r55, r1, [r53, r50]);
            r48[1] = r50;
            r45.children = r48;
            r44 = Reflect.apply(r47, r1, [r46, r45]);
          case 2181:
            block = 2419; continue;
          case 2186:
            r47 = r38.jsxs;
            r46 = r38.Fragment;
            r45 = {children: null};
            r53 = r38.jsx;
            r50 = r52.View;
            r48 = {style: null};
            r57 = r40.separator;
            r55 = [];
            r55[0] = r57;
            r57 = {backgroundColor: null};
            r59 = r20.border;
            r57.backgroundColor = r59;
            r55[1] = r57;
            r48.style = r55;
            r50 = Reflect.apply(r53, r1, [r50, r48]);
            r48 = [];
            r48[0] = r50;
            r55 = r38.jsx;
            r50 = r39[18];
            r50 = Reflect.apply(r56, r1, [r50]);
            r53 = r50.SettingRow;
            r50 = {icon: null, title: null, summary: null, colors: null, children: null};
            r57 = r39[19];
            r57 = Reflect.apply(r56, r1, [r57]);
            r57 = r57.IconSettingsOutline16;
            r50.icon = r57;
            r61 = "settings.alert.liveActivity.title";
            r57 = Reflect.apply(r27, r1, [r61]);
            r50.title = r57;
            r57 = "settings.alert.liveActivity.summary";
            r57 = Reflect.apply(r27, r1, [r57]);
            r50.summary = r57;
            r50.colors = r20;
            r60 = r38.jsx;
            r57 = r7[7];
            r59 = r57.default;
            r57 = {value: null, onValueChange: null, accessibilityLabel: null};
            r57.value = r31;
            r57.onValueChange = r62;
            r61 = Reflect.apply(r27, r1, [r61]);
            r57.accessibilityLabel = r61;
            r57 = Reflect.apply(r60, r1, [r59, r57]);
            r50.children = r57;
            r50 = Reflect.apply(r55, r1, [r53, r50]);
            r48[1] = r50;
            r45.children = r48;
            r44 = Reflect.apply(r47, r1, [r46, r45]);
          case 2419:
            r43[1] = r44;
            r37.children = r43;
            r37 = Reflect.apply(r42, r1, [r41, r37]);
            r36[1] = r37;
            r37 = r39[15];
            r37 = Reflect.apply(r56, r1, [r37]);
            r37 = r37.canScheduleDebugTaskNotification;
            r41 = Reflect.apply(r37, r1, []);
            r37 = null;
            if (!r41) { block = 2689; continue; }
            r43 = r38.jsx;
            r42 = r38.Fragment;
            r41 = {children: null};
            r46 = r38.jsx;
            r45 = r52.View;
            r44 = {style: null, children: null};
            r48 = r40.card;
            r47 = [];
            r47[0] = r48;
            r48 = {backgroundColor: null};
            r50 = r20.cardBg;
            r48.backgroundColor = r50;
            r47[1] = r48;
            r44.style = r47;
            r50 = r38.jsx;
            r47 = r39[18];
            r47 = Reflect.apply(r56, r1, [r47]);
            r48 = r47.SettingRow;
            r47 = {icon: null, title: null, summary: null, colors: null, children: null};
            r53 = r39[19];
            r53 = Reflect.apply(r56, r1, [r53]);
            r53 = r53.IconSettingsOutline16;
            r47.icon = r53;
            r53 = "settings.permissions.testTitle";
            r53 = Reflect.apply(r27, r1, [r53]);
            r47.title = r53;
            r53 = "settings.permissions.testSummary";
            r53 = Reflect.apply(r27, r1, [r53]);
            r47.summary = r53;
            r47.colors = r20;
            r55 = r38.jsx;
            r53 = r51.default;
            r51 = {variant: "ghost", compact: true, title: null, onPress: null};
            r57 = "settings.permissions.testAction";
            r57 = Reflect.apply(r27, r1, [r57]);
            r51.title = r57;
            r57 = make26095(r49);
            r51.onPress = r57;
            r51 = Reflect.apply(r55, r1, [r53, r51]);
            r47.children = r51;
            r47 = Reflect.apply(r50, r1, [r48, r47]);
            r44.children = r47;
            r44 = Reflect.apply(r46, r1, [r45, r44]);
            r41.children = r44;
            r37 = Reflect.apply(r43, r1, [r42, r41]);
          case 2689:
            r36[2] = r37;
            r42 = r28.platform;
            r41 = "ios";
            r37 = null;
            if (!(r42 === r41)) { block = 3636; continue; }
            r41 = r58.iosNotification;
            r37 = null;
            if (!r41) { block = 3636; continue; }
            r43 = r38.jsxs;
            r42 = r38.Fragment;
            r45 = r38.jsx;
            r44 = r33.default;
            r41 = {style: null, children: null};
            r47 = r40.groupTitle;
            r46 = [];
            r46[0] = r47;
            r47 = {color: null};
            r48 = r20.textMuted;
            r47.color = r48;
            r46[1] = r47;
            r41.style = r46;
            r46 = "settings.permissions.groupChannelsIos";
            r46 = Reflect.apply(r27, r1, [r46]);
            r41.children = r46;
            r41 = Reflect.apply(r45, r1, [r44, r41]);
            r44 = [];
            r44[0] = r41;
            r46 = r38.jsx;
            r45 = r52.View;
            r41 = {style: null, children: null};
            r48 = r40.card;
            r47 = [];
            r47[0] = r48;
            r48 = {backgroundColor: null};
            r50 = r20.cardBg;
            r48.backgroundColor = r50;
            r47[1] = r48;
            r41.style = r47;
            r50 = [];
            r47 = ["alert", "settings.permissions.rowAlert"];
            r50[0] = r47;
            r47 = ["sound", "settings.permissions.rowSound"];
            r50[1] = r47;
            r47 = ["badge", "settings.permissions.rowBadge"];
            r50[2] = r47;
            r47 = ["lockscreen", "settings.permissions.rowLockscreen"];
            r50[3] = r47;
            r47 = ["notificationCenter", "settings.permissions.rowCenter"];
            r50[4] = r47;
            r47 = ["scheduledSummary", "settings.permissions.rowScheduled"];
            r50[5] = r47;
            r48 = r50.map;
            r47 = make26096(r49);
            r47 = Reflect.apply(r48, r50, [r47]);
            r41.children = r47;
            r41 = Reflect.apply(r46, r1, [r45, r41]);
            r44[1] = r41;
            r46 = r38.jsx;
            r45 = r33.default;
            r41 = {style: null, children: null};
            r48 = r40.groupTitle;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r50 = r20.textMuted;
            r48.color = r50;
            r47[1] = r48;
            r41.style = r47;
            r47 = "settings.permissions.groupBackground";
            r47 = Reflect.apply(r27, r1, [r47]);
            r41.children = r47;
            r41 = Reflect.apply(r46, r1, [r45, r41]);
            r44[2] = r41;
            r47 = r38.jsxs;
            r46 = r52.View;
            r45 = {style: null, children: null};
            r48 = r40.card;
            r41 = [];
            r41[0] = r48;
            r48 = {backgroundColor: null};
            r50 = r20.cardBg;
            r48.backgroundColor = r50;
            r41[1] = r48;
            r45.style = r41;
            r50 = r38.jsx;
            r41 = r39[18];
            r41 = Reflect.apply(r56, r1, [r41]);
            r48 = r41.SettingRow;
            r41 = {icon: null, title: null, summary: null, flag: null, onPress: null, colors: null};
            r51 = r39[19];
            r51 = Reflect.apply(r56, r1, [r51]);
            r51 = r51.IconSettingsOutline16;
            r41.icon = r51;
            r51 = "settings.permissions.bgRefreshTitle";
            r51 = Reflect.apply(r27, r1, [r51]);
            r41.title = r51;
            r53 = r58.backgroundRefresh;
            r51 = "ok";
            if (r53 === r51) { block = 3252; continue; }
            r53 = r58.backgroundRefresh;
            r51 = "denied";
            if (r53 === r51) { block = 3241; continue; }
            r53 = r58.backgroundRefresh;
            r51 = "restricted";
            if (r53 === r51) { block = 3230; continue; }
            r51 = "settings.permissions.batteryUnknown";
            r51 = Reflect.apply(r27, r1, [r51]);
            block = 3239; continue;
          case 3230:
            r53 = "settings.permissions.bgRefreshLimited";
            r51 = Reflect.apply(r27, r1, [r53]);
          case 3239:
            block = 3250; continue;
          case 3241:
            r53 = "settings.permissions.bgRefreshOff";
            r51 = Reflect.apply(r27, r1, [r53]);
          case 3250:
            block = 3261; continue;
          case 3252:
            r53 = "settings.permissions.bgRefreshOn";
            r51 = Reflect.apply(r27, r1, [r53]);
          case 3261:
            r41.summary = r51;
            r2 = r58 == r3;
            r53 = void 0;
            if (r2) { block = 3289; continue; }
            r55 = r58.needsAttention;
            r51 = "backgroundRefresh";
            r53 = Reflect.apply(r55, r58, [r51]);
          case 3289:
            r51 = void 0;
            if (!r53) { block = 3303; continue; }
            r53 = "settings.permissions.fixFlag";
            r51 = Reflect.apply(r27, r1, [r53]);
          case 3303:
            r41.flag = r51;
            r51 = r7[17];
            r41.onPress = r51;
            r41.colors = r20;
            r41 = Reflect.apply(r50, r1, [r48, r41]);
            r48 = [];
            r48[0] = r41;
            r51 = r38.jsx;
            r50 = r52.View;
            r41 = {style: null};
            r55 = r40.separator;
            r53 = [];
            r53[0] = r55;
            r55 = {backgroundColor: null};
            r57 = r20.border;
            r55.backgroundColor = r57;
            r53[1] = r55;
            r41.style = r53;
            r41 = Reflect.apply(r51, r1, [r50, r41]);
            r48[1] = r41;
            r53 = r38.jsx;
            r41 = r39[18];
            r41 = Reflect.apply(r56, r1, [r41]);
            r51 = r41.SettingRow;
            r50 = {icon: null, title: null, summary: null, colors: null};
            r41 = r39[19];
            r41 = Reflect.apply(r56, r1, [r41]);
            r41 = r41.IconSettingsOutline16;
            r50.icon = r41;
            r41 = "settings.permissions.lowPowerTitle";
            r41 = Reflect.apply(r27, r1, [r41]);
            r50.title = r41;
            r41 = r58.lowPowerMode;
            if (r41 === r54) { block = 3504; continue; }
            r54 = r58.lowPowerMode;
            r41 = "off";
            if (r54 === r41) { block = 3493; continue; }
            r41 = "settings.permissions.batteryUnknown";
            r54 = Reflect.apply(r27, r1, [r41]);
            block = 3502; continue;
          case 3493:
            r41 = "settings.permissions.lowPowerOff";
            r54 = Reflect.apply(r27, r1, [r41]);
          case 3502:
            block = 3513; continue;
          case 3504:
            r41 = "settings.permissions.lowPowerOn";
            r54 = Reflect.apply(r27, r1, [r41]);
          case 3513:
            r41 = {children: null};
            r50.summary = r54;
            r50.colors = r20;
            r50 = Reflect.apply(r53, r1, [r51, r50]);
            r48[2] = r50;
            r45.children = r48;
            r45 = Reflect.apply(r47, r1, [r46, r45]);
            r44[3] = r45;
            r47 = r38.jsx;
            r46 = r33.default;
            r45 = {style: null, children: null};
            r50 = r40.hint;
            r48 = [];
            r48[0] = r50;
            r50 = {color: null};
            r51 = r20.textMuted;
            r50.color = r51;
            r48[1] = r50;
            r45.style = r48;
            r48 = "settings.permissions.batteryHintIos";
            r48 = Reflect.apply(r27, r1, [r48]);
            r45.children = r48;
            r45 = Reflect.apply(r47, r1, [r46, r45]);
            r44[4] = r45;
            r41.children = r44;
            r37 = Reflect.apply(r43, r1, [r42, r41]);
          case 3636:
            r36[3] = r37;
            r41 = r28.platform;
            r43 = "android";
            r37 = null;
            if (!(r41 === r43)) { block = 3833; continue; }
            r42 = r58.promoted;
            r41 = "ok";
            r37 = null;
            if (!(r42 === r41)) { block = 3833; continue; }
            r44 = r38.jsx;
            r42 = r52.View;
            r41 = {style: null, children: null};
            r46 = r40.card;
            r45 = [];
            r45[0] = r46;
            r46 = {backgroundColor: null};
            r47 = r20.cardBg;
            r46.backgroundColor = r47;
            r45[1] = r46;
            r41.style = r45;
            r47 = r38.jsx;
            r45 = r39[18];
            r45 = Reflect.apply(r56, r1, [r45]);
            r46 = r45.SettingRow;
            r45 = {icon: null, title: null, summary: null, onPress: null, colors: null};
            r48 = r39[19];
            r48 = Reflect.apply(r56, r1, [r48]);
            r48 = r48.IconSettingsOutline16;
            r45.icon = r48;
            r48 = "settings.permissions.promotedTitle";
            r48 = Reflect.apply(r27, r1, [r48]);
            r45.title = r48;
            r48 = "settings.permissions.promotedOn";
            r48 = Reflect.apply(r27, r1, [r48]);
            r45.summary = r48;
            r48 = r7[16];
            r45.onPress = r48;
            r45.colors = r20;
            r45 = Reflect.apply(r47, r1, [r46, r45]);
            r41.children = r45;
            r37 = Reflect.apply(r44, r1, [r42, r41]);
          case 3833:
            r36[4] = r37;
            r41 = r28.platform;
            r37 = null;
            if (!(r41 === r43)) { block = 4068; continue; }
            r42 = r58.promoted;
            r41 = "off";
            r37 = null;
            if (!(r42 === r41)) { block = 4068; continue; }
            r44 = r38.jsx;
            r42 = r52.View;
            r41 = {style: null, children: null};
            r46 = r40.card;
            r45 = [];
            r45[0] = r46;
            r46 = {backgroundColor: null};
            r47 = r20.cardBg;
            r46.backgroundColor = r47;
            r45[1] = r46;
            r41.style = r45;
            r47 = r38.jsx;
            r45 = r39[18];
            r45 = Reflect.apply(r56, r1, [r45]);
            r46 = r45.SettingRow;
            r45 = {icon: null, title: null, summary: null, flag: null, onPress: null, colors: null};
            r48 = r39[19];
            r48 = Reflect.apply(r56, r1, [r48]);
            r48 = r48.IconSettingsOutline16;
            r45.icon = r48;
            r48 = "settings.permissions.promotedTitle";
            r48 = Reflect.apply(r27, r1, [r48]);
            r45.title = r48;
            r48 = "settings.permissions.promotedOff";
            r48 = Reflect.apply(r27, r1, [r48]);
            r45.summary = r48;
            r2 = r58 == r3;
            r50 = void 0;
            if (r2) { block = 4022; continue; }
            r51 = r58.needsAttention;
            r48 = "promoted";
            r50 = Reflect.apply(r51, r58, [r48]);
          case 4022:
            r48 = void 0;
            if (!r50) { block = 4036; continue; }
            r50 = "settings.permissions.fixFlag";
            r48 = Reflect.apply(r27, r1, [r50]);
          case 4036:
            r45.flag = r48;
            r48 = r7[15];
            r45.onPress = r48;
            r45.colors = r20;
            r45 = Reflect.apply(r47, r1, [r46, r45]);
            r41.children = r45;
            r37 = Reflect.apply(r44, r1, [r42, r41]);
          case 4068:
            r36[5] = r37;
            r41 = r28.platform;
            r37 = null;
            if (!(r41 === r43)) { block = 4394; continue; }
            r41 = r28.native;
            r37 = null;
            if (!r41) { block = 4394; continue; }
            r41 = r58.channels;
            r41 = r41.length;
            r0 = 0;
            r2 = r41 > r0;
            r37 = null;
            if (!r2) { block = 4394; continue; }
            r44 = r38.jsxs;
            r42 = r38.Fragment;
            r41 = {children: null};
            r47 = r38.jsx;
            r46 = r33.default;
            r45 = {style: null, children: null};
            r50 = r40.groupTitle;
            r48 = [];
            r48[0] = r50;
            r50 = {color: null};
            r51 = r20.textMuted;
            r50.color = r51;
            r48[1] = r50;
            r45.style = r48;
            r48 = "settings.permissions.groupChannels";
            r48 = Reflect.apply(r27, r1, [r48]);
            r45.children = r48;
            r46 = Reflect.apply(r47, r1, [r46, r45]);
            r45 = [];
            r45[0] = r46;
            r48 = r38.jsx;
            r47 = r52.View;
            r46 = {style: null, children: null};
            r51 = r40.card;
            r50 = [];
            r50[0] = r51;
            r51 = {backgroundColor: null};
            r53 = r20.cardBg;
            r51.backgroundColor = r53;
            r50[1] = r51;
            r46.style = r50;
            r51 = r58.channels;
            r50 = r51.map;
            r49 = make26097(r49);
            r49 = Reflect.apply(r50, r51, [r49]);
            r46.children = r49;
            r46 = Reflect.apply(r48, r1, [r47, r46]);
            r45[1] = r46;
            r48 = r38.jsx;
            r47 = r33.default;
            r46 = {style: null, children: null};
            r50 = r40.hint;
            r49 = [];
            r49[0] = r50;
            r50 = {color: null};
            r51 = r20.textMuted;
            r50.color = r51;
            r49[1] = r50;
            r46.style = r49;
            r49 = "settings.permissions.channelSoundHint";
            r49 = Reflect.apply(r27, r1, [r49]);
            r46.children = r49;
            r46 = Reflect.apply(r48, r1, [r47, r46]);
            r45[2] = r46;
            r41.children = r45;
            r37 = Reflect.apply(r44, r1, [r42, r41]);
          case 4394:
            r36[6] = r37;
            r41 = r28.platform;
            r37 = null;
            if (!(r41 === r43)) { block = 5153; continue; }
            r41 = r28.native;
            r37 = null;
            if (!r41) { block = 5153; continue; }
            r42 = r38.jsxs;
            r41 = r38.Fragment;
            r46 = r38.jsx;
            r45 = r33.default;
            r44 = {style: null, children: null};
            r48 = r40.groupTitle;
            r47 = [];
            r47[0] = r48;
            r48 = {color: null};
            r49 = r20.textMuted;
            r48.color = r49;
            r47[1] = r48;
            r44.style = r47;
            r47 = "settings.permissions.groupBackground";
            r47 = Reflect.apply(r27, r1, [r47]);
            r44.children = r47;
            r45 = Reflect.apply(r46, r1, [r45, r44]);
            r44 = [];
            r44[0] = r45;
            r47 = r38.jsxs;
            r46 = r52.View;
            r45 = {style: null, children: null};
            r49 = r40.card;
            r48 = [];
            r48[0] = r49;
            r49 = {backgroundColor: null};
            r50 = r20.cardBg;
            r49.backgroundColor = r50;
            r48[1] = r49;
            r45.style = r48;
            r50 = r38.jsx;
            r48 = r39[18];
            r48 = Reflect.apply(r56, r1, [r48]);
            r49 = r48.SettingRow;
            r48 = {icon: null, title: null, summary: null, flag: null, onPress: null, colors: null};
            r51 = r39[19];
            r51 = Reflect.apply(r56, r1, [r51]);
            r51 = r51.IconSettingsOutline16;
            r48.icon = r51;
            r51 = "settings.permissions.batteryTitle";
            r51 = Reflect.apply(r27, r1, [r51]);
            r48.title = r51;
            r53 = r58.battery;
            r51 = "unrestricted";
            if (r53 === r51) { block = 4685; continue; }
            r53 = r58.battery;
            r51 = "optimized";
            if (r53 === r51) { block = 4674; continue; }
            r51 = "settings.permissions.batteryUnknown";
            r51 = Reflect.apply(r27, r1, [r51]);
            block = 4683; continue;
          case 4674:
            r53 = "settings.permissions.batteryOff";
            r51 = Reflect.apply(r27, r1, [r53]);
          case 4683:
            block = 4694; continue;
          case 4685:
            r53 = "settings.permissions.batteryOn";
            r51 = Reflect.apply(r27, r1, [r53]);
          case 4694:
            r48.summary = r51;
            r2 = r58 == r3;
            r53 = void 0;
            if (r2) { block = 4722; continue; }
            r54 = r58.needsAttention;
            r51 = "battery";
            r53 = Reflect.apply(r54, r58, [r51]);
          case 4722:
            r51 = void 0;
            if (!r53) { block = 4736; continue; }
            r53 = "settings.permissions.fixFlag";
            r51 = Reflect.apply(r27, r1, [r53]);
          case 4736:
            r48.flag = r51;
            r51 = r7[14];
            r48.onPress = r51;
            r48.colors = r20;
            r49 = Reflect.apply(r50, r1, [r49, r48]);
            r48 = [];
            r48[0] = r49;
            r51 = r58.background;
            r50 = "unknown";
            r49 = null;
            if (r51 === r50) { block = 5044; continue; }
            r51 = r38.jsxs;
            r50 = r38.Fragment;
            r54 = r38.jsx;
            r53 = r52.View;
            r52 = {style: null};
            r57 = r40.separator;
            r55 = [];
            r55[0] = r57;
            r57 = {backgroundColor: null};
            r59 = r20.border;
            r57.backgroundColor = r59;
            r55[1] = r57;
            r52.style = r55;
            r53 = Reflect.apply(r54, r1, [r53, r52]);
            r52 = [];
            r52[0] = r53;
            r55 = r38.jsx;
            r53 = r39[18];
            r53 = Reflect.apply(r56, r1, [r53]);
            r54 = r53.SettingRow;
            r53 = {icon: null, title: null, summary: null, flag: null, onPress: null, colors: null};
            r39 = r39[19];
            r39 = Reflect.apply(r56, r1, [r39]);
            r39 = r39.IconSettingsOutline16;
            r53.icon = r39;
            r39 = "settings.permissions.restrictedTitle";
            r39 = Reflect.apply(r27, r1, [r39]);
            r53.title = r39;
            r56 = r58.background;
            r39 = "restricted";
            if (r56 === r39) { block = 4951; continue; }
            r39 = "settings.permissions.restrictedOff";
            r39 = Reflect.apply(r27, r1, [r39]);
            block = 4960; continue;
          case 4951:
            r56 = "settings.permissions.restrictedOn";
            r39 = Reflect.apply(r27, r1, [r56]);
          case 4960:
            r53.summary = r39;
            r2 = r58 == r3;
            r39 = void 0;
            if (r2) { block = 4988; continue; }
            r57 = r58.needsAttention;
            r56 = "background";
            r39 = Reflect.apply(r57, r58, [r56]);
          case 4988:
            r56 = void 0;
            if (!r39) { block = 5002; continue; }
            r39 = "settings.permissions.fixFlag";
            r56 = Reflect.apply(r27, r1, [r39]);
          case 5002:
            r39 = {children: null};
            r53.flag = r56;
            r56 = r7[13];
            r53.onPress = r56;
            r53.colors = r20;
            r53 = Reflect.apply(r55, r1, [r54, r53]);
            r52[1] = r53;
            r39.children = r52;
            r49 = Reflect.apply(r51, r1, [r50, r39]);
          case 5044:
            r39 = {children: null};
            r48[1] = r49;
            r45.children = r48;
            r45 = Reflect.apply(r47, r1, [r46, r45]);
            r44[1] = r45;
            r47 = r38.jsx;
            r46 = r33.default;
            r45 = {style: null, children: null};
            r49 = r40.hint;
            r48 = [];
            r48[0] = r49;
            r49 = {color: null};
            r50 = r20.textMuted;
            r49.color = r50;
            r48[1] = r49;
            r45.style = r48;
            r48 = "settings.permissions.batteryHint";
            r48 = Reflect.apply(r27, r1, [r48]);
            r45.children = r48;
            r45 = Reflect.apply(r47, r1, [r46, r45]);
            r44[2] = r45;
            r39.children = r44;
            r37 = Reflect.apply(r42, r1, [r41, r39]);
          case 5153:
            r36[7] = r37;
            r39 = r28.native;
            r37 = null;
            if (r39) { block = 5239; continue; }
            r42 = r38.jsx;
            r41 = r33.default;
            r39 = {style: null, children: null};
            r45 = r40.hint;
            r44 = [];
            r44[0] = r45;
            r45 = {color: null};
            r46 = r20.textMuted;
            r45.color = r46;
            r44[1] = r45;
            r39.style = r44;
            r44 = "settings.permissions.unsupported";
            r44 = Reflect.apply(r27, r1, [r44]);
            r39.children = r44;
            r37 = Reflect.apply(r42, r1, [r41, r39]);
          case 5239:
            r36[8] = r37;
            r39 = r28.platform;
            r37 = "harmony";
            if (r39 === r37) { block = 5353; continue; }
            r41 = r38.jsx;
            r39 = r33.default;
            r37 = {style: null, children: null};
            r44 = r40.hint;
            r42 = [];
            r42[0] = r44;
            r44 = {color: null};
            r45 = r20.textMuted;
            r44.color = r45;
            r42[1] = r44;
            r37.style = r42;
            r42 = r28.platform;
            if (r42 === r43) { block = 5332; continue; }
            r42 = "settings.permissions.hintIos";
            r42 = Reflect.apply(r27, r1, [r42]);
            block = 5341; continue;
          case 5332:
            r43 = "settings.permissions.hint";
            r42 = Reflect.apply(r27, r1, [r43]);
          case 5341:
            r37.children = r42;
            r37 = Reflect.apply(r41, r1, [r39, r37]);
            block = 5424; continue;
          case 5353:
            r39 = r38.jsx;
            r38 = r33.default;
            r33 = {style: null, children: null};
            r41 = r40.hint;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r20.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r33.style = r40;
            r40 = "settings.permissions.hintHarmony";
            r40 = Reflect.apply(r27, r1, [r40]);
            r33.children = r40;
            r37 = Reflect.apply(r39, r1, [r38, r33]);
          case 5424:
            r33 = {children: null};
            r36[9] = r37;
            r33.children = r36;
            r24 = Reflect.apply(r35, r1, [r34, r33]);
          case 5444:
            r0 = 17;
            r8[r0] = r20;
            r0 = 18;
            r8[r0] = r32;
            r0 = 19;
            r8[r0] = r31;
            r0 = 20;
            r8[r0] = r30;
            r0 = 21;
            r8[r0] = r26;
            r0 = 22;
            r8[r0] = r29;
            r0 = 23;
            r8[r0] = r28;
            r0 = 24;
            r8[r0] = r27;
            r0 = 25;
            r8[r0] = r6;
            r0 = 26;
            r8[r0] = r13;
            r0 = 27;
            r8[r0] = r21;
            r0 = 28;
            r8[r0] = r22;
            r0 = 29;
            r8[r0] = r4;
            r0 = 30;
            r8[r0] = r23;
            r0 = 31;
            r8[r0] = r24;
            r0 = 32;
            r8[r0] = r25;
            r0 = 33;
            r8[r0] = r26;
            r14 = r24;
            r10 = r26;
            r11 = r25;
            r15 = r23;
            r16 = false;
            r17 = r22;
            r18 = r21;
            r12 = r13;
            r19 = r6;
          case 5589:
            r6 = r8[45];
            if (!(r6 === r20)) { block = 5611; continue; }
            r6 = r8[46];
            if (!(r6 === r9)) { block = 5611; continue; }
            r13 = r8[47];
            block = 5715; continue;
          case 5611:
            r6 = null;
            if (!r9) { block = 5691; continue; }
            r21 = r7[9];
            r23 = r21.jsx;
            r21 = r7[8];
            r22 = r21.default;
            r21 = {style: null, children: null};
            r24 = r7[23];
            r25 = r24.notice;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r20.accent;
            r25.color = r26;
            r24[1] = r25;
            r21.style = r24;
            r21.children = r9;
            r6 = Reflect.apply(r23, r1, [r22, r21]);
          case 5691:
            r0 = 45;
            r8[r0] = r20;
            r0 = 46;
            r8[r0] = r9;
            r0 = 47;
            r8[r0] = r6;
            r13 = r6;
          case 5715:
            r6 = r8[48];
            if (!(r6 === r19)) { block = 5777; continue; }
            r6 = r8[49];
            if (!(r6 === r18)) { block = 5777; continue; }
            r6 = r8[50];
            if (!(r6 === r17)) { block = 5777; continue; }
            r6 = r8[51];
            if (!(r6 === r16)) { block = 5777; continue; }
            r6 = r8[52];
            if (!(r6 === r15)) { block = 5777; continue; }
            r6 = r8[53];
            if (!(r6 === r14)) { block = 5777; continue; }
            r6 = r8[54];
            if (!(r6 === r13)) { block = 5777; continue; }
            r9 = r8[55];
            block = 5893; continue;
          case 5777:
            r6 = r7[9];
            r20 = r6.jsxs;
            r6 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: null, children: null};
            r6.style = r18;
            r6.contentContainerStyle = r17;
            r6.showsVerticalScrollIndicator = r16;
            r21 = [];
            r21[0] = r15;
            r21[1] = r14;
            r21[2] = r13;
            r6.children = r21;
            r6 = Reflect.apply(r20, r1, [r19, r6]);
            r0 = 48;
            r8[r0] = r19;
            r0 = 49;
            r8[r0] = r18;
            r0 = 50;
            r8[r0] = r17;
            r0 = 51;
            r8[r0] = r16;
            r0 = 52;
            r8[r0] = r15;
            r0 = 53;
            r8[r0] = r14;
            r0 = 54;
            r8[r0] = r13;
            r0 = 55;
            r8[r0] = r6;
            r9 = r6;
          case 5893:
            r6 = r8[56];
            if (!(r6 === r12)) { block = 5931; continue; }
            r6 = r8[57];
            if (!(r6 === r11)) { block = 5931; continue; }
            r6 = r8[58];
            if (!(r6 === r10)) { block = 5931; continue; }
            r6 = r8[59];
            if (!(r6 === r9)) { block = 5931; continue; }
            r6 = r8[60];
            block = 6006; continue;
          case 5931:
            r7 = r7[9];
            r13 = r7.jsx;
            r7 = {title: null, onBack: null, children: null};
            r7.title = r11;
            r7.onBack = r10;
            r7.children = r9;
            r7 = Reflect.apply(r13, r1, [r12, r7]);
            r0 = 56;
            r8[r0] = r12;
            r0 = 57;
            r8[r0] = r11;
            r0 = 58;
            r8[r0] = r10;
            r0 = 59;
            r8[r0] = r9;
            r0 = 60;
            r8[r0] = r7;
            r6 = r7;
          case 6006:
            return r6;
        }
      }
    }, env);
  }

  // F15610 · _temp0
  function make15610(env) {
    return H.capture(function _temp0() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("app-details");
      return void 0;
    }, env);
  }

  // F15611 · _temp9
  function make15611(env) {
    return H.capture(function _temp9() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("battery");
      return void 0;
    }, env);
  }

  // F15612 · _temp8
  function make15612(env) {
    return H.capture(function _temp8() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("promoted");
      return void 0;
    }, env);
  }

  // F15613 · _temp7
  function make15613(env) {
    return H.capture(function _temp7() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("promoted");
      return void 0;
    }, env);
  }

  // F15614 · _temp6
  function make15614(env) {
    return H.capture(function _temp6() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("app-details");
      return void 0;
    }, env);
  }

  // F15615 · _temp5
  function make15615(env) {
    return H.capture(function _temp5() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("notifications");
      return void 0;
    }, env);
  }

  // F15616 · _temp4
  function make15616(env) {
    return H.capture(function _temp4() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("app-details");
      return void 0;
    }, env);
  }

  // F15617 · _temp3
  function make15617(env) {
    return H.capture(function _temp3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("notifications");
      return void 0;
    }, env);
  }

  // F15618 · _temp2
  function make15618(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      get_openPermissionSettings("notifications");
      return void 0;
    }, env);
  }

  // F15619 · _temp
  function make15619(env) {
    return H.capture(function _temp(arg1) {
      return arg1.stale;
    }, env);
  }

  // F26085 · t1
  function make26085(env) {
    return H.capture(function t1() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make33562(scope);
      const value3 = get_default(value2);
      value3();
      return make33563(scope);
    }, env);
  }

  // F26086 · t3
  function make26086(env) {
    return H.capture(function t3(arg1) {
      const value = env[6];
      value(arg1);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[13];
      const value5 = value2(value4);
      const get_setLiveActivityEnabled = value5.setLiveActivityEnabled;
      get_setLiveActivityEnabled(arg1);
      return void 0;
    }, env);
  }

  // F26087 · t4
  function make26087(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[4];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r5 = arg1;
      r4 = r2[3];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r5]);
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r0 = 2500;
      r2 = make33564(r2);
      r2 = Reflect.apply(r4, r1, [r2, r0]);
      r3.current = r2;
      return r1;
    }, env);
  }

  // F26088 · t7
  function make26088(env) {
    return H.capture(function t7() {
      const value = env[9];
      value();
      return void 0;
    }, env);
  }

  // F26089 · t9
  function make26089(env) {
    return H.capture(function t9() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[4];
      const get_AppState = value.AppState;
      const get_addEventListener = get_AppState.addEventListener;
      const value2 = make33569(env);
      const value3 = Reflect.apply(get_addEventListener, get_AppState, ["change", value2]);
      scope[0] = value3;
      return make33570(scope);
    }, env);
  }

  // F26090 · t11
  function make26090(env) {
    return H.capture(function t11() {
      return make33571(env);
    }, env);
  }

  // F26091 · flag
  function make26091(env) {
    return H.capture(function flag(arg1) {
    }, env);
  }

  // F26092 · _t
  function make26092(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.name;
      if (!(r1)) {
        r3 = env;
        r3 = r3[0];
        r4 = env.p;
        r4 = r4[12];
        r2 = r2.purpose;
        r2 = r4[r2];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F26093 · _t2
  function make26093(env) {
    return H.capture(function _t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r2 = env;
      r4 = r2[0];
      r3 = {importance: null, lockscreen: null};
      r2 = env.p;
      r6 = r2[10];
      r5 = r1.strength;
      r5 = r6[r5];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r3.importance = r5;
      r5 = r2[11];
      r2 = r1.lockscreen;
      r2 = r5[r2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r3.lockscreen = r2;
      r2 = "settings.permissions.channelSummary";
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      r3 = [];
      r3[0] = r2;
      r2 = r1.sound;
      r5 = "unknown";
      if (!(r2 === r5)) {
        r6 = r3.push;
        r8 = r1.sound;
        r2 = "settings.permissions.channelSoundOff";
        r7 = "on";
        if (!(!(r8 === r7))) {
          r2 = "settings.permissions.channelSoundOn";
        }
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = Reflect.apply(r6, r3, [r2]);
      }
      r2 = r1.vibration;
      if (!(r2 === r5)) {
        r2 = r3.push;
        r6 = r1.vibration;
        r1 = "settings.permissions.channelVibrationOff";
        r5 = "on";
        if (!(!(r6 === r5))) {
          r1 = "settings.permissions.channelVibrationOn";
        }
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r2 = r3.join;
      r1 = " · ";
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F26094 · _t3
  function make26094(env) {
    return H.capture(function _t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r1 = "on";
      if (!(r3 === r1)) {
        r1 = "off";
        if (!(r3 === r1)) {
          r3 = r2[0];
          r1 = "settings.permissions.batteryUnknown";
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r1]);
        } else {
          r4 = r2[0];
          r3 = "settings.permissions.iosOff";
          r0 = void 0;
          r1 = Reflect.apply(r4, r0, [r3]);
        }
      } else {
        r3 = r2[0];
        r2 = "settings.permissions.iosOn";
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F26095 · onPress
  function make26095(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[15];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r2.scheduleDebugTaskNotification;
      r0 = 5;
      r2 = Reflect.apply(r2, r1, [r0]);
      r3 = r4[8];
      r5 = r4[0];
      if (!(r2)) {
        r2 = "settings.permissions.testSummary";
        r2 = Reflect.apply(r5, r1, [r2]);
      } else {
        r4 = "settings.permissions.testScheduled";
        r2 = Reflect.apply(r5, r1, [r4]);
      }
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F26096
  function make26096(env) {
    return H.capture(function fn26096(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = H.begin(r6);
            r4 = r6;
            step = H.next(r5); if (step) { r4 = step.value; } else { r5 = r4 = void 0; };
            r7 = r5;
            r1 = void 0;
            r2 = r7 === r1;
            r7 = void 0;
            if (r2) { block = 30; continue; }
            r7 = r4;
          case 30:
            r4 = void 0;
            if (r2) { block = 60; continue; }
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r8 = r5;
            r3 = r8 === r1;
            r4 = void 0;
            r2 = r3;
            if (r3) { block = 60; continue; }
            r4 = r6;
            r2 = r3;
          case 60:
            if (r2) { block = 66; continue; }
            H.close(r5, false);
          case 66:
            r12 = env;
            r17 = r12[10];
            r5 = r17.iosNotification;
            r2 = null;
            r3 = r5 == r2;
            r14 = void 0;
            if (r3) { block = 94; continue; }
            r14 = r5[r7];
          case 94:
            if (r14 === r1) { block = 459; continue; }
            r8 = arg2;
            r13 = env.p;
            r9 = r13[9];
            r6 = r9.jsxs;
            r5 = r13[3];
            r5 = r5.default;
            r5 = r5.Fragment;
            r0 = 0;
            r3 = r8 > r0;
            r10 = null;
            if (!r3) { block = 212; continue; }
            r15 = r9.jsx;
            r8 = r13[4];
            r11 = r8.View;
            r8 = {style: null};
            r16 = r13[23];
            r18 = r16.separator;
            r16 = [];
            r16[0] = r18;
            r18 = {backgroundColor: null};
            r19 = r12[1];
            r19 = r19.border;
            r18.backgroundColor = r19;
            r16[1] = r18;
            r8.style = r16;
            r10 = Reflect.apply(r15, r1, [r11, r8]);
          case 212:
            r8 = [];
            r8[0] = r10;
            r11 = r9.jsx;
            r16 = r13[0];
            r15 = r13[1];
            r9 = r15[18];
            r9 = Reflect.apply(r16, r1, [r9]);
            r10 = r9.SettingRow;
            r9 = {icon: null, title: null, summary: null, flag: null, onPress: null, colors: null};
            r15 = r15[19];
            r15 = Reflect.apply(r16, r1, [r15]);
            r15 = r15.IconSettingsOutline16;
            r9.icon = r15;
            r15 = r12[0];
            r4 = Reflect.apply(r15, r1, [r4]);
            r9.title = r4;
            r4 = "scheduledSummary";
            if (!(r7 === r4)) { block = 306; continue; }
            r4 = "on";
            if (r14 === r4) { block = 317; continue; }
          case 306:
            r4 = r12[14];
            r4 = Reflect.apply(r4, r1, [r14]);
            block = 326; continue;
          case 317:
            r14 = "settings.permissions.scheduledOn";
            r4 = Reflect.apply(r15, r1, [r14]);
          case 326:
            r9.summary = r4;
            r4 = r12[11];
            r14 = globalThis;
            r14 = H.globalValue("HermesInternal");
            r16 = r14.concat;
            r14 = "ios:";
            r16 = Reflect.apply(r16, r14, [r7]);
            if (typeof r4 === "function") { block = 376; continue; }
            r22 = "Trying to call a non-function";
            r4 = H.invalid(r22);
          case 376:
            r3 = r17 == r2;
            r4 = void 0;
            if (r3) { block = 396; continue; }
            r14 = r17.needsAttention;
            r4 = Reflect.apply(r14, r17, [r16]);
          case 396:
            r14 = void 0;
            if (!r4) { block = 410; continue; }
            r4 = "settings.permissions.fixFlag";
            r14 = Reflect.apply(r15, r1, [r4]);
          case 410:
            r4 = {children: null};
            r9.flag = r14;
            r13 = r13[18];
            r9.onPress = r13;
            r12 = r12[1];
            r9.colors = r12;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r8[1] = r9;
            r4.children = r8;
            r4 = Reflect.apply(r6, r1, [r5, r4, r7]);
            return r4;
          case 459:
            return r2;
        }
      }
    }, env);
  }

  // F26097
  function make26097(env) {
    return H.capture(function fn26097(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r11 = env;
      r4 = env.p;
      r12 = H.scope(r4);
      r3 = arg1;
      r12[0] = r3;
      r8 = r4[9];
      r6 = r8.jsxs;
      r5 = r4[3];
      r5 = r5.default;
      r5 = r5.Fragment;
      r0 = 0;
      r7 = arg2;
      r1 = r7 > r0;
      r2 = null;
      r9 = null;
      if (r1) {
        r13 = r8.jsx;
        r7 = r4[4];
        r10 = r7.View;
        r7 = {style: null};
        r14 = r4[23];
        r15 = r14.separator;
        r14 = [];
        r14[0] = r15;
        r15 = {backgroundColor: null};
        r16 = r11[1];
        r16 = r16.border;
        r15.backgroundColor = r16;
        r14[1] = r15;
        r7.style = r14;
        r1 = void 0;
        r9 = Reflect.apply(r13, r1, [r10, r7]);
      }
      r7 = [];
      r7[0] = r9;
      r10 = r8.jsx;
      r13 = r4[0];
      r4 = r4[1];
      r8 = r4[18];
      r1 = void 0;
      r8 = Reflect.apply(r13, r1, [r8]);
      r9 = r8.SettingRow;
      r8 = {icon: null, title: null, summary: null, flag: null, onPress: null, colors: null};
      r4 = r4[19];
      r4 = Reflect.apply(r13, r1, [r4]);
      r4 = r4.IconSettingsOutline16;
      r8.icon = r4;
      r4 = r11[12];
      r4 = Reflect.apply(r4, r1, [r3]);
      r8.title = r4;
      r4 = r11[13];
      r4 = Reflect.apply(r4, r1, [r3]);
      r8.summary = r4;
      r4 = r11[11];
      r15 = r3.id;
      r13 = globalThis;
      r13 = H.globalValue("HermesInternal");
      r14 = r13.concat;
      r13 = "channel:";
      r15 = Reflect.apply(r14, r13, [r15]);
      if (!(typeof r4 === "function")) {
        r19 = "Trying to call a non-function";
        r4 = H.invalid(r19);
      }
      r14 = r11[10];
      r2 = r14 == r2;
      r4 = void 0;
      if (!(r2)) {
        r13 = r14.needsAttention;
        r4 = Reflect.apply(r13, r14, [r15]);
      }
      r13 = void 0;
      if (r4) {
        r14 = r11[0];
        r4 = "settings.permissions.fixFlag";
        r13 = Reflect.apply(r14, r1, [r4]);
      }
      r4 = {children: null};
      r8.flag = r13;
      r12 = make33572(r12);
      r8.onPress = r12;
      r11 = r11[1];
      r8.colors = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F33562
  function make33562(env) {
    return H.capture(function fn33562() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37280(scope));
    }, env);
  }

  // F33563
  function make33563(env) {
    return H.capture(function fn33563() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F33564
  function make33564(env) {
    return H.capture(function fn33564() {
      const value = env[3];
      return value(null);
    }, env);
  }

  // F33565
  function make33565(env) {
    return H.capture(function fn33565() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37281(scope));
    }, env);
  }

  // F33566 · t5
  function make33566(env) {
    return H.capture(function t5() {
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

  // F33567
  function make33567(env) {
    return H.capture(function fn33567() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make37282(scope));
    }, env);
  }

  // F33568 · t6
  function make33568(env) {
    return H.capture(function t6() {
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

  // F33569
  function make33569(env) {
    return H.capture(function fn33569(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = "active";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33570
  function make33570(env) {
    return H.capture(function fn33570() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F33571
  function make33571(env) {
    return H.capture(function fn33571() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[4];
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

  // F33572 · onPress
  function make33572(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_openPermissionSettings = value4.openPermissionSettings;
      const value5 = env[0];
      const get_id = value5.id;
      get_openPermissionSettings("channel", get_id);
      return void 0;
    }, env);
  }

  // F37280 · ?anon_0_
  function make37280(env) {
    return H.capture(function fn37280() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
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
              if (r0 === r4) { block = 872; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 835; continue; }
              handler = 824;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 579; continue; }
              r5 = 1;
              if (r5 === r7) { block = 254; continue; }
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r7 = r1[2];
              r7[3] = r0;
              r7 = r7[3];
              r8 = null;
              r11 = r7 == r8;
              r9 = void 0;
              r10 = void 0;
              if (r11) { block = 114; continue; }
              r10 = r7.supported;
            case 114:
              handler = 824;
              r7 = true;
              r10 = r10 === r7;
              if (!r10) { block = 152; continue; }
              r7 = r1[2];
              r7 = r7[3];
              r11 = r7 == r8;
              r8 = void 0;
              if (r11) { block = 146; continue; }
              r8 = r7.allowed;
            case 146:
              handler = 824;
              r7 = false;
              r10 = r8 === r7;
            case 152:
              handler = 824;
              r7 = r1[2];
              r8 = r1[3];
              r7[2] = r10;
              r10 = r8[0];
              if (r10) { block = 190; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 190:
              handler = 824;
              r8 = r8.p;
              r8 = r8[7];
              r7 = r7[2];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 226:
              handler = 824;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 245:
              handler = 824;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 254:
              handler = 824;
              if (r3 === r5) { block = 570; continue; }
              if (r3 === r4) { block = 551; continue; }
              r1[0] = r0;
              r7 = r0;
              r10 = H.begin(r7);
              r1[0] = r7;
              r8 = void 0;
              r1[1] = r8;
              r9 = r10;
              step = H.next(r9); if (step) { r7 = step.value; } else { r9 = r7 = void 0; };
              r12 = r9;
              r9 = r12 === r8;
              if (r9) { block = 309; continue; }
              r1[1] = r7;
            case 309:
              handler = 824;
              r10 = r1[2];
              r7 = r1[1];
              r10[0] = r7;
              r1[1] = r8;
              r7 = r12;
              if (r9) { block = 365; continue; }
              r11 = r1[0];
              r10 = r12;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10 === r8;
              r9 = r11;
              r7 = r10;
              if (r11) { block = 365; continue; }
              r1[1] = r12;
              r9 = r11;
              r7 = r10;
            case 365:
              handler = 824;
              r11 = r1[2];
              r10 = r1[1];
              r11[1] = r10;
              if (r9) { block = 383; continue; }
              H.close(r7, false);
            case 383:
              handler = 824;
              r9 = r1[3];
              r7 = r9[0];
              if (r7) { block = 413; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 413:
              handler = 824;
              r7 = r1[2];
              r9 = r9.p;
              r10 = r9[6];
              r9 = r7[1];
              r9 = Reflect.apply(r10, r8, [r9]);
              r7 = r7[0];
              if (r7) { block = 513; continue; }
              r10 = r1[2];
              r7 = r1[3];
              r9 = false;
              r10[2] = r9;
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[13];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.getAndroidLiveUpdateStatus;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 513:
              handler = 824;
              r5 = r1[3];
              r5 = r5.p;
              r7 = r5[5];
              r5 = true;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 551:
              handler = 824;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 570:
              handler = 824;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 579:
              handler = 824;
              r5 = 1;
              if (r3 === r5) { block = 815; continue; }
              if (r3 === r4) { block = 796; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8[2] = r11;
              r8[3] = r11;
              r10 = r7.p.p;
              r8 = r10[0];
              r7 = r10[1];
              r7 = r7[13];
              r7 = Reflect.apply(r8, r11, [r7]);
              r7 = r7.canUseLiveActivity;
              r7 = Reflect.apply(r7, r11, []);
              if (r7) { block = 684; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 684:
              handler = 824;
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r12 = r10[0];
              r7 = r10[1];
              r7 = r7[13];
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = r7.isLiveActivitySupported;
              r12 = Reflect.apply(r7, r11, []);
              r7 = [];
              r7[0] = r12;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[13];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.getLiveActivityEnabled;
              r10 = Reflect.apply(r10, r11, []);
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 796:
              handler = 824;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 815:
              handler = 824;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 824:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 835:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 870; continue; }
              if (r3 === r4) { block = 858; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 858:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 870:
              handler = -1;
              throw r0;
            case 872:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37281 · ?anon_0_
  function make37281(env) {
    return H.capture(function fn37281() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 662; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 625; continue; }
              handler = 614;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r8 = 0;
              if (r8 === r7) { block = 490; continue; }
              r5 = 1;
              if (r5 === r7) { block = 295; continue; }
              if (r4 === r7) { block = 122; continue; }
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r7 = r1[0];
              r7[0] = r0;
              block = 352; continue;
            case 94:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 113:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 122:
              handler = 614;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              if (!(r7 > r8)) { block = 203; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r9 = r8[8];
              r11 = r8[0];
              r10 = {count: null};
              r7 = r7[1];
              r10.count = r7;
              r7 = "settings.permissions.staleCleaned";
              r8 = void 0;
              r7 = Reflect.apply(r11, r8, [r7, r10]);
              r7 = Reflect.apply(r9, r8, [r7]);
            case 203:
              handler = 614;
              r7 = r1[1];
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[14];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.getPermissionSnapshot;
              r8 = Reflect.apply(r7, r8, []);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 267:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 286:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 295:
              handler = 614;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 462; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r8 = r8[0];
              r9 = r8.channels;
              r8 = r9.some;
              r7 = r7.p.p;
              r7 = r7[22];
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 398; continue; }
            case 352:
              handler = 614;
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r9 = r8[2];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 398:
              handler = 614;
              r7 = r1[1];
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[14];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.cleanStaleNotificationChannels;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 462:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 481:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 490:
              handler = 614;
              r5 = 1;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 586; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[14];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.getPermissionSnapshot;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 586:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 605:
              handler = 614;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 614:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 625:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 660; continue; }
              if (r3 === r4) { block = 648; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 648:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 660:
              handler = -1;
              throw r0;
            case 662:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37282 · ?anon_0_
  function make37282(env) {
    return H.capture(function fn37282() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 491; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 454; continue; }
              handler = 443;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 337; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 443;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 443;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 443;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 309; continue; }
              r8 = r1[0];
              r7 = r8.p;
              if (r0) { block = 272; continue; }
              r8 = r8.p.p;
              r9 = r8[4];
              r12 = r9.Alert;
              r11 = r12.alert;
              r15 = r7[0];
              r9 = "settings.notification.denied";
              r10 = void 0;
              r9 = Reflect.apply(r15, r10, [r9]);
              r13 = {text: null, onPress: null};
              r14 = "settings.notification.openSettings";
              r14 = Reflect.apply(r15, r10, [r14]);
              r13.text = r14;
              r8 = r8[21];
              r13.onPress = r8;
              r8 = [];
              r8[0] = r13;
              r13 = {text: null, style: "cancel"};
              r14 = "common.cancel";
              r14 = Reflect.apply(r15, r10, [r14]);
              r13.text = r14;
              r8[1] = r13;
              r8 = Reflect.apply(r11, r12, [r9, r10, r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 272:
              handler = 443;
              r8 = r7[9];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 309:
              handler = 443;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 328:
              handler = 443;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 337:
              handler = 443;
              r5 = 1;
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 415; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[15];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.requestNotificationPermission;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 415:
              handler = 443;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 434:
              handler = 443;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 443:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 454:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 489; continue; }
              if (r3 === r4) { block = 477; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 477:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 489:
              handler = -1;
              throw r0;
            case 491:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2214(void 0);
};
