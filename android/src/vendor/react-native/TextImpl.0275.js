// Metro 275 · TextImpl
module.exports = function(H) {
  // F276
  function make276(env) {
    return H.capture(function module275(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make4692(scope);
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
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[3] = value9;
      const value10 = dependencies[3];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      const value12 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[4] = value12;
      const value13 = dependencies[3];
      const imported9 = metroRequire(value13);
      const get_default5 = imported9.default;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      const value15 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[5] = value15;
      const value16 = dependencies[3];
      const imported11 = metroRequire(value16);
      const get_default6 = imported11.default;
      const value17 = dependencies[7];
      const imported12 = metroRequire(value17);
      const value18 = Reflect.apply(get_default6, imported11, [imported12]);
      const value19 = dependencies[3];
      const imported13 = metroRequire(value19);
      const get_default7 = imported13.default;
      const value20 = dependencies[8];
      const imported14 = metroRequire(value20);
      Reflect.apply(get_default7, imported13, [imported14]);
      const value21 = dependencies[3];
      const imported15 = metroRequire(value21);
      const get_default8 = imported15.default;
      const value22 = dependencies[9];
      const imported16 = metroRequire(value22);
      const value23 = Reflect.apply(get_default8, imported15, [imported16]);
      scope[6] = value23;
      const value24 = dependencies[0];
      const imported17 = metroRequire(value24);
      const get_default9 = imported17.default;
      const value25 = dependencies[10];
      const imported18 = metroRequire(value25);
      const value26 = Reflect.apply(get_default9, imported17, [imported18]);
      scope[7] = value26;
      const value27 = dependencies[11];
      const imported19 = metroRequire(value27);
      scope[8] = imported19;
      const fn_TextImpl = make4695(scope);
      fn_TextImpl.displayName = "Text";
      scope[10] = make4696(void 0);
      const get_forwardRef = value26.forwardRef;
      const fn_PressableVirtualText_withRef = make4693(scope);
      const value28 = Reflect.apply(get_forwardRef, value26, [fn_PressableVirtualText_withRef]);
      scope[11] = value28;
      const get_forwardRef2 = value26.forwardRef;
      const fn_PressableText_withRef = make4694(scope);
      const value29 = Reflect.apply(get_forwardRef2, value26, [fn_PressableText_withRef]);
      scope[12] = value29;
      const value30 = {auto: true, text: true, none: false, contain: true, all: true};
      scope[13] = value30;
      const value31 = {auto: "auto", top: "top", bottom: "bottom", middle: "center"};
      scope[14] = value31;
      const get_default10 = value18.default;
      const get_create = get_default10.create;
      const value32 = {default: null};
      const value33 = {overflow: "hidden"};
      value32.default = value33;
      const value34 = Reflect.apply(get_create, get_default10, [value32]);
      scope[15] = value34;
      exports.default = fn_TextImpl;
      return void 0;
    }, env);
  }

  // F4692 · useTextPressability
  function make4692(env) {
    return H.capture(function useTextPressability(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r6 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r19 = r4.onLongPress;
      r3[0] = r19;
      r18 = r4.onPress;
      r3[1] = r18;
      r17 = r4.onPressIn;
      r3[2] = r17;
      r16 = r4.onPressOut;
      r3[3] = r16;
      r13 = r4.onResponderGrant;
      r3[4] = r13;
      r12 = r4.onResponderMove;
      r3[5] = r12;
      r11 = r4.onResponderRelease;
      r3[6] = r11;
      r10 = r4.onResponderTerminate;
      r3[7] = r10;
      r9 = r4.onResponderTerminationRequest;
      r3[8] = r9;
      r5 = r4.onStartShouldSetResponder;
      r3[9] = r5;
      r20 = r4.pressRetentionOffset;
      r3[10] = r20;
      r8 = r4.suppressHighlighting;
      r1 = void 0;
      r3[11] = r1;
      r3[12] = r1;
      r3[13] = r1;
      r4 = r6[7];
      r7 = r4.useState;
      r0 = false;
      r7 = Reflect.apply(r7, r1, [r0]);
      r15 = r7;
      r14 = H.begin(r15);
      r7 = r15;
      step = H.next(r14); if (step) { r21 = step.value; } else { r14 = r21 = void 0; };
      r7 = r14;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r21;
      }
      r3[11] = r7;
      if (!(r0)) {
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r15 = r14;
        r0 = r15 === r1;
      }
      if (!(r0)) {
        H.close(r14, false);
      }
      r15 = r4.useMemo;
      r14 = [];
      r14[0] = r20;
      r14[1] = r19;
      r14[2] = r18;
      r14[3] = r17;
      r14[4] = r16;
      r14[5] = r8;
      r8 = make19558(r3);
      r8 = Reflect.apply(r15, r1, [r8, r14]);
      r6 = r6[3];
      r6 = r6.default;
      r14 = Reflect.apply(r6, r1, [r8]);
      r3[12] = r14;
      r8 = r4.useMemo;
      r6 = [];
      r6[0] = r14;
      r6[1] = r13;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r5;
      r5 = make19559(r3);
      r6 = Reflect.apply(r8, r1, [r5, r6]);
      r3[13] = r6;
      r5 = r4.useMemo;
      r4 = [];
      r4[0] = r7;
      r4[1] = r6;
      r3 = make19560(r3);
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      return r3;
    }, env);
  }

  // F4693 · PressableVirtualText_withRef
  function make4693(env) {
    return H.capture(function PressableVirtualText_withRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r3 = env;
      r4 = arg1;
      r10 = r4.textProps;
      r5 = r4.textPressabilityProps;
      r4 = r3[9];
      r1 = void 0;
      r7 = Reflect.apply(r4, r1, [r5]);
      r6 = r7;
      r4 = H.begin(r6);
      r7 = r6;
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r8;
      }
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r9 = r4;
        r2 = r9 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = r3[10];
      r9 = r10.style;
      r5 = r5.onPress;
      if (!(typeof r4 === "function")) {
        r12 = "Trying to call a non-function";
        r4 = H.invalid(r12);
      }
      r6 = arg2;
      r4 = r3[8];
      r5 = r4.jsx;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[12];
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.NativeVirtualText;
      r3 = {};
      r12 = r3;
      r11 = r10;
      r10 = H.spread(r12, r11);
      H.own(r3, "style", r9);
      r12 = r3;
      r11 = r8;
      r8 = H.spread(r12, r11);
      H.own(r3, "isHighlighted", r7);
      r0 = true;
      H.own(r3, "isPressable", r0);
      H.own(r3, "ref", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F4694 · PressableText_withRef
  function make4694(env) {
    return H.capture(function PressableText_withRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r3 = env;
      r5 = arg1;
      r4 = r5.selectable;
      r10 = r5.textProps;
      r6 = r5.textPressabilityProps;
      r5 = r3[9];
      r1 = void 0;
      r7 = Reflect.apply(r5, r1, [r6]);
      r9 = r7;
      r5 = H.begin(r9);
      r7 = r9;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r8;
      }
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r11 = r5;
        r2 = r11 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r9;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r5, false);
      }
      r5 = r3[10];
      r9 = r10.style;
      r6 = r6.onPress;
      if (!(typeof r5 === "function")) {
        r13 = "Trying to call a non-function";
        r5 = H.invalid(r13);
      }
      r0 = true;
      if (!(r4 === r0)) {
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[12];
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.NativeText;
      } else {
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[12];
        r4 = Reflect.apply(r6, r1, [r4]);
        r5 = r4.NativeSelectableText;
      }
      r6 = arg2;
      r3 = r3[8];
      r4 = r3.jsx;
      r3 = {};
      r13 = r3;
      r12 = r10;
      r10 = H.spread(r13, r12);
      H.own(r3, "style", r9);
      r13 = r3;
      r12 = r8;
      r8 = H.spread(r13, r12);
      H.own(r3, "isHighlighted", r7);
      H.own(r3, "isPressable", r0);
      H.own(r3, "ref", r6);
      r3 = Reflect.apply(r4, r1, [r5, r3]);
      return r3;
    }, env);
  }

  // F4695 · TextImpl
  function make4695(env) {
    return H.capture(function TextImpl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r32 = arg1;
              r7 = r32.ref;
              r11 = r32.accessible;
              r12 = r32.accessibilityLabel;
              r33 = r32.accessibilityRole;
              r37 = r32.accessibilityState;
              r14 = r32.allowFontScaling;
              r41 = r32["aria-busy"];
              r40 = r32["aria-checked"];
              r1 = r32["aria-disabled"];
              r38 = r32["aria-expanded"];
              r15 = r32["aria-hidden"];
              r34 = r32["aria-label"];
              r4 = r32["aria-live"];
              r16 = r32["aria-selected"];
              r2 = r32.children;
              r9 = r32.ellipsizeMode;
              r8 = r32.disabled;
              r31 = r32.id;
              r35 = r32.nativeID;
              r29 = r32.numberOfLines;
              r28 = r32.onLongPress;
              r27 = r32.onPress;
              r26 = r32.onPressIn;
              r25 = r32.onPressOut;
              r24 = r32.onResponderGrant;
              r23 = r32.onResponderMove;
              r22 = r32.onResponderRelease;
              r21 = r32.onResponderTerminate;
              r20 = r32.onResponderTerminationRequest;
              r19 = r32.onStartShouldSetResponder;
              r18 = r32.pressRetentionOffset;
              r0 = r32.role;
              r36 = r32.selectable;
              r30 = r32.selectionColor;
              r17 = r32.suppressHighlighting;
              r39 = r32.style;
              r48 = {};
              r5 = null;
              r46 = Object.setPrototypeOf({ref: 0, accessible: 0, accessibilityLabel: 0, accessibilityRole: 0, accessibilityState: 0, allowFontScaling: 0, "aria-busy": 0, "aria-checked": 0, "aria-disabled": 0, "aria-expanded": 0, "aria-hidden": 0, "aria-label": 0, "aria-live": 0, "aria-selected": 0, children: 0, ellipsizeMode: 0, disabled: 0, id: 0, nativeID: 0, numberOfLines: 0, onLongPress: 0, onPress: 0, onPressIn: 0, onPressOut: 0, onResponderGrant: 0, onResponderMove: 0, onResponderRelease: 0, onResponderTerminate: 0, onResponderTerminationRequest: 0, onStartShouldSetResponder: 0, pressRetentionOffset: 0, role: 0, selectable: 0, selectionColor: 0, suppressHighlighting: 0, style: 0}, r5);
              r47 = r32;
              r6 = H.spread(r48, r47, r46);
              r3 = void 0;
              r10 = void 0;
              r13 = void 0;
              if (!(r34 == r5)) { block = 243; continue; }
              r34 = r12;
            case 243:
              handler = -1;
              r45 = r1;
              if (!(r45 == r5)) { block = 267; continue; }
              r32 = r37 == r5;
              r12 = void 0;
              if (r32) { block = 264; continue; }
              r12 = r37.disabled;
            case 264:
              handler = -1;
              r45 = r12;
            case 267:
              handler = -1;
              r12 = r8;
              if (!(r12 == r5)) { block = 277; continue; }
              r12 = r45;
            case 277:
              handler = -1;
              r32 = r12 !== r45;
              if (!r32) { block = 319; continue; }
              r42 = r12 != r5;
              if (!r42) { block = 297; continue; }
              r43 = false;
              r42 = r12 !== r43;
            case 297:
              handler = -1;
              if (r42) { block = 316; continue; }
              r43 = r45 != r5;
              if (!r43) { block = 313; continue; }
              r44 = false;
              r43 = r45 !== r44;
            case 313:
              handler = -1;
              r42 = r43;
            case 316:
              handler = -1;
              r32 = r42;
            case 319:
              handler = -1;
              if (r32) { block = 345; continue; }
              if (!(r41 == r5)) { block = 345; continue; }
              if (!(r40 == r5)) { block = 345; continue; }
              if (!(r1 == r5)) { block = 345; continue; }
              if (!(r38 == r5)) { block = 345; continue; }
              r32 = r37;
              if (r16 == r5) { block = 455; continue; }
            case 345:
              handler = -1;
              if (!(r37 == r5)) { block = 384; continue; }
              r1 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
              r1.busy = r41;
              r1.checked = r40;
              r1.disabled = r12;
              r1.expanded = r38;
              r1.selected = r16;
              r32 = r1;
              block = 455; continue;
            case 384:
              handler = -1;
              if (!(r41 == r5)) { block = 393; continue; }
              r41 = r37.busy;
            case 393:
              handler = -1;
              r1 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
              r1.busy = r41;
              if (!(r40 == r5)) { block = 417; continue; }
              r40 = r37.checked;
            case 417:
              handler = -1;
              r1.checked = r40;
              r1.disabled = r12;
              if (!(r38 == r5)) { block = 435; continue; }
              r38 = r37.expanded;
            case 435:
              handler = -1;
              r1.expanded = r38;
              if (!(r16 == r5)) { block = 448; continue; }
              r16 = r37.selected;
            case 448:
              handler = -1;
              r1.selected = r16;
              r32 = r1;
            case 455:
              handler = -1;
              if (r15 === r3) { block = 483; continue; }
              r6.accessibilityElementsHidden = r15;
              r1 = true;
              if (!(r15 === r1)) { block = 483; continue; }
              r1 = "no-hide-descendants";
              r6.importantForAccessibility = r1;
            case 483:
              handler = -1;
              if (r4 === r3) { block = 508; continue; }
              r1 = "none";
              r15 = "off";
              if (r4 === r15) { block = 502; continue; }
              r1 = r4;
            case 502:
              handler = -1;
              r6.accessibilityLiveRegion = r1;
            case 508:
              handler = -1;
              if (!(r11 == r5)) { block = 526; continue; }
              r1 = r27 != r5;
              if (r1) { block = 523; continue; }
              r1 = r28 != r5;
            case 523:
              handler = -1;
              r11 = r1;
            case 526:
              handler = -1;
              r1 = r27 != r5;
              if (r1) { block = 537; continue; }
              r1 = r28 != r5;
            case 537:
              handler = -1;
              if (r1) { block = 544; continue; }
              r1 = r19 != r5;
            case 544:
              handler = -1;
              if (!r1) { block = 553; continue; }
              r4 = true;
              r1 = r12 !== r4;
            case 553:
              handler = -1;
              r15 = r1;
              if (!r15) { block = 563; continue; }
              r15 = r33 == r5;
            case 563:
              handler = -1;
              if (!r15) { block = 570; continue; }
              r15 = r0 == r5;
            case 570:
              handler = -1;
              if (!(r33 == r5)) { block = 586; continue; }
              r4 = void 0;
              if (!r15) { block = 583; continue; }
              r4 = "link";
            case 583:
              handler = -1;
              r33 = r4;
            case 586:
              handler = -1;
              r4 = void 0;
              if (r15) { block = 594; continue; }
              r4 = r0;
            case 594:
              handler = -1;
              r0 = env;
              r16 = r30 != r5;
              r15 = void 0;
              if (!r16) { block = 620; continue; }
              r16 = r0[5];
              r16 = r16.default;
              r15 = Reflect.apply(r16, r3, [r30]);
            case 620:
              handler = -1;
              r30 = r29;
              if (r29 == r5) { block = 638; continue; }
              r16 = 0;
              r30 = r29;
              if (r30 >= r16) { block = 638; continue; }
              r30 = 0;
            case 638:
              handler = -1;
              r16 = r0[4];
              r16 = r16.default;
              r40 = Reflect.apply(r16, r3, [r39]);
              r16 = r36;
              r37 = r39;
              if (r40 == r5) { block = 834; continue; }
              r29 = r40.fontWeight;
              r42 = null;
              if (!(typeof r29 === "number")) { block = 709; continue; }
              r29 = {};
              r38 = globalThis;
              r41 = H.globalValue("String");
              r38 = r40.fontWeight;
              r38 = Reflect.apply(r41, r3, [r38]);
              r29.fontWeight = r38;
              r42 = r29;
            case 709:
              handler = -1;
              r29 = r40.userSelect;
              r41 = r42;
              if (r29 == r5) { block = 756; continue; }
              r38 = r0[13];
              r29 = r40.userSelect;
              r29 = r38[r29];
              r38 = r42;
              if (r42) { block = 744; continue; }
              r38 = {};
            case 744:
              handler = -1;
              r38.userSelect = r3;
              r41 = r38;
              r36 = r29;
            case 756:
              handler = -1;
              r29 = r40.verticalAlign;
              r38 = r41;
              if (r29 == r5) { block = 806; continue; }
              r29 = r41;
              if (r41) { block = 777; continue; }
              r29 = {};
            case 777:
              handler = -1;
              r41 = r0[14];
              r40 = r40.verticalAlign;
              r40 = r41[r40];
              r29.textAlignVertical = r40;
              r29.verticalAlign = r3;
              r38 = r29;
            case 806:
              handler = -1;
              r16 = r36;
              r37 = r39;
              if (r38 == r5) { block = 834; continue; }
              r29 = [];
              r29[0] = r39;
              r29[1] = r38;
              r16 = r36;
              r37 = r29;
            case 834:
              handler = -1;
              r36 = r0[2];
              r29 = r36.defaultTextToOverflowHidden;
              r36 = Reflect.apply(r29, r36, []);
              r29 = r37;
              if (!r36) { block = 878; continue; }
              r36 = r0[15];
              r38 = r36.default;
              r36 = [];
              r36[0] = r38;
              r36[1] = r37;
              r29 = r36;
            case 878:
              handler = -1;
              if (!(r31 == r5)) { block = 885; continue; }
              r31 = r35;
            case 885:
              handler = -1;
              if (r34 === r3) { block = 895; continue; }
              r6.accessibilityLabel = r34;
            case 895:
              handler = -1;
              if (r33 === r3) { block = 905; continue; }
              r6.accessibilityRole = r33;
            case 905:
              handler = -1;
              if (r32 === r3) { block = 915; continue; }
              r6.accessibilityState = r32;
            case 915:
              handler = -1;
              if (r31 === r3) { block = 925; continue; }
              r6.nativeID = r31;
            case 925:
              handler = -1;
              if (r30 === r3) { block = 935; continue; }
              r6.numberOfLines = r30;
            case 935:
              handler = -1;
              if (r16 === r3) { block = 945; continue; }
              r6.selectable = r16;
            case 945:
              handler = -1;
              if (r29 === r3) { block = 955; continue; }
              r6.style = r29;
            case 955:
              handler = -1;
              if (r15 === r3) { block = 965; continue; }
              r6.selectionColor = r15;
            case 965:
              handler = -1;
              if (r4 === r3) { block = 975; continue; }
              r6.role = r4;
            case 975:
              handler = -1;
              r4 = void 0;
              if (!r1) { block = 1041; continue; }
              r15 = {onLongPress: null, onPress: null, onPressIn: null, onPressOut: null, onResponderGrant: null, onResponderMove: null, onResponderRelease: null, onResponderTerminate: null, onResponderTerminationRequest: null, onStartShouldSetResponder: null, pressRetentionOffset: null, suppressHighlighting: null};
              r15.onLongPress = r28;
              r15.onPress = r27;
              r15.onPressIn = r26;
              r15.onPressOut = r25;
              r15.onResponderGrant = r24;
              r15.onResponderMove = r23;
              r15.onResponderRelease = r22;
              r15.onResponderTerminate = r21;
              r15.onResponderTerminationRequest = r20;
              r15.onStartShouldSetResponder = r19;
              r15.pressRetentionOffset = r18;
              r15.suppressHighlighting = r17;
              r4 = r15;
            case 1041:
              handler = -1;
              r15 = r0[7];
              r17 = r15.useContext;
              r15 = r0[6];
              r15 = r15.default;
              r15 = Reflect.apply(r17, r3, [r15]);
              if (r15) { block = 1449; continue; }
              r6.accessible = r11;
              r11 = false;
              r14 = r14 !== r11;
              r6.allowFontScaling = r14;
              r6.disabled = r12;
              if (!(r9 == r5)) { block = 1103; continue; }
              r9 = "tail";
            case 1103:
              handler = -1;
              r6.ellipsizeMode = r9;
              r6.children = r2;
              if (r1) { block = 1243; continue; }
              r9 = true;
              if (r16 === r9) { block = 1185; continue; }
              r9 = r0[8];
              r14 = r9.jsx;
              r12 = r0[0];
              r9 = r0[1];
              r9 = r9[12];
              r9 = Reflect.apply(r12, r3, [r9]);
              r12 = r9.NativeText;
              r9 = {};
              r48 = r9;
              r47 = r6;
              r15 = H.spread(r48, r47);
              H.own(r9, "ref", r7);
              r9 = Reflect.apply(r14, r3, [r12, r9]);
              block = 1241; continue;
            case 1185:
              handler = -1;
              r12 = r0[8];
              r15 = r12.jsx;
              r14 = r0[0];
              r12 = r0[1];
              r12 = r12[12];
              r12 = Reflect.apply(r14, r3, [r12]);
              r14 = r12.NativeSelectableText;
              r12 = {};
              r48 = r12;
              r47 = r6;
              r17 = H.spread(r48, r47);
              H.own(r12, "ref", r7);
              r9 = Reflect.apply(r15, r3, [r14, r12]);
            case 1241:
              handler = -1;
              block = 1297; continue;
            case 1243:
              handler = -1;
              r12 = r0[8];
              r15 = r12.jsx;
              r14 = r0[12];
              r12 = {ref: null, selectable: null, textProps: null, textPressabilityProps: null};
              r12.ref = r7;
              r12.selectable = r16;
              r12.textProps = r6;
              r16 = r4;
              if (!(r4 == r5)) { block = 1287; continue; }
              r16 = {};
            case 1287:
              handler = -1;
              r12.textPressabilityProps = r16;
              r9 = Reflect.apply(r15, r3, [r14, r12]);
            case 1297:
              handler = -1;
              if (r2 == r5) { block = 1447; continue; }
              r12 = globalThis;
              r14 = H.globalValue("Array");
              r12 = r14.isArray;
              r12 = Reflect.apply(r12, r14, [r2]);
              if (!r12) { block = 1337; continue; }
              r14 = r2.length;
              r12 = 3;
              if (r14 <= r12) { block = 1347; continue; }
            case 1337:
              handler = -1;
              if (typeof r2 === "object") { block = 1411; continue; }
              return r9;
            case 1347:
              handler = -1;
              r10 = false;
              r11 = r2;
              r12 = H.begin(r11);
            case 1355:
              handler = -1;
              r14 = r11;
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r15 = r12;
              if (r15 === r3) { block = 1406; continue; }
              handler = 1399;
              r13 = r14;
              if (r14 == r5) { block = 1387; continue; }
              r14 = r13;
              if (typeof r14 === "object") { block = 1389; continue; }
            case 1387:
              handler = 1399;
              block = 1355; continue;
            case 1389:
              handler = 1399;
              r10 = true;
              handler = -1;
              r11 = r12;
              H.close(r11, false);
              block = 1406; continue;
            case 1399:
              handler = -1;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 1406:
              handler = -1;
              if (r10) { block = 1411; continue; }
              return r9;
            case 1411:
              handler = -1;
              r10 = r0[8];
              r12 = r10.jsx;
              r10 = r0[6];
              r11 = r10.default;
              r10 = {value: true, children: null};
              r10.children = r9;
              r10 = Reflect.apply(r12, r3, [r11, r10]);
              return r10;
            case 1447:
              handler = -1;
              return r9;
            case 1449:
              handler = -1;
              r6.disabled = r8;
              r6.children = r2;
              r2 = r0[8];
              r2 = r2.jsx;
              if (r1) { block = 1522; continue; }
              r8 = r0[0];
              r1 = r0[1];
              r1 = r1[12];
              r1 = Reflect.apply(r8, r3, [r1]);
              r8 = r1.NativeVirtualText;
              r1 = {};
              r48 = r1;
              r47 = r6;
              r9 = H.spread(r48, r47);
              H.own(r1, "ref", r7);
              r1 = Reflect.apply(r2, r3, [r8, r1]);
              return r1;
            case 1522:
              handler = -1;
              r1 = r0[11];
              r0 = {ref: null, textProps: null, textPressabilityProps: null};
              r0.ref = r7;
              r0.textProps = r6;
              if (!(r4 == r5)) { block = 1550; continue; }
              r4 = {};
            case 1550:
              handler = -1;
              r0.textPressabilityProps = r4;
              r0 = Reflect.apply(r2, r3, [r1, r0]);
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

  // F4696 · usePressabilityDebugStyle
  function make4696(env) {
    return H.capture(function usePressabilityDebugStyle(arg1) {
    }, env);
  }

  // F19558
  function make19558(env) {
    return H.capture(function fn19558() {
      const value = env[2];
      const value2 = env[3];
      const value3 = {disabled: false, pressRectOffset: null, onLongPress: null, onPress: null, onPressIn: null, onPressOut: null};
      const value4 = env[10];
      value3.pressRectOffset = value4;
      const value5 = env[0];
      value3.onLongPress = value5;
      const value6 = env[1];
      value3.onPress = value6;
      value3.onPressIn = value;
      value3.onPressOut = value2;
      return value3;
    }, env);
  }

  // F19559
  function make19559(env) {
    return H.capture(function fn19559() {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = env;
      r5 = r4[12];
      r0 = null;
      r1 = r5 == r0;
      r2 = null;
      if (!(r1)) {
        r3 = {onResponderGrant: null, onResponderMove: null, onResponderRelease: null, onResponderTerminate: null, onClick: null, onResponderTerminationRequest: null, onStartShouldSetResponder: null};
        r6 = make30490(r4);
        r3.onResponderGrant = r6;
        r6 = make30491(r4);
        r3.onResponderMove = r6;
        r6 = make30492(r4);
        r3.onResponderRelease = r6;
        r6 = make30493(r4);
        r3.onResponderTerminate = r6;
        r6 = r5.onClick;
        r3.onClick = r6;
        r6 = r4[8];
        if (!(!(r6 == r0))) {
          r6 = r5.onResponderTerminationRequest;
        }
        r3.onResponderTerminationRequest = r6;
        r4 = r4[9];
        if (!(!(r4 == r0))) {
          r4 = r5.onStartShouldSetResponder;
        }
        r3.onStartShouldSetResponder = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F19560
  function make19560(env) {
    return H.capture(function fn19560() {
      const value = env[11];
      const value2 = [];
      value2[0] = value;
      const value3 = env[13];
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F30490 · onResponderGrant
  function make30490(env) {
    return H.capture(function onResponderGrant(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[12];
      r3 = r4.onResponderGrant;
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = r1[4];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30491 · onResponderMove
  function make30491(env) {
    return H.capture(function onResponderMove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[12];
      r3 = r4.onResponderMove;
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = r1[5];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30492 · onResponderRelease
  function make30492(env) {
    return H.capture(function onResponderRelease(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[12];
      r3 = r4.onResponderRelease;
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = r1[6];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30493 · onResponderTerminate
  function make30493(env) {
    return H.capture(function onResponderTerminate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[12];
      r3 = r4.onResponderTerminate;
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = r1[7];
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make276(void 0);
};
