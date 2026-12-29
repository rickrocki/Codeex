// Metro 1083 · useAppTypography
module.exports = function(H) {
  // F1084
  function make1084(env) {
    return H.capture(function module1083(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r7 = metroRequire;
      r4[0] = r7;
      r3 = exports;
      r6 = dependencies;
      r4[1] = r6;
      r2 = make8041(r4);
      r4[7] = r2;
      r5 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r10, [r3, r8, r5]);
      r0 = void 0;
      r3.ANDROID_TEXT_METRICS = r0;
      r3.default = r0;
      r3.useAppTypography = r2;
      r2 = make8042(r0);
      r3.withAppTypography = r2;
      r2 = r6[0];
      r8 = Reflect.apply(r7, r0, [r2]);
      r5 = r8.default;
      r2 = r6[1];
      r2 = Reflect.apply(r7, r0, [r2]);
      r5 = Reflect.apply(r5, r8, [r2]);
      r4[2] = r5;
      r2 = r6[2];
      r2 = Reflect.apply(r7, r0, [r2]);
      r4[3] = r2;
      r6 = r6[3];
      r6 = Reflect.apply(r7, r0, [r6]);
      r4[4] = r6;
      r2 = r2.unstable_TextAncestorContext;
      r1 = null;
      if (!(!(r2 == r1))) {
        r6 = r5.createContext;
        r1 = false;
        r2 = Reflect.apply(r6, r0, [r1]);
      }
      r4[5] = r2;
      r2 = {includeFontPadding: false};
      r3.ANDROID_TEXT_METRICS = r2;
      r4[6] = r2;
      r7 = r5.default;
      r6 = r7.forwardRef;
      r2 = make8043(r4);
      r2 = Reflect.apply(r6, r7, [r2]);
      r4[8] = r2;
      r7 = r5.default;
      r6 = r7.forwardRef;
      r2 = make8044(r4);
      r2 = Reflect.apply(r6, r7, [r2]);
      r6 = r5.default;
      r5 = r6.forwardRef;
      r4 = make8045(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      r3.default = r2;
      return r0;
    }, env);
  }

  // F8041 · useAppTypography
  function make8041(env) {
    return H.capture(function useAppTypography(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r13 = r3[0];
            r12 = r3[1];
            r4 = r12[4];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 15;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r12[5];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r10 = r4.mode;
            r4 = r12[6];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useTextScale;
            r8 = Reflect.apply(r4, r1, []);
            r4 = r3[2];
            r7 = r4.useContext;
            r4 = r3[5];
            r9 = Reflect.apply(r7, r1, [r4]);
            r4 = r6[0];
            if (!(r4 === r5)) { block = 113; continue; }
            r4 = r6[1];
            block = 149; continue;
          case 113:
            r3 = r3[3];
            r7 = r3.StyleSheet;
            r3 = r7.flatten;
            r3 = Reflect.apply(r3, r7, [r5]);
            r0 = 0;
            r6[r0] = r5;
            r0 = 1;
            r6[r0] = r3;
            r4 = r3;
          case 149:
            r3 = null;
            r2 = r4 == r3;
            r5 = void 0;
            if (r2) { block = 165; continue; }
            r5 = r4.fontWeight;
          case 165:
            r2 = r4 == r3;
            r11 = void 0;
            if (r2) { block = 180; continue; }
            r11 = r4.fontVariant;
          case 180:
            r2 = r4 == r3;
            r15 = void 0;
            if (r2) { block = 194; continue; }
            r15 = r4.fontSize;
          case 194:
            r2 = r4 == r3;
            r14 = void 0;
            if (r2) { block = 208; continue; }
            r14 = r4.lineHeight;
          case 208:
            r7 = arg2;
            r2 = r7 == r3;
            r4 = void 0;
            if (r2) { block = 226; continue; }
            r4 = r7.scaleFont;
          case 226:
            r2 = false;
            r2 = r4 !== r2;
            r4 = r6[2];
            if (!(r4 === r2)) { block = 270; continue; }
            r4 = r6[3];
            if (!(r4 === r15)) { block = 270; continue; }
            r4 = r6[4];
            if (!(r4 === r14)) { block = 270; continue; }
            r4 = r6[5];
            if (!(r4 === r8)) { block = 270; continue; }
            r7 = r6[6];
            block = 348; continue;
          case 270:
            r4 = null;
            if (!r2) { block = 310; continue; }
            r16 = r12[7];
            r16 = Reflect.apply(r13, r1, [r16]);
            r17 = r16.scaledTextStyle;
            r16 = {fontSize: null, lineHeight: null};
            r16.fontSize = r15;
            r16.lineHeight = r14;
            r4 = Reflect.apply(r17, r1, [r16, r8]);
          case 310:
            r0 = 2;
            r6[r0] = r2;
            r0 = 3;
            r6[r0] = r15;
            r0 = 4;
            r6[r0] = r14;
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r4;
            r7 = r4;
          case 348:
            r4 = r6[7];
            if (!(r4 === r11)) { block = 386; continue; }
            r4 = r6[8];
            if (!(r4 === r10)) { block = 386; continue; }
            r4 = r6[9];
            if (!(r4 === r9)) { block = 386; continue; }
            r4 = r6[10];
            if (!(r4 === r5)) { block = 386; continue; }
            r8 = r6[11];
            block = 456; continue;
          case 386:
            r14 = "dark";
            r4 = null;
            if (!(r10 === r14)) { block = 418; continue; }
            r12 = r12[7];
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r12.darkTextStyle;
            r4 = Reflect.apply(r12, r1, [r5, r9, r11]);
          case 418:
            r0 = 7;
            r6[r0] = r11;
            r0 = 8;
            r6[r0] = r10;
            r0 = 9;
            r6[r0] = r9;
            r0 = 10;
            r6[r0] = r5;
            r0 = 11;
            r6[r0] = r4;
            r8 = r4;
          case 456:
            if (!(r7 == r3)) { block = 469; continue; }
            r1 = r8 == r3;
            r3 = null;
            if (r1) { block = 540; continue; }
          case 469:
            r4 = r6[12];
            if (!(r4 === r8)) { block = 491; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 491; continue; }
            r4 = r6[14];
            block = 537; continue;
          case 491:
            r5 = {};
            r20 = r5;
            r19 = r7;
            r9 = H.spread(r20, r19);
            r20 = r5;
            r19 = r8;
            r9 = H.spread(r20, r19);
            r0 = 12;
            r6[r0] = r8;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r5;
            r4 = r5;
          case 537:
            r3 = r4;
          case 540:
            return r3;
        }
      }
    }, env);
  }

  // F8042 · withAppTypography
  function make8042(env) {
    return H.capture(function withAppTypography(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r3 = arg2;
      r0 = null;
      r1 = r4;
      if (!(r3 == r0)) {
        r2 = [];
        r2[0] = r4;
        r2[1] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F8043 · AppTextBodyInner
  function make8043(env) {
    return H.capture(function AppTextBodyInner(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r17 = arg1;
            r16 = r4[0];
            r15 = r4[1];
            r3 = r15[4];
            r2 = void 0;
            r3 = Reflect.apply(r16, r2, [r3]);
            r3 = r3.c;
            r0 = 32;
            r5 = Reflect.apply(r3, r2, [r0]);
            r3 = r5[0];
            if (!(r3 === r17)) { block = 68; continue; }
            r8 = r5[1];
            r14 = r5[2];
            r11 = r5[3];
            r12 = r5[4];
            r10 = r5[5];
            block = 168; continue;
          case 68:
            r13 = r17.style;
            r6 = r17.maxFontSizeMultiplier;
            r9 = r17.scaleFont;
            r3 = r17.children;
            r21 = {};
            r1 = null;
            r19 = Object.setPrototypeOf({style: 0, maxFontSizeMultiplier: 0, scaleFont: 0, children: 0}, r1);
            r20 = r17;
            r7 = H.spread(r21, r20, r19);
            r0 = 0;
            r5[r0] = r17;
            r0 = 1;
            r5[r0] = r3;
            r0 = 2;
            r5[r0] = r6;
            r0 = 3;
            r5[r0] = r7;
            r0 = 4;
            r5[r0] = r9;
            r0 = 5;
            r5[r0] = r13;
            r10 = r13;
            r12 = r9;
            r11 = r7;
            r14 = r6;
            r8 = r3;
          case 168:
            r3 = r5[6];
            if (!(r3 === r11)) { block = 186; continue; }
            r3 = r5[7];
            r6 = r5[8];
            block = 241; continue;
          case 186:
            r7 = r11.selectionSuppressed;
            r21 = {};
            r1 = null;
            r19 = Object.setPrototypeOf({selectionSuppressed: 0}, r1);
            r20 = r11;
            r9 = H.spread(r21, r20, r19);
            r0 = 6;
            r5[r0] = r11;
            r0 = 7;
            r5[r0] = r7;
            r0 = 8;
            r5[r0] = r9;
            r6 = r9;
            r3 = r7;
          case 241:
            r7 = r5[9];
            if (!(r7 === r12)) { block = 255; continue; }
            r9 = r5[10];
            block = 282; continue;
          case 255:
            r7 = {scaleFont: null};
            r7.scaleFont = r12;
            r0 = 9;
            r5[r0] = r12;
            r0 = 10;
            r5[r0] = r7;
            r9 = r7;
          case 282:
            r7 = r4[7];
            r9 = Reflect.apply(r7, r2, [r10, r9]);
            r7 = r15[6];
            r7 = Reflect.apply(r16, r2, [r7]);
            r7 = r7.useTextScale;
            r13 = Reflect.apply(r7, r2, []);
            r7 = r5[11];
            if (!(r7 === r14)) { block = 341; continue; }
            r7 = r5[12];
            if (!(r7 === r13)) { block = 341; continue; }
            r7 = r5[13];
            if (!(r7 === r12)) { block = 341; continue; }
            r11 = r5[14];
            block = 413; continue;
          case 341:
            r1 = null;
            r7 = r14;
            if (!(r7 == r1)) { block = 382; continue; }
            r15 = r15[7];
            r15 = Reflect.apply(r16, r2, [r15]);
            r16 = r15.systemFontMultiplierCap;
            r15 = 1;
            r1 = false;
            if (r12 === r1) { block = 377; continue; }
            r15 = r13;
          case 377:
            r7 = Reflect.apply(r16, r2, [r15]);
          case 382:
            r0 = 11;
            r5[r0] = r14;
            r0 = 12;
            r5[r0] = r13;
            r0 = 13;
            r5[r0] = r12;
            r0 = 14;
            r5[r0] = r7;
            r11 = r7;
          case 413:
            r7 = r5[15];
            if (!(r7 === r10)) { block = 427; continue; }
            r12 = r5[16];
            block = 472; continue;
          case 427:
            r14 = r4[6];
            r1 = null;
            r7 = r10;
            if (r14 == r1) { block = 455; continue; }
            r13 = [];
            r13[0] = r14;
            r13[1] = r10;
            r7 = r13;
          case 455:
            r0 = 15;
            r5[r0] = r10;
            r0 = 16;
            r5[r0] = r7;
            r12 = r7;
          case 472:
            r7 = r5[17];
            if (!(r7 === r8)) { block = 486; continue; }
            r10 = r5[18];
            block = 557; continue;
          case 486:
            r7 = r4[3];
            r13 = r7.unstable_TextAncestorContext;
            r1 = null;
            r7 = r8;
            if (!(r13 == r1)) { block = 540; continue; }
            r13 = r4[4];
            r15 = r13.jsx;
            r13 = r4[5];
            r14 = r13.Provider;
            r13 = {value: true, children: null};
            r13.children = r8;
            r7 = Reflect.apply(r15, r2, [r14, r13]);
          case 540:
            r0 = 17;
            r5[r0] = r8;
            r0 = 18;
            r5[r0] = r7;
            r10 = r7;
          case 557:
            r7 = r5[19];
            if (!(r7 === r12)) { block = 579; continue; }
            r7 = r5[20];
            if (!(r7 === r9)) { block = 579; continue; }
            r8 = r5[21];
            block = 627; continue;
          case 579:
            r1 = null;
            r7 = r12;
            if (r9 == r1) { block = 603; continue; }
            r13 = [];
            r13[0] = r12;
            r13[1] = r9;
            r7 = r13;
          case 603:
            r0 = 19;
            r5[r0] = r12;
            r0 = 20;
            r5[r0] = r9;
            r0 = 21;
            r5[r0] = r7;
            r8 = r7;
          case 627:
            r7 = r5[22];
            if (!(r7 === r3)) { block = 649; continue; }
            r7 = r5[23];
            if (!(r7 === r6)) { block = 649; continue; }
            r7 = r5[24];
            block = 674; continue;
          case 649:
            r0 = 22;
            r5[r0] = r3;
            r0 = 23;
            r5[r0] = r6;
            r0 = 24;
            r1 = null;
            r5[r0] = r1;
            r7 = null;
          case 674:
            r9 = arg2;
            r3 = r5[25];
            if (!(r3 === r11)) { block = 734; continue; }
            r3 = r5[26];
            if (!(r3 === r10)) { block = 734; continue; }
            r3 = r5[27];
            if (!(r3 === r9)) { block = 734; continue; }
            r3 = r5[28];
            if (!(r3 === r8)) { block = 734; continue; }
            r3 = r5[29];
            if (!(r3 === r7)) { block = 734; continue; }
            r3 = r5[30];
            if (!(r3 === r6)) { block = 734; continue; }
            r3 = r5[31];
            block = 859; continue;
          case 734:
            r12 = r4[4];
            r13 = r12.jsx;
            r4 = r4[3];
            r12 = r4.Text;
            r4 = {ref: null};
            r4.ref = r9;
            r21 = r4;
            r20 = r6;
            r14 = H.spread(r21, r20);
            r21 = r4;
            r20 = r7;
            r14 = H.spread(r21, r20);
            H.own(r4, "maxFontSizeMultiplier", r11);
            H.own(r4, "style", r8);
            H.own(r4, "children", r10);
            r4 = Reflect.apply(r13, r2, [r12, r4]);
            r0 = 25;
            r5[r0] = r11;
            r0 = 26;
            r5[r0] = r10;
            r0 = 27;
            r5[r0] = r9;
            r0 = 28;
            r5[r0] = r8;
            r0 = 29;
            r5[r0] = r7;
            r0 = 30;
            r5[r0] = r6;
            r0 = 31;
            r5[r0] = r4;
            r3 = r4;
          case 859:
            return r3;
        }
      }
    }, env);
  }

  // F8044 · NativeAppTextInner
  function make8044(env) {
    return H.capture(function NativeAppTextInner(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r6 = arg2;
            r5 = r4[0];
            r3 = r4[1];
            r3 = r3[4];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 3;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r5[0];
            if (!(r3 === r7)) { block = 63; continue; }
            r3 = r5[1];
            if (!(r3 === r6)) { block = 63; continue; }
            r3 = r5[2];
            block = 131; continue;
          case 63:
            r8 = r4[4];
            r9 = r8.jsx;
            r8 = r4[8];
            r4 = {};
            r12 = r4;
            r11 = r7;
            r10 = H.spread(r12, r11);
            r2 = false;
            H.own(r4, "selectionSuppressed", r2);
            H.own(r4, "ref", r6);
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r0 = 2;
            r5[r0] = r4;
            r3 = r4;
          case 131:
            return r3;
        }
      }
    }, env);
  }

  // F8045 · HarmonyAppTextInner
  function make8045(env) {
    return H.capture(function HarmonyAppTextInner(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r6 = arg2;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[4];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 4;
            r4 = Reflect.apply(r4, r1, [r0]);
            r2 = r2[8];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTextSelectionSuppressed;
            r5 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r7)) { block = 90; continue; }
            r2 = r4[1];
            if (!(r2 === r6)) { block = 90; continue; }
            r2 = r4[2];
            if (!(r2 === r5)) { block = 90; continue; }
            r2 = r4[3];
            block = 163; continue;
          case 90:
            r8 = r3[4];
            r9 = r8.jsx;
            r8 = r3[8];
            r3 = {};
            r12 = r3;
            r11 = r7;
            r10 = H.spread(r12, r11);
            H.own(r3, "selectionSuppressed", r5);
            H.own(r3, "ref", r6);
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r3;
            r2 = r3;
          case 163:
            return r2;
        }
      }
    }, env);
  }

  return make1084(void 0);
};
