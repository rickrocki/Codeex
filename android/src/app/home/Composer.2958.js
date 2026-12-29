// Metro 2958 · Composer
module.exports = function(H) {
  // F2959
  function make2959(env) {
    return H.capture(function module2958(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make19004(void 0);
      scope[14] = make19005(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make19006(scope);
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
      const value24 = dependencies[10];
      const imported16 = metroRequire(value24);
      scope[10] = imported16;
      const value25 = {};
      scope[11] = value25;
      const value26 = {"video/mp4": "mp4", "video/quicktime": "mov", "video/x-m4v": "m4v", "video/webm": "webm", "video/x-msvideo": "avi", "video/3gpp": "3gp"};
      scope[13] = value26;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value27 = {wrap: null, banners: null, errorRow: null, errorText: null, errorRetry: null, noticeRow: null, noticeText: null};
      const value28 = {width: "100%"};
      value27.wrap = value28;
      const value29 = {width: "100%", alignSelf: "center", maxWidth: null, paddingHorizontal: 12, paddingTop: 6, gap: 6};
      const value30 = dependencies[23];
      const imported17 = metroRequire(value30);
      const get_ds = imported17.ds;
      const get_composerMaxWidth = get_ds.composerMaxWidth;
      const value31 = get_composerMaxWidth + 24;
      value29.maxWidth = value31;
      value27.banners = value29;
      const value32 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 8};
      value27.errorRow = value32;
      const value33 = {flex: 1, fontSize: 12, lineHeight: 18};
      value27.errorText = value33;
      const value34 = {fontSize: 12, lineHeight: 18, fontWeight: "600"};
      value27.errorRetry = value34;
      const value35 = {borderWidth: 1, borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 8};
      value27.noticeRow = value35;
      const value36 = {fontSize: 12, lineHeight: 18};
      value27.noticeText = value36;
      const value37 = Reflect.apply(get_create, get_StyleSheet, [value27]);
      scope[15] = value37;
      return void 0;
    }, env);
  }

  // F19004 · extensionFromMime
  function make19004(env) {
    return H.capture(function extensionFromMime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r3 = r5.indexOf;
      r2 = "/";
      r3 = Reflect.apply(r3, r5, [r2]);
      r0 = 0;
      r1 = r3 >= r0;
      r2 = "jpg";
      if (r1) {
        r4 = r5.slice;
        r0 = 1;
        r3 = r3 + r0;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F19005 · ensureVideoExtension
  function make19005(env) {
    return H.capture(function ensureVideoExtension(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r4 = new RegExp("\\.[a-z0-9]+$", "i");
      r3 = r4.test;
      r3 = Reflect.apply(r3, r4, [r2]);
      if (!(r3)) {
        r3 = env;
        r7 = arg2;
        r4 = r3[13];
        r3 = r7.toLowerCase;
        r3 = Reflect.apply(r3, r7, []);
        r6 = r4[r3];
        r1 = null;
        if (!(!(r6 == r1))) {
          r4 = r7.indexOf;
          r3 = "/";
          r4 = Reflect.apply(r4, r7, [r3]);
          r0 = 0;
          r1 = r4 >= r0;
          r3 = "jpg";
          if (r1) {
            r5 = r7.slice;
            r0 = 1;
            r4 = r4 + r0;
            r3 = Reflect.apply(r5, r7, [r4]);
          }
          r6 = r3;
        }
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = ".";
        r3 = "";
        r3 = Reflect.apply(r5, r3, [r2, r4, r6]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F19006 · Composer
  function make19006(env) {
    return H.capture(function Composer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = H.scope(env);
            r5 = arg1;
            r23 = r5.chatId;
            r22[0] = r23;
            r27 = r5.sending;
            r22[1] = r27;
            r44 = r5.errorCode;
            r35 = r5.contextTrimmed;
            r1 = void 0;
            if (!(r35 === r1)) { block = 46; continue; }
            r35 = false;
          case 46:
            r6 = r5.onSend;
            r22[2] = r6;
            r26 = r5.onStop;
            r22[3] = r26;
            r46 = r5.onRetry;
            r48 = r5.onOpenSettings;
            r6 = r5.onHeightChange;
            r22[4] = r6;
            r13 = r5.onCardTop;
            r12 = r5.onBelowCardHeight;
            r14 = r5.statsKeyboardStyle;
            r18 = r5.modelLabel;
            r17 = r5.modelOpen;
            if (!(r17 === r1)) { block = 126; continue; }
            r17 = false;
          case 126:
            r15 = env;
            r16 = r5.onOpenModel;
            r22[5] = r1;
            r22[6] = r1;
            r22[7] = r1;
            r22[8] = r1;
            r22[9] = r1;
            r22[10] = r1;
            r22[11] = r1;
            r22[12] = r1;
            r22[13] = r1;
            r22[14] = r1;
            r22[15] = r1;
            r22[16] = r1;
            r22[17] = r1;
            r22[18] = r1;
            r22[19] = r1;
            r22[20] = r1;
            r22[21] = r1;
            r21 = r15[0];
            r20 = r15[1];
            r5 = r20[11];
            r5 = Reflect.apply(r21, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r42 = r5.colors;
            r5 = r20[12];
            r5 = Reflect.apply(r21, r1, [r5]);
            r5 = r5.useT;
            r31 = Reflect.apply(r5, r1, []);
            r22[5] = r31;
            r5 = r20[13];
            r5 = Reflect.apply(r21, r1, [r5]);
            r5 = r5.useResolvedChatTarget;
            r6 = Reflect.apply(r5, r1, [r23]);
            r5 = r15[3];
            r7 = r5.useState;
            r9 = "";
            r10 = Reflect.apply(r7, r1, [r9]);
            r8 = r10;
            r7 = H.begin(r8);
            r10 = r8;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r11 = r7;
            r3 = r11 === r1;
            r29 = void 0;
            if (r3) { block = 322; continue; }
            r29 = r10;
          case 322:
            r22[6] = r29;
            r28 = void 0;
            if (r3) { block = 356; continue; }
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r10 = r7;
            r2 = r10 === r1;
            r28 = void 0;
            r3 = r2;
            if (r2) { block = 356; continue; }
            r28 = r8;
            r3 = r2;
          case 356:
            r22[7] = r28;
            if (r3) { block = 366; continue; }
            H.close(r7, false);
          case 366:
            r8 = r5.useState;
            r7 = make29892(r22);
            r8 = Reflect.apply(r8, r1, [r7]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r8 = r7;
            r3 = r8 === r1;
            r8 = void 0;
            if (r3) { block = 409; continue; }
            r8 = r10;
          case 409:
            r10 = void 0;
            if (r3) { block = 439; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r19 = r7;
            r2 = r19 === r1;
            r10 = void 0;
            r3 = r2;
            if (r2) { block = 439; continue; }
            r10 = r11;
            r3 = r2;
          case 439:
            r22[8] = r10;
            if (r3) { block = 449; continue; }
            H.close(r7, false);
          case 449:
            r7 = r5.useRef;
            r3 = false;
            r7 = Reflect.apply(r7, r1, [r3]);
            r22[9] = r7;
            r7 = r5.useState;
            r10 = Reflect.apply(r7, r1, [r3]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r19 = r7;
            r2 = r19 === r1;
            r24 = void 0;
            if (r2) { block = 503; continue; }
            r24 = r10;
          case 503:
            r10 = void 0;
            if (r2) { block = 533; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r19 = r7;
            r4 = r19 === r1;
            r10 = void 0;
            r2 = r4;
            if (r4) { block = 533; continue; }
            r10 = r11;
            r2 = r4;
          case 533:
            r22[10] = r10;
            if (r2) { block = 543; continue; }
            H.close(r7, false);
          case 543:
            r7 = r5.useState;
            r9 = Reflect.apply(r7, r1, [r9]);
            r10 = r9;
            r7 = H.begin(r10);
            r9 = r10;
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r11 = r7;
            r2 = r11 === r1;
            r39 = void 0;
            if (r2) { block = 581; continue; }
            r39 = r9;
          case 581:
            r9 = void 0;
            if (r2) { block = 611; continue; }
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r11 = r7;
            r4 = r11 === r1;
            r9 = void 0;
            r2 = r4;
            if (r4) { block = 611; continue; }
            r9 = r10;
            r2 = r4;
          case 611:
            r22[11] = r9;
            if (r2) { block = 621; continue; }
            H.close(r7, false);
          case 621:
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r3]);
            r22[12] = r7;
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r8]);
            r22[13] = r7;
            r7.current = r8;
            r7 = r29.trim;
            r7 = Reflect.apply(r7, r29, []);
            r7 = r7.length;
            r0 = 0;
            r2 = r7 > r0;
            if (r2) { block = 687; continue; }
            r7 = r8.length;
            r2 = r7 > r0;
          case 687:
            r22[14] = r2;
            r7 = r5.useRef;
            r2 = true;
            r7 = Reflect.apply(r7, r1, [r2]);
            r22[15] = r7;
            r10 = r5.useEffect;
            r9 = [];
            r7 = make29893(r22);
            r7 = Reflect.apply(r10, r1, [r7, r9]);
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r3]);
            r22[16] = r7;
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r29]);
            r22[17] = r7;
            r7.current = r29;
            r10 = r5.useEffect;
            r9 = [];
            r9[0] = r23;
            r7 = make29894(r22);
            r7 = Reflect.apply(r10, r1, [r7, r9]);
            r10 = r5.useEffect;
            r9 = [];
            r9[0] = r23;
            r9[1] = r29;
            r7 = make29895(r22);
            r7 = Reflect.apply(r10, r1, [r7, r9]);
            r9 = r5.useEffect;
            r7 = [];
            r7[0] = r23;
            r5 = make29896(r22);
            r5 = Reflect.apply(r9, r1, [r5, r7]);
            r5 = make29897(r22);
            r22[18] = r5;
            r5 = H.scope(r22);
            r5[0] = r1;
            r7 = r15[2];
            r10 = r7.default;
            r9 = make35589(r5);
            r9 = Reflect.apply(r10, r1, [r9]);
            r5[0] = r9;
            r5 = make35590(r5);
            r22[19] = r5;
            r5 = H.scope(r22);
            r5[0] = r1;
            r10 = r7.default;
            r9 = make35591(r5);
            r9 = Reflect.apply(r10, r1, [r9]);
            r5[0] = r9;
            r5 = make35592(r5);
            r22[20] = r5;
            r5 = H.scope(r22);
            r5[0] = r1;
            r9 = r7.default;
            r7 = make35593(r5);
            r7 = Reflect.apply(r9, r1, [r7]);
            r5[0] = r7;
            r5 = make35594(r5);
            r22[21] = r5;
            r7 = r8.map;
            r5 = make29899(r1);
            r25 = Reflect.apply(r7, r8, [r5]);
            r32 = null;
            if (!(r18 == r32)) { block = 1027; continue; }
            r5 = void 0;
            if (!r6) { block = 1024; continue; }
            r7 = r20[21];
            r7 = Reflect.apply(r21, r1, [r7]);
            r8 = r7.modelDisplayNameFor;
            r7 = r6.channel;
            r6 = r6.model;
            r5 = Reflect.apply(r8, r1, [r7, r6]);
          case 1024:
            r18 = r5;
          case 1027:
            r19 = r15[10];
            r7 = r19.jsxs;
            r33 = r15[4];
            r6 = r33.View;
            r5 = {style: null, onLayout: null, children: null};
            r40 = r15[15];
            r8 = r40.wrap;
            r5.style = r8;
            r8 = make29900(r22);
            r5.onLayout = r8;
            r8 = globalThis;
            r10 = H.globalValue("Boolean");
            r9 = r44;
            if (!r9) { block = 1100; continue; }
            r11 = "aborted";
            r9 = r44 !== r11;
          case 1100:
            r9 = Reflect.apply(r10, r1, [r9]);
            if (r9) { block = 1141; continue; }
            r9 = H.globalValue("Boolean");
            r9 = Reflect.apply(r9, r1, [r35]);
            if (r9) { block = 1141; continue; }
            r8 = H.globalValue("Boolean");
            r8 = Reflect.apply(r8, r1, [r39]);
            r9 = null;
            if (!r8) { block = 1915; continue; }
          case 1141:
            r11 = r19.jsxs;
            r10 = r33.View;
            r8 = {style: null, children: null};
            r30 = r40.banners;
            r8.style = r30;
            r34 = null;
            if (!r44) { block = 1710; continue; }
            r30 = "aborted";
            r34 = null;
            if (r44 === r30) { block = 1710; continue; }
            r37 = r19.jsxs;
            r36 = r33.View;
            r30 = {style: null, children: null};
            r41 = r40.errorRow;
            r38 = [];
            r38[0] = r41;
            r41 = {backgroundColor: null};
            r43 = r42.errorBg;
            r41.backgroundColor = r43;
            r38[1] = r41;
            r30.style = r38;
            r43 = r19.jsx;
            r47 = r15[7];
            r41 = r47.default;
            r38 = {style: null, numberOfLines: 2, children: null};
            r49 = r40.errorText;
            r45 = [];
            r45[0] = r49;
            r49 = {color: null};
            r50 = r42.danger;
            r49.color = r50;
            r45[1] = r49;
            r38.style = r45;
            r45 = r20[22];
            r45 = Reflect.apply(r21, r1, [r45]);
            r45 = r45.localFailureText;
            r45 = Reflect.apply(r45, r1, [r44, r31]);
            r38.children = r45;
            r41 = Reflect.apply(r43, r1, [r41, r38]);
            r38 = [];
            r38[0] = r41;
            r41 = "no-channel";
            r3 = r44 === r41;
            if (r3) { block = 1366; continue; }
            r41 = "no-model";
            r3 = r44 === r41;
          case 1366:
            if (r3) { block = 1569; continue; }
            r43 = r44.startsWith;
            r41 = "attachment-";
            r43 = Reflect.apply(r43, r44, [r41]);
            if (r43) { block = 1401; continue; }
            r41 = "context-too-large";
            r43 = r44 === r41;
          case 1401:
            r41 = null;
            if (r43) { block = 1564; continue; }
            r45 = r19.jsx;
            r43 = r15[6];
            r44 = r43.default;
            r43 = {onPress: null, disabled: null, hitSlop: 8, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r43.onPress = r46;
            r46 = r27;
            if (r27) { block = 1446; continue; }
            r46 = r24;
          case 1446:
            r43.disabled = r46;
            r49 = r27;
            if (r27) { block = 1459; continue; }
            r49 = r24;
          case 1459:
            r46 = {disabled: null};
            r46.disabled = r49;
            r43.accessibilityState = r46;
            r51 = "localAgentChat.composer.retry";
            r46 = Reflect.apply(r31, r1, [r51]);
            r43.accessibilityLabel = r46;
            r50 = r19.jsx;
            r49 = r47.default;
            r46 = {style: null, children: null};
            r53 = r40.errorRetry;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r54 = r42.accent;
            r53.color = r54;
            r52[1] = r53;
            r46.style = r52;
            r51 = Reflect.apply(r31, r1, [r51]);
            r46.children = r51;
            r46 = Reflect.apply(r50, r1, [r49, r46]);
            r43.children = r46;
            r41 = Reflect.apply(r45, r1, [r44, r43]);
          case 1564:
            block = 1696; continue;
          case 1569:
            r43 = null;
            if (!r48) { block = 1693; continue; }
            r46 = r19.jsx;
            r44 = r15[6];
            r45 = r44.default;
            r44 = {onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r44.onPress = r48;
            r50 = "localAgentChat.common.openSettings";
            r48 = Reflect.apply(r31, r1, [r50]);
            r44.accessibilityLabel = r48;
            r49 = r19.jsx;
            r48 = r47.default;
            r47 = {style: null, children: null};
            r52 = r40.errorRetry;
            r51 = [];
            r51[0] = r52;
            r52 = {color: null};
            r53 = r42.accent;
            r52.color = r53;
            r51[1] = r52;
            r47.style = r51;
            r50 = Reflect.apply(r31, r1, [r50]);
            r47.children = r50;
            r47 = Reflect.apply(r49, r1, [r48, r47]);
            r44.children = r47;
            r43 = Reflect.apply(r46, r1, [r45, r44]);
          case 1693:
            r41 = r43;
          case 1696:
            r38[1] = r41;
            r30.children = r38;
            r34 = Reflect.apply(r37, r1, [r36, r30]);
          case 1710:
            r30 = [];
            r30[0] = r34;
            r34 = null;
            if (!r35) { block = 1745; continue; }
            r37 = r19.jsx;
            r35 = r15[9];
            r36 = r35.default;
            r35 = {};
            r34 = Reflect.apply(r37, r1, [r36, r35]);
          case 1745:
            r30[1] = r34;
            r32 = null;
            if (!r39) { block = 1901; continue; }
            r35 = r19.jsx;
            r34 = r33.View;
            r33 = {style: null, children: null};
            r37 = r40.noticeRow;
            r36 = [];
            r36[0] = r37;
            r37 = {backgroundColor: null, borderColor: null};
            r38 = r42.surface;
            r37.backgroundColor = r38;
            r38 = r42.border;
            r37.borderColor = r38;
            r36[1] = r37;
            r33.style = r36;
            r38 = r19.jsx;
            r36 = r15[7];
            r37 = r36.default;
            r36 = {style: null, numberOfLines: 3, accessibilityLiveRegion: "polite", children: null};
            r41 = r40.noticeText;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r42.warn;
            r41.color = r42;
            r40[1] = r41;
            r36.style = r40;
            r36.children = r39;
            r36 = Reflect.apply(r38, r1, [r37, r36]);
            r33.children = r36;
            r32 = Reflect.apply(r35, r1, [r34, r33]);
          case 1901:
            r30[2] = r32;
            r8.children = r30;
            r9 = Reflect.apply(r11, r1, [r10, r8]);
          case 1915:
            r8 = [];
            r8[0] = r9;
            r11 = r19.jsx;
            r9 = r15[5];
            r10 = r9.default;
            r9 = {placeholder: null, input: null, onChangeInput: null, sending: null, onSend: null, onStop: null, sessionId: "", hasMessages: false, attachments: null, onRemoveAttachment: null, onPickImage: null, onPickFile: null, fanLauncher: true, inlineControls: null, modelLabel: null, modelOpen: null, onOpenModel: null, stats: null, statsKeyboardStyle: null, onCardTop: null, onBelowCardHeight: null};
            r30 = "localAgentChat.composer.inputPlaceholder";
            r30 = Reflect.apply(r31, r1, [r30]);
            r9.placeholder = r30;
            r9.input = r29;
            r9.onChangeInput = r28;
            if (r27) { block = 1974; continue; }
            r27 = r24;
          case 1974:
            r24 = make29898(r22);
            r9.sending = r27;
            r27 = make29901(r22);
            r9.onSend = r27;
            r9.onStop = r26;
            r9.attachments = r25;
            r9.onRemoveAttachment = r24;
            r24 = make29902(r22);
            r9.onPickImage = r24;
            r20 = r20[20];
            r20 = Reflect.apply(r21, r1, [r20]);
            r20 = r20.canPickLocalFiles;
            r21 = Reflect.apply(r20, r1, []);
            r20 = void 0;
            if (!r21) { block = 2042; continue; }
            r20 = make29903(r22);
          case 2042:
            r9.onPickFile = r20;
            r21 = r19.jsx;
            r19 = r15[8];
            r20 = r19.default;
            r19 = {chatId: null, onUnconfigured: null};
            r19.chatId = r23;
            r22 = make29904(r22);
            r19.onUnconfigured = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r9.inlineControls = r19;
            r9.modelLabel = r18;
            r9.modelOpen = r17;
            r9.onOpenModel = r16;
            r15 = r15[11];
            r9.stats = r15;
            r9.statsKeyboardStyle = r14;
            r9.onCardTop = r13;
            r9.onBelowCardHeight = r12;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r8[1] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F29892
  function make29892(env) {
    return H.capture(function fn29892() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_getChatAttachmentDrafts = value4.getChatAttachmentDrafts;
      const value5 = env[0];
      return get_getChatAttachmentDrafts(value5);
    }, env);
  }

  // F29893
  function make29893(env) {
    return H.capture(function fn29893() {
      const value = env[15];
      value.current = true;
      return make35582(env);
    }, env);
  }

  // F29894
  function make29894(env) {
    return H.capture(function fn29894() {
      const scope = H.scope(env);
      scope[0] = false;
      const value = env[16];
      value.current = false;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[14];
      const value5 = value2(value4);
      const get_loadChatDraft = value5.loadChatDraft;
      const value6 = env[0];
      const value7 = get_loadChatDraft(value6);
      const get_then = value7.then;
      const value8 = make35583(scope);
      Reflect.apply(get_then, value7, [value8]);
      return make35584(scope);
    }, env);
  }

  // F29895
  function make29895(env) {
    return H.capture(function fn29895() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[16];
      r2 = r2.current;
      r1 = void 0;
      if (!(r2)) {
        return r1;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r0 = 400;
      r3 = make35585(r3);
      r3 = Reflect.apply(r4, r1, [r3, r0]);
      r2[0] = r3;
      r2 = make35586(r2);
      return r2;
    }, env);
  }

  // F29896
  function make29896(env) {
    return H.capture(function fn29896() {
      return make35587(env);
    }, env);
  }

  // F29897 · addDrafts
  function make29897(env) {
    return H.capture(function addDrafts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r16 = void 0;
              r15 = void 0;
              r7 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r2 = r1[13];
              r4 = r2.current;
              r3 = 0;
              r16 = 0;
              r15 = 0;
              r5 = r4;
              r6 = H.begin(r5);
              r2 = env.p;
              r10 = "video";
            case 47:
              handler = -1;
              r8 = r5;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r0) { block = 160; continue; }
              handler = 153;
              r7 = r8;
              r8 = r8.kind;
              if (r8 === r10) { block = 113; continue; }
              r9 = r16;
              r17 = r2[0];
              r8 = r2[1];
              r8 = r8[15];
              r8 = Reflect.apply(r17, r0, [r8]);
              r17 = r8.draftByteSize;
              r8 = r7;
              r8 = Reflect.apply(r17, r0, [r8]);
              r16 = r9 + r8;
              block = 151; continue;
            case 113:
              handler = 153;
              r9 = r15;
              r17 = r2[0];
              r8 = r2[1];
              r8 = r8[15];
              r8 = Reflect.apply(r17, r0, [r8]);
              r17 = r8.draftByteSize;
              r8 = r7;
              r8 = Reflect.apply(r17, r0, [r8]);
              r15 = r9 + r8;
            case 151:
              handler = 153;
              block = 47; continue;
            case 153:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 160:
              handler = -1;
              r6 = arg1;
              r5 = [];
              r24 = r5;
              r23 = r4;
              r22 = 0;
              r4 = H.append(r24, r23, r22);
              r4 = [];
              r9 = r6;
              r7 = H.begin(r9);
              r8 = "localAgentChat.composer.fileTooLarge";
              r6 = "localAgentChat.composer.totalTooLarge";
            case 197:
              handler = -1;
              r17 = r9;
              step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
              r18 = r7;
              if (r18 === r0) { block = 642; continue; }
              handler = 635;
              r14 = r17;
              r19 = r2[0];
              r18 = r2[1];
              r18 = r18[15];
              r18 = Reflect.apply(r19, r0, [r18]);
              r18 = r18.draftByteSize;
              r13 = Reflect.apply(r18, r0, [r17]);
              r19 = r2[0];
              r18 = r2[1];
              r18 = r18[16];
              r18 = Reflect.apply(r19, r0, [r18]);
              r19 = r18.attachmentLimitsForKind;
              r18 = r17.kind;
              r12 = Reflect.apply(r19, r0, [r18]);
              r17 = r17.kind;
              if (r17 === r10) { block = 292; continue; }
              r17 = r16;
              block = 295; continue;
            case 292:
              handler = 635;
              r17 = r15;
            case 295:
              handler = 635;
              r11 = r17;
              r18 = r13;
              r17 = r12;
              r17 = r17.maxFileBytes;
              if (r18 > r17) { block = 512; continue; }
              r18 = r11;
              r17 = r13;
              r18 = r18 + r17;
              r17 = r12;
              r17 = r17.maxTotalBytes;
              if (r18 > r17) { block = 389; continue; }
              r18 = r5.push;
              r17 = r14;
              r18 = Reflect.apply(r18, r5, [r17]);
              r17 = r17.kind;
              if (r17 === r10) { block = 374; continue; }
              r18 = r16;
              r17 = r13;
              r16 = r18 + r17;
              block = 384; continue;
            case 374:
              handler = 635;
              r18 = r15;
              r17 = r13;
              r15 = r18 + r17;
            case 384:
              handler = 635;
              block = 197; continue;
            case 389:
              handler = 635;
              r18 = r4.push;
              r19 = r1[5];
              r17 = {name: null, size: null, limit: null};
              r20 = r14;
              r20 = r20.name;
              r17.name = r20;
              r21 = r2[0];
              r20 = r2[1];
              r20 = r20[16];
              r20 = Reflect.apply(r21, r0, [r20]);
              r21 = r20.formatAttachmentSize;
              r20 = r13;
              r20 = Reflect.apply(r21, r0, [r20]);
              r17.size = r20;
              r21 = r2[0];
              r20 = r2[1];
              r20 = r20[16];
              r20 = Reflect.apply(r21, r0, [r20]);
              r21 = r20.formatAttachmentSize;
              r20 = r12;
              r20 = r20.maxTotalBytes;
              r20 = Reflect.apply(r21, r0, [r20]);
              r17.limit = r20;
              r17 = Reflect.apply(r19, r0, [r6, r17]);
              r17 = Reflect.apply(r18, r4, [r17]);
              block = 197; continue;
            case 512:
              handler = 635;
              r18 = r4.push;
              r19 = r1[5];
              r17 = {name: null, size: null, limit: null};
              r20 = r14;
              r20 = r20.name;
              r17.name = r20;
              r21 = r2[0];
              r20 = r2[1];
              r20 = r20[16];
              r20 = Reflect.apply(r21, r0, [r20]);
              r21 = r20.formatAttachmentSize;
              r20 = r13;
              r20 = Reflect.apply(r21, r0, [r20]);
              r17.size = r20;
              r21 = r2[0];
              r20 = r2[1];
              r20 = r20[16];
              r20 = Reflect.apply(r21, r0, [r20]);
              r21 = r20.formatAttachmentSize;
              r20 = r12;
              r20 = r20.maxFileBytes;
              r20 = Reflect.apply(r21, r0, [r20]);
              r17.limit = r20;
              r17 = Reflect.apply(r19, r0, [r8, r17]);
              r17 = Reflect.apply(r18, r4, [r17]);
              block = 197; continue;
            case 635:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 642:
              handler = -1;
              r6 = r1[13];
              r6.current = r5;
              r6 = r2[0];
              r2 = r2[1];
              r2 = r2[14];
              r2 = Reflect.apply(r6, r0, [r2]);
              r6 = r2.saveChatAttachmentDrafts;
              r2 = r1[0];
              r2 = Reflect.apply(r6, r0, [r2, r5]);
              r2 = r1[8];
              r2 = Reflect.apply(r2, r0, [r5]);
              r2 = r4.length;
              if (!(r2 > r3)) { block = 726; continue; }
              r2 = r1[11];
              r3 = r4.join;
              r1 = "";
              r1 = Reflect.apply(r3, r4, [r1]);
              r1 = Reflect.apply(r2, r0, [r1]);
            case 726:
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

  // F29898 · removeDraft
  function make29898(env) {
    return H.capture(function removeDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = H.scope(null);
      r2 = arg1;
      r3[0] = r2;
      r2 = r1[12];
      r2 = r2.current;
      if (!(r2)) {
        r2 = r1[13];
        r5 = r2.current;
        r4 = r5.filter;
        r3 = make35588(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        r2.current = r3;
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[14];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.saveChatAttachmentDrafts;
        r2 = r1[0];
        r2 = Reflect.apply(r4, r0, [r2, r3]);
        r2 = r1[8];
        r2 = Reflect.apply(r2, r0, [r3]);
        r2 = r1[11];
        r1 = "";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29899
  function make29899(env) {
    return H.capture(function fn29899(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = {mediaType: null, name: null, size: null, data: null, uri: null};
            r1 = r2.mime;
            r0.mediaType = r1;
            r1 = r2.name;
            r0.name = r1;
            r1 = r2.size;
            r0.size = r1;
            r5 = r2.kind;
            r4 = "image";
            r3 = void 0;
            if (!(r5 === r4)) { block = 62; continue; }
            r3 = r2.base64;
          case 62:
            r0.data = r3;
            r4 = r2.kind;
            r3 = "file";
            if (r4 === r3) { block = 94; continue; }
            r4 = r2.kind;
            r3 = "video";
            r1 = void 0;
            if (!(r4 === r3)) { block = 99; continue; }
          case 94:
            r1 = r2.path;
          case 99:
            r0.uri = r1;
            return r0;
        }
      }
    }, env);
  }

  // F29900 · onLayout
  function make29900(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[4];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r3 = r3.nativeEvent;
        r3 = r3.layout;
        r3 = r3.height;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F29901 · onSend
  function make29901(env) {
    return H.capture(function onSend() {
      const value = env[21];
      value();
      return void 0;
    }, env);
  }

  // F29902 · onPickImage
  function make29902(env) {
    return H.capture(function onPickImage() {
      const value = env[19];
      value();
      return void 0;
    }, env);
  }

  // F29903
  function make29903(env) {
    return H.capture(function fn29903(arg1) {
      const value = env[20];
      value(arg1);
      return void 0;
    }, env);
  }

  // F29904 · onUnconfigured
  function make29904(env) {
    return H.capture(function onUnconfigured() {
      const value = env[11];
      const value2 = env[5];
      const value3 = value2("localAgentChat.composer.webSearchUnconfigured");
      return value(value3);
    }, env);
  }

  // F35582
  function make35582(env) {
    return H.capture(function fn35582() {
      const value = env[15];
      value.current = false;
      return void 0;
    }, env);
  }

  // F35583
  function make35583(env) {
    return H.capture(function fn35583(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r2 = env.p;
        r4 = r2[16];
        r0 = true;
        r4.current = r0;
        if (r3) {
          r2 = r2[7];
          r0 = void 0;
          r1 = make37961(r1);
          r1 = Reflect.apply(r2, r0, [r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35584
  function make35584(env) {
    return H.capture(function fn35584() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35585
  function make35585(env) {
    return H.capture(function fn35585() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_saveChatDraft = value4.saveChatDraft;
      const value5 = env[0];
      const value6 = env[6];
      get_saveChatDraft(value5, value6);
      return void 0;
    }, env);
  }

  // F35586
  function make35586(env) {
    return H.capture(function fn35586() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F35587
  function make35587(env) {
    return H.capture(function fn35587() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[16];
      r2 = r2.current;
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[14];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r4 = r2.saveChatDraft;
        r3 = r1[0];
        r2 = r1[17];
        r2 = r2.current;
        r2 = Reflect.apply(r4, r0, [r3, r2]);
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[14];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.saveChatAttachmentDrafts;
      r2 = r1[0];
      r1 = r1[13];
      r1 = r1.current;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F35588
  function make35588(env) {
    return H.capture(function fn35588(arg1, arg2) {
      const value = env[0];
      return arg2 !== value;
    }, env);
  }

  // F35589
  function make35589(env) {
    return H.capture(function fn35589() {
      const scope = H.scope(env);
      scope[14] = 0;
      scope[15] = 0;
      scope[13] = 0;
      return H.generator(make37962(scope));
    }, env);
  }

  // F35590 · pickImage
  function make35590(env) {
    return H.capture(function pickImage() {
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

  // F35591
  function make35591(env) {
    return H.capture(function fn35591(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37963(scope));
    }, env);
  }

  // F35592 · pickFile
  function make35592(env) {
    return H.capture(function pickFile(arg1) {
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

  // F35593
  function make35593(env) {
    return H.capture(function fn35593() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37964(scope));
    }, env);
  }

  // F35594 · submit
  function make35594(env) {
    return H.capture(function submit() {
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

  // F37961
  function make37961(env) {
    return H.capture(function fn37961(arg1) {
      var r0, r1;
      r0 = arg1;
      if (!(r0)) {
        r1 = env;
        r0 = r1[0];
      }
      return r0;
    }, env);
  }

  // F37962 · ?anon_0_
  function make37962(env) {
    return H.capture(function fn37962() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1868; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r25 = r2;
              r7 = 3;
              r5 = 1;
              r24 = 4;
              r23 = 5;
              r22 = 0;
              r21 = true;
              r20 = "";
              r19 = void 0;
              r18 = env.p;
              r17 = r18.p.p;
              r16 = r18.p;
              r15 = false;
              r14 = "localAgentMessage.pickerFailed";
              r13 = globalThis;
              r12 = null;
              r11 = "video/mp4";
              r10 = ".";
              r9 = "image-";
              r8 = "image/jpeg";
              if (r25 === r7) { block = 1834; continue; }
            case 99:
              handler = 1760;
              r2 = r4;
              r1[15] = r4;
              r25 = r1[14];
              if (r22 === r25) { block = 1505; continue; }
              if (r5 === r25) { block = 1474; continue; }
              if (r4 === r25) { block = 1383; continue; }
              if (r7 === r25) { block = 179; continue; }
              if (r24 === r25) { block = 159; continue; }
              r25 = r1[12];
              r6 = r25;
              r1[13] = r4;
              r26 = r1[3];
              H.close(r26, true);
              throw r25;
            case 159:
              handler = 1760;
              r25 = r1[12];
              r6 = r25;
              r1[13] = r4;
              r26 = r1[1];
              H.close(r26, true);
              throw r25;
            case 179:
              handler = 1760;
              if (r3 === r5) { block = 1374; continue; }
              if (r3 === r4) { block = 1333; continue; }
              r26 = r1[10];
              r25 = r1[11];
              r26[0] = r0;
              r25 = r25.p;
              r25 = r25[15];
              r25 = r25.current;
              if (!r25) { block = 1292; continue; }
              r25 = r1[10];
              r26 = r25[0];
              if (!r26) { block = 1292; continue; }
              r25 = r25[0];
              r25 = r25.didCancel;
              if (r25) { block = 1292; continue; }
              r25 = r1[10];
              r25 = r25[0];
              r25 = r25.errorCode;
              if (r25) { block = 1225; continue; }
              r25 = r1[10];
              r25 = r25[0];
              r25 = r25.assets;
              r1[0] = r25;
              if (!(r25 == r12)) { block = 304; continue; }
              r25 = [];
              r1[0] = r25;
            case 304:
              handler = 1760;
              r25 = r1[10];
              r26 = r1[11];
              r27 = r1[0];
              r25[1] = r27;
              r26 = r26.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[19];
              r26 = Reflect.apply(r27, r19, [r26]);
              r28 = r26.splitPickedMedia;
              r27 = r25[1];
              r29 = H.globalValue("Date");
              r26 = r29.now;
              r26 = Reflect.apply(r26, r29, []);
              r26 = Reflect.apply(r28, r19, [r27, r26]);
              r27 = r26.images;
              r25[2] = r27;
              r26 = r26.videos;
              r25[3] = r26;
              r26 = [];
              r25[4] = r26;
              r25 = r25[2];
              r1[2] = r25;
              r26 = r25;
              r25 = H.begin(r26);
              r1[2] = r26;
              r1[1] = r25;
            case 422:
              handler = 1760;
              r26 = r1[2];
              r25 = r1[1];
              step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
              r1[1] = r25;
              if (r25 === r19) { block = 756; continue; }
              r25 = r1[10];
              r1[13] = r7;
              r25[5] = r26;
              r25 = r25[5];
              r25 = r25.base64;
              r1[5] = r25;
              if (!(r25 == r12)) { block = 479; continue; }
              r1[5] = r20;
            case 479:
              handler = 1760;
              r25 = r1[10];
              r26 = r1[5];
              r25[6] = r26;
              r26 = r25[6];
              if (r26) { block = 504; continue; }
              r1[13] = r4;
              block = 422; continue;
            case 504:
              handler = 1760;
              r25 = r25[5];
              r25 = r25.type;
              r1[6] = r25;
              if (!(r25 == r12)) { block = 525; continue; }
              r1[6] = r8;
            case 525:
              handler = 1760;
              r25 = r1[10];
              r26 = r1[6];
              r25[7] = r26;
              r27 = r25[4];
              r26 = r27.push;
              r25 = r25[5];
              r25 = r25.fileName;
              r1[7] = r25;
              if (!(r25 == r12)) { block = 626; continue; }
              r25 = r1[10];
              r28 = r1[11];
              r30 = H.globalValue("Date");
              r29 = r30.now;
              r29 = Reflect.apply(r29, r30, []);
              r28 = r28.p.p;
              r28 = r28[12];
              r25 = r25[7];
              r28 = Reflect.apply(r28, r19, [r25]);
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r9, [r29, r10, r28]);
              r1[7] = r25;
            case 626:
              handler = 1760;
              r25 = {kind: "image", name: null, mime: null, size: null, base64: null};
              r28 = r1[10];
              r29 = r1[7];
              r25.name = r29;
              r29 = r28[7];
              r25.mime = r29;
              r28 = r28[5];
              r28 = r28.fileSize;
              r1[8] = r28;
              if (!(r28 == r12)) { block = 722; continue; }
              r28 = r1[10];
              r29 = r1[11];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[15];
              r29 = Reflect.apply(r30, r19, [r29]);
              r29 = r29.base64ByteLength;
              r28 = r28[6];
              r28 = Reflect.apply(r29, r19, [r28]);
              r1[8] = r28;
            case 722:
              handler = 1760;
              r28 = r1[10];
              r29 = r1[8];
              r25.size = r29;
              r28 = r28[6];
              r25.base64 = r28;
              r25 = Reflect.apply(r26, r27, [r25]);
              r1[13] = r4;
              block = 422; continue;
            case 756:
              handler = 1760;
              r25 = r1[10];
              r28 = H.globalValue("Map");
              r29 = r25[1];
              r27 = r29.map;
              r26 = make38784(r19);
              r34 = Reflect.apply(r27, r29, [r26]);
              r27 = void 0;
              r35 = r27;
              r26 = Reflect.construct(r28, [r34]);
              r26 = H.isObject(r26) ? r26 : r27;
              r25[8] = r26;
              r25 = r25[3];
              r1[4] = r25;
              r26 = r25;
              r25 = H.begin(r26);
              r1[4] = r26;
              r1[3] = r25;
            case 826:
              handler = 1760;
              r26 = r1[4];
              r25 = r1[3];
              step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
              r1[3] = r25;
              if (r25 === r19) { block = 1174; continue; }
              r25 = r1[10];
              r1[13] = r24;
              r25[9] = r26;
              r28 = r25[8];
              r27 = r28.get;
              r26 = r25[9];
              r26 = r26.uri;
              r26 = Reflect.apply(r27, r28, [r26]);
              r25[10] = r26;
              r25 = r25[10];
              r27 = r25 == r12;
              r26 = void 0;
              if (r27) { block = 906; continue; }
              r26 = r25.type;
            case 906:
              handler = 1760;
              if (r26) { block = 912; continue; }
              r26 = r11;
            case 912:
              handler = 1760;
              r25 = r1[10];
              r25[11] = r26;
              r26 = r25[10];
              r27 = r26 == r12;
              r25 = void 0;
              if (r27) { block = 939; continue; }
              r25 = r26.base64;
            case 939:
              handler = 1760;
              r28 = r1[10];
              r29 = r1[11];
              r28[12] = r25;
              r27 = r28[4];
              r26 = r27.push;
              r25 = {kind: "video", name: null, mime: null, size: null};
              r29 = r29.p.p;
              r31 = r29[14];
              r29 = r28[9];
              r30 = r29.name;
              r29 = r28[11];
              r29 = Reflect.apply(r31, r19, [r30, r29]);
              r25.name = r29;
              r29 = r28[11];
              r25.mime = r29;
              r29 = r28[10];
              r30 = r29 == r12;
              r28 = void 0;
              if (r30) { block = 1028; continue; }
              r28 = r29.fileSize;
            case 1028:
              handler = 1760;
              r1[9] = r28;
              if (!(r28 == r12)) { block = 1093; continue; }
              r29 = r1[10];
              r30 = r29[12];
              r28 = 0;
              if (!r30) { block = 1089; continue; }
              r30 = r1[11];
              r30 = r30.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[15];
              r30 = Reflect.apply(r31, r19, [r30]);
              r30 = r30.base64ByteLength;
              r29 = r29[12];
              r28 = Reflect.apply(r30, r19, [r29]);
            case 1089:
              handler = 1760;
              r1[9] = r28;
            case 1093:
              handler = 1760;
              r30 = r1[10];
              r28 = r1[9];
              r25.size = r28;
              r28 = r30[12];
              if (r28) { block = 1133; continue; }
              r28 = {path: null};
              r29 = r30[9];
              r29 = r29.uri;
              r28.path = r29;
              block = 1150; continue;
            case 1133:
              handler = 1760;
              r29 = {base64: null};
              r30 = r30[12];
              r29.base64 = r30;
              r28 = r29;
            case 1150:
              handler = 1760;
              r34 = r25;
              r33 = r28;
              r28 = H.spread(r34, r33);
              r25 = Reflect.apply(r26, r27, [r25]);
              r1[13] = r4;
              block = 826; continue;
            case 1174:
              handler = 1760;
              r25 = r1[10];
              r25 = r25[4];
              r25 = r25.length;
              if (!(r25 > r22)) { block = 1216; continue; }
              r25 = r1[10];
              r26 = r1[11];
              r26 = r26.p;
              r26 = r26[18];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r19, [r25]);
            case 1216:
              handler = 1760;
              r1[13] = r5;
              block = 1433; continue;
            case 1225:
              handler = 1760;
              r25 = r1[11];
              r25 = r25.p;
              r26 = r25[11];
              r25 = r25[5];
              r25 = Reflect.apply(r25, r19, [r14]);
              r25 = Reflect.apply(r26, r19, [r25]);
              r1[13] = r22;
              r25 = r1[11];
              r25 = r25.p;
              r25 = r25[9];
              r25.current = r15;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1292:
              handler = 1760;
              r1[13] = r22;
              r25 = r1[11];
              r25 = r25.p;
              r25 = r25[9];
              r25.current = r15;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1333:
              handler = 1760;
              r1[13] = r22;
              r25 = r1[11];
              r25 = r25.p;
              r25 = r25[9];
              r25.current = r15;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1374:
              handler = 1760;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1383:
              handler = 1760;
              r25 = r1[11];
              r1[13] = r5;
              r25 = r25.p;
              r25 = r25[15];
              r25 = r25.current;
              if (!r25) { block = 1433; continue; }
              r25 = r1[11];
              r25 = r25.p;
              r26 = r25[11];
              r25 = r25[5];
              r25 = Reflect.apply(r25, r19, [r14]);
              r25 = Reflect.apply(r26, r19, [r25]);
            case 1433:
              handler = 1760;
              r1[13] = r22;
              r25 = r1[11];
              r25 = r25.p;
              r25 = r25[9];
              r25.current = r15;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1474:
              handler = 1760;
              r26 = r1[11];
              r25 = r1[12];
              r6 = r25;
              r1[13] = r22;
              r26 = r26.p;
              r26 = r26[9];
              r26.current = r15;
              throw r25;
            case 1505:
              handler = 1760;
              if (r3 === r5) { block = 1751; continue; }
              if (r3 === r4) { block = 1732; continue; }
              r1[11] = r18;
              r25 = H.scope(r17);
              r1[10] = r25;
              r25[0] = r19;
              r25[1] = r19;
              r25[2] = r19;
              r25[3] = r19;
              r25[4] = r19;
              r25[5] = r19;
              r25[6] = r19;
              r25[7] = r19;
              r25[8] = r19;
              r25[9] = r19;
              r25[10] = r19;
              r25[11] = r19;
              r25[12] = r19;
              r25 = r16[12];
              r25 = r25.current;
              if (r25) { block = 1713; continue; }
              r25 = r16[9];
              r25 = r25.current;
              if (r25) { block = 1713; continue; }
              r25 = r16[9];
              r25.current = r21;
              r25 = r17[4];
              r26 = r25.Keyboard;
              r25 = r26.dismiss;
              r25 = Reflect.apply(r25, r26, []);
              r25 = r16[11];
              r25 = Reflect.apply(r25, r19, [r20]);
              r1[13] = r4;
              r26 = r17[0];
              r25 = r17[1];
              r25 = r25[17];
              r25 = Reflect.apply(r26, r19, [r25]);
              r26 = r25.withImagePickerLock;
              r25 = make38783(r17);
              r26 = Reflect.apply(r26, r19, [r25]);
              r1[14] = r7;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1713:
              handler = 1760;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1732:
              handler = 1760;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1751:
              handler = 1760;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1760:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[12] = r25;
              r25 = r1[13];
              if (r22 === r25) { block = 1825; continue; }
              if (r5 === r25) { block = 1816; continue; }
              if (r4 === r25) { block = 1807; continue; }
              if (r7 === r25) { block = 1798; continue; }
              r1[14] = r23;
              block = 99; continue;
            case 1798:
              handler = -1;
              r1[14] = r24;
              block = 99; continue;
            case 1807:
              handler = -1;
              r1[14] = r4;
              block = 99; continue;
            case 1816:
              handler = -1;
              r1[14] = r5;
              block = 99; continue;
            case 1825:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1834:
              handler = -1;
              if (r3 === r5) { block = 1866; continue; }
              if (r3 === r4) { block = 1854; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1854:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1866:
              handler = -1;
              throw r0;
            case 1868:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37963 · ?anon_0_
  function make37963(env) {
    return H.capture(function fn37963(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 789; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = false;
              r13 = true;
              r12 = "";
              r11 = null;
              r10 = env.p;
              r9 = r10.p;
              r8 = "localAgentMessage.pickerFailed";
              if (r17 === r7) { block = 755; continue; }
            case 67:
              handler = 707;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 252; continue; }
              if (r5 === r17) { block = 221; continue; }
              if (r4 === r17) { block = 163; continue; }
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 113; continue; }
              r1[1] = r0;
              block = 423; continue;
            case 113:
              handler = 707;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[9];
              r17.current = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 154:
              handler = 707;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 163:
              handler = 707;
              r17 = r1[3];
              r1[5] = r5;
              r17 = r17.p;
              r17 = r17[15];
              r17 = r17.current;
              if (!r17) { block = 565; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r18 = r17[11];
              r17 = r17[5];
              r17 = Reflect.apply(r17, r15, [r8]);
              r17 = Reflect.apply(r18, r15, [r17]);
              block = 565; continue;
            case 221:
              handler = 707;
              r18 = r1[3];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r18.p;
              r18 = r18[9];
              r18.current = r14;
              throw r17;
            case 252:
              handler = 707;
              if (r3 === r5) { block = 698; continue; }
              if (r3 === r4) { block = 679; continue; }
              r1[3] = r10;
              r17 = H.scope(null);
              r1[2] = r17;
              r18 = r1[0];
              r17[0] = r15;
              r17[1] = r15;
              r17 = r9[12];
              r17 = r17.current;
              if (r17) { block = 660; continue; }
              if (r18) { block = 325; continue; }
              r17 = r9[9];
              r17 = r17.current;
              if (r17) { block = 660; continue; }
            case 325:
              handler = 707;
              if (r18) { block = 365; continue; }
              r17 = r10.p.p;
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[20];
              r17 = Reflect.apply(r19, r15, [r17]);
              r17 = r17.canPickLocalFiles;
              r17 = Reflect.apply(r17, r15, []);
              if (!r17) { block = 660; continue; }
            case 365:
              handler = 707;
              r17 = r9[9];
              r17.current = r13;
              r17 = r10.p.p;
              r19 = r17[4];
              r20 = r19.Keyboard;
              r19 = r20.dismiss;
              r19 = Reflect.apply(r19, r20, []);
              r19 = r9[11];
              r19 = Reflect.apply(r19, r15, [r12]);
              r1[5] = r4;
              r1[1] = r18;
              if (r18 == r11) { block = 606; continue; }
            case 423:
              handler = 707;
              r20 = r1[2];
              r18 = r1[3];
              r19 = r1[1];
              r20[0] = r19;
              r18 = r18.p;
              r18 = r18[15];
              r18 = r18.current;
              if (r18) { block = 496; continue; }
              r1[5] = r16;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[9];
              r18.current = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 496:
              handler = 707;
              r18 = r1[2];
              r21 = r18[0];
              r20 = r21.map;
              r19 = make38785(r15);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[1] = r19;
              r18 = r18[1];
              r18 = r18.length;
              if (!(r18 > r16)) { block = 561; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r19 = r19.p;
              r19 = r19[18];
              r18 = r18[1];
              r18 = Reflect.apply(r19, r15, [r18]);
            case 561:
              handler = 707;
              r1[5] = r5;
            case 565:
              handler = 707;
              r1[5] = r16;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[9];
              r18.current = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 606:
              handler = 707;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[20];
              r17 = Reflect.apply(r18, r15, [r17]);
              r17 = r17.pickLocalFiles;
              r18 = Reflect.apply(r17, r15, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 660:
              handler = 707;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 679:
              handler = 707;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 698:
              handler = 707;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 707:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 746; continue; }
              if (r5 === r17) { block = 737; continue; }
              r1[6] = r4;
              block = 67; continue;
            case 737:
              handler = -1;
              r1[6] = r5;
              block = 67; continue;
            case 746:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 755:
              handler = -1;
              if (r3 === r5) { block = 787; continue; }
              if (r3 === r4) { block = 775; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 775:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 787:
              handler = -1;
              throw r0;
            case 789:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37964 · ?anon_0_
  function make37964(env) {
    return H.capture(function fn37964() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1916; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 4;
              r21 = 0;
              r20 = void 0;
              r19 = "";
              r18 = "localAgentChat.composer.sendFailedKept";
              r17 = false;
              r16 = 6;
              r15 = 5;
              r14 = true;
              r13 = env.p;
              r12 = r13.p;
              r11 = "localAgentChat.composer.fileTooLargeActual";
              r10 = "localAgentChat.composer.totalTooLargeActual";
              r9 = "video";
              r8 = "localAgentChat.composer.readFailed";
              if (r23 === r7) { block = 1882; continue; }
            case 90:
              handler = 1808;
              r2 = r4;
              r1[7] = r4;
              r23 = r1[6];
              if (r21 === r23) { block = 1244; continue; }
              if (r5 === r23) { block = 1204; continue; }
              if (r4 === r23) { block = 1150; continue; }
              if (r7 === r23) { block = 1130; continue; }
              if (r22 === r23) { block = 459; continue; }
              if (r15 === r23) { block = 367; continue; }
              if (r3 === r5) { block = 358; continue; }
              if (r3 === r4) { block = 308; continue; }
              r23 = r1[2];
              r23[9] = r0;
              r23 = r23[9];
              if (!r23) { block = 299; continue; }
              r24 = r1[3];
              r23 = r24.p;
              r25 = r23[17];
              r25.current = r19;
              r25 = r23[7];
              r25 = Reflect.apply(r25, r20, [r19]);
              r24 = r24.p.p;
              r26 = r24[0];
              r25 = r24[1];
              r25 = r25[14];
              r25 = Reflect.apply(r26, r20, [r25]);
              r25 = r25.saveChatDraft;
              r26 = r23[0];
              r25 = Reflect.apply(r25, r20, [r26, r19]);
              r27 = r23[13];
              r25 = [];
              r27.current = r25;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[14];
              r24 = Reflect.apply(r25, r20, [r24]);
              r25 = r24.saveChatAttachmentDrafts;
              r24 = [];
              r24 = Reflect.apply(r25, r20, [r26, r24]);
              r24 = r23[8];
              r23 = [];
              r23 = Reflect.apply(r24, r20, [r23]);
            case 299:
              handler = 1808;
              r1[5] = r5;
              block = 1154; continue;
            case 308:
              handler = 1808;
              r1[5] = r21;
              r23 = r1[3];
              r23 = r23.p;
              r24 = r23[12];
              r24.current = r17;
              r23 = r23[10];
              r23 = Reflect.apply(r23, r20, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 358:
              handler = 1808;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 367:
              handler = 1808;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 389; continue; }
              r23 = r1[2];
              r23[5] = r0;
              r1[5] = r7;
              block = 474; continue;
            case 389:
              handler = 1808;
              r1[5] = r4;
              r24 = r1[0];
              H.close(r24, false);
              r1[5] = r21;
              r24 = r1[3];
              r24 = r24.p;
              r25 = r24[12];
              r25.current = r17;
              r24 = r24[10];
              r24 = Reflect.apply(r24, r20, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 450:
              handler = 1808;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 459:
              handler = 1808;
              r24 = r1[2];
              r1[5] = r7;
              r24[5] = r19;
              r23 = r24;
            case 474:
              handler = 1808;
              r25 = r23[5];
              r24 = r1[3];
              if (r25) { block = 541; continue; }
              r27 = r23[1];
              r26 = r27.push;
              r25 = r24.p;
              r28 = r25[5];
              r25 = {name: null};
              r29 = r23[4];
              r29 = r29.name;
              r25.name = r29;
              r25 = Reflect.apply(r28, r20, [r8, r25]);
              r25 = Reflect.apply(r26, r27, [r25]);
              r1[5] = r4;
              block = 1430; continue;
            case 541:
              handler = 1808;
              r24 = r24.p.p;
              r26 = r24[0];
              r25 = r24[1];
              r25 = r25[15];
              r25 = Reflect.apply(r26, r20, [r25]);
              r26 = r25.base64ByteLength;
              r25 = r23[5];
              r25 = Reflect.apply(r26, r20, [r25]);
              r23[6] = r25;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[16];
              r24 = Reflect.apply(r25, r20, [r24]);
              r25 = r24.attachmentLimitsForKind;
              r24 = r23[4];
              r24 = r24.kind;
              r24 = Reflect.apply(r25, r20, [r24]);
              r23[7] = r24;
              r23 = r23[4];
              r23 = r23.kind;
              if (r23 === r9) { block = 645; continue; }
              r23 = r1[2];
              r24 = r23[2];
              block = 656; continue;
            case 645:
              handler = 1808;
              r25 = r1[2];
              r24 = r25[3];
              r23 = r25;
            case 656:
              handler = 1808;
              r23[8] = r24;
              r24 = r23[6];
              r23 = r23[7];
              r23 = r23.maxFileBytes;
              if (r24 > r23) { block = 980; continue; }
              r23 = r1[2];
              r25 = r23[8];
              r24 = r23[6];
              r24 = r25 + r24;
              r23 = r23[7];
              r23 = r23.maxTotalBytes;
              if (r24 > r23) { block = 830; continue; }
              r23 = r1[2];
              r23 = r23[4];
              r23 = r23.kind;
              if (r23 === r9) { block = 750; continue; }
              r24 = r1[2];
              r25 = r24[2];
              r23 = r24[6];
              r23 = r25 + r23;
              r24[2] = r23;
              block = 770; continue;
            case 750:
              handler = 1808;
              r24 = r1[2];
              r25 = r24[3];
              r23 = r24[6];
              r23 = r25 + r23;
              r24[3] = r23;
            case 770:
              handler = 1808;
              r26 = r1[2];
              r25 = r26[0];
              r24 = r25.push;
              r23 = {};
              r31 = r26[4];
              r32 = r23;
              r27 = H.spread(r32, r31);
              r27 = r26[5];
              H.own(r23, "base64", r27);
              r26 = r26[6];
              H.own(r23, "size", r26);
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[5] = r4;
              block = 1430; continue;
            case 830:
              handler = 1808;
              r27 = r1[2];
              r28 = r1[3];
              r25 = r27[1];
              r24 = r25.push;
              r23 = r28.p;
              r26 = r23[5];
              r23 = {name: null, size: null, limit: null};
              r29 = r27[4];
              r29 = r29.name;
              r23.name = r29;
              r28 = r28.p.p;
              r30 = r28[0];
              r29 = r28[1];
              r29 = r29[16];
              r29 = Reflect.apply(r30, r20, [r29]);
              r30 = r29.formatAttachmentSize;
              r29 = r27[6];
              r29 = Reflect.apply(r30, r20, [r29]);
              r23.size = r29;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[16];
              r28 = Reflect.apply(r29, r20, [r28]);
              r28 = r28.formatAttachmentSize;
              r27 = r27[7];
              r27 = r27.maxTotalBytes;
              r27 = Reflect.apply(r28, r20, [r27]);
              r23.limit = r27;
              r23 = Reflect.apply(r26, r20, [r10, r23]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[5] = r4;
              block = 1430; continue;
            case 980:
              handler = 1808;
              r27 = r1[2];
              r28 = r1[3];
              r25 = r27[1];
              r24 = r25.push;
              r23 = r28.p;
              r26 = r23[5];
              r23 = {name: null, size: null, limit: null};
              r29 = r27[4];
              r29 = r29.name;
              r23.name = r29;
              r28 = r28.p.p;
              r30 = r28[0];
              r29 = r28[1];
              r29 = r29[16];
              r29 = Reflect.apply(r30, r20, [r29]);
              r30 = r29.formatAttachmentSize;
              r29 = r27[6];
              r29 = Reflect.apply(r30, r20, [r29]);
              r23.size = r29;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[16];
              r28 = Reflect.apply(r29, r20, [r28]);
              r28 = r28.formatAttachmentSize;
              r27 = r27[7];
              r27 = r27.maxFileBytes;
              r27 = Reflect.apply(r28, r20, [r27]);
              r23.limit = r27;
              r23 = Reflect.apply(r26, r20, [r11, r23]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[5] = r4;
              block = 1430; continue;
            case 1130:
              handler = 1808;
              r23 = r1[4];
              r6 = r23;
              r1[5] = r4;
              r24 = r1[0];
              H.close(r24, true);
              throw r23;
            case 1150:
              handler = 1808;
              r1[5] = r5;
            case 1154:
              handler = 1808;
              r1[5] = r21;
              r23 = r1[3];
              r23 = r23.p;
              r24 = r23[12];
              r24.current = r17;
              r23 = r23[10];
              r23 = Reflect.apply(r23, r20, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1204:
              handler = 1808;
              r24 = r1[3];
              r23 = r1[4];
              r6 = r23;
              r1[5] = r21;
              r24 = r24.p;
              r25 = r24[12];
              r25.current = r17;
              r24 = r24[10];
              r24 = Reflect.apply(r24, r20, [r17]);
              throw r23;
            case 1244:
              handler = 1808;
              if (r3 === r5) { block = 1799; continue; }
              if (r3 === r4) { block = 1780; continue; }
              r1[3] = r13;
              r23 = H.scope(null);
              r1[2] = r23;
              r23[0] = r20;
              r23[1] = r20;
              r23[2] = r20;
              r23[3] = r20;
              r23[4] = r20;
              r23[5] = r20;
              r23[6] = r20;
              r23[7] = r20;
              r23[8] = r20;
              r23[9] = r20;
              r24 = r12[1];
              if (r24) { block = 1753; continue; }
              r24 = r12[14];
              if (!r24) { block = 1734; continue; }
              r24 = r12[12];
              r24 = r24.current;
              if (r24) { block = 1734; continue; }
              r24 = r12[12];
              r24.current = r14;
              r24 = r12[10];
              r24 = Reflect.apply(r24, r20, [r14]);
              r24 = r12[11];
              r24 = Reflect.apply(r24, r20, [r19]);
              r1[5] = r4;
              r24 = [];
              r23[0] = r24;
              r24 = [];
              r23[1] = r24;
              r23[2] = r21;
              r23[3] = r21;
              r23 = r12[13];
              r23 = r23.current;
              r1[1] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[1] = r24;
              r1[0] = r23;
            case 1430:
              handler = 1808;
              r24 = r1[1];
              r23 = r1[0];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[0] = r23;
              if (r23 === r20) { block = 1533; continue; }
              r23 = r1[2];
              r23[4] = r24;
              r23[5] = r19;
              r24 = r1[3];
              r1[5] = r22;
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[15];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.readDraftBase64;
              r23 = r23[4];
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1533:
              handler = 1808;
              r23 = r1[2];
              r23 = r23[1];
              r23 = r23.length;
              if (r23 > r21) { block = 1629; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r24 = r24.p;
              r25 = r24[2];
              r24 = r24[6];
              r23 = r23[0];
              r23 = r23.length;
              r26 = r23 > r21;
              r23 = void 0;
              if (!r26) { block = 1596; continue; }
              r26 = r1[2];
              r23 = r26[0];
            case 1596:
              handler = 1808;
              r24 = Reflect.apply(r25, r20, [r24, r23]);
              r1[6] = r16;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1629:
              handler = 1808;
              r26 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r24 = r23[11];
              r25 = r23[5];
              r23 = {problems: null};
              r27 = r26[1];
              r26 = r27.join;
              r26 = Reflect.apply(r26, r27, [r19]);
              r23.problems = r26;
              r23 = Reflect.apply(r25, r20, [r18, r23]);
              r23 = Reflect.apply(r24, r20, [r23]);
              r1[5] = r21;
              r23 = r1[3];
              r23 = r23.p;
              r24 = r23[12];
              r24.current = r17;
              r23 = r23[10];
              r23 = Reflect.apply(r23, r20, [r17]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1734:
              handler = 1808;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1753:
              handler = 1808;
              r23 = r12[3];
              r23 = Reflect.apply(r23, r20, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1780:
              handler = 1808;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1799:
              handler = 1808;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1808:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[4] = r23;
              r23 = r1[5];
              if (r21 === r23) { block = 1873; continue; }
              if (r5 === r23) { block = 1864; continue; }
              if (r4 === r23) { block = 1855; continue; }
              if (r7 === r23) { block = 1846; continue; }
              r1[6] = r22;
              block = 90; continue;
            case 1846:
              handler = -1;
              r1[6] = r7;
              block = 90; continue;
            case 1855:
              handler = -1;
              r1[6] = r4;
              block = 90; continue;
            case 1864:
              handler = -1;
              r1[6] = r5;
              block = 90; continue;
            case 1873:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1882:
              handler = -1;
              if (r3 === r5) { block = 1914; continue; }
              if (r3 === r4) { block = 1902; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1902:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1914:
              handler = -1;
              throw r0;
            case 1916:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38783
  function make38783(env) {
    return H.capture(function fn38783() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[18];
      const value4 = value(value3);
      const get_launchImageLibrary = value4.launchImageLibrary;
      const value5 = {mediaType: "mixed", selectionLimit: 0, includeBase64: true, maxWidth: 2048, maxHeight: 2048, quality: 0.8};
      return get_launchImageLibrary(value5);
    }, env);
  }

  // F38784
  function make38784(env) {
    return H.capture(function fn38784(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.uri;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r1 = [];
      r1[0] = r3;
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F38785
  function make38785(env) {
    return H.capture(function fn38785(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = {kind: "file", name: null, mime: "application/octet-stream", size: null, path: null};
      r4 = r3.name;
      r2.name = r4;
      r4 = r3.size;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r2.size = r4;
      r3 = r3.uri;
      r2.path = r3;
      return r2;
    }, env);
  }

  return make2959(void 0);
};
