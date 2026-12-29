// Metro 1810 · SyncImportScanner
module.exports = function(H) {
  // F1811
  function make1811(env) {
    return H.capture(function module1810(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make12619(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make12620(scope);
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
      const value16 = {backdrop: null, card: null, title: null, cameraBox: null, cameraPlaceholder: null, cameraText: null, permissionActions: null, settingsButton: null, settingsText: null, resultBox: null, status: null, hint: null, line: null, error: null, actions: null, button: null, secondaryButton: null, buttonText: null};
      const value17 = {flex: 1, backgroundColor: "rgba(0,0,0,0.55)", alignItems: "center", justifyContent: "center", padding: 24};
      value16.backdrop = value17;
      const value18 = {width: "100%", maxWidth: 420, borderRadius: 16, borderCurve: "continuous", padding: 20};
      value16.card = value18;
      const value19 = {fontSize: 18, fontWeight: "700", textAlign: "center"};
      value16.title = value19;
      const value20 = {marginTop: 16, width: "100%", aspectRatio: 1, borderRadius: 12, overflow: "hidden", backgroundColor: "#090a0d"};
      value16.cameraBox = value20;
      const value21 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center", padding: 20};
      value16.cameraPlaceholder = value21;
      const value22 = {color: "#ffffff", fontSize: 14, lineHeight: 20, textAlign: "center"};
      value16.cameraText = value22;
      const value23 = {flexDirection: "row", gap: 10, marginTop: 16};
      value16.permissionActions = value23;
      const value24 = {paddingHorizontal: 14, paddingVertical: 9, borderRadius: 9, backgroundColor: "#4d6bfe"};
      value16.settingsButton = value24;
      const value25 = {color: "#ffffff", fontSize: 14, fontWeight: "600"};
      value16.settingsText = value25;
      const value26 = {marginTop: 16, alignItems: "center", paddingHorizontal: 6};
      value16.resultBox = value26;
      const value27 = {fontSize: 14, fontWeight: "600", textAlign: "center", marginTop: 14};
      value16.status = value27;
      const value28 = {fontSize: 13, lineHeight: 19, textAlign: "center", marginTop: 8};
      value16.hint = value28;
      const value29 = {fontSize: 13, lineHeight: 19, textAlign: "center", marginTop: 6};
      value16.line = value29;
      const value30 = {fontSize: 13, lineHeight: 19, textAlign: "center", marginTop: 8};
      value16.error = value30;
      const value31 = {flexDirection: "row", justifyContent: "center", marginTop: 16};
      value16.actions = value31;
      const value32 = {minWidth: 96, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 9, alignItems: "center"};
      value16.button = value32;
      const value33 = {borderWidth: null, backgroundColor: "transparent"};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value33.borderWidth = get_hairlineWidth;
      value16.secondaryButton = value33;
      const value34 = {fontSize: 14, fontWeight: "600"};
      value16.buttonText = value34;
      const value35 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value35;
      return void 0;
    }, env);
  }

  // F12619 · permissionState
  function make12619(env) {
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

  // F12620 · SyncImportScanner
  function make12620(env) {
    return H.capture(function SyncImportScanner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, step;
      r54 = env;
      r36 = H.scope(env);
      r6 = arg1;
      r11 = r6.visible;
      r36[0] = r11;
      r29 = r6.onDismiss;
      r36[1] = r29;
      r14 = r6.onPaired;
      r36[2] = r14;
      r1 = void 0;
      r36[3] = r1;
      r36[4] = r1;
      r36[5] = r1;
      r36[6] = r1;
      r36[7] = r1;
      r36[8] = r1;
      r36[9] = r1;
      r36[10] = r1;
      r36[11] = r1;
      r36[12] = r1;
      r36[13] = r1;
      r36[14] = r1;
      r36[15] = r1;
      r36[16] = r1;
      r36[17] = r1;
      r36[18] = r1;
      r36[19] = r1;
      r36[20] = r1;
      r10 = r54[0];
      r9 = r54[1];
      r6 = r9[8];
      r6 = Reflect.apply(r10, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r33 = r6.colors;
      r36[3] = r33;
      r6 = r9[9];
      r6 = Reflect.apply(r10, r1, [r6]);
      r6 = r6.useT;
      r31 = Reflect.apply(r6, r1, []);
      r36[4] = r31;
      r6 = r54[3];
      r7 = r6.useState;
      r40 = "pending";
      r8 = Reflect.apply(r7, r1, [r40]);
      r12 = r8;
      r7 = H.begin(r12);
      r8 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r13 = r7;
      r2 = r13 === r1;
      r43 = void 0;
      if (!(r2)) {
        r43 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r3 = r13 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r12;
          r2 = r3;
        }
      }
      r36[5] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r8 = r6.useState;
      r7 = "";
      r8 = Reflect.apply(r8, r1, [r7]);
      r12 = r8;
      r7 = H.begin(r12);
      r8 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r13 = r7;
      r2 = r13 === r1;
      r25 = void 0;
      if (!(r2)) {
        r25 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r3 = r13 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r12;
          r2 = r3;
        }
      }
      r36[6] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r8 = r6.useState;
      r7 = {received: 0, total: 0};
      r8 = Reflect.apply(r8, r1, [r7]);
      r12 = r8;
      r7 = H.begin(r12);
      r8 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r13 = r7;
      r2 = r13 === r1;
      r26 = void 0;
      if (!(r2)) {
        r26 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r3 = r13 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r12;
          r2 = r3;
        }
      }
      r36[7] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r7 = r6.useState;
      r18 = "scan";
      r8 = Reflect.apply(r7, r1, [r18]);
      r12 = r8;
      r7 = H.begin(r12);
      r8 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r13 = r7;
      r2 = r13 === r1;
      r19 = void 0;
      if (!(r2)) {
        r19 = r8;
      }
      r36[8] = r19;
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r3 = r13 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r12;
          r2 = r3;
        }
      }
      r36[9] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r7 = r6.useState;
      r2 = null;
      r8 = Reflect.apply(r7, r1, [r2]);
      r12 = r8;
      r7 = H.begin(r12);
      r8 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r13 = r7;
      r3 = r13 === r1;
      r42 = void 0;
      if (!(r3)) {
        r42 = r8;
      }
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r4 = r13 === r1;
        r8 = void 0;
        r3 = r4;
        if (!(r4)) {
          r8 = r12;
          r3 = r4;
        }
      }
      r36[10] = r8;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r6.useState;
      r8 = Reflect.apply(r7, r1, [r2]);
      r12 = r8;
      r7 = H.begin(r12);
      r8 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r13 = r7;
      r3 = r13 === r1;
      r16 = void 0;
      if (!(r3)) {
        r16 = r8;
      }
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r4 = r13 === r1;
        r8 = void 0;
        r3 = r4;
        if (!(r4)) {
          r8 = r12;
          r3 = r4;
        }
      }
      r36[11] = r8;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r6.useState;
      r3 = false;
      r8 = Reflect.apply(r7, r1, [r3]);
      r12 = r8;
      r7 = H.begin(r12);
      r8 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r13 = r7;
      r4 = r13 === r1;
      r17 = void 0;
      if (!(r4)) {
        r17 = r8;
      }
      r8 = void 0;
      if (!(r4)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r5 = r13 === r1;
        r8 = void 0;
        r4 = r5;
        if (!(r5)) {
          r8 = r12;
          r4 = r5;
        }
      }
      r36[12] = r8;
      if (!(r4)) {
        H.close(r7, false);
      }
      r8 = r6.useRef;
      r7 = r9[10];
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = r7.SyncFrameAccumulator;
      r12 = void 0;
      r60 = r12;
      r7 = Reflect.construct(r7, []);
      r7 = H.isObject(r7) ? r7 : r12;
      r7 = Reflect.apply(r8, r1, [r7]);
      r36[13] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r36[14] = r7;
      r7 = r6.useRef;
      r3 = true;
      r7 = Reflect.apply(r7, r1, [r3]);
      r36[15] = r7;
      r7 = r6.useRef;
      r0 = 0;
      r7 = Reflect.apply(r7, r1, [r0]);
      r36[16] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r3]);
      r36[17] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r0]);
      r36[18] = r7;
      r23 = r54[5];
      r8 = r23.useScannerDevice;
      r7 = "back";
      r39 = Reflect.apply(r8, r1, [r7]);
      r12 = r6.useEffect;
      r8 = [];
      r7 = make23821(r36);
      r7 = Reflect.apply(r12, r1, [r7, r8]);
      r12 = r6.useEffect;
      r8 = [];
      r8[0] = r11;
      r7 = make23822(r36);
      r7 = Reflect.apply(r12, r1, [r7, r8]);
      r13 = r6.useCallback;
      r8 = H.scope(r36);
      r8[0] = r1;
      r7 = r54[2];
      r15 = r7.default;
      r12 = make32391(r8);
      r12 = Reflect.apply(r15, r1, [r12]);
      r8[0] = r12;
      r12 = [];
      r12[0] = r14;
      r8 = make32392(r8);
      r8 = Reflect.apply(r13, r1, [r8, r12]);
      r36[19] = r8;
      r12 = r23.useScannerCodes;
      r8 = {barcodeFormats: null, onBarcodeScanned: null};
      r13 = ["qr-code"];
      r8.barcodeFormats = r13;
      r13 = make23823(r36);
      r8.onBarcodeScanned = r13;
      r37 = Reflect.apply(r12, r1, [r8]);
      r12 = r6.useCallback;
      r8 = r7.default;
      r7 = make23824(r36);
      r8 = Reflect.apply(r8, r1, [r7]);
      r7 = [];
      r7[0] = r11;
      r7 = Reflect.apply(r12, r1, [r8, r7]);
      r36[20] = r7;
      r12 = r6.useEffect;
      r8 = [];
      r8[0] = r11;
      r7 = make23825(r36);
      r7 = Reflect.apply(r12, r1, [r7, r8]);
      r8 = r6.useEffect;
      r7 = [];
      r7[0] = r11;
      r6 = make23826(r36);
      r6 = Reflect.apply(r8, r1, [r6, r7]);
      r38 = r11;
      if (r38) {
        r38 = r19 === r18;
      }
      r22 = r38;
      if (r22) {
        r6 = "granted";
        r22 = r43 === r6;
      }
      if (r22) {
        r6 = globalThis;
        r6 = H.globalValue("Boolean");
        r22 = Reflect.apply(r6, r1, [r39]);
      }
      r49 = null;
      if (r16) {
        r6 = r9[12];
        r6 = Reflect.apply(r10, r1, [r6]);
        r6 = r6.summarizeImport;
        r49 = Reflect.apply(r6, r1, [r16]);
      }
      r34 = globalThis;
      r7 = H.globalValue("Boolean");
      r3 = r16 == r2;
      r6 = void 0;
      if (!(r3)) {
        r6 = r16.expired;
      }
      r35 = Reflect.apply(r7, r1, [r6]);
      r28 = r54[7];
      r8 = r28.jsx;
      r24 = r54[4];
      r7 = r24.Modal;
      r6 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, statusBarTranslucent: true, children: null};
      r6.visible = r11;
      r11 = make23827(r36);
      r6.onRequestClose = r11;
      r11 = r28.jsx;
      r9 = r9[13];
      r9 = Reflect.apply(r10, r1, [r9]);
      r10 = r9.GestureHandlerRootView;
      r9 = {style: null, children: null};
      r30 = r54[9];
      r12 = r30.backdrop;
      r9.style = r12;
      r14 = r28.jsxs;
      r13 = r24.View;
      r12 = {style: null, children: null};
      r20 = r30.card;
      r15 = [];
      r15[0] = r20;
      r20 = {backgroundColor: null};
      r21 = r33.cardBg;
      r20.backgroundColor = r21;
      r15[1] = r20;
      r12.style = r15;
      r21 = r28.jsx;
      r27 = r54[6];
      r20 = r27.default;
      r15 = {style: null, children: null};
      r41 = r30.title;
      r32 = [];
      r32[0] = r41;
      r41 = {color: null};
      r44 = r33.text;
      r41.color = r44;
      r32[1] = r41;
      r15.style = r32;
      r32 = "devices.sync.import";
      r32 = Reflect.apply(r31, r1, [r32]);
      r15.children = r32;
      r20 = Reflect.apply(r21, r1, [r20, r15]);
      r15 = [];
      r15[0] = r20;
      if (!(r19 === r18)) {
        r18 = "migrating";
        if (!(r19 === r18)) {
          r19 = r28.jsxs;
          r18 = r28.Fragment;
          r32 = r28.jsx;
          r21 = r24.View;
          r20 = {style: null, children: null};
          r41 = r30.resultBox;
          r20.style = r41;
          if (!(r35)) {
            r41 = r28.jsxs;
            r35 = r28.Fragment;
            r45 = null;
            if (r49) {
              r44 = r49.moved;
              r3 = r44 > r0;
              r45 = null;
              if (r3) {
                r47 = r28.jsx;
                r46 = r27.default;
                r44 = {style: null, children: null};
                r50 = r30.status;
                r48 = [];
                r48[0] = r50;
                r50 = {color: null};
                r51 = r33.text;
                r50.color = r51;
                r48[1] = r50;
                r44.style = r48;
                r50 = {count: null};
                r51 = H.globalValue("String");
                r48 = r49.moved;
                r48 = Reflect.apply(r51, r1, [r48]);
                r50.count = r48;
                r48 = "devices.sync.movedDone";
                r48 = Reflect.apply(r31, r1, [r48, r50]);
                r44.children = r48;
                r45 = Reflect.apply(r47, r1, [r46, r44]);
              }
            }
            r44 = [];
            r44[0] = r45;
            r45 = null;
            if (r49) {
              r46 = r49.already;
              r3 = r46 > r0;
              r45 = null;
              if (r3) {
                r48 = r28.jsx;
                r47 = r27.default;
                r46 = {style: null, children: null};
                r51 = r30.line;
                r50 = [];
                r50[0] = r51;
                r51 = {color: null};
                r52 = r33.textSecondary;
                r51.color = r52;
                r50[1] = r51;
                r46.style = r50;
                r51 = {count: null};
                r52 = H.globalValue("String");
                r50 = r49.already;
                r50 = Reflect.apply(r52, r1, [r50]);
                r51.count = r50;
                r50 = "devices.sync.alreadyDone";
                r50 = Reflect.apply(r31, r1, [r50, r51]);
                r46.children = r50;
                r45 = Reflect.apply(r48, r1, [r47, r46]);
              }
            }
            r44[1] = r45;
            r45 = null;
            if (r49) {
              r46 = r49.failed;
              r3 = r46 > r0;
              r45 = null;
              if (r3) {
                r48 = r28.jsx;
                r47 = r27.default;
                r46 = {style: null, children: null};
                r51 = r30.line;
                r50 = [];
                r50[0] = r51;
                r51 = {color: null};
                r52 = r33.textSecondary;
                r51.color = r52;
                r50[1] = r51;
                r46.style = r50;
                r50 = {count: null};
                r51 = H.globalValue("String");
                r49 = r49.failed;
                r49 = Reflect.apply(r51, r1, [r49]);
                r50.count = r49;
                r49 = "devices.sync.failedDone";
                r49 = Reflect.apply(r31, r1, [r49, r50]);
                r46.children = r49;
                r45 = Reflect.apply(r48, r1, [r47, r46]);
              }
            }
            r44[2] = r45;
            r3 = r16 == r2;
            r45 = void 0;
            if (!(r3)) {
              r47 = r16.failed;
              r46 = r47.map;
              r16 = make23832(r36);
              r45 = Reflect.apply(r46, r47, [r16]);
            }
            r16 = {children: null};
            r44[3] = r45;
            r16.children = r44;
            r35 = Reflect.apply(r41, r1, [r35, r16]);
          } else {
            r44 = r28.jsx;
            r41 = r27.default;
            r16 = {style: null, children: null};
            r46 = r30.status;
            r45 = [];
            r45[0] = r46;
            r46 = {color: null};
            r47 = r33.error;
            r46.color = r47;
            r45[1] = r46;
            r16.style = r45;
            r45 = "devices.sync.importExpired";
            r45 = Reflect.apply(r31, r1, [r45]);
            r16.children = r45;
            r35 = Reflect.apply(r44, r1, [r41, r16]);
          }
          r16 = {children: null};
          r20.children = r35;
          r21 = Reflect.apply(r32, r1, [r21, r20]);
          r20 = [];
          r20[0] = r21;
          r35 = r28.jsx;
          r32 = r24.View;
          r21 = {style: null, children: null};
          r41 = r30.actions;
          r21.style = r41;
          r45 = r28.jsx;
          r44 = r24.TouchableOpacity;
          r41 = {style: null, onPress: null, accessibilityRole: "button", children: null};
          r47 = r30.button;
          r46 = [];
          r46[0] = r47;
          r47 = {backgroundColor: null};
          r48 = r33.primary;
          r47.backgroundColor = r48;
          r46[1] = r47;
          r41.style = r46;
          r41.onPress = r29;
          r48 = r28.jsx;
          r47 = r27.default;
          r46 = {style: null, children: null};
          r50 = r30.buttonText;
          r49 = [];
          r49[0] = r50;
          r50 = {color: null};
          r51 = r33.white;
          r50.color = r51;
          r49[1] = r50;
          r46.style = r49;
          r49 = "devices.sync.close";
          r49 = Reflect.apply(r31, r1, [r49]);
          r46.children = r49;
          r46 = Reflect.apply(r48, r1, [r47, r46]);
          r41.children = r46;
          r41 = Reflect.apply(r45, r1, [r44, r41]);
          r21.children = r41;
          r21 = Reflect.apply(r35, r1, [r32, r21]);
          r20[1] = r21;
          r16.children = r20;
          r16 = Reflect.apply(r19, r1, [r18, r16]);
        } else {
          r19 = r28.jsxs;
          r18 = r28.Fragment;
          r32 = r28.jsxs;
          r21 = r24.View;
          r20 = {style: null, children: null};
          r35 = r30.resultBox;
          r20.style = r35;
          r44 = r28.jsx;
          r41 = r27.default;
          r35 = {style: null, children: null};
          r46 = r30.status;
          r45 = [];
          r45[0] = r46;
          r46 = {color: null};
          r47 = r33.text;
          r46.color = r47;
          r45[1] = r46;
          r35.style = r45;
          if (!(r42)) {
            r45 = "devices.sync.migratingHint";
            r45 = Reflect.apply(r31, r1, [r45]);
          } else {
            r47 = {done: null, total: null, name: null};
            r48 = H.globalValue("String");
            r46 = r42.done;
            r46 = Reflect.apply(r48, r1, [r46]);
            r47.done = r46;
            r48 = H.globalValue("String");
            r46 = r42.total;
            r46 = Reflect.apply(r48, r1, [r46]);
            r47.total = r46;
            r46 = r42.name;
            r47.name = r46;
            r46 = "devices.sync.migrating";
            r45 = Reflect.apply(r31, r1, [r46, r47]);
          }
          r35.children = r45;
          r41 = Reflect.apply(r44, r1, [r41, r35]);
          r35 = [];
          r35[0] = r41;
          r41 = null;
          if (r42) {
            r45 = r28.jsx;
            r44 = r27.default;
            r42 = {style: null, children: null};
            r47 = r30.hint;
            r46 = [];
            r46[0] = r47;
            r47 = {color: null};
            r48 = r33.textSecondary;
            r47.color = r48;
            r46[1] = r47;
            r42.style = r46;
            r46 = "devices.sync.migratingHint";
            r46 = Reflect.apply(r31, r1, [r46]);
            r42.children = r46;
            r41 = Reflect.apply(r45, r1, [r44, r42]);
          }
          r35[1] = r41;
          r20.children = r35;
          r21 = Reflect.apply(r32, r1, [r21, r20]);
          r20 = [];
          r20[0] = r21;
          r35 = r28.jsx;
          r32 = r24.View;
          r21 = {style: null, children: null};
          r41 = r30.actions;
          r21.style = r41;
          r44 = r28.jsx;
          r42 = r24.TouchableOpacity;
          r41 = {style: null, onPress: null, accessibilityRole: "button", disabled: null, children: null};
          r46 = r30.button;
          r45 = [];
          r45[0] = r46;
          r46 = r30.secondaryButton;
          r45[1] = r46;
          r46 = {borderColor: null};
          r47 = r33.border;
          r46.borderColor = r47;
          r45[2] = r46;
          r41.style = r45;
          r45 = make23831(r36);
          r41.onPress = r45;
          r41.disabled = r17;
          r47 = r28.jsx;
          r46 = r27.default;
          r45 = {style: null, children: null};
          r49 = r30.buttonText;
          r48 = [];
          r48[0] = r49;
          r49 = {color: null};
          r50 = r33.text;
          r49.color = r50;
          r48[1] = r49;
          r45.style = r48;
          if (!(r17)) {
            r17 = "devices.sync.stop";
            r48 = Reflect.apply(r31, r1, [r17]);
          } else {
            r17 = "devices.sync.stopping";
            r48 = Reflect.apply(r31, r1, [r17]);
          }
          r17 = {children: null};
          r45.children = r48;
          r45 = Reflect.apply(r47, r1, [r46, r45]);
          r41.children = r45;
          r41 = Reflect.apply(r44, r1, [r42, r41]);
          r21.children = r41;
          r21 = Reflect.apply(r35, r1, [r32, r21]);
          r20[1] = r21;
          r17.children = r20;
          r16 = Reflect.apply(r19, r1, [r18, r17]);
        }
      } else {
        r19 = r28.jsxs;
        r18 = r28.Fragment;
        r21 = r28.jsx;
        r20 = r24.View;
        r17 = {style: null, children: null};
        r32 = r30.cameraBox;
        r17.style = r32;
        if (!(r22)) {
          r35 = r28.jsxs;
          r32 = r24.View;
          r22 = {style: null, children: null};
          r41 = r30.cameraPlaceholder;
          r22.style = r41;
          r41 = null;
          if (!(!(r43 === r40))) {
            r44 = r28.jsx;
            r42 = r27.default;
            r40 = {style: null, children: null};
            r45 = r30.cameraText;
            r40.style = r45;
            r45 = "devices.scan.requesting";
            r45 = Reflect.apply(r31, r1, [r45]);
            r40.children = r45;
            r41 = Reflect.apply(r44, r1, [r42, r40]);
          }
          r40 = [];
          r40[0] = r41;
          r42 = "denied";
          r41 = null;
          if (!(!(r43 === r42))) {
            r45 = r28.jsxs;
            r44 = r28.Fragment;
            r42 = {children: null};
            r48 = r28.jsx;
            r47 = r27.default;
            r46 = {style: null, children: null};
            r49 = r30.cameraText;
            r46.style = r49;
            r49 = "devices.scan.denied";
            r49 = Reflect.apply(r31, r1, [r49]);
            r46.children = r49;
            r47 = Reflect.apply(r48, r1, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r49 = r28.jsxs;
            r48 = r24.View;
            r47 = {style: null, children: null};
            r50 = r30.permissionActions;
            r47.style = r50;
            r52 = r28.jsx;
            r51 = r24.TouchableOpacity;
            r50 = {onPress: null, style: null, children: null};
            r53 = make23829(r36);
            r50.onPress = r53;
            r53 = r30.settingsButton;
            r50.style = r53;
            r56 = r28.jsx;
            r55 = r27.default;
            r53 = {style: null, children: null};
            r57 = r30.settingsText;
            r53.style = r57;
            r57 = "devices.scan.requestAgain";
            r57 = Reflect.apply(r31, r1, [r57]);
            r53.children = r57;
            r53 = Reflect.apply(r56, r1, [r55, r53]);
            r50.children = r53;
            r51 = Reflect.apply(r52, r1, [r51, r50]);
            r50 = [];
            r50[0] = r51;
            r53 = r28.jsx;
            r52 = r24.TouchableOpacity;
            r51 = {onPress: null, style: null, children: null};
            r54 = make23830(r54);
            r51.onPress = r54;
            r54 = r30.settingsButton;
            r51.style = r54;
            r56 = r28.jsx;
            r55 = r27.default;
            r54 = {style: null, children: null};
            r57 = r30.settingsText;
            r54.style = r57;
            r57 = "devices.scan.openSettings";
            r57 = Reflect.apply(r31, r1, [r57]);
            r54.children = r57;
            r54 = Reflect.apply(r56, r1, [r55, r54]);
            r51.children = r54;
            r51 = Reflect.apply(r53, r1, [r52, r51]);
            r50[1] = r51;
            r47.children = r50;
            r47 = Reflect.apply(r49, r1, [r48, r47]);
            r46[1] = r47;
            r42.children = r46;
            r41 = Reflect.apply(r45, r1, [r44, r42]);
          }
          r40[1] = r41;
          r42 = "granted";
          r41 = null;
          if (!(!(r43 === r42))) {
            r41 = null;
            if (!(r39)) {
              r44 = r28.jsx;
              r43 = r27.default;
              r42 = {style: null, children: null};
              r45 = r30.cameraText;
              r42.style = r45;
              r45 = "devices.scan.noBackCamera";
              r45 = Reflect.apply(r31, r1, [r45]);
              r42.children = r45;
              r41 = Reflect.apply(r44, r1, [r43, r42]);
            }
          }
          r40[2] = r41;
          r22.children = r40;
          r22 = Reflect.apply(r35, r1, [r32, r22]);
        } else {
          r35 = r28.jsx;
          r32 = r23.default;
          r23 = {style: null, device: null, isActive: null, scanner: null, implementationMode: "compatible", onError: null};
          r40 = r24.StyleSheet;
          r40 = r40.absoluteFill;
          r23.style = r40;
          r23.device = r39;
          r23.isActive = r38;
          r23.scanner = r37;
          r36 = make23828(r36);
          r23.onError = r36;
          r22 = Reflect.apply(r35, r1, [r32, r23]);
        }
        r17.children = r22;
        r17 = Reflect.apply(r21, r1, [r20, r17]);
        r20 = [];
        r20[0] = r17;
        r22 = r28.jsx;
        r21 = r27.default;
        r17 = {style: null, children: null};
        r32 = r30.status;
        r23 = [];
        r23[0] = r32;
        r32 = {color: null};
        r35 = r33.text;
        r32.color = r35;
        r23[1] = r32;
        r17.style = r23;
        r23 = r26.total;
        if (!(r23 > r0)) {
          r23 = "devices.sync.importHint";
          r23 = Reflect.apply(r31, r1, [r23]);
        } else {
          r32 = {received: null, total: null};
          r36 = H.globalValue("String");
          r35 = r26.received;
          r35 = Reflect.apply(r36, r1, [r35]);
          r32.received = r35;
          r34 = H.globalValue("String");
          r26 = r26.total;
          r26 = Reflect.apply(r34, r1, [r26]);
          r32.total = r26;
          r26 = "devices.sync.importProgress";
          r23 = Reflect.apply(r31, r1, [r26, r32]);
        }
        r17.children = r23;
        r17 = Reflect.apply(r22, r1, [r21, r17]);
        r20[1] = r17;
        r21 = null;
        if (r25) {
          r23 = r28.jsx;
          r22 = r27.default;
          r17 = {style: null, children: null};
          r32 = r30.error;
          r26 = [];
          r26[0] = r32;
          r32 = {color: null};
          r34 = r33.error;
          r32.color = r34;
          r26[1] = r32;
          r17.style = r26;
          r17.children = r25;
          r21 = Reflect.apply(r23, r1, [r22, r17]);
        }
        r17 = {children: null};
        r20[2] = r21;
        r23 = r28.jsx;
        r22 = r24.View;
        r21 = {style: null, children: null};
        r25 = r30.actions;
        r21.style = r25;
        r26 = r28.jsx;
        r25 = r24.TouchableOpacity;
        r24 = {style: null, onPress: null, accessibilityRole: "button", children: null};
        r34 = r30.button;
        r32 = [];
        r32[0] = r34;
        r34 = {backgroundColor: null};
        r35 = r33.primary;
        r34.backgroundColor = r35;
        r32[1] = r34;
        r24.style = r32;
        r24.onPress = r29;
        r29 = r28.jsx;
        r28 = r27.default;
        r27 = {style: null, children: null};
        r32 = r30.buttonText;
        r30 = [];
        r30[0] = r32;
        r32 = {color: null};
        r33 = r33.white;
        r32.color = r33;
        r30[1] = r32;
        r27.style = r30;
        r30 = "devices.sync.close";
        r30 = Reflect.apply(r31, r1, [r30]);
        r27.children = r30;
        r27 = Reflect.apply(r29, r1, [r28, r27]);
        r24.children = r27;
        r24 = Reflect.apply(r26, r1, [r25, r24]);
        r21.children = r24;
        r21 = Reflect.apply(r23, r1, [r22, r21]);
        r20[3] = r21;
        r17.children = r20;
        r16 = Reflect.apply(r19, r1, [r18, r17]);
      }
      r15[1] = r16;
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F23821
  function make23821(env) {
    return H.capture(function fn23821() {
      const value = env[15];
      value.current = true;
      return make32390(env);
    }, env);
  }

  // F23822
  function make23822(env) {
    return H.capture(function fn23822() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r6 = r4[18];
      r5 = r6.current;
      r0 = 1;
      r5 = r5 + r0;
      r6.current = r5;
      r5 = r4[0];
      if (!(r5)) {
        r6 = r4[16];
        r5 = r6.current;
        r5 = r5 + r0;
        r6.current = r5;
        r5 = r4[17];
        r3 = false;
        r5.current = r3;
        r5 = r4[13];
        r6 = r5.current;
        r5 = r6.reset;
        r5 = Reflect.apply(r5, r6, []);
        r5 = r4[14];
        r5.current = r3;
        r6 = r4[7];
        r1 = void 0;
        r5 = {received: 0, total: 0};
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r4[9];
        r5 = "scan";
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r4[10];
        r2 = null;
        r5 = Reflect.apply(r5, r1, [r2]);
        r5 = r4[11];
        r5 = Reflect.apply(r5, r1, [r2]);
        r5 = r4[12];
        r5 = Reflect.apply(r5, r1, [r3]);
      } else {
        r5 = r4[13];
        r6 = r5.current;
        r5 = r6.reset;
        r5 = Reflect.apply(r5, r6, []);
        r5 = r4[14];
        r3 = false;
        r5.current = r3;
        r5 = r4[17];
        r1 = true;
        r5.current = r1;
        r6 = r4[7];
        r1 = void 0;
        r5 = {received: 0, total: 0};
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r4[6];
        r5 = "";
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = r4[9];
        r5 = "scan";
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r4[10];
        r2 = null;
        r5 = Reflect.apply(r5, r1, [r2]);
        r5 = r4[11];
        r5 = Reflect.apply(r5, r1, [r2]);
        r4 = r4[12];
        r4 = Reflect.apply(r4, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23823 · onBarcodeScanned
  function make23823(env) {
    return H.capture(function onBarcodeScanned(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r5 = void 0;
              r3 = r1[14];
              r2 = r3.current;
              if (r2) { block = 286; continue; }
              r2 = r1[15];
              r2 = r2.current;
              if (!r2) { block = 286; continue; }
              r4 = r1[8];
              r2 = "scan";
              if (!(r4 === r2)) { block = 286; continue; }
              r2 = arg1;
              r4 = r2[0];
              r2 = null;
              r7 = r4 == r2;
              r6 = void 0;
              if (r7) { block = 94; continue; }
              r4 = r4.rawValue;
              r2 = r4 == r2;
              r6 = void 0;
              if (r2) { block = 94; continue; }
              r2 = r4.trim;
              r6 = Reflect.apply(r2, r4, []);
            case 94:
              handler = -1;
              if (r6) { block = 99; continue; }
              return r0;
            case 99:
              handler = 214;
              r2 = r1[13];
              r4 = r2.current;
              r2 = r4.push;
              r2 = Reflect.apply(r2, r4, [r6]);
              r5 = r2;
              r4 = r2.status;
              r2 = "progress";
              if (r4 === r2) { block = 178; continue; }
              r2 = r5;
              r4 = r2.status;
              r2 = "done";
              if (!(r4 === r2)) { block = 212; continue; }
              r2 = true;
              r3.current = r2;
              r4 = r1[19];
              r2 = r5;
              r2 = r2.payload;
              r2 = Reflect.apply(r4, r0, [r2]);
              block = 212; continue;
            case 178:
              handler = 214;
              r4 = r1[7];
              r2 = {received: null, total: null};
              r6 = r5.received;
              r2.received = r6;
              r5 = r5.total;
              r2.total = r5;
              r2 = Reflect.apply(r4, r0, [r2]);
            case 212:
              handler = 214;
              block = 284; continue;
            case 214:
              handler = -1;
              r2 = caught;
              r2 = r1[13];
              r4 = r2.current;
              r2 = r4.reset;
              r2 = Reflect.apply(r2, r4, []);
              r2 = false;
              r3.current = r2;
              r3 = r1[7];
              r2 = {received: 0, total: 0};
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r1[6];
              r3 = r1[4];
              r1 = "devices.sync.importBadCode";
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = Reflect.apply(r2, r0, [r1]);
            case 284:
              handler = -1;
              return r0;
            case 286:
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

  // F23824
  function make23824(env) {
    return H.capture(function fn23824() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32393(scope));
    }, env);
  }

  // F23825
  function make23825(env) {
    return H.capture(function fn23825() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r2 = env.p;
      r2 = r2[2];
      r3 = r2.default;
      r0 = void 0;
      r2 = make36824(r1);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1[0] = r2;
      r1 = make36825(r1);
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F23826
  function make23826(env) {
    return H.capture(function fn23826() {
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
      r2 = make32394(r1);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[1] = r2;
      r1 = make32395(r1);
      return r1;
    }, env);
  }

  // F23827 · handleRequestClose
  function make23827(env) {
    return H.capture(function handleRequestClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[8];
      r3 = "migrating";
      if (!(r4 === r3)) {
        r3 = r2[1];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, []);
        return r0;
      }
      r3 = r2[17];
      r0 = false;
      r3.current = r0;
      r2 = r2[12];
      r1 = true;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F23828 · onError
  function make23828(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = r1.message;
      }
      r1 = env;
      r2 = r1[6];
      r3 = r1[4];
      r1 = "devices.scan.cameraInit";
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F23829 · onPress
  function make23829(env) {
    return H.capture(function onPress() {
      const value = env[20];
      value();
      return void 0;
    }, env);
  }

  // F23830 · onPress
  function make23830(env) {
    return H.capture(function onPress() {
      const value = env[4];
      const get_Linking = value.Linking;
      const get_openSettings = get_Linking.openSettings;
      return Reflect.apply(get_openSettings, get_Linking, []);
    }, env);
  }

  // F23831 · onPress
  function make23831(env) {
    return H.capture(function onPress() {
      const value = env[17];
      value.current = false;
      const value2 = env[12];
      value2(true);
      return void 0;
    }, env);
  }

  // F23832
  function make23832(env) {
    return H.capture(function fn23832(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const get_default = value2.default;
      const value3 = {style: null, children: null};
      const value4 = get_p[9];
      const get_line = value4.line;
      const value5 = [];
      value5[0] = get_line;
      const value6 = {color: null};
      const value7 = env[3];
      const get_textMuted = value7.textMuted;
      value6.color = get_textMuted;
      value5[1] = value6;
      value3.style = value5;
      const value8 = env[4];
      const value9 = {name: null, reason: null};
      const get_name = arg1.name;
      value9.name = get_name;
      const value10 = get_p[0];
      const value11 = get_p[1];
      const value12 = value11[12];
      const value13 = value10(value12);
      const get_failureReasonKey = value13.failureReasonKey;
      const get_reason = arg1.reason;
      const value14 = get_failureReasonKey(get_reason);
      const value15 = value8(value14);
      value9.reason = value15;
      const value16 = value8("devices.sync.failedLine", value9);
      value3.children = value16;
      const get_name2 = arg1.name;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value17 = Reflect.apply(get_concat, "", [get_name2, "-", arg2]);
      return get_jsx(get_default, value3, value17);
    }, env);
  }

  // F32390
  function make32390(env) {
    return H.capture(function fn32390() {
      const value = env[15];
      value.current = false;
      const value2 = env[16];
      const get_current = value2.current;
      const value3 = get_current + 1;
      value2.current = value3;
      return void 0;
    }, env);
  }

  // F32391
  function make32391(env) {
    return H.capture(function fn32391(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make36823(scope));
    }, env);
  }

  // F32392
  function make32392(env) {
    return H.capture(function fn32392(arg1) {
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

  // F32393 · ?anon_0_
  function make32393(env) {
    return H.capture(function fn32393() {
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
              r6 = r6[15];
              r6 = r6.current;
              if (!r6) { block = 191; continue; }
              r15 = r1[1];
              r6 = r15[0];
              if (!r6) { block = 191; continue; }
              r6 = r1[0];
              r15 = r15[16];
              r15 = r15.current;
              r6 = r6[0];
              if (!(r15 === r6)) { block = 191; continue; }
              r6 = r1[0];
              r16 = r1[1];
              r15 = r16[5];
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
              r6 = r6[15];
              r6 = r6.current;
              if (!r6) { block = 294; continue; }
              r15 = r1[1];
              r6 = r15[0];
              if (!r6) { block = 294; continue; }
              r6 = r1[0];
              r15 = r15[16];
              r15 = r15.current;
              r6 = r6[0];
              if (!(r15 === r6)) { block = 294; continue; }
              r6 = r1[1];
              r6 = r6[5];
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
              r16 = r13[16];
              r6 = r16.current;
              r6 = H.inc(r6);
              r16.current = r6;
              r15[0] = r6;
              r6 = r13[5];
              r6 = Reflect.apply(r6, r12, [r11]);
              r6 = r13[6];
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

  // F32394 · onStateChange
  function make32394(env) {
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
              r5 = r4[15];
              r1 = r5.current;
              if (r1) { block = 68; continue; }
            case 66:
              handler = -1;
              return r0;
            case 68:
              handler = -1;
              r1 = r4[16];
              r2 = r1.current;
              r3 = H.inc(r2);
              r1.current = r3;
              r2 = r4[5];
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

  // F32395
  function make32395(env) {
    return H.capture(function fn32395() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F36823 · ?anon_0_
  function make36823(env) {
    return H.capture(function fn36823(arg1) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1000; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 4;
              r16 = 0;
              r15 = env.p;
              r14 = r15.p;
              r13 = void 0;
              r12 = "migrating";
              r11 = r15.p.p;
              r10 = null;
              r9 = "done";
              r8 = 5;
              if (r18 === r7) { block = 966; continue; }
            case 75:
              handler = 905;
              r2 = r4;
              r1[8] = r4;
              r18 = r1[7];
              if (r16 === r18) { block = 696; continue; }
              if (r5 === r18) { block = 337; continue; }
              if (r4 === r18) { block = 283; continue; }
              if (r7 === r18) { block = 263; continue; }
              if (r17 === r18) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 154; continue; }
              r18 = r1[3];
              r20 = r18[4];
              r19 = r20.push;
              r18 = r18[5];
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[6] = r4;
              block = 254; continue;
            case 154:
              handler = 905;
              r1[6] = r16;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 184:
              handler = 905;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 193:
              handler = 905;
              r18 = r1[3];
              r1[6] = r4;
              r20 = r18[3];
              r19 = r20.push;
              r18 = r18[5];
              r21 = r18.name;
              if (r21) { block = 235; continue; }
              r18 = r1[3];
              r18 = r18[5];
              r21 = r18.instanceId;
            case 235:
              handler = 905;
              r18 = {name: null, reason: "failed", message: ""};
              r18.name = r21;
              r18 = Reflect.apply(r19, r20, [r18]);
            case 254:
              handler = 905;
              r1[6] = r16;
              block = 491; continue;
            case 263:
              handler = 905;
              r18 = r1[5];
              r6 = r18;
              r1[6] = r16;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 283:
              handler = 905;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 305; continue; }
              r18 = r1[3];
              r18[2] = r0;
              r1[6] = r16;
              block = 383; continue;
            case 305:
              handler = 905;
              r1[6] = r16;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 328:
              handler = 905;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 337:
              handler = 905;
              r19 = r1[3];
              r1[6] = r16;
              r18 = {sessions: null, already: null, failed: null, expired: false};
              r20 = [];
              r18.sessions = r20;
              r20 = [];
              r18.already = r20;
              r20 = [];
              r18.failed = r20;
              r19[2] = r18;
            case 383:
              handler = 905;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[15];
              r18 = r18.current;
              if (r18) { block = 422; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 422:
              handler = 905;
              r18 = r1[3];
              r19 = r18[2];
              r21 = r19.failed;
              r20 = r21.map;
              r19 = make38357(r13);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[3] = r19;
              r19 = [];
              r18[4] = r19;
              r18 = r18[2];
              r18 = r18.sessions;
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 491:
              handler = 905;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[1] = r18;
              if (r18 === r13) { block = 571; continue; }
              r18 = r1[3];
              r18[5] = r19;
              r19 = r1[4];
              r1[6] = r7;
              r19 = r19.p;
              r19 = r19[2];
              r18 = r18[5];
              r19 = Reflect.apply(r19, r13, [r18]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 571:
              handler = 905;
              r18 = r1[3];
              r18 = r18[1];
              r18 = Reflect.apply(r18, r13, []);
              if (r18) { block = 605; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 605:
              handler = 905;
              r21 = r1[3];
              r18 = r1[4];
              r18 = r18.p;
              r20 = r18[11];
              r19 = {};
              r23 = r21[2];
              r24 = r19;
              r22 = H.spread(r24, r23);
              r22 = r21[4];
              H.own(r19, "sessions", r22);
              r21 = r21[3];
              H.own(r19, "failed", r21);
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r18[10];
              r19 = Reflect.apply(r19, r13, [r10]);
              r18 = r18[9];
              r18 = Reflect.apply(r18, r13, [r9]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 696:
              handler = 905;
              if (r3 === r5) { block = 896; continue; }
              if (r3 === r4) { block = 877; continue; }
              r1[4] = r15;
              r21 = H.scope(r14);
              r1[3] = r21;
              r20 = r1[0];
              r21[0] = r13;
              r21[1] = r13;
              r21[2] = r13;
              r21[3] = r13;
              r21[4] = r13;
              r21[5] = r13;
              r19 = r14[18];
              r18 = r19.current;
              r18 = H.inc(r18);
              r19.current = r18;
              r21[0] = r18;
              r18 = make38354(r21);
              r21[1] = r18;
              r18 = r14[9];
              r18 = Reflect.apply(r18, r13, [r12]);
              r1[6] = r5;
              r19 = r11[0];
              r18 = r11[1];
              r18 = r18[11];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.importPayload;
              r18 = {onProgress: null, shouldContinue: null};
              r21 = make38355(r21);
              r18.onProgress = r21;
              r21 = make38356(r14);
              r18.shouldContinue = r21;
              r19 = Reflect.apply(r19, r13, [r20, r18]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 877:
              handler = 905;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 896:
              handler = 905;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 905:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[5] = r18;
              r18 = r1[6];
              if (r16 === r18) { block = 957; continue; }
              if (r5 === r18) { block = 948; continue; }
              if (r4 === r18) { block = 939; continue; }
              r1[7] = r17;
              block = 75; continue;
            case 939:
              handler = -1;
              r1[7] = r7;
              block = 75; continue;
            case 948:
              handler = -1;
              r1[7] = r5;
              block = 75; continue;
            case 957:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 966:
              handler = -1;
              if (r3 === r5) { block = 998; continue; }
              if (r3 === r4) { block = 986; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 986:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 998:
              handler = -1;
              throw r0;
            case 1000:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F36824
  function make36824(env) {
    return H.capture(function fn36824() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38358(scope));
    }, env);
  }

  // F36825 · run
  function make36825(env) {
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

  // F38354 · alive
  function make38354(env) {
    return H.capture(function alive() {
      var r0, r1, r2, r3;
      r3 = env.p;
      r1 = r3[15];
      r1 = r1.current;
      if (r1) {
        r2 = env;
        r3 = r3[18];
        r3 = r3.current;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F38355 · onProgress
  function make38355(env) {
    return H.capture(function onProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = r4[1];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = env.p;
      r3 = r2[15];
      r3 = r3.current;
      if (r3) {
        r5 = r2[18];
        r5 = r5.current;
        r4 = r4[0];
        r3 = r5 === r4;
      }
      if (r3) {
        r2 = r2[10];
        r0 = void 0;
        r1 = make38933(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38356 · shouldContinue
  function make38356(env) {
    return H.capture(function shouldContinue() {
      const value = env[17];
      return value.current;
    }, env);
  }

  // F38357
  function make38357(env) {
    return H.capture(function fn38357(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F38358 · ?anon_0_
  function make38358(env) {
    return H.capture(function fn38358() {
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
              r6 = r6[15];
              r6 = r6.current;
              if (!r6) { block = 473; continue; }
              r6 = r1[1];
              r17 = r6.p;
              r6 = r17[0];
              if (!r6) { block = 473; continue; }
              r6 = r1[0];
              r17 = r17[16];
              r17 = r17.current;
              r6 = r6[0];
              if (!(r17 === r6)) { block = 473; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[5];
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
              r19 = r13[16];
              r6 = r19.current;
              r6 = H.inc(r6);
              r19.current = r6;
              r17[0] = r6;
              r6 = r13[5];
              r6 = Reflect.apply(r6, r15, [r12]);
              r6 = r13[6];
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
              r6 = r6[15];
              r6 = r6.current;
              if (!r6) { block = 469; continue; }
              r6 = r1[1];
              r17 = r6.p;
              r6 = r17[0];
              if (!r6) { block = 469; continue; }
              r6 = r1[0];
              r17 = r17[16];
              r17 = r17.current;
              r6 = r6[0];
              if (!(r17 === r6)) { block = 469; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r17 = r18.p;
              r17 = r17[5];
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

  // F38933
  function make38933(env) {
    return H.capture(function fn38933() {
      return env[0];
    }, env);
  }

  return make1811(void 0);
};
