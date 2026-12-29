// Metro 2900 · TodoDock
module.exports = function(H) {
  // F2901
  function make2901(env) {
    return H.capture(function module2900(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make18726(scope);
      scope[11] = make18728(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18727(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[2];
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
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const value19 = {completed: "chat.todo.completed", in_progress: "chat.todo.inProgress", pending: "chat.todo.pending"};
      scope[9] = value19;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {header: null, title: null, progress: null, list: null, row: null, badge: null, content: null};
      const value21 = {flexDirection: "row", alignItems: "center", gap: 10, minHeight: 36, paddingHorizontal: 12, paddingVertical: 4};
      value20.header = value21;
      const value22 = {fontSize: 13, fontWeight: "500"};
      value20.title = value22;
      const value23 = {flex: 1, minWidth: 0, fontSize: 13};
      value20.progress = value23;
      const value24 = {gap: 8, paddingHorizontal: 12, paddingBottom: 6};
      value20.list = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 10, minHeight: 36, paddingVertical: 4};
      value20.row = value25;
      const value26 = {width: 16, height: 16, alignItems: "center", justifyContent: "center"};
      value20.badge = value26;
      const value27 = {flex: 1, minWidth: 0, fontSize: 13, lineHeight: 20};
      value20.content = value27;
      const value28 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[12] = value28;
      return void 0;
    }, env);
  }

  // F18726 · StatusGlyph
  function make18726(env) {
    return H.capture(function StatusGlyph(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r3 = env;
      r5 = H.scope(env);
      r4 = arg1;
      r6 = r4.status;
      r5[0] = r6;
      r1 = void 0;
      r5[1] = r1;
      r11 = r3[0];
      r10 = r3[1];
      r4 = r10[9];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r1, []);
      r4 = r4.colors;
      r7 = "completed";
      r2 = r6 === r7;
      if (!(r2)) {
        r7 = "in_progress";
        if (!(r6 === r7)) {
          r13 = r4.textMuted;
        } else {
          r13 = r4.accent;
        }
      } else {
        r13 = r4.success;
      }
      r7 = r3[3];
      r9 = r7.useRef;
      r4 = r3[4];
      r8 = r4.Animated;
      r8 = r8.Value;
      r12 = void 0;
      r19 = 0;
      r20 = r12;
      r8 = Reflect.construct(r8, [r19]);
      r8 = H.isObject(r8) ? r8 : r12;
      r8 = Reflect.apply(r9, r1, [r8]);
      r14 = r8.current;
      r5[1] = r14;
      r8 = r7.useEffect;
      r7 = [];
      r7[0] = r6;
      r7[1] = r14;
      r5 = make29557(r5);
      r5 = Reflect.apply(r8, r1, [r5, r7]);
      if (!(r2)) {
        r5 = "in_progress";
        if (!(r6 === r5)) {
          r9 = r3[8];
          r7 = r9.jsx;
          r8 = r3[5];
          r6 = r8.default;
          r5 = {width: 14, height: 14, viewBox: "0 0 14 14", fill: "none", children: null};
          r12 = r9.jsx;
          r9 = r8.Circle;
          r8 = {cx: 7, cy: 7, r: 6.4, stroke: null, strokeWidth: 1.2, strokeDasharray: "2.4 2.4"};
          r8.stroke = r13;
          r8 = Reflect.apply(r12, r1, [r9, r8]);
          r5.children = r8;
          r5 = Reflect.apply(r7, r1, [r6, r5]);
          return r5;
        }
        r15 = r3[8];
        r6 = r15.jsx;
        r4 = r4.Animated;
        r5 = r4.View;
        r4 = {style: null, children: null};
        r7 = {transform: null};
        r9 = {rotate: null};
        r12 = r14.interpolate;
        r8 = {inputRange: null, outputRange: null};
        r16 = [0, 1];
        r8.inputRange = r16;
        r16 = ["0deg", "360deg"];
        r8.outputRange = r16;
        r8 = Reflect.apply(r12, r14, [r8]);
        r9.rotate = r8;
        r8 = [];
        r8[0] = r9;
        r7.transform = r8;
        r4.style = r7;
        r9 = r15.jsxs;
        r14 = r3[5];
        r8 = r14.default;
        r7 = {width: 14, height: 14, viewBox: "0 0 14 14", fill: "none", children: null};
        r17 = r15.jsx;
        r16 = r14.Circle;
        r12 = {cx: 7, cy: 7, r: 6.4, stroke: null, strokeWidth: 1.2, strokeOpacity: 0.28};
        r12.stroke = r13;
        r16 = Reflect.apply(r17, r1, [r16, r12]);
        r12 = [];
        r12[0] = r16;
        r16 = r15.jsx;
        r15 = r14.Circle;
        r14 = {cx: 7, cy: 7, r: 6.4, stroke: null, strokeWidth: 1.6, strokeLinecap: "round", strokeDasharray: "12 28.2"};
        r14.stroke = r13;
        r14 = Reflect.apply(r16, r1, [r15, r14]);
        r12[1] = r14;
        r7.children = r12;
        r7 = Reflect.apply(r9, r1, [r8, r7]);
        r4.children = r7;
        r4 = Reflect.apply(r6, r1, [r5, r4]);
        return r4;
      }
      r8 = r3[8];
      r5 = r8.jsxs;
      r7 = r3[5];
      r4 = r7.default;
      r3 = {width: 14, height: 14, viewBox: "0 0 14 14", fill: "none", children: null};
      r12 = r8.jsx;
      r9 = r7.Circle;
      r6 = {cx: 7, cy: 7, r: 7, fill: null};
      r6.fill = r13;
      r9 = Reflect.apply(r12, r1, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r9 = r8.jsx;
      r8 = r7.Path;
      r7 = {d: "M4.4 7.1l1.85 1.85 3.35-3.7", stroke: null, strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round"};
      r10 = r10[10];
      r10 = Reflect.apply(r11, r1, [r10]);
      r10 = r10.ink;
      r10 = r10.onDark;
      r7.stroke = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F18727 · TodoDock
  function make18727(env) {
    return H.capture(function TodoDock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r17 = r7[0];
            r16 = r7[1];
            r6 = r16[11];
            r2 = void 0;
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.c;
            r0 = 39;
            r8 = Reflect.apply(r6, r2, [r0]);
            r6 = arg1;
            r12 = r6.todos;
            r6 = r7[3];
            r6 = r6.useState;
            r4 = false;
            r9 = Reflect.apply(r6, r2, [r4]);
            r10 = r9;
            r6 = H.begin(r10);
            r9 = r10;
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r11 = r6;
            r3 = r11 === r2;
            r14 = void 0;
            if (r3) { block = 88; continue; }
            r14 = r9;
          case 88:
            r9 = void 0;
            if (r3) { block = 118; continue; }
            step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
            r11 = r6;
            r5 = r11 === r2;
            r9 = void 0;
            r3 = r5;
            if (r5) { block = 118; continue; }
            r9 = r10;
            r3 = r5;
          case 118:
            r24 = H.scope(env);
            r24[0] = r9;
            if (r3) { block = 131; continue; }
            H.close(r6, false);
          case 131:
            r6 = r16[9];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r15 = r6.colors;
            r24[1] = r15;
            r6 = r16[12];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.useT;
            r18 = Reflect.apply(r6, r2, []);
            r24[2] = r18;
            r6 = r16[13];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.useReduceMotionPreference;
            r13 = Reflect.apply(r6, r2, []);
            if (!r12) { block = 1601; continue; }
            r6 = r12.length;
            r1 = 0;
            if (r6 === r1) { block = 1601; continue; }
            r6 = r8[0];
            if (!(r6 === r12)) { block = 237; continue; }
            r9 = r8[1];
            r24[3] = r9;
            block = 280; continue;
          case 237:
            r6 = {completed: 0, in_progress: 0, pending: 0};
            r24[3] = r6;
            r11 = r12.forEach;
            r10 = make29558(r24);
            r10 = Reflect.apply(r11, r12, [r10]);
            r8[r1] = r12;
            r0 = 1;
            r8[r0] = r6;
            r9 = r6;
          case 280:
            r6 = r8[2];
            if (!(r6 === r9)) { block = 306; continue; }
            r6 = r8[3];
            if (!(r6 === r18)) { block = 306; continue; }
            r10 = r8[4];
            r24[4] = r10;
            block = 363; continue;
          case 306:
            r6 = [];
            r24[4] = r6;
            r20 = ["completed", "in_progress", "pending"];
            r19 = r20.forEach;
            r11 = make29559(r24);
            r11 = Reflect.apply(r19, r20, [r11]);
            r0 = 2;
            r8[r0] = r9;
            r0 = 3;
            r8[r0] = r18;
            r0 = 4;
            r8[r0] = r6;
            r10 = r6;
          case 363:
            r9 = r10.join;
            r6 = " · ";
            r19 = Reflect.apply(r9, r10, [r6]);
            r9 = r8[5];
            r6 = r15.border;
            if (!(r9 === r6)) { block = 409; continue; }
            r9 = r8[6];
            r6 = r15.surface;
            if (!(r9 === r6)) { block = 409; continue; }
            r11 = r8[7];
            block = 500; continue;
          case 409:
            r6 = r16[14];
            r6 = Reflect.apply(r17, r2, [r6]);
            r6 = r6.dockStyles;
            r9 = r6.panel;
            r6 = [];
            r6[0] = r9;
            r9 = {borderColor: null, backgroundColor: null};
            r10 = r15.border;
            r9.borderColor = r10;
            r10 = r15.surface;
            r9.backgroundColor = r10;
            r6[1] = r9;
            r9 = r15.border;
            r0 = 5;
            r8[r0] = r9;
            r9 = r15.surface;
            r0 = 6;
            r8[r0] = r9;
            r0 = 7;
            r8[r0] = r6;
            r11 = r6;
          case 500:
            r9 = r8[8];
            r6 = globalThis;
            r20 = H.globalValue("Symbol");
            r10 = r20.for;
            r6 = "react.memo_cache_sentinel";
            r6 = Reflect.apply(r10, r20, [r6]);
            if (r9 === r6) { block = 536; continue; }
            r22 = r8[8];
            block = 551; continue;
          case 536:
            r6 = make29560(r24);
            r0 = 8;
            r8[r0] = r6;
            r22 = r6;
          case 551:
            r9 = r8[9];
            r6 = r15.text;
            if (!(r9 === r6)) { block = 570; continue; }
            r10 = r8[10];
            block = 628; continue;
          case 570:
            r6 = r7[12];
            r9 = r6.title;
            r6 = [];
            r6[0] = r9;
            r9 = {color: null};
            r20 = r15.text;
            r9.color = r20;
            r6[1] = r9;
            r9 = r15.text;
            r0 = 9;
            r8[r0] = r9;
            r0 = 10;
            r8[r0] = r6;
            r10 = r6;
          case 628:
            r6 = r8[11];
            if (!(r6 === r18)) { block = 642; continue; }
            r9 = r8[12];
            block = 668; continue;
          case 642:
            r6 = "chat.todo.title";
            r6 = Reflect.apply(r18, r2, [r6]);
            r0 = 11;
            r8[r0] = r18;
            r0 = 12;
            r8[r0] = r6;
            r9 = r6;
          case 668:
            r6 = r8[13];
            if (!(r6 === r10)) { block = 690; continue; }
            r6 = r8[14];
            if (!(r6 === r9)) { block = 690; continue; }
            r18 = r8[15];
            block = 752; continue;
          case 690:
            r6 = r7[8];
            r21 = r6.jsx;
            r6 = r7[7];
            r20 = r6.default;
            r6 = {style: null, children: null};
            r6.style = r10;
            r6.children = r9;
            r6 = Reflect.apply(r21, r2, [r20, r6]);
            r0 = 13;
            r8[r0] = r10;
            r0 = 14;
            r8[r0] = r9;
            r0 = 15;
            r8[r0] = r6;
            r18 = r6;
          case 752:
            r9 = r8[16];
            r6 = r15.textSecondary;
            if (!(r9 === r6)) { block = 771; continue; }
            r10 = r8[17];
            block = 830; continue;
          case 771:
            r6 = r7[12];
            r9 = r6.progress;
            r6 = [];
            r6[0] = r9;
            r9 = {color: null};
            r20 = r15.textSecondary;
            r9.color = r20;
            r6[1] = r9;
            r9 = r15.textSecondary;
            r0 = 16;
            r8[r0] = r9;
            r0 = 17;
            r8[r0] = r6;
            r10 = r6;
          case 830:
            r6 = r8[18];
            if (!(r6 === r19)) { block = 852; continue; }
            r6 = r8[19];
            if (!(r6 === r10)) { block = 852; continue; }
            r9 = r8[20];
            block = 918; continue;
          case 852:
            r6 = r7[8];
            r21 = r6.jsx;
            r6 = r7[7];
            r20 = r6.default;
            r6 = {style: null, numberOfLines: 1, children: null};
            r6.style = r10;
            r6.children = r19;
            r6 = Reflect.apply(r21, r2, [r20, r6]);
            r0 = 18;
            r8[r0] = r19;
            r0 = 19;
            r8[r0] = r10;
            r0 = 20;
            r8[r0] = r6;
            r9 = r6;
          case 918:
            r1 = 0;
            if (!r14) { block = 926; continue; }
            r1 = 90;
          case 926:
            r10 = r8[21];
            r6 = r15.textSecondary;
            if (!(r10 === r6)) { block = 945; continue; }
            r10 = r8[22];
            block = 1016; continue;
          case 945:
            r6 = r7[8];
            r20 = r6.jsx;
            r6 = r16[15];
            r6 = Reflect.apply(r17, r2, [r6]);
            r19 = r6.IconChevronRightOutline14;
            r6 = {size: 14, color: null};
            r21 = r15.textSecondary;
            r6.color = r21;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r19 = r15.textSecondary;
            r0 = 21;
            r8[r0] = r19;
            r0 = 22;
            r8[r0] = r6;
            r10 = r6;
          case 1016:
            r6 = r8[23];
            if (!(r6 === r1)) { block = 1038; continue; }
            r6 = r8[24];
            if (!(r6 === r10)) { block = 1038; continue; }
            r19 = r8[25];
            block = 1106; continue;
          case 1038:
            r6 = r7[8];
            r21 = r6.jsx;
            r6 = r16[16];
            r6 = Reflect.apply(r17, r2, [r6]);
            r20 = r6.SpringRotate;
            r6 = {degrees: null, children: null};
            r6.degrees = r1;
            r6.children = r10;
            r6 = Reflect.apply(r21, r2, [r20, r6]);
            r0 = 23;
            r8[r0] = r1;
            r0 = 24;
            r8[r0] = r10;
            r0 = 25;
            r8[r0] = r6;
            r19 = r6;
          case 1106:
            r6 = r8[26];
            if (!(r6 === r19)) { block = 1136; continue; }
            r6 = r8[27];
            if (!(r6 === r18)) { block = 1136; continue; }
            r6 = r8[28];
            if (!(r6 === r9)) { block = 1136; continue; }
            r10 = r8[29];
            block = 1239; continue;
          case 1136:
            r6 = r7[8];
            r21 = r6.jsxs;
            r6 = r7[2];
            r20 = r6.default;
            r6 = {style: null, onPress: null, accessibilityRole: "button", children: null};
            r23 = r7[12];
            r23 = r23.header;
            r6.style = r23;
            r6.onPress = r22;
            r22 = [];
            r22[0] = r18;
            r22[1] = r9;
            r22[2] = r19;
            r6.children = r22;
            r6 = Reflect.apply(r21, r2, [r20, r6]);
            r0 = 26;
            r8[r0] = r19;
            r0 = 27;
            r8[r0] = r18;
            r0 = 28;
            r8[r0] = r9;
            r0 = 29;
            r8[r0] = r6;
            r10 = r6;
          case 1239:
            r9 = r8[30];
            r6 = r15.textSecondary;
            if (!(r9 === r6)) { block = 1285; continue; }
            r6 = r8[31];
            if (!(r6 === r14)) { block = 1285; continue; }
            r6 = r8[32];
            if (!(r6 === r13)) { block = 1285; continue; }
            r6 = r8[33];
            if (!(r6 === r12)) { block = 1285; continue; }
            r9 = r8[34];
            block = 1434; continue;
          case 1285:
            r6 = null;
            if (!r14) { block = 1391; continue; }
            r21 = r7[8];
            r20 = r21.jsx;
            r18 = r7[6];
            r19 = r18.default;
            r18 = {open: true, fade: null, children: null};
            r4 = r13 === r4;
            r18.fade = r4;
            r23 = r21.jsx;
            r21 = r7[4];
            r22 = r21.View;
            r21 = {style: null, children: null};
            r25 = r7[12];
            r25 = r25.list;
            r21.style = r25;
            r25 = r12.map;
            r24 = make29561(r24);
            r24 = Reflect.apply(r25, r12, [r24]);
            r21.children = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r18.children = r21;
            r6 = Reflect.apply(r20, r2, [r19, r18]);
          case 1391:
            r15 = r15.textSecondary;
            r0 = 30;
            r8[r0] = r15;
            r0 = 31;
            r8[r0] = r14;
            r0 = 32;
            r8[r0] = r13;
            r0 = 33;
            r8[r0] = r12;
            r0 = 34;
            r8[r0] = r6;
            r9 = r6;
          case 1434:
            r6 = r8[35];
            if (!(r6 === r11)) { block = 1467; continue; }
            r6 = r8[36];
            if (!(r6 === r10)) { block = 1467; continue; }
            r6 = r8[37];
            if (!(r6 === r9)) { block = 1467; continue; }
            r6 = r8[38];
            block = 1599; continue;
          case 1467:
            r15 = r7[8];
            r13 = r15.jsx;
            r14 = r7[4];
            r12 = r14.View;
            r7 = {style: null, children: null};
            r16 = r16[14];
            r16 = Reflect.apply(r17, r2, [r16]);
            r16 = r16.dockStyles;
            r16 = r16.dock;
            r7.style = r16;
            r16 = r15.jsxs;
            r15 = r14.View;
            r14 = {style: null, children: null};
            r14.style = r11;
            r17 = [];
            r17[0] = r10;
            r17[1] = r9;
            r14.children = r17;
            r14 = Reflect.apply(r16, r2, [r15, r14]);
            r7.children = r14;
            r7 = Reflect.apply(r13, r2, [r12, r7]);
            r0 = 35;
            r8[r0] = r11;
            r0 = 36;
            r8[r0] = r10;
            r0 = 37;
            r8[r0] = r9;
            r0 = 38;
            r8[r0] = r7;
            r6 = r7;
          case 1599:
            return r6;
          case 1601:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F18728 · _temp
  function make18728(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F29557
  function make29557(env) {
    return H.capture(function fn29557() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[0];
      r1 = "in_progress";
      if (!(!(r3 === r1))) {
        r1 = H.scope(null);
        r3 = env.p;
        r8 = r3[4];
        r4 = r8.Animated;
        r3 = r4.loop;
        r7 = r8.Animated;
        r6 = r7.timing;
        r5 = r2[1];
        r2 = {toValue: 1, duration: 1000, easing: null, useNativeDriver: true};
        r8 = r8.Easing;
        r8 = r8.linear;
        r2.easing = r8;
        r2 = Reflect.apply(r6, r7, [r5, r2]);
        r3 = Reflect.apply(r3, r4, [r2]);
        r1[0] = r3;
        r2 = r3.start;
        r2 = Reflect.apply(r2, r3, []);
        r1 = make35365(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29558
  function make29558(env) {
    return H.capture(function fn29558(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = env;
      r4 = r3[3];
      r3 = r2.status;
      r2 = r2.status;
      r2 = r4[r2];
      if (!(r2)) {
        r2 = 0;
      }
      r0 = 1;
      r2 = r2 + r0;
      r4[r3] = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29559
  function make29559(env) {
    return H.capture(function fn29559(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r6 = arg1;
      r5 = r2[3];
      r3 = r5[r6];
      r0 = 0;
      if (!(!(r3 > r0))) {
        r4 = r2[4];
        r3 = r4.push;
        r8 = r5[r6];
        r5 = r2[2];
        r2 = env.p;
        r2 = r2[9];
        r2 = r2[r6];
        r1 = void 0;
        r7 = Reflect.apply(r5, r1, [r2]);
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = " ";
        r2 = "";
        r2 = Reflect.apply(r6, r2, [r8, r5, r7]);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29560 · t2
  function make29560(env) {
    return H.capture(function t2() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[11];
      return value(value2);
    }, env);
  }

  // F29561
  function make29561(env) {
    return H.capture(function fn29561(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[12];
      const get_row = value4.row;
      value3.style = get_row;
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value5 = {style: null, children: null};
      const get_badge = value4.badge;
      value5.style = get_badge;
      const get_jsx2 = value.jsx;
      const value6 = get_p[10];
      const value7 = {status: null};
      const get_status = arg1.status;
      value7.status = get_status;
      const value8 = get_jsx2(value6, value7);
      value5.children = value8;
      const value9 = get_jsx(get_View2, value5);
      const value10 = [];
      value10[0] = value9;
      const get_jsx3 = value.jsx;
      const value11 = get_p[7];
      const get_default = value11.default;
      const value12 = {style: null, numberOfLines: 1, children: null};
      const get_content = value4.content;
      const value13 = [];
      value13[0] = get_content;
      const value14 = {color: null};
      const value15 = env[1];
      const get_textSecondary = value15.textSecondary;
      value14.color = get_textSecondary;
      value13[1] = value14;
      value12.style = value13;
      const get_content2 = arg1.content;
      value12.children = get_content2;
      const value16 = get_jsx3(get_default, value12);
      value10[1] = value16;
      value3.children = value10;
      const get_status2 = arg1.status;
      const get_content3 = arg1.content;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value17 = Reflect.apply(get_concat, "", [get_status2, "-", arg2, "-", get_content3]);
      return get_jsxs(get_View, value3, value17);
    }, env);
  }

  // F35365
  function make35365(env) {
    return H.capture(function fn35365() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  return make2901(void 0);
};
