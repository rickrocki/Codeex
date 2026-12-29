// Metro 2956 · HomeModeTabs
module.exports = function(H) {
  // F2957
  function make2957(env) {
    return H.capture(function module2956(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make19002(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make19001(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = [];
      const value14 = {value: "work", labelKey: "localAgentChat.home.modeWork"};
      value13[0] = value14;
      const value15 = {value: "chat", labelKey: "localAgentChat.home.modeChat"};
      value13[1] = value15;
      scope[7] = value13;
      scope[8] = 220;
      const value16 = {code: "(function HomeModeTabsTsx1(){let[indicatorX,indicatorWidth]=this.__closure;return{left:indicatorX.value,width:indicatorWidth.value};})"};
      scope[9] = value16;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {track: null, row: null, indicator: null, segment: null, label: null, pressedDim: null};
      const value18 = {flexShrink: 1, minWidth: 0, alignSelf: "flex-start", justifyContent: "center", borderRadius: 999, borderWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.borderWidth = get_hairlineWidth;
      value17.track = value18;
      const value19 = {flexDirection: "row", gap: 2, margin: 3, flexShrink: 1, minWidth: 0};
      value17.row = value19;
      const value20 = {position: "absolute", top: 0, bottom: 0, borderRadius: 999, shadowOffset: null, shadowOpacity: 0.1, shadowRadius: 3, elevation: 2};
      const value21 = {width: 0, height: 1};
      value20.shadowOffset = value21;
      value17.indicator = value20;
      const value22 = {minWidth: 0, alignItems: "center", justifyContent: "center", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999};
      value17.segment = value22;
      const value23 = {flexShrink: 1, fontSize: 13, fontWeight: "600"};
      value17.label = value23;
      const value24 = {opacity: 0.7};
      value17.pressedDim = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[11] = value25;
      return void 0;
    }, env);
  }

  // F19001 · HomeModeTabs
  function make19001(env) {
    return H.capture(function HomeModeTabs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r0 = null;
      return r0;
    }, env);
  }

  // F19002 · _temp
  function make19002(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[11];
      r3 = r2.segment;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.pressedDim;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29880 · t2
  function make29880(env) {
    return H.capture(function t2(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      return make35577(scope);
    }, env);
  }

  // F29881 · t3
  function make29881(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[6];
            r7 = r3[0];
            r2 = r2[r7];
            if (!r2) { block = 25; continue; }
            r4 = r3[2];
            if (r4) { block = 29; continue; }
          case 25:
            r1 = void 0;
            return r1;
          case 29:
            r1 = r3[5];
            r0 = 0;
            if (r1) { block = 45; continue; }
            r4 = env.p;
            r0 = r4[8];
          case 45:
            r5 = r3[10];
            r4 = r5.current;
            if (!r4) { block = 70; continue; }
            r6 = r3[11];
            r6 = r6.current;
            r4 = r6 !== r7;
          case 70:
            r6 = r3[11];
            r6.current = r7;
            r6 = r5.current;
            if (r6) { block = 130; continue; }
            r1 = true;
            r5.current = r1;
            r6 = r3[8];
            r5 = r2.x;
            r6.value = r5;
            r6 = r3[9];
            r5 = r2.width;
            r6.value = r5;
            r1 = void 0;
            return r1;
          case 130:
            r5 = r3[8];
            if (r4) { block = 168; continue; }
            r4 = r2.x;
            r5.value = r4;
            r6 = r3[9];
            r4 = r2.width;
            r6.value = r4;
            block = 313; continue;
          case 168:
            r4 = env.p;
            r6 = r4[4];
            r8 = r6.withTiming;
            r7 = r2.x;
            r4 = {duration: null, easing: null};
            r4.duration = r0;
            r11 = r6.Easing;
            r10 = r11.out;
            r9 = r6.Easing;
            r9 = r9.cubic;
            r9 = Reflect.apply(r10, r11, [r9]);
            r4.easing = r9;
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r5.value = r4;
            r3 = r3[9];
            r5 = r6.withTiming;
            r4 = r2.width;
            r2 = {duration: null, easing: null};
            r2.duration = r0;
            r8 = r6.Easing;
            r7 = r8.out;
            r6 = r6.Easing;
            r6 = r6.cubic;
            r6 = Reflect.apply(r7, r8, [r6]);
            r2.easing = r6;
            r2 = Reflect.apply(r5, r1, [r4, r2]);
            r3.value = r2;
          case 313:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29882
  function make29882(env) {
    return H.capture(function fn29882(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = env;
      r8 = H.scope(env);
      r2 = arg1;
      r5 = r2.value;
      r8[0] = r5;
      r10 = r2.labelKey;
      r2 = r6[0];
      r1 = r5 === r2;
      r8[1] = r1;
      r11 = env.p;
      r7 = r11[6];
      r4 = r7.jsx;
      r2 = r11[3];
      r3 = r2.Pressable;
      r2 = {onLayout: null, onPress: null, style: null, accessibilityRole: "tab", accessibilityState: null, accessibilityLabel: null, children: null};
      r9 = r6[12];
      r0 = void 0;
      r9 = Reflect.apply(r9, r0, [r5]);
      r2.onLayout = r9;
      r8 = make35579(r8);
      r2.onPress = r8;
      r8 = r11[10];
      r2.style = r8;
      r8 = {selected: null};
      r8.selected = r1;
      r2.accessibilityState = r8;
      r9 = r6[4];
      r8 = Reflect.apply(r9, r0, [r10]);
      r2.accessibilityLabel = r8;
      r8 = r7.jsx;
      r7 = r11[5];
      r7 = r7.default;
      r11 = r11[11];
      r12 = r11.label;
      r11 = [];
      r11[0] = r12;
      r6 = r6[3];
      if (!(r1)) {
        r13 = r6.textMuted;
      } else {
        r13 = r6.text;
      }
      r6 = {numberOfLines: 1, style: null, children: null};
      r12 = {color: null};
      r12.color = r13;
      r11[1] = r12;
      r6.style = r11;
      r9 = Reflect.apply(r9, r0, [r10]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r2.children = r6;
      r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F35577
  function make35577(env) {
    return H.capture(function fn35577(arg1) {
      const scope = H.scope(env);
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_x = get_layout.x;
      scope[0] = get_x;
      const get_width = get_layout.width;
      scope[1] = get_width;
      const get_p = env.p;
      const value = get_p[7];
      const value2 = make37959(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F35578 · HomeModeTabsTsx1
  function make35578(env) {
    return H.capture(function HomeModeTabsTsx1() {
      const value = {left: null, width: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.left = get_value;
      const value3 = env[1];
      const get_value2 = value3.value;
      value.width = get_value2;
      return value;
    }, env);
  }

  // F35579 · onPress
  function make35579(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[1];
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[1];
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37959
  function make37959(env) {
    return H.capture(function fn37959(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r0 = arg1;
            r1 = env.p;
            r3 = r1[0];
            r1 = r0[r3];
            if (!r1) { block = 46; continue; }
            r5 = r1.x;
            r2 = r4[0];
            if (!(r5 === r2)) { block = 46; continue; }
            r2 = r1.width;
            r1 = r4[1];
            if (r2 === r1) { block = 87; continue; }
          case 46:
            r1 = {};
            r7 = r1;
            r6 = r0;
            r2 = H.spread(r7, r6);
            r2 = {x: null, width: null};
            r5 = r4[0];
            r2.x = r5;
            r4 = r4[1];
            r2.width = r4;
            H.own(r1, r3, r2, true);
            return r1;
          case 87:
            return r0;
        }
      }
    }, env);
  }

  return make2957(void 0);
};
