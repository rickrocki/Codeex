// Metro 2824 · ModelSeat
module.exports = function(H) {
  // F2825
  function make2825(env) {
    return H.capture(function module2824(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make18436(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18435(scope);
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {modelSelect: null, modelLabel: null, modelEffort: null, chipMeasureFrame: null, chipMeasure: null};
      const value14 = {flexDirection: "row", alignItems: "center", gap: 4, height: 28, paddingLeft: 8, paddingRight: 2, borderRadius: 8, flexShrink: 1, minWidth: 0};
      value13.modelSelect = value14;
      const value15 = {fontSize: 13, fontWeight: "500", lineHeight: 20, flexShrink: 1, minWidth: 0};
      value13.modelLabel = value15;
      const value16 = {fontSize: 13, fontWeight: "500", lineHeight: 20, flexShrink: 0};
      value13.modelEffort = value16;
      const value17 = {position: "absolute", left: 0, top: 0, opacity: 0};
      value13.chipMeasureFrame = value17;
      const value18 = {alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 4, paddingLeft: 8, paddingRight: 2};
      value13.chipMeasure = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value19;
      return void 0;
    }, env);
  }

  // F18435 · ModelSeat
  function make18435(env) {
    return H.capture(function ModelSeat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r19 = H.scope(null);
            r4 = arg1;
            r23 = r5[0];
            r22 = r5[1];
            r6 = r22[6];
            r2 = void 0;
            r6 = Reflect.apply(r23, r2, [r6]);
            r6 = r6.c;
            r0 = 42;
            r6 = Reflect.apply(r6, r2, [r0]);
            r17 = r4.label;
            r20 = r4.badge;
            r15 = r4.badgeTone;
            r13 = r4.effortLabel;
            r18 = r4.effortColor;
            r10 = r4.open;
            r8 = r4.onOpen;
            r11 = r4.onChipWidth;
            r19[0] = r11;
            r9 = r4.windowWidth;
            r4 = r22[7];
            r4 = Reflect.apply(r23, r2, [r4]);
            r4 = r4.useT;
            r16 = Reflect.apply(r4, r2, []);
            r4 = r22[8];
            r4 = Reflect.apply(r23, r2, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r2, []);
            r14 = r4.colors;
            r4 = r22[9];
            r4 = Reflect.apply(r23, r2, [r4]);
            r4 = r4.useWindowSize;
            r4 = Reflect.apply(r4, r2, []);
            r7 = r4.width;
            r4 = null;
            if (!(r9 == r4)) { block = 175; continue; }
            r9 = r7;
          case 175:
            r7 = r6[0];
            if (!(r7 === r9)) { block = 189; continue; }
            r12 = r6[1];
            block = 245; continue;
          case 189:
            r7 = r22[10];
            r7 = Reflect.apply(r23, r2, [r7]);
            r21 = r7.modelChipMaxWidth;
            r7 = r22[10];
            r7 = Reflect.apply(r23, r2, [r7]);
            r7 = r7.composerCardWidth;
            r7 = Reflect.apply(r7, r2, [r9]);
            r7 = Reflect.apply(r21, r2, [r7]);
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r7;
            r12 = r7;
          case 245:
            r7 = r6[2];
            if (!(r7 === r17)) { block = 267; continue; }
            r7 = r6[3];
            if (!(r7 === r16)) { block = 267; continue; }
            r9 = r6[4];
            block = 307; continue;
          case 267:
            r7 = r17;
            if (!(r7 == r4)) { block = 283; continue; }
            r21 = "chat.composer.modelDefault";
            r7 = Reflect.apply(r16, r2, [r21]);
          case 283:
            r0 = 2;
            r6[r0] = r17;
            r0 = 3;
            r6[r0] = r16;
            r0 = 4;
            r6[r0] = r7;
            r9 = r7;
          case 307:
            r7 = r6[5];
            if (!(r7 === r9)) { block = 321; continue; }
            r21 = r6[6];
            block = 413; continue;
          case 321:
            r16 = r6[7];
            r7 = globalThis;
            r24 = H.globalValue("Symbol");
            r17 = r24.for;
            r7 = "react.memo_cache_sentinel";
            r7 = Reflect.apply(r17, r24, [r7]);
            if (r16 === r7) { block = 357; continue; }
            r17 = r6[7];
            block = 381; continue;
          case 357:
            r7 = new RegExp(" ", "gu");
            r0 = 7;
            r6[r0] = r7;
            r17 = r7;
          case 381:
            r16 = r9.replace;
            r7 = " ";
            r7 = Reflect.apply(r16, r9, [r17, r7]);
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r7;
            r21 = r7;
          case 413:
            r7 = r22[11];
            r7 = Reflect.apply(r23, r2, [r7]);
            r9 = r7.useComposerMenuAnchor;
            r7 = r8;
            if (!(r7 == r4)) { block = 439; continue; }
            r7 = r5[7];
          case 439:
            r7 = Reflect.apply(r9, r2, [r7]);
            r16 = r6[8];
            r9 = r14.textSecondary;
            if (!(r16 === r9)) { block = 463; continue; }
            r16 = r6[9];
            block = 522; continue;
          case 463:
            r9 = r5[8];
            r17 = r9.modelLabel;
            r9 = [];
            r9[0] = r17;
            r17 = {color: null};
            r24 = r14.textSecondary;
            r17.color = r24;
            r9[1] = r17;
            r17 = r14.textSecondary;
            r0 = 8;
            r6[r0] = r17;
            r0 = 9;
            r6[r0] = r9;
            r16 = r9;
          case 522:
            r9 = r6[10];
            if (!(r9 === r21)) { block = 544; continue; }
            r9 = r6[11];
            if (!(r9 === r16)) { block = 544; continue; }
            r17 = r6[12];
            block = 610; continue;
          case 544:
            r9 = r5[6];
            r25 = r9.jsx;
            r9 = r5[4];
            r24 = r9.default;
            r9 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r9.style = r16;
            r9.children = r21;
            r9 = Reflect.apply(r25, r2, [r24, r9]);
            r0 = 10;
            r6[r0] = r21;
            r0 = 11;
            r6[r0] = r16;
            r0 = 12;
            r6[r0] = r9;
            r17 = r9;
          case 610:
            r9 = r6[13];
            if (!(r9 === r20)) { block = 632; continue; }
            r9 = r6[14];
            if (!(r9 === r15)) { block = 632; continue; }
            r16 = r6[15];
            block = 699; continue;
          case 632:
            r9 = null;
            if (!r20) { block = 675; continue; }
            r21 = r5[6];
            r25 = r21.jsx;
            r21 = r5[5];
            r24 = r21.default;
            r21 = {label: null, tone: null};
            r21.label = r20;
            r21.tone = r15;
            r9 = Reflect.apply(r25, r2, [r24, r21]);
          case 675:
            r0 = 13;
            r6[r0] = r20;
            r0 = 14;
            r6[r0] = r15;
            r0 = 15;
            r6[r0] = r9;
            r16 = r9;
          case 699:
            r9 = r6[16];
            if (!(r9 === r18)) { block = 737; continue; }
            r9 = r6[17];
            if (!(r9 === r13)) { block = 737; continue; }
            r15 = r6[18];
            r9 = r14.textSecondary;
            if (!(r15 === r9)) { block = 737; continue; }
            r15 = r6[19];
            block = 884; continue;
          case 737:
            r9 = null;
            if (!r13) { block = 848; continue; }
            r20 = r5[6];
            r24 = r20.jsx;
            r20 = r5[4];
            r21 = r20.default;
            r20 = r5[8];
            r20 = r20.modelEffort;
            r25 = [];
            r25[0] = r20;
            r27 = r18;
            if (!(r27 == r4)) { block = 790; continue; }
            r27 = r14.textSecondary;
          case 790:
            r20 = {style: null, numberOfLines: 1, children: null};
            r26 = {color: null};
            r26.color = r27;
            r25[1] = r26;
            r20.style = r25;
            r25 = r22[12];
            r25 = Reflect.apply(r23, r2, [r25]);
            r25 = r25.reasoningEffortLabel;
            r25 = Reflect.apply(r25, r2, [r13]);
            r20.children = r25;
            r9 = Reflect.apply(r24, r2, [r21, r20]);
          case 848:
            r0 = 16;
            r6[r0] = r18;
            r0 = 17;
            r6[r0] = r13;
            r13 = r14.textSecondary;
            r0 = 18;
            r6[r0] = r13;
            r0 = 19;
            r6[r0] = r9;
            r15 = r9;
          case 884:
            r9 = r6[20];
            if (!(r9 === r8)) { block = 922; continue; }
            r9 = r6[21];
            if (!(r9 === r10)) { block = 922; continue; }
            r13 = r6[22];
            r9 = r14.textMuted;
            if (!(r13 === r9)) { block = 922; continue; }
            r13 = r6[23];
            block = 1060; continue;
          case 922:
            r9 = null;
            if (!r8) { block = 1024; continue; }
            r24 = r5[6];
            r21 = r24.jsx;
            r18 = r22[13];
            r18 = Reflect.apply(r23, r2, [r18]);
            r20 = r18.SpringRotate;
            r0 = 0;
            if (!r10) { block = 959; continue; }
            r0 = 180;
          case 959:
            r18 = {degrees: null, children: null};
            r18.degrees = r0;
            r24 = r24.jsx;
            r22 = r22[14];
            r22 = Reflect.apply(r23, r2, [r22]);
            r23 = r22.IconChevronDownOutline14;
            r22 = {size: 14, color: null};
            r25 = r14.textMuted;
            r22.color = r25;
            r22 = Reflect.apply(r24, r2, [r23, r22]);
            r18.children = r22;
            r9 = Reflect.apply(r21, r2, [r20, r18]);
          case 1024:
            r0 = 20;
            r6[r0] = r8;
            r0 = 21;
            r6[r0] = r10;
            r10 = r14.textMuted;
            r0 = 22;
            r6[r0] = r10;
            r0 = 23;
            r6[r0] = r9;
            r13 = r9;
          case 1060:
            r9 = r6[24];
            if (!(r9 === r17)) { block = 1098; continue; }
            r9 = r6[25];
            if (!(r9 === r16)) { block = 1098; continue; }
            r9 = r6[26];
            if (!(r9 === r15)) { block = 1098; continue; }
            r9 = r6[27];
            if (!(r9 === r13)) { block = 1098; continue; }
            r10 = r6[28];
            block = 1186; continue;
          case 1098:
            r9 = r5[6];
            r20 = r9.jsxs;
            r18 = r9.Fragment;
            r9 = {children: null};
            r21 = [];
            r21[0] = r17;
            r21[1] = r16;
            r21[2] = r15;
            r21[3] = r13;
            r9.children = r21;
            r9 = Reflect.apply(r20, r2, [r18, r9]);
            r0 = 24;
            r6[r0] = r17;
            r0 = 25;
            r6[r0] = r16;
            r0 = 26;
            r6[r0] = r15;
            r0 = 27;
            r6[r0] = r13;
            r0 = 28;
            r6[r0] = r9;
            r10 = r9;
          case 1186:
            r9 = r6[29];
            if (!(r9 === r12)) { block = 1214; continue; }
            r13 = r6[30];
            r9 = r14.inputBg;
            if (!(r13 === r9)) { block = 1214; continue; }
            r9 = r6[31];
            block = 1286; continue;
          case 1214:
            r13 = r5[8];
            r15 = r13.modelSelect;
            r13 = [];
            r13[0] = r15;
            r15 = {backgroundColor: null, maxWidth: null};
            r16 = r14.inputBg;
            r15.backgroundColor = r16;
            r15.maxWidth = r12;
            r13[1] = r15;
            r0 = 29;
            r6[r0] = r12;
            r14 = r14.inputBg;
            r0 = 30;
            r6[r0] = r14;
            r0 = 31;
            r6[r0] = r13;
            r9 = r13;
          case 1286:
            r3 = !r8;
            r8 = r6[32];
            if (!(r8 === r10)) { block = 1322; continue; }
            r8 = r6[33];
            if (!(r8 === r12)) { block = 1322; continue; }
            r8 = r6[34];
            if (!(r8 === r11)) { block = 1322; continue; }
            r8 = r6[35];
            block = 1484; continue;
          case 1322:
            r4 = null;
            if (!r11) { block = 1453; continue; }
            r17 = r5[6];
            r15 = r17.jsx;
            r16 = r5[3];
            r14 = r16.View;
            r13 = {pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", style: null, children: null};
            r20 = r5[8];
            r21 = r20.chipMeasureFrame;
            r18 = [];
            r18[0] = r21;
            r21 = {width: null};
            r21.width = r12;
            r18[1] = r21;
            r13.style = r18;
            r18 = r17.jsx;
            r17 = r16.View;
            r16 = {style: null, onLayout: null, children: null};
            r20 = r20.chipMeasure;
            r16.style = r20;
            r19 = make29227(r19);
            r16.onLayout = r19;
            r16.children = r10;
            r16 = Reflect.apply(r18, r2, [r17, r16]);
            r13.children = r16;
            r4 = Reflect.apply(r15, r2, [r14, r13]);
          case 1453:
            r0 = 32;
            r6[r0] = r10;
            r0 = 33;
            r6[r0] = r12;
            r0 = 34;
            r6[r0] = r11;
            r0 = 35;
            r6[r0] = r4;
            r8 = r4;
          case 1484:
            r4 = r6[36];
            if (!(r4 === r10)) { block = 1533; continue; }
            r4 = r6[37];
            if (!(r4 === r9)) { block = 1533; continue; }
            r4 = r6[38];
            if (!(r4 === r3)) { block = 1533; continue; }
            r4 = r6[39];
            if (!(r4 === r8)) { block = 1533; continue; }
            r4 = r6[40];
            if (!(r4 === r7)) { block = 1533; continue; }
            r4 = r6[41];
            block = 1660; continue;
          case 1533:
            r11 = r5[6];
            r12 = r11.jsxs;
            r5 = r5[2];
            r11 = r5.default;
            r5 = {};
            r29 = r5;
            r28 = r7;
            r13 = H.spread(r29, r28);
            H.own(r5, "style", r9);
            r0 = 0.7;
            H.own(r5, "activeOpacity", r0);
            H.own(r5, "disabled", r3);
            r13 = [];
            r13[0] = r10;
            r13[1] = r8;
            H.own(r5, "children", r13);
            r5 = Reflect.apply(r12, r2, [r11, r5]);
            r0 = 36;
            r6[r0] = r10;
            r0 = 37;
            r6[r0] = r9;
            r0 = 38;
            r6[r0] = r3;
            r0 = 39;
            r6[r0] = r8;
            r0 = 40;
            r6[r0] = r7;
            r0 = 41;
            r6[r0] = r5;
            r4 = r5;
          case 1660:
            return r4;
        }
      }
    }, env);
  }

  // F18436 · _temp
  function make18436(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F29227 · onLayout
  function make29227(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[0];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return value(get_width);
    }, env);
  }

  return make2825(void 0);
};
