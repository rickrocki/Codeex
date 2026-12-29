// Metro 2909 · FileOpenDialog
module.exports = function(H) {
  // F2910
  function make2910(env) {
    return H.capture(function module2909(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18750(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {layer: null, card: null, title: null, progressRow: null, progressTrack: null, progressFill: null, progressText: null, cancel: null, cancelPressed: null, cancelText: null};
      const value14 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center", zIndex: 30, padding: 24};
      value13.layer = value14;
      const value15 = {width: "100%", maxWidth: 320, borderRadius: 16, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16, shadowColor: null, shadowOpacity: 0.18, shadowRadius: 24, shadowOffset: null, elevation: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      const value16 = dependencies[12];
      const imported9 = metroRequire(value16);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value15.shadowColor = get_shadow;
      const value17 = {width: 0, height: 8};
      value15.shadowOffset = value17;
      value13.card = value15;
      const value18 = {fontSize: 15, lineHeight: 22, fontWeight: "600"};
      value13.title = value18;
      const value19 = {flexDirection: "row", alignItems: "center", gap: 8, marginTop: 12};
      value13.progressRow = value19;
      const value20 = {flex: 1, height: 6, borderRadius: 3, overflow: "hidden"};
      value13.progressTrack = value20;
      const value21 = {height: 6, borderRadius: 3};
      value13.progressFill = value21;
      const value22 = {fontSize: 12, lineHeight: 18, flexShrink: 0, fontVariant: null};
      const value23 = ["tabular-nums"];
      value22.fontVariant = value23;
      value13.progressText = value22;
      const value24 = {alignSelf: "flex-end", marginTop: 8};
      value13.cancel = value24;
      const value25 = {opacity: 0.6};
      value13.cancelPressed = value25;
      const value26 = {fontSize: 13, lineHeight: 18};
      value13.cancelText = value26;
      const value27 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value27;
      return void 0;
    }, env);
  }

  // F18750 · FileOpenDialog
  function make18750(env) {
    return H.capture(function FileOpenDialog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r19 = r15[0];
            r16 = r15[1];
            r3 = r16[7];
            r0 = void 0;
            r3 = Reflect.apply(r19, r0, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r0, []);
            r20 = r3.colors;
            r3 = r16[8];
            r3 = Reflect.apply(r19, r0, [r3]);
            r3 = r3.useT;
            r17 = Reflect.apply(r3, r0, []);
            r3 = r15[2];
            r7 = r3.useSyncExternalStore;
            r4 = r16[9];
            r4 = Reflect.apply(r19, r0, [r4]);
            r6 = r4.subscribeFileOpenProgress;
            r4 = r16[9];
            r4 = Reflect.apply(r19, r0, [r4]);
            r5 = r4.fileOpenProgressSnapshot;
            r4 = r16[9];
            r4 = Reflect.apply(r19, r0, [r4]);
            r4 = r4.fileOpenProgressSnapshot;
            r4 = Reflect.apply(r7, r0, [r6, r5, r4]);
            r7 = r3.useEffect;
            r6 = [];
            r5 = make29604(r15);
            r5 = Reflect.apply(r7, r0, [r5, r6]);
            r5 = r16[10];
            r5 = Reflect.apply(r19, r0, [r5]);
            r5 = r5.useSpringPresence;
            r1 = null;
            r2 = r4 !== r1;
            r11 = Reflect.apply(r5, r0, [r2]);
            r3 = r3.useRef;
            r3 = Reflect.apply(r3, r0, [r1]);
            if (!r4) { block = 181; continue; }
            r3.current = r4;
          case 181:
            r21 = r4;
            if (!(r21 == r1)) { block = 193; continue; }
            r21 = r3.current;
          case 193:
            r3 = r11.mounted;
            if (!r3) { block = 205; continue; }
            if (r21) { block = 207; continue; }
          case 205:
            return r1;
          case 207:
            r27 = {loaded: null, total: null, waiting: null};
            r3 = r21.loaded;
            r27.loaded = r3;
            r3 = r21.total;
            r27.total = r3;
            r3 = r21.waiting;
            r27.waiting = r3;
            r14 = r15[6];
            r5 = r14.jsx;
            r10 = r15[3];
            r4 = r10.View;
            r3 = {style: null, pointerEvents: "box-none", children: null};
            r18 = r15[7];
            r6 = r18.layer;
            r3.style = r6;
            r8 = r14.jsxs;
            r6 = r15[4];
            r6 = r6.default;
            r7 = r6.View;
            r6 = {style: null, pointerEvents: "auto", children: null};
            r12 = r18.card;
            r9 = [];
            r9[0] = r12;
            r12 = {backgroundColor: null, borderColor: null};
            r13 = r20.menuBg;
            r12.backgroundColor = r13;
            r13 = r20.border;
            r12.borderColor = r13;
            r9[1] = r12;
            r12 = r11.contentStyle;
            r9[2] = r12;
            r11 = r11.shadowOffStyle;
            r9[3] = r11;
            r6.style = r9;
            r12 = r14.jsx;
            r13 = r15[5];
            r11 = r13.default;
            r9 = {style: null, numberOfLines: 2, children: null};
            r23 = r18.title;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r20.text;
            r23.color = r24;
            r22[1] = r23;
            r9.style = r22;
            r22 = {name: null};
            r21 = r21.name;
            r22.name = r21;
            r21 = "chat.tail.downloadingFile";
            r21 = Reflect.apply(r17, r0, [r21, r22]);
            r9.children = r21;
            r11 = Reflect.apply(r12, r0, [r11, r9]);
            r9 = [];
            r9[0] = r11;
            r21 = r14.jsxs;
            r12 = r10.View;
            r11 = {style: null, accessibilityRole: "progressbar", accessibilityValue: null, children: null};
            r22 = r18.progressRow;
            r11.style = r22;
            r22 = {text: null};
            r23 = r16[11];
            r23 = Reflect.apply(r19, r0, [r23]);
            r23 = r23.downloadMeterLabel;
            r23 = Reflect.apply(r23, r0, [r27, r17]);
            r22.text = r23;
            r11.accessibilityValue = r22;
            r24 = r14.jsx;
            r23 = r10.View;
            r22 = {style: null, children: null};
            r26 = r18.progressTrack;
            r25 = [];
            r25[0] = r26;
            r26 = {backgroundColor: null};
            r28 = r20.sunkenBg;
            r26.backgroundColor = r28;
            r25[1] = r26;
            r22.style = r25;
            r28 = r14.jsx;
            r26 = r10.View;
            r25 = {style: null};
            r30 = r18.progressFill;
            r29 = [];
            r29[0] = r30;
            r30 = {backgroundColor: null, width: null};
            r31 = r20.primary;
            r30.backgroundColor = r31;
            r31 = r16[11];
            r31 = Reflect.apply(r19, r0, [r31]);
            r31 = r31.progressWidthOf;
            r34 = Reflect.apply(r31, r0, [r27]);
            r31 = globalThis;
            r31 = H.globalValue("HermesInternal");
            r33 = r31.concat;
            r32 = "%";
            r31 = "";
            r31 = Reflect.apply(r33, r31, [r34, r32]);
            r30.width = r31;
            r29[1] = r30;
            r25.style = r29;
            r25 = Reflect.apply(r28, r0, [r26, r25]);
            r22.children = r25;
            r23 = Reflect.apply(r24, r0, [r23, r22]);
            r22 = [];
            r22[0] = r23;
            r25 = r14.jsx;
            r24 = r13.default;
            r23 = {style: null, children: null};
            r28 = r18.progressText;
            r26 = [];
            r26[0] = r28;
            r28 = {color: null};
            r29 = r20.textMuted;
            r28.color = r29;
            r26[1] = r28;
            r23.style = r26;
            r26 = r16[11];
            r26 = Reflect.apply(r19, r0, [r26]);
            r26 = r26.downloadMeterLabel;
            r26 = Reflect.apply(r26, r0, [r27, r17]);
            r23.children = r26;
            r23 = Reflect.apply(r25, r0, [r24, r23]);
            r22[1] = r23;
            r11.children = r22;
            r11 = Reflect.apply(r21, r0, [r12, r11]);
            r9[1] = r11;
            r12 = r14.jsx;
            r11 = r10.Pressable;
            r10 = {onPress: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r16 = r16[9];
            r16 = Reflect.apply(r19, r0, [r16]);
            r16 = r16.cancelFileOpen;
            r10.onPress = r16;
            r16 = {top: 12, bottom: 12, left: 12, right: 12};
            r10.hitSlop = r16;
            r16 = "host.cancel";
            r19 = Reflect.apply(r17, r0, [r16]);
            r10.accessibilityLabel = r19;
            r15 = make29605(r15);
            r10.style = r15;
            r15 = r14.jsx;
            r14 = r13.default;
            r13 = {style: null, children: null};
            r19 = r18.cancelText;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r20 = r20.textSecondary;
            r19.color = r20;
            r18[1] = r19;
            r13.style = r18;
            r16 = Reflect.apply(r17, r0, [r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r0, [r14, r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r0, [r11, r10]);
            r9[2] = r10;
            r6.children = r9;
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r3.children = r6;
            r3 = Reflect.apply(r5, r0, [r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F29604
  function make29604(env) {
    return H.capture(function fn29604() {
      return make35392(env);
    }, env);
  }

  // F29605 · style
  function make29605(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r2 = r0[7];
      r3 = r2.cancel;
      r0 = [];
      r0[0] = r3;
      if (r1) {
        r1 = r2.cancelPressed;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35392
  function make35392(env) {
    return H.capture(function fn35392() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_cancelFileOpen = value4.cancelFileOpen;
      get_cancelFileOpen();
      const value5 = value2[9];
      const value6 = value(value5);
      const get_endFileOpen = value6.endFileOpen;
      get_endFileOpen();
      return void 0;
    }, env);
  }

  return make2910(void 0);
};
