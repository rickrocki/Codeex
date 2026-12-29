// Metro 2980 · SharedContentForwardModal
module.exports = function(H) {
  // F2981
  function make2981(env) {
    return H.capture(function module2980(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make19056(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SharedContentForwardModal = make19057(scope);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      scope[7] = 44;
      return void 0;
    }, env);
  }

  // F19056 · Thumb
  function make19056(env) {
    return H.capture(function Thumb(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r11 = r3[0];
            r10 = r3[1];
            r4 = r10[6];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r2.item;
            r8 = r2.colors;
            r6 = r2.styles;
            r2 = r7.uri;
            if (!r2) { block = 104; continue; }
            r5 = r7.mediaType;
            if (r5) { block = 73; continue; }
            r5 = "";
          case 73:
            r2 = r5.toLowerCase;
            r9 = Reflect.apply(r2, r5, []);
            r5 = r9.startsWith;
            r2 = "image/";
            r2 = Reflect.apply(r5, r9, [r2]);
            if (r2) { block = 644; continue; }
          case 104:
            r5 = r7.mediaType;
            if (r5) { block = 116; continue; }
            r5 = "";
          case 116:
            r9 = r4[5];
            r2 = r8.textMuted;
            if (!(r9 === r2)) { block = 146; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 146; continue; }
            r9 = r4[7];
            block = 386; continue;
          case 146:
            r2 = r5.toLowerCase;
            r12 = Reflect.apply(r2, r5, []);
            r13 = r12.startsWith;
            r2 = "image/";
            r2 = Reflect.apply(r13, r12, [r2]);
            if (r2) { block = 308; continue; }
            r13 = r12.startsWith;
            r2 = "text/";
            r2 = Reflect.apply(r13, r12, [r2]);
            if (r2) { block = 257; continue; }
            r2 = "application/json";
            if (r12 === r2) { block = 257; continue; }
            r2 = r3[5];
            r13 = r2.jsx;
            r2 = r10[7];
            r2 = Reflect.apply(r11, r1, [r2]);
            r12 = r2.IconFileOutline16;
            r2 = {size: 20, color: null};
            r14 = r8.textMuted;
            r2.color = r14;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            block = 306; continue;
          case 257:
            r12 = r3[5];
            r14 = r12.jsx;
            r12 = r10[7];
            r12 = Reflect.apply(r11, r1, [r12]);
            r13 = r12.IconDocOutline16;
            r12 = {size: 20, color: null};
            r15 = r8.textMuted;
            r12.color = r15;
            r2 = Reflect.apply(r14, r1, [r13, r12]);
          case 306:
            block = 357; continue;
          case 308:
            r12 = r3[5];
            r12 = r12.jsx;
            r10 = r10[7];
            r10 = Reflect.apply(r11, r1, [r10]);
            r11 = r10.IconImageOutline16;
            r10 = {size: 20, color: null};
            r13 = r8.textMuted;
            r10.color = r13;
            r2 = Reflect.apply(r12, r1, [r11, r10]);
          case 357:
            r10 = r8.textMuted;
            r0 = 5;
            r4[r0] = r10;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r2;
            r9 = r2;
          case 386:
            r5 = r4[8];
            r2 = r8.innerBlockBg;
            if (!(r5 === r2)) { block = 406; continue; }
            r5 = r4[9];
            block = 445; continue;
          case 406:
            r2 = {backgroundColor: null};
            r10 = r8.innerBlockBg;
            r2.backgroundColor = r10;
            r8 = r8.innerBlockBg;
            r0 = 8;
            r4[r0] = r8;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 445:
            r8 = r4[10];
            r2 = r6.thumb;
            if (!(r8 === r2)) { block = 487; continue; }
            r8 = r4[11];
            r2 = r6.thumbPlaceholder;
            if (!(r8 === r2)) { block = 487; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 487; continue; }
            r8 = r4[13];
            block = 558; continue;
          case 487:
            r10 = r6.thumb;
            r2 = [];
            r2[0] = r10;
            r10 = r6.thumbPlaceholder;
            r2[1] = r10;
            r2[2] = r5;
            r10 = r6.thumb;
            r0 = 10;
            r4[r0] = r10;
            r10 = r6.thumbPlaceholder;
            r0 = 11;
            r4[r0] = r10;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r2;
            r8 = r2;
          case 558:
            r2 = r4[14];
            if (!(r2 === r9)) { block = 580; continue; }
            r2 = r4[15];
            if (!(r2 === r8)) { block = 580; continue; }
            r2 = r4[16];
            block = 642; continue;
          case 580:
            r5 = r3[5];
            r11 = r5.jsx;
            r5 = r3[3];
            r10 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r9;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 14;
            r4[r0] = r9;
            r0 = 15;
            r4[r0] = r8;
            r0 = 16;
            r4[r0] = r5;
            r2 = r5;
          case 642:
            return r2;
          case 644:
            r5 = r4[0];
            r2 = r7.uri;
            if (!(r5 === r2)) { block = 663; continue; }
            r5 = r4[1];
            block = 699; continue;
          case 663:
            r2 = {uri: null};
            r8 = r7.uri;
            r2.uri = r8;
            r7 = r7.uri;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 699:
            r7 = r4[2];
            r2 = r6.thumb;
            if (!(r7 === r2)) { block = 727; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 727; continue; }
            r2 = r4[4];
            block = 806; continue;
          case 727:
            r7 = r3[5];
            r8 = r7.jsx;
            r3 = r3[3];
            r7 = r3.Image;
            r3 = {source: null, style: null, resizeMode: "cover"};
            r3.source = r5;
            r9 = r6.thumb;
            r3.style = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r6 = r6.thumb;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 806:
            return r2;
        }
      }
    }, env);
  }

  // F19057 · SharedContentForwardModal
  function make19057(env) {
    return H.capture(function SharedContentForwardModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r5 = H.scope(env);
            r9 = arg1;
            r12 = r13[0];
            r6 = r13[1];
            r7 = r6[6];
            r1 = void 0;
            r7 = Reflect.apply(r12, r1, [r7]);
            r7 = r7.c;
            r0 = 52;
            r7 = Reflect.apply(r7, r1, [r0]);
            r8 = r9.visible;
            r11 = r9.onClose;
            r5[0] = r11;
            r18 = r9.items;
            r19 = r9.onForward;
            r5[1] = r19;
            r20 = r9.onDelete;
            r5[2] = r20;
            r24 = r9.onClearAll;
            r21 = r9.onAction;
            r5[3] = r21;
            r9 = r6[8];
            r9 = Reflect.apply(r12, r1, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r1, []);
            r23 = r9.colors;
            r5[4] = r23;
            r9 = r6[9];
            r9 = Reflect.apply(r12, r1, [r9]);
            r9 = r9.useT;
            r10 = Reflect.apply(r9, r1, []);
            r5[5] = r10;
            r9 = r7[0];
            if (!(r9 === r23)) { block = 163; continue; }
            r17 = r7[1];
            block = 847; continue;
          case 163:
            r22 = r13[3];
            r15 = r22.StyleSheet;
            r14 = r15.create;
            r9 = {shell: null, header: null, headerText: null, clearButton: null, clearButtonText: null, body: null, bodyContent: null, card: null, cardOpen: null, cardHead: null, cardTap: null, thumb: null, thumbPlaceholder: null, cardMain: null, titleRow: null, name: null, time: null, meta: null, deleteButton: null, actionPanel: null, primaryButton: null, primaryButtonText: null, actionBar: null, actionChip: null, actionChipPressed: null, actionChipText: null, emptyBlock: null, emptyTitle: null, emptyHint: null, cancelButton: null, cancelButtonText: null};
            r16 = {flex: 1, paddingHorizontal: 20};
            r9.shell = r16;
            r16 = {paddingTop: 12, marginBottom: 10, flexDirection: "row", alignItems: "center", gap: 8};
            r9.header = r16;
            r16 = {flex: 1, minWidth: 0, color: null, fontSize: 12};
            r25 = r23.textMuted;
            r16.color = r25;
            r9.headerText = r16;
            r16 = {paddingVertical: 2, paddingHorizontal: 4};
            r9.clearButton = r16;
            r16 = {color: null, fontSize: 12, fontWeight: "600"};
            r25 = r23.textSecondary;
            r16.color = r25;
            r9.clearButtonText = r16;
            r16 = {flex: 1};
            r9.body = r16;
            r16 = {flexGrow: 1, paddingBottom: 8};
            r9.bodyContent = r16;
            r16 = {marginBottom: 8, borderRadius: 14, borderCurve: "continuous", backgroundColor: null, borderWidth: null, borderColor: null};
            r25 = r23.surface;
            r16.backgroundColor = r25;
            r25 = r22.StyleSheet;
            r25 = r25.hairlineWidth;
            r16.borderWidth = r25;
            r25 = r23.border;
            r16.borderColor = r25;
            r9.card = r16;
            r16 = {borderColor: null};
            r25 = r23.primary;
            r16.borderColor = r25;
            r9.cardOpen = r16;
            r16 = {flexDirection: "row", alignItems: "center", paddingLeft: 12, paddingRight: 8, paddingVertical: 12};
            r9.cardHead = r16;
            r16 = {flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center"};
            r9.cardTap = r16;
            r16 = {width: null, height: null, borderRadius: 12, borderCurve: "continuous"};
            r3 = r13[7];
            r16.width = r3;
            r16.height = r3;
            r9.thumb = r16;
            r16 = {alignItems: "center", justifyContent: "center"};
            r9.thumbPlaceholder = r16;
            r16 = {flex: 1, minWidth: 0, marginLeft: 10};
            r9.cardMain = r16;
            r16 = {flexDirection: "row", alignItems: "center", gap: 8};
            r9.titleRow = r16;
            r16 = {flex: 1, minWidth: 0, color: null, fontSize: 15, fontWeight: "600"};
            r25 = r23.text;
            r16.color = r25;
            r9.name = r16;
            r16 = {color: null, fontSize: 11};
            r25 = r23.textMuted;
            r16.color = r25;
            r9.time = r16;
            r16 = {color: null, fontSize: 12, marginTop: 3};
            r25 = r23.textMuted;
            r16.color = r25;
            r9.meta = r16;
            r16 = {padding: 8, marginLeft: 4};
            r9.deleteButton = r16;
            r16 = {paddingHorizontal: 12, paddingBottom: 12, gap: 8, borderTopWidth: null, borderTopColor: null, paddingTop: 10};
            r25 = r22.StyleSheet;
            r25 = r25.hairlineWidth;
            r16.borderTopWidth = r25;
            r25 = r23.border;
            r16.borderTopColor = r25;
            r9.actionPanel = r16;
            r16 = {alignItems: "center", justifyContent: "center", paddingVertical: 11, borderRadius: 12, borderCurve: "continuous", backgroundColor: null};
            r25 = r23.primary;
            r16.backgroundColor = r25;
            r9.primaryButton = r16;
            r16 = {color: null, fontSize: 14, fontWeight: "600"};
            r25 = r23.white;
            r16.color = r25;
            r9.primaryButtonText = r16;
            r16 = {flexDirection: "row", flexWrap: "wrap", gap: 8};
            r9.actionBar = r16;
            r16 = {flexGrow: 1, alignItems: "center", justifyContent: "center", paddingVertical: 11, paddingHorizontal: 12, borderRadius: 12, borderCurve: "continuous", borderWidth: null, borderColor: null, backgroundColor: null};
            r22 = r22.StyleSheet;
            r22 = r22.hairlineWidth;
            r16.borderWidth = r22;
            r22 = r23.border;
            r16.borderColor = r22;
            r22 = r23.innerBlockBg;
            r16.backgroundColor = r22;
            r9.actionChip = r16;
            r16 = {opacity: 0.6};
            r9.actionChipPressed = r16;
            r16 = {color: null, fontSize: 14, fontWeight: "600"};
            r22 = r23.textSecondary;
            r16.color = r22;
            r9.actionChipText = r16;
            r16 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24, gap: 8};
            r9.emptyBlock = r16;
            r16 = {color: null, fontSize: 15, fontWeight: "600", textAlign: "center"};
            r22 = r23.text;
            r16.color = r22;
            r9.emptyTitle = r16;
            r16 = {color: null, fontSize: 13, lineHeight: 20, textAlign: "center"};
            r22 = r23.textMuted;
            r16.color = r22;
            r9.emptyHint = r16;
            r16 = {height: 34, paddingHorizontal: 8, alignItems: "center", justifyContent: "center", marginLeft: 10};
            r9.cancelButton = r16;
            r16 = {color: null, fontSize: 14, fontWeight: "600"};
            r22 = r23.textSecondary;
            r16.color = r22;
            r9.cancelButtonText = r16;
            r9 = Reflect.apply(r14, r15, [r9]);
            r0 = 0;
            r7[r0] = r23;
            r0 = 1;
            r7[r0] = r9;
            r17 = r9;
          case 847:
            r5[6] = r17;
            r9 = r13[2];
            r9 = r9.useState;
            r3 = null;
            r14 = Reflect.apply(r9, r1, [r3]);
            r15 = r14;
            r9 = H.begin(r15);
            r14 = r15;
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r16 = r9;
            r2 = r16 === r1;
            r22 = void 0;
            if (r2) { block = 895; continue; }
            r22 = r14;
          case 895:
            r5[7] = r22;
            r14 = void 0;
            if (r2) { block = 929; continue; }
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r16 = r9;
            r4 = r16 === r1;
            r14 = void 0;
            r2 = r4;
            if (r4) { block = 929; continue; }
            r14 = r15;
            r2 = r4;
          case 929:
            r5[8] = r14;
            if (r2) { block = 939; continue; }
            H.close(r9, false);
          case 939:
            r9 = r7[2];
            if (!(r9 === r11)) { block = 953; continue; }
            r26 = r7[3];
            block = 975; continue;
          case 953:
            r9 = make29992(r5);
            r0 = 2;
            r7[r0] = r11;
            r0 = 3;
            r7[r0] = r9;
            r26 = r9;
          case 975:
            r9 = r6[10];
            r9 = Reflect.apply(r12, r1, [r9]);
            r11 = r9.useHardwareBack;
            r9 = void 0;
            if (!r8) { block = 998; continue; }
            r9 = r26;
          case 998:
            r9 = Reflect.apply(r11, r1, [r9]);
            r9 = r6[11];
            r9 = Reflect.apply(r12, r1, [r9]);
            r14 = r9.useEdgeBackGesture;
            r11 = void 0;
            if (!r8) { block = 1026; continue; }
            r11 = r26;
          case 1026:
            r9 = r6[11];
            r9 = Reflect.apply(r12, r1, [r9]);
            r9 = r9.EDGE_BACK_SLIDE;
            r15 = Reflect.apply(r14, r1, [r11, r9]);
            r11 = r7[4];
            r32 = globalThis;
            r16 = H.globalValue("Symbol");
            r14 = r16.for;
            r9 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r14, r16, [r9]);
            if (r11 === r9) { block = 1083; continue; }
            r9 = r7[4];
            block = 1098; continue;
          case 1083:
            r11 = make29993(r5);
            r0 = 4;
            r7[r0] = r11;
            r9 = r11;
          case 1098:
            r5[9] = r9;
            r9 = r7[5];
            if (!(r9 === r10)) { block = 1116; continue; }
            r9 = r7[6];
            block = 1142; continue;
          case 1116:
            r11 = "misc.share.inbox.title";
            r11 = Reflect.apply(r10, r1, [r11]);
            r0 = 5;
            r7[r0] = r10;
            r0 = 6;
            r7[r0] = r11;
            r9 = r11;
          case 1142:
            r29 = r17.cancelButton;
            r11 = r7[7];
            if (!(r11 === r10)) { block = 1162; continue; }
            r25 = r7[8];
            block = 1188; continue;
          case 1162:
            r11 = "common.cancel";
            r11 = Reflect.apply(r10, r1, [r11]);
            r0 = 7;
            r7[r0] = r10;
            r0 = 8;
            r7[r0] = r11;
            r25 = r11;
          case 1188:
            r30 = r17.cancelButtonText;
            r11 = r7[9];
            if (!(r11 === r10)) { block = 1208; continue; }
            r14 = r7[10];
            block = 1234; continue;
          case 1208:
            r11 = "common.cancel";
            r11 = Reflect.apply(r10, r1, [r11]);
            r0 = 9;
            r7[r0] = r10;
            r0 = 10;
            r7[r0] = r11;
            r14 = r11;
          case 1234:
            r16 = r7[11];
            r11 = r17.cancelButtonText;
            if (!(r16 === r11)) { block = 1262; continue; }
            r11 = r7[12];
            if (!(r11 === r14)) { block = 1262; continue; }
            r16 = r7[13];
            block = 1330; continue;
          case 1262:
            r11 = r13[5];
            r28 = r11.jsx;
            r11 = r13[4];
            r27 = r11.default;
            r11 = {style: null, children: null};
            r11.style = r30;
            r11.children = r14;
            r11 = Reflect.apply(r28, r1, [r27, r11]);
            r27 = r17.cancelButtonText;
            r0 = 11;
            r7[r0] = r27;
            r0 = 12;
            r7[r0] = r14;
            r0 = 13;
            r7[r0] = r11;
            r16 = r11;
          case 1330:
            r11 = r7[14];
            if (!(r11 === r26)) { block = 1374; continue; }
            r14 = r7[15];
            r11 = r17.cancelButton;
            if (!(r14 === r11)) { block = 1374; continue; }
            r11 = r7[16];
            if (!(r11 === r25)) { block = 1374; continue; }
            r11 = r7[17];
            if (!(r11 === r16)) { block = 1374; continue; }
            r11 = r7[18];
            block = 1468; continue;
          case 1374:
            r14 = r13[5];
            r28 = r14.jsx;
            r14 = r13[3];
            r27 = r14.Pressable;
            r14 = {style: null, onPress: null, hitSlop: 6, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r14.style = r29;
            r14.onPress = r26;
            r14.accessibilityLabel = r25;
            r14.children = r16;
            r14 = Reflect.apply(r28, r1, [r27, r14]);
            r0 = 14;
            r7[r0] = r26;
            r26 = r17.cancelButton;
            r0 = 15;
            r7[r0] = r26;
            r0 = 16;
            r7[r0] = r25;
            r0 = 17;
            r7[r0] = r16;
            r0 = 18;
            r7[r0] = r14;
            r11 = r14;
          case 1468:
            r14 = r7[19];
            if (!(r14 === r24)) { block = 1562; continue; }
            r16 = r7[20];
            r14 = r18.length;
            if (!(r16 === r14)) { block = 1562; continue; }
            r16 = r7[21];
            r14 = r17.clearButton;
            if (!(r16 === r14)) { block = 1562; continue; }
            r16 = r7[22];
            r14 = r17.clearButtonText;
            if (!(r16 === r14)) { block = 1562; continue; }
            r16 = r7[23];
            r14 = r17.header;
            if (!(r16 === r14)) { block = 1562; continue; }
            r16 = r7[24];
            r14 = r17.headerText;
            if (!(r16 === r14)) { block = 1562; continue; }
            r14 = r7[25];
            if (!(r14 === r10)) { block = 1562; continue; }
            r16 = r7[26];
            block = 1931; continue;
          case 1562:
            r14 = r18.length;
            r0 = 0;
            r2 = r14 > r0;
            r14 = null;
            if (!r2) { block = 1843; continue; }
            r34 = r13[5];
            r27 = r34.jsxs;
            r30 = r13[3];
            r26 = r30.View;
            r25 = {style: null, children: null};
            r28 = r17.header;
            r25.style = r28;
            r31 = r34.jsx;
            r33 = r13[4];
            r29 = r33.default;
            r28 = {style: null, children: null};
            r35 = r17.headerText;
            r28.style = r35;
            r36 = {count: null};
            r35 = r18.length;
            r36.count = r35;
            r35 = "misc.share.inbox.count";
            r38 = Reflect.apply(r10, r1, [r35, r36]);
            r35 = "misc.share.inbox.ttl";
            r37 = Reflect.apply(r10, r1, [r35]);
            r32 = H.globalValue("HermesInternal");
            r36 = r32.concat;
            r35 = " · ";
            r32 = "";
            r32 = Reflect.apply(r36, r32, [r38, r35, r37]);
            r28.children = r32;
            r29 = Reflect.apply(r31, r1, [r29, r28]);
            r28 = [];
            r28[0] = r29;
            r29 = null;
            if (!r24) { block = 1829; continue; }
            r32 = r34.jsx;
            r31 = r30.Pressable;
            r30 = {style: null, onPress: null, hitSlop: 6, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r35 = make29994(r5);
            r30.style = r35;
            r30.onPress = r24;
            r35 = "misc.share.inbox.clear.title";
            r35 = Reflect.apply(r10, r1, [r35]);
            r30.accessibilityLabel = r35;
            r35 = r34.jsx;
            r34 = r33.default;
            r33 = {style: null, children: null};
            r36 = r17.clearButtonText;
            r33.style = r36;
            r36 = "misc.share.inbox.clear.action";
            r36 = Reflect.apply(r10, r1, [r36]);
            r33.children = r36;
            r33 = Reflect.apply(r35, r1, [r34, r33]);
            r30.children = r33;
            r29 = Reflect.apply(r32, r1, [r31, r30]);
          case 1829:
            r28[1] = r29;
            r25.children = r28;
            r14 = Reflect.apply(r27, r1, [r26, r25]);
          case 1843:
            r0 = 19;
            r7[r0] = r24;
            r24 = r18.length;
            r0 = 20;
            r7[r0] = r24;
            r24 = r17.clearButton;
            r0 = 21;
            r7[r0] = r24;
            r24 = r17.clearButtonText;
            r0 = 22;
            r7[r0] = r24;
            r24 = r17.header;
            r0 = 23;
            r7[r0] = r24;
            r24 = r17.headerText;
            r0 = 24;
            r7[r0] = r24;
            r0 = 25;
            r7[r0] = r10;
            r0 = 26;
            r7[r0] = r14;
            r16 = r14;
          case 1931:
            r14 = r7[27];
            if (!(r14 === r23)) { block = 2004; continue; }
            r14 = r7[28];
            if (!(r14 === r22)) { block = 2004; continue; }
            r14 = r7[29];
            if (!(r14 === r21)) { block = 2004; continue; }
            r14 = r7[30];
            if (!(r14 === r20)) { block = 2004; continue; }
            r14 = r7[31];
            if (!(r14 === r19)) { block = 2004; continue; }
            r14 = r7[32];
            if (!(r14 === r18)) { block = 2004; continue; }
            r14 = r7[33];
            if (!(r14 === r17)) { block = 2004; continue; }
            r14 = r7[34];
            if (!(r14 === r10)) { block = 2004; continue; }
            r14 = r7[35];
            block = 2251; continue;
          case 2004:
            r24 = r18.length;
            r0 = 0;
            if (r24 === r0) { block = 2035; continue; }
            r24 = r18.map;
            r5 = make29995(r5);
            r5 = Reflect.apply(r24, r18, [r5]);
            block = 2185; continue;
          case 2035:
            r29 = r13[5];
            r26 = r29.jsxs;
            r24 = r13[3];
            r25 = r24.View;
            r24 = {style: null, children: null};
            r27 = r17.emptyBlock;
            r24.style = r27;
            r31 = r29.jsx;
            r28 = r13[4];
            r30 = r28.default;
            r27 = {style: null, children: null};
            r32 = r17.emptyTitle;
            r27.style = r32;
            r32 = "misc.share.inbox.empty";
            r32 = Reflect.apply(r10, r1, [r32]);
            r27.children = r32;
            r30 = Reflect.apply(r31, r1, [r30, r27]);
            r27 = [];
            r27[0] = r30;
            r30 = r29.jsx;
            r29 = r28.default;
            r28 = {style: null, children: null};
            r31 = r17.emptyHint;
            r28.style = r31;
            r31 = "misc.share.inbox.emptyHint";
            r31 = Reflect.apply(r10, r1, [r31]);
            r28.children = r31;
            r28 = Reflect.apply(r30, r1, [r29, r28]);
            r27[1] = r28;
            r24.children = r27;
            r5 = Reflect.apply(r26, r1, [r25, r24]);
          case 2185:
            r0 = 27;
            r7[r0] = r23;
            r0 = 28;
            r7[r0] = r22;
            r0 = 29;
            r7[r0] = r21;
            r0 = 30;
            r7[r0] = r20;
            r0 = 31;
            r7[r0] = r19;
            r0 = 32;
            r7[r0] = r18;
            r0 = 33;
            r7[r0] = r17;
            r0 = 34;
            r7[r0] = r10;
            r0 = 35;
            r7[r0] = r5;
            r14 = r5;
          case 2251:
            r10 = r7[36];
            r5 = r17.body;
            if (!(r10 === r5)) { block = 2292; continue; }
            r10 = r7[37];
            r5 = r17.bodyContent;
            if (!(r10 === r5)) { block = 2292; continue; }
            r5 = r7[38];
            if (!(r5 === r14)) { block = 2292; continue; }
            r10 = r7[39];
            block = 2392; continue;
          case 2292:
            r5 = r13[5];
            r19 = r5.jsx;
            r5 = r13[3];
            r18 = r5.ScrollView;
            r5 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r20 = r17.body;
            r5.style = r20;
            r20 = r17.bodyContent;
            r5.contentContainerStyle = r20;
            r5.children = r14;
            r5 = Reflect.apply(r19, r1, [r18, r5]);
            r18 = r17.body;
            r0 = 36;
            r7[r0] = r18;
            r18 = r17.bodyContent;
            r0 = 37;
            r7[r0] = r18;
            r0 = 38;
            r7[r0] = r14;
            r0 = 39;
            r7[r0] = r5;
            r10 = r5;
          case 2392:
            r14 = r7[40];
            r5 = r17.shell;
            if (!(r14 === r5)) { block = 2428; continue; }
            r5 = r7[41];
            if (!(r5 === r16)) { block = 2428; continue; }
            r5 = r7[42];
            if (!(r5 === r10)) { block = 2428; continue; }
            r14 = r7[43];
            block = 2521; continue;
          case 2428:
            r5 = r13[5];
            r19 = r5.jsxs;
            r5 = r13[3];
            r18 = r5.View;
            r5 = {style: null, children: null};
            r20 = r17.shell;
            r5.style = r20;
            r20 = [];
            r20[0] = r16;
            r20[1] = r10;
            r5.children = r20;
            r5 = Reflect.apply(r19, r1, [r18, r5]);
            r17 = r17.shell;
            r0 = 40;
            r7[r0] = r17;
            r0 = 41;
            r7[r0] = r16;
            r0 = 42;
            r7[r0] = r10;
            r0 = 43;
            r7[r0] = r5;
            r14 = r5;
          case 2521:
            r5 = r7[44];
            if (!(r5 === r15)) { block = 2543; continue; }
            r5 = r7[45];
            if (!(r5 === r14)) { block = 2543; continue; }
            r10 = r7[46];
            block = 2611; continue;
          case 2543:
            r5 = r13[5];
            r17 = r5.jsx;
            r5 = r6[13];
            r5 = Reflect.apply(r12, r1, [r5]);
            r16 = r5.GestureDetector;
            r5 = {gesture: null, children: null};
            r5.gesture = r15;
            r5.children = r14;
            r5 = Reflect.apply(r17, r1, [r16, r5]);
            r0 = 44;
            r7[r0] = r15;
            r0 = 45;
            r7[r0] = r14;
            r0 = 46;
            r7[r0] = r5;
            r10 = r5;
          case 2611:
            r5 = r7[47];
            if (!(r5 === r11)) { block = 2649; continue; }
            r5 = r7[48];
            if (!(r5 === r10)) { block = 2649; continue; }
            r5 = r7[49];
            if (!(r5 === r9)) { block = 2649; continue; }
            r5 = r7[50];
            if (!(r5 === r8)) { block = 2649; continue; }
            r5 = r7[51];
            block = 2743; continue;
          case 2649:
            r13 = r13[5];
            r13 = r13.jsx;
            r6 = r6[14];
            r6 = Reflect.apply(r12, r1, [r6]);
            r12 = r6.ShellOverlay;
            r6 = {visible: null, title: null, right: null, children: null};
            r6.visible = r8;
            r6.title = r9;
            r6.right = r11;
            r6.children = r10;
            r6 = Reflect.apply(r13, r1, [r12, r6]);
            r0 = 47;
            r7[r0] = r11;
            r0 = 48;
            r7[r0] = r10;
            r0 = 49;
            r7[r0] = r9;
            r0 = 50;
            r7[r0] = r8;
            r0 = 51;
            r7[r0] = r6;
            r5 = r6;
          case 2743:
            return r5;
        }
      }
    }, env);
  }

  // F29992 · t2
  function make29992(env) {
    return H.capture(function t2() {
      const value = env[8];
      value(null);
      const value2 = env[0];
      value2();
      return void 0;
    }, env);
  }

  // F29993 · t3
  function make29993(env) {
    return H.capture(function t3(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[8];
      const value2 = make35658(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F29994 · style
  function make29994(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[6];
      r2 = r0.clearButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.6};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29995
  function make29995(env) {
    return H.capture(function fn29995(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r18 = H.scope(env);
            r3 = arg1;
            r18[0] = r3;
            r7 = r19[7];
            r5 = r3.id;
            r4 = r3.kind;
            r6 = [];
            r6[0] = r4;
            r8 = r3.source;
            r20 = "";
            r4 = r20;
            if (!r8) { block = 81; continue; }
            r10 = r19[5];
            r9 = {source: null};
            r8 = r3.source;
            r9.source = r8;
            r8 = "misc.share.inbox.source";
            r1 = void 0;
            r4 = Reflect.apply(r10, r1, [r8, r9]);
          case 81:
            r2 = r7 === r5;
            r6[1] = r4;
            r5 = r6.filter;
            r34 = globalThis;
            r4 = H.globalValue("Boolean");
            r6 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.join;
            r4 = " · ";
            r30 = Reflect.apply(r5, r6, [r4]);
            r23 = env.p;
            r17 = r23[5];
            r6 = r17.jsxs;
            r13 = r23[3];
            r5 = r13.View;
            r21 = r19[6];
            r4 = r21.card;
            r7 = [];
            r7[0] = r4;
            r8 = r2;
            if (!r8) { block = 171; continue; }
            r8 = r21.cardOpen;
          case 171:
            r4 = {style: null, children: null};
            r7[1] = r8;
            r4.style = r7;
            r9 = r17.jsxs;
            r8 = r13.View;
            r7 = {style: null, children: null};
            r10 = r21.cardHead;
            r7.style = r10;
            r12 = r17.jsxs;
            r11 = r13.Pressable;
            r10 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r14 = r21.cardTap;
            r10.style = r14;
            r14 = make35659(r18);
            r10.onPress = r14;
            r14 = {expanded: null};
            r14.expanded = r2;
            r10.accessibilityState = r14;
            r16 = r3.name;
            r14 = H.globalValue("HermesInternal");
            r15 = r14.concat;
            r14 = "，";
            r14 = Reflect.apply(r15, r20, [r16, r14, r30]);
            r10.accessibilityLabel = r14;
            r16 = r17.jsx;
            r15 = r23[6];
            r14 = {item: null, colors: null, styles: null};
            r14.item = r3;
            r27 = r19[4];
            r14.colors = r27;
            r14.styles = r21;
            r1 = void 0;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            r15 = [];
            r15[0] = r14;
            r24 = r17.jsxs;
            r22 = r13.View;
            r14 = {style: null, children: null};
            r16 = r21.cardMain;
            r14.style = r16;
            r28 = r17.jsxs;
            r26 = r13.View;
            r25 = {style: null, children: null};
            r16 = r21.titleRow;
            r25.style = r16;
            r31 = r17.jsx;
            r16 = r23[4];
            r29 = r16.default;
            r20 = {style: null, numberOfLines: 1, children: null};
            r32 = r21.name;
            r20.style = r32;
            r32 = r3.name;
            r20.children = r32;
            r20 = Reflect.apply(r31, r1, [r29, r20]);
            r29 = [];
            r29[0] = r20;
            r33 = r17.jsx;
            r32 = r16.default;
            r31 = {style: null, numberOfLines: 1, children: null};
            r20 = r21.time;
            r31.style = r20;
            r36 = r3.receivedAt;
            r20 = r19[5];
            r37 = H.globalValue("Date");
            r35 = r37.now;
            r35 = Reflect.apply(r35, r37, []);
            r37 = r35 - r36;
            r36 = H.globalValue("Number");
            r35 = r36.isFinite;
            r35 = Reflect.apply(r35, r36, [r37]);
            if (!r35) { block = 688; continue; }
            r0 = 60000;
            if (r37 < r0) { block = 688; continue; }
            r36 = H.globalValue("Math");
            r35 = r36.floor;
            r0 = r37 / r0;
            r35 = Reflect.apply(r35, r36, [r0]);
            r0 = 60;
            if (r35 < r0) { block = 666; continue; }
            r37 = H.globalValue("Math");
            r36 = r37.floor;
            r0 = r35 / r0;
            r36 = Reflect.apply(r36, r37, [r0]);
            r0 = 24;
            if (r36 < r0) { block = 644; continue; }
            r37 = {count: null};
            r38 = H.globalValue("Math");
            r34 = r38.floor;
            r0 = r36 / r0;
            r34 = Reflect.apply(r34, r38, [r0]);
            r37.count = r34;
            r34 = "common.daysAgo";
            r34 = Reflect.apply(r20, r1, [r34, r37]);
            block = 697; continue;
          case 644:
            r37 = {count: null};
            r37.count = r36;
            r36 = "common.hoursAgo";
            r34 = Reflect.apply(r20, r1, [r36, r37]);
            block = 697; continue;
          case 666:
            r36 = {count: null};
            r36.count = r35;
            r35 = "common.minutesAgo";
            r34 = Reflect.apply(r20, r1, [r35, r36]);
            block = 697; continue;
          case 688:
            r35 = "common.justNow";
            r34 = Reflect.apply(r20, r1, [r35]);
          case 697:
            r31.children = r34;
            r31 = Reflect.apply(r33, r1, [r32, r31]);
            r29[1] = r31;
            r25.children = r29;
            r26 = Reflect.apply(r28, r1, [r26, r25]);
            r25 = [];
            r25[0] = r26;
            r29 = r17.jsx;
            r28 = r16.default;
            r26 = {style: null, numberOfLines: 1, children: null};
            r31 = r21.meta;
            r26.style = r31;
            r26.children = r30;
            r26 = Reflect.apply(r29, r1, [r28, r26]);
            r25[1] = r26;
            r14.children = r25;
            r14 = Reflect.apply(r24, r1, [r22, r14]);
            r15[1] = r14;
            r22 = null;
            if (r2) { block = 841; continue; }
            r26 = r17.jsx;
            r25 = r23[0];
            r24 = r23[1];
            r24 = r24[7];
            r24 = Reflect.apply(r25, r1, [r24]);
            r25 = r24.IconChevronRightOutline14;
            r24 = {size: 12, color: null};
            r28 = r27.textMuted;
            r24.color = r28;
            r22 = Reflect.apply(r26, r1, [r25, r24]);
          case 841:
            r15[2] = r22;
            r10.children = r15;
            r11 = Reflect.apply(r12, r1, [r11, r10]);
            r10 = [];
            r10[0] = r11;
            r11 = null;
            if (!r2) { block = 982; continue; }
            r22 = r17.jsx;
            r15 = r13.Pressable;
            r12 = {style: null, onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r24 = make35660(r19);
            r12.style = r24;
            r24 = make35661(r18);
            r12.onPress = r24;
            r24 = "misc.share.inbox.delete";
            r24 = Reflect.apply(r20, r1, [r24]);
            r12.accessibilityLabel = r24;
            r26 = r17.jsx;
            r25 = r23[0];
            r24 = r23[1];
            r24 = r24[7];
            r24 = Reflect.apply(r25, r1, [r24]);
            r25 = r24.IconCloseOutline16;
            r24 = {size: 14, color: null};
            r27 = r27.textMuted;
            r24.color = r27;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r12.children = r24;
            r11 = Reflect.apply(r22, r1, [r15, r12]);
          case 982:
            r10[1] = r11;
            r7.children = r10;
            r8 = Reflect.apply(r9, r1, [r8, r7]);
            r7 = [];
            r7[0] = r8;
            r8 = null;
            if (!r2) { block = 1257; continue; }
            r11 = r17.jsxs;
            r10 = r13.View;
            r9 = {style: null, children: null};
            r12 = r21.actionPanel;
            r9.style = r12;
            r12 = r19[3];
            r14 = null;
            if (!r12) { block = 1129; continue; }
            r22 = r17.jsx;
            r15 = r13.View;
            r12 = {style: null, children: null};
            r24 = r21.actionBar;
            r12.style = r24;
            r24 = r23[0];
            r23 = r23[1];
            r23 = r23[12];
            r23 = Reflect.apply(r24, r1, [r23]);
            r23 = r23.shareActionsFor;
            r2 = true;
            r25 = Reflect.apply(r23, r1, [r3, r2]);
            r24 = r25.map;
            r23 = make35662(r18);
            r23 = Reflect.apply(r24, r25, [r23]);
            r12.children = r23;
            r14 = Reflect.apply(r22, r1, [r15, r12]);
          case 1129:
            r12 = [];
            r12[0] = r14;
            r15 = r17.jsx;
            r14 = r13.Pressable;
            r13 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r19 = make35663(r19);
            r13.style = r19;
            r18 = make35664(r18);
            r13.onPress = r18;
            r19 = "misc.share.inbox.action.forward";
            r18 = Reflect.apply(r20, r1, [r19]);
            r13.accessibilityLabel = r18;
            r18 = r17.jsx;
            r17 = r16.default;
            r16 = {style: null, numberOfLines: 1, children: null};
            r21 = r21.primaryButtonText;
            r16.style = r21;
            r19 = Reflect.apply(r20, r1, [r19]);
            r16.children = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r12[1] = r13;
            r9.children = r12;
            r8 = Reflect.apply(r11, r1, [r10, r9]);
          case 1257:
            r7[1] = r8;
            r4.children = r7;
            r3 = r3.id;
            r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F35658
  function make35658(env) {
    return H.capture(function fn35658(arg1) {
      var r0, r1, r2, r3;
      r0 = env;
      r1 = r0[0];
      r3 = r1.id;
      r2 = arg1;
      r0 = null;
      if (!(r2 === r3)) {
        r0 = r1.id;
      }
      return r0;
    }, env);
  }

  // F35659 · onPress
  function make35659(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[9];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F35660 · style
  function make35660(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[6];
      r2 = r0.deleteButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.6};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35661 · onPress
  function make35661(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      value(value2);
      const value3 = get_p[8];
      value3(null);
      return void 0;
    }, env);
  }

  // F35662
  function make35662(env) {
    return H.capture(function fn35662(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env.p.p;
      const value2 = value[5];
      const get_jsx = value2.jsx;
      const value3 = value[3];
      const get_Pressable = value3.Pressable;
      const value4 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityHint: null, children: null};
      const get_p = env.p;
      value4.style = make37976(get_p);
      value4.onPress = make37977(scope);
      const value5 = get_p[5];
      const value6 = value[0];
      const value7 = value[1];
      const value8 = value7[12];
      const value9 = value6(value8);
      const get_shareActionLabelKey = value9.shareActionLabelKey;
      const value10 = get_shareActionLabelKey(arg1);
      const value11 = value5(value10);
      value4.accessibilityLabel = value11;
      const value12 = value7[12];
      const value13 = value6(value12);
      const get_shareActionHintKey = value13.shareActionHintKey;
      const value14 = get_shareActionHintKey(arg1);
      const value15 = value5(value14);
      value4.accessibilityHint = value15;
      const get_jsx2 = value2.jsx;
      const value16 = value[4];
      const get_default = value16.default;
      const value17 = {style: null, numberOfLines: 1, children: null};
      const value18 = get_p[6];
      const get_actionChipText = value18.actionChipText;
      value17.style = get_actionChipText;
      const value19 = value7[12];
      const value20 = value6(value19);
      const get_shareActionLabelKey2 = value20.shareActionLabelKey;
      const value21 = get_shareActionLabelKey2(arg1);
      const value22 = value5(value21);
      value17.children = value22;
      const value23 = get_jsx2(get_default, value17);
      value4.children = value23;
      return get_jsx(get_Pressable, value4, arg1);
    }, env);
  }

  // F35663 · style
  function make35663(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[6];
      r2 = r0.primaryButton;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.85};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35664 · onPress
  function make35664(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F37976 · style
  function make37976(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[6];
      r3 = r2.actionChip;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.actionChipPressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F37977 · onPress
  function make37977(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[3];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = env[0];
      return value2(value3, value4);
    }, env);
  }

  return make2981(void 0);
};
