// Metro 2082 · AnchoredPopoverMenu
module.exports = function(H) {
  // F2083
  function make2083(env) {
    return H.capture(function module2082(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14621(scope);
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
      scope[7] = 6;
      scope[8] = 8;
      scope[9] = 300;
      scope[10] = 240;
      scope[11] = 420;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {layer: null, scroll: null, panel: null, heading: null};
      const value14 = {flex: 1};
      value13.layer = value14;
      const value15 = {flexShrink: 1};
      value13.scroll = value15;
      const value16 = {position: "absolute", borderRadius: 12, borderCurve: "continuous", borderWidth: 1, paddingVertical: 4, overflow: "hidden", shadowColor: null, shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: null, elevation: 12};
      const value17 = dependencies[11];
      const imported9 = metroRequire(value17);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value16.shadowColor = get_shadow;
      const value18 = {width: 0, height: 6};
      value16.shadowOffset = value18;
      value13.panel = value16;
      const value19 = {fontSize: 12, lineHeight: 18, paddingHorizontal: 12, paddingTop: 4, paddingBottom: 2};
      value13.heading = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[12] = value20;
      return void 0;
    }, env);
  }

  // F14621 · AnchoredPopoverMenu
  function make14621(env) {
    return H.capture(function AnchoredPopoverMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, step;
      r18 = H.scope(env);
      r9 = arg1;
      r25 = r9.visible;
      r18[0] = r25;
      r17 = r9.anchor;
      r18[1] = r17;
      r31 = r9.title;
      r40 = r9.onClose;
      r12 = r9.onDismiss;
      r27 = r9.children;
      r15 = r9.avoidKeyboard;
      r5 = void 0;
      if (!(!(r15 === r5))) {
        r15 = false;
      }
      r26 = env;
      r18[2] = r15;
      r18[3] = r5;
      r18[4] = r5;
      r18[5] = r5;
      r38 = r26[0];
      r28 = r26[1];
      r9 = r28[7];
      r9 = Reflect.apply(r38, r5, [r9]);
      r9 = r9.useTheme;
      r9 = Reflect.apply(r9, r5, []);
      r34 = r9.colors;
      r9 = r28[8];
      r9 = Reflect.apply(r38, r5, [r9]);
      r9 = r9.useWindowSize;
      r9 = Reflect.apply(r9, r5, []);
      r16 = r9.width;
      r13 = r9.height;
      r10 = r26[2];
      r9 = r10.useState;
      r7 = null;
      r11 = Reflect.apply(r9, r5, [r7]);
      r19 = r11;
      r9 = H.begin(r19);
      r11 = r19;
      step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
      r11 = r9;
      r4 = r11 === r5;
      r11 = void 0;
      if (!(r4)) {
        r11 = r14;
      }
      r14 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
        r20 = r9;
        r6 = r20 === r5;
        r14 = void 0;
        r4 = r6;
        if (!(r6)) {
          r14 = r19;
          r4 = r6;
        }
      }
      r18[3] = r14;
      if (!(r4)) {
        H.close(r9, false);
      }
      r9 = r10.useRef;
      r9 = Reflect.apply(r9, r5, [r11]);
      if (r11) {
        r9.current = r11;
      }
      r35 = r11;
      if (!(!(r35 == r7))) {
        r35 = r9.current;
      }
      r9 = r10.useState;
      r11 = Reflect.apply(r9, r5, [r13]);
      r19 = r11;
      r9 = H.begin(r19);
      r11 = r19;
      step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
      r11 = r9;
      r4 = r11 === r5;
      r11 = void 0;
      if (!(r4)) {
        r11 = r14;
      }
      r14 = void 0;
      if (!(r4)) {
        step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
        r20 = r9;
        r6 = r20 === r5;
        r14 = void 0;
        r4 = r6;
        if (!(r6)) {
          r14 = r19;
          r4 = r6;
        }
      }
      r18[4] = r14;
      if (!(r4)) {
        H.close(r9, false);
      }
      r9 = r10.useState;
      r3 = 0;
      r9 = Reflect.apply(r9, r5, [r3]);
      r20 = r9;
      r14 = H.begin(r20);
      r9 = r20;
      step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
      r9 = r14;
      r4 = r9 === r5;
      r9 = void 0;
      if (!(r4)) {
        r9 = r19;
      }
      r19 = void 0;
      if (!(r4)) {
        step = H.next(r14); if (step) { r20 = step.value; } else { r14 = r20 = void 0; };
        r21 = r14;
        r6 = r21 === r5;
        r19 = void 0;
        r4 = r6;
        if (!(r6)) {
          r19 = r20;
          r4 = r6;
        }
      }
      r18[5] = r19;
      if (!(r4)) {
        H.close(r14, false);
      }
      r20 = r10.useEffect;
      r19 = [];
      r19[0] = r25;
      r19[1] = r15;
      r14 = make25376(r18);
      r14 = Reflect.apply(r20, r5, [r14, r19]);
      r14 = r10.useEffect;
      r10 = [];
      r10[0] = r25;
      r10[1] = r17;
      r10[2] = r16;
      r10[3] = r13;
      r10[4] = r9;
      r10[5] = r11;
      r9 = make25377(r18);
      r9 = Reflect.apply(r14, r5, [r9, r10]);
      r36 = r13;
      if (r15) {
        r9 = globalThis;
        r10 = H.globalValue("Math");
        r9 = r10.min;
        r36 = Reflect.apply(r9, r10, [r13, r11]);
      }
      r9 = globalThis;
      r11 = H.globalValue("Math");
      r10 = r11.min;
      r4 = r26[9];
      r1 = 16;
      r1 = r16 - r1;
      r33 = Reflect.apply(r10, r11, [r4, r1]);
      r2 = 0;
      if (r35) {
        r10 = r35.y;
        r4 = r26[8];
        r1 = r10 - r4;
        r4 = r26[7];
        r2 = r1 - r4;
      }
      r0 = 0;
      if (r35) {
        r11 = r35.y;
        r10 = r35.height;
        r10 = r11 + r10;
        r10 = r36 - r10;
        r4 = r26[8];
        r1 = r10 - r4;
        r4 = r26[7];
        r0 = r1 - r4;
      }
      r4 = false;
      if (r35) {
        r6 = r26[10];
        r6 = r0 < r6;
        if (r6) {
          r6 = r2 > r0;
        }
        r4 = r6;
      }
      r1 = 0;
      if (r35) {
        if (r4) {
          r0 = r2;
        }
        r1 = r0;
      }
      r13 = H.globalValue("Math");
      r11 = r13.max;
      r14 = H.globalValue("Math");
      r10 = r14.min;
      r6 = r26[11];
      r10 = Reflect.apply(r10, r14, [r1, r6]);
      r20 = Reflect.apply(r11, r13, [r3, r10]);
      if (!(r35)) {
        r37 = r26[8];
      } else {
        r11 = H.globalValue("Math");
        r10 = r11.max;
        r6 = r26[8];
        r14 = H.globalValue("Math");
        r13 = r14.min;
        r17 = r35.x;
        r9 = r35.width;
        r9 = r17 + r9;
        r9 = r9 - r33;
        r16 = r16 - r33;
        r1 = r16 - r6;
        r9 = Reflect.apply(r13, r14, [r9, r1]);
        r37 = Reflect.apply(r10, r11, [r6, r9]);
      }
      r9 = r28[9];
      r9 = Reflect.apply(r38, r5, [r9]);
      r9 = r9.useMenuPresence;
      r30 = Reflect.apply(r9, r5, [r25]);
      r29 = r26[6];
      r11 = r29.jsx;
      r23 = r26[3];
      r10 = r23.Modal;
      r9 = {transparent: true, visible: null, animationType: "fade", onRequestClose: null, onDismiss: null, children: null};
      r9.visible = r25;
      r9.onRequestClose = r40;
      r9.onDismiss = r12;
      r14 = r29.jsx;
      r13 = r23.KeyboardAvoidingView;
      r12 = {style: null, enabled: null, behavior: "height", children: null};
      r32 = r26[12];
      r16 = r32.layer;
      r12.style = r16;
      r12.enabled = r15;
      r17 = r29.jsxs;
      r16 = r23.View;
      r15 = {style: null, onLayout: null, children: null};
      r19 = r32.layer;
      r15.style = r19;
      r18 = make25378(r18);
      r15.onLayout = r18;
      r22 = r29.jsx;
      r21 = r26[4];
      r18 = r21.default;
      r19 = r18.View;
      r18 = {style: null, pointerEvents: null, children: null};
      r24 = r23.StyleSheet;
      r39 = r24.absoluteFill;
      r24 = [];
      r24[0] = r39;
      r39 = r30.backdropStyle;
      r24[1] = r39;
      r18.style = r24;
      r24 = "none";
      r39 = r24;
      if (r25) {
        r39 = "auto";
      }
      r18.pointerEvents = r39;
      r39 = r29.jsx;
      r28 = r28[10];
      r28 = Reflect.apply(r38, r5, [r28]);
      r38 = r28.ModalBackdrop;
      r28 = {onDismiss: null, accessibilityLabel: null};
      r28.onDismiss = r40;
      r28.accessibilityLabel = r31;
      r28 = Reflect.apply(r39, r5, [r38, r28]);
      r18.children = r28;
      r19 = Reflect.apply(r22, r5, [r19, r18]);
      r18 = [];
      r18[0] = r19;
      r22 = r30.mounted;
      r19 = null;
      if (r22) {
        r19 = null;
        if (r35) {
          r6 = r20 > r3;
          r19 = null;
          if (r6) {
            r22 = r29.jsx;
            r21 = r21.default;
            r21 = r21.View;
            r38 = r32.panel;
            r28 = [];
            r28[0] = r38;
            r38 = r30.contentStyle;
            r28[1] = r38;
            r30 = r30.shadowOffStyle;
            r28[2] = r30;
            r30 = {left: null, width: null, maxHeight: null, backgroundColor: null, borderColor: null};
            r30.left = r37;
            r30.width = r33;
            r30.maxHeight = r20;
            r20 = r34.menuBg;
            r30.backgroundColor = r20;
            r20 = r34.menuBorder;
            r30.borderColor = r20;
            if (!(r4)) {
              r33 = {top: null};
              r37 = r35.y;
              r20 = r35.height;
              r20 = r37 + r20;
              r4 = r26[7];
              r20 = r20 + r4;
              r33.top = r20;
            } else {
              r20 = {bottom: null};
              r35 = r35.y;
              r35 = r36 - r35;
              r4 = r26[7];
              r3 = r35 + r4;
              r20.bottom = r3;
              r33 = r20;
            }
            r20 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, children: null};
            r43 = r30;
            r42 = r33;
            r33 = H.spread(r43, r42);
            r28[3] = r30;
            r20.style = r28;
            if (r25) {
              r24 = "auto";
            }
            r20.pointerEvents = r24;
            r25 = r29.jsxs;
            r24 = r23.ScrollView;
            r23 = {style: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "always", keyboardDismissMode: "none", children: null};
            r28 = r32.scroll;
            r23.style = r28;
            r28 = null;
            if (r31) {
              r30 = r29.jsx;
              r26 = r26[5];
              r29 = r26.default;
              r26 = {style: null, numberOfLines: 1, children: null};
              r33 = r32.heading;
              r32 = [];
              r32[0] = r33;
              r33 = {color: null};
              r34 = r34.textMuted;
              r33.color = r34;
              r32[1] = r33;
              r26.style = r32;
              r26.children = r31;
              r28 = Reflect.apply(r30, r5, [r29, r26]);
            }
            r26 = [];
            r26[0] = r28;
            r26[1] = r27;
            r23.children = r26;
            r23 = Reflect.apply(r25, r5, [r24, r23]);
            r20.children = r23;
            r19 = Reflect.apply(r22, r5, [r21, r20]);
          }
        }
      }
      r18[1] = r19;
      r15.children = r18;
      r15 = Reflect.apply(r17, r5, [r16, r15]);
      r12.children = r15;
      r12 = Reflect.apply(r14, r5, [r13, r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r5, [r10, r9]);
      return r9;
    }, env);
  }

  // F25376
  function make25376(env) {
    return H.capture(function fn25376() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[0];
            if (!r1) { block = 17; continue; }
            r1 = r2[2];
            if (r1) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r1 = H.scope(env);
            r5 = make33139(r2);
            r2 = env.p;
            r2 = r2[3];
            r6 = r2.Keyboard;
            r4 = r6.addListener;
            r3 = "keyboardDidShow";
            r3 = Reflect.apply(r4, r6, [r3, r5]);
            r1[0] = r3;
            r6 = r2.Keyboard;
            r4 = r6.addListener;
            r3 = "keyboardDidHide";
            r3 = Reflect.apply(r4, r6, [r3, r5]);
            r1[1] = r3;
            r4 = r2.Keyboard;
            r3 = r4.addListener;
            r2 = "keyboardDidChangeFrame";
            r2 = Reflect.apply(r3, r4, [r2, r5]);
            r1[2] = r2;
            r1 = make33140(r1);
            return r1;
        }
      }
    }, env);
  }

  // F25377
  function make25377(env) {
    return H.capture(function fn25377() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[0];
      if (!(r2)) {
        r2 = r3[3];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r4 = H.globalValue("requestAnimationFrame");
      r0 = void 0;
      r3 = make33141(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      r2[0] = r3;
      r2 = make33142(r2);
      return r2;
    }, env);
  }

  // F25378 · onLayout
  function make25378(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[4];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F33139 · remeasure
  function make33139(env) {
    return H.capture(function remeasure() {
      const value = env[5];
      const value2 = make37100(void 0);
      return value(value2);
    }, env);
  }

  // F33140
  function make33140(env) {
    return H.capture(function fn33140() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      const value3 = env[2];
      const get_remove3 = value3.remove;
      Reflect.apply(get_remove3, value3, []);
      return void 0;
    }, env);
  }

  // F33141
  function make33141(env) {
    return H.capture(function fn33141() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[1];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make37101(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33142
  function make33142(env) {
    return H.capture(function fn33142() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[0];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F37100
  function make37100(env) {
    return H.capture(function fn37100(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F37101
  function make37101(env) {
    return H.capture(function fn37101(arg1, arg2, arg3, arg4) {
      const value = env[3];
      const value2 = {x: null, y: null, width: null, height: null};
      value2.x = arg1;
      value2.y = arg2;
      value2.width = arg3;
      value2.height = arg4;
      return value(value2);
    }, env);
  }

  return make2083(void 0);
};
