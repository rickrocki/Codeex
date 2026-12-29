// Metro 2969 · RegionCrash
module.exports = function(H) {
  // F2970
  function make2970(env) {
    return H.capture(function module2969(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = H.scope(env);
      r5 = metroRequire;
      r2[0] = r5;
      r3 = exports;
      r4 = dependencies;
      r2[1] = r4;
      r1 = make19024(r2);
      r2[7] = r1;
      r6 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r3, r7, r6]);
      r0 = void 0;
      r3.RegionBoundary = r0;
      r3.RegionCrash = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r2[2] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r2[3] = r1;
      r6 = r4[4];
      r6 = Reflect.apply(r5, r0, [r6]);
      r2[4] = r6;
      r7 = r4[0];
      r9 = Reflect.apply(r5, r0, [r7]);
      r8 = r9.default;
      r7 = r4[5];
      r7 = Reflect.apply(r5, r0, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r2[5] = r7;
      r4 = r4[6];
      r4 = Reflect.apply(r5, r0, [r4]);
      r2[6] = r4;
      r1 = r1.Component;
      r1 = H.derived(make19025(r2), r1); r4 = r1.prototype;
      r7 = r4;
      r5 = "getDerivedStateFromError";
      r4 = make19026(r0);
      H.own(r1, r5, r4, false);
      r5 = "componentDidCatch";
      r4 = make19027(r2);
      H.own(r7, r5, r4, false);
      r5 = "componentDidUpdate";
      r4 = make19028(r2);
      H.own(r7, r5, r4, false);
      r5 = "componentWillUnmount";
      r4 = make19029(r0);
      H.own(r7, r5, r4, false);
      r5 = "render";
      r4 = make19030(r2);
      H.own(r7, r5, r4, false);
      r2[9] = r1;
      r3.RegionBoundary = r1;
      r4 = r6.StyleSheet;
      r3 = r4.create;
      r1 = {wrap: null, cover: null, card: null, title: null, message: null, hint: null, actions: null, button: null, buttonLabel: null, devReload: null, devLabel: null};
      r5 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 24};
      r1.wrap = r5;
      r5 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 60, elevation: 12};
      r1.cover = r5;
      r5 = {width: "100%", maxWidth: 340, borderWidth: null, borderRadius: 14, borderCurve: "continuous", padding: 20};
      r6 = r6.StyleSheet;
      r6 = r6.hairlineWidth;
      r5.borderWidth = r6;
      r1.card = r5;
      r5 = {fontSize: 16, fontWeight: "600", textAlign: "center"};
      r1.title = r5;
      r5 = {marginTop: 10, fontSize: 13, lineHeight: 19, textAlign: "center"};
      r1.message = r5;
      r5 = {marginTop: 10, fontSize: 12, lineHeight: 18, textAlign: "center"};
      r1.hint = r5;
      r5 = {flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 18};
      r1.actions = r5;
      r5 = {paddingHorizontal: 16, paddingVertical: 9, borderRadius: 9};
      r1.button = r5;
      r5 = {fontSize: 13, fontWeight: "600"};
      r1.buttonLabel = r5;
      r5 = {marginTop: 14, alignSelf: "center", paddingHorizontal: 10, paddingVertical: 4};
      r1.devReload = r5;
      r5 = {fontSize: 12, textDecorationLine: "underline"};
      r1.devLabel = r5;
      r1 = Reflect.apply(r3, r4, [r1]);
      r2[8] = r1;
      return r0;
    }, env);
  }

  // F19024 · RegionCrash
  function make19024(env) {
    return H.capture(function RegionCrash(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, step;
      r12 = H.scope(env);
      r4 = arg1;
      r14 = r4.message;
      r12[0] = r14;
      r13 = r4.detail;
      r12[1] = r13;
      r17 = r4.variant;
      r32 = r4.onRetry;
      r34 = r4.onLeave;
      r39 = r4.retrying;
      r0 = void 0;
      if (!(!(r39 === r0))) {
        r39 = false;
      }
      r18 = env;
      r33 = r4.feedbackScene;
      r12[2] = r33;
      r12[3] = r0;
      r12[4] = r0;
      r12[5] = r0;
      r12[6] = r0;
      r12[7] = r0;
      r12[8] = r0;
      r12[9] = r0;
      r10 = r18[0];
      r9 = r18[1];
      r4 = r9[7];
      r4 = Reflect.apply(r10, r0, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r0, []);
      r26 = r4.colors;
      r4 = r9[8];
      r4 = Reflect.apply(r10, r0, [r4]);
      r4 = r4.useT;
      r36 = Reflect.apply(r4, r0, []);
      r12[3] = r36;
      r4 = r18[3];
      r5 = r4.useState;
      r3 = false;
      r6 = Reflect.apply(r5, r0, [r3]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r1 = r8 === r0;
      r40 = void 0;
      if (!(r1)) {
        r40 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r2 = r8 === r0;
        r6 = void 0;
        r1 = r2;
        if (!(r2)) {
          r6 = r7;
          r1 = r2;
        }
      }
      r12[4] = r6;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r4.useState;
      r6 = Reflect.apply(r5, r0, [r3]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r1 = r8 === r0;
      r15 = void 0;
      if (!(r1)) {
        r15 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r2 = r8 === r0;
        r6 = void 0;
        r1 = r2;
        if (!(r2)) {
          r6 = r7;
          r1 = r2;
        }
      }
      r12[5] = r6;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r4.useState;
      r6 = Reflect.apply(r5, r0, [r3]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r1 = r8 === r0;
      r35 = void 0;
      if (!(r1)) {
        r35 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r2 = r8 === r0;
        r6 = void 0;
        r1 = r2;
        if (!(r2)) {
          r6 = r7;
          r1 = r2;
        }
      }
      r12[6] = r6;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r4.useState;
      r21 = "";
      r6 = Reflect.apply(r5, r0, [r21]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r1 = r8 === r0;
      r23 = void 0;
      if (!(r1)) {
        r23 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r2 = r8 === r0;
        r6 = void 0;
        r1 = r2;
        if (!(r2)) {
          r6 = r7;
          r1 = r2;
        }
      }
      r12[7] = r6;
      if (!(r1)) {
        H.close(r5, false);
      }
      r4 = r4.useRef;
      r4 = Reflect.apply(r4, r0, [r3]);
      r12[8] = r4;
      r4 = H.scope(r12);
      r4[0] = r0;
      r5 = r18[2];
      r6 = r5.default;
      r5 = make35629(r4);
      r5 = Reflect.apply(r6, r0, [r5]);
      r4[0] = r5;
      r4 = make35630(r4);
      r12[9] = r4;
      r11 = r18[6];
      r6 = r11.jsxs;
      r28 = r18[4];
      r5 = r28.View;
      r24 = r18[8];
      r4 = r24.wrap;
      r7 = [];
      r7[0] = r4;
      r8 = null;
      r4 = "cover";
      r16 = null;
      if (!(!(r17 === r4))) {
        r16 = r24.cover;
      }
      r31 = make29950(r12);
      r4 = {style: null, children: null};
      r7[1] = r16;
      r16 = {backgroundColor: null};
      r17 = r26.background;
      r16.backgroundColor = r17;
      r7[2] = r16;
      r4.style = r7;
      r17 = r11.jsxs;
      r16 = r28.View;
      r7 = {style: null, children: null};
      r20 = r24.card;
      r19 = [];
      r19[0] = r20;
      r20 = {backgroundColor: null, borderColor: null};
      r22 = r26.cardBg;
      r20.backgroundColor = r22;
      r22 = r26.border;
      r20.borderColor = r22;
      r19[1] = r20;
      r7.style = r19;
      r22 = r11.jsx;
      r20 = r18[5];
      r19 = r20.default;
      r18 = {style: null, children: null};
      r27 = r24.title;
      r25 = [];
      r25[0] = r27;
      r27 = {color: null};
      r29 = r26.error;
      r27.color = r29;
      r25[1] = r27;
      r18.style = r25;
      r25 = "misc.region.title";
      r25 = Reflect.apply(r36, r0, [r25]);
      r18.children = r25;
      r19 = Reflect.apply(r22, r0, [r19, r18]);
      r18 = [];
      r18[0] = r19;
      r25 = r11.jsx;
      r22 = r20.default;
      r19 = {style: null, numberOfLines: 4, children: null};
      r29 = r24.message;
      r27 = [];
      r27[0] = r29;
      r29 = {color: null};
      r30 = r26.text;
      r29.color = r30;
      r27[1] = r29;
      r19.style = r27;
      r19.children = r14;
      r19 = Reflect.apply(r25, r0, [r22, r19]);
      r18[1] = r19;
      r25 = r11.jsx;
      r22 = r20.default;
      r19 = {style: null, children: null};
      r29 = r24.hint;
      r27 = [];
      r27[0] = r29;
      r29 = {color: null};
      r30 = r26.textMuted;
      r29.color = r30;
      r27[1] = r29;
      r19.style = r27;
      r27 = "misc.region.hint";
      r27 = Reflect.apply(r36, r0, [r27]);
      r19.children = r27;
      r19 = Reflect.apply(r25, r0, [r22, r19]);
      r18[2] = r19;
      r25 = r11.jsxs;
      r22 = r28.View;
      r19 = {style: null, children: null};
      r27 = r24.actions;
      r19.style = r27;
      r30 = r11.jsx;
      r29 = r28.Pressable;
      r27 = {onPress: null, style: null, children: null};
      r27.onPress = r31;
      r37 = r24.button;
      r31 = [];
      r31[0] = r37;
      r37 = {backgroundColor: null};
      r38 = r26.surface;
      r37.backgroundColor = r38;
      r31[1] = r37;
      r27.style = r31;
      r38 = r11.jsx;
      r37 = r20.default;
      r31 = {style: null, children: null};
      r42 = r24.buttonLabel;
      r41 = [];
      r41[0] = r42;
      r42 = {color: null};
      r43 = r26.text;
      r42.color = r43;
      r41[1] = r42;
      r31.style = r41;
      if (!(r40)) {
        r40 = "common.copy";
        r40 = Reflect.apply(r36, r0, [r40]);
      } else {
        r41 = "common.copied";
        r40 = Reflect.apply(r36, r0, [r41]);
      }
      r31.children = r40;
      r31 = Reflect.apply(r38, r0, [r37, r31]);
      r27.children = r31;
      r29 = Reflect.apply(r30, r0, [r29, r27]);
      r27 = [];
      r27[0] = r29;
      r31 = r11.jsx;
      r30 = r28.Pressable;
      r29 = {onPress: null, disabled: null, accessibilityRole: "button", accessibilityState: null, style: null, children: null};
      r29.onPress = r32;
      r29.disabled = r39;
      r32 = {busy: null, disabled: null};
      r32.busy = r39;
      r32.disabled = r39;
      r29.accessibilityState = r32;
      r37 = r24.button;
      r32 = [];
      r32[0] = r37;
      r37 = {backgroundColor: null};
      r38 = r26.primary;
      r37.backgroundColor = r38;
      r32[1] = r37;
      r29.style = r32;
      r38 = r11.jsx;
      r37 = r20.default;
      r32 = {style: null, children: null};
      r41 = r24.buttonLabel;
      r40 = [];
      r40[0] = r41;
      r41 = {color: null};
      r42 = r26.white;
      r41.color = r42;
      r40[1] = r41;
      r32.style = r40;
      if (!(r39)) {
        r39 = "common.retry";
        r39 = Reflect.apply(r36, r0, [r39]);
      } else {
        r40 = "common.retrying";
        r39 = Reflect.apply(r36, r0, [r40]);
      }
      r32.children = r39;
      r32 = Reflect.apply(r38, r0, [r37, r32]);
      r29.children = r32;
      r29 = Reflect.apply(r31, r0, [r30, r29]);
      r27[1] = r29;
      r29 = null;
      if (!(r34 === r0)) {
        r32 = r11.jsx;
        r31 = r28.Pressable;
        r30 = {onPress: null, style: null, children: null};
        r30.onPress = r34;
        r37 = r24.button;
        r34 = [];
        r34[0] = r37;
        r37 = {backgroundColor: null};
        r38 = r26.surface;
        r37.backgroundColor = r38;
        r34[1] = r37;
        r30.style = r34;
        r38 = r11.jsx;
        r37 = r20.default;
        r34 = {style: null, children: null};
        r40 = r24.buttonLabel;
        r39 = [];
        r39[0] = r40;
        r40 = {color: null};
        r41 = r26.text;
        r40.color = r41;
        r39[1] = r40;
        r34.style = r39;
        r39 = "common.back";
        r39 = Reflect.apply(r36, r0, [r39]);
        r34.children = r39;
        r34 = Reflect.apply(r38, r0, [r37, r34]);
        r30.children = r34;
        r29 = Reflect.apply(r32, r0, [r31, r30]);
      }
      r27[2] = r29;
      r31 = r11.jsx;
      r30 = r28.Pressable;
      r29 = {onPress: null, style: null, children: null};
      r32 = make29951(r12);
      r29.onPress = r32;
      r34 = r24.button;
      r32 = [];
      r32[0] = r34;
      r34 = {backgroundColor: null};
      r37 = r26.surface;
      r34.backgroundColor = r37;
      r32[1] = r34;
      r29.style = r32;
      r37 = r11.jsx;
      r34 = r20.default;
      r32 = {style: null, children: null};
      r39 = r24.buttonLabel;
      r38 = [];
      r38[0] = r39;
      r39 = {color: null};
      r40 = r26.text;
      r39.color = r40;
      r38[1] = r39;
      r32.style = r38;
      r38 = "misc.contact.title";
      r38 = Reflect.apply(r36, r0, [r38]);
      r32.children = r38;
      r32 = Reflect.apply(r37, r0, [r34, r32]);
      r29.children = r32;
      r29 = Reflect.apply(r31, r0, [r30, r29]);
      r27[3] = r29;
      r29 = null;
      if (r33) {
        r32 = r11.jsx;
        r31 = r28.Pressable;
        r30 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
        r34 = make29952(r12);
        r30.onPress = r34;
        r38 = "feedback.sendThisIssue";
        r42 = Reflect.apply(r36, r0, [r38]);
        r34 = "feedback.sceneRecorded";
        r48 = Reflect.apply(r36, r0, [r34]);
        r34 = "feedback.source";
        r46 = Reflect.apply(r36, r0, [r34]);
        r44 = r33.source;
        r33 = globalThis;
        r33 = H.globalValue("HermesInternal");
        r37 = r33.concat;
        r45 = " ";
        r33 = " · ";
        r51 = r21;
        r50 = r42;
        r49 = r33;
        r47 = r33;
        r33 = Reflect.apply(r37, r51, [r50, r49, r48, r47, r46, r45, r44]);
        r30.accessibilityLabel = r33;
        r34 = r24.button;
        r33 = [];
        r33[0] = r34;
        r34 = {backgroundColor: null};
        r37 = r26.surface;
        r34.backgroundColor = r37;
        r33[1] = r34;
        r30.style = r33;
        r37 = r11.jsx;
        r34 = r20.default;
        r33 = {style: null, children: null};
        r40 = r24.buttonLabel;
        r39 = [];
        r39[0] = r40;
        r40 = {color: null};
        r41 = r26.text;
        r40.color = r41;
        r39[1] = r40;
        r33.style = r39;
        r38 = Reflect.apply(r36, r0, [r38]);
        r33.children = r38;
        r33 = Reflect.apply(r37, r0, [r34, r33]);
        r30.children = r33;
        r29 = Reflect.apply(r32, r0, [r31, r30]);
      }
      r27[4] = r29;
      r30 = r11.jsx;
      r29 = r28.Pressable;
      r28 = {disabled: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, style: null, children: null};
      r28.disabled = r35;
      r31 = make29953(r12);
      r28.onPress = r31;
      r31 = {disabled: null, busy: null};
      r31.disabled = r35;
      r31.busy = r35;
      r28.accessibilityState = r31;
      r34 = "misc.diag.action";
      r31 = Reflect.apply(r36, r0, [r34]);
      r28.accessibilityLabel = r31;
      r32 = r24.button;
      r31 = [];
      r31[0] = r32;
      r32 = {backgroundColor: null};
      r33 = r26.surface;
      r32.backgroundColor = r33;
      r31[1] = r32;
      r28.style = r31;
      r33 = r11.jsx;
      r32 = r20.default;
      r31 = r24.buttonLabel;
      r37 = [];
      r37[0] = r31;
      if (!(r35)) {
        r39 = r26.text;
      } else {
        r39 = r26.textMuted;
      }
      r31 = {style: null, children: null};
      r38 = {color: null};
      r38.color = r39;
      r37[1] = r38;
      r31.style = r37;
      if (!(r35)) {
        r34 = Reflect.apply(r36, r0, [r34]);
      } else {
        r35 = "misc.diag.busy";
        r34 = Reflect.apply(r36, r0, [r35]);
      }
      r31.children = r34;
      r31 = Reflect.apply(r33, r0, [r32, r31]);
      r28.children = r31;
      r28 = Reflect.apply(r30, r0, [r29, r28]);
      r27[5] = r28;
      r19.children = r27;
      r19 = Reflect.apply(r25, r0, [r22, r19]);
      r18[3] = r19;
      r19 = null;
      if (!(r23 === r21)) {
        r22 = r11.jsx;
        r21 = r20.default;
        r20 = {style: null, children: null};
        r25 = r24.hint;
        r24 = [];
        r24[0] = r25;
        r25 = {color: null};
        r26 = r26.textMuted;
        r25.color = r26;
        r24[1] = r25;
        r20.style = r24;
        r20.children = r23;
        r19 = Reflect.apply(r22, r0, [r21, r20]);
      }
      r18[4] = r19;
      r18[5] = r8;
      r7.children = r18;
      r16 = Reflect.apply(r17, r0, [r16, r7]);
      r7 = [];
      r7[0] = r16;
      r8 = null;
      if (r15) {
        r11 = r11.jsx;
        r9 = r9[12];
        r9 = Reflect.apply(r10, r0, [r9]);
        r10 = r9.ContactSheet;
        r9 = {errorText: null, onClose: null};
        r15 = [];
        r15[0] = r14;
        r15[1] = r13;
        r14 = r15.filter;
        r13 = make29954(r0);
        r15 = Reflect.apply(r14, r15, [r13]);
        r14 = r15.join;
        r13 = "\n\n";
        r13 = Reflect.apply(r14, r15, [r13]);
        r9.errorText = r13;
        r12 = make29955(r12);
        r9.onClose = r12;
        r8 = Reflect.apply(r11, r0, [r10, r9]);
      }
      r7[1] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F19025 · RegionBoundary
  function make19025(env) {
    return H.capture(function RegionBoundary() {
      "use strict";
      const value = env[9];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      const value4 = {message: null, detail: ""};
      H.own(value3, "state", value4);
      H.own(value3, "retryRequested", false);
      H.own(value3, "retryTimer", null);
      const fn_reset = make29956(scope);
      H.own(value3, "reset", fn_reset);
      const fn_retry = make29957(scope);
      H.own(value3, "retry", fn_retry);
      const fn_leave = make29958(scope);
      H.own(value3, "leave", fn_leave);
      return value3;
    }, env);
  }

  // F19026 · getDerivedStateFromError
  function make19026(env) {
    return H.capture(function getDerivedStateFromError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = globalThis;
      r1 = H.globalValue("Error");
      r0 = r4 instanceof r1;
      if (!(r0)) {
        r1 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r4]);
      } else {
        r1 = r4.message;
        if (!(r1)) {
          r3 = H.globalValue("String");
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r4]);
        }
        r2 = r1;
      }
      r1 = {message: null, detail: ""};
      r1.message = r2;
      return r1;
    }, env);
  }

  // F19027 · componentDidCatch
  function make19027(env) {
    return H.capture(function componentDidCatch(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = this;
            r4 = env;
            r5 = r11.retryRequested;
            if (!r5) { block = 98; continue; }
            r2 = false;
            r11.retryRequested = r2;
            r6 = r11.setState;
            r5 = {retrying: false};
            r5 = Reflect.apply(r6, r11, [r5]);
            r7 = r4[0];
            r5 = r4[1];
            r6 = r5[13];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.reportRetryResult;
            r5 = r5[14];
            r5 = Reflect.apply(r7, r1, [r5]);
            r7 = r5.t;
            r5 = "common.retryFailed";
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = Reflect.apply(r6, r1, [r2, r5]);
          case 98:
            r9 = arg1;
            r13 = [];
            r6 = globalThis;
            r5 = H.globalValue("Error");
            r1 = r9 instanceof r5;
            if (!r1) { block = 148; continue; }
            r5 = r9.stack;
            if (!(typeof r5 === "string")) { block = 148; continue; }
            r7 = r9.stack;
            r5 = "";
            if (!(r7 === r5)) { block = 186; continue; }
          case 148:
            r5 = H.globalValue("Error");
            r1 = r9 instanceof r5;
            if (r1) { block = 202; continue; }
            r7 = r13.push;
            r5 = H.globalValue("String");
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, [r9]);
            r5 = Reflect.apply(r7, r13, [r5]);
            block = 202; continue;
          case 186:
            r7 = r13.push;
            r5 = r9.stack;
            r5 = Reflect.apply(r7, r13, [r5]);
          case 202:
            r5 = arg2;
            r1 = null;
            r2 = r5 == r1;
            r1 = void 0;
            r7 = void 0;
            if (r2) { block = 224; continue; }
            r7 = r5.componentStack;
          case 224:
            r16 = "";
            r8 = r16;
            if (!(typeof r7 === "string")) { block = 254; continue; }
            r7 = r5.componentStack;
            r5 = r7.trim;
            r8 = Reflect.apply(r5, r7, []);
          case 254:
            r2 = r8 !== r16;
            if (!r2) { block = 271; continue; }
            r5 = r13.push;
            r5 = Reflect.apply(r5, r13, [r8]);
          case 271:
            r5 = r13.length;
            r0 = 0;
            if (!(r5 > r0)) { block = 319; continue; }
            r7 = r11.setState;
            r5 = {detail: null};
            r12 = r13.join;
            r10 = "\n\n";
            r10 = Reflect.apply(r12, r13, [r10]);
            r5.detail = r10;
            r5 = Reflect.apply(r7, r11, [r5]);
          case 319:
            r5 = H.globalValue("Error");
            r3 = r9 instanceof r5;
            r10 = "Error";
            r7 = r10;
            if (!r3) { block = 379; continue; }
            r13 = new RegExp("^[A-Za-z0-9._:-]{1,64}$", "");
            r12 = r13.test;
            r5 = r9.name;
            r5 = Reflect.apply(r12, r13, [r5]);
            r7 = r10;
            if (!r5) { block = 379; continue; }
            r7 = r9.name;
          case 379:
            r5 = r4[0];
            r4 = r4[1];
            r10 = r4[15];
            r10 = Reflect.apply(r5, r1, [r10]);
            r14 = r10.feedbackScene;
            r12 = H.globalValue("Date");
            r10 = r12.now;
            r13 = Reflect.apply(r10, r12, []);
            r10 = r4[14];
            r10 = Reflect.apply(r5, r1, [r10]);
            r12 = r10.t;
            r10 = "misc.region.title";
            r15 = Reflect.apply(r12, r1, [r10]);
            r10 = H.globalValue("HermesInternal");
            r12 = r10.concat;
            r10 = " · ";
            r18 = Reflect.apply(r12, r16, [r15, r10, r7]);
            r10 = {stage: "render", code: null};
            r10.code = r7;
            r20 = "render.region";
            r21 = void 0;
            r19 = r13;
            r17 = r10;
            r12 = Reflect.apply(r14, r21, [r20, r19, r18, r17]);
            r10 = r11.setState;
            r7 = {feedbackScene: null};
            r7.feedbackScene = r12;
            r7 = Reflect.apply(r10, r11, [r7]);
            r4 = r4[16];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.recordCrash;
            r4 = H.globalValue("Error");
            r3 = r9 instanceof r4;
            if (r3) { block = 556; continue; }
            r4 = H.globalValue("String");
            r7 = Reflect.apply(r4, r1, [r9]);
            block = 578; continue;
          case 556:
            r4 = r9.message;
            if (r4) { block = 575; continue; }
            r10 = H.globalValue("String");
            r4 = Reflect.apply(r10, r1, [r9]);
          case 575:
            r7 = r4;
          case 578:
            r4 = {kind: "region", message: null};
            r4.message = r7;
            r6 = H.globalValue("Error");
            r3 = r9 instanceof r6;
            if (!r3) { block = 619; continue; }
            r6 = r9.stack;
            if (typeof r6 === "string") { block = 623; continue; }
          case 619:
            r6 = {};
            block = 642; continue;
          case 623:
            r7 = {stack: null};
            r9 = r9.stack;
            r7.stack = r9;
            r6 = r7;
          case 642:
            r20 = r4;
            r19 = r6;
            r6 = H.spread(r20, r19);
            if (r2) { block = 659; continue; }
            r6 = {};
            block = 672; continue;
          case 659:
            r7 = {componentStack: null};
            r7.componentStack = r8;
            r6 = r7;
          case 672:
            r20 = r4;
            r19 = r6;
            r6 = H.spread(r20, r19);
            r4 = Reflect.apply(r5, r1, [r4]);
            return r1;
        }
      }
    }, env);
  }

  // F19028 · componentDidUpdate
  function make19028(env) {
    return H.capture(function componentDidUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r2 = r5.state;
      r2 = r2.message;
      r1 = null;
      if (!(r2 === r1)) {
        r2 = arg1;
        r3 = r2.resetKey;
        r2 = r5.props;
        r2 = r2.resetKey;
        if (!(r3 === r2)) {
          r0 = false;
          r5.retryRequested = r0;
          r2 = r5.retryTimer;
          if (r2) {
            r2 = globalThis;
            r3 = H.globalValue("clearTimeout");
            r2 = r5.retryTimer;
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
          }
          r2 = r5.reset;
          r2 = Reflect.apply(r2, r5, []);
        }
      }
      r2 = r5.retryRequested;
      if (r2) {
        r2 = r5.state;
        r2 = r2.message;
        if (!(!(r2 === r1))) {
          r2 = env;
          r1 = false;
          r5.retryRequested = r1;
          r4 = r5.setState;
          r3 = {retrying: false};
          r3 = Reflect.apply(r4, r5, [r3]);
          r4 = r2[0];
          r2 = r2[1];
          r3 = r2[13];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = r3.reportRetryResult;
          r2 = r2[14];
          r2 = Reflect.apply(r4, r0, [r2]);
          r4 = r2.t;
          r2 = "common.retryRecovered";
          r2 = Reflect.apply(r4, r0, [r2]);
          r1 = true;
          r2 = Reflect.apply(r3, r0, [r1, r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19029 · componentWillUnmount
  function make19029(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r2 = r1.retryTimer;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.retryTimer;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19030 · render
  function make19030(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = this;
      r1 = env;
      r2 = r4.state;
      r2 = r2.message;
      r0 = null;
      if (!(r2 === r0)) {
        r2 = r1[6];
        r5 = r2.jsx;
        r3 = r1[7];
        r2 = {message: null, detail: null, variant: null, onRetry: null, retrying: null, onLeave: null, feedbackScene: null};
        r6 = r4.state;
        r6 = r6.message;
        r2.message = r6;
        r6 = r4.state;
        r6 = r6.detail;
        r2.detail = r6;
        r6 = r4.props;
        r6 = r6.variant;
        if (!(!(r6 == r0))) {
          r6 = "page";
        }
        r2.variant = r6;
        r6 = r4.retry;
        r2.onRetry = r6;
        r6 = r4.state;
        r6 = r6.retrying;
        r2.retrying = r6;
        r6 = r4.props;
        r7 = r6.onLeave;
        r0 = void 0;
        r6 = void 0;
        if (!(r7 === r6)) {
          r6 = r4.leave;
        }
        r2.onLeave = r6;
        r6 = r4.state;
        r6 = r6.feedbackScene;
        r2.feedbackScene = r6;
        r2 = Reflect.apply(r5, r0, [r3, r2]);
        return r2;
      }
      r1 = r1[6];
      r3 = r1.jsx;
      r2 = r1.Fragment;
      r1 = {children: null};
      r4 = r4.props;
      r4 = r4.children;
      r1.children = r4;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F29950 · copy
  function make29950(env) {
    return H.capture(function copy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 135;
              r0 = env;
              r1 = env.p;
              r2 = r1[4];
              r5 = r2.Clipboard;
              r4 = r5.setString;
              r2 = r0[0];
              r7 = [];
              r7[0] = r2;
              r2 = r0[1];
              r7[1] = r2;
              r6 = r7.filter;
              r3 = void 0;
              r2 = make35631(r3);
              r7 = Reflect.apply(r6, r7, [r2]);
              r6 = r7.join;
              r2 = "\n\n";
              r2 = Reflect.apply(r6, r7, [r2]);
              r2 = Reflect.apply(r4, r5, [r2]);
              r4 = r0[4];
              r2 = true;
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = globalThis;
              r2 = H.globalValue("setTimeout");
              r4 = r1[0];
              r1 = r1[1];
              r1 = r1[10];
              r1 = Reflect.apply(r4, r3, [r1]);
              r1 = r1.COPY_FEEDBACK_MS;
              r0 = make35632(r0);
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              block = 137; continue;
            case 135:
              handler = -1;
              r0 = caught;
            case 137:
              handler = -1;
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

  // F29951 · onPress
  function make29951(env) {
    return H.capture(function onPress() {
      const value = env[5];
      return value(true);
    }, env);
  }

  // F29952 · onPress
  function make29952(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_openFeedbackPage = value4.openFeedbackPage;
      const value5 = env[2];
      return get_openFeedbackPage(value5);
    }, env);
  }

  // F29953 · onPress
  function make29953(env) {
    return H.capture(function onPress() {
      const value = env[9];
      value();
      return void 0;
    }, env);
  }

  // F29954
  function make29954(env) {
    return H.capture(function fn29954(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F29955 · onClose
  function make29955(env) {
    return H.capture(function onClose() {
      const value = env[5];
      return value(false);
    }, env);
  }

  // F29956 · reset
  function make29956(env) {
    return H.capture(function reset() {
      "use strict";
      const value = env[0];
      const get_setState = value.setState;
      const value2 = {message: null, detail: "", retrying: false, feedbackScene: null};
      Reflect.apply(get_setState, value, [value2]);
      return void 0;
    }, env);
  }

  // F29957 · retry
  function make29957(env) {
    return H.capture(function retry() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r4 = r3.retryRequested;
      if (!(r4)) {
        r1 = true;
        r3.retryRequested = r1;
        r5 = r3.setState;
        r4 = {retrying: true};
        r4 = Reflect.apply(r5, r3, [r4]);
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r0 = 120;
        r1 = void 0;
        r2 = make35633(r2);
        r2 = Reflect.apply(r4, r1, [r2, r0]);
        r3.retryTimer = r2;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29958 · leave
  function make29958(env) {
    return H.capture(function leave() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r0 = false;
      r1.retryRequested = r0;
      r2 = r1.retryTimer;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.retryTimer;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1.reset;
      r2 = Reflect.apply(r2, r1, []);
      r2 = r1.props;
      r1 = r2.onLeave;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35629
  function make35629(env) {
    return H.capture(function fn35629() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37971(scope));
    }, env);
  }

  // F35630 · shareDiag
  function make35630(env) {
    return H.capture(function shareDiag() {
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

  // F35631
  function make35631(env) {
    return H.capture(function fn35631(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F35632
  function make35632(env) {
    return H.capture(function fn35632() {
      const value = env[4];
      return value(false);
    }, env);
  }

  // F35633
  function make35633(env) {
    return H.capture(function fn35633() {
      "use strict";
      const value = env[0];
      value.retryTimer = null;
      const get_reset = value.reset;
      Reflect.apply(get_reset, value, []);
      return void 0;
    }, env);
  }

  // F37971 · ?anon_0_
  function make37971(env) {
    return H.capture(function fn37971() {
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
              if (r0 === r4) { block = 566; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = void 0;
              r13 = "";
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = "misc.diag.failed";
              r8 = "misc.diag.ready";
              if (r17 === r7) { block = 532; continue; }
            case 69:
              handler = 484;
              r2 = r4;
              r1[4] = r4;
              r17 = r1[1];
              if (r16 === r17) { block = 317; continue; }
              if (r5 === r17) { block = 277; continue; }
              if (r4 === r17) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 138; continue; }
              r17 = r1[0];
              r17 = r17.p;
              r18 = r17[7];
              r17 = r17[3];
              r17 = Reflect.apply(r17, r14, [r8]);
              r17 = Reflect.apply(r18, r14, [r17]);
              r1[3] = r5;
              block = 227; continue;
            case 138:
              handler = 484;
              r1[3] = r16;
              r17 = r1[0];
              r17 = r17.p;
              r18 = r17[8];
              r18.current = r10;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 188:
              handler = 484;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 197:
              handler = 484;
              r17 = r1[0];
              r1[3] = r5;
              r17 = r17.p;
              r18 = r17[7];
              r17 = r17[3];
              r17 = Reflect.apply(r17, r14, [r9]);
              r17 = Reflect.apply(r18, r14, [r17]);
            case 227:
              handler = 484;
              r1[3] = r16;
              r17 = r1[0];
              r17 = r17.p;
              r18 = r17[8];
              r18.current = r10;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 277:
              handler = 484;
              r18 = r1[0];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18.p;
              r19 = r18[8];
              r19.current = r10;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r14, [r10]);
              throw r17;
            case 317:
              handler = 484;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 456; continue; }
              r1[0] = r12;
              r17 = r11[8];
              r17 = r17.current;
              if (r17) { block = 437; continue; }
              r17 = r11[8];
              r17.current = r15;
              r17 = r11[6];
              r17 = Reflect.apply(r17, r14, [r15]);
              r17 = r11[7];
              r17 = Reflect.apply(r17, r14, [r13]);
              r1[3] = r4;
              r17 = r12.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[9];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.shareDiagnosticBundle;
              r18 = Reflect.apply(r17, r14, []);
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 437:
              handler = 484;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 456:
              handler = 484;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 475:
              handler = 484;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 484:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 523; continue; }
              if (r5 === r17) { block = 514; continue; }
              r1[1] = r4;
              block = 69; continue;
            case 514:
              handler = -1;
              r1[1] = r5;
              block = 69; continue;
            case 523:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 532:
              handler = -1;
              if (r3 === r5) { block = 564; continue; }
              if (r3 === r4) { block = 552; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 552:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 564:
              handler = -1;
              throw r0;
            case 566:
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

  return make2970(void 0);
};
