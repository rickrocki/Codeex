// Metro 1544 · NetworkSetupScreen
module.exports = function(H) {
  // F1545
  function make1545(env) {
    return H.capture(function module1544(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r7 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r3 = make11206(r4);
      r4[12] = r3;
      r0 = void 0;
      r3 = make11208(r0);
      r4[13] = r3;
      r3 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r9, r10, [r7, r8, r3]);
      r3 = make11207(r4);
      r7.default = r3;
      r3 = r5[0];
      r8 = Reflect.apply(r6, r0, [r3]);
      r7 = r8.default;
      r3 = r5[1];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r7, r8, [r3]);
      r4[2] = r3;
      r3 = r5[2];
      r8 = Reflect.apply(r6, r0, [r3]);
      r7 = r8.default;
      r3 = r5[3];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r7, r8, [r3]);
      r4[3] = r3;
      r3 = r5[4];
      r8 = Reflect.apply(r6, r0, [r3]);
      r4[4] = r8;
      r3 = r5[0];
      r9 = Reflect.apply(r6, r0, [r3]);
      r7 = r9.default;
      r3 = r5[5];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r7, r9, [r3]);
      r4[5] = r3;
      r3 = r5[0];
      r9 = Reflect.apply(r6, r0, [r3]);
      r7 = r9.default;
      r3 = r5[6];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r7, r9, [r3]);
      r4[6] = r3;
      r3 = r5[0];
      r9 = Reflect.apply(r6, r0, [r3]);
      r7 = r9.default;
      r3 = r5[7];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r7, r9, [r3]);
      r4[7] = r3;
      r3 = r5[8];
      r3 = Reflect.apply(r6, r0, [r3]);
      r4[8] = r3;
      r3 = "https://www.aliyun.com/?source=5176.29345612&userCode=ze2wkbeo";
      r4[9] = r3;
      r3 = r5[9];
      r9 = Reflect.apply(r6, r0, [r3]);
      r7 = r8.Image;
      r3 = r7.resolveAssetSource;
      r3 = Reflect.apply(r3, r7, [r9]);
      r1 = null;
      r2 = r3 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r3.uri;
      }
      if (!(r7)) {
        r7 = "";
      }
      r3 = [];
      r3[0] = r7;
      r7 = r5[10];
      r10 = Reflect.apply(r6, r0, [r7]);
      r9 = r8.Image;
      r7 = r9.resolveAssetSource;
      r9 = Reflect.apply(r7, r9, [r10]);
      r2 = r9 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9.uri;
      }
      if (!(r7)) {
        r7 = "";
      }
      r3[1] = r7;
      r7 = r5[11];
      r10 = Reflect.apply(r6, r0, [r7]);
      r9 = r8.Image;
      r7 = r9.resolveAssetSource;
      r9 = Reflect.apply(r7, r9, [r10]);
      r2 = r9 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9.uri;
      }
      if (!(r7)) {
        r7 = "";
      }
      r3[2] = r7;
      r7 = r5[12];
      r10 = Reflect.apply(r6, r0, [r7]);
      r9 = r8.Image;
      r7 = r9.resolveAssetSource;
      r9 = Reflect.apply(r7, r9, [r10]);
      r2 = r9 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9.uri;
      }
      if (!(r7)) {
        r7 = "";
      }
      r3[3] = r7;
      r5 = r5[13];
      r7 = Reflect.apply(r6, r0, [r5]);
      r6 = r8.Image;
      r5 = r6.resolveAssetSource;
      r6 = Reflect.apply(r5, r6, [r7]);
      r1 = r6 == r1;
      r5 = void 0;
      if (!(r1)) {
        r5 = r6.uri;
      }
      if (!(r5)) {
        r5 = "";
      }
      r3[4] = r5;
      r4[10] = r3;
      r3 = ["devices.networkSetup.flowStep.device", "devices.networkSetup.flowStep.account", "devices.networkSetup.flowStep.realname", "devices.networkSetup.flowStep.authorize", "devices.networkSetup.flowStep.permissions", "devices.networkSetup.flowStep.region", "devices.networkSetup.flowStep.pay", "devices.networkSetup.flowStep.deploy"];
      r4[11] = r3;
      r6 = r8.StyleSheet;
      r5 = r6.create;
      r3 = {flex: null, navBar: null, navDot: null, navNum: null, navLine: null, container: null, card: null, imageCard: null, imageTouch: null, introTitle: null, body: null, providerNote: null, providerText: null, fact: null, sectionTitle: null, hint: null, moreTab: null, moreToggle: null, aboutTitle: null, moreBox: null, moreTitle: null, primary: null, primaryText: null, stepList: null, stepRow: null, stepDot: null, stepCheck: null, stepText: null, stepLabel: null, flowStepTitle: null, stepDetail: null, choiceList: null, choice: null, choiceBody: null, choiceText: null, choiceNote: null, choiceMark: null, deployingRow: null, permissionList: null, statusRow: null, statusDot: null, statusTitle: null, route: null, row: null, rowLabel: null, rowValue: null, bar: null, barFill: null, actions: null, actionButton: null, actionText: null, footnote: null};
      r7 = {flex: 1};
      r3.flex = r7;
      r7 = {flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: null};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderBottomWidth = r9;
      r3.navBar = r7;
      r7 = {width: 24, height: 24, borderRadius: 12, borderWidth: null, alignItems: "center", justifyContent: "center"};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderWidth = r9;
      r3.navDot = r7;
      r7 = {fontSize: 12, fontWeight: "600"};
      r3.navNum = r7;
      r7 = {flex: 1, height: 2, marginHorizontal: 2};
      r3.navLine = r7;
      r7 = {padding: 16, paddingBottom: 32, gap: 12};
      r3.container = r7;
      r7 = {borderRadius: 16, borderCurve: "continuous", borderWidth: null, padding: 16};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderWidth = r9;
      r3.card = r7;
      r7 = {padding: 0, overflow: "hidden"};
      r3.imageCard = r7;
      r7 = {width: "100%", overflow: "hidden", borderRadius: 12};
      r3.imageTouch = r7;
      r7 = {fontSize: 20, fontWeight: "700"};
      r3.introTitle = r7;
      r7 = {marginTop: 8, fontSize: 14, lineHeight: 21};
      r3.body = r7;
      r7 = {marginTop: 12, borderWidth: null, borderRadius: 10, padding: 10};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderWidth = r9;
      r3.providerNote = r7;
      r7 = {fontSize: 13, lineHeight: 20, fontWeight: "600"};
      r3.providerText = r7;
      r7 = {marginTop: 10, fontSize: 13, lineHeight: 20};
      r3.fact = r7;
      r7 = {fontSize: 15, fontWeight: "700", marginBottom: 8};
      r3.sectionTitle = r7;
      r7 = {marginTop: 8, fontSize: 12, lineHeight: 18};
      r3.hint = r7;
      r7 = {borderRadius: 12, borderWidth: null, paddingVertical: 12, alignItems: "center"};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderWidth = r9;
      r3.moreTab = r7;
      r7 = {fontSize: 14, fontWeight: "600"};
      r3.moreToggle = r7;
      r7 = {fontSize: 15, fontWeight: "700", marginBottom: 10};
      r3.aboutTitle = r7;
      r7 = {marginTop: 10};
      r3.moreBox = r7;
      r7 = {marginTop: 14, fontSize: 14, fontWeight: "600"};
      r3.moreTitle = r7;
      r7 = {borderRadius: 12, paddingVertical: 13, alignItems: "center"};
      r3.primary = r7;
      r7 = {fontSize: 15, fontWeight: "600"};
      r3.primaryText = r7;
      r7 = {marginTop: 14, gap: 12};
      r3.stepList = r7;
      r7 = {flexDirection: "row", alignItems: "flex-start", gap: 10};
      r3.stepRow = r7;
      r7 = {width: 22, height: 22, borderRadius: 11, borderWidth: null, alignItems: "center", justifyContent: "center", marginTop: 1};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderWidth = r9;
      r3.stepDot = r7;
      r7 = {fontSize: 12, fontWeight: "700"};
      r3.stepCheck = r7;
      r7 = {flex: 1, minWidth: 0};
      r3.stepText = r7;
      r7 = {fontSize: 15, fontWeight: "600"};
      r3.stepLabel = r7;
      r7 = {marginTop: 14, fontSize: 16, fontWeight: "700"};
      r3.flowStepTitle = r7;
      r7 = {marginTop: 2, fontSize: 12, lineHeight: 18};
      r3.stepDetail = r7;
      r7 = {marginTop: 14, gap: 8};
      r3.choiceList = r7;
      r7 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderWidth: null, borderRadius: 10, paddingVertical: 11, paddingHorizontal: 12};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderWidth = r9;
      r3.choice = r7;
      r7 = {flex: 1, minWidth: 0};
      r3.choiceBody = r7;
      r7 = {fontSize: 14, fontWeight: "600", flexShrink: 1, minWidth: 0};
      r3.choiceText = r7;
      r7 = {marginTop: 2, fontSize: 12, lineHeight: 17, flexShrink: 1, minWidth: 0};
      r3.choiceNote = r7;
      r7 = {fontSize: 14, fontWeight: "700", marginLeft: 8};
      r3.choiceMark = r7;
      r7 = {marginTop: 16, flexDirection: "row", alignItems: "center", gap: 10};
      r3.deployingRow = r7;
      r7 = {marginTop: 10, fontSize: 13, lineHeight: 20, fontWeight: "600"};
      r3.permissionList = r7;
      r7 = {flexDirection: "row", alignItems: "center", gap: 8};
      r3.statusRow = r7;
      r7 = {width: 9, height: 9, borderRadius: 4.5};
      r3.statusDot = r7;
      r7 = {fontSize: 17, fontWeight: "700"};
      r3.statusTitle = r7;
      r7 = {marginTop: 6, fontSize: 13};
      r3.route = r7;
      r7 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingVertical: 3};
      r3.row = r7;
      r7 = {fontSize: 13, flexShrink: 1, minWidth: 0, maxWidth: "45%"};
      r3.rowLabel = r7;
      r7 = {fontSize: 14, fontWeight: "600", flexShrink: 1, minWidth: 0, textAlign: "right"};
      r3.rowValue = r7;
      r7 = {marginTop: 8, height: 6, borderRadius: 3, overflow: "hidden"};
      r3.bar = r7;
      r7 = {height: 6, borderRadius: 3};
      r3.barFill = r7;
      r7 = {flexDirection: "row", gap: 10, borderTopWidth: null, paddingTop: 14};
      r9 = r8.StyleSheet;
      r9 = r9.hairlineWidth;
      r7.borderTopWidth = r9;
      r3.actions = r7;
      r7 = {flex: 1, borderWidth: null, borderRadius: 10, paddingVertical: 11, alignItems: "center"};
      r8 = r8.StyleSheet;
      r8 = r8.hairlineWidth;
      r7.borderWidth = r8;
      r3.actionButton = r7;
      r7 = {fontSize: 14, fontWeight: "600"};
      r3.actionText = r7;
      r7 = {paddingHorizontal: 4, fontSize: 11, lineHeight: 17};
      r3.footnote = r7;
      r3 = Reflect.apply(r5, r6, [r3]);
      r4[14] = r3;
      return r0;
    }, env);
  }

  // F11206 · AutoImage
  function make11206(env) {
    return H.capture(function AutoImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r4 = arg1;
            r6 = r13[0];
            r5 = r13[1];
            r5 = r5[14];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r0 = 9;
            r6 = Reflect.apply(r5, r2, [r0]);
            r10 = r4.source;
            r11 = r4.ratio;
            r8 = r4.onPress;
            r9 = r4.label;
            r4 = r13[3];
            r4 = r4.useState;
            r0 = 0;
            r5 = Reflect.apply(r4, r2, [r0]);
            r4 = r5;
            r7 = H.begin(r4);
            r5 = r4;
            step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
            r5 = r7;
            r1 = r5 === r2;
            r5 = void 0;
            if (r1) { block = 103; continue; }
            r5 = r12;
          case 103:
            r12 = void 0;
            if (r1) { block = 133; continue; }
            step = H.next(r7); if (step) { r4 = step.value; } else { r7 = r4 = void 0; };
            r14 = r7;
            r3 = r14 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 133; continue; }
            r12 = r4;
            r1 = r3;
          case 133:
            r4 = H.scope(null);
            r4[0] = r12;
            if (r1) { block = 149; continue; }
            H.close(r7, false);
          case 149:
            r12 = r6[0];
            r7 = globalThis;
            r15 = H.globalValue("Symbol");
            r14 = r15.for;
            r7 = "react.memo_cache_sentinel";
            r7 = Reflect.apply(r14, r15, [r7]);
            if (r12 === r7) { block = 185; continue; }
            r12 = r6[0];
            block = 197; continue;
          case 185:
            r4 = make23004(r4);
            r6[r0] = r4;
            r12 = r4;
          case 197:
            r4 = r6[1];
            if (!(r4 === r11)) { block = 227; continue; }
            r4 = r6[2];
            if (!(r4 === r10)) { block = 227; continue; }
            r4 = r6[3];
            if (!(r4 === r5)) { block = 227; continue; }
            r7 = r6[4];
            block = 328; continue;
          case 227:
            r1 = r5 > r0;
            r4 = null;
            if (!r1) { block = 297; continue; }
            r14 = r13[8];
            r16 = r14.jsx;
            r14 = r13[4];
            r15 = r14.Image;
            r14 = {source: null, style: null, resizeMode: "contain", accessibilityIgnoresInvertColors: true};
            r14.source = r10;
            r17 = {width: null, height: null, borderRadius: 12};
            r17.width = r5;
            r18 = r5 / r11;
            r17.height = r18;
            r14.style = r17;
            r4 = Reflect.apply(r16, r2, [r15, r14]);
          case 297:
            r0 = 1;
            r6[r0] = r11;
            r0 = 2;
            r6[r0] = r10;
            r0 = 3;
            r6[r0] = r5;
            r0 = 4;
            r6[r0] = r4;
            r7 = r4;
          case 328:
            r4 = r6[5];
            if (!(r4 === r9)) { block = 358; continue; }
            r4 = r6[6];
            if (!(r4 === r8)) { block = 358; continue; }
            r4 = r6[7];
            if (!(r4 === r7)) { block = 358; continue; }
            r4 = r6[8];
            block = 454; continue;
          case 358:
            r5 = r13[8];
            r11 = r5.jsx;
            r5 = r13[4];
            r10 = r5.TouchableOpacity;
            r5 = {style: null, onPress: null, onLayout: null, activeOpacity: 0.9, accessibilityRole: "imagebutton", accessibilityLabel: null, children: null};
            r13 = r13[14];
            r13 = r13.imageTouch;
            r5.style = r13;
            r5.onPress = r8;
            r5.onLayout = r12;
            r5.accessibilityLabel = r9;
            r5.children = r7;
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r7;
            r0 = 8;
            r6[r0] = r5;
            r4 = r5;
          case 454:
            return r4;
        }
      }
    }, env);
  }

  // F11207 · NetworkSetupScreen
  function make11207(env) {
    return H.capture(function NetworkSetupScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r24 = H.scope(env);
            r11 = arg1;
            r72 = r12[0];
            r66 = r12[1];
            r13 = r66[14];
            r6 = void 0;
            r13 = Reflect.apply(r72, r6, [r13]);
            r13 = r13.c;
            r0 = 118;
            r13 = Reflect.apply(r13, r6, [r0]);
            r38 = r11.devices;
            r24[0] = r38;
            r28 = r11.onBack;
            r11 = r66[15];
            r11 = Reflect.apply(r72, r6, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r6, []);
            r42 = r11.colors;
            r24[1] = r42;
            r11 = r66[16];
            r11 = Reflect.apply(r72, r6, [r11]);
            r11 = r11.useT;
            r33 = Reflect.apply(r11, r6, []);
            r24[2] = r33;
            r11 = r66[17];
            r11 = Reflect.apply(r72, r6, [r11]);
            r11 = r11.useDialog;
            r11 = Reflect.apply(r11, r6, []);
            r41 = r11.confirm;
            r24[3] = r41;
            r36 = r11.notice;
            r24[4] = r36;
            r11 = r12[3];
            r15 = r11.useState;
            r14 = r66[18];
            r14 = Reflect.apply(r72, r6, [r14]);
            r14 = r14.DEFAULT_DEMO_STATE;
            r15 = Reflect.apply(r15, r6, [r14]);
            r16 = r15;
            r14 = H.begin(r16);
            r15 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r17 = r14;
            r7 = r17 === r6;
            r40 = void 0;
            if (r7) { block = 202; continue; }
            r40 = r15;
          case 202:
            r24[5] = r40;
            r15 = void 0;
            if (r7) { block = 236; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r9 = r17 === r6;
            r15 = void 0;
            r7 = r9;
            if (r9) { block = 236; continue; }
            r15 = r16;
            r7 = r9;
          case 236:
            r24[6] = r15;
            if (r7) { block = 246; continue; }
            H.close(r14, false);
          case 246:
            r14 = r11.useState;
            r9 = false;
            r15 = Reflect.apply(r14, r6, [r9]);
            r16 = r15;
            r14 = H.begin(r16);
            r15 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r17 = r14;
            r7 = r17 === r6;
            r37 = void 0;
            if (r7) { block = 286; continue; }
            r37 = r15;
          case 286:
            r24[7] = r37;
            r15 = void 0;
            if (r7) { block = 320; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r8 = r17 === r6;
            r15 = void 0;
            r7 = r8;
            if (r8) { block = 320; continue; }
            r15 = r16;
            r7 = r8;
          case 320:
            r24[8] = r15;
            if (r7) { block = 330; continue; }
            H.close(r14, false);
          case 330:
            r14 = r11.useState;
            r15 = Reflect.apply(r14, r6, [r9]);
            r16 = r15;
            r14 = H.begin(r16);
            r15 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r17 = r14;
            r7 = r17 === r6;
            r39 = void 0;
            if (r7) { block = 368; continue; }
            r39 = r15;
          case 368:
            r24[9] = r39;
            r15 = void 0;
            if (r7) { block = 402; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r8 = r17 === r6;
            r15 = void 0;
            r7 = r8;
            if (r8) { block = 402; continue; }
            r15 = r16;
            r7 = r8;
          case 402:
            r24[10] = r15;
            if (r7) { block = 412; continue; }
            H.close(r14, false);
          case 412:
            r14 = r11.useState;
            r7 = null;
            r14 = Reflect.apply(r14, r6, [r7]);
            r17 = r14;
            r15 = H.begin(r17);
            r14 = r17;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r14 = r15;
            r8 = r14 === r6;
            r14 = void 0;
            if (r8) { block = 452; continue; }
            r14 = r16;
          case 452:
            r16 = void 0;
            if (r8) { block = 482; continue; }
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r10 = r18 === r6;
            r16 = void 0;
            r8 = r10;
            if (r10) { block = 482; continue; }
            r16 = r17;
            r8 = r10;
          case 482:
            r24[11] = r16;
            if (r8) { block = 492; continue; }
            H.close(r15, false);
          case 492:
            r16 = r13[0];
            r58 = globalThis;
            r17 = H.globalValue("Symbol");
            r15 = r17.for;
            r46 = "react.memo_cache_sentinel";
            r15 = Reflect.apply(r15, r17, [r46]);
            if (r16 === r15) { block = 528; continue; }
            r15 = r13[0];
            block = 542; continue;
          case 528:
            r16 = make23005(r24);
            r0 = 0;
            r13[r0] = r16;
            r15 = r16;
          case 542:
            r24[12] = r15;
            r16 = r13[1];
            r15 = r40.maxStep;
            if (!(r16 === r15)) { block = 591; continue; }
            r16 = r13[2];
            r15 = r38[0];
            if (!(r16 === r15)) { block = 591; continue; }
            r16 = r13[3];
            r15 = r38.length;
            if (!(r16 === r15)) { block = 591; continue; }
            r35 = r13[4];
            block = 642; continue;
          case 591:
            r15 = make23006(r24);
            r16 = r40.maxStep;
            r0 = 1;
            r13[r0] = r16;
            r16 = r38[0];
            r0 = 2;
            r13[r0] = r16;
            r16 = r38.length;
            r0 = 3;
            r13[r0] = r16;
            r0 = 4;
            r13[r0] = r15;
            r35 = r15;
          case 642:
            r24[13] = r35;
            r15 = r40.step;
            r3 = 0;
            if (r15 === r3) { block = 861; continue; }
            r15 = r40.step;
            r0 = 1;
            if (r15 === r0) { block = 842; continue; }
            r15 = r40.step;
            r0 = 2;
            if (r15 === r0) { block = 823; continue; }
            r15 = r40.step;
            r0 = 3;
            if (r15 === r0) { block = 804; continue; }
            r15 = r40.step;
            r0 = 4;
            if (r15 === r0) { block = 785; continue; }
            r15 = r40.step;
            r0 = 5;
            if (r15 === r0) { block = 766; continue; }
            r15 = r40.step;
            r0 = 6;
            r34 = true;
            if (!(r15 === r0)) { block = 764; continue; }
            r16 = H.globalValue("Boolean");
            r15 = r40.paid;
            r34 = Reflect.apply(r16, r6, [r15]);
          case 764:
            block = 783; continue;
          case 766:
            r16 = H.globalValue("Boolean");
            r15 = r40.region;
            r34 = Reflect.apply(r16, r6, [r15]);
          case 783:
            block = 802; continue;
          case 785:
            r16 = H.globalValue("Boolean");
            r15 = r40.permissionChecked;
            r34 = Reflect.apply(r16, r6, [r15]);
          case 802:
            block = 821; continue;
          case 804:
            r16 = H.globalValue("Boolean");
            r15 = r40.authorized;
            r34 = Reflect.apply(r16, r6, [r15]);
          case 821:
            block = 840; continue;
          case 823:
            r16 = H.globalValue("Boolean");
            r15 = r40.verified;
            r34 = Reflect.apply(r16, r6, [r15]);
          case 840:
            block = 859; continue;
          case 842:
            r16 = H.globalValue("Boolean");
            r15 = r40.loggedIn;
            r34 = Reflect.apply(r16, r6, [r15]);
          case 859:
            block = 878; continue;
          case 861:
            r16 = H.globalValue("Boolean");
            r15 = r40.targetDeviceId;
            r34 = Reflect.apply(r16, r6, [r15]);
          case 878:
            r24[14] = r34;
            r15 = r13[5];
            if (!(r15 === r40)) { block = 904; continue; }
            r15 = r13[6];
            if (!(r15 === r34)) { block = 904; continue; }
            r43 = r13[7];
            block = 933; continue;
          case 904:
            r15 = make23007(r24);
            r0 = 5;
            r13[r0] = r40;
            r0 = 6;
            r13[r0] = r34;
            r0 = 7;
            r13[r0] = r15;
            r43 = r15;
          case 933:
            r16 = r13[8];
            r15 = r40.targetDeviceId;
            if (!(r16 === r15)) { block = 965; continue; }
            r15 = r13[9];
            if (!(r15 === r39)) { block = 965; continue; }
            r16 = r13[10];
            r15 = r13[11];
            block = 1028; continue;
          case 965:
            r17 = make23008(r24);
            r18 = [];
            r18[0] = r39;
            r19 = r40.targetDeviceId;
            r18[1] = r19;
            r19 = r40.targetDeviceId;
            r0 = 8;
            r13[r0] = r19;
            r0 = 9;
            r13[r0] = r39;
            r0 = 10;
            r13[r0] = r17;
            r0 = 11;
            r13[r0] = r18;
            r15 = r18;
            r16 = r17;
          case 1028:
            r11 = r11.useEffect;
            r11 = Reflect.apply(r11, r6, [r16, r15]);
            r32 = r40.targetDeviceId;
            if (r32) { block = 1052; continue; }
            r32 = "";
          case 1052:
            r24[15] = r32;
            r11 = r13[12];
            if (!(r11 === r43)) { block = 1378; continue; }
            r15 = r13[13];
            r11 = r42.border;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[14];
            r11 = r42.cardBg;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[15];
            r11 = r42.error;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[16];
            r11 = r42.primary;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[17];
            r11 = r42.success;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[18];
            r11 = r42.surface;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[19];
            r11 = r42.text;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[20];
            r11 = r42.textMuted;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[21];
            r11 = r42.textSecondary;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[22];
            r11 = r42.warn;
            if (!(r15 === r11)) { block = 1378; continue; }
            r15 = r13[23];
            r11 = r42.white;
            if (!(r15 === r11)) { block = 1378; continue; }
            r11 = r13[24];
            if (!(r11 === r41)) { block = 1378; continue; }
            r11 = r13[25];
            if (!(r11 === r40)) { block = 1378; continue; }
            r11 = r13[26];
            if (!(r11 === r39)) { block = 1378; continue; }
            r11 = r13[27];
            if (!(r11 === r38)) { block = 1378; continue; }
            r11 = r13[28];
            if (!(r11 === r37)) { block = 1378; continue; }
            r11 = r13[29];
            if (!(r11 === r36)) { block = 1378; continue; }
            r11 = r13[30];
            if (!(r11 === r28)) { block = 1378; continue; }
            r11 = r13[31];
            if (!(r11 === r35)) { block = 1378; continue; }
            r11 = r13[32];
            if (!(r11 === r34)) { block = 1378; continue; }
            r11 = r13[33];
            if (!(r11 === r33)) { block = 1378; continue; }
            r11 = r13[34];
            if (!(r11 === r32)) { block = 1378; continue; }
            r25 = r13[35];
            r17 = r13[36];
            r20 = r13[37];
            r16 = r13[38];
            r15 = r13[39];
            r23 = r13[40];
            r22 = r13[41];
            r21 = r13[42];
            r18 = r13[43];
            block = 10511; continue;
          case 1378:
            r19 = r38.find;
            r11 = make23009(r24);
            r11 = Reflect.apply(r19, r38, [r11]);
            r8 = r11 == r7;
            r59 = void 0;
            if (r8) { block = 1407; continue; }
            r59 = r11.name;
          case 1407:
            if (r59) { block = 1414; continue; }
            r59 = "";
          case 1414:
            r19 = r40.stage;
            r45 = 8;
            r11 = "done";
            if (r19 === r11) { block = 1463; continue; }
            r26 = r40.stage;
            r19 = "intro";
            r11 = 0;
            if (r26 === r19) { block = 1460; continue; }
            r19 = r40.step;
            r0 = 1;
            r11 = r0 + r19;
          case 1460:
            r45 = r11;
          case 1463:
            r24[16] = r45;
            r11 = "devices.networkSetup.introTitle";
            r19 = Reflect.apply(r33, r6, [r11]);
            r11 = r13[44];
            if (!(r11 === r33)) { block = 1498; continue; }
            r11 = r13[45];
            if (!(r11 === r19)) { block = 1498; continue; }
            r26 = r13[46];
            block = 1590; continue;
          case 1498:
            r11 = r13[47];
            if (!(r11 === r33)) { block = 1512; continue; }
            r30 = r13[48];
            block = 1534; continue;
          case 1512:
            r11 = make23010(r24);
            r0 = 47;
            r13[r0] = r33;
            r0 = 48;
            r13[r0] = r11;
            r30 = r11;
          case 1534:
            r11 = [];
            r11[0] = r19;
            r29 = r12[11];
            r27 = r29.map;
            r78 = Reflect.apply(r27, r29, [r30]);
            r77 = 1;
            r79 = r11;
            r0 = H.append(r79, r78, r77);
            r0 = 44;
            r13[r0] = r33;
            r0 = 45;
            r13[r0] = r19;
            r0 = 46;
            r13[r0] = r11;
            r26 = r11;
          case 1590:
            r24[17] = r26;
            r11 = r13[49];
            if (!(r11 === r41)) { block = 1616; continue; }
            r11 = r13[50];
            if (!(r11 === r33)) { block = 1616; continue; }
            r11 = r13[51];
            block = 1675; continue;
          case 1616:
            r19 = H.scope(r24);
            r27 = r12[2];
            r29 = r27.default;
            r27 = make31918(r19);
            r27 = Reflect.apply(r29, r6, [r27]);
            r19[0] = r27;
            r19 = make31919(r19);
            r0 = 49;
            r13[r0] = r41;
            r0 = 50;
            r13[r0] = r33;
            r0 = 51;
            r13[r0] = r19;
            r11 = r19;
          case 1675:
            r24[18] = r11;
            r11 = r13[52];
            if (!(r11 === r40)) { block = 1693; continue; }
            r31 = r13[53];
            block = 1715; continue;
          case 1693:
            r11 = make23011(r24);
            r0 = 52;
            r13[r0] = r40;
            r0 = 53;
            r13[r0] = r11;
            r31 = r11;
          case 1715:
            r24[19] = r31;
            r27 = H.globalValue("Math");
            r19 = r27.min;
            r11 = r66[18];
            r11 = Reflect.apply(r72, r6, [r11]);
            r11 = r11.DEMO_TRAFFIC;
            r29 = r11.usedBytes;
            r11 = r66[18];
            r11 = Reflect.apply(r72, r6, [r11]);
            r11 = r11.DEMO_TRAFFIC;
            r11 = r11.quotaBytes;
            r11 = r29 / r11;
            r0 = 1;
            r68 = Reflect.apply(r19, r27, [r0, r11]);
            r1 = 0.8;
            r8 = r68 >= r1;
            r11 = "devices.networkSetup.region";
            r27 = Reflect.apply(r33, r6, [r11]);
            r65 = "devices.networkSetup.regionChengdu";
            r19 = Reflect.apply(r33, r6, [r65]);
            r11 = r13[54];
            if (!(r11 === r27)) { block = 1839; continue; }
            r11 = r13[55];
            if (!(r11 === r19)) { block = 1839; continue; }
            r44 = r13[56];
            block = 1881; continue;
          case 1839:
            r11 = {key: "region", label: null, value: null};
            r11.label = r27;
            r11.value = r19;
            r1 = 54;
            r13[r1] = r27;
            r1 = 55;
            r13[r1] = r19;
            r1 = 56;
            r13[r1] = r11;
            r44 = r11;
          case 1881:
            r11 = "devices.networkSetup.address";
            r19 = Reflect.apply(r33, r6, [r11]);
            r11 = r13[57];
            if (!(r11 === r19)) { block = 1904; continue; }
            r30 = r13[58];
            block = 1960; continue;
          case 1904:
            r11 = {key: "address", label: null, value: null};
            r11.label = r19;
            r27 = r66[18];
            r27 = Reflect.apply(r72, r6, [r27]);
            r27 = r27.DEMO_SERVER;
            r27 = r27.ip;
            r11.value = r27;
            r1 = 57;
            r13[r1] = r19;
            r1 = 58;
            r13[r1] = r11;
            r30 = r11;
          case 1960:
            r11 = "devices.networkSetup.ports";
            r19 = Reflect.apply(r33, r6, [r11]);
            r27 = r13[59];
            r29 = H.globalValue("Symbol");
            r11 = r29.for;
            r11 = Reflect.apply(r11, r29, [r46]);
            if (r27 === r11) { block = 1999; continue; }
            r27 = r13[59];
            block = 2046; continue;
          case 1999:
            r11 = r66[18];
            r11 = Reflect.apply(r72, r6, [r11]);
            r11 = r11.DEMO_SERVER;
            r46 = r11.ports;
            r29 = r46.join;
            r11 = " / ";
            r11 = Reflect.apply(r29, r46, [r11]);
            r1 = 59;
            r13[r1] = r11;
            r27 = r11;
          case 2046:
            r11 = r13[60];
            if (!(r11 === r19)) { block = 2060; continue; }
            r29 = r13[61];
            block = 2095; continue;
          case 2060:
            r11 = {key: "ports", label: null, value: null};
            r11.label = r19;
            r11.value = r27;
            r1 = 60;
            r13[r1] = r19;
            r1 = 61;
            r13[r1] = r11;
            r29 = r11;
          case 2095:
            r11 = "devices.networkSetup.serverBilling";
            r46 = Reflect.apply(r33, r6, [r11]);
            r64 = "devices.networkSetup.billingUsage";
            r19 = Reflect.apply(r33, r6, [r64]);
            r11 = r13[62];
            if (!(r11 === r46)) { block = 2135; continue; }
            r11 = r13[63];
            if (!(r11 === r19)) { block = 2135; continue; }
            r27 = r13[64];
            block = 2177; continue;
          case 2135:
            r11 = {key: "billing", label: null, value: null};
            r11.label = r46;
            r11.value = r19;
            r1 = 62;
            r13[r1] = r46;
            r1 = 63;
            r13[r1] = r19;
            r1 = 64;
            r13[r1] = r11;
            r27 = r11;
          case 2177:
            r11 = "devices.networkSetup.serverCreated";
            r46 = Reflect.apply(r33, r6, [r11]);
            r11 = r13[65];
            if (!(r11 === r46)) { block = 2200; continue; }
            r19 = r13[66];
            block = 2256; continue;
          case 2200:
            r11 = {key: "created", label: null, value: null};
            r11.label = r46;
            r47 = r66[18];
            r47 = Reflect.apply(r72, r6, [r47]);
            r47 = r47.DEMO_SERVER;
            r47 = r47.createdAt;
            r11.value = r47;
            r1 = 65;
            r13[r1] = r46;
            r1 = 66;
            r13[r1] = r11;
            r19 = r11;
          case 2256:
            r11 = r13[67];
            if (!(r11 === r44)) { block = 2302; continue; }
            r11 = r13[68];
            if (!(r11 === r30)) { block = 2302; continue; }
            r11 = r13[69];
            if (!(r11 === r29)) { block = 2302; continue; }
            r11 = r13[70];
            if (!(r11 === r27)) { block = 2302; continue; }
            r11 = r13[71];
            if (!(r11 === r19)) { block = 2302; continue; }
            r57 = r13[72];
            block = 2371; continue;
          case 2302:
            r11 = [];
            r11[0] = r44;
            r11[1] = r30;
            r11[2] = r29;
            r11[3] = r27;
            r11[4] = r19;
            r1 = 67;
            r13[r1] = r44;
            r1 = 68;
            r13[r1] = r30;
            r1 = 69;
            r13[r1] = r29;
            r1 = 70;
            r13[r1] = r27;
            r1 = 71;
            r13[r1] = r19;
            r1 = 72;
            r13[r1] = r11;
            r57 = r11;
          case 2371:
            r19 = r13[73];
            r11 = r42.border;
            if (!(r19 === r11)) { block = 2512; continue; }
            r19 = r13[74];
            r11 = r42.cardBg;
            if (!(r19 === r11)) { block = 2512; continue; }
            r19 = r13[75];
            r11 = r42.error;
            if (!(r19 === r11)) { block = 2512; continue; }
            r19 = r13[76];
            r11 = r42.primary;
            if (!(r19 === r11)) { block = 2512; continue; }
            r19 = r13[77];
            r11 = r42.surface;
            if (!(r19 === r11)) { block = 2512; continue; }
            r19 = r13[78];
            r11 = r42.text;
            if (!(r19 === r11)) { block = 2512; continue; }
            r19 = r13[79];
            r11 = r42.textMuted;
            if (!(r19 === r11)) { block = 2512; continue; }
            r19 = r13[80];
            r11 = r42.white;
            if (!(r19 === r11)) { block = 2512; continue; }
            r11 = r13[81];
            if (!(r11 === r37)) { block = 2512; continue; }
            r11 = r13[82];
            if (!(r11 === r35)) { block = 2512; continue; }
            r11 = r13[83];
            if (!(r11 === r33)) { block = 2512; continue; }
            r44 = r13[84];
            block = 2645; continue;
          case 2512:
            r11 = make23012(r24);
            r19 = r42.border;
            r1 = 73;
            r13[r1] = r19;
            r19 = r42.cardBg;
            r1 = 74;
            r13[r1] = r19;
            r19 = r42.error;
            r1 = 75;
            r13[r1] = r19;
            r19 = r42.primary;
            r1 = 76;
            r13[r1] = r19;
            r19 = r42.surface;
            r1 = 77;
            r13[r1] = r19;
            r19 = r42.text;
            r1 = 78;
            r13[r1] = r19;
            r19 = r42.textMuted;
            r1 = 79;
            r13[r1] = r19;
            r19 = r42.white;
            r1 = 80;
            r13[r1] = r19;
            r1 = 81;
            r13[r1] = r37;
            r1 = 82;
            r13[r1] = r35;
            r1 = 83;
            r13[r1] = r33;
            r1 = 84;
            r13[r1] = r11;
            r44 = r11;
          case 2645:
            r11 = r12[5];
            r19 = r11.default;
            r11 = "devices.networkSetup.title";
            r27 = Reflect.apply(r33, r6, [r11]);
            r29 = r13[85];
            r11 = r42.border;
            if (!(r29 === r11)) { block = 2682; continue; }
            r30 = r13[86];
            block = 2741; continue;
          case 2682:
            r11 = r12[14];
            r29 = r11.navBar;
            r11 = [];
            r11[0] = r29;
            r29 = {borderBottomColor: null};
            r46 = r42.border;
            r29.borderBottomColor = r46;
            r11[1] = r29;
            r29 = r42.border;
            r1 = 85;
            r13[r1] = r29;
            r1 = 86;
            r13[r1] = r11;
            r30 = r11;
          case 2741:
            r29 = r13[87];
            r11 = r42.border;
            if (!(r29 === r11)) { block = 2868; continue; }
            r29 = r13[88];
            r11 = r42.primary;
            if (!(r29 === r11)) { block = 2868; continue; }
            r29 = r13[89];
            r11 = r42.surface;
            if (!(r29 === r11)) { block = 2868; continue; }
            r29 = r13[90];
            r11 = r42.textMuted;
            if (!(r29 === r11)) { block = 2868; continue; }
            r29 = r13[91];
            r11 = r42.white;
            if (!(r29 === r11)) { block = 2868; continue; }
            r11 = r13[92];
            if (!(r11 === r45)) { block = 2868; continue; }
            r29 = r13[93];
            r11 = r40.maxStep;
            if (!(r29 === r11)) { block = 2868; continue; }
            r29 = r13[94];
            r11 = r40.stage;
            if (!(r29 === r11)) { block = 2868; continue; }
            r11 = r13[95];
            if (!(r11 === r31)) { block = 2868; continue; }
            r11 = r13[96];
            if (!(r11 === r26)) { block = 2868; continue; }
            r29 = r13[97];
            block = 3001; continue;
          case 2868:
            r46 = r26.map;
            r11 = make23013(r24);
            r11 = Reflect.apply(r46, r26, [r11]);
            r46 = r42.border;
            r1 = 87;
            r13[r1] = r46;
            r46 = r42.primary;
            r1 = 88;
            r13[r1] = r46;
            r46 = r42.surface;
            r1 = 89;
            r13[r1] = r46;
            r46 = r42.textMuted;
            r1 = 90;
            r13[r1] = r46;
            r46 = r42.white;
            r1 = 91;
            r13[r1] = r46;
            r1 = 92;
            r13[r1] = r45;
            r45 = r40.maxStep;
            r1 = 93;
            r13[r1] = r45;
            r45 = r40.stage;
            r1 = 94;
            r13[r1] = r45;
            r1 = 95;
            r13[r1] = r31;
            r1 = 96;
            r13[r1] = r26;
            r1 = 97;
            r13[r1] = r11;
            r29 = r11;
          case 3001:
            r11 = r13[98];
            if (!(r11 === r30)) { block = 3023; continue; }
            r11 = r13[99];
            if (!(r11 === r29)) { block = 3023; continue; }
            r26 = r13[100];
            block = 3085; continue;
          case 3023:
            r11 = r12[8];
            r45 = r11.jsx;
            r11 = r12[4];
            r31 = r11.View;
            r11 = {style: null, children: null};
            r11.style = r30;
            r11.children = r29;
            r11 = Reflect.apply(r45, r6, [r31, r11]);
            r1 = 98;
            r13[r1] = r30;
            r1 = 99;
            r13[r1] = r29;
            r1 = 100;
            r13[r1] = r11;
            r26 = r11;
          case 3085:
            r45 = r12[4];
            r11 = r45.ScrollView;
            r52 = r12[14];
            r29 = r52.flex;
            r30 = r52.container;
            r46 = r40.stage;
            r31 = "intro";
            if (r46 === r31) { block = 10199; continue; }
            r46 = r40.stage;
            r31 = "flow";
            if (r46 === r31) { block = 6040; continue; }
            r50 = r12[8];
            r47 = r50.jsxs;
            r46 = r50.Fragment;
            r51 = r50.jsxs;
            r48 = r45.View;
            r31 = {style: null, children: null};
            r53 = r52.card;
            r49 = [];
            r49[0] = r53;
            r53 = {backgroundColor: null, borderColor: null};
            r54 = r42.cardBg;
            r53.backgroundColor = r54;
            r54 = r42.border;
            r53.borderColor = r54;
            r49[1] = r53;
            r31.style = r49;
            r55 = r50.jsxs;
            r54 = r45.View;
            r53 = {style: null, children: null};
            r49 = r52.statusRow;
            r53.style = r49;
            r60 = r50.jsx;
            r56 = r45.View;
            r49 = {style: null};
            r62 = r52.statusDot;
            r61 = [];
            r61[0] = r62;
            r62 = {backgroundColor: null};
            r63 = r42.success;
            r62.backgroundColor = r63;
            r61[1] = r62;
            r49.style = r61;
            r49 = Reflect.apply(r60, r6, [r56, r49]);
            r56 = [];
            r56[0] = r49;
            r62 = r50.jsx;
            r49 = r12[6];
            r61 = r49.default;
            r60 = {style: null, children: null};
            r67 = r52.statusTitle;
            r63 = [];
            r63[0] = r67;
            r67 = {color: null};
            r69 = r42.text;
            r67.color = r69;
            r63[1] = r67;
            r60.style = r63;
            r63 = "devices.networkSetup.ready";
            r63 = Reflect.apply(r33, r6, [r63]);
            r60.children = r63;
            r60 = Reflect.apply(r62, r6, [r61, r60]);
            r56[1] = r60;
            r53.children = r56;
            r54 = Reflect.apply(r55, r6, [r54, r53]);
            r53 = [];
            r53[0] = r54;
            r56 = r50.jsx;
            r55 = r49.default;
            r54 = {style: null, numberOfLines: 1, children: null};
            r61 = r52.route;
            r60 = [];
            r60[0] = r61;
            r61 = {color: null};
            r62 = r42.textSecondary;
            r61.color = r62;
            r60[1] = r61;
            r54.style = r60;
            r60 = r66[18];
            r60 = Reflect.apply(r72, r6, [r60]);
            r60 = r60.DEMO_ROUTE;
            r54.children = r60;
            r54 = Reflect.apply(r56, r6, [r55, r54]);
            r53[1] = r54;
            r56 = r50.jsx;
            r55 = r49.default;
            r54 = {style: null, children: null};
            r61 = r52.hint;
            r60 = [];
            r60[0] = r61;
            r61 = {color: null};
            r62 = r42.textMuted;
            r61.color = r62;
            r60[1] = r61;
            r54.style = r60;
            r54.children = r59;
            r54 = Reflect.apply(r56, r6, [r55, r54]);
            r53[2] = r54;
            r31.children = r53;
            r31 = Reflect.apply(r51, r6, [r48, r31]);
            r48 = [];
            r48[0] = r31;
            r53 = r50.jsxs;
            r51 = r45.View;
            r31 = {style: null, children: null};
            r55 = r52.card;
            r54 = [];
            r54[0] = r55;
            r55 = {backgroundColor: null, borderColor: null};
            r56 = r42.cardBg;
            r55.backgroundColor = r56;
            r56 = r42.border;
            r55.borderColor = r56;
            r54[1] = r55;
            r31.style = r54;
            r56 = r50.jsx;
            r55 = r49.default;
            r54 = {style: null, children: null};
            r61 = r52.sectionTitle;
            r60 = [];
            r60[0] = r61;
            r61 = {color: null};
            r62 = r42.text;
            r61.color = r62;
            r60[1] = r61;
            r54.style = r60;
            r60 = "devices.networkSetup.serverTitle";
            r60 = Reflect.apply(r33, r6, [r60]);
            r54.children = r60;
            r55 = Reflect.apply(r56, r6, [r55, r54]);
            r54 = [];
            r54[0] = r55;
            r56 = r57.map;
            r55 = make31927(r24);
            r55 = Reflect.apply(r56, r57, [r55]);
            r54[1] = r55;
            r31.children = r54;
            r31 = Reflect.apply(r53, r6, [r51, r31]);
            r48[1] = r31;
            r53 = r50.jsxs;
            r51 = r45.View;
            r31 = {style: null, children: null};
            r55 = r52.card;
            r54 = [];
            r54[0] = r55;
            r55 = {backgroundColor: null, borderColor: null};
            r56 = r42.cardBg;
            r55.backgroundColor = r56;
            r56 = r42.border;
            r55.borderColor = r56;
            r54[1] = r55;
            r31.style = r54;
            r56 = r50.jsx;
            r55 = r49.default;
            r54 = {style: null, children: null};
            r60 = r52.sectionTitle;
            r57 = [];
            r57[0] = r60;
            r60 = {color: null};
            r61 = r42.text;
            r60.color = r61;
            r57[1] = r60;
            r54.style = r57;
            r57 = "devices.networkSetup.accountTitle";
            r57 = Reflect.apply(r33, r6, [r57]);
            r54.children = r57;
            r55 = Reflect.apply(r56, r6, [r55, r54]);
            r54 = [];
            r54[0] = r55;
            r57 = r50.jsxs;
            r56 = r45.View;
            r55 = {style: null, children: null};
            r60 = r52.row;
            r55.style = r60;
            r62 = r50.jsx;
            r61 = r49.default;
            r60 = {style: null, children: null};
            r67 = r52.rowLabel;
            r63 = [];
            r63[0] = r67;
            r67 = {color: null};
            r69 = r42.textSecondary;
            r67.color = r69;
            r63[1] = r67;
            r60.style = r63;
            r63 = "devices.networkSetup.accountId";
            r63 = Reflect.apply(r33, r6, [r63]);
            r60.children = r63;
            r61 = Reflect.apply(r62, r6, [r61, r60]);
            r60 = [];
            r60[0] = r61;
            r63 = r50.jsx;
            r62 = r49.default;
            r61 = {style: null, numberOfLines: 1, children: null};
            r69 = r52.rowValue;
            r67 = [];
            r67[0] = r69;
            r69 = {color: null};
            r70 = r42.text;
            r69.color = r70;
            r67[1] = r69;
            r61.style = r67;
            r67 = r66[18];
            r67 = Reflect.apply(r72, r6, [r67]);
            r67 = r67.DEMO_ACCOUNT;
            r67 = r67.accountId;
            r61.children = r67;
            r61 = Reflect.apply(r63, r6, [r62, r61]);
            r60[1] = r61;
            r55.children = r60;
            r55 = Reflect.apply(r57, r6, [r56, r55]);
            r54[1] = r55;
            r57 = r50.jsxs;
            r56 = r45.View;
            r55 = {style: null, children: null};
            r60 = r52.row;
            r55.style = r60;
            r62 = r50.jsx;
            r61 = r49.default;
            r60 = {style: null, children: null};
            r67 = r52.rowLabel;
            r63 = [];
            r63[0] = r67;
            r67 = {color: null};
            r69 = r42.textSecondary;
            r67.color = r69;
            r63[1] = r67;
            r60.style = r63;
            r63 = "devices.networkSetup.balance";
            r63 = Reflect.apply(r33, r6, [r63]);
            r60.children = r63;
            r61 = Reflect.apply(r62, r6, [r61, r60]);
            r60 = [];
            r60[0] = r61;
            r63 = r50.jsx;
            r62 = r49.default;
            r61 = {style: null, numberOfLines: 1, children: null};
            r69 = r52.rowValue;
            r67 = [];
            r67[0] = r69;
            r69 = {color: null};
            r70 = r42.text;
            r69.color = r70;
            r67[1] = r69;
            r61.style = r67;
            r67 = r66[18];
            r67 = Reflect.apply(r72, r6, [r67]);
            r67 = r67.DEMO_ACCOUNT;
            r69 = r67.balance;
            r67 = r69.toFixed;
            r4 = 2;
            r70 = Reflect.apply(r67, r69, [r4]);
            r67 = H.globalValue("HermesInternal");
            r69 = r67.concat;
            r67 = "¥";
            r67 = Reflect.apply(r69, r67, [r70]);
            r61.children = r67;
            r61 = Reflect.apply(r63, r6, [r62, r61]);
            r60[1] = r61;
            r55.children = r60;
            r55 = Reflect.apply(r57, r6, [r56, r55]);
            r54[2] = r55;
            r31.children = r54;
            r31 = Reflect.apply(r53, r6, [r51, r31]);
            r48[2] = r31;
            r54 = r50.jsxs;
            r53 = r45.View;
            r51 = {style: null, children: null};
            r55 = r52.card;
            r31 = [];
            r31[0] = r55;
            r55 = {backgroundColor: null, borderColor: null};
            r56 = r42.cardBg;
            r55.backgroundColor = r56;
            r56 = r42.border;
            r55.borderColor = r56;
            r31[1] = r55;
            r51.style = r31;
            r56 = r50.jsx;
            r55 = r49.default;
            r31 = {style: null, children: null};
            r60 = r52.sectionTitle;
            r57 = [];
            r57[0] = r60;
            r60 = {color: null};
            r61 = r42.text;
            r60.color = r61;
            r57[1] = r60;
            r31.style = r57;
            r57 = "devices.networkSetup.trafficTitle";
            r57 = Reflect.apply(r33, r6, [r57]);
            r31.children = r57;
            r31 = Reflect.apply(r56, r6, [r55, r31]);
            r55 = [];
            r55[0] = r31;
            r57 = r50.jsxs;
            r56 = r45.View;
            r31 = {style: null, children: null};
            r60 = r52.row;
            r31.style = r60;
            r62 = r50.jsx;
            r61 = r49.default;
            r60 = {style: null, children: null};
            r67 = r52.rowLabel;
            r63 = [];
            r63[0] = r67;
            r67 = {color: null};
            r69 = r42.textSecondary;
            r67.color = r69;
            r63[1] = r67;
            r60.style = r63;
            r63 = "devices.networkSetup.trafficUsed";
            r63 = Reflect.apply(r33, r6, [r63]);
            r60.children = r63;
            r61 = Reflect.apply(r62, r6, [r61, r60]);
            r60 = [];
            r60[0] = r61;
            r63 = r50.jsxs;
            r62 = r49.default;
            r61 = {style: null, numberOfLines: 1, children: null};
            r69 = r52.rowValue;
            r67 = [];
            r67[0] = r69;
            r69 = {color: null};
            r70 = r42.text;
            r69.color = r70;
            r67[1] = r69;
            r61.style = r67;
            r67 = r66[18];
            r67 = Reflect.apply(r72, r6, [r67]);
            r67 = r67.DEMO_TRAFFIC;
            r67 = r67.usedBytes;
            r1 = 1073741824;
            r2 = r67 / r1;
            r5 = 10;
            if (r5 <= r2) { block = 4739; continue; }
            if (r0 <= r2) { block = 4726; continue; }
            r67 = r2.toFixed;
            r67 = Reflect.apply(r67, r2, [r4]);
            block = 4750; continue;
          case 4726:
            r69 = r2.toFixed;
            r67 = Reflect.apply(r69, r2, [r0]);
            block = 4750; continue;
          case 4739:
            r69 = r2.toFixed;
            r67 = Reflect.apply(r69, r2, [r3]);
          case 4750:
            r69 = [];
            r69[0] = r67;
            r67 = " / ";
            r69[1] = r67;
            r67 = r66[18];
            r67 = Reflect.apply(r72, r6, [r67]);
            r67 = r67.DEMO_TRAFFIC;
            r67 = r67.quotaBytes;
            r2 = r67 / r1;
            if (r5 <= r2) { block = 4827; continue; }
            if (r0 <= r2) { block = 4814; continue; }
            r67 = r2.toFixed;
            r67 = Reflect.apply(r67, r2, [r4]);
            block = 4838; continue;
          case 4814:
            r70 = r2.toFixed;
            r67 = Reflect.apply(r70, r2, [r0]);
            block = 4838; continue;
          case 4827:
            r70 = r2.toFixed;
            r67 = Reflect.apply(r70, r2, [r3]);
          case 4838:
            r69[2] = r67;
            r67 = " GB";
            r69[3] = r67;
            r61.children = r69;
            r61 = Reflect.apply(r63, r6, [r62, r61]);
            r60[1] = r61;
            r31.children = r60;
            r31 = Reflect.apply(r57, r6, [r56, r31]);
            r55[1] = r31;
            r57 = r50.jsxs;
            r56 = r45.View;
            r31 = {style: null, children: null};
            r60 = r52.row;
            r31.style = r60;
            r62 = r50.jsx;
            r61 = r49.default;
            r60 = {style: null, children: null};
            r69 = r52.rowLabel;
            r63 = [];
            r63[0] = r69;
            r69 = {color: null};
            r70 = r42.textSecondary;
            r69.color = r70;
            r63[1] = r69;
            r60.style = r63;
            r63 = "devices.networkSetup.trafficRemaining";
            r63 = Reflect.apply(r33, r6, [r63]);
            r60.children = r63;
            r61 = Reflect.apply(r62, r6, [r61, r60]);
            r60 = [];
            r60[0] = r61;
            r63 = r50.jsxs;
            r62 = r49.default;
            r61 = r52.rowValue;
            r69 = [];
            r69[0] = r61;
            if (r8) { block = 5019; continue; }
            r71 = r42.text;
            block = 5025; continue;
          case 5019:
            r71 = r42.warn;
          case 5025:
            r61 = {style: null, numberOfLines: 1, children: null};
            r70 = {color: null};
            r70.color = r71;
            r69[1] = r70;
            r61.style = r69;
            r70 = H.globalValue("Math");
            r69 = r70.max;
            r71 = r66[18];
            r71 = Reflect.apply(r72, r6, [r71]);
            r71 = r71.DEMO_TRAFFIC;
            r71 = r71.quotaBytes;
            r66 = r66[18];
            r66 = Reflect.apply(r72, r6, [r66]);
            r66 = r66.DEMO_TRAFFIC;
            r66 = r66.usedBytes;
            r66 = r71 - r66;
            r66 = Reflect.apply(r69, r70, [r3, r66]);
            r1 = r66 / r1;
            if (r5 <= r1) { block = 5154; continue; }
            if (r0 <= r1) { block = 5141; continue; }
            r66 = r1.toFixed;
            r69 = Reflect.apply(r66, r1, [r4]);
            block = 5165; continue;
          case 5141:
            r66 = r1.toFixed;
            r69 = Reflect.apply(r66, r1, [r0]);
            block = 5165; continue;
          case 5154:
            r66 = r1.toFixed;
            r69 = Reflect.apply(r66, r1, [r3]);
          case 5165:
            r66 = [];
            r66[0] = r69;
            r66[1] = r67;
            r61.children = r66;
            r61 = Reflect.apply(r63, r6, [r62, r61]);
            r60[1] = r61;
            r31.children = r60;
            r31 = Reflect.apply(r57, r6, [r56, r31]);
            r55[2] = r31;
            r57 = r50.jsx;
            r56 = r45.View;
            r31 = {style: null, children: null};
            r61 = r52.bar;
            r60 = [];
            r60[0] = r61;
            r61 = {backgroundColor: null};
            r62 = r42.surface;
            r61.backgroundColor = r62;
            r60[1] = r61;
            r31.style = r60;
            r61 = r50.jsx;
            r60 = r45.View;
            r63 = r52.barFill;
            r62 = [];
            r62[0] = r63;
            r63 = {width: null, backgroundColor: null};
            r67 = H.globalValue("Math");
            r66 = r67.round;
            r1 = 100;
            r1 = r68 * r1;
            r68 = Reflect.apply(r66, r67, [r1]);
            r58 = H.globalValue("HermesInternal");
            r67 = r58.concat;
            r66 = "%";
            r58 = "";
            r58 = Reflect.apply(r67, r58, [r68, r66]);
            r63.width = r58;
            if (r8) { block = 5352; continue; }
            r66 = r42.primary;
            block = 5358; continue;
          case 5352:
            r66 = r42.warn;
          case 5358:
            r58 = {style: null};
            r63.backgroundColor = r66;
            r62[1] = r63;
            r58.style = r62;
            r58 = Reflect.apply(r61, r6, [r60, r58]);
            r31.children = r58;
            r31 = Reflect.apply(r57, r6, [r56, r31]);
            r55[3] = r31;
            r57 = r50.jsx;
            r56 = r49.default;
            r31 = {style: null, children: null};
            r60 = r52.hint;
            r58 = [];
            r58[0] = r60;
            r60 = {color: null};
            r61 = r42.textMuted;
            r60.color = r61;
            r58[1] = r60;
            r31.style = r58;
            r58 = "devices.networkSetup.trafficPoolCn";
            r58 = Reflect.apply(r33, r6, [r58]);
            r31.children = r58;
            r31 = Reflect.apply(r57, r6, [r56, r31]);
            r55[4] = r31;
            r56 = null;
            if (!r8) { block = 5548; continue; }
            r58 = r50.jsx;
            r57 = r49.default;
            r31 = {style: null, children: null};
            r61 = r52.hint;
            r60 = [];
            r60[0] = r61;
            r61 = {color: null};
            r62 = r42.warn;
            r61.color = r62;
            r60[1] = r61;
            r31.style = r60;
            r60 = "devices.networkSetup.trafficWarn";
            r60 = Reflect.apply(r33, r6, [r60]);
            r31.children = r60;
            r56 = Reflect.apply(r58, r6, [r57, r31]);
          case 5548:
            r31 = {children: null};
            r55[5] = r56;
            r51.children = r55;
            r51 = Reflect.apply(r54, r6, [r53, r51]);
            r48[3] = r51;
            r54 = r50.jsxs;
            r53 = r45.View;
            r51 = {style: null, children: null};
            r56 = r52.actions;
            r55 = [];
            r55[0] = r56;
            r56 = {borderColor: null};
            r57 = r42.border;
            r56.borderColor = r57;
            r55[1] = r56;
            r51.style = r55;
            r57 = r50.jsx;
            r56 = r45.TouchableOpacity;
            r55 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r60 = r52.actionButton;
            r58 = [];
            r58[0] = r60;
            r60 = {borderColor: null};
            r61 = r42.border;
            r60.borderColor = r61;
            r58[1] = r60;
            r55.style = r58;
            r58 = make31928(r24);
            r55.onPress = r58;
            r61 = r50.jsx;
            r60 = r49.default;
            r58 = {style: null, children: null};
            r63 = r52.actionText;
            r62 = [];
            r62[0] = r63;
            r63 = {color: null};
            r66 = r42.text;
            r63.color = r66;
            r62[1] = r63;
            r58.style = r62;
            r62 = "devices.networkSetup.manageServer";
            r62 = Reflect.apply(r33, r6, [r62]);
            r58.children = r62;
            r58 = Reflect.apply(r61, r6, [r60, r58]);
            r55.children = r58;
            r56 = Reflect.apply(r57, r6, [r56, r55]);
            r55 = [];
            r55[0] = r56;
            r58 = r50.jsx;
            r57 = r45.TouchableOpacity;
            r56 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r61 = r52.actionButton;
            r60 = [];
            r60[0] = r61;
            r61 = {borderColor: null};
            r62 = r42.border;
            r61.borderColor = r62;
            r60[1] = r61;
            r56.style = r60;
            r60 = make31929(r24);
            r56.onPress = r60;
            r62 = r50.jsx;
            r61 = r49.default;
            r60 = {style: null, children: null};
            r66 = r52.actionText;
            r63 = [];
            r63[0] = r66;
            r66 = {color: null};
            r67 = r42.text;
            r66.color = r67;
            r63[1] = r66;
            r60.style = r63;
            r63 = "devices.networkSetup.reconfigure";
            r63 = Reflect.apply(r33, r6, [r63]);
            r60.children = r63;
            r60 = Reflect.apply(r62, r6, [r61, r60]);
            r56.children = r60;
            r56 = Reflect.apply(r58, r6, [r57, r56]);
            r55[1] = r56;
            r51.children = r55;
            r51 = Reflect.apply(r54, r6, [r53, r51]);
            r48[4] = r51;
            r51 = r50.jsx;
            r50 = r49.default;
            r49 = {style: null, children: null};
            r54 = r52.footnote;
            r53 = [];
            r53[0] = r54;
            r54 = {color: null};
            r55 = r42.textMuted;
            r54.color = r55;
            r53[1] = r54;
            r49.style = r53;
            r53 = "devices.networkSetup.introProvider";
            r53 = Reflect.apply(r33, r6, [r53]);
            r49.children = r53;
            r49 = Reflect.apply(r51, r6, [r50, r49]);
            r48[5] = r49;
            r31.children = r48;
            r31 = Reflect.apply(r47, r6, [r46, r31]);
            block = 10197; continue;
          case 6040:
            r61 = H.scope(r24);
            r70 = make31926(r24);
            r61[0] = r70;
            r50 = r12[8];
            r47 = r50.jsxs;
            r46 = r50.Fragment;
            r53 = r50.jsxs;
            r51 = r45.View;
            r48 = {style: null, children: null};
            r54 = r52.card;
            r49 = [];
            r49[0] = r54;
            r54 = {backgroundColor: null, borderColor: null};
            r55 = r42.cardBg;
            r54.backgroundColor = r55;
            r55 = r42.border;
            r54.borderColor = r55;
            r49[1] = r54;
            r48.style = r49;
            r56 = r50.jsx;
            r49 = r12[6];
            r55 = r49.default;
            r54 = {style: null, children: null};
            r58 = r52.introTitle;
            r57 = [];
            r57[0] = r58;
            r58 = {color: null};
            r60 = r42.text;
            r58.color = r60;
            r57[1] = r58;
            r54.style = r57;
            r57 = "devices.networkSetup.flowTitle";
            r57 = Reflect.apply(r33, r6, [r57]);
            r54.children = r57;
            r55 = Reflect.apply(r56, r6, [r55, r54]);
            r54 = [];
            r54[0] = r55;
            r57 = r50.jsx;
            r56 = r49.default;
            r55 = {style: null, children: null};
            r60 = r52.body;
            r58 = [];
            r58[0] = r60;
            r60 = {color: null};
            r62 = r42.textSecondary;
            r60.color = r62;
            r58[1] = r60;
            r55.style = r58;
            r58 = r59;
            if (r58) { block = 6282; continue; }
            r60 = "devices.networkSetup.deviceChoiceHint";
            r58 = Reflect.apply(r33, r6, [r60]);
          case 6282:
            r55.children = r58;
            r55 = Reflect.apply(r57, r6, [r56, r55]);
            r54[1] = r55;
            r57 = r50.jsx;
            r56 = r49.default;
            r55 = {style: null, children: null};
            r60 = r52.flowStepTitle;
            r58 = [];
            r58[0] = r60;
            r60 = {color: null};
            r62 = r42.text;
            r60.color = r62;
            r58[1] = r60;
            r55.style = r58;
            r60 = r12[11];
            r58 = r40.step;
            r58 = r60[r58];
            r58 = Reflect.apply(r33, r6, [r58]);
            r55.children = r58;
            r55 = Reflect.apply(r57, r6, [r56, r55]);
            r54[2] = r55;
            r55 = r40.step;
            if (r55 === r3) { block = 9667; continue; }
            r55 = r40.step;
            if (r55 === r0) { block = 8894; continue; }
            r55 = r40.step;
            r3 = 2;
            if (r55 === r3) { block = 8312; continue; }
            r55 = r40.step;
            r3 = 3;
            if (r55 === r3) { block = 7885; continue; }
            r55 = r40.step;
            r3 = 4;
            if (r55 === r3) { block = 7420; continue; }
            r55 = r40.step;
            r3 = 5;
            if (r55 === r3) { block = 7172; continue; }
            r55 = r40.step;
            r3 = 6;
            if (r55 === r3) { block = 6644; continue; }
            r57 = r50.jsxs;
            r56 = r45.View;
            r55 = {style: null, children: null};
            r58 = r52.deployingRow;
            r55.style = r58;
            r62 = r50.jsx;
            r60 = r45.ActivityIndicator;
            r58 = {color: null};
            r63 = r42.primary;
            r58.color = r63;
            r60 = Reflect.apply(r62, r6, [r60, r58]);
            r58 = [];
            r58[0] = r60;
            r63 = r50.jsx;
            r62 = r49.default;
            r60 = {style: null, children: null};
            r67 = r52.hint;
            r66 = [];
            r66[0] = r67;
            r67 = {color: null};
            r68 = r42.textSecondary;
            r67.color = r68;
            r66[1] = r67;
            r60.style = r66;
            r66 = "devices.networkSetup.flowDeploying";
            r66 = Reflect.apply(r33, r6, [r66]);
            r60.children = r66;
            r60 = Reflect.apply(r63, r6, [r62, r60]);
            r58[1] = r60;
            r55.children = r58;
            r55 = Reflect.apply(r57, r6, [r56, r55]);
            block = 9898; continue;
          case 6644:
            r58 = r50.jsxs;
            r57 = r50.Fragment;
            r62 = r50.jsx;
            r60 = r49.default;
            r56 = {style: null, children: null};
            r66 = r52.hint;
            r63 = [];
            r63[0] = r66;
            r66 = {color: null};
            r67 = r42.textSecondary;
            r66.color = r67;
            r63[1] = r66;
            r56.style = r63;
            r63 = "devices.networkSetup.payExplain";
            r63 = Reflect.apply(r33, r6, [r63]);
            r56.children = r63;
            r56 = Reflect.apply(r62, r6, [r60, r56]);
            r60 = [];
            r60[0] = r56;
            r63 = r50.jsxs;
            r62 = r45.View;
            r56 = {style: null, children: null};
            r66 = r52.choiceList;
            r56.style = r66;
            r69 = r40.billing;
            r78 = Reflect.apply(r33, r6, [r64]);
            r64 = "devices.networkSetup.payUsageNote";
            r77 = Reflect.apply(r33, r6, [r64]);
            r76 = make36651(r24);
            r64 = "usage";
            r79 = r69 === r64;
            r80 = void 0;
            r67 = Reflect.apply(r70, r80, [r79, r78, r77, r76]);
            r66 = [];
            r66[0] = r67;
            r72 = r40.billing;
            r67 = "devices.networkSetup.payYearly";
            r78 = Reflect.apply(r33, r6, [r67]);
            r67 = "devices.networkSetup.payYearlyNote";
            r77 = Reflect.apply(r33, r6, [r67]);
            r76 = make36652(r24);
            r71 = "yearly";
            r79 = r72 === r71;
            r80 = void 0;
            r67 = Reflect.apply(r70, r80, [r79, r78, r77, r76]);
            r66[1] = r67;
            r56.children = r66;
            r56 = Reflect.apply(r63, r6, [r62, r56]);
            r60[1] = r56;
            r62 = r40.paid;
            r56 = null;
            if (!r62) { block = 6952; continue; }
            r66 = r50.jsx;
            r63 = r49.default;
            r62 = {style: null, children: null};
            r68 = r52.stepDetail;
            r67 = [];
            r67[0] = r68;
            r68 = {color: null};
            r69 = r42.textSecondary;
            r68.color = r69;
            r67[1] = r68;
            r62.style = r67;
            r67 = "devices.networkSetup.payDone";
            r67 = Reflect.apply(r33, r6, [r67]);
            r62.children = r67;
            r56 = Reflect.apply(r66, r6, [r63, r62]);
          case 6952:
            r60[2] = r56;
            r56 = r40.billing;
            r62 = null;
            if (!r56) { block = 7147; continue; }
            r56 = r40.paid;
            r62 = null;
            if (r56) { block = 7147; continue; }
            r63 = r40.billing;
            r56 = "devices.networkSetup.payActionYearly";
            if (!(r63 === r64)) { block = 7002; continue; }
            r56 = "devices.networkSetup.payActionUsage";
          case 7002:
            r69 = Reflect.apply(r33, r6, [r56]);
            r64 = r50.jsx;
            r63 = r45.TouchableOpacity;
            r56 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r67 = r52.primary;
            r66 = [];
            r66[0] = r67;
            r67 = {backgroundColor: null};
            r68 = r42.primary;
            r67.backgroundColor = r68;
            r66[1] = r67;
            r56.style = r66;
            r66 = make36653(r24);
            r56.onPress = r66;
            r68 = r50.jsx;
            r67 = r49.default;
            r66 = {style: null, children: null};
            r72 = r52.primaryText;
            r71 = [];
            r71[0] = r72;
            r72 = {color: null};
            r73 = r42.white;
            r72.color = r73;
            r71[1] = r72;
            r66.style = r71;
            r66.children = r69;
            r66 = Reflect.apply(r68, r6, [r67, r66]);
            r56.children = r66;
            r62 = Reflect.apply(r64, r6, [r63, r56]);
          case 7147:
            r56 = {children: null};
            r60[3] = r62;
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 7172:
            r58 = r50.jsxs;
            r57 = r50.Fragment;
            r56 = {children: null};
            r63 = r50.jsx;
            r62 = r49.default;
            r60 = {style: null, children: null};
            r66 = r52.hint;
            r64 = [];
            r64[0] = r66;
            r66 = {color: null};
            r67 = r42.textSecondary;
            r66.color = r67;
            r64[1] = r66;
            r60.style = r64;
            r64 = "devices.networkSetup.regionExplain";
            r64 = Reflect.apply(r33, r6, [r64]);
            r60.children = r64;
            r62 = Reflect.apply(r63, r6, [r62, r60]);
            r60 = [];
            r60[0] = r62;
            r64 = r50.jsxs;
            r63 = r45.View;
            r62 = {style: null, children: null};
            r66 = r52.choiceList;
            r62.style = r66;
            r69 = r40.region;
            r78 = Reflect.apply(r33, r6, [r65]);
            r65 = "devices.networkSetup.regionChengduNote";
            r77 = Reflect.apply(r33, r6, [r65]);
            r76 = make36649(r24);
            r68 = "cn-chengdu";
            r79 = r69 === r68;
            r80 = void 0;
            r66 = Reflect.apply(r70, r80, [r79, r78, r77, r76]);
            r65 = [];
            r65[0] = r66;
            r71 = r40.region;
            r66 = "devices.networkSetup.regionHongkongName";
            r78 = Reflect.apply(r33, r6, [r66]);
            r66 = "devices.networkSetup.regionHongkongNote";
            r77 = Reflect.apply(r33, r6, [r66]);
            r76 = make36650(r24);
            r69 = "cn-hongkong";
            r79 = r71 === r69;
            r80 = void 0;
            r66 = Reflect.apply(r70, r80, [r79, r78, r77, r76]);
            r65[1] = r66;
            r62.children = r65;
            r62 = Reflect.apply(r64, r6, [r63, r62]);
            r60[1] = r62;
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 7420:
            r58 = r50.jsxs;
            r57 = r50.Fragment;
            r62 = r50.jsx;
            r60 = r49.default;
            r56 = {style: null, children: null};
            r64 = r52.hint;
            r63 = [];
            r63[0] = r64;
            r64 = {color: null};
            r65 = r42.textSecondary;
            r64.color = r65;
            r63[1] = r64;
            r56.style = r63;
            r63 = "devices.networkSetup.permissionExplain";
            r63 = Reflect.apply(r33, r6, [r63]);
            r56.children = r63;
            r56 = Reflect.apply(r62, r6, [r60, r56]);
            r60 = [];
            r60[0] = r56;
            r63 = r50.jsx;
            r62 = r49.default;
            r56 = r52.permissionList;
            r64 = [];
            r64[0] = r56;
            r56 = r40.permissionChecked;
            if (r56) { block = 7549; continue; }
            r66 = r42.textMuted;
            block = 7555; continue;
          case 7549:
            r66 = r42.success;
          case 7555:
            r56 = {style: null, children: null};
            r65 = {color: null};
            r65.color = r66;
            r64[1] = r65;
            r56.style = r64;
            r64 = r40.permissionChecked;
            r65 = "";
            if (!r64) { block = 7598; continue; }
            r65 = "✓ ";
          case 7598:
            r64 = "devices.networkSetup.permissionItems";
            r64 = Reflect.apply(r33, r6, [r64]);
            r64 = r65 + r64;
            r56.children = r64;
            r56 = Reflect.apply(r63, r6, [r62, r56]);
            r60[1] = r56;
            r56 = r40.permissionChecked;
            if (r56) { block = 7788; continue; }
            r56 = "devices.networkSetup.permissionAction";
            r67 = Reflect.apply(r33, r6, [r56]);
            r63 = r50.jsx;
            r62 = r45.TouchableOpacity;
            r56 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r65 = r52.primary;
            r64 = [];
            r64[0] = r65;
            r65 = {backgroundColor: null};
            r66 = r42.primary;
            r65.backgroundColor = r66;
            r64[1] = r65;
            r56.style = r64;
            r64 = make36648(r24);
            r56.onPress = r64;
            r66 = r50.jsx;
            r65 = r49.default;
            r64 = {style: null, children: null};
            r69 = r52.primaryText;
            r68 = [];
            r68[0] = r69;
            r69 = {color: null};
            r71 = r42.white;
            r69.color = r71;
            r68[1] = r69;
            r64.style = r68;
            r64.children = r67;
            r64 = Reflect.apply(r66, r6, [r65, r64]);
            r56.children = r64;
            r62 = Reflect.apply(r63, r6, [r62, r56]);
            block = 7860; continue;
          case 7788:
            r64 = r50.jsx;
            r63 = r49.default;
            r56 = {style: null, children: null};
            r66 = r52.stepDetail;
            r65 = [];
            r65[0] = r66;
            r66 = {color: null};
            r67 = r42.textSecondary;
            r66.color = r67;
            r65[1] = r66;
            r56.style = r65;
            r65 = "devices.networkSetup.permissionDone";
            r65 = Reflect.apply(r33, r6, [r65]);
            r56.children = r65;
            r62 = Reflect.apply(r64, r6, [r63, r56]);
          case 7860:
            r56 = {children: null};
            r60[2] = r62;
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 7885:
            r56 = r40.authorized;
            if (r56) { block = 8235; continue; }
            r58 = r50.jsxs;
            r57 = r50.Fragment;
            r56 = {children: null};
            r63 = r50.jsx;
            r62 = r49.default;
            r60 = {style: null, children: null};
            r65 = r52.hint;
            r64 = [];
            r64[0] = r65;
            r65 = {color: null};
            r66 = r42.textSecondary;
            r65.color = r66;
            r64[1] = r65;
            r60.style = r64;
            r64 = "devices.networkSetup.authorizeExplain";
            r64 = Reflect.apply(r33, r6, [r64]);
            r60.children = r64;
            r62 = Reflect.apply(r63, r6, [r62, r60]);
            r60 = [];
            r60[0] = r62;
            r64 = r50.jsx;
            r63 = r49.default;
            r62 = {style: null, children: null};
            r66 = r52.hint;
            r65 = [];
            r65[0] = r66;
            r66 = {color: null};
            r67 = r42.textMuted;
            r66.color = r67;
            r65[1] = r66;
            r62.style = r65;
            r65 = "devices.networkSetup.authorizeNote";
            r65 = Reflect.apply(r33, r6, [r65]);
            r62.children = r65;
            r62 = Reflect.apply(r64, r6, [r63, r62]);
            r60[1] = r62;
            r62 = "devices.networkSetup.authorizeAction";
            r68 = Reflect.apply(r33, r6, [r62]);
            r64 = r50.jsx;
            r63 = r45.TouchableOpacity;
            r62 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r66 = r52.primary;
            r65 = [];
            r65[0] = r66;
            r66 = {backgroundColor: null};
            r67 = r42.primary;
            r66.backgroundColor = r67;
            r65[1] = r66;
            r62.style = r65;
            r65 = make36647(r24);
            r62.onPress = r65;
            r67 = r50.jsx;
            r66 = r49.default;
            r65 = {style: null, children: null};
            r71 = r52.primaryText;
            r69 = [];
            r69[0] = r71;
            r71 = {color: null};
            r72 = r42.white;
            r71.color = r72;
            r69[1] = r71;
            r65.style = r69;
            r65.children = r68;
            r65 = Reflect.apply(r67, r6, [r66, r65]);
            r62.children = r65;
            r62 = Reflect.apply(r64, r6, [r63, r62]);
            r60[2] = r62;
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 8235:
            r58 = r50.jsx;
            r57 = r49.default;
            r56 = {style: null, children: null};
            r62 = r52.stepDetail;
            r60 = [];
            r60[0] = r62;
            r62 = {color: null};
            r63 = r42.textSecondary;
            r62.color = r63;
            r60[1] = r62;
            r56.style = r60;
            r60 = "devices.networkSetup.flowAuthorizeDone";
            r60 = Reflect.apply(r33, r6, [r60]);
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 8312:
            r64 = r40.verified;
            r58 = r50.jsxs;
            r57 = r50.Fragment;
            r56 = {children: null};
            r63 = r50.jsx;
            r62 = r49.default;
            r60 = {style: null, children: null};
            if (r64) { block = 8587; continue; }
            r65 = r52.hint;
            r64 = [];
            r64[0] = r65;
            r65 = {color: null};
            r66 = r42.textSecondary;
            r65.color = r66;
            r64[1] = r65;
            r60.style = r64;
            r64 = "devices.networkSetup.realnameExplain";
            r64 = Reflect.apply(r33, r6, [r64]);
            r60.children = r64;
            r65 = Reflect.apply(r63, r6, [r62, r60]);
            r64 = [];
            r64[0] = r65;
            r65 = "devices.networkSetup.realnameAction";
            r72 = Reflect.apply(r33, r6, [r65]);
            r67 = r50.jsx;
            r66 = r45.TouchableOpacity;
            r65 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r69 = r52.primary;
            r68 = [];
            r68[0] = r69;
            r69 = {backgroundColor: null};
            r71 = r42.primary;
            r69.backgroundColor = r71;
            r68[1] = r69;
            r65.style = r68;
            r68 = make36645(r24);
            r65.onPress = r68;
            r71 = r50.jsx;
            r69 = r49.default;
            r68 = {style: null, children: null};
            r74 = r52.primaryText;
            r73 = [];
            r73[0] = r74;
            r74 = {color: null};
            r75 = r42.white;
            r74.color = r75;
            r73[1] = r74;
            r68.style = r73;
            r68.children = r72;
            r68 = Reflect.apply(r71, r6, [r69, r68]);
            r65.children = r68;
            r65 = Reflect.apply(r67, r6, [r66, r65]);
            r64[1] = r65;
            r56.children = r64;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 8587:
            r65 = r52.stepDetail;
            r64 = [];
            r64[0] = r65;
            r65 = {color: null};
            r66 = r42.textSecondary;
            r65.color = r66;
            r64[1] = r65;
            r60.style = r64;
            r64 = "devices.networkSetup.realnameDone";
            r64 = Reflect.apply(r33, r6, [r64]);
            r60.children = r64;
            r62 = Reflect.apply(r63, r6, [r62, r60]);
            r60 = [];
            r60[0] = r62;
            r64 = r50.jsx;
            r63 = r49.default;
            r62 = {style: null, children: null};
            r66 = r52.hint;
            r65 = [];
            r65[0] = r66;
            r66 = {color: null};
            r67 = r42.textMuted;
            r66.color = r67;
            r65[1] = r66;
            r62.style = r65;
            r65 = "devices.networkSetup.referralHint";
            r65 = Reflect.apply(r33, r6, [r65]);
            r62.children = r65;
            r62 = Reflect.apply(r64, r6, [r63, r62]);
            r60[1] = r62;
            r62 = "devices.networkSetup.referralAction";
            r68 = Reflect.apply(r33, r6, [r62]);
            r64 = r50.jsx;
            r63 = r45.TouchableOpacity;
            r62 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r66 = r52.primary;
            r65 = [];
            r65[0] = r66;
            r66 = {backgroundColor: null};
            r67 = r42.primary;
            r66.backgroundColor = r67;
            r65[1] = r66;
            r62.style = r65;
            r65 = make36646(r24);
            r62.onPress = r65;
            r67 = r50.jsx;
            r66 = r49.default;
            r65 = {style: null, children: null};
            r71 = r52.primaryText;
            r69 = [];
            r69[0] = r71;
            r71 = {color: null};
            r72 = r42.white;
            r71.color = r72;
            r69[1] = r71;
            r65.style = r69;
            r65.children = r68;
            r65 = Reflect.apply(r67, r6, [r66, r65]);
            r62.children = r65;
            r62 = Reflect.apply(r64, r6, [r63, r62]);
            r60[2] = r62;
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 8894:
            r56 = r40.loggedIn;
            if (r56) { block = 9590; continue; }
            r58 = r50.jsxs;
            r57 = r50.Fragment;
            r62 = r50.jsx;
            r60 = r49.default;
            r56 = {style: null, children: null};
            r64 = r52.hint;
            r63 = [];
            r63[0] = r64;
            r64 = {color: null};
            r65 = r42.textSecondary;
            r64.color = r65;
            r63[1] = r64;
            r56.style = r63;
            r63 = "devices.networkSetup.accountExplain";
            r63 = Reflect.apply(r33, r6, [r63]);
            r56.children = r63;
            r56 = Reflect.apply(r62, r6, [r60, r56]);
            r60 = [];
            r60[0] = r56;
            r65 = r50.jsxs;
            r62 = r45.View;
            r56 = {style: null, children: null};
            r63 = r52.choiceList;
            r56.style = r63;
            r67 = r40.accountMode;
            r63 = "devices.networkSetup.accountExisting";
            r78 = Reflect.apply(r33, r6, [r63]);
            r69 = "";
            r76 = make36641(r24);
            r64 = "existing";
            r79 = r67 === r64;
            r80 = void 0;
            r77 = r69;
            r63 = Reflect.apply(r70, r80, [r79, r78, r77, r76]);
            r66 = [];
            r66[0] = r63;
            r71 = r40.accountMode;
            r63 = "devices.networkSetup.accountNew";
            r78 = Reflect.apply(r33, r6, [r63]);
            r76 = make36642(r24);
            r63 = "new";
            r79 = r71 === r63;
            r80 = void 0;
            r67 = Reflect.apply(r70, r80, [r79, r78, r77, r76]);
            r66[1] = r67;
            r56.children = r66;
            r56 = Reflect.apply(r65, r6, [r62, r56]);
            r60[1] = r56;
            r62 = r40.accountMode;
            r56 = null;
            if (!(r62 === r64)) { block = 9288; continue; }
            r62 = "devices.networkSetup.loginAction";
            r69 = Reflect.apply(r33, r6, [r62]);
            r65 = r50.jsx;
            r64 = r45.TouchableOpacity;
            r62 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r67 = r52.primary;
            r66 = [];
            r66[0] = r67;
            r67 = {backgroundColor: null};
            r68 = r42.primary;
            r67.backgroundColor = r68;
            r66[1] = r67;
            r62.style = r66;
            r66 = make36643(r24);
            r62.onPress = r66;
            r68 = r50.jsx;
            r67 = r49.default;
            r66 = {style: null, children: null};
            r71 = r52.primaryText;
            r70 = [];
            r70[0] = r71;
            r71 = {color: null};
            r72 = r42.white;
            r71.color = r72;
            r70[1] = r71;
            r66.style = r70;
            r66.children = r69;
            r66 = Reflect.apply(r68, r6, [r67, r66]);
            r62.children = r66;
            r56 = Reflect.apply(r65, r6, [r64, r62]);
          case 9288:
            r60[2] = r56;
            r56 = r40.accountMode;
            r62 = null;
            if (!(r56 === r63)) { block = 9565; continue; }
            r64 = r50.jsxs;
            r63 = r50.Fragment;
            r56 = {children: null};
            r67 = r50.jsx;
            r66 = r49.default;
            r65 = {style: null, children: null};
            r69 = r52.hint;
            r68 = [];
            r68[0] = r69;
            r69 = {color: null};
            r70 = r42.textSecondary;
            r69.color = r70;
            r68[1] = r69;
            r65.style = r68;
            r68 = "devices.networkSetup.registerHint";
            r68 = Reflect.apply(r33, r6, [r68]);
            r65.children = r68;
            r66 = Reflect.apply(r67, r6, [r66, r65]);
            r65 = [];
            r65[0] = r66;
            r66 = "devices.networkSetup.registerAction";
            r72 = Reflect.apply(r33, r6, [r66]);
            r68 = r50.jsx;
            r67 = r45.TouchableOpacity;
            r66 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r70 = r52.primary;
            r69 = [];
            r69[0] = r70;
            r70 = {backgroundColor: null};
            r71 = r42.primary;
            r70.backgroundColor = r71;
            r69[1] = r70;
            r66.style = r69;
            r69 = make36644(r24);
            r66.onPress = r69;
            r71 = r50.jsx;
            r70 = r49.default;
            r69 = {style: null, children: null};
            r74 = r52.primaryText;
            r73 = [];
            r73[0] = r74;
            r74 = {color: null};
            r75 = r42.white;
            r74.color = r75;
            r73[1] = r74;
            r69.style = r73;
            r69.children = r72;
            r69 = Reflect.apply(r71, r6, [r70, r69]);
            r66.children = r69;
            r66 = Reflect.apply(r68, r6, [r67, r66]);
            r65[1] = r66;
            r56.children = r65;
            r62 = Reflect.apply(r64, r6, [r63, r56]);
          case 9565:
            r56 = {children: null};
            r60[3] = r62;
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 9590:
            r58 = r50.jsx;
            r57 = r49.default;
            r56 = {style: null, children: null};
            r62 = r52.stepDetail;
            r60 = [];
            r60[0] = r62;
            r62 = {color: null};
            r63 = r42.textSecondary;
            r62.color = r63;
            r60[1] = r62;
            r56.style = r60;
            r60 = "devices.networkSetup.flowLoginDone";
            r60 = Reflect.apply(r33, r6, [r60]);
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 9667:
            r56 = r38.length;
            if (r56 <= r0) { block = 9815; continue; }
            r58 = r50.jsxs;
            r57 = r45.View;
            r56 = {style: null, children: null};
            r60 = r52.choiceList;
            r56.style = r60;
            r63 = r50.jsx;
            r62 = r49.default;
            r60 = {style: null, children: null};
            r65 = r52.hint;
            r64 = [];
            r64[0] = r65;
            r65 = {color: null};
            r66 = r42.textMuted;
            r65.color = r66;
            r64[1] = r65;
            r60.style = r64;
            r64 = "devices.networkSetup.deviceChoiceHint";
            r64 = Reflect.apply(r33, r6, [r64]);
            r60.children = r64;
            r62 = Reflect.apply(r63, r6, [r62, r60]);
            r60 = [];
            r60[0] = r62;
            r62 = r38.map;
            r61 = make36640(r61);
            r61 = Reflect.apply(r62, r38, [r61]);
            r60[1] = r61;
            r56.children = r60;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
            block = 9898; continue;
          case 9815:
            r58 = r50.jsx;
            r57 = r49.default;
            r56 = {style: null, children: null};
            r61 = r52.stepDetail;
            r60 = [];
            r60[0] = r61;
            r61 = {color: null};
            r62 = r42.textSecondary;
            r61.color = r62;
            r60[1] = r61;
            r56.style = r60;
            r60 = {name: null};
            r60.name = r59;
            r59 = "devices.networkSetup.flowDeviceDone";
            r59 = Reflect.apply(r33, r6, [r59, r60]);
            r56.children = r59;
            r55 = Reflect.apply(r58, r6, [r57, r56]);
          case 9898:
            r54[3] = r55;
            r55 = r40.step;
            r0 = 7;
            r8 = r55 < r0;
            r55 = null;
            if (!r8) { block = 10083; continue; }
            r55 = null;
            if (!r34) { block = 10083; continue; }
            r55 = null;
            if (r39) { block = 10083; continue; }
            r57 = r50.jsx;
            r56 = r45.TouchableOpacity;
            r45 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r59 = r52.primary;
            r58 = [];
            r58[0] = r59;
            r59 = {backgroundColor: null};
            r60 = r42.primary;
            r59.backgroundColor = r60;
            r58[1] = r59;
            r45.style = r58;
            r45.onPress = r43;
            r60 = r50.jsx;
            r59 = r49.default;
            r58 = {style: null, children: null};
            r62 = r52.primaryText;
            r61 = [];
            r61[0] = r62;
            r62 = {color: null};
            r63 = r42.white;
            r62.color = r63;
            r61[1] = r62;
            r58.style = r61;
            r61 = "devices.networkSetup.flowNext";
            r61 = Reflect.apply(r33, r6, [r61]);
            r58.children = r61;
            r58 = Reflect.apply(r60, r6, [r59, r58]);
            r45.children = r58;
            r55 = Reflect.apply(r57, r6, [r56, r45]);
          case 10083:
            r45 = {children: null};
            r54[4] = r55;
            r48.children = r54;
            r51 = Reflect.apply(r53, r6, [r51, r48]);
            r48 = [];
            r48[0] = r51;
            r51 = r50.jsx;
            r50 = r49.default;
            r49 = {style: null, children: null};
            r53 = r52.footnote;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r54 = r42.textMuted;
            r53.color = r54;
            r52[1] = r53;
            r49.style = r52;
            r52 = "devices.networkSetup.introProvider";
            r52 = Reflect.apply(r33, r6, [r52]);
            r49.children = r52;
            r49 = Reflect.apply(r51, r6, [r50, r49]);
            r48[1] = r49;
            r45.children = r48;
            r31 = Reflect.apply(r47, r6, [r46, r45]);
          case 10197:
            block = 10203; continue;
          case 10199:
            r31 = Reflect.apply(r44, r6, []);
          case 10203:
            r0 = 12;
            r13[r0] = r43;
            r43 = r42.border;
            r0 = 13;
            r13[r0] = r43;
            r43 = r42.cardBg;
            r0 = 14;
            r13[r0] = r43;
            r43 = r42.error;
            r0 = 15;
            r13[r0] = r43;
            r43 = r42.primary;
            r0 = 16;
            r13[r0] = r43;
            r43 = r42.success;
            r0 = 17;
            r13[r0] = r43;
            r43 = r42.surface;
            r0 = 18;
            r13[r0] = r43;
            r43 = r42.text;
            r0 = 19;
            r13[r0] = r43;
            r43 = r42.textMuted;
            r0 = 20;
            r13[r0] = r43;
            r43 = r42.textSecondary;
            r0 = 21;
            r13[r0] = r43;
            r43 = r42.warn;
            r0 = 22;
            r13[r0] = r43;
            r42 = r42.white;
            r0 = 23;
            r13[r0] = r42;
            r0 = 24;
            r13[r0] = r41;
            r0 = 25;
            r13[r0] = r40;
            r0 = 26;
            r13[r0] = r39;
            r0 = 27;
            r13[r0] = r38;
            r0 = 28;
            r13[r0] = r37;
            r0 = 29;
            r13[r0] = r36;
            r0 = 30;
            r13[r0] = r28;
            r0 = 31;
            r13[r0] = r35;
            r0 = 32;
            r13[r0] = r34;
            r0 = 33;
            r13[r0] = r33;
            r0 = 34;
            r13[r0] = r32;
            r0 = 35;
            r13[r0] = r11;
            r0 = 36;
            r13[r0] = r19;
            r0 = 37;
            r13[r0] = r26;
            r0 = 38;
            r13[r0] = r27;
            r0 = 39;
            r13[r0] = r28;
            r0 = 40;
            r13[r0] = r29;
            r0 = 41;
            r13[r0] = r30;
            r0 = 42;
            r13[r0] = r9;
            r0 = 43;
            r13[r0] = r31;
            r18 = r31;
            r21 = false;
            r22 = r30;
            r23 = r29;
            r15 = r28;
            r16 = r27;
            r20 = r26;
            r17 = r19;
            r25 = r11;
          case 10511:
            r11 = r13[101];
            if (!(r11 === r25)) { block = 10557; continue; }
            r11 = r13[102];
            if (!(r11 === r23)) { block = 10557; continue; }
            r11 = r13[103];
            if (!(r11 === r22)) { block = 10557; continue; }
            r11 = r13[104];
            if (!(r11 === r21)) { block = 10557; continue; }
            r11 = r13[105];
            if (!(r11 === r18)) { block = 10557; continue; }
            r19 = r13[106];
            block = 10643; continue;
          case 10557:
            r11 = r12[8];
            r26 = r11.jsx;
            r11 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: null, children: null};
            r11.style = r23;
            r11.contentContainerStyle = r22;
            r11.showsVerticalScrollIndicator = r21;
            r11.children = r18;
            r11 = Reflect.apply(r26, r6, [r25, r11]);
            r0 = 101;
            r13[r0] = r25;
            r0 = 102;
            r13[r0] = r23;
            r0 = 103;
            r13[r0] = r22;
            r0 = 104;
            r13[r0] = r21;
            r0 = 105;
            r13[r0] = r18;
            r0 = 106;
            r13[r0] = r11;
            r19 = r11;
          case 10643:
            r11 = r13[107];
            if (!(r11 === r14)) { block = 10657; continue; }
            r18 = r13[108];
            block = 10747; continue;
          case 10657:
            r11 = null;
            if (r14 === r11) { block = 10730; continue; }
            r21 = r12[8];
            r23 = r21.jsx;
            r21 = r12[7];
            r22 = r21.default;
            r21 = {uri: null, uris: null, index: null, requestId: null, visible: true, onClose: null};
            r25 = r12[10];
            r26 = r25[r14];
            r21.uri = r26;
            r21.uris = r25;
            r21.index = r14;
            r21.requestId = r14;
            r24 = make23014(r24);
            r21.onClose = r24;
            r11 = Reflect.apply(r23, r6, [r22, r21]);
          case 10730:
            r0 = 107;
            r13[r0] = r14;
            r0 = 108;
            r13[r0] = r11;
            r18 = r11;
          case 10747:
            r11 = r13[109];
            if (!(r11 === r20)) { block = 10777; continue; }
            r11 = r13[110];
            if (!(r11 === r19)) { block = 10777; continue; }
            r11 = r13[111];
            if (!(r11 === r18)) { block = 10777; continue; }
            r14 = r13[112];
            block = 10854; continue;
          case 10777:
            r11 = r12[8];
            r22 = r11.jsxs;
            r21 = r11.Fragment;
            r11 = {children: null};
            r23 = [];
            r23[0] = r20;
            r23[1] = r19;
            r23[2] = r18;
            r11.children = r23;
            r11 = Reflect.apply(r22, r6, [r21, r11]);
            r0 = 109;
            r13[r0] = r20;
            r0 = 110;
            r13[r0] = r19;
            r0 = 111;
            r13[r0] = r18;
            r0 = 112;
            r13[r0] = r11;
            r14 = r11;
          case 10854:
            r11 = r13[113];
            if (!(r11 === r17)) { block = 10892; continue; }
            r11 = r13[114];
            if (!(r11 === r16)) { block = 10892; continue; }
            r11 = r13[115];
            if (!(r11 === r15)) { block = 10892; continue; }
            r11 = r13[116];
            if (!(r11 === r14)) { block = 10892; continue; }
            r11 = r13[117];
            block = 10967; continue;
          case 10892:
            r12 = r12[8];
            r18 = r12.jsx;
            r12 = {title: null, onBack: null, children: null};
            r12.title = r16;
            r12.onBack = r15;
            r12.children = r14;
            r12 = Reflect.apply(r18, r6, [r17, r12]);
            r0 = 113;
            r13[r0] = r17;
            r0 = 114;
            r13[r0] = r16;
            r0 = 115;
            r13[r0] = r15;
            r0 = 116;
            r13[r0] = r14;
            r0 = 117;
            r13[r0] = r12;
            r11 = r12;
          case 10967:
            return r11;
        }
      }
    }, env);
  }

  // F11208 · _temp
  function make11208(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F23004 · t1
  function make23004(env) {
    return H.capture(function t1(arg1) {
      const scope = H.scope(null);
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      scope[0] = get_width;
      const value = env[0];
      const value2 = make31915(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F23005 · t1
  function make23005(env) {
    return H.capture(function t1(arg1) {
      const value = env[6];
      value(arg1);
      return void 0;
    }, env);
  }

  // F23006 · t2
  function make23006(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r4 = r6[8];
      r2 = false;
      r3 = void 0;
      r4 = Reflect.apply(r4, r3, [r2]);
      r4 = r6[0];
      r5 = r4.length;
      r1 = 1;
      r8 = void 0;
      if (!(!(r5 === r1))) {
        r5 = r4[0];
        r8 = r5.id;
      }
      r4 = r4.length;
      r2 = r4 <= r1;
      r0 = 0;
      if (r2) {
        r0 = r1;
      }
      r5 = r6[12];
      r4 = {stage: "flow", step: null, maxStep: null};
      r4.step = r0;
      r7 = globalThis;
      r9 = H.globalValue("Math");
      r7 = r9.max;
      r6 = r6[5];
      r6 = r6.maxStep;
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = -1;
      }
      r6 = Reflect.apply(r7, r9, [r6, r0]);
      r4.maxStep = r6;
      if (!(r8)) {
        r6 = {};
      } else {
        r7 = {targetDeviceId: null};
        r7.targetDeviceId = r8;
        r6 = r7;
      }
      r11 = r4;
      r10 = r6;
      r6 = H.spread(r11, r10);
      r4 = Reflect.apply(r5, r3, [r4]);
      return r3;
    }, env);
  }

  // F23007 · t3
  function make23007(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r11 = r4[5];
      r6 = r11.stage;
      r5 = "flow";
      if (!(!(r6 === r5))) {
        r5 = r11.step;
        r1 = 7;
        if (!(r5 >= r1)) {
          r5 = r4[14];
          if (r5) {
            r5 = r11.step;
            r0 = 1;
            r5 = r5 + r0;
            r7 = r4[12];
            r6 = {};
            r13 = r6;
            r12 = r11;
            r8 = H.spread(r13, r12);
            H.own(r6, "step", r5);
            r8 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r8 = r11.maxStep;
            r2 = null;
            if (!(!(r8 == r2))) {
              r8 = r11.step;
            }
            r8 = Reflect.apply(r9, r10, [r8, r5]);
            H.own(r6, "maxStep", r8);
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            if (!(!(r5 === r1))) {
              r4 = r4[10];
              r3 = true;
              r4 = Reflect.apply(r4, r2, [r3]);
            }
            return r2;
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F23008 · t4
  function make23008(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[9];
      r1 = void 0;
      if (!(r2)) {
        return r1;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r0 = 2600;
      r3 = make31916(r3);
      r3 = Reflect.apply(r4, r1, [r3, r0]);
      r2[0] = r3;
      r2 = make31917(r2);
      return r2;
    }, env);
  }

  // F23009
  function make23009(env) {
    return H.capture(function fn23009(arg1) {
      const get_id = arg1.id;
      const value = env[15];
      return get_id === value;
    }, env);
  }

  // F23010 · _t3
  function make23010(env) {
    return H.capture(function _t3(arg1) {
      const value = env[2];
      return value(arg1);
    }, env);
  }

  // F23011 · _t5
  function make23011(env) {
    return H.capture(function _t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = arg1;
            r0 = 0;
            if (r4 === r0) { block = 120; continue; }
            r0 = 1;
            r1 = r4 - r0;
            r7 = r6[5];
            r5 = r7.stage;
            r4 = "done";
            if (r5 === r4) { block = 59; continue; }
            r4 = r7.maxStep;
            r2 = null;
            if (r4 == r2) { block = 116; continue; }
            r4 = r7.maxStep;
            if (r1 > r4) { block = 116; continue; }
          case 59:
            r5 = r6[12];
            r4 = {};
            r9 = r4;
            r8 = r7;
            r7 = H.spread(r9, r8);
            r7 = "flow";
            H.own(r4, "stage", r7);
            H.own(r4, "step", r1);
            r2 = void 0;
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r6[10];
            r0 = 7;
            r3 = r1 === r0;
            r4 = Reflect.apply(r4, r2, [r3]);
            return r2;
          case 116:
            r2 = void 0;
            return r2;
          case 120:
            r4 = r6[10];
            r3 = false;
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r3]);
            r5 = r6[12];
            r4 = {};
            r8 = r6[5];
            r9 = r4;
            r6 = H.spread(r9, r8);
            r6 = "intro";
            H.own(r4, "stage", r6);
            r4 = Reflect.apply(r5, r2, [r4]);
            return r2;
        }
      }
    }, env);
  }

  // F23012 · t31
  function make23012(env) {
    return H.capture(function t31() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      r10 = env;
      r19 = env.p;
      r9 = r19[8];
      r3 = r9.jsxs;
      r2 = r9.Fragment;
      r7 = r9.jsx;
      r5 = r19[4];
      r6 = r5.TouchableOpacity;
      r4 = {style: null, onPress: null, accessibilityRole: "button", children: null};
      r13 = r19[14];
      r8 = r13.moreTab;
      r1 = [];
      r1[0] = r8;
      r8 = {backgroundColor: null, borderColor: null};
      r15 = r10[1];
      r11 = r15.surface;
      r8.backgroundColor = r11;
      r11 = r15.border;
      r8.borderColor = r11;
      r1[1] = r8;
      r4.style = r1;
      r1 = make31920(r10);
      r4.onPress = r1;
      r16 = r9.jsx;
      r8 = r19[6];
      r14 = r8.default;
      r11 = {style: null, children: null};
      r12 = r13.moreToggle;
      r1 = [];
      r1[0] = r12;
      r12 = {color: null};
      r17 = r15.error;
      r12.color = r17;
      r1[1] = r12;
      r11.style = r1;
      r1 = r10[7];
      r20 = r10[2];
      r0 = void 0;
      if (!(r1)) {
        r12 = "devices.networkSetup.introMore";
        r17 = Reflect.apply(r20, r0, [r12]);
        r12 = r20;
      } else {
        r18 = "devices.networkSetup.introMoreClose";
        r17 = Reflect.apply(r20, r0, [r18]);
        r12 = r20;
      }
      r11.children = r17;
      r11 = Reflect.apply(r16, r0, [r14, r11]);
      r4.children = r11;
      r6 = Reflect.apply(r7, r0, [r6, r4]);
      r4 = [];
      r4[0] = r6;
      r6 = null;
      if (r1) {
        r11 = r9.jsxs;
        r7 = r9.Fragment;
        r1 = {children: null};
        r17 = r9.jsx;
        r16 = r5.View;
        r14 = {style: null, children: null};
        r20 = r13.card;
        r18 = [];
        r18[0] = r20;
        r20 = r13.imageCard;
        r18[1] = r20;
        r20 = {backgroundColor: null, borderColor: null};
        r21 = r15.cardBg;
        r20.backgroundColor = r21;
        r21 = r15.border;
        r20.borderColor = r21;
        r18[2] = r20;
        r14.style = r18;
        r20 = r9.jsx;
        r23 = r19[12];
        r18 = {source: null, ratio: 2, onPress: null, label: null};
        r26 = r19[0];
        r25 = r19[1];
        r21 = r25[9];
        r21 = Reflect.apply(r26, r0, [r21]);
        r18.source = r21;
        r21 = make31921(r10);
        r18.onPress = r21;
        r24 = "devices.networkSetup.viewImage";
        r21 = Reflect.apply(r12, r0, [r24]);
        r18.label = r21;
        r18 = Reflect.apply(r20, r0, [r23, r18]);
        r14.children = r18;
        r16 = Reflect.apply(r17, r0, [r16, r14]);
        r14 = [];
        r14[0] = r16;
        r18 = r9.jsxs;
        r17 = r5.View;
        r16 = {style: null, children: null};
        r21 = r13.card;
        r20 = [];
        r20[0] = r21;
        r21 = {backgroundColor: null, borderColor: null};
        r22 = r15.cardBg;
        r21.backgroundColor = r22;
        r22 = r15.border;
        r21.borderColor = r22;
        r20[1] = r21;
        r16.style = r20;
        r22 = r9.jsx;
        r21 = r8.default;
        r20 = {style: null, children: null};
        r28 = r13.aboutTitle;
        r27 = [];
        r27[0] = r28;
        r28 = {color: null};
        r29 = r15.text;
        r28.color = r29;
        r27[1] = r28;
        r20.style = r27;
        r27 = "devices.networkSetup.aboutServer";
        r27 = Reflect.apply(r12, r0, [r27]);
        r20.children = r27;
        r21 = Reflect.apply(r22, r0, [r21, r20]);
        r20 = [];
        r20[0] = r21;
        r22 = r9.jsx;
        r21 = {source: null, ratio: 5.683794466403162, onPress: null, label: null};
        r27 = r25[10];
        r27 = Reflect.apply(r26, r0, [r27]);
        r21.source = r27;
        r27 = make31922(r10);
        r21.onPress = r27;
        r27 = Reflect.apply(r12, r0, [r24]);
        r21.label = r27;
        r21 = Reflect.apply(r22, r0, [r23, r21]);
        r20[1] = r21;
        r16.children = r20;
        r16 = Reflect.apply(r18, r0, [r17, r16]);
        r14[1] = r16;
        r18 = r9.jsxs;
        r17 = r5.View;
        r16 = {style: null, children: null};
        r21 = r13.card;
        r20 = [];
        r20[0] = r21;
        r21 = {backgroundColor: null, borderColor: null};
        r22 = r15.cardBg;
        r21.backgroundColor = r22;
        r22 = r15.border;
        r21.borderColor = r22;
        r20[1] = r21;
        r16.style = r20;
        r22 = r9.jsx;
        r21 = r8.default;
        r20 = {style: null, children: null};
        r28 = r13.aboutTitle;
        r27 = [];
        r27[0] = r28;
        r28 = {color: null};
        r29 = r15.text;
        r28.color = r29;
        r27[1] = r28;
        r20.style = r27;
        r27 = "devices.networkSetup.aboutBilling";
        r27 = Reflect.apply(r12, r0, [r27]);
        r20.children = r27;
        r21 = Reflect.apply(r22, r0, [r21, r20]);
        r20 = [];
        r20[0] = r21;
        r22 = r9.jsx;
        r21 = {source: null, ratio: 2.8926553672316384, onPress: null, label: null};
        r27 = r25[11];
        r27 = Reflect.apply(r26, r0, [r27]);
        r21.source = r27;
        r27 = make31923(r10);
        r21.onPress = r27;
        r27 = Reflect.apply(r12, r0, [r24]);
        r21.label = r27;
        r21 = Reflect.apply(r22, r0, [r23, r21]);
        r20[1] = r21;
        r16.children = r20;
        r16 = Reflect.apply(r18, r0, [r17, r16]);
        r14[2] = r16;
        r18 = r9.jsxs;
        r17 = r5.View;
        r16 = {style: null, children: null};
        r21 = r13.card;
        r20 = [];
        r20[0] = r21;
        r21 = {backgroundColor: null, borderColor: null};
        r22 = r15.cardBg;
        r21.backgroundColor = r22;
        r22 = r15.border;
        r21.borderColor = r22;
        r20[1] = r21;
        r16.style = r20;
        r22 = r9.jsx;
        r21 = r8.default;
        r20 = {style: null, children: null};
        r28 = r13.aboutTitle;
        r27 = [];
        r27[0] = r28;
        r28 = {color: null};
        r29 = r15.text;
        r28.color = r29;
        r27[1] = r28;
        r20.style = r27;
        r27 = "devices.networkSetup.aboutTraffic";
        r27 = Reflect.apply(r12, r0, [r27]);
        r20.children = r27;
        r21 = Reflect.apply(r22, r0, [r21, r20]);
        r20 = [];
        r20[0] = r21;
        r22 = r9.jsx;
        r21 = {source: null, ratio: 3, onPress: null, label: null};
        r25 = r25[12];
        r25 = Reflect.apply(r26, r0, [r25]);
        r21.source = r25;
        r25 = make31924(r10);
        r21.onPress = r25;
        r24 = Reflect.apply(r12, r0, [r24]);
        r21.label = r24;
        r21 = Reflect.apply(r22, r0, [r23, r21]);
        r20[1] = r21;
        r23 = r9.jsx;
        r22 = r8.default;
        r21 = {style: null, children: null};
        r25 = r13.hint;
        r24 = [];
        r24[0] = r25;
        r25 = {color: null};
        r26 = r15.textMuted;
        r25.color = r26;
        r24[1] = r25;
        r21.style = r24;
        r24 = "devices.networkSetup.aboutTrafficNote";
        r24 = Reflect.apply(r12, r0, [r24]);
        r21.children = r24;
        r21 = Reflect.apply(r23, r0, [r22, r21]);
        r20[2] = r21;
        r16.children = r20;
        r16 = Reflect.apply(r18, r0, [r17, r16]);
        r14[3] = r16;
        r1.children = r14;
        r6 = Reflect.apply(r11, r0, [r7, r1]);
      }
      r1 = {children: null};
      r4[1] = r6;
      r11 = r9.jsxs;
      r7 = r5.View;
      r6 = {style: null, children: null};
      r16 = r13.card;
      r14 = [];
      r14[0] = r16;
      r16 = {backgroundColor: null, borderColor: null};
      r17 = r15.cardBg;
      r16.backgroundColor = r17;
      r17 = r15.border;
      r16.borderColor = r17;
      r14[1] = r16;
      r6.style = r14;
      r17 = r9.jsx;
      r16 = r8.default;
      r14 = {style: null, children: null};
      r20 = r13.aboutTitle;
      r18 = [];
      r18[0] = r20;
      r20 = {color: null};
      r21 = r15.text;
      r20.color = r21;
      r18[1] = r20;
      r14.style = r18;
      r18 = "devices.networkSetup.introFlow";
      r18 = Reflect.apply(r12, r0, [r18]);
      r14.children = r18;
      r16 = Reflect.apply(r17, r0, [r16, r14]);
      r14 = [];
      r14[0] = r16;
      r18 = r9.jsx;
      r17 = r19[12];
      r16 = {source: null, ratio: 2.3443223443223444, onPress: null, label: null};
      r20 = r19[0];
      r19 = r19[1];
      r19 = r19[13];
      r19 = Reflect.apply(r20, r0, [r19]);
      r16.source = r19;
      r19 = make31925(r10);
      r16.onPress = r19;
      r19 = "devices.networkSetup.viewImage";
      r19 = Reflect.apply(r12, r0, [r19]);
      r16.label = r19;
      r16 = Reflect.apply(r18, r0, [r17, r16]);
      r14[1] = r16;
      r18 = r9.jsx;
      r17 = r8.default;
      r16 = {style: null, children: null};
      r20 = r13.hint;
      r19 = [];
      r19[0] = r20;
      r20 = {color: null};
      r21 = r15.textMuted;
      r20.color = r21;
      r19[1] = r20;
      r16.style = r19;
      r19 = "devices.networkSetup.introFlowHint";
      r19 = Reflect.apply(r12, r0, [r19]);
      r16.children = r19;
      r16 = Reflect.apply(r18, r0, [r17, r16]);
      r14[2] = r16;
      r6.children = r14;
      r6 = Reflect.apply(r11, r0, [r7, r6]);
      r4[2] = r6;
      r7 = r9.jsx;
      r6 = r5.TouchableOpacity;
      r5 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r14 = r13.primary;
      r11 = [];
      r11[0] = r14;
      r14 = {backgroundColor: null};
      r16 = r15.primary;
      r14.backgroundColor = r16;
      r11[1] = r14;
      r5.style = r11;
      r10 = r10[13];
      r5.onPress = r10;
      r11 = "devices.networkSetup.startNow";
      r10 = Reflect.apply(r12, r0, [r11]);
      r5.accessibilityLabel = r10;
      r10 = r9.jsx;
      r9 = r8.default;
      r8 = {style: null, children: null};
      r14 = r13.primaryText;
      r13 = [];
      r13[0] = r14;
      r14 = {color: null};
      r15 = r15.white;
      r14.color = r15;
      r13[1] = r14;
      r8.style = r13;
      r11 = Reflect.apply(r12, r0, [r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r4[3] = r5;
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F23013
  function make23013(env) {
    return H.capture(function fn23013(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r13 = env;
      r17 = H.scope(env);
      r14 = arg2;
      r17[0] = r14;
      r0 = 0;
      r2 = r14 === r0;
      if (!(r2)) {
        r4 = r13[5];
        r5 = r4.stage;
        r4 = "done";
        r2 = r5 === r4;
      }
      if (!(r2)) {
        r4 = r13[5];
        r5 = r4.maxStep;
        r1 = null;
        r1 = r5 != r1;
        if (r1) {
          r0 = 1;
          r0 = r14 - r0;
          r4 = r4.maxStep;
          r1 = r0 <= r4;
        }
        r2 = r1;
      }
      r1 = r2;
      if (r1) {
        r4 = r13[16];
        r1 = r14 <= r4;
      }
      r16 = env.p;
      r11 = r16[8];
      r7 = r11.jsxs;
      r4 = r16[3];
      r4 = r4.default;
      r6 = r4.Fragment;
      r15 = r11.jsx;
      r10 = r16[4];
      r9 = r10.TouchableOpacity;
      r12 = r16[14];
      r4 = r12.navDot;
      r18 = [];
      r18[0] = r4;
      r19 = r13[1];
      if (!(r1)) {
        r5 = r19.surface;
        r4 = r19;
      } else {
        r5 = r19.primary;
        r4 = r19;
      }
      r19 = {backgroundColor: null, borderColor: null};
      r19.backgroundColor = r5;
      if (!(r1)) {
        r20 = r4.border;
      } else {
        r20 = r4.primary;
      }
      r5 = arg1;
      r8 = {style: null, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r19.borderColor = r20;
      r18[1] = r19;
      r8.style = r18;
      r17 = make31930(r17);
      r8.onPress = r17;
      r2 = !r2;
      r8.disabled = r2;
      r0 = 1;
      r20 = r14 + r0;
      r17 = globalThis;
      r17 = H.globalValue("HermesInternal");
      r19 = r17.concat;
      r18 = ". ";
      r17 = "";
      r17 = Reflect.apply(r19, r17, [r20, r18, r5]);
      r8.accessibilityLabel = r17;
      r18 = r11.jsx;
      r16 = r16[6];
      r17 = r16.default;
      r16 = r12.navNum;
      r19 = [];
      r19[0] = r16;
      if (!(r1)) {
        r21 = r4.textMuted;
      } else {
        r21 = r4.white;
      }
      r16 = {style: null, children: null};
      r20 = {color: null};
      r20.color = r21;
      r19[1] = r20;
      r16.style = r19;
      r19 = r14 + r0;
      r16.children = r19;
      r1 = void 0;
      r16 = Reflect.apply(r18, r1, [r17, r16]);
      r8.children = r16;
      r9 = Reflect.apply(r15, r1, [r9, r8]);
      r8 = [];
      r8[0] = r9;
      r9 = r13[17];
      r9 = r9.length;
      r0 = r9 - r0;
      r2 = r14 < r0;
      r9 = null;
      if (r2) {
        r11 = r11.jsx;
        r10 = r10.View;
        r15 = r12.navLine;
        r12 = [];
        r12[0] = r15;
        r13 = r13[16];
        if (!(r14 < r13)) {
          r14 = r4.border;
        } else {
          r14 = r4.primary;
        }
        r4 = {style: null};
        r13 = {backgroundColor: null};
        r13.backgroundColor = r14;
        r12[1] = r13;
        r4.style = r12;
        r9 = Reflect.apply(r11, r1, [r10, r4]);
      }
      r4 = {children: null};
      r8[1] = r9;
      r4.children = r8;
      r4 = Reflect.apply(r7, r1, [r6, r4, r5]);
      return r4;
    }, env);
  }

  // F23014 · onClose
  function make23014(env) {
    return H.capture(function onClose() {
      const value = env[11];
      return value(null);
    }, env);
  }

  // F31915
  function make31915(env) {
    return H.capture(function fn31915(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r2 = env;
      r2 = r2[0];
      r3 = r1 - r2;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 > r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F31916
  function make31916(env) {
    return H.capture(function fn31916() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[10];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r5 = r2[5];
      r3 = r5.targetDeviceId;
      if (!(r3)) {
        r4 = {};
      } else {
        r3 = {targetDeviceId: null};
        r5 = r5.targetDeviceId;
        r3.targetDeviceId = r5;
        r4 = r3;
      }
      r3 = {stage: "done", step: 7, maxStep: 7};
      r7 = r3;
      r6 = r4;
      r4 = H.spread(r7, r6);
      r2 = r2[6];
      r2 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F31917
  function make31917(env) {
    return H.capture(function fn31917() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F31918
  function make31918(env) {
    return H.capture(function fn31918() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make36639(scope));
    }, env);
  }

  // F31919 · _t4
  function make31919(env) {
    return H.capture(function _t4() {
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

  // F31920 · onPress
  function make31920(env) {
    return H.capture(function onPress() {
      const value = env[8];
      const get_p = env.p;
      const value2 = get_p[13];
      return value(value2);
    }, env);
  }

  // F31921 · onPress
  function make31921(env) {
    return H.capture(function onPress() {
      const value = env[11];
      return value(0);
    }, env);
  }

  // F31922 · onPress
  function make31922(env) {
    return H.capture(function onPress() {
      const value = env[11];
      return value(1);
    }, env);
  }

  // F31923 · onPress
  function make31923(env) {
    return H.capture(function onPress() {
      const value = env[11];
      return value(2);
    }, env);
  }

  // F31924 · onPress
  function make31924(env) {
    return H.capture(function onPress() {
      const value = env[11];
      return value(3);
    }, env);
  }

  // F31925 · onPress
  function make31925(env) {
    return H.capture(function onPress() {
      const value = env[11];
      return value(4);
    }, env);
  }

  // F31926 · option
  function make31926(env) {
    return H.capture(function option(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r8 = arg1;
      r5 = env.p;
      r7 = r5[8];
      r3 = r7.jsxs;
      r4 = r5[4];
      r2 = r4.TouchableOpacity;
      r9 = r5[14];
      r1 = r9.choice;
      r10 = [];
      r10[0] = r1;
      r1 = env;
      r12 = r1[1];
      if (!(r8)) {
        r1 = r12.border;
        r11 = r12;
      } else {
        r1 = r12.primary;
        r11 = r12;
      }
      r12 = {borderColor: null, backgroundColor: null};
      r12.borderColor = r1;
      r13 = "transparent";
      if (r8) {
        r13 = r11.surface;
      }
      r15 = arg2;
      r18 = arg3;
      r6 = arg4;
      r1 = {style: null, onPress: null, accessibilityRole: "button", children: null};
      r12.backgroundColor = r13;
      r10[1] = r12;
      r1.style = r10;
      r1.onPress = r6;
      r12 = r7.jsxs;
      r10 = r4.View;
      r4 = {style: null, children: null};
      r6 = r9.choiceBody;
      r4.style = r6;
      r14 = r7.jsx;
      r6 = r5[6];
      r13 = r6.default;
      r5 = {style: null, numberOfLines: 1, children: null};
      r17 = r9.choiceText;
      r16 = [];
      r16[0] = r17;
      r17 = {color: null};
      r19 = r11.text;
      r17.color = r19;
      r16[1] = r17;
      r5.style = r16;
      r5.children = r15;
      r0 = void 0;
      r5 = Reflect.apply(r14, r0, [r13, r5]);
      r13 = [];
      r13[0] = r5;
      r14 = null;
      if (r18) {
        r17 = r7.jsx;
        r16 = r6.default;
        r15 = {style: null, numberOfLines: 2, children: null};
        r20 = r9.choiceNote;
        r19 = [];
        r19[0] = r20;
        r20 = {color: null};
        r21 = r11.textSecondary;
        r20.color = r21;
        r19[1] = r20;
        r15.style = r19;
        r15.children = r18;
        r14 = Reflect.apply(r17, r0, [r16, r15]);
      }
      r13[1] = r14;
      r4.children = r13;
      r10 = Reflect.apply(r12, r0, [r10, r4]);
      r4 = [];
      r4[0] = r10;
      r5 = null;
      if (r8) {
        r8 = r7.jsx;
        r7 = r6.default;
        r6 = {style: null, children: "✓"};
        r10 = r9.choiceMark;
        r9 = [];
        r9[0] = r10;
        r10 = {color: null};
        r11 = r11.primary;
        r10.color = r11;
        r9[1] = r10;
        r6.style = r9;
        r5 = Reflect.apply(r8, r0, [r7, r6]);
      }
      r4[1] = r5;
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F31927
  function make31927(env) {
    return H.capture(function fn31927(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[14];
      const get_row = value4.row;
      value3.style = get_row;
      const get_jsx = value.jsx;
      const value5 = get_p[6];
      const get_default = value5.default;
      const value6 = {style: null, children: null};
      const get_rowLabel = value4.rowLabel;
      const value7 = [];
      value7[0] = get_rowLabel;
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
      const value12 = {style: null, numberOfLines: 1, children: null};
      const get_rowValue = value4.rowValue;
      const value13 = [];
      value13[0] = get_rowValue;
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
      const get_key = arg1.key;
      return get_jsxs(get_View, value3, get_key);
    }, env);
  }

  // F31928 · onPress
  function make31928(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const value2 = {title: null, message: null};
      const value3 = env[2];
      const value4 = value3("devices.networkSetup.manageServer");
      value2.title = value4;
      const value5 = value3("devices.networkSetup.manageServerNote");
      value2.message = value5;
      value(value2);
      return void 0;
    }, env);
  }

  // F31929 · onPress
  function make31929(env) {
    return H.capture(function onPress() {
      const value = env[18];
      value();
      return void 0;
    }, env);
  }

  // F31930 · onPress
  function make31930(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F36639 · ?anon_0_
  function make36639(env) {
    return H.capture(function fn36639() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 406; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 369; continue; }
              handler = 358;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 200; continue; }
              r5 = 1;
              if (r3 === r5) { block = 191; continue; }
              if (r3 === r4) { block = 172; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              if (r5) { block = 107; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 107:
              handler = 358;
              r5 = r1[1];
              r7 = r5.p;
              r8 = r7[6];
              r5 = r5.p.p;
              r9 = r5[0];
              r5 = r5[1];
              r5 = r5[18];
              r7 = void 0;
              r5 = Reflect.apply(r9, r7, [r5]);
              r5 = r5.DEFAULT_DEMO_STATE;
              r5 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 172:
              handler = 358;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 191:
              handler = 358;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 200:
              handler = 358;
              r5 = 1;
              if (r3 === r5) { block = 349; continue; }
              if (r3 === r4) { block = 330; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r10 = r7.p;
              r8 = r10[3];
              r7 = {title: null, message: null, confirmText: null, destructive: true};
              r11 = r10[2];
              r10 = "devices.networkSetup.resetTitle";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.title = r10;
              r10 = "devices.networkSetup.resetBody";
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.message = r10;
              r10 = "devices.networkSetup.resetConfirm";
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
            case 330:
              handler = 358;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 349:
              handler = 358;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 358:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 369:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 392; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 392:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 404:
              handler = -1;
              throw r0;
            case 406:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36640
  function make36640(env) {
    return H.capture(function fn36640(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env.p.p;
      const value2 = value[8];
      const get_jsx = value2.jsx;
      const value3 = value[3];
      const get_default = value3.default;
      const get_Fragment = get_default.Fragment;
      const value4 = {children: null};
      const value5 = env[0];
      const value6 = get_p[5];
      const get_targetDeviceId = value6.targetDeviceId;
      const get_id = arg1.id;
      const get_name = arg1.name;
      const value7 = make38297(scope);
      const value8 = get_targetDeviceId === get_id;
      const value9 = value5(value8, get_name, "", value7);
      value4.children = value9;
      const get_id2 = arg1.id;
      return get_jsx(get_Fragment, value4, get_id2);
    }, env);
  }

  // F36641
  function make36641(env) {
    return H.capture(function fn36641() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "accountMode", "existing");
      return value(value2);
    }, env);
  }

  // F36642
  function make36642(env) {
    return H.capture(function fn36642() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "accountMode", "new");
      return value(value2);
    }, env);
  }

  // F36643
  function make36643(env) {
    return H.capture(function fn36643() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "loggedIn", true);
      return value(value2);
    }, env);
  }

  // F36644
  function make36644(env) {
    return H.capture(function fn36644() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "loggedIn", true);
      H.own(value2, "verified", true);
      return value(value2);
    }, env);
  }

  // F36645
  function make36645(env) {
    return H.capture(function fn36645() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "verified", true);
      return value(value2);
    }, env);
  }

  // F36646
  function make36646(env) {
    return H.capture(function fn36646() {
      const get_p = env.p;
      const value = get_p[4];
      const get_Linking = value.Linking;
      const get_openURL = get_Linking.openURL;
      const value2 = get_p[9];
      Reflect.apply(get_openURL, get_Linking, [value2]);
      const value3 = env[12];
      const value4 = {};
      const value5 = env[5];
      H.spread(value4, value5);
      H.own(value4, "referred", true);
      value3(value4);
      return void 0;
    }, env);
  }

  // F36647
  function make36647(env) {
    return H.capture(function fn36647() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "authorized", true);
      return value(value2);
    }, env);
  }

  // F36648
  function make36648(env) {
    return H.capture(function fn36648() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "permissionChecked", true);
      return value(value2);
    }, env);
  }

  // F36649
  function make36649(env) {
    return H.capture(function fn36649() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "region", "cn-chengdu");
      return value(value2);
    }, env);
  }

  // F36650
  function make36650(env) {
    return H.capture(function fn36650() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "region", "cn-hongkong");
      return value(value2);
    }, env);
  }

  // F36651
  function make36651(env) {
    return H.capture(function fn36651() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "billing", "usage");
      H.own(value2, "paid", false);
      return value(value2);
    }, env);
  }

  // F36652
  function make36652(env) {
    return H.capture(function fn36652() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "billing", "yearly");
      H.own(value2, "paid", false);
      return value(value2);
    }, env);
  }

  // F36653
  function make36653(env) {
    return H.capture(function fn36653() {
      const value = env[12];
      const value2 = {};
      const value3 = env[5];
      H.spread(value2, value3);
      H.own(value2, "paid", true);
      return value(value2);
    }, env);
  }

  // F38297
  function make38297(env) {
    return H.capture(function fn38297() {
      const get_p = env.p;
      const value = get_p[12];
      const value2 = {};
      const value3 = get_p[5];
      H.spread(value2, value3);
      const value4 = env[0];
      const get_id = value4.id;
      H.own(value2, "targetDeviceId", get_id);
      return value(value2);
    }, env);
  }

  return make1545(void 0);
};
