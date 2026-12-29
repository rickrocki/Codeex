// Metro 1282 · AppTextInputInner
module.exports = function(H) {
  // F1283
  function make1283(env) {
    return H.capture(function module1282(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[3] = imported4;
      const get_default2 = value4.default;
      const get_forwardRef = get_default2.forwardRef;
      const fn_AppTextInputInner = make9813(scope);
      const value7 = Reflect.apply(get_forwardRef, get_default2, [fn_AppTextInputInner]);
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F9813 · AppTextInputInner
  function make9813(env) {
    return H.capture(function AppTextInputInner(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r16 = arg1;
            r13 = r5[0];
            r12 = r5[1];
            r4 = r12[4];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 26;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r6[0];
            if (!(r4 === r16)) { block = 64; continue; }
            r14 = r6[1];
            r8 = r6[2];
            r4 = r6[3];
            r7 = r6[4];
            block = 149; continue;
          case 64:
            r15 = r16.style;
            r9 = r16.maxFontSizeMultiplier;
            r11 = r16.scaleFont;
            r20 = {};
            r2 = null;
            r18 = Object.setPrototypeOf({style: 0, maxFontSizeMultiplier: 0, scaleFont: 0}, r2);
            r19 = r16;
            r10 = H.spread(r20, r19, r18);
            r0 = 0;
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r9;
            r0 = 2;
            r6[r0] = r10;
            r0 = 3;
            r6[r0] = r11;
            r0 = 4;
            r6[r0] = r15;
            r7 = r15;
            r4 = r11;
            r8 = r10;
            r14 = r9;
          case 149:
            r9 = r12[5];
            r9 = Reflect.apply(r13, r1, [r9]);
            r9 = r9.useTextScale;
            r11 = Reflect.apply(r9, r1, []);
            r9 = r6[5];
            if (!(r9 === r7)) { block = 182; continue; }
            r9 = r6[6];
            block = 219; continue;
          case 182:
            r10 = r5[2];
            r15 = r10.StyleSheet;
            r10 = r15.flatten;
            r10 = Reflect.apply(r10, r15, [r7]);
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r10;
            r9 = r10;
          case 219:
            r2 = null;
            r3 = r9 == r2;
            r15 = void 0;
            if (r3) { block = 235; continue; }
            r15 = r9.fontSize;
          case 235:
            r3 = r9 == r2;
            r10 = void 0;
            if (r3) { block = 249; continue; }
            r10 = r9.lineHeight;
          case 249:
            r3 = false;
            r3 = r4 !== r3;
            r4 = r6[7];
            if (!(r4 === r3)) { block = 293; continue; }
            r4 = r6[8];
            if (!(r4 === r15)) { block = 293; continue; }
            r4 = r6[9];
            if (!(r4 === r10)) { block = 293; continue; }
            r4 = r6[10];
            if (!(r4 === r11)) { block = 293; continue; }
            r9 = r6[11];
            block = 371; continue;
          case 293:
            r4 = null;
            if (!r3) { block = 333; continue; }
            r16 = r12[6];
            r16 = Reflect.apply(r13, r1, [r16]);
            r17 = r16.scaledTextStyle;
            r16 = {fontSize: null, lineHeight: null};
            r16.fontSize = r15;
            r16.lineHeight = r10;
            r4 = Reflect.apply(r17, r1, [r16, r11]);
          case 333:
            r0 = 7;
            r6[r0] = r3;
            r0 = 8;
            r6[r0] = r15;
            r0 = 9;
            r6[r0] = r10;
            r0 = 10;
            r6[r0] = r11;
            r0 = 11;
            r6[r0] = r4;
            r9 = r4;
          case 371:
            r4 = r6[12];
            if (!(r4 === r3)) { block = 401; continue; }
            r4 = r6[13];
            if (!(r4 === r14)) { block = 401; continue; }
            r4 = r6[14];
            if (!(r4 === r11)) { block = 401; continue; }
            r10 = r6[15];
            block = 468; continue;
          case 401:
            r4 = r14;
            if (!(r4 == r2)) { block = 437; continue; }
            r15 = r12[6];
            r15 = Reflect.apply(r13, r1, [r15]);
            r16 = r15.systemFontMultiplierCap;
            r15 = 1;
            if (!r3) { block = 432; continue; }
            r15 = r11;
          case 432:
            r4 = Reflect.apply(r16, r1, [r15]);
          case 437:
            r0 = 12;
            r6[r0] = r3;
            r0 = 13;
            r6[r0] = r14;
            r0 = 14;
            r6[r0] = r11;
            r0 = 15;
            r6[r0] = r4;
            r10 = r4;
          case 468:
            r4 = r6[16];
            if (!(r4 === r7)) { block = 482; continue; }
            r11 = r6[17];
            block = 551; continue;
          case 482:
            r4 = r12[7];
            r4 = Reflect.apply(r13, r1, [r4]);
            r14 = r4.ANDROID_TEXT_METRICS;
            r4 = r7;
            if (r14 == r2) { block = 534; continue; }
            r12 = r12[7];
            r12 = Reflect.apply(r13, r1, [r12]);
            r13 = r12.ANDROID_TEXT_METRICS;
            r12 = [];
            r12[0] = r13;
            r12[1] = r7;
            r4 = r12;
          case 534:
            r0 = 16;
            r6[r0] = r7;
            r0 = 17;
            r6[r0] = r4;
            r11 = r4;
          case 551:
            r4 = r6[18];
            if (!(r4 === r11)) { block = 573; continue; }
            r4 = r6[19];
            if (!(r4 === r9)) { block = 573; continue; }
            r7 = r6[20];
            block = 619; continue;
          case 573:
            r4 = r11;
            if (r9 == r2) { block = 595; continue; }
            r12 = [];
            r12[0] = r11;
            r12[1] = r9;
            r4 = r12;
          case 595:
            r0 = 18;
            r6[r0] = r11;
            r0 = 19;
            r6[r0] = r9;
            r0 = 20;
            r6[r0] = r4;
            r7 = r4;
          case 619:
            r9 = arg2;
            r4 = r6[21];
            if (!(r4 === r10)) { block = 660; continue; }
            r4 = r6[22];
            if (!(r4 === r9)) { block = 660; continue; }
            r4 = r6[23];
            if (!(r4 === r8)) { block = 660; continue; }
            r4 = r6[24];
            if (!(r4 === r7)) { block = 660; continue; }
            r4 = r6[25];
            block = 755; continue;
          case 660:
            r11 = r5[3];
            r12 = r11.jsx;
            r5 = r5[2];
            r11 = r5.TextInput;
            r5 = {ref: null};
            r5.ref = r9;
            r20 = r5;
            r19 = r8;
            r13 = H.spread(r20, r19);
            H.own(r5, "maxFontSizeMultiplier", r10);
            H.own(r5, "style", r7);
            r5 = Reflect.apply(r12, r1, [r11, r5]);
            r0 = 21;
            r6[r0] = r10;
            r0 = 22;
            r6[r0] = r9;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r7;
            r0 = 25;
            r6[r0] = r5;
            r4 = r5;
          case 755:
            return r4;
        }
      }
    }, env);
  }

  return make1283(void 0);
};
