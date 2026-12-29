// Metro 2608 · DraftBubble
module.exports = function(H) {
  // F2609
  function make2609(env) {
    return H.capture(function module2608(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[16] = make17609(scope);
      scope[17] = make17610(void 0);
      scope[18] = make17611(scope);
      scope[21] = make17612(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DraftBubble = make17614(scope);
      exports.UserBubble = make17613(scope);
      exports.default = void 0;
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
      const value12 = dependencies[2];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[2];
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
      const value27 = dependencies[0];
      const imported18 = metroRequire(value27);
      const get_default9 = imported18.default;
      const value28 = dependencies[11];
      const imported19 = metroRequire(value28);
      const value29 = Reflect.apply(get_default9, imported18, [imported19]);
      scope[11] = value29;
      const value30 = dependencies[12];
      const imported20 = metroRequire(value30);
      scope[12] = imported20;
      scope[13] = 16;
      scope[14] = 24;
      scope[15] = 160;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value31 = make17615(void 0);
      const value32 = {length: 28};
      const value33 = Reflect.apply(get_from, global_Array, [value32, value31]);
      scope[19] = value33;
      scope[20] = 4;
      const get_default10 = value7.default;
      const get_memo = get_default10.memo;
      const fn_MessageBubbleMemo = make17616(scope);
      const value34 = Reflect.apply(get_memo, get_default10, [fn_MessageBubbleMemo]);
      exports.default = value34;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value35 = {bubbleRow: null, rowUser: null, rowAssistant: null, userMessageStack: null, assistantMessageStack: null, msgCard: null, assistantCard: null, userCard: null, voiceBar: null, voicePlay: null, voiceWave: null, voiceBarItem: null, voiceDuration: null, longToggle: null, longToggleText: null, attachmentRow: null, attachmentSingleUnavailable: null, actionRow: null, userActionRow: null, iconButton: null, pendingRow: null, pendingText: null, actionMeta: null, usagePill: null, pendingError: null, resendButton: null, resendText: null};
      const value36 = {marginBottom: 16, flexDirection: "row"};
      value35.bubbleRow = value36;
      const value37 = {justifyContent: "flex-end"};
      value35.rowUser = value37;
      const value38 = {justifyContent: "flex-start"};
      value35.rowAssistant = value38;
      const value39 = {alignItems: "flex-end", maxWidth: "82%", gap: 8};
      value35.userMessageStack = value39;
      const value40 = {flex: 1};
      value35.assistantMessageStack = value40;
      const value41 = {borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 14, paddingVertical: 10};
      value35.msgCard = value41;
      const value42 = {backgroundColor: "transparent", borderBottomLeftRadius: 4, width: "100%", paddingBottom: 0};
      value35.assistantCard = value42;
      const value43 = {borderRadius: 22, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 10};
      value35.userCard = value43;
      const value44 = {flexDirection: "row", alignItems: "center", gap: 12, minWidth: 208, marginBottom: 6};
      value35.voiceBar = value44;
      const value45 = {width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center"};
      value35.voicePlay = value45;
      const value46 = {flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", height: 32};
      value35.voiceWave = value46;
      const value47 = {width: 3, borderRadius: 2};
      value35.voiceBarItem = value47;
      const value48 = {fontSize: 16, lineHeight: 20, fontVariant: null, opacity: 0.6};
      const value49 = ["tabular-nums"];
      value48.fontVariant = value49;
      value35.voiceDuration = value48;
      const value50 = {alignSelf: "flex-end", paddingTop: 6};
      value35.longToggle = value50;
      const value51 = {fontSize: 12, lineHeight: 20};
      value35.longToggleText = value51;
      const value52 = {alignSelf: "stretch"};
      value35.attachmentRow = value52;
      const value53 = {width: null, height: 120};
      const value54 = dependencies[13];
      const imported21 = metroRequire(value54);
      const get_MESSAGE_IMAGE_LONG_SIDE = imported21.MESSAGE_IMAGE_LONG_SIDE;
      value53.width = get_MESSAGE_IMAGE_LONG_SIDE;
      value35.attachmentSingleUnavailable = value53;
      const value55 = {minHeight: 28, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 10, marginTop: 8};
      value35.actionRow = value55;
      const value56 = {minHeight: 28, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 10, marginTop: 4, width: "100%"};
      value35.userActionRow = value56;
      const value57 = {width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center"};
      value35.iconButton = value57;
      const value58 = {flexDirection: "row", alignItems: "center", gap: 4};
      value35.pendingRow = value58;
      const value59 = {fontSize: 11, lineHeight: 18};
      value35.pendingText = value59;
      const value60 = {fontSize: 11, lineHeight: 18, fontVariant: null};
      const value61 = ["tabular-nums"];
      value60.fontVariant = value61;
      value35.actionMeta = value60;
      const value62 = {flexDirection: "row", alignItems: "center", gap: 4};
      value35.usagePill = value62;
      const value63 = {flexShrink: 1};
      value35.pendingError = value63;
      const value64 = {paddingHorizontal: 4, paddingVertical: 5};
      value35.resendButton = value64;
      const value65 = {fontSize: 11, lineHeight: 18, fontWeight: "600"};
      value35.resendText = value65;
      const value66 = Reflect.apply(get_create, get_StyleSheet, [value35]);
      scope[22] = value66;
      return void 0;
    }, env);
  }

  // F17609 · CopyButton
  function make17609(env) {
    return H.capture(function CopyButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r7 = H.scope(env);
            r5 = arg1;
            r11 = r12[0];
            r4 = r12[1];
            r6 = r4[14];
            r1 = void 0;
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.c;
            r0 = 13;
            r6 = Reflect.apply(r6, r1, [r0]);
            r13 = r5.text;
            r7[0] = r13;
            r9 = r5.accessibilityLabel;
            r5 = r4[15];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r10 = r5.colors;
            r5 = r4[16];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useT;
            r14 = Reflect.apply(r5, r1, []);
            r7[1] = r14;
            r8 = r12[3];
            r5 = r8.useState;
            r2 = false;
            r5 = Reflect.apply(r5, r1, [r2]);
            r17 = r5;
            r15 = H.begin(r17);
            r5 = r17;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r5 = r15;
            r2 = r5 === r1;
            r5 = void 0;
            if (r2) { block = 144; continue; }
            r5 = r16;
          case 144:
            r16 = void 0;
            if (r2) { block = 174; continue; }
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r3 = r18 === r1;
            r16 = void 0;
            r2 = r3;
            if (r3) { block = 174; continue; }
            r16 = r17;
            r2 = r3;
          case 174:
            r7[2] = r16;
            if (r2) { block = 184; continue; }
            H.close(r15, false);
          case 184:
            r15 = r8.useRef;
            r2 = null;
            r15 = Reflect.apply(r15, r1, [r2]);
            r7[3] = r15;
            r16 = r6[0];
            r15 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r15 = "react.memo_cache_sentinel";
            r15 = Reflect.apply(r17, r18, [r15]);
            if (r16 === r15) { block = 240; continue; }
            r16 = r6[0];
            r15 = r6[1];
            block = 268; continue;
          case 240:
            r17 = make28040(r7);
            r18 = [];
            r0 = 0;
            r6[r0] = r17;
            r0 = 1;
            r6[r0] = r18;
            r15 = r18;
            r16 = r17;
          case 268:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r16, r15]);
            r8 = r6[2];
            if (!(r8 === r14)) { block = 301; continue; }
            r8 = r6[3];
            if (!(r8 === r13)) { block = 301; continue; }
            r8 = r6[4];
            block = 360; continue;
          case 301:
            r7 = H.scope(r7);
            r15 = r12[2];
            r16 = r15.default;
            r15 = make34619(r7);
            r15 = Reflect.apply(r16, r1, [r15]);
            r7[0] = r15;
            r7 = make34620(r7);
            r0 = 2;
            r6[r0] = r14;
            r0 = 3;
            r6[r0] = r13;
            r0 = 4;
            r6[r0] = r7;
            r8 = r7;
          case 360:
            r13 = r6[5];
            r7 = r10.success;
            if (!(r13 === r7)) { block = 404; continue; }
            r13 = r6[6];
            r7 = r10.textSecondary;
            if (!(r13 === r7)) { block = 404; continue; }
            r7 = r6[7];
            if (!(r7 === r5)) { block = 404; continue; }
            r7 = r6[8];
            block = 532; continue;
          case 404:
            r13 = r12[12];
            r14 = r13.jsx;
            r4 = r4[19];
            r11 = Reflect.apply(r11, r1, [r4]);
            if (r5) { block = 458; continue; }
            r13 = r11.IconCopyOutline16;
            r4 = {size: 16, color: null};
            r15 = r10.textSecondary;
            r4.color = r15;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            block = 490; continue;
          case 458:
            r13 = r11.IconCheckOutline16;
            r11 = {size: 16, color: null};
            r15 = r10.success;
            r11.color = r15;
            r4 = Reflect.apply(r14, r1, [r13, r11]);
          case 490:
            r11 = r10.success;
            r0 = 5;
            r6[r0] = r11;
            r10 = r10.textSecondary;
            r0 = 6;
            r6[r0] = r10;
            r0 = 7;
            r6[r0] = r5;
            r0 = 8;
            r6[r0] = r4;
            r7 = r4;
          case 532:
            r4 = r6[9];
            if (!(r4 === r9)) { block = 562; continue; }
            r4 = r6[10];
            if (!(r4 === r8)) { block = 562; continue; }
            r4 = r6[11];
            if (!(r4 === r7)) { block = 562; continue; }
            r4 = r6[12];
            block = 654; continue;
          case 562:
            r5 = r12[12];
            r11 = r5.jsx;
            r5 = r12[4];
            r10 = r5.TouchableOpacity;
            r5 = {style: null, onPress: null, accessibilityRole: "button", hitSlop: 8, accessibilityLabel: null, children: null};
            r12 = r12[22];
            r12 = r12.iconButton;
            r5.style = r12;
            r5.onPress = r8;
            r5.accessibilityLabel = r9;
            r5.children = r7;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 9;
            r6[r0] = r9;
            r0 = 10;
            r6[r0] = r8;
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r5;
            r4 = r5;
          case 654:
            return r4;
        }
      }
    }, env);
  }

  // F17610 · _temp
  function make17610(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F17611 · UserVoiceBar
  function make17611(env) {
    return H.capture(function UserVoiceBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r6 = H.scope(env);
            r9 = arg1;
            r18 = r17[0];
            r7 = r17[1];
            r8 = r7[14];
            r2 = void 0;
            r8 = Reflect.apply(r18, r2, [r8]);
            r8 = r8.c;
            r0 = 51;
            r8 = Reflect.apply(r8, r2, [r0]);
            r12 = r9.voice;
            r13 = r9.text;
            r9 = r7[15];
            r9 = Reflect.apply(r18, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r10 = r9.colors;
            r6[0] = r10;
            r11 = r12.path;
            r9 = "";
            r15 = r9;
            if (!(typeof r11 === "string")) { block = 104; continue; }
            r15 = r12.path;
          case 104:
            r6[1] = r15;
            r11 = r8[0];
            if (!(r11 === r13)) { block = 136; continue; }
            r14 = r8[1];
            r11 = r12.durationMs;
            if (!(r14 === r11)) { block = 136; continue; }
            r14 = r8[2];
            block = 192; continue;
          case 136:
            r11 = r7[20];
            r11 = Reflect.apply(r18, r2, [r11]);
            r16 = r11.voiceNoteDurationMs;
            r11 = r12.durationMs;
            r11 = Reflect.apply(r16, r2, [r13, r11]);
            r0 = 0;
            r8[r0] = r13;
            r13 = r12.durationMs;
            r0 = 1;
            r8[r0] = r13;
            r0 = 2;
            r8[r0] = r11;
            r14 = r11;
          case 192:
            r16 = r17[3];
            r11 = r16.useState;
            r3 = null;
            r13 = Reflect.apply(r11, r2, [r3]);
            r20 = r13;
            r11 = H.begin(r20);
            r13 = r20;
            step = H.next(r11); if (step) { r19 = step.value; } else { r11 = r19 = void 0; };
            r13 = r11;
            r4 = r13 === r2;
            r13 = void 0;
            if (r4) { block = 236; continue; }
            r13 = r19;
          case 236:
            r19 = void 0;
            if (r4) { block = 266; continue; }
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r21 = r11;
            r5 = r21 === r2;
            r19 = void 0;
            r4 = r5;
            if (r5) { block = 266; continue; }
            r19 = r20;
            r4 = r5;
          case 266:
            r6[2] = r19;
            if (r4) { block = 276; continue; }
            H.close(r11, false);
          case 276:
            r20 = r8[3];
            r11 = globalThis;
            r22 = H.globalValue("Symbol");
            r21 = r22.for;
            r19 = "react.memo_cache_sentinel";
            r19 = Reflect.apply(r21, r22, [r19]);
            if (r20 === r19) { block = 316; continue; }
            r21 = r8[3];
            r20 = r8[4];
            block = 345; continue;
          case 316:
            r19 = make28042(r6);
            r22 = [];
            r0 = 3;
            r8[r0] = r19;
            r0 = 4;
            r8[r0] = r22;
            r20 = r22;
            r21 = r19;
          case 345:
            r19 = r16.useEffect;
            r19 = Reflect.apply(r19, r2, [r21, r20]);
            r19 = r8[5];
            if (!(r19 === r15)) { block = 374; continue; }
            r20 = r8[6];
            r19 = r8[7];
            block = 414; continue;
          case 374:
            r21 = make28043(r6);
            r22 = [];
            r22[0] = r15;
            r0 = 5;
            r8[r0] = r15;
            r0 = 6;
            r8[r0] = r21;
            r0 = 7;
            r8[r0] = r22;
            r19 = r22;
            r20 = r21;
          case 414:
            r16 = r16.useEffect;
            r16 = Reflect.apply(r16, r2, [r20, r19]);
            r19 = H.globalValue("Array");
            r16 = r19.isArray;
            r11 = r12.levels;
            r16 = Reflect.apply(r16, r19, [r11]);
            r11 = null;
            if (!r16) { block = 480; continue; }
            r16 = r12.levels;
            r16 = r16.length;
            r0 = 0;
            r4 = r16 > r0;
            r11 = null;
            if (!r4) { block = 480; continue; }
            r11 = r12.levels;
          case 480:
            if (!(r11 == r3)) { block = 488; continue; }
            r11 = r17[19];
          case 488:
            r6[3] = r11;
            r3 = !r13;
            r3 = !r3;
            if (!r3) { block = 510; continue; }
            r12 = r13.path;
            r3 = r12 === r15;
          case 510:
            r16 = r14;
            if (!r3) { block = 537; continue; }
            r12 = r13.durationMs;
            r0 = 0;
            r16 = r14;
            if (!(r12 > r0)) { block = 537; continue; }
            r16 = r13.durationMs;
          case 537:
            r12 = r8[8];
            if (!(r12 === r15)) { block = 559; continue; }
            r12 = r8[9];
            if (!(r12 === r13)) { block = 559; continue; }
            r12 = r8[10];
            block = 604; continue;
          case 559:
            r14 = r7[20];
            r14 = Reflect.apply(r18, r2, [r14]);
            r14 = r14.isVoiceNotePlaying;
            r14 = Reflect.apply(r14, r2, [r15, r13]);
            r0 = 8;
            r8[r0] = r15;
            r0 = 9;
            r8[r0] = r13;
            r0 = 10;
            r8[r0] = r14;
            r12 = r14;
          case 604:
            r6[4] = r12;
            r1 = 0;
            if (!r3) { block = 647; continue; }
            r14 = r7[20];
            r14 = Reflect.apply(r18, r2, [r14]);
            r14 = r14.voiceNoteProgress;
            r13 = r13.positionMs;
            r13 = Reflect.apply(r14, r2, [r13, r16]);
            r0 = 100;
            r1 = r13 / r0;
          case 647:
            r6[5] = r1;
            r13 = r8[11];
            if (!(r13 === r16)) { block = 665; continue; }
            r14 = r8[12];
            block = 702; continue;
          case 665:
            r13 = r7[20];
            r13 = Reflect.apply(r18, r2, [r13]);
            r13 = r13.formatVoiceNoteDuration;
            r13 = Reflect.apply(r13, r2, [r16]);
            r0 = 11;
            r8[r0] = r16;
            r0 = 12;
            r8[r0] = r13;
            r14 = r13;
          case 702:
            r3 = r15 !== r9;
            r6[6] = r3;
            r9 = r8[13];
            if (!(r9 === r15)) { block = 740; continue; }
            r9 = r8[14];
            if (!(r9 === r3)) { block = 740; continue; }
            r9 = r8[15];
            if (!(r9 === r12)) { block = 740; continue; }
            r9 = r8[16];
            block = 776; continue;
          case 740:
            r13 = make28044(r6);
            r0 = 13;
            r8[r0] = r15;
            r0 = 14;
            r8[r0] = r3;
            r0 = 15;
            r8[r0] = r12;
            r0 = 16;
            r8[r0] = r13;
            r9 = r13;
          case 776:
            r3 = !r3;
            r13 = r8[17];
            if (!(r13 === r12)) { block = 801; continue; }
            r13 = r8[18];
            if (!(r13 === r3)) { block = 801; continue; }
            r13 = r8[19];
            block = 839; continue;
          case 801:
            r15 = {disabled: null, selected: null};
            r15.disabled = r3;
            r15.selected = r12;
            r0 = 17;
            r8[r0] = r12;
            r0 = 18;
            r8[r0] = r3;
            r0 = 19;
            r8[r0] = r15;
            r13 = r15;
          case 839:
            r16 = r8[20];
            r15 = r10.text;
            if (!(r16 === r15)) { block = 858; continue; }
            r16 = r8[21];
            block = 917; continue;
          case 858:
            r15 = r17[22];
            r19 = r15.voicePlay;
            r15 = [];
            r15[0] = r19;
            r19 = {backgroundColor: null};
            r20 = r10.text;
            r19.backgroundColor = r20;
            r15[1] = r19;
            r19 = r10.text;
            r0 = 20;
            r8[r0] = r19;
            r0 = 21;
            r8[r0] = r15;
            r16 = r15;
          case 917:
            r19 = r8[22];
            r15 = r10.surface;
            if (!(r19 === r15)) { block = 944; continue; }
            r15 = r8[23];
            if (!(r15 === r12)) { block = 944; continue; }
            r15 = r8[24];
            block = 1058; continue;
          case 944:
            r19 = r17[12];
            r20 = r19.jsx;
            r7 = r7[19];
            r18 = Reflect.apply(r18, r2, [r7]);
            if (r12) { block = 998; continue; }
            r19 = r18.IconPlayOutline16;
            r7 = {size: 18, color: null};
            r21 = r10.surface;
            r7.color = r21;
            r7 = Reflect.apply(r20, r2, [r19, r7]);
            block = 1029; continue;
          case 998:
            r19 = r18.IconPauseOutline16;
            r18 = {size: 18, color: null};
            r21 = r10.surface;
            r18.color = r21;
            r7 = Reflect.apply(r20, r2, [r19, r18]);
          case 1029:
            r18 = r10.surface;
            r0 = 22;
            r8[r0] = r18;
            r0 = 23;
            r8[r0] = r12;
            r0 = 24;
            r8[r0] = r7;
            r15 = r7;
          case 1058:
            r7 = r8[25];
            if (!(r7 === r16)) { block = 1080; continue; }
            r7 = r8[26];
            if (!(r7 === r15)) { block = 1080; continue; }
            r12 = r8[27];
            block = 1142; continue;
          case 1080:
            r7 = r17[12];
            r19 = r7.jsx;
            r7 = r17[4];
            r18 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r16;
            r7.children = r15;
            r7 = Reflect.apply(r19, r2, [r18, r7]);
            r0 = 25;
            r8[r0] = r16;
            r0 = 26;
            r8[r0] = r15;
            r0 = 27;
            r8[r0] = r7;
            r12 = r7;
          case 1142:
            r7 = r8[28];
            if (!(r7 === r11)) { block = 1180; continue; }
            r15 = r8[29];
            r7 = r10.text;
            if (!(r15 === r7)) { block = 1180; continue; }
            r7 = r8[30];
            if (!(r7 === r1)) { block = 1180; continue; }
            r7 = r8[31];
            block = 1312; continue;
          case 1180:
            r16 = r8[32];
            r15 = r11.length;
            if (!(r16 === r15)) { block = 1220; continue; }
            r16 = r8[33];
            r15 = r10.text;
            if (!(r16 === r15)) { block = 1220; continue; }
            r15 = r8[34];
            if (!(r15 === r1)) { block = 1220; continue; }
            r15 = r8[35];
            block = 1266; continue;
          case 1220:
            r6 = make28045(r6);
            r16 = r11.length;
            r0 = 32;
            r8[r0] = r16;
            r16 = r10.text;
            r0 = 33;
            r8[r0] = r16;
            r0 = 34;
            r8[r0] = r1;
            r0 = 35;
            r8[r0] = r6;
            r15 = r6;
          case 1266:
            r6 = r11.map;
            r6 = Reflect.apply(r6, r11, [r15]);
            r0 = 28;
            r8[r0] = r11;
            r11 = r10.text;
            r0 = 29;
            r8[r0] = r11;
            r0 = 30;
            r8[r0] = r1;
            r0 = 31;
            r8[r0] = r6;
            r7 = r6;
          case 1312:
            r6 = r8[36];
            if (!(r6 === r7)) { block = 1326; continue; }
            r11 = r8[37];
            block = 1391; continue;
          case 1326:
            r6 = r17[12];
            r16 = r6.jsx;
            r6 = r17[4];
            r15 = r6.View;
            r6 = {style: null, children: null};
            r18 = r17[22];
            r18 = r18.voiceWave;
            r6.style = r18;
            r6.children = r7;
            r6 = Reflect.apply(r16, r2, [r15, r6]);
            r0 = 36;
            r8[r0] = r7;
            r0 = 37;
            r8[r0] = r6;
            r11 = r6;
          case 1391:
            r7 = r8[38];
            r6 = r10.text;
            if (!(r7 === r6)) { block = 1410; continue; }
            r7 = r8[39];
            block = 1469; continue;
          case 1410:
            r6 = r17[22];
            r15 = r6.voiceDuration;
            r6 = [];
            r6[0] = r15;
            r15 = {color: null};
            r16 = r10.text;
            r15.color = r16;
            r6[1] = r15;
            r10 = r10.text;
            r0 = 38;
            r8[r0] = r10;
            r0 = 39;
            r8[r0] = r6;
            r7 = r6;
          case 1469:
            r6 = r8[40];
            if (!(r6 === r14)) { block = 1491; continue; }
            r6 = r8[41];
            if (!(r6 === r7)) { block = 1491; continue; }
            r10 = r8[42];
            block = 1553; continue;
          case 1491:
            r6 = r17[12];
            r16 = r6.jsx;
            r6 = r17[11];
            r15 = r6.default;
            r6 = {style: null, children: null};
            r6.style = r7;
            r6.children = r14;
            r6 = Reflect.apply(r16, r2, [r15, r6]);
            r0 = 40;
            r8[r0] = r14;
            r0 = 41;
            r8[r0] = r7;
            r0 = 42;
            r8[r0] = r6;
            r10 = r6;
          case 1553:
            r6 = r8[43];
            if (!(r6 === r14)) { block = 1618; continue; }
            r6 = r8[44];
            if (!(r6 === r13)) { block = 1618; continue; }
            r6 = r8[45];
            if (!(r6 === r12)) { block = 1618; continue; }
            r6 = r8[46];
            if (!(r6 === r11)) { block = 1618; continue; }
            r6 = r8[47];
            if (!(r6 === r10)) { block = 1618; continue; }
            r6 = r8[48];
            if (!(r6 === r9)) { block = 1618; continue; }
            r6 = r8[49];
            if (!(r6 === r3)) { block = 1618; continue; }
            r6 = r8[50];
            block = 1761; continue;
          case 1618:
            r7 = r17[12];
            r16 = r7.jsxs;
            r7 = r17[4];
            r15 = r7.Pressable;
            r7 = {onPress: null, disabled: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, children: null};
            r7.onPress = r9;
            r7.disabled = r3;
            r7.accessibilityState = r13;
            r7.accessibilityLabel = r14;
            r17 = r17[22];
            r17 = r17.voiceBar;
            r7.style = r17;
            r17 = [];
            r17[0] = r12;
            r17[1] = r11;
            r17[2] = r10;
            r7.children = r17;
            r7 = Reflect.apply(r16, r2, [r15, r7]);
            r0 = 43;
            r8[r0] = r14;
            r0 = 44;
            r8[r0] = r13;
            r0 = 45;
            r8[r0] = r12;
            r0 = 46;
            r8[r0] = r11;
            r0 = 47;
            r8[r0] = r10;
            r0 = 48;
            r8[r0] = r9;
            r0 = 49;
            r8[r0] = r3;
            r0 = 50;
            r8[r0] = r7;
            r6 = r7;
          case 1761:
            return r6;
        }
      }
    }, env);
  }

  // F17612 · UserTextBody
  function make17612(env) {
    return H.capture(function UserTextBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      r16 = env;
      r18 = H.scope(env);
      r4 = arg1;
      r8 = r4.text;
      r18[0] = r8;
      r6 = r4.highlight;
      r18[1] = r6;
      r1 = void 0;
      r18[2] = r1;
      r18[3] = r1;
      r18[4] = r1;
      r18[5] = r1;
      r18[6] = r1;
      r18[7] = r1;
      r9 = r16[0];
      r7 = r16[1];
      r4 = r7[15];
      r4 = Reflect.apply(r9, r1, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r1, []);
      r11 = r4.colors;
      r18[2] = r11;
      r5 = r4.mode;
      r18[3] = r5;
      r4 = r7[22];
      r4 = Reflect.apply(r9, r1, [r4]);
      r4 = r4.useTextScale;
      r15 = Reflect.apply(r4, r1, []);
      r18[4] = r15;
      r4 = r7[16];
      r4 = Reflect.apply(r9, r1, [r4]);
      r4 = r4.useT;
      r21 = Reflect.apply(r4, r1, []);
      r4 = r16[3];
      r12 = r4.useMemo;
      r10 = [];
      r10[0] = r8;
      r8 = make28046(r18);
      r8 = Reflect.apply(r12, r1, [r8, r10]);
      r18[5] = r8;
      r10 = r4.useState;
      r2 = false;
      r12 = Reflect.apply(r10, r1, [r2]);
      r13 = r12;
      r10 = H.begin(r13);
      r12 = r13;
      step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
      r14 = r10;
      r2 = r14 === r1;
      r19 = void 0;
      if (!(r2)) {
        r19 = r12;
      }
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r3 = r14 === r1;
        r12 = void 0;
        r2 = r3;
        if (!(r3)) {
          r12 = r13;
          r2 = r3;
        }
      }
      r18[6] = r12;
      if (!(r2)) {
        H.close(r10, false);
      }
      r13 = r4.useMemo;
      r12 = [];
      r12[0] = r8;
      r10 = make28047(r18);
      r17 = Reflect.apply(r13, r1, [r10, r12]);
      r10 = r17.folded;
      r12 = r8;
      if (r10) {
        r12 = r8;
        if (!(r19)) {
          r12 = r17.head;
        }
      }
      r18[7] = r12;
      r10 = r4.useMemo;
      r8 = [];
      r8[0] = r12;
      r8[1] = r6;
      r6 = make28048(r18);
      r14 = Reflect.apply(r10, r1, [r6, r8]);
      r8 = r4.useMemo;
      r6 = [];
      r6[0] = r11;
      r6[1] = r5;
      r5 = make28049(r18);
      r13 = Reflect.apply(r8, r1, [r5, r6]);
      r6 = r4.useMemo;
      r5 = [];
      r5[0] = r11;
      r5[1] = r15;
      r4 = make28050(r18);
      r12 = Reflect.apply(r6, r1, [r4, r5]);
      r4 = r17.folded;
      r8 = null;
      if (r4) {
        r10 = r16[12];
        r6 = r10.jsx;
        r4 = r16[4];
        r5 = r4.TouchableOpacity;
        r4 = {onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, children: null};
        r18 = make28051(r18);
        r4.onPress = r18;
        r18 = {expanded: null};
        r18.expanded = r19;
        r4.accessibilityState = r18;
        if (!(r19)) {
          r18 = {count: null};
          r17 = r17.total;
          r18.count = r17;
          r17 = "chat.bubble.expandLongA11y";
          r17 = Reflect.apply(r21, r1, [r17, r18]);
        } else {
          r18 = "chat.bubble.collapseLong";
          r17 = Reflect.apply(r21, r1, [r18]);
        }
        r4.accessibilityLabel = r17;
        r20 = r16[22];
        r17 = r20.longToggle;
        r4.style = r17;
        r18 = r10.jsx;
        r10 = r16[11];
        r17 = r10.default;
        r10 = {style: null, children: null};
        r22 = r20.longToggleText;
        r20 = [];
        r20[0] = r22;
        r22 = {color: null};
        r23 = r11.accent;
        r22.color = r23;
        r20[1] = r22;
        r10.style = r20;
        if (!(r19)) {
          r19 = "chat.bubble.expandLong";
          r19 = Reflect.apply(r21, r1, [r19]);
        } else {
          r20 = "chat.bubble.collapseLong";
          r19 = Reflect.apply(r21, r1, [r20]);
        }
        r10.children = r19;
        r10 = Reflect.apply(r18, r1, [r17, r10]);
        r4.children = r10;
        r8 = Reflect.apply(r6, r1, [r5, r4]);
      }
      r10 = r16[12];
      r6 = r10.jsxs;
      r5 = r10.Fragment;
      r4 = {children: null};
      r10 = r10.jsx;
      r7 = r7[26];
      r7 = Reflect.apply(r9, r1, [r7]);
      r9 = r7.EnrichedMarkdown;
      r7 = {markdown: null, theme: null, fontSize: null, scale: null, lineHeight: null, styleOverrides: null, md4cFlags: null, selectionColor: null};
      r7.markdown = r14;
      r7.theme = r13;
      r13 = globalThis;
      r17 = H.globalValue("Math");
      r14 = r17.round;
      r2 = r16[13];
      r0 = r2 * r15;
      r14 = Reflect.apply(r14, r17, [r0]);
      r7.fontSize = r14;
      r7.scale = r15;
      r14 = H.globalValue("Math");
      r13 = r14.round;
      r2 = r16[14];
      r0 = r2 * r15;
      r13 = Reflect.apply(r13, r14, [r0]);
      r7.lineHeight = r13;
      r7.styleOverrides = r12;
      r12 = {latexMath: false, hardSoftBreaks: true, highlight: true};
      r7.md4cFlags = r12;
      r11 = r11.accent;
      r7.selectionColor = r11;
      r9 = Reflect.apply(r10, r1, [r9, r7]);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F17613 · UserBubble
  function make17613(env) {
    return H.capture(function UserBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r7 = r3[0];
            r6 = r3[1];
            r4 = r6[14];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 16;
            r4 = Reflect.apply(r4, r1, [r0]);
            r9 = r2.text;
            r8 = r2.voice;
            r2 = r6[15];
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r2 = r4[0];
            if (!(r2 === r9)) { block = 86; continue; }
            r10 = r4[1];
            block = 134; continue;
          case 86:
            r2 = "";
            if (!(typeof r9 === "string")) { block = 118; continue; }
            r6 = r6[20];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.stripVoiceNoteHeader;
            r2 = Reflect.apply(r6, r1, [r9]);
          case 118:
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r2;
            r10 = r2;
          case 134:
            r6 = r4[2];
            r2 = globalThis;
            r11 = H.globalValue("Symbol");
            r7 = r11.for;
            r2 = "react.memo_cache_sentinel";
            r2 = Reflect.apply(r7, r11, [r2]);
            if (r6 === r2) { block = 170; continue; }
            r12 = r4[2];
            block = 208; continue;
          case 170:
            r6 = r3[22];
            r7 = r6.bubbleRow;
            r2 = [];
            r2[0] = r7;
            r6 = r6.rowUser;
            r2[1] = r6;
            r0 = 2;
            r4[r0] = r2;
            r12 = r2;
          case 208:
            r6 = r4[3];
            r2 = r5.surface;
            if (!(r6 === r2)) { block = 227; continue; }
            r7 = r4[4];
            block = 296; continue;
          case 227:
            r6 = r3[22];
            r11 = r6.msgCard;
            r2 = [];
            r2[0] = r11;
            r6 = r6.userCard;
            r2[1] = r6;
            r6 = {backgroundColor: null};
            r11 = r5.surface;
            r6.backgroundColor = r11;
            r2[2] = r6;
            r5 = r5.surface;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r2;
            r7 = r2;
          case 296:
            r2 = r4[5];
            if (!(r2 === r9)) { block = 318; continue; }
            r2 = r4[6];
            if (!(r2 === r8)) { block = 318; continue; }
            r6 = r4[7];
            block = 380; continue;
          case 318:
            r2 = null;
            if (!r8) { block = 356; continue; }
            r5 = r3[12];
            r13 = r5.jsx;
            r11 = r3[18];
            r5 = {voice: null, text: null};
            r5.voice = r8;
            r5.text = r9;
            r2 = Reflect.apply(r13, r1, [r11, r5]);
          case 356:
            r0 = 5;
            r4[r0] = r9;
            r0 = 6;
            r4[r0] = r8;
            r0 = 7;
            r4[r0] = r2;
            r6 = r2;
          case 380:
            r2 = r4[8];
            if (!(r2 === r10)) { block = 410; continue; }
            r2 = r4[9];
            if (!(r2 === r9)) { block = 410; continue; }
            r2 = r4[10];
            if (!(r2 === r8)) { block = 410; continue; }
            r5 = r4[11];
            block = 478; continue;
          case 410:
            if (!r8) { block = 418; continue; }
            r2 = null;
            if (!r10) { block = 447; continue; }
          case 418:
            r11 = r3[12];
            r14 = r11.jsx;
            r13 = r3[21];
            r11 = {text: null};
            r11.text = r9;
            r2 = Reflect.apply(r14, r1, [r13, r11]);
          case 447:
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r9;
            r0 = 10;
            r4[r0] = r8;
            r0 = 11;
            r4[r0] = r2;
            r5 = r2;
          case 478:
            r2 = r4[12];
            if (!(r2 === r7)) { block = 508; continue; }
            r2 = r4[13];
            if (!(r2 === r6)) { block = 508; continue; }
            r2 = r4[14];
            if (!(r2 === r5)) { block = 508; continue; }
            r2 = r4[15];
            block = 619; continue;
          case 508:
            r11 = r3[12];
            r9 = r11.jsx;
            r10 = r3[4];
            r8 = r10.View;
            r3 = {style: null, children: null};
            r3.style = r12;
            r12 = r11.jsxs;
            r11 = r10.View;
            r10 = {style: null, children: null};
            r10.style = r7;
            r13 = [];
            r13[0] = r6;
            r13[1] = r5;
            r10.children = r13;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 12;
            r4[r0] = r7;
            r0 = 13;
            r4[r0] = r6;
            r0 = 14;
            r4[r0] = r5;
            r0 = 15;
            r4[r0] = r3;
            r2 = r3;
          case 619:
            return r2;
        }
      }
    }, env);
  }

  // F17614 · DraftBubble
  function make17614(env) {
    return H.capture(function DraftBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r2 = arg1;
            r7 = r15[0];
            r3 = r15[1];
            r4 = r3[14];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.text;
            r2 = r2.caret;
            r6 = true;
            if (r2 === r1) { block = 58; continue; }
            r6 = r2;
          case 58:
            r9 = r4[0];
            r2 = globalThis;
            r11 = H.globalValue("Symbol");
            r8 = r11.for;
            r10 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r8, r11, [r10]);
            if (r9 === r8) { block = 94; continue; }
            r13 = r4[0];
            block = 131; continue;
          case 94:
            r9 = r15[22];
            r11 = r9.bubbleRow;
            r8 = [];
            r8[0] = r11;
            r9 = r9.rowAssistant;
            r8[1] = r9;
            r0 = 0;
            r4[r0] = r8;
            r13 = r8;
          case 131:
            r8 = r4[1];
            r9 = H.globalValue("Symbol");
            r2 = r9.for;
            r2 = Reflect.apply(r2, r9, [r10]);
            if (r8 === r2) { block = 161; continue; }
            r17 = r4[1];
            block = 199; continue;
          case 161:
            r8 = r15[22];
            r9 = r8.msgCard;
            r2 = [];
            r2[0] = r9;
            r8 = r8.assistantCard;
            r2[1] = r8;
            r0 = 1;
            r4[r0] = r2;
            r17 = r2;
          case 199:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 224; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 224; continue; }
            r2 = r4[4];
            block = 390; continue;
          case 224:
            r16 = r15[12];
            r8 = r16.jsx;
            r3 = r3[42];
            r3 = Reflect.apply(r7, r1, [r3]);
            r7 = r3.AnswerTextStyleProvider;
            r3 = {children: null};
            r11 = r16.jsx;
            r12 = r15[4];
            r10 = r12.View;
            r9 = {collapsable: false, testID: "dsh-reading:draft", style: null, children: null};
            r9.style = r13;
            r14 = r16.jsx;
            r13 = r12.View;
            r12 = {style: null, children: null};
            r12.style = r17;
            r17 = r16.jsx;
            r15 = r15[7];
            r16 = r15.default;
            r15 = {text: null, caret: null};
            r15.text = r5;
            r15.caret = r6;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r12.children = r15;
            r12 = Reflect.apply(r14, r1, [r13, r12]);
            r9.children = r12;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 390:
            return r2;
        }
      }
    }, env);
  }

  // F17615
  function make17615(env) {
    return H.capture(function fn17615() {
      return 0.35;
    }, env);
  }

  // F17616 · MessageBubbleMemo
  function make17616(env) {
    return H.capture(function MessageBubbleMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r27 = H.scope(env);
            r10 = arg1;
            r13 = r10.item;
            r27[0] = r13;
            r68 = r10.sessionId;
            r3 = void 0;
            if (!(r68 === r3)) { block = 30; continue; }
            r68 = "";
          case 30:
            r21 = r10.showActions;
            if (!(r21 === r3)) { block = 42; continue; }
            r21 = false;
          case 42:
            r46 = r10.instantActions;
            if (!(r46 === r3)) { block = 54; continue; }
            r46 = false;
          case 54:
            r12 = env;
            r17 = r10.onBodyPainted;
            r63 = r10.onFork;
            r27[1] = r63;
            r34 = r10.onSaveBookmark;
            r27[2] = r34;
            r44 = r10.onRemoveBookmark;
            r27[3] = r44;
            r39 = r10.bookmarked;
            r37 = r10.onRetryImage;
            r65 = r10.highlight;
            r67 = r10.live;
            r49 = r10.onResend;
            r27[4] = r49;
            r18 = r10.onContinue;
            r36 = r10.extras;
            r27[5] = r3;
            r27[6] = r3;
            r27[7] = r3;
            r27[8] = r3;
            r27[9] = r3;
            r27[10] = r3;
            r27[11] = r3;
            r27[12] = r3;
            r27[13] = r3;
            r27[14] = r3;
            r27[15] = r3;
            r27[16] = r3;
            r27[17] = r3;
            r27[18] = r3;
            r27[19] = r3;
            r27[20] = r3;
            r27[21] = r3;
            r27[22] = r3;
            r27[23] = r3;
            r27[24] = r3;
            r27[25] = r3;
            r27[26] = r3;
            r27[27] = r3;
            r27[28] = r3;
            r27[29] = r3;
            r27[30] = r3;
            r11 = r12[0];
            r10 = r12[1];
            r14 = r10[15];
            r14 = Reflect.apply(r11, r3, [r14]);
            r14 = r14.useTheme;
            r14 = Reflect.apply(r14, r3, []);
            r57 = r14.colors;
            r14 = H.pilot.codeexAppearance;
            r57 = Reflect.apply(r14, r3, [r57]);
            r14 = r10[27];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.useRetryFeedback;
            r14 = r13.clientMessageId;
            r14 = Reflect.apply(r15, r3, [r14]);
            r54 = r14.pending;
            r15 = r14.begin;
            r27[5] = r15;
            r14 = r14.finish;
            r27[6] = r14;
            r14 = r10[28];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.useForkInFlight;
            r14 = r13.seq;
            r4 = null;
            if (!(r14 == r4)) { block = 367; continue; }
            r14 = -1;
          case 367:
            r66 = Reflect.apply(r15, r3, [r68, r14]);
            r27[7] = r66;
            r15 = r12[3];
            r16 = r15.default;
            r14 = r16.useState;
            r8 = false;
            r16 = Reflect.apply(r14, r16, [r8]);
            r19 = r16;
            r14 = H.begin(r19);
            r16 = r19;
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r20 = r14;
            r6 = r20 === r3;
            r58 = void 0;
            if (r6) { block = 426; continue; }
            r58 = r16;
          case 426:
            r16 = void 0;
            if (r6) { block = 456; continue; }
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r20 = r14;
            r5 = r20 === r3;
            r16 = void 0;
            r6 = r5;
            if (r5) { block = 456; continue; }
            r16 = r19;
            r6 = r5;
          case 456:
            r27[8] = r16;
            if (r6) { block = 466; continue; }
            H.close(r14, false);
          case 466:
            r16 = r15.default;
            r14 = r16.useRef;
            r14 = Reflect.apply(r14, r16, [r8]);
            r27[9] = r14;
            r14 = r10[16];
            r14 = Reflect.apply(r11, r3, [r14]);
            r14 = r14.useT;
            r41 = Reflect.apply(r14, r3, []);
            r27[10] = r41;
            r14 = r15.useState;
            r16 = Reflect.apply(r14, r3, [r4]);
            r19 = r16;
            r14 = H.begin(r19);
            r16 = r19;
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r20 = r14;
            r6 = r20 === r3;
            r25 = void 0;
            if (r6) { block = 545; continue; }
            r25 = r16;
          case 545:
            r16 = void 0;
            if (r6) { block = 575; continue; }
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r20 = r14;
            r5 = r20 === r3;
            r16 = void 0;
            r6 = r5;
            if (r5) { block = 575; continue; }
            r16 = r19;
            r6 = r5;
          case 575:
            r27[11] = r16;
            if (r6) { block = 585; continue; }
            H.close(r14, false);
          case 585:
            r14 = r10[29];
            r14 = Reflect.apply(r11, r3, [r14]);
            r14 = r14.useComposerMenuAnchor;
            r28 = Reflect.apply(r14, r3, [r16]);
            r14 = r10[30];
            r14 = Reflect.apply(r11, r3, [r14]);
            r14 = r14.useReduceMotionPreference;
            r43 = Reflect.apply(r14, r3, []);
            r14 = r10[31];
            r14 = Reflect.apply(r11, r3, [r14]);
            r16 = r14.useUploadProgress;
            r14 = r13.clientMessageId;
            r47 = Reflect.apply(r16, r3, [r14]);
            r14 = r13.images;
            r42 = null;
            if (!r14) { block = 689; continue; }
            r14 = r13.images;
            r14 = r14.length;
            r0 = 0;
            r6 = r14 > r0;
            r42 = null;
            if (!r6) { block = 689; continue; }
            r42 = r13.images;
          case 689:
            r27[12] = r42;
            r14 = r13.unavailableImages;
            r38 = null;
            if (!r14) { block = 732; continue; }
            r14 = r13.unavailableImages;
            r14 = r14.length;
            r0 = 0;
            r6 = r14 > r0;
            r38 = null;
            if (!r6) { block = 732; continue; }
            r38 = r13.unavailableImages;
          case 732:
            r27[13] = r38;
            r16 = r13.role;
            r14 = "assistant";
            r6 = r16 === r14;
            r27[14] = r6;
            r14 = r13.text;
            r59 = "";
            r19 = r59;
            if (!(typeof r14 === "string")) { block = 778; continue; }
            r19 = r13.text;
          case 778:
            r14 = r10[32];
            r14 = Reflect.apply(r11, r3, [r14]);
            r20 = r14.useStreamReveal;
            r16 = r59;
            if (!r6) { block = 802; continue; }
            r16 = r68;
          case 802:
            r14 = r13.id;
            r61 = Reflect.apply(r20, r3, [r16, r14]);
            r14 = r10[33];
            r14 = Reflect.apply(r11, r3, [r14]);
            r16 = r14.useChunkedMarkdown;
            r60 = globalThis;
            r20 = H.globalValue("Boolean");
            r5 = r61 == r4;
            r14 = void 0;
            if (r5) { block = 850; continue; }
            r14 = r61.pending;
          case 850:
            r80 = Reflect.apply(r20, r3, [r14]);
            r78 = r61 !== r4;
            r82 = void 0;
            r81 = r19;
            r79 = r6;
            r14 = Reflect.apply(r16, r82, [r81, r80, r79, r78]);
            r64 = r14.shown;
            r16 = r14.pending;
            r19 = H.globalValue("Boolean");
            r5 = r61 == r4;
            r14 = void 0;
            if (r5) { block = 902; continue; }
            r14 = r61.pending;
          case 902:
            r14 = Reflect.apply(r19, r3, [r14]);
            if (r14) { block = 913; continue; }
            r14 = r16;
          case 913:
            r27[15] = r14;
            r19 = r15.default;
            r16 = r19.useRef;
            r22 = Reflect.apply(r16, r19, [r8]);
            if (!r21) { block = 946; continue; }
            if (r14) { block = 946; continue; }
            r5 = true;
            r22.current = r5;
          case 946:
            r19 = H.globalValue("Boolean");
            r16 = r21;
            if (!r16) { block = 972; continue; }
            r20 = !r14;
            if (!r14) { block = 969; continue; }
            r20 = r22.current;
          case 969:
            r16 = r20;
          case 972:
            r50 = Reflect.apply(r19, r3, [r16]);
            r16 = r15.useRef;
            r16 = Reflect.apply(r16, r3, [r17]);
            r27[16] = r16;
            r16.current = r17;
            r17 = r15.useEffect;
            r16 = [];
            r16[0] = r14;
            r16[1] = r6;
            r16[2] = r13;
            r14 = make28052(r27);
            r14 = Reflect.apply(r17, r3, [r14, r16]);
            r14 = r10[34];
            r14 = Reflect.apply(r11, r3, [r14]);
            r14 = r14.useChatImagePreview;
            r20 = Reflect.apply(r14, r3, []);
            r27[17] = r20;
            r17 = r15.useMemo;
            r14 = r13.producedFiles;
            r16 = [];
            r16[0] = r14;
            r14 = r13.presentedFiles;
            r16[1] = r14;
            r14 = make28053(r27);
            r17 = Reflect.apply(r17, r3, [r14, r16]);
            r14 = null;
            if (!r42) { block = 1131; continue; }
            r16 = r42[0];
            r16 = r16.attachmentId;
            if (!(r16 == r4)) { block = 1120; continue; }
            r19 = r42[0];
            r16 = r19.name;
          case 1120:
            if (!(r16 == r4)) { block = 1128; continue; }
            r16 = "image";
          case 1128:
            r14 = r16;
          case 1131:
            r19 = null;
            if (!r14) { block = 1149; continue; }
            r16 = "image";
            r19 = null;
            if (r14 === r16) { block = 1149; continue; }
            r19 = r14;
          case 1149:
            r27[18] = r19;
            r16 = r15.useState;
            r14 = make28054(r27);
            r14 = Reflect.apply(r16, r3, [r14]);
            r23 = r14;
            r16 = H.begin(r23);
            r14 = r23;
            step = H.next(r16); if (step) { r22 = step.value; } else { r16 = r22 = void 0; };
            r14 = r16;
            r5 = r14 === r3;
            r14 = void 0;
            if (r5) { block = 1196; continue; }
            r14 = r22;
          case 1196:
            r22 = void 0;
            if (r5) { block = 1226; continue; }
            step = H.next(r16); if (step) { r23 = step.value; } else { r16 = r23 = void 0; };
            r24 = r16;
            r7 = r24 === r3;
            r22 = void 0;
            r5 = r7;
            if (r7) { block = 1226; continue; }
            r22 = r23;
            r5 = r7;
          case 1226:
            r27[19] = r22;
            if (r5) { block = 1236; continue; }
            H.close(r16, false);
          case 1236:
            r16 = r10[37];
            r16 = Reflect.apply(r11, r3, [r16]);
            r16 = r16.useSettledMeasured;
            r0 = 0;
            r70 = Reflect.apply(r16, r3, [r0]);
            r27[20] = r70;
            r5 = r42 == r4;
            r24 = void 0;
            if (r5) { block = 1289; continue; }
            r16 = r42[0];
            r5 = r16 == r4;
            r24 = void 0;
            if (r5) { block = 1289; continue; }
            r24 = r16.width;
          case 1289:
            r27[21] = r24;
            r5 = r42 == r4;
            r16 = void 0;
            if (r5) { block = 1320; continue; }
            r22 = r42[0];
            r5 = r22 == r4;
            r16 = void 0;
            if (r5) { block = 1320; continue; }
            r16 = r22.height;
          case 1320:
            r27[22] = r16;
            r23 = r15.useMemo;
            r22 = [];
            r22[0] = r24;
            r22[1] = r16;
            r16 = make28055(r27);
            r16 = Reflect.apply(r23, r3, [r16, r22]);
            r27[23] = r16;
            r24 = r15.useEffect;
            r23 = [];
            r23[0] = r19;
            r22 = make28056(r27);
            r22 = Reflect.apply(r24, r3, [r22, r23]);
            r53 = r59;
            if (!r6) { block = 1470; continue; }
            r22 = r13.text;
            r53 = r59;
            if (!r22) { block = 1470; continue; }
            r53 = r59;
            if (!r21) { block = 1470; continue; }
            r21 = r13.seq;
            r5 = r21 != r4;
            r53 = r59;
            if (!r5) { block = 1470; continue; }
            r21 = r10[38];
            r21 = Reflect.apply(r11, r3, [r21]);
            r21 = r21.isDragDropSupported;
            r21 = Reflect.apply(r21, r3, []);
            r53 = r59;
            if (!r21) { block = 1470; continue; }
            r23 = r13.seq;
            r21 = H.globalValue("HermesInternal");
            r22 = r21.concat;
            r21 = "answer:";
            r53 = Reflect.apply(r22, r21, [r23]);
          case 1470:
            r27[24] = r53;
            r21 = r15.useRef;
            r22 = Reflect.apply(r21, r3, [r59]);
            r27[25] = r22;
            r23 = r13.text;
            r21 = r59;
            if (!(typeof r23 === "string")) { block = 1509; continue; }
            r21 = r13.text;
          case 1509:
            r22.current = r21;
            r21 = r15.useRef;
            r21 = Reflect.apply(r21, r3, [r4]);
            r27[26] = r21;
            r24 = r15.default;
            r23 = r24.useCallback;
            r22 = [];
            r22[0] = r53;
            r21 = make28057(r27);
            r52 = Reflect.apply(r23, r24, [r21, r22]);
            r23 = r15.useEffect;
            r22 = [];
            r22[0] = r53;
            r21 = make28058(r27);
            r21 = Reflect.apply(r23, r3, [r21, r22]);
            r21 = "chat.bubble.image";
            r21 = Reflect.apply(r41, r3, [r21]);
            r27[27] = r21;
            r23 = r15.useMemo;
            r22 = [];
            r22[0] = r42;
            r22[1] = r38;
            r22[2] = r21;
            r21 = make28059(r27);
            r74 = Reflect.apply(r23, r3, [r21, r22]);
            r23 = r15.default;
            r22 = r23.useCallback;
            r21 = [];
            r21[0] = r20;
            r20 = make28060(r27);
            r62 = Reflect.apply(r22, r23, [r20, r21]);
            r5 = r42 == r4;
            r21 = void 0;
            if (r5) { block = 1670; continue; }
            r21 = r42.length;
          case 1670:
            if (!(r21 == r4)) { block = 1676; continue; }
            r21 = 0;
          case 1676:
            r5 = r38 == r4;
            r20 = void 0;
            if (r5) { block = 1690; continue; }
            r20 = r38.length;
          case 1690:
            if (!(r20 == r4)) { block = 1696; continue; }
            r20 = 0;
          case 1696:
            r20 = r21 + r20;
            r1 = 1;
            r5 = r20 === r1;
            r27[28] = r5;
            r22 = r15.default;
            r21 = r22.useCallback;
            r20 = [];
            r20[0] = r16;
            r20[1] = r19;
            r19 = make28061(r27);
            r71 = Reflect.apply(r21, r22, [r19, r20]);
            r69 = r16;
            if (!(r69 == r4)) { block = 1754; continue; }
            r69 = r14;
          case 1754:
            r27[29] = r69;
            r19 = r15.useMemo;
            r16 = [];
            r16[0] = r5;
            r7 = r69 == r4;
            r14 = void 0;
            if (r7) { block = 1785; continue; }
            r14 = r69.width;
          case 1785:
            r16[1] = r14;
            r7 = r69 == r4;
            r20 = void 0;
            if (r7) { block = 1803; continue; }
            r20 = r69.height;
          case 1803:
            r14 = make28062(r27);
            r16[2] = r20;
            r73 = Reflect.apply(r19, r3, [r14, r16]);
            r27[30] = r73;
            r19 = r15.useMemo;
            r16 = [];
            r16[0] = r73;
            r7 = r69 == r4;
            r14 = void 0;
            if (r7) { block = 1849; continue; }
            r14 = r69.width;
          case 1849:
            r16[1] = r14;
            r7 = r69 == r4;
            r20 = void 0;
            if (r7) { block = 1867; continue; }
            r20 = r69.height;
          case 1867:
            r14 = make28063(r27);
            r16[2] = r20;
            r72 = Reflect.apply(r19, r3, [r14, r16]);
            r45 = r13.voice;
            r23 = r13.text;
            r20 = H.scope(env);
            r20[0] = r45;
            r20[1] = r23;
            r20[2] = r3;
            r14 = r10[14];
            r14 = Reflect.apply(r11, r3, [r14]);
            r14 = r14.c;
            r2 = 4;
            r22 = Reflect.apply(r14, r3, [r2]);
            r14 = r15.useState;
            r14 = Reflect.apply(r14, r3, [r3]);
            r21 = r14;
            r16 = H.begin(r21);
            r14 = r21;
            step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
            r14 = r16;
            r7 = r14 === r3;
            r14 = void 0;
            if (r7) { block = 1968; continue; }
            r14 = r19;
          case 1968:
            r19 = void 0;
            if (r7) { block = 1998; continue; }
            step = H.next(r16); if (step) { r21 = step.value; } else { r16 = r21 = void 0; };
            r24 = r16;
            r9 = r24 === r3;
            r19 = void 0;
            r7 = r9;
            if (r9) { block = 1998; continue; }
            r19 = r21;
            r7 = r9;
          case 1998:
            r20[2] = r19;
            if (r7) { block = 2008; continue; }
            H.close(r16, false);
          case 2008:
            r16 = r22[0];
            if (!(r16 === r23)) { block = 2034; continue; }
            r16 = r22[1];
            if (!(r16 === r45)) { block = 2034; continue; }
            r19 = r22[2];
            r16 = r22[3];
            block = 2079; continue;
          case 2034:
            r20 = make28041(r20);
            r21 = [];
            r21[0] = r45;
            r21[1] = r23;
            r22[r0] = r23;
            r22[r1] = r45;
            r1 = 2;
            r22[r1] = r20;
            r1 = 3;
            r22[r1] = r21;
            r16 = r21;
            r19 = r20;
          case 2079:
            r15 = r15.useEffect;
            r15 = Reflect.apply(r15, r3, [r19, r16]);
            if (!(r45 == r4)) { block = 2097; continue; }
            r45 = r14;
          case 2097:
            r15 = H.globalValue("Boolean");
            r7 = r36 == r4;
            r14 = void 0;
            if (r7) { block = 2118; continue; }
            r14 = r36.hideRemoteActions;
          case 2118:
            r19 = Reflect.apply(r15, r3, [r14]);
            r15 = r13.kind;
            r14 = "retry";
            if (r15 === r14) { block = 7049; continue; }
            r15 = r13.kind;
            r14 = "turn-error";
            if (r15 === r14) { block = 6995; continue; }
            r15 = r13.kind;
            r14 = "max-tokens";
            if (r15 === r14) { block = 6945; continue; }
            r15 = r13.kind;
            r14 = "command";
            if (r15 === r14) { block = 6903; continue; }
            r15 = r13.kind;
            r14 = "wake";
            if (r15 === r14) { block = 6861; continue; }
            r14 = r13.text;
            r40 = r59;
            if (!(typeof r14 === "string")) { block = 2253; continue; }
            r14 = r10[20];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.stripVoiceNoteHeader;
            r14 = r13.text;
            r15 = Reflect.apply(r15, r3, [r14]);
            r14 = r15.trim;
            r40 = Reflect.apply(r14, r15, []);
          case 2253:
            r14 = r13.usage;
            r76 = null;
            if (!r14) { block = 2306; continue; }
            r14 = r10[40];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.billedInputTokens;
            r14 = r13.usage;
            r15 = Reflect.apply(r15, r3, [r14]);
            r14 = r13.usage;
            r14 = r14.outputTokens;
            r76 = r15 + r14;
          case 2306:
            r24 = r12[12];
            r16 = r24.jsx;
            r14 = r10[41];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.ChatFileMentionsProvider;
            r14 = {files: null, children: null};
            r14.files = r17;
            r21 = r24.jsxs;
            r48 = r12[4];
            r20 = r48.View;
            r55 = r12[22];
            r17 = r55.bubbleRow;
            r22 = [];
            r22[0] = r17;
            r23 = r13.role;
            r17 = "user";
            if (r23 === r17) { block = 2393; continue; }
            r23 = r55.rowAssistant;
            block = 2399; continue;
          case 2393:
            r23 = r55.rowUser;
          case 2399:
            r17 = {style: null, children: null};
            r22[1] = r23;
            r17.style = r22;
            r26 = r24.jsxs;
            r23 = r48.View;
            if (r6) { block = 2434; continue; }
            r29 = r55.userMessageStack;
            block = 2440; continue;
          case 2434:
            r29 = r55.assistantMessageStack;
          case 2440:
            r22 = {style: null, children: null};
            r22.style = r29;
            r7 = r36 == r4;
            r30 = void 0;
            if (r7) { block = 2465; continue; }
            r30 = r36.header;
          case 2465:
            r29 = [];
            r29[0] = r30;
            if (r42) { block = 2484; continue; }
            r30 = null;
            if (!r38) { block = 2694; continue; }
          case 2484:
            r35 = r24.jsx;
            if (r6) { block = 2633; continue; }
            r32 = r48.View;
            r31 = {style: null, onLayout: null, children: null};
            r33 = r55.attachmentRow;
            r31.style = r33;
            r33 = make28064(r27);
            r31.onLayout = r33;
            r56 = r24.jsx;
            r33 = r12[8];
            r51 = r33.default;
            r33 = {entries: null, box: null, fill: null, availableWidth: null, align: "end", onSize: null, hideUntilSize: null, onPressImage: null, onRetryImage: null, singleUnavailableStyle: null};
            r33.entries = r74;
            r33.box = r73;
            r33.fill = r72;
            r70 = r70.value;
            r33.availableWidth = r70;
            r70 = void 0;
            if (!r5) { block = 2582; continue; }
            r70 = r71;
          case 2582:
            r33.onSize = r70;
            if (!r5) { block = 2593; continue; }
            r5 = r69 === r4;
          case 2593:
            r33.hideUntilSize = r5;
            r33.onPressImage = r62;
            r33.onRetryImage = r37;
            r62 = r55.attachmentSingleUnavailable;
            r33.singleUnavailableStyle = r62;
            r33 = Reflect.apply(r56, r3, [r51, r33]);
            r31.children = r33;
            r31 = Reflect.apply(r35, r3, [r32, r31]);
            block = 2691; continue;
          case 2633:
            r32 = r12[9];
            r33 = r32.default;
            if (!(r42 == r4)) { block = 2648; continue; }
            r42 = void 0;
          case 2648:
            r32 = {images: null, unavailableImages: null, onRetryImage: null, turn: null};
            r32.images = r42;
            if (!(r38 == r4)) { block = 2668; continue; }
            r38 = void 0;
          case 2668:
            r32.unavailableImages = r38;
            r32.onRetryImage = r37;
            r37 = r13.turn;
            r32.turn = r37;
            r31 = Reflect.apply(r35, r3, [r33, r32]);
          case 2691:
            r30 = r31;
          case 2694:
            r29[1] = r30;
            r31 = r13.text;
            r30 = null;
            if (!r31) { block = 3963; continue; }
            r33 = r24.jsxs;
            r32 = r48.View;
            r31 = r55.msgCard;
            r35 = [];
            r35[0] = r31;
            if (r6) { block = 2746; continue; }
            r31 = r55.userCard;
            block = 2752; continue;
          case 2746:
            r31 = r55.assistantCard;
          case 2752:
            r35[1] = r31;
            r37 = !r6;
            if (r6) { block = 2772; continue; }
            r31 = H.pilot.codeexUserBubble;
            r37 = Reflect.apply(r31, r3, [r57]);
          case 2772:
            r31 = {style: null, children: null};
            r35[2] = r37;
            r31.style = r35;
            r37 = null;
            if (!r45) { block = 2836; continue; }
            r37 = null;
            if (r6) { block = 2836; continue; }
            r42 = r24.jsx;
            r38 = r12[18];
            r35 = {voice: null, text: null};
            r35.voice = r45;
            r45 = r13.text;
            if (r45) { block = 2826; continue; }
            r45 = r59;
          case 2826:
            r35.text = r45;
            r37 = Reflect.apply(r42, r3, [r38, r35]);
          case 2836:
            r35 = [];
            r35[0] = r37;
            r38 = r13.text;
            r37 = null;
            if (!r38) { block = 3011; continue; }
            r51 = r24.jsx;
            if (r6) { block = 2896; continue; }
            r42 = r12[21];
            r38 = {text: null, highlight: null};
            r45 = r13.text;
            r38.text = r45;
            r38.highlight = r65;
            r38 = Reflect.apply(r51, r3, [r42, r38]);
            block = 3008; continue;
          case 2896:
            r42 = r10[42];
            r42 = Reflect.apply(r11, r3, [r42]);
            r45 = r42.AnswerTextStyleProvider;
            r62 = r24.jsx;
            if (r65) { block = 2963; continue; }
            r42 = r12[7];
            r56 = r42.LiveStreamBody;
            r42 = {sessionId: null, fallback: null, live: null, revealed: null};
            r42.sessionId = r68;
            r42.fallback = r64;
            r42.live = r67;
            r42.revealed = r61;
            r56 = Reflect.apply(r62, r3, [r56, r42]);
            block = 2992; continue;
          case 2963:
            r42 = r12[5];
            r61 = r42.default;
            r42 = {highlight: null, children: null};
            r42.highlight = r65;
            r42.children = r64;
            r56 = Reflect.apply(r62, r3, [r61, r42]);
          case 2992:
            r42 = {children: null};
            r42.children = r56;
            r38 = Reflect.apply(r51, r3, [r45, r42]);
          case 3008:
            r37 = r38;
          case 3011:
            r35[1] = r37;
            r37 = null;
            if (!r6) { block = 3949; continue; }
            r38 = r13.text;
            r37 = null;
            if (!r38) { block = 3949; continue; }
            r45 = r24.jsx;
            r38 = r10[43];
            r38 = Reflect.apply(r11, r3, [r38]);
            r42 = r38.SpringFold;
            r38 = {open: null, instant: null, children: null};
            r38.open = r50;
            r38.instant = r46;
            r51 = r24.jsx;
            r50 = r48.View;
            r46 = {ref: null, collapsable: false, accessibilityHint: null, children: null};
            r46.ref = r52;
            r52 = void 0;
            if (!r53) { block = 3112; continue; }
            r53 = "chat.drag.sourceA11y";
            r52 = Reflect.apply(r41, r3, [r53]);
          case 3112:
            r46.accessibilityHint = r52;
            r56 = r24.jsxs;
            r53 = r48.View;
            r52 = {style: null, children: null};
            r61 = r55.actionRow;
            r52.style = r61;
            r62 = null;
            if (r19) { block = 3185; continue; }
            r65 = r24.jsx;
            r64 = r12[16];
            r61 = {text: null, accessibilityLabel: null};
            r61.text = r40;
            r67 = "chat.bubble.copyAnswer";
            r67 = Reflect.apply(r41, r3, [r67]);
            r61.accessibilityLabel = r67;
            r62 = Reflect.apply(r65, r3, [r64, r61]);
          case 3185:
            r61 = [];
            r61[0] = r62;
            r62 = null;
            if (r19) { block = 3266; continue; }
            r62 = null;
            if (!r34) { block = 3266; continue; }
            r67 = r24.jsx;
            r64 = r10[44];
            r64 = Reflect.apply(r11, r3, [r64]);
            r65 = r64.MessageBookmarkMenu;
            r64 = {save: null, remove: null, bookmarked: null};
            r68 = make28065(r27);
            r64.save = r68;
            r68 = void 0;
            if (!r44) { block = 3252; continue; }
            r68 = make28066(r27);
          case 3252:
            r64.remove = r68;
            r64.bookmarked = r39;
            r62 = Reflect.apply(r67, r3, [r65, r64]);
          case 3266:
            r61[1] = r62;
            if (!r19) { block = 3296; continue; }
            r5 = r36 == r4;
            r64 = void 0;
            if (r5) { block = 3288; continue; }
            r64 = r36.keepFork;
          case 3288:
            r62 = null;
            if (!r64) { block = 3470; continue; }
          case 3296:
            r62 = null;
            if (!r63) { block = 3470; continue; }
            r65 = r24.jsx;
            r64 = r48.TouchableOpacity;
            r63 = {style: null, disabled: null, accessibilityRole: "button", accessibilityState: null, hitSlop: 8, onPress: null, accessibilityLabel: null, children: null};
            r67 = r55.iconButton;
            r63.style = r67;
            r63.disabled = r66;
            r67 = {busy: null, disabled: null};
            r67.busy = r66;
            r67.disabled = r66;
            r63.accessibilityState = r67;
            r67 = make28067(r27);
            r63.onPress = r67;
            r67 = "chat.bubble.createBranch";
            r67 = Reflect.apply(r41, r3, [r67]);
            r63.accessibilityLabel = r67;
            r69 = r24.jsx;
            if (r66) { block = 3429; continue; }
            r66 = r10[19];
            r66 = Reflect.apply(r11, r3, [r66]);
            r67 = r66.IconBranchOutline16;
            r66 = {size: 16, color: null};
            r68 = r57.textSecondary;
            r66.color = r68;
            r66 = Reflect.apply(r69, r3, [r67, r66]);
            block = 3460; continue;
          case 3429:
            r68 = r48.ActivityIndicator;
            r67 = {size: "small", color: null};
            r70 = r57.textSecondary;
            r67.color = r70;
            r66 = Reflect.apply(r69, r3, [r68, r67]);
          case 3460:
            r63.children = r66;
            r62 = Reflect.apply(r65, r3, [r64, r63]);
          case 3470:
            r61[2] = r62;
            r5 = r36 == r4;
            r62 = void 0;
            if (r5) { block = 3489; continue; }
            r62 = r36.actions;
          case 3489:
            r61[3] = r62;
            r62 = null;
            if (r76 === r4) { block = 3817; continue; }
            r63 = r13.usage;
            r62 = null;
            if (!r63) { block = 3817; continue; }
            r65 = r24.jsx;
            r64 = r48.View;
            r63 = {ref: null, onLayout: null, collapsable: false, children: null};
            r66 = r28.ref;
            r63.ref = r66;
            r66 = r28.onLayout;
            r63.onLayout = r66;
            r68 = r24.jsxs;
            r67 = r48.Pressable;
            r66 = {onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r69 = r28.onPress;
            r66.onPress = r69;
            r69 = {tokens: null};
            r70 = r10[18];
            r70 = Reflect.apply(r11, r3, [r70]);
            r70 = r70.formatTokens;
            r70 = Reflect.apply(r70, r3, [r76]);
            r69.tokens = r70;
            r74 = "chat.stats.usageTokens";
            r69 = Reflect.apply(r41, r3, [r74, r69]);
            r66.accessibilityLabel = r69;
            r69 = r55.usagePill;
            r66.style = r69;
            r71 = r24.jsx;
            r69 = r10[45];
            r69 = Reflect.apply(r11, r3, [r69]);
            r70 = r69.GenuiIconGlyph;
            r69 = {name: "Storage", size: 13, color: null};
            r72 = r57.textMuted;
            r69.color = r72;
            r70 = Reflect.apply(r71, r3, [r70, r69]);
            r69 = [];
            r69[0] = r70;
            r72 = r24.jsx;
            r70 = r12[11];
            r71 = r70.default;
            r70 = {style: null, children: null};
            r75 = r55.actionMeta;
            r73 = [];
            r73[0] = r75;
            r75 = {color: null};
            r77 = r57.textMuted;
            r75.color = r77;
            r73[1] = r75;
            r70.style = r73;
            r73 = {tokens: null};
            r75 = r10[18];
            r75 = Reflect.apply(r11, r3, [r75]);
            r75 = r75.formatTokens;
            r75 = Reflect.apply(r75, r3, [r76]);
            r73.tokens = r75;
            r73 = Reflect.apply(r41, r3, [r74, r73]);
            r70.children = r73;
            r70 = Reflect.apply(r72, r3, [r71, r70]);
            r69[1] = r70;
            r66.children = r69;
            r66 = Reflect.apply(r68, r3, [r67, r66]);
            r63.children = r66;
            r62 = Reflect.apply(r65, r3, [r64, r63]);
          case 3817:
            r61[4] = r62;
            r64 = r24.jsx;
            r62 = r12[11];
            r63 = r62.default;
            r62 = {style: null, children: null};
            r66 = r55.actionMeta;
            r65 = [];
            r65[0] = r66;
            r66 = {color: null};
            r67 = r57.textMuted;
            r66.color = r67;
            r65[1] = r66;
            r62.style = r65;
            r65 = r10[46];
            r65 = Reflect.apply(r11, r3, [r65]);
            r66 = r65.formatMessageClock;
            r65 = r13.time;
            r65 = Reflect.apply(r66, r3, [r65, r41]);
            r62.children = r65;
            r62 = Reflect.apply(r64, r3, [r63, r62]);
            r61[5] = r62;
            r52.children = r61;
            r52 = Reflect.apply(r56, r3, [r53, r52]);
            r46.children = r52;
            r46 = Reflect.apply(r51, r3, [r50, r46]);
            r38.children = r46;
            r37 = Reflect.apply(r45, r3, [r42, r38]);
          case 3949:
            r35[2] = r37;
            r31.children = r35;
            r30 = Reflect.apply(r33, r3, [r32, r31]);
          case 3963:
            r29[2] = r30;
            r30 = null;
            if (!r6) { block = 4158; continue; }
            r31 = r13.text;
            r30 = null;
            if (r31) { block = 4158; continue; }
            r5 = r36 == r4;
            r31 = void 0;
            if (r5) { block = 4003; continue; }
            r31 = r36.actions;
          case 4003:
            if (r31) { block = 4022; continue; }
            r30 = null;
            if (!r34) { block = 4158; continue; }
            r30 = null;
            if (r19) { block = 4158; continue; }
          case 4022:
            r33 = r24.jsxs;
            r32 = r48.View;
            r31 = {style: null, children: null};
            r35 = r55.actionRow;
            r31.style = r35;
            r37 = null;
            if (r19) { block = 4121; continue; }
            r37 = null;
            if (!r34) { block = 4121; continue; }
            r42 = r24.jsx;
            r35 = r10[44];
            r35 = Reflect.apply(r11, r3, [r35]);
            r38 = r35.MessageBookmarkMenu;
            r35 = {save: null, remove: null, bookmarked: null};
            r45 = make28068(r27);
            r35.save = r45;
            r45 = void 0;
            if (!r44) { block = 4107; continue; }
            r45 = make28069(r27);
          case 4107:
            r35.remove = r45;
            r35.bookmarked = r39;
            r37 = Reflect.apply(r42, r3, [r38, r35]);
          case 4121:
            r35 = [];
            r35[0] = r37;
            r5 = r36 == r4;
            r37 = void 0;
            if (r5) { block = 4144; continue; }
            r37 = r36.actions;
          case 4144:
            r35[1] = r37;
            r31.children = r35;
            r30 = Reflect.apply(r33, r3, [r32, r31]);
          case 4158:
            r29[3] = r30;
            r30 = null;
            if (r6) { block = 6724; continue; }
            r6 = r36 == r4;
            r31 = void 0;
            if (r6) { block = 4185; continue; }
            r31 = r36.actions;
          case 4185:
            if (r31) { block = 4237; continue; }
            r31 = r13.pending;
            if (r31) { block = 4237; continue; }
            r30 = null;
            if (r19) { block = 6724; continue; }
            r31 = H.globalValue("Boolean");
            r31 = Reflect.apply(r31, r3, [r40]);
            if (r31) { block = 4237; continue; }
            r31 = H.globalValue("Boolean");
            r31 = Reflect.apply(r31, r3, [r34]);
            r30 = null;
            if (!r31) { block = 6724; continue; }
          case 4237:
            r33 = r24.jsxs;
            r32 = r48.View;
            r31 = {style: null, children: null};
            r35 = r55.userActionRow;
            r31.style = r35;
            r35 = null;
            if (r19) { block = 4336; continue; }
            r35 = null;
            if (!r34) { block = 4336; continue; }
            r38 = r24.jsx;
            r34 = r10[44];
            r34 = Reflect.apply(r11, r3, [r34]);
            r37 = r34.MessageBookmarkMenu;
            r34 = {save: null, remove: null, bookmarked: null};
            r42 = make28070(r27);
            r34.save = r42;
            r42 = void 0;
            if (!r44) { block = 4322; continue; }
            r42 = make28071(r27);
          case 4322:
            r34.remove = r42;
            r34.bookmarked = r39;
            r35 = Reflect.apply(r38, r3, [r37, r34]);
          case 4336:
            r34 = [];
            r34[0] = r35;
            r37 = r13.pending;
            r35 = null;
            if (!r37) { block = 6639; continue; }
            r42 = r24.jsx;
            r38 = r12[6];
            r37 = r38.default;
            r39 = r37.View;
            r37 = void 0;
            if (!(r43 === r8)) { block = 4402; continue; }
            r43 = r38.FadeIn;
            r38 = r43.duration;
            r8 = r12[15];
            r37 = Reflect.apply(r38, r43, [r8]);
          case 4402:
            r38 = {entering: null, children: null};
            r38.entering = r37;
            r43 = r13.pendingState;
            r37 = "waiting";
            if (r43 === r37) { block = 6239; continue; }
            r43 = r13.pendingState;
            r37 = "failed";
            if (r43 === r37) { block = 5733; continue; }
            r43 = r13.pendingState;
            r37 = "delivered";
            if (r43 === r37) { block = 5542; continue; }
            r43 = r13.pendingState;
            r37 = "taken";
            if (r43 === r37) { block = 5351; continue; }
            r8 = r47 == r4;
            r37 = void 0;
            if (r8) { block = 4497; continue; }
            r37 = r47.waiting;
          case 4497:
            r45 = r24.jsxs;
            r44 = r48.View;
            r43 = {style: null, accessibilityLabel: null, children: null};
            r46 = r55.pendingRow;
            r43.style = r46;
            if (r37) { block = 4888; continue; }
            r46 = r13.pendingState;
            r37 = "chat.bubble.sendingA11y";
            r56 = "confirming";
            if (!(r46 === r56)) { block = 4557; continue; }
            r37 = "chat.bubble.confirmingA11y";
          case 4557:
            r37 = Reflect.apply(r41, r3, [r37]);
            r43.accessibilityLabel = r37;
            r50 = r24.jsx;
            r46 = r48.ActivityIndicator;
            r37 = {size: "small", color: null};
            r51 = r57.textSecondary;
            r37.color = r51;
            r46 = Reflect.apply(r50, r3, [r46, r37]);
            r37 = [];
            r37[0] = r46;
            r51 = r24.jsxs;
            r46 = r12[11];
            r50 = r46.default;
            r46 = {style: null, children: null};
            r53 = r55.pendingText;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r61 = r57.textSecondary;
            r53.color = r61;
            r52[1] = r53;
            r46.style = r52;
            r53 = r13.pendingState;
            r52 = "chat.bubble.sending";
            if (!(r53 === r56)) { block = 4685; continue; }
            r52 = "chat.bubble.confirming";
          case 4685:
            r53 = Reflect.apply(r41, r3, [r52]);
            r52 = [];
            r52[0] = r53;
            r53 = r59;
            if (!r47) { block = 4855; continue; }
            r56 = r47.totalBytes;
            if (r56) { block = 4750; continue; }
            r63 = r47.done;
            r62 = r47.total;
            r56 = H.globalValue("HermesInternal");
            r61 = r56.concat;
            r56 = "/";
            r62 = Reflect.apply(r61, r59, [r63, r56, r62]);
            block = 4835; continue;
          case 4750:
            r63 = H.globalValue("Math");
            r61 = r63.min;
            r64 = H.globalValue("Math");
            r56 = r64.round;
            r66 = r47.sentBytes;
            if (!(r66 == r4)) { block = 4784; continue; }
            r66 = 0;
          case 4784:
            r65 = r47.totalBytes;
            r65 = r66 / r65;
            r1 = 100;
            r2 = r65 * r1;
            r56 = Reflect.apply(r56, r64, [r2]);
            r63 = Reflect.apply(r61, r63, [r1, r56]);
            r56 = H.globalValue("HermesInternal");
            r61 = r56.concat;
            r56 = "%";
            r62 = Reflect.apply(r61, r59, [r63, r56]);
          case 4835:
            r56 = H.globalValue("HermesInternal");
            r61 = r56.concat;
            r56 = " ";
            r53 = Reflect.apply(r61, r56, [r62]);
          case 4855:
            r52[1] = r53;
            r46.children = r52;
            r46 = Reflect.apply(r51, r3, [r50, r46]);
            r37[1] = r46;
            r43.children = r37;
            r37 = Reflect.apply(r45, r3, [r44, r43]);
            block = 5346; continue;
          case 4888:
            r46 = "chat.bubble.uploadWaitingA11y";
            r46 = Reflect.apply(r41, r3, [r46]);
            r43.accessibilityLabel = r46;
            r51 = r24.jsx;
            r46 = r10[19];
            r46 = Reflect.apply(r11, r3, [r46]);
            r50 = r46.IconClockOutline16;
            r46 = {size: 13, color: null};
            r52 = r57.textSecondary;
            r46.color = r52;
            r50 = Reflect.apply(r51, r3, [r50, r46]);
            r46 = [];
            r46[0] = r50;
            r52 = r24.jsxs;
            r53 = r12[11];
            r51 = r53.default;
            r50 = {style: null, children: null};
            r61 = r55.pendingText;
            r56 = [];
            r56[0] = r61;
            r61 = {color: null};
            r62 = r57.textSecondary;
            r61.color = r62;
            r56[1] = r61;
            r50.style = r56;
            r56 = "chat.bubble.waiting";
            r61 = Reflect.apply(r41, r3, [r56]);
            r56 = [];
            r56[0] = r61;
            r61 = r47.totalBytes;
            if (!r61) { block = 5129; continue; }
            r63 = H.globalValue("Math");
            r62 = r63.min;
            r64 = H.globalValue("Math");
            r61 = r64.round;
            r66 = r47.sentBytes;
            if (!(r66 == r4)) { block = 5071; continue; }
            r66 = 0;
          case 5071:
            r65 = r47.totalBytes;
            r65 = r66 / r65;
            r0 = 100;
            r0 = r65 * r0;
            r61 = Reflect.apply(r61, r64, [r0]);
            r0 = 99;
            r63 = Reflect.apply(r62, r63, [r0, r61]);
            r60 = H.globalValue("HermesInternal");
            r62 = r60.concat;
            r61 = "%";
            r60 = " ";
            r59 = Reflect.apply(r62, r60, [r63, r61]);
          case 5129:
            r56[1] = r59;
            r50.children = r56;
            r50 = Reflect.apply(r52, r3, [r51, r50]);
            r46[1] = r50;
            r50 = r47.wakeable;
            r47 = null;
            if (!r50) { block = 5332; continue; }
            r52 = r24.jsx;
            r51 = r48.TouchableOpacity;
            r50 = {style: null, disabled: null, accessibilityState: null, onPress: null, accessibilityLabel: null, children: null};
            r56 = r55.resendButton;
            r50.style = r56;
            r50.disabled = r54;
            r56 = {busy: null, disabled: null};
            r56.busy = r54;
            r56.disabled = r54;
            r50.accessibilityState = r56;
            r56 = make28075(r27);
            r50.onPress = r56;
            r56 = "chat.bubble.retryNowA11y";
            r56 = Reflect.apply(r41, r3, [r56]);
            r50.accessibilityLabel = r56;
            r59 = r24.jsx;
            r56 = r53.default;
            r53 = {style: null, children: null};
            r61 = r55.resendText;
            r60 = [];
            r60[0] = r61;
            r61 = {color: null};
            r62 = r57.accent;
            r61.color = r62;
            r60[1] = r61;
            r53.style = r60;
            if (r54) { block = 5303; continue; }
            r60 = "chat.bubble.retryNow";
            r60 = Reflect.apply(r41, r3, [r60]);
            block = 5312; continue;
          case 5303:
            r61 = "common.retrying";
            r60 = Reflect.apply(r41, r3, [r61]);
          case 5312:
            r53.children = r60;
            r53 = Reflect.apply(r59, r3, [r56, r53]);
            r50.children = r53;
            r47 = Reflect.apply(r52, r3, [r51, r50]);
          case 5332:
            r46[2] = r47;
            r43.children = r46;
            r37 = Reflect.apply(r45, r3, [r44, r43]);
          case 5346:
            block = 5537; continue;
          case 5351:
            r45 = r24.jsxs;
            r44 = r48.View;
            r43 = {style: null, accessibilityLabel: null, children: null};
            r46 = r55.pendingRow;
            r43.style = r46;
            r46 = "chat.bubble.takenA11y";
            r46 = Reflect.apply(r41, r3, [r46]);
            r43.accessibilityLabel = r46;
            r50 = r24.jsx;
            r46 = r10[19];
            r46 = Reflect.apply(r11, r3, [r46]);
            r47 = r46.IconCheckOutline16;
            r46 = {size: 13, color: null};
            r51 = r57.textSecondary;
            r46.color = r51;
            r47 = Reflect.apply(r50, r3, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r51 = r24.jsx;
            r47 = r12[11];
            r50 = r47.default;
            r47 = {style: null, children: null};
            r53 = r55.pendingText;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r56 = r57.textSecondary;
            r53.color = r56;
            r52[1] = r53;
            r47.style = r52;
            r52 = "chat.bubble.taken";
            r52 = Reflect.apply(r41, r3, [r52]);
            r47.children = r52;
            r47 = Reflect.apply(r51, r3, [r50, r47]);
            r46[1] = r47;
            r43.children = r46;
            r37 = Reflect.apply(r45, r3, [r44, r43]);
          case 5537:
            block = 5728; continue;
          case 5542:
            r45 = r24.jsxs;
            r44 = r48.View;
            r43 = {style: null, accessibilityLabel: null, children: null};
            r46 = r55.pendingRow;
            r43.style = r46;
            r46 = "chat.bubble.sentA11y";
            r46 = Reflect.apply(r41, r3, [r46]);
            r43.accessibilityLabel = r46;
            r50 = r24.jsx;
            r46 = r10[19];
            r46 = Reflect.apply(r11, r3, [r46]);
            r47 = r46.IconCheckOutline16;
            r46 = {size: 13, color: null};
            r51 = r57.textSecondary;
            r46.color = r51;
            r47 = Reflect.apply(r50, r3, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r51 = r24.jsx;
            r47 = r12[11];
            r50 = r47.default;
            r47 = {style: null, children: null};
            r53 = r55.pendingText;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r56 = r57.textSecondary;
            r53.color = r56;
            r52[1] = r53;
            r47.style = r52;
            r52 = "chat.bubble.sent";
            r52 = Reflect.apply(r41, r3, [r52]);
            r47.children = r52;
            r47 = Reflect.apply(r51, r3, [r50, r47]);
            r46[1] = r47;
            r43.children = r46;
            r37 = Reflect.apply(r45, r3, [r44, r43]);
          case 5728:
            block = 6234; continue;
          case 5733:
            r45 = r24.jsxs;
            r44 = r48.View;
            r43 = {style: null, accessibilityLabel: null, children: null};
            r46 = r55.pendingRow;
            r43.style = r46;
            r46 = "chat.bubble.sendFailedA11y";
            r46 = Reflect.apply(r41, r3, [r46]);
            r43.accessibilityLabel = r46;
            r50 = r24.jsx;
            r46 = r10[19];
            r46 = Reflect.apply(r11, r3, [r46]);
            r47 = r46.IconWarningOutline16;
            r46 = {size: 13, color: null};
            r51 = r57.danger;
            r46.color = r51;
            r47 = Reflect.apply(r50, r3, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r51 = r24.jsx;
            r52 = r12[11];
            r50 = r52.default;
            r47 = {style: null, children: null};
            r56 = r55.pendingText;
            r53 = [];
            r53[0] = r56;
            r56 = {color: null};
            r59 = r57.danger;
            r56.color = r59;
            r53[1] = r56;
            r47.style = r53;
            r53 = "chat.bubble.sendFailed";
            r53 = Reflect.apply(r41, r3, [r53]);
            r47.children = r53;
            r47 = Reflect.apply(r51, r3, [r50, r47]);
            r46[1] = r47;
            r50 = r13.pendingError;
            r47 = null;
            if (!r50) { block = 6015; continue; }
            r53 = r24.jsx;
            r51 = r52.default;
            r50 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", onPress: null, children: null};
            r59 = r55.pendingText;
            r56 = [];
            r56[0] = r59;
            r59 = r55.pendingError;
            r56[1] = r59;
            r59 = {color: null};
            r60 = r57.danger;
            r59.color = r60;
            r56[2] = r59;
            r50.style = r56;
            r56 = make28073(r27);
            r50.onPress = r56;
            r56 = r13.pendingError;
            r50.children = r56;
            r47 = Reflect.apply(r53, r3, [r51, r50]);
          case 6015:
            r46[2] = r47;
            r47 = null;
            if (r19) { block = 6220; continue; }
            r47 = null;
            if (!r49) { block = 6220; continue; }
            r49 = r13.clientMessageId;
            r47 = null;
            if (!r49) { block = 6220; continue; }
            r51 = r24.jsx;
            r50 = r48.TouchableOpacity;
            r49 = {style: null, disabled: null, accessibilityState: null, onPress: null, accessibilityLabel: null, children: null};
            r53 = r55.resendButton;
            r49.style = r53;
            r49.disabled = r58;
            r53 = {busy: null, disabled: null};
            r53.busy = r58;
            r53.disabled = r58;
            r49.accessibilityState = r53;
            r53 = make28074(r27);
            r49.onPress = r53;
            r53 = "chat.bubble.resendA11y";
            r53 = Reflect.apply(r41, r3, [r53]);
            r49.accessibilityLabel = r53;
            r56 = r24.jsx;
            r53 = r52.default;
            r52 = {style: null, children: null};
            r60 = r55.resendText;
            r59 = [];
            r59[0] = r60;
            r60 = {color: null};
            r61 = r57.accent;
            r60.color = r61;
            r59[1] = r60;
            r52.style = r59;
            if (r58) { block = 6191; continue; }
            r58 = "chat.bubble.resend";
            r58 = Reflect.apply(r41, r3, [r58]);
            block = 6200; continue;
          case 6191:
            r59 = "common.retrying";
            r58 = Reflect.apply(r41, r3, [r59]);
          case 6200:
            r52.children = r58;
            r52 = Reflect.apply(r56, r3, [r53, r52]);
            r49.children = r52;
            r47 = Reflect.apply(r51, r3, [r50, r49]);
          case 6220:
            r46[3] = r47;
            r43.children = r46;
            r37 = Reflect.apply(r45, r3, [r44, r43]);
          case 6234:
            block = 6614; continue;
          case 6239:
            r45 = r24.jsxs;
            r44 = r48.View;
            r43 = {style: null, accessibilityLabel: null, children: null};
            r46 = r55.pendingRow;
            r43.style = r46;
            r46 = "chat.bubble.waitingA11y";
            r46 = Reflect.apply(r41, r3, [r46]);
            r43.accessibilityLabel = r46;
            r49 = r24.jsx;
            r46 = r10[19];
            r46 = Reflect.apply(r11, r3, [r46]);
            r47 = r46.IconClockOutline16;
            r46 = {size: 13, color: null};
            r50 = r57.textSecondary;
            r46.color = r50;
            r47 = Reflect.apply(r49, r3, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r50 = r24.jsx;
            r51 = r12[11];
            r49 = r51.default;
            r47 = {style: null, children: null};
            r53 = r55.pendingText;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r56 = r57.textSecondary;
            r53.color = r56;
            r52[1] = r53;
            r47.style = r52;
            r52 = "chat.bubble.waiting";
            r52 = Reflect.apply(r41, r3, [r52]);
            r47.children = r52;
            r47 = Reflect.apply(r50, r3, [r49, r47]);
            r46[1] = r47;
            r49 = r13.clientMessageId;
            r47 = null;
            if (!r49) { block = 6600; continue; }
            r50 = r24.jsx;
            r49 = r48.TouchableOpacity;
            r48 = {style: null, disabled: null, accessibilityState: null, onPress: null, accessibilityLabel: null, children: null};
            r52 = r55.resendButton;
            r48.style = r52;
            r48.disabled = r54;
            r52 = {busy: null, disabled: null};
            r52.busy = r54;
            r52.disabled = r54;
            r48.accessibilityState = r52;
            r52 = make28072(r27);
            r48.onPress = r52;
            r52 = "chat.bubble.retryNowA11y";
            r52 = Reflect.apply(r41, r3, [r52]);
            r48.accessibilityLabel = r52;
            r53 = r24.jsx;
            r52 = r51.default;
            r51 = {style: null, children: null};
            r56 = r55.resendText;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r57.accent;
            r56.color = r57;
            r55[1] = r56;
            r51.style = r55;
            if (r54) { block = 6571; continue; }
            r54 = "chat.bubble.retryNow";
            r54 = Reflect.apply(r41, r3, [r54]);
            block = 6580; continue;
          case 6571:
            r55 = "common.retrying";
            r54 = Reflect.apply(r41, r3, [r55]);
          case 6580:
            r51.children = r54;
            r51 = Reflect.apply(r53, r3, [r52, r51]);
            r48.children = r51;
            r47 = Reflect.apply(r50, r3, [r49, r48]);
          case 6600:
            r46[2] = r47;
            r43.children = r46;
            r37 = Reflect.apply(r45, r3, [r44, r43]);
          case 6614:
            r38.children = r37;
            r37 = r13.pendingState;
            if (!(r37 == r4)) { block = 6632; continue; }
            r37 = "sending";
          case 6632:
            r35 = Reflect.apply(r42, r3, [r39, r38, r37]);
          case 6639:
            r34[1] = r35;
            r35 = null;
            if (r19) { block = 6691; continue; }
            r35 = null;
            if (!r40) { block = 6691; continue; }
            r39 = r24.jsx;
            r38 = r12[16];
            r37 = {text: null, accessibilityLabel: null};
            r37.text = r40;
            r40 = "chat.bubble.copyMessage";
            r40 = Reflect.apply(r41, r3, [r40]);
            r37.accessibilityLabel = r40;
            r35 = Reflect.apply(r39, r3, [r38, r37]);
          case 6691:
            r34[2] = r35;
            r8 = r36 == r4;
            r35 = void 0;
            if (r8) { block = 6710; continue; }
            r35 = r36.actions;
          case 6710:
            r34[3] = r35;
            r31.children = r34;
            r30 = Reflect.apply(r33, r3, [r32, r31]);
          case 6724:
            r29[4] = r30;
            r22.children = r29;
            r23 = Reflect.apply(r26, r3, [r23, r22]);
            r22 = [];
            r22[0] = r23;
            r23 = null;
            if (!r25) { block = 6820; continue; }
            r25 = r13.usage;
            r23 = null;
            if (!r25) { block = 6820; continue; }
            r26 = r24.jsx;
            r24 = r12[10];
            r25 = r24.default;
            r24 = {visible: true, anchor: null, usage: null, onClose: null};
            r28 = r28.ref;
            r24.anchor = r28;
            r28 = r13.usage;
            r24.usage = r28;
            r27 = make28076(r27);
            r24.onClose = r27;
            r23 = Reflect.apply(r26, r3, [r25, r24]);
          case 6820:
            r22[1] = r23;
            r17.children = r22;
            r17 = Reflect.apply(r21, r3, [r20, r17]);
            r14.children = r17;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            r15 = arg1;
            r16 = H.pilot.codeexAfterMessage;
            r14 = Reflect.apply(r16, r3, [r14, r13, r15]);
            return r14;
          case 6861:
            r14 = r12[12];
            r16 = r14.jsx;
            r14 = r10[39];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.WakeRow;
            r14 = {item: null};
            r14.item = r13;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            return r14;
          case 6903:
            r14 = r12[12];
            r16 = r14.jsx;
            r14 = r10[39];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.CommandRow;
            r14 = {item: null};
            r14.item = r13;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            return r14;
          case 6945:
            r14 = r12[12];
            r16 = r14.jsx;
            r14 = r10[39];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.MaxTokensRow;
            r17 = void 0;
            if (r19) { block = 6977; continue; }
            r17 = r18;
          case 6977:
            r14 = {onContinue: null};
            r14.onContinue = r17;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            return r14;
          case 6995:
            r14 = r12[12];
            r16 = r14.jsx;
            r14 = r10[39];
            r14 = Reflect.apply(r11, r3, [r14]);
            r15 = r14.TurnErrorRow;
            r14 = {item: null, onContinue: null};
            r14.item = r13;
            r17 = void 0;
            if (r19) { block = 7037; continue; }
            r17 = r18;
          case 7037:
            r14.onContinue = r17;
            r14 = Reflect.apply(r16, r3, [r15, r14]);
            return r14;
          case 7049:
            r12 = r12[12];
            r12 = r12.jsx;
            r10 = r10[39];
            r10 = Reflect.apply(r11, r3, [r10]);
            r11 = r10.RetryRow;
            r10 = {item: null};
            r10.item = r13;
            r10 = Reflect.apply(r12, r3, [r11, r10]);
            return r10;
        }
      }
    }, env);
  }

  // F28038
  function make28038(env) {
    return H.capture(function fn28038(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r7 = arg1;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[13];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.displayImageUri;
      r2 = r7.uri;
      r8 = Reflect.apply(r3, r0, [r2]);
      r4 = r6[1];
      r3 = r4.push;
      r2 = {key: null, label: null, image: null};
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r10 = r5.concat;
      r9 = "img-";
      r5 = arg2;
      r5 = Reflect.apply(r10, r9, [r5]);
      r2.key = r5;
      r5 = r7.name;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = r6[0];
      }
      r2.label = r5;
      r2.image = r7;
      if (!(r8)) {
        r5 = {};
      } else {
        r6 = {uri: null};
        r6.uri = r8;
        r5 = r6;
      }
      r12 = r2;
      r11 = r5;
      r5 = H.spread(r12, r11);
      r5 = r7.attachmentId;
      if (!(r5)) {
        r5 = {};
      } else {
        r6 = {attachmentId: null};
        r7 = r7.attachmentId;
        r6.attachmentId = r7;
        r5 = r6;
      }
      r12 = r2;
      r11 = r5;
      r5 = H.spread(r12, r11);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F28039
  function make28039(env) {
    return H.capture(function fn28039(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r4 = arg1;
      r3 = r6[1];
      r2 = r3.push;
      r1 = {key: null, label: null, image: null, attachmentId: null};
      r5 = r4.attachmentId;
      r1.key = r5;
      r5 = r4.name;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = r6[0];
      }
      r1.label = r5;
      r6 = r4.mediaType;
      if (!(!(r6 == r0))) {
        r6 = "image/jpeg";
      }
      r5 = {mediaType: null, attachmentId: null};
      r5.mediaType = r6;
      r6 = r4.attachmentId;
      r5.attachmentId = r6;
      r6 = r4.name;
      if (!(r6)) {
        r6 = {};
      } else {
        r7 = {name: null};
        r8 = r4.name;
        r7.name = r8;
        r6 = r7;
      }
      r10 = r5;
      r9 = r6;
      r6 = H.spread(r10, r9);
      r1.image = r5;
      r4 = r4.attachmentId;
      r1.attachmentId = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28040 · t1
  function make28040(env) {
    return H.capture(function t1() {
      return make34618(env);
    }, env);
  }

  // F28041 · t0
  function make28041(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[0];
      r0 = void 0;
      if (!(r3)) {
        r3 = env.p;
        r6 = r3[0];
        r4 = r3[1];
        r5 = r4[20];
        r5 = Reflect.apply(r6, r0, [r5]);
        r7 = r5.parseVoiceNoteHeaderId;
        r2 = r2[1];
        r5 = "";
        if (!(!(typeof r2 === "string"))) {
          r5 = r2;
        }
        r2 = H.scope(env);
        r5 = Reflect.apply(r7, r0, [r5]);
        r2[0] = r5;
        if (!(r5)) {
          return r0;
        }
        r1 = true;
        r2[1] = r1;
        r4 = r4[21];
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.lookupVoiceNote;
        r6 = Reflect.apply(r4, r0, [r5]);
        r5 = r6.then;
        r4 = make34621(r2);
        r5 = Reflect.apply(r5, r6, [r4]);
        r4 = r5.catch;
        r3 = r3[17];
        r3 = Reflect.apply(r4, r5, [r3]);
        r2 = make34622(r2);
        return r2;
      }
      return r0;
    }, env);
  }

  // F28042 · t2
  function make28042(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_subscribeVoiceNoteState = value4.subscribeVoiceNoteState;
      const value5 = env[2];
      return get_subscribeVoiceNoteState(value5);
    }, env);
  }

  // F28043 · t4
  function make28043(env) {
    return H.capture(function t4() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[1];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r1 = make34623(r1);
      return r1;
    }, env);
  }

  // F28044 · t8
  function make28044(env) {
    return H.capture(function t8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[6];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r3 = r2[4];
      r1 = env.p;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[20];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      if (!(r3)) {
        r3 = r1.playVoiceNote;
        r2 = r2[1];
        r2 = Reflect.apply(r3, r0, [r2]);
      } else {
        r1 = r1.pauseVoiceNote;
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F28045 · _t
  function make28045(env) {
    return H.capture(function _t(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value = env[5];
      const value2 = env[3];
      const get_length = value2.length;
      const value3 = value * get_length;
      const value4 = value3 - arg2;
      const value5 = value4 * 99;
      const value6 = Reflect.apply(get_min, global_Math2, [1, value5]);
      const get_3 = 0.3;
      const value7 = Reflect.apply(get_max, global_Math, [get_3, value6]);
      const get_p = env.p;
      const value8 = get_p[12];
      const get_jsx = value8.jsx;
      const value9 = get_p[4];
      const get_View = value9.View;
      const value10 = {style: null};
      const value11 = get_p[22];
      const get_voiceBarItem = value11.voiceBarItem;
      const value12 = [];
      value12[0] = get_voiceBarItem;
      const value13 = {backgroundColor: null, opacity: null, height: null};
      const value14 = env[0];
      const get_text = value14.text;
      value13.backgroundColor = get_text;
      value13.opacity = value7;
      const value15 = get_p[20];
      const global_Math3 = H.globalValue("Math");
      const get_max2 = global_Math3.max;
      const global_Math4 = H.globalValue("Math");
      const get_min2 = global_Math4.min;
      const value16 = Reflect.apply(get_min2, global_Math4, [1, arg1]);
      const value17 = Reflect.apply(get_max2, global_Math3, [0, value16]);
      const value18 = value17 * 28;
      const value19 = value15 + value18;
      value13.height = value19;
      value12[1] = value13;
      value10.style = value12;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value20 = Reflect.apply(get_concat, "wave-", [arg2]);
      return get_jsx(get_View, value10, value20);
    }, env);
  }

  // F28046
  function make28046(env) {
    return H.capture(function fn28046() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_stripVoiceNoteHeader = value4.stripVoiceNoteHeader;
      const value5 = env[0];
      return get_stripVoiceNoteHeader(value5);
    }, env);
  }

  // F28047
  function make28047(env) {
    return H.capture(function fn28047() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_splitLongText = value4.splitLongText;
      const value5 = env[5];
      return get_splitLongText(value5);
    }, env);
  }

  // F28048
  function make28048(env) {
    return H.capture(function fn28048() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[24];
      const value4 = value(value3);
      const get_userMessageMarkdown = value4.userMessageMarkdown;
      const value5 = env[7];
      const value6 = env[1];
      return get_userMessageMarkdown(value5, value6);
    }, env);
  }

  // F28049
  function make28049(env) {
    return H.capture(function fn28049() {
      const value = {text: null, heading: null, codeBg: null, codeText: null, inlineCodeBg: null, link: null, hr: null, quoteText: null, listBullet: null, codeLight: null};
      const value2 = env[2];
      const get_text = value2.text;
      value.text = get_text;
      const get_text2 = value2.text;
      value.heading = get_text2;
      const get_surface = value2.surface;
      value.codeBg = get_surface;
      const get_text3 = value2.text;
      value.codeText = get_text3;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[25];
      const value6 = value3(value5);
      const get_ink = value6.ink;
      const get_refChipBg = get_ink.refChipBg;
      value.inlineCodeBg = get_refChipBg;
      const get_accent = value2.accent;
      value.link = get_accent;
      const get_border = value2.border;
      value.hr = get_border;
      const get_textSecondary = value2.textSecondary;
      value.quoteText = get_textSecondary;
      const get_textMuted = value2.textMuted;
      value.listBullet = get_textMuted;
      const value7 = env[3];
      const value8 = value7 === "light";
      value.codeLight = value8;
      return value;
    }, env);
  }

  // F28050
  function make28050(env) {
    return H.capture(function fn28050() {
      const value = {paragraph: null, link: null, linkVariants: null, highlight: null};
      const value2 = {fontSize: null, lineHeight: null, color: null, marginBottom: null};
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_p = env.p;
      const value3 = get_p[13];
      const value4 = env[4];
      const value5 = value3 * value4;
      const value6 = Reflect.apply(get_round, global_Math, [value5]);
      value2.fontSize = value6;
      const global_Math2 = H.globalValue("Math");
      const get_round2 = global_Math2.round;
      const value7 = get_p[14];
      const value8 = value7 * value4;
      const value9 = Reflect.apply(get_round2, global_Math2, [value8]);
      value2.lineHeight = value9;
      const value10 = env[2];
      const get_text = value10.text;
      value2.color = get_text;
      const global_Math3 = H.globalValue("Math");
      const get_round3 = global_Math3.round;
      const value11 = value7 * value4;
      const value12 = Reflect.apply(get_round3, global_Math3, [value11]);
      value2.marginBottom = value12;
      value.paragraph = value2;
      const value13 = {color: null, underline: false};
      const get_text2 = value10.text;
      value13.color = get_text2;
      value.link = value13;
      const value14 = {};
      const value15 = get_p[0];
      const value16 = get_p[1];
      const value17 = value16[24];
      const value18 = value15(value17);
      const get_REFERENCE_SCHEME = value18.REFERENCE_SCHEME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value19 = Reflect.apply(get_concat, "^", [get_REFERENCE_SCHEME]);
      const value20 = {color: null, backgroundColor: null, underline: false};
      const get_text3 = value10.text;
      value20.color = get_text3;
      const value21 = value16[25];
      const value22 = value15(value21);
      const get_ink = value22.ink;
      const get_refChipBg = get_ink.refChipBg;
      value20.backgroundColor = get_refChipBg;
      H.own(value14, value19, value20, true);
      value.linkVariants = value14;
      const value23 = {color: null, backgroundColor: null};
      const get_text4 = value10.text;
      value23.color = get_text4;
      const get_searchHitCurrent = value10.searchHitCurrent;
      value23.backgroundColor = get_searchHitCurrent;
      value.highlight = value23;
      return value;
    }, env);
  }

  // F28051 · onPress
  function make28051(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const value2 = make34624(void 0);
      return value(value2);
    }, env);
  }

  // F28052
  function make28052(env) {
    return H.capture(function fn28052() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[14];
      if (r0) {
        r3 = r1[0];
        r2 = r3.text;
        if (r2) {
          r2 = r1[15];
          if (!(r2)) {
            r2 = r1[16];
            r1 = r2.current;
            r0 = null;
            if (!(r1 == r0)) {
              r1 = Reflect.apply(r1, r2, [r3]);
            }
            r0 = void 0;
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28053
  function make28053(env) {
    return H.capture(function fn28053() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[35];
      const value4 = value(value3);
      const get_fileMentionPaths = value4.fileMentionPaths;
      const value5 = env[0];
      const get_producedFiles = value5.producedFiles;
      const get_presentedFiles = value5.presentedFiles;
      return get_fileMentionPaths(get_producedFiles, get_presentedFiles);
    }, env);
  }

  // F28054
  function make28054(env) {
    return H.capture(function fn28054() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[18];
      r1 = null;
      if (r3) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[36];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.knownImageSize;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F28055
  function make28055(env) {
    return H.capture(function fn28055() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r4 = r2[21];
      r1 = null;
      if (r4) {
        r3 = r2[22];
        r1 = null;
        if (r3) {
          r2 = {width: null, height: null};
          r2.width = r4;
          r2.height = r3;
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F28056
  function make28056(env) {
    return H.capture(function fn28056() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[18];
      if (!(r4)) {
        r2 = r3[19];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r6 = H.scope(null);
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r7 = r2[36];
      r0 = void 0;
      r7 = Reflect.apply(r5, r0, [r7]);
      r7 = r7.knownImageSize;
      r7 = Reflect.apply(r7, r0, [r4]);
      r6[0] = r7;
      if (r7) {
        r7 = r3[19];
        r6 = make37701(r6);
        r6 = Reflect.apply(r7, r0, [r6]);
      }
      r3 = make34625(r3);
      r2 = r2[36];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.subscribeImageSize;
      r2 = Reflect.apply(r2, r0, [r4, r3]);
      return r2;
    }, env);
  }

  // F28057
  function make28057(env) {
    return H.capture(function fn28057(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[26];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r3 = Reflect.apply(r3, r2, []);
      }
      r4 = arg1;
      r2.current = r0;
      if (r4) {
        r3 = r1[24];
        if (r3) {
          r1 = env.p;
          r5 = r1[0];
          r1 = r1[1];
          r1 = r1[38];
          r0 = void 0;
          r1 = Reflect.apply(r5, r0, [r1]);
          r1 = r1.attachDragSource;
          r1 = Reflect.apply(r1, r0, [r4, r3]);
          r2.current = r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28058
  function make28058(env) {
    return H.capture(function fn28058() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[24];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[38];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.registerDragPayload;
      r1 = make34626(r1);
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F28059
  function make28059(env) {
    return H.capture(function fn28059() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r6 = r1[12];
      r4 = r1[13];
      r1 = r1[27];
      r2 = env.p;
      r2 = H.scope(r2);
      r2[0] = r1;
      r1 = [];
      r2[1] = r1;
      r0 = null;
      if (!(r6 == r0)) {
        r5 = r6.forEach;
        r3 = make28038(r2);
        r3 = Reflect.apply(r5, r6, [r3]);
      }
      if (!(r4 == r0)) {
        r3 = r4.forEach;
        r2 = make28039(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F28060
  function make28060(env) {
    return H.capture(function fn28060(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = env;
      r4 = r2[17];
      r3 = r1.uri;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r2 = arg2;
      r1 = r1.label;
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r1, r2]);
      return r0;
    }, env);
  }

  // F28061
  function make28061(env) {
    return H.capture(function fn28061(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = H.scope(null);
      r4 = arg1;
      r2[0] = r4;
      r3 = arg2;
      r2[1] = r3;
      r5 = r1[23];
      r0 = void 0;
      if (!(r5)) {
        r5 = r1[19];
        r2 = make34627(r2);
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r1[18];
        if (r2) {
          r1 = env.p;
          r5 = r1[0];
          r1 = r1[1];
          r1 = r1[36];
          r1 = Reflect.apply(r5, r0, [r1]);
          r1 = r1.rememberImageSize;
          r1 = Reflect.apply(r1, r0, [r2, r4, r3]);
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F28062
  function make28062(env) {
    return H.capture(function fn28062() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r2 = r5[28];
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[13];
      r1 = void 0;
      r6 = Reflect.apply(r6, r1, [r4]);
      if (!(r2)) {
        r4 = r6.MESSAGE_IMAGE_TILE_BOX;
      } else {
        r7 = r6.messageImageBox;
        r8 = r5[29];
        r2 = null;
        r3 = r8 == r2;
        r6 = void 0;
        if (!(r3)) {
          r6 = r8.width;
        }
        if (!(!(r6 == r2))) {
          r6 = 0;
        }
        r3 = r8 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r8.height;
        }
        if (!(!(r5 == r2))) {
          r5 = 0;
        }
        r4 = Reflect.apply(r7, r1, [r6, r5]);
      }
      return r4;
    }, env);
  }

  // F28063
  function make28063(env) {
    return H.capture(function fn28063() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[13];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r6 = r4.messageImageCoverFill;
      r5 = r3[30];
      r7 = r3[29];
      r1 = null;
      r2 = r7 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r7.width;
      }
      r1 = r7 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r7.height;
      }
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F28064 · onLayout
  function make28064(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[20];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return Reflect.apply(get_report, value, [get_width]);
    }, env);
  }

  // F28065 · save
  function make28065(env) {
    return H.capture(function save(arg1) {
      const value = env[2];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F28066
  function make28066(env) {
    return H.capture(function fn28066() {
      const value = env[3];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F28067 · onPress
  function make28067(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[7];
      r0 = void 0;
      if (!(r2)) {
        r2 = r1[1];
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F28068 · save
  function make28068(env) {
    return H.capture(function save(arg1) {
      const value = env[2];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F28069
  function make28069(env) {
    return H.capture(function fn28069() {
      const value = env[3];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F28070 · save
  function make28070(env) {
    return H.capture(function save(arg1) {
      const value = env[2];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F28071
  function make28071(env) {
    return H.capture(function fn28071() {
      const value = env[3];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F28072 · onPress
  function make28072(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[5];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        return r0;
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[47];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.retryOutboxEntry;
      r2 = r1[0];
      r2 = r2.clientMessageId;
      r4 = Reflect.apply(r3, r0, [r2]);
      r3 = r4.then;
      r2 = make34628(r1);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.catch;
      r1 = make34629(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F28073 · onPress
  function make28073(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              handler = 39;
              r0 = env.p;
              r0 = r0[4];
              r2 = r0.Clipboard;
              r1 = r2.setString;
              r0 = r3[0];
              r0 = r0.pendingError;
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 41; continue;
            case 39:
              handler = -1;
              r0 = caught;
            case 41:
              handler = -1;
              r0 = env.p;
              r2 = r0[0];
              r0 = r0[1];
              r1 = r0[17];
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.showToast;
              r1 = {text: null};
              r4 = r3[10];
              r3 = "common.copied";
              r3 = Reflect.apply(r4, r0, [r3]);
              r1.text = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F28074 · onPress
  function make28074(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[9];
      r4 = r3.current;
      r1 = void 0;
      if (!(r4)) {
        r0 = true;
        r3.current = r0;
        r3 = r2[8];
        r3 = Reflect.apply(r3, r1, [r0]);
        r3 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r5 = Reflect.apply(r3, r4, []);
        r4 = r5.then;
        r3 = make34630(r2);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.catch;
        r3 = make34631(r2);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.finally;
        r2 = make34632(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F28075 · onPress
  function make28075(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = r4[5];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[31];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.nudgeUpload;
      r1 = r4[0];
      r1 = r1.clientMessageId;
      r3 = Reflect.apply(r2, r0, [r1]);
      r2 = r4[6];
      r1 = void 0;
      if (r3) {
        r5 = r4[10];
        r4 = "common.retryQueued";
        r1 = Reflect.apply(r5, r0, [r4]);
      }
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F28076 · onClose
  function make28076(env) {
    return H.capture(function onClose() {
      const value = env[11];
      return value(null);
    }, env);
  }

  // F34618
  function make34618(env) {
    return H.capture(function fn34618() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[3];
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

  // F34619
  function make34619(env) {
    return H.capture(function fn34619() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make37700(scope));
    }, env);
  }

  // F34620 · t3
  function make34620(env) {
    return H.capture(function t3() {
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

  // F34621
  function make34621(env) {
    return H.capture(function fn34621(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r0 = r4[1];
            if (!r0) { block = 16; continue; }
            r3 = arg1;
            if (r3) { block = 20; continue; }
          case 16:
            r0 = void 0;
            return r0;
          case 20:
            r1 = env.p;
            r2 = r1[2];
            r1 = {path: null, durationMs: null, voiceId: null, levels: null};
            r5 = r3.path;
            r1.path = r5;
            r5 = r3.durationMs;
            r1.durationMs = r5;
            r4 = r4[0];
            r1.voiceId = r4;
            r3 = r3.levels;
            r1.levels = r3;
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F34622
  function make34622(env) {
    return H.capture(function fn34622() {
      env[1] = false;
      return void 0;
    }, env);
  }

  // F34623
  function make34623(env) {
    return H.capture(function fn34623() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_stopVoiceNote = value4.stopVoiceNote;
      const value5 = env[1];
      get_stopVoiceNote(value5);
      return void 0;
    }, env);
  }

  // F34624
  function make34624(env) {
    return H.capture(function fn34624(arg1) {
      return !arg1;
    }, env);
  }

  // F34625 · apply
  function make34625(env) {
    return H.capture(function apply() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = H.scope(null);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[36];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.knownImageSize;
      r3 = r2[18];
      r3 = Reflect.apply(r4, r0, [r3]);
      r1[0] = r3;
      if (!(r3)) {
        return r0;
      }
      r2 = r2[19];
      r1 = make37701(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F34626
  function make34626(env) {
    return H.capture(function fn34626() {
      const value = env[25];
      return value.current;
    }, env);
  }

  // F34627
  function make34627(env) {
    return H.capture(function fn34627(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = null;
            r0 = r1 == r0;
            r2 = void 0;
            if (r0) { block = 19; continue; }
            r2 = r1.width;
          case 19:
            r3 = env;
            r4 = r3[0];
            if (!(r2 === r4)) { block = 43; continue; }
            r5 = r1.height;
            r2 = r3[1];
            if (r5 === r2) { block = 64; continue; }
          case 43:
            r2 = {width: null, height: null};
            r2.width = r4;
            r3 = r3[1];
            r2.height = r3;
            r1 = r2;
          case 64:
            return r1;
        }
      }
    }, env);
  }

  // F34628
  function make34628(env) {
    return H.capture(function fn34628(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = arg1;
      r2 = r1[6];
      r4 = r1[10];
      r1 = "common.retryQueueMissing";
      if (r3) {
        r1 = "common.retryQueued";
      }
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F34629
  function make34629(env) {
    return H.capture(function fn34629() {
      const value = env[6];
      return value(false);
    }, env);
  }

  // F34630
  function make34630(env) {
    return H.capture(function fn34630() {
      const value = env[4];
      const value2 = env[0];
      const get_clientMessageId = value2.clientMessageId;
      return value(get_clientMessageId);
    }, env);
  }

  // F34631
  function make34631(env) {
    return H.capture(function fn34631() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[10];
      const value7 = value6("common.retryFailed");
      value5.text = value7;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  // F34632
  function make34632(env) {
    return H.capture(function fn34632() {
      const value = env[9];
      value.current = false;
      const value2 = env[8];
      value2(false);
      return void 0;
    }, env);
  }

  // F37700 · ?anon_0_
  function make37700(env) {
    return H.capture(function fn37700() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 495; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = r14.p.p;
              r12 = r14.p;
              r11 = globalThis;
              r10 = void 0;
              r9 = "common.copied";
              r8 = true;
              if (r6 === r7) { block = 461; continue; }
            case 65:
              handler = 433;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r15 === r6) { block = 333; continue; }
              if (r5 === r6) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r1[2] = r15;
              block = 137; continue;
            case 101:
              handler = 433;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 124:
              handler = 433;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 133:
              handler = 433;
              r1[2] = r15;
            case 137:
              handler = 433;
              r6 = r1[1];
              r16 = r6.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[17];
              r16 = Reflect.apply(r17, r10, [r16]);
              r17 = r16.showToast;
              r16 = {text: null};
              r6 = r6.p;
              r18 = r6[1];
              r18 = Reflect.apply(r18, r10, [r9]);
              r16.text = r18;
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r6[2];
              r16 = Reflect.apply(r16, r10, [r8]);
              r6 = r6[3];
              r6 = r6.current;
              if (!r6) { block = 244; continue; }
              r6 = r1[1];
              r16 = H.globalValue("clearTimeout");
              r6 = r6.p;
              r6 = r6[3];
              r6 = r6.current;
              r6 = Reflect.apply(r16, r10, [r6]);
            case 244:
              handler = 433;
              r6 = r1[0];
              r17 = r1[1];
              r16 = r17.p;
              r16 = r16[3];
              r18 = H.globalValue("setTimeout");
              r17 = r17.p.p;
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[18];
              r17 = Reflect.apply(r19, r10, [r17]);
              r17 = r17.COPY_FEEDBACK_MS;
              r6 = r6.p;
              r6 = make38670(r6);
              r6 = Reflect.apply(r18, r10, [r6, r17]);
              r16.current = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 333:
              handler = 433;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 405; continue; }
              r1[1] = r14;
              r1[0] = r14;
              r1[2] = r5;
              r6 = r13[4];
              r17 = r6.Clipboard;
              r16 = r17.setString;
              r6 = r12[0];
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 405:
              handler = 433;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 424:
              handler = 433;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 433:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r15 === r16) { block = 452; continue; }
              r1[3] = r5;
              block = 65; continue;
            case 452:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 461:
              handler = -1;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 481; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 481:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 493:
              handler = -1;
              throw r0;
            case 495:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37701
  function make37701(env) {
    return H.capture(function fn37701(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = arg1;
            if (!r0) { block = 41; continue; }
            r4 = r0.width;
            r2 = r1[0];
            r3 = r2.width;
            if (!(r4 === r3)) { block = 41; continue; }
            r3 = r0.height;
            r2 = r2.height;
            if (r3 === r2) { block = 45; continue; }
          case 41:
            r0 = r1[0];
          case 45:
            return r0;
        }
      }
    }, env);
  }

  // F38670
  function make38670(env) {
    return H.capture(function fn38670() {
      const value = env[2];
      return value(false);
    }, env);
  }

  return make2609(void 0);
};
