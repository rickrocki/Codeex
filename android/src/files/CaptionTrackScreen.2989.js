// Metro 2989 · CaptionTrackScreen
module.exports = function(H) {
  // F2990
  function make2990(env) {
    return H.capture(function module2989(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make19111(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CaptionTrackScreen = make19110(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {body: null, list: null, row: null, time: null, text: null, separator: null, empty: null, emptyText: null, edgeZone: null};
      const value11 = {flex: 1};
      value10.body = value11;
      const value12 = {paddingHorizontal: 16, paddingVertical: 8, paddingBottom: 32};
      value10.list = value12;
      const value13 = {flexDirection: "row", alignItems: "flex-start", columnGap: 12, paddingVertical: 10, paddingHorizontal: 4, borderRadius: 8};
      value10.row = value13;
      const value14 = {fontSize: 11, lineHeight: 18, minWidth: 52};
      value10.time = value14;
      const value15 = {flex: 1, fontSize: 13, lineHeight: 19};
      value10.text = value15;
      const value16 = {height: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.height = get_hairlineWidth;
      value10.separator = value16;
      const value17 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32};
      value10.empty = value17;
      const value18 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value10.emptyText = value18;
      const value19 = {position: "absolute", left: 0, top: 0, bottom: 0, width: 28};
      value10.edgeZone = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value20;
      return void 0;
    }, env);
  }

  // F19110 · CaptionTrackScreen
  function make19110(env) {
    return H.capture(function CaptionTrackScreen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r9 = H.scope(env);
            r12 = r5[0];
            r11 = r5[1];
            r4 = r11[6];
            r1 = void 0;
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.c;
            r0 = 43;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r11[7];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r10 = r4.colors;
            r9[0] = r10;
            r4 = r11[8];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.useT;
            r21 = Reflect.apply(r4, r1, []);
            r9[1] = r21;
            r8 = r5[2];
            r7 = r8.useState;
            r4 = r11[9];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.getCaptionTrack;
            r7 = Reflect.apply(r7, r1, [r4]);
            r14 = r7;
            r4 = H.begin(r14);
            r7 = r14;
            step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
            r7 = r4;
            r2 = r7 === r1;
            r7 = void 0;
            if (r2) { block = 144; continue; }
            r7 = r13;
          case 144:
            r9[2] = r7;
            r13 = void 0;
            if (r2) { block = 178; continue; }
            step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
            r15 = r4;
            r3 = r15 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 178; continue; }
            r13 = r14;
            r2 = r3;
          case 178:
            r9[3] = r13;
            if (r2) { block = 188; continue; }
            H.close(r4, false);
          case 188:
            r13 = r8.useState;
            r4 = r11[9];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.getCaptionTrackRevision;
            r13 = Reflect.apply(r13, r1, [r4]);
            r14 = r13;
            r4 = H.begin(r14);
            r13 = r14;
            step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
            r15 = r4;
            r2 = r15 === r1;
            r19 = void 0;
            if (r2) { block = 241; continue; }
            r19 = r13;
          case 241:
            r13 = void 0;
            if (r2) { block = 271; continue; }
            step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
            r15 = r4;
            r3 = r15 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 271; continue; }
            r13 = r14;
            r2 = r3;
          case 271:
            r9[4] = r13;
            if (r2) { block = 281; continue; }
            H.close(r4, false);
          case 281:
            r14 = r6[0];
            r4 = globalThis;
            r16 = H.globalValue("Symbol");
            r13 = r16.for;
            r15 = "react.memo_cache_sentinel";
            r13 = Reflect.apply(r13, r16, [r15]);
            if (r14 === r13) { block = 321; continue; }
            r14 = r6[0];
            r13 = r6[1];
            block = 349; continue;
          case 321:
            r16 = make30055(r9);
            r17 = [];
            r0 = 0;
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r17;
            r13 = r17;
            r14 = r16;
          case 349:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r14, r13]);
            r8 = r11[10];
            r8 = Reflect.apply(r12, r1, [r8]);
            r13 = r8.useHardwareBack;
            r8 = void 0;
            if (!r7) { block = 395; continue; }
            r14 = r11[9];
            r14 = Reflect.apply(r12, r1, [r14]);
            r8 = r14.closeCaptionTrack;
          case 395:
            r8 = Reflect.apply(r13, r1, [r8]);
            r8 = r11[11];
            r8 = Reflect.apply(r12, r1, [r8]);
            r14 = r8.useEdgeBackGesture;
            r13 = void 0;
            if (!r7) { block = 435; continue; }
            r8 = r11[9];
            r8 = Reflect.apply(r12, r1, [r8]);
            r13 = r8.closeCaptionTrack;
          case 435:
            r8 = r11[11];
            r8 = Reflect.apply(r12, r1, [r8]);
            r8 = r8.EDGE_BACK_DISCRETE;
            r8 = Reflect.apply(r14, r1, [r13, r8]);
            r14 = r6[2];
            r2 = null;
            r3 = r7 == r2;
            r13 = void 0;
            if (r3) { block = 477; continue; }
            r13 = r7.cues;
          case 477:
            if (!(r14 === r13)) { block = 487; continue; }
            r20 = r6[3];
            block = 542; continue;
          case 487:
            r3 = r7 == r2;
            r13 = void 0;
            if (r3) { block = 502; continue; }
            r13 = r7.cues;
          case 502:
            if (!(r13 == r2)) { block = 510; continue; }
            r13 = [];
          case 510:
            r3 = r7 == r2;
            r14 = void 0;
            if (r3) { block = 525; continue; }
            r14 = r7.cues;
          case 525:
            r0 = 2;
            r6[r0] = r14;
            r0 = 3;
            r6[r0] = r13;
            r20 = r13;
          case 542:
            r13 = r6[4];
            if (!(r13 === r20)) { block = 564; continue; }
            r13 = r6[5];
            if (!(r13 === r7)) { block = 564; continue; }
            r22 = r6[6];
            block = 636; continue;
          case 564:
            r3 = r7 == r2;
            r14 = void 0;
            if (r3) { block = 579; continue; }
            r14 = r7.activeMs;
          case 579:
            r13 = null;
            if (r14 === r1) { block = 612; continue; }
            r14 = r11[9];
            r14 = Reflect.apply(r12, r1, [r14]);
            r16 = r14.captionAt;
            r14 = r7.activeMs;
            r13 = Reflect.apply(r16, r1, [r20, r14]);
          case 612:
            r0 = 4;
            r6[r0] = r20;
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r13;
            r22 = r13;
          case 636:
            r9[5] = r22;
            if (r7) { block = 645; continue; }
            return r2;
          case 645:
            r13 = r7.title;
            r18 = r7.title;
            r14 = H.globalValue("HermesInternal");
            r17 = r14.concat;
            r16 = ":";
            r14 = "";
            r17 = Reflect.apply(r17, r14, [r18, r16, r19]);
            r14 = r6[7];
            if (!(r14 === r21)) { block = 695; continue; }
            r16 = r6[8];
            block = 721; continue;
          case 695:
            r14 = "media.action.captions";
            r14 = Reflect.apply(r21, r1, [r14]);
            r0 = 7;
            r6[r0] = r21;
            r0 = 8;
            r6[r0] = r14;
            r16 = r14;
          case 721:
            r18 = r6[9];
            r14 = r10.textMuted;
            if (!(r18 === r14)) { block = 740; continue; }
            r23 = r6[10];
            block = 799; continue;
          case 740:
            r14 = r5[7];
            r18 = r14.emptyText;
            r14 = [];
            r14[0] = r18;
            r18 = {color: null};
            r19 = r10.textMuted;
            r18.color = r19;
            r14[1] = r18;
            r18 = r10.textMuted;
            r0 = 9;
            r6[r0] = r18;
            r0 = 10;
            r6[r0] = r14;
            r23 = r14;
          case 799:
            r14 = r6[11];
            if (!(r14 === r21)) { block = 813; continue; }
            r19 = r6[12];
            block = 839; continue;
          case 813:
            r14 = "media.captions.empty";
            r14 = Reflect.apply(r21, r1, [r14]);
            r0 = 11;
            r6[r0] = r21;
            r0 = 12;
            r6[r0] = r14;
            r19 = r14;
          case 839:
            r14 = r6[13];
            if (!(r14 === r23)) { block = 861; continue; }
            r14 = r6[14];
            if (!(r14 === r19)) { block = 861; continue; }
            r14 = r6[15];
            block = 967; continue;
          case 861:
            r26 = r5[5];
            r25 = r26.jsx;
            r18 = r5[3];
            r24 = r18.View;
            r18 = {style: null, children: null};
            r27 = r5[7];
            r27 = r27.empty;
            r18.style = r27;
            r28 = r26.jsx;
            r26 = r5[4];
            r27 = r26.default;
            r26 = {style: null, children: null};
            r26.style = r23;
            r26.children = r19;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r18.children = r26;
            r18 = Reflect.apply(r25, r1, [r24, r18]);
            r0 = 13;
            r6[r0] = r23;
            r0 = 14;
            r6[r0] = r19;
            r0 = 15;
            r6[r0] = r18;
            r14 = r18;
          case 967:
            r18 = r6[16];
            if (!(r18 === r22)) { block = 1062; continue; }
            r19 = r6[17];
            r18 = r10.accent;
            if (!(r19 === r18)) { block = 1062; continue; }
            r19 = r6[18];
            r18 = r10.surface;
            if (!(r19 === r18)) { block = 1062; continue; }
            r19 = r6[19];
            r18 = r10.text;
            if (!(r19 === r18)) { block = 1062; continue; }
            r19 = r6[20];
            r18 = r10.textMuted;
            if (!(r19 === r18)) { block = 1062; continue; }
            r19 = r6[21];
            r18 = r10.textSecondary;
            if (!(r19 === r18)) { block = 1062; continue; }
            r18 = r6[22];
            if (!(r18 === r21)) { block = 1062; continue; }
            r18 = r6[23];
            if (!(r18 === r7)) { block = 1062; continue; }
            r19 = r6[24];
            block = 1158; continue;
          case 1062:
            r18 = make30056(r9);
            r0 = 16;
            r6[r0] = r22;
            r22 = r10.accent;
            r0 = 17;
            r6[r0] = r22;
            r22 = r10.surface;
            r0 = 18;
            r6[r0] = r22;
            r22 = r10.text;
            r0 = 19;
            r6[r0] = r22;
            r22 = r10.textMuted;
            r0 = 20;
            r6[r0] = r22;
            r22 = r10.textSecondary;
            r0 = 21;
            r6[r0] = r22;
            r0 = 22;
            r6[r0] = r21;
            r0 = 23;
            r6[r0] = r7;
            r0 = 24;
            r6[r0] = r18;
            r19 = r18;
          case 1158:
            r21 = r6[25];
            r18 = r10.border;
            if (!(r21 === r18)) { block = 1177; continue; }
            r18 = r6[26];
            block = 1204; continue;
          case 1177:
            r9 = make30057(r9);
            r10 = r10.border;
            r0 = 25;
            r6[r0] = r10;
            r0 = 26;
            r6[r0] = r9;
            r18 = r9;
          case 1204:
            r9 = r6[27];
            if (!(r9 === r20)) { block = 1261; continue; }
            r9 = r6[28];
            if (!(r9 === r19)) { block = 1261; continue; }
            r9 = r6[29];
            if (!(r9 === r18)) { block = 1261; continue; }
            r9 = r6[30];
            if (!(r9 === r17)) { block = 1261; continue; }
            r9 = r6[31];
            if (!(r9 === r16)) { block = 1261; continue; }
            r9 = r6[32];
            if (!(r9 === r14)) { block = 1261; continue; }
            r10 = r6[33];
            block = 1391; continue;
          case 1261:
            r9 = r5[5];
            r22 = r9.jsx;
            r9 = r5[3];
            r21 = r9.FlatList;
            r9 = {data: null, keyExtractor: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, accessibilityLabel: null, ListEmptyComponent: null, renderItem: null, ItemSeparatorComponent: null};
            r9.data = r20;
            r23 = r5[6];
            r9.keyExtractor = r23;
            r23 = r5[7];
            r23 = r23.list;
            r9.contentContainerStyle = r23;
            r9.accessibilityLabel = r16;
            r9.ListEmptyComponent = r14;
            r9.renderItem = r19;
            r9.ItemSeparatorComponent = r18;
            r9 = Reflect.apply(r22, r1, [r21, r9, r17]);
            r0 = 27;
            r6[r0] = r20;
            r0 = 28;
            r6[r0] = r19;
            r0 = 29;
            r6[r0] = r18;
            r0 = 30;
            r6[r0] = r17;
            r0 = 31;
            r6[r0] = r16;
            r0 = 32;
            r6[r0] = r14;
            r0 = 33;
            r6[r0] = r9;
            r10 = r9;
          case 1391:
            r9 = r6[34];
            r14 = H.globalValue("Symbol");
            r4 = r14.for;
            r4 = Reflect.apply(r4, r14, [r15]);
            if (r9 === r4) { block = 1421; continue; }
            r16 = r6[34];
            block = 1475; continue;
          case 1421:
            r4 = r5[5];
            r14 = r4.jsx;
            r4 = r5[3];
            r9 = r4.View;
            r4 = {style: null};
            r15 = r5[7];
            r15 = r15.edgeZone;
            r4.style = r15;
            r4 = Reflect.apply(r14, r1, [r9, r4]);
            r0 = 34;
            r6[r0] = r4;
            r16 = r4;
          case 1475:
            r4 = r6[35];
            if (!(r4 === r8)) { block = 1489; continue; }
            r9 = r6[36];
            block = 1550; continue;
          case 1489:
            r4 = r5[5];
            r15 = r4.jsx;
            r4 = r11[12];
            r4 = Reflect.apply(r12, r1, [r4]);
            r14 = r4.GestureDetector;
            r4 = {gesture: null, children: null};
            r4.gesture = r8;
            r4.children = r16;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 35;
            r6[r0] = r8;
            r0 = 36;
            r6[r0] = r4;
            r9 = r4;
          case 1550:
            r4 = r6[37];
            if (!(r4 === r10)) { block = 1572; continue; }
            r4 = r6[38];
            if (!(r4 === r9)) { block = 1572; continue; }
            r8 = r6[39];
            block = 1655; continue;
          case 1572:
            r4 = r5[5];
            r15 = r4.jsxs;
            r4 = r5[3];
            r14 = r4.View;
            r4 = {style: null, children: null};
            r16 = r5[7];
            r16 = r16.body;
            r4.style = r16;
            r16 = [];
            r16[0] = r10;
            r16[1] = r9;
            r4.children = r16;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 37;
            r6[r0] = r10;
            r0 = 38;
            r6[r0] = r9;
            r0 = 39;
            r6[r0] = r4;
            r8 = r4;
          case 1655:
            r4 = r6[40];
            if (!(r4 === r8)) { block = 1682; continue; }
            r9 = r6[41];
            r4 = r7.title;
            if (!(r9 === r4)) { block = 1682; continue; }
            r4 = r6[42];
            block = 1778; continue;
          case 1682:
            r5 = r5[5];
            r10 = r5.jsx;
            r5 = r11[13];
            r5 = Reflect.apply(r12, r1, [r5]);
            r9 = r5.ShellOverlay;
            r5 = {visible: true, title: null, onBack: null, children: null};
            r5.title = r13;
            r11 = r11[9];
            r11 = Reflect.apply(r12, r1, [r11]);
            r11 = r11.closeCaptionTrack;
            r5.onBack = r11;
            r5.children = r8;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 40;
            r6[r0] = r8;
            r7 = r7.title;
            r0 = 41;
            r6[r0] = r7;
            r0 = 42;
            r6[r0] = r5;
            r4 = r5;
          case 1778:
            return r4;
        }
      }
    }, env);
  }

  // F19111 · _temp
  function make19111(env) {
    return H.capture(function _temp(arg1, arg2) {
      const get_startMs = arg1.startMs;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_startMs, ":", arg2]);
    }, env);
  }

  // F30055 · t0
  function make30055(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_subscribeCaptionTrack = value4.subscribeCaptionTrack;
      const value5 = make35684(env);
      return get_subscribeCaptionTrack(value5);
    }, env);
  }

  // F30056 · t10
  function make30056(env) {
    return H.capture(function t10(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r5 = env;
      r7 = H.scope(env);
      r2 = arg1;
      r9 = r2.item;
      r7[0] = r9;
      r2 = r5[5];
      r1 = null;
      r0 = r2 !== r1;
      if (r0) {
        r4 = r2.startMs;
        r3 = r9.startMs;
        r0 = r4 === r3;
      }
      if (r0) {
        r3 = r2.text;
        r2 = r9.text;
        r0 = r3 === r2;
      }
      r6 = env.p;
      r8 = r6[5];
      r4 = r8.jsxs;
      r2 = r6[3];
      r3 = r2.Pressable;
      r2 = {onPress: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r7 = make35685(r7);
      r2.onPress = r7;
      r7 = make35686(r5);
      r2.style = r7;
      r11 = r5[1];
      r10 = {time: null};
      r14 = r6[0];
      r13 = r6[1];
      r7 = r13[9];
      r1 = void 0;
      r7 = Reflect.apply(r14, r1, [r7]);
      r12 = r7.captionTimestamp;
      r7 = r9.startMs;
      r7 = Reflect.apply(r12, r1, [r7]);
      r10.time = r7;
      r7 = "media.captions.playFrom";
      r7 = Reflect.apply(r11, r1, [r7, r10]);
      r2.accessibilityLabel = r7;
      r12 = r8.jsx;
      r7 = r6[4];
      r11 = r7.default;
      r10 = r6[7];
      r6 = r10.time;
      r15 = [];
      r15[0] = r6;
      r16 = r5[0];
      if (!(r0)) {
        r17 = r16.textMuted;
        r6 = r16;
      } else {
        r17 = r16.accent;
        r6 = r16;
      }
      r5 = {style: null, numberOfLines: 1, children: null};
      r16 = {color: null};
      r16.color = r17;
      r15[1] = r16;
      r5.style = r15;
      r13 = r13[9];
      r13 = Reflect.apply(r14, r1, [r13]);
      r14 = r13.captionTimestamp;
      r13 = r9.startMs;
      r13 = Reflect.apply(r14, r1, [r13]);
      r5.children = r13;
      r11 = Reflect.apply(r12, r1, [r11, r5]);
      r5 = [];
      r5[0] = r11;
      r8 = r8.jsx;
      r7 = r7.default;
      r11 = r10.text;
      r10 = [];
      r10[0] = r11;
      if (!(r0)) {
        r12 = r6.textSecondary;
      } else {
        r12 = r6.text;
      }
      r6 = {style: null, children: null};
      r11 = {color: null};
      r11.color = r12;
      r10[1] = r11;
      r6.style = r10;
      r9 = r9.text;
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F30057 · t11
  function make30057(env) {
    return H.capture(function t11() {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = get_p[7];
      const get_separator = value4.separator;
      const value5 = [];
      value5[0] = get_separator;
      const value6 = {backgroundColor: null};
      const value7 = env[0];
      const get_border = value7.border;
      value6.backgroundColor = get_border;
      value5[1] = value6;
      value3.style = value5;
      return get_jsx(get_View, value3);
    }, env);
  }

  // F35684
  function make35684(env) {
    return H.capture(function fn35684(arg1) {
      const value = env[3];
      value(arg1);
      const value2 = env[4];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[9];
      const value6 = value3(value5);
      const get_getCaptionTrackRevision = value6.getCaptionTrackRevision;
      const value7 = get_getCaptionTrackRevision();
      value2(value7);
      return void 0;
    }, env);
  }

  // F35685 · onPress
  function make35685(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const get_onPick = value.onPick;
      const value2 = env[0];
      const get_startMs = value2.startMs;
      Reflect.apply(get_onPick, value, [get_startMs]);
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[9];
      const value7 = value4(value6);
      const get_closeCaptionTrack = value7.closeCaptionTrack;
      get_closeCaptionTrack();
      return void 0;
    }, env);
  }

  // F35686 · style
  function make35686(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[7];
      r2 = r0.row;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[0];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  return make2990(void 0);
};
