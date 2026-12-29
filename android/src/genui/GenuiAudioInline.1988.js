// Metro 1988 · GenuiAudioInline
module.exports = function(H) {
  // F1989
  function make1989(env) {
    return H.capture(function module1988(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make13911(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiAudioInline = make13912(scope);
      exports.GenuiVideoInline = make13913(scope);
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
      scope[7] = 56;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {wrap: null, label: null, frame: null, web: null, loadingOverlay: null, stopButton: null, stopGlyph: null, fallbackFill: null, fallbackText: null, cover: null, coverRow: null, playButtonAudio: null, coverLayer: null, coverImage: null, playButton: null, playGlyph: null, coverHint: null};
      const value14 = {rowGap: 4};
      value13.wrap = value14;
      const value15 = {fontSize: 12};
      value13.label = value15;
      const value16 = {borderWidth: null, borderRadius: 12, overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.borderWidth = get_hairlineWidth;
      value13.frame = value16;
      const value17 = {flex: 1, backgroundColor: "transparent"};
      value13.web = value17;
      const value18 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center"};
      value13.loadingOverlay = value18;
      const value19 = {position: "absolute", top: 6, right: 6, width: 28, height: 28, borderRadius: 14, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value19.borderWidth = get_hairlineWidth2;
      value13.stopButton = value19;
      const value20 = {fontSize: 13, lineHeight: 16};
      value13.stopGlyph = value20;
      const value21 = {flex: 1, justifyContent: "center", paddingHorizontal: 12};
      value13.fallbackFill = value21;
      const value22 = {fontSize: 12};
      value13.fallbackText = value22;
      const value23 = {flex: 1, alignItems: "center", justifyContent: "center", rowGap: 6};
      value13.cover = value23;
      const value24 = {flexDirection: "row", columnGap: 10};
      value13.coverRow = value24;
      const value25 = {width: 30, height: 30, borderRadius: 15};
      value13.playButtonAudio = value25;
      const value26 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0};
      value13.coverLayer = value26;
      const value27 = {width: "100%", height: "100%"};
      value13.coverImage = value27;
      const value28 = {width: 44, height: 44, borderRadius: 22, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value28.borderWidth = get_hairlineWidth3;
      value13.playButton = value28;
      const value29 = {fontSize: 16, lineHeight: 20};
      value13.playGlyph = value29;
      const value30 = {fontSize: 12};
      value13.coverHint = value30;
      const value31 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[9] = value31;
      return void 0;
    }, env);
  }

  // F13911 · Player
  function make13911(env) {
    return H.capture(function Player(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r6 = arg1;
            r24 = r13[0];
            r20 = r13[1];
            r7 = r20[7];
            r2 = void 0;
            r7 = Reflect.apply(r24, r2, [r7]);
            r7 = r7.c;
            r0 = 35;
            r8 = Reflect.apply(r7, r2, [r0]);
            r15 = r6.kind;
            r21 = r6.src;
            r12 = r6.poster;
            r10 = r6.height;
            r11 = r6.aspectRatio;
            r7 = r6.label;
            r6 = r20[8];
            r6 = Reflect.apply(r24, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r18 = r6.colors;
            r6 = r20[9];
            r6 = Reflect.apply(r24, r2, [r6]);
            r6 = r6.useT;
            r9 = Reflect.apply(r6, r2, []);
            r6 = r13[2];
            r16 = r6.default;
            r14 = r16.useState;
            r4 = false;
            r16 = Reflect.apply(r14, r16, [r4]);
            r19 = r16;
            r14 = H.begin(r19);
            r16 = r19;
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r3 = r17 === r2;
            r17 = void 0;
            if (r3) { block = 161; continue; }
            r17 = r16;
          case 161:
            r16 = void 0;
            if (r3) { block = 191; continue; }
            step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
            r22 = r14;
            r5 = r22 === r2;
            r16 = void 0;
            r3 = r5;
            if (r5) { block = 191; continue; }
            r16 = r19;
            r3 = r5;
          case 191:
            r28 = H.scope(null);
            r28[0] = r16;
            if (r3) { block = 207; continue; }
            H.close(r14, false);
          case 207:
            r16 = r6.default;
            r14 = r16.useState;
            r16 = Reflect.apply(r14, r16, [r4]);
            r22 = r16;
            r14 = H.begin(r22);
            r16 = r22;
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r19 = r14;
            r3 = r19 === r2;
            r19 = void 0;
            if (r3) { block = 250; continue; }
            r19 = r16;
          case 250:
            r16 = void 0;
            if (r3) { block = 280; continue; }
            step = H.next(r14); if (step) { r22 = step.value; } else { r14 = r22 = void 0; };
            r23 = r14;
            r5 = r23 === r2;
            r16 = void 0;
            r3 = r5;
            if (r5) { block = 280; continue; }
            r16 = r22;
            r3 = r5;
          case 280:
            r28[1] = r16;
            if (r3) { block = 290; continue; }
            H.close(r14, false);
          case 290:
            r14 = r6.default;
            r6 = r14.useState;
            r14 = Reflect.apply(r6, r14, [r4]);
            r22 = r14;
            r6 = H.begin(r22);
            r14 = r22;
            step = H.next(r6); if (step) { r16 = step.value; } else { r6 = r16 = void 0; };
            r14 = r6;
            r4 = r14 === r2;
            r14 = void 0;
            if (r4) { block = 333; continue; }
            r14 = r16;
          case 333:
            r16 = void 0;
            if (r4) { block = 363; continue; }
            step = H.next(r6); if (step) { r22 = step.value; } else { r6 = r22 = void 0; };
            r23 = r6;
            r3 = r23 === r2;
            r16 = void 0;
            r4 = r3;
            if (r3) { block = 363; continue; }
            r16 = r22;
            r4 = r3;
          case 363:
            r28[2] = r16;
            if (r4) { block = 373; continue; }
            H.close(r6, false);
          case 373:
            r16 = r8[0];
            r6 = r18.sunkenBg;
            if (!(r16 === r6)) { block = 420; continue; }
            r6 = r8[1];
            if (!(r6 === r15)) { block = 420; continue; }
            r6 = r8[2];
            if (!(r6 === r12)) { block = 420; continue; }
            r6 = r8[3];
            if (!(r6 === r21)) { block = 420; continue; }
            r16 = r8[4];
            block = 1021; continue;
          case 420:
            r26 = r18.sunkenBg;
            r6 = globalThis;
            r22 = H.globalValue("HermesInternal");
            r25 = r22.concat;
            r23 = ";overflow:hidden}\n.media{display:flex;align-items:center;justify-content:center;height:100%}\nvideo{width:100%;height:100%;object-fit:contain;background:#000}\naudio{width:calc(100% - 16px)}\n";
            r22 = "\nhtml,body{margin:0;padding:0;height:100%;background:";
            r26 = Reflect.apply(r25, r22, [r26, r23]);
            r22 = "audio";
            if (r15 === r22) { block = 775; continue; }
            r23 = r21.replace;
            r25 = "&amp;";
            r22 = new RegExp("&", "g");
            r27 = Reflect.apply(r23, r21, [r22, r25]);
            r23 = r27.replace;
            r32 = "&quot;";
            r22 = new RegExp("\"", "g");
            r27 = Reflect.apply(r23, r27, [r22, r32]);
            r23 = r27.replace;
            r31 = "&lt;";
            r22 = new RegExp("<", "g");
            r29 = Reflect.apply(r23, r27, [r22, r31]);
            r23 = r29.replace;
            r27 = "&gt;";
            r22 = new RegExp(">", "g");
            r30 = Reflect.apply(r23, r29, [r22, r27]);
            r29 = "";
            if (!r12) { block = 731; continue; }
            r23 = r12.replace;
            r22 = new RegExp("&", "g");
            r25 = Reflect.apply(r23, r12, [r22, r25]);
            r23 = r25.replace;
            r22 = new RegExp("\"", "g");
            r25 = Reflect.apply(r23, r25, [r22, r32]);
            r23 = r25.replace;
            r22 = new RegExp("<", "g");
            r25 = Reflect.apply(r23, r25, [r22, r31]);
            r23 = r25.replace;
            r22 = new RegExp(">", "g");
            r27 = Reflect.apply(r23, r25, [r22, r27]);
            r22 = H.globalValue("HermesInternal");
            r25 = r22.concat;
            r23 = "\"";
            r22 = " poster=\"";
            r29 = Reflect.apply(r25, r22, [r27, r23]);
          case 731:
            r22 = H.globalValue("HermesInternal");
            r27 = r22.concat;
            r39 = "></video>";
            r41 = "\" controls playsinline preload=\"metadata\"";
            r43 = "<video src=\"";
            r42 = r30;
            r40 = r29;
            r25 = Reflect.apply(r27, r43, [r42, r41, r40, r39]);
            block = 928; continue;
          case 775:
            r27 = r21.replace;
            r23 = "&amp;";
            r22 = new RegExp("&", "g");
            r29 = Reflect.apply(r27, r21, [r22, r23]);
            r27 = r29.replace;
            r23 = "&quot;";
            r22 = new RegExp("\"", "g");
            r29 = Reflect.apply(r27, r29, [r22, r23]);
            r27 = r29.replace;
            r23 = "&lt;";
            r22 = new RegExp("<", "g");
            r29 = Reflect.apply(r27, r29, [r22, r23]);
            r27 = r29.replace;
            r23 = "&gt;";
            r22 = new RegExp(">", "g");
            r29 = Reflect.apply(r27, r29, [r22, r23]);
            r22 = H.globalValue("HermesInternal");
            r27 = r22.concat;
            r23 = "\" controls preload=\"metadata\"></audio></div>";
            r22 = "<div class=\"media\"><audio src=\"";
            r25 = Reflect.apply(r27, r22, [r29, r23]);
          case 928:
            r6 = H.globalValue("HermesInternal");
            r23 = r6.concat;
            r22 = "</style></head><body>";
            r6 = "<style>";
            r22 = Reflect.apply(r23, r6, [r26, r22, r25]);
            r6 = "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1\">";
            r22 = r6 + r22;
            r6 = "<script>document.querySelector('video,audio').addEventListener('error',function(){window.ReactNativeWebView&&window.ReactNativeWebView.postMessage('error')});</script></body></html>";
            r6 = r22 + r6;
            r22 = r18.sunkenBg;
            r0 = 0;
            r8[r0] = r22;
            r0 = 1;
            r8[r0] = r15;
            r0 = 2;
            r8[r0] = r12;
            r0 = 3;
            r8[r0] = r21;
            r0 = 4;
            r8[r0] = r6;
            r16 = r6;
          case 1021:
            r6 = r8[5];
            if (!(r6 === r11)) { block = 1043; continue; }
            r6 = r8[6];
            if (!(r6 === r10)) { block = 1043; continue; }
            r21 = r8[7];
            block = 1156; continue;
          case 1043:
            if (!(r10 === r2)) { block = 1119; continue; }
            r0 = 1.7777777777777777;
            r22 = r0;
            if (r11 === r2) { block = 1103; continue; }
            r6 = globalThis;
            r23 = H.globalValue("Number");
            r6 = r23.isFinite;
            r6 = Reflect.apply(r6, r23, [r11]);
            r22 = r0;
            if (!r6) { block = 1103; continue; }
            r1 = 0;
            r4 = r11 > r1;
            r22 = r0;
            if (!r4) { block = 1103; continue; }
            r22 = r11;
          case 1103:
            r6 = {aspectRatio: null, minHeight: 160, maxHeight: 320};
            r6.aspectRatio = r22;
            block = 1132; continue;
          case 1119:
            r22 = {height: null};
            r22.height = r10;
            r6 = r22;
          case 1132:
            r0 = 5;
            r8[r0] = r11;
            r0 = 6;
            r8[r0] = r10;
            r0 = 7;
            r8[r0] = r6;
            r21 = r6;
          case 1156:
            r10 = r8[8];
            r6 = r18.textMuted;
            if (!(r10 === r6)) { block = 1183; continue; }
            r6 = r8[9];
            if (!(r6 === r7)) { block = 1183; continue; }
            r10 = r8[10];
            block = 1295; continue;
          case 1183:
            r6 = null;
            if (!r7) { block = 1266; continue; }
            r11 = r13[6];
            r23 = r11.jsx;
            r11 = r13[4];
            r22 = r11.default;
            r11 = {style: null, numberOfLines: 1, children: null};
            r25 = r13[9];
            r26 = r25.label;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r18.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r11.style = r25;
            r11.children = r7;
            r6 = Reflect.apply(r23, r2, [r22, r11]);
          case 1266:
            r11 = r18.textMuted;
            r0 = 8;
            r8[r0] = r11;
            r0 = 9;
            r8[r0] = r7;
            r0 = 10;
            r8[r0] = r6;
            r10 = r6;
          case 1295:
            r7 = r8[11];
            r6 = r18.border;
            if (!(r7 === r6)) { block = 1328; continue; }
            r7 = r8[12];
            r6 = r18.sunkenBg;
            if (!(r7 === r6)) { block = 1328; continue; }
            r7 = r8[13];
            block = 1388; continue;
          case 1328:
            r6 = {borderColor: null, backgroundColor: null};
            r11 = r18.border;
            r6.borderColor = r11;
            r11 = r18.sunkenBg;
            r6.backgroundColor = r11;
            r11 = r18.border;
            r0 = 11;
            r8[r0] = r11;
            r11 = r18.sunkenBg;
            r0 = 12;
            r8[r0] = r11;
            r0 = 13;
            r8[r0] = r6;
            r7 = r6;
          case 1388:
            r6 = r8[14];
            if (!(r6 === r21)) { block = 1410; continue; }
            r6 = r8[15];
            if (!(r6 === r7)) { block = 1410; continue; }
            r11 = r8[16];
            block = 1460; continue;
          case 1410:
            r6 = r13[9];
            r22 = r6.frame;
            r6 = [];
            r6[0] = r22;
            r6[1] = r21;
            r6[2] = r7;
            r0 = 14;
            r8[r0] = r21;
            r0 = 15;
            r8[r0] = r7;
            r0 = 16;
            r8[r0] = r6;
            r11 = r6;
          case 1460:
            r6 = r8[17];
            if (!(r6 === r19)) { block = 1577; continue; }
            r7 = r8[18];
            r6 = r18.border;
            if (!(r7 === r6)) { block = 1577; continue; }
            r7 = r8[19];
            r6 = r18.cardBg;
            if (!(r7 === r6)) { block = 1577; continue; }
            r7 = r8[20];
            r6 = r18.text;
            if (!(r7 === r6)) { block = 1577; continue; }
            r7 = r8[21];
            r6 = r18.textSecondary;
            if (!(r7 === r6)) { block = 1577; continue; }
            r6 = r8[22];
            if (!(r6 === r17)) { block = 1577; continue; }
            r6 = r8[23];
            if (!(r6 === r16)) { block = 1577; continue; }
            r6 = r8[24];
            if (!(r6 === r15)) { block = 1577; continue; }
            r6 = r8[25];
            if (!(r6 === r14)) { block = 1577; continue; }
            r6 = r8[26];
            if (!(r6 === r12)) { block = 1577; continue; }
            r6 = r8[27];
            if (!(r6 === r9)) { block = 1577; continue; }
            r7 = r8[28];
            block = 2686; continue;
          case 1577:
            r23 = r13[6];
            if (r17) { block = 2447; continue; }
            r22 = r23.jsxs;
            if (r19) { block = 2006; continue; }
            r26 = r13[3];
            r21 = r26.Pressable;
            r6 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r25 = make24686(r28);
            r6.onPress = r25;
            r30 = "genui.mediaPlay";
            r25 = Reflect.apply(r9, r2, [r30]);
            r6.accessibilityLabel = r25;
            r31 = r13[9];
            r27 = r31.cover;
            r25 = [];
            r25[0] = r27;
            r27 = "audio";
            r4 = r15 === r27;
            r27 = null;
            if (!r4) { block = 1676; continue; }
            r27 = r31.coverRow;
          case 1676:
            r25[1] = r27;
            r6.style = r25;
            r25 = "video";
            r27 = null;
            if (!(r15 === r25)) { block = 1753; continue; }
            r27 = null;
            if (!r12) { block = 1753; continue; }
            r32 = r23.jsx;
            r25 = r13[5];
            r29 = r25.default;
            r25 = {uri: null, style: null, containerStyle: null};
            r25.uri = r12;
            r34 = r31.coverImage;
            r25.style = r34;
            r34 = r31.coverLayer;
            r25.containerStyle = r34;
            r27 = Reflect.apply(r32, r2, [r29, r25]);
          case 1753:
            r25 = [];
            r25[0] = r27;
            r32 = r23.jsx;
            r29 = r26.View;
            r27 = r31.playButton;
            r26 = [];
            r26[0] = r27;
            r33 = null;
            if (!r4) { block = 1796; continue; }
            r33 = r31.playButtonAudio;
          case 1796:
            r27 = {style: null, children: null};
            r26[1] = r33;
            r33 = {backgroundColor: null, borderColor: null};
            r34 = r18.cardBg;
            r33.backgroundColor = r34;
            r34 = r18.border;
            r33.borderColor = r34;
            r26[2] = r33;
            r27.style = r26;
            r35 = r23.jsx;
            r26 = r13[4];
            r34 = r26.default;
            r33 = {style: null, children: "▶"};
            r37 = r31.playGlyph;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r18.text;
            r37.color = r38;
            r36[1] = r37;
            r33.style = r36;
            r33 = Reflect.apply(r35, r2, [r34, r33]);
            r27.children = r33;
            r27 = Reflect.apply(r32, r2, [r29, r27]);
            r25[1] = r27;
            r29 = r23.jsx;
            r27 = r26.default;
            r26 = {style: null, numberOfLines: 1, children: null};
            r32 = r31.coverHint;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r18.textSecondary;
            r32.color = r33;
            r31[1] = r32;
            r26.style = r31;
            r30 = Reflect.apply(r9, r2, [r30]);
            r26.children = r30;
            r26 = Reflect.apply(r29, r2, [r27, r26]);
            r25[2] = r26;
            r6.children = r25;
            r6 = Reflect.apply(r22, r2, [r21, r6]);
            block = 2442; continue;
          case 2006:
            r21 = r23.Fragment;
            r25 = r23.jsx;
            r20 = r20[10];
            r20 = Reflect.apply(r24, r2, [r20]);
            r24 = r20.WebView;
            r20 = {source: null, originWhitelist: null, style: null, scrollEnabled: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, allowsInlineMediaPlayback: true, mediaPlaybackRequiresUserAction: true, javaScriptEnabled: true, onLoadStart: null, onLoadEnd: null, onMessage: null};
            r26 = {html: null};
            r26.html = r16;
            r20.source = r26;
            r26 = ["*"];
            r20.originWhitelist = r26;
            r31 = r13[9];
            r26 = r31.web;
            r20.style = r26;
            r26 = make24687(r28);
            r20.onLoadStart = r26;
            r26 = make24688(r28);
            r20.onLoadEnd = r26;
            r26 = make24689(r28);
            r20.onMessage = r26;
            r20 = Reflect.apply(r25, r2, [r24, r20]);
            r24 = [];
            r24[0] = r20;
            r25 = null;
            if (!r14) { block = 2249; continue; }
            r27 = r23.jsx;
            r20 = r13[3];
            r26 = r20.View;
            r20 = {pointerEvents: "none", style: null, children: null};
            r29 = r31.loadingOverlay;
            r20.style = r29;
            r32 = r23.jsx;
            r29 = r13[4];
            r30 = r29.default;
            r29 = {style: null, children: null};
            r34 = r31.fallbackText;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r35 = r18.textSecondary;
            r34.color = r35;
            r33[1] = r34;
            r29.style = r33;
            r33 = "common.loading";
            r33 = Reflect.apply(r9, r2, [r33]);
            r29.children = r33;
            r29 = Reflect.apply(r32, r2, [r30, r29]);
            r20.children = r29;
            r25 = Reflect.apply(r27, r2, [r26, r20]);
          case 2249:
            r20 = {children: null};
            r24[1] = r25;
            r27 = r23.jsx;
            r25 = r13[3];
            r26 = r25.Pressable;
            r25 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r28 = make24690(r28);
            r25.onPress = r28;
            r28 = "genui.chartStop";
            r28 = Reflect.apply(r9, r2, [r28]);
            r25.accessibilityLabel = r28;
            r29 = r31.stopButton;
            r28 = [];
            r28[0] = r29;
            r29 = {backgroundColor: null, borderColor: null};
            r30 = r18.cardBg;
            r29.backgroundColor = r30;
            r30 = r18.border;
            r29.borderColor = r30;
            r28[1] = r29;
            r25.style = r28;
            r30 = r23.jsx;
            r28 = r13[4];
            r29 = r28.default;
            r28 = {style: null, children: "✕"};
            r32 = r31.stopGlyph;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r18.text;
            r32.color = r33;
            r31[1] = r32;
            r28.style = r31;
            r28 = Reflect.apply(r30, r2, [r29, r28]);
            r25.children = r28;
            r25 = Reflect.apply(r27, r2, [r26, r25]);
            r24[2] = r25;
            r20.children = r24;
            r6 = Reflect.apply(r22, r2, [r21, r20]);
          case 2442:
            block = 2579; continue;
          case 2447:
            r22 = r23.jsx;
            r20 = r13[3];
            r21 = r20.View;
            r20 = {style: null, children: null};
            r26 = r13[9];
            r24 = r26.fallbackFill;
            r20.style = r24;
            r25 = r23.jsx;
            r23 = r13[4];
            r24 = r23.default;
            r23 = {style: null, children: null};
            r27 = r26.fallbackText;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r18.textSecondary;
            r27.color = r28;
            r26[1] = r27;
            r23.style = r26;
            r26 = "genui.audioUnsupported";
            r27 = "video";
            if (!(r15 === r27)) { block = 2554; continue; }
            r26 = "genui.videoUnsupported";
          case 2554:
            r26 = Reflect.apply(r9, r2, [r26]);
            r23.children = r26;
            r23 = Reflect.apply(r25, r2, [r24, r23]);
            r20.children = r23;
            r6 = Reflect.apply(r22, r2, [r21, r20]);
          case 2579:
            r0 = 17;
            r8[r0] = r19;
            r19 = r18.border;
            r0 = 18;
            r8[r0] = r19;
            r19 = r18.cardBg;
            r0 = 19;
            r8[r0] = r19;
            r19 = r18.text;
            r0 = 20;
            r8[r0] = r19;
            r18 = r18.textSecondary;
            r0 = 21;
            r8[r0] = r18;
            r0 = 22;
            r8[r0] = r17;
            r0 = 23;
            r8[r0] = r16;
            r0 = 24;
            r8[r0] = r15;
            r0 = 25;
            r8[r0] = r14;
            r0 = 26;
            r8[r0] = r12;
            r0 = 27;
            r8[r0] = r9;
            r0 = 28;
            r8[r0] = r6;
            r7 = r6;
          case 2686:
            r6 = r8[29];
            if (!(r6 === r11)) { block = 2708; continue; }
            r6 = r8[30];
            if (!(r6 === r7)) { block = 2708; continue; }
            r9 = r8[31];
            block = 2770; continue;
          case 2708:
            r6 = r13[6];
            r14 = r6.jsx;
            r6 = r13[3];
            r12 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r11;
            r6.children = r7;
            r6 = Reflect.apply(r14, r2, [r12, r6]);
            r0 = 29;
            r8[r0] = r11;
            r0 = 30;
            r8[r0] = r7;
            r0 = 31;
            r8[r0] = r6;
            r9 = r6;
          case 2770:
            r6 = r8[32];
            if (!(r6 === r10)) { block = 2792; continue; }
            r6 = r8[33];
            if (!(r6 === r9)) { block = 2792; continue; }
            r6 = r8[34];
            block = 2876; continue;
          case 2792:
            r7 = r13[6];
            r12 = r7.jsxs;
            r7 = r13[3];
            r11 = r7.View;
            r7 = {style: null, children: null};
            r13 = r13[9];
            r13 = r13.wrap;
            r7.style = r13;
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r7.children = r13;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r0 = 32;
            r8[r0] = r10;
            r0 = 33;
            r8[r0] = r9;
            r0 = 34;
            r8[r0] = r7;
            r6 = r7;
          case 2876:
            return r6;
        }
      }
    }, env);
  }

  // F13912 · GenuiAudioInline
  function make13912(env) {
    return H.capture(function GenuiAudioInline(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r8 = r10[0];
            r3 = r10[1];
            r4 = r3[7];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 7;
            r5 = Reflect.apply(r4, r1, [r0]);
            r4 = arg1;
            r4 = r4.node;
            r7 = r5[0];
            r6 = r4.props;
            r6 = r6.src;
            if (!(r7 === r6)) { block = 68; continue; }
            r7 = r5[1];
            block = 180; continue;
          case 68:
            r6 = r3[11];
            r6 = Reflect.apply(r8, r1, [r6]);
            r9 = r6.asString;
            r6 = r4.props;
            r6 = r6.src;
            r12 = Reflect.apply(r9, r1, [r6]);
            r6 = null;
            if (!r12) { block = 153; continue; }
            r14 = new RegExp("^https?:\\/\\/", "i");
            r13 = r14.test;
            r11 = r12.trim;
            r11 = Reflect.apply(r11, r12, []);
            r11 = Reflect.apply(r13, r14, [r11]);
            r9 = null;
            if (!r11) { block = 150; continue; }
            r11 = r12.trim;
            r9 = Reflect.apply(r11, r12, []);
          case 150:
            r6 = r9;
          case 153:
            r9 = r4.props;
            r9 = r9.src;
            r0 = 0;
            r5[r0] = r9;
            r0 = 1;
            r5[r0] = r6;
            r7 = r6;
          case 180:
            if (r7) { block = 187; continue; }
            r2 = null;
            return r2;
          case 187:
            r9 = r5[2];
            r6 = r4.props;
            r6 = r6.alt;
            if (!(r9 === r6)) { block = 212; continue; }
            r6 = r5[3];
            block = 270; continue;
          case 212:
            r3 = r3[11];
            r3 = Reflect.apply(r8, r1, [r3]);
            r8 = r3.asString;
            r3 = r4.props;
            r3 = r3.alt;
            r3 = Reflect.apply(r8, r1, [r3]);
            r4 = r4.props;
            r4 = r4.alt;
            r0 = 2;
            r5[r0] = r4;
            r0 = 3;
            r5[r0] = r3;
            r6 = r3;
          case 270:
            r3 = r5[4];
            if (!(r3 === r7)) { block = 292; continue; }
            r3 = r5[5];
            if (!(r3 === r6)) { block = 292; continue; }
            r3 = r5[6];
            block = 361; continue;
          case 292:
            r4 = r10[6];
            r9 = r4.jsx;
            r8 = r10[8];
            r4 = {kind: "audio", src: null, height: null, label: null};
            r4.src = r7;
            r2 = r10[7];
            r4.height = r2;
            r4.label = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 4;
            r5[r0] = r7;
            r0 = 5;
            r5[r0] = r6;
            r0 = 6;
            r5[r0] = r4;
            r3 = r4;
          case 361:
            return r3;
        }
      }
    }, env);
  }

  // F13913 · GenuiVideoInline
  function make13913(env) {
    return H.capture(function GenuiVideoInline(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r11 = r13[0];
            r4 = r13[1];
            r5 = r4[7];
            r2 = void 0;
            r5 = Reflect.apply(r11, r2, [r5]);
            r5 = r5.c;
            r0 = 15;
            r6 = Reflect.apply(r5, r2, [r0]);
            r5 = arg1;
            r5 = r5.node;
            r8 = r6[0];
            r7 = r5.props;
            r7 = r7.src;
            if (!(r8 === r7)) { block = 68; continue; }
            r9 = r6[1];
            block = 180; continue;
          case 68:
            r7 = r4[11];
            r7 = Reflect.apply(r11, r2, [r7]);
            r8 = r7.asString;
            r7 = r5.props;
            r7 = r7.src;
            r12 = Reflect.apply(r8, r2, [r7]);
            r7 = null;
            if (!r12) { block = 153; continue; }
            r15 = new RegExp("^https?:\\/\\/", "i");
            r14 = r15.test;
            r10 = r12.trim;
            r10 = Reflect.apply(r10, r12, []);
            r10 = Reflect.apply(r14, r15, [r10]);
            r8 = null;
            if (!r10) { block = 150; continue; }
            r10 = r12.trim;
            r8 = Reflect.apply(r10, r12, []);
          case 150:
            r7 = r8;
          case 153:
            r8 = r5.props;
            r8 = r8.src;
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r7;
            r9 = r7;
          case 180:
            if (r9) { block = 187; continue; }
            r3 = null;
            return r3;
          case 187:
            r8 = r6[2];
            r7 = r5.props;
            r7 = r7.aspectRatio;
            if (!(r8 === r7)) { block = 215; continue; }
            r7 = r6[3];
            block = 362; continue;
          case 215:
            r8 = r4[11];
            r8 = Reflect.apply(r11, r2, [r8]);
            r10 = r8.asString;
            r8 = r5.props;
            r8 = r8.aspectRatio;
            r14 = Reflect.apply(r10, r2, [r8]);
            r3 = null;
            if (!(r14 == r3)) { block = 255; continue; }
            r14 = "";
          case 255:
            r10 = r6[4];
            r8 = globalThis;
            r15 = H.globalValue("Symbol");
            r12 = r15.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r12, r15, [r8]);
            if (r10 === r8) { block = 291; continue; }
            r12 = r6[4];
            block = 315; continue;
          case 291:
            r8 = new RegExp("^(\\d+(?:\\.\\d+)?)\\s*:\\s*(\\d+(?:\\.\\d+)?)$", "");
            r0 = 4;
            r6[r0] = r8;
            r12 = r8;
          case 315:
            r10 = r12.exec;
            r8 = r14.trim;
            r8 = Reflect.apply(r8, r14, []);
            r8 = Reflect.apply(r10, r12, [r8]);
            r10 = r5.props;
            r10 = r10.aspectRatio;
            r0 = 2;
            r6[r0] = r10;
            r0 = 3;
            r6[r0] = r8;
            r7 = r8;
          case 362:
            r0 = 0;
            r10 = 0;
            if (!r7) { block = 386; continue; }
            r8 = globalThis;
            r12 = H.globalValue("Number");
            r8 = r7[1];
            r10 = Reflect.apply(r12, r2, [r8]);
          case 386:
            r8 = 0;
            if (!r7) { block = 408; continue; }
            r12 = globalThis;
            r12 = H.globalValue("Number");
            r7 = r7[2];
            r8 = Reflect.apply(r12, r2, [r7]);
          case 408:
            r3 = r10 > r0;
            r1 = 0.5625;
            r7 = r1;
            if (!r3) { block = 442; continue; }
            r3 = r8 > r0;
            r7 = r1;
            if (!r3) { block = 442; continue; }
            r7 = r8 / r10;
          case 442:
            r8 = r4[11];
            r8 = Reflect.apply(r11, r2, [r8]);
            r10 = r8.asNumber;
            r8 = r5.props;
            r8 = r8.height;
            r16 = Reflect.apply(r10, r2, [r8]);
            r10 = void 0;
            if (r16 === r2) { block = 532; continue; }
            r3 = r16 > r0;
            r10 = void 0;
            if (!r3) { block = 532; continue; }
            r8 = globalThis;
            r14 = H.globalValue("Math");
            r12 = r14.max;
            r15 = H.globalValue("Math");
            r8 = r15.min;
            r0 = 320;
            r8 = Reflect.apply(r8, r15, [r0, r16]);
            r0 = 160;
            r10 = Reflect.apply(r12, r14, [r0, r8]);
          case 532:
            r3 = void 0;
            if (!(r10 === r3)) { block = 545; continue; }
            r0 = 1;
            r3 = r0 / r7;
          case 545:
            r8 = r6[5];
            r7 = r5.props;
            r7 = r7.poster;
            if (!(r8 === r7)) { block = 570; continue; }
            r8 = r6[6];
            block = 628; continue;
          case 570:
            r7 = r4[11];
            r7 = Reflect.apply(r11, r2, [r7]);
            r12 = r7.asString;
            r7 = r5.props;
            r7 = r7.poster;
            r7 = Reflect.apply(r12, r2, [r7]);
            r12 = r5.props;
            r12 = r12.poster;
            r0 = 5;
            r6[r0] = r12;
            r0 = 6;
            r6[r0] = r7;
            r8 = r7;
          case 628:
            r12 = r6[7];
            r7 = r5.props;
            r7 = r7.alt;
            if (!(r12 === r7)) { block = 653; continue; }
            r7 = r6[8];
            block = 711; continue;
          case 653:
            r4 = r4[11];
            r4 = Reflect.apply(r11, r2, [r4]);
            r11 = r4.asString;
            r4 = r5.props;
            r4 = r4.alt;
            r4 = Reflect.apply(r11, r2, [r4]);
            r5 = r5.props;
            r5 = r5.alt;
            r0 = 7;
            r6[r0] = r5;
            r0 = 8;
            r6[r0] = r4;
            r7 = r4;
          case 711:
            r4 = r6[9];
            if (!(r4 === r10)) { block = 760; continue; }
            r4 = r6[10];
            if (!(r4 === r9)) { block = 760; continue; }
            r4 = r6[11];
            if (!(r4 === r3)) { block = 760; continue; }
            r4 = r6[12];
            if (!(r4 === r8)) { block = 760; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 760; continue; }
            r4 = r6[14];
            block = 898; continue;
          case 760:
            r14 = r13[6];
            r12 = r14.jsx;
            r5 = r13[3];
            r11 = r5.View;
            r5 = {style: null, children: null};
            r15 = r13[9];
            r15 = r15.wrap;
            r5.style = r15;
            r15 = r14.jsx;
            r14 = r13[8];
            r13 = {kind: "video", src: null, height: null, aspectRatio: null, poster: null, label: null};
            r13.src = r9;
            r13.height = r10;
            r13.aspectRatio = r3;
            r13.poster = r8;
            r13.label = r7;
            r13 = Reflect.apply(r15, r2, [r14, r13]);
            r5.children = r13;
            r5 = Reflect.apply(r12, r2, [r11, r5]);
            r0 = 9;
            r6[r0] = r10;
            r0 = 10;
            r6[r0] = r9;
            r0 = 11;
            r6[r0] = r3;
            r0 = 12;
            r6[r0] = r8;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r5;
            r4 = r5;
          case 898:
            return r4;
        }
      }
    }, env);
  }

  // F24686 · onPress
  function make24686(env) {
    return H.capture(function onPress() {
      const value = env[2];
      value(true);
      const value2 = env[1];
      value2(true);
      return void 0;
    }, env);
  }

  // F24687 · onLoadStart
  function make24687(env) {
    return H.capture(function onLoadStart() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F24688 · onLoadEnd
  function make24688(env) {
    return H.capture(function onLoadEnd() {
      const value = env[2];
      return value(false);
    }, env);
  }

  // F24689 · onMessage
  function make24689(env) {
    return H.capture(function onMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r3 = r2.data;
      r2 = "error";
      if (!(!(r3 === r2))) {
        r2 = env;
        r3 = r2[2];
        r0 = false;
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r0]);
        r2 = r2[0];
        r0 = true;
        r2 = Reflect.apply(r2, r1, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24690 · onPress
  function make24690(env) {
    return H.capture(function onPress() {
      const value = env[2];
      value(false);
      const value2 = env[1];
      value2(false);
      return void 0;
    }, env);
  }

  return make1989(void 0);
};
