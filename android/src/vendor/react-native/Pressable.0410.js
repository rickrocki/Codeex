// Metro 410 · Pressable
module.exports = function(H) {
  // F411
  function make411(env) {
    return H.capture(function module410(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value13;
      const value14 = dependencies[5];
      const imported9 = metroRequire(value14);
      const get_default5 = imported9.default;
      const value15 = dependencies[6];
      const imported10 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[4] = value16;
      const value17 = dependencies[7];
      const imported11 = metroRequire(value17);
      scope[5] = imported11;
      const get_memo = value16.memo;
      const fn_Pressable = make5409(scope);
      const value18 = get_memo(fn_Pressable);
      value18.displayName = "Pressable";
      exports.default = value18;
      return void 0;
    }, env);
  }

  // F5409 · Pressable
  function make5409(env) {
    return H.capture(function Pressable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, step;
      r5 = env;
      r6 = H.scope(null);
      r9 = arg1;
      r15 = r9.ref;
      r51 = {};
      r3 = null;
      r49 = Object.setPrototypeOf({ref: 0}, r3);
      r50 = r9;
      r13 = H.spread(r51, r50, r49);
      r1 = void 0;
      r6[0] = r1;
      r6[1] = r1;
      r6[2] = r1;
      r6[3] = r1;
      r6[4] = r1;
      r6[5] = r1;
      r6[6] = r1;
      r6[7] = r1;
      r6[8] = r1;
      r6[9] = r1;
      r6[10] = r1;
      r6[11] = r1;
      r6[12] = r1;
      r6[13] = r1;
      r6[14] = r1;
      r6[15] = r1;
      r6[16] = r1;
      r6[17] = r1;
      r6[18] = r1;
      r6[19] = r1;
      r6[20] = r1;
      r6[21] = r1;
      r39 = r13.accessible;
      r42 = r13.accessibilityState;
      r41 = r13["aria-live"];
      r34 = r13.android_disableSound;
      r6[0] = r34;
      r38 = r13.android_ripple;
      r45 = r13["aria-busy"];
      r44 = r13["aria-checked"];
      r43 = r13["aria-disabled"];
      r36 = r13["aria-expanded"];
      r37 = r13["aria-label"];
      r9 = r13["aria-selected"];
      r32 = r13.blockNativeResponder;
      r6[1] = r32;
      r31 = r13.cancelable;
      r6[2] = r31;
      r10 = r13.children;
      r30 = r13.delayHoverIn;
      r6[3] = r30;
      r29 = r13.delayHoverOut;
      r6[4] = r29;
      r28 = r13.delayLongPress;
      r6[5] = r28;
      r27 = r13.disabled;
      r6[6] = r27;
      r35 = r13.focusable;
      r26 = r13.hitSlop;
      r6[7] = r26;
      r25 = r13.onBlur;
      r6[8] = r25;
      r24 = r13.onFocus;
      r6[9] = r24;
      r23 = r13.onHoverIn;
      r6[10] = r23;
      r22 = r13.onHoverOut;
      r6[11] = r22;
      r21 = r13.onLongPress;
      r6[12] = r21;
      r20 = r13.onPress;
      r6[13] = r20;
      r19 = r13.onPressIn;
      r6[14] = r19;
      r18 = r13.onPressMove;
      r6[15] = r18;
      r17 = r13.onPressOut;
      r6[16] = r17;
      r16 = r13.pressRetentionOffset;
      r6[17] = r16;
      r12 = r13.style;
      r11 = r13.testOnly_pressed;
      r14 = r13.unstable_pressDelay;
      r6[18] = r14;
      r51 = {};
      r49 = Object.setPrototypeOf({accessible: 0, accessibilityState: 0, "aria-live": 0, android_disableSound: 0, android_ripple: 0, "aria-busy": 0, "aria-checked": 0, "aria-disabled": 0, "aria-expanded": 0, "aria-label": 0, "aria-selected": 0, blockNativeResponder: 0, cancelable: 0, children: 0, delayHoverIn: 0, delayHoverOut: 0, delayLongPress: 0, disabled: 0, focusable: 0, hitSlop: 0, onBlur: 0, onFocus: 0, onHoverIn: 0, onHoverOut: 0, onLongPress: 0, onPress: 0, onPressIn: 0, onPressMove: 0, onPressOut: 0, pressRetentionOffset: 0, style: 0, testOnly_pressed: 0, unstable_pressDelay: 0}, r3);
      r50 = r13;
      r40 = H.spread(r51, r50, r49);
      r7 = r5[4];
      r8 = r7.useRef;
      r33 = Reflect.apply(r8, r1, [r3]);
      r8 = r5[1];
      r8 = r8.default;
      r8 = Reflect.apply(r8, r1, [r15, r33]);
      r15 = r5[3];
      r15 = r15.default;
      r33 = Reflect.apply(r15, r1, [r38, r33]);
      r6[19] = r33;
      r15 = r7.useState;
      r4 = false;
      r15 = Reflect.apply(r15, r1, [r4]);
      r47 = r15;
      r46 = H.begin(r47);
      r15 = r47;
      step = H.next(r46); if (step) { r15 = step.value; } else { r46 = r15 = void 0; };
      r38 = r46;
      r0 = r38 === r1;
      r38 = void 0;
      if (!(r0)) {
        r38 = r15;
      }
      r15 = void 0;
      if (!(r0)) {
        step = H.next(r46); if (step) { r47 = step.value; } else { r46 = r47 = void 0; };
        r48 = r46;
        r2 = r48 === r1;
        r15 = void 0;
        r0 = r2;
        if (!(r2)) {
          r15 = r47;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r46, false);
      }
      if (!(r38)) {
        r0 = true;
        r38 = r11 === r0;
      }
      r11 = [];
      r11[0] = r38;
      r11[1] = r15;
      r46 = r11;
      r38 = H.begin(r46);
      r11 = r46;
      step = H.next(r38); if (step) { r15 = step.value; } else { r38 = r15 = void 0; };
      r11 = r38;
      r0 = r11 === r1;
      r11 = void 0;
      if (!(r0)) {
        r11 = r15;
      }
      r15 = void 0;
      if (!(r0)) {
        step = H.next(r38); if (step) { r46 = step.value; } else { r38 = r46 = void 0; };
        r47 = r38;
        r2 = r47 === r1;
        r15 = void 0;
        r0 = r2;
        if (!(r2)) {
          r15 = r46;
          r0 = r2;
        }
      }
      r6[20] = r15;
      if (!(r0)) {
        H.close(r38, false);
      }
      r0 = typeof r10 === "function";
      if (!(typeof r10 === "function")) {
        r0 = typeof r12 === "function";
      }
      r6[21] = r0;
      if (!(!(r45 == r3))) {
        r2 = r42 == r3;
        r38 = void 0;
        if (!(r2)) {
          r38 = r42.busy;
        }
        r45 = r38;
      }
      r38 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
      r38.busy = r45;
      if (!(!(r44 == r3))) {
        r2 = r42 == r3;
        r45 = void 0;
        if (!(r2)) {
          r45 = r42.checked;
        }
        r44 = r45;
      }
      r38.checked = r44;
      if (!(!(r43 == r3))) {
        r2 = r42 == r3;
        r44 = void 0;
        if (!(r2)) {
          r44 = r42.disabled;
        }
        r43 = r44;
      }
      r38.disabled = r43;
      if (!(!(r36 == r3))) {
        r2 = r42 == r3;
        r43 = void 0;
        if (!(r2)) {
          r43 = r42.expanded;
        }
        r36 = r43;
      }
      r38.expanded = r36;
      if (!(!(r9 == r3))) {
        r2 = r42 == r3;
        r36 = void 0;
        if (!(r2)) {
          r36 = r42.selected;
        }
        r9 = r36;
      }
      r38.selected = r9;
      r36 = r38;
      if (!(r27 == r3)) {
        r9 = {};
        r51 = r9;
        r50 = r38;
        r38 = H.spread(r51, r50);
        H.own(r9, "disabled", r27);
        r36 = r9;
      }
      r38 = r13["aria-valuemax"];
      if (!(!(r38 == r3))) {
        r42 = r13.accessibilityValue;
        r2 = r42 == r3;
        r9 = void 0;
        if (!(r2)) {
          r9 = r42.max;
        }
        r38 = r9;
      }
      r9 = {max: null, min: null, now: null, text: null};
      r9.max = r38;
      r38 = r13["aria-valuemin"];
      if (!(!(r38 == r3))) {
        r43 = r13.accessibilityValue;
        r2 = r43 == r3;
        r42 = void 0;
        if (!(r2)) {
          r42 = r43.min;
        }
        r38 = r42;
      }
      r9.min = r38;
      r38 = r13["aria-valuenow"];
      if (!(!(r38 == r3))) {
        r43 = r13.accessibilityValue;
        r2 = r43 == r3;
        r42 = void 0;
        if (!(r2)) {
          r42 = r43.now;
        }
        r38 = r42;
      }
      r9.now = r38;
      r38 = r13["aria-valuetext"];
      if (!(!(r38 == r3))) {
        r43 = r13.accessibilityValue;
        r2 = r43 == r3;
        r42 = void 0;
        if (!(r2)) {
          r42 = r43.text;
        }
        r38 = r42;
      }
      r9.text = r38;
      r38 = "none";
      r42 = "off";
      if (!(r41 === r42)) {
        if (!(!(r41 == r3))) {
          r41 = r13.accessibilityLiveRegion;
        }
        r38 = r41;
      }
      if (!(!(r37 == r3))) {
        r37 = r13.accessibilityLabel;
      }
      r13 = {};
      r51 = r13;
      r50 = r40;
      r41 = H.spread(r51, r50);
      r2 = r33 == r3;
      r41 = void 0;
      if (!(r2)) {
        r41 = r33.viewProps;
      }
      r51 = r13;
      r50 = r41;
      r41 = H.spread(r51, r50);
      r2 = r39 !== r4;
      H.own(r13, "accessible", r2);
      r39 = r40["aria-modal"];
      if (!(!(r39 == r3))) {
        r39 = r40.accessibilityViewIsModal;
      }
      H.own(r13, "accessibilityViewIsModal", r39);
      H.own(r13, "accessibilityLiveRegion", r38);
      H.own(r13, "accessibilityLabel", r37);
      H.own(r13, "accessibilityState", r36);
      r2 = r35 !== r4;
      H.own(r13, "focusable", r2);
      H.own(r13, "accessibilityValue", r9);
      H.own(r13, "hitSlop", r26);
      r9 = r7.useMemo;
      r7 = [];
      r7[0] = r34;
      r7[1] = r33;
      r7[2] = r32;
      r7[3] = r31;
      r7[4] = r30;
      r7[5] = r29;
      r7[6] = r28;
      r7[7] = r27;
      r7[8] = r26;
      r7[9] = r25;
      r7[10] = r24;
      r7[11] = r23;
      r7[12] = r22;
      r7[13] = r21;
      r7[14] = r20;
      r7[15] = r19;
      r7[16] = r18;
      r7[17] = r17;
      r7[18] = r16;
      r7[19] = r15;
      r7[20] = r0;
      r7[21] = r14;
      r6 = make19871(r6);
      r7 = Reflect.apply(r9, r1, [r6, r7]);
      r6 = r5[0];
      r6 = r6.default;
      r9 = Reflect.apply(r6, r1, [r7]);
      r6 = r5[5];
      r7 = r6.jsxs;
      r5 = r5[2];
      r6 = r5.default;
      r5 = {};
      r51 = r5;
      r50 = r13;
      r13 = H.spread(r51, r50);
      r51 = r5;
      r50 = r9;
      r9 = H.spread(r51, r50);
      H.own(r5, "ref", r8);
      r8 = r12;
      if (!(!(typeof r8 === "function"))) {
        r9 = {pressed: null};
        r9.pressed = r11;
        r8 = Reflect.apply(r12, r1, [r9]);
      }
      H.own(r5, "style", r8);
      H.own(r5, "collapsable", r4);
      r9 = r10;
      if (!(!(typeof r9 === "function"))) {
        r8 = {pressed: null};
        r8.pressed = r11;
        r9 = Reflect.apply(r10, r1, [r8]);
      }
      r8 = [];
      r8[0] = r9;
      r8[1] = r3;
      H.own(r5, "children", r8);
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F19871
  function make19871(env) {
    return H.capture(function fn19871() {
      const value = {cancelable: null, disabled: null, hitSlop: null, pressRectOffset: null, android_disableSound: null, delayHoverIn: null, delayHoverOut: null, delayLongPress: null, delayPressIn: null, onBlur: null, onFocus: null, onHoverIn: null, onHoverOut: null, onLongPress: null, onPress: null, onPressIn: null, onPressMove: null, onPressOut: null, blockNativeResponder: null};
      const value2 = env[2];
      value.cancelable = value2;
      const value3 = env[6];
      value.disabled = value3;
      const value4 = env[7];
      value.hitSlop = value4;
      const value5 = env[17];
      value.pressRectOffset = value5;
      const value6 = env[0];
      value.android_disableSound = value6;
      const value7 = env[3];
      value.delayHoverIn = value7;
      const value8 = env[4];
      value.delayHoverOut = value8;
      const value9 = env[5];
      value.delayLongPress = value9;
      const value10 = env[18];
      value.delayPressIn = value10;
      const value11 = env[8];
      value.onBlur = value11;
      const value12 = env[9];
      value.onFocus = value12;
      const value13 = env[10];
      value.onHoverIn = value13;
      const value14 = env[11];
      value.onHoverOut = value14;
      const value15 = env[12];
      value.onLongPress = value15;
      const value16 = env[13];
      value.onPress = value16;
      value.onPressIn = make30564(env);
      value.onPressMove = make30565(env);
      value.onPressOut = make30566(env);
      const value17 = env[1];
      value.blockNativeResponder = value17;
      return value;
    }, env);
  }

  // F30564 · onPressIn
  function make30564(env) {
    return H.capture(function onPressIn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r6 = r3[19];
      r0 = null;
      if (!(r6 == r0)) {
        r5 = r6.onPressIn;
        r5 = Reflect.apply(r5, r6, [r4]);
      }
      r1 = r3[21];
      if (r1) {
        r5 = r3[20];
        r2 = true;
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r2]);
      }
      r3 = r3[14];
      if (!(r3 == r0)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30565 · onPressMove
  function make30565(env) {
    return H.capture(function onPressMove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[19];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.onPressMove;
        r3 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = r1[15];
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30566 · onPressOut
  function make30566(env) {
    return H.capture(function onPressOut(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r6 = r3[19];
      r0 = null;
      if (!(r6 == r0)) {
        r5 = r6.onPressOut;
        r5 = Reflect.apply(r5, r6, [r4]);
      }
      r1 = r3[21];
      if (r1) {
        r5 = r3[20];
        r2 = false;
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r2]);
      }
      r3 = r3[16];
      if (!(r3 == r0)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make411(void 0);
};
