// Metro 1187 · UpdateActionButton
module.exports = function(H) {
  // F1188
  function make1188(env) {
    return H.capture(function module1187(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make8977(scope);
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
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[5] = imported8;
      const value13 = {idle: 0, downloading: 1, done: 2};
      scope[6] = value13;
      scope[7] = 260;
      scope[8] = 220;
      const get_default4 = value8.default;
      const get_createAnimatedComponent = get_default4.createAnimatedComponent;
      const get_default5 = value11.default;
      const value14 = Reflect.apply(get_createAnimatedComponent, get_default4, [get_default5]);
      scope[9] = value14;
      const value15 = {code: "(function UpdateActionButtonTsx1(){let[interpolateColor,morph,colors,press]=this.__closure;return{backgroundColor:interpolateColor(morph.value,[0,1,2],[colors.primary,colors.surface,colors.successBannerBg]),transform:[{scale:1-0.035*press.value}]};})"};
      scope[10] = value15;
      const value16 = {code: "(function UpdateActionButtonTsx2(){let[fill,interpolate,morph,Extrapolation]=this.__closure;return{width:fill.value+\"%\",opacity:interpolate(morph.value,[0.5,1,1.5,2],[0,0.22,0.22,0],Extrapolation.CLAMP)};})"};
      scope[11] = value16;
      const value17 = {code: "(function UpdateActionButtonTsx3(){let[interpolateColor,morph,colors]=this.__closure;return{color:interpolateColor(morph.value,[0,1,2],[colors.white,colors.text,colors.successBannerText])};})"};
      scope[12] = value17;
      const value18 = {code: "(function UpdateActionButtonTsx4(){let[interpolate,morph,Extrapolation]=this.__closure;return{opacity:interpolate(morph.value,[0,0.65],[1,0],Extrapolation.CLAMP)};})"};
      scope[13] = value18;
      const value19 = {code: "(function UpdateActionButtonTsx5(){let[interpolate,morph,Extrapolation]=this.__closure;return{opacity:interpolate(morph.value,[0.5,0.9,1.35,1.8],[0,1,1,0],Extrapolation.CLAMP)};})"};
      scope[14] = value19;
      const value20 = {code: "(function UpdateActionButtonTsx6(){let[interpolate,morph,Extrapolation]=this.__closure;return{opacity:interpolate(morph.value,[1.35,1.9],[0,1],Extrapolation.CLAMP)};})"};
      scope[15] = value20;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {container: null, fill: null, base: null, layer: null, text: null};
      const value22 = {flexShrink: 1, minWidth: 0, maxWidth: "100%", borderRadius: 12, borderCurve: "continuous", overflow: "hidden"};
      value21.container = value22;
      const value23 = {position: "absolute", left: 0, top: 0, bottom: 0};
      value21.fill = value23;
      const value24 = {alignSelf: "stretch", paddingVertical: 14, paddingHorizontal: 16, minHeight: 50, justifyContent: "center"};
      value21.base = value24;
      const value25 = {position: "absolute", left: 0, right: 0, top: 0, bottom: 0, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8};
      value21.layer = value25;
      const value26 = {fontSize: 16, fontWeight: "600", textAlign: "center"};
      value21.text = value26;
      const value27 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[16] = value27;
      return void 0;
    }, env);
  }

  // F8977 · UpdateActionButton
  function make8977(env) {
    return H.capture(function UpdateActionButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r30 = H.scope(env);
            r12 = arg1;
            r28 = r13[0];
            r11 = r13[1];
            r7 = r11[7];
            r4 = void 0;
            r7 = Reflect.apply(r28, r4, [r7]);
            r7 = r7.c;
            r0 = 95;
            r9 = Reflect.apply(r7, r4, [r0]);
            r17 = r12.state;
            r30[0] = r17;
            r7 = r12.label;
            r10 = r12.percent;
            r14 = r12.doneLabel;
            r18 = r12.accessibilityLabel;
            r22 = r12.onPress;
            r8 = r12.disabled;
            r15 = r12.style;
            r0 = 0;
            r25 = 0;
            if (r10 === r4) { block = 98; continue; }
            r25 = r10;
          case 98:
            r30[1] = r25;
            r23 = false;
            if (r8 === r4) { block = 111; continue; }
            r23 = r8;
          case 111:
            r8 = r11[8];
            r8 = Reflect.apply(r28, r4, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r4, []);
            r26 = r8.colors;
            r8 = r11[9];
            r8 = Reflect.apply(r28, r4, [r8]);
            r8 = r8.useReduceMotionPreference;
            r12 = Reflect.apply(r8, r4, []);
            r30[2] = r12;
            r8 = r13[4];
            r16 = r8.useSharedValue;
            r10 = r13[6];
            r10 = r10[r17];
            r10 = Reflect.apply(r16, r4, [r10]);
            r30[3] = r10;
            r16 = r8.useSharedValue;
            r19 = "done";
            r6 = r17 === r19;
            r1 = 0;
            if (!r6) { block = 204; continue; }
            r1 = 100;
          case 204:
            r16 = Reflect.apply(r16, r4, [r1]);
            r30[4] = r16;
            r19 = r8.useSharedValue;
            r21 = Reflect.apply(r19, r4, [r0]);
            r30[5] = r21;
            r19 = r9[0];
            if (!(r19 === r10)) { block = 261; continue; }
            r19 = r9[1];
            if (!(r19 === r12)) { block = 261; continue; }
            r19 = r9[2];
            if (!(r19 === r17)) { block = 261; continue; }
            r27 = r9[3];
            r24 = r9[4];
            block = 320; continue;
          case 261:
            r19 = make21707(r30);
            r20 = [];
            r20[0] = r17;
            r20[1] = r12;
            r20[2] = r10;
            r9[r0] = r10;
            r0 = 1;
            r9[r0] = r12;
            r0 = 2;
            r9[r0] = r17;
            r0 = 3;
            r9[r0] = r19;
            r0 = 4;
            r9[r0] = r20;
            r24 = r20;
            r27 = r19;
          case 320:
            r19 = r13[2];
            r20 = r19.useEffect;
            r20 = Reflect.apply(r20, r4, [r27, r24]);
            r20 = r9[5];
            if (!(r20 === r16)) { block = 377; continue; }
            r20 = r9[6];
            if (!(r20 === r25)) { block = 377; continue; }
            r20 = r9[7];
            if (!(r20 === r12)) { block = 377; continue; }
            r20 = r9[8];
            if (!(r20 === r17)) { block = 377; continue; }
            r24 = r9[9];
            r20 = r9[10];
            block = 450; continue;
          case 377:
            r27 = make21708(r30);
            r29 = [];
            r29[0] = r17;
            r29[1] = r25;
            r29[2] = r12;
            r29[3] = r16;
            r0 = 5;
            r9[r0] = r16;
            r0 = 6;
            r9[r0] = r25;
            r0 = 7;
            r9[r0] = r12;
            r0 = 8;
            r9[r0] = r17;
            r0 = 9;
            r9[r0] = r27;
            r0 = 10;
            r9[r0] = r29;
            r20 = r29;
            r24 = r27;
          case 450:
            r19 = r19.useEffect;
            r19 = Reflect.apply(r19, r4, [r24, r20]);
            r20 = r8.useAnimatedStyle;
            r19 = r13[10];
            r24 = [];
            r24[0] = r19;
            r19 = r8.interpolateColor;
            r24[1] = r19;
            r24[2] = r10;
            r24[3] = r26;
            r24[4] = r21;
            r19 = H.scope(null);
            r19[0] = r4;
            r19[1] = r4;
            r19[2] = r4;
            r19[3] = r4;
            r34 = r24;
            r27 = H.begin(r34);
            r24 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r24 = r27;
            r3 = r24 === r4;
            r24 = void 0;
            if (r3) { block = 551; continue; }
            r24 = r29;
          case 551:
            r33 = void 0;
            if (r3) { block = 584; continue; }
            r29 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r31 = r27;
            r5 = r31 === r4;
            r33 = void 0;
            r3 = r5;
            if (r5) { block = 584; continue; }
            r33 = r29;
            r3 = r5;
          case 584:
            r19[0] = r33;
            r32 = void 0;
            if (r3) { block = 621; continue; }
            r29 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r31 = r27;
            r5 = r31 === r4;
            r32 = void 0;
            r3 = r5;
            if (r5) { block = 621; continue; }
            r32 = r29;
            r3 = r5;
          case 621:
            r19[1] = r32;
            r31 = void 0;
            if (r3) { block = 658; continue; }
            r29 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r35 = r27;
            r5 = r35 === r4;
            r31 = void 0;
            r3 = r5;
            if (r5) { block = 658; continue; }
            r31 = r29;
            r3 = r5;
          case 658:
            r19[2] = r31;
            r29 = void 0;
            if (r3) { block = 692; continue; }
            step = H.next(r27); if (step) { r34 = step.value; } else { r27 = r34 = void 0; };
            r35 = r27;
            r5 = r35 === r4;
            r29 = void 0;
            r3 = r5;
            if (r5) { block = 692; continue; }
            r29 = r34;
            r3 = r5;
          case 692:
            r19[3] = r29;
            if (r3) { block = 702; continue; }
            H.close(r27, false);
          case 702:
            r19 = make31266(r19);
            r27 = [];
            r27[0] = r33;
            r27[1] = r32;
            r27[2] = r31;
            r27[3] = r29;
            r19.__closure = r27;
            r0 = 9616483015123.0;
            r19.__workletHash = r0;
            r19.__initData = r24;
            r19 = Reflect.apply(r20, r4, [r19]);
            r20 = r8.useAnimatedStyle;
            r27 = r13[11];
            r24 = [];
            r24[0] = r27;
            r24[1] = r16;
            r16 = r8.interpolate;
            r24[2] = r16;
            r24[3] = r10;
            r16 = r8.Extrapolation;
            r24[4] = r16;
            r16 = H.scope(null);
            r16[0] = r4;
            r16[1] = r4;
            r16[2] = r4;
            r16[3] = r4;
            r34 = r24;
            r27 = H.begin(r34);
            r24 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r24 = r27;
            r3 = r24 === r4;
            r24 = void 0;
            if (r3) { block = 856; continue; }
            r24 = r29;
          case 856:
            r33 = void 0;
            if (r3) { block = 889; continue; }
            r29 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r31 = r27;
            r5 = r31 === r4;
            r33 = void 0;
            r3 = r5;
            if (r5) { block = 889; continue; }
            r33 = r29;
            r3 = r5;
          case 889:
            r16[0] = r33;
            r32 = void 0;
            if (r3) { block = 926; continue; }
            r29 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r31 = r27;
            r5 = r31 === r4;
            r32 = void 0;
            r3 = r5;
            if (r5) { block = 926; continue; }
            r32 = r29;
            r3 = r5;
          case 926:
            r16[1] = r32;
            r31 = void 0;
            if (r3) { block = 963; continue; }
            r29 = r34;
            step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
            r35 = r27;
            r5 = r35 === r4;
            r31 = void 0;
            r3 = r5;
            if (r5) { block = 963; continue; }
            r31 = r29;
            r3 = r5;
          case 963:
            r16[2] = r31;
            r29 = void 0;
            if (r3) { block = 997; continue; }
            step = H.next(r27); if (step) { r34 = step.value; } else { r27 = r34 = void 0; };
            r35 = r27;
            r5 = r35 === r4;
            r29 = void 0;
            r3 = r5;
            if (r5) { block = 997; continue; }
            r29 = r34;
            r3 = r5;
          case 997:
            r16[3] = r29;
            if (r3) { block = 1007; continue; }
            H.close(r27, false);
          case 1007:
            r16 = make31267(r16);
            r27 = [];
            r27[0] = r33;
            r27[1] = r32;
            r27[2] = r31;
            r27[3] = r29;
            r16.__closure = r27;
            r0 = 14385009688295.0;
            r16.__workletHash = r0;
            r16.__initData = r24;
            r20 = Reflect.apply(r20, r4, [r16]);
            r24 = r8.useAnimatedStyle;
            r16 = r13[12];
            r27 = [];
            r27[0] = r16;
            r16 = r8.interpolateColor;
            r27[1] = r16;
            r27[2] = r10;
            r27[3] = r26;
            r16 = H.scope(null);
            r16[0] = r4;
            r16[1] = r4;
            r16[2] = r4;
            r34 = r27;
            r29 = H.begin(r34);
            r27 = r34;
            step = H.next(r29); if (step) { r31 = step.value; } else { r29 = r31 = void 0; };
            r27 = r29;
            r3 = r27 === r4;
            r27 = void 0;
            if (r3) { block = 1147; continue; }
            r27 = r31;
          case 1147:
            r33 = void 0;
            if (r3) { block = 1180; continue; }
            r31 = r34;
            step = H.next(r29); if (step) { r31 = step.value; } else { r29 = r31 = void 0; };
            r32 = r29;
            r5 = r32 === r4;
            r33 = void 0;
            r3 = r5;
            if (r5) { block = 1180; continue; }
            r33 = r31;
            r3 = r5;
          case 1180:
            r16[0] = r33;
            r32 = void 0;
            if (r3) { block = 1217; continue; }
            r31 = r34;
            step = H.next(r29); if (step) { r31 = step.value; } else { r29 = r31 = void 0; };
            r35 = r29;
            r5 = r35 === r4;
            r32 = void 0;
            r3 = r5;
            if (r5) { block = 1217; continue; }
            r32 = r31;
            r3 = r5;
          case 1217:
            r16[1] = r32;
            r31 = void 0;
            if (r3) { block = 1251; continue; }
            step = H.next(r29); if (step) { r34 = step.value; } else { r29 = r34 = void 0; };
            r35 = r29;
            r5 = r35 === r4;
            r31 = void 0;
            r3 = r5;
            if (r5) { block = 1251; continue; }
            r31 = r34;
            r3 = r5;
          case 1251:
            r16[2] = r31;
            if (r3) { block = 1261; continue; }
            H.close(r29, false);
          case 1261:
            r16 = make31268(r16);
            r29 = [];
            r29[0] = r33;
            r29[1] = r32;
            r29[2] = r31;
            r16.__closure = r29;
            r0 = 17004964367979.0;
            r16.__workletHash = r0;
            r16.__initData = r27;
            r27 = Reflect.apply(r24, r4, [r16]);
            r24 = r8.useAnimatedStyle;
            r16 = r13[13];
            r29 = [];
            r29[0] = r16;
            r16 = r8.interpolate;
            r29[1] = r16;
            r29[2] = r10;
            r16 = r8.Extrapolation;
            r29[3] = r16;
            r16 = H.scope(null);
            r16[0] = r4;
            r16[1] = r4;
            r16[2] = r4;
            r35 = r29;
            r31 = H.begin(r35);
            r29 = r35;
            step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
            r29 = r31;
            r3 = r29 === r4;
            r29 = void 0;
            if (r3) { block = 1403; continue; }
            r29 = r32;
          case 1403:
            r34 = void 0;
            if (r3) { block = 1436; continue; }
            r32 = r35;
            step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
            r33 = r31;
            r5 = r33 === r4;
            r34 = void 0;
            r3 = r5;
            if (r5) { block = 1436; continue; }
            r34 = r32;
            r3 = r5;
          case 1436:
            r16[0] = r34;
            r33 = void 0;
            if (r3) { block = 1473; continue; }
            r32 = r35;
            step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
            r36 = r31;
            r5 = r36 === r4;
            r33 = void 0;
            r3 = r5;
            if (r5) { block = 1473; continue; }
            r33 = r32;
            r3 = r5;
          case 1473:
            r16[1] = r33;
            r32 = void 0;
            if (r3) { block = 1507; continue; }
            step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
            r36 = r31;
            r5 = r36 === r4;
            r32 = void 0;
            r3 = r5;
            if (r5) { block = 1507; continue; }
            r32 = r35;
            r3 = r5;
          case 1507:
            r16[2] = r32;
            if (r3) { block = 1517; continue; }
            H.close(r31, false);
          case 1517:
            r16 = make31269(r16);
            r31 = [];
            r31[0] = r34;
            r31[1] = r33;
            r31[2] = r32;
            r16.__closure = r31;
            r0 = 7264586786040.0;
            r16.__workletHash = r0;
            r16.__initData = r29;
            r16 = Reflect.apply(r24, r4, [r16]);
            r29 = r8.useAnimatedStyle;
            r24 = r13[14];
            r31 = [];
            r31[0] = r24;
            r24 = r8.interpolate;
            r31[1] = r24;
            r31[2] = r10;
            r24 = r8.Extrapolation;
            r31[3] = r24;
            r24 = H.scope(null);
            r24[0] = r4;
            r24[1] = r4;
            r24[2] = r4;
            r36 = r31;
            r32 = H.begin(r36);
            r31 = r36;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r31 = r32;
            r3 = r31 === r4;
            r31 = void 0;
            if (r3) { block = 1659; continue; }
            r31 = r33;
          case 1659:
            r35 = void 0;
            if (r3) { block = 1692; continue; }
            r33 = r36;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r34 = r32;
            r5 = r34 === r4;
            r35 = void 0;
            r3 = r5;
            if (r5) { block = 1692; continue; }
            r35 = r33;
            r3 = r5;
          case 1692:
            r24[0] = r35;
            r34 = void 0;
            if (r3) { block = 1729; continue; }
            r33 = r36;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r37 = r32;
            r5 = r37 === r4;
            r34 = void 0;
            r3 = r5;
            if (r5) { block = 1729; continue; }
            r34 = r33;
            r3 = r5;
          case 1729:
            r24[1] = r34;
            r33 = void 0;
            if (r3) { block = 1763; continue; }
            step = H.next(r32); if (step) { r36 = step.value; } else { r32 = r36 = void 0; };
            r37 = r32;
            r5 = r37 === r4;
            r33 = void 0;
            r3 = r5;
            if (r5) { block = 1763; continue; }
            r33 = r36;
            r3 = r5;
          case 1763:
            r24[2] = r33;
            if (r3) { block = 1773; continue; }
            H.close(r32, false);
          case 1773:
            r24 = make31270(r24);
            r32 = [];
            r32[0] = r35;
            r32[1] = r34;
            r32[2] = r33;
            r24.__closure = r32;
            r0 = 10459778859719.0;
            r24.__workletHash = r0;
            r24.__initData = r31;
            r24 = Reflect.apply(r29, r4, [r24]);
            r29 = r8.useAnimatedStyle;
            r32 = r13[15];
            r31 = [];
            r31[0] = r32;
            r32 = r8.interpolate;
            r31[1] = r32;
            r31[2] = r10;
            r10 = r8.Extrapolation;
            r31[3] = r10;
            r10 = H.scope(null);
            r10[0] = r4;
            r10[1] = r4;
            r10[2] = r4;
            r36 = r31;
            r32 = H.begin(r36);
            r31 = r36;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r31 = r32;
            r3 = r31 === r4;
            r31 = void 0;
            if (r3) { block = 1915; continue; }
            r31 = r33;
          case 1915:
            r35 = void 0;
            if (r3) { block = 1948; continue; }
            r33 = r36;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r34 = r32;
            r5 = r34 === r4;
            r35 = void 0;
            r3 = r5;
            if (r5) { block = 1948; continue; }
            r35 = r33;
            r3 = r5;
          case 1948:
            r10[0] = r35;
            r34 = void 0;
            if (r3) { block = 1985; continue; }
            r33 = r36;
            step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
            r37 = r32;
            r5 = r37 === r4;
            r34 = void 0;
            r3 = r5;
            if (r5) { block = 1985; continue; }
            r34 = r33;
            r3 = r5;
          case 1985:
            r10[1] = r34;
            r33 = void 0;
            if (r3) { block = 2019; continue; }
            step = H.next(r32); if (step) { r36 = step.value; } else { r32 = r36 = void 0; };
            r37 = r32;
            r5 = r37 === r4;
            r33 = void 0;
            r3 = r5;
            if (r5) { block = 2019; continue; }
            r33 = r36;
            r3 = r5;
          case 2019:
            r10[2] = r33;
            if (r3) { block = 2029; continue; }
            H.close(r32, false);
          case 2029:
            r10 = make31271(r10);
            r32 = [];
            r32[0] = r35;
            r32[1] = r34;
            r32[2] = r33;
            r10.__closure = r32;
            r0 = 13391641942248.0;
            r10.__workletHash = r0;
            r10.__initData = r31;
            r29 = Reflect.apply(r29, r4, [r10]);
            r10 = "downloading";
            r3 = r17 === r10;
            if (r23) { block = 2099; continue; }
            r23 = r3;
          case 2099:
            if (r23) { block = 2105; continue; }
            r23 = !r22;
          case 2105:
            r30[6] = r23;
            r10 = r9[11];
            if (!(r10 === r23)) { block = 2139; continue; }
            r10 = r9[12];
            if (!(r10 === r21)) { block = 2139; continue; }
            r10 = r9[13];
            if (!(r10 === r12)) { block = 2139; continue; }
            r31 = r9[14];
            block = 2175; continue;
          case 2139:
            r10 = make21709(r30);
            r0 = 11;
            r9[r0] = r23;
            r0 = 12;
            r9[r0] = r21;
            r0 = 13;
            r9[r0] = r12;
            r0 = 14;
            r9[r0] = r10;
            r31 = r10;
          case 2175:
            r30[7] = r31;
            r10 = r9[15];
            if (!(r10 === r19)) { block = 2201; continue; }
            r10 = r9[16];
            if (!(r10 === r15)) { block = 2201; continue; }
            r10 = r9[17];
            block = 2251; continue;
          case 2201:
            r12 = r13[16];
            r21 = r12.container;
            r12 = [];
            r12[0] = r21;
            r12[1] = r15;
            r12[2] = r19;
            r0 = 15;
            r9[r0] = r19;
            r0 = 16;
            r9[r0] = r15;
            r0 = 17;
            r9[r0] = r12;
            r10 = r12;
          case 2251:
            r15 = r9[18];
            r12 = r26.primary;
            if (!(r15 === r12)) { block = 2270; continue; }
            r19 = r9[19];
            block = 2307; continue;
          case 2270:
            r12 = {backgroundColor: null};
            r15 = r26.primary;
            r12.backgroundColor = r15;
            r15 = r26.primary;
            r0 = 18;
            r9[r0] = r15;
            r0 = 19;
            r9[r0] = r12;
            r19 = r12;
          case 2307:
            r12 = r9[20];
            if (!(r12 === r20)) { block = 2329; continue; }
            r12 = r9[21];
            if (!(r12 === r19)) { block = 2329; continue; }
            r12 = r9[22];
            block = 2417; continue;
          case 2329:
            r15 = r13[5];
            r32 = r15.jsx;
            r15 = r8.default;
            r21 = r15.View;
            r15 = {pointerEvents: "none", style: null};
            r33 = r13[16];
            r34 = r33.fill;
            r33 = [];
            r33[0] = r34;
            r33[1] = r19;
            r33[2] = r20;
            r15.style = r33;
            r15 = Reflect.apply(r32, r4, [r21, r15]);
            r0 = 20;
            r9[r0] = r20;
            r0 = 21;
            r9[r0] = r19;
            r0 = 22;
            r9[r0] = r15;
            r12 = r15;
          case 2417:
            r15 = r9[23];
            if (!(r15 === r18)) { block = 2474; continue; }
            r15 = r9[24];
            if (!(r15 === r3)) { block = 2474; continue; }
            r15 = r9[25];
            if (!(r15 === r14)) { block = 2474; continue; }
            r15 = r9[26];
            if (!(r15 === r7)) { block = 2474; continue; }
            r15 = r9[27];
            if (!(r15 === r25)) { block = 2474; continue; }
            r15 = r9[28];
            if (!(r15 === r17)) { block = 2474; continue; }
            r21 = r9[29];
            block = 2612; continue;
          case 2474:
            r5 = null;
            r15 = r18;
            if (!(r15 == r5)) { block = 2560; continue; }
            if (r3) { block = 2507; continue; }
            r19 = r7;
            if (!r6) { block = 2505; continue; }
            r20 = r14;
            if (!(r14 == r5)) { block = 2502; continue; }
            r20 = r7;
          case 2502:
            r19 = r20;
          case 2505:
            block = 2557; continue;
          case 2507:
            r20 = globalThis;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r39 = Reflect.apply(r32, r33, [r25]);
            r20 = H.globalValue("HermesInternal");
            r34 = r20.concat;
            r38 = "%";
            r40 = " ";
            r42 = "";
            r41 = r7;
            r19 = Reflect.apply(r34, r42, [r41, r40, r39, r38]);
          case 2557:
            r15 = r19;
          case 2560:
            r0 = 23;
            r9[r0] = r18;
            r0 = 24;
            r9[r0] = r3;
            r0 = 25;
            r9[r0] = r14;
            r0 = 26;
            r9[r0] = r7;
            r0 = 27;
            r9[r0] = r25;
            r0 = 28;
            r9[r0] = r17;
            r0 = 29;
            r9[r0] = r15;
            r21 = r15;
          case 2612:
            r15 = r9[30];
            if (!(r15 === r3)) { block = 2634; continue; }
            r15 = r9[31];
            if (!(r15 === r23)) { block = 2634; continue; }
            r20 = r9[32];
            block = 2672; continue;
          case 2634:
            r15 = {disabled: null, busy: null};
            r15.disabled = r23;
            r15.busy = r3;
            r0 = 30;
            r9[r0] = r3;
            r0 = 31;
            r9[r0] = r23;
            r0 = 32;
            r9[r0] = r15;
            r20 = r15;
          case 2672:
            r15 = r9[33];
            if (!(r15 === r3)) { block = 2694; continue; }
            r15 = r9[34];
            if (!(r15 === r25)) { block = 2694; continue; }
            r19 = r9[35];
            block = 2781; continue;
          case 2694:
            r15 = void 0;
            if (!r3) { block = 2757; continue; }
            r17 = {text: null};
            r18 = globalThis;
            r33 = H.globalValue("Math");
            r32 = r33.round;
            r34 = Reflect.apply(r32, r33, [r25]);
            r18 = H.globalValue("HermesInternal");
            r33 = r18.concat;
            r32 = "%";
            r18 = "";
            r18 = Reflect.apply(r33, r18, [r34, r32]);
            r17.text = r18;
            r15 = r17;
          case 2757:
            r0 = 33;
            r9[r0] = r3;
            r0 = 34;
            r9[r0] = r25;
            r0 = 35;
            r9[r0] = r15;
            r19 = r15;
          case 2781:
            r15 = r9[36];
            if (!(r15 === r31)) { block = 2799; continue; }
            r18 = r9[37];
            r17 = r9[38];
            block = 2836; continue;
          case 2799:
            r15 = make21710(r30);
            r30 = make21711(r30);
            r0 = 36;
            r9[r0] = r31;
            r0 = 37;
            r9[r0] = r15;
            r0 = 38;
            r9[r0] = r30;
            r17 = r30;
            r18 = r15;
          case 2836:
            r15 = r9[39];
            if (!(r15 === r16)) { block = 2850; continue; }
            r32 = r9[40];
            block = 2889; continue;
          case 2850:
            r15 = r13[16];
            r30 = r15.layer;
            r15 = [];
            r15[0] = r30;
            r15[1] = r16;
            r0 = 39;
            r9[r0] = r16;
            r0 = 40;
            r9[r0] = r15;
            r32 = r15;
          case 2889:
            r16 = r9[41];
            r15 = r26.white;
            if (!(r16 === r15)) { block = 2909; continue; }
            r31 = r9[42];
            block = 2982; continue;
          case 2909:
            r15 = r13[5];
            r30 = r15.jsx;
            r15 = r11[11];
            r15 = Reflect.apply(r28, r4, [r15]);
            r16 = r15.IconDownloadOutline16;
            r15 = {size: 16, color: null};
            r33 = r26.white;
            r15.color = r33;
            r15 = Reflect.apply(r30, r4, [r16, r15]);
            r16 = r26.white;
            r0 = 41;
            r9[r0] = r16;
            r0 = 42;
            r9[r0] = r15;
            r31 = r15;
          case 2982:
            r15 = r9[43];
            if (!(r15 === r27)) { block = 2996; continue; }
            r16 = r9[44];
            block = 3034; continue;
          case 2996:
            r15 = r13[16];
            r30 = r15.text;
            r15 = [];
            r15[0] = r30;
            r15[1] = r27;
            r0 = 43;
            r9[r0] = r27;
            r0 = 44;
            r9[r0] = r15;
            r16 = r15;
          case 3034:
            r15 = r9[45];
            if (!(r15 === r7)) { block = 3056; continue; }
            r15 = r9[46];
            if (!(r15 === r16)) { block = 3056; continue; }
            r30 = r9[47];
            block = 3113; continue;
          case 3056:
            r15 = r13[5];
            r34 = r15.jsx;
            r33 = r13[9];
            r15 = {style: null, children: null};
            r15.style = r16;
            r15.children = r7;
            r15 = Reflect.apply(r34, r4, [r33, r15]);
            r0 = 45;
            r9[r0] = r7;
            r0 = 46;
            r9[r0] = r16;
            r0 = 47;
            r9[r0] = r15;
            r30 = r15;
          case 3113:
            r15 = r9[48];
            if (!(r15 === r32)) { block = 3143; continue; }
            r15 = r9[49];
            if (!(r15 === r31)) { block = 3143; continue; }
            r15 = r9[50];
            if (!(r15 === r30)) { block = 3143; continue; }
            r16 = r9[51];
            block = 3229; continue;
          case 3143:
            r15 = r13[5];
            r34 = r15.jsxs;
            r15 = r8.default;
            r33 = r15.View;
            r15 = {pointerEvents: "none", style: null, children: null};
            r15.style = r32;
            r35 = [];
            r35[0] = r31;
            r35[1] = r30;
            r15.children = r35;
            r15 = Reflect.apply(r34, r4, [r33, r15]);
            r0 = 48;
            r9[r0] = r32;
            r0 = 49;
            r9[r0] = r31;
            r0 = 50;
            r9[r0] = r30;
            r0 = 51;
            r9[r0] = r15;
            r16 = r15;
          case 3229:
            r15 = r9[52];
            if (!(r15 === r24)) { block = 3243; continue; }
            r31 = r9[53];
            block = 3282; continue;
          case 3243:
            r15 = r13[16];
            r30 = r15.layer;
            r15 = [];
            r15[0] = r30;
            r15[1] = r24;
            r0 = 52;
            r9[r0] = r24;
            r0 = 53;
            r9[r0] = r15;
            r31 = r15;
          case 3282:
            r24 = r9[54];
            r15 = r26.text;
            if (!(r24 === r15)) { block = 3301; continue; }
            r30 = r9[55];
            block = 3372; continue;
          case 3301:
            r15 = r13[5];
            r32 = r15.jsx;
            r15 = r11[11];
            r15 = Reflect.apply(r28, r4, [r15]);
            r24 = r15.IconDownloadOutline16;
            r15 = {size: 16, color: null};
            r33 = r26.text;
            r15.color = r33;
            r15 = Reflect.apply(r32, r4, [r24, r15]);
            r24 = r26.text;
            r0 = 54;
            r9[r0] = r24;
            r0 = 55;
            r9[r0] = r15;
            r30 = r15;
          case 3372:
            r15 = r9[56];
            if (!(r15 === r27)) { block = 3386; continue; }
            r32 = r9[57];
            block = 3424; continue;
          case 3386:
            r15 = r13[16];
            r24 = r15.text;
            r15 = [];
            r15[0] = r24;
            r15[1] = r27;
            r0 = 56;
            r9[r0] = r27;
            r0 = 57;
            r9[r0] = r15;
            r32 = r15;
          case 3424:
            r15 = r9[58];
            if (!(r15 === r25)) { block = 3438; continue; }
            r24 = r9[59];
            block = 3473; continue;
          case 3438:
            r15 = globalThis;
            r33 = H.globalValue("Math");
            r15 = r33.round;
            r15 = Reflect.apply(r15, r33, [r25]);
            r0 = 58;
            r9[r0] = r25;
            r0 = 59;
            r9[r0] = r15;
            r24 = r15;
          case 3473:
            r15 = r9[60];
            if (!(r15 === r32)) { block = 3495; continue; }
            r15 = r9[61];
            if (!(r15 === r24)) { block = 3495; continue; }
            r25 = r9[62];
            block = 3570; continue;
          case 3495:
            r15 = r13[5];
            r34 = r15.jsxs;
            r33 = r13[9];
            r15 = {style: null, children: null};
            r15.style = r32;
            r35 = [];
            r35[0] = r24;
            r36 = "%";
            r35[1] = r36;
            r15.children = r35;
            r15 = Reflect.apply(r34, r4, [r33, r15]);
            r0 = 60;
            r9[r0] = r32;
            r0 = 61;
            r9[r0] = r24;
            r0 = 62;
            r9[r0] = r15;
            r25 = r15;
          case 3570:
            r15 = r9[63];
            if (!(r15 === r31)) { block = 3600; continue; }
            r15 = r9[64];
            if (!(r15 === r30)) { block = 3600; continue; }
            r15 = r9[65];
            if (!(r15 === r25)) { block = 3600; continue; }
            r15 = r9[66];
            block = 3686; continue;
          case 3600:
            r24 = r13[5];
            r33 = r24.jsxs;
            r24 = r8.default;
            r32 = r24.View;
            r24 = {pointerEvents: "none", style: null, children: null};
            r24.style = r31;
            r34 = [];
            r34[0] = r30;
            r34[1] = r25;
            r24.children = r34;
            r24 = Reflect.apply(r33, r4, [r32, r24]);
            r0 = 63;
            r9[r0] = r31;
            r0 = 64;
            r9[r0] = r30;
            r0 = 65;
            r9[r0] = r25;
            r0 = 66;
            r9[r0] = r24;
            r15 = r24;
          case 3686:
            r24 = r9[67];
            if (!(r24 === r29)) { block = 3700; continue; }
            r25 = r9[68];
            block = 3739; continue;
          case 3700:
            r24 = r13[16];
            r30 = r24.layer;
            r24 = [];
            r24[0] = r30;
            r24[1] = r29;
            r0 = 67;
            r9[r0] = r29;
            r0 = 68;
            r9[r0] = r24;
            r25 = r24;
          case 3739:
            r29 = r9[69];
            r24 = r26.successBannerText;
            if (!(r29 === r24)) { block = 3759; continue; }
            r24 = r9[70];
            block = 3832; continue;
          case 3759:
            r29 = r13[5];
            r29 = r29.jsx;
            r11 = r11[11];
            r11 = Reflect.apply(r28, r4, [r11]);
            r28 = r11.IconCheckOutline16;
            r11 = {size: 16, color: null};
            r30 = r26.successBannerText;
            r11.color = r30;
            r11 = Reflect.apply(r29, r4, [r28, r11]);
            r26 = r26.successBannerText;
            r0 = 69;
            r9[r0] = r26;
            r0 = 70;
            r9[r0] = r11;
            r24 = r11;
          case 3832:
            r11 = r9[71];
            if (!(r11 === r27)) { block = 3846; continue; }
            r26 = r9[72];
            block = 3884; continue;
          case 3846:
            r11 = r13[16];
            r28 = r11.text;
            r11 = [];
            r11[0] = r28;
            r11[1] = r27;
            r0 = 71;
            r9[r0] = r27;
            r0 = 72;
            r9[r0] = r11;
            r26 = r11;
          case 3884:
            r3 = null;
            if (!(r14 == r3)) { block = 3893; continue; }
            r14 = r7;
          case 3893:
            r7 = r9[73];
            if (!(r7 === r26)) { block = 3915; continue; }
            r7 = r9[74];
            if (!(r7 === r14)) { block = 3915; continue; }
            r11 = r9[75];
            block = 3972; continue;
          case 3915:
            r7 = r13[5];
            r28 = r7.jsx;
            r27 = r13[9];
            r7 = {style: null, children: null};
            r7.style = r26;
            r7.children = r14;
            r7 = Reflect.apply(r28, r4, [r27, r7]);
            r0 = 73;
            r9[r0] = r26;
            r0 = 74;
            r9[r0] = r14;
            r0 = 75;
            r9[r0] = r7;
            r11 = r7;
          case 3972:
            r7 = r9[76];
            if (!(r7 === r25)) { block = 4002; continue; }
            r7 = r9[77];
            if (!(r7 === r24)) { block = 4002; continue; }
            r7 = r9[78];
            if (!(r7 === r11)) { block = 4002; continue; }
            r14 = r9[79];
            block = 4088; continue;
          case 4002:
            r7 = r13[5];
            r27 = r7.jsxs;
            r7 = r8.default;
            r26 = r7.View;
            r7 = {pointerEvents: "none", style: null, children: null};
            r7.style = r25;
            r28 = [];
            r28[0] = r24;
            r28[1] = r11;
            r7.children = r28;
            r7 = Reflect.apply(r27, r4, [r26, r7]);
            r0 = 76;
            r9[r0] = r25;
            r0 = 77;
            r9[r0] = r24;
            r0 = 78;
            r9[r0] = r11;
            r0 = 79;
            r9[r0] = r7;
            r14 = r7;
          case 4088:
            r7 = r9[80];
            if (!(r7 === r23)) { block = 4177; continue; }
            r7 = r9[81];
            if (!(r7 === r22)) { block = 4177; continue; }
            r7 = r9[82];
            if (!(r7 === r21)) { block = 4177; continue; }
            r7 = r9[83];
            if (!(r7 === r20)) { block = 4177; continue; }
            r7 = r9[84];
            if (!(r7 === r19)) { block = 4177; continue; }
            r7 = r9[85];
            if (!(r7 === r18)) { block = 4177; continue; }
            r7 = r9[86];
            if (!(r7 === r17)) { block = 4177; continue; }
            r7 = r9[87];
            if (!(r7 === r16)) { block = 4177; continue; }
            r7 = r9[88];
            if (!(r7 === r15)) { block = 4177; continue; }
            r7 = r9[89];
            if (!(r7 === r14)) { block = 4177; continue; }
            r11 = r9[90];
            block = 4353; continue;
          case 4177:
            r7 = r13[5];
            r25 = r7.jsxs;
            r7 = r13[3];
            r24 = r7.TouchableOpacity;
            r7 = {style: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, accessibilityValue: null, activeOpacity: 1, onPressIn: null, onPressOut: null, onPress: null, children: null};
            r26 = r13[16];
            r26 = r26.base;
            r7.style = r26;
            r7.disabled = r23;
            r7.accessibilityLabel = r21;
            r7.accessibilityState = r20;
            r7.accessibilityValue = r19;
            r7.onPressIn = r18;
            r7.onPressOut = r17;
            r7.onPress = r22;
            r26 = [];
            r26[0] = r16;
            r26[1] = r15;
            r26[2] = r14;
            r7.children = r26;
            r7 = Reflect.apply(r25, r4, [r24, r7]);
            r0 = 80;
            r9[r0] = r23;
            r0 = 81;
            r9[r0] = r22;
            r0 = 82;
            r9[r0] = r21;
            r0 = 83;
            r9[r0] = r20;
            r0 = 84;
            r9[r0] = r19;
            r0 = 85;
            r9[r0] = r18;
            r0 = 86;
            r9[r0] = r17;
            r0 = 87;
            r9[r0] = r16;
            r0 = 88;
            r9[r0] = r15;
            r0 = 89;
            r9[r0] = r14;
            r0 = 90;
            r9[r0] = r7;
            r11 = r7;
          case 4353:
            r7 = r9[91];
            if (!(r7 === r12)) { block = 4383; continue; }
            r7 = r9[92];
            if (!(r7 === r11)) { block = 4383; continue; }
            r7 = r9[93];
            if (!(r7 === r10)) { block = 4383; continue; }
            r7 = r9[94];
            block = 4465; continue;
          case 4383:
            r13 = r13[5];
            r14 = r13.jsxs;
            r8 = r8.default;
            r13 = r8.View;
            r8 = {style: null, children: null};
            r8.style = r10;
            r15 = [];
            r15[0] = r12;
            r15[1] = r11;
            r8.children = r15;
            r8 = Reflect.apply(r14, r4, [r13, r8]);
            r0 = 91;
            r9[r0] = r12;
            r0 = 92;
            r9[r0] = r11;
            r0 = 93;
            r9[r0] = r10;
            r0 = 94;
            r9[r0] = r8;
            r7 = r8;
          case 4465:
            return r7;
        }
      }
    }, env);
  }

  // F21707 · t3
  function make21707(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = env.p;
      r3 = r5[6];
      r2 = r1[0];
      r4 = r3[r2];
      r2 = r1[2];
      r0 = false;
      if (!(r2 === r0)) {
        r2 = r1[3];
        r2.value = r4;
      } else {
        r2 = r1[3];
        r1 = r5[4];
        r3 = r1.withTiming;
        r1 = {duration: null};
        r0 = r5[7];
        r1.duration = r0;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r4, r1]);
        r2.value = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21708 · t5
  function make21708(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = r4[0];
            r5 = "done";
            r2 = r8 === r5;
            r1 = 100;
            r7 = r1;
            if (r2) { block = 81; continue; }
            r0 = 0;
            r6 = "downloading";
            r5 = 0;
            if (!(r8 === r6)) { block = 78; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r6 = r4[1];
            r6 = Reflect.apply(r10, r11, [r0, r6]);
            r5 = Reflect.apply(r8, r9, [r1, r6]);
          case 78:
            r7 = r5;
          case 81:
            r5 = r4[2];
            r3 = false;
            if (!(r5 === r3)) { block = 94; continue; }
            if (r2) { block = 106; continue; }
          case 94:
            r5 = r4[4];
            r5.value = r7;
            block = 151; continue;
          case 106:
            r5 = r4[4];
            r8 = env.p;
            r4 = r8[4];
            r6 = r4.withTiming;
            r4 = {duration: null};
            r2 = r8[8];
            r4.duration = r2;
            r2 = void 0;
            r4 = Reflect.apply(r6, r2, [r7, r4]);
            r5.value = r4;
          case 151:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F21709 · t7
  function make21709(env) {
    return H.capture(function t7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = env;
      r8 = arg1;
      r4 = r7[5];
      r3 = r7[2];
      r2 = false;
      if (!(r3 === r2)) {
        r3 = 0;
        if (r8) {
          r5 = r7[6];
          r3 = 0;
          if (!(r5)) {
            r3 = 1;
          }
        }
      } else {
        r5 = env.p;
        r6 = r5[4];
        r6 = r6.withSpring;
        r0 = 0;
        if (r8) {
          r7 = r7[6];
          r0 = 0;
          if (!(r7)) {
            r0 = 1;
          }
        }
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[10];
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        r5 = r5.SPRING;
        r5 = r5.control;
        r3 = Reflect.apply(r6, r2, [r0, r5]);
      }
      r4.value = r3;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21710 · t14
  function make21710(env) {
    return H.capture(function t14() {
      const value = env[7];
      return value(true);
    }, env);
  }

  // F21711 · t15
  function make21711(env) {
    return H.capture(function t15() {
      const value = env[7];
      return value(false);
    }, env);
  }

  // F31266 · UpdateActionButtonTsx1
  function make31266(env) {
    return H.capture(function UpdateActionButtonTsx1() {
      const value = {backgroundColor: null, transform: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const get_primary = value4.primary;
      const value5 = [];
      value5[0] = get_primary;
      const get_surface = value4.surface;
      value5[1] = get_surface;
      const get_successBannerBg = value4.successBannerBg;
      value5[2] = get_successBannerBg;
      const value6 = [0, 1, 2];
      const value7 = value2(get_value, value6, value5);
      value.backgroundColor = value7;
      const value8 = {scale: null};
      const value9 = env[3];
      const get_value2 = value9.value;
      const get_035 = 0.035;
      const value10 = get_035 * get_value2;
      const value11 = 1 - value10;
      value8.scale = value11;
      const value12 = [];
      value12[0] = value8;
      value.transform = value12;
      return value;
    }, env);
  }

  // F31267 · UpdateActionButtonTsx2
  function make31267(env) {
    return H.capture(function UpdateActionButtonTsx2() {
      const value = {width: null, opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [get_value, "%"]);
      value.width = value3;
      const value4 = env[1];
      const value5 = env[2];
      const get_value2 = value5.value;
      const value6 = env[3];
      const get_CLAMP = value6.CLAMP;
      const value7 = [0, 0.22, 0.22, 0];
      const value8 = [0.5, 1, 1.5, 2];
      const value9 = value4(get_value2, value8, value7, get_CLAMP);
      value.opacity = value9;
      return value;
    }, env);
  }

  // F31268 · UpdateActionButtonTsx3
  function make31268(env) {
    return H.capture(function UpdateActionButtonTsx3() {
      const value = {color: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const get_white = value4.white;
      const value5 = [];
      value5[0] = get_white;
      const get_text = value4.text;
      value5[1] = get_text;
      const get_successBannerText = value4.successBannerText;
      value5[2] = get_successBannerText;
      const value6 = [0, 1, 2];
      const value7 = value2(get_value, value6, value5);
      value.color = value7;
      return value;
    }, env);
  }

  // F31269 · UpdateActionButtonTsx4
  function make31269(env) {
    return H.capture(function UpdateActionButtonTsx4() {
      const value = {opacity: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const get_CLAMP = value4.CLAMP;
      const value5 = [1, 0];
      const value6 = [0, 0.65];
      const value7 = value2(get_value, value6, value5, get_CLAMP);
      value.opacity = value7;
      return value;
    }, env);
  }

  // F31270 · UpdateActionButtonTsx5
  function make31270(env) {
    return H.capture(function UpdateActionButtonTsx5() {
      const value = {opacity: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const get_CLAMP = value4.CLAMP;
      const value5 = [0, 1, 1, 0];
      const value6 = [0.5, 0.9, 1.35, 1.8];
      const value7 = value2(get_value, value6, value5, get_CLAMP);
      value.opacity = value7;
      return value;
    }, env);
  }

  // F31271 · UpdateActionButtonTsx6
  function make31271(env) {
    return H.capture(function UpdateActionButtonTsx6() {
      const value = {opacity: null};
      const value2 = env[0];
      const value3 = env[1];
      const get_value = value3.value;
      const value4 = env[2];
      const get_CLAMP = value4.CLAMP;
      const value5 = [0, 1];
      const value6 = [1.35, 1.9];
      const value7 = value2(get_value, value6, value5, get_CLAMP);
      value.opacity = value7;
      return value;
    }, env);
  }

  return make1188(void 0);
};
