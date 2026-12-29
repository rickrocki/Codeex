// Metro 2981 · OfficePreviewScreen
module.exports = function(H) {
  // F2982
  function make2982(env) {
    return H.capture(function module2981(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r6 = exports;
      r4 = dependencies;
      r3[1] = r4;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r6, r7, r2]);
      r2 = make19058(r3);
      r6.OfficePreviewScreen = r2;
      r2 = r4[0];
      r1 = void 0;
      r7 = Reflect.apply(r5, r1, [r2]);
      r6 = r7.default;
      r2 = r4[1];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r3[2] = r2;
      r2 = r4[2];
      r7 = Reflect.apply(r5, r1, [r2]);
      r6 = r7.default;
      r2 = r4[3];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r3[3] = r2;
      r2 = r4[4];
      r2 = Reflect.apply(r5, r1, [r2]);
      r3[4] = r2;
      r6 = r4[0];
      r8 = Reflect.apply(r5, r1, [r6]);
      r7 = r8.default;
      r6 = r4[5];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[5] = r6;
      r4 = r4[6];
      r4 = Reflect.apply(r5, r1, [r4]);
      r3[6] = r4;
      r0 = 150;
      r3[7] = r0;
      r0 = 24;
      r3[8] = r0;
      r4 = "(function () {\n  var api = window.__officeApi;\n  if (!api || !api.host) return;\n  var width = document.documentElement.clientWidth - 16;\n  if (!(width > 0)) return;\n  var frames = api.host.querySelectorAll('.page-frame');\n  for (var i = 0; i < frames.length; i++) {\n    var frame = frames[i],\n      page = frame.firstElementChild;\n    if (!page) continue;\n    var natural = page.offsetWidth,\n      height = page.offsetHeight;\n    if (!natural || !height) continue;\n    var scale = Math.min(1, width / natural);\n    frame.style.width = natural * scale + 'px';\n    frame.style.height = height * scale + 'px';\n    page.style.transformOrigin = 'top left';\n    page.style.transform = 'scale(' + scale + ')';\n  }\n})();\ntrue;";
      r3[9] = r4;
      r5 = r2.StyleSheet;
      r4 = r5.create;
      r2 = {body: null, iconButton: null, edgeZone: null, web: null, overlay: null, overlayText: null};
      r6 = {flex: 1};
      r2.body = r6;
      r6 = {width: 34, height: 34, alignItems: "center", justifyContent: "center"};
      r2.iconButton = r6;
      r6 = {position: "absolute", left: 0, top: 0, bottom: 0, width: 28};
      r2.edgeZone = r6;
      r6 = {flex: 1};
      r2.web = r6;
      r6 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 10};
      r2.overlay = r6;
      r6 = {fontSize: 13, textAlign: "center", lineHeight: 20};
      r2.overlayText = r6;
      r2 = Reflect.apply(r4, r5, [r2]);
      r3[10] = r2;
      return r1;
    }, env);
  }

  // F19058 · OfficePreviewScreen
  function make19058(env) {
    return H.capture(function OfficePreviewScreen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r27 = env;
            r14 = H.scope(env);
            r22 = r27[0];
            r19 = r27[1];
            r5 = r19[7];
            r1 = void 0;
            r5 = Reflect.apply(r22, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r24 = r5.colors;
            r5 = r19[8];
            r5 = Reflect.apply(r22, r1, [r5]);
            r5 = r5.useT;
            r23 = Reflect.apply(r5, r1, []);
            r14[0] = r23;
            r5 = r27[3];
            r7 = r5.useState;
            r6 = r19[9];
            r6 = Reflect.apply(r22, r1, [r6]);
            r6 = r6.getOpenOfficeFile;
            r7 = Reflect.apply(r7, r1, [r6]);
            r9 = r7;
            r6 = H.begin(r9);
            r7 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r8 = r6;
            r3 = r8 === r1;
            r8 = void 0;
            if (r3) { block = 118; continue; }
            r8 = r7;
          case 118:
            r14[1] = r8;
            r7 = void 0;
            if (r3) { block = 152; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r2 = r10 === r1;
            r7 = void 0;
            r3 = r2;
            if (r2) { block = 152; continue; }
            r7 = r9;
            r3 = r2;
          case 152:
            r14[2] = r7;
            if (r3) { block = 162; continue; }
            H.close(r6, false);
          case 162:
            r6 = r5.useState;
            r15 = "loading";
            r7 = Reflect.apply(r6, r1, [r15]);
            r9 = r7;
            r6 = H.begin(r9);
            r7 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r10 = r6;
            r3 = r10 === r1;
            r18 = void 0;
            if (r3) { block = 204; continue; }
            r18 = r7;
          case 204:
            r7 = void 0;
            if (r3) { block = 234; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r2 = r10 === r1;
            r7 = void 0;
            r3 = r2;
            if (r2) { block = 234; continue; }
            r7 = r9;
            r3 = r2;
          case 234:
            r14[3] = r7;
            if (r3) { block = 244; continue; }
            H.close(r6, false);
          case 244:
            r6 = r5.useState;
            r3 = null;
            r7 = Reflect.apply(r6, r1, [r3]);
            r9 = r7;
            r6 = H.begin(r9);
            r7 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r10 = r6;
            r2 = r10 === r1;
            r20 = void 0;
            if (r2) { block = 284; continue; }
            r20 = r7;
          case 284:
            r7 = void 0;
            if (r2) { block = 314; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r4 = r10 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 314; continue; }
            r7 = r9;
            r2 = r4;
          case 314:
            r14[4] = r7;
            if (r2) { block = 324; continue; }
            H.close(r6, false);
          case 324:
            r6 = r19[10];
            r6 = Reflect.apply(r22, r1, [r6]);
            r6 = r6.useRetryFeedback;
            r6 = Reflect.apply(r6, r1, [r8]);
            r7 = r6.begin;
            r14[5] = r7;
            r6 = r6.finish;
            r14[6] = r6;
            r6 = r5.useState;
            r0 = 0;
            r7 = Reflect.apply(r6, r1, [r0]);
            r9 = r7;
            r6 = H.begin(r9);
            r7 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r10 = r6;
            r2 = r10 === r1;
            r32 = void 0;
            if (r2) { block = 404; continue; }
            r32 = r7;
          case 404:
            r7 = void 0;
            if (r2) { block = 434; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r4 = r10 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 434; continue; }
            r7 = r9;
            r2 = r4;
          case 434:
            r14[7] = r7;
            if (r2) { block = 444; continue; }
            H.close(r6, false);
          case 444:
            r6 = r5.useState;
            r7 = Reflect.apply(r6, r1, [r0]);
            r9 = r7;
            r6 = H.begin(r9);
            r7 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r10 = r6;
            r2 = r10 === r1;
            r31 = void 0;
            if (r2) { block = 482; continue; }
            r31 = r7;
          case 482:
            r7 = void 0;
            if (r2) { block = 512; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r4 = r10 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 512; continue; }
            r7 = r9;
            r2 = r4;
          case 512:
            r14[8] = r7;
            if (r2) { block = 522; continue; }
            H.close(r6, false);
          case 522:
            r6 = r5.useRef;
            r33 = Reflect.apply(r6, r1, [r3]);
            r14[9] = r33;
            r6 = r19[11];
            r6 = Reflect.apply(r22, r1, [r6]);
            r6 = r6.useTextScale;
            r6 = Reflect.apply(r6, r1, []);
            r14[10] = r6;
            r9 = r5.useMemo;
            r7 = [];
            r7[0] = r6;
            r6 = make29996(r14);
            r28 = Reflect.apply(r9, r1, [r6, r7]);
            r14[11] = r28;
            r9 = r5.useEffect;
            r7 = [];
            r7[0] = r28;
            r7[1] = r32;
            r7[2] = r31;
            r6 = make29997(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r6 = r19[13];
            r6 = Reflect.apply(r22, r1, [r6]);
            r6 = r6.useWindowSize;
            r6 = Reflect.apply(r6, r1, []);
            r7 = r6.width;
            r6 = r5.useState;
            r9 = Reflect.apply(r6, r1, [r0]);
            r11 = r9;
            r6 = H.begin(r11);
            r9 = r11;
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r10 = r6;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 681; continue; }
            r10 = r9;
          case 681:
            r14[12] = r10;
            r9 = void 0;
            if (r2) { block = 715; continue; }
            step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
            r12 = r6;
            r4 = r12 === r1;
            r9 = void 0;
            r2 = r4;
            if (r4) { block = 715; continue; }
            r9 = r11;
            r2 = r4;
          case 715:
            r14[13] = r9;
            if (r2) { block = 725; continue; }
            H.close(r6, false);
          case 725:
            r6 = r19[14];
            r6 = Reflect.apply(r22, r1, [r6]);
            r6 = r6.windowWidthClass;
            r6 = Reflect.apply(r6, r1, [r7]);
            r14[14] = r6;
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r8]);
            r14[15] = r7;
            r7.current = r8;
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r18]);
            r14[16] = r7;
            r7.current = r18;
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r0]);
            r14[17] = r7;
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r3]);
            r14[18] = r7;
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r3]);
            r14[19] = r7;
            r9 = r5.useEffect;
            r7 = [];
            r7[0] = r10;
            r7[1] = r6;
            r6 = make29998(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r9 = r5.useEffect;
            r7 = [];
            r6 = make29999(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r9 = r5.useEffect;
            r7 = [];
            r7[0] = r8;
            r7[1] = r32;
            r7[2] = r31;
            r6 = make30000(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r9 = r5.useMemo;
            r7 = [];
            r7[0] = r8;
            r7[1] = r23;
            r6 = make30001(r14);
            r34 = Reflect.apply(r9, r1, [r6, r7]);
            r9 = r5.useMemo;
            r7 = [];
            r7[0] = r8;
            r6 = make30002(r14);
            r6 = Reflect.apply(r9, r1, [r6, r7]);
            r14[20] = r6;
            r7 = r5.useRef;
            r11 = globalThis;
            r9 = H.globalValue("Promise");
            r6 = r9.resolve;
            r6 = Reflect.apply(r6, r9, []);
            r6 = Reflect.apply(r7, r1, [r6]);
            r14[21] = r6;
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r30 = ":";
            r29 = "";
            r7 = Reflect.apply(r6, r29, [r32, r30, r31]);
            r6 = r5.useRef;
            r6 = Reflect.apply(r6, r1, [r7]);
            r14[22] = r6;
            r6.current = r7;
            r6 = make30003(r14);
            r14[23] = r6;
            r7 = r5.useState;
            r6 = r19[17];
            r6 = Reflect.apply(r22, r1, [r6]);
            r6 = r6.canSaveOfficeFile;
            r9 = Reflect.apply(r7, r1, [r6]);
            r7 = r9;
            r6 = H.begin(r7);
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r2 = r9 === r1;
            r9 = void 0;
            if (r2) { block = 1103; continue; }
            r9 = r7;
          case 1103:
            if (r2) { block = 1109; continue; }
            H.close(r6, false);
          case 1109:
            r7 = r5.useState;
            r6 = r19[17];
            r6 = Reflect.apply(r22, r1, [r6]);
            r6 = r6.canShareOfficeFile;
            r10 = Reflect.apply(r7, r1, [r6]);
            r6 = r10;
            r7 = H.begin(r6);
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r6 = r7;
            r2 = r6 === r1;
            r6 = void 0;
            if (r2) { block = 1159; continue; }
            r6 = r10;
          case 1159:
            if (r2) { block = 1165; continue; }
            H.close(r7, false);
          case 1165:
            r5 = r5.useState;
            r7 = Reflect.apply(r5, r1, [r3]);
            r10 = r7;
            r5 = H.begin(r10);
            r7 = r10;
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r12 = r5;
            r2 = r12 === r1;
            r13 = void 0;
            if (r2) { block = 1203; continue; }
            r13 = r7;
          case 1203:
            r14[24] = r13;
            r7 = void 0;
            if (r2) { block = 1237; continue; }
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r12 = r5;
            r4 = r12 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 1237; continue; }
            r7 = r10;
            r2 = r4;
          case 1237:
            r14[25] = r7;
            if (r2) { block = 1247; continue; }
            H.close(r5, false);
          case 1247:
            r5 = H.scope(r14);
            r7 = r27[2];
            r10 = r7.default;
            r7 = make35670(r5);
            r7 = Reflect.apply(r10, r1, [r7]);
            r5[0] = r7;
            r5 = make35671(r5);
            r14[26] = r5;
            r5 = H.globalValue("Boolean");
            r26 = Reflect.apply(r5, r1, [r8]);
            r2 = r8 == r3;
            r7 = void 0;
            if (r2) { block = 1312; continue; }
            r7 = r8.bookmark;
          case 1312:
            r5 = null;
            if (!r7) { block = 1431; continue; }
            r7 = r27[6];
            r16 = r7.jsx;
            r7 = r19[19];
            r7 = Reflect.apply(r22, r1, [r7]);
            r12 = r7.BookmarkCaptureAction;
            r10 = {iconOnly: true, color: null, style: null, save: null};
            r7 = r24.text;
            r10.color = r7;
            r7 = r27[10];
            r7 = r7.iconButton;
            r10.style = r7;
            r7 = make30005(r14);
            r10.save = r7;
            r7 = r19[9];
            r7 = Reflect.apply(r22, r1, [r7]);
            r7 = r7.getOfficeFileRevision;
            r21 = Reflect.apply(r7, r1, []);
            r7 = H.globalValue("HermesInternal");
            r17 = r7.concat;
            r7 = "bookmark:";
            r7 = Reflect.apply(r17, r7, [r21]);
            r5 = Reflect.apply(r16, r1, [r12, r10, r7]);
          case 1431:
            r7 = [];
            r7[0] = r5;
            r5 = null;
            if (!r9) { block = 1636; continue; }
            r25 = r27[6];
            r16 = r25.jsx;
            r21 = r27[4];
            r12 = r21.Pressable;
            r10 = {style: null, accessibilityRole: "button", accessibilityLabel: null, disabled: null, onPress: null, children: null};
            r9 = r27[10];
            r9 = r9.iconButton;
            r10.style = r9;
            r9 = "extensions.preview.save";
            r9 = Reflect.apply(r23, r1, [r9]);
            r10.accessibilityLabel = r9;
            r2 = !r26;
            if (!r26) { block = 1512; continue; }
            r2 = r13 !== r3;
          case 1512:
            r10.disabled = r2;
            r9 = make30006(r14);
            r10.onPress = r9;
            r9 = "save";
            if (r13 === r9) { block = 1593; continue; }
            r36 = r25.jsx;
            r17 = r19[21];
            r17 = Reflect.apply(r22, r1, [r17]);
            r35 = r17.IconDownloadOutline16;
            if (!r26) { block = 1566; continue; }
            if (r13) { block = 1566; continue; }
            r37 = r24.text;
            block = 1571; continue;
          case 1566:
            r37 = r24.textMuted;
          case 1571:
            r17 = {size: 16, color: null};
            r17.color = r37;
            r17 = Reflect.apply(r36, r1, [r35, r17]);
            block = 1625; continue;
          case 1593:
            r35 = r25.jsx;
            r25 = r21.ActivityIndicator;
            r21 = {color: null};
            r36 = r24.textMuted;
            r21.color = r36;
            r17 = Reflect.apply(r35, r1, [r25, r21]);
          case 1625:
            r10.children = r17;
            r5 = Reflect.apply(r16, r1, [r12, r10, r9]);
          case 1636:
            r7[1] = r5;
            r5 = null;
            if (!r6) { block = 1837; continue; }
            r17 = r27[6];
            r12 = r17.jsx;
            r16 = r27[4];
            r10 = r16.Pressable;
            r9 = {style: null, accessibilityRole: "button", accessibilityLabel: null, disabled: null, onPress: null, children: null};
            r6 = r27[10];
            r6 = r6.iconButton;
            r9.style = r6;
            r6 = "extensions.preview.share";
            r6 = Reflect.apply(r23, r1, [r6]);
            r9.accessibilityLabel = r6;
            r2 = !r26;
            if (!r26) { block = 1713; continue; }
            r2 = r13 !== r3;
          case 1713:
            r9.disabled = r2;
            r6 = make30007(r14);
            r9.onPress = r6;
            r6 = "share";
            if (r13 === r6) { block = 1794; continue; }
            r25 = r17.jsx;
            r21 = r19[21];
            r21 = Reflect.apply(r22, r1, [r21]);
            r21 = r21.IconShareOutline16;
            if (!r26) { block = 1767; continue; }
            if (r13) { block = 1767; continue; }
            r26 = r24.text;
            block = 1772; continue;
          case 1767:
            r26 = r24.textMuted;
          case 1772:
            r13 = {size: 16, color: null};
            r13.color = r26;
            r13 = Reflect.apply(r25, r1, [r21, r13]);
            block = 1826; continue;
          case 1794:
            r21 = r17.jsx;
            r17 = r16.ActivityIndicator;
            r16 = {color: null};
            r25 = r24.textMuted;
            r16.color = r25;
            r13 = Reflect.apply(r21, r1, [r17, r16]);
          case 1826:
            r9.children = r13;
            r5 = Reflect.apply(r12, r1, [r10, r9, r6]);
          case 1837:
            r7[2] = r5;
            r6 = r7.filter;
            r5 = H.globalValue("Boolean");
            r9 = Reflect.apply(r6, r7, [r5]);
            r5 = r19[22];
            r5 = Reflect.apply(r22, r1, [r5]);
            r7 = r5.useEdgeBackGesture;
            r6 = void 0;
            if (!r8) { block = 1892; continue; }
            r5 = r19[9];
            r5 = Reflect.apply(r22, r1, [r5]);
            r6 = r5.closeOfficeFile;
          case 1892:
            r5 = r19[22];
            r5 = Reflect.apply(r22, r1, [r5]);
            r5 = r5.EDGE_BACK_DISCRETE;
            r26 = Reflect.apply(r7, r1, [r6, r5]);
            r5 = r19[23];
            r5 = Reflect.apply(r22, r1, [r5]);
            r6 = r5.useHardwareBack;
            r5 = void 0;
            if (!r8) { block = 1948; continue; }
            r7 = r19[9];
            r7 = Reflect.apply(r22, r1, [r7]);
            r5 = r7.closeOfficeFile;
          case 1948:
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r8) { block = 1958; continue; }
            return r3;
          case 1958:
            r16 = r27[6];
            r7 = r16.jsx;
            r5 = r19[24];
            r5 = Reflect.apply(r22, r1, [r5]);
            r6 = r5.ShellOverlay;
            r5 = {visible: true, title: null, onBack: null, actions: null, children: null};
            r8 = r8.fileName;
            r5.title = r8;
            r8 = r19[9];
            r8 = Reflect.apply(r22, r1, [r8]);
            r8 = r8.closeOfficeFile;
            r5.onBack = r8;
            r8 = r9.length;
            r2 = r8 > r0;
            r8 = void 0;
            if (!r2) { block = 2038; continue; }
            r8 = r9;
          case 2038:
            r5.actions = r8;
            r10 = r16.jsxs;
            r13 = r27[4];
            r9 = r13.View;
            r8 = {style: null, onLayout: null, children: null};
            r17 = r27[10];
            r12 = r17.body;
            r8.style = r12;
            r12 = make30008(r14);
            r8.onLayout = r12;
            r25 = r16.jsx;
            r12 = r19[25];
            r12 = Reflect.apply(r22, r1, [r12]);
            r21 = r12.WebView;
            r12 = {ref: null, source: null, originWhitelist: null, injectedJavaScript: null, javaScriptEnabled: true, scalesPageToFit: true, setBuiltInZoomControls: true, setDisplayZoomControls: false, domStorageEnabled: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, textInteractionEnabled: true, setSupportMultipleWindows: false, allowFileAccess: false, onShouldStartLoadWithRequest: null, onMessage: null, onError: null, style: null};
            r12.ref = r33;
            r33 = {html: null};
            r33.html = r34;
            r12.source = r33;
            r33 = ["*"];
            r12.originWhitelist = r33;
            r12.injectedJavaScript = r28;
            r28 = make30009(r1);
            r12.onShouldStartLoadWithRequest = r28;
            r28 = make30010(r14);
            r12.onMessage = r28;
            r28 = make30011(r14);
            r12.onError = r28;
            r33 = r17.web;
            r28 = [];
            r28[0] = r33;
            r33 = {backgroundColor: null};
            r34 = r24.background;
            r33.backgroundColor = r34;
            r28[1] = r33;
            r12.style = r28;
            r28 = r19[9];
            r28 = Reflect.apply(r22, r1, [r28]);
            r28 = r28.getOfficeFileRevision;
            r42 = Reflect.apply(r28, r1, []);
            r11 = H.globalValue("HermesInternal");
            r11 = r11.concat;
            r43 = r29;
            r41 = r30;
            r40 = r32;
            r39 = r30;
            r38 = r31;
            r11 = Reflect.apply(r11, r43, [r42, r41, r40, r39, r38]);
            r12 = Reflect.apply(r25, r1, [r21, r12, r11]);
            r11 = [];
            r11[0] = r12;
            r25 = r16.jsx;
            r12 = r19[26];
            r12 = Reflect.apply(r22, r1, [r12]);
            r21 = r12.GestureDetector;
            r12 = {gesture: null, children: null};
            r12.gesture = r26;
            r29 = r16.jsx;
            r28 = r13.View;
            r26 = {style: null};
            r30 = r17.edgeZone;
            r26.style = r30;
            r26 = Reflect.apply(r29, r1, [r28, r26]);
            r12.children = r26;
            r12 = Reflect.apply(r25, r1, [r21, r12]);
            r11[1] = r12;
            r12 = null;
            if (!(r18 === r15)) { block = 2552; continue; }
            r25 = r16.jsxs;
            r21 = r13.View;
            r15 = {style: null, children: null};
            r28 = r17.overlay;
            r26 = [];
            r26[0] = r28;
            r28 = {backgroundColor: null};
            r29 = r24.background;
            r28.backgroundColor = r29;
            r26[1] = r28;
            r15.style = r26;
            r29 = r16.jsx;
            r28 = r13.ActivityIndicator;
            r26 = {color: null};
            r30 = r24.primary;
            r26.color = r30;
            r28 = Reflect.apply(r29, r1, [r28, r26]);
            r26 = [];
            r26[0] = r28;
            r29 = r16.jsx;
            r27 = r27[5];
            r28 = r27.default;
            r27 = {style: null, children: null};
            r31 = r17.overlayText;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r24.textSecondary;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r30 = "extensions.preview.loading";
            r30 = Reflect.apply(r23, r1, [r30]);
            r27.children = r30;
            r27 = Reflect.apply(r29, r1, [r28, r27]);
            r26[1] = r27;
            r15.children = r26;
            r12 = Reflect.apply(r25, r1, [r21, r15]);
          case 2552:
            r11[2] = r12;
            r15 = "error";
            r12 = null;
            if (!(r18 === r15)) { block = 2772; continue; }
            r21 = make30004(r14);
            r15 = r16.jsx;
            r14 = r13.View;
            r13 = {style: null, children: null};
            r18 = r17.overlay;
            r17 = [];
            r17[0] = r18;
            r18 = {backgroundColor: null};
            r24 = r24.background;
            r18.backgroundColor = r24;
            r17[1] = r18;
            r13.style = r17;
            r18 = r16.jsx;
            r16 = r19[27];
            r16 = Reflect.apply(r22, r1, [r16]);
            r17 = r16.FailureView;
            r16 = {size: "page", title: null, message: null, actions: null};
            r24 = "extensions.preview.openFailed";
            r24 = Reflect.apply(r23, r1, [r24]);
            r16.title = r24;
            r16.message = r20;
            r20 = {label: null, kind: "secondary", onPress: null};
            r24 = "extensions.preview.close";
            r24 = Reflect.apply(r23, r1, [r24]);
            r20.label = r24;
            r19 = r19[9];
            r19 = Reflect.apply(r22, r1, [r19]);
            r19 = r19.closeOfficeFile;
            r20.onPress = r19;
            r19 = [];
            r19[0] = r20;
            r20 = {label: null, onPress: null};
            r22 = "extensions.preview.retry";
            r22 = Reflect.apply(r23, r1, [r22]);
            r20.label = r22;
            r20.onPress = r21;
            r19[1] = r20;
            r16.actions = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r13.children = r16;
            r12 = Reflect.apply(r15, r1, [r14, r13]);
          case 2772:
            r11[3] = r12;
            r8.children = r11;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F29996
  function make29996(env) {
    return H.capture(function fn29996() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_webFontScaleScript = value4.webFontScaleScript;
      const value5 = value2[12];
      const value6 = value(value5);
      const get_webFontScalePercent = value6.webFontScalePercent;
      const value7 = env[10];
      const value8 = get_webFontScalePercent(value7);
      return get_webFontScaleScript(value8);
    }, env);
  }

  // F29997
  function make29997(env) {
    return H.capture(function fn29997() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[9];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.injectJavaScript;
        r1 = r1[11];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29998
  function make29998(env) {
    return H.capture(function fn29998() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r5 = r3[12];
      r0 = 0;
      if (!(r5 > r0)) {
        r1 = void 0;
        return r1;
      }
      r4 = r3[17];
      r6 = r4.current;
      if (!(r6)) {
        r4.current = r5;
        r5 = r3[18];
        r4 = r3[14];
        r5.current = r4;
        r1 = void 0;
        return r1;
      }
      r5 = r3[19];
      r4 = r5.current;
      if (r4) {
        r4 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r4 = r5.current;
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
      }
      r4 = globalThis;
      r6 = H.globalValue("setTimeout");
      r4 = env.p;
      r2 = r4[7];
      r1 = void 0;
      r4 = make35665(r3);
      r4 = Reflect.apply(r6, r1, [r4, r2]);
      r5.current = r4;
      r3 = make35666(r3);
      return r3;
    }, env);
  }

  // F29999
  function make29999(env) {
    return H.capture(function fn29999() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_subscribeOfficeFile = value4.subscribeOfficeFile;
      const value5 = env[2];
      return get_subscribeOfficeFile(value5);
    }, env);
  }

  // F30000
  function make30000(env) {
    return H.capture(function fn30000() {
      const value = env[3];
      value("loading");
      const value2 = env[4];
      value2(null);
      return void 0;
    }, env);
  }

  // F30001
  function make30001(env) {
    return H.capture(function fn30001() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[1];
      r1 = "";
      if (r3) {
        r4 = env.p;
        r8 = r4[0];
        r7 = r4[1];
        r4 = r7[15];
        r0 = void 0;
        r4 = Reflect.apply(r8, r0, [r4]);
        r4 = r4.buildOfficeViewerHtml;
        r3 = r3.kind;
        r5 = globalThis;
        r6 = H.globalValue("Object");
        r5 = r6.fromEntries;
        r7 = r7[15];
        r7 = Reflect.apply(r8, r0, [r7]);
        r8 = r7.OFFICE_LABEL_KEYS;
        r7 = r8.map;
        r2 = make35667(r2);
        r2 = Reflect.apply(r7, r8, [r2]);
        r2 = Reflect.apply(r5, r6, [r2]);
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F30002
  function make30002(env) {
    return H.capture(function fn30002() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r0 = env;
      r1 = r0[1];
      if (!(r1)) {
        r0 = "true;";
        return r0;
      }
      r2 = r1.stream;
      r0 = globalThis;
      if (!(r2)) {
        r4 = H.globalValue("JSON");
        r3 = r4.stringify;
        r2 = r1.kind;
        r7 = Reflect.apply(r3, r4, [r2]);
        r4 = H.globalValue("JSON");
        r3 = r4.stringify;
        r2 = r1.base64;
        r9 = Reflect.apply(r3, r4, [r2]);
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r8 = "); true;";
        r10 = ", ";
        r12 = "window.__officePresent(";
        r11 = r7;
        r2 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
        return r2;
      }
      r2 = r1.stream;
      r5 = r2.totalBytes;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r1 = r1.stream;
      r1 = r1.firstBase64;
      r9 = Reflect.apply(r2, r3, [r1]);
      r0 = H.globalValue("HermesInternal");
      r3 = r0.concat;
      r8 = "); true;";
      r10 = ", ";
      r12 = "window.__officePresentRange(";
      r11 = r5;
      r0 = Reflect.apply(r3, r12, [r11, r10, r9, r8]);
      return r0;
    }, env);
  }

  // F30003 · answerRange
  function make30003(env) {
    return H.capture(function answerRange(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r2 = arg2;
      r1[0] = r2;
      r2 = arg3;
      r1[1] = r2;
      r2 = arg1;
      r2 = r2.stream;
      r1[2] = r2;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r2 = env;
      r5 = env.p;
      r4 = r5[0];
      r3 = r5[1];
      r3 = r3[9];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.getOfficeFileRevision;
      r3 = Reflect.apply(r3, r0, []);
      r1[3] = r3;
      r3 = r2[22];
      r3 = r3.current;
      r1[4] = r3;
      r2 = r2[21];
      r4 = r2.current;
      r3 = r4.then;
      r5 = r5[2];
      r5 = r5.default;
      r1 = make35668(r1);
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r2.current = r1;
      return r0;
    }, env);
  }

  // F30004 · retry
  function make30004(env) {
    return H.capture(function retry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[5];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        return r0;
      }
      r4 = r2[3];
      r3 = "loading";
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[4];
      r1 = null;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[7];
      r2 = make35669(r0);
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F30005 · save
  function make30005(env) {
    return H.capture(function save(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_saveFileBookmark = value4.saveFileBookmark;
      const value5 = env[1];
      const get_bookmark = value5.bookmark;
      return get_saveFileBookmark(get_bookmark, arg1);
    }, env);
  }

  // F30006 · onPress
  function make30006(env) {
    return H.capture(function onPress() {
      const value = env[26];
      value("save");
      return void 0;
    }, env);
  }

  // F30007 · onPress
  function make30007(env) {
    return H.capture(function onPress() {
      const value = env[26];
      value("share");
      return void 0;
    }, env);
  }

  // F30008 · onLayout
  function make30008(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.round;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.layout;
      r2 = r2.width;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      if (!(!(r3 > r0))) {
        r2 = env;
        r2 = r2[13];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30009 · onShouldStartLoadWithRequest
  function make30009(env) {
    return H.capture(function onShouldStartLoadWithRequest(arg1) {
      const get_url = arg1.url;
      return get_url === "about:blank";
    }, env);
  }

  // F30010 · onMessage
  function make30010(env) {
    return H.capture(function onMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = null;
              r3 = null;
              handler = 460;
              r0 = arg1;
              r1 = globalThis;
              r4 = H.globalValue("JSON");
              r1 = r4.parse;
              r0 = r0.nativeEvent;
              r0 = r0.data;
              r3 = Reflect.apply(r1, r4, [r0]);
              handler = -1;
              r1 = r3;
              r4 = r1 == r2;
              r0 = void 0;
              r5 = void 0;
              if (r4) { block = 54; continue; }
              r5 = r1.type;
            case 54:
              handler = -1;
              r1 = env;
              r4 = "loaded";
              if (r5 === r4) { block = 430; continue; }
              r4 = r3;
              r6 = r4 == r2;
              r5 = void 0;
              if (r6) { block = 85; continue; }
              r5 = r4.type;
            case 85:
              handler = -1;
              r4 = "pdfRange";
              if (!(r5 === r4)) { block = 136; continue; }
              r6 = r1[1];
              if (r6 === r2) { block = 136; continue; }
              r4 = r3;
              r4 = r4.begin;
              if (!(typeof r4 === "number")) { block = 136; continue; }
              r4 = r3;
              r4 = r4.end;
              if (typeof r4 === "number") { block = 406; continue; }
            case 136:
              handler = -1;
              r4 = r3;
              r7 = r4 == r2;
              r5 = void 0;
              if (r7) { block = 153; continue; }
              r5 = r4.type;
            case 153:
              handler = -1;
              r4 = "copy";
              if (!(r5 === r4)) { block = 177; continue; }
              r4 = r3;
              r4 = r4.text;
              if (typeof r4 === "string") { block = 322; continue; }
            case 177:
              handler = -1;
              r5 = r3;
              r7 = r5 == r2;
              r4 = void 0;
              if (r7) { block = 194; continue; }
              r4 = r5.type;
            case 194:
              handler = -1;
              r5 = "ready";
              if (r4 === r5) { block = 297; continue; }
              r7 = r3;
              r8 = r7 == r2;
              r4 = void 0;
              if (r8) { block = 219; continue; }
              r4 = r7.type;
            case 219:
              handler = -1;
              r7 = "error";
              if (!(r4 === r7)) { block = 458; continue; }
              r4 = r1[3];
              r4 = Reflect.apply(r4, r0, [r7]);
              r7 = r1[6];
              r4 = false;
              r4 = Reflect.apply(r7, r0, [r4]);
              r7 = r1[4];
              r8 = r1[0];
              r4 = r3;
              r10 = r4.code;
              r4 = "office.renderFailed";
              r9 = "encrypted";
              if (!(r10 === r9)) { block = 282; continue; }
              r4 = "office.encrypted";
            case 282:
              handler = -1;
              r4 = Reflect.apply(r8, r0, [r4]);
              r4 = Reflect.apply(r7, r0, [r4]);
              block = 458; continue;
            case 297:
              handler = -1;
              r4 = r1[3];
              r4 = Reflect.apply(r4, r0, [r5]);
              r5 = r1[6];
              r4 = true;
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 458; continue;
            case 322:
              handler = -1;
              r4 = env.p;
              r5 = r4[4];
              r8 = r5.Clipboard;
              r7 = r8.setString;
              r5 = r3;
              r5 = r5.text;
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = r4[0];
              r4 = r4[1];
              r4 = r4[18];
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r4.showToast;
              r4 = {text: null};
              r8 = r1[0];
              r7 = "office.copied";
              r7 = Reflect.apply(r8, r0, [r7]);
              r4.text = r7;
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 458; continue;
            case 406:
              handler = -1;
              r5 = r1[23];
              r4 = r3.begin;
              r3 = r3.end;
              r3 = Reflect.apply(r5, r0, [r6, r4, r3]);
              block = 458; continue;
            case 430:
              handler = -1;
              r3 = r1[9];
              r3 = r3.current;
              if (r3 == r2) { block = 458; continue; }
              r2 = r3.injectJavaScript;
              r1 = r1[20];
              r1 = Reflect.apply(r2, r3, [r1]);
            case 458:
              handler = -1;
              return r0;
            case 460:
              handler = -1;
              r0 = caught;
              r0 = void 0;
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

  // F30011 · onError
  function make30011(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r3 = r4[3];
      r2 = "error";
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r4[6];
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r1]);
      r3 = r4[4];
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.description;
      if (!(r2)) {
        r5 = r4[0];
        r4 = "extensions.preview.loadFailed";
        r2 = Reflect.apply(r5, r0, [r4]);
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F35665
  function make35665(env) {
    return H.capture(function fn35665() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[19];
            r2 = null;
            r4.current = r2;
            r5 = r3[14];
            r4 = r3[18];
            r6 = r4.current;
            r0 = r5 !== r6;
            r6 = r3[15];
            r6 = r6.current;
            if (!r6) { block = 57; continue; }
            r8 = r6.kind;
            r7 = "pdf";
            if (r8 === r7) { block = 172; continue; }
          case 57:
            if (r0) { block = 110; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.abs;
            r10 = r3[12];
            r7 = r3[17];
            r7 = r7.current;
            r7 = r10 - r7;
            r7 = Reflect.apply(r8, r9, [r7]);
            r8 = env.p;
            r1 = r8[8];
            if (!(r7 < r1)) { block = 110; continue; }
            r1 = void 0;
            return r1;
          case 110:
            r8 = r3[17];
            r7 = r3[12];
            r8.current = r7;
            r4.current = r5;
            if (r6) { block = 137; continue; }
            r1 = void 0;
            return r1;
          case 137:
            r6 = r3[9];
            r8 = r6.current;
            if (r8 == r2) { block = 168; continue; }
            r7 = r8.injectJavaScript;
            r6 = env.p;
            r6 = r6[9];
            r6 = Reflect.apply(r7, r8, [r6]);
          case 168:
            r2 = void 0;
            return r2;
          case 172:
            if (r0) { block = 179; continue; }
            r0 = void 0;
            return r0;
          case 179:
            r7 = r3[17];
            r6 = r3[12];
            r7.current = r6;
            r4.current = r5;
            r4 = r3[16];
            r5 = r4.current;
            r4 = "ready";
            if (!(r5 === r4)) { block = 232; continue; }
            r4 = r3[8];
            r0 = void 0;
            r3 = make37978(r0);
            r3 = Reflect.apply(r4, r0, [r3]);
          case 232:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F35666
  function make35666(env) {
    return H.capture(function fn35666() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[19];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = null;
        r1.current = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35667
  function make35667(env) {
    return H.capture(function fn35667(arg1) {
      const value = [];
      value[0] = arg1;
      const value2 = env[0];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[15];
      const value6 = value3(value5);
      const get_OFFICE_MESSAGE_KEYS = value6.OFFICE_MESSAGE_KEYS;
      const value7 = get_OFFICE_MESSAGE_KEYS[arg1];
      const value8 = value2(value7);
      value[1] = value8;
      return value;
    }, env);
  }

  // F35668
  function make35668(env) {
    return H.capture(function fn35668() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37979(scope));
    }, env);
  }

  // F35669
  function make35669(env) {
    return H.capture(function fn35669(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F35670
  function make35670(env) {
    return H.capture(function fn35670(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37980(scope));
    }, env);
  }

  // F35671 · runAction
  function make35671(env) {
    return H.capture(function runAction(arg1) {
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

  // F37978
  function make37978(env) {
    return H.capture(function fn37978(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F37979 · ?anon_0_
  function make37979(env) {
    return H.capture(function fn37979() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 819; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = r17.p.p;
              r14 = "error";
              r13 = false;
              r12 = globalThis;
              r11 = "); true;";
              r10 = ", ";
              r9 = "window.__officePdfRangeData && window.__officePdfRangeData(";
              r8 = null;
              if (r19 === r7) { block = 785; continue; }
            case 79:
              handler = 750;
              r2 = r4;
              r1[5] = r4;
              r19 = r1[4];
              if (r18 === r19) { block = 560; continue; }
              if (r5 === r19) { block = 352; continue; }
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 320; continue; }
              r20 = r1[0];
              r19 = r1[1];
              r20[0] = r0;
              r20 = r19.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.getOfficeFileRevision;
              r20 = Reflect.apply(r20, r16, []);
              r19 = r19[3];
              if (!(r20 === r19)) { block = 297; continue; }
              r19 = r1[1];
              r20 = r19.p;
              r20 = r20[22];
              r20 = r20.current;
              r19 = r19[4];
              if (!(r20 === r19)) { block = 297; continue; }
              r19 = r1[1];
              r19 = r19.p;
              r19 = r19[9];
              r21 = r19.current;
              if (r21 == r8) { block = 288; continue; }
              r19 = r1[0];
              r22 = r1[1];
              r20 = r21.injectJavaScript;
              r23 = r22[0];
              r24 = H.globalValue("JSON");
              r22 = r24.stringify;
              r19 = r19[0];
              r26 = Reflect.apply(r22, r24, [r19]);
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r29 = r9;
              r28 = r23;
              r27 = r10;
              r25 = r11;
              r19 = Reflect.apply(r19, r29, [r28, r27, r26, r25]);
              r19 = Reflect.apply(r20, r21, [r19]);
            case 288:
              handler = 750;
              r1[3] = r18;
              block = 522; continue;
            case 297:
              handler = 750;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 320:
              handler = 750;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 343:
              handler = 750;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 352:
              handler = 750;
              r21 = r1[0];
              r19 = r1[1];
              r20 = r1[2];
              r6 = r20;
              r1[3] = r18;
              r21[1] = r20;
              r20 = r19.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.getOfficeFileRevision;
              r20 = Reflect.apply(r20, r16, []);
              r19 = r19[3];
              if (!(r20 === r19)) { block = 541; continue; }
              r19 = r1[1];
              r20 = r19.p;
              r20 = r20[22];
              r20 = r20.current;
              r19 = r19[4];
              if (!(r20 === r19)) { block = 541; continue; }
              r21 = r1[0];
              r22 = r1[1];
              r19 = r22.p;
              r20 = r19[3];
              r20 = Reflect.apply(r20, r16, [r14]);
              r20 = r19[6];
              r20 = Reflect.apply(r20, r16, [r13]);
              r20 = r19[4];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[16];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.errMsg;
              r21 = r21[1];
              r19 = r19[0];
              r19 = Reflect.apply(r22, r16, [r21, r19]);
              r19 = Reflect.apply(r20, r16, [r19]);
            case 522:
              handler = 750;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 541:
              handler = 750;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 560:
              handler = 750;
              if (r3 === r5) { block = 741; continue; }
              if (r3 === r4) { block = 722; continue; }
              r1[1] = r17;
              r19 = H.scope(null);
              r1[0] = r19;
              r19[0] = r16;
              r20 = r15[0];
              r19 = r15[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.getOfficeFileRevision;
              r20 = Reflect.apply(r19, r16, []);
              r19 = r17[3];
              if (!(r20 === r19)) { block = 703; continue; }
              r19 = r17.p;
              r19 = r19[22];
              r20 = r19.current;
              r19 = r17[4];
              if (!(r20 === r19)) { block = 703; continue; }
              r1[3] = r5;
              r22 = r17[2];
              r21 = r22.readRange;
              r20 = r17[0];
              r19 = r17[1];
              r20 = Reflect.apply(r21, r22, [r20, r19]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 703:
              handler = 750;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 722:
              handler = 750;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 741:
              handler = 750;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 750:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[2] = r19;
              r19 = r1[3];
              if (r18 === r19) { block = 776; continue; }
              r1[4] = r5;
              block = 79; continue;
            case 776:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 785:
              handler = -1;
              if (r3 === r5) { block = 817; continue; }
              if (r3 === r4) { block = 805; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 805:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 817:
              handler = -1;
              throw r0;
            case 819:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37980 · ?anon_0_
  function make37980(env) {
    return H.capture(function fn37980(arg1) {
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
              if (r0 === r4) { block = 809; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = 4;
              r12 = "save";
              r11 = env.p;
              r10 = r11.p;
              r9 = null;
              r8 = "extensions.preview.savedToPhone";
              if (r16 === r7) { block = 775; continue; }
            case 66:
              handler = 727;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 483; continue; }
              if (r5 === r16) { block = 453; continue; }
              if (r4 === r16) { block = 304; continue; }
              if (r7 === r16) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (!(r3 === r4)) { block = 246; continue; }
              r1[4] = r15;
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[25];
              r16 = Reflect.apply(r16, r14, [r9]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 153:
              handler = 727;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 162:
              handler = 727;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 255; continue; }
              r16 = r1[1];
              r16[0] = r0;
              r16 = r16[0];
              if (!r16) { block = 246; continue; }
              r18 = r1[2];
              r16 = r18.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[18];
              r16 = Reflect.apply(r17, r14, [r16]);
              r17 = r16.showToast;
              r16 = {text: null};
              r18 = r18.p;
              r18 = r18[0];
              r18 = Reflect.apply(r18, r14, [r8]);
              r16.text = r18;
              r16 = Reflect.apply(r17, r14, [r16]);
            case 246:
              handler = 727;
              r1[4] = r5;
              block = 413; continue;
            case 255:
              handler = 727;
              r1[4] = r15;
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[25];
              r16 = Reflect.apply(r16, r14, [r9]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 295:
              handler = 727;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 304:
              handler = 727;
              r19 = r1[1];
              r18 = r1[2];
              r16 = r1[3];
              r6 = r16;
              r1[4] = r5;
              r19[1] = r16;
              r20 = r18.p.p;
              r17 = r20[0];
              r16 = r20[1];
              r16 = r16[18];
              r16 = Reflect.apply(r17, r14, [r16]);
              r17 = r16.showToast;
              r16 = {text: null, tone: "warn"};
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[16];
              r20 = Reflect.apply(r21, r14, [r20]);
              r20 = r20.errMsg;
              r19 = r19[1];
              r18 = r18.p;
              r18 = r18[0];
              r18 = Reflect.apply(r20, r14, [r19, r18]);
              r16.text = r18;
              r16 = Reflect.apply(r17, r14, [r16]);
            case 413:
              handler = 727;
              r1[4] = r15;
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[25];
              r16 = Reflect.apply(r16, r14, [r9]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 453:
              handler = 727;
              r17 = r1[2];
              r16 = r1[3];
              r6 = r16;
              r1[4] = r15;
              r17 = r17.p;
              r17 = r17[25];
              r17 = Reflect.apply(r17, r14, [r9]);
              throw r16;
            case 483:
              handler = 727;
              if (r3 === r5) { block = 718; continue; }
              if (r3 === r4) { block = 699; continue; }
              r1[2] = r11;
              r17 = H.scope(null);
              r1[1] = r17;
              r16 = r1[0];
              r17[0] = r14;
              r17 = r10[1];
              if (!r17) { block = 680; continue; }
              if (!r16) { block = 680; continue; }
              r18 = r10[24];
              if (r18) { block = 680; continue; }
              r18 = r10[25];
              r18 = Reflect.apply(r18, r14, [r16]);
              r1[4] = r4;
              if (r16 === r12) { block = 621; continue; }
              r16 = r11.p.p;
              r18 = r16[0];
              r16 = r16[1];
              r16 = r16[17];
              r16 = Reflect.apply(r18, r14, [r16]);
              r16 = r16.shareOfficeFile;
              r18 = Reflect.apply(r16, r14, [r17]);
              r1[5] = r13;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r18;
              return r16;
            case 621:
              handler = 727;
              r16 = r11.p.p;
              r18 = r16[0];
              r16 = r16[1];
              r16 = r16[17];
              r16 = Reflect.apply(r18, r14, [r16]);
              r16 = r16.saveOfficeFile;
              r17 = Reflect.apply(r16, r14, [r17]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 680:
              handler = 727;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 699:
              handler = 727;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 718:
              handler = 727;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 727:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[3] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 766; continue; }
              if (r5 === r16) { block = 757; continue; }
              r1[5] = r4;
              block = 66; continue;
            case 757:
              handler = -1;
              r1[5] = r5;
              block = 66; continue;
            case 766:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 775:
              handler = -1;
              if (r3 === r5) { block = 807; continue; }
              if (r3 === r4) { block = 795; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 795:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 807:
              handler = -1;
              throw r0;
            case 809:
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

  return make2982(void 0);
};
