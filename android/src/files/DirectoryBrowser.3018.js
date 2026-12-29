// Metro 3018 · DirectoryBrowser
module.exports = function(H) {
  // F3019
  function make3019(env) {
    return H.capture(function module3018(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DirectoryBrowser = make19209(scope);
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
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const global_Set = H.globalValue("Set");
      const value19 = Reflect.construct(global_Set, []);
      const value20 = H.isObject(value19) ? value19 : void 0;
      scope[9] = value20;
      return void 0;
    }, env);
  }

  // F19209 · DirectoryBrowser
  function make19209(env) {
    return H.capture(function DirectoryBrowser(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, step;
      r22 = env;
      r28 = H.scope(env);
      r7 = arg1;
      r18 = r7.visible;
      r28[0] = r18;
      r15 = r7.api;
      r28[1] = r15;
      r8 = r7.onClose;
      r28[2] = r8;
      r8 = r7.existingPaths;
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r8 = r22[9];
      }
      r28[3] = r8;
      r7 = r7.onAdopted;
      r28[4] = r7;
      r28[5] = r2;
      r28[6] = r2;
      r28[7] = r2;
      r28[8] = r2;
      r28[9] = r2;
      r28[10] = r2;
      r28[11] = r2;
      r28[12] = r2;
      r28[13] = r2;
      r28[14] = r2;
      r28[15] = r2;
      r28[16] = r2;
      r28[17] = r2;
      r28[18] = r2;
      r28[19] = r2;
      r28[20] = r2;
      r28[21] = r2;
      r28[22] = r2;
      r28[23] = r2;
      r28[24] = r2;
      r28[25] = r2;
      r28[26] = r2;
      r28[27] = r2;
      r28[28] = r2;
      r28[29] = r2;
      r28[30] = r2;
      r28[31] = r2;
      r28[32] = r2;
      r28[33] = r2;
      r28[34] = r2;
      r28[35] = r2;
      r28[36] = r2;
      r28[37] = r2;
      r28[38] = r2;
      r28[39] = r2;
      r28[40] = r2;
      r41 = r22[0];
      r38 = r22[1];
      r7 = r38[9];
      r7 = Reflect.apply(r41, r2, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r2, []);
      r7 = r7.colors;
      r9 = r38[10];
      r9 = Reflect.apply(r41, r2, [r9]);
      r9 = r9.useT;
      r35 = Reflect.apply(r9, r2, []);
      r28[5] = r35;
      r9 = r38[11];
      r9 = Reflect.apply(r41, r2, [r9]);
      r9 = r9.useSafeAreaInsets;
      r24 = Reflect.apply(r9, r2, []);
      r10 = r22[3];
      r11 = r10.useMemo;
      r9 = [];
      r9[0] = r8;
      r8 = make30369(r28);
      r14 = Reflect.apply(r11, r2, [r8, r9]);
      r28[6] = r14;
      r33 = {bg: null, panel: null, primary: null, secondary: null, tertiary: null, caption: null, border: null, hover: null, business: null, error: null, errorBg: null, onAccent: null};
      r8 = r7.menuBg;
      r33.bg = r8;
      r8 = r7.cardBg;
      r33.panel = r8;
      r8 = r7.text;
      r33.primary = r8;
      r8 = r7.textSecondary;
      r33.secondary = r8;
      r8 = r7.textMuted;
      r33.tertiary = r8;
      r8 = r7.placeholder;
      r33.caption = r8;
      r8 = r7.border;
      r33.border = r8;
      r8 = r7.surface;
      r33.hover = r8;
      r8 = r7.accent;
      r33.business = r8;
      r8 = r7.errorSoft;
      r33.error = r8;
      r8 = r7.errorSoftBg;
      r33.errorBg = r8;
      r7 = r7.white;
      r33.onAccent = r7;
      r28[7] = r33;
      r30 = r22[4];
      r9 = r30.StyleSheet;
      r8 = r9.create;
      r7 = {backdropWrap: null, card: null, header: null, title: null, crumbBar: null, crumbScroller: null, crumbTrail: null, crumbSeat: null, crumb: null, crumbText: null, driveRow: null, driveTrail: null, driveLabel: null, driveChip: null, driveChipOn: null, driveChipText: null, driveChipTextOn: null, editZone: null, pathRow: null, pathInput: null, goBtn: null, goBtnText: null, content: null, list: null, centered: null, errorBanner: null, errorText: null, retryButton: null, retryButtonText: null, empty: null, row: null, rowFolderAdopted: null, rowName: null, loadingPill: null, footer: null, outlineBtn: null, outlineBtnText: null, eyeZoneOn: null, iconPressed: null, footerGap: null, primaryBtn: null, primaryBtnDisabled: null, primaryBtnText: null, nestedBackdrop: null, nestedCard: null, nestedTitle: null, nestedIn: null, nestedInput: null, nestedActions: null};
      r11 = {flex: 1};
      r7.backdropWrap = r11;
      r11 = {position: "absolute", left: 0, right: 0, bottom: 0, maxHeight: "88%", backgroundColor: null, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 20};
      r12 = r33.bg;
      r11.backgroundColor = r12;
      r7.card = r11;
      r11 = {borderBottomWidth: null, borderBottomColor: null, paddingBottom: 10, marginBottom: 8};
      r12 = r30.StyleSheet;
      r12 = r12.hairlineWidth;
      r11.borderBottomWidth = r12;
      r12 = r33.border;
      r11.borderBottomColor = r12;
      r7.header = r11;
      r11 = {color: null, fontSize: 16, fontWeight: "500", lineHeight: 24, marginBottom: 4};
      r12 = r33.primary;
      r11.color = r12;
      r7.title = r11;
      r11 = {flexDirection: "row", alignItems: "center", minHeight: 32, borderRadius: 8, borderWidth: 1, borderColor: "transparent", paddingHorizontal: 4};
      r7.crumbBar = r11;
      r11 = {flex: 1};
      r7.crumbScroller = r11;
      r11 = {alignItems: "center", paddingVertical: 4};
      r7.crumbTrail = r11;
      r11 = {flexDirection: "row", alignItems: "center", gap: 3, flexShrink: 0};
      r7.crumbSeat = r11;
      r11 = {paddingHorizontal: 3, borderRadius: 4};
      r7.crumb = r11;
      r11 = {color: null, fontSize: 13, fontWeight: "500", lineHeight: 20, maxWidth: 160};
      r12 = r33.tertiary;
      r11.color = r12;
      r7.crumbText = r11;
      r11 = {flexGrow: 0, flexShrink: 0, marginBottom: 6};
      r7.driveRow = r11;
      r11 = {alignItems: "center", gap: 6, paddingVertical: 2};
      r7.driveTrail = r11;
      r11 = {color: null, fontSize: 12, lineHeight: 18, marginRight: 2};
      r12 = r33.caption;
      r11.color = r12;
      r7.driveLabel = r11;
      r11 = {borderWidth: 1, borderColor: null, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4};
      r12 = r33.border;
      r11.borderColor = r12;
      r7.driveChip = r11;
      r11 = {borderColor: null, backgroundColor: null};
      r12 = r33.business;
      r11.borderColor = r12;
      r12 = r33.hover;
      r11.backgroundColor = r12;
      r7.driveChipOn = r11;
      r11 = {color: null, fontSize: 13, fontWeight: "500", lineHeight: 18};
      r12 = r33.secondary;
      r11.color = r12;
      r7.driveChipText = r11;
      r11 = {color: null};
      r12 = r33.business;
      r11.color = r12;
      r7.driveChipTextOn = r11;
      r11 = {width: 28, height: 28, alignItems: "center", justifyContent: "center", borderRadius: 6};
      r7.editZone = r11;
      r11 = {flexDirection: "row", alignItems: "center", gap: 8, flex: 1};
      r7.pathRow = r11;
      r11 = {flex: 1, color: null, fontSize: 13, borderWidth: 1, borderColor: null, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6};
      r12 = r33.primary;
      r11.color = r12;
      r12 = r33.border;
      r11.borderColor = r12;
      r7.pathInput = r11;
      r11 = {backgroundColor: null, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, alignItems: "center", justifyContent: "center"};
      r12 = r33.hover;
      r11.backgroundColor = r12;
      r7.goBtn = r11;
      r11 = {color: null, fontSize: 13};
      r12 = r33.secondary;
      r11.color = r12;
      r7.goBtnText = r11;
      r11 = {flexGrow: 0, flexShrink: 1, minHeight: 180};
      r7.content = r11;
      r11 = {flexGrow: 0, flexShrink: 1};
      r7.list = r11;
      r11 = {paddingVertical: 40, alignItems: "center"};
      r7.centered = r11;
      r11 = {backgroundColor: null, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 6, flexDirection: "row", alignItems: "center"};
      r12 = r33.errorBg;
      r11.backgroundColor = r12;
      r7.errorBanner = r11;
      r11 = {color: null, fontSize: 13, flex: 1};
      r12 = r33.error;
      r11.color = r12;
      r7.errorText = r11;
      r11 = {marginLeft: 8, paddingHorizontal: 8, paddingVertical: 4};
      r7.retryButton = r11;
      r11 = {color: null, fontSize: 13, fontWeight: "600"};
      r12 = r33.business;
      r11.color = r12;
      r7.retryButtonText = r11;
      r11 = {color: null, fontSize: 13, paddingVertical: 24, textAlign: "center"};
      r12 = r33.tertiary;
      r11.color = r12;
      r7.empty = r11;
      r11 = {flexDirection: "row", alignItems: "center", gap: 8, height: 40, borderRadius: 8, paddingHorizontal: 10};
      r7.row = r11;
      r11 = {opacity: 0.6};
      r7.rowFolderAdopted = r11;
      r11 = {flex: 1, minWidth: 0, color: null, fontSize: 14, lineHeight: 20};
      r12 = r33.primary;
      r11.color = r12;
      r7.rowName = r11;
      r11 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, alignItems: "center", justifyContent: "center"};
      r7.loadingPill = r11;
      r11 = {flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8, borderTopWidth: null, borderTopColor: null, paddingTop: 12};
      r12 = r30.StyleSheet;
      r12 = r12.hairlineWidth;
      r11.borderTopWidth = r12;
      r12 = r33.border;
      r11.borderTopColor = r12;
      r7.footer = r11;
      r11 = {borderWidth: 1, borderColor: null, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7, alignItems: "center", justifyContent: "center"};
      r12 = r33.border;
      r11.borderColor = r12;
      r7.outlineBtn = r11;
      r11 = {color: null, fontSize: 13, fontWeight: "500"};
      r12 = r33.secondary;
      r11.color = r12;
      r7.outlineBtnText = r11;
      r11 = {backgroundColor: null};
      r12 = r33.hover;
      r11.backgroundColor = r12;
      r7.eyeZoneOn = r11;
      r11 = {opacity: 0.6};
      r7.iconPressed = r11;
      r11 = {flex: 1};
      r7.footerGap = r11;
      r11 = {backgroundColor: null, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, alignItems: "center", justifyContent: "center", minWidth: 108};
      r12 = r33.business;
      r11.backgroundColor = r12;
      r7.primaryBtn = r11;
      r11 = {opacity: 0.4};
      r7.primaryBtnDisabled = r11;
      r11 = {color: null, fontSize: 13, fontWeight: "500"};
      r12 = r33.onAccent;
      r11.color = r12;
      r7.primaryBtnText = r11;
      r11 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, backgroundColor: null, alignItems: "center", justifyContent: "center"};
      r12 = r38[20];
      r12 = Reflect.apply(r41, r2, [r12]);
      r12 = r12.overlay;
      r12 = r12.dimMedium;
      r11.backgroundColor = r12;
      r7.nestedBackdrop = r11;
      r11 = {width: "86%", backgroundColor: null, borderRadius: 14, borderCurve: "continuous", padding: 18};
      r12 = r33.panel;
      r11.backgroundColor = r12;
      r7.nestedCard = r11;
      r11 = {color: null, fontSize: 15, fontWeight: "500", marginBottom: 6};
      r12 = r33.primary;
      r11.color = r12;
      r7.nestedTitle = r11;
      r11 = {color: null, fontSize: 13, marginBottom: 12};
      r12 = r33.tertiary;
      r11.color = r12;
      r7.nestedIn = r11;
      r11 = {color: null, fontSize: 14, borderWidth: 1, borderColor: null, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8, marginBottom: 14};
      r12 = r33.primary;
      r11.color = r12;
      r12 = r33.border;
      r11.borderColor = r12;
      r7.nestedInput = r11;
      r11 = {flexDirection: "row", justifyContent: "flex-end", gap: 10};
      r7.nestedActions = r11;
      r34 = Reflect.apply(r8, r9, [r7]);
      r28[8] = r34;
      r7 = r10.useState;
      r6 = null;
      r8 = Reflect.apply(r7, r2, [r6]);
      r9 = r8;
      r7 = H.begin(r9);
      r8 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r11 = r7;
      r4 = r11 === r2;
      r37 = void 0;
      if (!(r4)) {
        r37 = r8;
      }
      r28[9] = r37;
      r8 = void 0;
      if (!(r4)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r4 = r3;
        if (!(r3)) {
          r8 = r9;
          r4 = r3;
        }
      }
      r28[10] = r8;
      if (!(r4)) {
        H.close(r7, false);
      }
      r7 = r10.useState;
      r4 = false;
      r8 = Reflect.apply(r7, r2, [r4]);
      r9 = r8;
      r7 = H.begin(r9);
      r8 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r11 = r7;
      r3 = r11 === r2;
      r40 = void 0;
      if (!(r3)) {
        r40 = r8;
      }
      r28[11] = r40;
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r11 = r7;
        r5 = r11 === r2;
        r8 = void 0;
        r3 = r5;
        if (!(r5)) {
          r8 = r9;
          r3 = r5;
        }
      }
      r28[12] = r8;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r10.useState;
      r8 = Reflect.apply(r7, r2, [r6]);
      r9 = r8;
      r7 = H.begin(r9);
      r8 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r11 = r7;
      r3 = r11 === r2;
      r59 = void 0;
      if (!(r3)) {
        r59 = r8;
      }
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r11 = r7;
        r5 = r11 === r2;
        r8 = void 0;
        r3 = r5;
        if (!(r5)) {
          r8 = r9;
          r3 = r5;
        }
      }
      r28[13] = r8;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r10.useState;
      r8 = Reflect.apply(r7, r2, [r4]);
      r9 = r8;
      r7 = H.begin(r9);
      r8 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r11 = r7;
      r3 = r11 === r2;
      r64 = void 0;
      if (!(r3)) {
        r64 = r8;
      }
      r28[14] = r64;
      r8 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r11 = r7;
        r5 = r11 === r2;
        r8 = void 0;
        r3 = r5;
        if (!(r5)) {
          r8 = r9;
          r3 = r5;
        }
      }
      r28[15] = r8;
      if (!(r3)) {
        H.close(r7, false);
      }
      r8 = r10.useState;
      r7 = globalThis;
      r7 = H.globalValue("Set");
      r9 = void 0;
      r70 = r9;
      r7 = Reflect.construct(r7, []);
      r7 = H.isObject(r7) ? r7 : r9;
      r8 = Reflect.apply(r8, r2, [r7]);
      r11 = r8;
      r7 = H.begin(r11);
      r8 = r11;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r8 = r7;
      r3 = r8 === r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r9;
      }
      r28[16] = r8;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r5 = r12 === r2;
        r9 = void 0;
        r3 = r5;
        if (!(r5)) {
          r9 = r11;
          r3 = r5;
        }
      }
      r28[17] = r9;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r10.useState;
      r11 = Reflect.apply(r7, r2, [r6]);
      r9 = r11;
      r7 = H.begin(r9);
      r11 = r9;
      step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
      r12 = r7;
      r3 = r12 === r2;
      r54 = void 0;
      if (!(r3)) {
        r54 = r11;
      }
      r28[18] = r54;
      r53 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r11 = r7;
        r5 = r11 === r2;
        r53 = void 0;
        r3 = r5;
        if (!(r5)) {
          r53 = r9;
          r3 = r5;
        }
      }
      r28[19] = r53;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r10.useState;
      r9 = Reflect.apply(r7, r2, [r6]);
      r11 = r9;
      r7 = H.begin(r11);
      r9 = r11;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r12 = r7;
      r3 = r12 === r2;
      r55 = void 0;
      if (!(r3)) {
        r55 = r9;
      }
      r28[20] = r55;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r5 = r12 === r2;
        r9 = void 0;
        r3 = r5;
        if (!(r5)) {
          r9 = r11;
          r3 = r5;
        }
      }
      r28[21] = r9;
      if (!(r3)) {
        H.close(r7, false);
      }
      r9 = r10.useState;
      r7 = [];
      r9 = Reflect.apply(r9, r2, [r7]);
      r11 = r9;
      r7 = H.begin(r11);
      r9 = r11;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r12 = r7;
      r3 = r12 === r2;
      r51 = void 0;
      if (!(r3)) {
        r51 = r9;
      }
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r5 = r12 === r2;
        r9 = void 0;
        r3 = r5;
        if (!(r5)) {
          r9 = r11;
          r3 = r5;
        }
      }
      r28[22] = r9;
      if (!(r3)) {
        H.close(r7, false);
      }
      r7 = r10.useRef;
      r0 = 0;
      r7 = Reflect.apply(r7, r2, [r0]);
      r28[23] = r7;
      r7 = r10.useRef;
      r7 = Reflect.apply(r7, r2, [r2]);
      r28[24] = r7;
      r7 = r10.useRef;
      r11 = Reflect.apply(r7, r2, [r0]);
      r28[25] = r11;
      r7 = r10.useRef;
      r9 = Reflect.apply(r7, r2, [r0]);
      r7 = r10.useRef;
      r7 = Reflect.apply(r7, r2, [r4]);
      r12 = r38[12];
      r12 = Reflect.apply(r41, r2, [r12]);
      r12 = r12.useWindowSize;
      r12 = Reflect.apply(r12, r2, []);
      r12 = r12.height;
      if (r18) {
        r13 = r7.current;
        if (!(r13)) {
          r11 = r11.current;
          if (!(r11)) {
            r11 = r12;
          }
          r9.current = r11;
        }
      }
      r7.current = r18;
      r7 = r38[13];
      r7 = Reflect.apply(r41, r2, [r7]);
      r7 = r7.useRetryFeedback;
      r7 = Reflect.apply(r7, r2, [r15]);
      r63 = r7.pending;
      r11 = r7.begin;
      r28[26] = r11;
      r16 = r7.finish;
      r28[27] = r16;
      r13 = r10.useCallback;
      r11 = H.scope(r28);
      r11[0] = r2;
      r7 = r22[2];
      r17 = r7.default;
      r12 = make35862(r11);
      r12 = Reflect.apply(r17, r2, [r12]);
      r11[0] = r12;
      r12 = [];
      r12[0] = r15;
      r12[1] = r16;
      r11 = make35863(r11);
      r11 = Reflect.apply(r13, r2, [r11, r12]);
      r28[28] = r11;
      r13 = r10.useEffect;
      r12 = [];
      r12[0] = r18;
      r12[1] = r15;
      r12[2] = r14;
      r12[3] = r11;
      r11 = make30370(r28);
      r11 = Reflect.apply(r13, r2, [r11, r12]);
      r13 = r10.useMemo;
      r12 = [];
      r12[0] = r37;
      r11 = make30371(r28);
      r56 = Reflect.apply(r13, r2, [r11, r12]);
      r28[29] = r56;
      r13 = r10.useMemo;
      r12 = [];
      r12[0] = r37;
      r12[1] = r56;
      r11 = make30372(r28);
      r11 = Reflect.apply(r13, r2, [r11, r12]);
      r28[30] = r11;
      r13 = r10.useMemo;
      r12 = [];
      r12[0] = r37;
      r12[1] = r64;
      r11 = make30373(r28);
      r47 = Reflect.apply(r13, r2, [r11, r12]);
      r11 = make30374(r28);
      r28[31] = r11;
      r11 = make30375(r28);
      r28[32] = r11;
      r11 = r10.useState;
      r12 = Reflect.apply(r11, r2, [r4]);
      r13 = r12;
      r11 = H.begin(r13);
      r12 = r13;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r14 = r11;
      r3 = r14 === r2;
      r44 = void 0;
      if (!(r3)) {
        r44 = r12;
      }
      r28[33] = r44;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r14 = r11;
        r5 = r14 === r2;
        r12 = void 0;
        r3 = r5;
        if (!(r5)) {
          r12 = r13;
          r3 = r5;
        }
      }
      r28[34] = r12;
      if (!(r3)) {
        H.close(r11, false);
      }
      r11 = r10.useState;
      r13 = Reflect.apply(r11, r2, [r6]);
      r12 = r13;
      r11 = H.begin(r12);
      r13 = r12;
      step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
      r14 = r11;
      r3 = r14 === r2;
      r39 = void 0;
      if (!(r3)) {
        r39 = r13;
      }
      r28[35] = r39;
      r25 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r5 = r13 === r2;
        r25 = void 0;
        r3 = r5;
        if (!(r5)) {
          r25 = r12;
          r3 = r5;
        }
      }
      r28[36] = r25;
      if (!(r3)) {
        H.close(r11, false);
      }
      r11 = r10.useState;
      r12 = Reflect.apply(r11, r2, [r4]);
      r13 = r12;
      r11 = H.begin(r13);
      r12 = r13;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r14 = r11;
      r4 = r14 === r2;
      r31 = void 0;
      if (!(r4)) {
        r31 = r12;
      }
      r28[37] = r31;
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r14 = r11;
        r3 = r14 === r2;
        r12 = void 0;
        r4 = r3;
        if (!(r3)) {
          r12 = r13;
          r4 = r3;
        }
      }
      r28[38] = r12;
      if (!(r4)) {
        H.close(r11, false);
      }
      r11 = r10.useState;
      r12 = Reflect.apply(r11, r2, [r0]);
      r13 = r12;
      r11 = H.begin(r13);
      r12 = r13;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r14 = r11;
      r4 = r14 === r2;
      r20 = void 0;
      if (!(r4)) {
        r20 = r12;
      }
      r12 = void 0;
      if (!(r4)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r14 = r11;
        r3 = r14 === r2;
        r12 = void 0;
        r4 = r3;
        if (!(r3)) {
          r12 = r13;
          r4 = r3;
        }
      }
      r28[39] = r12;
      if (!(r4)) {
        H.close(r11, false);
      }
      r13 = r10.useEffect;
      r12 = [];
      r11 = make30379(r28);
      r11 = Reflect.apply(r13, r2, [r11, r12]);
      r12 = r10.useMemo;
      r11 = [];
      r11[0] = r37;
      r11[1] = r55;
      r10 = make30380(r28);
      r42 = Reflect.apply(r12, r2, [r10, r11]);
      r28[40] = r42;
      r4 = !r37;
      r4 = !r4;
      if (!(r4)) {
        r3 = !r42;
        r4 = !r3;
      }
      r36 = H.scope(r28);
      r10 = r7.default;
      r7 = make35874(r36);
      r7 = Reflect.apply(r10, r2, [r7]);
      r36[0] = r7;
      r3 = r37 == r6;
      r45 = void 0;
      if (!(r3)) {
        r45 = r37.path;
      }
      if (!(r45)) {
        r45 = r55;
      }
      if (!(r45)) {
        r45 = "";
      }
      r3 = !r45;
      r46 = !r3;
      if (r46) {
        r7 = r8.has;
        r46 = Reflect.apply(r7, r8, [r45]);
      }
      r7 = r38[17];
      r7 = Reflect.apply(r41, r2, [r7]);
      r8 = r7.useSpringPresence;
      r7 = {fromY: null};
      r9 = r9.current;
      r7.fromY = r9;
      r21 = Reflect.apply(r8, r2, [r18, r7]);
      r7 = r21.mounted;
      if (!(r7)) {
        return r6;
      }
      r29 = make30381(r28);
      r32 = r22[8];
      r9 = r32.jsx;
      r8 = r30.Modal;
      r7 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
      r7.visible = r18;
      r7.onRequestClose = r29;
      r12 = r32.jsxs;
      r11 = r30.KeyboardAvoidingView;
      r10 = {style: null, behavior: "height", enabled: null, children: null};
      r13 = r34.backdropWrap;
      r10.style = r13;
      r3 = r39 === r6;
      r10.enabled = r3;
      r16 = r32.jsx;
      r14 = r22[6];
      r13 = r14.default;
      r15 = r13.View;
      r13 = {style: null, pointerEvents: null, children: null};
      r17 = r30.StyleSheet;
      r19 = r17.absoluteFill;
      r17 = [];
      r17[0] = r19;
      r19 = r21.backdropStyle;
      r17[1] = r19;
      r13.style = r17;
      r17 = "none";
      r19 = r17;
      if (r18) {
        r19 = "auto";
      }
      r13.pointerEvents = r19;
      r19 = null;
      if (r3) {
        r27 = r32.jsx;
        r23 = r38[18];
        r23 = Reflect.apply(r41, r2, [r23]);
        r26 = r23.ModalBackdrop;
        r23 = {onDismiss: null, dim: "dimMedium"};
        r23.onDismiss = r29;
        r19 = Reflect.apply(r27, r2, [r26, r23]);
      }
      r13.children = r19;
      r15 = Reflect.apply(r16, r2, [r15, r13]);
      r13 = [];
      r13[0] = r15;
      r16 = r32.jsxs;
      r14 = r14.default;
      r15 = r14.View;
      r14 = {style: null, onLayout: null, pointerEvents: null, children: null};
      r23 = r34.card;
      r19 = [];
      r19[0] = r23;
      r23 = {paddingBottom: null};
      r24 = r24.bottom;
      r1 = 20;
      r24 = r1 + r24;
      r23.paddingBottom = r24;
      r19[1] = r23;
      r21 = r21.contentStyle;
      r19[2] = r21;
      r14.style = r19;
      r19 = make30382(r28);
      r14.onLayout = r19;
      if (r18) {
        r17 = "box-none";
      }
      r14.pointerEvents = r17;
      r19 = r32.jsxs;
      r18 = r30.View;
      r17 = {style: null, children: null};
      r21 = r34.header;
      r17.style = r21;
      r24 = r32.jsx;
      r29 = r22[7];
      r23 = r29.default;
      r21 = {style: null, children: null};
      r26 = r34.title;
      r21.style = r26;
      r26 = "dir.title";
      r26 = Reflect.apply(r35, r2, [r26]);
      r21.children = r26;
      r23 = Reflect.apply(r24, r2, [r23, r21]);
      r21 = [];
      r21[0] = r23;
      r26 = r32.jsx;
      r24 = r30.View;
      r23 = {style: null, children: null};
      r27 = r34.crumbBar;
      r23.style = r27;
      r3 = r54 === r6;
      r49 = r32.jsxs;
      if (!(r3)) {
        r43 = r30.View;
        r27 = {style: null, children: null};
        r48 = r34.pathRow;
        r27.style = r48;
        r52 = r32.jsx;
        r48 = r22[5];
        r50 = r48.default;
        r48 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoFocus: true, autoCapitalize: "none", autoCorrect: false, returnKeyType: "go", onSubmitEditing: null};
        r57 = r34.pathInput;
        r48.style = r57;
        r48.value = r54;
        r48.onChangeText = r53;
        r53 = "/path/to/dir";
        r54 = "\\";
        if (!(!(r56 === r54))) {
          r53 = "C:\\path\\to\\dir";
        }
        r54 = make30377(r28);
        r48.placeholder = r53;
        r53 = r33.caption;
        r48.placeholderTextColor = r53;
        r48.onSubmitEditing = r54;
        r50 = Reflect.apply(r52, r2, [r50, r48]);
        r48 = [];
        r48[0] = r50;
        r53 = r32.jsx;
        r52 = r30.Pressable;
        r50 = {style: null, onPress: null, disabled: null, children: null};
        r56 = r34.goBtn;
        r50.style = r56;
        r50.onPress = r54;
        r50.disabled = r40;
        r57 = r32.jsx;
        r56 = r29.default;
        r54 = {style: null, children: null};
        r58 = r34.goBtnText;
        r54.style = r58;
        r58 = "dir.go";
        r58 = Reflect.apply(r35, r2, [r58]);
        r54.children = r58;
        r54 = Reflect.apply(r57, r2, [r56, r54]);
        r50.children = r54;
        r50 = Reflect.apply(r53, r2, [r52, r50]);
        r48[1] = r50;
        r27.children = r48;
        r27 = Reflect.apply(r49, r2, [r43, r27]);
      } else {
        r54 = make30376(r28);
        r48 = r32.Fragment;
        r52 = r32.jsx;
        r50 = r30.ScrollView;
        r43 = {horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: null, style: null, children: null};
        r53 = r34.crumbTrail;
        r43.contentContainerStyle = r53;
        r53 = r34.crumbScroller;
        r43.style = r53;
        r53 = r38[15];
        r53 = Reflect.apply(r41, r2, [r53]);
        r56 = r53.crumbsOf;
        r53 = "misc.directory.home";
        r53 = Reflect.apply(r35, r2, [r53]);
        r57 = Reflect.apply(r56, r2, [r37, r53]);
        r56 = r57.map;
        r53 = make30383(r28);
        r53 = Reflect.apply(r56, r57, [r53]);
        r43.children = r53;
        r43 = Reflect.apply(r52, r2, [r50, r43]);
        r50 = [];
        r50[0] = r43;
        r53 = r32.jsx;
        r52 = r30.Pressable;
        r43 = {style: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r56 = r34.editZone;
        r43.style = r56;
        r43.disabled = r40;
        r56 = "dir.manualA11y";
        r56 = Reflect.apply(r35, r2, [r56]);
        r43.accessibilityLabel = r56;
        r43.onPress = r54;
        r57 = r32.jsx;
        r54 = r38[19];
        r54 = Reflect.apply(r41, r2, [r54]);
        r56 = r54.IconEditOutline16;
        r54 = {size: 16, color: null};
        r58 = r33.secondary;
        r54.color = r58;
        r54 = Reflect.apply(r57, r2, [r56, r54]);
        r43.children = r54;
        r43 = Reflect.apply(r53, r2, [r52, r43]);
        r50[1] = r43;
        r54 = r32.jsx;
        r53 = r30.Pressable;
        r52 = {style: null, accessibilityRole: "switch", accessibilityState: null, accessibilityLabel: null, hitSlop: 6, onPress: null, children: null};
        r43 = make30384(r28);
        r52.style = r43;
        r43 = {checked: null};
        r43.checked = r64;
        r52.accessibilityState = r43;
        r43 = "dir.showHidden";
        r43 = Reflect.apply(r35, r2, [r43]);
        r52.accessibilityLabel = r43;
        r43 = make30385(r28);
        r52.onPress = r43;
        r58 = r32.jsx;
        r57 = r30.View;
        r56 = {style: null, children: null};
        r43 = {width: 16, height: 16, alignItems: "center", justifyContent: "center"};
        r56.style = r43;
        r62 = r32.jsx;
        r43 = r38[17];
        r43 = Reflect.apply(r41, r2, [r43]);
        r61 = r43.SpringSwap;
        r43 = "off";
        if (r64) {
          r43 = "on";
        }
        r60 = {token: null, children: null};
        r60.token = r43;
        r66 = r32.jsx;
        r43 = r38[19];
        r43 = Reflect.apply(r41, r2, [r43]);
        if (!(r64)) {
          r65 = r43.IconEyeClosedOutline16;
          r64 = {size: 16, color: null};
          r67 = r33.tertiary;
          r64.color = r67;
          r64 = Reflect.apply(r66, r2, [r65, r64]);
        } else {
          r65 = r43.IconEyeOutline16;
          r43 = {size: 16, color: null};
          r67 = r33.primary;
          r43.color = r67;
          r64 = Reflect.apply(r66, r2, [r65, r43]);
        }
        r43 = {children: null};
        r60.children = r64;
        r60 = Reflect.apply(r62, r2, [r61, r60]);
        r56.children = r60;
        r56 = Reflect.apply(r58, r2, [r57, r56]);
        r52.children = r56;
        r52 = Reflect.apply(r54, r2, [r53, r52]);
        r50[2] = r52;
        r43.children = r50;
        r27 = Reflect.apply(r49, r2, [r48, r43]);
      }
      r23.children = r27;
      r23 = Reflect.apply(r26, r2, [r24, r23]);
      r21[1] = r23;
      r17.children = r21;
      r18 = Reflect.apply(r19, r2, [r18, r17]);
      r17 = [];
      r17[0] = r18;
      r18 = null;
      if (r3) {
        r23 = r32.jsxs;
        r21 = r30.View;
        r19 = {style: null, children: null};
        r24 = r34.content;
        r19.style = r24;
        r24 = r51.length;
        r1 = 1;
        r3 = r24 > r1;
        r26 = null;
        if (r3) {
          r43 = r32.jsxs;
          r27 = r30.ScrollView;
          r24 = {horizontal: true, showsHorizontalScrollIndicator: false, style: null, contentContainerStyle: null, children: null};
          r48 = r34.driveRow;
          r24.style = r48;
          r48 = r34.driveTrail;
          r24.contentContainerStyle = r48;
          r50 = r32.jsx;
          r49 = r29.default;
          r48 = {style: null, children: null};
          r52 = r34.driveLabel;
          r48.style = r52;
          r52 = "dir.drivesLabel";
          r52 = Reflect.apply(r35, r2, [r52]);
          r48.children = r52;
          r49 = Reflect.apply(r50, r2, [r49, r48]);
          r48 = [];
          r48[0] = r49;
          r50 = r51.map;
          r49 = make30386(r28);
          r49 = Reflect.apply(r50, r51, [r49]);
          r48[1] = r49;
          r24.children = r48;
          r26 = Reflect.apply(r43, r2, [r27, r24]);
        }
        r24 = [];
        r24[0] = r26;
        r43 = r32.jsx;
        r27 = r30.FlatList;
        r26 = {style: null, showsVerticalScrollIndicator: false, data: null, keyExtractor: null, ListHeaderComponent: null, renderItem: null};
        r48 = r34.list;
        r26.style = r48;
        r26.data = r47;
        r48 = make30387(r2);
        r26.keyExtractor = r48;
        r49 = r32.jsxs;
        r48 = r32.Fragment;
        r51 = null;
        if (r40) {
          r51 = null;
          if (!(r37)) {
            r53 = r32.jsx;
            r52 = r30.View;
            r50 = {style: null, children: null};
            r54 = r34.centered;
            r50.style = r54;
            r57 = r32.jsx;
            r56 = r30.ActivityIndicator;
            r54 = {color: null};
            r58 = r33.business;
            r54.color = r58;
            r54 = Reflect.apply(r57, r2, [r56, r54]);
            r50.children = r54;
            r51 = Reflect.apply(r53, r2, [r52, r50]);
          }
        }
        r50 = [];
        r50[0] = r51;
        r51 = null;
        if (r59) {
          r54 = r32.jsxs;
          r53 = r30.View;
          r52 = {style: null, children: null};
          r56 = r34.errorBanner;
          r52.style = r56;
          r58 = r32.jsx;
          r57 = r29.default;
          r56 = {style: null, children: null};
          r60 = r34.errorText;
          r56.style = r60;
          r56.children = r59;
          r57 = Reflect.apply(r58, r2, [r57, r56]);
          r56 = [];
          r56[0] = r57;
          r59 = r32.jsx;
          r58 = r30.Pressable;
          r57 = {style: null, disabled: null, accessibilityRole: "button", accessibilityState: null, onPress: null, children: null};
          r60 = r34.retryButton;
          r57.style = r60;
          r57.disabled = r40;
          r60 = {busy: null, disabled: null};
          r60.busy = r63;
          r60.disabled = r40;
          r57.accessibilityState = r60;
          r60 = make30388(r28);
          r57.onPress = r60;
          r62 = r32.jsx;
          r61 = r29.default;
          r60 = {style: null, children: null};
          r64 = r34.retryButtonText;
          r60.style = r64;
          if (!(r63)) {
            r63 = "dir.retry";
            r63 = Reflect.apply(r35, r2, [r63]);
          } else {
            r64 = "common.retrying";
            r63 = Reflect.apply(r35, r2, [r64]);
          }
          r60.children = r63;
          r60 = Reflect.apply(r62, r2, [r61, r60]);
          r57.children = r60;
          r57 = Reflect.apply(r59, r2, [r58, r57]);
          r56[1] = r57;
          r52.children = r56;
          r51 = Reflect.apply(r54, r2, [r53, r52]);
        }
        r50[1] = r51;
        r51 = null;
        if (!(r37)) {
          r51 = null;
          if (r55) {
            r54 = r32.jsx;
            r53 = r29.default;
            r52 = {style: null, children: null};
            r57 = r34.empty;
            r56 = [];
            r56[0] = r57;
            r57 = {color: null};
            r58 = r33.secondary;
            r57.color = r58;
            r56[1] = r57;
            r52.style = r56;
            r56 = {path: null};
            r56.path = r55;
            r55 = "dir.browseUnavailable";
            r55 = Reflect.apply(r35, r2, [r55, r56]);
            r52.children = r55;
            r51 = Reflect.apply(r54, r2, [r53, r52]);
          }
        }
        r50[2] = r51;
        r51 = null;
        if (!(r40)) {
          r51 = null;
          if (r37) {
            r47 = r47.length;
            r51 = null;
            if (!(!(r47 === r0))) {
              r53 = r32.jsx;
              r52 = r29.default;
              r47 = {style: null, children: null};
              r54 = r34.empty;
              r47.style = r54;
              r54 = "dir.empty";
              r54 = Reflect.apply(r35, r2, [r54]);
              r47.children = r54;
              r51 = Reflect.apply(r53, r2, [r52, r47]);
            }
          }
        }
        r47 = {children: null};
        r50[3] = r51;
        r47.children = r50;
        r47 = Reflect.apply(r49, r2, [r48, r47]);
        r26.ListHeaderComponent = r47;
        r47 = make30389(r28);
        r26.renderItem = r47;
        r26 = Reflect.apply(r43, r2, [r27, r26]);
        r24[1] = r26;
        r26 = null;
        if (r40) {
          r26 = null;
          if (r37) {
            r47 = r32.jsx;
            r43 = r30.View;
            r27 = {style: null, children: null};
            r48 = r34.loadingPill;
            r27.style = r48;
            r50 = r32.jsx;
            r49 = r30.ActivityIndicator;
            r48 = {size: "small", color: null};
            r51 = r33.business;
            r48.color = r51;
            r48 = Reflect.apply(r50, r2, [r49, r48]);
            r27.children = r48;
            r26 = Reflect.apply(r47, r2, [r43, r27]);
          }
        }
        r24[2] = r26;
        r19.children = r24;
        r18 = Reflect.apply(r23, r2, [r21, r19]);
      }
      r17[1] = r18;
      r21 = r32.jsxs;
      r19 = r30.View;
      r18 = {style: null, children: null};
      r23 = r34.footer;
      r18.style = r23;
      r27 = r32.jsx;
      r24 = r30.Pressable;
      r23 = {style: null, disabled: null, onPress: null, children: null};
      r26 = r34.outlineBtn;
      r23.style = r26;
      r26 = !r4;
      if (r4) {
        r26 = r40;
      }
      r23.disabled = r26;
      r26 = make30390(r28);
      r23.onPress = r26;
      r47 = r32.jsx;
      r43 = r29.default;
      r40 = {style: null, children: null};
      r26 = r34.outlineBtnText;
      r40.style = r26;
      r26 = "dir.newFolder";
      r48 = Reflect.apply(r35, r2, [r26]);
      r40.children = r48;
      r40 = Reflect.apply(r47, r2, [r43, r40]);
      r23.children = r40;
      r24 = Reflect.apply(r27, r2, [r24, r23]);
      r23 = [];
      r23[0] = r24;
      r40 = r32.jsx;
      r27 = r30.View;
      r24 = {style: null};
      r43 = r34.footerGap;
      r24.style = r43;
      r24 = Reflect.apply(r40, r2, [r27, r24]);
      r23[1] = r24;
      r43 = r32.jsx;
      r27 = r30.Pressable;
      r24 = {style: null, disabled: null, onPress: null, children: null};
      r40 = r34.outlineBtn;
      r24.style = r40;
      r24.disabled = r44;
      r40 = make30391(r28);
      r24.onPress = r40;
      r49 = r32.jsx;
      r48 = r29.default;
      r47 = {style: null, children: null};
      r40 = r34.outlineBtnText;
      r47.style = r40;
      r40 = "host.cancel";
      r50 = Reflect.apply(r35, r2, [r40]);
      r47.children = r50;
      r47 = Reflect.apply(r49, r2, [r48, r47]);
      r24.children = r47;
      r24 = Reflect.apply(r43, r2, [r27, r24]);
      r23[2] = r24;
      r43 = r32.jsx;
      r27 = r30.Pressable;
      r24 = r34.primaryBtn;
      r47 = [];
      r47[0] = r24;
      r48 = !r45;
      if (r45) {
        r48 = r46;
      }
      if (!(r48)) {
        r48 = r44;
      }
      if (r48) {
        r48 = r34.primaryBtnDisabled;
      }
      r24 = {style: null, disabled: null, onPress: null, children: null};
      r47[1] = r48;
      r24.style = r47;
      r47 = !r45;
      if (r45) {
        r47 = r46;
      }
      if (!(r47)) {
        r47 = r44;
      }
      r45 = make30378(r28);
      r24.disabled = r47;
      r24.onPress = r45;
      r47 = r32.jsx;
      if (!(r44)) {
        r45 = r29.default;
        r44 = {style: null, children: null};
        r48 = r34.primaryBtnText;
        r44.style = r48;
        if (!(r46)) {
          r46 = "dir.add";
          r46 = Reflect.apply(r35, r2, [r46]);
        } else {
          r48 = "dir.adopted";
          r46 = Reflect.apply(r35, r2, [r48]);
        }
        r44.children = r46;
        r44 = Reflect.apply(r47, r2, [r45, r44]);
      } else {
        r46 = r30.ActivityIndicator;
        r45 = {size: "small", color: null};
        r48 = r33.onAccent;
        r45.color = r48;
        r44 = Reflect.apply(r47, r2, [r46, r45]);
      }
      r24.children = r44;
      r24 = Reflect.apply(r43, r2, [r27, r24]);
      r23[3] = r24;
      r18.children = r23;
      r18 = Reflect.apply(r21, r2, [r19, r18]);
      r17[2] = r18;
      r14.children = r17;
      r14 = Reflect.apply(r16, r2, [r15, r14]);
      r13[1] = r14;
      r14 = null;
      if (!(r39 === r14)) {
        r17 = r32.jsx;
        r16 = r30.Pressable;
        r15 = {style: null, onPress: null, children: null};
        r19 = r34.nestedBackdrop;
        r18 = [];
        r18[0] = r19;
        r19 = {paddingBottom: null};
        r19.paddingBottom = r20;
        r18[1] = r19;
        r15.style = r18;
        r18 = make30392(r28);
        r15.onPress = r18;
        r20 = r32.jsxs;
        r19 = r30.Pressable;
        r18 = {style: null, onPress: null, children: null};
        r21 = r34.nestedCard;
        r18.style = r21;
        r21 = make30393(r2);
        r18.onPress = r21;
        r24 = r32.jsx;
        r23 = r29.default;
        r21 = {style: null, children: null};
        r27 = r34.nestedTitle;
        r21.style = r27;
        r26 = Reflect.apply(r35, r2, [r26]);
        r21.children = r26;
        r23 = Reflect.apply(r24, r2, [r23, r21]);
        r21 = [];
        r21[0] = r23;
        r26 = r32.jsx;
        r24 = r29.default;
        r23 = {style: null, children: null};
        r27 = r34.nestedIn;
        r23.style = r27;
        if (!(r37)) {
          r4 = r42 == r6;
          r27 = void 0;
          if (!(r4)) {
            r27 = r42.parent;
          }
          if (!(!(r27 == r6))) {
            r27 = "";
          }
        } else {
          r38 = r38[15];
          r38 = Reflect.apply(r41, r2, [r38]);
          r38 = r38.basenameOf;
          r37 = r37.path;
          r27 = Reflect.apply(r38, r2, [r37]);
        }
        r36 = make35875(r36);
        r37 = {name: null};
        r37.name = r27;
        r27 = "dir.newFolderIn";
        r27 = Reflect.apply(r35, r2, [r27, r37]);
        r23.children = r27;
        r23 = Reflect.apply(r26, r2, [r24, r23]);
        r21[1] = r23;
        r24 = r32.jsx;
        r22 = r22[5];
        r23 = r22.default;
        r22 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoFocus: true, autoCapitalize: "none", returnKeyType: "done", onSubmitEditing: null};
        r26 = r34.nestedInput;
        r22.style = r26;
        r22.value = r39;
        r22.onChangeText = r25;
        r25 = "dir.newFolderPlaceholder";
        r25 = Reflect.apply(r35, r2, [r25]);
        r22.placeholder = r25;
        r25 = r33.caption;
        r22.placeholderTextColor = r25;
        r22.onSubmitEditing = r36;
        r22 = Reflect.apply(r24, r2, [r23, r22]);
        r21[2] = r22;
        r24 = r32.jsxs;
        r23 = r30.View;
        r22 = {style: null, children: null};
        r25 = r34.nestedActions;
        r22.style = r25;
        r27 = r32.jsx;
        r26 = r30.Pressable;
        r25 = {style: null, disabled: null, onPress: null, children: null};
        r37 = r34.outlineBtn;
        r25.style = r37;
        r25.disabled = r31;
        r28 = make30394(r28);
        r25.onPress = r28;
        r38 = r32.jsx;
        r37 = r29.default;
        r28 = {style: null, children: null};
        r41 = r34.outlineBtnText;
        r28.style = r41;
        r40 = Reflect.apply(r35, r2, [r40]);
        r28.children = r40;
        r28 = Reflect.apply(r38, r2, [r37, r28]);
        r25.children = r28;
        r26 = Reflect.apply(r27, r2, [r26, r25]);
        r25 = [];
        r25[0] = r26;
        r28 = r32.jsx;
        r27 = r30.Pressable;
        r26 = r34.primaryBtn;
        r37 = [];
        r37[0] = r26;
        r38 = r31;
        if (r31) {
          r38 = r34.primaryBtnDisabled;
        }
        r26 = {style: null, disabled: null, onPress: null, children: null};
        r37[1] = r38;
        r26.style = r37;
        r37 = r31;
        if (!(r37)) {
          r38 = r39.trim;
          r38 = Reflect.apply(r38, r39, []);
          r37 = !r38;
        }
        r26.disabled = r37;
        r26.onPress = r36;
        r32 = r32.jsx;
        if (!(r31)) {
          r31 = r29.default;
          r29 = {style: null, children: null};
          r34 = r34.primaryBtnText;
          r29.style = r34;
          r34 = "dir.create";
          r34 = Reflect.apply(r35, r2, [r34]);
          r29.children = r34;
          r29 = Reflect.apply(r32, r2, [r31, r29]);
        } else {
          r31 = r30.ActivityIndicator;
          r30 = {size: "small", color: null};
          r33 = r33.onAccent;
          r30.color = r33;
          r29 = Reflect.apply(r32, r2, [r31, r30]);
        }
        r26.children = r29;
        r26 = Reflect.apply(r28, r2, [r27, r26]);
        r25[1] = r26;
        r22.children = r25;
        r22 = Reflect.apply(r24, r2, [r23, r22]);
        r21[3] = r22;
        r18.children = r21;
        r18 = Reflect.apply(r20, r2, [r19, r18]);
        r15.children = r18;
        r14 = Reflect.apply(r17, r2, [r16, r15]);
      }
      r13[2] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r2, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r2, [r8, r7]);
      return r7;
    }, env);
  }

  // F30369
  function make30369(env) {
    return H.capture(function fn30369() {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[3];
      const value2 = Reflect.apply(get_from, global_Array, [value]);
      const get_sort = value2.sort;
      const value3 = Reflect.apply(get_sort, value2, []);
      const get_join = value3.join;
      return Reflect.apply(get_join, value3, ["\u0000"]);
    }, env);
  }

  // F30370
  function make30370(env) {
    return H.capture(function fn30370() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r4 = r5[0];
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r6 = r5[23];
      r4 = r6.current;
      r0 = 1;
      r4 = r4 + r0;
      r6.current = r4;
      r4 = r5[10];
      r2 = null;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r5[15];
      r3 = false;
      r4 = Reflect.apply(r4, r1, [r3]);
      r4 = r5[19];
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r5[21];
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r5[34];
      r4 = Reflect.apply(r4, r1, [r3]);
      r7 = r5[17];
      r4 = globalThis;
      r9 = H.globalValue("Set");
      r10 = r5[6];
      if (!(r10)) {
        r6 = [];
      } else {
        r8 = r10.split;
        r4 = "\u0000";
        r6 = Reflect.apply(r8, r10, [r4]);
      }
      r4 = H.scope(env);
      r8 = void 0;
      r12 = r8;
      r11 = r6;
      r6 = Reflect.construct(r9, [r11]);
      r6 = H.isObject(r6) ? r6 : r8;
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r5[22];
      r6 = [];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r5[28];
      r6 = Reflect.apply(r6, r1, []);
      r3 = true;
      r4[0] = r3;
      r6 = r5[1];
      r5 = r6.workspaces;
      r8 = Reflect.apply(r5, r6, []);
      r7 = r8.then;
      r5 = make35864(r4);
      r8 = Reflect.apply(r7, r8, [r5]);
      r7 = r8.catch;
      r5 = make35865(r1);
      r5 = Reflect.apply(r7, r8, [r5]);
      r5 = r6.directoryRoots;
      r7 = Reflect.apply(r5, r6, []);
      r6 = r7.then;
      r5 = make35866(r4);
      r7 = Reflect.apply(r6, r7, [r5]);
      r6 = r7.catch;
      r5 = make35867(r1);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4 = make35868(r4);
      return r4;
    }, env);
  }

  // F30371
  function make30371(env) {
    return H.capture(function fn30371() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = env;
      r1 = r0[9];
      r3 = "/";
      r0 = r3;
      if (r1) {
        r4 = r1.home;
        r2 = r4.includes;
        r1 = "\\";
        r2 = Reflect.apply(r2, r4, [r1]);
        r0 = r3;
        if (r2) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F30372
  function make30372(env) {
    return H.capture(function fn30372() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[9];
      if (!(r1)) {
        r0 = "";
        return r0;
      }
      r2 = r1.path;
      r0 = r2.endsWith;
      r3 = r3[29];
      r0 = Reflect.apply(r0, r2, [r3]);
      r1 = r1.path;
      if (!(r0)) {
        r0 = globalThis;
        r0 = H.globalValue("HermesInternal");
        r2 = r0.concat;
        r0 = "";
        r0 = Reflect.apply(r2, r0, [r1, r3]);
      } else {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F30373
  function make30373(env) {
    return H.capture(function fn30373() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = env;
      r1 = r0[9];
      if (!(r1)) {
        r2 = [];
        return r2;
      }
      r2 = r1.entries;
      r1 = r2.filter;
      r0 = make35869(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F30374 · navigateTo
  function make30374(env) {
    return H.capture(function navigateTo(arg1) {
    }, env);
  }

  // F30375 · closeEditor
  function make30375(env) {
    return H.capture(function closeEditor() {
    }, env);
  }

  // F30376 · openEditor
  function make30376(env) {
    return H.capture(function openEditor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[19];
      r1 = r3[9];
      if (!(r1)) {
        r5 = r3[29];
        r1 = "/";
        r4 = "\\";
        if (!(!(r5 === r4))) {
          r1 = "C:\\";
        }
      } else {
        r1 = r3[30];
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F30377 · submitPath
  function make30377(env) {
    return H.capture(function submitPath() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = env.p;
      r6 = r3[0];
      r4 = r3[1];
      r3 = r4[15];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r5 = r3.normalizeTypedPath;
      r3 = r2[18];
      if (!(r3)) {
        r3 = "";
      }
      r3 = Reflect.apply(r5, r0, [r3]);
      if (!(r3)) {
        return r0;
      }
      r5 = r2[32];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r2[19];
      r1 = null;
      r5 = Reflect.apply(r5, r0, [r1]);
      r5 = r2[21];
      r4 = r4[15];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.isAbsolutePath;
      r6 = Reflect.apply(r4, r0, [r3]);
      r4 = null;
      if (r6) {
        r4 = r3;
      }
      r4 = Reflect.apply(r5, r0, [r4]);
      r2 = r2[28];
      r2 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F30378 · adopt
  function make30378(env) {
    return H.capture(function adopt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[9];
      r2 = null;
      r1 = r4 == r2;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4.path;
      }
      if (!(r5)) {
        r5 = r3[20];
      }
      if (!(r5)) {
        r5 = "";
      }
      if (r5) {
        r4 = r3[33];
        if (!(r4)) {
          r4 = r3[34];
          r1 = true;
          r4 = Reflect.apply(r4, r0, [r1]);
          r4 = r3[4];
          if (!(r4 == r2)) {
            r4 = Reflect.apply(r4, r0, [r5]);
          }
          r3 = r3[2];
          r3 = Reflect.apply(r3, r0, []);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F30379
  function make30379(env) {
    return H.capture(function fn30379() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[4];
      const get_Keyboard = value.Keyboard;
      const get_addListener = get_Keyboard.addListener;
      const value2 = make35870(env);
      const value3 = Reflect.apply(get_addListener, get_Keyboard, ["keyboardDidShow", value2]);
      scope[0] = value3;
      const get_Keyboard2 = value.Keyboard;
      const get_addListener2 = get_Keyboard2.addListener;
      const value4 = make35871(env);
      const value5 = Reflect.apply(get_addListener2, get_Keyboard2, ["keyboardDidHide", value4]);
      scope[1] = value5;
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = value7[16];
      const value9 = value6(value8);
      const get_subscribeKeyboardDockSettled = value9.subscribeKeyboardDockSettled;
      const value10 = make35872(env);
      const value11 = get_subscribeKeyboardDockSettled(value10);
      scope[2] = value11;
      return make35873(scope);
    }, env);
  }

  // F30380
  function make30380(env) {
    return H.capture(function fn30380() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[9];
      r1 = null;
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.splitTargetPath;
        r2 = r2[20];
        if (!(r2)) {
          r2 = "";
        }
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F30381 · dismissBrowser
  function make30381(env) {
    return H.capture(function dismissBrowser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[35];
      r1 = null;
      if (!(!(r3 === r1))) {
        r3 = r2[33];
        if (!(r3)) {
          r3 = r2[37];
          if (!(r3)) {
            r3 = r2[2];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
          }
        }
        r0 = void 0;
        return r0;
      }
      r3 = r2[37];
      if (!(r3)) {
        r2 = r2[36];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30382 · onLayout
  function make30382(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[18];
      r0 = null;
      if (!(!(r1 === r0))) {
        r1 = r2[35];
        if (!(!(r1 === r0))) {
          r1 = arg1;
          r2 = r2[25];
          r1 = r1.nativeEvent;
          r1 = r1.layout;
          r1 = r1.height;
          r2.current = r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30383
  function make30383(env) {
    return H.capture(function fn30383(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r14 = env;
      r12 = H.scope(env);
      r2 = arg1;
      r12[0] = r2;
      r10 = env.p;
      r11 = r10[8];
      r5 = r11.jsxs;
      r7 = r10[4];
      r4 = r7.View;
      r3 = {style: null, children: null};
      r13 = r14[8];
      r6 = r13.crumbSeat;
      r3.style = r6;
      r0 = 0;
      r6 = arg2;
      r1 = r6 > r0;
      r8 = null;
      if (r1) {
        r15 = r11.jsx;
        r9 = r10[0];
        r6 = r10[1];
        r6 = r6[19];
        r1 = void 0;
        r6 = Reflect.apply(r9, r1, [r6]);
        r9 = r6.IconChevronRightOutline14;
        r6 = {size: 14, color: null};
        r16 = r14[7];
        r16 = r16.tertiary;
        r6.color = r16;
        r8 = Reflect.apply(r15, r1, [r9, r6]);
      }
      r6 = [];
      r6[0] = r8;
      r9 = r11.jsx;
      r8 = r7.Pressable;
      r7 = {style: null, disabled: null, onPress: null, children: null};
      r15 = r13.crumb;
      r7.style = r15;
      r14 = r14[11];
      r7.disabled = r14;
      r12 = make35876(r12);
      r7.onPress = r12;
      r12 = r11.jsx;
      r10 = r10[7];
      r11 = r10.default;
      r10 = {style: null, numberOfLines: 1, children: null};
      r13 = r13.crumbText;
      r10.style = r13;
      r13 = r2.label;
      r10.children = r13;
      r1 = void 0;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.path;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F30384 · style
  function make30384(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r2 = r3[8];
      r4 = r2.editZone;
      r0 = [];
      r0[0] = r4;
      r3 = r3[14];
      if (r3) {
        r3 = r2.eyeZoneOn;
      }
      r0[1] = r3;
      if (r1) {
        r1 = r2.iconPressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F30385 · onPress
  function make30385(env) {
    return H.capture(function onPress() {
      const value = env[15];
      const value2 = make35877(void 0);
      return value(value2);
    }, env);
  }

  // F30386
  function make30386(env) {
    return H.capture(function fn30386(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r9 = H.scope(env);
      r2 = arg1;
      r9[0] = r2;
      r7 = env.p;
      r4 = r7[0];
      r3 = r7[1];
      r3 = r3[15];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.driveRootOfPath;
      r5 = r6[9];
      r1 = null;
      r1 = r5 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r5.path;
      }
      if (!(r3)) {
        r3 = "";
      }
      r4 = Reflect.apply(r4, r0, [r3]);
      r5 = r2.path;
      r3 = r5.toUpperCase;
      r3 = Reflect.apply(r3, r5, []);
      r10 = r4 === r3;
      r8 = r7[8];
      r5 = r8.jsx;
      r3 = r7[4];
      r4 = r3.Pressable;
      r3 = {disabled: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, onPress: null, children: null};
      r11 = r6[11];
      r3.disabled = r11;
      r11 = {selected: null};
      r11.selected = r10;
      r3.accessibilityState = r11;
      r12 = r6[5];
      r11 = "dir.drivesLabel";
      r15 = Reflect.apply(r12, r0, [r11]);
      r14 = r2.name;
      r11 = globalThis;
      r11 = H.globalValue("HermesInternal");
      r13 = r11.concat;
      r12 = " ";
      r11 = "";
      r11 = Reflect.apply(r13, r11, [r15, r12, r14]);
      r3.accessibilityLabel = r11;
      r6 = r6[8];
      r12 = r6.driveChip;
      r11 = [];
      r11[0] = r12;
      r12 = r10;
      if (r10) {
        r12 = r6.driveChipOn;
      }
      r11[1] = r12;
      r3.style = r11;
      r9 = make35878(r9);
      r3.onPress = r9;
      r8 = r8.jsx;
      r7 = r7[7];
      r7 = r7.default;
      r11 = r6.driveChipText;
      r9 = [];
      r9[0] = r11;
      if (r10) {
        r10 = r6.driveChipTextOn;
      }
      r6 = {style: null, numberOfLines: 1, children: null};
      r9[1] = r10;
      r6.style = r9;
      r9 = r2.name;
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r2 = r2.path;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F30387 · keyExtractor
  function make30387(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.path;
    }, env);
  }

  // F30388 · onPress
  function make30388(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[26];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r2 = r1[28];
        r1 = r1[24];
        r1 = r1.current;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F30389 · renderItem
  function make30389(env) {
    return H.capture(function renderItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r13 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r12 = r1.item;
      r5[0] = r12;
      r0 = void 0;
      r5[1] = r0;
      r3 = r13[16];
      r2 = r3.has;
      r1 = r12.path;
      r9 = Reflect.apply(r2, r3, [r1]);
      r5[1] = r9;
      r10 = env.p;
      r7 = r10[8];
      r3 = r7.jsxs;
      r4 = r10[4];
      r2 = r4.Pressable;
      r1 = {style: null, onPress: null, children: null};
      r6 = make35879(r5);
      r1.style = r6;
      r5 = make35880(r5);
      r1.onPress = r5;
      r14 = r7.jsx;
      r11 = r4.View;
      r5 = r9;
      if (r5) {
        r4 = r13[8];
        r5 = r4.rowFolderAdopted;
      }
      r4 = {style: null, children: null};
      r4.style = r5;
      r17 = r7.jsx;
      r6 = r10[0];
      r5 = r10[1];
      r8 = r5[19];
      r8 = Reflect.apply(r6, r0, [r8]);
      r16 = r8.IconFolderClose16;
      r19 = r13[7];
      if (!(r9)) {
        r18 = r19.tertiary;
        r8 = r19;
      } else {
        r18 = r19.business;
        r8 = r19;
      }
      r15 = {size: 16, color: null};
      r15.color = r18;
      r15 = Reflect.apply(r17, r0, [r16, r15]);
      r4.children = r15;
      r11 = Reflect.apply(r14, r0, [r11, r4]);
      r4 = [];
      r4[0] = r11;
      r11 = r7.jsx;
      r10 = r10[7];
      r10 = r10.default;
      r13 = r13[8];
      r14 = r13.rowName;
      r13 = [];
      r13[0] = r14;
      if (!(r9)) {
        r15 = r8.primary;
      } else {
        r15 = r8.business;
      }
      r9 = {style: null, numberOfLines: 1, children: null};
      r14 = {color: null};
      r14.color = r15;
      r13[1] = r14;
      r9.style = r13;
      r12 = r12.name;
      r9.children = r12;
      r9 = Reflect.apply(r11, r0, [r10, r9]);
      r4[1] = r9;
      r7 = r7.jsx;
      r5 = r5[19];
      r5 = Reflect.apply(r6, r0, [r5]);
      r6 = r5.IconChevronRightOutline14;
      r5 = {size: 14, color: null};
      r8 = r8.tertiary;
      r5.color = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r4[2] = r5;
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F30390 · onPress
  function make30390(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[36];
      r6 = r4[9];
      r5 = "";
      r2 = r5;
      if (!(r6)) {
        r6 = r4[40];
        r0 = null;
        r1 = r6 == r0;
        r4 = void 0;
        if (!(r1)) {
          r4 = r6.name;
        }
        if (!(!(r4 == r0))) {
          r4 = r5;
        }
        r2 = r4;
      }
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F30391 · onPress
  function make30391(env) {
    return H.capture(function onPress() {
      const value = env[2];
      return value();
    }, env);
  }

  // F30392 · onPress
  function make30392(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[37];
      r2 = !r4;
      if (!(r4)) {
        r3 = r3[36];
        r0 = null;
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r0]);
      }
      return r2;
    }, env);
  }

  // F30393 · onPress
  function make30393(env) {
    return H.capture(function onPress() {
      return void 0;
    }, env);
  }

  // F30394 · onPress
  function make30394(env) {
    return H.capture(function onPress() {
      const value = env[36];
      return value(null);
    }, env);
  }

  // F35862
  function make35862(env) {
    return H.capture(function fn35862(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38043(scope));
    }, env);
  }

  // F35863
  function make35863(env) {
    return H.capture(function fn35863(arg1) {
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

  // F35864
  function make35864(env) {
    return H.capture(function fn35864(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r6 = arg1;
        r1 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r6]);
        if (r2) {
          r2 = env.p;
          r2 = r2[17];
          r4 = H.globalValue("Set");
          r5 = r6.map;
          r0 = void 0;
          r3 = make38044(r0);
          r5 = Reflect.apply(r5, r6, [r3]);
          r3 = r5.filter;
          r1 = H.globalValue("Boolean");
          r7 = Reflect.apply(r3, r5, [r1]);
          r3 = void 0;
          r8 = r3;
          r1 = Reflect.construct(r4, [r7]);
          r1 = H.isObject(r1) ? r1 : r3;
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35865
  function make35865(env) {
    return H.capture(function fn35865() {
      return void 0;
    }, env);
  }

  // F35866
  function make35866(env) {
    return H.capture(function fn35866(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = globalThis;
        r3 = H.globalValue("Array");
        r1 = r3.isArray;
        r1 = Reflect.apply(r1, r3, [r2]);
        if (r1) {
          r1 = env.p;
          r1 = r1[22];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35867
  function make35867(env) {
    return H.capture(function fn35867() {
      return void 0;
    }, env);
  }

  // F35868
  function make35868(env) {
    return H.capture(function fn35868() {
      env[0] = false;
      const get_p = env.p;
      const value = get_p[23];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      return void 0;
    }, env);
  }

  // F35869
  function make35869(env) {
    return H.capture(function fn35869(arg1) {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[14];
      if (!(r1)) {
        r2 = arg1;
        r2 = r2.hidden;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F35870
  function make35870(env) {
    return H.capture(function fn35870(arg1) {
      const value = env[39];
      const get_endCoordinates = arg1.endCoordinates;
      const get_height = get_endCoordinates.height;
      return value(get_height);
    }, env);
  }

  // F35871
  function make35871(env) {
    return H.capture(function fn35871() {
      const value = env[39];
      return value(0);
    }, env);
  }

  // F35872
  function make35872(env) {
    return H.capture(function fn35872(arg1) {
      const value = env[39];
      const get_height = arg1.height;
      return value(get_height);
    }, env);
  }

  // F35873
  function make35873(env) {
    return H.capture(function fn35873() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      const value3 = env[2];
      value3();
      return void 0;
    }, env);
  }

  // F35874
  function make35874(env) {
    return H.capture(function fn35874() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38045(scope));
    }, env);
  }

  // F35875 · createFolder
  function make35875(env) {
    return H.capture(function createFolder() {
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

  // F35876 · onPress
  function make35876(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r3 = r1[31];
      r2 = env;
      r2 = r2[0];
      r2 = r2.path;
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r1 = r1[28];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F35877
  function make35877(env) {
    return H.capture(function fn35877(arg1) {
      return !arg1;
    }, env);
  }

  // F35878 · onPress
  function make35878(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r3 = r1[31];
      r2 = env;
      r2 = r2[0];
      r2 = r2.path;
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r1 = r1[28];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F35879 · style
  function make35879(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            r2 = r0.pressed;
            r1 = env.p;
            r0 = r1[8];
            r3 = r0.row;
            r0 = [];
            r0[0] = r3;
            if (r2) { block = 45; continue; }
            r2 = env;
            r3 = r2[1];
            r2 = "transparent";
            if (!r3) { block = 55; continue; }
          case 45:
            r1 = r1[7];
            r2 = r1.hover;
          case 55:
            r1 = {backgroundColor: null};
            r1.backgroundColor = r2;
            r0[1] = r1;
            return r0;
        }
      }
    }, env);
  }

  // F35880 · onPress
  function make35880(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r3 = r1[31];
      r2 = env;
      r2 = r2[0];
      r2 = r2.path;
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r1 = r1[28];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F38043 · ?anon_0_
  function make38043(env) {
    return H.capture(function fn38043(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 941; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = true;
              r11 = void 0;
              r10 = null;
              r9 = env.p;
              r8 = false;
              if (r14 === r7) { block = 907; continue; }
            case 55:
              handler = 859;
              r2 = r4;
              r1[6] = r4;
              r14 = r1[5];
              if (r13 === r14) { block = 665; continue; }
              if (r5 === r14) { block = 606; continue; }
              if (r4 === r14) { block = 324; continue; }
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 246; continue; }
              r15 = r1[1];
              r14 = r1[2];
              r15[1] = r0;
              r15 = r15[0];
              r14 = r14.p;
              r14 = r14[23];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 177; continue; }
              r15 = r1[1];
              r14 = r1[2];
              r14 = r14.p;
              r16 = r14[10];
              r15 = r15[1];
              r15 = Reflect.apply(r16, r11, [r15]);
              r14 = r14[27];
              r14 = Reflect.apply(r14, r11, [r12]);
              r1[4] = r5;
              block = 468; continue;
            case 177:
              handler = 859;
              r1[4] = r13;
              r15 = r1[1];
              r14 = r1[2];
              r15 = r15[0];
              r14 = r14.p;
              r14 = r14[23];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 227; continue; }
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[12];
              r14 = Reflect.apply(r14, r11, [r8]);
            case 227:
              handler = 859;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 246:
              handler = 859;
              r1[4] = r13;
              r15 = r1[1];
              r14 = r1[2];
              r15 = r15[0];
              r14 = r14.p;
              r14 = r14[23];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 296; continue; }
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[12];
              r14 = Reflect.apply(r14, r11, [r8]);
            case 296:
              handler = 859;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 315:
              handler = 859;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 324:
              handler = 859;
              r15 = r1[1];
              r14 = r1[2];
              r16 = r1[3];
              r6 = r16;
              r1[4] = r5;
              r15[2] = r16;
              r15 = r15[0];
              r14 = r14.p;
              r14 = r14[23];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 537; continue; }
              r14 = r1[1];
              r16 = r1[2];
              r15 = r16.p;
              r20 = r15[13];
              r16 = r16.p.p;
              r18 = r16[0];
              r16 = r16[1];
              r17 = r16[14];
              r17 = Reflect.apply(r18, r11, [r17]);
              r21 = r17.formatDirectoryError;
              r19 = r14[2];
              r17 = r15[5];
              r19 = Reflect.apply(r21, r11, [r19, r17]);
              r19 = Reflect.apply(r20, r11, [r19]);
              r15 = r15[27];
              r16 = r16[14];
              r16 = Reflect.apply(r18, r11, [r16]);
              r16 = r16.formatDirectoryError;
              r14 = r14[2];
              r14 = Reflect.apply(r16, r11, [r14, r17]);
              r14 = Reflect.apply(r15, r11, [r8, r14]);
            case 468:
              handler = 859;
              r1[4] = r13;
              r15 = r1[1];
              r14 = r1[2];
              r15 = r15[0];
              r14 = r14.p;
              r14 = r14[23];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 518; continue; }
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[12];
              r14 = Reflect.apply(r14, r11, [r8]);
            case 518:
              handler = 859;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 537:
              handler = 859;
              r1[4] = r13;
              r15 = r1[1];
              r14 = r1[2];
              r15 = r15[0];
              r14 = r14.p;
              r14 = r14[23];
              r14 = r14.current;
              if (!(r15 === r14)) { block = 587; continue; }
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[12];
              r14 = Reflect.apply(r14, r11, [r8]);
            case 587:
              handler = 859;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 606:
              handler = 859;
              r16 = r1[1];
              r15 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r13;
              r16 = r16[0];
              r15 = r15.p;
              r15 = r15[23];
              r15 = r15.current;
              if (!(r16 === r15)) { block = 663; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[12];
              r15 = Reflect.apply(r15, r11, [r8]);
            case 663:
              handler = 859;
              throw r14;
            case 665:
              handler = 859;
              if (r3 === r5) { block = 850; continue; }
              if (r3 === r4) { block = 831; continue; }
              r1[2] = r9;
              r17 = H.scope(null);
              r1[1] = r17;
              r14 = r1[0];
              r17[0] = r11;
              r17[1] = r11;
              r16 = r14 == r10;
              r15 = void 0;
              if (r16) { block = 723; continue; }
              r16 = r14.trim;
              r15 = Reflect.apply(r16, r14, []);
            case 723:
              handler = 859;
              r16 = void 0;
              if (!r15) { block = 731; continue; }
              r16 = r14;
            case 731:
              handler = 859;
              r14 = r9.p;
              r15 = r14[24];
              r15.current = r16;
              r18 = r14[23];
              r15 = r18.current;
              r15 = H.inc(r15);
              r18.current = r15;
              r17[0] = r15;
              r15 = r14[12];
              r15 = Reflect.apply(r15, r11, [r12]);
              r15 = r14[13];
              r15 = Reflect.apply(r15, r11, [r10]);
              r1[4] = r4;
              r15 = r14[1];
              r14 = r15.listDirectory;
              r15 = Reflect.apply(r14, r15, [r16]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 831:
              handler = 859;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 850:
              handler = 859;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 859:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[3] = r14;
              r14 = r1[4];
              if (r13 === r14) { block = 898; continue; }
              if (r5 === r14) { block = 889; continue; }
              r1[5] = r4;
              block = 55; continue;
            case 889:
              handler = -1;
              r1[5] = r5;
              block = 55; continue;
            case 898:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 907:
              handler = -1;
              if (r3 === r5) { block = 939; continue; }
              if (r3 === r4) { block = 927; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 927:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 939:
              handler = -1;
              throw r0;
            case 941:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38044
  function make38044(env) {
    return H.capture(function fn38044(arg1) {
      var r0, r1;
      r0 = arg1;
      r0 = r0.path;
      if (!(r0)) {
        r0 = "";
      }
      return r0;
    }, env);
  }

  // F38045 · ?anon_0_
  function make38045(env) {
    return H.capture(function fn38045() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 756; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = true;
              r15 = void 0;
              r14 = null;
              r13 = "";
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = globalThis;
              r8 = "/";
              if (r18 === r7) { block = 722; continue; }
            case 69:
              handler = 687;
              r2 = r4;
              r1[5] = r4;
              r18 = r1[4];
              if (r17 === r18) { block = 448; continue; }
              if (r5 === r18) { block = 343; continue; }
              if (r4 === r18) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (!(r3 === r4)) { block = 262; continue; }
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 132:
              handler = 687;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 141:
              handler = 687;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 311; continue; }
              r18 = r1[0];
              r19 = r1[1];
              r18[2] = r0;
              r19 = r19.p;
              r20 = r19[38];
              r20 = Reflect.apply(r20, r15, [r10]);
              r19 = r19[36];
              r19 = Reflect.apply(r19, r15, [r14]);
              r20 = r18[2];
              if (r20) { block = 226; continue; }
              r18 = r1[0];
              r21 = r18[0];
              r19 = r18[1];
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r20 = Reflect.apply(r18, r13, [r21, r8, r19]);
            case 226:
              handler = 687;
              r18 = r1[0];
              r19 = r1[1];
              r18[3] = r20;
              r19 = r19.p;
              r20 = r19[9];
              if (r20) { block = 271; continue; }
              r21 = r19[21];
              r20 = r18[3];
              r20 = Reflect.apply(r21, r15, [r20]);
            case 262:
              handler = 687;
              r1[3] = r17;
              block = 429; continue;
            case 271:
              handler = 687;
              r19 = r19[28];
              r18 = r18[3];
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 311:
              handler = 687;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 334:
              handler = 687;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 343:
              handler = 687;
              r20 = r1[0];
              r21 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r17;
              r20[4] = r18;
              r18 = r21.p;
              r19 = r18[38];
              r19 = Reflect.apply(r19, r15, [r10]);
              r19 = r18[13];
              r21 = r21.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r15, [r21]);
              r21 = r21.formatDirectoryError;
              r20 = r20[4];
              r18 = r18[5];
              r18 = Reflect.apply(r21, r15, [r20, r18]);
              r18 = Reflect.apply(r19, r15, [r18]);
            case 429:
              handler = 687;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 448:
              handler = 687;
              if (r3 === r5) { block = 678; continue; }
              if (r3 === r4) { block = 659; continue; }
              r1[1] = r12;
              r18 = H.scope(null);
              r1[0] = r18;
              r18[0] = r15;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r19 = r11[9];
              if (r19) { block = 526; continue; }
              r19 = r11[40];
              r20 = r19 == r14;
              r21 = void 0;
              if (r20) { block = 518; continue; }
              r21 = r19.parent;
            case 518:
              handler = 687;
              if (r21) { block = 524; continue; }
              r21 = r13;
            case 524:
              handler = 687;
              block = 535; continue;
            case 526:
              handler = 687;
              r19 = r11[9];
              r21 = r19.path;
            case 535:
              handler = 687;
              r18[0] = r21;
              r20 = r11[35];
              if (r20) { block = 549; continue; }
              r20 = r13;
            case 549:
              handler = 687;
              r19 = r20.trim;
              r20 = Reflect.apply(r19, r20, []);
              r18[1] = r20;
              if (!r21) { block = 640; continue; }
              if (!r20) { block = 640; continue; }
              r18 = r11[37];
              if (r18) { block = 640; continue; }
              r18 = r11[38];
              r18 = Reflect.apply(r18, r15, [r16]);
              r18 = r11[13];
              r18 = Reflect.apply(r18, r15, [r14]);
              r1[3] = r5;
              r19 = r11[1];
              r18 = r19.createDirectory;
              r19 = Reflect.apply(r18, r19, [r21, r20]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 640:
              handler = 687;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 659:
              handler = 687;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 678:
              handler = 687;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 687:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[2] = r18;
              r18 = r1[3];
              if (r17 === r18) { block = 713; continue; }
              r1[4] = r5;
              block = 69; continue;
            case 713:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 722:
              handler = -1;
              if (r3 === r5) { block = 754; continue; }
              if (r3 === r4) { block = 742; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 742:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 754:
              handler = -1;
              throw r0;
            case 756:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3019(void 0);
};
