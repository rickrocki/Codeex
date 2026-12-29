// Metro 2796 · SwipeDeleteAction
module.exports = function(H) {
  // F2797
  function make2797(env) {
    return H.capture(function module2796(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make18349(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AgentChatRow = void 0;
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[5];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      scope[9] = 380;
      scope[10] = 180;
      const value19 = {code: "(function AgentChatRowTsx1(){let[progress]=this.__closure;return{opacity:progress.value<=0?0:1};})"};
      scope[11] = value19;
      const get_default6 = value4.default;
      const get_memo = get_default6.memo;
      const fn_AgentChatRowInner = make18350(scope);
      const value20 = Reflect.apply(get_memo, get_default6, [fn_AgentChatRowInner]);
      exports.AgentChatRow = value20;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {eraseWrap: null, swipeClip: null, row: null, titleLine: null, pinBtn: null, hoverLayer: null, title: null, time: null, preview: null, action: null, actionFill: null, actionLabel: null};
      const value22 = {overflow: "hidden"};
      value21.eraseWrap = value22;
      const value23 = {borderRadius: 10, borderCurve: "continuous"};
      value21.swipeClip = value23;
      const value24 = {minHeight: 56, justifyContent: "center", paddingHorizontal: 8, paddingVertical: 9, borderRadius: 10, borderCurve: "continuous"};
      value21.row = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 4};
      value21.titleLine = value25;
      const value26 = {width: 11, height: 11, alignItems: "center", justifyContent: "center"};
      value21.pinBtn = value26;
      const value27 = {};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_absoluteFill = get_StyleSheet2.absoluteFill;
      H.spread(value27, get_absoluteFill);
      H.own(value27, "borderRadius", 10);
      H.own(value27, "borderCurve", "continuous");
      value21.hoverLayer = value27;
      const value28 = {flexShrink: 1, fontSize: 15, lineHeight: 20, fontWeight: "500"};
      value21.title = value28;
      const value29 = {marginLeft: "auto", paddingLeft: 8, fontSize: 11, lineHeight: 16};
      value21.time = value29;
      const value30 = {marginTop: 2, fontSize: 12, lineHeight: 17};
      value21.preview = value30;
      const value31 = {width: 88, height: "100%"};
      value21.action = value31;
      const value32 = {flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6};
      value21.actionFill = value32;
      const value33 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value21.actionLabel = value33;
      const value34 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[13] = value34;
      return void 0;
    }, env);
  }

  // F18349 · SwipeDeleteAction
  function make18349(env) {
    return H.capture(function SwipeDeleteAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = arg1;
            r7 = r9[0];
            r4 = r9[1];
            r6 = r4[9];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.c;
            r0 = 20;
            r6 = Reflect.apply(r6, r1, [r0]);
            r14 = r5.label;
            r10 = r5.colors;
            r8 = r5.progress;
            r13 = r5.onPress;
            r5 = r9[5];
            r11 = r5.useAnimatedStyle;
            r15 = r9[11];
            r12 = [];
            r12[0] = r15;
            r12[1] = r8;
            r8 = H.scope(null);
            r8[0] = r1;
            r17 = r12;
            r15 = H.begin(r17);
            r12 = r17;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r12 = r15;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 123; continue; }
            r12 = r16;
          case 123:
            r16 = void 0;
            if (r2) { block = 153; continue; }
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r3 = r18 === r1;
            r16 = void 0;
            r2 = r3;
            if (r3) { block = 153; continue; }
            r16 = r17;
            r2 = r3;
          case 153:
            r8[0] = r16;
            if (r2) { block = 163; continue; }
            H.close(r15, false);
          case 163:
            r8 = make35120(r8);
            r15 = [];
            r15[0] = r16;
            r8.__closure = r15;
            r0 = 13477038283680.0;
            r8.__workletHash = r0;
            r8.__initData = r12;
            r12 = Reflect.apply(r11, r1, [r8]);
            r8 = r6[0];
            if (!(r8 === r12)) { block = 223; continue; }
            r8 = r6[1];
            block = 260; continue;
          case 223:
            r11 = r9[13];
            r15 = r11.action;
            r11 = [];
            r11[0] = r15;
            r11[1] = r12;
            r0 = 0;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r11;
            r8 = r11;
          case 260:
            r12 = r6[2];
            r11 = r10.error;
            if (!(r12 === r11)) { block = 279; continue; }
            r12 = r6[3];
            block = 338; continue;
          case 279:
            r11 = r9[13];
            r15 = r11.actionFill;
            r11 = [];
            r11[0] = r15;
            r15 = {backgroundColor: null};
            r16 = r10.error;
            r15.backgroundColor = r16;
            r11[1] = r15;
            r15 = r10.error;
            r0 = 2;
            r6[r0] = r15;
            r0 = 3;
            r6[r0] = r11;
            r12 = r11;
          case 338:
            r15 = r6[4];
            r11 = r10.white;
            if (!(r15 === r11)) { block = 358; continue; }
            r11 = r6[5];
            block = 431; continue;
          case 358:
            r15 = r9[8];
            r15 = r15.jsx;
            r4 = r4[10];
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.IconTrashOutline16;
            r4 = {size: 20, color: null};
            r16 = r10.white;
            r4.color = r16;
            r4 = Reflect.apply(r15, r1, [r7, r4]);
            r7 = r10.white;
            r0 = 4;
            r6[r0] = r7;
            r0 = 5;
            r6[r0] = r4;
            r11 = r4;
          case 431:
            r7 = r6[6];
            r4 = r10.white;
            if (!(r7 === r4)) { block = 451; continue; }
            r7 = r6[7];
            block = 512; continue;
          case 451:
            r4 = r9[13];
            r15 = r4.actionLabel;
            r4 = [];
            r4[0] = r15;
            r15 = {color: null};
            r16 = r10.white;
            r15.color = r16;
            r4[1] = r15;
            r10 = r10.white;
            r0 = 6;
            r6[r0] = r10;
            r0 = 7;
            r6[r0] = r4;
            r7 = r4;
          case 512:
            r4 = r6[8];
            if (!(r4 === r14)) { block = 534; continue; }
            r4 = r6[9];
            if (!(r4 === r7)) { block = 534; continue; }
            r10 = r6[10];
            block = 596; continue;
          case 534:
            r4 = r9[8];
            r16 = r4.jsx;
            r4 = r9[6];
            r15 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r14;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            r0 = 8;
            r6[r0] = r14;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r4;
            r10 = r4;
          case 596:
            r4 = r6[11];
            if (!(r4 === r14)) { block = 642; continue; }
            r4 = r6[12];
            if (!(r4 === r13)) { block = 642; continue; }
            r4 = r6[13];
            if (!(r4 === r12)) { block = 642; continue; }
            r4 = r6[14];
            if (!(r4 === r11)) { block = 642; continue; }
            r4 = r6[15];
            if (!(r4 === r10)) { block = 642; continue; }
            r7 = r6[16];
            block = 749; continue;
          case 642:
            r4 = r9[8];
            r16 = r4.jsxs;
            r4 = r9[7];
            r15 = r4.default;
            r4 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r4.style = r12;
            r4.onPress = r13;
            r4.accessibilityLabel = r14;
            r17 = [];
            r17[0] = r11;
            r17[1] = r10;
            r4.children = r17;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            r0 = 11;
            r6[r0] = r14;
            r0 = 12;
            r6[r0] = r13;
            r0 = 13;
            r6[r0] = r12;
            r0 = 14;
            r6[r0] = r11;
            r0 = 15;
            r6[r0] = r10;
            r0 = 16;
            r6[r0] = r4;
            r7 = r4;
          case 749:
            r4 = r6[17];
            if (!(r4 === r8)) { block = 771; continue; }
            r4 = r6[18];
            if (!(r4 === r7)) { block = 771; continue; }
            r4 = r6[19];
            block = 834; continue;
          case 771:
            r9 = r9[8];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 17;
            r6[r0] = r8;
            r0 = 18;
            r6[r0] = r7;
            r0 = 19;
            r6[r0] = r5;
            r4 = r5;
          case 834:
            return r4;
        }
      }
    }, env);
  }

  // F18350 · AgentChatRowInner
  function make18350(env) {
    return H.capture(function AgentChatRowInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      r18 = env;
      r35 = H.scope(env);
      r7 = arg1;
      r21 = r7.row;
      r35[0] = r21;
      r30 = r7.title;
      r29 = r7.timeLabel;
      r11 = r7.deleteLabel;
      r35[1] = r11;
      r33 = r7.unpinLabel;
      r16 = r7.selected;
      r34 = r7.palette;
      r24 = r7.colors;
      r35[2] = r24;
      r10 = r7.onPress;
      r35[3] = r10;
      r8 = r7.onLongPress;
      r35[4] = r8;
      r13 = r7.onDelete;
      r35[5] = r13;
      r9 = r7.onTogglePin;
      r35[6] = r9;
      r7 = r7.swipeHost;
      r35[7] = r7;
      r2 = void 0;
      r35[8] = r2;
      r35[9] = r2;
      r35[10] = r2;
      r35[11] = r2;
      r35[12] = r2;
      r35[13] = r2;
      r35[14] = r2;
      r35[15] = r2;
      r35[16] = r2;
      r35[17] = r2;
      r9 = r18[2];
      r12 = r9.useRef;
      r4 = false;
      r12 = Reflect.apply(r12, r2, [r4]);
      r35[8] = r12;
      r14 = r9.useCallback;
      r12 = [];
      r12[0] = r10;
      r10 = r21.id;
      r12[1] = r10;
      r10 = make29073(r35);
      r23 = Reflect.apply(r14, r2, [r10, r12]);
      r12 = r9.useCallback;
      r10 = [];
      r10[0] = r8;
      r8 = r21.id;
      r10[1] = r8;
      r8 = make29074(r35);
      r20 = Reflect.apply(r12, r2, [r8, r10]);
      r12 = r9.useCallback;
      r10 = [];
      r8 = make29075(r35);
      r26 = Reflect.apply(r12, r2, [r8, r10]);
      r8 = r9.useRef;
      r5 = null;
      r14 = Reflect.apply(r8, r2, [r5]);
      r35[9] = r14;
      r12 = r9.useCallback;
      r10 = [];
      r8 = make29076(r35);
      r10 = Reflect.apply(r12, r2, [r8, r10]);
      r35[10] = r10;
      r8 = r9.useState;
      r0 = 0;
      r12 = Reflect.apply(r8, r2, [r0]);
      r17 = r12;
      r8 = H.begin(r17);
      r12 = r17;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r15 = r8;
      r3 = r15 === r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r12;
      }
      r35[11] = r15;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
        r19 = r8;
        r6 = r19 === r2;
        r12 = void 0;
        r3 = r6;
        if (!(r6)) {
          r12 = r17;
          r3 = r6;
        }
      }
      r35[12] = r12;
      if (!(r3)) {
        H.close(r8, false);
      }
      r12 = r9.useRef;
      r17 = r18[3];
      r8 = r17.Animated;
      r8 = r8.Value;
      r19 = void 0;
      r39 = 1;
      r40 = r19;
      r8 = Reflect.construct(r8, [r39]);
      r8 = H.isObject(r8) ? r8 : r19;
      r8 = Reflect.apply(r12, r2, [r8]);
      r8 = r8.current;
      r35[13] = r8;
      r12 = r9.useRef;
      r12 = Reflect.apply(r12, r2, [r4]);
      r35[14] = r12;
      r22 = r9.useEffect;
      r12 = r21.id;
      r19 = [];
      r19[0] = r12;
      r19[1] = r7;
      r12 = make29077(r35);
      r12 = Reflect.apply(r22, r2, [r12, r19]);
      r19 = r9.useCallback;
      r12 = [];
      r12[0] = r10;
      r10 = r21.id;
      r12[1] = r10;
      r12[2] = r7;
      r10 = make29078(r35);
      r10 = Reflect.apply(r19, r2, [r10, r12]);
      r35[15] = r10;
      r19 = r9.useCallback;
      r10 = r21.id;
      r12 = [];
      r12[0] = r10;
      r12[1] = r7;
      r10 = make29079(r35);
      r10 = Reflect.apply(r19, r2, [r10, r12]);
      r35[16] = r10;
      r12 = r9.useCallback;
      r10 = [];
      r10[0] = r8;
      r10[1] = r13;
      r13 = r21.id;
      r10[2] = r13;
      r10[3] = r15;
      r10[4] = r7;
      r7 = make29080(r35);
      r7 = Reflect.apply(r12, r2, [r7, r10]);
      r35[17] = r7;
      r10 = r9.useCallback;
      r9 = [];
      r9[0] = r24;
      r9[1] = r11;
      r9[2] = r7;
      r7 = make29081(r35);
      r13 = Reflect.apply(r10, r2, [r7, r9]);
      r4 = r15 > r0;
      r11 = void 0;
      if (r4) {
        r7 = {height: null, opacity: null};
        r10 = r8.interpolate;
        r9 = {inputRange: null, outputRange: null};
        r12 = [0, 1];
        r9.inputRange = r12;
        r12 = [0];
        r12[1] = r15;
        r9.outputRange = r12;
        r9 = Reflect.apply(r10, r8, [r9]);
        r7.height = r9;
        r7.opacity = r8;
        r11 = r7;
      }
      r19 = r18[8];
      r9 = r19.jsx;
      r7 = r17.Animated;
      r8 = r7.View;
      r7 = {style: null, onLayout: null, children: null};
      r22 = r18[13];
      r12 = r22.eraseWrap;
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r7.style = r10;
      r10 = make29082(r35);
      r7.onLayout = r10;
      r12 = r19.jsx;
      r10 = r18[4];
      r11 = r10.default;
      r10 = {ref: null, friction: 1.2, leftThreshold: 44, overshootLeft: false, containerStyle: null, renderLeftActions: null, onSwipeableOpen: null, onSwipeableClose: null, children: null};
      r10.ref = r14;
      r14 = r22.swipeClip;
      r10.containerStyle = r14;
      r10.renderLeftActions = r13;
      r13 = make29083(r35);
      r10.onSwipeableOpen = r13;
      r13 = make29084(r35);
      r10.onSwipeableClose = r13;
      r15 = r19.jsxs;
      r25 = r18[7];
      r14 = r25.default;
      r13 = {pressDuration: null, releaseDuration: null, style: null, onPressIn: null, onPress: null, onLongPress: null, delayLongPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
      r32 = r18[0];
      r31 = r18[1];
      r27 = r31[12];
      r27 = Reflect.apply(r32, r2, [r27]);
      r27 = r27.ROW_PRESS_DURATION_MS;
      r13.pressDuration = r27;
      r27 = r31[12];
      r27 = Reflect.apply(r32, r2, [r27]);
      r27 = r27.ROW_RELEASE_DURATION_MS;
      r13.releaseDuration = r27;
      r28 = r22.row;
      r27 = [];
      r27[0] = r28;
      r28 = {backgroundColor: null};
      r36 = r24.sidebarBackground;
      r28.backgroundColor = r36;
      r27[1] = r28;
      r13.style = r27;
      r13.onPressIn = r26;
      r13.onPress = r23;
      r13.onLongPress = r20;
      r4 = r18[9];
      r13.delayLongPress = r4;
      r20 = globalThis;
      r20 = H.globalValue("HermesInternal");
      r26 = r20.concat;
      r23 = "，";
      r20 = "";
      r20 = Reflect.apply(r26, r20, [r30, r23, r29]);
      r13.accessibilityLabel = r20;
      r20 = {selected: null};
      r20.selected = r16;
      r13.accessibilityState = r20;
      r20 = null;
      if (r16) {
        r26 = r19.jsx;
        r23 = r17.View;
        r16 = {pointerEvents: "none", style: null};
        r28 = r22.hoverLayer;
        r27 = [];
        r27[0] = r28;
        r28 = {backgroundColor: null};
        r36 = r34.hover;
        r28.backgroundColor = r36;
        r27[1] = r28;
        r16.style = r27;
        r20 = Reflect.apply(r26, r2, [r23, r16]);
      }
      r16 = [];
      r16[0] = r20;
      r23 = r19.jsxs;
      r20 = r17.View;
      r17 = {style: null, children: null};
      r26 = r22.titleLine;
      r17.style = r26;
      r27 = r21.pinned;
      r26 = null;
      if (r27) {
        r28 = r19.jsx;
        r27 = r25.default;
        r25 = {hitSlop: 10, style: null, onPressIn: null, onPressOut: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r36 = r22.pinBtn;
        r25.style = r36;
        r36 = make29085(r2);
        r25.onPressIn = r36;
        r36 = make29086(r2);
        r25.onPressOut = r36;
        r35 = make29087(r35);
        r25.onPress = r35;
        r25.accessibilityLabel = r33;
        r33 = r19.jsx;
        r31 = r31[10];
        r31 = Reflect.apply(r32, r2, [r31]);
        r32 = r31.IconPinFill16;
        r31 = {size: 11, color: null};
        r34 = r34.secondary;
        r31.color = r34;
        r31 = Reflect.apply(r33, r2, [r32, r31]);
        r25.children = r31;
        r26 = Reflect.apply(r28, r2, [r27, r25]);
      }
      r25 = [];
      r25[0] = r26;
      r28 = r19.jsx;
      r18 = r18[6];
      r27 = r18.default;
      r26 = {style: null, numberOfLines: 1, children: null};
      r32 = r22.title;
      r31 = [];
      r31[0] = r32;
      r32 = {color: null};
      r33 = r24.text;
      r32.color = r33;
      r31[1] = r32;
      r26.style = r31;
      r26.children = r30;
      r26 = Reflect.apply(r28, r2, [r27, r26]);
      r25[1] = r26;
      r28 = r19.jsx;
      r27 = r18.default;
      r26 = {style: null, numberOfLines: 1, children: null};
      r31 = r22.time;
      r30 = [];
      r30[0] = r31;
      r31 = {color: null};
      r32 = r24.textMuted;
      r31.color = r32;
      r30[1] = r31;
      r26.style = r30;
      r26.children = r29;
      r26 = Reflect.apply(r28, r2, [r27, r26]);
      r25[2] = r26;
      r17.children = r25;
      r17 = Reflect.apply(r23, r2, [r20, r17]);
      r16[1] = r17;
      r20 = r21.preview;
      r17 = null;
      if (r20) {
        r20 = r19.jsx;
        r19 = r18.default;
        r18 = {style: null, numberOfLines: 1, children: null};
        r23 = r22.preview;
        r22 = [];
        r22[0] = r23;
        r23 = {color: null};
        r24 = r24.textMuted;
        r23.color = r24;
        r22[1] = r23;
        r18.style = r22;
        r21 = r21.preview;
        r18.children = r21;
        r17 = Reflect.apply(r20, r2, [r19, r18]);
      }
      r16[2] = r17;
      r13.children = r16;
      r13 = Reflect.apply(r15, r2, [r14, r13]);
      r10.children = r13;
      r10 = Reflect.apply(r12, r2, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r2, [r8, r7]);
      return r7;
    }, env);
  }

  // F29073
  function make29073(env) {
    return H.capture(function fn29073() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[8];
      r3 = r1.current;
      if (!(r3)) {
        r3 = r2[3];
        r2 = r2[0];
        r2 = r2.id;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = false;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29074
  function make29074(env) {
    return H.capture(function fn29074() {
      const value = env[8];
      value.current = true;
      const value2 = env[4];
      const value3 = env[0];
      const get_id = value3.id;
      value2(get_id);
      return void 0;
    }, env);
  }

  // F29075
  function make29075(env) {
    return H.capture(function fn29075() {
      const value = env[8];
      value.current = false;
      return void 0;
    }, env);
  }

  // F29076
  function make29076(env) {
    return H.capture(function fn29076() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[9];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.close;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29077
  function make29077(env) {
    return H.capture(function fn29077() {
      return make35121(env);
    }, env);
  }

  // F29078
  function make29078(env) {
    return H.capture(function fn29078() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[11];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.playHaptic;
      r3 = "tick";
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r2[7];
      r1 = null;
      if (!(r5 == r1)) {
        r4 = r5.opened;
        r3 = r2[0];
        r3 = r3.id;
        r2 = r2[10];
        r2 = Reflect.apply(r4, r5, [r3, r2]);
      }
      return r0;
    }, env);
  }

  // F29079
  function make29079(env) {
    return H.capture(function fn29079() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[7];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.closed;
        r1 = r1[0];
        r1 = r1.id;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29080
  function make29080(env) {
    return H.capture(function fn29080() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = r2[14];
      r4 = r3.current;
      if (!(r4)) {
        r1 = true;
        r3.current = r1;
        r5 = r2[7];
        r1 = null;
        if (!(r5 == r1)) {
          r4 = r5.closed;
          r3 = r2[0];
          r3 = r3.id;
          r3 = Reflect.apply(r4, r5, [r3]);
        }
        r3 = r2[11];
        r0 = 0;
        if (!(r3 <= r0)) {
          r5 = make35122(r2);
          r9 = env.p;
          r8 = r9[3];
          r7 = r8.Animated;
          r6 = r7.timing;
          r4 = r2[13];
          r3 = {toValue: 0, duration: null, easing: null, useNativeDriver: false};
          r1 = r9[10];
          r3.duration = r1;
          r10 = r8.Easing;
          r9 = r10.in;
          r8 = r8.Easing;
          r8 = r8.quad;
          r8 = Reflect.apply(r9, r10, [r8]);
          r3.easing = r8;
          r4 = Reflect.apply(r6, r7, [r4, r3]);
          r3 = r4.start;
          r3 = Reflect.apply(r3, r4, [r5]);
          r1 = void 0;
          return r1;
        }
        r3 = r2[5];
        r2 = r2[0];
        r2 = r2.id;
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29081
  function make29081(env) {
    return H.capture(function fn29081(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[12];
      const value3 = {label: null, colors: null, progress: null, onPress: null};
      const value4 = env[1];
      value3.label = value4;
      const value5 = env[2];
      value3.colors = value5;
      value3.progress = arg1;
      const value6 = env[17];
      value3.onPress = value6;
      return get_jsx(value2, value3);
    }, env);
  }

  // F29082 · onLayout
  function make29082(env) {
    return H.capture(function onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[14];
      r3 = r3.current;
      if (!(r3)) {
        r3 = arg1;
        r3 = r3.nativeEvent;
        r3 = r3.layout;
        r3 = r3.height;
        r0 = 0;
        if (!(!(r3 > r0))) {
          r4 = r2[11];
          if (!(r3 === r4)) {
            r2 = r2[12];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r3]);
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29083 · onSwipeableOpen
  function make29083(env) {
    return H.capture(function onSwipeableOpen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env.p;
      r1 = r1[4];
      r1 = r1.SwipeDirection;
      r2 = r1.RIGHT;
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r1 = r1[15];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29084 · onSwipeableClose
  function make29084(env) {
    return H.capture(function onSwipeableClose(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env.p;
      r1 = r1[4];
      r1 = r1.SwipeDirection;
      r2 = r1.RIGHT;
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r1 = r1[16];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29085 · onPressIn
  function make29085(env) {
    return H.capture(function onPressIn(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F29086 · onPressOut
  function make29086(env) {
    return H.capture(function onPressOut(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      return Reflect.apply(get_stopPropagation, arg1, []);
    }, env);
  }

  // F29087 · onPress
  function make29087(env) {
    return H.capture(function onPress(arg1) {
      const get_stopPropagation = arg1.stopPropagation;
      Reflect.apply(get_stopPropagation, arg1, []);
      const value = env[6];
      const value2 = env[0];
      const get_id = value2.id;
      value(get_id);
      return void 0;
    }, env);
  }

  // F35120 · AgentChatRowTsx1
  function make35120(env) {
    return H.capture(function AgentChatRowTsx1() {
      var r0, r1, r2, r3;
      r3 = env;
      r3 = r3[0];
      r3 = r3.value;
      r1 = 0;
      r2 = r3 <= r1;
      r0 = 1;
      if (r2) {
        r0 = 0;
      }
      r3 = {opacity: null};
      r3.opacity = r0;
      return r3;
    }, env);
  }

  // F35121
  function make35121(env) {
    return H.capture(function fn35121() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[7];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.closed;
        r1 = r1[0];
        r1 = r1.id;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35122 · finish
  function make35122(env) {
    return H.capture(function finish() {
      const value = env[5];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  return make2797(void 0);
};
