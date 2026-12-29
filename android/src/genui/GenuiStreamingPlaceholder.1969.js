// Metro 1969 · GenuiStreamingPlaceholder
module.exports = function(H) {
  // F1970
  function make1970(env) {
    return H.capture(function module1969(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make13793(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiStreamingPlaceholder = make13794(scope);
      exports.PlainCodeBlock = make13795(scope);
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
      const value10 = dependencies[6];
      const imported7 = metroRequire(value10);
      const get_codeFontFamily = imported7.codeFontFamily;
      const value11 = get_codeFontFamily("android");
      scope[7] = 200000;
      scope[8] = 2000;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {codeBlock: null, codeBanner: null, codeLang: null, codeBannerLabel: null, codeNote: null, codeBannerActions: null, codeText: null};
      const value13 = {borderRadius: 12, borderCurve: "continuous", overflow: "hidden"};
      value12.codeBlock = value13;
      const value14 = {paddingVertical: 9, paddingHorizontal: 14, flexDirection: "row", justifyContent: "space-between", alignItems: "center"};
      value12.codeBanner = value14;
      const value15 = {fontFamily: null, fontSize: 13, lineHeight: 20};
      value15.fontFamily = value11;
      value12.codeLang = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 1};
      value12.codeBannerLabel = value16;
      const value17 = {fontFamily: null, fontSize: 12, lineHeight: 20, flexShrink: 1};
      value17.fontFamily = value11;
      value12.codeNote = value17;
      const value18 = {flexDirection: "row", alignItems: "center", gap: 10};
      value12.codeBannerActions = value18;
      const value19 = {fontFamily: null, fontSize: 15, lineHeight: 22, padding: 16};
      value19.fontFamily = value11;
      value12.codeText = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[9] = value20;
      return void 0;
    }, env);
  }

  // F13793 · CopyButton
  function make13793(env) {
    return H.capture(function CopyButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = H.scope(env);
            r13 = r5[0];
            r4 = r5[1];
            r6 = r4[7];
            r1 = void 0;
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.c;
            r0 = 16;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = arg1;
            r12 = r7.text;
            r8[0] = r12;
            r7 = r4[8];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r10 = r7.colors;
            r7 = r4[9];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.useT;
            r14 = Reflect.apply(r7, r1, []);
            r8[1] = r14;
            r9 = r5[2];
            r7 = r9.useState;
            r2 = false;
            r11 = Reflect.apply(r7, r1, [r2]);
            r16 = r11;
            r7 = H.begin(r16);
            r11 = r16;
            step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
            r11 = r7;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 139; continue; }
            r11 = r15;
          case 139:
            r15 = void 0;
            if (r2) { block = 169; continue; }
            step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
            r17 = r7;
            r3 = r17 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 169; continue; }
            r15 = r16;
            r2 = r3;
          case 169:
            r8[2] = r15;
            if (r2) { block = 179; continue; }
            H.close(r7, false);
          case 179:
            r7 = r9.useRef;
            r2 = null;
            r7 = Reflect.apply(r7, r1, [r2]);
            r8[3] = r7;
            r17 = r6[0];
            r7 = globalThis;
            r18 = H.globalValue("Symbol");
            r16 = r18.for;
            r15 = "react.memo_cache_sentinel";
            r16 = Reflect.apply(r16, r18, [r15]);
            if (r17 === r16) { block = 235; continue; }
            r17 = r6[0];
            r16 = r6[1];
            block = 263; continue;
          case 235:
            r18 = make24619(r8);
            r19 = [];
            r0 = 0;
            r6[r0] = r18;
            r0 = 1;
            r6[r0] = r19;
            r16 = r19;
            r17 = r18;
          case 263:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r1, [r17, r16]);
            r9 = r6[2];
            if (!(r9 === r14)) { block = 296; continue; }
            r9 = r6[3];
            if (!(r9 === r12)) { block = 296; continue; }
            r9 = r6[4];
            block = 325; continue;
          case 296:
            r8 = make24620(r8);
            r0 = 2;
            r6[r0] = r14;
            r0 = 3;
            r6[r0] = r12;
            r0 = 4;
            r6[r0] = r8;
            r9 = r8;
          case 325:
            r8 = r6[5];
            r12 = H.globalValue("Symbol");
            r7 = r12.for;
            r7 = Reflect.apply(r7, r12, [r15]);
            if (r8 === r7) { block = 355; continue; }
            r12 = r6[5];
            block = 375; continue;
          case 355:
            r7 = {top: 6, bottom: 6, left: 8, right: 8};
            r0 = 5;
            r6[r0] = r7;
            r12 = r7;
          case 375:
            r7 = r6[6];
            if (!(r7 === r14)) { block = 389; continue; }
            r8 = r6[7];
            block = 415; continue;
          case 389:
            r7 = "common.copy";
            r7 = Reflect.apply(r14, r1, [r7]);
            r0 = 6;
            r6[r0] = r14;
            r0 = 7;
            r6[r0] = r7;
            r8 = r7;
          case 415:
            r7 = r6[8];
            if (!(r7 === r11)) { block = 459; continue; }
            r14 = r6[9];
            r7 = r10.success;
            if (!(r14 === r7)) { block = 459; continue; }
            r14 = r6[10];
            r7 = r10.textSecondary;
            if (!(r14 === r7)) { block = 459; continue; }
            r7 = r6[11];
            block = 587; continue;
          case 459:
            r14 = r5[5];
            r15 = r14.jsx;
            r4 = r4[12];
            r13 = Reflect.apply(r13, r1, [r4]);
            if (r11) { block = 513; continue; }
            r14 = r13.IconCopyOutline16;
            r4 = {size: 14, color: null};
            r16 = r10.textSecondary;
            r4.color = r16;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            block = 545; continue;
          case 513:
            r14 = r13.IconCheckOutline16;
            r13 = {size: 14, color: null};
            r16 = r10.success;
            r13.color = r16;
            r4 = Reflect.apply(r15, r1, [r14, r13]);
          case 545:
            r0 = 8;
            r6[r0] = r11;
            r11 = r10.success;
            r0 = 9;
            r6[r0] = r11;
            r10 = r10.textSecondary;
            r0 = 10;
            r6[r0] = r10;
            r0 = 11;
            r6[r0] = r4;
            r7 = r4;
          case 587:
            r4 = r6[12];
            if (!(r4 === r9)) { block = 617; continue; }
            r4 = r6[13];
            if (!(r4 === r8)) { block = 617; continue; }
            r4 = r6[14];
            if (!(r4 === r7)) { block = 617; continue; }
            r4 = r6[15];
            block = 699; continue;
          case 617:
            r10 = r5[5];
            r11 = r10.jsx;
            r5 = r5[3];
            r10 = r5.TouchableOpacity;
            r5 = {onPress: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r5.onPress = r9;
            r5.hitSlop = r12;
            r5.accessibilityLabel = r8;
            r5.children = r7;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 12;
            r6[r0] = r9;
            r0 = 13;
            r6[r0] = r8;
            r0 = 14;
            r6[r0] = r7;
            r0 = 15;
            r6[r0] = r5;
            r4 = r5;
          case 699:
            return r4;
        }
      }
    }, env);
  }

  // F13794 · GenuiStreamingPlaceholder
  function make13794(env) {
    return H.capture(function GenuiStreamingPlaceholder() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = r3[0];
            r2 = r3[1];
            r4 = r2[7];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 12;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useT;
            r5 = Reflect.apply(r5, r1, []);
            r2 = r2[8];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r7 = r2.colors;
            r6 = r4[0];
            r2 = r7.sunkenBg;
            if (!(r6 === r2)) { block = 96; continue; }
            r6 = r4[1];
            block = 156; continue;
          case 96:
            r2 = r3[9];
            r8 = r2.codeBlock;
            r2 = [];
            r2[0] = r8;
            r8 = {backgroundColor: null};
            r9 = r7.sunkenBg;
            r8.backgroundColor = r9;
            r2[1] = r8;
            r8 = r7.sunkenBg;
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 156:
            r8 = r4[2];
            r2 = r7.textMuted;
            if (!(r8 === r2)) { block = 175; continue; }
            r8 = r4[3];
            block = 234; continue;
          case 175:
            r2 = r3[9];
            r9 = r2.codeText;
            r2 = [];
            r2[0] = r9;
            r9 = {color: null};
            r10 = r7.textMuted;
            r9.color = r10;
            r2[1] = r9;
            r7 = r7.textMuted;
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r2;
            r8 = r2;
          case 234:
            r2 = r4[4];
            if (!(r2 === r5)) { block = 248; continue; }
            r7 = r4[5];
            block = 274; continue;
          case 248:
            r2 = "genui.streamingPlaceholder";
            r2 = Reflect.apply(r5, r1, [r2]);
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r2;
            r7 = r2;
          case 274:
            r2 = r4[6];
            if (!(r2 === r8)) { block = 296; continue; }
            r2 = r4[7];
            if (!(r2 === r7)) { block = 296; continue; }
            r5 = r4[8];
            block = 358; continue;
          case 296:
            r2 = r3[5];
            r10 = r2.jsx;
            r2 = r3[4];
            r9 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r8;
            r2.children = r7;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            r0 = 6;
            r4[r0] = r8;
            r0 = 7;
            r4[r0] = r7;
            r0 = 8;
            r4[r0] = r2;
            r5 = r2;
          case 358:
            r2 = r4[9];
            if (!(r2 === r6)) { block = 380; continue; }
            r2 = r4[10];
            if (!(r2 === r5)) { block = 380; continue; }
            r2 = r4[11];
            block = 442; continue;
          case 380:
            r7 = r3[5];
            r8 = r7.jsx;
            r3 = r3[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 9;
            r4[r0] = r6;
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r3;
            r2 = r3;
          case 442:
            return r2;
        }
      }
    }, env);
  }

  // F13795 · PlainCodeBlock
  function make13795(env) {
    return H.capture(function PlainCodeBlock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r17 = r5[0];
            r15 = r5[1];
            r6 = r15[7];
            r1 = void 0;
            r6 = Reflect.apply(r17, r1, [r6]);
            r6 = r6.c;
            r0 = 42;
            r6 = Reflect.apply(r6, r1, [r0]);
            r8 = r4.text;
            r12 = r4.lang;
            r11 = r4.theme;
            r9 = r4.streaming;
            r10 = r4.isLast;
            r4 = r15[9];
            r4 = Reflect.apply(r17, r1, [r4]);
            r4 = r4.useT;
            r13 = Reflect.apply(r4, r1, []);
            r4 = r8.length;
            r2 = r5[7];
            r3 = r4 > r2;
            r2 = true;
            if (r3) { block = 160; continue; }
            r4 = r6[0];
            if (!(r4 === r8)) { block = 117; continue; }
            r4 = r6[1];
            block = 147; continue;
          case 117:
            r14 = r8.split;
            r7 = "\n";
            r7 = Reflect.apply(r14, r8, [r7]);
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r7;
            r4 = r7;
          case 147:
            r4 = r4.length;
            r3 = r5[8];
            r2 = r4 > r3;
          case 160:
            r4 = r8;
            if (!r2) { block = 241; continue; }
            r7 = r6[2];
            if (!(r7 === r8)) { block = 180; continue; }
            r7 = r6[3];
            block = 238; continue;
          case 180:
            r14 = r8.split;
            r18 = "\n";
            r16 = Reflect.apply(r14, r8, [r18]);
            r14 = r16.slice;
            r3 = r5[8];
            r0 = 0;
            r16 = Reflect.apply(r14, r16, [r0, r3]);
            r14 = r16.join;
            r14 = Reflect.apply(r14, r16, [r18]);
            r0 = 2;
            r6[r0] = r8;
            r0 = 3;
            r6[r0] = r14;
            r7 = r14;
          case 238:
            r4 = r7;
          case 241:
            r7 = globalThis;
            r7 = H.globalValue("Boolean");
            if (!r9) { block = 255; continue; }
            r9 = r10;
          case 255:
            r9 = Reflect.apply(r7, r1, [r9]);
            r7 = r6[4];
            if (!(r7 === r12)) { block = 315; continue; }
            r7 = r6[5];
            if (!(r7 === r2)) { block = 315; continue; }
            r7 = r6[6];
            if (!(r7 === r9)) { block = 315; continue; }
            r7 = r6[7];
            if (!(r7 === r8)) { block = 315; continue; }
            r10 = r6[8];
            r7 = r11.codeLight;
            if (!(r10 === r7)) { block = 315; continue; }
            r7 = r6[9];
            block = 526; continue;
          case 315:
            r3 = null;
            r10 = null;
            if (r9) { block = 475; continue; }
            r10 = null;
            if (r2) { block = 475; continue; }
            r16 = r12;
            if (!(r12 == r3)) { block = 344; continue; }
            r16 = "";
          case 344:
            r18 = r11.codeLight;
            if (!(r18 === r1)) { block = 356; continue; }
            r18 = false;
          case 356:
            r14 = H.scope(env);
            r14[0] = r1;
            r19 = r15[13];
            r19 = Reflect.apply(r17, r1, [r19]);
            if (r18) { block = 383; continue; }
            r18 = r19.tokStyle;
            block = 389; continue;
          case 383:
            r18 = r19.lightTokStyle;
          case 389:
            r14[0] = r18;
            r15 = r15[14];
            r15 = Reflect.apply(r17, r1, [r15]);
            r15 = r15.highlightCode;
            r16 = Reflect.apply(r15, r1, [r8, r16]);
            r15 = r16.length;
            r0 = 0;
            if (r15 === r0) { block = 461; continue; }
            r17 = r16.every;
            r15 = make24621(r1);
            r15 = Reflect.apply(r17, r16, [r15]);
            if (r15) { block = 461; continue; }
            r15 = r16.map;
            r14 = make24622(r14);
            r14 = Reflect.apply(r15, r16, [r14]);
            block = 472; continue;
          case 461:
            r15 = [];
            r15[0] = r8;
            r14 = r15;
          case 472:
            r10 = r14;
          case 475:
            r0 = 4;
            r6[r0] = r12;
            r0 = 5;
            r6[r0] = r2;
            r0 = 6;
            r6[r0] = r9;
            r0 = 7;
            r6[r0] = r8;
            r14 = r11.codeLight;
            r0 = 8;
            r6[r0] = r14;
            r0 = 9;
            r6[r0] = r10;
            r7 = r10;
          case 526:
            r14 = r6[10];
            r10 = r11.codeText;
            if (!(r14 === r10)) { block = 546; continue; }
            r10 = r6[11];
            block = 607; continue;
          case 546:
            r14 = r5[9];
            r15 = r14.codeText;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r16 = r11.codeText;
            r15.color = r16;
            r14[1] = r15;
            r15 = r11.codeText;
            r0 = 10;
            r6[r0] = r15;
            r0 = 11;
            r6[r0] = r14;
            r10 = r14;
          case 607:
            if (r9) { block = 613; continue; }
            if (!r2) { block = 616; continue; }
          case 613:
            r7 = r4;
          case 616:
            r4 = r6[12];
            if (!(r4 === r10)) { block = 652; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 652; continue; }
            r9 = r6[14];
            r4 = r11.selectionColor;
            if (!(r9 === r4)) { block = 652; continue; }
            r9 = r6[15];
            block = 741; continue;
          case 652:
            r4 = r5[5];
            r15 = r4.jsx;
            r4 = r5[4];
            r14 = r4.default;
            r4 = {selectable: true, selectionColor: null, style: null, children: null};
            r16 = r11.selectionColor;
            r4.selectionColor = r16;
            r4.style = r10;
            r4.children = r7;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r7;
            r7 = r11.selectionColor;
            r0 = 14;
            r6[r0] = r7;
            r0 = 15;
            r6[r0] = r4;
            r9 = r4;
          case 741:
            r7 = r6[16];
            r4 = r11.codeBg;
            if (!(r7 === r4)) { block = 761; continue; }
            r7 = r6[17];
            block = 822; continue;
          case 761:
            r4 = r5[9];
            r10 = r4.codeBlock;
            r4 = [];
            r4[0] = r10;
            r10 = {backgroundColor: null};
            r14 = r11.codeBg;
            r10.backgroundColor = r14;
            r4[1] = r10;
            r10 = r11.codeBg;
            r0 = 16;
            r6[r0] = r10;
            r0 = 17;
            r6[r0] = r4;
            r7 = r4;
          case 822:
            r10 = r6[18];
            r4 = r11.listBullet;
            if (!(r10 === r4)) { block = 842; continue; }
            r14 = r6[19];
            block = 903; continue;
          case 842:
            r4 = r5[9];
            r10 = r4.codeLang;
            r4 = [];
            r4[0] = r10;
            r10 = {color: null};
            r15 = r11.listBullet;
            r10.color = r15;
            r4[1] = r10;
            r10 = r11.listBullet;
            r0 = 18;
            r6[r0] = r10;
            r0 = 19;
            r6[r0] = r4;
            r14 = r4;
          case 903:
            r4 = r6[20];
            if (!(r4 === r12)) { block = 925; continue; }
            r4 = r6[21];
            if (!(r4 === r13)) { block = 925; continue; }
            r10 = r6[22];
            block = 964; continue;
          case 925:
            r4 = r12;
            if (r4) { block = 940; continue; }
            r15 = "chat.markdown.codeBlock";
            r4 = Reflect.apply(r13, r1, [r15]);
          case 940:
            r0 = 20;
            r6[r0] = r12;
            r0 = 21;
            r6[r0] = r13;
            r0 = 22;
            r6[r0] = r4;
            r10 = r4;
          case 964:
            r4 = r6[23];
            if (!(r4 === r14)) { block = 986; continue; }
            r4 = r6[24];
            if (!(r4 === r10)) { block = 986; continue; }
            r12 = r6[25];
            block = 1048; continue;
          case 986:
            r4 = r5[5];
            r16 = r4.jsx;
            r4 = r5[4];
            r15 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r14;
            r4.children = r10;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            r0 = 23;
            r6[r0] = r14;
            r0 = 24;
            r6[r0] = r10;
            r0 = 25;
            r6[r0] = r4;
            r12 = r4;
          case 1048:
            r4 = r6[26];
            if (!(r4 === r2)) { block = 1087; continue; }
            r4 = r6[27];
            if (!(r4 === r13)) { block = 1087; continue; }
            r10 = r6[28];
            r4 = r11.listBullet;
            if (!(r10 === r4)) { block = 1087; continue; }
            r10 = r6[29];
            block = 1229; continue;
          case 1087:
            r4 = null;
            if (!r2) { block = 1192; continue; }
            r14 = r5[5];
            r16 = r14.jsx;
            r14 = r5[4];
            r15 = r14.default;
            r14 = {style: null, children: null};
            r17 = r5[9];
            r18 = r17.codeNote;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r11.listBullet;
            r18.color = r19;
            r17[1] = r18;
            r14.style = r17;
            r18 = {count: null};
            r3 = r5[8];
            r18.count = r3;
            r17 = "chat.markdown.codeTooLong";
            r17 = Reflect.apply(r13, r1, [r17, r18]);
            r14.children = r17;
            r4 = Reflect.apply(r16, r1, [r15, r14]);
          case 1192:
            r0 = 26;
            r6[r0] = r2;
            r0 = 27;
            r6[r0] = r13;
            r11 = r11.listBullet;
            r0 = 28;
            r6[r0] = r11;
            r0 = 29;
            r6[r0] = r4;
            r10 = r4;
          case 1229:
            r4 = r6[30];
            if (!(r4 === r12)) { block = 1251; continue; }
            r4 = r6[31];
            if (!(r4 === r10)) { block = 1251; continue; }
            r11 = r6[32];
            block = 1335; continue;
          case 1251:
            r4 = r5[5];
            r14 = r4.jsxs;
            r4 = r5[3];
            r13 = r4.View;
            r4 = {style: null, children: null};
            r15 = r5[9];
            r15 = r15.codeBannerLabel;
            r4.style = r15;
            r15 = [];
            r15[0] = r12;
            r15[1] = r10;
            r4.children = r15;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            r0 = 30;
            r6[r0] = r12;
            r0 = 31;
            r6[r0] = r10;
            r0 = 32;
            r6[r0] = r4;
            r11 = r4;
          case 1335:
            r4 = r6[33];
            if (!(r4 === r8)) { block = 1349; continue; }
            r10 = r6[34];
            block = 1439; continue;
          case 1349:
            r14 = r5[5];
            r13 = r14.jsx;
            r4 = r5[3];
            r12 = r4.View;
            r4 = {style: null, children: null};
            r15 = r5[9];
            r15 = r15.codeBannerActions;
            r4.style = r15;
            r16 = r14.jsx;
            r15 = r5[6];
            r14 = {text: null};
            r14.text = r8;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            r4.children = r14;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 33;
            r6[r0] = r8;
            r0 = 34;
            r6[r0] = r4;
            r10 = r4;
          case 1439:
            r4 = r6[35];
            if (!(r4 === r11)) { block = 1461; continue; }
            r4 = r6[36];
            if (!(r4 === r10)) { block = 1461; continue; }
            r8 = r6[37];
            block = 1545; continue;
          case 1461:
            r4 = r5[5];
            r13 = r4.jsxs;
            r4 = r5[3];
            r12 = r4.View;
            r4 = {style: null, children: null};
            r14 = r5[9];
            r14 = r14.codeBanner;
            r4.style = r14;
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r4.children = r14;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 35;
            r6[r0] = r11;
            r0 = 36;
            r6[r0] = r10;
            r0 = 37;
            r6[r0] = r4;
            r8 = r4;
          case 1545:
            r4 = r6[38];
            if (!(r4 === r9)) { block = 1575; continue; }
            r4 = r6[39];
            if (!(r4 === r8)) { block = 1575; continue; }
            r4 = r6[40];
            if (!(r4 === r7)) { block = 1575; continue; }
            r4 = r6[41];
            block = 1656; continue;
          case 1575:
            r10 = r5[5];
            r11 = r10.jsxs;
            r5 = r5[3];
            r10 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r7;
            r12 = [];
            r12[0] = r8;
            r12[1] = r9;
            r5.children = r12;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 38;
            r6[r0] = r9;
            r0 = 39;
            r6[r0] = r8;
            r0 = 40;
            r6[r0] = r7;
            r0 = 41;
            r6[r0] = r5;
            r4 = r5;
          case 1656:
            return r4;
        }
      }
    }, env);
  }

  // F24619 · t1
  function make24619(env) {
    return H.capture(function t1() {
      return make32836(env);
    }, env);
  }

  // F24620 · t3
  function make24620(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              handler = 33;
              r0 = env.p;
              r0 = r0[3];
              r3 = r0.Clipboard;
              r2 = r3.setString;
              r0 = r1[0];
              r0 = Reflect.apply(r2, r3, [r0]);
              block = 35; continue;
            case 33:
              handler = -1;
              r0 = caught;
            case 35:
              handler = -1;
              r0 = env.p;
              r5 = r0[0];
              r3 = r0[1];
              r2 = r3[10];
              r0 = void 0;
              r2 = Reflect.apply(r5, r0, [r2]);
              r4 = r2.showToast;
              r2 = {text: null};
              r7 = r1[1];
              r6 = "common.copied";
              r6 = Reflect.apply(r7, r0, [r6]);
              r2.text = r6;
              r2 = Reflect.apply(r4, r0, [r2]);
              r4 = r1[2];
              r2 = true;
              r2 = Reflect.apply(r4, r0, [r2]);
              r2 = r1[3];
              r4 = r2.current;
              if (!r4) { block = 131; continue; }
              r4 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r4 = r2.current;
              r4 = Reflect.apply(r6, r0, [r4]);
            case 131:
              handler = -1;
              r4 = globalThis;
              r4 = H.globalValue("setTimeout");
              r3 = r3[11];
              r3 = Reflect.apply(r5, r0, [r3]);
              r3 = r3.COPY_FEEDBACK_MS;
              r1 = make32837(r1);
              r1 = Reflect.apply(r4, r0, [r1, r3]);
              r2.current = r1;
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

  // F24621
  function make24621(env) {
    return H.capture(function fn24621(arg1) {
      const get_type = arg1.type;
      return get_type === "plain";
    }, env);
  }

  // F24622
  function make24622(env) {
    return H.capture(function fn24622(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r3 = r2.type;
      r1 = "plain";
      if (!(r3 === r1)) {
        r1 = env;
        r7 = arg2;
        r3 = env.p;
        r4 = r3[5];
        r5 = r4.jsx;
        r3 = r3[4];
        r4 = r3.default;
        r3 = {style: null, children: null};
        r6 = r1[0];
        r1 = r2.type;
        r1 = r6[r1];
        r3.style = r1;
        r1 = r2.text;
        r3.children = r1;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r6 = r1.concat;
        r1 = "h";
        r1 = Reflect.apply(r6, r1, [r7]);
        r0 = void 0;
        r1 = Reflect.apply(r5, r0, [r4, r3, r1]);
      } else {
        r1 = r2.text;
      }
      return r1;
    }, env);
  }

  // F32836
  function make32836(env) {
    return H.capture(function fn32836() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[3];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32837
  function make32837(env) {
    return H.capture(function fn32837() {
      const value = env[2];
      return value(false);
    }, env);
  }

  return make1970(void 0);
};
