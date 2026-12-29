// Metro 425 · TouchableWithoutFeedback
module.exports = function(H) {
  // F426
  function make426(env) {
    return H.capture(function module425(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5446(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[0] = value6;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[1] = value9;
      scope[2] = value9;
      const value10 = dependencies[5];
      metroRequire(value10);
      const value11 = ["accessibilityActions", "accessibilityElementsHidden", "accessibilityHint", "accessibilityLanguage", "accessibilityIgnoresInvertColors", "accessibilityLabel", "accessibilityLiveRegion", "accessibilityRole", "accessibilityValue", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "accessibilityViewIsModal", "aria-modal", "hitSlop", "importantForAccessibility", "nativeID", "onAccessibilityAction", "onBlur", "onFocus", "onLayout", "testID"];
      scope[3] = value11;
      return void 0;
    }, env);
  }

  // F5446 · TouchableWithoutFeedback
  function make5446(env) {
    return H.capture(function TouchableWithoutFeedback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = H.scope(null);
              r7 = arg1;
              r2 = void 0;
              r8 = void 0;
              r20 = r7.disabled;
              r1[0] = r20;
              r22 = r7.rejectResponderTermination;
              r1[1] = r22;
              r6 = r7["aria-disabled"];
              r1[2] = r6;
              r21 = r7.accessibilityState;
              r1[3] = r21;
              r19 = r7.hitSlop;
              r1[4] = r19;
              r18 = r7.delayLongPress;
              r1[5] = r18;
              r17 = r7.delayPressIn;
              r1[6] = r17;
              r16 = r7.delayPressOut;
              r1[7] = r16;
              r15 = r7.pressRetentionOffset;
              r1[8] = r15;
              r14 = r7.touchSoundDisabled;
              r1[9] = r14;
              r13 = r7.onBlur;
              r1[10] = r13;
              r12 = r7.onFocus;
              r1[11] = r12;
              r11 = r7.onLongPress;
              r1[12] = r11;
              r10 = r7.onPress;
              r1[13] = r10;
              r9 = r7.onPressIn;
              r1[14] = r9;
              r5 = r7.onPressOut;
              r1[15] = r5;
              r3 = r0[1];
              r4 = r3.useMemo;
              r3 = [];
              r3[0] = r22;
              r3[1] = r20;
              r3[2] = r6;
              r6 = null;
              r22 = r21 == r6;
              r20 = void 0;
              if (r22) { block = 213; continue; }
              r20 = r21.disabled;
            case 213:
              handler = -1;
              r1 = make19895(r1);
              r3[3] = r20;
              r3[4] = r19;
              r3[5] = r18;
              r3[6] = r17;
              r3[7] = r16;
              r3[8] = r15;
              r3[9] = r14;
              r3[10] = r13;
              r3[11] = r12;
              r3[12] = r11;
              r3[13] = r10;
              r3[14] = r9;
              r3[15] = r5;
              r3 = Reflect.apply(r4, r2, [r1, r3]);
              r1 = r0[0];
              r1 = r1.default;
              r10 = Reflect.apply(r1, r2, [r3]);
              r1 = r0[2];
              r4 = r1.Children;
              r3 = r4.only;
              r1 = r7.children;
              r5 = Reflect.apply(r3, r4, [r1]);
              r1 = r5.props;
              r1 = r1.children;
              r4 = [];
              r4[0] = r1;
              r9 = r7["aria-live"];
              r1 = r7["aria-busy"];
              if (!(r1 == r6)) { block = 372; continue; }
              r11 = r7.accessibilityState;
              r12 = r11 == r6;
              r3 = void 0;
              if (r12) { block = 369; continue; }
              r3 = r11.busy;
            case 369:
              handler = -1;
              r1 = r3;
            case 372:
              handler = -1;
              r12 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
              r12.busy = r1;
              r1 = r7["aria-checked"];
              if (!(r1 == r6)) { block = 419; continue; }
              r11 = r7.accessibilityState;
              r13 = r11 == r6;
              r3 = void 0;
              if (r13) { block = 416; continue; }
              r3 = r11.checked;
            case 416:
              handler = -1;
              r1 = r3;
            case 419:
              handler = -1;
              r12.checked = r1;
              r1 = r7["aria-disabled"];
              if (!(r1 == r6)) { block = 455; continue; }
              r11 = r7.accessibilityState;
              r13 = r11 == r6;
              r3 = void 0;
              if (r13) { block = 452; continue; }
              r3 = r11.disabled;
            case 452:
              handler = -1;
              r1 = r3;
            case 455:
              handler = -1;
              r12.disabled = r1;
              r1 = r7["aria-expanded"];
              if (!(r1 == r6)) { block = 492; continue; }
              r11 = r7.accessibilityState;
              r13 = r11 == r6;
              r3 = void 0;
              if (r13) { block = 489; continue; }
              r3 = r11.expanded;
            case 489:
              handler = -1;
              r1 = r3;
            case 492:
              handler = -1;
              r12.expanded = r1;
              r1 = r7["aria-selected"];
              if (!(r1 == r6)) { block = 528; continue; }
              r11 = r7.accessibilityState;
              r13 = r11 == r6;
              r3 = void 0;
              if (r13) { block = 525; continue; }
              r3 = r11.selected;
            case 525:
              handler = -1;
              r1 = r3;
            case 528:
              handler = -1;
              r12.selected = r1;
              r1 = r10.onBlur;
              r1 = r10.onFocus;
              r25 = {};
              r23 = Object.setPrototypeOf({onBlur: 0, onFocus: 0}, r6);
              r24 = r10;
              r24 = H.spread(r25, r24, r23);
              r3 = {};
              r25 = r3;
              r1 = H.spread(r25, r24);
              r1 = r7.accessible;
              r10 = false;
              r1 = r1 !== r10;
              H.own(r3, "accessible", r1);
              r11 = r7.disabled;
              r1 = r12;
              if (r11 == r6) { block = 629; continue; }
              r11 = {};
              r25 = r11;
              r24 = r12;
              r12 = H.spread(r25, r24);
              r12 = r7.disabled;
              H.own(r11, "disabled", r12);
              r1 = r11;
            case 629:
              handler = -1;
              H.own(r3, "accessibilityState", r1);
              r1 = r7.focusable;
              r1 = r1 !== r10;
              if (!r1) { block = 657; continue; }
              r10 = r7.onPress;
              r1 = r10 !== r2;
            case 657:
              handler = -1;
              if (!r1) { block = 668; continue; }
              r10 = r7.disabled;
              r1 = !r10;
            case 668:
              handler = -1;
              H.own(r3, "focusable", r1);
              r1 = r7["aria-hidden"];
              if (!(r1 == r6)) { block = 690; continue; }
              r1 = r7.accessibilityElementsHidden;
            case 690:
              handler = -1;
              H.own(r3, "accessibilityElementsHidden", r1);
              r11 = r7["aria-hidden"];
              r1 = "no-hide-descendants";
              r10 = true;
              if (r11 === r10) { block = 720; continue; }
              r1 = r7.importantForAccessibility;
            case 720:
              handler = -1;
              H.own(r3, "importantForAccessibility", r1);
              r1 = "none";
              r10 = "off";
              if (r9 === r10) { block = 751; continue; }
              if (!(r9 == r6)) { block = 748; continue; }
              r9 = r7.accessibilityLiveRegion;
            case 748:
              handler = -1;
              r1 = r9;
            case 751:
              handler = -1;
              H.own(r3, "accessibilityLiveRegion", r1);
              r1 = r7.id;
              if (!(r1 == r6)) { block = 772; continue; }
              r1 = r7.nativeID;
            case 772:
              handler = -1;
              H.own(r3, "nativeID", r1);
              r9 = r0[3];
              r1 = r9;
              r6 = H.begin(r1);
            case 788:
              handler = -1;
              r9 = r1;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r2) { block = 833; continue; }
              handler = 826;
              r8 = r9;
              r9 = r7[r9];
              if (r9 === r2) { block = 824; continue; }
              r10 = r8;
              r9 = r7[r10];
              r3[r10] = r9;
            case 824:
              handler = 826;
              block = 788; continue;
            case 826:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 833:
              handler = -1;
              r0 = r0[1];
              r1 = r0.cloneElement;
              r0 = [];
              r0[0] = r5;
              r0[1] = r3;
              r23 = 2;
              r25 = r0;
              r24 = r4;
              r3 = H.append(r25, r24, r23);
              r25 = r1;
              r24 = r0;
              r23 = void 0;
              r0 = Reflect.apply(r25, r23, r24);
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

  // F19895
  function make19895(env) {
    return H.capture(function fn19895() {
      var r0, r1, r2, r3, r4, r5, r6;
      r2 = env;
      r1 = {cancelable: null, disabled: null, hitSlop: null, delayLongPress: null, delayPressIn: null, delayPressOut: null, minPressDuration: 0, pressRectOffset: null, android_disableSound: null, onBlur: null, onFocus: null, onLongPress: null, onPress: null, onPressIn: null, onPressOut: null};
      r3 = r2[1];
      r0 = !r3;
      r1.cancelable = r0;
      r3 = r2[0];
      r0 = null;
      if (!(!(r3 === r0))) {
        r4 = r2[2];
        if (!(!(r4 == r0))) {
          r6 = r2[3];
          r0 = r6 == r0;
          r5 = void 0;
          if (!(r0)) {
            r5 = r6.disabled;
          }
          r4 = r5;
        }
        r3 = r4;
      }
      r1.disabled = r3;
      r3 = r2[4];
      r1.hitSlop = r3;
      r3 = r2[5];
      r1.delayLongPress = r3;
      r3 = r2[6];
      r1.delayPressIn = r3;
      r3 = r2[7];
      r1.delayPressOut = r3;
      r3 = r2[8];
      r1.pressRectOffset = r3;
      r3 = r2[9];
      r1.android_disableSound = r3;
      r3 = r2[10];
      r1.onBlur = r3;
      r3 = r2[11];
      r1.onFocus = r3;
      r3 = r2[12];
      r1.onLongPress = r3;
      r3 = r2[13];
      r1.onPress = r3;
      r3 = r2[14];
      r1.onPressIn = r3;
      r2 = r2[15];
      r1.onPressOut = r2;
      return r1;
    }, env);
  }

  return make426(void 0);
};
