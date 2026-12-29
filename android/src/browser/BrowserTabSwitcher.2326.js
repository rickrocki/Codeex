// Metro 2326 · BrowserTabSwitcher
module.exports = function(H) {
  // F2327
  function make2327(env) {
    return H.capture(function module2326(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[23] = make16259(scope);
      scope[24] = make16260(scope);
      scope[27] = make16261(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16262(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[4];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 700;
      scope[10] = 12;
      scope[11] = 70;
      scope[12] = 12;
      scope[13] = 28;
      scope[14] = 24;
      scope[15] = 24;
      scope[16] = 72;
      scope[17] = 600;
      const get_4 = 0.4;
      scope[18] = get_4;
      scope[19] = 44;
      scope[20] = 78;
      scope[21] = 26;
      const get_9 = 0.9;
      scope[22] = get_9;
      const value19 = {code: "(function BrowserTabSwitcherTsx1(finished){let[runOnJS,commitClose,resetClose]=this.__closure;if(finished)runOnJS(commitClose)();else runOnJS(resetClose)();})"};
      scope[25] = value19;
      const value20 = {code: "(function BrowserTabSwitcherTsx2(){let[exit,TAB_CARD_EXIT_SCALE]=this.__closure;return{opacity:Math.max(0,exit.value),transform:[{scale:TAB_CARD_EXIT_SCALE+(1-TAB_CARD_EXIT_SCALE)*exit.value}]};})"};
      scope[26] = value20;
      const value21 = {code: "(function BrowserTabSwitcherTsx3(event,manager){let[EDGE_BACK_WIDTH]=this.__closure;const first=event.allTouches[0];if(first!==undefined&&first.absoluteX<EDGE_BACK_WIDTH)manager.fail();})"};
      scope[28] = value21;
      const value22 = {code: "(function BrowserTabSwitcherTsx4(event_0){let[TAB_SWIPE_FOLLOW,swipeX,TAB_SWIPE_FOLLOW_MAX]=this.__closure;const damped=event_0.translationX*TAB_SWIPE_FOLLOW;swipeX.value=Math.max(-TAB_SWIPE_FOLLOW_MAX,Math.min(TAB_SWIPE_FOLLOW_MAX,damped));})"};
      scope[29] = value22;
      const value23 = {code: "(function BrowserTabSwitcherTsx5(event_1,success){let[TAB_SWIPE_DISTANCE,TAB_SWIPE_VELOCITY,runOnJS,switchAdjacent]=this.__closure;if(!success)return;const moved=event_1.translationX;if(Math.abs(moved)<TAB_SWIPE_DISTANCE&&Math.abs(event_1.velocityX)<TAB_SWIPE_VELOCITY)return;runOnJS(switchAdjacent)(moved<0?1:-1);})"};
      scope[30] = value23;
      const value24 = {code: "(function BrowserTabSwitcherTsx6(){let[swipeX,withSpring,SPRING]=this.__closure;swipeX.value=withSpring(0,SPRING.control);})"};
      scope[31] = value24;
      const value25 = {code: "(function BrowserTabSwitcherTsx7(){let[swipeX]=this.__closure;return{transform:[{translateX:swipeX.value}]};})"};
      scope[32] = value25;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value26 = {tabRow: null, tabActions: null, tabActionsInset: null, closedFooter: null};
      const value27 = {flexDirection: "row", gap: 12, paddingHorizontal: 16, paddingBottom: 12};
      value26.tabRow = value27;
      const value28 = {position: "absolute", top: 7, right: 10, flexDirection: "row", gap: 6};
      value26.tabActions = value28;
      const value29 = {top: 10, right: 13};
      value26.tabActionsInset = value29;
      const value30 = {paddingTop: 8};
      value26.closedFooter = value30;
      const value31 = Reflect.apply(get_create, get_StyleSheet, [value26]);
      scope[33] = value31;
      return void 0;
    }, env);
  }

  // F16259 · TabThumb
  function make16259(env) {
    return H.capture(function TabThumb(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r13 = r6[0];
            r12 = r6[1];
            r5 = r12[9];
            r1 = void 0;
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.c;
            r0 = 8;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = arg1;
            r5 = r5.tab;
            r8 = r12[10];
            r8 = Reflect.apply(r13, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r11 = r8.colors;
            r8 = r6[2];
            r8 = r8.useState;
            r3 = null;
            r9 = Reflect.apply(r8, r1, [r3]);
            r14 = r9;
            r8 = H.begin(r14);
            r9 = r14;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r9 = r8;
            r2 = r9 === r1;
            r9 = void 0;
            if (r2) { block = 111; continue; }
            r9 = r10;
          case 111:
            r10 = void 0;
            if (r2) { block = 141; continue; }
            step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
            r15 = r8;
            r4 = r15 === r1;
            r10 = void 0;
            r2 = r4;
            if (r4) { block = 141; continue; }
            r10 = r14;
            r2 = r4;
          case 141:
            r16 = H.scope(null);
            r16[0] = r10;
            if (r2) { block = 157; continue; }
            H.close(r8, false);
          case 157:
            r8 = r5.thumb;
            r10 = null;
            if (r8 === r3) { block = 187; continue; }
            r8 = r5.thumb;
            r10 = null;
            if (r8 === r9) { block = 187; continue; }
            r10 = r5.thumb;
          case 187:
            r16[1] = r10;
            r8 = r7[0];
            r5 = r11.sunkenBg;
            if (!(r8 === r5)) { block = 211; continue; }
            r9 = r7[1];
            block = 281; continue;
          case 211:
            r5 = r12[11];
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.styles;
            r8 = r5.tabThumb;
            r5 = [];
            r5[0] = r8;
            r8 = {backgroundColor: null};
            r14 = r11.sunkenBg;
            r8.backgroundColor = r14;
            r5[1] = r8;
            r8 = r11.sunkenBg;
            r0 = 0;
            r7[r0] = r8;
            r0 = 1;
            r7[r0] = r5;
            r9 = r5;
          case 281:
            r8 = r7[2];
            r5 = r11.textMuted;
            if (!(r8 === r5)) { block = 311; continue; }
            r5 = r7[3];
            if (!(r5 === r10)) { block = 311; continue; }
            r8 = r7[4];
            block = 477; continue;
          case 311:
            if (r10 === r3) { block = 399; continue; }
            r5 = r6[8];
            r15 = r5.jsx;
            r5 = r6[3];
            r14 = r5.Image;
            r5 = {style: null, source: null, resizeMode: "cover", onError: null};
            r17 = r12[11];
            r17 = Reflect.apply(r13, r1, [r17]);
            r17 = r17.styles;
            r17 = r17.tabThumbImage;
            r5.style = r17;
            r17 = {uri: null};
            r17.uri = r10;
            r5.source = r17;
            r16 = make26740(r16);
            r5.onError = r16;
            r5 = Reflect.apply(r15, r1, [r14, r5]);
            block = 448; continue;
          case 399:
            r14 = r6[8];
            r14 = r14.jsx;
            r12 = r12[12];
            r12 = Reflect.apply(r13, r1, [r12]);
            r13 = r12.IconGlobeOutline18;
            r12 = {size: 28, color: null};
            r15 = r11.textMuted;
            r12.color = r15;
            r5 = Reflect.apply(r14, r1, [r13, r12]);
          case 448:
            r11 = r11.textMuted;
            r0 = 2;
            r7[r0] = r11;
            r0 = 3;
            r7[r0] = r10;
            r0 = 4;
            r7[r0] = r5;
            r8 = r5;
          case 477:
            r5 = r7[5];
            if (!(r5 === r9)) { block = 499; continue; }
            r5 = r7[6];
            if (!(r5 === r8)) { block = 499; continue; }
            r5 = r7[7];
            block = 561; continue;
          case 499:
            r10 = r6[8];
            r11 = r10.jsx;
            r6 = r6[3];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r9;
            r6.children = r8;
            r6 = Reflect.apply(r11, r1, [r10, r6]);
            r0 = 5;
            r7[r0] = r9;
            r0 = 6;
            r7[r0] = r8;
            r0 = 7;
            r7[r0] = r6;
            r5 = r6;
          case 561:
            return r5;
        }
      }
    }, env);
  }

  // F16260 · GridGlyph
  function make16260(env) {
    return H.capture(function GridGlyph(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r8 = H.scope(env);
      r11 = r3[0];
      r9 = r3[1];
      r2 = r9[9];
      r1 = void 0;
      r2 = Reflect.apply(r11, r1, [r2]);
      r2 = r2.c;
      r0 = 3;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r5 = r2.color;
      r8[0] = r5;
      r6 = r4[0];
      r2 = globalThis;
      r10 = H.globalValue("Symbol");
      r7 = r10.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r10, [r2]);
      if (!(r6 === r2)) {
        r10 = r4[0];
      } else {
        r2 = [0, 1, 2, 3];
        r0 = 0;
        r4[r0] = r2;
        r10 = r2;
      }
      r2 = r4[1];
      if (!(!(r2 === r5))) {
        r2 = r4[2];
      } else {
        r6 = r3[8];
        r7 = r6.jsx;
        r3 = r3[3];
        r6 = r3.View;
        r3 = {style: null, children: null};
        r9 = r9[11];
        r9 = Reflect.apply(r11, r1, [r9]);
        r9 = r9.styles;
        r9 = r9.tabsSegmentGrid;
        r3.style = r9;
        r9 = r10.map;
        r8 = make26741(r8);
        r8 = Reflect.apply(r9, r10, [r8]);
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 1;
        r4[r0] = r5;
        r0 = 2;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16261 · TabCard
  function make16261(env) {
    return H.capture(function TabCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      r10 = env;
      r25 = H.scope(env);
      r5 = arg1;
      r24 = r5.tab;
      r25[0] = r24;
      r15 = r5.active;
      r35 = r5.picked;
      r12 = r5.multiSelect;
      r25[1] = r12;
      r8 = r5.width;
      r20 = r5.colors;
      r23 = r5.t;
      r6 = r5.onSelectTab;
      r25[2] = r6;
      r7 = r5.onCloseTab;
      r25[3] = r7;
      r6 = r5.onEnterMultiSelect;
      r25[4] = r6;
      r6 = r5.onToggleSelected;
      r25[5] = r6;
      r13 = r5.onTogglePin;
      r25[6] = r13;
      r1 = void 0;
      r25[7] = r1;
      r25[8] = r1;
      r25[9] = r1;
      r25[10] = r1;
      r25[11] = r1;
      r18 = r10[0];
      r17 = r10[1];
      r5 = r17[13];
      r5 = Reflect.apply(r18, r1, [r5]);
      r5 = r5.useReduceMotionPreference;
      r5 = Reflect.apply(r5, r1, []);
      r3 = false;
      r2 = r5 !== r3;
      r25[7] = r2;
      r5 = r10[4];
      r6 = r5.useSharedValue;
      r0 = 1;
      r6 = Reflect.apply(r6, r1, [r0]);
      r25[8] = r6;
      r9 = r10[2];
      r11 = r9.useRef;
      r11 = Reflect.apply(r11, r1, [r3]);
      r25[9] = r11;
      r26 = r15;
      if (r15) {
        r26 = !r12;
      }
      if (!(r26)) {
        r11 = r35;
        if (r35) {
          r11 = r12;
        }
        r26 = r11;
      }
      r3 = 58;
      if (!(r13)) {
        r3 = r10[21];
      }
      r14 = r9.useCallback;
      r11 = [];
      r11[0] = r7;
      r7 = r24.id;
      r11[1] = r7;
      r7 = make26742(r25);
      r14 = Reflect.apply(r14, r1, [r7, r11]);
      r25[10] = r14;
      r16 = r9.useCallback;
      r11 = [];
      r11[0] = r6;
      r7 = make26743(r25);
      r7 = Reflect.apply(r16, r1, [r7, r11]);
      r25[11] = r7;
      r11 = r9.useCallback;
      r9 = [];
      r9[0] = r14;
      r9[1] = r6;
      r9[2] = r7;
      r9[3] = r2;
      r7 = make26744(r25);
      r21 = Reflect.apply(r11, r1, [r7, r9]);
      r7 = r5.useAnimatedStyle;
      r11 = r10[26];
      r9 = [];
      r9[0] = r11;
      r9[1] = r6;
      r2 = r10[22];
      r9[2] = r2;
      r6 = H.scope(null);
      r6[0] = r1;
      r6[1] = r1;
      r19 = r9;
      r11 = H.begin(r19);
      r9 = r19;
      step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
      r9 = r11;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r14;
      }
      r16 = void 0;
      if (!(r2)) {
        r14 = r19;
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r22 = r11;
        r4 = r22 === r1;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r14;
          r2 = r4;
        }
      }
      r6[0] = r16;
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r11); if (step) { r19 = step.value; } else { r11 = r19 = void 0; };
        r22 = r11;
        r4 = r22 === r1;
        r14 = void 0;
        r2 = r4;
        if (!(r4)) {
          r14 = r19;
          r2 = r4;
        }
      }
      r6[1] = r14;
      if (!(r2)) {
        H.close(r11, false);
      }
      r6 = make33871(r6);
      r11 = [];
      r11[0] = r16;
      r11[1] = r14;
      r6.__closure = r11;
      r0 = 1314569249371.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r9 = Reflect.apply(r7, r1, [r6]);
      r19 = r10[8];
      r7 = r19.jsxs;
      r5 = r5.default;
      r6 = r5.View;
      r5 = {style: null, children: null};
      r11 = {width: null};
      r11.width = r8;
      r8 = [];
      r8[0] = r11;
      r8[1] = r9;
      r5.style = r8;
      r16 = r19.jsxs;
      r14 = r10[7];
      r9 = r14.default;
      r8 = r17[11];
      r8 = Reflect.apply(r18, r1, [r8]);
      r8 = r8.styles;
      r8 = r8.tabCard;
      r11 = [];
      r11[0] = r8;
      r8 = r26;
      if (r8) {
        r22 = r17[11];
        r22 = Reflect.apply(r18, r1, [r22]);
        r22 = r22.styles;
        r8 = r22.tabCardActive;
      }
      r11[1] = r8;
      r22 = {backgroundColor: null, borderColor: null, shadowColor: null};
      r8 = r20.cardBg;
      r22.backgroundColor = r8;
      r27 = void 0;
      if (r26) {
        r27 = r20.primary;
      }
      r8 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, onLongPress: null, children: null};
      r22.borderColor = r27;
      r27 = r17[15];
      r27 = Reflect.apply(r18, r1, [r27]);
      r27 = r27.ink;
      r27 = r27.shadow;
      r22.shadowColor = r27;
      r11[2] = r22;
      r8.style = r11;
      r11 = r24.title;
      r11 = r11.length;
      r0 = 0;
      if (!(r11 > r0)) {
        r27 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/([^/?#]+)", "i");
        r22 = r27.exec;
        r11 = r24.url;
        r22 = Reflect.apply(r22, r27, [r11]);
        if (!(r22)) {
          r11 = r24.url;
        } else {
          r11 = r22[1];
        }
      } else {
        r11 = r24.title;
      }
      r8.accessibilityLabel = r11;
      if (r12) {
        r15 = r35;
      }
      r11 = {selected: null};
      r11.selected = r15;
      r8.accessibilityState = r11;
      r11 = make26745(r25);
      r8.onPress = r11;
      r11 = make26746(r25);
      r8.onLongPress = r11;
      r28 = r19.jsxs;
      r11 = r10[3];
      r27 = r11.View;
      r22 = {style: null, children: null};
      r15 = r17[11];
      r15 = Reflect.apply(r18, r1, [r15]);
      r15 = r15.styles;
      r15 = r15.tabHead;
      r22.style = r15;
      r15 = r24.incognito;
      r31 = r19.jsx;
      r29 = r17[12];
      r29 = Reflect.apply(r18, r1, [r29]);
      if (!(r15)) {
        r30 = r29.IconGlobeOutline18;
        r15 = {size: 15, color: null};
        r32 = r20.textMuted;
        r15.color = r32;
        r15 = Reflect.apply(r31, r1, [r30, r15]);
      } else {
        r30 = r29.IconEyeClosedOutline16;
        r29 = {size: 15, color: null};
        r32 = r20.textMuted;
        r29.color = r32;
        r15 = Reflect.apply(r31, r1, [r30, r29]);
      }
      r29 = [];
      r29[0] = r15;
      r31 = r19.jsx;
      r15 = r10[5];
      r30 = r15.default;
      r15 = {numberOfLines: 1, style: null, children: null};
      r32 = r17[11];
      r32 = Reflect.apply(r18, r1, [r32]);
      r32 = r32.styles;
      r33 = r32.tabHeadTitle;
      r32 = [];
      r32[0] = r33;
      r33 = {color: null};
      r34 = r20.text;
      r33.color = r34;
      r32[1] = r33;
      r15.style = r32;
      r32 = r24.title;
      r32 = r32.length;
      if (!(r32 > r0)) {
        r34 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/([^/?#]+)", "i");
        r33 = r34.exec;
        r32 = r24.url;
        r33 = Reflect.apply(r33, r34, [r32]);
        if (!(r33)) {
          r32 = r24.url;
        } else {
          r32 = r33[1];
        }
      } else {
        r32 = r24.title;
      }
      r15.children = r32;
      r15 = Reflect.apply(r31, r1, [r30, r15]);
      r29[1] = r15;
      r31 = r24.pinned;
      r30 = null;
      if (r31) {
        r33 = r19.jsx;
        r31 = r17[12];
        r31 = Reflect.apply(r18, r1, [r31]);
        r32 = r31.IconPinFill16;
        r31 = {size: 13, color: null};
        r34 = r20.primary;
        r31.color = r34;
        r30 = Reflect.apply(r33, r1, [r32, r31]);
      }
      r29[2] = r30;
      r33 = r19.jsx;
      r32 = r11.View;
      if (!(r12)) {
        r30 = {style: null};
        r31 = {width: null};
        r31.width = r3;
        r30.style = r31;
        r30 = Reflect.apply(r33, r1, [r32, r30]);
      } else {
        r31 = {style: null, children: null};
        r34 = r17[11];
        r34 = Reflect.apply(r18, r1, [r34]);
        r34 = r34.styles;
        r34 = r34.tabClose;
        r31.style = r34;
        r34 = null;
        if (r35) {
          r37 = r19.jsx;
          r35 = r17[12];
          r35 = Reflect.apply(r18, r1, [r35]);
          r36 = r35.IconCheckOutline16;
          r35 = {size: 16, color: null};
          r38 = r20.primary;
          r35.color = r38;
          r34 = Reflect.apply(r37, r1, [r36, r35]);
        }
        r31.children = r34;
        r30 = Reflect.apply(r33, r1, [r32, r31]);
      }
      r29[3] = r30;
      r22.children = r29;
      r27 = Reflect.apply(r28, r1, [r27, r22]);
      r22 = [];
      r22[0] = r27;
      r29 = r19.jsx;
      r28 = r10[23];
      r27 = {tab: null};
      r27.tab = r24;
      r27 = Reflect.apply(r29, r1, [r28, r27]);
      r22[1] = r27;
      r8.children = r22;
      r9 = Reflect.apply(r16, r1, [r9, r8]);
      r8 = [];
      r8[0] = r9;
      r9 = null;
      if (!(r12)) {
        r12 = r19.jsxs;
        r11 = r11.View;
        r10 = r10[33];
        r22 = r10.tabActions;
        r16 = [];
        r16[0] = r22;
        r22 = null;
        if (r26) {
          r22 = r10.tabActionsInset;
        }
        r10 = {style: null, pointerEvents: "box-none", children: null};
        r16[1] = r22;
        r10.style = r16;
        r15 = null;
        if (r13) {
          r22 = r19.jsx;
          r16 = r14.default;
          r13 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
          r26 = r17[11];
          r26 = Reflect.apply(r18, r1, [r26]);
          r26 = r26.styles;
          r26 = r26.tabClose;
          r13.style = r26;
          r26 = r24.pinned;
          if (!(r26)) {
            r26 = "browser.tabs.pin";
            r26 = Reflect.apply(r23, r1, [r26]);
          } else {
            r27 = "browser.tabs.unpin";
            r26 = Reflect.apply(r23, r1, [r27]);
          }
          r13.accessibilityLabel = r26;
          r25 = make26747(r25);
          r13.onPress = r25;
          r26 = r19.jsx;
          r25 = r17[12];
          r25 = Reflect.apply(r18, r1, [r25]);
          r25 = r25.IconPinOutline16;
          r24 = r24.pinned;
          if (!(r24)) {
            r27 = r20.textMuted;
          } else {
            r27 = r20.primary;
          }
          r24 = {size: 15, color: null};
          r24.color = r27;
          r24 = Reflect.apply(r26, r1, [r25, r24]);
          r13.children = r24;
          r15 = Reflect.apply(r22, r1, [r16, r13]);
        }
        r13 = [];
        r13[0] = r15;
        r16 = r19.jsx;
        r15 = r14.default;
        r14 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r22 = r17[11];
        r22 = Reflect.apply(r18, r1, [r22]);
        r22 = r22.styles;
        r22 = r22.tabClose;
        r14.style = r22;
        r22 = "browser.tabs.close";
        r22 = Reflect.apply(r23, r1, [r22]);
        r14.accessibilityLabel = r22;
        r14.onPress = r21;
        r19 = r19.jsx;
        r17 = r17[12];
        r17 = Reflect.apply(r18, r1, [r17]);
        r18 = r17.IconCloseOutline16;
        r17 = {size: 14, color: null};
        r20 = r20.textMuted;
        r17.color = r20;
        r17 = Reflect.apply(r19, r1, [r18, r17]);
        r14.children = r17;
        r14 = Reflect.apply(r16, r1, [r15, r14]);
        r13[1] = r14;
        r10.children = r13;
        r9 = Reflect.apply(r12, r1, [r11, r10]);
      }
      r8[1] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F16262 · BrowserTabSwitcher
  function make16262(env) {
    return H.capture(function BrowserTabSwitcher(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, step;
      r28 = env;
      r22 = H.scope(env);
      r9 = arg1;
      r19 = r9.tabs;
      r22[0] = r19;
      r18 = r9.activeId;
      r22[1] = r18;
      r41 = r9.closed;
      r11 = r9.onSelect;
      r22[2] = r11;
      r10 = r9.onCloseTab;
      r22[3] = r10;
      r30 = r9.onNew;
      r29 = r9.onNewIncognito;
      r13 = r9.onCloseAll;
      r22[4] = r13;
      r10 = r9.onCloseBrowser;
      r22[5] = r10;
      r10 = r9.onRestore;
      r22[6] = r10;
      r10 = r9.onRestoreById;
      r22[7] = r10;
      r46 = r9.onClearClosed;
      r52 = r9.onTogglePin;
      r22[8] = r52;
      r10 = r9.onCloseTabs;
      r22[9] = r10;
      r10 = r9.onCloseOtherTabs;
      r22[10] = r10;
      r16 = r9.moreOpen;
      r22[11] = r16;
      r10 = r9.onMoreOpenChange;
      r22[12] = r10;
      r4 = void 0;
      r22[13] = r4;
      r22[14] = r4;
      r22[15] = r4;
      r22[16] = r4;
      r22[17] = r4;
      r22[18] = r4;
      r22[19] = r4;
      r22[20] = r4;
      r22[21] = r4;
      r22[22] = r4;
      r22[23] = r4;
      r22[24] = r4;
      r22[25] = r4;
      r22[26] = r4;
      r22[27] = r4;
      r22[28] = r4;
      r22[29] = r4;
      r22[30] = r4;
      r22[31] = r4;
      r22[32] = r4;
      r22[33] = r4;
      r22[34] = r4;
      r22[35] = r4;
      r22[36] = r4;
      r22[37] = r4;
      r22[38] = r4;
      r22[39] = r4;
      r22[40] = r4;
      r22[41] = r4;
      r22[42] = r4;
      r22[43] = r4;
      r22[44] = r4;
      r22[45] = r4;
      r26 = r28[0];
      r25 = r28[1];
      r9 = r25[10];
      r9 = Reflect.apply(r26, r4, [r9]);
      r9 = r9.useTheme;
      r9 = Reflect.apply(r9, r4, []);
      r27 = r9.colors;
      r22[13] = r27;
      r9 = r25[16];
      r9 = Reflect.apply(r26, r4, [r9]);
      r9 = r9.useT;
      r24 = Reflect.apply(r9, r4, []);
      r22[14] = r24;
      r9 = r25[17];
      r9 = Reflect.apply(r26, r4, [r9]);
      r9 = r9.useDialog;
      r9 = Reflect.apply(r9, r4, []);
      r14 = r9.confirm;
      r22[15] = r14;
      r9 = r25[18];
      r9 = Reflect.apply(r26, r4, [r9]);
      r9 = r9.useSafeAreaInsets;
      r34 = Reflect.apply(r9, r4, []);
      r9 = r25[19];
      r9 = Reflect.apply(r26, r4, [r9]);
      r9 = r9.useWindowSize;
      r9 = Reflect.apply(r9, r4, []);
      r20 = r9.width;
      r9 = r28[2];
      r12 = r9.useState;
      r43 = "";
      r17 = Reflect.apply(r12, r4, [r43]);
      r15 = r17;
      r12 = H.begin(r15);
      r17 = r15;
      step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
      r21 = r12;
      r5 = r21 === r4;
      r44 = void 0;
      if (!(r5)) {
        r44 = r17;
      }
      r22[16] = r44;
      r54 = void 0;
      if (!(r5)) {
        step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
        r17 = r12;
        r7 = r17 === r4;
        r54 = void 0;
        r5 = r7;
        if (!(r7)) {
          r54 = r15;
          r5 = r7;
        }
      }
      r22[17] = r54;
      if (!(r5)) {
        H.close(r12, false);
      }
      r12 = r9.useState;
      r17 = "tabs";
      r12 = Reflect.apply(r12, r4, [r17]);
      r23 = r12;
      r15 = H.begin(r23);
      r12 = r23;
      step = H.next(r15); if (step) { r21 = step.value; } else { r15 = r21 = void 0; };
      r12 = r15;
      r5 = r12 === r4;
      r12 = void 0;
      if (!(r5)) {
        r12 = r21;
      }
      r22[18] = r12;
      r21 = void 0;
      if (!(r5)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r31 = r15;
        r7 = r31 === r4;
        r21 = void 0;
        r5 = r7;
        if (!(r7)) {
          r21 = r23;
          r5 = r7;
        }
      }
      r22[19] = r21;
      if (!(r5)) {
        H.close(r15, false);
      }
      r15 = r9.useState;
      r7 = null;
      r21 = Reflect.apply(r15, r4, [r7]);
      r23 = r21;
      r15 = H.begin(r23);
      r21 = r23;
      step = H.next(r15); if (step) { r31 = step.value; } else { r15 = r31 = void 0; };
      r21 = r15;
      r5 = r21 === r4;
      r21 = void 0;
      if (!(r5)) {
        r21 = r31;
      }
      r22[20] = r21;
      r21 = void 0;
      if (!(r5)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r31 = r15;
        r6 = r31 === r4;
        r21 = void 0;
        r5 = r6;
        if (!(r6)) {
          r21 = r23;
          r5 = r6;
        }
      }
      r22[21] = r21;
      if (!(r5)) {
        H.close(r15, false);
      }
      r15 = r9.useState;
      r21 = Reflect.apply(r15, r4, [r43]);
      r23 = r21;
      r15 = H.begin(r23);
      r21 = r23;
      step = H.next(r15); if (step) { r31 = step.value; } else { r15 = r31 = void 0; };
      r21 = r15;
      r5 = r21 === r4;
      r21 = void 0;
      if (!(r5)) {
        r21 = r31;
      }
      r22[22] = r21;
      r21 = void 0;
      if (!(r5)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r31 = r15;
        r6 = r31 === r4;
        r21 = void 0;
        r5 = r6;
        if (!(r6)) {
          r21 = r23;
          r5 = r6;
        }
      }
      r22[23] = r21;
      if (!(r5)) {
        H.close(r15, false);
      }
      r15 = r9.useState;
      r5 = false;
      r21 = Reflect.apply(r15, r4, [r5]);
      r23 = r21;
      r15 = H.begin(r23);
      r21 = r23;
      step = H.next(r15); if (step) { r21 = step.value; } else { r15 = r21 = void 0; };
      r31 = r15;
      r5 = r31 === r4;
      r40 = void 0;
      if (!(r5)) {
        r40 = r21;
      }
      r21 = void 0;
      if (!(r5)) {
        step = H.next(r15); if (step) { r23 = step.value; } else { r15 = r23 = void 0; };
        r31 = r15;
        r6 = r31 === r4;
        r21 = void 0;
        r5 = r6;
        if (!(r6)) {
          r21 = r23;
          r5 = r6;
        }
      }
      r22[24] = r21;
      if (!(r5)) {
        H.close(r15, false);
      }
      r31 = r9.useSyncExternalStore;
      r15 = r25[20];
      r15 = Reflect.apply(r26, r4, [r15]);
      r23 = r15.subscribeBrowser;
      r15 = r25[20];
      r15 = Reflect.apply(r26, r4, [r15]);
      r21 = r15.getBrowserSnapshot;
      r15 = r25[20];
      r15 = Reflect.apply(r26, r4, [r15]);
      r15 = r15.getBrowserSnapshot;
      r15 = Reflect.apply(r31, r4, [r23, r21, r15]);
      r60 = r15.groups;
      r22[25] = r60;
      r31 = r9.useSyncExternalStore;
      r15 = r25[20];
      r15 = Reflect.apply(r26, r4, [r15]);
      r23 = r15.subscribeBrowserSelection;
      r15 = r25[20];
      r15 = Reflect.apply(r26, r4, [r15]);
      r21 = r15.getBrowserSelection;
      r15 = r25[20];
      r15 = Reflect.apply(r26, r4, [r15]);
      r15 = r15.getBrowserSelection;
      r15 = Reflect.apply(r31, r4, [r23, r21, r15]);
      r22[26] = r15;
      r31 = r9.useMemo;
      r23 = [];
      r23[0] = r15;
      r21 = make26748(r22);
      r21 = Reflect.apply(r31, r4, [r21, r23]);
      r22[27] = r21;
      r15 = r15.length;
      r2 = 0;
      r5 = r15 > r2;
      r22[28] = r5;
      r15 = r9.useRef;
      r56 = Reflect.apply(r15, r4, [r7]);
      r22[29] = r56;
      r23 = r9.useMemo;
      r21 = [];
      r21[0] = r24;
      r15 = make26749(r22);
      r48 = Reflect.apply(r23, r4, [r15, r21]);
      r21 = r48.some;
      r15 = make26750(r22);
      r15 = Reflect.apply(r21, r48, [r15]);
      if (r15) {
        r17 = r12;
      }
      r22[30] = r17;
      r3 = 3;
      r12 = "grid";
      r1 = r3;
      if (!(r17 === r12)) {
        r6 = r28[9];
        r6 = r20 >= r6;
        r0 = 2;
        if (r6) {
          r0 = r3;
        }
        r1 = r0;
      }
      r22[31] = r1;
      r12 = globalThis;
      r15 = H.globalValue("Math");
      r12 = r15.floor;
      r0 = 32;
      r3 = r20 - r0;
      r6 = r28[10];
      r0 = 1;
      r0 = r1 - r0;
      r0 = r6 * r0;
      r0 = r3 - r0;
      r0 = r0 / r1;
      r12 = Reflect.apply(r12, r15, [r0]);
      r22[32] = r12;
      r20 = r9.useMemo;
      r15 = [];
      r15[0] = r44;
      r15[1] = r19;
      r15[2] = r17;
      r12 = make26751(r22);
      r12 = Reflect.apply(r20, r4, [r12, r15]);
      r22[33] = r12;
      r20 = r9.useMemo;
      r15 = [];
      r15[0] = r12;
      r15[1] = r60;
      r12 = make26752(r22);
      r12 = Reflect.apply(r20, r4, [r12, r15]);
      r22[34] = r12;
      r21 = r9.useMemo;
      r20 = [];
      r20[0] = r12;
      r15 = make26753(r22);
      r21 = Reflect.apply(r21, r4, [r15, r20]);
      r22[35] = r21;
      r15 = r60.length;
      r6 = r15 > r2;
      if (r6) {
        r15 = "incognito";
        r6 = r17 !== r15;
      }
      r22[36] = r6;
      r17 = r9.useMemo;
      r15 = [];
      r15[0] = r1;
      r15[1] = r12;
      r15[2] = r6;
      r12 = r21.length;
      r15[3] = r12;
      r12 = make26754(r22);
      r17 = Reflect.apply(r17, r4, [r12, r15]);
      r15 = r9.useCallback;
      r12 = [];
      r12[0] = r18;
      r12[1] = r16;
      r12[2] = r5;
      r12[3] = r11;
      r12[4] = r21;
      r11 = make26755(r22);
      r15 = Reflect.apply(r15, r4, [r11, r12]);
      r22[37] = r15;
      r12 = r28[4];
      r11 = r12.useSharedValue;
      r11 = Reflect.apply(r11, r4, [r2]);
      r22[38] = r11;
      r20 = r9.useMemo;
      r18 = [];
      r18[0] = r16;
      r18[1] = r5;
      r21 = r21.length;
      r18[2] = r21;
      r18[3] = r15;
      r18[4] = r11;
      r15 = make26756(r22);
      r15 = Reflect.apply(r20, r4, [r15, r18]);
      r12 = r12.useAnimatedStyle;
      r20 = r28[32];
      r18 = [];
      r18[0] = r20;
      r18[1] = r11;
      r11 = H.scope(null);
      r11[0] = r4;
      r23 = r18;
      r20 = H.begin(r23);
      r18 = r23;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r18 = r20;
      r6 = r18 === r4;
      r18 = void 0;
      if (!(r6)) {
        r18 = r21;
      }
      r21 = void 0;
      if (!(r6)) {
        step = H.next(r20); if (step) { r23 = step.value; } else { r20 = r23 = void 0; };
        r31 = r20;
        r8 = r31 === r4;
        r21 = void 0;
        r6 = r8;
        if (!(r8)) {
          r21 = r23;
          r6 = r8;
        }
      }
      r11[0] = r21;
      if (!(r6)) {
        H.close(r20, false);
      }
      r11 = make33878(r11);
      r20 = [];
      r20[0] = r21;
      r11.__closure = r20;
      r1 = 12625162105073.0;
      r11.__workletHash = r1;
      r11.__initData = r18;
      r11 = Reflect.apply(r12, r4, [r11]);
      r22[39] = r11;
      r12 = r9.useCallback;
      r11 = [];
      r11[0] = r14;
      r11[1] = r24;
      r11[2] = r13;
      r11[3] = r10;
      r10 = make26758(r22);
      r31 = Reflect.apply(r12, r4, [r10, r11]);
      r10 = make26759(r22);
      r22[40] = r10;
      r10 = make26760(r22);
      r22[41] = r10;
      r57 = make26761(r22);
      r22[42] = r57;
      r10 = make26762(r28);
      r22[43] = r10;
      r11 = r9.useCallback;
      r10 = [];
      r9 = make26763(r22);
      r55 = Reflect.apply(r11, r4, [r9, r10]);
      r9 = make26765(r22);
      r22[44] = r9;
      r9 = make26766(r22);
      r22[45] = r9;
      r21 = r28[8];
      r11 = r21.jsxs;
      r18 = r28[3];
      r10 = r18.View;
      r9 = {style: null, children: null};
      r12 = r25[11];
      r12 = Reflect.apply(r26, r4, [r12]);
      r12 = r12.styles;
      r12 = r12.tabsWrap;
      r9.style = r12;
      r14 = r21.jsx;
      r12 = r25[21];
      r12 = Reflect.apply(r26, r4, [r12]);
      r13 = r12.GestureDetector;
      r12 = {gesture: null, children: null};
      r12.gesture = r15;
      r32 = r21.jsx;
      r23 = r18.FlatList;
      r15 = {style: null, data: null, keyExtractor: null, renderItem: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", contentContainerStyle: null, ListHeaderComponent: null, ListEmptyComponent: null, ListFooterComponent: null};
      r20 = r25[11];
      r20 = Reflect.apply(r26, r4, [r20]);
      r20 = r20.styles;
      r20 = r20.tabsScroll;
      r15.style = r20;
      r15.data = r17;
      r17 = make26768(r4);
      r15.keyExtractor = r17;
      r17 = make26767(r22);
      r15.renderItem = r17;
      r17 = {paddingBottom: null};
      r6 = r28[20];
      r20 = r34.bottom;
      r20 = r6 + r20;
      r17.paddingBottom = r20;
      r15.contentContainerStyle = r17;
      r36 = r21.jsxs;
      r35 = r21.Fragment;
      r37 = r21.jsxs;
      r33 = r18.View;
      r20 = {style: null, children: null};
      r17 = r25[11];
      r17 = Reflect.apply(r26, r4, [r17]);
      r17 = r17.styles;
      r17 = r17.tabsHeader;
      r20.style = r17;
      r39 = r21.jsx;
      r38 = r18.View;
      r17 = {style: null};
      r42 = {flex: 1};
      r17.style = r42;
      r17 = Reflect.apply(r39, r4, [r38, r17]);
      r38 = [];
      r38[0] = r17;
      r42 = r21.jsx;
      r39 = r18.View;
      r17 = {style: null, children: null};
      r45 = r25[11];
      r45 = Reflect.apply(r26, r4, [r45]);
      r45 = r45.styles;
      r47 = r45.tabsSegmentRow;
      r45 = [];
      r45[0] = r47;
      r47 = {backgroundColor: null};
      r49 = r27.sunkenBg;
      r47.backgroundColor = r49;
      r45[1] = r47;
      r17.style = r45;
      r47 = r48.map;
      r45 = make26769(r22);
      r45 = Reflect.apply(r47, r48, [r45]);
      r17.children = r45;
      r17 = Reflect.apply(r42, r4, [r39, r17]);
      r38[1] = r17;
      r45 = r21.jsx;
      r42 = r18.View;
      r39 = {style: null, children: null};
      r17 = {flex: 1, alignItems: "flex-end"};
      r39.style = r17;
      r49 = r21.jsx;
      r17 = r28[7];
      r48 = r17.default;
      r47 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
      r50 = r25[11];
      r50 = Reflect.apply(r26, r4, [r50]);
      r50 = r50.styles;
      r50 = r50.tabsMore;
      r47.style = r50;
      r50 = "browser.toolbar.menu";
      r50 = Reflect.apply(r24, r4, [r50]);
      r47.accessibilityLabel = r50;
      r50 = {expanded: null};
      r50.expanded = r16;
      r47.accessibilityState = r50;
      r50 = make26757(r22);
      r47.onPress = r50;
      r53 = r21.jsx;
      r50 = r25[12];
      r50 = Reflect.apply(r26, r4, [r50]);
      r51 = r50.IconEllipsisOutline16;
      r50 = {size: 20, color: null};
      r58 = r27.text;
      r50.color = r58;
      r50 = Reflect.apply(r53, r4, [r51, r50]);
      r47.children = r50;
      r47 = Reflect.apply(r49, r4, [r48, r47]);
      r39.children = r47;
      r39 = Reflect.apply(r45, r4, [r42, r39]);
      r38[2] = r39;
      r20.children = r38;
      r20 = Reflect.apply(r37, r4, [r33, r20]);
      r37 = [];
      r37[0] = r20;
      r39 = r21.jsx;
      r20 = r25[22];
      r20 = Reflect.apply(r26, r4, [r20]);
      r38 = r20.MenuPresence;
      r33 = {visible: null, children: null};
      r33.visible = r5;
      r45 = r21.jsxs;
      r42 = r21.Fragment;
      r49 = r21.jsxs;
      r48 = r18.View;
      r47 = {style: null, children: null};
      r20 = r25[11];
      r20 = Reflect.apply(r26, r4, [r20]);
      r20 = r20.styles;
      r50 = r20.tabsMultiBar;
      r20 = [];
      r20[0] = r50;
      r50 = {backgroundColor: null, shadowColor: null};
      r51 = r27.cardBg;
      r50.backgroundColor = r51;
      r51 = r25[15];
      r51 = Reflect.apply(r26, r4, [r51]);
      r51 = r51.ink;
      r51 = r51.shadow;
      r50.shadowColor = r51;
      r20[1] = r50;
      r47.style = r20;
      r53 = r21.jsx;
      r51 = r17.default;
      r50 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r62 = "browser.tabs.selectAll";
      r20 = Reflect.apply(r24, r4, [r62]);
      r50.accessibilityLabel = r20;
      r20 = make26770(r22);
      r50.onPress = r20;
      r61 = r21.jsx;
      r20 = r28[5];
      r59 = r20.default;
      r58 = {style: null, children: null};
      r63 = r25[11];
      r63 = Reflect.apply(r26, r4, [r63]);
      r63 = r63.styles;
      r64 = r63.tabsMultiAction;
      r63 = [];
      r63[0] = r64;
      r64 = {color: null};
      r65 = r27.primary;
      r64.color = r65;
      r63[1] = r64;
      r58.style = r63;
      r62 = Reflect.apply(r24, r4, [r62]);
      r58.children = r62;
      r58 = Reflect.apply(r61, r4, [r59, r58]);
      r50.children = r58;
      r51 = Reflect.apply(r53, r4, [r51, r50]);
      r50 = [];
      r50[0] = r51;
      r51 = null;
      if (r52) {
        r58 = r21.jsx;
        r53 = r17.default;
        r52 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r63 = "browser.tabs.pin";
        r59 = Reflect.apply(r24, r4, [r63]);
        r52.accessibilityLabel = r59;
        r59 = make26771(r22);
        r52.onPress = r59;
        r62 = r21.jsx;
        r61 = r20.default;
        r59 = {style: null, children: null};
        r64 = r25[11];
        r64 = Reflect.apply(r26, r4, [r64]);
        r64 = r64.styles;
        r65 = r64.tabsMultiAction;
        r64 = [];
        r64[0] = r65;
        r65 = {color: null};
        r66 = r27.primary;
        r65.color = r66;
        r64[1] = r65;
        r59.style = r64;
        r63 = Reflect.apply(r24, r4, [r63]);
        r59.children = r63;
        r59 = Reflect.apply(r62, r4, [r61, r59]);
        r52.children = r59;
        r51 = Reflect.apply(r58, r4, [r53, r52]);
      }
      r50[1] = r51;
      r51 = r60.length;
      r6 = r51 > r2;
      r51 = null;
      if (r6) {
        r58 = r21.jsx;
        r53 = r17.default;
        r52 = {accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
        r63 = "browser.tabs.group.move";
        r59 = Reflect.apply(r24, r4, [r63]);
        r52.accessibilityLabel = r59;
        r59 = {expanded: null};
        r59.expanded = r40;
        r52.accessibilityState = r59;
        r59 = make26772(r22);
        r52.onPress = r59;
        r62 = r21.jsx;
        r61 = r20.default;
        r59 = {style: null, children: null};
        r64 = r25[11];
        r64 = Reflect.apply(r26, r4, [r64]);
        r64 = r64.styles;
        r65 = r64.tabsMultiAction;
        r64 = [];
        r64[0] = r65;
        r65 = {color: null};
        r66 = r27.primary;
        r65.color = r66;
        r64[1] = r65;
        r59.style = r64;
        r63 = Reflect.apply(r24, r4, [r63]);
        r59.children = r63;
        r59 = Reflect.apply(r62, r4, [r61, r59]);
        r52.children = r59;
        r51 = Reflect.apply(r58, r4, [r53, r52]);
      }
      r50[2] = r51;
      r53 = r21.jsx;
      r52 = r17.default;
      r51 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r62 = "browser.tabs.closeSelected";
      r58 = Reflect.apply(r24, r4, [r62]);
      r51.accessibilityLabel = r58;
      r58 = make26773(r22);
      r51.onPress = r58;
      r61 = r21.jsx;
      r59 = r20.default;
      r58 = {style: null, children: null};
      r63 = r25[11];
      r63 = Reflect.apply(r26, r4, [r63]);
      r63 = r63.styles;
      r64 = r63.tabsMultiAction;
      r63 = [];
      r63[0] = r64;
      r64 = {color: null};
      r65 = r27.primary;
      r64.color = r65;
      r63[1] = r64;
      r58.style = r63;
      r62 = Reflect.apply(r24, r4, [r62]);
      r58.children = r62;
      r58 = Reflect.apply(r61, r4, [r59, r58]);
      r51.children = r58;
      r51 = Reflect.apply(r53, r4, [r52, r51]);
      r50[3] = r51;
      r53 = r21.jsx;
      r52 = r17.default;
      r51 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r62 = "browser.tabs.closeOthers";
      r58 = Reflect.apply(r24, r4, [r62]);
      r51.accessibilityLabel = r58;
      r58 = make26774(r22);
      r51.onPress = r58;
      r61 = r21.jsx;
      r59 = r20.default;
      r58 = {style: null, children: null};
      r63 = r25[11];
      r63 = Reflect.apply(r26, r4, [r63]);
      r63 = r63.styles;
      r64 = r63.tabsMultiAction;
      r63 = [];
      r63[0] = r64;
      r64 = {color: null};
      r65 = r27.primary;
      r64.color = r65;
      r63[1] = r64;
      r58.style = r63;
      r62 = Reflect.apply(r24, r4, [r62]);
      r58.children = r62;
      r58 = Reflect.apply(r61, r4, [r59, r58]);
      r51.children = r58;
      r51 = Reflect.apply(r53, r4, [r52, r51]);
      r50[4] = r51;
      r53 = r21.jsx;
      r52 = r17.default;
      r51 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r61 = "browser.tabs.exitMultiselect";
      r58 = Reflect.apply(r24, r4, [r61]);
      r51.accessibilityLabel = r58;
      r51.onPress = r57;
      r59 = r21.jsx;
      r58 = r20.default;
      r57 = {style: null, children: null};
      r62 = r25[11];
      r62 = Reflect.apply(r26, r4, [r62]);
      r62 = r62.styles;
      r63 = r62.tabsMultiAction;
      r62 = [];
      r62[0] = r63;
      r63 = {color: null};
      r64 = r27.textMuted;
      r63.color = r64;
      r62[1] = r63;
      r57.style = r62;
      r61 = Reflect.apply(r24, r4, [r61]);
      r57.children = r61;
      r57 = Reflect.apply(r59, r4, [r58, r57]);
      r51.children = r57;
      r51 = Reflect.apply(r53, r4, [r52, r51]);
      r50[5] = r51;
      r47.children = r50;
      r48 = Reflect.apply(r49, r4, [r48, r47]);
      r47 = [];
      r47[0] = r48;
      r50 = r21.jsx;
      r48 = r25[22];
      r48 = Reflect.apply(r26, r4, [r48]);
      r49 = r48.MenuPresence;
      r48 = r60.length;
      r51 = r48 > r2;
      if (r51) {
        r51 = r40;
      }
      r40 = {children: null};
      r48 = {visible: null, children: null};
      r48.visible = r51;
      r53 = r21.jsxs;
      r52 = r18.View;
      r51 = {style: null, children: null};
      r57 = r25[11];
      r57 = Reflect.apply(r26, r4, [r57]);
      r57 = r57.styles;
      r58 = r57.tabGroupPicker;
      r57 = [];
      r57[0] = r58;
      r58 = {backgroundColor: null, shadowColor: null};
      r59 = r27.cardBg;
      r58.backgroundColor = r59;
      r59 = r25[15];
      r59 = Reflect.apply(r26, r4, [r59]);
      r59 = r59.ink;
      r59 = r59.shadow;
      r58.shadowColor = r59;
      r57[1] = r58;
      r51.style = r57;
      r59 = r21.jsx;
      r58 = r17.default;
      r57 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r61 = r25[11];
      r61 = Reflect.apply(r26, r4, [r61]);
      r61 = r61.styles;
      r61 = r61.tabGroupPickerRow;
      r57.style = r61;
      r64 = "browser.tabs.group.ungrouped";
      r61 = Reflect.apply(r24, r4, [r64]);
      r57.accessibilityLabel = r61;
      r61 = make26775(r22);
      r57.onPress = r61;
      r63 = r21.jsx;
      r62 = r20.default;
      r61 = {style: null, children: null};
      r65 = r25[11];
      r65 = Reflect.apply(r26, r4, [r65]);
      r65 = r65.styles;
      r66 = r65.tabsMultiAction;
      r65 = [];
      r65[0] = r66;
      r66 = {color: null};
      r67 = r27.text;
      r66.color = r67;
      r65[1] = r66;
      r61.style = r65;
      r64 = Reflect.apply(r24, r4, [r64]);
      r61.children = r64;
      r61 = Reflect.apply(r63, r4, [r62, r61]);
      r57.children = r61;
      r58 = Reflect.apply(r59, r4, [r58, r57]);
      r57 = [];
      r57[0] = r58;
      r59 = r60.map;
      r58 = make26776(r22);
      r58 = Reflect.apply(r59, r60, [r58]);
      r57[1] = r58;
      r51.children = r57;
      r51 = Reflect.apply(r53, r4, [r52, r51]);
      r48.children = r51;
      r48 = Reflect.apply(r50, r4, [r49, r48]);
      r47[1] = r48;
      r40.children = r47;
      r40 = Reflect.apply(r45, r4, [r42, r40]);
      r33.children = r40;
      r33 = Reflect.apply(r39, r4, [r38, r33]);
      r37[1] = r33;
      r40 = r21.jsx;
      r33 = r25[22];
      r33 = Reflect.apply(r26, r4, [r33]);
      r39 = r33.MenuPresence;
      r38 = {visible: null, children: null};
      r6 = !r5;
      r38.visible = r6;
      r47 = r21.jsx;
      r45 = r18.View;
      r42 = {style: null, children: null};
      r33 = r25[11];
      r33 = Reflect.apply(r26, r4, [r33]);
      r33 = r33.styles;
      r33 = r33.tabsSearchRow;
      r42.style = r33;
      r50 = r21.jsxs;
      r49 = r18.View;
      r48 = {style: null, children: null};
      r33 = r25[11];
      r33 = Reflect.apply(r26, r4, [r33]);
      r33 = r33.styles;
      r51 = r33.tabsSearch;
      r33 = [];
      r33[0] = r51;
      r51 = {backgroundColor: null};
      r52 = r27.inputBg;
      r51.backgroundColor = r52;
      r33[1] = r51;
      r48.style = r33;
      r52 = r21.jsx;
      r33 = r25[12];
      r33 = Reflect.apply(r26, r4, [r33]);
      r51 = r33.IconSearchOutline14;
      r33 = {size: 16, color: null};
      r53 = r27.textMuted;
      r33.color = r53;
      r33 = Reflect.apply(r52, r4, [r51, r33]);
      r51 = [];
      r51[0] = r33;
      r53 = r21.jsx;
      r33 = r28[6];
      r52 = r33.default;
      r33 = {ref: null, style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, autoCapitalize: "none", autoCorrect: false, spellCheck: false};
      r33.ref = r56;
      r56 = r25[11];
      r56 = Reflect.apply(r26, r4, [r56]);
      r56 = r56.styles;
      r57 = r56.tabsSearchInput;
      r56 = [];
      r56[0] = r57;
      r57 = {color: null};
      r58 = r27.text;
      r57.color = r58;
      r56[1] = r57;
      r33.style = r56;
      r33.value = r44;
      r33.onChangeText = r54;
      r54 = "browser.tabs.search";
      r56 = Reflect.apply(r24, r4, [r54]);
      r33.placeholder = r56;
      r56 = r27.placeholder;
      r33.placeholderTextColor = r56;
      r54 = Reflect.apply(r24, r4, [r54]);
      r33.accessibilityLabel = r54;
      r33 = Reflect.apply(r53, r4, [r52, r33]);
      r51[1] = r33;
      r33 = r44.length;
      r6 = r33 > r2;
      r52 = null;
      if (r6) {
        r54 = r21.jsx;
        r53 = r17.default;
        r33 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPressIn: null, children: null};
        r56 = r25[11];
        r56 = Reflect.apply(r26, r4, [r56]);
        r56 = r56.styles;
        r56 = r56.inputClearButton;
        r33.style = r56;
        r56 = "browser.home.clearInput";
        r56 = Reflect.apply(r24, r4, [r56]);
        r33.accessibilityLabel = r56;
        r33.onPressIn = r55;
        r57 = r21.jsx;
        r56 = r18.View;
        r55 = {style: null, children: null};
        r58 = r25[11];
        r58 = Reflect.apply(r26, r4, [r58]);
        r58 = r58.styles;
        r59 = r58.inputClearDot;
        r58 = [];
        r58[0] = r59;
        r59 = {backgroundColor: null};
        r60 = r27.textMuted;
        r59.backgroundColor = r60;
        r58[1] = r59;
        r55.style = r58;
        r60 = r21.jsx;
        r58 = r25[12];
        r58 = Reflect.apply(r26, r4, [r58]);
        r59 = r58.IconCloseOutline16;
        r58 = {size: 10, color: null};
        r61 = r27.inputBg;
        r58.color = r61;
        r58 = Reflect.apply(r60, r4, [r59, r58]);
        r55.children = r58;
        r55 = Reflect.apply(r57, r4, [r56, r55]);
        r33.children = r55;
        r52 = Reflect.apply(r54, r4, [r53, r33]);
      }
      r33 = {children: null};
      r51[2] = r52;
      r48.children = r51;
      r48 = Reflect.apply(r50, r4, [r49, r48]);
      r42.children = r48;
      r42 = Reflect.apply(r47, r4, [r45, r42]);
      r38.children = r42;
      r38 = Reflect.apply(r40, r4, [r39, r38]);
      r37[2] = r38;
      r33.children = r37;
      r33 = Reflect.apply(r36, r4, [r35, r33]);
      r15.ListHeaderComponent = r33;
      r36 = r21.jsxs;
      r35 = r18.View;
      r33 = {style: null, children: null};
      r37 = r25[11];
      r37 = Reflect.apply(r26, r4, [r37]);
      r37 = r37.styles;
      r37 = r37.tabsEmpty;
      r33.style = r37;
      r39 = r21.jsx;
      r37 = r25[12];
      r37 = Reflect.apply(r26, r4, [r37]);
      r38 = r37.IconGlobeOutline18;
      r37 = {size: 36, color: null};
      r40 = r27.textMuted;
      r37.color = r40;
      r38 = Reflect.apply(r39, r4, [r38, r37]);
      r37 = [];
      r37[0] = r38;
      r40 = r21.jsx;
      r39 = r20.default;
      r38 = {style: null, children: null};
      r42 = r25[11];
      r42 = Reflect.apply(r26, r4, [r42]);
      r42 = r42.styles;
      r45 = r42.tabsEmptyText;
      r42 = [];
      r42[0] = r45;
      r45 = {color: null};
      r47 = r27.textMuted;
      r45.color = r47;
      r42[1] = r45;
      r38.style = r42;
      r42 = r44.trim;
      r42 = Reflect.apply(r42, r44, []);
      if (!(r42 === r43)) {
        r42 = "browser.tabs.searchEmpty";
        r42 = Reflect.apply(r24, r4, [r42]);
      } else {
        r43 = "browser.tabs.empty";
        r42 = Reflect.apply(r24, r4, [r43]);
      }
      r38.children = r42;
      r38 = Reflect.apply(r40, r4, [r39, r38]);
      r37[1] = r38;
      r33.children = r37;
      r33 = Reflect.apply(r36, r4, [r35, r33]);
      r15.ListEmptyComponent = r33;
      r33 = r41.length;
      r6 = r33 > r2;
      r33 = void 0;
      if (r6) {
        r33 = void 0;
        if (!(r5)) {
          r37 = r21.jsxs;
          r36 = r18.View;
          r35 = {style: null, children: null};
          r38 = r25[11];
          r38 = Reflect.apply(r26, r4, [r38]);
          r38 = r38.styles;
          r39 = r38.closedGroup;
          r38 = [];
          r38[0] = r39;
          r39 = r28[33];
          r39 = r39.closedFooter;
          r38[1] = r39;
          r35.style = r38;
          r40 = r21.jsxs;
          r39 = r18.View;
          r38 = {style: null, children: null};
          r42 = r25[11];
          r42 = Reflect.apply(r26, r4, [r42]);
          r42 = r42.styles;
          r42 = r42.closedHead;
          r38.style = r42;
          r44 = r21.jsx;
          r43 = r20.default;
          r42 = {style: null, children: null};
          r45 = r25[11];
          r45 = Reflect.apply(r26, r4, [r45]);
          r45 = r45.styles;
          r47 = r45.closedHeadTitle;
          r45 = [];
          r45[0] = r47;
          r47 = {color: null};
          r48 = r27.textMuted;
          r47.color = r48;
          r45[1] = r47;
          r42.style = r45;
          r45 = "browser.tabs.recentlyClosed";
          r45 = Reflect.apply(r24, r4, [r45]);
          r42.children = r45;
          r43 = Reflect.apply(r44, r4, [r43, r42]);
          r42 = [];
          r42[0] = r43;
          r45 = r21.jsx;
          r44 = r17.default;
          r43 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
          r47 = r25[11];
          r47 = Reflect.apply(r26, r4, [r47]);
          r47 = r47.styles;
          r47 = r47.closedClear;
          r43.style = r47;
          r49 = "browser.tabs.clearClosed";
          r47 = Reflect.apply(r24, r4, [r49]);
          r43.accessibilityLabel = r47;
          r43.onPress = r46;
          r48 = r21.jsx;
          r47 = r20.default;
          r46 = {style: null, children: null};
          r50 = r25[11];
          r50 = Reflect.apply(r26, r4, [r50]);
          r50 = r50.styles;
          r51 = r50.closedClearText;
          r50 = [];
          r50[0] = r51;
          r51 = {color: null};
          r52 = r27.textMuted;
          r51.color = r52;
          r50[1] = r51;
          r46.style = r50;
          r49 = Reflect.apply(r24, r4, [r49]);
          r46.children = r49;
          r46 = Reflect.apply(r48, r4, [r47, r46]);
          r43.children = r46;
          r43 = Reflect.apply(r45, r4, [r44, r43]);
          r42[1] = r43;
          r38.children = r42;
          r39 = Reflect.apply(r40, r4, [r39, r38]);
          r38 = [];
          r38[0] = r39;
          r40 = r41.map;
          r39 = make26777(r22);
          r39 = Reflect.apply(r40, r41, [r39]);
          r38[1] = r39;
          r35.children = r38;
          r33 = Reflect.apply(r37, r4, [r36, r35]);
        }
      }
      r15.ListFooterComponent = r33;
      r15 = Reflect.apply(r32, r4, [r23, r15]);
      r12.children = r15;
      r13 = Reflect.apply(r14, r4, [r13, r12]);
      r12 = [];
      r12[0] = r13;
      r13 = null;
      if (!(r5)) {
        r23 = r21.jsx;
        r15 = r17.default;
        r14 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, onLongPress: null, children: null};
        r32 = r25[11];
        r32 = Reflect.apply(r26, r4, [r32]);
        r32 = r32.styles;
        r33 = r32.tabsFab;
        r32 = [];
        r32[0] = r33;
        r33 = {bottom: null, backgroundColor: null, shadowColor: null};
        r34 = r34.bottom;
        r1 = 16;
        r34 = r1 + r34;
        r33.bottom = r34;
        r34 = r27.primary;
        r33.backgroundColor = r34;
        r34 = r25[15];
        r34 = Reflect.apply(r26, r4, [r34]);
        r34 = r34.ink;
        r34 = r34.shadow;
        r33.shadowColor = r34;
        r32[1] = r33;
        r14.style = r32;
        r32 = "browser.toolbar.newTab";
        r32 = Reflect.apply(r24, r4, [r32]);
        r14.accessibilityLabel = r32;
        r14.onPress = r30;
        r14.onLongPress = r29;
        r32 = r21.jsx;
        r29 = r25[12];
        r29 = Reflect.apply(r26, r4, [r29]);
        r30 = r29.IconPlusOutline16;
        r29 = {size: 22, color: null};
        r33 = r27.white;
        r29.color = r33;
        r29 = Reflect.apply(r32, r4, [r30, r29]);
        r14.children = r29;
        r13 = Reflect.apply(r23, r4, [r15, r14]);
      }
      r12[1] = r13;
      r13 = null;
      if (r16) {
        r23 = r21.jsx;
        r15 = r17.default;
        r14 = {style: null, haptic: false, accessibilityRole: "button", accessibilityLabel: null, onPress: null};
        r29 = r18.StyleSheet;
        r29 = r29.absoluteFill;
        r14.style = r29;
        r29 = "browser.action.cancel";
        r29 = Reflect.apply(r24, r4, [r29]);
        r14.accessibilityLabel = r29;
        r29 = make26778(r22);
        r14.onPress = r29;
        r13 = Reflect.apply(r23, r4, [r15, r14]);
      }
      r12[2] = r13;
      r15 = r21.jsxs;
      r13 = r25[22];
      r13 = Reflect.apply(r26, r4, [r13]);
      r14 = r13.MenuPresence;
      r13 = {visible: null, style: null, children: null};
      r13.visible = r16;
      r16 = r25[11];
      r16 = Reflect.apply(r26, r4, [r16]);
      r16 = r16.styles;
      r23 = r16.tabsMoreMenu;
      r16 = [];
      r16[0] = r23;
      r23 = {top: null, right: null, backgroundColor: null, shadowColor: null};
      r5 = r28[11];
      r23.top = r5;
      r5 = r28[12];
      r23.right = r5;
      r28 = r27.cardBg;
      r23.backgroundColor = r28;
      r28 = r25[15];
      r28 = Reflect.apply(r26, r4, [r28]);
      r28 = r28.ink;
      r28 = r28.shadow;
      r23.shadowColor = r28;
      r16[1] = r23;
      r13.style = r16;
      r16 = r19.length;
      r5 = r16 > r2;
      r23 = null;
      if (r5) {
        r29 = r21.jsx;
        r28 = r17.default;
        r16 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r30 = r25[11];
        r30 = Reflect.apply(r26, r4, [r30]);
        r30 = r30.styles;
        r30 = r30.tabsMoreMenuItem;
        r16.style = r30;
        r34 = "browser.tabs.multiselect";
        r30 = Reflect.apply(r24, r4, [r34]);
        r16.accessibilityLabel = r30;
        r30 = make26779(r22);
        r16.onPress = r30;
        r33 = r21.jsx;
        r32 = r20.default;
        r30 = {style: null, children: null};
        r35 = r25[11];
        r35 = Reflect.apply(r26, r4, [r35]);
        r35 = r35.styles;
        r36 = r35.tabsMultiAction;
        r35 = [];
        r35[0] = r36;
        r36 = {color: null};
        r37 = r27.text;
        r36.color = r37;
        r35[1] = r36;
        r30.style = r35;
        r34 = Reflect.apply(r24, r4, [r34]);
        r30.children = r34;
        r30 = Reflect.apply(r33, r4, [r32, r30]);
        r16.children = r30;
        r23 = Reflect.apply(r29, r4, [r28, r16]);
      }
      r16 = [];
      r16[0] = r23;
      r23 = r19.length;
      r5 = r23 > r2;
      r23 = null;
      if (r5) {
        r30 = r21.jsx;
        r29 = r17.default;
        r28 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r32 = r25[11];
        r32 = Reflect.apply(r26, r4, [r32]);
        r32 = r32.styles;
        r32 = r32.tabsMoreMenuItem;
        r28.style = r32;
        r34 = "browser.tabs.closeAll";
        r32 = Reflect.apply(r24, r4, [r34]);
        r28.accessibilityLabel = r32;
        r28.onPress = r31;
        r33 = r21.jsx;
        r32 = r20.default;
        r31 = {style: null, children: null};
        r35 = r25[11];
        r35 = Reflect.apply(r26, r4, [r35]);
        r35 = r35.styles;
        r36 = r35.tabsMultiAction;
        r35 = [];
        r35[0] = r36;
        r36 = {color: null};
        r37 = r27.text;
        r36.color = r37;
        r35[1] = r36;
        r31.style = r35;
        r34 = Reflect.apply(r24, r4, [r34]);
        r31.children = r34;
        r31 = Reflect.apply(r33, r4, [r32, r31]);
        r28.children = r31;
        r23 = Reflect.apply(r30, r4, [r29, r28]);
      }
      r16[1] = r23;
      r19 = r19.length;
      r5 = r19 > r2;
      r19 = null;
      if (r5) {
        r30 = make26764(r22);
        r29 = r21.jsx;
        r28 = r17.default;
        r23 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
        r31 = r25[11];
        r31 = Reflect.apply(r26, r4, [r31]);
        r31 = r31.styles;
        r31 = r31.tabsMoreMenuItem;
        r23.style = r31;
        r33 = "browser.tabs.group.create";
        r31 = Reflect.apply(r24, r4, [r33]);
        r23.accessibilityLabel = r31;
        r23.onPress = r30;
        r32 = r21.jsx;
        r31 = r20.default;
        r30 = {style: null, children: null};
        r34 = r25[11];
        r34 = Reflect.apply(r26, r4, [r34]);
        r34 = r34.styles;
        r35 = r34.tabsMultiAction;
        r34 = [];
        r34[0] = r35;
        r35 = {color: null};
        r36 = r27.text;
        r35.color = r36;
        r34[1] = r35;
        r30.style = r34;
        r33 = Reflect.apply(r24, r4, [r33]);
        r30.children = r33;
        r30 = Reflect.apply(r32, r4, [r31, r30]);
        r23.children = r30;
        r19 = Reflect.apply(r29, r4, [r28, r23]);
      }
      r16[2] = r19;
      r23 = r21.jsx;
      r19 = r18.View;
      r18 = {style: null};
      r28 = r25[11];
      r28 = Reflect.apply(r26, r4, [r28]);
      r28 = r28.styles;
      r29 = r28.tabsMoreMenuSep;
      r28 = [];
      r28[0] = r29;
      r29 = {backgroundColor: null};
      r30 = r27.menuHairline;
      r29.backgroundColor = r30;
      r28[1] = r29;
      r18.style = r28;
      r18 = Reflect.apply(r23, r4, [r19, r18]);
      r16[3] = r18;
      r19 = r21.jsx;
      r18 = r17.default;
      r17 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r23 = r25[11];
      r23 = Reflect.apply(r26, r4, [r23]);
      r23 = r23.styles;
      r23 = r23.tabsMoreMenuItem;
      r17.style = r23;
      r23 = "browser.menu.closeBrowser";
      r28 = Reflect.apply(r24, r4, [r23]);
      r17.accessibilityLabel = r28;
      r22 = make26780(r22);
      r17.onPress = r22;
      r22 = r21.jsx;
      r21 = r20.default;
      r20 = {style: null, children: null};
      r25 = r25[11];
      r25 = Reflect.apply(r26, r4, [r25]);
      r25 = r25.styles;
      r26 = r25.tabsMultiAction;
      r25 = [];
      r25[0] = r26;
      r26 = {color: null};
      r27 = r27.text;
      r26.color = r27;
      r25[1] = r26;
      r20.style = r25;
      r23 = Reflect.apply(r24, r4, [r23]);
      r20.children = r23;
      r20 = Reflect.apply(r22, r4, [r21, r20]);
      r17.children = r20;
      r17 = Reflect.apply(r19, r4, [r18, r17]);
      r16[4] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r4, [r14, r13]);
      r12[3] = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r4, [r10, r9]);
      return r9;
    }, env);
  }

  // F26740 · onError
  function make26740(env) {
    return H.capture(function onError() {
      const value = env[0];
      const value2 = env[1];
      return value(value2);
    }, env);
  }

  // F26741
  function make26741(env) {
    return H.capture(function fn26741(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[11];
      const value7 = value4(value6);
      const get_styles = value7.styles;
      const get_tabsSegmentGridCell = get_styles.tabsSegmentGridCell;
      const value8 = [];
      value8[0] = get_tabsSegmentGridCell;
      const value9 = {backgroundColor: null};
      const value10 = env[0];
      value9.backgroundColor = value10;
      value8[1] = value9;
      value3.style = value8;
      return get_jsx(get_View, value3, arg1);
    }, env);
  }

  // F26742
  function make26742(env) {
    return H.capture(function fn26742() {
      const value = env[3];
      const value2 = env[0];
      const get_id = value2.id;
      value(get_id);
      return void 0;
    }, env);
  }

  // F26743
  function make26743(env) {
    return H.capture(function fn26743() {
      const value = env[9];
      value.current = false;
      const value2 = env[8];
      const get_p = env.p;
      const value3 = get_p[4];
      const get_withSpring = value3.withSpring;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[14];
      const value7 = value4(value6);
      const get_SPRING = value7.SPRING;
      const get_control = get_SPRING.control;
      const value8 = get_withSpring(1, get_control);
      value2.value = value8;
      return void 0;
    }, env);
  }

  // F26744
  function make26744(env) {
    return H.capture(function fn26744() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r4 = env;
      r5 = r4[9];
      r6 = r5.current;
      if (!(r6)) {
        r2 = true;
        r5.current = r2;
        r2 = r4[7];
        if (!(r2)) {
          r6 = r4[8];
          r9 = env.p;
          r5 = r9[4];
          r8 = r5.withSpring;
          r10 = r9[0];
          r7 = r9[1];
          r7 = r7[14];
          r2 = void 0;
          r7 = Reflect.apply(r10, r2, [r7]);
          r7 = r7.SPRING;
          r7 = r7.control;
          r10 = r9[25];
          r9 = [];
          r9[0] = r10;
          r5 = r5.runOnJS;
          r9[1] = r5;
          r5 = r4[10];
          r9[2] = r5;
          r5 = r4[11];
          r9[3] = r5;
          r5 = H.scope(null);
          r5[0] = r2;
          r5[1] = r2;
          r5[2] = r2;
          r14 = r9;
          r10 = H.begin(r14);
          r9 = r14;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r9 = r10;
          r1 = r9 === r2;
          r9 = void 0;
          if (!(r1)) {
            r9 = r11;
          }
          r13 = void 0;
          if (!(r1)) {
            r11 = r14;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r13 = void 0;
            r1 = r3;
            if (!(r3)) {
              r13 = r11;
              r1 = r3;
            }
          }
          r5[0] = r13;
          r12 = void 0;
          if (!(r1)) {
            r11 = r14;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r15 = r10;
            r3 = r15 === r2;
            r12 = void 0;
            r1 = r3;
            if (!(r3)) {
              r12 = r11;
              r1 = r3;
            }
          }
          r5[1] = r12;
          r11 = void 0;
          if (!(r1)) {
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r15 = r10;
            r3 = r15 === r2;
            r11 = void 0;
            r1 = r3;
            if (!(r3)) {
              r11 = r14;
              r1 = r3;
            }
          }
          r5[2] = r11;
          if (!(r1)) {
            H.close(r10, false);
          }
          r5 = make37354(r5);
          r10 = [];
          r10[0] = r13;
          r10[1] = r12;
          r10[2] = r11;
          r5.__closure = r10;
          r0 = 1807433145943.0;
          r5.__workletHash = r0;
          r5.__initData = r9;
          r0 = 0;
          r5 = Reflect.apply(r8, r2, [r0, r7, r5]);
          r6.value = r5;
          return r2;
        }
        r4 = r4[10];
        r2 = void 0;
        r4 = Reflect.apply(r4, r2, []);
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F26745 · onPress
  function make26745(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[1];
      if (!(r1)) {
        r3 = r2[2];
        r1 = r2[0];
        r1 = r1.id;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
      } else {
        r3 = r2[5];
        r2 = r2[0];
        r2 = r2.id;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F26746 · onLongPress
  function make26746(env) {
    return H.capture(function onLongPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      if (!(r2)) {
        r2 = r1[4];
        r1 = r1[0];
        r1 = r1.id;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26747 · onPress
  function make26747(env) {
    return H.capture(function onPress() {
      const value = env[6];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  // F26748
  function make26748(env) {
    return H.capture(function fn26748() {
      const global_Set = H.globalValue("Set");
      const value = env[26];
      const value2 = Reflect.construct(global_Set, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F26749
  function make26749(env) {
    return H.capture(function fn26749() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = {key: "tabs", label: null};
      r1 = env;
      r5 = r1[14];
      r1 = "browser.tabs.segment.tabs";
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r2.label = r1;
      r1 = [];
      r1[0] = r2;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[20];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.canBrowsePrivately;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r3 = r1.push;
        r2 = {key: "incognito", label: null};
        r4 = "browser.tabs.segment.incognito";
        r4 = Reflect.apply(r5, r0, [r4]);
        r2.label = r4;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      r3 = r1.push;
      r2 = {key: "grid", label: null};
      r4 = "browser.tabs.segment.grid";
      r4 = Reflect.apply(r5, r0, [r4]);
      r2.label = r4;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F26750
  function make26750(env) {
    return H.capture(function fn26750(arg1) {
      const get_key = arg1.key;
      const value = env[18];
      return get_key === value;
    }, env);
  }

  // F26751
  function make26751(env) {
    return H.capture(function fn26751() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[30];
      r2 = "incognito";
      if (!(r3 === r2)) {
        r3 = r1[0];
      } else {
        r5 = r1[0];
        r4 = r5.filter;
        r0 = void 0;
        r2 = make33872(r0);
        r3 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[20];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.searchTabs;
      r1 = r1[16];
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F26752
  function make26752(env) {
    return H.capture(function fn26752() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = H.scope(null);
            r3 = [];
            r2[0] = r3;
            r4 = globalThis;
            r4 = H.globalValue("Map");
            r5 = void 0;
            r8 = r5;
            r4 = Reflect.construct(r4, []);
            r4 = H.isObject(r4) ? r4 : r5;
            r2[1] = r4;
            r6 = r1[33];
            r5 = r6.forEach;
            r4 = make33873(r2);
            r4 = Reflect.apply(r5, r6, [r4]);
            r4 = r1[25];
            r1 = r4.length;
            r0 = 0;
            if (r1 === r0) { block = 93; continue; }
            r1 = r3.length;
            if (r1 > r0) { block = 93; continue; }
            r1 = [];
            block = 118; continue;
          case 93:
            r5 = {key: "loose", group: null, tabs: null};
            r5.tabs = r3;
            r3 = [];
            r3[0] = r5;
            r1 = r3;
          case 118:
            r2[2] = r1;
            r3 = r4.forEach;
            r2 = make33874(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F26753
  function make26753(env) {
    return H.capture(function fn26753() {
      const value = env[34];
      const get_flatMap = value.flatMap;
      const value2 = make33875(void 0);
      return Reflect.apply(get_flatMap, value, [value2]);
    }, env);
  }

  // F26754
  function make26754(env) {
    return H.capture(function fn26754() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[35];
      r1 = r1.length;
      r0 = 0;
      if (!(r1 === r0)) {
        r2 = H.scope(env);
        r1 = [];
        r2[0] = r1;
        r4 = r3[34];
        r3 = r4.forEach;
        r2 = make33876(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      r1 = [];
      return r1;
    }, env);
  }

  // F26755
  function make26755(env) {
    return H.capture(function fn26755(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[28];
      if (!(r1)) {
        r2 = r3[11];
        if (!(r2)) {
          r4 = r3[35];
          r2 = r4.length;
          r0 = 2;
          if (!(r2 < r0)) {
            r2 = r3[1];
            r1 = null;
            if (!(r2 === r1)) {
              r5 = r4.findIndex;
              r2 = make33877(r3);
              r5 = Reflect.apply(r5, r4, [r2]);
              r0 = 0;
              if (!(r5 < r0)) {
                r2 = arg1;
                r2 = r5 + r2;
                if (!(r2 < r0)) {
                  r5 = r4.length;
                  if (!(r2 >= r5)) {
                    r3 = r3[2];
                    r2 = r4[r2];
                    r2 = r2.id;
                    r1 = void 0;
                    r2 = Reflect.apply(r3, r1, [r2]);
                    return r1;
                  }
                }
                r1 = void 0;
                return r1;
              }
              r1 = void 0;
              return r1;
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26756
  function make26756(env) {
    return H.capture(function fn26756() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r5 = env;
      r7 = env.p;
      r8 = r7[0];
      r4 = r7[1];
      r6 = r4[21];
      r2 = void 0;
      r6 = Reflect.apply(r8, r2, [r6]);
      r9 = r6.Gesture;
      r6 = r9.Pan;
      r9 = Reflect.apply(r6, r9, []);
      r6 = r9.enabled;
      r3 = r5[28];
      r1 = !r3;
      if (!(r3)) {
        r10 = r5[11];
        r1 = !r10;
      }
      if (r1) {
        r10 = r5[35];
        r10 = r10.length;
        r0 = 1;
        r1 = r10 > r0;
      }
      r9 = Reflect.apply(r6, r9, [r1]);
      r6 = r9.maxPointers;
      r0 = 1;
      r10 = Reflect.apply(r6, r9, [r0]);
      r9 = r10.activeOffsetX;
      r1 = r7[14];
      r6 = [-24];
      r6[1] = r1;
      r10 = Reflect.apply(r9, r10, [r6]);
      r9 = r10.failOffsetY;
      r1 = r7[15];
      r6 = [-24];
      r6[1] = r1;
      r10 = Reflect.apply(r9, r10, [r6]);
      r9 = r10.onTouchesDown;
      r6 = r7[28];
      r11 = [];
      r11[0] = r6;
      r1 = r7[13];
      r11[1] = r1;
      r6 = H.scope(null);
      r6[0] = r2;
      r14 = r11;
      r12 = H.begin(r14);
      r11 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r14;
          r1 = r3;
        }
      }
      r6[0] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r6 = make37355(r6);
      r12 = [];
      r12[0] = r13;
      r6.__closure = r12;
      r0 = 7732324842100.0;
      r6.__workletHash = r0;
      r6.__initData = r11;
      r11 = Reflect.apply(r9, r10, [r6]);
      r9 = r11.onUpdate;
      r6 = r7[29];
      r12 = [];
      r12[0] = r6;
      r1 = r7[18];
      r12[1] = r1;
      r10 = r5[38];
      r12[2] = r10;
      r1 = r7[19];
      r12[3] = r1;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r17 = r12;
      r13 = H.begin(r17);
      r12 = r17;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r14;
      }
      r16 = void 0;
      if (!(r1)) {
        r14 = r17;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r6[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r17;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r18 = r13;
        r3 = r18 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r6[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
        r18 = r13;
        r3 = r18 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r17;
          r1 = r3;
        }
      }
      r6[2] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r6 = make37356(r6);
      r13 = [];
      r13[0] = r16;
      r13[1] = r15;
      r13[2] = r14;
      r6.__closure = r13;
      r0 = 9752956388323.0;
      r6.__workletHash = r0;
      r6.__initData = r12;
      r11 = Reflect.apply(r9, r11, [r6]);
      r6 = r11.onEnd;
      r9 = r7[30];
      r12 = [];
      r12[0] = r9;
      r1 = r7[16];
      r12[1] = r1;
      r1 = r7[17];
      r12[2] = r1;
      r9 = r7[4];
      r13 = r9.runOnJS;
      r12[3] = r13;
      r5 = r5[37];
      r12[4] = r5;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r18 = r12;
      r13 = H.begin(r18);
      r12 = r18;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r14;
      }
      r17 = void 0;
      if (!(r1)) {
        r14 = r18;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r14;
          r1 = r3;
        }
      }
      r5[0] = r17;
      r16 = void 0;
      if (!(r1)) {
        r14 = r18;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r5[1] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r18;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r19 = r13;
        r3 = r19 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r5[2] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r18 = step.value; } else { r13 = r18 = void 0; };
        r19 = r13;
        r3 = r19 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r18;
          r1 = r3;
        }
      }
      r5[3] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r5 = make37357(r5);
      r13 = [];
      r13[0] = r17;
      r13[1] = r16;
      r13[2] = r15;
      r13[3] = r14;
      r5.__closure = r13;
      r0 = 3547301789861.0;
      r5.__workletHash = r0;
      r5.__initData = r12;
      r6 = Reflect.apply(r6, r11, [r5]);
      r5 = r6.onFinalize;
      r11 = r7[31];
      r7 = [];
      r7[0] = r11;
      r7[1] = r10;
      r9 = r9.withSpring;
      r7[2] = r9;
      r4 = r4[14];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.SPRING;
      r7[3] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r12 = r7;
      r8 = H.begin(r12);
      r7 = r12;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r11 = void 0;
      if (!(r1)) {
        r9 = r12;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r4[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r12;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r13 = r8;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r13 = r8;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r12;
          r1 = r3;
        }
      }
      r4[2] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make37358(r4);
      r8 = [];
      r8[0] = r11;
      r8[1] = r10;
      r8[2] = r9;
      r4.__closure = r8;
      r0 = 8846074908423.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F26757 · toggleMore
  function make26757(env) {
    return H.capture(function toggleMore() {
      const value = env[12];
      const value2 = env[11];
      const value3 = !value2;
      value(value3);
      return void 0;
    }, env);
  }

  // F26758
  function make26758(env) {
    return H.capture(function fn26758() {
      const value = env[12];
      value(false);
      const value2 = env[15];
      const value3 = {title: null, message: null, confirmText: null, cancelText: null, destructive: true};
      const value4 = env[14];
      const value5 = value4("browser.tabs.closeAllConfirm.title");
      value3.title = value5;
      const value6 = value4("browser.tabs.closeAllConfirm.body");
      value3.message = value6;
      const value7 = value4("browser.tabs.closeAllConfirm.confirm");
      value3.confirmText = value7;
      const value8 = value4("browser.action.cancel");
      value3.cancelText = value8;
      const value9 = value2(value3);
      const get_then = value9.then;
      const value10 = make33879(env);
      Reflect.apply(get_then, value9, [value10]);
      return void 0;
    }, env);
  }

  // F26759 · closeIds
  function make26759(env) {
    return H.capture(function closeIds(arg1) {
    }, env);
  }

  // F26760 · enterMultiSelect
  function make26760(env) {
    return H.capture(function enterMultiSelect(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_setBrowserSelection = value4.setBrowserSelection;
      const value5 = [];
      value5[0] = arg1;
      get_setBrowserSelection(value5);
      const value6 = env[12];
      value6(false);
      return void 0;
    }, env);
  }

  // F26761 · exitMultiSelect
  function make26761(env) {
    return H.capture(function exitMultiSelect() {
      const value = env[24];
      value(false);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[20];
      const value5 = value2(value4);
      const get_clearBrowserSelection = value5.clearBrowserSelection;
      get_clearBrowserSelection();
      return void 0;
    }, env);
  }

  // F26762 · toggleSelected
  function make26762(env) {
    return H.capture(function toggleSelected(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_toggleBrowserTabSelected = value4.toggleBrowserTabSelected;
      get_toggleBrowserTabSelected(arg1);
      return void 0;
    }, env);
  }

  // F26763
  function make26763(env) {
    return H.capture(function fn26763() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[17];
      r3 = "";
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[29];
      r3 = r2.current;
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.focus;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r0;
    }, env);
  }

  // F26764 · createGroup
  function make26764(env) {
    return H.capture(function createGroup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r6 = r3[26];
      r5 = r6.filter;
      r4 = make33880(r3);
      r6 = Reflect.apply(r5, r6, [r4]);
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r7 = r4[20];
      r1 = void 0;
      r7 = Reflect.apply(r5, r1, [r7]);
      r8 = r7.createBrowserTabGroup;
      r10 = r3[14];
      r9 = {count: null};
      r7 = r3[25];
      r7 = r7.length;
      r0 = 1;
      r7 = r7 + r0;
      r9.count = r7;
      r7 = "browser.tabs.group.newName";
      r7 = Reflect.apply(r10, r1, [r7, r9]);
      r7 = Reflect.apply(r8, r1, [r7, r6]);
      r6 = r6.length;
      r0 = 0;
      if (!(!(r6 > r0))) {
        r6 = r3[42];
        if (!(typeof r6 === "function")) {
          r12 = "Trying to call a non-function";
          r6 = H.invalid(r12);
        }
        r6 = r3[24];
        r2 = false;
        r6 = Reflect.apply(r6, r1, [r2]);
        r4 = r4[20];
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.clearBrowserSelection;
        r4 = Reflect.apply(r4, r1, []);
      }
      r3 = r3[12];
      r2 = false;
      r3 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F26765 · commitRename
  function make26765(env) {
    return H.capture(function commitRename() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[20];
      r1 = null;
      if (!(r5 === r1)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[20];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.renameBrowserTabGroup;
        r3 = r2[22];
        r3 = Reflect.apply(r4, r0, [r5, r3]);
      }
      r2 = r2[21];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26766 · moveSelected
  function make26766(env) {
    return H.capture(function moveSelected(arg1) {
    }, env);
  }

  // F26767 · renderRow
  function make26767(env) {
    return H.capture(function renderRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r23 = H.scope(env);
            r1 = arg1;
            r13 = r1.item;
            r23[0] = r13;
            r2 = r13.kind;
            r1 = "head";
            if (r2 === r1) { block = 128; continue; }
            r4 = env.p;
            r1 = r4[8];
            r3 = r1.jsx;
            r1 = r4[4];
            r1 = r1.default;
            r2 = r1.View;
            r1 = {style: null, children: null};
            r4 = r4[33];
            r5 = r4.tabRow;
            r4 = [];
            r4[0] = r5;
            r5 = r11[39];
            r4[1] = r5;
            r1.style = r4;
            r6 = r13.tabs;
            r5 = r6.map;
            r4 = make33884(r11);
            r4 = Reflect.apply(r5, r6, [r4]);
            r1.children = r4;
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2, r1]);
            return r1;
          case 128:
            r8 = env.p;
            r1 = r8[8];
            r3 = r1.jsx;
            r1 = r8[4];
            r1 = r1.default;
            r2 = r1.View;
            r1 = {style: null, children: null};
            r4 = r8[33];
            r5 = r4.tabRow;
            r4 = [];
            r4[0] = r5;
            r5 = r11[39];
            r4[1] = r5;
            r1.style = r4;
            r4 = r8[8];
            r6 = r4.jsx;
            r4 = r8[3];
            r5 = r4.View;
            r4 = {style: null, children: null};
            r14 = r8[0];
            r12 = r8[1];
            r7 = r12[11];
            r0 = void 0;
            r7 = Reflect.apply(r14, r0, [r7]);
            r7 = r7.styles;
            r7 = r7.tabGroupHead;
            r4.style = r7;
            r7 = r13.group;
            r16 = null;
            if (r7 === r16) { block = 282; continue; }
            r9 = r11[20];
            r7 = r13.group;
            r7 = r7.id;
            if (r9 === r7) { block = 929; continue; }
          case 282:
            r7 = r8[8];
            r10 = r7.jsxs;
            r7 = r8[8];
            r9 = r7.Fragment;
            r7 = r8[8];
            r17 = r7.jsx;
            r24 = r8[5];
            r15 = r24.default;
            r7 = {numberOfLines: 1, accessibilityRole: "header", style: null, children: null};
            r18 = r12[11];
            r18 = Reflect.apply(r14, r0, [r18]);
            r18 = r18.styles;
            r19 = r18.tabGroupHeadTitle;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r26 = r11[13];
            r20 = r26.textSecondary;
            r19.color = r20;
            r18[1] = r19;
            r7.style = r18;
            r18 = r13.group;
            if (r18 === r16) { block = 406; continue; }
            r18 = r13.group;
            r18 = r18.name;
            block = 419; continue;
          case 406:
            r20 = r11[14];
            r19 = "browser.tabs.group.ungrouped";
            r18 = Reflect.apply(r20, r0, [r19]);
          case 419:
            r7.children = r18;
            r7 = Reflect.apply(r17, r0, [r15, r7]);
            r15 = [];
            r15[0] = r7;
            r7 = r8[8];
            r18 = r7.jsx;
            r17 = r24.default;
            r7 = {style: null, children: null};
            r19 = r12[11];
            r19 = Reflect.apply(r14, r0, [r19]);
            r19 = r19.styles;
            r20 = r19.tabGroupHeadCount;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r26.textMuted;
            r20.color = r21;
            r19[1] = r20;
            r7.style = r19;
            r19 = globalThis;
            r20 = H.globalValue("String");
            r19 = r13.count;
            r19 = Reflect.apply(r20, r0, [r19]);
            r7.children = r19;
            r7 = Reflect.apply(r18, r0, [r17, r7]);
            r15[1] = r7;
            r7 = r13.group;
            r16 = null;
            if (r7 === r16) { block = 904; continue; }
            r7 = r8[8];
            r18 = r7.jsxs;
            r7 = r8[8];
            r17 = r7.Fragment;
            r7 = {children: null};
            r19 = r8[8];
            r22 = r19.jsx;
            r20 = r8[7];
            r21 = r20.default;
            r19 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r25 = r12[11];
            r25 = Reflect.apply(r14, r0, [r25]);
            r25 = r25.styles;
            r25 = r25.tabGroupHeadAction;
            r19.style = r25;
            r25 = r11[14];
            r29 = "browser.action.rename";
            r27 = Reflect.apply(r25, r0, [r29]);
            r19.accessibilityLabel = r27;
            r27 = make33882(r23);
            r19.onPress = r27;
            r27 = r8[8];
            r28 = r27.jsx;
            r27 = r24.default;
            r24 = {style: null, children: null};
            r30 = r12[11];
            r30 = Reflect.apply(r14, r0, [r30]);
            r30 = r30.styles;
            r31 = r30.tabsMultiAction;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r26.primary;
            r31.color = r32;
            r30[1] = r31;
            r24.style = r30;
            r29 = Reflect.apply(r25, r0, [r29]);
            r24.children = r29;
            r24 = Reflect.apply(r28, r0, [r27, r24]);
            r19.children = r24;
            r21 = Reflect.apply(r22, r0, [r21, r19]);
            r19 = [];
            r19[0] = r21;
            r21 = r8[8];
            r22 = r21.jsx;
            r21 = r20.default;
            r20 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r24 = r12[11];
            r24 = Reflect.apply(r14, r0, [r24]);
            r24 = r24.styles;
            r24 = r24.tabGroupHeadAction;
            r20.style = r24;
            r24 = "browser.tabs.group.delete";
            r24 = Reflect.apply(r25, r0, [r24]);
            r20.accessibilityLabel = r24;
            r23 = make33883(r23);
            r20.onPress = r23;
            r23 = r8[8];
            r25 = r23.jsx;
            r23 = r12[12];
            r23 = Reflect.apply(r14, r0, [r23]);
            r24 = r23.IconCloseOutline16;
            r23 = {size: 15, color: null};
            r26 = r26.textMuted;
            r23.color = r26;
            r23 = Reflect.apply(r25, r0, [r24, r23]);
            r20.children = r23;
            r20 = Reflect.apply(r22, r0, [r21, r20]);
            r19[1] = r20;
            r7.children = r19;
            r16 = Reflect.apply(r18, r0, [r17, r7]);
          case 904:
            r7 = {children: null};
            r15[2] = r16;
            r7.children = r15;
            r7 = Reflect.apply(r10, r0, [r9, r7]);
            block = 1097; continue;
          case 929:
            r9 = r8[8];
            r10 = r9.jsx;
            r8 = r8[6];
            r9 = r8.default;
            r8 = {autoFocus: true, style: null, value: null, onChangeText: null, onSubmitEditing: null, onBlur: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, autoCapitalize: "none", autoCorrect: false, spellCheck: false};
            r12 = r12[11];
            r12 = Reflect.apply(r14, r0, [r12]);
            r12 = r12.styles;
            r12 = r12.tabGroupRenameInput;
            r14 = [];
            r14[0] = r12;
            r15 = {backgroundColor: null, color: null};
            r12 = r11[13];
            r16 = r12.inputBg;
            r15.backgroundColor = r16;
            r16 = r12.text;
            r15.color = r16;
            r14[1] = r15;
            r8.style = r14;
            r14 = r11[22];
            r8.value = r14;
            r14 = r11[23];
            r8.onChangeText = r14;
            r14 = r11[44];
            r8.onSubmitEditing = r14;
            r8.onBlur = r14;
            r13 = r13.group;
            r13 = r13.name;
            r8.placeholder = r13;
            r12 = r12.placeholder;
            r8.placeholderTextColor = r12;
            r12 = r11[14];
            r11 = "browser.action.rename";
            r11 = Reflect.apply(r12, r0, [r11]);
            r8.accessibilityLabel = r11;
            r7 = Reflect.apply(r10, r0, [r9, r8]);
          case 1097:
            r4.children = r7;
            r4 = Reflect.apply(r6, r0, [r5, r4]);
            r1.children = r4;
            r1 = Reflect.apply(r3, r0, [r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F26768 · keyExtractor
  function make26768(env) {
    return H.capture(function keyExtractor(arg1) {
      return arg1.key;
    }, env);
  }

  // F26769
  function make26769(env) {
    return H.capture(function fn26769(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r13 = env;
      r6 = H.scope(env);
      r2 = arg1;
      r6[0] = r2;
      r4 = r13[30];
      r3 = r2.key;
      r1 = r4 === r3;
      r4 = r13[13];
      if (!(r1)) {
        r16 = r4.textMuted;
        r18 = r4;
      } else {
        r16 = r4.primary;
        r18 = r4;
      }
      r10 = env.p;
      r11 = r10[8];
      r5 = r11.jsx;
      r3 = r10[7];
      r4 = r3.default;
      r15 = r10[0];
      r14 = r10[1];
      r3 = r14[11];
      r0 = void 0;
      r3 = Reflect.apply(r15, r0, [r3]);
      r3 = r3.styles;
      r3 = r3.tabsSegment;
      r7 = [];
      r7[0] = r3;
      r8 = null;
      if (r1) {
        r3 = {backgroundColor: null};
        r9 = r18.cardBg;
        r3.backgroundColor = r9;
        r8 = r3;
      }
      r3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
      r7[1] = r8;
      r3.style = r7;
      r7 = r2.label;
      r3.accessibilityLabel = r7;
      r7 = {selected: null};
      r7.selected = r1;
      r3.accessibilityState = r7;
      r6 = make33885(r6);
      r3.onPress = r6;
      r7 = r2.key;
      r6 = "tabs";
      if (!(r7 === r6)) {
        r7 = r2.key;
        r6 = "incognito";
        if (!(r7 === r6)) {
          r8 = r11.jsx;
          r7 = r10[24];
          r6 = {color: null};
          r6.color = r16;
          r6 = Reflect.apply(r8, r0, [r7, r6]);
        } else {
          r9 = r11.jsx;
          r7 = r14[12];
          r7 = Reflect.apply(r15, r0, [r7]);
          r8 = r7.IconEyeClosedOutline16;
          r7 = {size: 20, color: null};
          r7.color = r16;
          r6 = Reflect.apply(r9, r0, [r8, r7]);
        }
      } else {
        r9 = r11.jsx;
        r7 = r10[3];
        r8 = r7.View;
        r7 = {style: null, children: null};
        r12 = r14[11];
        r12 = Reflect.apply(r15, r0, [r12]);
        r12 = r12.styles;
        r17 = r12.tabCount;
        r12 = [];
        r12[0] = r17;
        r17 = {borderColor: null};
        r18 = r18.textMuted;
        r17.borderColor = r18;
        r12[1] = r17;
        r7.style = r12;
        r12 = r11.jsx;
        r10 = r10[5];
        r11 = r10.default;
        r10 = {style: null, children: null};
        r14 = r14[11];
        r14 = Reflect.apply(r15, r0, [r14]);
        r14 = r14.styles;
        r15 = r14.tabCountText;
        r14 = [];
        r14[0] = r15;
        r15 = {color: null};
        r15.color = r16;
        r14[1] = r15;
        r10.style = r14;
        r14 = globalThis;
        r14 = H.globalValue("String");
        r13 = r13[0];
        r13 = r13.length;
        r13 = Reflect.apply(r14, r0, [r13]);
        r10.children = r13;
        r10 = Reflect.apply(r12, r0, [r11, r10]);
        r7.children = r10;
        r6 = Reflect.apply(r9, r0, [r8, r7]);
      }
      r3.children = r6;
      r2 = r2.key;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F26770 · onPress
  function make26770(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_setBrowserSelection = value4.setBrowserSelection;
      const value5 = env[35];
      const get_map = value5.map;
      const value6 = make33886(void 0);
      const value7 = Reflect.apply(get_map, value5, [value6]);
      return get_setBrowserSelection(value7);
    }, env);
  }

  // F26771 · onPress
  function make26771(env) {
    return H.capture(function onPress() {
      const value = env[26];
      const get_forEach = value.forEach;
      const value2 = make33887(env);
      return Reflect.apply(get_forEach, value, [value2]);
    }, env);
  }

  // F26772 · onPress
  function make26772(env) {
    return H.capture(function onPress() {
      const value = env[24];
      const value2 = make33888(void 0);
      return value(value2);
    }, env);
  }

  // F26773 · onPress
  function make26773(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[40];
      r5 = r3[26];
      if (!(typeof r4 === "function")) {
        r8 = "Trying to call a non-function";
        r4 = H.invalid(r8);
      }
      r4 = r5.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r4 = r3[9];
        if (!(r4)) {
          r7 = r5.forEach;
          r6 = r3[3];
          r6 = Reflect.apply(r7, r5, [r6]);
        } else {
          r1 = void 0;
          r4 = Reflect.apply(r4, r1, [r5]);
        }
      }
      r4 = r3[42];
      if (!(typeof r4 === "function")) {
        r8 = "Trying to call a non-function";
        r4 = H.invalid(r8);
      }
      r3 = r3[24];
      r2 = false;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r2]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[20];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.clearBrowserSelection;
      r3 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F26774 · onPress
  function make26774(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[10];
            if (r5) { block = 109; continue; }
            r4 = r3[40];
            r8 = r3[0];
            r7 = r8.filter;
            r6 = make33889(r3);
            r8 = Reflect.apply(r7, r8, [r6]);
            r7 = r8.map;
            r1 = void 0;
            r6 = make33890(r1);
            r6 = Reflect.apply(r7, r8, [r6]);
            if (typeof r4 === "function") { block = 68; continue; }
            r9 = "Trying to call a non-function";
            r4 = H.invalid(r9);
          case 68:
            r4 = r6.length;
            r0 = 0;
            if (r4 === r0) { block = 120; continue; }
            r4 = r3[9];
            if (r4) { block = 102; continue; }
            r8 = r6.forEach;
            r7 = r3[3];
            r7 = Reflect.apply(r8, r6, [r7]);
            block = 120; continue;
          case 102:
            r4 = Reflect.apply(r4, r1, [r6]);
            block = 120; continue;
          case 109:
            r4 = r3[26];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
          case 120:
            r4 = r3[42];
            if (typeof r4 === "function") { block = 142; continue; }
            r9 = "Trying to call a non-function";
            r4 = H.invalid(r9);
          case 142:
            r3 = r3[24];
            r2 = false;
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r2]);
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[20];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.clearBrowserSelection;
            r3 = Reflect.apply(r3, r1, []);
            return r1;
        }
      }
    }, env);
  }

  // F26775 · onPress
  function make26775(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[45];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = H.scope(env);
      r0 = null;
      r3[0] = r0;
      r5 = r2[26];
      r4 = r5.forEach;
      r3 = make33881(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r3 = r2[42];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r2 = r2[24];
      r1 = false;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[20];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.clearBrowserSelection;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F26776
  function make26776(env) {
    return H.capture(function fn26776(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[7];
      const get_default = value2.default;
      const value3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[11];
      const value7 = value4(value6);
      const get_styles = value7.styles;
      const get_tabGroupPickerRow = get_styles.tabGroupPickerRow;
      value3.style = get_tabGroupPickerRow;
      const get_name = arg1.name;
      value3.accessibilityLabel = get_name;
      value3.onPress = make33891(scope);
      const get_jsx2 = value.jsx;
      const value8 = get_p[5];
      const get_default2 = value8.default;
      const value9 = {style: null, children: null};
      const value10 = value5[11];
      const value11 = value4(value10);
      const get_styles2 = value11.styles;
      const get_tabsMultiAction = get_styles2.tabsMultiAction;
      const value12 = [];
      value12[0] = get_tabsMultiAction;
      const value13 = {color: null};
      const value14 = env[13];
      const get_text = value14.text;
      value13.color = get_text;
      value12[1] = value13;
      value9.style = value12;
      const get_name2 = arg1.name;
      value9.children = get_name2;
      const value15 = get_jsx2(get_default2, value9);
      value3.children = value15;
      const get_id = arg1.id;
      return get_jsx(get_default, value3, get_id);
    }, env);
  }

  // F26777
  function make26777(env) {
    return H.capture(function fn26777(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r6 = H.scope(env);
      r2 = arg1;
      r6[0] = r2;
      r7 = env.p;
      r8 = r7[8];
      r5 = r8.jsxs;
      r3 = r7[7];
      r4 = r3.default;
      r3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r12 = r7[0];
      r11 = r7[1];
      r9 = r11[11];
      r1 = void 0;
      r9 = Reflect.apply(r12, r1, [r9]);
      r9 = r9.styles;
      r9 = r9.closedRow;
      r3.style = r9;
      r9 = r2.title;
      r9 = r9.length;
      r0 = 0;
      if (!(r9 > r0)) {
        r13 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/([^/?#]+)", "i");
        r10 = r13.exec;
        r9 = r2.url;
        r10 = Reflect.apply(r10, r13, [r9]);
        if (!(r10)) {
          r9 = r2.url;
        } else {
          r9 = r10[1];
        }
      } else {
        r9 = r2.title;
      }
      r10 = env;
      r3.accessibilityLabel = r9;
      r6 = make33892(r6);
      r3.onPress = r6;
      r14 = r8.jsx;
      r6 = r11[12];
      r6 = Reflect.apply(r12, r1, [r6]);
      r9 = r6.IconReloadOutline16;
      r6 = {size: 16, color: null};
      r13 = r10[13];
      r15 = r13.textMuted;
      r6.color = r15;
      r9 = Reflect.apply(r14, r1, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r15 = r8.jsx;
      r7 = r7[5];
      r14 = r7.default;
      r9 = {numberOfLines: 1, style: null, children: null};
      r16 = r11[11];
      r16 = Reflect.apply(r12, r1, [r16]);
      r16 = r16.styles;
      r17 = r16.closedTitle;
      r16 = [];
      r16[0] = r17;
      r17 = {color: null};
      r18 = r13.text;
      r17.color = r18;
      r16[1] = r17;
      r9.style = r16;
      r16 = r2.title;
      r16 = r16.length;
      if (!(r16 > r0)) {
        r18 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/([^/?#]+)", "i");
        r17 = r18.exec;
        r16 = r2.url;
        r17 = Reflect.apply(r17, r18, [r16]);
        if (!(r17)) {
          r16 = r2.url;
        } else {
          r16 = r17[1];
        }
      } else {
        r16 = r2.title;
      }
      r9.children = r16;
      r9 = Reflect.apply(r15, r1, [r14, r9]);
      r6[1] = r9;
      r9 = r8.jsx;
      r8 = r7.default;
      r7 = {style: null, children: null};
      r11 = r11[11];
      r11 = Reflect.apply(r12, r1, [r11]);
      r11 = r11.styles;
      r12 = r11.closedRestore;
      r11 = [];
      r11[0] = r12;
      r12 = {color: null};
      r13 = r13.primary;
      r12.color = r13;
      r11[1] = r12;
      r7.style = r11;
      r11 = r10[14];
      r10 = "browser.tabs.restore";
      r10 = Reflect.apply(r11, r1, [r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[2] = r7;
      r3.children = r6;
      r7 = r2.id;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r2 = "closed:";
      r2 = Reflect.apply(r6, r2, [r7]);
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F26778 · onPress
  function make26778(env) {
    return H.capture(function onPress() {
      const value = env[12];
      return value(false);
    }, env);
  }

  // F26779 · onPress
  function make26779(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[41];
      r5 = r2[1];
      r0 = null;
      if (!(!(r5 == r0))) {
        r4 = r2[0];
        r4 = r4[0];
        r5 = r4.id;
      }
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[20];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.setBrowserSelection;
      r3 = [];
      r3[0] = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[12];
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26780 · onPress
  function make26780(env) {
    return H.capture(function onPress() {
      const value = env[12];
      value(false);
      const value2 = env[5];
      value2();
      return void 0;
    }, env);
  }

  // F33871 · BrowserTabSwitcherTsx2
  function make33871(env) {
    return H.capture(function BrowserTabSwitcherTsx2() {
      const value = {opacity: null, transform: null};
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = Reflect.apply(get_max, global_Math, [0, get_value]);
      value.opacity = value3;
      const value4 = {scale: null};
      const value5 = env[1];
      const value6 = 1 - value5;
      const get_value2 = value2.value;
      const value7 = value6 * get_value2;
      const value8 = value5 + value7;
      value4.scale = value8;
      const value9 = [];
      value9[0] = value4;
      value.transform = value9;
      return value;
    }, env);
  }

  // F33872
  function make33872(env) {
    return H.capture(function fn33872(arg1) {
      return arg1.incognito;
    }, env);
  }

  // F33873
  function make33873(env) {
    return H.capture(function fn33873(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r2 = r3.incognito;
            if (r2) { block = 89; continue; }
            r2 = r3.groupId;
            r0 = null;
            if (r2 === r0) { block = 89; continue; }
            r7 = r1[1];
            r4 = r7.get;
            r2 = r3.groupId;
            r4 = Reflect.apply(r4, r7, [r2]);
            if (r4) { block = 77; continue; }
            r6 = r7.set;
            r5 = r3.groupId;
            r2 = [];
            r2[0] = r3;
            r2 = Reflect.apply(r6, r7, [r5, r2]);
            block = 103; continue;
          case 77:
            r2 = r4.push;
            r2 = Reflect.apply(r2, r4, [r3]);
            block = 103; continue;
          case 89:
            r2 = r1[0];
            r1 = r2.push;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 103:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F33874
  function make33874(env) {
    return H.capture(function fn33874(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r3 = r5[2];
      r2 = r3.push;
      r1 = {key: null, group: null, tabs: null};
      r6 = r4.id;
      r1.key = r6;
      r1.group = r4;
      r6 = r5[1];
      r5 = r6.get;
      r4 = r4.id;
      r4 = Reflect.apply(r5, r6, [r4]);
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = [];
      }
      r1.tabs = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33875
  function make33875(env) {
    return H.capture(function fn33875(arg1) {
      return arg1.tabs;
    }, env);
  }

  // F33876
  function make33876(env) {
    return H.capture(function fn33876(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r7 = env.p;
            r2 = r7[36];
            if (!r2) { block = 98; continue; }
            r5 = r9[0];
            r4 = r5.push;
            r3 = {key: null, kind: "head", group: null, count: null};
            r11 = r8.key;
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r6 = "head:";
            r6 = Reflect.apply(r10, r6, [r11]);
            r3.key = r6;
            r6 = r8.group;
            r3.group = r6;
            r6 = r8.tabs;
            r6 = r6.length;
            r3.count = r6;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 98:
            r3 = r8.tabs;
            r3 = r3.length;
            r0 = 0;
            r2 = r0 < r3;
            r6 = globalThis;
            r5 = ":";
            r4 = "row:";
            if (!r2) { block = 228; continue; }
          case 130:
            r11 = r9[0];
            r10 = r11.push;
            r3 = {key: null, kind: "cards", tabs: null};
            r13 = r8.key;
            r12 = H.globalValue("HermesInternal");
            r12 = r12.concat;
            r12 = Reflect.apply(r12, r4, [r13, r5, r0]);
            r3.key = r12;
            r13 = r8.tabs;
            r12 = r13.slice;
            r2 = r7[31];
            r1 = r0 + r2;
            r12 = Reflect.apply(r12, r13, [r0, r1]);
            r3.tabs = r12;
            r3 = Reflect.apply(r10, r11, [r3]);
            r3 = r8.tabs;
            r3 = r3.length;
            r0 = r1;
            if (r0 < r3) { block = 130; continue; }
          case 228:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F33877
  function make33877(env) {
    return H.capture(function fn33877(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F33878 · BrowserTabSwitcherTsx7
  function make33878(env) {
    return H.capture(function BrowserTabSwitcherTsx7() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      value2.translateX = get_value;
      const value4 = [];
      value4[0] = value2;
      value.transform = value4;
      return value;
    }, env);
  }

  // F33879
  function make33879(env) {
    return H.capture(function fn33879(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33880
  function make33880(env) {
    return H.capture(function fn33880(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const get_some = value.some;
      const value2 = make37359(scope);
      return Reflect.apply(get_some, value, [value2]);
    }, env);
  }

  // F33881
  function make33881(env) {
    return H.capture(function fn33881(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r2 = env.p;
      r4 = r2[0];
      r2 = r4.some;
      r1 = make37360(r1);
      r1 = Reflect.apply(r2, r4, [r1]);
      if (r1) {
        r1 = env;
        r2 = env.p.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[20];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.moveBrowserTabToGroup;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r3, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33882 · onPress
  function make33882(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env.p;
      r6 = r4[21];
      r3 = env;
      r3 = r3[0];
      r7 = r3.group;
      r1 = null;
      r2 = r7 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7.id;
      }
      if (!(!(r5 == r1))) {
        r5 = null;
      }
      r5 = Reflect.apply(r6, r0, [r5]);
      r4 = r4[23];
      r5 = r3.group;
      r2 = r5 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.name;
      }
      if (!(!(r3 == r1))) {
        r3 = "";
      }
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F33883 · onPress
  function make33883(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1.group;
      if (r2) {
        r2 = env.p.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[20];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.deleteBrowserTabGroup;
        r1 = r1.group;
        r1 = r1.id;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33884
  function make33884(env) {
    return H.capture(function fn33884(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[27];
      const value3 = {tab: null, active: null, picked: null, multiSelect: null, width: null, colors: null, t: null, onSelectTab: null, onCloseTab: null, onEnterMultiSelect: null, onToggleSelected: null, onTogglePin: null};
      value3.tab = arg1;
      const get_id = arg1.id;
      const value4 = env[1];
      const value5 = get_id === value4;
      value3.active = value5;
      const value6 = env[27];
      const get_has = value6.has;
      const get_id2 = arg1.id;
      const value7 = Reflect.apply(get_has, value6, [get_id2]);
      value3.picked = value7;
      const value8 = env[28];
      value3.multiSelect = value8;
      const value9 = env[32];
      value3.width = value9;
      const value10 = env[13];
      value3.colors = value10;
      const value11 = env[14];
      value3.t = value11;
      const value12 = env[2];
      value3.onSelectTab = value12;
      const value13 = env[3];
      value3.onCloseTab = value13;
      const value14 = env[41];
      value3.onEnterMultiSelect = value14;
      const value15 = env[43];
      value3.onToggleSelected = value15;
      const value16 = env[8];
      value3.onTogglePin = value16;
      const get_id3 = arg1.id;
      return get_jsx(value2, value3, get_id3);
    }, env);
  }

  // F33885 · onPress
  function make33885(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  // F33886
  function make33886(env) {
    return H.capture(function fn33886(arg1) {
      return arg1.id;
    }, env);
  }

  // F33887
  function make33887(env) {
    return H.capture(function fn33887(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[8];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F33888
  function make33888(env) {
    return H.capture(function fn33888(arg1) {
      return !arg1;
    }, env);
  }

  // F33889
  function make33889(env) {
    return H.capture(function fn33889(arg1) {
      const value = env[26];
      const get_includes = value.includes;
      const get_id = arg1.id;
      const value2 = Reflect.apply(get_includes, value, [get_id]);
      return !value2;
    }, env);
  }

  // F33890
  function make33890(env) {
    return H.capture(function fn33890(arg1) {
      return arg1.id;
    }, env);
  }

  // F33891 · onPress
  function make33891(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r3 = r2[45];
      r4 = env;
      r4 = r4[0];
      r4 = r4.id;
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = H.scope(r2);
      r3[0] = r4;
      r5 = r2[26];
      r4 = r5.forEach;
      r3 = make33881(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r3 = r2[42];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = r2[24];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[20];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.clearBrowserSelection;
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F33892 · onPress
  function make33892(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = env.p;
      r2 = r3[7];
      if (!(r2)) {
        r4 = r3[6];
        r3 = r1[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      } else {
        r1 = r1[0];
        r1 = r1.id;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37354 · BrowserTabSwitcherTsx1
  function make37354(env) {
    return H.capture(function BrowserTabSwitcherTsx1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r3 = arg1;
      if (!(r3)) {
        r3 = r1[2];
        r0 = void 0;
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = Reflect.apply(r3, r0, []);
      } else {
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37355 · BrowserTabSwitcherTsx3
  function make37355(env) {
    return H.capture(function BrowserTabSwitcherTsx3(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = arg1;
      r1 = r1.allTouches;
      r2 = r1[0];
      r0 = void 0;
      if (!(r2 === r0)) {
        r1 = env;
        r2 = r2.absoluteX;
        r1 = r1[0];
        if (!(!(r2 < r1))) {
          r2 = arg2;
          r1 = r2.fail;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      return r0;
    }, env);
  }

  // F37356 · BrowserTabSwitcherTsx4
  function make37356(env) {
    return H.capture(function BrowserTabSwitcherTsx4(arg1) {
      const get_translationX = arg1.translationX;
      const value = env[0];
      const value2 = get_translationX * value;
      const value3 = env[1];
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value4 = env[2];
      const value5 = -value4;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value6 = Reflect.apply(get_min, global_Math2, [value4, value2]);
      const value7 = Reflect.apply(get_max, global_Math, [value5, value6]);
      value3.value = value7;
      return void 0;
    }, env);
  }

  // F37357 · BrowserTabSwitcherTsx5
  function make37357(env) {
    return H.capture(function BrowserTabSwitcherTsx5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg2;
            if (r4) { block = 10; continue; }
            r2 = void 0;
            return r2;
          case 10:
            r4 = env;
            r6 = arg1;
            r5 = r6.translationX;
            r7 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.abs;
            r9 = Reflect.apply(r8, r9, [r5]);
            r8 = r4[0];
            if (!(r9 < r8)) { block = 78; continue; }
            r8 = H.globalValue("Math");
            r7 = r8.abs;
            r6 = r6.velocityX;
            r7 = Reflect.apply(r7, r8, [r6]);
            r6 = r4[1];
            if (r7 < r6) { block = 118; continue; }
          case 78:
            r6 = r4[2];
            r4 = r4[3];
            r2 = void 0;
            r4 = Reflect.apply(r6, r2, [r4]);
            r0 = 0;
            r3 = r5 < r0;
            r0 = -1;
            if (!r3) { block = 111; continue; }
            r0 = 1;
          case 111:
            r4 = Reflect.apply(r4, r2, [r0]);
            return r2;
          case 118:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F37358 · BrowserTabSwitcherTsx6
  function make37358(env) {
    return H.capture(function BrowserTabSwitcherTsx6() {
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const get_control = value3.control;
      const value4 = value2(0, get_control);
      value.value = value4;
      return void 0;
    }, env);
  }

  // F37359
  function make37359(env) {
    return H.capture(function fn37359(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.id;
      r3 = env;
      r3 = r3[0];
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.incognito;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F37360
  function make37360(env) {
    return H.capture(function fn37360(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.id;
      r3 = env;
      r3 = r3[0];
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.incognito;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  return make2327(void 0);
};
