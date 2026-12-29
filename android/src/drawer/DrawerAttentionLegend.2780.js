// Metro 2780 · DrawerAttentionLegend
module.exports = function(H) {
  // F2781
  function make2781(env) {
    return H.capture(function module2780(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerAttentionLegend = make18295(scope);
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
      const value10 = [];
      const value11 = {kind: "running", status: "running"};
      value10[0] = value11;
      const value12 = {kind: "error", status: "error"};
      value10[1] = value12;
      const value13 = {kind: "attention", status: "pending"};
      value10[2] = value13;
      const value14 = {kind: "completed", status: "completed"};
      value10[3] = value14;
      const value15 = {kind: "clock", status: "scheduled"};
      value10[4] = value15;
      const value16 = {kind: "pinned", status: "pinned"};
      value10[5] = value16;
      scope[6] = value10;
      scope[7] = 20;
      scope[8] = 10;
      scope[9] = make18296(scope);
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const fn_LegendIconInner = make18297(scope);
      const value17 = Reflect.apply(get_memo, get_default3, [fn_LegendIconInner]);
      scope[10] = value17;
      const value18 = {code: "(function DrawerAttentionLegendTsx1(){let[progress]=this.__closure;return{width:progress.value};})"};
      scope[11] = value18;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {slide: null, row: null, icon: null};
      const value20 = {position: "absolute", left: "100%", top: 0, height: 36, overflow: "hidden"};
      value19.slide = value20;
      const value21 = {position: "absolute", left: 0, top: 0, height: 36, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, borderRadius: 8};
      value19.row = value21;
      const value22 = {width: 20, height: 24, alignItems: "center", justifyContent: "center", borderRadius: 6};
      value19.icon = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[12] = value23;
      return void 0;
    }, env);
  }

  // F18295 · DrawerAttentionLegend
  function make18295(env) {
    return H.capture(function DrawerAttentionLegend(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r7 = H.scope(env);
            r12 = arg1;
            r11 = r14[0];
            r8 = r14[1];
            r9 = r8[6];
            r4 = void 0;
            r9 = Reflect.apply(r11, r4, [r9]);
            r9 = r9.c;
            r0 = 38;
            r9 = Reflect.apply(r9, r4, [r0]);
            r15 = r12.open;
            r21 = r12.filter;
            r7[0] = r21;
            r10 = r12.statuses;
            r7[1] = r10;
            r20 = r12.onToggle;
            r7[2] = r20;
            r19 = r12.ongoingColor;
            r7[3] = r19;
            r18 = r12.palette;
            r7[4] = r18;
            r12 = r8[10];
            r12 = Reflect.apply(r11, r4, [r12]);
            r12 = r12.useT;
            r13 = Reflect.apply(r12, r4, []);
            r7[5] = r13;
            r8 = r8[11];
            r8 = Reflect.apply(r11, r4, [r8]);
            r8 = r8.useReduceMotionPreference;
            r24 = Reflect.apply(r8, r4, []);
            r7[6] = r24;
            r8 = r9[0];
            if (!(r8 === r10)) { block = 155; continue; }
            r17 = r9[1];
            block = 190; continue;
          case 155:
            r12 = r14[6];
            r11 = r12.filter;
            r8 = make28971(r7);
            r8 = Reflect.apply(r11, r12, [r8]);
            r0 = 0;
            r9[r0] = r10;
            r0 = 1;
            r9[r0] = r8;
            r17 = r8;
          case 190:
            r8 = r14[4];
            r10 = r8.useSharedValue;
            r2 = 0;
            r10 = Reflect.apply(r10, r4, [r2]);
            r7[7] = r10;
            r11 = r9[2];
            if (!(r11 === r15)) { block = 237; continue; }
            r12 = r9[3];
            r11 = r17.length;
            if (!(r12 === r11)) { block = 237; continue; }
            r23 = r9[4];
            block = 344; continue;
          case 237:
            r0 = 0;
            if (!r15) { block = 315; continue; }
            r11 = r14[9];
            r16 = r17.length;
            if (typeof r11 === "function") { block = 269; continue; }
            r26 = "Trying to call a non-function";
            r11 = H.invalid(r26);
          case 269:
            r5 = r14[7];
            r3 = r16 * r5;
            r11 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r1 = 1;
            r1 = r16 - r1;
            r11 = Reflect.apply(r11, r12, [r2, r1]);
            r5 = r14[8];
            r1 = r11 * r5;
            r0 = r3 + r1;
          case 315:
            r1 = 2;
            r9[r1] = r15;
            r11 = r17.length;
            r1 = 3;
            r9[r1] = r11;
            r1 = 4;
            r9[r1] = r0;
            r23 = r0;
          case 344:
            r7[8] = r23;
            r11 = r9[5];
            if (!(r11 === r10)) { block = 382; continue; }
            r11 = r9[6];
            if (!(r11 === r24)) { block = 382; continue; }
            r11 = r9[7];
            if (!(r11 === r23)) { block = 382; continue; }
            r22 = r9[8];
            r16 = r9[9];
            block = 444; continue;
          case 382:
            r11 = make28972(r7);
            r12 = [];
            r12[0] = r10;
            r12[1] = r24;
            r12[2] = r23;
            r0 = 5;
            r9[r0] = r10;
            r0 = 6;
            r9[r0] = r24;
            r0 = 7;
            r9[r0] = r23;
            r0 = 8;
            r9[r0] = r11;
            r0 = 9;
            r9[r0] = r12;
            r16 = r12;
            r22 = r11;
          case 444:
            r11 = r14[2];
            r12 = r11.default;
            r11 = r12.useEffect;
            r11 = Reflect.apply(r11, r12, [r22, r16]);
            r11 = r8.useAnimatedStyle;
            r16 = r14[11];
            r12 = [];
            r12[0] = r16;
            r12[1] = r10;
            r10 = H.scope(null);
            r10[0] = r4;
            r23 = r12;
            r16 = H.begin(r23);
            r12 = r23;
            step = H.next(r16); if (step) { r22 = step.value; } else { r16 = r22 = void 0; };
            r12 = r16;
            r5 = r12 === r4;
            r12 = void 0;
            if (r5) { block = 524; continue; }
            r12 = r22;
          case 524:
            r22 = void 0;
            if (r5) { block = 554; continue; }
            step = H.next(r16); if (step) { r23 = step.value; } else { r16 = r23 = void 0; };
            r24 = r16;
            r6 = r24 === r4;
            r22 = void 0;
            r5 = r6;
            if (r6) { block = 554; continue; }
            r22 = r23;
            r5 = r6;
          case 554:
            r10[0] = r22;
            if (r5) { block = 564; continue; }
            H.close(r16, false);
          case 564:
            r10 = make35092(r10);
            r16 = [];
            r16[0] = r22;
            r10.__closure = r16;
            r0 = 13354977414503.0;
            r10.__workletHash = r0;
            r10.__initData = r12;
            r11 = Reflect.apply(r11, r4, [r10]);
            r10 = r9[10];
            if (!(r10 === r11)) { block = 624; continue; }
            r12 = r9[11];
            block = 663; continue;
          case 624:
            r10 = r14[12];
            r16 = r10.slide;
            r10 = [];
            r10[0] = r16;
            r10[1] = r11;
            r0 = 10;
            r9[r0] = r11;
            r0 = 11;
            r9[r0] = r10;
            r12 = r10;
          case 663:
            r11 = "none";
            if (!r15) { block = 674; continue; }
            r11 = "auto";
          case 674:
            r5 = !r15;
            r10 = "no-hide-descendants";
            if (!r15) { block = 690; continue; }
            r10 = "auto";
          case 690:
            r16 = r9[12];
            r15 = r17.length;
            if (!(r16 === r15)) { block = 709; continue; }
            r22 = r9[13];
            block = 804; continue;
          case 709:
            r15 = r14[9];
            r23 = r17.length;
            if (typeof r15 === "function") { block = 736; continue; }
            r26 = "Trying to call a non-function";
            r15 = H.invalid(r26);
          case 736:
            r6 = r14[7];
            r1 = r23 * r6;
            r15 = globalThis;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r0 = 1;
            r0 = r23 - r0;
            r15 = Reflect.apply(r15, r16, [r2, r0]);
            r6 = r14[8];
            r0 = r15 * r6;
            r0 = r1 + r0;
            r15 = r17.length;
            r1 = 12;
            r9[r1] = r15;
            r1 = 13;
            r9[r1] = r0;
            r22 = r0;
          case 804:
            r15 = r9[14];
            if (!(r15 === r22)) { block = 818; continue; }
            r16 = r9[15];
            block = 866; continue;
          case 818:
            r15 = r14[12];
            r23 = r15.row;
            r15 = [];
            r15[0] = r23;
            r23 = {width: null};
            r23.width = r22;
            r15[1] = r23;
            r0 = 14;
            r9[r0] = r22;
            r0 = 15;
            r9[r0] = r15;
            r16 = r15;
          case 866:
            r15 = r9[16];
            if (!(r15 === r21)) { block = 923; continue; }
            r15 = r9[17];
            if (!(r15 === r20)) { block = 923; continue; }
            r15 = r9[18];
            if (!(r15 === r19)) { block = 923; continue; }
            r15 = r9[19];
            if (!(r15 === r18)) { block = 923; continue; }
            r15 = r9[20];
            if (!(r15 === r17)) { block = 923; continue; }
            r15 = r9[21];
            if (!(r15 === r13)) { block = 923; continue; }
            r15 = r9[22];
            block = 1081; continue;
          case 923:
            r22 = r9[23];
            if (!(r22 === r21)) { block = 969; continue; }
            r22 = r9[24];
            if (!(r22 === r20)) { block = 969; continue; }
            r22 = r9[25];
            if (!(r22 === r19)) { block = 969; continue; }
            r22 = r9[26];
            if (!(r22 === r18)) { block = 969; continue; }
            r22 = r9[27];
            if (!(r22 === r13)) { block = 969; continue; }
            r22 = r9[28];
            block = 1019; continue;
          case 969:
            r7 = make28973(r7);
            r0 = 23;
            r9[r0] = r21;
            r0 = 24;
            r9[r0] = r20;
            r0 = 25;
            r9[r0] = r19;
            r0 = 26;
            r9[r0] = r18;
            r0 = 27;
            r9[r0] = r13;
            r0 = 28;
            r9[r0] = r7;
            r22 = r7;
          case 1019:
            r7 = r17.map;
            r7 = Reflect.apply(r7, r17, [r22]);
            r0 = 16;
            r9[r0] = r21;
            r0 = 17;
            r9[r0] = r20;
            r0 = 18;
            r9[r0] = r19;
            r0 = 19;
            r9[r0] = r18;
            r0 = 20;
            r9[r0] = r17;
            r0 = 21;
            r9[r0] = r13;
            r0 = 22;
            r9[r0] = r7;
            r15 = r7;
          case 1081:
            r7 = r9[29];
            if (!(r7 === r16)) { block = 1103; continue; }
            r7 = r9[30];
            if (!(r7 === r15)) { block = 1103; continue; }
            r13 = r9[31];
            block = 1165; continue;
          case 1103:
            r7 = r14[5];
            r18 = r7.jsx;
            r7 = r14[3];
            r17 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r16;
            r7.children = r15;
            r7 = Reflect.apply(r18, r4, [r17, r7]);
            r0 = 29;
            r9[r0] = r16;
            r0 = 30;
            r9[r0] = r15;
            r0 = 31;
            r9[r0] = r7;
            r13 = r7;
          case 1165:
            r7 = r9[32];
            if (!(r7 === r13)) { block = 1211; continue; }
            r7 = r9[33];
            if (!(r7 === r12)) { block = 1211; continue; }
            r7 = r9[34];
            if (!(r7 === r11)) { block = 1211; continue; }
            r7 = r9[35];
            if (!(r7 === r5)) { block = 1211; continue; }
            r7 = r9[36];
            if (!(r7 === r10)) { block = 1211; continue; }
            r7 = r9[37];
            block = 1311; continue;
          case 1211:
            r14 = r14[5];
            r15 = r14.jsx;
            r8 = r8.default;
            r14 = r8.View;
            r8 = {style: null, pointerEvents: null, accessibilityElementsHidden: null, importantForAccessibility: null, children: null};
            r8.style = r12;
            r8.pointerEvents = r11;
            r8.accessibilityElementsHidden = r5;
            r8.importantForAccessibility = r10;
            r8.children = r13;
            r8 = Reflect.apply(r15, r4, [r14, r8]);
            r0 = 32;
            r9[r0] = r13;
            r0 = 33;
            r9[r0] = r12;
            r0 = 34;
            r9[r0] = r11;
            r0 = 35;
            r9[r0] = r5;
            r0 = 36;
            r9[r0] = r10;
            r0 = 37;
            r9[r0] = r8;
            r7 = r8;
          case 1311:
            return r7;
        }
      }
    }, env);
  }

  // F18296 · rowWidthOf
  function make18296(env) {
    return H.capture(function rowWidthOf(arg1) {
    }, env);
  }

  // F18297 · LegendIconInner
  function make18297(env) {
    return H.capture(function LegendIconInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r14 = r3[0];
            r13 = r3[1];
            r4 = r13[6];
            r1 = void 0;
            r4 = Reflect.apply(r14, r1, [r4]);
            r4 = r4.c;
            r0 = 21;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.kind;
            r11 = r2.selected;
            r12 = r2.color;
            r9 = r2.label;
            r7 = r2.selectedBackground;
            r8 = r2.onPress;
            r2 = r13[7];
            r2 = Reflect.apply(r14, r1, [r2]);
            r2 = r2.usePressFeedback;
            r10 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r11)) { block = 110; continue; }
            r2 = r4[1];
            if (!(r2 === r7)) { block = 110; continue; }
            r6 = r4[2];
            block = 152; continue;
          case 110:
            r2 = r11;
            if (!r2) { block = 129; continue; }
            r15 = {backgroundColor: null};
            r15.backgroundColor = r7;
            r2 = r15;
          case 129:
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r7;
            r0 = 2;
            r4[r0] = r2;
            r6 = r2;
          case 152:
            r2 = r4[3];
            if (!(r2 === r6)) { block = 166; continue; }
            r7 = r4[4];
            block = 204; continue;
          case 166:
            r2 = r3[12];
            r15 = r2.icon;
            r2 = [];
            r2[0] = r15;
            r2[1] = r6;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r2;
            r7 = r2;
          case 204:
            r2 = r4[5];
            if (!(r2 === r11)) { block = 218; continue; }
            r6 = r4[6];
            block = 245; continue;
          case 218:
            r2 = {selected: null};
            r2.selected = r11;
            r0 = 5;
            r4[r0] = r11;
            r0 = 6;
            r4[r0] = r2;
            r6 = r2;
          case 245:
            r2 = r4[7];
            if (!(r2 === r12)) { block = 267; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 267; continue; }
            r11 = r4[9];
            block = 389; continue;
          case 267:
            r2 = "pinned";
            if (r5 === r2) { block = 321; continue; }
            r2 = r3[5];
            r16 = r2.jsx;
            r2 = r13[9];
            r2 = Reflect.apply(r14, r1, [r2]);
            r15 = r2.StatusGlyph;
            r2 = {kind: null, color: null};
            r2.kind = r5;
            r2.color = r12;
            r2 = Reflect.apply(r16, r1, [r15, r2]);
            block = 365; continue;
          case 321:
            r15 = r3[5];
            r15 = r15.jsx;
            r13 = r13[8];
            r13 = Reflect.apply(r14, r1, [r13]);
            r14 = r13.IconPinFill16;
            r13 = {size: 14, color: null};
            r13.color = r12;
            r2 = Reflect.apply(r15, r1, [r14, r13]);
          case 365:
            r0 = 7;
            r4[r0] = r12;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r2;
            r11 = r2;
          case 389:
            r5 = r4[10];
            r2 = r10.animatedStyle;
            if (!(r5 === r2)) { block = 417; continue; }
            r2 = r4[11];
            if (!(r2 === r11)) { block = 417; continue; }
            r5 = r4[12];
            block = 496; continue;
          case 417:
            r2 = r3[5];
            r13 = r2.jsx;
            r2 = r3[4];
            r2 = r2.default;
            r12 = r2.View;
            r2 = {style: null, children: null};
            r14 = r10.animatedStyle;
            r2.style = r14;
            r2.children = r11;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r12 = r10.animatedStyle;
            r0 = 10;
            r4[r0] = r12;
            r0 = 11;
            r4[r0] = r11;
            r0 = 12;
            r4[r0] = r2;
            r5 = r2;
          case 496:
            r11 = r4[13];
            r2 = r10.onPressIn;
            if (!(r11 === r2)) { block = 573; continue; }
            r11 = r4[14];
            r2 = r10.onPressOut;
            if (!(r11 === r2)) { block = 573; continue; }
            r2 = r4[15];
            if (!(r2 === r9)) { block = 573; continue; }
            r2 = r4[16];
            if (!(r2 === r8)) { block = 573; continue; }
            r2 = r4[17];
            if (!(r2 === r7)) { block = 573; continue; }
            r2 = r4[18];
            if (!(r2 === r6)) { block = 573; continue; }
            r2 = r4[19];
            if (!(r2 === r5)) { block = 573; continue; }
            r2 = r4[20];
            block = 718; continue;
          case 573:
            r11 = r3[5];
            r12 = r11.jsx;
            r3 = r3[3];
            r11 = r3.Pressable;
            r3 = {style: null, onPressIn: null, onPressOut: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
            r3.style = r7;
            r13 = r10.onPressIn;
            r3.onPressIn = r13;
            r13 = r10.onPressOut;
            r3.onPressOut = r13;
            r3.onPress = r8;
            r3.accessibilityLabel = r9;
            r3.accessibilityState = r6;
            r3.children = r5;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r11 = r10.onPressIn;
            r0 = 13;
            r4[r0] = r11;
            r10 = r10.onPressOut;
            r0 = 14;
            r4[r0] = r10;
            r0 = 15;
            r4[r0] = r9;
            r0 = 16;
            r4[r0] = r8;
            r0 = 17;
            r4[r0] = r7;
            r0 = 18;
            r4[r0] = r6;
            r0 = 19;
            r4[r0] = r5;
            r0 = 20;
            r4[r0] = r3;
            r2 = r3;
          case 718:
            return r2;
        }
      }
    }, env);
  }

  // F28971
  function make28971(env) {
    return H.capture(function fn28971(arg1) {
      const get_status = arg1.status;
      const value = env[1];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [get_status]);
    }, env);
  }

  // F28972 · t3
  function make28972(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[6];
      r0 = false;
      if (!(!(r2 === r0))) {
        r3 = r1[7];
        r2 = env.p;
        r4 = r2[4];
        r5 = r4.withSpring;
        r4 = r1[8];
        r6 = r2[0];
        r2 = r2[1];
        r2 = r2[12];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.SPRING;
        r2 = r2.swift;
        r2 = Reflect.apply(r5, r0, [r4, r2]);
        r3.value = r2;
        return r0;
      }
      r2 = r1[7];
      r1 = r1[8];
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28973 · _t
  function make28973(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r9 = r1.kind;
      r4 = r1.status;
      r5[0] = r4;
      r7 = env.p;
      r1 = r7[5];
      r3 = r1.jsx;
      r2 = r7[10];
      r1 = {kind: null, selected: null, color: null, label: null, selectedBackground: null, onPress: null};
      r1.kind = r9;
      r8 = r6[0];
      r0 = r8 === r4;
      r1.selected = r0;
      r8 = r6[3];
      r1.color = r8;
      r8 = "pinned";
      if (!(r9 === r8)) {
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[9];
        r0 = void 0;
        r7 = Reflect.apply(r8, r0, [r7]);
        r8 = r7.statusLegendLabelOf;
        r7 = r6[5];
        r7 = Reflect.apply(r8, r0, [r9, r7]);
      } else {
        r9 = r6[5];
        r8 = "drawer.attention.status.pinned";
        r0 = void 0;
        r7 = Reflect.apply(r9, r0, [r8]);
      }
      r1.label = r7;
      r6 = r6[4];
      r6 = r6.hover;
      r1.selectedBackground = r6;
      r5 = make35093(r5);
      r1.onPress = r5;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  // F35092 · DrawerAttentionLegendTsx1
  function make35092(env) {
    return H.capture(function DrawerAttentionLegendTsx1() {
      const value = {width: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.width = get_value;
      return value;
    }, env);
  }

  // F35093 · onPress
  function make35093(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  return make2781(void 0);
};
