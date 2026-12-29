// Metro 1260 · markdownImageOccurrences
module.exports = function(H) {
  // F1261
  function make1261(env) {
    return H.capture(function module1260(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_markdownImageOccurrences = make9725(void 0);
      scope[0] = fn_markdownImageOccurrences;
      const fn_literalBlock = make9727(void 0);
      scope[1] = fn_literalBlock;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.imageMarkdown = make9728(void 0);
      exports.literalBlock = fn_literalBlock;
      exports.literalUserMarkdown = make9726(scope);
      exports.markdownImageOccurrences = fn_markdownImageOccurrences;
      return void 0;
    }, env);
  }

  // F9725 · markdownImageOccurrences
  function make9725(env) {
    return H.capture(function markdownImageOccurrences(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r34 = arg1;
            r16 = [];
            r17 = r34.length;
            r6 = 0;
            r7 = r6 < r17;
            r13 = null;
            r2 = 1;
            r5 = 2;
            r33 = "\n";
            r32 = "`";
            r31 = "$1";
            r30 = ">";
            r29 = ")";
            r28 = "";
            r27 = "'";
            r26 = "\"";
            r25 = "\\";
            r24 = "(";
            r23 = "<";
            r22 = "]";
            r21 = "[";
            r20 = "!";
            r19 = 0;
            r9 = true;
            r18 = null;
            if (!r7) { block = 1422; continue; }
          case 114:
            r38 = r19;
            r10 = r9;
            r17 = r18;
            r8 = r10;
            if (!r10) { block = 318; continue; }
            r35 = r34.indexOf;
            r37 = Reflect.apply(r35, r34, [r33, r38]);
            r36 = r34.slice;
            r35 = r37;
            if (!(r35 < r6)) { block = 160; continue; }
            r35 = r34.length;
          case 160:
            r39 = Reflect.apply(r36, r34, [r38, r35]);
            r36 = new RegExp("^ *(?:>\\s*)*(?:[-+*]\\s+|\\d+[.)]\\s+)?(`{3,}|~{3,})(.*)$", "");
            r35 = r36.exec;
            r39 = Reflect.apply(r35, r36, [r39]);
            if (!r39) { block = 310; continue; }
            if (!r17) { block = 248; continue; }
            r35 = r39[1];
            r36 = r35[0];
            r35 = r17.mark;
            if (!(r36 === r35)) { block = 310; continue; }
            r35 = r39[1];
            r36 = r35.length;
            r35 = r17.length;
            if (!(r36 >= r35)) { block = 310; continue; }
            r36 = r39[2];
            r35 = r36.trim;
            r35 = Reflect.apply(r35, r36, []);
            if (r35) { block = 310; continue; }
          case 248:
            r36 = null;
            if (r17) { block = 287; continue; }
            r35 = {mark: null, length: null};
            r40 = r39[1];
            r40 = r40[0];
            r35.mark = r40;
            r39 = r39[1];
            r39 = r39.length;
            r35.length = r39;
            r36 = r35;
          case 287:
            if (r37 < r6) { block = 297; continue; }
            r35 = r37 + r2;
            block = 302; continue;
          case 297:
            r35 = r34.length;
          case 302:
            r7 = r10;
            block = 1401; continue;
          case 310:
            r8 = false;
            if (r17) { block = 1377; continue; }
          case 318:
            r39 = r34[r38];
            if (r39 === r33) { block = 1366; continue; }
            r39 = r34[r38];
            if (r39 === r25) { block = 1354; continue; }
            r39 = r34[r38];
            if (r39 === r32) { block = 1141; continue; }
            r39 = r34[r38];
            if (!(r39 === r20)) { block = 1126; continue; }
            r39 = r38 + r2;
            r39 = r34[r39];
            if (!(r39 === r21)) { block = 1126; continue; }
            r39 = r38 + r5;
            r40 = r34.length;
            r11 = r39 < r40;
            r3 = r2;
            r40 = r39;
            r44 = r40;
            if (!r11) { block = 487; continue; }
          case 402:
            r39 = r34[r40];
            r4 = r3;
            r41 = r40;
            if (r39 === r25) { block = 461; continue; }
            r39 = r34[r41];
            r0 = r4;
            if (!(r39 === r21)) { block = 431; continue; }
            r0 = r4 + r2;
          case 431:
            r42 = r34[r41];
            r1 = r0;
            r39 = r41;
            if (!(r42 === r22)) { block = 468; continue; }
            r1 = r0 - r2;
            r39 = r41;
            r44 = r39;
            if (r1 === r6) { block = 487; continue; }
            block = 468; continue;
          case 461:
            r39 = r41 + r2;
            r1 = r4;
          case 468:
            r40 = r39 + r2;
            r39 = r34.length;
            r3 = r1;
            r44 = r40;
            if (r44 < r39) { block = 402; continue; }
          case 487:
            r39 = r44 + r2;
            r39 = r34[r39];
            if (!(r39 === r24)) { block = 1111; continue; }
            r42 = r44 + r5;
            r41 = new RegExp("\\s", "");
            r40 = r41.test;
            r39 = r34[r42];
            if (!(r39 == r13)) { block = 536; continue; }
            r39 = r28;
          case 536:
            r40 = Reflect.apply(r40, r41, [r39]);
            r39 = r42;
            if (!r40) { block = 622; continue; }
            r40 = r34.length;
            r41 = r42;
            r39 = r41;
            if (!(r39 < r40)) { block = 622; continue; }
          case 562:
            r42 = r41 + r2;
            r45 = new RegExp("\\s", "");
            r43 = r45.test;
            r40 = r34[r42];
            if (!(r40 == r13)) { block = 596; continue; }
            r40 = r28;
          case 596:
            r40 = Reflect.apply(r43, r45, [r40]);
            r39 = r42;
            if (!r40) { block = 622; continue; }
            r40 = r34.length;
            r41 = r42;
            r39 = r41;
            if (r39 < r40) { block = 562; continue; }
          case 622:
            r40 = r34[r39];
            r11 = r40 === r23;
            r45 = r39;
            if (!r11) { block = 640; continue; }
            r45 = r39 + r2;
          case 640:
            r39 = r34.length;
            r15 = r45 < r39;
            r3 = 0;
            r40 = r45;
            r43 = r40;
            if (!r15) { block = 820; continue; }
          case 663:
            r39 = r34[r40];
            r4 = r3;
            r41 = r40;
            if (r39 === r25) { block = 791; continue; }
            r42 = r34[r41];
            if (r11) { block = 728; continue; }
            r39 = r42 === r29;
            if (!r39) { block = 695; continue; }
            r39 = r4 === r6;
          case 695:
            if (r39) { block = 726; continue; }
            r48 = new RegExp("\\s", "");
            r47 = r48.test;
            r46 = r34[r41];
            r39 = Reflect.apply(r47, r48, [r46]);
          case 726:
            block = 732; continue;
          case 728:
            r39 = r42 === r30;
          case 732:
            r43 = r41;
            if (r39) { block = 820; continue; }
            r0 = r4;
            if (r11) { block = 759; continue; }
            r39 = r34[r41];
            r0 = r4;
            if (!(r39 === r24)) { block = 759; continue; }
            r0 = r4 + r2;
          case 759:
            r1 = r0;
            r39 = r41;
            if (r11) { block = 798; continue; }
            r42 = r34[r41];
            r1 = r0;
            r39 = r41;
            if (!(r42 === r29)) { block = 798; continue; }
            r1 = r0 - r2;
            r39 = r41;
            block = 798; continue;
          case 791:
            r39 = r41 + r2;
            r1 = r4;
          case 798:
            r40 = r39 + r2;
            r39 = r34.length;
            r3 = r1;
            r43 = r40;
            if (r43 < r39) { block = 663; continue; }
          case 820:
            r46 = r43;
            if (!r11) { block = 830; continue; }
            r46 = r43 + r2;
          case 830:
            r40 = r34.length;
            r39 = r46;
            if (!(r46 < r40)) { block = 954; continue; }
            r40 = r34[r46];
            r42 = r28;
            r41 = r46;
            r39 = r41;
            if (r40 === r33) { block = 954; continue; }
          case 859:
            r46 = r34[r41];
            r48 = r42;
            r40 = r41;
            if (r46 === r25) { block = 918; continue; }
            if (r48) { block = 902; continue; }
            r47 = r46;
            if (r46 === r26) { block = 912; continue; }
            r47 = r46;
            if (r47 === r27) { block = 912; continue; }
            r47 = r48;
            r39 = r40;
            if (r46 === r29) { block = 954; continue; }
            block = 912; continue;
          case 902:
            r47 = r48;
            if (!(r46 === r48)) { block = 912; continue; }
            r47 = r28;
          case 912:
            r46 = r40 + r2;
            block = 925; continue;
          case 918:
            r46 = r40 + r5;
            r47 = r48;
          case 925:
            r40 = r34.length;
            r39 = r46;
            if (!(r46 < r40)) { block = 954; continue; }
            r40 = r34[r46];
            r42 = r47;
            r41 = r46;
            r39 = r41;
            if (!(r40 === r33)) { block = 859; continue; }
          case 954:
            r40 = r34[r39];
            if (!(r40 === r29)) { block = 1096; continue; }
            if (r43 === r45) { block = 1096; continue; }
            if (!r11) { block = 983; continue; }
            r40 = r34[r43];
            if (!(r40 === r30)) { block = 1096; continue; }
          case 983:
            r41 = r16.push;
            r40 = {start: null, end: null, urlStart: null, urlEnd: null, url: null, alt: null};
            r40.start = r38;
            r39 = r39 + r2;
            r40.end = r39;
            r40.urlStart = r45;
            r40.urlEnd = r43;
            r42 = r34.slice;
            r45 = Reflect.apply(r42, r34, [r45, r43]);
            r43 = r45.replace;
            r42 = new RegExp("\\\\([()[\\]\\\\])", "g");
            r42 = Reflect.apply(r43, r45, [r42, r31]);
            r40.url = r42;
            r43 = r34.slice;
            r42 = r38 + r5;
            r42 = Reflect.apply(r43, r34, [r42, r44]);
            r40.alt = r42;
            r40 = Reflect.apply(r41, r16, [r40]);
            r35 = r39;
            r7 = r8;
            r36 = r17;
            block = 1401; continue;
          case 1096:
            r35 = r38 + r5;
            r7 = r8;
            r36 = r17;
            block = 1401; continue;
          case 1111:
            r35 = r38 + r5;
            r7 = r8;
            r36 = r17;
            block = 1401; continue;
          case 1126:
            r35 = r38 + r2;
            r7 = r8;
            r36 = r17;
            block = 1401; continue;
          case 1141:
            r40 = r38 + r2;
            r39 = r34[r40];
            r41 = r40;
            r40 = r41;
            if (!(r39 === r32)) { block = 1177; continue; }
          case 1159:
            r42 = r41 + r2;
            r39 = r34[r42];
            r41 = r42;
            r40 = r41;
            if (r39 === r32) { block = 1159; continue; }
          case 1177:
            r39 = r34.slice;
            r39 = Reflect.apply(r39, r34, [r38, r40]);
            r41 = r34.indexOf;
            r44 = Reflect.apply(r41, r34, [r39, r40]);
            r41 = r40;
            r40 = r44;
            if (!(r44 >= r6)) { block = 1312; continue; }
            r3 = r44 - r2;
            r42 = r34[r3];
            r43 = r44;
            if (r42 === r32) { block = 1247; continue; }
            r42 = r39.length;
            r42 = r44 + r42;
            r42 = r34[r42];
            r43 = r44;
            r40 = r43;
            if (!(r42 === r32)) { block = 1312; continue; }
          case 1247:
            r44 = r34.indexOf;
            r42 = r39.length;
            r42 = r43 + r42;
            r44 = Reflect.apply(r44, r34, [r39, r42]);
            r40 = r44;
            if (!(r44 >= r6)) { block = 1312; continue; }
            r3 = r44 - r2;
            r42 = r34[r3];
            r43 = r44;
            if (r42 === r32) { block = 1247; continue; }
            r42 = r39.length;
            r42 = r44 + r42;
            r42 = r34[r42];
            r43 = r44;
            r40 = r43;
            if (r42 === r32) { block = 1247; continue; }
          case 1312:
            r35 = r41;
            r7 = r8;
            r36 = r17;
            if (!(r40 >= r6)) { block = 1401; continue; }
            r39 = r39.length;
            r39 = r40 + r39;
            r3 = r39 - r2;
            r40 = r34[r3];
            r7 = r40 === r33;
            r35 = r39;
            r36 = r17;
            block = 1401; continue;
          case 1354:
            r35 = r38 + r5;
            r7 = r8;
            r36 = r17;
            block = 1401; continue;
          case 1366:
            r35 = r38 + r2;
            r7 = true;
            r36 = r17;
            block = 1401; continue;
          case 1377:
            if (r37 < r6) { block = 1387; continue; }
            r37 = r37 + r2;
            block = 1392; continue;
          case 1387:
            r37 = r34.length;
          case 1392:
            r35 = r37;
            r7 = r10;
            r36 = r17;
          case 1401:
            r17 = r34.length;
            r19 = r35;
            r9 = r7;
            r18 = r36;
            if (r19 < r17) { block = 114; continue; }
          case 1422:
            return r16;
        }
      }
    }, env);
  }

  // F9726 · literalUserMarkdown
  function make9726(env) {
    return H.capture(function literalUserMarkdown(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r6 = arg1;
              r4 = void 0;
              r0 = void 0;
              r7 = void 0;
              r1 = r3[0];
              r8 = Reflect.apply(r1, r4, [r6]);
              r2 = [];
              r0 = 0;
              r1 = r8;
              r5 = H.begin(r1);
            case 33:
              handler = -1;
              r8 = r1;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r4) { block = 151; continue; }
              handler = 144;
              r7 = r8;
              r9 = r8.start;
              r8 = r0;
              if (!(r9 > r8)) { block = 103; continue; }
              r9 = r2.push;
              r10 = r3[1];
              r12 = r6.slice;
              r11 = r0;
              r8 = r7;
              r8 = r8.start;
              r8 = Reflect.apply(r12, r6, [r11, r8]);
              r8 = Reflect.apply(r10, r4, [r8]);
              r8 = Reflect.apply(r9, r2, [r8]);
            case 103:
              handler = 144;
              r10 = r2.push;
              r12 = r6.slice;
              r8 = r7;
              r11 = r8.start;
              r9 = r8.end;
              r9 = Reflect.apply(r12, r6, [r11, r9]);
              r9 = Reflect.apply(r10, r2, [r9]);
              r0 = r8.end;
              block = 33; continue;
            case 144:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 151:
              handler = -1;
              r5 = r0;
              r1 = r6.length;
              if (!(r5 < r1)) { block = 192; continue; }
              r1 = r2.push;
              r3 = r3[1];
              r5 = r6.slice;
              r0 = Reflect.apply(r5, r6, [r0]);
              r0 = Reflect.apply(r3, r4, [r0]);
              r0 = Reflect.apply(r1, r2, [r0]);
            case 192:
              handler = -1;
              r1 = r2.join;
              r0 = "\n\n";
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F9727 · literalBlock
  function make9727(env) {
    return H.capture(function literalBlock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r8 = r7.match;
      r4 = new RegExp("`+", "g");
      r9 = Reflect.apply(r8, r7, [r4]);
      r2 = null;
      if (!(!(r9 == r2))) {
        r9 = [];
      }
      r8 = r9.map;
      r2 = void 0;
      r4 = make22127(r2);
      r13 = Reflect.apply(r8, r9, [r4]);
      r4 = [0];
      r0 = 1;
      r14 = r4;
      r12 = r0;
      r1 = H.append(r14, r13, r12);
      r14 = r5;
      r13 = r4;
      r12 = r6;
      r4 = Reflect.apply(r14, r12, r13);
      r6 = "`";
      r5 = r6.repeat;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r4 = r4 + r0;
      r0 = 3;
      r4 = Reflect.apply(r8, r9, [r0, r4]);
      r6 = Reflect.apply(r5, r6, [r4]);
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "\n";
      r15 = "";
      r14 = r6;
      r13 = r4;
      r12 = r7;
      r11 = r4;
      r10 = r6;
      r3 = Reflect.apply(r5, r15, [r14, r13, r12, r11, r10]);
      return r3;
    }, env);
  }

  // F9728 · imageMarkdown
  function make9728(env) {
    return H.capture(function imageMarkdown(arg1, arg2) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\\\", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "\\\\"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("[[\\]\\r\\n]", "g");
      const value4 = Reflect.apply(get_replace2, value2, [value3, " "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "![", [value4, "](", arg2, ")"]);
    }, env);
  }

  // F22127
  function make22127(env) {
    return H.capture(function fn22127(arg1) {
      return arg1.length;
    }, env);
  }

  return make1261(void 0);
};
