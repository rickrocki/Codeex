// Metro 1727 · ToastStack
module.exports = function(H) {
  // F1728
  function make1728(env) {
    return H.capture(function module1727(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[15] = make11927(scope);
      scope[20] = make11928(scope);
      scope[21] = make11929(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ToastStack = make11930(scope);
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
      scope[8] = 26;
      scope[9] = 12;
      scope[10] = 600;
      scope[11] = 96;
      scope[12] = 150;
      scope[13] = 180;
      scope[14] = 120;
      const value16 = {code: "(function ToastStackTsx1(event){let[offset]=this.__closure;offset.value=Math.min(0,event.translationY);})"};
      scope[16] = value16;
      const value17 = {code: "(function ToastStackTsx2(finished){let[runOnJS,dismissToast,toast]=this.__closure;if(finished)runOnJS(dismissToast)(toast.id);})"};
      scope[17] = value17;
      const value18 = {code: "(function ToastStackTsx3(event_0){let[SWIPE_FLING_DISTANCE,SWIPE_FLING_VELOCITY,SWIPE_DISMISS_DISTANCE,offset,withTiming,SWIPE_EXIT_OFFSET,SWIPE_EXIT_MS,_worklet_236407690127_init_data,runOnJS,dismissToast,toast,SWIPE_BACK_MS]=this.__closure;const dragged=-event_0.translationY;const flung=dragged>SWIPE_FLING_DISTANCE&&event_0.velocityY<-SWIPE_FLING_VELOCITY;if(dragged>SWIPE_DISMISS_DISTANCE||flung){offset.value=withTiming(-SWIPE_EXIT_OFFSET,{duration:SWIPE_EXIT_MS},function ToastStackTsx2Factory([_worklet_236407690127_init_data,runOnJS,dismissToast,toast]){const ToastStackTsx2=function(finished){if(finished)runOnJS(dismissToast)(toast.id);};ToastStackTsx2.__closure=[runOnJS,dismissToast,toast];ToastStackTsx2.__workletHash=236407690127;ToastStackTsx2.__initData=_worklet_236407690127_init_data;return ToastStackTsx2;}([_worklet_236407690127_init_data,runOnJS,dismissToast,toast]));return;}offset.value=withTiming(0,{duration:SWIPE_BACK_MS});})"};
      scope[18] = value18;
      const value19 = {code: "(function ToastStackTsx4(){let[offset,SWIPE_FADE_SCALE]=this.__closure;return{transform:[{translateY:offset.value}],opacity:1-Math.min(0.85,Math.max(0,-offset.value)/SWIPE_FADE_SCALE)};})"};
      scope[19] = value19;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {host: null, toast: null, iconSlot: null, text: null, actionButton: null, actionButtonText: null};
      const value21 = {position: "absolute", left: 0, right: 0, top: 0, alignItems: "center", paddingHorizontal: 16, gap: 8};
      value20.host = value21;
      const value22 = {flexDirection: "row", alignItems: "center", maxWidth: 520, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderCurve: "continuous", borderWidth: null, shadowColor: null, shadowOpacity: 0.24, shadowRadius: 12, shadowOffset: null, elevation: 6};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.borderWidth = get_hairlineWidth;
      const value23 = dependencies[16];
      const imported11 = metroRequire(value23);
      const get_ink = imported11.ink;
      const get_shadow = get_ink.shadow;
      value22.shadowColor = get_shadow;
      const value24 = {width: 0, height: 4};
      value22.shadowOffset = value24;
      value20.toast = value22;
      const value25 = {width: 16, marginRight: 8, alignItems: "center"};
      value20.iconSlot = value25;
      const value26 = {flexShrink: 1, fontSize: 13, lineHeight: 19};
      value20.text = value26;
      const value27 = {flexShrink: 0, marginLeft: 10, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, borderCurve: "continuous"};
      value20.actionButton = value27;
      const value28 = {fontSize: 12, fontWeight: "600", lineHeight: 17};
      value20.actionButtonText = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[22] = value29;
      return void 0;
    }, env);
  }

  // F11927 · ToneIcon
  function make11927(env) {
    return H.capture(function ToneIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 8;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r2.tone;
            r8 = r2.color;
            r2 = r4[0];
            if (!(r2 === r8)) { block = 62; continue; }
            r6 = r4[1];
            block = 117; continue;
          case 62:
            r2 = r3[7];
            r9 = r2.jsx;
            r2 = r3[4];
            r5 = r2.Circle;
            r2 = {cx: 8, cy: 8, r: 7, stroke: null, strokeWidth: 1.5};
            r2.stroke = r8;
            r2 = Reflect.apply(r9, r1, [r5, r2]);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 117:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 142; continue; }
            r2 = r4[3];
            if (!(r2 === r7)) { block = 142; continue; }
            r5 = r4[4];
            block = 320; continue;
          case 142:
            r2 = "success";
            if (r7 === r2) { block = 258; continue; }
            r13 = r3[7];
            r10 = r13.jsxs;
            r9 = r13.Fragment;
            r2 = {children: null};
            r15 = r13.jsx;
            r12 = r3[4];
            r14 = r12.Path;
            r11 = {d: "M8 4.5V9", stroke: null, strokeWidth: 1.5, strokeLinecap: "round"};
            r11.stroke = r8;
            r14 = Reflect.apply(r15, r1, [r14, r11]);
            r11 = [];
            r11[0] = r14;
            r14 = r13.jsx;
            r13 = r12.Path;
            r12 = {d: "M8 11.3h.01", stroke: null, strokeWidth: 1.8, strokeLinecap: "round"};
            r12.stroke = r8;
            r12 = Reflect.apply(r14, r1, [r13, r12]);
            r11[1] = r12;
            r2.children = r11;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            block = 296; continue;
          case 258:
            r9 = r3[7];
            r11 = r9.jsx;
            r9 = r3[4];
            r10 = r9.Path;
            r9 = {d: "M4.9 8.3L6.95 10.3L11.1 5.95", stroke: null, strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round"};
            r9.stroke = r8;
            r2 = Reflect.apply(r11, r1, [r10, r9]);
          case 296:
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 320:
            r2 = r4[5];
            if (!(r2 === r6)) { block = 342; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 342; continue; }
            r2 = r4[7];
            block = 416; continue;
          case 342:
            r7 = r3[7];
            r8 = r7.jsxs;
            r3 = r3[4];
            r7 = r3.default;
            r3 = {width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", children: null};
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 416:
            return r2;
        }
      }
    }, env);
  }

  // F11928 · ToastCard
  function make11928(env) {
    return H.capture(function ToastCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      r12 = env;
      r11 = H.scope(env);
      r4 = arg1;
      r16 = r4.toast;
      r11[0] = r16;
      r18 = r4.shadowOff;
      r1 = void 0;
      r11[1] = r1;
      r11[2] = r1;
      r11[3] = r1;
      r23 = r12[0];
      r22 = r12[1];
      r4 = r22[9];
      r4 = Reflect.apply(r23, r1, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r1, []);
      r20 = r4.colors;
      r11[1] = r20;
      r4 = r22[10];
      r4 = Reflect.apply(r23, r1, [r4]);
      r4 = r4.useT;
      r17 = Reflect.apply(r4, r1, []);
      r11[2] = r17;
      r7 = r12[5];
      r4 = r7.useSharedValue;
      r0 = 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r11[3] = r4;
      r5 = r12[2];
      r9 = r5.default;
      r8 = r9.useMemo;
      r6 = [];
      r6[0] = r4;
      r5 = r16.id;
      r6[1] = r5;
      r5 = make23443(r11);
      r8 = Reflect.apply(r8, r9, [r5, r6]);
      r5 = r7.useAnimatedStyle;
      r9 = r12[19];
      r6 = [];
      r6[0] = r9;
      r6[1] = r4;
      r2 = r12[14];
      r6[2] = r2;
      r4 = H.scope(null);
      r4[0] = r1;
      r4[1] = r1;
      r14 = r6;
      r9 = H.begin(r14);
      r6 = r14;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r10;
      }
      r13 = void 0;
      if (!(r2)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r15 = r9;
        r3 = r15 === r1;
        r13 = void 0;
        r2 = r3;
        if (!(r3)) {
          r13 = r10;
          r2 = r3;
        }
      }
      r4[0] = r13;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r15 = r9;
        r3 = r15 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r14;
          r2 = r3;
        }
      }
      r4[1] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r4 = make32121(r4);
      r9 = [];
      r9[0] = r13;
      r9[1] = r10;
      r4.__closure = r9;
      r0 = 10189861638486.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r15 = Reflect.apply(r5, r1, [r4]);
      r6 = r16.actions;
      r5 = r6.filter;
      r4 = make23444(r1);
      r13 = Reflect.apply(r5, r6, [r4]);
      r6 = r16.actions;
      r5 = r6.filter;
      r4 = make23445(r1);
      r19 = Reflect.apply(r5, r6, [r4]);
      r5 = r16.tone;
      r4 = "success";
      if (!(r5 === r4)) {
        r25 = r20.attention;
      } else {
        r25 = r20.success;
      }
      r14 = r12[7];
      r6 = r14.jsx;
      r4 = r22[11];
      r4 = Reflect.apply(r23, r1, [r4]);
      r5 = r4.GestureDetector;
      r4 = {gesture: null, children: null};
      r4.gesture = r8;
      r9 = r14.jsxs;
      r7 = r7.default;
      r8 = r7.View;
      r7 = {accessibilityLiveRegion: "polite", accessibilityHint: null, style: null, children: null};
      r10 = "misc.toast.swipeHint";
      r10 = Reflect.apply(r17, r1, [r10]);
      r7.accessibilityHint = r10;
      r17 = r12[22];
      r21 = r17.toast;
      r10 = [];
      r10[0] = r21;
      r21 = {backgroundColor: null, borderColor: null};
      r24 = r20.menuBg;
      r21.backgroundColor = r24;
      r24 = r20.border;
      r21.borderColor = r24;
      r10[1] = r21;
      r10[2] = r18;
      r10[3] = r15;
      r7.style = r10;
      r18 = r14.jsx;
      r10 = r12[3];
      r15 = r10.View;
      r10 = {style: null, children: null};
      r21 = r17.iconSlot;
      r10.style = r21;
      r24 = r16.icon;
      r21 = "archive";
      if (!(r24 === r21)) {
        r26 = r14.jsx;
        r24 = r12[15];
        r21 = {tone: null, color: null};
        r27 = r16.tone;
        r21.tone = r27;
        r21.color = r25;
        r21 = Reflect.apply(r26, r1, [r24, r21]);
      } else {
        r24 = r14.jsx;
        r22 = r22[13];
        r22 = Reflect.apply(r23, r1, [r22]);
        r23 = r22.IconArchiveOutline16;
        r22 = {size: 16, color: null};
        r22.color = r25;
        r21 = Reflect.apply(r24, r1, [r23, r22]);
      }
      r10.children = r21;
      r15 = Reflect.apply(r18, r1, [r15, r10]);
      r10 = [];
      r10[0] = r15;
      r15 = r14.jsxs;
      r12 = r12[6];
      r14 = r12.default;
      r12 = {style: null, children: null};
      r18 = r17.text;
      r17 = [];
      r17[0] = r18;
      r18 = {color: null};
      r20 = r20.text;
      r18.color = r20;
      r17[1] = r18;
      r12.style = r17;
      r17 = r16.text;
      r16 = [];
      r16[0] = r17;
      r18 = r19.map;
      r17 = make23446(r11);
      r17 = Reflect.apply(r18, r19, [r17]);
      r16[1] = r17;
      r12.children = r16;
      r12 = Reflect.apply(r15, r1, [r14, r12]);
      r10[1] = r12;
      r12 = r13.map;
      r11 = make23447(r11);
      r11 = Reflect.apply(r12, r13, [r11]);
      r10[2] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F11929 · ToastSlot
  function make11929(env) {
    return H.capture(function ToastSlot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r8 = r4[0];
            r3 = r4[1];
            r5 = r3[8];
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.c;
            r0 = 9;
            r5 = Reflect.apply(r5, r1, [r0]);
            r9 = r6.toast;
            r7 = r6.leaving;
            r11 = r6.onGone;
            r6 = r5[0];
            if (!(r6 === r11)) { block = 70; continue; }
            r6 = r5[1];
            block = 100; continue;
          case 70:
            r10 = {fromY: -8, onHidden: null};
            r10.onHidden = r11;
            r0 = 0;
            r5[r0] = r11;
            r0 = 1;
            r5[r0] = r10;
            r6 = r10;
          case 100:
            r3 = r3[14];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useSpringPresence;
            r2 = !r7;
            r8 = Reflect.apply(r3, r1, [r2, r6]);
            r3 = r8.mounted;
            if (r3) { block = 137; continue; }
            r2 = null;
            return r2;
          case 137:
            r3 = r8.retreating;
            r7 = "auto";
            if (!r3) { block = 154; continue; }
            r7 = "none";
          case 154:
            r6 = r5[2];
            r3 = r8.shadowOffStyle;
            if (!(r6 === r3)) { block = 182; continue; }
            r3 = r5[3];
            if (!(r3 === r9)) { block = 182; continue; }
            r6 = r5[4];
            block = 251; continue;
          case 182:
            r3 = r4[7];
            r11 = r3.jsx;
            r10 = r4[20];
            r3 = {toast: null, shadowOff: null};
            r3.toast = r9;
            r12 = r8.shadowOffStyle;
            r3.shadowOff = r12;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r10 = r8.shadowOffStyle;
            r0 = 2;
            r5[r0] = r10;
            r0 = 3;
            r5[r0] = r9;
            r0 = 4;
            r5[r0] = r3;
            r6 = r3;
          case 251:
            r9 = r5[5];
            r3 = r8.contentStyle;
            if (!(r9 === r3)) { block = 287; continue; }
            r3 = r5[6];
            if (!(r3 === r7)) { block = 287; continue; }
            r3 = r5[7];
            if (!(r3 === r6)) { block = 287; continue; }
            r3 = r5[8];
            block = 381; continue;
          case 287:
            r9 = r4[7];
            r10 = r9.jsx;
            r4 = r4[5];
            r4 = r4.default;
            r9 = r4.View;
            r4 = {style: null, pointerEvents: null, children: null};
            r11 = r8.contentStyle;
            r4.style = r11;
            r4.pointerEvents = r7;
            r4.children = r6;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r8 = r8.contentStyle;
            r0 = 5;
            r5[r0] = r8;
            r0 = 6;
            r5[r0] = r7;
            r0 = 7;
            r5[r0] = r6;
            r0 = 8;
            r5[r0] = r4;
            r3 = r4;
          case 381:
            return r3;
        }
      }
    }, env);
  }

  // F11930 · ToastStack
  function make11930(env) {
    return H.capture(function ToastStack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step, caught;
      r6 = env;
      r5 = H.scope(env);
      r1 = r6[0];
      r0 = r6[1];
      r2 = r0[12];
      r4 = void 0;
      r2 = Reflect.apply(r1, r4, [r2]);
      r2 = r2.useToasts;
      r3 = Reflect.apply(r2, r4, []);
      r0 = r0[15];
      r0 = Reflect.apply(r1, r4, [r0]);
      r0 = r0.useSafeAreaInsets;
      r9 = Reflect.apply(r0, r4, []);
      r0 = r6[2];
      r8 = r0.default;
      r2 = r8.useRef;
      r7 = globalThis;
      r1 = H.globalValue("Map");
      r10 = void 0;
      r16 = r10;
      r1 = Reflect.construct(r1, []);
      r1 = H.isObject(r1) ? r1 : r10;
      r2 = Reflect.apply(r2, r8, [r1]);
      r5[0] = r2;
      r10 = r0.default;
      r8 = r10.useReducer;
      r0 = 0;
      r1 = make23448(r4);
      r8 = Reflect.apply(r8, r10, [r1, r0]);
      r11 = r8;
      r1 = H.begin(r11);
      r8 = r11;
      step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
      r8 = r1;
      r8 = r8 === r4;
      r10 = void 0;
      if (!(r8)) {
        step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
        r11 = r1;
        r11 = r11 === r4;
        r10 = void 0;
        r8 = r11;
        if (!(r11)) {
          r10 = r12;
          r8 = r11;
        }
      }
      r5[1] = r10;
      if (!(r8)) {
        r8 = r1;
        H.close(r8, false);
      }
      r10 = r3.forEach;
      r8 = make23449(r5);
      r8 = Reflect.apply(r10, r3, [r8]);
      r11 = H.globalValue("Set");
      r10 = r3.map;
      r8 = make23450(r4);
      r15 = Reflect.apply(r10, r3, [r8]);
      r10 = void 0;
      r16 = r10;
      r8 = Reflect.construct(r11, [r15]);
      r8 = H.isObject(r8) ? r8 : r10;
      r5[2] = r8;
      r8 = H.globalValue("Array");
      r7 = r8.from;
      r10 = r2.current;
      r2 = r10.values;
      r2 = Reflect.apply(r2, r10, []);
      r8 = Reflect.apply(r7, r8, [r2]);
      r7 = r8.filter;
      r2 = make23451(r5);
      r2 = Reflect.apply(r7, r8, [r2]);
      r7 = make23452(r5);
      r5[3] = r7;
      r7 = [];
      r15 = r7;
      r14 = r3;
      r13 = 0;
      r13 = H.append(r15, r14, r13);
      r15 = r7;
      r14 = r2;
      r0 = H.append(r15, r14, r13);
      r0 = r7.length;
      if (!(r0)) {
        r0 = null;
        return r0;
      }
      r0 = r6[7];
      r3 = r0.jsx;
      r0 = r6[3];
      r2 = r0.View;
      r0 = {pointerEvents: "box-none", style: null, children: null};
      r6 = r6[22];
      r8 = r6.host;
      r6 = [];
      r6[0] = r8;
      r8 = {paddingTop: null};
      r10 = r9.top;
      r9 = 16;
      r9 = r10 + r9;
      r8.paddingTop = r9;
      r6[1] = r8;
      r0.style = r6;
      r6 = r7.map;
      r5 = make23453(r5);
      r5 = Reflect.apply(r6, r7, [r5]);
      r0.children = r5;
      r0 = Reflect.apply(r3, r4, [r2, r0]);
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F23443
  function make23443(env) {
    return H.capture(function fn23443() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r8 = env;
      r4 = env.p;
      r10 = r4[0];
      r9 = r4[1];
      r5 = r9[11];
      r2 = void 0;
      r5 = Reflect.apply(r10, r2, [r5]);
      r6 = r5.Gesture;
      r5 = r6.Pan;
      r7 = Reflect.apply(r5, r6, []);
      r6 = r7.onUpdate;
      r5 = r4[16];
      r12 = [];
      r12[0] = r5;
      r11 = r8[3];
      r12[1] = r11;
      r5 = H.scope(null);
      r5[0] = r2;
      r15 = r12;
      r13 = H.begin(r15);
      r12 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r12 = r13;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r14;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r3 = r16 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r15;
          r1 = r3;
        }
      }
      r5[0] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r5 = make36741(r5);
      r13 = [];
      r13[0] = r14;
      r5.__closure = r13;
      r0 = 3169242667660.0;
      r5.__workletHash = r0;
      r5.__initData = r12;
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r6.onEnd;
      r12 = r4[18];
      r7 = [];
      r7[0] = r12;
      r1 = r4[9];
      r7[1] = r1;
      r1 = r4[10];
      r7[2] = r1;
      r1 = r4[8];
      r7[3] = r1;
      r7[4] = r11;
      r11 = r4[5];
      r12 = r11.withTiming;
      r7[5] = r12;
      r1 = r4[11];
      r7[6] = r1;
      r1 = r4[12];
      r7[7] = r1;
      r12 = r4[17];
      r7[8] = r12;
      r11 = r11.runOnJS;
      r7[9] = r11;
      r9 = r9[12];
      r9 = Reflect.apply(r10, r2, [r9]);
      r9 = r9.dismissToast;
      r7[10] = r9;
      r8 = r8[0];
      r7[11] = r8;
      r1 = r4[13];
      r7[12] = r1;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r4[9] = r2;
      r4[10] = r2;
      r4[11] = r2;
      r21 = r7;
      r8 = H.begin(r21);
      r7 = r21;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r20 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r20 = void 0;
        r1 = r3;
        if (!(r3)) {
          r20 = r9;
          r1 = r3;
        }
      }
      r4[0] = r20;
      r19 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r19 = void 0;
        r1 = r3;
        if (!(r3)) {
          r19 = r9;
          r1 = r3;
        }
      }
      r4[1] = r19;
      r18 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r9;
          r1 = r3;
        }
      }
      r4[2] = r18;
      r17 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r9;
          r1 = r3;
        }
      }
      r4[3] = r17;
      r16 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r9;
          r1 = r3;
        }
      }
      r4[4] = r16;
      r15 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r9;
          r1 = r3;
        }
      }
      r4[5] = r15;
      r14 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r9;
          r1 = r3;
        }
      }
      r4[6] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r9;
          r1 = r3;
        }
      }
      r4[7] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r4[8] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r21;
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
      r4[9] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r21;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r22 = r8;
        r3 = r22 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[10] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r21 = step.value; } else { r8 = r21 = void 0; };
        r22 = r8;
        r3 = r22 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r21;
          r1 = r3;
        }
      }
      r4[11] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36742(r4);
      r8 = [];
      r8[0] = r20;
      r8[1] = r19;
      r8[2] = r18;
      r8[3] = r17;
      r8[4] = r16;
      r8[5] = r15;
      r8[6] = r14;
      r8[7] = r13;
      r8[8] = r12;
      r8[9] = r11;
      r8[10] = r10;
      r8[11] = r9;
      r4.__closure = r8;
      r0 = 2889830767544.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F23444
  function make23444(env) {
    return H.capture(function fn23444(arg1) {
      return arg1.button;
    }, env);
  }

  // F23445
  function make23445(env) {
    return H.capture(function fn23445(arg1) {
      const get_button = arg1.button;
      return !get_button;
    }, env);
  }

  // F23446
  function make23446(env) {
    return H.capture(function fn23446(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r12 = env;
      r10 = H.scope(env);
      r2 = arg1;
      r10[0] = r2;
      r3 = env.p;
      r8 = r3[7];
      r5 = r8.jsxs;
      r7 = r3[6];
      r4 = r7.default;
      r11 = " ";
      r0 = 0;
      r3 = arg2;
      r9 = r11;
      if (!(r3 === r0)) {
        r6 = r2.prefix;
        r1 = null;
        if (!(!(r6 == r1))) {
          r13 = r12[2];
          r3 = "misc.toast.or";
          r1 = void 0;
          r6 = Reflect.apply(r13, r1, [r3]);
        }
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r3 = r3.concat;
        r9 = Reflect.apply(r3, r11, [r6, r11]);
      }
      r3 = {children: null};
      r6 = [];
      r6[0] = r9;
      r9 = r8.jsx;
      r8 = r7.default;
      r7 = {suppressHighlighting: true, style: null, onPress: null, children: null};
      r11 = {color: null};
      r12 = r12[1];
      r12 = r12.primary;
      r11.color = r12;
      r7.style = r11;
      r10 = make32122(r10);
      r7.onPress = r10;
      r10 = r2.label;
      r7.children = r10;
      r1 = void 0;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.label;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F23447
  function make23447(env) {
    return H.capture(function fn23447(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[3];
      const get_Pressable = value2.Pressable;
      const value3 = {accessibilityRole: "button", onPress: null, style: null, children: null};
      value3.onPress = make32123(scope);
      const value4 = get_p[22];
      const get_actionButton = value4.actionButton;
      const value5 = [];
      value5[0] = get_actionButton;
      const value6 = {backgroundColor: null};
      const value7 = env[1];
      const get_text = value7.text;
      value6.backgroundColor = get_text;
      value5[1] = value6;
      value3.style = value5;
      const get_jsx2 = value.jsx;
      const value8 = get_p[6];
      const get_default = value8.default;
      const value9 = {style: null, children: null};
      const get_actionButtonText = value4.actionButtonText;
      const value10 = [];
      value10[0] = get_actionButtonText;
      const value11 = {color: null};
      const get_background = value7.background;
      value11.color = get_background;
      value10[1] = value11;
      value9.style = value10;
      const get_label = arg1.label;
      value9.children = get_label;
      const value12 = get_jsx2(get_default, value9);
      value3.children = value12;
      const get_label2 = arg1.label;
      return get_jsx(get_Pressable, value3, get_label2);
    }, env);
  }

  // F23448
  function make23448(env) {
    return H.capture(function fn23448(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F23449
  function make23449(env) {
    return H.capture(function fn23449(arg1) {
      const value = env[0];
      const get_current = value.current;
      const get_set = get_current.set;
      const get_id = arg1.id;
      return Reflect.apply(get_set, get_current, [get_id, arg1]);
    }, env);
  }

  // F23450
  function make23450(env) {
    return H.capture(function fn23450(arg1) {
      return arg1.id;
    }, env);
  }

  // F23451
  function make23451(env) {
    return H.capture(function fn23451(arg1) {
      const value = env[2];
      const get_has = value.has;
      const get_id = arg1.id;
      const value2 = Reflect.apply(get_has, value, [get_id]);
      return !value2;
    }, env);
  }

  // F23452 · drop
  function make23452(env) {
    return H.capture(function drop(arg1) {
    }, env);
  }

  // F23453
  function make23453(env) {
    return H.capture(function fn23453(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[21];
      const value3 = {toast: null, leaving: null, onGone: null};
      value3.toast = arg1;
      const value4 = env[2];
      const get_has = value4.has;
      const get_id = arg1.id;
      const value5 = Reflect.apply(get_has, value4, [get_id]);
      const value6 = !value5;
      value3.leaving = value6;
      value3.onGone = make32124(scope);
      const get_id2 = arg1.id;
      return get_jsx(value2, value3, get_id2);
    }, env);
  }

  // F32121 · ToastStackTsx4
  function make32121(env) {
    return H.capture(function ToastStackTsx4() {
      const value = {transform: null, opacity: null};
      const value2 = {translateY: null};
      const value3 = env[0];
      const get_value = value3.value;
      value2.translateY = get_value;
      const value4 = [];
      value4[0] = value2;
      value.transform = value4;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const get_value2 = value3.value;
      const value5 = -get_value2;
      const value6 = Reflect.apply(get_max, global_Math2, [0, value5]);
      const value7 = env[1];
      const value8 = value6 / value7;
      const get_85 = 0.85;
      const value9 = Reflect.apply(get_min, global_Math, [get_85, value8]);
      const value10 = 1 - value9;
      value.opacity = value10;
      return value;
    }, env);
  }

  // F32122 · onPress
  function make32122(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_dismissToast = value5.dismissToast;
      const get_p = env.p;
      const value6 = get_p[0];
      const get_id = value6.id;
      get_dismissToast(get_id);
      const value7 = env[0];
      const get_onPress = value7.onPress;
      Reflect.apply(get_onPress, value7, []);
      return void 0;
    }, env);
  }

  // F32123 · onPress
  function make32123(env) {
    return H.capture(function onPress() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_dismissToast = value5.dismissToast;
      const get_p = env.p;
      const value6 = get_p[0];
      const get_id = value6.id;
      get_dismissToast(get_id);
      const value7 = env[0];
      const get_onPress = value7.onPress;
      Reflect.apply(get_onPress, value7, []);
      return void 0;
    }, env);
  }

  // F32124 · onGone
  function make32124(env) {
    return H.capture(function onGone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r2 = r1[3];
      r3 = env;
      r3 = r3[0];
      r4 = r3.id;
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r2 = r1[0];
      r3 = r2.current;
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F36741 · ToastStackTsx1
  function make36741(env) {
    return H.capture(function ToastStackTsx1(arg1) {
      const value = env[0];
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const get_translationY = arg1.translationY;
      const value2 = Reflect.apply(get_min, global_Math, [0, get_translationY]);
      value.value = value2;
      return void 0;
    }, env);
  }

  // F36742 · ToastStackTsx3
  function make36742(env) {
    return H.capture(function ToastStackTsx3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r4 = env;
      r5 = arg1;
      r6 = r5.translationY;
      r6 = -r6;
      r7 = r4[0];
      r2 = r6 > r7;
      if (r2) {
        r7 = r5.velocityY;
        r5 = r4[1];
        r5 = -r5;
        r2 = r7 < r5;
      }
      r5 = r4[2];
      if (!(r6 > r5)) {
        if (!(r2)) {
          r6 = r4[3];
          r7 = r4[4];
          r5 = {duration: null};
          r8 = r4[11];
          r5.duration = r8;
          r0 = 0;
          r2 = void 0;
          r5 = Reflect.apply(r7, r2, [r0, r5]);
          r6.value = r5;
          return r2;
        }
      }
      r5 = r4[3];
      r8 = r4[4];
      r6 = r4[5];
      r7 = -r6;
      r6 = {duration: null};
      r9 = r4[6];
      r6.duration = r9;
      r10 = r4[7];
      r9 = [];
      r9[0] = r10;
      r10 = r4[8];
      r9[1] = r10;
      r10 = r4[9];
      r9[2] = r10;
      r4 = r4[10];
      r9[3] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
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
      r4[0] = r13;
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
      r4[1] = r12;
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
      r4[2] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r4 = make38920(r4);
      r10 = [];
      r10[0] = r13;
      r10[1] = r12;
      r10[2] = r11;
      r4.__closure = r10;
      r0 = 236407690127.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r8, r2, [r7, r6, r4]);
      r5.value = r4;
      return r2;
    }, env);
  }

  // F38920 · ToastStackTsx2
  function make38920(env) {
    return H.capture(function ToastStackTsx2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r3 = r1[0];
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = r1[2];
        r1 = r1.id;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1728(void 0);
};
