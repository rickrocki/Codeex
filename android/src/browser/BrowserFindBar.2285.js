// Metro 2285 · BrowserFindBar
module.exports = function(H) {
  // F2286
  function make2286(env) {
    return H.capture(function module2285(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_FIND_OPTIONS = void 0;
      exports.default = make16059(scope);
      exports.useBrowserFind = make16058(scope);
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
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = {caseSensitive: false, wholeWord: false};
      exports.DEFAULT_FIND_OPTIONS = value16;
      scope[8] = value16;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {bar: null, count: null, flip: null};
      const value18 = {paddingBottom: 6};
      value17.bar = value18;
      const value19 = {fontSize: 13, maxWidth: 84, fontVariant: null};
      const value20 = ["tabular-nums"];
      value19.fontVariant = value20;
      value17.count = value19;
      const value21 = {transform: null};
      const value22 = [];
      const value23 = {rotate: "180deg"};
      value22[0] = value23;
      value21.transform = value22;
      value17.flip = value21;
      const value24 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[9] = value24;
      return void 0;
    }, env);
  }

  // F16058 · useBrowserFind
  function make16058(env) {
    return H.capture(function useBrowserFind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r4 = H.scope(null);
            r5 = arg1;
            r4[0] = r5;
            r8 = r7[0];
            r6 = r7[1];
            r6 = r6[8];
            r2 = void 0;
            r6 = Reflect.apply(r8, r2, [r6]);
            r6 = r6.c;
            r0 = 15;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = r7[2];
            r8 = r7.useState;
            r1 = false;
            r9 = Reflect.apply(r8, r2, [r1]);
            r11 = r9;
            r8 = H.begin(r11);
            r9 = r11;
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r9 = r8;
            r1 = r9 === r2;
            r9 = void 0;
            if (r1) { block = 92; continue; }
            r9 = r10;
          case 92:
            r10 = void 0;
            if (r1) { block = 122; continue; }
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r12 = r8;
            r3 = r12 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 122; continue; }
            r10 = r11;
            r1 = r3;
          case 122:
            r4[1] = r10;
            if (r1) { block = 132; continue; }
            H.close(r8, false);
          case 132:
            r8 = r7.useState;
            r7 = "";
            r8 = Reflect.apply(r8, r2, [r7]);
            r11 = r8;
            r7 = H.begin(r11);
            r8 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r8 = r7;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 174; continue; }
            r8 = r10;
          case 174:
            r4[2] = r8;
            r10 = void 0;
            if (r1) { block = 208; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r3 = r12 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 208; continue; }
            r10 = r11;
            r1 = r3;
          case 208:
            r4[3] = r10;
            if (r1) { block = 218; continue; }
            H.close(r7, false);
          case 218:
            r11 = r6[0];
            r7 = globalThis;
            r12 = H.globalValue("Symbol");
            r10 = r12.for;
            r13 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r12, [r13]);
            if (r11 === r10) { block = 254; continue; }
            r12 = r6[0];
            block = 268; continue;
          case 254:
            r10 = make26513(r4);
            r0 = 0;
            r6[r0] = r10;
            r12 = r10;
          case 268:
            r4[4] = r12;
            r10 = r6[1];
            r11 = H.globalValue("Symbol");
            r7 = r11.for;
            r7 = Reflect.apply(r7, r11, [r13]);
            if (r10 === r7) { block = 302; continue; }
            r13 = r6[1];
            block = 317; continue;
          case 302:
            r7 = make26514(r4);
            r0 = 1;
            r6[r0] = r7;
            r13 = r7;
          case 317:
            r7 = r6[2];
            if (!(r7 === r5)) { block = 331; continue; }
            r10 = r6[3];
            block = 353; continue;
          case 331:
            r7 = make26515(r4);
            r0 = 2;
            r6[r0] = r5;
            r0 = 3;
            r6[r0] = r7;
            r10 = r7;
          case 353:
            r7 = r6[4];
            if (!(r7 === r5)) { block = 367; continue; }
            r11 = r6[5];
            block = 389; continue;
          case 367:
            r7 = make26516(r4);
            r0 = 4;
            r6[r0] = r5;
            r0 = 5;
            r6[r0] = r7;
            r11 = r7;
          case 389:
            r7 = r6[6];
            if (!(r7 === r8)) { block = 411; continue; }
            r7 = r6[7];
            if (!(r7 === r5)) { block = 411; continue; }
            r7 = r6[8];
            block = 440; continue;
          case 411:
            r4 = make26517(r4);
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r5;
            r0 = 8;
            r6[r0] = r4;
            r7 = r4;
          case 440:
            r4 = r6[9];
            if (!(r4 === r11)) { block = 486; continue; }
            r4 = r6[10];
            if (!(r4 === r10)) { block = 486; continue; }
            r4 = r6[11];
            if (!(r4 === r9)) { block = 486; continue; }
            r4 = r6[12];
            if (!(r4 === r8)) { block = 486; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 486; continue; }
            r4 = r6[14];
            block = 569; continue;
          case 486:
            r5 = {open: null, query: null, start: null, close: null, reset: null, change: null, step: null};
            r5.open = r9;
            r5.query = r8;
            r5.start = r13;
            r5.close = r10;
            r5.reset = r12;
            r5.change = r11;
            r5.step = r7;
            r0 = 9;
            r6[r0] = r11;
            r0 = 10;
            r6[r0] = r10;
            r0 = 11;
            r6[r0] = r9;
            r0 = 12;
            r6[r0] = r8;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r5;
            r4 = r5;
          case 569:
            return r4;
        }
      }
    }, env);
  }

  // F16059 · BrowserFindBar
  function make16059(env) {
    return H.capture(function BrowserFindBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = H.scope(null);
            r9 = arg1;
            r22 = r7[0];
            r21 = r7[1];
            r8 = r21[8];
            r2 = void 0;
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.c;
            r0 = 135;
            r8 = Reflect.apply(r8, r2, [r0]);
            r31 = r9.query;
            r6[0] = r31;
            r11 = r9.result;
            r26 = r9.onChange;
            r6[1] = r26;
            r16 = r9.onStep;
            r6[2] = r16;
            r19 = r9.onClose;
            r6[3] = r19;
            r9 = r21[9];
            r9 = Reflect.apply(r22, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r9 = r9.colors;
            r10 = r21[10];
            r10 = Reflect.apply(r22, r2, [r10]);
            r10 = r10.useT;
            r20 = Reflect.apply(r10, r2, []);
            r12 = r7[2];
            r14 = r12.useState;
            r10 = r7[8];
            r13 = r10.caseSensitive;
            r13 = Reflect.apply(r14, r2, [r13]);
            r17 = r13;
            r14 = H.begin(r17);
            r13 = r17;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r13 = r14;
            r3 = r13 === r2;
            r13 = void 0;
            if (r3) { block = 183; continue; }
            r13 = r15;
          case 183:
            r6[4] = r13;
            r15 = void 0;
            if (r3) { block = 217; continue; }
            step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
            r18 = r14;
            r4 = r18 === r2;
            r15 = void 0;
            r3 = r4;
            if (r4) { block = 217; continue; }
            r15 = r17;
            r3 = r4;
          case 217:
            r6[5] = r15;
            if (r3) { block = 227; continue; }
            H.close(r14, false);
          case 227:
            r12 = r12.useState;
            r10 = r10.wholeWord;
            r10 = Reflect.apply(r12, r2, [r10]);
            r15 = r10;
            r12 = H.begin(r15);
            r10 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r10 = r12;
            r3 = r10 === r2;
            r10 = void 0;
            if (r3) { block = 271; continue; }
            r10 = r14;
          case 271:
            r6[6] = r10;
            r14 = void 0;
            if (r3) { block = 305; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r17 = r12;
            r4 = r17 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 305; continue; }
            r14 = r15;
            r3 = r4;
          case 305:
            r6[7] = r14;
            if (r3) { block = 315; continue; }
            H.close(r12, false);
          case 315:
            r12 = r8[0];
            if (!(r12 === r13)) { block = 337; continue; }
            r12 = r8[1];
            if (!(r12 === r10)) { block = 337; continue; }
            r15 = r8[2];
            block = 374; continue;
          case 337:
            r12 = {caseSensitive: null, wholeWord: null};
            r12.caseSensitive = r13;
            r12.wholeWord = r10;
            r0 = 0;
            r8[r0] = r13;
            r0 = 1;
            r8[r0] = r10;
            r0 = 2;
            r8[r0] = r12;
            r15 = r12;
          case 374:
            r6[8] = r15;
            r12 = r8[3];
            if (!(r12 === r31)) { block = 400; continue; }
            r12 = r8[4];
            if (!(r12 === r11)) { block = 400; continue; }
            r14 = r8[5];
            block = 518; continue;
          case 400:
            r12 = r31.trim;
            r12 = Reflect.apply(r12, r31, []);
            r17 = r12.length;
            r25 = "";
            r0 = 0;
            r12 = r25;
            if (r17 === r0) { block = 494; continue; }
            r3 = null;
            r4 = r11 == r3;
            r24 = void 0;
            if (r4) { block = 443; continue; }
            r24 = r11.index;
          case 443:
            if (!(r24 == r3)) { block = 449; continue; }
            r24 = 0;
          case 449:
            r4 = r11 == r3;
            r23 = void 0;
            if (r4) { block = 464; continue; }
            r23 = r11.matches;
          case 464:
            if (!(r23 == r3)) { block = 470; continue; }
            r23 = 0;
          case 470:
            r17 = globalThis;
            r17 = H.globalValue("HermesInternal");
            r18 = r17.concat;
            r17 = "/";
            r12 = Reflect.apply(r18, r25, [r24, r17, r23]);
          case 494:
            r0 = 3;
            r8[r0] = r31;
            r0 = 4;
            r8[r0] = r11;
            r0 = 5;
            r8[r0] = r12;
            r14 = r12;
          case 518:
            r12 = r8[6];
            if (!(r12 === r31)) { block = 532; continue; }
            r12 = r8[7];
            block = 558; continue;
          case 532:
            r17 = r31.trim;
            r17 = Reflect.apply(r17, r31, []);
            r0 = 6;
            r8[r0] = r31;
            r0 = 7;
            r8[r0] = r17;
            r12 = r17;
          case 558:
            r12 = r12.length;
            r0 = 0;
            r3 = r12 === r0;
            if (r3) { block = 594; continue; }
            r4 = null;
            r4 = r11 !== r4;
            if (!r4) { block = 591; continue; }
            r11 = r11.matches;
            r4 = r11 === r0;
          case 591:
            r3 = r4;
          case 594:
            r11 = r8[8];
            if (!(r11 === r13)) { block = 632; continue; }
            r11 = r8[9];
            if (!(r11 === r26)) { block = 632; continue; }
            r11 = r8[10];
            if (!(r11 === r15)) { block = 632; continue; }
            r11 = r8[11];
            if (!(r11 === r31)) { block = 632; continue; }
            r23 = r8[12];
            block = 675; continue;
          case 632:
            r11 = make26518(r6);
            r1 = 8;
            r8[r1] = r13;
            r1 = 9;
            r8[r1] = r26;
            r1 = 10;
            r8[r1] = r15;
            r1 = 11;
            r8[r1] = r31;
            r1 = 12;
            r8[r1] = r11;
            r23 = r11;
          case 675:
            r11 = r8[13];
            if (!(r11 === r26)) { block = 713; continue; }
            r11 = r8[14];
            if (!(r11 === r15)) { block = 713; continue; }
            r11 = r8[15];
            if (!(r11 === r31)) { block = 713; continue; }
            r11 = r8[16];
            if (!(r11 === r10)) { block = 713; continue; }
            r11 = r8[17];
            block = 756; continue;
          case 713:
            r12 = make26519(r6);
            r1 = 13;
            r8[r1] = r26;
            r1 = 14;
            r8[r1] = r15;
            r1 = 15;
            r8[r1] = r31;
            r1 = 16;
            r8[r1] = r10;
            r1 = 17;
            r8[r1] = r12;
            r11 = r12;
          case 756:
            r17 = r8[18];
            r12 = globalThis;
            r24 = H.globalValue("Symbol");
            r18 = r24.for;
            r12 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r18, r24, [r12]);
            if (r17 === r12) { block = 792; continue; }
            r17 = r8[18];
            block = 844; continue;
          case 792:
            r12 = r21[11];
            r12 = Reflect.apply(r22, r2, [r12]);
            r12 = r12.styles;
            r18 = r12.addressBar;
            r12 = [];
            r12[0] = r18;
            r18 = r7[9];
            r18 = r18.bar;
            r12[1] = r18;
            r1 = 18;
            r8[r1] = r12;
            r17 = r12;
          case 844:
            r18 = r8[19];
            r12 = r9.inputBg;
            if (!(r18 === r12)) { block = 864; continue; }
            r24 = r8[20];
            block = 935; continue;
          case 864:
            r12 = r21[11];
            r12 = Reflect.apply(r22, r2, [r12]);
            r12 = r12.styles;
            r18 = r12.addressField;
            r12 = [];
            r12[0] = r18;
            r18 = {backgroundColor: null};
            r25 = r9.inputBg;
            r18.backgroundColor = r25;
            r12[1] = r18;
            r18 = r9.inputBg;
            r1 = 19;
            r8[r1] = r18;
            r1 = 20;
            r8[r1] = r12;
            r24 = r12;
          case 935:
            r18 = r8[21];
            r12 = r9.textSecondary;
            if (!(r18 === r12)) { block = 954; continue; }
            r18 = r8[22];
            block = 1025; continue;
          case 954:
            r12 = r7[7];
            r27 = r12.jsx;
            r12 = r21[12];
            r12 = Reflect.apply(r22, r2, [r12]);
            r25 = r12.IconSearchOutline14;
            r12 = {size: 16, color: null};
            r28 = r9.textSecondary;
            r12.color = r28;
            r12 = Reflect.apply(r27, r2, [r25, r12]);
            r25 = r9.textSecondary;
            r1 = 21;
            r8[r1] = r25;
            r1 = 22;
            r8[r1] = r12;
            r18 = r12;
          case 1025:
            r25 = r8[23];
            r12 = r9.text;
            if (!(r25 === r12)) { block = 1044; continue; }
            r25 = r8[24];
            block = 1113; continue;
          case 1044:
            r12 = r21[11];
            r12 = Reflect.apply(r22, r2, [r12]);
            r12 = r12.styles;
            r27 = r12.addressInput;
            r12 = [];
            r12[0] = r27;
            r27 = {color: null};
            r28 = r9.text;
            r27.color = r28;
            r12[1] = r27;
            r27 = r9.text;
            r1 = 23;
            r8[r1] = r27;
            r1 = 24;
            r8[r1] = r12;
            r25 = r12;
          case 1113:
            r12 = r8[25];
            if (!(r12 === r26)) { block = 1135; continue; }
            r12 = r8[26];
            if (!(r12 === r15)) { block = 1135; continue; }
            r30 = r8[27];
            block = 1164; continue;
          case 1135:
            r12 = make26520(r6);
            r1 = 25;
            r8[r1] = r26;
            r1 = 26;
            r8[r1] = r15;
            r1 = 27;
            r8[r1] = r12;
            r30 = r12;
          case 1164:
            r12 = r8[28];
            if (!(r12 === r16)) { block = 1186; continue; }
            r12 = r8[29];
            if (!(r12 === r15)) { block = 1186; continue; }
            r29 = r8[30];
            block = 1215; continue;
          case 1186:
            r12 = make26521(r6);
            r1 = 28;
            r8[r1] = r16;
            r1 = 29;
            r8[r1] = r15;
            r1 = 30;
            r8[r1] = r12;
            r29 = r12;
          case 1215:
            r12 = r8[31];
            if (!(r12 === r20)) { block = 1229; continue; }
            r28 = r8[32];
            block = 1255; continue;
          case 1229:
            r12 = "browser.find.placeholder";
            r12 = Reflect.apply(r20, r2, [r12]);
            r1 = 31;
            r8[r1] = r20;
            r1 = 32;
            r8[r1] = r12;
            r28 = r12;
          case 1255:
            r34 = r9.placeholder;
            r12 = r8[33];
            if (!(r12 === r20)) { block = 1274; continue; }
            r27 = r8[34];
            block = 1300; continue;
          case 1274:
            r12 = "browser.find.placeholder";
            r12 = Reflect.apply(r20, r2, [r12]);
            r1 = 33;
            r8[r1] = r20;
            r1 = 34;
            r8[r1] = r12;
            r27 = r12;
          case 1300:
            r26 = r8[35];
            r12 = r9.placeholder;
            if (!(r26 === r12)) { block = 1370; continue; }
            r12 = r8[36];
            if (!(r12 === r31)) { block = 1370; continue; }
            r12 = r8[37];
            if (!(r12 === r30)) { block = 1370; continue; }
            r12 = r8[38];
            if (!(r12 === r29)) { block = 1370; continue; }
            r12 = r8[39];
            if (!(r12 === r28)) { block = 1370; continue; }
            r12 = r8[40];
            if (!(r12 === r27)) { block = 1370; continue; }
            r12 = r8[41];
            if (!(r12 === r25)) { block = 1370; continue; }
            r26 = r8[42];
            block = 1496; continue;
          case 1370:
            r12 = r7[7];
            r33 = r12.jsx;
            r12 = r7[5];
            r32 = r12.default;
            r12 = {style: null, value: null, onChangeText: null, onSubmitEditing: null, placeholder: null, placeholderTextColor: null, accessibilityLabel: null, autoFocus: true, autoCapitalize: "none", autoCorrect: false, spellCheck: false, returnKeyType: "search"};
            r12.style = r25;
            r12.value = r31;
            r12.onChangeText = r30;
            r12.onSubmitEditing = r29;
            r12.placeholder = r28;
            r12.placeholderTextColor = r34;
            r12.accessibilityLabel = r27;
            r12 = Reflect.apply(r33, r2, [r32, r12]);
            r32 = r9.placeholder;
            r1 = 35;
            r8[r1] = r32;
            r1 = 36;
            r8[r1] = r31;
            r1 = 37;
            r8[r1] = r30;
            r1 = 38;
            r8[r1] = r29;
            r1 = 39;
            r8[r1] = r28;
            r1 = 40;
            r8[r1] = r27;
            r1 = 41;
            r8[r1] = r25;
            r1 = 42;
            r8[r1] = r12;
            r26 = r12;
          case 1496:
            r25 = r8[43];
            r12 = r9.textMuted;
            if (!(r25 === r12)) { block = 1523; continue; }
            r12 = r8[44];
            if (!(r12 === r14)) { block = 1523; continue; }
            r25 = r8[45];
            block = 1644; continue;
          case 1523:
            r12 = r14.length;
            r4 = r12 > r0;
            r12 = null;
            if (!r4) { block = 1615; continue; }
            r27 = r7[7];
            r29 = r27.jsx;
            r27 = r7[4];
            r28 = r27.default;
            r27 = {numberOfLines: 1, style: null, children: null};
            r30 = r7[9];
            r31 = r30.count;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r9.textMuted;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r27.children = r14;
            r12 = Reflect.apply(r29, r2, [r28, r27]);
          case 1615:
            r27 = r9.textMuted;
            r0 = 43;
            r8[r0] = r27;
            r0 = 44;
            r8[r0] = r14;
            r0 = 45;
            r8[r0] = r12;
            r25 = r12;
          case 1644:
            r12 = r8[46];
            if (!(r12 === r26)) { block = 1682; continue; }
            r12 = r8[47];
            if (!(r12 === r25)) { block = 1682; continue; }
            r12 = r8[48];
            if (!(r12 === r24)) { block = 1682; continue; }
            r12 = r8[49];
            if (!(r12 === r18)) { block = 1682; continue; }
            r14 = r8[50];
            block = 1774; continue;
          case 1682:
            r12 = r7[7];
            r28 = r12.jsxs;
            r12 = r7[3];
            r27 = r12.View;
            r12 = {style: null, children: null};
            r12.style = r24;
            r29 = [];
            r29[0] = r18;
            r29[1] = r26;
            r29[2] = r25;
            r12.children = r29;
            r12 = Reflect.apply(r28, r2, [r27, r12]);
            r0 = 46;
            r8[r0] = r26;
            r0 = 47;
            r8[r0] = r25;
            r0 = 48;
            r8[r0] = r24;
            r0 = 49;
            r8[r0] = r18;
            r0 = 50;
            r8[r0] = r12;
            r14 = r12;
          case 1774:
            r12 = r8[51];
            if (!(r12 === r13)) { block = 1802; continue; }
            r18 = r8[52];
            r12 = r9.searchHit;
            if (!(r18 === r12)) { block = 1802; continue; }
            r18 = r8[53];
            block = 1857; continue;
          case 1802:
            r12 = r13;
            if (!r12) { block = 1827; continue; }
            r24 = {backgroundColor: null};
            r25 = r9.searchHit;
            r24.backgroundColor = r25;
            r12 = r24;
          case 1827:
            r0 = 51;
            r8[r0] = r13;
            r24 = r9.searchHit;
            r0 = 52;
            r8[r0] = r24;
            r0 = 53;
            r8[r0] = r12;
            r18 = r12;
          case 1857:
            r12 = r8[54];
            if (!(r12 === r18)) { block = 1871; continue; }
            r27 = r8[55];
            block = 1920; continue;
          case 1871:
            r12 = r21[11];
            r12 = Reflect.apply(r22, r2, [r12]);
            r12 = r12.styles;
            r24 = r12.findOption;
            r12 = [];
            r12[0] = r24;
            r12[1] = r18;
            r0 = 54;
            r8[r0] = r18;
            r0 = 55;
            r8[r0] = r12;
            r27 = r12;
          case 1920:
            r12 = r8[56];
            if (!(r12 === r13)) { block = 1934; continue; }
            r26 = r8[57];
            block = 1961; continue;
          case 1934:
            r12 = {selected: null};
            r12.selected = r13;
            r0 = 56;
            r8[r0] = r13;
            r0 = 57;
            r8[r0] = r12;
            r26 = r12;
          case 1961:
            r12 = r8[58];
            if (!(r12 === r20)) { block = 1975; continue; }
            r25 = r8[59];
            block = 2001; continue;
          case 1975:
            r12 = "browser.find.caseSensitive";
            r12 = Reflect.apply(r20, r2, [r12]);
            r0 = 58;
            r8[r0] = r20;
            r0 = 59;
            r8[r0] = r12;
            r25 = r12;
          case 2001:
            if (r13) { block = 2011; continue; }
            r28 = r9.textMuted;
            block = 2016; continue;
          case 2011:
            r28 = r9.primary;
          case 2016:
            r12 = "400";
            r18 = r12;
            if (!r13) { block = 2034; continue; }
            r18 = "600";
          case 2034:
            r13 = r8[60];
            if (!(r13 === r28)) { block = 2056; continue; }
            r13 = r8[61];
            if (!(r13 === r18)) { block = 2056; continue; }
            r24 = r8[62];
            block = 2164; continue;
          case 2056:
            r13 = r7[7];
            r30 = r13.jsx;
            r13 = r7[4];
            r29 = r13.default;
            r13 = {style: null, children: "Aa"};
            r31 = r21[11];
            r31 = Reflect.apply(r22, r2, [r31]);
            r31 = r31.styles;
            r32 = r31.findOptionText;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null, fontWeight: null};
            r32.color = r28;
            r32.fontWeight = r18;
            r31[1] = r32;
            r13.style = r31;
            r13 = Reflect.apply(r30, r2, [r29, r13]);
            r0 = 60;
            r8[r0] = r28;
            r0 = 61;
            r8[r0] = r18;
            r0 = 62;
            r8[r0] = r13;
            r24 = r13;
          case 2164:
            r13 = r8[63];
            if (!(r13 === r27)) { block = 2210; continue; }
            r13 = r8[64];
            if (!(r13 === r26)) { block = 2210; continue; }
            r13 = r8[65];
            if (!(r13 === r25)) { block = 2210; continue; }
            r13 = r8[66];
            if (!(r13 === r24)) { block = 2210; continue; }
            r13 = r8[67];
            if (!(r13 === r23)) { block = 2210; continue; }
            r13 = r8[68];
            block = 2309; continue;
          case 2210:
            r18 = r7[7];
            r29 = r18.jsx;
            r18 = r7[6];
            r28 = r18.default;
            r18 = {hitSlop: 8, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, onPress: null, children: null};
            r18.style = r27;
            r18.accessibilityState = r26;
            r18.accessibilityLabel = r25;
            r18.onPress = r23;
            r18.children = r24;
            r18 = Reflect.apply(r29, r2, [r28, r18]);
            r0 = 63;
            r8[r0] = r27;
            r0 = 64;
            r8[r0] = r26;
            r0 = 65;
            r8[r0] = r25;
            r0 = 66;
            r8[r0] = r24;
            r0 = 67;
            r8[r0] = r23;
            r0 = 68;
            r8[r0] = r18;
            r13 = r18;
          case 2309:
            r23 = r8[69];
            r18 = r9.searchHit;
            if (!(r23 === r18)) { block = 2337; continue; }
            r18 = r8[70];
            if (!(r18 === r10)) { block = 2337; continue; }
            r23 = r8[71];
            block = 2392; continue;
          case 2337:
            r18 = r10;
            if (!r18) { block = 2362; continue; }
            r24 = {backgroundColor: null};
            r25 = r9.searchHit;
            r24.backgroundColor = r25;
            r18 = r24;
          case 2362:
            r24 = r9.searchHit;
            r0 = 69;
            r8[r0] = r24;
            r0 = 70;
            r8[r0] = r10;
            r0 = 71;
            r8[r0] = r18;
            r23 = r18;
          case 2392:
            r18 = r8[72];
            if (!(r18 === r23)) { block = 2406; continue; }
            r25 = r8[73];
            block = 2455; continue;
          case 2406:
            r18 = r21[11];
            r18 = Reflect.apply(r22, r2, [r18]);
            r18 = r18.styles;
            r24 = r18.findOption;
            r18 = [];
            r18[0] = r24;
            r18[1] = r23;
            r0 = 72;
            r8[r0] = r23;
            r0 = 73;
            r8[r0] = r18;
            r25 = r18;
          case 2455:
            r18 = r8[74];
            if (!(r18 === r10)) { block = 2469; continue; }
            r24 = r8[75];
            block = 2496; continue;
          case 2469:
            r18 = {selected: null};
            r18.selected = r10;
            r0 = 74;
            r8[r0] = r10;
            r0 = 75;
            r8[r0] = r18;
            r24 = r18;
          case 2496:
            r18 = r8[76];
            if (!(r18 === r20)) { block = 2510; continue; }
            r23 = r8[77];
            block = 2536; continue;
          case 2510:
            r18 = "browser.find.wholeWord";
            r18 = Reflect.apply(r20, r2, [r18]);
            r0 = 76;
            r8[r0] = r20;
            r0 = 77;
            r8[r0] = r18;
            r23 = r18;
          case 2536:
            if (r10) { block = 2546; continue; }
            r26 = r9.textMuted;
            block = 2551; continue;
          case 2546:
            r26 = r9.primary;
          case 2551:
            if (!r10) { block = 2560; continue; }
            r12 = "600";
          case 2560:
            r10 = r8[78];
            if (!(r10 === r26)) { block = 2582; continue; }
            r10 = r8[79];
            if (!(r10 === r12)) { block = 2582; continue; }
            r18 = r8[80];
            block = 2690; continue;
          case 2582:
            r10 = r7[7];
            r28 = r10.jsx;
            r10 = r7[4];
            r27 = r10.default;
            r10 = {style: null, children: "ab"};
            r29 = r21[11];
            r29 = Reflect.apply(r22, r2, [r29]);
            r29 = r29.styles;
            r30 = r29.findOptionText;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null, fontWeight: null};
            r30.color = r26;
            r30.fontWeight = r12;
            r29[1] = r30;
            r10.style = r29;
            r10 = Reflect.apply(r28, r2, [r27, r10]);
            r0 = 78;
            r8[r0] = r26;
            r0 = 79;
            r8[r0] = r12;
            r0 = 80;
            r8[r0] = r10;
            r18 = r10;
          case 2690:
            r10 = r8[81];
            if (!(r10 === r25)) { block = 2736; continue; }
            r10 = r8[82];
            if (!(r10 === r24)) { block = 2736; continue; }
            r10 = r8[83];
            if (!(r10 === r23)) { block = 2736; continue; }
            r10 = r8[84];
            if (!(r10 === r18)) { block = 2736; continue; }
            r10 = r8[85];
            if (!(r10 === r11)) { block = 2736; continue; }
            r12 = r8[86];
            block = 2835; continue;
          case 2736:
            r10 = r7[7];
            r27 = r10.jsx;
            r10 = r7[6];
            r26 = r10.default;
            r10 = {hitSlop: 8, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, onPress: null, children: null};
            r10.style = r25;
            r10.accessibilityState = r24;
            r10.accessibilityLabel = r23;
            r10.onPress = r11;
            r10.children = r18;
            r10 = Reflect.apply(r27, r2, [r26, r10]);
            r0 = 81;
            r8[r0] = r25;
            r0 = 82;
            r8[r0] = r24;
            r0 = 83;
            r8[r0] = r23;
            r0 = 84;
            r8[r0] = r18;
            r0 = 85;
            r8[r0] = r11;
            r0 = 86;
            r8[r0] = r10;
            r12 = r10;
          case 2835:
            r10 = r8[87];
            if (!(r10 === r20)) { block = 2849; continue; }
            r25 = r8[88];
            block = 2875; continue;
          case 2849:
            r10 = "browser.find.prev";
            r10 = Reflect.apply(r20, r2, [r10]);
            r0 = 87;
            r8[r0] = r20;
            r0 = 88;
            r8[r0] = r10;
            r25 = r10;
          case 2875:
            r10 = r8[89];
            if (!(r10 === r3)) { block = 2889; continue; }
            r24 = r8[90];
            block = 2916; continue;
          case 2889:
            r10 = {disabled: null};
            r10.disabled = r3;
            r0 = 89;
            r8[r0] = r3;
            r0 = 90;
            r8[r0] = r10;
            r24 = r10;
          case 2916:
            r10 = r8[91];
            if (!(r10 === r16)) { block = 2938; continue; }
            r10 = r8[92];
            if (!(r10 === r15)) { block = 2938; continue; }
            r23 = r8[93];
            block = 2967; continue;
          case 2938:
            r10 = make26522(r6);
            r0 = 91;
            r8[r0] = r16;
            r0 = 92;
            r8[r0] = r15;
            r0 = 93;
            r8[r0] = r10;
            r23 = r10;
          case 2967:
            if (r3) { block = 2977; continue; }
            r11 = r9.text;
            block = 2982; continue;
          case 2977:
            r11 = r9.textMuted;
          case 2982:
            r10 = r8[94];
            if (!(r10 === r11)) { block = 2996; continue; }
            r18 = r8[95];
            block = 3101; continue;
          case 2996:
            r28 = r7[7];
            r27 = r28.jsx;
            r10 = r7[3];
            r26 = r10.View;
            r10 = {style: null, children: null};
            r29 = r7[9];
            r29 = r29.flip;
            r10.style = r29;
            r30 = r28.jsx;
            r28 = r21[12];
            r28 = Reflect.apply(r22, r2, [r28]);
            r29 = r28.IconChevronDownOutline14;
            r28 = {size: 16, color: null};
            r28.color = r11;
            r28 = Reflect.apply(r30, r2, [r29, r28]);
            r10.children = r28;
            r10 = Reflect.apply(r27, r2, [r26, r10]);
            r0 = 94;
            r8[r0] = r11;
            r0 = 95;
            r8[r0] = r10;
            r18 = r10;
          case 3101:
            r10 = r8[96];
            if (!(r10 === r3)) { block = 3150; continue; }
            r10 = r8[97];
            if (!(r10 === r25)) { block = 3150; continue; }
            r10 = r8[98];
            if (!(r10 === r24)) { block = 3150; continue; }
            r10 = r8[99];
            if (!(r10 === r23)) { block = 3150; continue; }
            r10 = r8[100];
            if (!(r10 === r18)) { block = 3150; continue; }
            r11 = r8[101];
            block = 3273; continue;
          case 3150:
            r10 = r7[7];
            r27 = r10.jsx;
            r10 = r7[6];
            r26 = r10.default;
            r10 = {hitSlop: 8, style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, children: null};
            r28 = r21[11];
            r28 = Reflect.apply(r22, r2, [r28]);
            r28 = r28.styles;
            r28 = r28.addressAction;
            r10.style = r28;
            r10.accessibilityLabel = r25;
            r10.accessibilityState = r24;
            r10.disabled = r3;
            r10.onPress = r23;
            r10.children = r18;
            r10 = Reflect.apply(r27, r2, [r26, r10]);
            r0 = 96;
            r8[r0] = r3;
            r0 = 97;
            r8[r0] = r25;
            r0 = 98;
            r8[r0] = r24;
            r0 = 99;
            r8[r0] = r23;
            r0 = 100;
            r8[r0] = r18;
            r0 = 101;
            r8[r0] = r10;
            r11 = r10;
          case 3273:
            r10 = r8[102];
            if (!(r10 === r20)) { block = 3287; continue; }
            r25 = r8[103];
            block = 3313; continue;
          case 3287:
            r10 = "browser.find.next";
            r10 = Reflect.apply(r20, r2, [r10]);
            r0 = 102;
            r8[r0] = r20;
            r0 = 103;
            r8[r0] = r10;
            r25 = r10;
          case 3313:
            r10 = r8[104];
            if (!(r10 === r3)) { block = 3327; continue; }
            r24 = r8[105];
            block = 3354; continue;
          case 3327:
            r10 = {disabled: null};
            r10.disabled = r3;
            r0 = 104;
            r8[r0] = r3;
            r0 = 105;
            r8[r0] = r10;
            r24 = r10;
          case 3354:
            r10 = r8[106];
            if (!(r10 === r16)) { block = 3376; continue; }
            r10 = r8[107];
            if (!(r10 === r15)) { block = 3376; continue; }
            r23 = r8[108];
            block = 3405; continue;
          case 3376:
            r10 = make26523(r6);
            r0 = 106;
            r8[r0] = r16;
            r0 = 107;
            r8[r0] = r15;
            r0 = 108;
            r8[r0] = r10;
            r23 = r10;
          case 3405:
            if (r3) { block = 3415; continue; }
            r16 = r9.text;
            block = 3420; continue;
          case 3415:
            r16 = r9.textMuted;
          case 3420:
            r10 = r8[109];
            if (!(r10 === r16)) { block = 3434; continue; }
            r18 = r8[110];
            block = 3495; continue;
          case 3434:
            r10 = r7[7];
            r27 = r10.jsx;
            r10 = r21[12];
            r10 = Reflect.apply(r22, r2, [r10]);
            r26 = r10.IconChevronDownOutline14;
            r10 = {size: 16, color: null};
            r10.color = r16;
            r10 = Reflect.apply(r27, r2, [r26, r10]);
            r0 = 109;
            r8[r0] = r16;
            r0 = 110;
            r8[r0] = r10;
            r18 = r10;
          case 3495:
            r10 = r8[111];
            if (!(r10 === r3)) { block = 3544; continue; }
            r10 = r8[112];
            if (!(r10 === r25)) { block = 3544; continue; }
            r10 = r8[113];
            if (!(r10 === r24)) { block = 3544; continue; }
            r10 = r8[114];
            if (!(r10 === r23)) { block = 3544; continue; }
            r10 = r8[115];
            if (!(r10 === r18)) { block = 3544; continue; }
            r10 = r8[116];
            block = 3667; continue;
          case 3544:
            r16 = r7[7];
            r27 = r16.jsx;
            r16 = r7[6];
            r26 = r16.default;
            r16 = {hitSlop: 8, style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, children: null};
            r28 = r21[11];
            r28 = Reflect.apply(r22, r2, [r28]);
            r28 = r28.styles;
            r28 = r28.addressAction;
            r16.style = r28;
            r16.accessibilityLabel = r25;
            r16.accessibilityState = r24;
            r16.disabled = r3;
            r16.onPress = r23;
            r16.children = r18;
            r16 = Reflect.apply(r27, r2, [r26, r16]);
            r0 = 111;
            r8[r0] = r3;
            r0 = 112;
            r8[r0] = r25;
            r0 = 113;
            r8[r0] = r24;
            r0 = 114;
            r8[r0] = r23;
            r0 = 115;
            r8[r0] = r18;
            r0 = 116;
            r8[r0] = r16;
            r10 = r16;
          case 3667:
            r16 = r8[117];
            if (!(r16 === r20)) { block = 3681; continue; }
            r18 = r8[118];
            block = 3707; continue;
          case 3681:
            r16 = "browser.find.close";
            r16 = Reflect.apply(r20, r2, [r16]);
            r0 = 117;
            r8[r0] = r20;
            r0 = 118;
            r8[r0] = r16;
            r18 = r16;
          case 3707:
            r16 = r8[119];
            if (!(r16 === r19)) { block = 3729; continue; }
            r16 = r8[120];
            if (!(r16 === r15)) { block = 3729; continue; }
            r16 = r8[121];
            block = 3758; continue;
          case 3729:
            r6 = make26524(r6);
            r0 = 119;
            r8[r0] = r19;
            r0 = 120;
            r8[r0] = r15;
            r0 = 121;
            r8[r0] = r6;
            r16 = r6;
          case 3758:
            r15 = r8[122];
            r6 = r9.text;
            if (!(r15 === r6)) { block = 3777; continue; }
            r15 = r8[123];
            block = 3848; continue;
          case 3777:
            r6 = r7[7];
            r20 = r6.jsx;
            r6 = r21[12];
            r6 = Reflect.apply(r22, r2, [r6]);
            r19 = r6.IconCloseOutline16;
            r6 = {size: 16, color: null};
            r23 = r9.text;
            r6.color = r23;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r9 = r9.text;
            r0 = 122;
            r8[r0] = r9;
            r0 = 123;
            r8[r0] = r6;
            r15 = r6;
          case 3848:
            r6 = r8[124];
            if (!(r6 === r18)) { block = 3878; continue; }
            r6 = r8[125];
            if (!(r6 === r16)) { block = 3878; continue; }
            r6 = r8[126];
            if (!(r6 === r15)) { block = 3878; continue; }
            r9 = r8[127];
            block = 3979; continue;
          case 3878:
            r6 = r7[7];
            r20 = r6.jsx;
            r6 = r7[6];
            r19 = r6.default;
            r6 = {hitSlop: 8, style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r21 = r21[11];
            r21 = Reflect.apply(r22, r2, [r21]);
            r21 = r21.styles;
            r21 = r21.addressAction;
            r6.style = r21;
            r6.accessibilityLabel = r18;
            r6.onPress = r16;
            r6.children = r15;
            r6 = Reflect.apply(r20, r2, [r19, r6]);
            r0 = 124;
            r8[r0] = r18;
            r0 = 125;
            r8[r0] = r16;
            r0 = 126;
            r8[r0] = r15;
            r0 = 127;
            r8[r0] = r6;
            r9 = r6;
          case 3979:
            r6 = r8[128];
            if (!(r6 === r14)) { block = 4033; continue; }
            r6 = r8[129];
            if (!(r6 === r13)) { block = 4033; continue; }
            r6 = r8[130];
            if (!(r6 === r12)) { block = 4033; continue; }
            r6 = r8[131];
            if (!(r6 === r11)) { block = 4033; continue; }
            r6 = r8[132];
            if (!(r6 === r10)) { block = 4033; continue; }
            r6 = r8[133];
            if (!(r6 === r9)) { block = 4033; continue; }
            r6 = r8[134];
            block = 4151; continue;
          case 4033:
            r15 = r7[7];
            r16 = r15.jsxs;
            r7 = r7[3];
            r15 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r17;
            r17 = [];
            r17[0] = r14;
            r17[1] = r13;
            r17[2] = r12;
            r17[3] = r11;
            r17[4] = r10;
            r17[5] = r9;
            r7.children = r17;
            r7 = Reflect.apply(r16, r2, [r15, r7]);
            r0 = 128;
            r8[r0] = r14;
            r0 = 129;
            r8[r0] = r13;
            r0 = 130;
            r8[r0] = r12;
            r0 = 131;
            r8[r0] = r11;
            r0 = 132;
            r8[r0] = r10;
            r0 = 133;
            r8[r0] = r9;
            r0 = 134;
            r8[r0] = r7;
            r6 = r7;
          case 4151:
            return r6;
        }
      }
    }, env);
  }

  // F26513 · t0
  function make26513(env) {
    return H.capture(function t0() {
      const value = env[1];
      value(false);
      const value2 = env[3];
      value2("");
      return void 0;
    }, env);
  }

  // F26514 · t1
  function make26514(env) {
    return H.capture(function t1() {
      const value = env[3];
      value("");
      const value2 = env[1];
      value2(true);
      return void 0;
    }, env);
  }

  // F26515 · t2
  function make26515(env) {
    return H.capture(function t2(arg1) {
      const value = env[4];
      value();
      const value2 = env[0];
      value2("", "next", arg1);
      return void 0;
    }, env);
  }

  // F26516 · t3
  function make26516(env) {
    return H.capture(function t3(arg1, arg2) {
      const value = env[3];
      value(arg1);
      const value2 = env[0];
      value2(arg1, "next", arg2);
      return void 0;
    }, env);
  }

  // F26517 · t4
  function make26517(env) {
    return H.capture(function t4(arg1, arg2) {
      const value = env[0];
      const value2 = env[2];
      value(value2, arg1, arg2);
      return void 0;
    }, env);
  }

  // F26518 · t4
  function make26518(env) {
    return H.capture(function t4() {
      const value = {};
      const value2 = env[8];
      H.spread(value, value2);
      const value3 = env[4];
      const value4 = !value3;
      H.own(value, "caseSensitive", value4);
      const value5 = env[5];
      const get_caseSensitive = value.caseSensitive;
      value5(get_caseSensitive);
      const value6 = env[1];
      const value7 = env[0];
      value6(value7, value);
      return void 0;
    }, env);
  }

  // F26519 · t5
  function make26519(env) {
    return H.capture(function t5() {
      const value = {};
      const value2 = env[8];
      H.spread(value, value2);
      const value3 = env[6];
      const value4 = !value3;
      H.own(value, "wholeWord", value4);
      const value5 = env[7];
      const get_wholeWord = value.wholeWord;
      value5(get_wholeWord);
      const value6 = env[1];
      const value7 = env[0];
      value6(value7, value);
      return void 0;
    }, env);
  }

  // F26520 · t10
  function make26520(env) {
    return H.capture(function t10(arg1) {
      const value = env[1];
      const value2 = env[8];
      return value(arg1, value2);
    }, env);
  }

  // F26521 · t11
  function make26521(env) {
    return H.capture(function t11() {
      const value = env[2];
      const value2 = env[8];
      return value("next", value2);
    }, env);
  }

  // F26522 · t36
  function make26522(env) {
    return H.capture(function t36() {
      const value = env[2];
      const value2 = env[8];
      return value("prev", value2);
    }, env);
  }

  // F26523 · t42
  function make26523(env) {
    return H.capture(function t42() {
      const value = env[2];
      const value2 = env[8];
      return value("next", value2);
    }, env);
  }

  // F26524 · t47
  function make26524(env) {
    return H.capture(function t47() {
      const value = env[3];
      const value2 = env[8];
      return value(value2);
    }, env);
  }

  return make2286(void 0);
};
