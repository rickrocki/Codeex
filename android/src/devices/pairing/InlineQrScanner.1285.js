// Metro 1285 · InlineQrScanner
module.exports = function(H) {
  // F1286
  function make1286(env) {
    return H.capture(function module1285(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make9817(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make9818(scope);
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
      const value9 = dependencies[2];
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
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {fill: null, placeholder: null, text: null, permissionActions: null, settingsButton: null, settingsText: null, error: null, footer: null, pill: null, closeText: null};
      const value17 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0};
      value16.fill = value17;
      const value18 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: "#090a0d"};
      value16.placeholder = value18;
      const value19 = {color: "#ffffff", fontSize: 14, lineHeight: 20, textAlign: "center"};
      value16.text = value19;
      const value20 = {flexDirection: "row", gap: 10, marginTop: 16};
      value16.permissionActions = value20;
      const value21 = {paddingHorizontal: 14, paddingVertical: 9, borderRadius: 9, backgroundColor: "#4d6bfe"};
      value16.settingsButton = value21;
      const value22 = {color: "#ffffff", fontSize: 14, fontWeight: "600"};
      value16.settingsText = value22;
      const value23 = {position: "absolute", left: 12, right: 12, bottom: 56, fontSize: 13, lineHeight: 19, textAlign: "center"};
      value16.error = value23;
      const value24 = {position: "absolute", left: 10, right: 10, bottom: 10, flexDirection: "row", justifyContent: "flex-end", gap: 8};
      value16.footer = value24;
      const value25 = {paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, backgroundColor: "rgba(0,0,0,0.55)"};
      value16.pill = value25;
      const value26 = {color: "#ffffff", fontSize: 13, fontWeight: "600"};
      value16.closeText = value26;
      const value27 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value27;
      return void 0;
    }, env);
  }

  // F9817 · permissionState
  function make9817(env) {
    return H.capture(function permissionState(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "authorized";
      if (!(r1 === r0)) {
        r0 = "restricted";
        if (!(r1 === r0)) {
          r0 = "denied";
          return r0;
        }
        r0 = "blocked";
        return r0;
      }
      r0 = "granted";
      return r0;
    }, env);
  }

  // F9818 · InlineQrScanner
  function make9818(env) {
    return H.capture(function InlineQrScanner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r14 = H.scope(env);
            r5 = arg1;
            r23 = r5.active;
            r14[0] = r23;
            r6 = r5.onScanned;
            r14[1] = r6;
            r18 = r5.onClose;
            r22 = r5.onFullscreen;
            r1 = void 0;
            r14[2] = r1;
            r14[3] = r1;
            r14[4] = r1;
            r14[5] = r1;
            r14[6] = r1;
            r14[7] = r1;
            r14[8] = r1;
            r14[9] = r1;
            r14[10] = r1;
            r14[11] = r1;
            r6 = r16[0];
            r5 = r16[1];
            r7 = r5[8];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r26 = r7.colors;
            r5 = r5[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useT;
            r20 = Reflect.apply(r5, r1, []);
            r14[2] = r20;
            r5 = r16[3];
            r6 = r5.useState;
            r27 = "pending";
            r7 = Reflect.apply(r6, r1, [r27]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r2 = r9 === r1;
            r30 = void 0;
            if (r2) { block = 182; continue; }
            r30 = r7;
          case 182:
            r14[3] = r30;
            r7 = void 0;
            if (r2) { block = 216; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r3 = r9 === r1;
            r7 = void 0;
            r2 = r3;
            if (r3) { block = 216; continue; }
            r7 = r8;
            r2 = r3;
          case 216:
            r14[4] = r7;
            if (r2) { block = 226; continue; }
            H.close(r6, false);
          case 226:
            r6 = r5.useState;
            r25 = "";
            r7 = Reflect.apply(r6, r1, [r25]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r2 = r9 === r1;
            r11 = void 0;
            if (r2) { block = 268; continue; }
            r11 = r7;
          case 268:
            r7 = void 0;
            if (r2) { block = 298; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r3 = r9 === r1;
            r7 = void 0;
            r2 = r3;
            if (r3) { block = 298; continue; }
            r7 = r8;
            r2 = r3;
          case 298:
            r14[5] = r7;
            if (r2) { block = 308; continue; }
            H.close(r6, false);
          case 308:
            r6 = r5.useState;
            r2 = null;
            r7 = Reflect.apply(r6, r1, [r2]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r3 = r9 === r1;
            r10 = void 0;
            if (r3) { block = 348; continue; }
            r10 = r7;
          case 348:
            r14[6] = r10;
            r7 = void 0;
            if (r3) { block = 382; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r4 = r9 === r1;
            r7 = void 0;
            r3 = r4;
            if (r4) { block = 382; continue; }
            r7 = r8;
            r3 = r4;
          case 382:
            r14[7] = r7;
            if (r3) { block = 392; continue; }
            H.close(r6, false);
          case 392:
            r6 = r5.useRef;
            r3 = false;
            r6 = Reflect.apply(r6, r1, [r3]);
            r14[8] = r6;
            r6 = r5.useRef;
            r3 = true;
            r6 = Reflect.apply(r6, r1, [r3]);
            r14[9] = r6;
            r6 = r5.useRef;
            r0 = 0;
            r6 = Reflect.apply(r6, r1, [r0]);
            r14[10] = r6;
            r8 = r16[5];
            r7 = r8.useScannerDevice;
            r6 = "back";
            r24 = Reflect.apply(r7, r1, [r6]);
            r9 = r5.useEffect;
            r7 = [];
            r6 = make22255(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r7 = r8.useScannerCodes;
            r6 = {barcodeFormats: null, onBarcodeScanned: null};
            r9 = ["qr-code"];
            r6.barcodeFormats = r9;
            r9 = make22256(r14);
            r6.onBarcodeScanned = r9;
            r21 = Reflect.apply(r7, r1, [r6]);
            r9 = r5.useCallback;
            r6 = r16[2];
            r7 = r6.default;
            r6 = make22257(r14);
            r7 = Reflect.apply(r7, r1, [r6]);
            r6 = [];
            r6[0] = r23;
            r6 = Reflect.apply(r9, r1, [r7, r6]);
            r14[11] = r6;
            r9 = r5.useEffect;
            r7 = [];
            r7[0] = r23;
            r6 = make22258(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r9 = r5.useEffect;
            r7 = [];
            r7[0] = r23;
            r6 = make22259(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r7 = r5.useEffect;
            r6 = [];
            r6[0] = r23;
            r6[1] = r30;
            r6[2] = r20;
            r5 = make22260(r14);
            r5 = Reflect.apply(r7, r1, [r5, r6]);
            r9 = r23;
            if (!r9) { block = 655; continue; }
            r5 = "granted";
            r9 = r30 === r5;
          case 655:
            if (!r9) { block = 671; continue; }
            r5 = globalThis;
            r5 = H.globalValue("Boolean");
            r9 = Reflect.apply(r5, r1, [r24]);
          case 671:
            r17 = r16[7];
            r7 = r17.jsxs;
            r13 = r16[4];
            r6 = r13.View;
            r5 = {style: null, children: null};
            r19 = r16[9];
            r12 = r19.fill;
            r5.style = r12;
            if (r9) { block = 1378; continue; }
            r15 = r17.jsxs;
            r12 = r13.View;
            r9 = {style: null, children: null};
            r28 = r19.placeholder;
            r9.style = r28;
            r28 = null;
            if (!(r30 === r27)) { block = 793; continue; }
            r31 = r17.jsx;
            r27 = r16[6];
            r29 = r27.default;
            r27 = {style: null, children: null};
            r32 = r19.text;
            r27.style = r32;
            r32 = "devices.scan.requesting";
            r32 = Reflect.apply(r20, r1, [r32]);
            r27.children = r32;
            r28 = Reflect.apply(r31, r1, [r29, r27]);
          case 793:
            r27 = [];
            r27[0] = r28;
            r28 = "denied";
            if (r30 === r28) { block = 822; continue; }
            r29 = "blocked";
            r28 = null;
            if (!(r30 === r29)) { block = 1295; continue; }
          case 822:
            r32 = r17.jsxs;
            r31 = r17.Fragment;
            r34 = r17.jsx;
            r41 = r16[6];
            r33 = r41.default;
            r29 = {style: null, children: null};
            r35 = r19.text;
            r29.style = r35;
            r35 = "devices.scan.denied";
            r35 = Reflect.apply(r20, r1, [r35]);
            r29.children = r35;
            r29 = Reflect.apply(r34, r1, [r33, r29]);
            r33 = [];
            r33[0] = r29;
            r36 = r17.jsxs;
            r35 = r13.View;
            r34 = {style: null, children: null};
            r29 = r19.permissionActions;
            r34.style = r29;
            r38 = r17.jsx;
            r37 = r13.TouchableOpacity;
            r29 = {onPress: null, style: null, children: null};
            r39 = make22262(r14);
            r29.onPress = r39;
            r39 = r19.settingsButton;
            r29.style = r39;
            r42 = r17.jsx;
            r40 = r41.default;
            r39 = {style: null, children: null};
            r43 = r19.settingsText;
            r39.style = r43;
            r43 = "devices.scan.requestAgain";
            r43 = Reflect.apply(r20, r1, [r43]);
            r39.children = r43;
            r39 = Reflect.apply(r42, r1, [r40, r39]);
            r29.children = r39;
            r29 = Reflect.apply(r38, r1, [r37, r29]);
            r37 = [];
            r37[0] = r29;
            r39 = r17.jsx;
            r38 = r13.TouchableOpacity;
            r29 = {onPress: null, style: null, children: null};
            r40 = make22263(r16);
            r29.onPress = r40;
            r40 = r19.settingsButton;
            r29.style = r40;
            r43 = r17.jsx;
            r42 = r41.default;
            r40 = {style: null, children: null};
            r44 = r19.settingsText;
            r40.style = r44;
            r44 = "devices.scan.openSettings";
            r44 = Reflect.apply(r20, r1, [r44]);
            r40.children = r44;
            r40 = Reflect.apply(r43, r1, [r42, r40]);
            r29.children = r40;
            r29 = Reflect.apply(r39, r1, [r38, r29]);
            r37[1] = r29;
            r38 = null;
            if (!r10) { block = 1261; continue; }
            r40 = r17.jsx;
            r39 = r13.TouchableOpacity;
            r29 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r42 = make22264(r14);
            r29.onPress = r42;
            r44 = "feedback.sendThisIssue";
            r46 = Reflect.apply(r20, r1, [r44]);
            r42 = "feedback.sceneRecorded";
            r45 = Reflect.apply(r20, r1, [r42]);
            r42 = globalThis;
            r42 = H.globalValue("HermesInternal");
            r43 = r42.concat;
            r42 = " · ";
            r42 = Reflect.apply(r43, r25, [r46, r42, r45]);
            r29.accessibilityLabel = r42;
            r42 = r19.settingsButton;
            r29.style = r42;
            r43 = r17.jsx;
            r42 = r41.default;
            r41 = {style: null, children: null};
            r45 = r19.settingsText;
            r41.style = r45;
            r44 = Reflect.apply(r20, r1, [r44]);
            r41.children = r44;
            r41 = Reflect.apply(r43, r1, [r42, r41]);
            r29.children = r41;
            r38 = Reflect.apply(r40, r1, [r39, r29]);
          case 1261:
            r29 = {children: null};
            r37[2] = r38;
            r34.children = r37;
            r34 = Reflect.apply(r36, r1, [r35, r34]);
            r33[1] = r34;
            r29.children = r33;
            r28 = Reflect.apply(r32, r1, [r31, r29]);
          case 1295:
            r27[1] = r28;
            r29 = "granted";
            r28 = null;
            if (!(r30 === r29)) { block = 1362; continue; }
            r28 = null;
            if (r24) { block = 1362; continue; }
            r31 = r17.jsx;
            r29 = r16[6];
            r30 = r29.default;
            r29 = {style: null, children: null};
            r32 = r19.text;
            r29.style = r32;
            r32 = "devices.scan.noBackCamera";
            r32 = Reflect.apply(r20, r1, [r32]);
            r29.children = r32;
            r28 = Reflect.apply(r31, r1, [r30, r29]);
          case 1362:
            r27[2] = r28;
            r9.children = r27;
            r9 = Reflect.apply(r15, r1, [r12, r9]);
            block = 1440; continue;
          case 1378:
            r15 = r17.jsx;
            r12 = r8.default;
            r8 = {style: null, device: null, isActive: null, scanner: null, implementationMode: "compatible", onError: null};
            r27 = r13.StyleSheet;
            r27 = r27.absoluteFill;
            r8.style = r27;
            r8.device = r24;
            r8.isActive = r23;
            r8.scanner = r21;
            r21 = make22261(r14);
            r8.onError = r21;
            r9 = Reflect.apply(r15, r1, [r12, r8]);
          case 1440:
            r8 = [];
            r8[0] = r9;
            r9 = null;
            if (!r11) { block = 1519; continue; }
            r21 = r17.jsx;
            r12 = r16[6];
            r15 = r12.default;
            r12 = {style: null, children: null};
            r24 = r19.error;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r26 = r26.error;
            r24.color = r26;
            r23[1] = r24;
            r12.style = r23;
            r12.children = r11;
            r9 = Reflect.apply(r21, r1, [r15, r12]);
          case 1519:
            r8[1] = r9;
            r9 = null;
            if (!r11) { block = 1680; continue; }
            r9 = null;
            if (!r10) { block = 1680; continue; }
            r12 = r17.jsx;
            r11 = r13.TouchableOpacity;
            r10 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r14 = make22265(r14);
            r10.onPress = r14;
            r23 = "feedback.sendThisIssue";
            r24 = Reflect.apply(r20, r1, [r23]);
            r14 = "feedback.sceneRecorded";
            r21 = Reflect.apply(r20, r1, [r14]);
            r14 = globalThis;
            r14 = H.globalValue("HermesInternal");
            r15 = r14.concat;
            r14 = " · ";
            r14 = Reflect.apply(r15, r25, [r24, r14, r21]);
            r10.accessibilityLabel = r14;
            r14 = r19.pill;
            r10.style = r14;
            r21 = r17.jsx;
            r14 = r16[6];
            r15 = r14.default;
            r14 = {style: null, children: null};
            r24 = r19.closeText;
            r14.style = r24;
            r23 = Reflect.apply(r20, r1, [r23]);
            r14.children = r23;
            r14 = Reflect.apply(r21, r1, [r15, r14]);
            r10.children = r14;
            r9 = Reflect.apply(r12, r1, [r11, r10]);
          case 1680:
            r8[2] = r9;
            r11 = r17.jsxs;
            r10 = r13.View;
            r9 = {style: null, children: null};
            r12 = r19.footer;
            r9.style = r12;
            r14 = null;
            if (!r22) { block = 1809; continue; }
            r21 = r17.jsx;
            r15 = r13.TouchableOpacity;
            r12 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r23 = r19.pill;
            r12.style = r23;
            r12.onPress = r22;
            r24 = r17.jsx;
            r22 = r16[6];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r25 = r19.closeText;
            r22.style = r25;
            r25 = "pair.scanFull";
            r25 = Reflect.apply(r20, r1, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r12.children = r22;
            r14 = Reflect.apply(r21, r1, [r15, r12]);
          case 1809:
            r12 = [];
            r12[0] = r14;
            r15 = r17.jsx;
            r14 = r13.TouchableOpacity;
            r13 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r21 = r19.pill;
            r13.style = r21;
            r13.onPress = r18;
            r18 = r17.jsx;
            r16 = r16[6];
            r17 = r16.default;
            r16 = {style: null, children: null};
            r19 = r19.closeText;
            r16.style = r19;
            r19 = "pair.collapse";
            r19 = Reflect.apply(r20, r1, [r19]);
            r16.children = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r12[1] = r13;
            r9.children = r12;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r8[3] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F22255
  function make22255(env) {
    return H.capture(function fn22255() {
      const value = env[9];
      value.current = true;
      return make31590(env);
    }, env);
  }

  // F22256 · onBarcodeScanned
  function make22256(env) {
    return H.capture(function onBarcodeScanned(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r5 = r3[8];
      r4 = r5.current;
      if (!(r4)) {
        r4 = r3[9];
        r4 = r4.current;
        if (r4) {
          r4 = r3[0];
          if (r4) {
            r4 = arg1;
            r6 = r4[0];
            r0 = null;
            r2 = r6 == r0;
            r1 = void 0;
            r4 = void 0;
            if (!(r2)) {
              r7 = r6.rawValue;
              r0 = r7 == r0;
              r4 = void 0;
              if (!(r0)) {
                r6 = r7.trim;
                r4 = Reflect.apply(r6, r7, []);
              }
            }
            if (!(r4)) {
              return r1;
            }
            r0 = true;
            r5.current = r0;
            r3 = r3[1];
            r3 = Reflect.apply(r3, r1, [r4]);
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22257
  function make22257(env) {
    return H.capture(function fn22257() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31591(scope));
    }, env);
  }

  // F22258
  function make22258(env) {
    return H.capture(function fn22258() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = r2[8];
      r1 = false;
      r2.current = r1;
      r2 = H.scope(env);
      r2[0] = r0;
      r3 = env.p;
      r3 = r3[2];
      r4 = r3.default;
      r3 = make36429(r2);
      r3 = Reflect.apply(r4, r0, [r3]);
      r2[0] = r3;
      r2 = make36430(r2);
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F22259
  function make22259(env) {
    return H.capture(function fn22259() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r1 = r1[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r2 = env.p;
      r2 = r2[4];
      r3 = r2.AppState;
      r3 = r3.currentState;
      r1[0] = r3;
      r5 = r2.AppState;
      r4 = r5.addEventListener;
      r3 = "change";
      r2 = make31592(r1);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[1] = r2;
      r1 = make31593(r1);
      return r1;
    }, env);
  }

  // F22260
  function make22260(env) {
    return H.capture(function fn22260() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[0];
            if (!r2) { block = 48; continue; }
            r3 = r1[3];
            r2 = "denied";
            if (r3 === r2) { block = 30; continue; }
            r2 = "blocked";
            if (!(r3 === r2)) { block = 48; continue; }
          case 30:
            r2 = r1[7];
            r0 = void 0;
            r1 = make31594(r1);
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
          case 48:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22261 · onError
  function make22261(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = r1.message;
      }
      r2 = env;
      r5 = r2[5];
      r3 = r2[2];
      r1 = "devices.scan.cameraInit";
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r1]);
      r4 = Reflect.apply(r5, r0, [r4]);
      r2 = r2[7];
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[10];
      r4 = Reflect.apply(r5, r0, [r4]);
      r6 = r4.feedbackScene;
      r4 = globalThis;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r9 = Reflect.apply(r4, r5, []);
      r8 = Reflect.apply(r3, r0, [r1]);
      r10 = "onboarding.permission";
      r7 = {stage: "camera", code: "init", capability: "camera"};
      r11 = void 0;
      r1 = Reflect.apply(r6, r11, [r10, r9, r8, r7]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F22262 · onPress
  function make22262(env) {
    return H.capture(function onPress() {
      const value = env[11];
      value();
      return void 0;
    }, env);
  }

  // F22263 · onPress
  function make22263(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const get_Linking = value.Linking;
      const get_openSettings = get_Linking.openSettings;
      return Reflect.apply(get_openSettings, get_Linking, []);
    }, env);
  }

  // F22264 · onPress
  function make22264(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_openFeedbackPage = value4.openFeedbackPage;
      const value5 = env[6];
      get_openFeedbackPage(value5);
      return void 0;
    }, env);
  }

  // F22265 · onPress
  function make22265(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_openFeedbackPage = value4.openFeedbackPage;
      const value5 = env[6];
      get_openFeedbackPage(value5);
      return void 0;
    }, env);
  }

  // F31590
  function make31590(env) {
    return H.capture(function fn31590() {
      const value = env[9];
      value.current = false;
      const value2 = env[10];
      const get_current = value2.current;
      const value3 = get_current + 1;
      value2.current = value3;
      return void 0;
    }, env);
  }

  // F31591 · ?anon_0_
  function make31591(env) {
    return H.capture(function fn31591() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 521; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = "pending";
              r10 = "";
              r9 = r13.p;
              r8 = "denied";
              if (r6 === r7) { block = 487; continue; }
            case 65:
              handler = 459;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 313; continue; }
              if (r5 === r6) { block = 229; continue; }
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 197; continue; }
              r15 = r1[0];
              r6 = r1[1];
              r15[1] = r0;
              r6 = r6[9];
              r6 = r6.current;
              if (!r6) { block = 191; continue; }
              r15 = r1[1];
              r6 = r15[0];
              if (!r6) { block = 191; continue; }
              r6 = r1[0];
              r15 = r15[10];
              r15 = r15.current;
              r6 = r6[0];
              if (!(r15 === r6)) { block = 191; continue; }
              r6 = r1[0];
              r16 = r1[1];
              r15 = r16[4];
              r16 = r16.p;
              r16 = r16[8];
              r6 = r6[1];
              r6 = Reflect.apply(r16, r12, [r6]);
              r6 = Reflect.apply(r15, r12, [r6]);
            case 191:
              handler = 459;
              r1[2] = r14;
              block = 294; continue;
            case 197:
              handler = 459;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 220:
              handler = 459;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 229:
              handler = 459;
              r6 = r1[1];
              r1[2] = r14;
              r6 = r6[9];
              r6 = r6.current;
              if (!r6) { block = 294; continue; }
              r15 = r1[1];
              r6 = r15[0];
              if (!r6) { block = 294; continue; }
              r6 = r1[0];
              r15 = r15[10];
              r15 = r15.current;
              r6 = r6[0];
              if (!(r15 === r6)) { block = 294; continue; }
              r6 = r1[1];
              r6 = r6[4];
              r6 = Reflect.apply(r6, r12, [r8]);
            case 294:
              handler = 459;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 313:
              handler = 459;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 431; continue; }
              r1[1] = r13;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r15[1] = r12;
              r16 = r13[10];
              r6 = r16.current;
              r6 = H.inc(r6);
              r16.current = r6;
              r15[0] = r6;
              r6 = r13[4];
              r6 = Reflect.apply(r6, r12, [r11]);
              r6 = r13[5];
              r6 = Reflect.apply(r6, r12, [r10]);
              r1[2] = r5;
              r6 = r9[5];
              r6 = r6.requestScannerCameraPermission;
              r15 = Reflect.apply(r6, r12, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 431:
              handler = 459;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 450:
              handler = 459;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 459:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 478; continue; }
              r1[3] = r5;
              block = 65; continue;
            case 478:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 487:
              handler = -1;
              if (r3 === r5) { block = 519; continue; }
              if (r3 === r4) { block = 507; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 507:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 519:
              handler = -1;
              throw r0;
            case 521:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31592 · onStateChange
  function make31592(env) {
    return H.capture(function onStateChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = void 0;
              r6 = void 0;
              r4 = r3[0];
              r1 = "background";
              r1 = r4 === r1;
              if (r1) { block = 30; continue; }
              r2 = "inactive";
              r1 = r4 === r2;
            case 30:
              handler = -1;
              r2 = arg1;
              if (!r1) { block = 44; continue; }
              r4 = "active";
              r1 = r2 === r4;
            case 44:
              handler = -1;
              r3[0] = r2;
              if (!r1) { block = 66; continue; }
              r4 = env.p;
              r5 = r4[9];
              r1 = r5.current;
              if (r1) { block = 68; continue; }
            case 66:
              handler = -1;
              return r0;
            case 68:
              handler = -1;
              r1 = r4[10];
              r2 = r1.current;
              r3 = H.inc(r2);
              r1.current = r3;
              r2 = r4[4];
              r7 = "pending";
              r7 = Reflect.apply(r2, r0, [r7]);
              handler = 156;
              r7 = env.p.p;
              r8 = r7[5];
              r8 = r8.getScannerCameraPermissionStatus;
              r6 = Reflect.apply(r8, r0, []);
              r8 = r5.current;
              if (!r8) { block = 154; continue; }
              r8 = r4[0];
              if (!r8) { block = 154; continue; }
              r8 = r1.current;
              if (!(r8 === r3)) { block = 154; continue; }
              r7 = r7[8];
              r6 = Reflect.apply(r7, r0, [r6]);
              r6 = Reflect.apply(r2, r0, [r6]);
            case 154:
              handler = 156;
              block = 191; continue;
            case 156:
              handler = -1;
              r6 = caught;
              r5 = r5.current;
              if (!r5) { block = 191; continue; }
              r4 = r4[0];
              if (!r4) { block = 191; continue; }
              r1 = r1.current;
              if (!(r1 === r3)) { block = 191; continue; }
              r1 = "denied";
              r1 = Reflect.apply(r2, r0, [r1]);
            case 191:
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

  // F31593
  function make31593(env) {
    return H.capture(function fn31593() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F31594
  function make31594(env) {
    return H.capture(function fn31594(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[10];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r6 = r3.feedbackScene;
        r3 = globalThis;
        r4 = H.globalValue("Date");
        r3 = r4.now;
        r9 = Reflect.apply(r3, r4, []);
        r4 = r2[2];
        r3 = "devices.scan.denied";
        r8 = Reflect.apply(r4, r0, [r3]);
        r3 = {stage: "camera", code: null, capability: "camera"};
        r2 = r2[3];
        r3.code = r2;
        r10 = "onboarding.permission";
        r11 = void 0;
        r7 = r3;
        r1 = Reflect.apply(r6, r11, [r10, r9, r8, r7]);
      }
      return r1;
    }, env);
  }

  // F36429
  function make36429(env) {
    return H.capture(function fn36429() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38221(scope));
    }, env);
  }

  // F36430 · run
  function make36430(env) {
    return H.capture(function run() {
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

  // F38221 · ?anon_0_
  function make38221(env) {
    return H.capture(function fn38221() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 582; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = env.p;
              r13 = r14.p;
              r12 = "pending";
              r11 = "";
              r10 = r14.p.p;
              r9 = "authorized";
              r8 = "denied";
              if (r6 === r7) { block = 548; continue; }
            case 73:
              handler = 520;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r16 === r6) { block = 232; continue; }
              if (r5 === r6) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              r18 = r0;
              if (!(r3 === r4)) { block = 367; continue; }
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 132:
              handler = 520;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 141:
              handler = 520;
              r6 = r1[1];
              r1[2] = r16;
              r6 = r6.p;
              r6 = r6[9];
              r6 = r6.current;
              if (!r6) { block = 473; continue; }
              r6 = r1[1];
              r17 = r6.p;
              r6 = r17[0];
              if (!r6) { block = 473; continue; }
              r6 = r1[0];
              r17 = r17[10];
              r17 = r17.current;
              r6 = r6[0];
              if (!(r17 === r6)) { block = 473; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[4];
              r6 = Reflect.apply(r6, r15, [r8]);
              block = 473; continue;
            case 232:
              handler = 520;
              if (r3 === r5) { block = 511; continue; }
              if (r3 === r4) { block = 492; continue; }
              r1[1] = r14;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r15;
              r17[1] = r15;
              r19 = r13[10];
              r6 = r19.current;
              r6 = H.inc(r6);
              r19.current = r6;
              r17[0] = r6;
              r6 = r13[4];
              r6 = Reflect.apply(r6, r15, [r12]);
              r6 = r13[5];
              r6 = Reflect.apply(r6, r15, [r11]);
              r1[2] = r5;
              r6 = r10[5];
              r17 = r6.getScannerCameraPermissionStatus;
              r18 = Reflect.apply(r17, r15, []);
              if (r18 === r9) { block = 367; continue; }
              r6 = r6.requestScannerCameraPermission;
              r17 = Reflect.apply(r6, r15, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 367:
              handler = 520;
              r17 = r1[0];
              r6 = r1[1];
              r17[1] = r18;
              r6 = r6.p;
              r6 = r6[9];
              r6 = r6.current;
              if (!r6) { block = 469; continue; }
              r6 = r1[1];
              r17 = r6.p;
              r6 = r17[0];
              if (!r6) { block = 469; continue; }
              r6 = r1[0];
              r17 = r17[10];
              r17 = r17.current;
              r6 = r6[0];
              if (!(r17 === r6)) { block = 469; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r17 = r18.p;
              r17 = r17[4];
              r18 = r18.p.p;
              r18 = r18[8];
              r6 = r6[1];
              r6 = Reflect.apply(r18, r15, [r6]);
              r6 = Reflect.apply(r17, r15, [r6]);
            case 469:
              handler = 520;
              r1[2] = r16;
            case 473:
              handler = 520;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 492:
              handler = 520;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 511:
              handler = 520;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 520:
              handler = -1;
              r6 = caught;
              r17 = r1[2];
              if (r16 === r17) { block = 539; continue; }
              r1[3] = r5;
              block = 73; continue;
            case 539:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 548:
              handler = -1;
              if (r3 === r5) { block = 580; continue; }
              if (r3 === r4) { block = 568; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 568:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 580:
              handler = -1;
              throw r0;
            case 582:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1286(void 0);
};
