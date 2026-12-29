// Metro 2259 · NoticeCard
module.exports = function(H) {
  // F2260
  function make2260(env) {
    return H.capture(function module2259(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make15934(scope);
      scope[8] = make15935(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15933(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported8 = metroRequire(value11);
      const get_default4 = imported8.default;
      const value12 = dependencies[5];
      const imported9 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value13;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      scope[6] = imported10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {backdrop: null, card: null, art: null, body: null, title: null, pointsScroll: null, pointsContent: null, point: null, dot: null, pointText: null, actions: null, action: null};
      const value16 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 24};
      value15.backdrop = value16;
      const value17 = {width: "100%", maxWidth: 340, borderRadius: 20, borderCurve: "continuous", overflow: "hidden"};
      value15.card = value17;
      const value18 = {width: "100%", height: 200};
      value15.art = value18;
      const value19 = {paddingHorizontal: 20, paddingTop: 18, paddingBottom: 14};
      value15.body = value19;
      const value20 = {fontSize: 17, fontWeight: "700", textAlign: "center"};
      value15.title = value20;
      const value21 = {flexShrink: 1, marginTop: 14};
      value15.pointsScroll = value21;
      const value22 = {paddingBottom: 2};
      value15.pointsContent = value22;
      const value23 = {flexDirection: "row", alignItems: "flex-start", gap: 8, marginBottom: 8};
      value15.point = value23;
      const value24 = {width: 5, height: 5, borderRadius: 3, marginTop: 8};
      value15.dot = value24;
      const value25 = {flex: 1, fontSize: 13, lineHeight: 20};
      value15.pointText = value25;
      const value26 = {flexDirection: "row", justifyContent: "center", gap: 8, marginTop: 14};
      value15.actions = value26;
      const value27 = {minWidth: 92, flexShrink: 1, flexGrow: 1};
      value15.action = value27;
      const value28 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[9] = value28;
      return void 0;
    }, env);
  }

  // F15933 · NoticeCard
  function make15933(env) {
    return H.capture(function NoticeCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r5 = H.scope(env);
            r6 = arg1;
            r23 = r11[0];
            r12 = r11[1];
            r7 = r12[7];
            r3 = void 0;
            r7 = Reflect.apply(r23, r3, [r7]);
            r7 = r7.c;
            r1 = 53;
            r7 = Reflect.apply(r7, r3, [r1]);
            r8 = r6.visible;
            r20 = r6.title;
            r18 = r6.image;
            r17 = r6.points;
            r13 = r6.actions;
            r10 = r6.onClose;
            r6 = r12[8];
            r6 = Reflect.apply(r23, r3, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r3, []);
            r19 = r6.colors;
            r5[0] = r19;
            r6 = r12[9];
            r6 = Reflect.apply(r23, r3, [r6]);
            r6 = r6.useT;
            r24 = Reflect.apply(r6, r3, []);
            r6 = r12[10];
            r6 = Reflect.apply(r23, r3, [r6]);
            r6 = r6.useSafeAreaInsets;
            r9 = Reflect.apply(r6, r3, []);
            r6 = r11[2];
            r14 = r6.useWindowDimensions;
            r14 = Reflect.apply(r14, r3, []);
            r15 = r14.height;
            r14 = r9.top;
            r14 = r15 - r14;
            r9 = r9.bottom;
            r9 = r14 - r9;
            r1 = 48;
            r2 = r9 - r1;
            r14 = r7[0];
            r9 = globalThis;
            r16 = H.globalValue("Symbol");
            r15 = r16.for;
            r9 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r15, r16, [r9]);
            if (r14 === r9) { block = 219; continue; }
            r14 = r7[0];
            block = 238; continue;
          case 219:
            r9 = {fromScale: 0.96};
            r0 = 0;
            r7[r0] = r9;
            r14 = r9;
          case 238:
            r9 = r12[11];
            r9 = Reflect.apply(r23, r3, [r9]);
            r9 = r9.useSpringPresence;
            r21 = Reflect.apply(r9, r3, [r8, r14]);
            r9 = r21.mounted;
            if (r9) { block = 272; continue; }
            r4 = null;
            return r4;
          case 272:
            r25 = r11[8];
            r14 = r7[1];
            r9 = r21.backdropStyle;
            if (!(r14 === r9)) { block = 296; continue; }
            r22 = r7[2];
            block = 348; continue;
          case 296:
            r9 = r6.StyleSheet;
            r14 = r9.absoluteFill;
            r9 = [];
            r9[0] = r14;
            r14 = r21.backdropStyle;
            r9[1] = r14;
            r14 = r21.backdropStyle;
            r0 = 1;
            r7[r0] = r14;
            r0 = 2;
            r7[r0] = r9;
            r22 = r9;
          case 348:
            r9 = "none";
            r16 = r9;
            if (!r8) { block = 362; continue; }
            r16 = "auto";
          case 362:
            r14 = r7[3];
            if (!(r14 === r24)) { block = 376; continue; }
            r14 = r7[4];
            block = 402; continue;
          case 376:
            r15 = "misc.dialog.close";
            r15 = Reflect.apply(r24, r3, [r15]);
            r0 = 3;
            r7[r0] = r24;
            r0 = 4;
            r7[r0] = r15;
            r14 = r15;
          case 402:
            r15 = r7[5];
            if (!(r15 === r14)) { block = 416; continue; }
            r15 = r7[6];
            block = 481; continue;
          case 416:
            r24 = r11[6];
            r24 = r24.jsx;
            r12 = r12[12];
            r12 = Reflect.apply(r23, r3, [r12]);
            r23 = r12.ModalBackdrop;
            r12 = {onDismiss: null, dim: "dimMedium", accessibilityLabel: null};
            r12.onDismiss = r25;
            r12.accessibilityLabel = r14;
            r12 = Reflect.apply(r24, r3, [r23, r12]);
            r0 = 5;
            r7[r0] = r14;
            r0 = 6;
            r7[r0] = r12;
            r15 = r12;
          case 481:
            r12 = r7[7];
            if (!(r12 === r22)) { block = 511; continue; }
            r12 = r7[8];
            if (!(r12 === r16)) { block = 511; continue; }
            r12 = r7[9];
            if (!(r12 === r15)) { block = 511; continue; }
            r12 = r7[10];
            block = 593; continue;
          case 511:
            r14 = r11[6];
            r24 = r14.jsx;
            r14 = r11[3];
            r14 = r14.default;
            r23 = r14.View;
            r14 = {style: null, pointerEvents: null, children: null};
            r14.style = r22;
            r14.pointerEvents = r16;
            r14.children = r15;
            r14 = Reflect.apply(r24, r3, [r23, r14]);
            r0 = 7;
            r7[r0] = r22;
            r0 = 8;
            r7[r0] = r16;
            r0 = 9;
            r7[r0] = r15;
            r0 = 10;
            r7[r0] = r14;
            r12 = r14;
          case 593:
            r14 = r7[11];
            if (!(r14 === r2)) { block = 621; continue; }
            r15 = r7[12];
            r14 = r19.menuBg;
            if (!(r15 === r14)) { block = 621; continue; }
            r16 = r7[13];
            block = 671; continue;
          case 621:
            r14 = {backgroundColor: null, maxHeight: null};
            r15 = r19.menuBg;
            r14.backgroundColor = r15;
            r14.maxHeight = r2;
            r0 = 11;
            r7[r0] = r2;
            r15 = r19.menuBg;
            r0 = 12;
            r7[r0] = r15;
            r0 = 13;
            r7[r0] = r14;
            r16 = r14;
          case 671:
            r15 = r7[14];
            r14 = r21.contentStyle;
            if (!(r15 === r14)) { block = 699; continue; }
            r14 = r7[15];
            if (!(r14 === r16)) { block = 699; continue; }
            r14 = r7[16];
            block = 760; continue;
          case 699:
            r15 = r11[9];
            r22 = r15.card;
            r15 = [];
            r15[0] = r22;
            r15[1] = r16;
            r22 = r21.contentStyle;
            r15[2] = r22;
            r21 = r21.contentStyle;
            r0 = 14;
            r7[r0] = r21;
            r0 = 15;
            r7[r0] = r16;
            r0 = 16;
            r7[r0] = r15;
            r14 = r15;
          case 760:
            if (!r8) { block = 767; continue; }
            r9 = "auto";
          case 767:
            r15 = r7[17];
            if (!(r15 === r18)) { block = 781; continue; }
            r16 = r7[18];
            block = 847; continue;
          case 781:
            r15 = r11[6];
            r22 = r15.jsx;
            r21 = r6.Image;
            r15 = {source: null, style: null, resizeMode: "cover", accessible: false, accessibilityIgnoresInvertColors: true};
            r15.source = r18;
            r23 = r11[9];
            r23 = r23.art;
            r15.style = r23;
            r15 = Reflect.apply(r22, r3, [r21, r15]);
            r0 = 17;
            r7[r0] = r18;
            r0 = 18;
            r7[r0] = r15;
            r16 = r15;
          case 847:
            r18 = r7[19];
            r15 = r19.text;
            if (!(r18 === r15)) { block = 866; continue; }
            r21 = r7[20];
            block = 924; continue;
          case 866:
            r15 = r11[9];
            r18 = r15.title;
            r15 = [];
            r15[0] = r18;
            r18 = {color: null};
            r22 = r19.text;
            r18.color = r22;
            r15[1] = r18;
            r18 = r19.text;
            r0 = 19;
            r7[r0] = r18;
            r0 = 20;
            r7[r0] = r15;
            r21 = r15;
          case 924:
            r15 = r7[21];
            if (!(r15 === r21)) { block = 946; continue; }
            r15 = r7[22];
            if (!(r15 === r20)) { block = 946; continue; }
            r18 = r7[23];
            block = 1012; continue;
          case 946:
            r15 = r11[6];
            r23 = r15.jsx;
            r15 = r11[5];
            r22 = r15.default;
            r15 = {style: null, accessibilityRole: "header", children: null};
            r15.style = r21;
            r15.children = r20;
            r15 = Reflect.apply(r23, r3, [r22, r15]);
            r0 = 21;
            r7[r0] = r21;
            r0 = 22;
            r7[r0] = r20;
            r0 = 23;
            r7[r0] = r15;
            r18 = r15;
          case 1012:
            r20 = r7[24];
            r15 = r19.primary;
            if (!(r20 === r15)) { block = 1052; continue; }
            r20 = r7[25];
            r15 = r19.textSecondary;
            if (!(r20 === r15)) { block = 1052; continue; }
            r15 = r7[26];
            if (!(r15 === r17)) { block = 1052; continue; }
            r15 = r7[27];
            block = 1174; continue;
          case 1052:
            r21 = r7[28];
            r20 = r19.primary;
            if (!(r21 === r20)) { block = 1084; continue; }
            r21 = r7[29];
            r20 = r19.textSecondary;
            if (!(r21 === r20)) { block = 1084; continue; }
            r20 = r7[30];
            block = 1123; continue;
          case 1084:
            r5 = make26275(r5);
            r21 = r19.primary;
            r0 = 28;
            r7[r0] = r21;
            r21 = r19.textSecondary;
            r0 = 29;
            r7[r0] = r21;
            r0 = 30;
            r7[r0] = r5;
            r20 = r5;
          case 1123:
            r5 = r17.map;
            r5 = Reflect.apply(r5, r17, [r20]);
            r20 = r19.primary;
            r0 = 24;
            r7[r0] = r20;
            r19 = r19.textSecondary;
            r0 = 25;
            r7[r0] = r19;
            r0 = 26;
            r7[r0] = r17;
            r0 = 27;
            r7[r0] = r5;
            r15 = r5;
          case 1174:
            r5 = r7[31];
            if (!(r5 === r15)) { block = 1188; continue; }
            r17 = r7[32];
            block = 1264; continue;
          case 1188:
            r5 = r11[6];
            r20 = r5.jsx;
            r19 = r6.ScrollView;
            r5 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r21 = r11[9];
            r22 = r21.pointsScroll;
            r5.style = r22;
            r21 = r21.pointsContent;
            r5.contentContainerStyle = r21;
            r5.children = r15;
            r5 = Reflect.apply(r20, r3, [r19, r5]);
            r0 = 31;
            r7[r0] = r15;
            r0 = 32;
            r7[r0] = r5;
            r17 = r5;
          case 1264:
            r5 = r7[33];
            if (!(r5 === r13)) { block = 1278; continue; }
            r15 = r7[34];
            block = 1309; continue;
          case 1278:
            r19 = r13.map;
            r5 = r11[7];
            r5 = Reflect.apply(r19, r13, [r5]);
            r0 = 33;
            r7[r0] = r13;
            r0 = 34;
            r7[r0] = r5;
            r15 = r5;
          case 1309:
            r5 = r7[35];
            if (!(r5 === r15)) { block = 1323; continue; }
            r13 = r7[36];
            block = 1384; continue;
          case 1323:
            r5 = r11[6];
            r20 = r5.jsx;
            r19 = r6.View;
            r5 = {style: null, children: null};
            r21 = r11[9];
            r21 = r21.actions;
            r5.style = r21;
            r5.children = r15;
            r5 = Reflect.apply(r20, r3, [r19, r5]);
            r0 = 35;
            r7[r0] = r15;
            r0 = 36;
            r7[r0] = r5;
            r13 = r5;
          case 1384:
            r5 = r7[37];
            if (!(r5 === r18)) { block = 1414; continue; }
            r5 = r7[38];
            if (!(r5 === r17)) { block = 1414; continue; }
            r5 = r7[39];
            if (!(r5 === r13)) { block = 1414; continue; }
            r15 = r7[40];
            block = 1504; continue;
          case 1414:
            r5 = r11[6];
            r20 = r5.jsxs;
            r19 = r6.View;
            r5 = {style: null, children: null};
            r21 = r11[9];
            r21 = r21.body;
            r5.style = r21;
            r21 = [];
            r21[0] = r18;
            r21[1] = r17;
            r21[2] = r13;
            r5.children = r21;
            r5 = Reflect.apply(r20, r3, [r19, r5]);
            r0 = 37;
            r7[r0] = r18;
            r0 = 38;
            r7[r0] = r17;
            r0 = 39;
            r7[r0] = r13;
            r0 = 40;
            r7[r0] = r5;
            r15 = r5;
          case 1504:
            r5 = r7[41];
            if (!(r5 === r16)) { block = 1542; continue; }
            r5 = r7[42];
            if (!(r5 === r15)) { block = 1542; continue; }
            r5 = r7[43];
            if (!(r5 === r14)) { block = 1542; continue; }
            r5 = r7[44];
            if (!(r5 === r9)) { block = 1542; continue; }
            r13 = r7[45];
            block = 1643; continue;
          case 1542:
            r5 = r11[6];
            r18 = r5.jsxs;
            r5 = r11[3];
            r5 = r5.default;
            r17 = r5.View;
            r5 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r5.style = r14;
            r5.pointerEvents = r9;
            r19 = [];
            r19[0] = r16;
            r19[1] = r15;
            r5.children = r19;
            r5 = Reflect.apply(r18, r3, [r17, r5]);
            r0 = 41;
            r7[r0] = r16;
            r0 = 42;
            r7[r0] = r15;
            r0 = 43;
            r7[r0] = r14;
            r0 = 44;
            r7[r0] = r9;
            r0 = 45;
            r7[r0] = r5;
            r13 = r5;
          case 1643:
            r5 = r7[46];
            if (!(r5 === r13)) { block = 1665; continue; }
            r5 = r7[47];
            if (!(r5 === r12)) { block = 1665; continue; }
            r9 = r7[48];
            block = 1742; continue;
          case 1665:
            r5 = r11[6];
            r15 = r5.jsxs;
            r14 = r6.View;
            r5 = {style: null, children: null};
            r16 = r11[9];
            r16 = r16.backdrop;
            r5.style = r16;
            r16 = [];
            r16[0] = r12;
            r16[1] = r13;
            r5.children = r16;
            r5 = Reflect.apply(r15, r3, [r14, r5]);
            r0 = 46;
            r7[r0] = r13;
            r0 = 47;
            r7[r0] = r12;
            r7[r1] = r5;
            r9 = r5;
          case 1742:
            r5 = r7[49];
            if (!(r5 === r10)) { block = 1772; continue; }
            r5 = r7[50];
            if (!(r5 === r9)) { block = 1772; continue; }
            r5 = r7[51];
            if (!(r5 === r8)) { block = 1772; continue; }
            r5 = r7[52];
            block = 1846; continue;
          case 1772:
            r11 = r11[6];
            r12 = r11.jsx;
            r11 = r6.Modal;
            r6 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r6.visible = r8;
            r6.onRequestClose = r10;
            r6.children = r9;
            r6 = Reflect.apply(r12, r3, [r11, r6]);
            r1 = 49;
            r7[r1] = r10;
            r1 = 50;
            r7[r1] = r9;
            r1 = 51;
            r7[r1] = r8;
            r1 = 52;
            r7[r1] = r6;
            r5 = r6;
          case 1846:
            return r5;
        }
      }
    }, env);
  }

  // F15934 · _temp2
  function make15934(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r1 = arg1;
      r2 = r5[6];
      r4 = r2.jsx;
      r2 = r5[4];
      r3 = r2.default;
      r2 = {title: null, variant: null, onPress: null, style: null};
      r6 = r1.label;
      r2.title = r6;
      r6 = r1.variant;
      r0 = null;
      if (!(!(r6 == r0))) {
        r6 = "primary";
      }
      r2.variant = r6;
      r6 = r1.onPress;
      r2.onPress = r6;
      r5 = r5[9];
      r5 = r5.action;
      r2.style = r5;
      r1 = r1.label;
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F15935 · _temp
  function make15935(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F26275 · _t
  function make26275(env) {
    return H.capture(function _t(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsxs = value.jsxs;
      const value2 = get_p[2];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[9];
      const get_point = value4.point;
      value3.style = get_point;
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value5 = {style: null};
      const get_dot = value4.dot;
      const value6 = [];
      value6[0] = get_dot;
      const value7 = {backgroundColor: null};
      const value8 = env[0];
      const get_primary = value8.primary;
      value7.backgroundColor = get_primary;
      value6[1] = value7;
      value5.style = value6;
      const value9 = get_jsx(get_View2, value5);
      const value10 = [];
      value10[0] = value9;
      const get_jsx2 = value.jsx;
      const value11 = get_p[5];
      const get_default = value11.default;
      const value12 = {style: null, children: null};
      const get_pointText = value4.pointText;
      const value13 = [];
      value13[0] = get_pointText;
      const value14 = {color: null};
      const get_textSecondary = value8.textSecondary;
      value14.color = get_textSecondary;
      value13[1] = value14;
      value12.style = value13;
      value12.children = arg1;
      const value15 = get_jsx2(get_default, value12);
      value10[1] = value15;
      value3.children = value10;
      return get_jsxs(get_View, value3, arg1);
    }, env);
  }

  return make2260(void 0);
};
