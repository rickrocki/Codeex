// Metro 2700 · ConversationSyncHint
module.exports = function(H) {
  // F2701
  function make2701(env) {
    return H.capture(function module2700(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_ConversationSyncHint = make17969(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ConversationSyncHint = fn_ConversationSyncHint;
      exports.default = void 0;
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
      scope[6] = 160;
      scope[7] = 140;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {layer: null, band: null, text: null, pressed: null};
      const value11 = {position: "absolute", top: 8, left: 0, right: 0, alignItems: "center", zIndex: 6};
      value10.layer = value11;
      const value12 = {flexDirection: "row", alignItems: "center", gap: 8, maxWidth: 360, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.borderWidth = get_hairlineWidth;
      value10.band = value12;
      const value13 = {flexShrink: 1, fontSize: 11, lineHeight: 15};
      value10.text = value13;
      const value14 = {opacity: 0.7};
      value10.pressed = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[8] = value15;
      exports.default = fn_ConversationSyncHint;
      return void 0;
    }, env);
  }

  // F17969 · ConversationSyncHint
  function make17969(env) {
    return H.capture(function ConversationSyncHint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r13 = env;
      r10 = H.scope(env);
      r5 = arg1;
      r17 = r5.visible;
      r10[0] = r17;
      r8 = r5.hasContent;
      r14 = r5.onRetry;
      r10[1] = r14;
      r1 = void 0;
      r10[2] = r1;
      r10[3] = r1;
      r10[4] = r1;
      r10[5] = r1;
      r10[6] = r1;
      r10[7] = r1;
      r10[8] = r1;
      r10[9] = r1;
      r10[10] = r1;
      r12 = r13[0];
      r6 = r13[1];
      r5 = r6[6];
      r5 = Reflect.apply(r12, r1, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r1, []);
      r22 = r5.colors;
      r5 = r6[7];
      r5 = Reflect.apply(r12, r1, [r5]);
      r5 = r5.useT;
      r7 = Reflect.apply(r5, r1, []);
      r18 = r13[2];
      r5 = r18.useState;
      r2 = false;
      r9 = Reflect.apply(r5, r1, [r2]);
      r11 = r9;
      r5 = H.begin(r11);
      r9 = r11;
      step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
      r15 = r5;
      r3 = r15 === r1;
      r15 = void 0;
      if (!(r3)) {
        r15 = r9;
      }
      r10[2] = r15;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r16 = r5;
        r4 = r16 === r1;
        r9 = void 0;
        r3 = r4;
        if (!(r4)) {
          r9 = r11;
          r3 = r4;
        }
      }
      r10[3] = r9;
      if (!(r3)) {
        H.close(r5, false);
      }
      r9 = r18.useState;
      r5 = "syncing";
      r11 = Reflect.apply(r9, r1, [r5]);
      r19 = r11;
      r9 = H.begin(r19);
      r11 = r19;
      step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
      r11 = r9;
      r3 = r11 === r1;
      r11 = void 0;
      if (!(r3)) {
        r11 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
        r20 = r9;
        r4 = r20 === r1;
        r16 = void 0;
        r3 = r4;
        if (!(r4)) {
          r16 = r19;
          r3 = r4;
        }
      }
      r10[4] = r16;
      if (!(r3)) {
        H.close(r9, false);
      }
      r9 = r18.useRef;
      r9 = Reflect.apply(r9, r1, [r2]);
      r10[5] = r9;
      r9 = r18.useState;
      r16 = Reflect.apply(r9, r1, [r2]);
      r20 = r16;
      r9 = H.begin(r20);
      r16 = r20;
      step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
      r16 = r9;
      r2 = r16 === r1;
      r16 = void 0;
      if (!(r2)) {
        r16 = r19;
      }
      r10[6] = r16;
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r20 = step.value; } else { r9 = r20 = void 0; };
        r21 = r9;
        r3 = r21 === r1;
        r19 = void 0;
        r2 = r3;
        if (!(r3)) {
          r19 = r20;
          r2 = r3;
        }
      }
      r10[7] = r19;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r18.useState;
      r0 = 0;
      r19 = Reflect.apply(r9, r1, [r0]);
      r21 = r19;
      r9 = H.begin(r21);
      r19 = r21;
      step = H.next(r9); if (step) { r20 = step.value; } else { r9 = r20 = void 0; };
      r19 = r9;
      r2 = r19 === r1;
      r19 = void 0;
      if (!(r2)) {
        r19 = r20;
      }
      r20 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r21 = step.value; } else { r9 = r21 = void 0; };
        r23 = r9;
        r3 = r23 === r1;
        r20 = void 0;
        r2 = r3;
        if (!(r3)) {
          r20 = r21;
          r2 = r3;
        }
      }
      r10[8] = r20;
      if (!(r2)) {
        H.close(r9, false);
      }
      r21 = r18.useRef;
      r9 = r13[3];
      r20 = r9.Animated;
      r20 = r20.Value;
      r23 = void 0;
      r27 = r23;
      r26 = 0;
      r20 = Reflect.construct(r20, [r26]);
      r20 = H.isObject(r20) ? r20 : r23;
      r20 = Reflect.apply(r21, r1, [r20]);
      r21 = r20.current;
      r10[9] = r21;
      r23 = r18.useEffect;
      r20 = [];
      r20[0] = r17;
      r20[1] = r19;
      r19 = make28483(r10);
      r19 = Reflect.apply(r23, r1, [r19, r20]);
      r19 = r18.useEffect;
      r18 = [];
      r18[0] = r15;
      r18[1] = r17;
      r18[2] = r21;
      r17 = make28484(r10);
      r17 = Reflect.apply(r19, r1, [r17, r18]);
      if (!(r15)) {
        r2 = null;
        return r2;
      }
      r15 = "stalled";
      r2 = r11 === r15;
      if (r2) {
        r3 = !r14;
        r2 = !r3;
      }
      r10[10] = r2;
      r6 = r6[8];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.conversationSyncLabel;
      if (!(r16)) {
        r5 = r11;
      }
      r19 = Reflect.apply(r6, r1, [r5, r8, r7]);
      r14 = r19;
      if (r2) {
        r6 = {text: null};
        r6.text = r19;
        r5 = "chat.sync.retryNow";
        r14 = Reflect.apply(r7, r1, [r5, r6]);
      }
      r8 = r13[5];
      r7 = r8.jsxs;
      r5 = r9.Animated;
      r6 = r5.View;
      r5 = {style: null, children: null};
      r11 = r13[8];
      r15 = r11.band;
      r12 = [];
      r12[0] = r15;
      r15 = {backgroundColor: null, borderColor: null, opacity: null, transform: null};
      r17 = r22.cardBg;
      r15.backgroundColor = r17;
      r17 = r22.border;
      r15.borderColor = r17;
      r15.opacity = r21;
      r18 = {translateY: null};
      r20 = r21.interpolate;
      r17 = {inputRange: null, outputRange: null};
      r23 = [0, 1];
      r17.inputRange = r23;
      r23 = [-6, 0];
      r17.outputRange = r23;
      r17 = Reflect.apply(r20, r21, [r17]);
      r18.translateY = r17;
      r17 = [];
      r17[0] = r18;
      r15.transform = r17;
      r12[1] = r15;
      r5.style = r12;
      r17 = r8.jsx;
      r15 = r9.ActivityIndicator;
      r12 = {size: "small", color: null};
      r18 = r22.textMuted;
      r12.color = r18;
      r15 = Reflect.apply(r17, r1, [r15, r12]);
      r12 = [];
      r12[0] = r15;
      r18 = r8.jsx;
      r15 = r13[4];
      r17 = r15.default;
      r15 = {style: null, numberOfLines: 1, children: null};
      r21 = r11.text;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r22 = r22.textSecondary;
      r21.color = r22;
      r20[1] = r21;
      r15.style = r20;
      r15.children = r19;
      r15 = Reflect.apply(r18, r1, [r17, r15]);
      r12[1] = r15;
      r5.children = r12;
      r12 = Reflect.apply(r7, r1, [r6, r5]);
      r7 = r8.jsx;
      r6 = r9.View;
      r5 = {style: null, pointerEvents: "box-none", children: null};
      r11 = r11.layer;
      r5.style = r11;
      r11 = r8.jsx;
      if (!(r2)) {
        r15 = r9.View;
        r8 = {accessibilityRole: "progressbar", accessibilityLabel: null, children: null};
        r8.accessibilityLabel = r14;
        r8.children = r12;
        r8 = Reflect.apply(r11, r1, [r15, r8]);
      } else {
        r15 = make28485(r10);
        r10 = r9.Pressable;
        r9 = {onPress: null, disabled: null, accessibilityState: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
        r9.onPress = r15;
        r9.disabled = r16;
        r15 = {busy: null, disabled: null};
        r15.busy = r16;
        r15.disabled = r16;
        r9.accessibilityState = r15;
        r9.accessibilityLabel = r14;
        r13 = make28486(r13);
        r9.style = r13;
        r9.children = r12;
        r8 = Reflect.apply(r11, r1, [r10, r9]);
      }
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F28483
  function make28483(env) {
    return H.capture(function fn28483() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r4 = globalThis;
      r8 = H.globalValue("setTimeout");
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r6 = r3[8];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r7 = r6.CONVERSATION_SYNC_SHOW_DELAY_MS;
      r6 = make34823(r2);
      r6 = Reflect.apply(r8, r0, [r6, r7]);
      r1[0] = r6;
      r4 = H.globalValue("setTimeout");
      r3 = r3[8];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.CONVERSATION_SYNC_PATIENCE_MS;
      r2 = make34824(r2);
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      r1[1] = r2;
      r1 = make34825(r1);
      return r1;
    }, env);
  }

  // F28484
  function make28484(env) {
    return H.capture(function fn28484() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r4 = r5[2];
      if (!(r4)) {
        r6 = r5[9];
        r4 = r6.setValue;
        r0 = 0;
        r4 = Reflect.apply(r4, r6, [r0]);
        r2 = void 0;
        return r2;
      }
      r4 = env.p;
      r10 = r4[3];
      r9 = r10.Animated;
      r8 = r9.timing;
      r7 = r5[9];
      r11 = r5[0];
      r0 = 0;
      if (r11) {
        r0 = 1;
      }
      r6 = {toValue: null, duration: null, easing: null, useNativeDriver: true};
      r6.toValue = r0;
      if (!(r11)) {
        r2 = r4[7];
      } else {
        r2 = r4[6];
      }
      r4 = H.scope(env);
      r6.duration = r2;
      r12 = r10.Easing;
      r11 = r12.out;
      r10 = r10.Easing;
      r10 = r10.cubic;
      r10 = Reflect.apply(r11, r12, [r10]);
      r6.easing = r10;
      r7 = Reflect.apply(r8, r9, [r7, r6]);
      r4[0] = r7;
      r6 = r7.start;
      r5 = make34826(r5);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4 = make34827(r4);
      return r4;
    }, env);
  }

  // F28485 · handlePress
  function make28485(env) {
    return H.capture(function handlePress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r0 = r2[10];
      if (r0) {
        r3 = r2[6];
        if (!(r3)) {
          r3 = r2[5];
          r4 = r3.current;
          if (!(r4)) {
            r1 = true;
            r3.current = r1;
            r3 = r2[7];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
            r4 = r2[4];
            r3 = "syncing";
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r2[8];
            r3 = make34828(r0);
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.resolve;
            r5 = Reflect.apply(r3, r4, []);
            r4 = r5.then;
            r3 = make34829(r2);
            r4 = Reflect.apply(r4, r5, [r3]);
            r3 = r4.finally;
            r2 = make34830(r2);
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.catch;
            r2 = make34831(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28486 · style
  function make28486(env) {
    return H.capture(function style(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = void 0;
      if (r1) {
        r1 = env;
        r1 = r1[8];
        r0 = r1.pressed;
      }
      return r0;
    }, env);
  }

  // F34823
  function make34823(env) {
    return H.capture(function fn34823() {
      const value = env[3];
      return value(true);
    }, env);
  }

  // F34824
  function make34824(env) {
    return H.capture(function fn34824() {
      const value = env[4];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_conversationSyncTone = value5.conversationSyncTone;
      const value6 = value3[8];
      const value7 = value2(value6);
      const get_CONVERSATION_SYNC_PATIENCE_MS = value7.CONVERSATION_SYNC_PATIENCE_MS;
      const value8 = get_conversationSyncTone(get_CONVERSATION_SYNC_PATIENCE_MS);
      value(value8);
      const value9 = env[7];
      value9(false);
      return void 0;
    }, env);
  }

  // F34825
  function make34825(env) {
    return H.capture(function fn34825() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      global_clearTimeout(value);
      const global_clearTimeout2 = H.globalValue("clearTimeout");
      const value2 = env[1];
      global_clearTimeout2(value2);
      return void 0;
    }, env);
  }

  // F34826
  function make34826(env) {
    return H.capture(function fn34826(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r2 = r2.finished;
      if (r2) {
        r2 = env;
        r3 = r2[0];
        if (!(r3)) {
          r2 = r2[3];
          r1 = false;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34827
  function make34827(env) {
    return H.capture(function fn34827() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F34828
  function make34828(env) {
    return H.capture(function fn34828(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34829
  function make34829(env) {
    return H.capture(function fn34829() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[1];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F34830
  function make34830(env) {
    return H.capture(function fn34830() {
      const value = env[5];
      value.current = false;
      return void 0;
    }, env);
  }

  // F34831
  function make34831(env) {
    return H.capture(function fn34831() {
      return void 0;
    }, env);
  }

  return make2701(void 0);
};
