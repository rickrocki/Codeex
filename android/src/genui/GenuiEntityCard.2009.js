// Metro 2009 · GenuiEntityCard
module.exports = function(H) {
  // F2010
  function make2010(env) {
    return H.capture(function module2009(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make14197(void 0);
      scope[8] = make14198(scope);
      scope[9] = make14200(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiEntityCard = make14199(scope);
      exports.GenuiPopover = make14196(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {pressed: null, popoverRoot: null, popoverHeader: null, popoverLabel: null, popoverHint: null, popoverBody: null, card: null, cardMain: null, cardBody: null, avatarImage: null, avatarInitial: null, avatarInitialText: null, name: null, description: null, metaList: null, metaRow: null, metaLabel: null, metaValue: null, footer: null, sourceRow: null, sourcePrefix: null, sourceLink: null, actionButton: null, actionLabel: null};
      const value14 = {opacity: 0.72};
      value13.pressed = value14;
      const value15 = {rowGap: 6};
      value13.popoverRoot = value15;
      const value16 = {flexDirection: "row", alignItems: "center", columnGap: 8, minHeight: 44, borderWidth: null, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.borderWidth = get_hairlineWidth;
      value13.popoverHeader = value16;
      const value17 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 20, fontWeight: "500"};
      value13.popoverLabel = value17;
      const value18 = {fontSize: 12, lineHeight: 18};
      value13.popoverHint = value18;
      const value19 = {borderWidth: null, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value19.borderWidth = get_hairlineWidth2;
      value13.popoverBody = value19;
      const value20 = {borderWidth: null, borderRadius: 12, paddingHorizontal: 12, paddingTop: 12, paddingBottom: 10, rowGap: 8};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value20.borderWidth = get_hairlineWidth3;
      value13.card = value20;
      const value21 = {flexDirection: "row", alignItems: "flex-start", columnGap: 10};
      value13.cardMain = value21;
      const value22 = {flex: 1, minWidth: 0, rowGap: 4};
      value13.cardBody = value22;
      const value23 = {width: 44, height: 44, borderRadius: 22, borderWidth: null};
      const get_StyleSheet5 = imported3.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value23.borderWidth = get_hairlineWidth4;
      value13.avatarImage = value23;
      const value24 = {width: 44, height: 44, borderRadius: 22, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet6 = imported3.StyleSheet;
      const get_hairlineWidth5 = get_StyleSheet6.hairlineWidth;
      value24.borderWidth = get_hairlineWidth5;
      value13.avatarInitial = value24;
      const value25 = {fontSize: 18, fontWeight: "600"};
      value13.avatarInitialText = value25;
      const value26 = {fontSize: 15, lineHeight: 21, fontWeight: "700"};
      value13.name = value26;
      const value27 = {minWidth: 0};
      value13.description = value27;
      const value28 = {rowGap: 2, marginTop: 2};
      value13.metaList = value28;
      const value29 = {flexDirection: "row", columnGap: 8, alignItems: "baseline"};
      value13.metaRow = value29;
      const value30 = {fontSize: 12, lineHeight: 18};
      value13.metaLabel = value30;
      const value31 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 19, fontWeight: "500"};
      value13.metaValue = value31;
      const value32 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 8, rowGap: 6, borderTopWidth: null, paddingTop: 8};
      const get_StyleSheet7 = imported3.StyleSheet;
      const get_hairlineWidth6 = get_StyleSheet7.hairlineWidth;
      value32.borderTopWidth = get_hairlineWidth6;
      value13.footer = value32;
      const value33 = {flexDirection: "row", alignItems: "center", columnGap: 6, minHeight: 32, flexShrink: 1};
      value13.sourceRow = value33;
      const value34 = {fontSize: 12, lineHeight: 18};
      value13.sourcePrefix = value34;
      const value35 = {fontSize: 12, lineHeight: 18, textDecorationLine: "underline", flexShrink: 1};
      value13.sourceLink = value35;
      const value36 = {minHeight: 34, borderRadius: 12, borderWidth: null, paddingHorizontal: 12, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet8 = imported3.StyleSheet;
      const get_hairlineWidth7 = get_StyleSheet8.hairlineWidth;
      value36.borderWidth = get_hairlineWidth7;
      value13.actionButton = value36;
      const value37 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value13.actionLabel = value37;
      const value38 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[10] = value38;
      return void 0;
    }, env);
  }

  // F14196 · GenuiPopover
  function make14196(env) {
    return H.capture(function GenuiPopover(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r5 = H.scope(env);
            r17 = r12[0];
            r16 = r12[1];
            r6 = r16[8];
            r2 = void 0;
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.c;
            r0 = 44;
            r7 = Reflect.apply(r6, r2, [r0]);
            r6 = arg1;
            r8 = r6.node;
            r6 = r16[9];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.useT;
            r18 = Reflect.apply(r6, r2, []);
            r6 = r16[10];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r11 = r6.colors;
            r5[0] = r11;
            r9 = r7[0];
            r6 = r8.props;
            r6 = r6.label;
            if (!(r9 === r6)) { block = 133; continue; }
            r9 = r7[1];
            r6 = r8.props;
            r6 = r6.title;
            if (!(r9 === r6)) { block = 133; continue; }
            r9 = r7[2];
            block = 248; continue;
          case 133:
            r6 = r16[7];
            r6 = Reflect.apply(r17, r2, [r6]);
            r10 = r6.asString;
            r6 = r8.props;
            r6 = r6.label;
            r6 = Reflect.apply(r10, r2, [r6]);
            r3 = null;
            if (!(r6 == r3)) { block = 197; continue; }
            r10 = r16[7];
            r10 = Reflect.apply(r17, r2, [r10]);
            r13 = r10.asString;
            r10 = r8.props;
            r10 = r10.title;
            r6 = Reflect.apply(r13, r2, [r10]);
          case 197:
            if (!(r6 == r3)) { block = 205; continue; }
            r6 = "";
          case 205:
            r10 = r8.props;
            r10 = r10.label;
            r0 = 0;
            r7[r0] = r10;
            r10 = r8.props;
            r10 = r10.title;
            r0 = 1;
            r7[r0] = r10;
            r0 = 2;
            r7[r0] = r6;
            r9 = r6;
          case 248:
            r10 = r7[3];
            r6 = r8.props;
            r6 = r6.content;
            if (!(r10 === r6)) { block = 290; continue; }
            r10 = r7[4];
            r6 = r8.props;
            r6 = r6.text;
            if (!(r10 === r6)) { block = 290; continue; }
            r10 = r7[5];
            block = 406; continue;
          case 290:
            r6 = r16[7];
            r6 = Reflect.apply(r17, r2, [r6]);
            r13 = r6.asString;
            r6 = r8.props;
            r6 = r6.content;
            r6 = Reflect.apply(r13, r2, [r6]);
            r3 = null;
            if (!(r6 == r3)) { block = 354; continue; }
            r13 = r16[7];
            r13 = Reflect.apply(r17, r2, [r13]);
            r14 = r13.asString;
            r13 = r8.props;
            r13 = r13.text;
            r6 = Reflect.apply(r14, r2, [r13]);
          case 354:
            if (!(r6 == r3)) { block = 362; continue; }
            r6 = "";
          case 362:
            r13 = r8.props;
            r13 = r13.content;
            r0 = 3;
            r7[r0] = r13;
            r8 = r8.props;
            r8 = r8.text;
            r0 = 4;
            r7[r0] = r8;
            r0 = 5;
            r7[r0] = r6;
            r10 = r6;
          case 406:
            r6 = r12[2];
            r6 = r6.useState;
            r3 = false;
            r6 = Reflect.apply(r6, r2, [r3]);
            r14 = r6;
            r8 = H.begin(r14);
            r6 = r14;
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r6 = r8;
            r3 = r6 === r2;
            r6 = void 0;
            if (r3) { block = 450; continue; }
            r6 = r13;
          case 450:
            r13 = void 0;
            if (r3) { block = 480; continue; }
            step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
            r15 = r8;
            r4 = r15 === r2;
            r13 = void 0;
            r3 = r4;
            if (r4) { block = 480; continue; }
            r13 = r14;
            r3 = r4;
          case 480:
            r5[1] = r13;
            if (r3) { block = 490; continue; }
            H.close(r8, false);
          case 490:
            if (r9) { block = 500; continue; }
            if (r10) { block = 500; continue; }
            r3 = null;
            return r3;
          case 500:
            r8 = r7[6];
            if (!(r8 === r6)) { block = 514; continue; }
            r14 = r7[7];
            block = 541; continue;
          case 514:
            r8 = {expanded: null};
            r8.expanded = r6;
            r0 = 6;
            r7[r0] = r6;
            r0 = 7;
            r7[r0] = r8;
            r14 = r8;
          case 541:
            r13 = r7[8];
            r8 = globalThis;
            r19 = H.globalValue("Symbol");
            r15 = r19.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r15, r19, [r8]);
            if (r13 === r8) { block = 577; continue; }
            r21 = r7[8];
            block = 592; continue;
          case 577:
            r8 = make24955(r5);
            r0 = 8;
            r7[r0] = r8;
            r21 = r8;
          case 592:
            r13 = r7[9];
            r8 = r11.border;
            if (!(r13 === r8)) { block = 625; continue; }
            r13 = r7[10];
            r8 = r11.innerBlockBg;
            if (!(r13 === r8)) { block = 625; continue; }
            r13 = r7[11];
            block = 665; continue;
          case 625:
            r5 = make24956(r5);
            r8 = r11.border;
            r0 = 9;
            r7[r0] = r8;
            r8 = r11.innerBlockBg;
            r0 = 10;
            r7[r0] = r8;
            r0 = 11;
            r7[r0] = r5;
            r13 = r5;
          case 665:
            r8 = r7[12];
            r5 = r11.text;
            if (!(r8 === r5)) { block = 684; continue; }
            r15 = r7[13];
            block = 743; continue;
          case 684:
            r5 = r12[10];
            r8 = r5.popoverLabel;
            r5 = [];
            r5[0] = r8;
            r8 = {color: null};
            r19 = r11.text;
            r8.color = r19;
            r5[1] = r8;
            r8 = r11.text;
            r0 = 12;
            r7[r0] = r8;
            r0 = 13;
            r7[r0] = r5;
            r15 = r5;
          case 743:
            if (r9) { block = 749; continue; }
            r9 = r10;
          case 749:
            r5 = r7[14];
            if (!(r5 === r15)) { block = 771; continue; }
            r5 = r7[15];
            if (!(r5 === r9)) { block = 771; continue; }
            r8 = r7[16];
            block = 837; continue;
          case 771:
            r5 = r12[6];
            r20 = r5.jsx;
            r5 = r12[4];
            r19 = r5.default;
            r5 = {style: null, numberOfLines: 2, children: null};
            r5.style = r15;
            r5.children = r9;
            r5 = Reflect.apply(r20, r2, [r19, r5]);
            r0 = 14;
            r7[r0] = r15;
            r0 = 15;
            r7[r0] = r9;
            r0 = 16;
            r7[r0] = r5;
            r8 = r5;
          case 837:
            r9 = r7[17];
            r5 = r11.accent;
            if (!(r9 === r5)) { block = 856; continue; }
            r9 = r7[18];
            block = 915; continue;
          case 856:
            r5 = r12[10];
            r15 = r5.popoverHint;
            r5 = [];
            r5[0] = r15;
            r15 = {color: null};
            r19 = r11.accent;
            r15.color = r19;
            r5[1] = r15;
            r15 = r11.accent;
            r0 = 17;
            r7[r0] = r15;
            r0 = 18;
            r7[r0] = r5;
            r9 = r5;
          case 915:
            r5 = r7[19];
            if (!(r5 === r6)) { block = 937; continue; }
            r5 = r7[20];
            if (!(r5 === r18)) { block = 937; continue; }
            r15 = r7[21];
            block = 984; continue;
          case 937:
            if (r6) { block = 951; continue; }
            r5 = "genui.popoverMore";
            r5 = Reflect.apply(r18, r2, [r5]);
            block = 960; continue;
          case 951:
            r19 = "genui.popoverLess";
            r5 = Reflect.apply(r18, r2, [r19]);
          case 960:
            r0 = 19;
            r7[r0] = r6;
            r0 = 20;
            r7[r0] = r18;
            r0 = 21;
            r7[r0] = r5;
            r15 = r5;
          case 984:
            r5 = r7[22];
            if (!(r5 === r15)) { block = 1006; continue; }
            r5 = r7[23];
            if (!(r5 === r9)) { block = 1006; continue; }
            r18 = r7[24];
            block = 1068; continue;
          case 1006:
            r5 = r12[6];
            r20 = r5.jsx;
            r5 = r12[4];
            r19 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r9;
            r5.children = r15;
            r5 = Reflect.apply(r20, r2, [r19, r5]);
            r0 = 22;
            r7[r0] = r15;
            r0 = 23;
            r7[r0] = r9;
            r0 = 24;
            r7[r0] = r5;
            r18 = r5;
          case 1068:
            r1 = 0;
            if (!r6) { block = 1076; continue; }
            r1 = 180;
          case 1076:
            r9 = r7[25];
            r5 = r11.textMuted;
            if (!(r9 === r5)) { block = 1095; continue; }
            r9 = r7[26];
            block = 1166; continue;
          case 1095:
            r5 = r12[6];
            r19 = r5.jsx;
            r5 = r16[11];
            r5 = Reflect.apply(r17, r2, [r5]);
            r15 = r5.IconChevronDownOutline14;
            r5 = {size: 14, color: null};
            r20 = r11.textMuted;
            r5.color = r20;
            r5 = Reflect.apply(r19, r2, [r15, r5]);
            r15 = r11.textMuted;
            r0 = 25;
            r7[r0] = r15;
            r0 = 26;
            r7[r0] = r5;
            r9 = r5;
          case 1166:
            r5 = r7[27];
            if (!(r5 === r1)) { block = 1188; continue; }
            r5 = r7[28];
            if (!(r5 === r9)) { block = 1188; continue; }
            r15 = r7[29];
            block = 1256; continue;
          case 1188:
            r5 = r12[6];
            r20 = r5.jsx;
            r5 = r16[12];
            r5 = Reflect.apply(r17, r2, [r5]);
            r19 = r5.SpringRotate;
            r5 = {degrees: null, children: null};
            r5.degrees = r1;
            r5.children = r9;
            r5 = Reflect.apply(r20, r2, [r19, r5]);
            r0 = 27;
            r7[r0] = r1;
            r0 = 28;
            r7[r0] = r9;
            r0 = 29;
            r7[r0] = r5;
            r15 = r5;
          case 1256:
            r5 = r7[30];
            if (!(r5 === r18)) { block = 1302; continue; }
            r5 = r7[31];
            if (!(r5 === r15)) { block = 1302; continue; }
            r5 = r7[32];
            if (!(r5 === r14)) { block = 1302; continue; }
            r5 = r7[33];
            if (!(r5 === r13)) { block = 1302; continue; }
            r5 = r7[34];
            if (!(r5 === r8)) { block = 1302; continue; }
            r9 = r7[35];
            block = 1413; continue;
          case 1302:
            r5 = r12[6];
            r20 = r5.jsxs;
            r5 = r12[3];
            r19 = r5.Pressable;
            r5 = {accessibilityRole: "button", accessibilityState: null, onPress: null, style: null, children: null};
            r5.accessibilityState = r14;
            r5.onPress = r21;
            r5.style = r13;
            r21 = [];
            r21[0] = r8;
            r21[1] = r18;
            r21[2] = r15;
            r5.children = r21;
            r5 = Reflect.apply(r20, r2, [r19, r5]);
            r0 = 30;
            r7[r0] = r18;
            r0 = 31;
            r7[r0] = r15;
            r0 = 32;
            r7[r0] = r14;
            r0 = 33;
            r7[r0] = r13;
            r0 = 34;
            r7[r0] = r8;
            r0 = 35;
            r7[r0] = r5;
            r9 = r5;
          case 1413:
            r8 = r7[36];
            r5 = r11.border;
            if (!(r8 === r5)) { block = 1464; continue; }
            r8 = r7[37];
            r5 = r11.cardBg;
            if (!(r8 === r5)) { block = 1464; continue; }
            r5 = r7[38];
            if (!(r5 === r10)) { block = 1464; continue; }
            r5 = r7[39];
            if (!(r5 === r6)) { block = 1464; continue; }
            r8 = r7[40];
            block = 1652; continue;
          case 1464:
            r5 = null;
            if (!r6) { block = 1604; continue; }
            r5 = null;
            if (!r10) { block = 1604; continue; }
            r18 = r12[6];
            r15 = r18.jsx;
            r13 = r12[3];
            r14 = r13.View;
            r13 = {style: null, children: null};
            r19 = r12[10];
            r20 = r19.popoverBody;
            r19 = [];
            r19[0] = r20;
            r20 = {borderColor: null, backgroundColor: null};
            r21 = r11.border;
            r20.borderColor = r21;
            r21 = r11.cardBg;
            r20.backgroundColor = r21;
            r19[1] = r20;
            r13.style = r19;
            r18 = r18.jsx;
            r16 = r16[13];
            r16 = Reflect.apply(r17, r2, [r16]);
            r17 = r16.GenuiRichText;
            r16 = {content: null, size: 13};
            r16.content = r10;
            r16 = Reflect.apply(r18, r2, [r17, r16]);
            r13.children = r16;
            r5 = Reflect.apply(r15, r2, [r14, r13]);
          case 1604:
            r13 = r11.border;
            r0 = 36;
            r7[r0] = r13;
            r11 = r11.cardBg;
            r0 = 37;
            r7[r0] = r11;
            r0 = 38;
            r7[r0] = r10;
            r0 = 39;
            r7[r0] = r6;
            r0 = 40;
            r7[r0] = r5;
            r8 = r5;
          case 1652:
            r5 = r7[41];
            if (!(r5 === r9)) { block = 1674; continue; }
            r5 = r7[42];
            if (!(r5 === r8)) { block = 1674; continue; }
            r5 = r7[43];
            block = 1758; continue;
          case 1674:
            r6 = r12[6];
            r11 = r6.jsxs;
            r6 = r12[3];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r12 = r12[10];
            r12 = r12.popoverRoot;
            r6.style = r12;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r6.children = r12;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 41;
            r7[r0] = r9;
            r0 = 42;
            r7[r0] = r8;
            r0 = 43;
            r7[r0] = r6;
            r5 = r6;
          case 1758:
            return r5;
        }
      }
    }, env);
  }

  // F14197 · _temp
  function make14197(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F14198 · EntityAvatar
  function make14198(env) {
    return H.capture(function EntityAvatar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r7 = r5[0];
            r4 = r5[1];
            r6 = r4[8];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.c;
            r0 = 20;
            r6 = Reflect.apply(r6, r1, [r0]);
            r9 = r8.image;
            r10 = r8.initial;
            r11 = r8.alt;
            r4 = r4[10];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r7 = r4.colors;
            r4 = r5[2];
            r4 = r4.useState;
            r2 = false;
            r8 = Reflect.apply(r4, r1, [r2]);
            r4 = r8;
            r12 = H.begin(r4);
            r8 = r4;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r8 = r12;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 123; continue; }
            r8 = r13;
          case 123:
            r13 = void 0;
            if (r2) { block = 153; continue; }
            step = H.next(r12); if (step) { r4 = step.value; } else { r12 = r4 = void 0; };
            r14 = r12;
            r3 = r14 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 153; continue; }
            r13 = r4;
            r2 = r3;
          case 153:
            r4 = H.scope(null);
            r4[0] = r13;
            if (r2) { block = 169; continue; }
            H.close(r12, false);
          case 169:
            if (!r9) { block = 468; continue; }
            if (r8) { block = 468; continue; }
            r8 = r6[0];
            if (!(r8 === r9)) { block = 195; continue; }
            r12 = r6[1];
            block = 221; continue;
          case 195:
            r8 = {uri: null};
            r8.uri = r9;
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r8;
            r12 = r8;
          case 221:
            if (r11) { block = 226; continue; }
            r11 = void 0;
          case 226:
            r9 = r6[2];
            r8 = globalThis;
            r14 = H.globalValue("Symbol");
            r13 = r14.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r13, r14, [r8]);
            if (r9 === r8) { block = 262; continue; }
            r15 = r6[2];
            block = 277; continue;
          case 262:
            r4 = make24957(r4);
            r0 = 2;
            r6[r0] = r4;
            r15 = r4;
          case 277:
            r8 = r6[3];
            r4 = r7.border;
            if (!(r8 === r4)) { block = 296; continue; }
            r9 = r6[4];
            block = 355; continue;
          case 296:
            r4 = r5[10];
            r8 = r4.avatarImage;
            r4 = [];
            r4[0] = r8;
            r8 = {borderColor: null};
            r13 = r7.border;
            r8.borderColor = r13;
            r4[1] = r8;
            r8 = r7.border;
            r0 = 3;
            r6[r0] = r8;
            r0 = 4;
            r6[r0] = r4;
            r9 = r4;
          case 355:
            r4 = r6[5];
            if (!(r4 === r12)) { block = 385; continue; }
            r4 = r6[6];
            if (!(r4 === r11)) { block = 385; continue; }
            r4 = r6[7];
            if (!(r4 === r9)) { block = 385; continue; }
            r4 = r6[8];
            block = 466; continue;
          case 385:
            r8 = r5[6];
            r14 = r8.jsx;
            r8 = r5[5];
            r13 = r8.default;
            r8 = {source: null, accessibilityLabel: null, onError: null, style: null, resizeMode: "cover"};
            r8.source = r12;
            r8.accessibilityLabel = r11;
            r8.onError = r15;
            r8.style = r9;
            r8 = Reflect.apply(r14, r1, [r13, r8]);
            r0 = 5;
            r6[r0] = r12;
            r0 = 6;
            r6[r0] = r11;
            r0 = 7;
            r6[r0] = r9;
            r0 = 8;
            r6[r0] = r8;
            r4 = r8;
          case 466:
            return r4;
          case 468:
            r8 = r6[9];
            r4 = r7.border;
            if (!(r8 === r4)) { block = 500; continue; }
            r8 = r6[10];
            r4 = r7.primary;
            if (!(r8 === r4)) { block = 500; continue; }
            r8 = r6[11];
            block = 580; continue;
          case 500:
            r4 = r5[10];
            r9 = r4.avatarInitial;
            r4 = [];
            r4[0] = r9;
            r9 = {backgroundColor: null, borderColor: null};
            r11 = r7.primary;
            r9.backgroundColor = r11;
            r11 = r7.border;
            r9.borderColor = r11;
            r4[1] = r9;
            r9 = r7.border;
            r0 = 9;
            r6[r0] = r9;
            r9 = r7.primary;
            r0 = 10;
            r6[r0] = r9;
            r0 = 11;
            r6[r0] = r4;
            r8 = r4;
          case 580:
            r9 = r6[12];
            r4 = r7.white;
            if (!(r9 === r4)) { block = 600; continue; }
            r9 = r6[13];
            block = 661; continue;
          case 600:
            r4 = r5[10];
            r11 = r4.avatarInitialText;
            r4 = [];
            r4[0] = r11;
            r11 = {color: null};
            r12 = r7.white;
            r11.color = r12;
            r4[1] = r11;
            r7 = r7.white;
            r0 = 12;
            r6[r0] = r7;
            r0 = 13;
            r6[r0] = r4;
            r9 = r4;
          case 661:
            r4 = r6[14];
            if (!(r4 === r10)) { block = 683; continue; }
            r4 = r6[15];
            if (!(r4 === r9)) { block = 683; continue; }
            r7 = r6[16];
            block = 745; continue;
          case 683:
            r4 = r5[6];
            r12 = r4.jsx;
            r4 = r5[4];
            r11 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r9;
            r4.children = r10;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 14;
            r6[r0] = r10;
            r0 = 15;
            r6[r0] = r9;
            r0 = 16;
            r6[r0] = r4;
            r7 = r4;
          case 745:
            r4 = r6[17];
            if (!(r4 === r8)) { block = 767; continue; }
            r4 = r6[18];
            if (!(r4 === r7)) { block = 767; continue; }
            r4 = r6[19];
            block = 829; continue;
          case 767:
            r9 = r5[6];
            r10 = r9.jsx;
            r5 = r5[3];
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 17;
            r6[r0] = r8;
            r0 = 18;
            r6[r0] = r7;
            r0 = 19;
            r6[r0] = r5;
            r4 = r5;
          case 829:
            return r4;
        }
      }
    }, env);
  }

  // F14199 · GenuiEntityCard
  function make14199(env) {
    return H.capture(function GenuiEntityCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = env;
            r19 = H.scope(env);
            r33 = r24[0];
            r32 = r24[1];
            r3 = r32[8];
            r1 = void 0;
            r3 = Reflect.apply(r33, r1, [r3]);
            r3 = r3.c;
            r0 = 11;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r8 = r3.node;
            r3 = r32[14];
            r3 = Reflect.apply(r33, r1, [r3]);
            r3 = r3.useAttachmentScope;
            r7 = Reflect.apply(r3, r1, []);
            r19[0] = r7;
            r3 = r32[9];
            r3 = Reflect.apply(r33, r1, [r3]);
            r3 = r3.useT;
            r6 = Reflect.apply(r3, r1, []);
            r3 = r32[10];
            r3 = Reflect.apply(r33, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r9 = r3.colors;
            r19[1] = r9;
            r3 = r32[13];
            r3 = Reflect.apply(r33, r1, [r3]);
            r3 = r3.useGenuiActions;
            r10 = Reflect.apply(r3, r1, []);
            r19[2] = r10;
            r3 = r5[0];
            if (!(r3 === r10)) { block = 186; continue; }
            r3 = r5[1];
            if (!(r3 === r9)) { block = 186; continue; }
            r3 = r5[2];
            if (!(r3 === r8)) { block = 186; continue; }
            r3 = r5[3];
            if (!(r3 === r7)) { block = 186; continue; }
            r3 = r5[4];
            if (!(r3 === r6)) { block = 186; continue; }
            r3 = r5[5];
            block = 1317; continue;
          case 186:
            r4 = r32[15];
            r4 = Reflect.apply(r33, r1, [r4]);
            r11 = r4.normalizeEntity;
            r4 = r8.props;
            r20 = Reflect.apply(r11, r1, [r4]);
            r19[3] = r20;
            r4 = r32[7];
            r4 = Reflect.apply(r33, r1, [r4]);
            r11 = r4.asString;
            r4 = r8.props;
            r4 = r4.id;
            r4 = Reflect.apply(r11, r1, [r4]);
            r21 = null;
            if (!(r4 == r21)) { block = 279; continue; }
            r11 = r32[7];
            r11 = Reflect.apply(r33, r1, [r11]);
            r12 = r11.asString;
            r11 = r8.props;
            r11 = r11.name;
            r4 = Reflect.apply(r12, r1, [r11]);
          case 279:
            if (!(r4 == r21)) { block = 288; continue; }
            r4 = r8.key;
          case 288:
            r19[4] = r4;
            r4 = make24959(r19);
            r19[5] = r4;
            r11 = r5[6];
            r4 = r9.border;
            if (!(r11 === r4)) { block = 333; continue; }
            r11 = r5[7];
            r4 = r9.cardBg;
            if (!(r11 === r4)) { block = 333; continue; }
            r13 = r5[8];
            block = 412; continue;
          case 333:
            r4 = r24[10];
            r11 = r4.card;
            r4 = [];
            r4[0] = r11;
            r11 = {borderColor: null, backgroundColor: null};
            r12 = r9.border;
            r11.borderColor = r12;
            r12 = r9.cardBg;
            r11.backgroundColor = r12;
            r4[1] = r11;
            r11 = r9.border;
            r0 = 6;
            r5[r0] = r11;
            r11 = r9.cardBg;
            r0 = 7;
            r5[r0] = r11;
            r0 = 8;
            r5[r0] = r4;
            r13 = r4;
          case 412:
            r11 = r5[9];
            r4 = r9.text;
            if (!(r11 === r4)) { block = 431; continue; }
            r30 = r5[10];
            block = 489; continue;
          case 431:
            r4 = r24[10];
            r11 = r4.name;
            r4 = [];
            r4[0] = r11;
            r11 = {color: null};
            r12 = r9.text;
            r11.color = r12;
            r4[1] = r11;
            r11 = r9.text;
            r0 = 9;
            r5[r0] = r11;
            r0 = 10;
            r5[r0] = r4;
            r30 = r4;
          case 489:
            r26 = r24[6];
            r12 = r26.jsxs;
            r18 = r24[3];
            r11 = r18.View;
            r4 = {style: null, children: null};
            r4.style = r13;
            r15 = r26.jsxs;
            r14 = r18.View;
            r13 = {style: null, children: null};
            r28 = r24[10];
            r16 = r28.cardMain;
            r13.style = r16;
            r22 = r26.jsx;
            r17 = r24[8];
            r16 = {image: null, initial: null, alt: null};
            r23 = r20.image;
            r16.image = r23;
            r23 = r20.initial;
            r16.initial = r23;
            r23 = r20.imageAlt;
            if (r23) { block = 600; continue; }
            r23 = r20.name;
          case 600:
            r16.alt = r23;
            r17 = Reflect.apply(r22, r1, [r17, r16]);
            r16 = [];
            r16[0] = r17;
            r23 = r26.jsxs;
            r22 = r18.View;
            r17 = {style: null, children: null};
            r25 = r28.cardBody;
            r17.style = r25;
            r29 = r26.jsx;
            r25 = r24[4];
            r27 = r25.default;
            r24 = {style: null, numberOfLines: 2, children: null};
            r24.style = r30;
            r30 = r20.name;
            r24.children = r30;
            r27 = Reflect.apply(r29, r1, [r27, r24]);
            r24 = [];
            r24[0] = r27;
            r29 = r20.description;
            r27 = null;
            if (!r29) { block = 785; continue; }
            r31 = r26.jsx;
            r30 = r18.View;
            r29 = {style: null, children: null};
            r34 = r28.description;
            r29.style = r34;
            r34 = r26.jsx;
            r32 = r32[13];
            r32 = Reflect.apply(r33, r1, [r32]);
            r33 = r32.GenuiRichText;
            r32 = {content: null, size: 13};
            r35 = r20.description;
            r32.content = r35;
            r32 = Reflect.apply(r34, r1, [r33, r32]);
            r29.children = r32;
            r27 = Reflect.apply(r31, r1, [r30, r29]);
          case 785:
            r24[1] = r27;
            r27 = r20.metadata;
            r27 = r27.length;
            r0 = 0;
            r2 = r27 > r0;
            r27 = null;
            if (!r2) { block = 868; continue; }
            r31 = r26.jsx;
            r30 = r18.View;
            r29 = {style: null, children: null};
            r32 = r28.metaList;
            r29.style = r32;
            r34 = r20.metadata;
            r33 = r34.map;
            r32 = make24960(r19);
            r32 = Reflect.apply(r33, r34, [r32]);
            r29.children = r32;
            r27 = Reflect.apply(r31, r1, [r30, r29]);
          case 868:
            r24[2] = r27;
            r17.children = r24;
            r17 = Reflect.apply(r23, r1, [r22, r17]);
            r16[1] = r17;
            r13.children = r16;
            r14 = Reflect.apply(r15, r1, [r14, r13]);
            r13 = [];
            r13[0] = r14;
            r14 = r20.href;
            if (r14) { block = 936; continue; }
            r14 = r20.actions;
            r14 = r14.length;
            r2 = r14 > r0;
            r14 = null;
            if (!r2) { block = 1261; continue; }
          case 936:
            r17 = r26.jsxs;
            r16 = r18.View;
            r15 = {style: null, children: null};
            r23 = r28.footer;
            r22 = [];
            r22[0] = r23;
            r23 = {borderTopColor: null};
            r24 = r9.border;
            r23.borderTopColor = r24;
            r22[1] = r23;
            r15.style = r22;
            r22 = r20.href;
            r21 = null;
            if (!r22) { block = 1218; continue; }
            r24 = make24958(r19);
            r23 = r26.jsxs;
            r22 = r18.Pressable;
            r18 = {accessibilityRole: "link", onPress: null, style: null, children: null};
            r18.onPress = r24;
            r24 = r28.sourceRow;
            r18.style = r24;
            r29 = r26.jsx;
            r27 = r25.default;
            r24 = {style: null, children: null};
            r31 = r28.sourcePrefix;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r9.textMuted;
            r31.color = r32;
            r30[1] = r31;
            r24.style = r30;
            r30 = "genui.entitySource";
            r30 = Reflect.apply(r6, r1, [r30]);
            r24.children = r30;
            r27 = Reflect.apply(r29, r1, [r27, r24]);
            r24 = [];
            r24[0] = r27;
            r27 = r26.jsx;
            r26 = r25.default;
            r25 = {style: null, numberOfLines: 1, children: null};
            r29 = r28.sourceLink;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r9.accent;
            r29.color = r30;
            r28[1] = r29;
            r25.style = r28;
            r28 = r20.sourceLabel;
            if (r28) { block = 1194; continue; }
            r28 = r20.href;
          case 1194:
            r25.children = r28;
            r25 = Reflect.apply(r27, r1, [r26, r25]);
            r24[1] = r25;
            r18.children = r24;
            r21 = Reflect.apply(r23, r1, [r22, r18]);
          case 1218:
            r18 = [];
            r18[0] = r21;
            r21 = r20.actions;
            r20 = r21.map;
            r19 = make24961(r19);
            r19 = Reflect.apply(r20, r21, [r19]);
            r18[1] = r19;
            r15.children = r18;
            r14 = Reflect.apply(r17, r1, [r16, r15]);
          case 1261:
            r13[1] = r14;
            r4.children = r13;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r5[r0] = r10;
            r0 = 1;
            r5[r0] = r9;
            r0 = 2;
            r5[r0] = r8;
            r0 = 3;
            r5[r0] = r7;
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r4;
            r3 = r4;
          case 1317:
            return r3;
        }
      }
    }, env);
  }

  // F14200 · _temp2
  function make14200(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F24955 · t4
  function make24955(env) {
    return H.capture(function t4() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[7];
      return value(value2);
    }, env);
  }

  // F24956 · t5
  function make24956(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r0 = arg1;
      r3 = r0.pressed;
      r0 = env.p;
      r2 = r0[10];
      r1 = r2.popoverHeader;
      r0 = [];
      r0[0] = r1;
      r1 = {borderColor: null, backgroundColor: null};
      r4 = env;
      r4 = r4[0];
      r5 = r4.border;
      r1.borderColor = r5;
      r4 = r4.innerBlockBg;
      r1.backgroundColor = r4;
      r0[1] = r1;
      r1 = null;
      if (r3) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F24957 · _t3
  function make24957(env) {
    return H.capture(function _t3() {
      const value = env[0];
      return value(true);
    }, env);
  }

  // F24958 · openSource
  function make24958(env) {
    return H.capture(function openSource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r1 = r4[3];
      r2 = r1.href;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r5 = new RegExp("^https?:\\/\\/", "i");
      r3 = r5.test;
      r2 = r1.href;
      r2 = Reflect.apply(r3, r5, [r2]);
      if (!(r2)) {
        r5 = new RegExp("^mailto:", "i");
        r3 = r5.test;
        r2 = r1.href;
        r2 = Reflect.apply(r3, r5, [r2]);
        if (r2) {
          r2 = env.p;
          r3 = r2[3];
          r6 = r3.Linking;
          r5 = r6.openURL;
          r3 = r1.href;
          r5 = Reflect.apply(r5, r6, [r3]);
          r3 = r5.catch;
          r2 = r2[9];
          r2 = Reflect.apply(r3, r5, [r2]);
        }
        r0 = void 0;
        return r0;
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[16];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.openAddress;
      r2 = r1.href;
      r5 = r4[0];
      r1 = void 0;
      if (r5) {
        r1 = make32966(r4);
      }
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F24959 · press
  function make24959(env) {
    return H.capture(function press(arg1) {
    }, env);
  }

  // F24960
  function make24960(env) {
    return H.capture(function fn24960(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[10];
      const get_metaRow = value4.metaRow;
      value3.style = get_metaRow;
      const get_jsx = value.jsx;
      const value5 = get_p[4];
      const get_default = value5.default;
      const value6 = {style: null, children: null};
      const get_metaLabel = value4.metaLabel;
      const value7 = [];
      value7[0] = get_metaLabel;
      const value8 = {color: null};
      const value9 = env[1];
      const get_textSecondary = value9.textSecondary;
      value8.color = get_textSecondary;
      value7[1] = value8;
      value6.style = value7;
      const get_label = arg1.label;
      value6.children = get_label;
      const value10 = get_jsx(get_default, value6);
      const value11 = [];
      value11[0] = value10;
      const get_jsx2 = value.jsx;
      const get_default2 = value5.default;
      const value12 = {style: null, numberOfLines: 2, children: null};
      const get_metaValue = value4.metaValue;
      const value13 = [];
      value13[0] = get_metaValue;
      const value14 = {color: null};
      const get_text = value9.text;
      value14.color = get_text;
      value13[1] = value14;
      value12.style = value13;
      const get_value = arg1.value;
      value12.children = get_value;
      const value15 = get_jsx2(get_default2, value12);
      value11[1] = value15;
      value3.children = value11;
      const get_label2 = arg1.label;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value16 = Reflect.apply(get_concat, "", [arg2, "-", get_label2]);
      return get_jsxs(get_View, value3, value16);
    }, env);
  }

  // F24961
  function make24961(env) {
    return H.capture(function fn24961(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = H.scope(env);
            r2 = arg1;
            r8[0] = r2;
            r5 = r2.tone;
            r6 = r3[1];
            r0 = null;
            if (!(r5 == r0)) { block = 32; continue; }
            r5 = "";
          case 32:
            r4 = r5.toLowerCase;
            r5 = Reflect.apply(r4, r5, []);
            r4 = "primary";
            if (r4 === r5) { block = 208; continue; }
            r4 = "danger";
            if (r4 === r5) { block = 163; continue; }
            r4 = "error";
            if (r4 === r5) { block = 163; continue; }
            r4 = "success";
            if (r4 === r5) { block = 118; continue; }
            r9 = {bg: null, fg: null, border: null};
            r4 = r6.surface;
            r9.bg = r4;
            r4 = r6.text;
            r9.fg = r4;
            r4 = r6.border;
            r9.border = r4;
            block = 249; continue;
          case 118:
            r4 = {bg: null, fg: null, border: null};
            r5 = r6.successBannerBg;
            r4.bg = r5;
            r5 = r6.successBannerText;
            r4.fg = r5;
            r5 = r6.successBannerBorder;
            r4.border = r5;
            r9 = r4;
            block = 249; continue;
          case 163:
            r4 = {bg: null, fg: null, border: null};
            r5 = r6.errorBg;
            r4.bg = r5;
            r5 = r6.danger;
            r4.fg = r5;
            r5 = r6.danger;
            r4.border = r5;
            r9 = r4;
            block = 249; continue;
          case 208:
            r4 = {bg: null, fg: null, border: null};
            r5 = r6.primary;
            r4.bg = r5;
            r5 = r6.white;
            r4.fg = r5;
            r5 = r6.primary;
            r4.border = r5;
            r9 = r4;
          case 249:
            r8[1] = r9;
            r4 = r2.action;
            r0 = !r4;
            if (!r4) { block = 271; continue; }
            r3 = r3[2];
            r0 = !r3;
          case 271:
            r8[2] = r0;
            r10 = env.p;
            r7 = r10[6];
            r5 = r7.jsx;
            r3 = r10[3];
            r4 = r3.Pressable;
            r3 = {accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, style: null, children: null};
            r11 = {disabled: null};
            r11.disabled = r0;
            r3.accessibilityState = r11;
            r3.disabled = r0;
            r11 = make32967(r8);
            r3.onPress = r11;
            r8 = make32968(r8);
            r3.style = r8;
            r8 = r7.jsx;
            r7 = r10[4];
            r7 = r7.default;
            r10 = r10[10];
            r11 = r10.actionLabel;
            r10 = [];
            r10[0] = r11;
            if (r0) { block = 385; continue; }
            r12 = r9.fg;
            block = 390; continue;
          case 385:
            r12 = r6.textMuted;
          case 390:
            r9 = arg2;
            r6 = {style: null, numberOfLines: 1, children: null};
            r11 = {color: null};
            r11.color = r12;
            r10[1] = r11;
            r6.style = r10;
            r10 = r2.label;
            r6.children = r10;
            r0 = void 0;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r3.children = r6;
            r8 = r2.label;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r7 = r2.concat;
            r6 = "-";
            r2 = "";
            r2 = Reflect.apply(r7, r2, [r9, r6, r8]);
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F32966
  function make32966(env) {
    return H.capture(function fn32966() {
      const value = env[0];
      const get_api = value.api;
      return get_api.session;
    }, env);
  }

  // F32967 · onPress
  function make32967(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env.p;
      r1 = r5[5];
      r2 = env;
      r6 = r2[0];
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r1 = H.invalid(r7);
      }
      r1 = r6.action;
      if (r1) {
        r3 = r5[2];
        if (r3) {
          r2 = r3.submit;
          r1 = {action: null, payload: null};
          r4 = r6.action;
          r1.action = r4;
          r4 = {label: null, id: null, name: null};
          r6 = r6.label;
          r4.label = r6;
          r6 = r5[4];
          r4.id = r6;
          r5 = r5[3];
          r5 = r5.name;
          r4.name = r5;
          r1.payload = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32968 · style
  function make32968(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r6 = env;
      r2 = arg1;
      r5 = r2.pressed;
      r2 = env.p.p;
      r4 = r2[10];
      r3 = r4.actionButton;
      r2 = [];
      r2[0] = r3;
      r1 = r6[2];
      if (!(r1)) {
        r3 = r6[1];
        r7 = r3.bg;
      } else {
        r3 = env.p;
        r3 = r3[1];
        r7 = r3.surface;
      }
      r3 = {backgroundColor: null, borderColor: null};
      r3.backgroundColor = r7;
      if (!(r1)) {
        r6 = r6[1];
        r6 = r6.border;
      } else {
        r7 = env.p;
        r7 = r7[1];
        r6 = r7.border;
      }
      r3.borderColor = r6;
      r2[1] = r3;
      r3 = null;
      if (r5) {
        r3 = null;
        if (!(r1)) {
          r3 = r4.pressed;
        }
      }
      r2[2] = r3;
      return r2;
    }, env);
  }

  return make2010(void 0);
};
