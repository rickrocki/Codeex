// Metro 2985 · FileViewerScreen
module.exports = function(H) {
  // F2986
  function make2986(env) {
    return H.capture(function module2985(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make19061(void 0);
      scope[8] = make19062(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FileViewerScreen = make19060(scope);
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
      const value13 = {body: null, headerAction: null, headerActionText: null, pressed: null, note: null, scroll: null, textContent: null, mono: null, web: null, edgeZone: null, overlay: null};
      const value14 = {flex: 1};
      value13.body = value14;
      const value15 = {paddingHorizontal: 2, paddingVertical: 6};
      value13.headerAction = value15;
      const value16 = {fontSize: 13, fontWeight: "500", lineHeight: 18};
      value13.headerActionText = value16;
      const value17 = {opacity: 0.75};
      value13.pressed = value17;
      const value18 = {fontSize: 11, paddingHorizontal: 14, paddingBottom: 8, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderBottomWidth = get_hairlineWidth;
      value13.note = value18;
      const value19 = {flex: 1};
      value13.scroll = value19;
      const value20 = {paddingHorizontal: 16, paddingVertical: 12, paddingBottom: 32};
      value13.textContent = value20;
      const value21 = {fontFamily: null, fontSize: 12, lineHeight: 19};
      const value22 = dependencies[24];
      const imported9 = metroRequire(value22);
      const get_monoFamilyFor = imported9.monoFamilyFor;
      const value23 = get_monoFamilyFor("android", "monospace");
      value21.fontFamily = value23;
      value13.mono = value21;
      const value24 = {flex: 1};
      value13.web = value24;
      const value25 = {position: "absolute", left: 0, top: 0, bottom: 0, width: 28};
      value13.edgeZone = value25;
      const value26 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 10};
      value13.overlay = value26;
      const value27 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[9] = value27;
      return void 0;
    }, env);
  }

  // F19060 · FileViewerScreen
  function make19060(env) {
    return H.capture(function FileViewerScreen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r34 = H.scope(env);
            r11 = r12[0];
            r6 = r12[1];
            r5 = r6[7];
            r1 = void 0;
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.c;
            r0 = 106;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = r6[8];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r15 = r5.colors;
            r5 = r6[9];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useT;
            r16 = Reflect.apply(r5, r1, []);
            r34[0] = r16;
            r9 = r12[2];
            r8 = r9.useState;
            r5 = r6[10];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.getFileViewer;
            r8 = Reflect.apply(r8, r1, [r5]);
            r13 = r8;
            r5 = H.begin(r13);
            r8 = r13;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r8 = r5;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 140; continue; }
            r8 = r10;
          case 140:
            r34[1] = r8;
            r10 = void 0;
            if (r2) { block = 174; continue; }
            step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
            r14 = r5;
            r3 = r14 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 174; continue; }
            r10 = r13;
            r2 = r3;
          case 174:
            r34[2] = r10;
            if (r2) { block = 184; continue; }
            H.close(r5, false);
          case 184:
            r10 = r9.useState;
            r5 = r6[10];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.getFileViewerRevision;
            r10 = Reflect.apply(r10, r1, [r5]);
            r13 = r10;
            r5 = H.begin(r13);
            r10 = r13;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r14 = r5;
            r2 = r14 === r1;
            r28 = void 0;
            if (r2) { block = 237; continue; }
            r28 = r10;
          case 237:
            r10 = void 0;
            if (r2) { block = 267; continue; }
            step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
            r14 = r5;
            r3 = r14 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 267; continue; }
            r10 = r13;
            r2 = r3;
          case 267:
            r34[3] = r10;
            if (r2) { block = 277; continue; }
            H.close(r5, false);
          case 277:
            r10 = r9.useState;
            r5 = "loading";
            r10 = Reflect.apply(r10, r1, [r5]);
            r13 = r10;
            r5 = H.begin(r13);
            r10 = r13;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r14 = r5;
            r2 = r14 === r1;
            r20 = void 0;
            if (r2) { block = 319; continue; }
            r20 = r10;
          case 319:
            r10 = void 0;
            if (r2) { block = 349; continue; }
            step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
            r14 = r5;
            r3 = r14 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 349; continue; }
            r10 = r13;
            r2 = r3;
          case 349:
            r34[4] = r10;
            if (r2) { block = 359; continue; }
            H.close(r5, false);
          case 359:
            r5 = r9.useState;
            r2 = null;
            r10 = Reflect.apply(r5, r1, [r2]);
            r13 = r10;
            r5 = H.begin(r13);
            r10 = r13;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r14 = r5;
            r3 = r14 === r1;
            r24 = void 0;
            if (r3) { block = 399; continue; }
            r24 = r10;
          case 399:
            r10 = void 0;
            if (r3) { block = 429; continue; }
            step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
            r14 = r5;
            r4 = r14 === r1;
            r10 = void 0;
            r3 = r4;
            if (r4) { block = 429; continue; }
            r10 = r13;
            r3 = r4;
          case 429:
            r34[5] = r10;
            if (r3) { block = 439; continue; }
            H.close(r5, false);
          case 439:
            r5 = r6[11];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useRetryFeedback;
            r5 = Reflect.apply(r5, r1, [r8]);
            r23 = r5.pending;
            r25 = r5.begin;
            r34[6] = r25;
            r31 = r5.finish;
            r34[7] = r31;
            r5 = r9.useState;
            r0 = 0;
            r10 = Reflect.apply(r5, r1, [r0]);
            r13 = r10;
            r5 = H.begin(r13);
            r10 = r13;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r14 = r5;
            r3 = r14 === r1;
            r27 = void 0;
            if (r3) { block = 524; continue; }
            r27 = r10;
          case 524:
            r10 = void 0;
            if (r3) { block = 554; continue; }
            step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
            r14 = r5;
            r4 = r14 === r1;
            r10 = void 0;
            r3 = r4;
            if (r4) { block = 554; continue; }
            r10 = r13;
            r3 = r4;
          case 554:
            r34[8] = r10;
            if (r3) { block = 564; continue; }
            H.close(r5, false);
          case 564:
            r5 = r9.useRef;
            r37 = Reflect.apply(r5, r1, [r2]);
            r34[9] = r37;
            r5 = r6[12];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useTextScale;
            r10 = Reflect.apply(r5, r1, []);
            r5 = r7[0];
            if (!(r5 === r10)) { block = 611; continue; }
            r29 = r7[1];
            block = 665; continue;
          case 611:
            r5 = r6[13];
            r5 = Reflect.apply(r11, r1, [r5]);
            r13 = r5.webFontScaleScript;
            r5 = r6[13];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.webFontScalePercent;
            r5 = Reflect.apply(r5, r1, [r10]);
            r5 = Reflect.apply(r13, r1, [r5]);
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r5;
            r29 = r5;
          case 665:
            r34[10] = r29;
            r5 = r7[2];
            if (!(r5 === r29)) { block = 687; continue; }
            r13 = r7[3];
            r10 = r7[4];
            block = 727; continue;
          case 687:
            r5 = make30012(r34);
            r14 = [];
            r14[0] = r29;
            r0 = 2;
            r7[r0] = r29;
            r0 = 3;
            r7[r0] = r5;
            r0 = 4;
            r7[r0] = r14;
            r10 = r14;
            r13 = r5;
          case 727:
            r5 = r9.useEffect;
            r5 = Reflect.apply(r5, r1, [r13, r10]);
            r5 = r9.useRef;
            r3 = false;
            r5 = Reflect.apply(r5, r1, [r3]);
            r34[11] = r5;
            r13 = r7[5];
            r5 = globalThis;
            r14 = H.globalValue("Symbol");
            r10 = r14.for;
            r17 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r14, [r17]);
            if (r13 === r10) { block = 790; continue; }
            r13 = r7[5];
            block = 805; continue;
          case 790:
            r10 = make30013(r34);
            r0 = 5;
            r7[r0] = r10;
            r13 = r10;
          case 805:
            r14 = r7[6];
            r18 = H.globalValue("Symbol");
            r10 = r18.for;
            r10 = Reflect.apply(r10, r18, [r17]);
            if (r14 === r10) { block = 839; continue; }
            r18 = r7[6];
            r14 = r7[7];
            block = 868; continue;
          case 839:
            r10 = make30014(r34);
            r19 = [];
            r0 = 6;
            r7[r0] = r10;
            r0 = 7;
            r7[r0] = r19;
            r14 = r19;
            r18 = r10;
          case 868:
            r10 = r9.useEffect;
            r10 = Reflect.apply(r10, r1, [r18, r14]);
            r14 = r7[8];
            r18 = H.globalValue("Symbol");
            r10 = r18.for;
            r10 = Reflect.apply(r10, r18, [r17]);
            if (r14 === r10) { block = 909; continue; }
            r14 = r7[8];
            block = 924; continue;
          case 909:
            r10 = make30015(r34);
            r0 = 8;
            r7[r0] = r10;
            r14 = r10;
          case 924:
            r10 = r7[9];
            if (!(r10 === r27)) { block = 946; continue; }
            r10 = r7[10];
            if (!(r10 === r8)) { block = 946; continue; }
            r10 = r7[11];
            block = 982; continue;
          case 946:
            r18 = [];
            r18[0] = r8;
            r18[1] = r27;
            r0 = 9;
            r7[r0] = r27;
            r0 = 10;
            r7[r0] = r8;
            r0 = 11;
            r7[r0] = r18;
            r10 = r18;
          case 982:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r1, [r14, r10]);
            r9 = r6[14];
            r9 = Reflect.apply(r11, r1, [r9]);
            r10 = r9.useHardwareBack;
            r9 = void 0;
            if (!r8) { block = 1016; continue; }
            r9 = r13;
          case 1016:
            r9 = Reflect.apply(r10, r1, [r9]);
            r9 = r6[15];
            r9 = Reflect.apply(r11, r1, [r9]);
            r14 = r9.useEdgeBackGesture;
            r10 = void 0;
            if (!r8) { block = 1056; continue; }
            r9 = r6[10];
            r9 = Reflect.apply(r11, r1, [r9]);
            r10 = r9.closeFileViewer;
          case 1056:
            r9 = r6[15];
            r9 = Reflect.apply(r11, r1, [r9]);
            r9 = r9.EDGE_BACK_DISCRETE;
            r9 = Reflect.apply(r14, r1, [r10, r9]);
            r19 = "";
            r18 = r19;
            if (!r8) { block = 1369; continue; }
            r14 = r8.type;
            r10 = "image";
            r18 = r19;
            if (!(r14 === r10)) { block = 1369; continue; }
            r14 = r7[12];
            r10 = r15.background;
            if (!(r14 === r10)) { block = 1153; continue; }
            r10 = r7[13];
            if (!(r10 === r16)) { block = 1153; continue; }
            r14 = r7[14];
            r10 = r8.uri;
            if (!(r14 === r10)) { block = 1153; continue; }
            r10 = r7[15];
            block = 1366; continue;
          case 1153:
            r30 = r8.uri;
            r35 = r15.background;
            r14 = "fileViewer.imageFailed";
            r22 = Reflect.apply(r16, r1, [r14]);
            r26 = r30.replace;
            r21 = "&amp;";
            r14 = new RegExp("&", "gu");
            r30 = Reflect.apply(r26, r30, [r14, r21]);
            r26 = r30.replace;
            r21 = "&quot;";
            r14 = new RegExp("\"", "gu");
            r30 = Reflect.apply(r26, r30, [r14, r21]);
            r26 = r30.replace;
            r21 = "&lt;";
            r14 = new RegExp("<", "gu");
            r45 = Reflect.apply(r26, r30, [r14, r21]);
            r21 = H.globalValue("JSON");
            r14 = r21.stringify;
            r43 = Reflect.apply(r14, r21, [r22]);
            r14 = H.globalValue("HermesInternal");
            r30 = r14.concat;
            r42 = "); });\n</script></body></html>";
            r44 = "\" alt=\"\"></div>\n<script>\nvar el = document.getElementById('m');\nfunction post(type, message) {\n  if (!window.ReactNativeWebView) return;\n  window.ReactNativeWebView.postMessage(JSON.stringify({ type: type, message: message || '' }));\n}\nel.addEventListener('load', function () { post('ready'); });\nel.addEventListener('error', function () { post('error', ";
            r46 = ";overflow:hidden}\n#wrap{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box}\nimg{max-width:100%;max-height:100%;object-fit:contain}\n</style></head><body><div id=\"wrap\"><img id=\"m\" src=\"";
            r48 = "<!doctype html><html><head><meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover\">\n<style>\nhtml,body{margin:0;height:100%;background:";
            r47 = r35;
            r14 = Reflect.apply(r30, r48, [r47, r46, r45, r44, r43, r42]);
            r21 = r15.background;
            r0 = 12;
            r7[r0] = r21;
            r0 = 13;
            r7[r0] = r16;
            r21 = r8.uri;
            r0 = 14;
            r7[r0] = r21;
            r0 = 15;
            r7[r0] = r14;
            r10 = r14;
          case 1366:
            r18 = r10;
          case 1369:
            if (r8) { block = 1374; continue; }
            return r2;
          case 1374:
            r10 = r8.type;
            r21 = "code";
            if (r10 === r21) { block = 1402; continue; }
            r22 = r8.type;
            r10 = "text";
            r14 = void 0;
            if (!(r22 === r10)) { block = 1408; continue; }
          case 1402:
            r14 = r8.compare;
          case 1408:
            r34[12] = r14;
            r22 = r7[16];
            r10 = r15.accent;
            if (!(r22 === r10)) { block = 1463; continue; }
            r10 = r7[17];
            if (!(r10 === r14)) { block = 1463; continue; }
            r10 = r7[18];
            if (!(r10 === r16)) { block = 1463; continue; }
            r22 = r7[19];
            r10 = r8.title;
            if (!(r22 === r10)) { block = 1463; continue; }
            r26 = r7[20];
            block = 1687; continue;
          case 1463:
            r10 = void 0;
            if (r14 === r1) { block = 1639; continue; }
            r22 = r12[6];
            r33 = r22.jsx;
            r30 = r12[3];
            r32 = r30.Pressable;
            r30 = {onPress: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r35 = make30016(r34);
            r30.onPress = r35;
            r35 = {top: 8, bottom: 8, left: 8, right: 8};
            r30.hitSlop = r35;
            r35 = r12[8];
            r30.style = r35;
            r38 = "notes.compare";
            r35 = Reflect.apply(r16, r1, [r38]);
            r30.accessibilityLabel = r35;
            r36 = r22.jsx;
            r22 = r12[5];
            r35 = r22.default;
            r22 = {style: null, numberOfLines: 1, children: null};
            r39 = r12[9];
            r40 = r39.headerActionText;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r41 = r15.accent;
            r40.color = r41;
            r39[1] = r40;
            r22.style = r39;
            r38 = Reflect.apply(r16, r1, [r38]);
            r22.children = r38;
            r22 = Reflect.apply(r36, r1, [r35, r22]);
            r30.children = r22;
            r22 = "compare";
            r10 = Reflect.apply(r33, r1, [r32, r30, r22]);
          case 1639:
            r22 = r15.accent;
            r0 = 16;
            r7[r0] = r22;
            r0 = 17;
            r7[r0] = r14;
            r0 = 18;
            r7[r0] = r16;
            r14 = r8.title;
            r0 = 19;
            r7[r0] = r14;
            r0 = 20;
            r7[r0] = r10;
            r26 = r10;
          case 1687:
            r14 = r7[21];
            r10 = r15.accent;
            if (!(r14 === r10)) { block = 1744; continue; }
            r14 = r7[22];
            r10 = r15.text;
            if (!(r14 === r10)) { block = 1744; continue; }
            r10 = r7[23];
            if (!(r10 === r28)) { block = 1744; continue; }
            r14 = r7[24];
            r10 = r8.bookmark;
            if (!(r14 === r10)) { block = 1744; continue; }
            r22 = r7[25];
            block = 1944; continue;
          case 1744:
            r14 = r8.bookmark;
            r10 = null;
            if (!r14) { block = 1890; continue; }
            r14 = r12[6];
            r33 = r14.jsx;
            r14 = r6[17];
            r14 = Reflect.apply(r11, r1, [r14]);
            r32 = r14.BookmarkCaptureAction;
            r30 = {color: null, style: null, textStyle: null, save: null};
            r14 = r15.text;
            r30.color = r14;
            r14 = r12[9];
            r35 = r14.headerAction;
            r30.style = r35;
            r35 = r14.headerActionText;
            r14 = [];
            r14[0] = r35;
            r35 = {color: null};
            r36 = r15.accent;
            r35.color = r36;
            r14[1] = r35;
            r30.textStyle = r14;
            r14 = make30017(r34);
            r30.save = r14;
            r14 = H.globalValue("HermesInternal");
            r35 = r14.concat;
            r14 = "bookmark:";
            r14 = Reflect.apply(r35, r14, [r28]);
            r10 = Reflect.apply(r33, r1, [r32, r30, r14]);
          case 1890:
            r14 = r15.accent;
            r0 = 21;
            r7[r0] = r14;
            r14 = r15.text;
            r0 = 22;
            r7[r0] = r14;
            r0 = 23;
            r7[r0] = r28;
            r14 = r8.bookmark;
            r0 = 24;
            r7[r0] = r14;
            r0 = 25;
            r7[r0] = r10;
            r22 = r10;
          case 1944:
            r10 = r7[26];
            if (!(r10 === r26)) { block = 1966; continue; }
            r10 = r7[27];
            if (!(r10 === r22)) { block = 1966; continue; }
            r10 = r7[28];
            block = 2018; continue;
          case 1966:
            r32 = [];
            r32[0] = r22;
            r32[1] = r26;
            r30 = r32.filter;
            r14 = H.globalValue("Boolean");
            r14 = Reflect.apply(r30, r32, [r14]);
            r0 = 26;
            r7[r0] = r26;
            r0 = 27;
            r7[r0] = r22;
            r0 = 28;
            r7[r0] = r14;
            r10 = r14;
          case 2018:
            r14 = r8.type;
            if (r14 === r21) { block = 4458; continue; }
            r21 = r8.type;
            r14 = "text";
            if (r21 === r14) { block = 3550; continue; }
            r14 = r8.type;
            r22 = "web";
            r21 = void 0;
            if (!(r14 === r22)) { block = 2066; continue; }
            r21 = r8.uri;
          case 2066:
            r14 = r8.type;
            r30 = void 0;
            if (!(r14 === r22)) { block = 2083; continue; }
            r30 = r8.readRoot;
          case 2083:
            r14 = r8.type;
            r26 = "#000";
            r36 = "image";
            if (!(r14 === r36)) { block = 2108; continue; }
            r26 = r15.background;
          case 2108:
            r14 = r7[65];
            if (!(r14 === r26)) { block = 2122; continue; }
            r22 = r7[66];
            block = 2149; continue;
          case 2122:
            r14 = {backgroundColor: null};
            r14.backgroundColor = r26;
            r0 = 65;
            r7[r0] = r26;
            r0 = 66;
            r7[r0] = r14;
            r22 = r14;
          case 2149:
            r14 = H.globalValue("HermesInternal");
            r26 = r14.concat;
            r14 = ":";
            r28 = Reflect.apply(r26, r19, [r28, r14, r27]);
            r14 = r7[67];
            if (!(r14 === r30)) { block = 2201; continue; }
            r14 = r7[68];
            if (!(r14 === r21)) { block = 2201; continue; }
            r14 = r7[69];
            if (!(r14 === r18)) { block = 2201; continue; }
            r27 = r7[70];
            block = 2282; continue;
          case 2201:
            if (r21) { block = 2238; continue; }
            if (r30) { block = 2219; continue; }
            r14 = {html: null};
            r14.html = r18;
            block = 2236; continue;
          case 2219:
            r26 = {html: null, baseUrl: null};
            r26.html = r18;
            r26.baseUrl = r30;
            r14 = r26;
          case 2236:
            block = 2251; continue;
          case 2238:
            r26 = {uri: null};
            r26.uri = r21;
            r14 = r26;
          case 2251:
            r0 = 67;
            r7[r0] = r30;
            r0 = 68;
            r7[r0] = r21;
            r0 = 69;
            r7[r0] = r18;
            r0 = 70;
            r7[r0] = r14;
            r27 = r14;
          case 2282:
            r18 = r7[71];
            r21 = H.globalValue("Symbol");
            r14 = r21.for;
            r14 = Reflect.apply(r14, r21, [r17]);
            if (r18 === r14) { block = 2312; continue; }
            r35 = r7[71];
            block = 2332; continue;
          case 2312:
            r14 = ["*"];
            r0 = 71;
            r7[r0] = r14;
            r35 = r14;
          case 2332:
            r18 = r7[72];
            r21 = H.globalValue("Symbol");
            r14 = r21.for;
            r14 = Reflect.apply(r14, r21, [r17]);
            if (r18 === r14) { block = 2362; continue; }
            r33 = r7[72];
            block = 2377; continue;
          case 2362:
            r14 = make30018(r34);
            r0 = 72;
            r7[r0] = r14;
            r33 = r14;
          case 2377:
            r14 = r7[73];
            if (!(r14 === r31)) { block = 2403; continue; }
            r14 = r7[74];
            if (!(r14 === r16)) { block = 2403; continue; }
            r26 = r7[75];
            r21 = r7[76];
            block = 2447; continue;
          case 2403:
            r14 = make30019(r34);
            r18 = make30020(r34);
            r0 = 73;
            r7[r0] = r31;
            r0 = 74;
            r7[r0] = r16;
            r0 = 75;
            r7[r0] = r14;
            r0 = 76;
            r7[r0] = r18;
            r21 = r18;
            r26 = r14;
          case 2447:
            r14 = r7[77];
            if (!(r14 === r22)) { block = 2461; continue; }
            r18 = r7[78];
            block = 2500; continue;
          case 2461:
            r14 = r12[9];
            r31 = r14.web;
            r14 = [];
            r14[0] = r31;
            r14[1] = r22;
            r0 = 77;
            r7[r0] = r22;
            r0 = 78;
            r7[r0] = r14;
            r18 = r14;
          case 2500:
            r14 = r7[79];
            if (!(r14 === r30)) { block = 2565; continue; }
            r14 = r7[80];
            if (!(r14 === r29)) { block = 2565; continue; }
            r14 = r7[81];
            if (!(r14 === r28)) { block = 2565; continue; }
            r14 = r7[82];
            if (!(r14 === r27)) { block = 2565; continue; }
            r14 = r7[83];
            if (!(r14 === r26)) { block = 2565; continue; }
            r14 = r7[84];
            if (!(r14 === r21)) { block = 2565; continue; }
            r14 = r7[85];
            if (!(r14 === r18)) { block = 2565; continue; }
            r22 = r7[86];
            block = 2701; continue;
          case 2565:
            r14 = r12[6];
            r32 = r14.jsx;
            r14 = r6[22];
            r14 = Reflect.apply(r11, r1, [r14]);
            r31 = r14.WebView;
            r14 = {ref: null, source: null, originWhitelist: null, allowFileAccess: true, allowFileAccessFromFileURLs: false, allowingReadAccessToURL: null, injectedJavaScript: null, mediaPlaybackRequiresUserAction: false, javaScriptEnabled: true, domStorageEnabled: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, setSupportMultipleWindows: false, onNavigationStateChange: null, onMessage: null, onError: null, style: null};
            r14.ref = r37;
            r14.source = r27;
            r14.originWhitelist = r35;
            r14.allowingReadAccessToURL = r30;
            r14.injectedJavaScript = r29;
            r14.onNavigationStateChange = r33;
            r14.onMessage = r26;
            r14.onError = r21;
            r14.style = r18;
            r14 = Reflect.apply(r32, r1, [r31, r14, r28]);
            r0 = 79;
            r7[r0] = r30;
            r0 = 80;
            r7[r0] = r29;
            r0 = 81;
            r7[r0] = r28;
            r0 = 82;
            r7[r0] = r27;
            r0 = 83;
            r7[r0] = r26;
            r0 = 84;
            r7[r0] = r21;
            r0 = 85;
            r7[r0] = r18;
            r0 = 86;
            r7[r0] = r14;
            r22 = r14;
          case 2701:
            r18 = r7[87];
            r21 = H.globalValue("Symbol");
            r14 = r21.for;
            r14 = Reflect.apply(r14, r21, [r17]);
            if (r18 === r14) { block = 2731; continue; }
            r27 = r7[87];
            block = 2785; continue;
          case 2731:
            r14 = r12[6];
            r21 = r14.jsx;
            r14 = r12[3];
            r18 = r14.View;
            r14 = {style: null};
            r26 = r12[9];
            r26 = r26.edgeZone;
            r14.style = r26;
            r14 = Reflect.apply(r21, r1, [r18, r14]);
            r0 = 87;
            r7[r0] = r14;
            r27 = r14;
          case 2785:
            r14 = r7[88];
            if (!(r14 === r9)) { block = 2799; continue; }
            r21 = r7[89];
            block = 2860; continue;
          case 2799:
            r14 = r12[6];
            r26 = r14.jsx;
            r14 = r6[20];
            r14 = Reflect.apply(r11, r1, [r14]);
            r18 = r14.GestureDetector;
            r14 = {gesture: null, children: null};
            r14.gesture = r9;
            r14.children = r27;
            r14 = Reflect.apply(r26, r1, [r18, r14]);
            r0 = 88;
            r7[r0] = r9;
            r0 = 89;
            r7[r0] = r14;
            r21 = r14;
          case 2860:
            r14 = r7[90];
            if (!(r14 === r25)) { block = 2936; continue; }
            r18 = r7[91];
            r14 = r15.background;
            if (!(r18 === r14)) { block = 2936; continue; }
            r14 = r7[92];
            if (!(r14 === r24)) { block = 2936; continue; }
            r14 = r7[93];
            if (!(r14 === r23)) { block = 2936; continue; }
            r14 = r7[94];
            if (!(r14 === r20)) { block = 2936; continue; }
            r14 = r7[95];
            if (!(r14 === r16)) { block = 2936; continue; }
            r18 = r7[96];
            r14 = r8.type;
            if (!(r18 === r14)) { block = 2936; continue; }
            r18 = r7[97];
            block = 3292; continue;
          case 2936:
            r26 = "error";
            r14 = null;
            if (!(r20 === r26)) { block = 3222; continue; }
            r29 = r12[6];
            r28 = r29.jsx;
            r26 = r12[3];
            r27 = r26.View;
            r26 = {style: null, children: null};
            r30 = r12[9];
            r31 = r30.overlay;
            r30 = [];
            r30[0] = r31;
            r31 = {backgroundColor: null};
            r32 = r15.background;
            r31.backgroundColor = r32;
            r30[1] = r31;
            r26.style = r30;
            r31 = r29.jsx;
            r29 = r6[23];
            r29 = Reflect.apply(r11, r1, [r29]);
            r30 = r29.FailureView;
            r29 = r8.type;
            if (r29 === r36) { block = 3055; continue; }
            r29 = "fileViewer.pageFailed";
            r32 = Reflect.apply(r16, r1, [r29]);
            block = 3064; continue;
          case 3055:
            r29 = "fileViewer.imageOpenFailed";
            r32 = Reflect.apply(r16, r1, [r29]);
          case 3064:
            r29 = {size: "page", title: null, message: null, actions: null};
            r29.title = r32;
            r32 = r24;
            if (!(r32 == r2)) { block = 3108; continue; }
            r35 = r8.type;
            r33 = null;
            if (!(r35 === r36)) { block = 3105; continue; }
            r35 = "fileViewer.svgFailed";
            r33 = Reflect.apply(r16, r1, [r35]);
          case 3105:
            r32 = r33;
          case 3108:
            r29.message = r32;
            r33 = {label: null, kind: "secondary", onPress: null};
            r32 = "fileViewer.close";
            r32 = Reflect.apply(r16, r1, [r32]);
            r33.label = r32;
            r32 = r6[10];
            r32 = Reflect.apply(r11, r1, [r32]);
            r32 = r32.closeFileViewer;
            r33.onPress = r32;
            r32 = [];
            r32[0] = r33;
            r33 = {label: null, busy: null, onPress: null};
            r35 = "fileViewer.retry";
            r35 = Reflect.apply(r16, r1, [r35]);
            r33.label = r35;
            r33.busy = r23;
            r34 = make30021(r34);
            r33.onPress = r34;
            r32[1] = r33;
            r29.actions = r32;
            r29 = Reflect.apply(r31, r1, [r30, r29]);
            r26.children = r29;
            r14 = Reflect.apply(r28, r1, [r27, r26]);
          case 3222:
            r0 = 90;
            r7[r0] = r25;
            r25 = r15.background;
            r0 = 91;
            r7[r0] = r25;
            r0 = 92;
            r7[r0] = r24;
            r0 = 93;
            r7[r0] = r23;
            r0 = 94;
            r7[r0] = r20;
            r0 = 95;
            r7[r0] = r16;
            r20 = r8.type;
            r0 = 96;
            r7[r0] = r20;
            r0 = 97;
            r7[r0] = r14;
            r18 = r14;
          case 3292:
            r14 = r7[98];
            if (!(r14 === r22)) { block = 3322; continue; }
            r14 = r7[99];
            if (!(r14 === r21)) { block = 3322; continue; }
            r14 = r7[100];
            if (!(r14 === r18)) { block = 3322; continue; }
            r20 = r7[101];
            block = 3416; continue;
          case 3322:
            r14 = r12[6];
            r24 = r14.jsxs;
            r14 = r12[3];
            r23 = r14.View;
            r14 = {style: null, children: null};
            r25 = r12[9];
            r25 = r25.body;
            r14.style = r25;
            r25 = [];
            r25[0] = r22;
            r25[1] = r21;
            r25[2] = r18;
            r14.children = r25;
            r14 = Reflect.apply(r24, r1, [r23, r14]);
            r0 = 98;
            r7[r0] = r22;
            r0 = 99;
            r7[r0] = r21;
            r0 = 100;
            r7[r0] = r18;
            r0 = 101;
            r7[r0] = r14;
            r20 = r14;
          case 3416:
            r14 = r7[102];
            if (!(r14 === r10)) { block = 3451; continue; }
            r14 = r7[103];
            if (!(r14 === r20)) { block = 3451; continue; }
            r18 = r7[104];
            r14 = r8.title;
            if (!(r18 === r14)) { block = 3451; continue; }
            r14 = r7[105];
            block = 3548; continue;
          case 3451:
            r18 = r12[6];
            r22 = r18.jsx;
            r18 = r6[21];
            r18 = Reflect.apply(r11, r1, [r18]);
            r21 = r18.ShellOverlay;
            r18 = {visible: true, title: null, onBack: null, actions: null, children: null};
            r23 = r8.title;
            r18.title = r23;
            r18.onBack = r13;
            r18.actions = r10;
            r18.children = r20;
            r18 = Reflect.apply(r22, r1, [r21, r18]);
            r0 = 102;
            r7[r0] = r10;
            r0 = 103;
            r7[r0] = r20;
            r20 = r8.title;
            r0 = 104;
            r7[r0] = r20;
            r0 = 105;
            r7[r0] = r18;
            r14 = r18;
          case 3548:
            return r14;
          case 3550:
            r18 = r7[45];
            r14 = r15.border;
            if (!(r18 === r14)) { block = 3607; continue; }
            r18 = r7[46];
            r14 = r15.textMuted;
            if (!(r18 === r14)) { block = 3607; continue; }
            r14 = r7[47];
            if (!(r14 === r16)) { block = 3607; continue; }
            r18 = r7[48];
            r14 = r8.truncated;
            if (!(r18 === r14)) { block = 3607; continue; }
            r20 = r7[49];
            block = 3769; continue;
          case 3607:
            r18 = r8.truncated;
            r14 = null;
            if (!r18) { block = 3715; continue; }
            r18 = r12[6];
            r22 = r18.jsx;
            r18 = r12[5];
            r21 = r18.default;
            r18 = {style: null, numberOfLines: 1, children: null};
            r23 = r12[9];
            r24 = r23.note;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null, borderBottomColor: null};
            r25 = r15.textMuted;
            r24.color = r25;
            r25 = r15.border;
            r24.borderBottomColor = r25;
            r23[1] = r24;
            r18.style = r23;
            r23 = "fileViewer.truncated";
            r23 = Reflect.apply(r16, r1, [r23]);
            r18.children = r23;
            r14 = Reflect.apply(r22, r1, [r21, r18]);
          case 3715:
            r18 = r15.border;
            r0 = 45;
            r7[r0] = r18;
            r18 = r15.textMuted;
            r0 = 46;
            r7[r0] = r18;
            r0 = 47;
            r7[r0] = r16;
            r16 = r8.truncated;
            r0 = 48;
            r7[r0] = r16;
            r0 = 49;
            r7[r0] = r14;
            r20 = r14;
          case 3769:
            r16 = r7[50];
            r14 = r15.text;
            if (!(r16 === r14)) { block = 3818; continue; }
            r16 = r7[51];
            r14 = r8.markdown;
            if (!(r16 === r14)) { block = 3818; continue; }
            r16 = r7[52];
            r14 = r8.text;
            if (!(r16 === r14)) { block = 3818; continue; }
            r18 = r7[53];
            block = 4041; continue;
          case 3818:
            r23 = r12[6];
            r21 = r23.jsx;
            r14 = r12[3];
            r16 = r14.ScrollView;
            r14 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r24 = r12[9];
            r22 = r24.scroll;
            r14.style = r22;
            r22 = r24.textContent;
            r14.contentContainerStyle = r22;
            r22 = r8.markdown;
            r25 = r23.jsx;
            if (r22) { block = 3954; continue; }
            r22 = r12[5];
            r23 = r22.default;
            r22 = {selectable: true, style: null, children: null};
            r26 = r24.mono;
            r24 = [];
            r24[0] = r26;
            r26 = {color: null};
            r27 = r15.text;
            r26.color = r27;
            r24[1] = r26;
            r22.style = r24;
            r24 = r8.text;
            r22.children = r24;
            r22 = Reflect.apply(r25, r1, [r23, r22]);
            block = 3984; continue;
          case 3954:
            r23 = r12[4];
            r24 = r23.default;
            r23 = {children: null};
            r26 = r8.text;
            r23.children = r26;
            r22 = Reflect.apply(r25, r1, [r24, r23]);
          case 3984:
            r14.children = r22;
            r14 = Reflect.apply(r21, r1, [r16, r14]);
            r15 = r15.text;
            r0 = 50;
            r7[r0] = r15;
            r15 = r8.markdown;
            r0 = 51;
            r7[r0] = r15;
            r15 = r8.text;
            r0 = 52;
            r7[r0] = r15;
            r0 = 53;
            r7[r0] = r14;
            r18 = r14;
          case 4041:
            r15 = r7[54];
            r16 = H.globalValue("Symbol");
            r14 = r16.for;
            r14 = Reflect.apply(r14, r16, [r17]);
            if (r15 === r14) { block = 4071; continue; }
            r22 = r7[54];
            block = 4125; continue;
          case 4071:
            r14 = r12[6];
            r16 = r14.jsx;
            r14 = r12[3];
            r15 = r14.View;
            r14 = {style: null};
            r21 = r12[9];
            r21 = r21.edgeZone;
            r14.style = r21;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            r0 = 54;
            r7[r0] = r14;
            r22 = r14;
          case 4125:
            r14 = r7[55];
            if (!(r14 === r9)) { block = 4139; continue; }
            r15 = r7[56];
            block = 4200; continue;
          case 4139:
            r14 = r12[6];
            r21 = r14.jsx;
            r14 = r6[20];
            r14 = Reflect.apply(r11, r1, [r14]);
            r16 = r14.GestureDetector;
            r14 = {gesture: null, children: null};
            r14.gesture = r9;
            r14.children = r22;
            r14 = Reflect.apply(r21, r1, [r16, r14]);
            r0 = 55;
            r7[r0] = r9;
            r0 = 56;
            r7[r0] = r14;
            r15 = r14;
          case 4200:
            r14 = r7[57];
            if (!(r14 === r20)) { block = 4230; continue; }
            r14 = r7[58];
            if (!(r14 === r18)) { block = 4230; continue; }
            r14 = r7[59];
            if (!(r14 === r15)) { block = 4230; continue; }
            r16 = r7[60];
            block = 4324; continue;
          case 4230:
            r14 = r12[6];
            r22 = r14.jsxs;
            r14 = r12[3];
            r21 = r14.View;
            r14 = {style: null, children: null};
            r23 = r12[9];
            r23 = r23.body;
            r14.style = r23;
            r23 = [];
            r23[0] = r20;
            r23[1] = r18;
            r23[2] = r15;
            r14.children = r23;
            r14 = Reflect.apply(r22, r1, [r21, r14]);
            r0 = 57;
            r7[r0] = r20;
            r0 = 58;
            r7[r0] = r18;
            r0 = 59;
            r7[r0] = r15;
            r0 = 60;
            r7[r0] = r14;
            r16 = r14;
          case 4324:
            r14 = r7[61];
            if (!(r14 === r10)) { block = 4359; continue; }
            r14 = r7[62];
            if (!(r14 === r16)) { block = 4359; continue; }
            r15 = r7[63];
            r14 = r8.title;
            if (!(r15 === r14)) { block = 4359; continue; }
            r14 = r7[64];
            block = 4456; continue;
          case 4359:
            r15 = r12[6];
            r20 = r15.jsx;
            r15 = r6[21];
            r15 = Reflect.apply(r11, r1, [r15]);
            r18 = r15.ShellOverlay;
            r15 = {visible: true, title: null, onBack: null, actions: null, children: null};
            r21 = r8.title;
            r15.title = r21;
            r15.onBack = r13;
            r15.actions = r10;
            r15.children = r16;
            r15 = Reflect.apply(r20, r1, [r18, r15]);
            r0 = 61;
            r7[r0] = r10;
            r0 = 62;
            r7[r0] = r16;
            r16 = r8.title;
            r0 = 63;
            r7[r0] = r16;
            r0 = 64;
            r7[r0] = r15;
            r14 = r15;
          case 4456:
            return r14;
          case 4458:
            r18 = r8.title;
            r14 = r8.text;
            r16 = r14.length;
            r14 = H.globalValue("HermesInternal");
            r15 = r14.concat;
            r14 = ":";
            r16 = Reflect.apply(r15, r19, [r18, r14, r16]);
            r14 = r7[29];
            if (!(r14 === r16)) { block = 4566; continue; }
            r15 = r7[30];
            r14 = r8.lang;
            if (!(r15 === r14)) { block = 4566; continue; }
            r15 = r7[31];
            r14 = r8.text;
            if (!(r15 === r14)) { block = 4566; continue; }
            r15 = r7[32];
            r14 = r8.title;
            if (!(r15 === r14)) { block = 4566; continue; }
            r15 = r7[33];
            r14 = r8.truncated;
            if (!(r15 === r14)) { block = 4566; continue; }
            r15 = r7[34];
            block = 4712; continue;
          case 4566:
            r14 = r12[6];
            r19 = r14.jsx;
            r14 = r6[19];
            r14 = Reflect.apply(r11, r1, [r14]);
            r18 = r14.CodeViewer;
            r14 = {title: null, text: null, lang: null, truncated: null};
            r20 = r8.title;
            r14.title = r20;
            r20 = r8.text;
            r14.text = r20;
            r20 = r8.lang;
            r14.lang = r20;
            r20 = r8.truncated;
            r14.truncated = r20;
            r14 = Reflect.apply(r19, r1, [r18, r14, r16]);
            r0 = 29;
            r7[r0] = r16;
            r16 = r8.lang;
            r0 = 30;
            r7[r0] = r16;
            r16 = r8.text;
            r0 = 31;
            r7[r0] = r16;
            r16 = r8.title;
            r0 = 32;
            r7[r0] = r16;
            r16 = r8.truncated;
            r0 = 33;
            r7[r0] = r16;
            r0 = 34;
            r7[r0] = r14;
            r15 = r14;
          case 4712:
            r14 = r7[35];
            r16 = H.globalValue("Symbol");
            r5 = r16.for;
            r5 = Reflect.apply(r5, r16, [r17]);
            if (r14 === r5) { block = 4742; continue; }
            r18 = r7[35];
            block = 4796; continue;
          case 4742:
            r5 = r12[6];
            r16 = r5.jsx;
            r5 = r12[3];
            r14 = r5.View;
            r5 = {style: null};
            r17 = r12[9];
            r17 = r17.edgeZone;
            r5.style = r17;
            r5 = Reflect.apply(r16, r1, [r14, r5]);
            r0 = 35;
            r7[r0] = r5;
            r18 = r5;
          case 4796:
            r5 = r7[36];
            if (!(r5 === r9)) { block = 4810; continue; }
            r14 = r7[37];
            block = 4871; continue;
          case 4810:
            r5 = r12[6];
            r17 = r5.jsx;
            r5 = r6[20];
            r5 = Reflect.apply(r11, r1, [r5]);
            r16 = r5.GestureDetector;
            r5 = {gesture: null, children: null};
            r5.gesture = r9;
            r5.children = r18;
            r5 = Reflect.apply(r17, r1, [r16, r5]);
            r0 = 36;
            r7[r0] = r9;
            r0 = 37;
            r7[r0] = r5;
            r14 = r5;
          case 4871:
            r5 = r7[38];
            if (!(r5 === r15)) { block = 4893; continue; }
            r5 = r7[39];
            if (!(r5 === r14)) { block = 4893; continue; }
            r9 = r7[40];
            block = 4976; continue;
          case 4893:
            r5 = r12[6];
            r17 = r5.jsxs;
            r5 = r12[3];
            r16 = r5.View;
            r5 = {style: null, children: null};
            r18 = r12[9];
            r18 = r18.body;
            r5.style = r18;
            r18 = [];
            r18[0] = r15;
            r18[1] = r14;
            r5.children = r18;
            r5 = Reflect.apply(r17, r1, [r16, r5]);
            r0 = 38;
            r7[r0] = r15;
            r0 = 39;
            r7[r0] = r14;
            r0 = 40;
            r7[r0] = r5;
            r9 = r5;
          case 4976:
            r5 = r7[41];
            if (!(r5 === r10)) { block = 5011; continue; }
            r5 = r7[42];
            if (!(r5 === r9)) { block = 5011; continue; }
            r14 = r7[43];
            r5 = r8.title;
            if (!(r14 === r5)) { block = 5011; continue; }
            r5 = r7[44];
            block = 5108; continue;
          case 5011:
            r12 = r12[6];
            r12 = r12.jsx;
            r6 = r6[21];
            r6 = Reflect.apply(r11, r1, [r6]);
            r11 = r6.ShellOverlay;
            r6 = {visible: true, title: null, onBack: null, actions: null, children: null};
            r14 = r8.title;
            r6.title = r14;
            r6.onBack = r13;
            r6.actions = r10;
            r6.children = r9;
            r6 = Reflect.apply(r12, r1, [r11, r6]);
            r0 = 41;
            r7[r0] = r10;
            r0 = 42;
            r7[r0] = r9;
            r8 = r8.title;
            r0 = 43;
            r7[r0] = r8;
            r0 = 44;
            r7[r0] = r6;
            r5 = r6;
          case 5108:
            return r5;
        }
      }
    }, env);
  }

  // F19061 · _temp2
  function make19061(env) {
    return H.capture(function _temp2(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F19062 · _temp
  function make19062(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[9];
      r3 = r2.headerAction;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F30012 · t1
  function make30012(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[9];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.injectJavaScript;
        r1 = r1[10];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30013 · t3
  function make30013(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[9];
            r3 = r1.current;
            if (!r3) { block = 27; continue; }
            r2 = r2[11];
            r2 = r2.current;
            if (r2) { block = 61; continue; }
          case 27:
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[10];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.closeFileViewer;
            r2 = Reflect.apply(r2, r0, []);
            return r0;
          case 61:
            r2 = r1.current;
            r1 = r2.goBack;
            r1 = Reflect.apply(r1, r2, []);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F30014 · t4
  function make30014(env) {
    return H.capture(function t4() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_subscribeFileViewer = value4.subscribeFileViewer;
      const value5 = make35672(env);
      return get_subscribeFileViewer(value5);
    }, env);
  }

  // F30015 · t6
  function make30015(env) {
    return H.capture(function t6() {
      const value = env[4];
      value("loading");
      const value2 = env[5];
      value2(null);
      const value3 = env[11];
      value3.current = false;
      return void 0;
    }, env);
  }

  // F30016 · onPress
  function make30016(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.openVersionCompareForFile;
      r1 = {api: null, path: null, name: null};
      r5 = r3[12];
      r4 = r5.api;
      r1.api = r4;
      r4 = r5.path;
      r1.path = r4;
      r3 = r3[1];
      r3 = r3.title;
      r1.name = r3;
      r3 = r5.workspaceId;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {workspaceId: null};
        r6 = r5.workspaceId;
        r4.workspaceId = r6;
        r3 = r4;
      }
      r8 = r1;
      r7 = r3;
      r3 = H.spread(r8, r7);
      r3 = r5.repo;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {repo: null};
        r5 = r5.repo;
        r4.repo = r5;
        r3 = r4;
      }
      r8 = r1;
      r7 = r3;
      r3 = H.spread(r8, r7);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F30017 · save
  function make30017(env) {
    return H.capture(function save(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[18];
      const value4 = value(value3);
      const get_saveFileBookmark = value4.saveFileBookmark;
      const value5 = env[1];
      const get_bookmark = value5.bookmark;
      return get_saveFileBookmark(get_bookmark, arg1);
    }, env);
  }

  // F30018 · t17
  function make30018(env) {
    return H.capture(function t17(arg1) {
      const value = env[11];
      const get_canGoBack = arg1.canGoBack;
      value.current = get_canGoBack;
      return void 0;
    }, env);
  }

  // F30019 · t18
  function make30019(env) {
    return H.capture(function t18(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r2 = void 0;
              handler = 165;
              r1 = arg1;
              r3 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r1 = r1.nativeEvent;
              r1 = r1.data;
              r2 = Reflect.apply(r3, r4, [r1]);
              handler = -1;
              r1 = r2;
              r5 = null;
              r3 = r1 == r5;
              r4 = void 0;
              if (r3) { block = 54; continue; }
              r4 = r1.type;
            case 54:
              handler = -1;
              r1 = env;
              r3 = "ready";
              if (r4 === r3) { block = 143; continue; }
              r6 = r2;
              r7 = r6 == r5;
              r4 = void 0;
              if (r7) { block = 82; continue; }
              r4 = r6.type;
            case 82:
              handler = -1;
              r6 = "error";
              if (!(r4 === r6)) { block = 163; continue; }
              r4 = r1[4];
              r4 = Reflect.apply(r4, r0, [r6]);
              r6 = r1[7];
              r4 = false;
              r4 = Reflect.apply(r6, r0, [r4]);
              r4 = r1[5];
              r2 = r2.message;
              if (!(r2 == r5)) { block = 136; continue; }
              r6 = r1[0];
              r5 = "fileViewer.imageFailed";
              r2 = Reflect.apply(r6, r0, [r5]);
            case 136:
              handler = -1;
              r2 = Reflect.apply(r4, r0, [r2]);
              block = 163; continue;
            case 143:
              handler = -1;
              r2 = r1[4];
              r2 = Reflect.apply(r2, r0, [r3]);
              r2 = r1[7];
              r1 = true;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 163:
              handler = -1;
              return r0;
            case 165:
              handler = -1;
              r1 = caught;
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

  // F30020 · t19
  function make30020(env) {
    return H.capture(function t19() {
      const value = env[4];
      value("error");
      const value2 = env[7];
      value2(false);
      const value3 = env[5];
      const value4 = env[0];
      const value5 = value4("fileViewer.pageFailed");
      value3(value5);
      return void 0;
    }, env);
  }

  // F30021 · onPress
  function make30021(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[6];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (r3) {
        r4 = r2[4];
        r3 = "loading";
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r2[5];
        r1 = null;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = r2[8];
        r2 = env.p;
        r2 = r2[7];
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F35672
  function make35672(env) {
    return H.capture(function fn35672(arg1) {
      const value = env[2];
      value(arg1);
      const value2 = env[3];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[10];
      const value6 = value3(value5);
      const get_getFileViewerRevision = value6.getFileViewerRevision;
      const value7 = get_getFileViewerRevision();
      value2(value7);
      return void 0;
    }, env);
  }

  return make2986(void 0);
};
