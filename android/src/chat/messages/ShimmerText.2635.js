// Metro 2635 · ShimmerText
module.exports = function(H) {
  // F2636
  function make2636(env) {
    return H.capture(function module2635(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make17752(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17751(scope);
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
      scope[7] = 1000;
      scope[8] = 500;
      scope[9] = 4;
      scope[10] = 14;
      const value13 = {code: "(function ShimmerTextTsx1(){let[active,baseColor,progress,count,SHIMMER_HIGHLIGHT_WIDTH,index,interpolateColor,shimmerColor]=this.__closure;if(!active){return{color:baseColor};}const center=progress.value*(count+SHIMMER_HIGHLIGHT_WIDTH)-SHIMMER_HIGHLIGHT_WIDTH/2;const strength=Math.max(0,1-Math.abs(index-center)/(SHIMMER_HIGHLIGHT_WIDTH/2));return{color:interpolateColor(strength,[0,1],[baseColor,shimmerColor])};})"};
      scope[11] = value13;
      return void 0;
    }, env);
  }

  // F17751 · ShimmerText
  function make17751(env) {
    return H.capture(function ShimmerText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(env);
            r9 = arg1;
            r23 = r6[0];
            r17 = r6[1];
            r7 = r17[6];
            r2 = void 0;
            r7 = Reflect.apply(r23, r2, [r7]);
            r7 = r7.c;
            r0 = 37;
            r7 = Reflect.apply(r7, r2, [r0]);
            r8 = r9.text;
            r14 = r9.baseColor;
            r5[0] = r14;
            r10 = r9.shimmerColor;
            r5[1] = r10;
            r19 = r9.style;
            r9 = r9.numberOfLines;
            r1 = 1;
            r12 = r1;
            if (r9 === r2) { block = 89; continue; }
            r12 = r9;
          case 89:
            r9 = r17[7];
            r9 = Reflect.apply(r23, r2, [r9]);
            r9 = r9.useReduceMotionPreference;
            r15 = Reflect.apply(r9, r2, []);
            r9 = r17[8];
            r9 = Reflect.apply(r23, r2, [r9]);
            r9 = r9.useStreamFrozen;
            r13 = Reflect.apply(r9, r2, []);
            r9 = r17[9];
            r9 = Reflect.apply(r23, r2, [r9]);
            r9 = r9.useChatPageLive;
            r9 = Reflect.apply(r9, r2, []);
            r11 = r6[4];
            r11 = r11.useSharedValue;
            r0 = 0;
            r16 = Reflect.apply(r11, r2, [r0]);
            r5[2] = r16;
            r11 = r17[10];
            r11 = Reflect.apply(r23, r2, [r11]);
            r11 = r11.useSettledMeasured;
            r11 = Reflect.apply(r11, r2, [r0]);
            r5[3] = r11;
            r20 = r11.value;
            r18 = r17[11];
            r18 = Reflect.apply(r23, r2, [r18]);
            r18 = r18.useTextScale;
            r18 = Reflect.apply(r18, r2, []);
            r21 = r7[0];
            if (!(r21 === r20)) { block = 255; continue; }
            r21 = r7[1];
            if (!(r21 === r19)) { block = 255; continue; }
            r21 = r7[2];
            if (!(r21 === r8)) { block = 255; continue; }
            r21 = r7[3];
            if (!(r21 === r18)) { block = 255; continue; }
            r21 = r7[4];
            block = 381; continue;
          case 255:
            r22 = r6[3];
            r24 = r22.StyleSheet;
            r22 = r24.flatten;
            r22 = Reflect.apply(r22, r24, [r19]);
            r4 = null;
            r3 = r22 == r4;
            r24 = void 0;
            if (r3) { block = 291; continue; }
            r24 = r22.fontSize;
          case 291:
            if (!(r24 == r4)) { block = 299; continue; }
            r24 = r6[10];
          case 299:
            r22 = r17[12];
            r22 = Reflect.apply(r23, r2, [r22]);
            r22 = r22.scaleFontMetric;
            r22 = Reflect.apply(r22, r2, [r24, r18]);
            if (!(r22 == r4)) { block = 327; continue; }
            r22 = r24;
          case 327:
            r17 = r17[13];
            r17 = Reflect.apply(r23, r2, [r17]);
            r17 = r17.shimmerGlyphCap;
            r17 = Reflect.apply(r17, r2, [r20, r22, r8]);
            r7[r0] = r20;
            r7[r1] = r19;
            r1 = 2;
            r7[r1] = r8;
            r1 = 3;
            r7[r1] = r18;
            r1 = 4;
            r7[r1] = r17;
            r21 = r17;
          case 381:
            r17 = r7[5];
            if (!(r17 === r8)) { block = 395; continue; }
            r18 = r7[6];
            block = 430; continue;
          case 395:
            r17 = globalThis;
            r20 = H.globalValue("Array");
            r17 = r20.from;
            r17 = Reflect.apply(r17, r20, [r8]);
            r1 = 5;
            r7[r1] = r8;
            r1 = 6;
            r7[r1] = r17;
            r18 = r17;
          case 430:
            r17 = r7[7];
            if (!(r17 === r18)) { block = 452; continue; }
            r17 = r7[8];
            if (!(r17 === r21)) { block = 452; continue; }
            r17 = r7[9];
            block = 499; continue;
          case 452:
            r22 = r18.length;
            r20 = r18;
            if (!(r22 > r21)) { block = 475; continue; }
            r22 = r18.slice;
            r20 = Reflect.apply(r22, r18, [r0, r21]);
          case 475:
            r0 = 7;
            r7[r0] = r18;
            r0 = 8;
            r7[r0] = r21;
            r0 = 9;
            r7[r0] = r20;
            r17 = r20;
          case 499:
            r5[4] = r17;
            r20 = r17.length;
            r18 = r18.length;
            r4 = r20 < r18;
            r3 = false;
            r15 = r15 === r3;
            if (!r15) { block = 529; continue; }
            r15 = !r13;
          case 529:
            if (!r15) { block = 535; continue; }
            r15 = r9;
          case 535:
            r5[5] = r15;
            r9 = r7[10];
            if (!(r9 === r11)) { block = 553; continue; }
            r13 = r7[11];
            block = 575; continue;
          case 553:
            r9 = make28193(r5);
            r0 = 10;
            r7[r0] = r11;
            r0 = 11;
            r7[r0] = r9;
            r13 = r9;
          case 575:
            r9 = r7[12];
            if (!(r9 === r16)) { block = 601; continue; }
            r9 = r7[13];
            if (!(r9 === r15)) { block = 601; continue; }
            r18 = r7[14];
            r11 = r7[15];
            block = 652; continue;
          case 601:
            r9 = make28194(r5);
            r20 = [];
            r20[0] = r16;
            r20[1] = r15;
            r0 = 12;
            r7[r0] = r16;
            r0 = 13;
            r7[r0] = r15;
            r0 = 14;
            r7[r0] = r9;
            r0 = 15;
            r7[r0] = r20;
            r11 = r20;
            r18 = r9;
          case 652:
            r9 = r6[2];
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r2, [r18, r11]);
            r9 = r7[16];
            if (!(r9 === r14)) { block = 681; continue; }
            r18 = r7[17];
            block = 708; continue;
          case 681:
            r9 = {color: null};
            r9.color = r14;
            r0 = 16;
            r7[r0] = r14;
            r0 = 17;
            r7[r0] = r9;
            r18 = r9;
          case 708:
            r9 = r7[18];
            if (!(r9 === r19)) { block = 730; continue; }
            r9 = r7[19];
            if (!(r9 === r18)) { block = 730; continue; }
            r9 = r7[20];
            block = 766; continue;
          case 730:
            r11 = [];
            r11[0] = r19;
            r11[1] = r18;
            r0 = 18;
            r7[r0] = r19;
            r0 = 19;
            r7[r0] = r18;
            r0 = 20;
            r7[r0] = r11;
            r9 = r11;
          case 766:
            r11 = r7[21];
            if (!(r11 === r14)) { block = 812; continue; }
            r11 = r7[22];
            if (!(r11 === r17)) { block = 812; continue; }
            r11 = r7[23];
            if (!(r11 === r16)) { block = 812; continue; }
            r11 = r7[24];
            if (!(r11 === r15)) { block = 812; continue; }
            r11 = r7[25];
            if (!(r11 === r10)) { block = 812; continue; }
            r11 = r7[26];
            block = 872; continue;
          case 812:
            r18 = r17.map;
            r5 = make28195(r5);
            r5 = Reflect.apply(r18, r17, [r5]);
            r0 = 21;
            r7[r0] = r14;
            r0 = 22;
            r7[r0] = r17;
            r0 = 23;
            r7[r0] = r16;
            r0 = 24;
            r7[r0] = r15;
            r0 = 25;
            r7[r0] = r10;
            r0 = 26;
            r7[r0] = r5;
            r11 = r5;
          case 872:
            r5 = r7[27];
            if (!(r5 === r14)) { block = 894; continue; }
            r5 = r7[28];
            if (!(r5 === r4)) { block = 894; continue; }
            r10 = r7[29];
            block = 971; continue;
          case 894:
            r5 = null;
            if (!r4) { block = 947; continue; }
            r15 = r6[6];
            r17 = r15.jsx;
            r15 = r6[5];
            r16 = r15.default;
            r15 = {style: null, children: "…"};
            r18 = {color: null};
            r18.color = r14;
            r15.style = r18;
            r5 = Reflect.apply(r17, r2, [r16, r15]);
          case 947:
            r0 = 27;
            r7[r0] = r14;
            r0 = 28;
            r7[r0] = r4;
            r0 = 29;
            r7[r0] = r5;
            r10 = r5;
          case 971:
            r5 = r7[30];
            if (!(r5 === r13)) { block = 1025; continue; }
            r5 = r7[31];
            if (!(r5 === r12)) { block = 1025; continue; }
            r5 = r7[32];
            if (!(r5 === r11)) { block = 1025; continue; }
            r5 = r7[33];
            if (!(r5 === r10)) { block = 1025; continue; }
            r5 = r7[34];
            if (!(r5 === r9)) { block = 1025; continue; }
            r5 = r7[35];
            if (!(r5 === r8)) { block = 1025; continue; }
            r5 = r7[36];
            block = 1143; continue;
          case 1025:
            r14 = r6[6];
            r15 = r14.jsxs;
            r6 = r6[5];
            r14 = r6.default;
            r6 = {style: null, numberOfLines: null, accessibilityLabel: null, onLayout: null, children: null};
            r6.style = r9;
            r6.numberOfLines = r12;
            r6.accessibilityLabel = r8;
            r6.onLayout = r13;
            r16 = [];
            r16[0] = r11;
            r16[1] = r10;
            r6.children = r16;
            r6 = Reflect.apply(r15, r2, [r14, r6]);
            r0 = 30;
            r7[r0] = r13;
            r0 = 31;
            r7[r0] = r12;
            r0 = 32;
            r7[r0] = r11;
            r0 = 33;
            r7[r0] = r10;
            r0 = 34;
            r7[r0] = r9;
            r0 = 35;
            r7[r0] = r8;
            r0 = 36;
            r7[r0] = r6;
            r5 = r6;
          case 1143:
            return r5;
        }
      }
    }, env);
  }

  // F17752 · ShimmerGlyph
  function make17752(env) {
    return H.capture(function ShimmerGlyph(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = arg1;
            r6 = r9[0];
            r4 = r9[1];
            r4 = r4[6];
            r2 = void 0;
            r4 = Reflect.apply(r6, r2, [r4]);
            r4 = r4.c;
            r0 = 6;
            r6 = Reflect.apply(r4, r2, [r0]);
            r8 = r5.glyph;
            r11 = r5.index;
            r12 = r5.count;
            r13 = r5.progress;
            r14 = r5.baseColor;
            r4 = r5.shimmerColor;
            r15 = r5.active;
            r5 = r9[4];
            r7 = r5.useAnimatedStyle;
            r16 = r9[11];
            r10 = [];
            r10[0] = r16;
            r10[1] = r15;
            r10[2] = r14;
            r10[3] = r13;
            r10[4] = r12;
            r1 = r9[9];
            r10[5] = r1;
            r10[6] = r11;
            r11 = r5.interpolateColor;
            r10[7] = r11;
            r10[8] = r4;
            r4 = H.scope(null);
            r4[0] = r2;
            r4[1] = r2;
            r4[2] = r2;
            r4[3] = r2;
            r4[4] = r2;
            r4[5] = r2;
            r4[6] = r2;
            r4[7] = r2;
            r20 = r10;
            r11 = H.begin(r20);
            r10 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r10 = r11;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 208; continue; }
            r10 = r12;
          case 208:
            r19 = void 0;
            if (r1) { block = 241; continue; }
            r12 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 241; continue; }
            r19 = r12;
            r1 = r3;
          case 241:
            r4[0] = r19;
            r18 = void 0;
            if (r1) { block = 278; continue; }
            r12 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 278; continue; }
            r18 = r12;
            r1 = r3;
          case 278:
            r4[1] = r18;
            r17 = void 0;
            if (r1) { block = 315; continue; }
            r12 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 315; continue; }
            r17 = r12;
            r1 = r3;
          case 315:
            r4[2] = r17;
            r16 = void 0;
            if (r1) { block = 352; continue; }
            r12 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r16 = void 0;
            r1 = r3;
            if (r3) { block = 352; continue; }
            r16 = r12;
            r1 = r3;
          case 352:
            r4[3] = r16;
            r15 = void 0;
            if (r1) { block = 389; continue; }
            r12 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r15 = void 0;
            r1 = r3;
            if (r3) { block = 389; continue; }
            r15 = r12;
            r1 = r3;
          case 389:
            r4[4] = r15;
            r14 = void 0;
            if (r1) { block = 426; continue; }
            r12 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r13 = r11;
            r3 = r13 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 426; continue; }
            r14 = r12;
            r1 = r3;
          case 426:
            r4[5] = r14;
            r13 = void 0;
            if (r1) { block = 463; continue; }
            r12 = r20;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r21 = r11;
            r3 = r21 === r2;
            r13 = void 0;
            r1 = r3;
            if (r3) { block = 463; continue; }
            r13 = r12;
            r1 = r3;
          case 463:
            r4[6] = r13;
            r12 = void 0;
            if (r1) { block = 497; continue; }
            step = H.next(r11); if (step) { r20 = step.value; } else { r11 = r20 = void 0; };
            r21 = r11;
            r3 = r21 === r2;
            r12 = void 0;
            r1 = r3;
            if (r3) { block = 497; continue; }
            r12 = r20;
            r1 = r3;
          case 497:
            r4[7] = r12;
            if (r1) { block = 507; continue; }
            H.close(r11, false);
          case 507:
            r4 = make34673(r4);
            r11 = [];
            r11[0] = r19;
            r11[1] = r18;
            r11[2] = r17;
            r11[3] = r16;
            r11[4] = r15;
            r11[5] = r14;
            r11[6] = r13;
            r11[7] = r12;
            r4.__closure = r11;
            r0 = 3588848849331.0;
            r4.__workletHash = r0;
            r4.__initData = r10;
            r11 = Reflect.apply(r7, r2, [r4]);
            r4 = r9[5];
            r7 = r4.useAppTypography;
            r10 = Reflect.apply(r7, r2, [r2]);
            r7 = r6[0];
            if (!(r7 === r11)) { block = 618; continue; }
            r7 = r6[1];
            if (!(r7 === r10)) { block = 618; continue; }
            r7 = r6[2];
            block = 653; continue;
          case 618:
            r4 = r4.withAppTypography;
            r4 = Reflect.apply(r4, r2, [r11, r10]);
            r0 = 0;
            r6[r0] = r11;
            r0 = 1;
            r6[r0] = r10;
            r0 = 2;
            r6[r0] = r4;
            r7 = r4;
          case 653:
            r4 = r6[3];
            if (!(r4 === r8)) { block = 675; continue; }
            r4 = r6[4];
            if (!(r4 === r7)) { block = 675; continue; }
            r4 = r6[5];
            block = 739; continue;
          case 675:
            r9 = r9[6];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.Text;
            r5 = {style: null, children: null};
            r5.style = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r2, [r9, r5]);
            r0 = 3;
            r6[r0] = r8;
            r0 = 4;
            r6[r0] = r7;
            r0 = 5;
            r6[r0] = r5;
            r4 = r5;
          case 739:
            return r4;
        }
      }
    }, env);
  }

  // F28193 · t5
  function make28193(env) {
    return H.capture(function t5(arg1) {
      const value = env[3];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      Reflect.apply(get_report, value, [get_width]);
      return void 0;
    }, env);
  }

  // F28194 · t6
  function make28194(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r4 = r3[5];
      r5 = r3[2];
      r0 = 0;
      r5.value = r0;
      if (!(r4)) {
        r2 = void 0;
        return r2;
      }
      r11 = env.p;
      r10 = r11[4];
      r6 = r10.withRepeat;
      r8 = r10.withSequence;
      r7 = r10.withTiming;
      r4 = {duration: null, easing: null};
      r2 = r11[7];
      r4.duration = r2;
      r9 = r10.Easing;
      r9 = r9.linear;
      r4.easing = r9;
      r0 = 1;
      r1 = void 0;
      r7 = Reflect.apply(r7, r1, [r0, r4]);
      r9 = r10.withTiming;
      r4 = {duration: null, easing: null};
      r2 = r11[8];
      r4.duration = r2;
      r10 = r10.Easing;
      r10 = r10.linear;
      r4.easing = r10;
      r4 = Reflect.apply(r9, r1, [r0, r4]);
      r4 = Reflect.apply(r8, r1, [r7, r4]);
      r2 = false;
      r0 = -1;
      r4 = Reflect.apply(r6, r1, [r4, r0, r2]);
      r5.value = r4;
      r3 = make34672(r3);
      return r3;
    }, env);
  }

  // F28195
  function make28195(env) {
    return H.capture(function fn28195(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[12];
      const value3 = {glyph: null, index: null, count: null, progress: null, baseColor: null, shimmerColor: null, active: null};
      value3.glyph = arg1;
      value3.index = arg2;
      const value4 = env[4];
      const get_length = value4.length;
      value3.count = get_length;
      const value5 = env[2];
      value3.progress = value5;
      const value6 = env[0];
      value3.baseColor = value6;
      const value7 = env[1];
      value3.shimmerColor = value7;
      const value8 = env[5];
      value3.active = value8;
      return get_jsx(value2, value3, arg2);
    }, env);
  }

  // F34672
  function make34672(env) {
    return H.capture(function fn34672() {
      const get_p = env.p;
      const value = get_p[4];
      const get_cancelAnimation = value.cancelAnimation;
      const value2 = env[2];
      return get_cancelAnimation(value2);
    }, env);
  }

  // F34673 · ShimmerTextTsx1
  function make34673(env) {
    return H.capture(function ShimmerTextTsx1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r4 = r5[0];
      if (!(r4)) {
        r4 = {color: null};
        r6 = r5[1];
        r4.color = r6;
        return r4;
      }
      r4 = r5[2];
      r6 = r4.value;
      r4 = r5[3];
      r8 = r5[4];
      r4 = r4 + r8;
      r4 = r6 * r4;
      r0 = 2;
      r1 = r8 / r0;
      r1 = r4 - r1;
      r7 = globalThis;
      r6 = H.globalValue("Math");
      r4 = r6.max;
      r9 = H.globalValue("Math");
      r7 = r9.abs;
      r10 = r5[5];
      r1 = r10 - r1;
      r7 = Reflect.apply(r7, r9, [r1]);
      r0 = r8 / r0;
      r2 = r7 / r0;
      r1 = 0;
      r0 = 1;
      r0 = r0 - r2;
      r8 = Reflect.apply(r4, r6, [r1, r0]);
      r4 = {color: null};
      r7 = r5[6];
      r9 = r5[1];
      r6 = [];
      r6[0] = r9;
      r5 = r5[7];
      r6[1] = r5;
      r3 = void 0;
      r5 = [0, 1];
      r5 = Reflect.apply(r7, r3, [r8, r5, r6]);
      r4.color = r5;
      return r4;
    }, env);
  }

  return make2636(void 0);
};
