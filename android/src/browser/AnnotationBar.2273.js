// Metro 2273 · AnnotationBar
module.exports = function(H) {
  // F2274
  function make2274(env) {
    return H.capture(function module2273(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = H.scope(env);
      r11 = metroRequire;
      r5[0] = r11;
      r6 = exports;
      r10 = dependencies;
      r5[1] = r10;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r6, r7, r4]);
      r4 = make15970(r5);
      r6.AnnotationHint = r4;
      r4 = make15971(r5);
      r6.default = r4;
      r4 = r10[0];
      r1 = void 0;
      r7 = Reflect.apply(r11, r1, [r4]);
      r6 = r7.default;
      r4 = r10[1];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[2] = r4;
      r4 = r10[2];
      r9 = Reflect.apply(r11, r1, [r4]);
      r5[3] = r9;
      r4 = r10[0];
      r7 = Reflect.apply(r11, r1, [r4]);
      r6 = r7.default;
      r4 = r10[3];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[4] = r4;
      r4 = r10[4];
      r7 = Reflect.apply(r11, r1, [r4]);
      r6 = r7.default;
      r4 = r10[5];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[5] = r4;
      r4 = r10[4];
      r7 = Reflect.apply(r11, r1, [r4]);
      r6 = r7.default;
      r4 = r10[6];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[6] = r4;
      r4 = r10[4];
      r7 = Reflect.apply(r11, r1, [r4]);
      r6 = r7.default;
      r4 = r10[7];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[7] = r4;
      r4 = r10[8];
      r4 = Reflect.apply(r11, r1, [r4]);
      r5[8] = r4;
      r0 = 200;
      r5[9] = r0;
      r6 = [];
      r4 = {code: "(function cardLift_AnnotationBarTsx1(keyboardHeight,bottomInset){let[CARD_BOTTOM]=this.__closure;if(keyboardHeight<=0)return 0;return Math.max(0,keyboardHeight+bottomInset-CARD_BOTTOM);})"};
      r6[0] = r4;
      r0 = 8;
      r6[1] = r0;
      r4 = H.scope(env);
      r4[0] = r1;
      r12 = r6;
      r7 = H.begin(r12);
      r6 = r12;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r8;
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
      r4[0] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r4 = make26440(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 10306790242307.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[10] = r4;
      r4 = {code: "(function AnnotationBarTsx2(){let[harmonyKeyboard,eventKeyboardHeight,keyboard,cardLift,bottomInset,KeyboardState,reduceMotion,withTiming,KEYBOARD_TRANSITION_MS]=this.__closure;const keyboardHeight=harmonyKeyboard?eventKeyboardHeight.value:keyboard.height.value;const lift=cardLift(keyboardHeight,bottomInset);const target=keyboard.state.value===KeyboardState.CLOSING?0:lift;const y=reduceMotion===false?withTiming(-target,{duration:KEYBOARD_TRANSITION_MS}):-target;return{transform:[{translateY:y}]};})"};
      r5[11] = r4;
      r7 = r9.StyleSheet;
      r6 = r7.create;
      r4 = {hint: null, hintText: null, card: null, head: null, chip: null, chipText: null, selector: null, snippet: null, snippetText: null, input: null, foot: null, note: null, button: null, outline: null, buttonText: null};
      r8 = {position: "absolute", left: 12, right: 12, bottom: 12, alignItems: "center", paddingHorizontal: 12, paddingVertical: 8, borderWidth: null, borderRadius: 10, borderCurve: "continuous", elevation: 4, shadowColor: null, shadowOffset: null, shadowOpacity: 0.18, shadowRadius: 6};
      r12 = r9.StyleSheet;
      r12 = r12.hairlineWidth;
      r8.borderWidth = r12;
      r12 = r10[16];
      r12 = Reflect.apply(r11, r1, [r12]);
      r12 = r12.ink;
      r12 = r12.shadow;
      r8.shadowColor = r12;
      r12 = {width: 0, height: 2};
      r8.shadowOffset = r12;
      r4.hint = r8;
      r8 = {fontSize: 12};
      r4.hintText = r8;
      r8 = {position: "absolute", left: 8, right: 8, bottom: 8, gap: 8, padding: 10, borderWidth: null, borderRadius: 12, borderCurve: "continuous", elevation: 8, shadowColor: null, shadowOffset: null, shadowOpacity: 0.22, shadowRadius: 10};
      r12 = r9.StyleSheet;
      r12 = r12.hairlineWidth;
      r8.borderWidth = r12;
      r10 = r10[16];
      r10 = Reflect.apply(r11, r1, [r10]);
      r10 = r10.ink;
      r10 = r10.shadow;
      r8.shadowColor = r10;
      r10 = {width: 0, height: 3};
      r8.shadowOffset = r10;
      r4.card = r8;
      r8 = {flexDirection: "row", alignItems: "center", gap: 8};
      r4.head = r8;
      r8 = {maxWidth: "45%", paddingHorizontal: 6, paddingVertical: 2, borderWidth: null, borderRadius: 5, borderCurve: "continuous"};
      r10 = r9.StyleSheet;
      r10 = r10.hairlineWidth;
      r8.borderWidth = r10;
      r4.chip = r8;
      r8 = {fontSize: 11, fontWeight: "600"};
      r4.chipText = r8;
      r8 = {flex: 1, fontSize: 10};
      r4.selector = r8;
      r8 = {borderLeftWidth: 2, borderRadius: 6, borderCurve: "continuous", paddingHorizontal: 8, paddingVertical: 6};
      r4.snippet = r8;
      r8 = {fontSize: 12, lineHeight: 17};
      r4.snippetText = r8;
      r8 = {minHeight: 44, maxHeight: 88, paddingHorizontal: 8, paddingVertical: 8, borderRadius: 8, borderCurve: "continuous", fontSize: 13, textAlignVertical: "top"};
      r4.input = r8;
      r8 = {flexDirection: "row", alignItems: "center", gap: 8};
      r4.foot = r8;
      r8 = {flex: 1, fontSize: 10, lineHeight: 14};
      r4.note = r8;
      r8 = {minHeight: 38, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderCurve: "continuous", justifyContent: "center"};
      r4.button = r8;
      r8 = {borderWidth: null};
      r9 = r9.StyleSheet;
      r9 = r9.hairlineWidth;
      r8.borderWidth = r9;
      r4.outline = r8;
      r8 = {fontSize: 12, fontWeight: "600"};
      r4.buttonText = r8;
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[12] = r4;
      return r1;
    }, env);
  }

  // F15970 · AnnotationHint
  function make15970(env) {
    return H.capture(function AnnotationHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r12 = H.scope(env);
            r14 = r5[0];
            r8 = r5[1];
            r4 = r8[9];
            r1 = void 0;
            r4 = Reflect.apply(r14, r1, [r4]);
            r4 = r4.c;
            r0 = 19;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r8[10];
            r4 = Reflect.apply(r14, r1, [r4]);
            r4 = r4.useT;
            r7 = Reflect.apply(r4, r1, []);
            r4 = r8[11];
            r4 = Reflect.apply(r14, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r4 = r4.colors;
            r9 = r5[2];
            r13 = r9.useSyncExternalStore;
            r10 = r8[12];
            r10 = Reflect.apply(r14, r1, [r10]);
            r11 = r10.subscribeAnnotation;
            r10 = r8[12];
            r10 = Reflect.apply(r14, r1, [r10]);
            r10 = r10.getAnnotation;
            r8 = r8[12];
            r8 = Reflect.apply(r14, r1, [r8]);
            r8 = r8.getAnnotation;
            r8 = Reflect.apply(r13, r1, [r11, r10, r8]);
            r12[0] = r8;
            r11 = r6[0];
            r10 = r8.notice;
            if (!(r11 === r10)) { block = 169; continue; }
            r11 = r6[1];
            r10 = r6[2];
            block = 220; continue;
          case 169:
            r12 = make26435(r12);
            r14 = r8.notice;
            r13 = [];
            r13[0] = r14;
            r14 = r8.notice;
            r0 = 0;
            r6[r0] = r14;
            r0 = 1;
            r6[r0] = r12;
            r0 = 2;
            r6[r0] = r13;
            r10 = r13;
            r11 = r12;
          case 220:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r1, [r11, r10]);
            r10 = r8.notice;
            r9 = "sent";
            r3 = r10 === r9;
            if (r3) { block = 273; continue; }
            r9 = r8.annotating;
            if (!r9) { block = 269; continue; }
            r8 = r8.pick;
            r2 = null;
            if (r8 === r2) { block = 273; continue; }
          case 269:
            r2 = null;
            return r2;
          case 273:
            r9 = r6[3];
            r8 = r4.border;
            if (!(r9 === r8)) { block = 329; continue; }
            r9 = r6[4];
            r8 = r4.primary;
            if (!(r9 === r8)) { block = 329; continue; }
            r9 = r6[5];
            r8 = r4.surface;
            if (!(r9 === r8)) { block = 329; continue; }
            r8 = r6[6];
            if (!(r8 === r3)) { block = 329; continue; }
            r8 = r6[7];
            block = 456; continue;
          case 329:
            r9 = r5[12];
            r10 = r9.hint;
            r9 = [];
            r9[0] = r10;
            r11 = {backgroundColor: null, borderColor: null};
            if (r3) { block = 378; continue; }
            r10 = r4.primary;
            r11.backgroundColor = r10;
            r10 = r4.primary;
            r11.borderColor = r10;
            r10 = r11;
            block = 399; continue;
          case 378:
            r12 = r4.surface;
            r11.backgroundColor = r12;
            r12 = r4.border;
            r11.borderColor = r12;
            r10 = r11;
          case 399:
            r9[1] = r10;
            r10 = r4.border;
            r0 = 3;
            r6[r0] = r10;
            r10 = r4.primary;
            r0 = 4;
            r6[r0] = r10;
            r10 = r4.surface;
            r0 = 5;
            r6[r0] = r10;
            r0 = 6;
            r6[r0] = r3;
            r0 = 7;
            r6[r0] = r9;
            r8 = r9;
          case 456:
            if (r3) { block = 467; continue; }
            r9 = r4.white;
            block = 472; continue;
          case 467:
            r9 = r4.text;
          case 472:
            r4 = r6[8];
            if (!(r4 === r9)) { block = 486; continue; }
            r10 = r6[9];
            block = 535; continue;
          case 486:
            r4 = r5[12];
            r11 = r4.hintText;
            r4 = [];
            r4[0] = r11;
            r11 = {color: null};
            r11.color = r9;
            r4[1] = r11;
            r0 = 8;
            r6[r0] = r9;
            r0 = 9;
            r6[r0] = r4;
            r10 = r4;
          case 535:
            r4 = r6[10];
            if (!(r4 === r3)) { block = 557; continue; }
            r4 = r6[11];
            if (!(r4 === r7)) { block = 557; continue; }
            r9 = r6[12];
            block = 604; continue;
          case 557:
            if (r3) { block = 571; continue; }
            r4 = "browser.annotate.hint";
            r4 = Reflect.apply(r7, r1, [r4]);
            block = 580; continue;
          case 571:
            r11 = "previewBrowser.sent";
            r4 = Reflect.apply(r7, r1, [r11]);
          case 580:
            r0 = 10;
            r6[r0] = r3;
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r4;
            r9 = r4;
          case 604:
            r4 = r6[13];
            if (!(r4 === r10)) { block = 626; continue; }
            r4 = r6[14];
            if (!(r4 === r9)) { block = 626; continue; }
            r7 = r6[15];
            block = 688; continue;
          case 626:
            r4 = r5[8];
            r12 = r4.jsx;
            r4 = r5[5];
            r11 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r10;
            r4.children = r9;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 13;
            r6[r0] = r10;
            r0 = 14;
            r6[r0] = r9;
            r0 = 15;
            r6[r0] = r4;
            r7 = r4;
          case 688:
            r4 = r6[16];
            if (!(r4 === r8)) { block = 710; continue; }
            r4 = r6[17];
            if (!(r4 === r7)) { block = 710; continue; }
            r4 = r6[18];
            block = 776; continue;
          case 710:
            r9 = r5[8];
            r10 = r9.jsx;
            r5 = r5[3];
            r9 = r5.View;
            r5 = {pointerEvents: "none", accessibilityRole: "alert", accessibilityLiveRegion: "polite", style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 16;
            r6[r0] = r8;
            r0 = 17;
            r6[r0] = r7;
            r0 = 18;
            r6[r0] = r5;
            r4 = r5;
          case 776:
            return r4;
        }
      }
    }, env);
  }

  // F15971 · AnnotationBar
  function make15971(env) {
    return H.capture(function AnnotationBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r32 = r16[0];
            r31 = r16[1];
            r7 = r31[9];
            r3 = void 0;
            r7 = Reflect.apply(r32, r3, [r7]);
            r7 = r7.c;
            r0 = 128;
            r9 = Reflect.apply(r7, r3, [r0]);
            r7 = arg1;
            r7 = r7.bottomInset;
            r0 = 0;
            r24 = 0;
            if (r7 === r3) { block = 55; continue; }
            r24 = r7;
          case 55:
            r13 = H.scope(env);
            r7 = r31[10];
            r7 = Reflect.apply(r32, r3, [r7]);
            r7 = r7.useT;
            r10 = Reflect.apply(r7, r3, []);
            r13[0] = r10;
            r7 = r31[11];
            r7 = Reflect.apply(r32, r3, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r3, []);
            r7 = r7.colors;
            r8 = r31[13];
            r8 = Reflect.apply(r32, r3, [r8]);
            r8 = r8.useReduceMotionPreference;
            r22 = Reflect.apply(r8, r3, []);
            r14 = r16[2];
            r15 = r14.useSyncExternalStore;
            r8 = r31[12];
            r8 = Reflect.apply(r32, r3, [r8]);
            r12 = r8.subscribeAnnotation;
            r8 = r31[12];
            r8 = Reflect.apply(r32, r3, [r8]);
            r11 = r8.getAnnotation;
            r8 = r31[12];
            r8 = Reflect.apply(r32, r3, [r8]);
            r8 = r8.getAnnotation;
            r26 = Reflect.apply(r15, r3, [r12, r11, r8]);
            r8 = r14.useState;
            r6 = null;
            r11 = Reflect.apply(r8, r3, [r6]);
            r12 = r11;
            r8 = H.begin(r12);
            r11 = r12;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r15 = r8;
            r5 = r15 === r3;
            r18 = void 0;
            if (r5) { block = 224; continue; }
            r18 = r11;
          case 224:
            r11 = void 0;
            if (r5) { block = 254; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r15 = r8;
            r2 = r15 === r3;
            r11 = void 0;
            r5 = r2;
            if (r2) { block = 254; continue; }
            r11 = r12;
            r5 = r2;
          case 254:
            r13[1] = r11;
            if (r5) { block = 264; continue; }
            H.close(r8, false);
          case 264:
            r19 = r26.pick;
            r13[2] = r19;
            r12 = r9[0];
            r11 = globalThis;
            r15 = H.globalValue("Symbol");
            r8 = r15.for;
            r23 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r8, r15, [r23]);
            if (r12 === r8) { block = 310; continue; }
            r12 = r9[0];
            block = 336; continue;
          case 310:
            r8 = r31[14];
            r8 = Reflect.apply(r32, r3, [r8]);
            r8 = r8.hasPreviewAnnotationSink;
            r8 = Reflect.apply(r8, r3, []);
            r9[r0] = r8;
            r12 = r8;
          case 336:
            r15 = r9[1];
            r8 = r26.comment;
            if (!(r15 === r8)) { block = 378; continue; }
            r15 = r9[2];
            r5 = r19 == r6;
            r8 = void 0;
            if (r5) { block = 368; continue; }
            r8 = r19.text;
          case 368:
            if (!(r15 === r8)) { block = 378; continue; }
            r17 = r9[3];
            block = 464; continue;
          case 378:
            r15 = r26.comment;
            r8 = r15.trim;
            r8 = Reflect.apply(r8, r15, []);
            if (r8) { block = 413; continue; }
            r5 = r19 == r6;
            r15 = void 0;
            if (r5) { block = 410; continue; }
            r15 = r19.text;
          case 410:
            r8 = r15;
          case 413:
            if (r8) { block = 420; continue; }
            r8 = "";
          case 420:
            r15 = r26.comment;
            r1 = 1;
            r9[r1] = r15;
            r5 = r19 == r6;
            r15 = void 0;
            if (r5) { block = 447; continue; }
            r15 = r19.text;
          case 447:
            r1 = 2;
            r9[r1] = r15;
            r1 = 3;
            r9[r1] = r8;
            r17 = r8;
          case 464:
            r8 = r9[4];
            if (!(r8 === r17)) { block = 478; continue; }
            r15 = r9[5];
            block = 504; continue;
          case 478:
            r8 = r17.trim;
            r8 = Reflect.apply(r8, r17, []);
            r1 = 4;
            r9[r1] = r17;
            r1 = 5;
            r9[r1] = r8;
            r15 = r8;
          case 504:
            r13[3] = r15;
            r17 = r12;
            if (!r17) { block = 523; continue; }
            r8 = r15.length;
            r17 = r8 > r0;
          case 523:
            r20 = r9[6];
            r21 = H.globalValue("Symbol");
            r8 = r21.for;
            r8 = Reflect.apply(r8, r21, [r23]);
            if (r20 === r8) { block = 553; continue; }
            r21 = r9[6];
            block = 568; continue;
          case 553:
            r8 = make26436(r13);
            r1 = 6;
            r9[r1] = r8;
            r21 = r8;
          case 568:
            r8 = r9[7];
            if (!(r8 === r19)) { block = 582; continue; }
            r20 = r9[8];
            block = 607; continue;
          case 582:
            r8 = [];
            r8[0] = r19;
            r1 = 7;
            r9[r1] = r19;
            r1 = 8;
            r9[r1] = r8;
            r20 = r8;
          case 607:
            r8 = r14.useEffect;
            r8 = Reflect.apply(r8, r3, [r21, r20]);
            r8 = r16[4];
            r20 = r8.useAnimatedKeyboard;
            r20 = Reflect.apply(r20, r3, []);
            r21 = r8.useSharedValue;
            r25 = Reflect.apply(r21, r3, [r0]);
            r13[4] = r25;
            r27 = r9[9];
            r28 = H.globalValue("Symbol");
            r21 = r28.for;
            r21 = Reflect.apply(r21, r28, [r23]);
            if (r27 === r21) { block = 676; continue; }
            r27 = r9[9];
            block = 710; continue;
          case 676:
            r21 = r31[15];
            r21 = Reflect.apply(r32, r3, [r21]);
            r28 = r21.runtimePlatform;
            r21 = "android";
            r21 = Reflect.apply(r28, r3, [r21]);
            r1 = 9;
            r9[r1] = r21;
            r27 = r21;
          case 710:
            r21 = "harmony";
            r5 = r27 === r21;
            r13[5] = r5;
            r21 = r9[10];
            if (!(r21 === r25)) { block = 742; continue; }
            r27 = r9[11];
            r21 = r9[12];
            block = 786; continue;
          case 742:
            r28 = make26437(r13);
            r29 = [];
            r29[0] = r25;
            r29[1] = r5;
            r1 = 10;
            r9[r1] = r25;
            r1 = 11;
            r9[r1] = r28;
            r1 = 12;
            r9[r1] = r29;
            r21 = r29;
            r27 = r28;
          case 786:
            r14 = r14.useEffect;
            r14 = Reflect.apply(r14, r3, [r27, r21]);
            r21 = r8.useAnimatedStyle;
            r27 = r16[11];
            r14 = [];
            r14[0] = r27;
            r14[1] = r5;
            r14[2] = r25;
            r14[3] = r20;
            r20 = r16[10];
            r14[4] = r20;
            r14[5] = r24;
            r20 = r8.KeyboardState;
            r14[6] = r20;
            r14[7] = r22;
            r20 = r8.withTiming;
            r14[8] = r20;
            r2 = r16[9];
            r14[9] = r2;
            r20 = H.scope(null);
            r20[0] = r3;
            r20[1] = r3;
            r20[2] = r3;
            r20[3] = r3;
            r20[4] = r3;
            r20[5] = r3;
            r20[6] = r3;
            r20[7] = r3;
            r20[8] = r3;
            r38 = r14;
            r25 = H.begin(r38);
            r14 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r14 = r25;
            r2 = r14 === r3;
            r14 = void 0;
            if (r2) { block = 941; continue; }
            r14 = r27;
          case 941:
            r37 = void 0;
            if (r2) { block = 974; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r4 = r28 === r3;
            r37 = void 0;
            r2 = r4;
            if (r4) { block = 974; continue; }
            r37 = r27;
            r2 = r4;
          case 974:
            r20[0] = r37;
            r36 = void 0;
            if (r2) { block = 1011; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r4 = r28 === r3;
            r36 = void 0;
            r2 = r4;
            if (r4) { block = 1011; continue; }
            r36 = r27;
            r2 = r4;
          case 1011:
            r20[1] = r36;
            r35 = void 0;
            if (r2) { block = 1048; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r4 = r28 === r3;
            r35 = void 0;
            r2 = r4;
            if (r4) { block = 1048; continue; }
            r35 = r27;
            r2 = r4;
          case 1048:
            r20[2] = r35;
            r34 = void 0;
            if (r2) { block = 1085; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r4 = r28 === r3;
            r34 = void 0;
            r2 = r4;
            if (r4) { block = 1085; continue; }
            r34 = r27;
            r2 = r4;
          case 1085:
            r20[3] = r34;
            r33 = void 0;
            if (r2) { block = 1122; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r4 = r28 === r3;
            r33 = void 0;
            r2 = r4;
            if (r4) { block = 1122; continue; }
            r33 = r27;
            r2 = r4;
          case 1122:
            r20[4] = r33;
            r30 = void 0;
            if (r2) { block = 1159; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r4 = r28 === r3;
            r30 = void 0;
            r2 = r4;
            if (r4) { block = 1159; continue; }
            r30 = r27;
            r2 = r4;
          case 1159:
            r20[5] = r30;
            r29 = void 0;
            if (r2) { block = 1196; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r28 = r25;
            r4 = r28 === r3;
            r29 = void 0;
            r2 = r4;
            if (r4) { block = 1196; continue; }
            r29 = r27;
            r2 = r4;
          case 1196:
            r20[6] = r29;
            r28 = void 0;
            if (r2) { block = 1233; continue; }
            r27 = r38;
            step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
            r39 = r25;
            r4 = r39 === r3;
            r28 = void 0;
            r2 = r4;
            if (r4) { block = 1233; continue; }
            r28 = r27;
            r2 = r4;
          case 1233:
            r20[7] = r28;
            r27 = void 0;
            if (r2) { block = 1267; continue; }
            step = H.next(r25); if (step) { r38 = step.value; } else { r25 = r38 = void 0; };
            r39 = r25;
            r4 = r39 === r3;
            r27 = void 0;
            r2 = r4;
            if (r4) { block = 1267; continue; }
            r27 = r38;
            r2 = r4;
          case 1267:
            r20[8] = r27;
            if (r2) { block = 1277; continue; }
            H.close(r25, false);
          case 1277:
            r20 = make33746(r20);
            r25 = [];
            r25[0] = r37;
            r25[1] = r36;
            r25[2] = r35;
            r25[3] = r34;
            r25[4] = r33;
            r25[5] = r30;
            r25[6] = r29;
            r25[7] = r28;
            r25[8] = r27;
            r20.__closure = r25;
            r1 = 2942194641918.0;
            r20.__workletHash = r1;
            r20.__initData = r14;
            r14 = [];
            r14[0] = r24;
            r14[1] = r22;
            r14[2] = r5;
            r14 = Reflect.apply(r21, r3, [r20, r14]);
            r21 = r9[13];
            r22 = H.globalValue("Symbol");
            r20 = r22.for;
            r20 = Reflect.apply(r20, r22, [r23]);
            if (r21 === r20) { block = 1402; continue; }
            r27 = r9[13];
            block = 1417; continue;
          case 1402:
            r20 = make26438(r13);
            r1 = 13;
            r9[r1] = r20;
            r27 = r20;
          case 1417:
            r20 = r9[14];
            if (!(r20 === r15)) { block = 1447; continue; }
            r20 = r9[15];
            if (!(r20 === r19)) { block = 1447; continue; }
            r20 = r9[16];
            if (!(r20 === r10)) { block = 1447; continue; }
            r23 = r9[17];
            block = 1483; continue;
          case 1447:
            r13 = make26439(r13);
            r1 = 14;
            r9[r1] = r15;
            r1 = 15;
            r9[r1] = r19;
            r1 = 16;
            r9[r1] = r10;
            r1 = 17;
            r9[r1] = r13;
            r23 = r13;
          case 1483:
            if (r19 === r6) { block = 4870; continue; }
            r13 = r9[18];
            if (!(r13 === r17)) { block = 1520; continue; }
            r13 = r9[19];
            if (!(r13 === r18)) { block = 1520; continue; }
            r13 = r9[20];
            if (!(r13 === r10)) { block = 1520; continue; }
            r22 = r9[21];
            block = 1592; continue;
          case 1520:
            if (r12) { block = 1534; continue; }
            r12 = "browser.annotate.needChat";
            r12 = Reflect.apply(r10, r3, [r12]);
            block = 1561; continue;
          case 1534:
            r13 = r18;
            if (!(r13 == r6)) { block = 1558; continue; }
            r15 = null;
            if (r17) { block = 1555; continue; }
            r20 = "browser.annotate.placeholder";
            r15 = Reflect.apply(r10, r3, [r20]);
          case 1555:
            r13 = r15;
          case 1558:
            r12 = r13;
          case 1561:
            r1 = 18;
            r9[r1] = r17;
            r1 = 19;
            r9[r1] = r18;
            r1 = 20;
            r9[r1] = r10;
            r1 = 21;
            r9[r1] = r12;
            r22 = r12;
          case 1592:
            r13 = r9[22];
            r12 = r7.border;
            if (!(r13 === r12)) { block = 1624; continue; }
            r13 = r9[23];
            r12 = r7.surface;
            if (!(r13 === r12)) { block = 1624; continue; }
            r13 = r9[24];
            block = 1682; continue;
          case 1624:
            r12 = {backgroundColor: null, borderColor: null};
            r15 = r7.surface;
            r12.backgroundColor = r15;
            r15 = r7.border;
            r12.borderColor = r15;
            r15 = r7.border;
            r1 = 22;
            r9[r1] = r15;
            r15 = r7.surface;
            r1 = 23;
            r9[r1] = r15;
            r1 = 24;
            r9[r1] = r12;
            r13 = r12;
          case 1682:
            r12 = r9[25];
            if (!(r12 === r14)) { block = 1704; continue; }
            r12 = r9[26];
            if (!(r12 === r13)) { block = 1704; continue; }
            r15 = r9[27];
            block = 1753; continue;
          case 1704:
            r12 = r16[12];
            r20 = r12.card;
            r12 = [];
            r12[0] = r20;
            r12[1] = r14;
            r12[2] = r13;
            r1 = 25;
            r9[r1] = r14;
            r1 = 26;
            r9[r1] = r13;
            r1 = 27;
            r9[r1] = r12;
            r15 = r12;
          case 1753:
            r20 = r19.label;
            r12 = r9[28];
            if (!(r12 === r10)) { block = 1772; continue; }
            r14 = r9[29];
            block = 1798; continue;
          case 1772:
            r12 = "browser.annotate.placeholder";
            r12 = Reflect.apply(r10, r3, [r12]);
            r1 = 28;
            r9[r1] = r10;
            r1 = 29;
            r9[r1] = r12;
            r14 = r12;
          case 1798:
            r11 = H.globalValue("HermesInternal");
            r13 = r11.concat;
            r12 = " ";
            r11 = "";
            r14 = Reflect.apply(r13, r11, [r20, r12, r14]);
            r12 = r9[30];
            r11 = r7.primary;
            if (!(r12 === r11)) { block = 1843; continue; }
            r13 = r9[31];
            block = 1902; continue;
          case 1843:
            r11 = r16[12];
            r12 = r11.chip;
            r11 = [];
            r11[0] = r12;
            r12 = {borderColor: null};
            r20 = r7.primary;
            r12.borderColor = r20;
            r11[1] = r12;
            r12 = r7.primary;
            r1 = 30;
            r9[r1] = r12;
            r1 = 31;
            r9[r1] = r11;
            r13 = r11;
          case 1902:
            r12 = r9[32];
            r11 = r7.primary;
            if (!(r12 === r11)) { block = 1921; continue; }
            r20 = r9[33];
            block = 1980; continue;
          case 1921:
            r11 = r16[12];
            r12 = r11.chipText;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r21 = r7.primary;
            r12.color = r21;
            r11[1] = r12;
            r12 = r7.primary;
            r1 = 32;
            r9[r1] = r12;
            r1 = 33;
            r9[r1] = r11;
            r20 = r11;
          case 1980:
            r12 = r9[34];
            r11 = r19.label;
            if (!(r12 === r11)) { block = 2007; continue; }
            r11 = r9[35];
            if (!(r11 === r20)) { block = 2007; continue; }
            r12 = r9[36];
            block = 2083; continue;
          case 2007:
            r11 = r16[8];
            r24 = r11.jsx;
            r11 = r16[5];
            r21 = r11.default;
            r11 = {numberOfLines: 1, style: null, children: null};
            r11.style = r20;
            r25 = r19.label;
            r11.children = r25;
            r11 = Reflect.apply(r24, r3, [r21, r11]);
            r21 = r19.label;
            r1 = 34;
            r9[r1] = r21;
            r1 = 35;
            r9[r1] = r20;
            r1 = 36;
            r9[r1] = r11;
            r12 = r11;
          case 2083:
            r20 = r9[37];
            r11 = r19.label;
            if (!(r20 === r11)) { block = 2118; continue; }
            r11 = r9[38];
            if (!(r11 === r13)) { block = 2118; continue; }
            r11 = r9[39];
            if (!(r11 === r12)) { block = 2118; continue; }
            r20 = r9[40];
            block = 2205; continue;
          case 2118:
            r11 = r16[8];
            r24 = r11.jsx;
            r11 = r16[3];
            r21 = r11.View;
            r11 = {accessible: true, accessibilityLabel: null, style: null, children: null};
            r25 = r19.label;
            r11.accessibilityLabel = r25;
            r11.style = r13;
            r11.children = r12;
            r11 = Reflect.apply(r24, r3, [r21, r11]);
            r21 = r19.label;
            r1 = 37;
            r9[r1] = r21;
            r1 = 38;
            r9[r1] = r13;
            r1 = 39;
            r9[r1] = r12;
            r1 = 40;
            r9[r1] = r11;
            r20 = r11;
          case 2205:
            r12 = r9[41];
            r11 = r7.textMuted;
            if (!(r12 === r11)) { block = 2224; continue; }
            r13 = r9[42];
            block = 2283; continue;
          case 2224:
            r11 = r16[12];
            r12 = r11.selector;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r21 = r7.textMuted;
            r12.color = r21;
            r11[1] = r12;
            r12 = r7.textMuted;
            r1 = 41;
            r9[r1] = r12;
            r1 = 42;
            r9[r1] = r11;
            r13 = r11;
          case 2283:
            r12 = r9[43];
            r11 = r19.selector;
            if (!(r12 === r11)) { block = 2311; continue; }
            r11 = r9[44];
            if (!(r11 === r13)) { block = 2311; continue; }
            r12 = r9[45];
            block = 2389; continue;
          case 2311:
            r11 = r16[8];
            r24 = r11.jsx;
            r11 = r16[5];
            r21 = r11.default;
            r11 = {numberOfLines: 1, style: null, children: null};
            r11.style = r13;
            r25 = r19.selector;
            r11.children = r25;
            r11 = Reflect.apply(r24, r3, [r21, r11]);
            r21 = r19.selector;
            r1 = 43;
            r9[r1] = r21;
            r1 = 44;
            r9[r1] = r13;
            r1 = 45;
            r9[r1] = r11;
            r12 = r11;
          case 2389:
            r11 = r9[46];
            if (!(r11 === r20)) { block = 2411; continue; }
            r11 = r9[47];
            if (!(r11 === r12)) { block = 2411; continue; }
            r13 = r9[48];
            block = 2495; continue;
          case 2411:
            r11 = r16[8];
            r24 = r11.jsxs;
            r11 = r16[3];
            r21 = r11.View;
            r11 = {style: null, children: null};
            r25 = r16[12];
            r25 = r25.head;
            r11.style = r25;
            r25 = [];
            r25[0] = r20;
            r25[1] = r12;
            r11.children = r25;
            r11 = Reflect.apply(r24, r3, [r21, r11]);
            r1 = 46;
            r9[r1] = r20;
            r1 = 47;
            r9[r1] = r12;
            r1 = 48;
            r9[r1] = r11;
            r13 = r11;
          case 2495:
            r12 = r9[49];
            r11 = r7.inputBg;
            if (!(r12 === r11)) { block = 2557; continue; }
            r12 = r9[50];
            r11 = r7.primary;
            if (!(r12 === r11)) { block = 2557; continue; }
            r12 = r9[51];
            r11 = r7.text;
            if (!(r12 === r11)) { block = 2557; continue; }
            r12 = r9[52];
            r11 = r19.text;
            if (!(r12 === r11)) { block = 2557; continue; }
            r12 = r9[53];
            block = 2797; continue;
          case 2557:
            r11 = r19.text;
            r11 = r11.length;
            r11 = r11 > r0;
            if (!r11) { block = 2738; continue; }
            r25 = r16[8];
            r24 = r25.jsx;
            r20 = r16[3];
            r21 = r20.View;
            r20 = {style: null, children: null};
            r30 = r16[12];
            r29 = r30.snippet;
            r28 = [];
            r28[0] = r29;
            r29 = {borderLeftColor: null, backgroundColor: null};
            r33 = r7.primary;
            r29.borderLeftColor = r33;
            r33 = r7.inputBg;
            r29.backgroundColor = r33;
            r28[1] = r29;
            r20.style = r28;
            r29 = r25.jsx;
            r25 = r16[5];
            r28 = r25.default;
            r25 = {numberOfLines: 2, style: null, children: null};
            r33 = r30.snippetText;
            r30 = [];
            r30[0] = r33;
            r33 = {color: null};
            r34 = r7.text;
            r33.color = r34;
            r30[1] = r33;
            r25.style = r30;
            r30 = r19.text;
            r25.children = r30;
            r25 = Reflect.apply(r29, r3, [r28, r25]);
            r20.children = r25;
            r11 = Reflect.apply(r24, r3, [r21, r20]);
          case 2738:
            r20 = r7.inputBg;
            r0 = 49;
            r9[r0] = r20;
            r20 = r7.primary;
            r0 = 50;
            r9[r0] = r20;
            r20 = r7.text;
            r0 = 51;
            r9[r0] = r20;
            r19 = r19.text;
            r0 = 52;
            r9[r0] = r19;
            r0 = 53;
            r9[r0] = r11;
            r12 = r11;
          case 2797:
            r19 = r9[54];
            r11 = r7.inputBg;
            if (!(r19 === r11)) { block = 2830; continue; }
            r19 = r9[55];
            r11 = r7.text;
            if (!(r19 === r11)) { block = 2830; continue; }
            r25 = r9[56];
            block = 2912; continue;
          case 2830:
            r11 = r16[12];
            r19 = r11.input;
            r11 = [];
            r11[0] = r19;
            r19 = {color: null, backgroundColor: null};
            r20 = r7.text;
            r19.color = r20;
            r20 = r7.inputBg;
            r19.backgroundColor = r20;
            r11[1] = r19;
            r19 = r7.inputBg;
            r0 = 54;
            r9[r0] = r19;
            r19 = r7.text;
            r0 = 55;
            r9[r0] = r19;
            r0 = 56;
            r9[r0] = r11;
            r25 = r11;
          case 2912:
            r33 = r26.comment;
            r11 = r9[57];
            if (!(r11 === r10)) { block = 2932; continue; }
            r24 = r9[58];
            block = 2958; continue;
          case 2932:
            r11 = "browser.annotate.placeholder";
            r11 = Reflect.apply(r10, r3, [r11]);
            r0 = 57;
            r9[r0] = r10;
            r0 = 58;
            r9[r0] = r11;
            r24 = r11;
          case 2958:
            r30 = r7.placeholder;
            r11 = r9[59];
            if (!(r11 === r10)) { block = 2977; continue; }
            r21 = r9[60];
            block = 3003; continue;
          case 2977:
            r11 = "browser.annotate.placeholder";
            r11 = Reflect.apply(r10, r3, [r11]);
            r0 = 59;
            r9[r0] = r10;
            r0 = 60;
            r9[r0] = r11;
            r21 = r11;
          case 3003:
            r11 = r9[61];
            if (!(r11 === r10)) { block = 3017; continue; }
            r20 = r9[62];
            block = 3043; continue;
          case 3017:
            r11 = "browser.annotate.hint";
            r11 = Reflect.apply(r10, r3, [r11]);
            r0 = 61;
            r9[r0] = r10;
            r0 = 62;
            r9[r0] = r11;
            r20 = r11;
          case 3043:
            r19 = r9[63];
            r11 = r26.comment;
            if (!(r19 === r11)) { block = 3111; continue; }
            r19 = r9[64];
            r11 = r7.placeholder;
            if (!(r19 === r11)) { block = 3111; continue; }
            r11 = r9[65];
            if (!(r11 === r25)) { block = 3111; continue; }
            r11 = r9[66];
            if (!(r11 === r24)) { block = 3111; continue; }
            r11 = r9[67];
            if (!(r11 === r21)) { block = 3111; continue; }
            r11 = r9[68];
            if (!(r11 === r20)) { block = 3111; continue; }
            r11 = r9[69];
            block = 3251; continue;
          case 3111:
            r19 = r16[8];
            r29 = r19.jsx;
            r19 = r16[6];
            r28 = r19.default;
            r19 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, multiline: true, autoFocus: true, accessibilityLabel: null, accessibilityHint: null};
            r19.style = r25;
            r19.value = r33;
            r31 = r31[12];
            r31 = Reflect.apply(r32, r3, [r31]);
            r31 = r31.setComment;
            r19.onChangeText = r31;
            r19.placeholder = r24;
            r19.placeholderTextColor = r30;
            r19.accessibilityLabel = r21;
            r19.accessibilityHint = r20;
            r19 = Reflect.apply(r29, r3, [r28, r19]);
            r26 = r26.comment;
            r0 = 63;
            r9[r0] = r26;
            r26 = r7.placeholder;
            r0 = 64;
            r9[r0] = r26;
            r0 = 65;
            r9[r0] = r25;
            r0 = 66;
            r9[r0] = r24;
            r0 = 67;
            r9[r0] = r21;
            r0 = 68;
            r9[r0] = r20;
            r0 = 69;
            r9[r0] = r19;
            r11 = r19;
          case 3251:
            r21 = void 0;
            if (!r18) { block = 3260; continue; }
            r21 = "alert";
          case 3260:
            r19 = r9[70];
            r18 = r7.textMuted;
            if (!(r19 === r18)) { block = 3279; continue; }
            r20 = r9[71];
            block = 3338; continue;
          case 3279:
            r18 = r16[12];
            r19 = r18.note;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r24 = r7.textMuted;
            r19.color = r24;
            r18[1] = r19;
            r19 = r7.textMuted;
            r0 = 70;
            r9[r0] = r19;
            r0 = 71;
            r9[r0] = r18;
            r20 = r18;
          case 3338:
            r18 = r9[72];
            if (!(r18 === r22)) { block = 3368; continue; }
            r18 = r9[73];
            if (!(r18 === r21)) { block = 3368; continue; }
            r18 = r9[74];
            if (!(r18 === r20)) { block = 3368; continue; }
            r19 = r9[75];
            block = 3445; continue;
          case 3368:
            r18 = r16[8];
            r25 = r18.jsx;
            r18 = r16[5];
            r24 = r18.default;
            r18 = {numberOfLines: 2, accessibilityRole: null, accessibilityLiveRegion: "polite", style: null, children: null};
            r18.accessibilityRole = r21;
            r18.style = r20;
            r18.children = r22;
            r18 = Reflect.apply(r25, r3, [r24, r18]);
            r0 = 72;
            r9[r0] = r22;
            r0 = 73;
            r9[r0] = r21;
            r0 = 74;
            r9[r0] = r20;
            r0 = 75;
            r9[r0] = r18;
            r19 = r18;
          case 3445:
            r20 = r9[76];
            r18 = r7.border;
            if (!(r20 === r18)) { block = 3464; continue; }
            r24 = r9[77];
            block = 3533; continue;
          case 3464:
            r20 = r16[12];
            r21 = r20.button;
            r18 = [];
            r18[0] = r21;
            r20 = r20.outline;
            r18[1] = r20;
            r20 = {borderColor: null};
            r21 = r7.border;
            r20.borderColor = r21;
            r18[2] = r20;
            r20 = r7.border;
            r0 = 76;
            r9[r0] = r20;
            r0 = 77;
            r9[r0] = r18;
            r24 = r18;
          case 3533:
            r18 = r9[78];
            if (!(r18 === r10)) { block = 3547; continue; }
            r22 = r9[79];
            block = 3573; continue;
          case 3547:
            r18 = "browser.annotate.cancel";
            r18 = Reflect.apply(r10, r3, [r18]);
            r0 = 78;
            r9[r0] = r10;
            r0 = 79;
            r9[r0] = r18;
            r22 = r18;
          case 3573:
            r20 = r9[80];
            r18 = r7.text;
            if (!(r20 === r18)) { block = 3592; continue; }
            r25 = r9[81];
            block = 3651; continue;
          case 3592:
            r18 = r16[12];
            r20 = r18.buttonText;
            r18 = [];
            r18[0] = r20;
            r20 = {color: null};
            r21 = r7.text;
            r20.color = r21;
            r18[1] = r20;
            r20 = r7.text;
            r0 = 80;
            r9[r0] = r20;
            r0 = 81;
            r9[r0] = r18;
            r25 = r18;
          case 3651:
            r18 = r9[82];
            if (!(r18 === r10)) { block = 3665; continue; }
            r20 = r9[83];
            block = 3691; continue;
          case 3665:
            r18 = "browser.annotate.cancel";
            r18 = Reflect.apply(r10, r3, [r18]);
            r0 = 82;
            r9[r0] = r10;
            r0 = 83;
            r9[r0] = r18;
            r20 = r18;
          case 3691:
            r18 = r9[84];
            if (!(r18 === r25)) { block = 3713; continue; }
            r18 = r9[85];
            if (!(r18 === r20)) { block = 3713; continue; }
            r21 = r9[86];
            block = 3775; continue;
          case 3713:
            r18 = r16[8];
            r28 = r18.jsx;
            r18 = r16[5];
            r26 = r18.default;
            r18 = {style: null, children: null};
            r18.style = r25;
            r18.children = r20;
            r18 = Reflect.apply(r28, r3, [r26, r18]);
            r0 = 84;
            r9[r0] = r25;
            r0 = 85;
            r9[r0] = r20;
            r0 = 86;
            r9[r0] = r18;
            r21 = r18;
          case 3775:
            r18 = r9[87];
            if (!(r18 === r24)) { block = 3805; continue; }
            r18 = r9[88];
            if (!(r18 === r22)) { block = 3805; continue; }
            r18 = r9[89];
            if (!(r18 === r21)) { block = 3805; continue; }
            r18 = r9[90];
            block = 3886; continue;
          case 3805:
            r20 = r16[8];
            r26 = r20.jsx;
            r20 = r16[7];
            r25 = r20.default;
            r20 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r20.style = r24;
            r20.accessibilityLabel = r22;
            r20.onPress = r27;
            r20.children = r21;
            r20 = Reflect.apply(r26, r3, [r25, r20]);
            r0 = 87;
            r9[r0] = r24;
            r0 = 88;
            r9[r0] = r22;
            r0 = 89;
            r9[r0] = r21;
            r0 = 90;
            r9[r0] = r20;
            r18 = r20;
          case 3886:
            if (r17) { block = 3896; continue; }
            r21 = r7.surface;
            block = 3901; continue;
          case 3896:
            r21 = r7.primary;
          case 3901:
            r20 = r9[91];
            if (!(r20 === r21)) { block = 3915; continue; }
            r24 = r9[92];
            block = 3942; continue;
          case 3915:
            r20 = {backgroundColor: null};
            r20.backgroundColor = r21;
            r0 = 91;
            r9[r0] = r21;
            r0 = 92;
            r9[r0] = r20;
            r24 = r20;
          case 3942:
            r20 = r9[93];
            if (!(r20 === r17)) { block = 3969; continue; }
            r21 = r9[94];
            r20 = r7.border;
            if (!(r21 === r20)) { block = 3969; continue; }
            r21 = r9[95];
            block = 4044; continue;
          case 3969:
            r20 = !r17;
            if (r17) { block = 4015; continue; }
            r22 = r16[12];
            r25 = r22.outline;
            r22 = [];
            r22[0] = r25;
            r25 = {borderColor: null};
            r26 = r7.border;
            r25.borderColor = r26;
            r22[1] = r25;
            r20 = r22;
          case 4015:
            r0 = 93;
            r9[r0] = r17;
            r22 = r7.border;
            r0 = 94;
            r9[r0] = r22;
            r0 = 95;
            r9[r0] = r20;
            r21 = r20;
          case 4044:
            r20 = r9[96];
            if (!(r20 === r24)) { block = 4066; continue; }
            r20 = r9[97];
            if (!(r20 === r21)) { block = 4066; continue; }
            r22 = r9[98];
            block = 4116; continue;
          case 4066:
            r20 = r16[12];
            r25 = r20.button;
            r20 = [];
            r20[0] = r25;
            r20[1] = r24;
            r20[2] = r21;
            r0 = 96;
            r9[r0] = r24;
            r0 = 97;
            r9[r0] = r21;
            r0 = 98;
            r9[r0] = r20;
            r22 = r20;
          case 4116:
            r20 = r9[99];
            if (!(r20 === r10)) { block = 4130; continue; }
            r21 = r9[100];
            block = 4156; continue;
          case 4130:
            r20 = "browser.annotate.send";
            r20 = Reflect.apply(r10, r3, [r20]);
            r0 = 99;
            r9[r0] = r10;
            r0 = 100;
            r9[r0] = r20;
            r21 = r20;
          case 4156:
            r5 = !r17;
            r20 = r9[101];
            if (!(r20 === r5)) { block = 4173; continue; }
            r20 = r9[102];
            block = 4200; continue;
          case 4173:
            r24 = {disabled: null};
            r24.disabled = r5;
            r0 = 101;
            r9[r0] = r5;
            r0 = 102;
            r9[r0] = r24;
            r20 = r24;
          case 4200:
            r5 = !r17;
            if (r17) { block = 4213; continue; }
            r17 = r7.textMuted;
            block = 4219; continue;
          case 4213:
            r17 = r7.white;
          case 4219:
            r7 = r9[103];
            if (!(r7 === r17)) { block = 4233; continue; }
            r24 = r9[104];
            block = 4282; continue;
          case 4233:
            r7 = r16[12];
            r25 = r7.buttonText;
            r7 = [];
            r7[0] = r25;
            r25 = {color: null};
            r25.color = r17;
            r7[1] = r25;
            r0 = 103;
            r9[r0] = r17;
            r0 = 104;
            r9[r0] = r7;
            r24 = r7;
          case 4282:
            r7 = r9[105];
            if (!(r7 === r10)) { block = 4296; continue; }
            r17 = r9[106];
            block = 4322; continue;
          case 4296:
            r7 = "browser.annotate.send";
            r7 = Reflect.apply(r10, r3, [r7]);
            r0 = 105;
            r9[r0] = r10;
            r0 = 106;
            r9[r0] = r7;
            r17 = r7;
          case 4322:
            r7 = r9[107];
            if (!(r7 === r24)) { block = 4344; continue; }
            r7 = r9[108];
            if (!(r7 === r17)) { block = 4344; continue; }
            r10 = r9[109];
            block = 4406; continue;
          case 4344:
            r7 = r16[8];
            r26 = r7.jsx;
            r7 = r16[5];
            r25 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r24;
            r7.children = r17;
            r7 = Reflect.apply(r26, r3, [r25, r7]);
            r0 = 107;
            r9[r0] = r24;
            r0 = 108;
            r9[r0] = r17;
            r0 = 109;
            r9[r0] = r7;
            r10 = r7;
          case 4406:
            r7 = r9[110];
            if (!(r7 === r23)) { block = 4460; continue; }
            r7 = r9[111];
            if (!(r7 === r22)) { block = 4460; continue; }
            r7 = r9[112];
            if (!(r7 === r21)) { block = 4460; continue; }
            r7 = r9[113];
            if (!(r7 === r20)) { block = 4460; continue; }
            r7 = r9[114];
            if (!(r7 === r5)) { block = 4460; continue; }
            r7 = r9[115];
            if (!(r7 === r10)) { block = 4460; continue; }
            r17 = r9[116];
            block = 4570; continue;
          case 4460:
            r7 = r16[8];
            r25 = r7.jsx;
            r7 = r16[7];
            r24 = r7.default;
            r7 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, children: null};
            r7.style = r22;
            r7.accessibilityLabel = r21;
            r7.accessibilityState = r20;
            r7.disabled = r5;
            r7.onPress = r23;
            r7.children = r10;
            r7 = Reflect.apply(r25, r3, [r24, r7]);
            r0 = 110;
            r9[r0] = r23;
            r0 = 111;
            r9[r0] = r22;
            r0 = 112;
            r9[r0] = r21;
            r0 = 113;
            r9[r0] = r20;
            r0 = 114;
            r9[r0] = r5;
            r0 = 115;
            r9[r0] = r10;
            r0 = 116;
            r9[r0] = r7;
            r17 = r7;
          case 4570:
            r7 = r9[117];
            if (!(r7 === r19)) { block = 4600; continue; }
            r7 = r9[118];
            if (!(r7 === r18)) { block = 4600; continue; }
            r7 = r9[119];
            if (!(r7 === r17)) { block = 4600; continue; }
            r10 = r9[120];
            block = 4695; continue;
          case 4600:
            r7 = r16[8];
            r21 = r7.jsxs;
            r7 = r16[3];
            r20 = r7.View;
            r7 = {style: null, children: null};
            r22 = r16[12];
            r22 = r22.foot;
            r7.style = r22;
            r22 = [];
            r22[0] = r19;
            r22[1] = r18;
            r22[2] = r17;
            r7.children = r22;
            r7 = Reflect.apply(r21, r3, [r20, r7]);
            r0 = 117;
            r9[r0] = r19;
            r0 = 118;
            r9[r0] = r18;
            r0 = 119;
            r9[r0] = r17;
            r0 = 120;
            r9[r0] = r7;
            r10 = r7;
          case 4695:
            r7 = r9[121];
            if (!(r7 === r15)) { block = 4749; continue; }
            r7 = r9[122];
            if (!(r7 === r14)) { block = 4749; continue; }
            r7 = r9[123];
            if (!(r7 === r13)) { block = 4749; continue; }
            r7 = r9[124];
            if (!(r7 === r12)) { block = 4749; continue; }
            r7 = r9[125];
            if (!(r7 === r11)) { block = 4749; continue; }
            r7 = r9[126];
            if (!(r7 === r10)) { block = 4749; continue; }
            r7 = r9[127];
            block = 4868; continue;
          case 4749:
            r16 = r16[8];
            r17 = r16.jsxs;
            r8 = r8.default;
            r16 = r8.View;
            r8 = {style: null, accessibilityLabel: null, children: null};
            r8.style = r15;
            r8.accessibilityLabel = r14;
            r18 = [];
            r18[0] = r13;
            r18[1] = r12;
            r18[2] = r11;
            r18[3] = r10;
            r8.children = r18;
            r8 = Reflect.apply(r17, r3, [r16, r8]);
            r0 = 121;
            r9[r0] = r15;
            r0 = 122;
            r9[r0] = r14;
            r0 = 123;
            r9[r0] = r13;
            r0 = 124;
            r9[r0] = r12;
            r0 = 125;
            r9[r0] = r11;
            r0 = 126;
            r9[r0] = r10;
            r0 = 127;
            r9[r0] = r8;
            r7 = r8;
          case 4868:
            return r7;
          case 4870:
            return r6;
        }
      }
    }, env);
  }

  // F26435 · t0
  function make26435(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r2 = r2[0];
      r3 = r2.notice;
      r2 = "sent";
      if (!(!(r3 === r2))) {
        r2 = H.scope(null);
        r3 = globalThis;
        r4 = H.globalValue("setTimeout");
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[12];
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.clearNotice;
        r0 = 2400;
        r3 = Reflect.apply(r4, r1, [r3, r0]);
        r2[0] = r3;
        r2 = make33742(r2);
        return r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26436 · t5
  function make26436(env) {
    return H.capture(function t5() {
      const value = env[1];
      value(null);
      return void 0;
    }, env);
  }

  // F26437 · t8
  function make26437(env) {
    return H.capture(function t8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r0 = r2[5];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r3 = env.p;
      r3 = r3[3];
      r7 = r3.Keyboard;
      r6 = r7.addListener;
      r5 = "keyboardDidShow";
      r4 = make33743(r2);
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      r1[0] = r4;
      r5 = r3.Keyboard;
      r4 = r5.addListener;
      r3 = "keyboardDidHide";
      r2 = make33744(r2);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[1] = r2;
      r1 = make33745(r1);
      return r1;
    }, env);
  }

  // F26438 · t10
  function make26438(env) {
    return H.capture(function t10() {
      const value = env[1];
      value(null);
      const get_p = env.p;
      const value2 = get_p[3];
      const get_Keyboard = value2.Keyboard;
      const get_dismiss = get_Keyboard.dismiss;
      Reflect.apply(get_dismiss, get_Keyboard, []);
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[12];
      const value6 = value3(value5);
      const get_cancel = value6.cancel;
      get_cancel();
      return void 0;
    }, env);
  }

  // F26439 · t11
  function make26439(env) {
    return H.capture(function t11() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[2];
      r1 = null;
      if (!(r4 === r1)) {
        r3 = env.p;
        r5 = r3[3];
        r6 = r5.Keyboard;
        r5 = r6.dismiss;
        r5 = Reflect.apply(r5, r6, []);
        r5 = r2[0];
        r6 = {label: null, comment: null, selector: null, width: null, height: null};
        r7 = r4.label;
        r6.label = r7;
        r7 = r2[3];
        r6.comment = r7;
        r7 = r4.selector;
        r6.selector = r7;
        r7 = r4.viewport;
        r7 = r7.width;
        r6.width = r7;
        r4 = r4.viewport;
        r4 = r4.height;
        r6.height = r4;
        r4 = "browser.annotate.text";
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4, r6]);
        r6 = r3[0];
        r3 = r3[1];
        r3 = r3[12];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.send;
        r3 = Reflect.apply(r3, r0, [r4]);
        r4 = r3.ok;
        r2 = r2[1];
        if (!(r4)) {
          r6 = r3.reason;
          r4 = "no-chat";
          r3 = null;
          if (!(!(r6 === r4))) {
            r4 = "browser.annotate.needChat";
            r3 = Reflect.apply(r5, r0, [r4]);
          }
          r3 = Reflect.apply(r2, r0, [r3]);
          return r0;
        }
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26440 · cardLift
  function make26440(env) {
    return H.capture(function cardLift(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r0 = 0;
      if (!(r5 <= r0)) {
        r1 = env;
        r4 = arg2;
        r2 = globalThis;
        r3 = H.globalValue("Math");
        r2 = r3.max;
        r4 = r5 + r4;
        r1 = r1[0];
        r1 = r4 - r1;
        r1 = Reflect.apply(r2, r3, [r0, r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F33742
  function make33742(env) {
    return H.capture(function fn33742() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F33743
  function make33743(env) {
    return H.capture(function fn33743(arg1) {
      const value = env[4];
      const get_endCoordinates = arg1.endCoordinates;
      const get_height = get_endCoordinates.height;
      value.value = get_height;
      return void 0;
    }, env);
  }

  // F33744
  function make33744(env) {
    return H.capture(function fn33744() {
      const value = env[4];
      value.value = 0;
      return void 0;
    }, env);
  }

  // F33745
  function make33745(env) {
    return H.capture(function fn33745() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      return void 0;
    }, env);
  }

  // F33746 · AnnotationBarTsx2
  function make33746(env) {
    return H.capture(function AnnotationBarTsx2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r2 = r6[0];
      if (!(r2)) {
        r2 = r6[2];
        r2 = r2.height;
        r4 = r2.value;
      } else {
        r2 = r6[1];
        r4 = r2.value;
      }
      r3 = r6[3];
      r2 = r6[4];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4, r2]);
      r2 = r6[2];
      r2 = r2.state;
      r5 = r2.value;
      r2 = r6[5];
      r4 = r2.CLOSING;
      r2 = 0;
      if (!(r5 === r4)) {
        r2 = r3;
      }
      r3 = r6[6];
      r1 = false;
      if (!(r3 === r1)) {
        r3 = -r2;
      } else {
        r5 = r6[7];
        r4 = -r2;
        r2 = {duration: null};
        r6 = r6[8];
        r2.duration = r6;
        r3 = Reflect.apply(r5, r0, [r4, r2]);
      }
      r2 = {transform: null};
      r4 = {translateY: null};
      r4.translateY = r3;
      r3 = [];
      r3[0] = r4;
      r2.transform = r3;
      return r2;
    }, env);
  }

  return make2274(void 0);
};
