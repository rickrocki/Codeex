// Metro 1018 · format
module.exports = function(H) {
  // F1019
  function make1019(env) {
    return H.capture(function module1018(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const fn_pegSyntaxError = make7903(scope);
      scope[0] = fn_pegSyntaxError;
      const global_Error = H.globalValue("Error");
      const scope2 = H.scope(env);
      scope2[0] = fn_pegSyntaxError;
      const fn_C = make21111(scope2);
      const get_prototype = global_Error.prototype;
      fn_C.prototype = get_prototype;
      const get_prototype2 = fn_C.prototype;
      const value = H.objectOf(get_prototype2);
      value.constructor = fn_pegSyntaxError;
      fn_pegSyntaxError.prototype = value;
      const get_prototype3 = fn_pegSyntaxError.prototype;
      get_prototype3.format = make7905(void 0);
      fn_pegSyntaxError.buildMessage = make7906(void 0);
      const value2 = {StartRules: null, SyntaxError: null, parse: null};
      const value3 = ["start"];
      value2.StartRules = value3;
      value2.SyntaxError = fn_pegSyntaxError;
      value2.parse = make7904(scope);
      moduleRecord.exports = value2;
      return void 0;
    }, env);
  }

  // F7903 · peg$SyntaxError
  function make7903(env) {
    return H.capture(function peg$SyntaxError(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r3 = arg1;
      r2 = globalThis;
      r1 = H.globalValue("Error");
      r0 = r1.call;
      if (!(r0 === Function.prototype.call)) {
        r0 = Reflect.apply(r0, r1, [r4, r3]);
      } else {
        r0 = Reflect.apply(r1, r4, [r3]);
      }
      r1 = H.globalValue("Object");
      r1 = r1.setPrototypeOf;
      if (r1) {
        r1 = env;
        r3 = H.globalValue("Object");
        r2 = r3.setPrototypeOf;
        r1 = r1[0];
        r1 = r1.prototype;
        r1 = Reflect.apply(r2, r3, [r0, r1]);
      }
      r3 = arg2;
      r2 = arg3;
      r1 = arg4;
      r0.expected = r3;
      r0.found = r2;
      r0.location = r1;
      r1 = "SyntaxError";
      r0.name = r1;
      return r0;
    }, env);
  }

  // F7904 · peg$parse
  function make7904(env) {
    return H.capture(function peg$parse(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(null);
            r8 = arg1;
            r5[0] = r8;
            r4 = arg2;
            r6 = make21114(r5);
            r5[56] = r6;
            r6 = make21115(r5);
            r5[57] = r6;
            r6 = make21116(r5);
            r5[58] = r6;
            r6 = make21117(r5);
            r5[59] = r6;
            r2 = void 0;
            if (!(r4 === r2)) { block = 60; continue; }
            r4 = {};
          case 60:
            r7 = make21113(r5);
            r6 = {};
            r5[1] = r6;
            r9 = r4.grammarSource;
            r5[2] = r9;
            r10 = {start: null};
            r10.start = r7;
            r9 = "matrix(";
            r5[3] = r9;
            r9 = ")";
            r5[4] = r9;
            r9 = "translate(";
            r5[5] = r9;
            r9 = "scale(";
            r5[6] = r9;
            r9 = "rotate(";
            r5[7] = r9;
            r9 = "skewX(";
            r5[8] = r9;
            r9 = "skewY(";
            r5[9] = r9;
            r9 = ".";
            r5[10] = r9;
            r9 = "e";
            r5[11] = r9;
            r9 = new RegExp("^[ \\t\\n\\r,]", "");
            r5[12] = r9;
            r9 = new RegExp("^[ \\t\\n\\r]", "");
            r5[13] = r9;
            r9 = new RegExp("^[+\\-]", "");
            r5[14] = r9;
            r9 = new RegExp("^[0-9]", "");
            r5[15] = r9;
            r9 = {type: "other", description: "transform functions"};
            r5[16] = r9;
            r9 = {type: "other", description: "transformFunctions"};
            r5[17] = r9;
            r9 = {type: "other", description: "transform function"};
            r5[18] = r9;
            r9 = {type: "other", description: "matrix"};
            r5[19] = r9;
            r9 = {type: "literal", text: "matrix(", ignoreCase: false};
            r5[20] = r9;
            r9 = {type: "literal", text: ")", ignoreCase: false};
            r5[21] = r9;
            r9 = {type: "other", description: "translate"};
            r5[22] = r9;
            r9 = {type: "literal", text: "translate(", ignoreCase: false};
            r5[23] = r9;
            r9 = {type: "other", description: "scale"};
            r5[24] = r9;
            r9 = {type: "literal", text: "scale(", ignoreCase: false};
            r5[25] = r9;
            r9 = {type: "other", description: "rotate"};
            r5[26] = r9;
            r9 = {type: "literal", text: "rotate(", ignoreCase: false};
            r5[27] = r9;
            r9 = {type: "other", description: "x, y"};
            r5[28] = r9;
            r9 = {type: "other", description: "skewX"};
            r5[29] = r9;
            r9 = {type: "literal", text: "skewX(", ignoreCase: false};
            r5[30] = r9;
            r9 = {type: "other", description: "skewY"};
            r5[31] = r9;
            r9 = {type: "literal", text: "skewY(", ignoreCase: false};
            r5[32] = r9;
            r9 = {type: "other", description: "space or comma"};
            r5[33] = r9;
            r9 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r11 = [" ", "\t", "\n", "\r", ","];
            r9.parts = r11;
            r5[34] = r9;
            r9 = {type: "other", description: "whitespace"};
            r5[35] = r9;
            r9 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r11 = [" ", "\t", "\n", "\r"];
            r9.parts = r11;
            r5[36] = r9;
            r9 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r11 = ["+", "-"];
            r9.parts = r11;
            r5[37] = r9;
            r11 = [];
            r9 = ["0", "9"];
            r11[0] = r9;
            r9 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r9.parts = r11;
            r5[38] = r9;
            r9 = {type: "literal", text: ".", ignoreCase: false};
            r5[39] = r9;
            r9 = {type: "literal", text: "e", ignoreCase: false};
            r5[40] = r9;
            r9 = make21118(r2);
            r5[41] = r9;
            r9 = make21119(r2);
            r5[42] = r9;
            r9 = make21120(r2);
            r5[43] = r9;
            r9 = make21121(r2);
            r5[44] = r9;
            r9 = make21122(r2);
            r5[45] = r9;
            r9 = make21123(r2);
            r5[46] = r9;
            r9 = make21124(r2);
            r5[47] = r9;
            r9 = make21125(r2);
            r5[48] = r9;
            r9 = make21126(r5);
            r5[49] = r9;
            r9 = r4.peg$currPos;
            r0 = r9 | 0;
            r5[50] = r0;
            r5[51] = r0;
            r9 = [];
            r11 = {line: 1, column: 1};
            r9[0] = r11;
            r5[52] = r9;
            r5[53] = r0;
            r9 = r4.peg$maxFailExpected;
            if (r9) { block = 804; continue; }
            r9 = [];
          case 804:
            r5[54] = r9;
            r9 = r4.peg$silentFails;
            r0 = r9 | 0;
            r5[55] = r0;
            r9 = r4.startRule;
            if (!r9) { block = 906; continue; }
            r9 = r4.startRule;
            r3 = r9 in r10;
            if (r3) { block = 896; continue; }
            r9 = globalThis;
            r12 = H.globalValue("Error");
            r11 = r4.startRule;
            r9 = "Can't start parsing from rule \"";
            r13 = r9 + r11;
            r11 = void 0;
            r9 = "\".";
            r17 = r13 + r9;
            r18 = r11;
            r9 = Reflect.construct(r12, [r17]);
            r9 = H.isObject(r9) ? r9 : r11;
            throw r9;
          case 896:
            r9 = r4.startRule;
            r7 = r10[r9];
          case 906:
            r7 = Reflect.apply(r7, r2, []);
            r4 = r4.peg$library;
            if (r4) { block = 1234; continue; }
            r2 = r7 !== r6;
            if (!r2) { block = 947; continue; }
            r3 = r5[50];
            r4 = r8.length;
            if (r3 === r4) { block = 1232; continue; }
          case 947:
            if (!r2) { block = 1015; continue; }
            r2 = r5[50];
            r4 = r8.length;
            if (!(r2 < r4)) { block = 1015; continue; }
            r2 = r5[50];
            r3 = r5[53];
            if (r2 < r3) { block = 1015; continue; }
            if (!(r2 > r3)) { block = 991; continue; }
            r5[53] = r2;
            r4 = [];
            r5[54] = r4;
          case 991:
            r10 = {type: "end"};
            r9 = r5[54];
            r4 = r9.push;
            r4 = Reflect.apply(r4, r9, [r10]);
          case 1015:
            r11 = r5[54];
            r2 = r5[53];
            r4 = r8.length;
            r2 = r2 < r4;
            r10 = null;
            if (!r2) { block = 1052; continue; }
            r4 = r8.charAt;
            r2 = r5[53];
            r10 = Reflect.apply(r4, r8, [r2]);
          case 1052:
            r4 = make21112(r5);
            r2 = r5[53];
            r8 = r8.length;
            if (r2 < r8) { block = 1084; continue; }
            r2 = r5[53];
            r0 = 0;
            r9 = Reflect.apply(r4, r0, [r2, r2]);
            block = 1103; continue;
          case 1084:
            r2 = r5[53];
            r1 = 0;
            r0 = 1;
            r0 = r2 + r0;
            r9 = Reflect.apply(r4, r1, [r2, r0]);
          case 1103:
            r4 = env;
            r12 = r4[0];
            r4 = r12.buildMessage;
            r15 = Reflect.apply(r4, r12, [r11, r10]);
            r4 = r12.prototype;
            r8 = H.objectOf(r4);
            r13 = globalThis;
            r14 = H.globalValue("Error");
            r4 = r14.call;
            if (r4 === Function.prototype.call) { block = 1155; continue; }
            r4 = Reflect.apply(r4, r14, [r8, r15]);
            block = 1160; continue;
          case 1155:
            r4 = Reflect.apply(r14, r8, [r15]);
          case 1160:
            r14 = H.globalValue("Object");
            r14 = r14.setPrototypeOf;
            if (!r14) { block = 1198; continue; }
            r14 = H.globalValue("Object");
            r13 = r14.setPrototypeOf;
            r12 = r12.prototype;
            r12 = Reflect.apply(r13, r14, [r4, r12]);
          case 1198:
            r4.expected = r11;
            r4.found = r10;
            r4.location = r9;
            r9 = "SyntaxError";
            r4.name = r9;
            r4 = H.isObject(r4) ? r4 : r8;
            throw r4;
          case 1232:
            return r7;
          case 1234:
            r4 = {peg$result: null, peg$currPos: null, peg$FAILED: null, peg$maxFailExpected: null, peg$maxFailPos: null};
            r4.peg$result = r7;
            r2 = r5[50];
            r4.peg$currPos = r2;
            r4.peg$FAILED = r6;
            r6 = r5[54];
            r4.peg$maxFailExpected = r6;
            r2 = r5[53];
            r4.peg$maxFailPos = r2;
            return r4;
        }
      }
    }, env);
  }

  // F7905
  function make7905(env) {
    return H.capture(function fn7905(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r9 = r8.message;
            r7 = "Error: ";
            r15 = r7 + r9;
            r9 = r8.location;
            r7 = r15;
            if (!r9) { block = 675; continue; }
            r9 = arg1;
            r10 = r9.length;
            r4 = 0;
            r5 = r4 < r10;
            r3 = 1;
            r0 = 0;
            r11 = null;
            if (!r5) { block = 140; continue; }
          case 57:
            r10 = r9[r0];
            r12 = r10.source;
            r10 = r8.location;
            r10 = r10.source;
            r2 = r0;
            if (r12 === r10) { block = 107; continue; }
            r1 = r2 + r3;
            r10 = r9.length;
            r5 = r1 < r10;
            r0 = r1;
            r11 = null;
            if (r5) { block = 57; continue; }
            block = 140; continue;
          case 107:
            r9 = r9[r2];
            r12 = r9.text;
            r10 = r12.split;
            r9 = new RegExp("\\r\\n|\\n|\\r", "g");
            r11 = Reflect.apply(r10, r12, [r9]);
          case 140:
            r9 = r8.location;
            r9 = r9.start;
            r10 = r8.location;
            r12 = r10.source;
            r10 = r9;
            if (!r12) { block = 216; continue; }
            r12 = r8.location;
            r12 = r12.source;
            r12 = r12.offset;
            r10 = r9;
            if (!(typeof r12 === "function")) { block = 216; continue; }
            r12 = r8.location;
            r13 = r12.source;
            r12 = r13.offset;
            r10 = Reflect.apply(r12, r13, [r9]);
          case 216:
            r12 = r8.location;
            r12 = r12.source;
            r14 = ":";
            r13 = r12 + r14;
            r12 = r10.line;
            r12 = r13 + r12;
            r13 = r10.column;
            r12 = r12 + r14;
            r20 = r12 + r13;
            if (r11) { block = 292; continue; }
            r12 = globalThis;
            r12 = H.globalValue("HermesInternal");
            r13 = r12.concat;
            r12 = "\n at ";
            r7 = Reflect.apply(r13, r15, [r12, r20]);
            block = 675; continue;
          case 292:
            r8 = r8.location;
            r8 = r8.end;
            r13 = r10.line;
            r12 = r13.toString;
            r12 = Reflect.apply(r12, r13, []);
            r13 = r12.length;
            r16 = "";
            r12 = r16.length;
            r5 = r12 > r13;
            r14 = r16;
            if (r5) { block = 384; continue; }
            r12 = r16.length;
            r17 = r13 - r12;
            r13 = " ";
            r12 = r13.repeat;
            r12 = Reflect.apply(r12, r13, [r17]);
            r13 = r13 + r12;
            r12 = r13.slice;
            r12 = Reflect.apply(r12, r13, [r4, r17]);
            r14 = r12 + "";
          case 384:
            r12 = r9.line;
            r2 = r12 - r3;
            r11 = r11[r2];
            r13 = r9.line;
            r12 = r8.line;
            if (r13 === r12) { block = 425; continue; }
            r12 = r11.length;
            r12 = r12 + r3;
            block = 431; continue;
          case 425:
            r12 = r8.column;
          case 431:
            r8 = r9.column;
            r17 = r12 - r8;
            if (r17) { block = 447; continue; }
            r17 = r3;
          case 447:
            r8 = globalThis;
            r12 = H.globalValue("HermesInternal");
            r19 = r12.concat;
            r23 = " |\n";
            r13 = "\n";
            r27 = "\n --> ";
            r26 = r20;
            r25 = r13;
            r24 = r14;
            r12 = Reflect.apply(r19, r27, [r26, r25, r24, r23]);
            r10 = r10.line;
            r10 = r12 + r10;
            r12 = " | ";
            r10 = r10 + r12;
            r11 = r10 + r11;
            r9 = r9.column;
            r3 = r9 - r3;
            r9 = r16.length;
            r5 = r9 > r3;
            r10 = r16;
            if (r5) { block = 580; continue; }
            r9 = r16.length;
            r3 = r3 - r9;
            r18 = " ";
            r9 = r18.repeat;
            r9 = Reflect.apply(r9, r18, [r3]);
            r18 = r18 + r9;
            r9 = r18.slice;
            r9 = Reflect.apply(r9, r18, [r4, r3]);
            r10 = r9 + "";
          case 580:
            r9 = r16.length;
            r5 = r9 > r17;
            r9 = r16;
            if (r5) { block = 639; continue; }
            r16 = r16.length;
            r18 = r17 - r16;
            r17 = "^";
            r16 = r17.repeat;
            r16 = Reflect.apply(r16, r17, [r18]);
            r17 = r17 + r16;
            r16 = r17.slice;
            r16 = Reflect.apply(r16, r17, [r4, r18]);
            r9 = r16 + "";
          case 639:
            r8 = H.globalValue("HermesInternal");
            r8 = r8.concat;
            r27 = r15;
            r26 = r11;
            r25 = r13;
            r24 = r14;
            r23 = r12;
            r22 = r10;
            r21 = r9;
            r7 = Reflect.apply(r8, r27, [r26, r25, r24, r23, r22, r21]);
          case 675:
            return r7;
        }
      }
    }, env);
  }

  // F7906
  function make7906(env) {
    return H.capture(function fn7906(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.scope(env);
            r12 = arg1;
            r11 = {literal: null, class: null, any: null, end: null, other: null};
            r8 = void 0;
            r13 = make21128(r8);
            r11.literal = r13;
            r13 = make21129(r8);
            r11.class = r13;
            r13 = make21130(r8);
            r11.any = r13;
            r13 = make21131(r8);
            r11.end = r13;
            r13 = make21132(r8);
            r11.other = r13;
            r10[0] = r11;
            r11 = r12.map;
            r10 = make21127(r10);
            r10 = Reflect.apply(r11, r12, [r10]);
            r11 = r10.sort;
            r11 = Reflect.apply(r11, r10, []);
            r11 = r10.length;
            r7 = 0;
            if (!(r11 > r7)) { block = 188; continue; }
            r11 = r10.length;
            r4 = 1;
            r9 = r4 < r11;
            r1 = r4;
            r0 = r1;
            r6 = r0;
            if (!r9) { block = 182; continue; }
          case 126:
            r3 = r0 - r4;
            r12 = r10[r3];
            r11 = r10[r0];
            r5 = r1;
            r3 = r0;
            r2 = r5;
            if (r12 === r11) { block = 163; continue; }
            r11 = r10[r3];
            r10[r5] = r11;
            r2 = r5 + r4;
          case 163:
            r0 = r3 + r4;
            r11 = r10.length;
            r1 = r2;
            r6 = r1;
            if (r0 < r11) { block = 126; continue; }
          case 182:
            r10.length = r6;
          case 188:
            r11 = r10.length;
            r6 = 1;
            if (r6 === r11) { block = 291; continue; }
            r0 = 2;
            if (r0 === r11) { block = 267; continue; }
            r11 = r10.slice;
            r0 = -1;
            r13 = Reflect.apply(r11, r10, [r7, r0]);
            r12 = r13.join;
            r11 = ", ";
            r12 = Reflect.apply(r12, r13, [r11]);
            r11 = ", or ";
            r12 = r12 + r11;
            r11 = r10.length;
            r6 = r11 - r6;
            r11 = r10[r6];
            r11 = r12 + r11;
            block = 295; continue;
          case 267:
            r13 = r10[0];
            r12 = " or ";
            r13 = r13 + r12;
            r12 = r10[1];
            r11 = r13 + r12;
            block = 295; continue;
          case 291:
            r11 = r10[0];
          case 295:
            r15 = arg2;
            r10 = "Expected ";
            r14 = r10 + r11;
            r13 = "end of input";
            if (!r15) { block = 578; continue; }
            r12 = r15.replace;
            r11 = "\\\\";
            r10 = new RegExp("\\\\", "g");
            r15 = Reflect.apply(r12, r15, [r10, r11]);
            r12 = r15.replace;
            r11 = "\\\"";
            r10 = new RegExp("\"", "g");
            r15 = Reflect.apply(r12, r15, [r10, r11]);
            r12 = r15.replace;
            r11 = "\\0";
            r10 = new RegExp("\\0", "g");
            r15 = Reflect.apply(r12, r15, [r10, r11]);
            r12 = r15.replace;
            r11 = "\\t";
            r10 = new RegExp("\\t", "g");
            r15 = Reflect.apply(r12, r15, [r10, r11]);
            r12 = r15.replace;
            r11 = "\\n";
            r10 = new RegExp("\\n", "g");
            r15 = Reflect.apply(r12, r15, [r10, r11]);
            r12 = r15.replace;
            r11 = "\\r";
            r10 = new RegExp("\\r", "g");
            r15 = Reflect.apply(r12, r15, [r10, r11]);
            r12 = r15.replace;
            r11 = make31066(r8);
            r10 = new RegExp("[\\x00-\\x0F]", "g");
            r15 = Reflect.apply(r12, r15, [r10, r11]);
            r12 = r15.replace;
            r11 = make31067(r8);
            r10 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
            r10 = Reflect.apply(r12, r15, [r10, r11]);
            r11 = "\"";
            r10 = r11 + r10;
            r13 = r10 + r11;
          case 578:
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r12 = r10.concat;
            r11 = " found.";
            r10 = " but ";
            r10 = Reflect.apply(r12, r14, [r10, r13, r11]);
            return r10;
        }
      }
    }, env);
  }

  // F21111 · C
  function make21111(env) {
    return H.capture(function C() {
      "use strict";
      const value = env[0];
      this.constructor = value;
      return void 0;
    }, env);
  }

  // F21112 · peg$computeLocation
  function make21112(env) {
    return H.capture(function peg$computeLocation(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r4 = arg1;
            r8 = r7[52];
            r9 = r8[r4];
            r10 = r8;
            if (r9) { block = 217; continue; }
            r6 = r8.length;
            if (r4 >= r6) { block = 80; continue; }
            r0 = H.dec(r4);
            r11 = r8[r0];
            r3 = 1;
            r1 = r0;
            r0 = r1;
            r6 = r8;
            if (r11) { block = 95; continue; }
          case 54:
            r12 = r7[52];
            r2 = r1 - r3;
            r11 = r12[r2];
            r1 = r2;
            r0 = r1;
            r6 = r12;
            if (r11) { block = 95; continue; }
            block = 54; continue;
          case 80:
            r11 = r8.length;
            r1 = 1;
            r0 = r11 - r1;
            r6 = r8;
          case 95:
            r8 = r6[r0];
            r6 = {line: null, column: null};
            r11 = r8.line;
            r6.line = r11;
            r8 = r8.column;
            r6.column = r8;
            r3 = 1;
            r1 = 10;
            if (!(r0 < r4)) { block = 203; continue; }
          case 135:
            r11 = r7[0];
            r8 = r11.charCodeAt;
            r8 = Reflect.apply(r8, r11, [r0]);
            r2 = r0;
            if (r8 === r1) { block = 174; continue; }
            r8 = r6.column;
            r8 = H.inc(r8);
            r6.column = r8;
            block = 195; continue;
          case 174:
            r8 = r6.line;
            r8 = H.inc(r8);
            r6.line = r8;
            r6.column = r3;
          case 195:
            r0 = r2 + r3;
            if (r0 < r4) { block = 135; continue; }
          case 203:
            r8 = r7[52];
            r8[r4] = r6;
            r10 = r8;
            r9 = r6;
          case 217:
            r5 = arg2;
            r8 = r10[r5];
            if (r8) { block = 421; continue; }
            r6 = r10.length;
            if (r5 >= r6) { block = 287; continue; }
            r0 = H.dec(r5);
            r11 = r10[r0];
            r3 = 1;
            r1 = r0;
            r0 = r1;
            r6 = r10;
            if (r11) { block = 302; continue; }
          case 261:
            r12 = r7[52];
            r2 = r1 - r3;
            r11 = r12[r2];
            r1 = r2;
            r0 = r1;
            r6 = r12;
            if (r11) { block = 302; continue; }
            block = 261; continue;
          case 287:
            r11 = r10.length;
            r1 = 1;
            r0 = r11 - r1;
            r6 = r10;
          case 302:
            r10 = r6[r0];
            r6 = {line: null, column: null};
            r11 = r10.line;
            r6.line = r11;
            r10 = r10.column;
            r6.column = r10;
            r3 = 1;
            r1 = 10;
            if (!(r0 < r5)) { block = 410; continue; }
          case 342:
            r11 = r7[0];
            r10 = r11.charCodeAt;
            r10 = Reflect.apply(r10, r11, [r0]);
            r2 = r0;
            if (r10 === r1) { block = 381; continue; }
            r10 = r6.column;
            r10 = H.inc(r10);
            r6.column = r10;
            block = 402; continue;
          case 381:
            r10 = r6.line;
            r10 = H.inc(r10);
            r6.line = r10;
            r6.column = r3;
          case 402:
            r0 = r2 + r3;
            if (r0 < r5) { block = 342; continue; }
          case 410:
            r10 = r7[52];
            r10[r5] = r6;
            r8 = r6;
          case 421:
            r6 = {source: null, start: null, end: null};
            r7 = r7[2];
            r6.source = r7;
            r7 = {offset: null, line: null, column: null};
            r7.offset = r4;
            r10 = r9.line;
            r7.line = r10;
            r9 = r9.column;
            r7.column = r9;
            r6.start = r7;
            r7 = {offset: null, line: null, column: null};
            r7.offset = r5;
            r9 = r8.line;
            r7.line = r9;
            r8 = r8.column;
            r7.column = r8;
            r6.end = r7;
            return r6;
        }
      }
    }, env);
  }

  // F21113 · peg$parsestart
  function make21113(env) {
    return H.capture(function peg$parsestart() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = r5[55];
            r0 = 1;
            r1 = H.inc(r3);
            r1 = r1 + r0;
            r5[55] = r1;
            r3 = r5[50];
            r8 = r5[56];
            r0 = 0;
            r12 = Reflect.apply(r8, r0, []);
            r11 = r5[1];
            if (!(r12 === r11)) { block = 61; continue; }
            r5[50] = r3;
            r6 = r11;
            r4 = r6;
            r7 = r4;
            block = 289; continue;
          case 61:
            r2 = r5[50];
            r9 = r5[58];
            r13 = Reflect.apply(r9, r0, []);
            r10 = Reflect.apply(r8, r0, []);
            if (!(r10 === r11)) { block = 90; continue; }
            r5[50] = r2;
            r9 = r11;
            block = 105; continue;
          case 90:
            r8 = [];
            r8[0] = r13;
            r8[1] = r10;
            r9 = r8;
          case 105:
            r13 = [];
            r10 = r11;
            r8 = r10;
            if (r9 === r11) { block = 194; continue; }
          case 119:
            r11 = r13.push;
            r11 = Reflect.apply(r11, r13, [r9]);
            r2 = r5[50];
            r11 = r5[58];
            r17 = Reflect.apply(r11, r0, []);
            r11 = r5[56];
            r16 = Reflect.apply(r11, r0, []);
            r11 = r5[1];
            if (!(r16 === r11)) { block = 166; continue; }
            r5[50] = r2;
            r14 = r11;
            block = 181; continue;
          case 166:
            r15 = [];
            r15[0] = r17;
            r15[1] = r16;
            r14 = r15;
          case 181:
            r9 = r14;
            r10 = r11;
            r8 = r10;
            if (!(r9 === r8)) { block = 119; continue; }
          case 194:
            r5[51] = r3;
            r9 = r5[41];
            if (typeof r9 === "function") { block = 220; continue; }
            r18 = "Trying to call a non-function";
            r9 = H.invalid(r18);
          case 220:
            r9 = globalThis;
            r11 = H.globalValue("Array");
            r9 = r11.isArray;
            r11 = Reflect.apply(r9, r11, [r12]);
            r9 = r12;
            if (r11) { block = 255; continue; }
            r11 = [];
            r11[0] = r12;
            r9 = r11;
          case 255:
            r11 = H.scope(null);
            r11[0] = r9;
            r12 = r13.forEach;
            r11 = make31065(r11);
            r11 = Reflect.apply(r12, r13, [r11]);
            r4 = r9;
            r6 = r10;
            r7 = r8;
          case 289:
            r3 = r5[55];
            r1 = H.dec(r3);
            r5[55] = r1;
            if (!(r4 === r7)) { block = 354; continue; }
            if (!(r1 === r0)) { block = 354; continue; }
            r9 = r5[17];
            r3 = r5[50];
            r2 = r5[53];
            if (r3 < r2) { block = 354; continue; }
            if (!(r3 > r2)) { block = 340; continue; }
            r5[53] = r3;
            r7 = [];
            r5[54] = r7;
          case 340:
            r8 = r5[54];
            r7 = r8.push;
            r7 = Reflect.apply(r7, r8, [r9]);
          case 354:
            r3 = r5[55];
            r1 = H.dec(r3);
            r5[55] = r1;
            if (!(r4 === r6)) { block = 419; continue; }
            if (!(r1 === r0)) { block = 419; continue; }
            r7 = r5[16];
            r3 = r5[50];
            r2 = r5[53];
            if (r3 < r2) { block = 419; continue; }
            if (!(r3 > r2)) { block = 405; continue; }
            r5[53] = r3;
            r6 = [];
            r5[54] = r6;
          case 405:
            r6 = r5[54];
            r5 = r6.push;
            r5 = Reflect.apply(r5, r6, [r7]);
          case 419:
            return r4;
        }
      }
    }, env);
  }

  // F21114 · peg$parsefunction
  function make21114(env) {
    return H.capture(function peg$parsefunction() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = r9[55];
            r0 = 1;
            r1 = H.inc(r5);
            r1 = r1 + r0;
            r9[55] = r1;
            r5 = r9[50];
            r12 = r9[58];
            r0 = 0;
            r8 = Reflect.apply(r12, r0, []);
            r14 = r9[0];
            r8 = r14.substr;
            r4 = r9[50];
            r2 = 7;
            r8 = Reflect.apply(r8, r14, [r4, r2]);
            r10 = r9[3];
            if (r8 === r10) { block = 135; continue; }
            r11 = r9[1];
            r4 = r9[55];
            r8 = r11;
            if (!(r4 === r0)) { block = 150; continue; }
            r16 = r9[20];
            r4 = r9[50];
            r6 = r9[53];
            r8 = r11;
            if (r4 < r6) { block = 150; continue; }
            if (!(r4 > r6)) { block = 116; continue; }
            r9[53] = r4;
            r13 = [];
            r9[54] = r13;
          case 116:
            r15 = r9[54];
            r13 = r15.push;
            r13 = Reflect.apply(r13, r15, [r16]);
            r8 = r11;
            block = 150; continue;
          case 135:
            r4 = r9[50];
            r1 = r4 + r2;
            r9[50] = r1;
            r8 = r10;
          case 150:
            r10 = r9[1];
            if (!(r8 === r10)) { block = 170; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 170:
            r11 = Reflect.apply(r12, r0, []);
            r11 = r9[59];
            r23 = Reflect.apply(r11, r0, []);
            if (!(r23 === r10)) { block = 198; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 198:
            r13 = r9[57];
            r15 = Reflect.apply(r13, r0, []);
            r22 = Reflect.apply(r11, r0, []);
            if (!(r22 === r10)) { block = 226; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 226:
            r15 = Reflect.apply(r13, r0, []);
            r21 = Reflect.apply(r11, r0, []);
            if (!(r21 === r10)) { block = 250; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 250:
            r15 = Reflect.apply(r13, r0, []);
            r20 = Reflect.apply(r11, r0, []);
            if (!(r20 === r10)) { block = 274; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 274:
            r15 = Reflect.apply(r13, r0, []);
            r19 = Reflect.apply(r11, r0, []);
            if (!(r19 === r10)) { block = 298; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 298:
            r15 = Reflect.apply(r13, r0, []);
            r18 = Reflect.apply(r11, r0, []);
            if (!(r18 === r10)) { block = 322; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 322:
            r15 = Reflect.apply(r13, r0, []);
            r17 = Reflect.apply(r11, r0, []);
            if (!(r17 === r10)) { block = 346; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 346:
            r15 = Reflect.apply(r13, r0, []);
            r16 = Reflect.apply(r11, r0, []);
            if (!(r16 === r10)) { block = 370; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 370:
            r13 = Reflect.apply(r13, r0, []);
            r15 = Reflect.apply(r11, r0, []);
            if (!(r15 === r10)) { block = 394; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 394:
            r11 = Reflect.apply(r12, r0, []);
            r11 = r14.charCodeAt;
            r4 = r9[50];
            r11 = Reflect.apply(r11, r14, [r4]);
            r1 = 41;
            if (r11 === r1) { block = 485; continue; }
            r4 = r9[55];
            r11 = r10;
            if (!(r4 === r0)) { block = 500; continue; }
            r25 = r9[21];
            r4 = r9[50];
            r6 = r9[53];
            r11 = r10;
            if (r4 < r6) { block = 500; continue; }
            if (!(r4 > r6)) { block = 466; continue; }
            r9[53] = r4;
            r13 = [];
            r9[54] = r13;
          case 466:
            r24 = r9[54];
            r13 = r24.push;
            r13 = Reflect.apply(r13, r24, [r25]);
            r11 = r10;
            block = 500; continue;
          case 485:
            r11 = r9[4];
            r4 = r9[50];
            r1 = H.inc(r4);
            r9[50] = r1;
          case 500:
            if (!(r11 === r10)) { block = 513; continue; }
            r9[50] = r5;
            r8 = r10;
            block = 596; continue;
          case 513:
            r11 = Reflect.apply(r12, r0, []);
            r9[51] = r5;
            r11 = r9[42];
            if (typeof r11 === "function") { block = 543; continue; }
            r27 = "Trying to call a non-function";
            r11 = H.invalid(r27);
          case 543:
            r11 = {matrix: null};
            r13 = [];
            r13[0] = r23;
            r13[1] = r22;
            r13[2] = r21;
            r13[3] = r20;
            r13[4] = r19;
            r13[5] = r18;
            r13[6] = r17;
            r13[7] = r16;
            r13[8] = r15;
            r11.matrix = r13;
            r8 = r11;
          case 596:
            r5 = r9[55];
            r1 = H.dec(r5);
            r9[55] = r1;
            r5 = r8 === r10;
            if (!r5) { block = 664; continue; }
            if (!(r1 === r0)) { block = 664; continue; }
            r15 = r9[19];
            r4 = r9[50];
            r6 = r9[53];
            if (r4 < r6) { block = 664; continue; }
            if (!(r4 > r6)) { block = 650; continue; }
            r9[53] = r4;
            r11 = [];
            r9[54] = r11;
          case 650:
            r13 = r9[54];
            r11 = r13.push;
            r11 = Reflect.apply(r11, r13, [r15]);
          case 664:
            if (!r5) { block = 3157; continue; }
            r5 = r9[55];
            r1 = H.inc(r5);
            r9[55] = r1;
            r5 = r9[50];
            r11 = Reflect.apply(r12, r0, []);
            r11 = r14.substr;
            r4 = r9[50];
            r1 = 10;
            r11 = Reflect.apply(r11, r14, [r4, r1]);
            r13 = r9[5];
            if (r11 === r13) { block = 781; continue; }
            r4 = r9[55];
            r11 = r10;
            if (!(r4 === r0)) { block = 796; continue; }
            r17 = r9[23];
            r4 = r9[50];
            r6 = r9[53];
            r11 = r10;
            if (r4 < r6) { block = 796; continue; }
            if (!(r4 > r6)) { block = 762; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 762:
            r16 = r9[54];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r11 = r10;
            block = 796; continue;
          case 781:
            r4 = r9[50];
            r1 = r4 + r1;
            r9[50] = r1;
            r11 = r13;
          case 796:
            if (!(r11 === r10)) { block = 812; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 1053; continue;
          case 812:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r9[59];
            r16 = Reflect.apply(r13, r0, []);
            if (!(r16 === r10)) { block = 840; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 1053; continue;
          case 840:
            r15 = r9[57];
            r15 = Reflect.apply(r15, r0, []);
            r17 = Reflect.apply(r13, r0, []);
            if (!(r17 === r10)) { block = 858; continue; }
            r17 = null;
          case 858:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r14.charCodeAt;
            r4 = r9[50];
            r13 = Reflect.apply(r13, r14, [r4]);
            r1 = 41;
            if (r13 === r1) { block = 949; continue; }
            r4 = r9[55];
            r13 = r10;
            if (!(r4 === r0)) { block = 964; continue; }
            r19 = r9[21];
            r4 = r9[50];
            r6 = r9[53];
            r13 = r10;
            if (r4 < r6) { block = 964; continue; }
            if (!(r4 > r6)) { block = 930; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 930:
            r18 = r9[54];
            r15 = r18.push;
            r15 = Reflect.apply(r15, r18, [r19]);
            r13 = r10;
            block = 964; continue;
          case 949:
            r13 = r9[4];
            r4 = r9[50];
            r1 = H.inc(r4);
            r9[50] = r1;
          case 964:
            if (!(r13 === r10)) { block = 977; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 1053; continue;
          case 977:
            r13 = Reflect.apply(r12, r0, []);
            r9[51] = r5;
            r13 = r9[43];
            if (typeof r13 === "function") { block = 1007; continue; }
            r27 = "Trying to call a non-function";
            r13 = H.invalid(r27);
          case 1007:
            r5 = void 0;
            if (r17 == r5) { block = 1037; continue; }
            r13 = {translate: null};
            r15 = [];
            r15[0] = r16;
            r15[1] = r17;
            r13.translate = r15;
            block = 1050; continue;
          case 1037:
            r15 = {translate: null};
            r15.translate = r16;
            r13 = r15;
          case 1050:
            r11 = r13;
          case 1053:
            r5 = r9[55];
            r1 = H.dec(r5);
            r9[55] = r1;
            r5 = r11 === r10;
            if (!r5) { block = 1121; continue; }
            if (!(r1 === r0)) { block = 1121; continue; }
            r16 = r9[22];
            r4 = r9[50];
            r6 = r9[53];
            if (r4 < r6) { block = 1121; continue; }
            if (!(r4 > r6)) { block = 1107; continue; }
            r9[53] = r4;
            r13 = [];
            r9[54] = r13;
          case 1107:
            r15 = r9[54];
            r13 = r15.push;
            r13 = Reflect.apply(r13, r15, [r16]);
          case 1121:
            r8 = r11;
            if (!r5) { block = 3157; continue; }
            r5 = r9[55];
            r1 = H.inc(r5);
            r9[55] = r1;
            r5 = r9[50];
            r11 = Reflect.apply(r12, r0, []);
            r11 = r14.substr;
            r4 = r9[50];
            r1 = 6;
            r11 = Reflect.apply(r11, r14, [r4, r1]);
            r13 = r9[6];
            if (r11 === r13) { block = 1241; continue; }
            r4 = r9[55];
            r11 = r10;
            if (!(r4 === r0)) { block = 1256; continue; }
            r17 = r9[25];
            r4 = r9[50];
            r6 = r9[53];
            r11 = r10;
            if (r4 < r6) { block = 1256; continue; }
            if (!(r4 > r6)) { block = 1222; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 1222:
            r16 = r9[54];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r11 = r10;
            block = 1256; continue;
          case 1241:
            r4 = r9[50];
            r3 = r4 + r1;
            r9[50] = r3;
            r11 = r13;
          case 1256:
            if (!(r11 === r10)) { block = 1272; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 1523; continue;
          case 1272:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r9[59];
            r16 = Reflect.apply(r13, r0, []);
            if (!(r16 === r10)) { block = 1300; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 1523; continue;
          case 1300:
            r15 = r9[57];
            r15 = Reflect.apply(r15, r0, []);
            r17 = Reflect.apply(r13, r0, []);
            if (!(r17 === r10)) { block = 1318; continue; }
            r17 = null;
          case 1318:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r14.charCodeAt;
            r4 = r9[50];
            r13 = Reflect.apply(r13, r14, [r4]);
            r3 = 41;
            if (r13 === r3) { block = 1409; continue; }
            r4 = r9[55];
            r13 = r10;
            if (!(r4 === r0)) { block = 1424; continue; }
            r19 = r9[21];
            r4 = r9[50];
            r6 = r9[53];
            r13 = r10;
            if (r4 < r6) { block = 1424; continue; }
            if (!(r4 > r6)) { block = 1390; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 1390:
            r18 = r9[54];
            r15 = r18.push;
            r15 = Reflect.apply(r15, r18, [r19]);
            r13 = r10;
            block = 1424; continue;
          case 1409:
            r13 = r9[4];
            r4 = r9[50];
            r3 = H.inc(r4);
            r9[50] = r3;
          case 1424:
            if (!(r13 === r10)) { block = 1437; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 1523; continue;
          case 1437:
            r13 = Reflect.apply(r12, r0, []);
            r9[51] = r5;
            r13 = r9[44];
            if (typeof r13 === "function") { block = 1467; continue; }
            r27 = "Trying to call a non-function";
            r13 = H.invalid(r27);
          case 1467:
            r5 = void 0;
            if (r17 == r5) { block = 1507; continue; }
            r15 = {scaleX: null};
            r15.scaleX = r16;
            r13 = [];
            r13[0] = r15;
            r15 = {scaleY: null};
            r15.scaleY = r17;
            r13[1] = r15;
            block = 1520; continue;
          case 1507:
            r15 = {scale: null};
            r15.scale = r16;
            r13 = r15;
          case 1520:
            r11 = r13;
          case 1523:
            r5 = r9[55];
            r3 = H.dec(r5);
            r9[55] = r3;
            r5 = r11 === r10;
            if (!r5) { block = 1591; continue; }
            if (!(r3 === r0)) { block = 1591; continue; }
            r16 = r9[24];
            r4 = r9[50];
            r6 = r9[53];
            if (r4 < r6) { block = 1591; continue; }
            if (!(r4 > r6)) { block = 1577; continue; }
            r9[53] = r4;
            r13 = [];
            r9[54] = r13;
          case 1577:
            r15 = r9[54];
            r13 = r15.push;
            r13 = Reflect.apply(r13, r15, [r16]);
          case 1591:
            r8 = r11;
            if (!r5) { block = 3157; continue; }
            r5 = r9[55];
            r3 = H.inc(r5);
            r9[55] = r3;
            r5 = r9[50];
            r11 = Reflect.apply(r12, r0, []);
            r11 = r14.substr;
            r4 = r9[50];
            r11 = Reflect.apply(r11, r14, [r4, r2]);
            r13 = r9[7];
            if (r11 === r13) { block = 1708; continue; }
            r4 = r9[55];
            r11 = r10;
            if (!(r4 === r0)) { block = 1723; continue; }
            r17 = r9[27];
            r4 = r9[50];
            r6 = r9[53];
            r11 = r10;
            if (r4 < r6) { block = 1723; continue; }
            if (!(r4 > r6)) { block = 1689; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 1689:
            r16 = r9[54];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r11 = r10;
            block = 1723; continue;
          case 1708:
            r4 = r9[50];
            r2 = r4 + r2;
            r9[50] = r2;
            r11 = r13;
          case 1723:
            if (!(r11 === r10)) { block = 1739; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 2194; continue;
          case 1739:
            r13 = Reflect.apply(r12, r0, []);
            r15 = r9[59];
            r19 = Reflect.apply(r15, r0, []);
            if (!(r19 === r10)) { block = 1767; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 2194; continue;
          case 1767:
            r4 = r9[55];
            r2 = H.inc(r4);
            r9[55] = r2;
            r4 = r9[50];
            r16 = r9[57];
            r13 = Reflect.apply(r16, r0, []);
            r17 = Reflect.apply(r15, r0, []);
            if (!(r17 === r10)) { block = 1807; continue; }
            r9[50] = r4;
            r13 = r10;
            block = 1869; continue;
          case 1807:
            r16 = Reflect.apply(r16, r0, []);
            r16 = Reflect.apply(r15, r0, []);
            if (!(r16 === r10)) { block = 1828; continue; }
            r9[50] = r4;
            r13 = r10;
            block = 1869; continue;
          case 1828:
            r9[51] = r4;
            r15 = r9[46];
            if (typeof r15 === "function") { block = 1854; continue; }
            r27 = "Trying to call a non-function";
            r15 = H.invalid(r27);
          case 1854:
            r15 = [];
            r15[0] = r17;
            r15[1] = r16;
            r13 = r15;
          case 1869:
            r4 = r9[55];
            r2 = H.dec(r4);
            r9[55] = r2;
            r4 = r13 === r10;
            if (!r4) { block = 1937; continue; }
            if (!(r2 === r0)) { block = 1937; continue; }
            r17 = r9[28];
            r6 = r9[50];
            r7 = r9[53];
            if (r6 < r7) { block = 1937; continue; }
            if (!(r6 > r7)) { block = 1923; continue; }
            r9[53] = r6;
            r15 = [];
            r9[54] = r15;
          case 1923:
            r16 = r9[54];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
          case 1937:
            if (!r4) { block = 1942; continue; }
            r13 = null;
          case 1942:
            r15 = Reflect.apply(r12, r0, []);
            r15 = r14.charCodeAt;
            r4 = r9[50];
            r15 = Reflect.apply(r15, r14, [r4]);
            r2 = 41;
            if (r15 === r2) { block = 2033; continue; }
            r4 = r9[55];
            r15 = r10;
            if (!(r4 === r0)) { block = 2048; continue; }
            r18 = r9[21];
            r4 = r9[50];
            r6 = r9[53];
            r15 = r10;
            if (r4 < r6) { block = 2048; continue; }
            if (!(r4 > r6)) { block = 2014; continue; }
            r9[53] = r4;
            r16 = [];
            r9[54] = r16;
          case 2014:
            r17 = r9[54];
            r16 = r17.push;
            r16 = Reflect.apply(r16, r17, [r18]);
            r15 = r10;
            block = 2048; continue;
          case 2033:
            r15 = r9[4];
            r4 = r9[50];
            r2 = H.inc(r4);
            r9[50] = r2;
          case 2048:
            if (!(r15 === r10)) { block = 2064; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 2194; continue;
          case 2064:
            r15 = Reflect.apply(r12, r0, []);
            r9[51] = r5;
            r15 = r9[45];
            if (typeof r15 === "function") { block = 2094; continue; }
            r27 = "Trying to call a non-function";
            r15 = H.invalid(r27);
          case 2094:
            r5 = null;
            if (!(r13 === r5)) { block = 2149; continue; }
            r15 = {rotate: null};
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r17 = r13.concat;
            r16 = "deg";
            r13 = "";
            r13 = Reflect.apply(r17, r13, [r19, r16]);
            r15.rotate = r13;
            r13 = [];
            r13[0] = r15;
            block = 2191; continue;
          case 2149:
            r15 = {rotate: null};
            r16 = globalThis;
            r16 = H.globalValue("HermesInternal");
            r18 = r16.concat;
            r17 = "deg";
            r16 = "";
            r16 = Reflect.apply(r18, r16, [r19, r17]);
            r15.rotate = r16;
            r13 = r15;
          case 2191:
            r11 = r13;
          case 2194:
            r5 = r9[55];
            r2 = H.dec(r5);
            r9[55] = r2;
            r5 = r11 === r10;
            if (!r5) { block = 2262; continue; }
            if (!(r2 === r0)) { block = 2262; continue; }
            r16 = r9[26];
            r4 = r9[50];
            r6 = r9[53];
            if (r4 < r6) { block = 2262; continue; }
            if (!(r4 > r6)) { block = 2248; continue; }
            r9[53] = r4;
            r13 = [];
            r9[54] = r13;
          case 2248:
            r15 = r9[54];
            r13 = r15.push;
            r13 = Reflect.apply(r13, r15, [r16]);
          case 2262:
            r8 = r11;
            if (!r5) { block = 3157; continue; }
            r5 = r9[55];
            r2 = H.inc(r5);
            r9[55] = r2;
            r5 = r9[50];
            r11 = Reflect.apply(r12, r0, []);
            r11 = r14.substr;
            r4 = r9[50];
            r11 = Reflect.apply(r11, r14, [r4, r1]);
            r13 = r9[8];
            if (r11 === r13) { block = 2379; continue; }
            r4 = r9[55];
            r11 = r10;
            if (!(r4 === r0)) { block = 2394; continue; }
            r17 = r9[30];
            r4 = r9[50];
            r6 = r9[53];
            r11 = r10;
            if (r4 < r6) { block = 2394; continue; }
            if (!(r4 > r6)) { block = 2360; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 2360:
            r16 = r9[54];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r11 = r10;
            block = 2394; continue;
          case 2379:
            r4 = r9[50];
            r2 = r4 + r1;
            r9[50] = r2;
            r11 = r13;
          case 2394:
            if (!(r11 === r10)) { block = 2410; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 2637; continue;
          case 2410:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r9[59];
            r18 = Reflect.apply(r13, r0, []);
            if (!(r18 === r10)) { block = 2438; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 2637; continue;
          case 2438:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r14.charCodeAt;
            r4 = r9[50];
            r13 = Reflect.apply(r13, r14, [r4]);
            r2 = 41;
            if (r13 === r2) { block = 2529; continue; }
            r4 = r9[55];
            r13 = r10;
            if (!(r4 === r0)) { block = 2544; continue; }
            r17 = r9[21];
            r4 = r9[50];
            r6 = r9[53];
            r13 = r10;
            if (r4 < r6) { block = 2544; continue; }
            if (!(r4 > r6)) { block = 2510; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 2510:
            r16 = r9[54];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r13 = r10;
            block = 2544; continue;
          case 2529:
            r13 = r9[4];
            r4 = r9[50];
            r2 = H.inc(r4);
            r9[50] = r2;
          case 2544:
            if (!(r13 === r10)) { block = 2557; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 2637; continue;
          case 2557:
            r13 = Reflect.apply(r12, r0, []);
            r9[51] = r5;
            r13 = r9[47];
            if (typeof r13 === "function") { block = 2587; continue; }
            r27 = "Trying to call a non-function";
            r13 = H.invalid(r27);
          case 2587:
            r15 = {skewX: null};
            r13 = globalThis;
            r13 = H.globalValue("HermesInternal");
            r17 = r13.concat;
            r16 = "deg";
            r13 = "";
            r13 = Reflect.apply(r17, r13, [r18, r16]);
            r15.skewX = r13;
            r13 = [];
            r13[0] = r15;
            r11 = r13;
          case 2637:
            r5 = r9[55];
            r2 = H.dec(r5);
            r9[55] = r2;
            r5 = r11 === r10;
            if (!r5) { block = 2705; continue; }
            if (!(r2 === r0)) { block = 2705; continue; }
            r16 = r9[29];
            r4 = r9[50];
            r6 = r9[53];
            if (r4 < r6) { block = 2705; continue; }
            if (!(r4 > r6)) { block = 2691; continue; }
            r9[53] = r4;
            r13 = [];
            r9[54] = r13;
          case 2691:
            r15 = r9[54];
            r13 = r15.push;
            r13 = Reflect.apply(r13, r15, [r16]);
          case 2705:
            r8 = r11;
            if (!r5) { block = 3157; continue; }
            r5 = r9[55];
            r2 = H.inc(r5);
            r9[55] = r2;
            r5 = r9[50];
            r11 = Reflect.apply(r12, r0, []);
            r11 = r14.substr;
            r4 = r9[50];
            r11 = Reflect.apply(r11, r14, [r4, r1]);
            r13 = r9[9];
            if (r11 === r13) { block = 2822; continue; }
            r4 = r9[55];
            r11 = r10;
            if (!(r4 === r0)) { block = 2837; continue; }
            r17 = r9[32];
            r4 = r9[50];
            r6 = r9[53];
            r11 = r10;
            if (r4 < r6) { block = 2837; continue; }
            if (!(r4 > r6)) { block = 2803; continue; }
            r9[53] = r4;
            r15 = [];
            r9[54] = r15;
          case 2803:
            r16 = r9[54];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r11 = r10;
            block = 2837; continue;
          case 2822:
            r4 = r9[50];
            r1 = r4 + r1;
            r9[50] = r1;
            r11 = r13;
          case 2837:
            if (!(r11 === r10)) { block = 2853; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 3080; continue;
          case 2853:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r9[59];
            r16 = Reflect.apply(r13, r0, []);
            if (!(r16 === r10)) { block = 2881; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 3080; continue;
          case 2881:
            r13 = Reflect.apply(r12, r0, []);
            r13 = r14.charCodeAt;
            r4 = r9[50];
            r13 = Reflect.apply(r13, r14, [r4]);
            r1 = 41;
            if (r13 === r1) { block = 2972; continue; }
            r4 = r9[55];
            r13 = r10;
            if (!(r4 === r0)) { block = 2987; continue; }
            r17 = r9[21];
            r4 = r9[50];
            r6 = r9[53];
            r13 = r10;
            if (r4 < r6) { block = 2987; continue; }
            if (!(r4 > r6)) { block = 2953; continue; }
            r9[53] = r4;
            r14 = [];
            r9[54] = r14;
          case 2953:
            r15 = r9[54];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r17]);
            r13 = r10;
            block = 2987; continue;
          case 2972:
            r13 = r9[4];
            r4 = r9[50];
            r1 = H.inc(r4);
            r9[50] = r1;
          case 2987:
            if (!(r13 === r10)) { block = 3000; continue; }
            r9[50] = r5;
            r11 = r10;
            block = 3080; continue;
          case 3000:
            r12 = Reflect.apply(r12, r0, []);
            r9[51] = r5;
            r12 = r9[48];
            if (typeof r12 === "function") { block = 3030; continue; }
            r27 = "Trying to call a non-function";
            r12 = H.invalid(r27);
          case 3030:
            r13 = {skewY: null};
            r12 = globalThis;
            r12 = H.globalValue("HermesInternal");
            r15 = r12.concat;
            r14 = "deg";
            r12 = "";
            r12 = Reflect.apply(r15, r12, [r16, r14]);
            r13.skewY = r12;
            r12 = [];
            r12[0] = r13;
            r11 = r12;
          case 3080:
            r5 = r9[55];
            r1 = H.dec(r5);
            r9[55] = r1;
            r8 = r11;
            if (!(r11 === r10)) { block = 3157; continue; }
            r8 = r11;
            if (!(r1 === r0)) { block = 3157; continue; }
            r14 = r9[31];
            r5 = r9[50];
            r4 = r9[53];
            r8 = r11;
            if (r5 < r4) { block = 3157; continue; }
            if (!(r5 > r4)) { block = 3140; continue; }
            r9[53] = r5;
            r12 = [];
            r9[54] = r12;
          case 3140:
            r13 = r9[54];
            r12 = r13.push;
            r12 = Reflect.apply(r12, r13, [r14]);
            r8 = r11;
          case 3157:
            r5 = r9[55];
            r1 = H.dec(r5);
            r9[55] = r1;
            if (!(r8 === r10)) { block = 3222; continue; }
            if (!(r1 === r0)) { block = 3222; continue; }
            r11 = r9[18];
            r5 = r9[50];
            r4 = r9[53];
            if (r5 < r4) { block = 3222; continue; }
            if (!(r5 > r4)) { block = 3208; continue; }
            r9[53] = r5;
            r10 = [];
            r9[54] = r10;
          case 3208:
            r10 = r9[54];
            r9 = r10.push;
            r9 = Reflect.apply(r9, r10, [r11]);
          case 3222:
            return r8;
        }
      }
    }, env);
  }

  // F21115 · peg$parsespaceOrComma
  function make21115(env) {
    return H.capture(function peg$parsespaceOrComma() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = r5[55];
            r0 = H.inc(r2);
            r5[55] = r0;
            r6 = r5[0];
            r4 = r6.charAt;
            r2 = r5[50];
            r4 = Reflect.apply(r4, r6, [r2]);
            r7 = r5[12];
            r6 = r7.test;
            r6 = Reflect.apply(r6, r7, [r4]);
            if (r6) { block = 121; continue; }
            r6 = r5[1];
            r2 = r5[55];
            r0 = 0;
            r7 = r6;
            if (!(r2 === r0)) { block = 135; continue; }
            r10 = r5[34];
            r2 = r5[50];
            r3 = r5[53];
            r7 = r6;
            if (r2 < r3) { block = 135; continue; }
            if (!(r2 > r3)) { block = 102; continue; }
            r5[53] = r2;
            r8 = [];
            r5[54] = r8;
          case 102:
            r9 = r5[54];
            r8 = r9.push;
            r8 = Reflect.apply(r8, r9, [r10]);
            r7 = r6;
            block = 135; continue;
          case 121:
            r2 = r5[50];
            r0 = H.inc(r2);
            r5[50] = r0;
            r7 = r4;
          case 135:
            r4 = [];
            r6 = r5[1];
            r1 = 0;
            if (r7 === r6) { block = 295; continue; }
          case 152:
            r6 = r4.push;
            r6 = Reflect.apply(r6, r4, [r7]);
            r8 = r5[0];
            r6 = r8.charAt;
            r2 = r5[50];
            r6 = Reflect.apply(r6, r8, [r2]);
            r9 = r5[12];
            r8 = r9.test;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 267; continue; }
            r9 = r5[1];
            r2 = r5[55];
            r8 = r9;
            if (!(r2 === r1)) { block = 281; continue; }
            r12 = r5[34];
            r2 = r5[50];
            r3 = r5[53];
            r8 = r9;
            if (r2 < r3) { block = 281; continue; }
            if (!(r2 > r3)) { block = 248; continue; }
            r5[53] = r2;
            r10 = [];
            r5[54] = r10;
          case 248:
            r11 = r5[54];
            r10 = r11.push;
            r10 = Reflect.apply(r10, r11, [r12]);
            r8 = r9;
            block = 281; continue;
          case 267:
            r2 = r5[50];
            r0 = H.inc(r2);
            r5[50] = r0;
            r8 = r6;
          case 281:
            r6 = r5[1];
            r7 = r8;
            if (!(r7 === r6)) { block = 152; continue; }
          case 295:
            r2 = r5[55];
            r0 = H.dec(r2);
            r5[55] = r0;
            if (!(r0 === r1)) { block = 356; continue; }
            r7 = r5[33];
            r2 = r5[50];
            r3 = r5[53];
            if (r2 < r3) { block = 356; continue; }
            if (!(r2 > r3)) { block = 342; continue; }
            r5[53] = r2;
            r6 = [];
            r5[54] = r6;
          case 342:
            r6 = r5[54];
            r5 = r6.push;
            r5 = Reflect.apply(r5, r6, [r7]);
          case 356:
            return r4;
        }
      }
    }, env);
  }

  // F21116 · peg$parse_
  function make21116(env) {
    return H.capture(function peg$parse_() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = r5[55];
            r0 = H.inc(r2);
            r5[55] = r0;
            r6 = r5[0];
            r4 = r6.charAt;
            r2 = r5[50];
            r4 = Reflect.apply(r4, r6, [r2]);
            r7 = r5[13];
            r6 = r7.test;
            r6 = Reflect.apply(r6, r7, [r4]);
            if (r6) { block = 121; continue; }
            r6 = r5[1];
            r2 = r5[55];
            r0 = 0;
            r7 = r6;
            if (!(r2 === r0)) { block = 135; continue; }
            r10 = r5[36];
            r2 = r5[50];
            r3 = r5[53];
            r7 = r6;
            if (r2 < r3) { block = 135; continue; }
            if (!(r2 > r3)) { block = 102; continue; }
            r5[53] = r2;
            r8 = [];
            r5[54] = r8;
          case 102:
            r9 = r5[54];
            r8 = r9.push;
            r8 = Reflect.apply(r8, r9, [r10]);
            r7 = r6;
            block = 135; continue;
          case 121:
            r2 = r5[50];
            r0 = H.inc(r2);
            r5[50] = r0;
            r7 = r4;
          case 135:
            r4 = [];
            r6 = r5[1];
            r1 = 0;
            if (r7 === r6) { block = 295; continue; }
          case 152:
            r6 = r4.push;
            r6 = Reflect.apply(r6, r4, [r7]);
            r8 = r5[0];
            r6 = r8.charAt;
            r2 = r5[50];
            r6 = Reflect.apply(r6, r8, [r2]);
            r9 = r5[13];
            r8 = r9.test;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 267; continue; }
            r9 = r5[1];
            r2 = r5[55];
            r8 = r9;
            if (!(r2 === r1)) { block = 281; continue; }
            r12 = r5[36];
            r2 = r5[50];
            r3 = r5[53];
            r8 = r9;
            if (r2 < r3) { block = 281; continue; }
            if (!(r2 > r3)) { block = 248; continue; }
            r5[53] = r2;
            r10 = [];
            r5[54] = r10;
          case 248:
            r11 = r5[54];
            r10 = r11.push;
            r10 = Reflect.apply(r10, r11, [r12]);
            r8 = r9;
            block = 281; continue;
          case 267:
            r2 = r5[50];
            r0 = H.inc(r2);
            r5[50] = r0;
            r8 = r6;
          case 281:
            r6 = r5[1];
            r7 = r8;
            if (!(r7 === r6)) { block = 152; continue; }
          case 295:
            r2 = r5[55];
            r0 = H.dec(r2);
            r5[55] = r0;
            if (!(r0 === r1)) { block = 356; continue; }
            r7 = r5[35];
            r2 = r5[50];
            r3 = r5[53];
            if (r2 < r3) { block = 356; continue; }
            if (!(r2 > r3)) { block = 342; continue; }
            r5[53] = r2;
            r6 = [];
            r5[54] = r6;
          case 342:
            r6 = r5[54];
            r5 = r6.push;
            r5 = Reflect.apply(r5, r6, [r7]);
          case 356:
            return r4;
        }
      }
    }, env);
  }

  // F21117 · peg$parseNUM
  function make21117(env) {
    return H.capture(function peg$parseNUM() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r5 = r10[50];
            r7 = r10[0];
            r6 = r7.charAt;
            r3 = r10[50];
            r9 = Reflect.apply(r6, r7, [r3]);
            r8 = r10[14];
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r9]);
            if (r6) { block = 101; continue; }
            r3 = r10[55];
            r1 = 0;
            if (!(r3 === r1)) { block = 112; continue; }
            r9 = r10[37];
            r3 = r10[50];
            r2 = r10[53];
            if (r3 < r2) { block = 112; continue; }
            if (!(r3 > r2)) { block = 85; continue; }
            r10[53] = r3;
            r6 = [];
            r10[54] = r6;
          case 85:
            r8 = r10[54];
            r6 = r8.push;
            r6 = Reflect.apply(r6, r8, [r9]);
            block = 112; continue;
          case 101:
            r3 = r10[50];
            r1 = H.inc(r3);
            r10[50] = r1;
          case 112:
            r21 = r10[1];
            r3 = r10[50];
            r6 = r7.charAt;
            r2 = r10[50];
            r9 = Reflect.apply(r6, r7, [r2]);
            r8 = r10[15];
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r9]);
            if (r6) { block = 219; continue; }
            r2 = r10[55];
            r1 = 0;
            r6 = r21;
            if (!(r2 === r1)) { block = 233; continue; }
            r13 = r10[38];
            r2 = r10[50];
            r4 = r10[53];
            r6 = r21;
            if (r2 < r4) { block = 233; continue; }
            if (!(r2 > r4)) { block = 200; continue; }
            r10[53] = r2;
            r11 = [];
            r10[54] = r11;
          case 200:
            r12 = r10[54];
            r11 = r12.push;
            r11 = Reflect.apply(r11, r12, [r13]);
            r6 = r21;
            block = 233; continue;
          case 219:
            r2 = r10[50];
            r1 = H.inc(r2);
            r10[50] = r1;
            r6 = r9;
          case 233:
            r19 = [];
            r1 = 0;
            r24 = r7;
            r23 = r8;
            r7 = r24;
            if (r6 === r21) { block = 407; continue; }
          case 255:
            r8 = r19.push;
            r8 = Reflect.apply(r8, r19, [r6]);
            r11 = r10[0];
            r8 = r11.charAt;
            r2 = r10[50];
            r8 = Reflect.apply(r8, r11, [r2]);
            r12 = r10[15];
            r9 = r12.test;
            r9 = Reflect.apply(r9, r12, [r8]);
            if (r9) { block = 370; continue; }
            r13 = r10[1];
            r2 = r10[55];
            r9 = r13;
            if (!(r2 === r1)) { block = 384; continue; }
            r16 = r10[38];
            r2 = r10[50];
            r4 = r10[53];
            r9 = r13;
            if (r2 < r4) { block = 384; continue; }
            if (!(r2 > r4)) { block = 351; continue; }
            r10[53] = r2;
            r14 = [];
            r10[54] = r14;
          case 351:
            r15 = r10[54];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r16]);
            r9 = r13;
            block = 384; continue;
          case 370:
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
            r9 = r8;
          case 384:
            r21 = r10[1];
            r6 = r9;
            r24 = r11;
            r23 = r12;
            r7 = r24;
            if (!(r6 === r21)) { block = 255; continue; }
          case 407:
            r6 = r7.charCodeAt;
            r2 = r10[50];
            r6 = Reflect.apply(r6, r7, [r2]);
            r0 = 46;
            r22 = r7;
            if (r6 === r0) { block = 497; continue; }
            r2 = r10[55];
            r18 = r21;
            if (!(r2 === r1)) { block = 512; continue; }
            r8 = r10[39];
            r2 = r10[50];
            r4 = r10[53];
            r18 = r21;
            if (r2 < r4) { block = 512; continue; }
            if (!(r2 > r4)) { block = 478; continue; }
            r10[53] = r2;
            r6 = [];
            r10[54] = r6;
          case 478:
            r7 = r10[54];
            r6 = r7.push;
            r6 = Reflect.apply(r6, r7, [r8]);
            r18 = r21;
            block = 512; continue;
          case 497:
            r18 = r10[10];
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
          case 512:
            if (!(r18 === r21)) { block = 540; continue; }
            r10[50] = r3;
            r15 = r24;
            r6 = r21;
            r14 = r23;
            r13 = r22;
            r12 = r6;
            block = 908; continue;
          case 540:
            r7 = r22.charAt;
            r2 = r10[50];
            r7 = Reflect.apply(r7, r22, [r2]);
            r8 = r23.test;
            r8 = Reflect.apply(r8, r23, [r7]);
            if (r8) { block = 633; continue; }
            r2 = r10[55];
            r20 = r21;
            if (!(r2 === r1)) { block = 647; continue; }
            r11 = r10[38];
            r2 = r10[50];
            r4 = r10[53];
            r20 = r21;
            if (r2 < r4) { block = 647; continue; }
            if (!(r2 > r4)) { block = 614; continue; }
            r10[53] = r2;
            r8 = [];
            r10[54] = r8;
          case 614:
            r9 = r10[54];
            r8 = r9.push;
            r8 = Reflect.apply(r8, r9, [r11]);
            r20 = r21;
            block = 647; continue;
          case 633:
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
            r20 = r7;
          case 647:
            r2 = r20 !== r21;
            r16 = r24;
            r17 = r21;
            r9 = r23;
            r8 = r22;
            r7 = r17;
            if (!r2) { block = 852; continue; }
            r11 = [];
            r16 = r24;
            r17 = r11;
            r9 = r23;
            r8 = r22;
            r7 = r21;
            if (!r2) { block = 852; continue; }
          case 697:
            r21 = r11.push;
            r21 = Reflect.apply(r21, r11, [r20]);
            r23 = r10[0];
            r21 = r23.charAt;
            r2 = r10[50];
            r21 = Reflect.apply(r21, r23, [r2]);
            r24 = r10[15];
            r22 = r24.test;
            r22 = Reflect.apply(r22, r24, [r21]);
            if (r22) { block = 812; continue; }
            r25 = r10[1];
            r2 = r10[55];
            r22 = r25;
            if (!(r2 === r1)) { block = 826; continue; }
            r28 = r10[38];
            r2 = r10[50];
            r4 = r10[53];
            r22 = r25;
            if (r2 < r4) { block = 826; continue; }
            if (!(r2 > r4)) { block = 793; continue; }
            r10[53] = r2;
            r26 = [];
            r10[54] = r26;
          case 793:
            r27 = r10[54];
            r26 = r27.push;
            r26 = Reflect.apply(r26, r27, [r28]);
            r22 = r25;
            block = 826; continue;
          case 812:
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
            r22 = r21;
          case 826:
            r7 = r10[1];
            r20 = r22;
            r16 = r23;
            r17 = r11;
            r9 = r24;
            r8 = r16;
            if (!(r20 === r7)) { block = 697; continue; }
          case 852:
            if (!(r17 === r7)) { block = 877; continue; }
            r10[50] = r3;
            r15 = r16;
            r6 = r7;
            r14 = r9;
            r13 = r8;
            r12 = r6;
            block = 908; continue;
          case 877:
            r11 = [];
            r11[0] = r19;
            r11[1] = r18;
            r11[2] = r17;
            r15 = r16;
            r6 = r11;
            r14 = r9;
            r13 = r8;
            r12 = r7;
          case 908:
            r17 = r15;
            r11 = r14;
            r8 = r13;
            r16 = r12;
            if (!(r6 === r12)) { block = 1239; continue; }
            r7 = r13.charAt;
            r3 = r10[50];
            r7 = Reflect.apply(r7, r13, [r3]);
            r9 = r14.test;
            r9 = Reflect.apply(r9, r14, [r7]);
            if (r9) { block = 1020; continue; }
            r3 = r10[55];
            r9 = r12;
            if (!(r3 === r1)) { block = 1034; continue; }
            r20 = r10[38];
            r3 = r10[50];
            r2 = r10[53];
            r9 = r12;
            if (r3 < r2) { block = 1034; continue; }
            if (!(r3 > r2)) { block = 1001; continue; }
            r10[53] = r3;
            r18 = [];
            r10[54] = r18;
          case 1001:
            r19 = r10[54];
            r18 = r19.push;
            r18 = Reflect.apply(r18, r19, [r20]);
            r9 = r12;
            block = 1034; continue;
          case 1020:
            r3 = r10[50];
            r0 = H.inc(r3);
            r10[50] = r0;
            r9 = r7;
          case 1034:
            r3 = r9 !== r12;
            r17 = r15;
            r6 = r12;
            r11 = r14;
            r8 = r13;
            r16 = r6;
            if (!r3) { block = 1239; continue; }
            r7 = [];
            r17 = r15;
            r6 = r7;
            r11 = r14;
            r8 = r13;
            r16 = r12;
            if (!r3) { block = 1239; continue; }
          case 1084:
            r12 = r7.push;
            r12 = Reflect.apply(r12, r7, [r9]);
            r14 = r10[0];
            r12 = r14.charAt;
            r3 = r10[50];
            r12 = Reflect.apply(r12, r14, [r3]);
            r15 = r10[15];
            r13 = r15.test;
            r13 = Reflect.apply(r13, r15, [r12]);
            if (r13) { block = 1199; continue; }
            r18 = r10[1];
            r3 = r10[55];
            r13 = r18;
            if (!(r3 === r1)) { block = 1213; continue; }
            r21 = r10[38];
            r3 = r10[50];
            r2 = r10[53];
            r13 = r18;
            if (r3 < r2) { block = 1213; continue; }
            if (!(r3 > r2)) { block = 1180; continue; }
            r10[53] = r3;
            r19 = [];
            r10[54] = r19;
          case 1180:
            r20 = r10[54];
            r19 = r20.push;
            r19 = Reflect.apply(r19, r20, [r21]);
            r13 = r18;
            block = 1213; continue;
          case 1199:
            r3 = r10[50];
            r0 = H.inc(r3);
            r10[50] = r0;
            r13 = r12;
          case 1213:
            r16 = r10[1];
            r9 = r13;
            r17 = r14;
            r6 = r7;
            r11 = r15;
            r8 = r17;
            if (!(r9 === r16)) { block = 1084; continue; }
          case 1239:
            if (!(r6 === r16)) { block = 1255; continue; }
            r10[50] = r5;
            r6 = r16;
            block = 1881; continue;
          case 1255:
            r3 = r10[50];
            r7 = r8.charCodeAt;
            r2 = r10[50];
            r7 = Reflect.apply(r7, r8, [r2]);
            r0 = 101;
            if (r7 === r0) { block = 1346; continue; }
            r2 = r10[55];
            r13 = r16;
            if (!(r2 === r1)) { block = 1361; continue; }
            r12 = r10[40];
            r2 = r10[50];
            r4 = r10[53];
            r13 = r16;
            if (r2 < r4) { block = 1361; continue; }
            if (!(r2 > r4)) { block = 1327; continue; }
            r10[53] = r2;
            r7 = [];
            r10[54] = r7;
          case 1327:
            r9 = r10[54];
            r7 = r9.push;
            r7 = Reflect.apply(r7, r9, [r12]);
            r13 = r16;
            block = 1361; continue;
          case 1346:
            r13 = r10[11];
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
          case 1361:
            if (!(r13 === r16)) { block = 1377; continue; }
            r10[50] = r3;
            r9 = r17;
            block = 1820; continue;
          case 1377:
            r7 = r8.charAt;
            r2 = r10[50];
            r7 = Reflect.apply(r7, r8, [r2]);
            r14 = r10[14];
            r12 = r14.test;
            r12 = Reflect.apply(r12, r14, [r7]);
            if (r12) { block = 1474; continue; }
            r2 = r10[55];
            r12 = r16;
            if (!(r2 === r1)) { block = 1488; continue; }
            r18 = r10[37];
            r2 = r10[50];
            r4 = r10[53];
            r12 = r16;
            if (r2 < r4) { block = 1488; continue; }
            if (!(r2 > r4)) { block = 1455; continue; }
            r10[53] = r2;
            r14 = [];
            r10[54] = r14;
          case 1455:
            r15 = r10[54];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r18]);
            r12 = r16;
            block = 1488; continue;
          case 1474:
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
            r12 = r7;
          case 1488:
            if (!(r12 === r16)) { block = 1494; continue; }
            r12 = null;
          case 1494:
            r7 = r8.charAt;
            r2 = r10[50];
            r7 = Reflect.apply(r7, r8, [r2]);
            r8 = r11.test;
            r8 = Reflect.apply(r8, r11, [r7]);
            if (r8) { block = 1587; continue; }
            r2 = r10[55];
            r15 = r16;
            if (!(r2 === r1)) { block = 1601; continue; }
            r14 = r10[38];
            r2 = r10[50];
            r4 = r10[53];
            r15 = r16;
            if (r2 < r4) { block = 1601; continue; }
            if (!(r2 > r4)) { block = 1568; continue; }
            r10[53] = r2;
            r8 = [];
            r10[54] = r8;
          case 1568:
            r11 = r10[54];
            r8 = r11.push;
            r8 = Reflect.apply(r8, r11, [r14]);
            r15 = r16;
            block = 1601; continue;
          case 1587:
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
            r15 = r7;
          case 1601:
            r2 = r15 !== r16;
            r7 = r17;
            r11 = r16;
            r8 = r11;
            if (!r2) { block = 1788; continue; }
            r14 = [];
            r7 = r17;
            r11 = r14;
            r8 = r16;
            if (!r2) { block = 1788; continue; }
          case 1639:
            r16 = r14.push;
            r16 = Reflect.apply(r16, r14, [r15]);
            r18 = r10[0];
            r16 = r18.charAt;
            r2 = r10[50];
            r16 = Reflect.apply(r16, r18, [r2]);
            r19 = r10[15];
            r17 = r19.test;
            r17 = Reflect.apply(r17, r19, [r16]);
            if (r17) { block = 1754; continue; }
            r19 = r10[1];
            r2 = r10[55];
            r17 = r19;
            if (!(r2 === r1)) { block = 1768; continue; }
            r22 = r10[38];
            r2 = r10[50];
            r4 = r10[53];
            r17 = r19;
            if (r2 < r4) { block = 1768; continue; }
            if (!(r2 > r4)) { block = 1735; continue; }
            r10[53] = r2;
            r20 = [];
            r10[54] = r20;
          case 1735:
            r21 = r10[54];
            r20 = r21.push;
            r20 = Reflect.apply(r20, r21, [r22]);
            r17 = r19;
            block = 1768; continue;
          case 1754:
            r2 = r10[50];
            r0 = H.inc(r2);
            r10[50] = r0;
            r17 = r16;
          case 1768:
            r8 = r10[1];
            r15 = r17;
            r7 = r18;
            r11 = r14;
            if (!(r15 === r8)) { block = 1639; continue; }
          case 1788:
            if (!(r11 === r8)) { block = 1801; continue; }
            r10[50] = r3;
            r9 = r7;
            block = 1820; continue;
          case 1801:
            r8 = [];
            r8[0] = r13;
            r8[1] = r12;
            r8[2] = r11;
            r9 = r7;
          case 1820:
            r10[51] = r5;
            r7 = r10[49];
            if (typeof r7 === "function") { block = 1846; continue; }
            r30 = "Trying to call a non-function";
            r7 = H.invalid(r30);
          case 1846:
            r7 = globalThis;
            r8 = H.globalValue("parseFloat");
            r7 = r9.substring;
            r3 = r10[51];
            r5 = r10[50];
            r7 = Reflect.apply(r7, r9, [r3, r5]);
            r5 = void 0;
            r6 = Reflect.apply(r8, r5, [r7]);
          case 1881:
            return r6;
        }
      }
    }, env);
  }

  // F21118 · peg$f0
  function make21118(env) {
    return H.capture(function peg$f0(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21119 · peg$f1
  function make21119(env) {
    return H.capture(function peg$f1(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      "use strict";
    }, env);
  }

  // F21120 · peg$f2
  function make21120(env) {
    return H.capture(function peg$f2(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21121 · peg$f3
  function make21121(env) {
    return H.capture(function peg$f3(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21122 · peg$f4
  function make21122(env) {
    return H.capture(function peg$f4(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21123 · peg$f5
  function make21123(env) {
    return H.capture(function peg$f5(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21124 · peg$f6
  function make21124(env) {
    return H.capture(function peg$f6(arg1) {
      "use strict";
    }, env);
  }

  // F21125 · peg$f7
  function make21125(env) {
    return H.capture(function peg$f7(arg1) {
      "use strict";
    }, env);
  }

  // F21126 · peg$f8
  function make21126(env) {
    return H.capture(function peg$f8() {
      "use strict";
    }, env);
  }

  // F21127 · describeExpectation
  function make21127(env) {
    return H.capture(function describeExpectation(arg1) {
      "use strict";
      const value = env[0];
      const get_type = arg1.type;
      const value2 = value[get_type];
      return Reflect.apply(value2, value, [arg1]);
    }, env);
  }

  // F21128 · literal
  function make21128(env) {
    return H.capture(function literal(arg1) {
      "use strict";
      const get_text = arg1.text;
      const get_replace = get_text.replace;
      const value = new RegExp("\\\\", "g");
      const value2 = Reflect.apply(get_replace, get_text, [value, "\\\\"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("\"", "g");
      const value4 = Reflect.apply(get_replace2, value2, [value3, "\\\""]);
      const get_replace3 = value4.replace;
      const value5 = new RegExp("\\0", "g");
      const value6 = Reflect.apply(get_replace3, value4, [value5, "\\0"]);
      const get_replace4 = value6.replace;
      const value7 = new RegExp("\\t", "g");
      const value8 = Reflect.apply(get_replace4, value6, [value7, "\\t"]);
      const get_replace5 = value8.replace;
      const value9 = new RegExp("\\n", "g");
      const value10 = Reflect.apply(get_replace5, value8, [value9, "\\n"]);
      const get_replace6 = value10.replace;
      const value11 = new RegExp("\\r", "g");
      const value12 = Reflect.apply(get_replace6, value10, [value11, "\\r"]);
      const get_replace7 = value12.replace;
      const value13 = make31066(void 0);
      const value14 = new RegExp("[\\x00-\\x0F]", "g");
      const value15 = Reflect.apply(get_replace7, value12, [value14, value13]);
      const get_replace8 = value15.replace;
      const value16 = make31067(void 0);
      const value17 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
      const value18 = Reflect.apply(get_replace8, value15, [value17, value16]);
      const value19 = "\"" + value18;
      return value19 + "\"";
    }, env);
  }

  // F21129 · class
  function make21129(env) {
    return H.capture(function fn21129(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r4 = r1.parts;
      r3 = r4.map;
      r0 = void 0;
      r2 = make31070(r0);
      r4 = Reflect.apply(r3, r4, [r2]);
      r1 = r1.inverted;
      r2 = "";
      r3 = r2;
      if (r1) {
        r3 = "^";
      }
      r1 = r4.join;
      r2 = Reflect.apply(r1, r4, [r2]);
      r1 = "[";
      r1 = r1 + r3;
      r2 = r1 + r2;
      r1 = "]";
      r1 = r2 + r1;
      return r1;
    }, env);
  }

  // F21130 · any
  function make21130(env) {
    return H.capture(function any() {
      "use strict";
      return "any character";
    }, env);
  }

  // F21131 · end
  function make21131(env) {
    return H.capture(function end() {
      "use strict";
      return "end of input";
    }, env);
  }

  // F21132 · other
  function make21132(env) {
    return H.capture(function other(arg1) {
      "use strict";
      return arg1.description;
    }, env);
  }

  // F31065
  function make31065(env) {
    return H.capture(function fn31065(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r2 = r5[1];
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = env;
      r4 = r3[0];
      r3 = r4.push;
      r5 = r5[1];
      if (!(r2)) {
        r2 = Reflect.apply(r3, r4, [r5]);
      } else {
        r2 = [];
        r6 = 0;
        r8 = r2;
        r7 = r5;
        r0 = H.append(r8, r7, r6);
        r8 = r3;
        r7 = r2;
        r6 = r4;
        r2 = Reflect.apply(r8, r6, r7);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31066
  function make31066(env) {
    return H.capture(function fn31066(arg1) {
      "use strict";
      const get_charCodeAt = arg1.charCodeAt;
      const value = Reflect.apply(get_charCodeAt, arg1, [0]);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [16]);
      const get_toUpperCase = value2.toUpperCase;
      const value3 = Reflect.apply(get_toUpperCase, value2, []);
      return "\\x0" + value3;
    }, env);
  }

  // F31067
  function make31067(env) {
    return H.capture(function fn31067(arg1) {
      "use strict";
      const get_charCodeAt = arg1.charCodeAt;
      const value = Reflect.apply(get_charCodeAt, arg1, [0]);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [16]);
      const get_toUpperCase = value2.toUpperCase;
      const value3 = Reflect.apply(get_toUpperCase, value2, []);
      return "\\x" + value3;
    }, env);
  }

  // F31068
  function make31068(env) {
    return H.capture(function fn31068(arg1) {
      "use strict";
      const get_charCodeAt = arg1.charCodeAt;
      const value = Reflect.apply(get_charCodeAt, arg1, [0]);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [16]);
      const get_toUpperCase = value2.toUpperCase;
      const value3 = Reflect.apply(get_toUpperCase, value2, []);
      return "\\x0" + value3;
    }, env);
  }

  // F31069
  function make31069(env) {
    return H.capture(function fn31069(arg1) {
      "use strict";
      const get_charCodeAt = arg1.charCodeAt;
      const value = Reflect.apply(get_charCodeAt, arg1, [0]);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [16]);
      const get_toUpperCase = value2.toUpperCase;
      const value3 = Reflect.apply(get_toUpperCase, value2, []);
      return "\\x" + value3;
    }, env);
  }

  // F31070
  function make31070(env) {
    return H.capture(function fn31070(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(r1)) {
        r4 = r2.replace;
        r3 = "\\\\";
        r1 = new RegExp("\\\\", "g");
        r5 = Reflect.apply(r4, r2, [r1, r3]);
        r4 = r5.replace;
        r3 = "\\]";
        r1 = new RegExp("\\]", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r3 = "\\^";
        r1 = new RegExp("\\^", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r3 = "\\-";
        r1 = new RegExp("-", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r3 = "\\0";
        r1 = new RegExp("\\0", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r3 = "\\t";
        r1 = new RegExp("\\t", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r3 = "\\n";
        r1 = new RegExp("\\n", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r3 = "\\r";
        r1 = new RegExp("\\r", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r0 = void 0;
        r3 = make31068(r0);
        r1 = new RegExp("[\\x00-\\x0F]", "g");
        r5 = Reflect.apply(r4, r5, [r1, r3]);
        r4 = r5.replace;
        r3 = make31069(r0);
        r1 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
        r1 = Reflect.apply(r4, r5, [r1, r3]);
      } else {
        r5 = r2[0];
        r4 = r5.replace;
        r13 = "\\\\";
        r3 = new RegExp("\\\\", "g");
        r5 = Reflect.apply(r4, r5, [r3, r13]);
        r4 = r5.replace;
        r12 = "\\]";
        r3 = new RegExp("\\]", "g");
        r5 = Reflect.apply(r4, r5, [r3, r12]);
        r4 = r5.replace;
        r11 = "\\^";
        r3 = new RegExp("\\^", "g");
        r5 = Reflect.apply(r4, r5, [r3, r11]);
        r4 = r5.replace;
        r10 = "\\-";
        r3 = new RegExp("-", "g");
        r5 = Reflect.apply(r4, r5, [r3, r10]);
        r4 = r5.replace;
        r9 = "\\0";
        r3 = new RegExp("\\0", "g");
        r5 = Reflect.apply(r4, r5, [r3, r9]);
        r4 = r5.replace;
        r8 = "\\t";
        r3 = new RegExp("\\t", "g");
        r5 = Reflect.apply(r4, r5, [r3, r8]);
        r4 = r5.replace;
        r7 = "\\n";
        r3 = new RegExp("\\n", "g");
        r5 = Reflect.apply(r4, r5, [r3, r7]);
        r4 = r5.replace;
        r6 = "\\r";
        r3 = new RegExp("\\r", "g");
        r14 = Reflect.apply(r4, r5, [r3, r6]);
        r5 = r14.replace;
        r0 = void 0;
        r4 = make31068(r0);
        r3 = new RegExp("[\\x00-\\x0F]", "g");
        r14 = Reflect.apply(r5, r14, [r3, r4]);
        r5 = r14.replace;
        r4 = make31069(r0);
        r3 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
        r4 = Reflect.apply(r5, r14, [r3, r4]);
        r3 = "-";
        r3 = r4 + r3;
        r5 = r2[1];
        r4 = r5.replace;
        r2 = new RegExp("\\\\", "g");
        r5 = Reflect.apply(r4, r5, [r2, r13]);
        r4 = r5.replace;
        r2 = new RegExp("\\]", "g");
        r5 = Reflect.apply(r4, r5, [r2, r12]);
        r4 = r5.replace;
        r2 = new RegExp("\\^", "g");
        r5 = Reflect.apply(r4, r5, [r2, r11]);
        r4 = r5.replace;
        r2 = new RegExp("-", "g");
        r5 = Reflect.apply(r4, r5, [r2, r10]);
        r4 = r5.replace;
        r2 = new RegExp("\\0", "g");
        r5 = Reflect.apply(r4, r5, [r2, r9]);
        r4 = r5.replace;
        r2 = new RegExp("\\t", "g");
        r5 = Reflect.apply(r4, r5, [r2, r8]);
        r4 = r5.replace;
        r2 = new RegExp("\\n", "g");
        r5 = Reflect.apply(r4, r5, [r2, r7]);
        r4 = r5.replace;
        r2 = new RegExp("\\r", "g");
        r6 = Reflect.apply(r4, r5, [r2, r6]);
        r5 = r6.replace;
        r4 = make31068(r0);
        r2 = new RegExp("[\\x00-\\x0F]", "g");
        r6 = Reflect.apply(r5, r6, [r2, r4]);
        r5 = r6.replace;
        r4 = make31069(r0);
        r2 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
        r2 = Reflect.apply(r5, r6, [r2, r4]);
        r1 = r3 + r2;
      }
      return r1;
    }, env);
  }

  return make1019(void 0);
};
