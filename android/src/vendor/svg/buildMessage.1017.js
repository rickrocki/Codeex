// Metro 1017 · buildMessage
module.exports = function(H) {
  // F1018
  function make1018(env) {
    return H.capture(function module1017(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const fn_pegSyntaxError = make7900(scope);
      scope[0] = fn_pegSyntaxError;
      const global_Error = H.globalValue("Error");
      const scope2 = H.scope(env);
      scope2[0] = fn_pegSyntaxError;
      const fn_ctor = make21079(scope2);
      const get_prototype = global_Error.prototype;
      fn_ctor.prototype = get_prototype;
      const get_prototype2 = fn_ctor.prototype;
      const value = H.objectOf(get_prototype2);
      value.constructor = fn_pegSyntaxError;
      fn_pegSyntaxError.prototype = value;
      fn_pegSyntaxError.buildMessage = make7902(void 0);
      const value2 = {SyntaxError: null, parse: null};
      value2.SyntaxError = fn_pegSyntaxError;
      value2.parse = make7901(scope);
      moduleRecord.exports = value2;
      return void 0;
    }, env);
  }

  // F7900 · peg$SyntaxError
  function make7900(env) {
    return H.capture(function peg$SyntaxError(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r1 = arg1;
      r4.message = r1;
      r1 = arg2;
      r4.expected = r1;
      r1 = arg3;
      r4.found = r1;
      r1 = arg4;
      r4.location = r1;
      r1 = "SyntaxError";
      r4.name = r1;
      r2 = globalThis;
      r1 = H.globalValue("Error");
      r1 = r1.captureStackTrace;
      if (!(!(typeof r1 === "function"))) {
        r1 = env;
        r3 = H.globalValue("Error");
        r2 = r3.captureStackTrace;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r4, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7901 · peg$parse
  function make7901(env) {
    return H.capture(function peg$parse(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = H.scope(null);
            r7 = arg1;
            r8[0] = r7;
            r6 = arg2;
            r4 = make21082(r8);
            r8[53] = r4;
            r4 = make21083(r8);
            r8[54] = r4;
            r4 = make21084(r8);
            r8[55] = r4;
            r4 = make21085(r8);
            r8[56] = r4;
            r4 = make21086(r8);
            r8[57] = r4;
            r4 = make21087(r8);
            r8[58] = r4;
            r4 = make21088(r8);
            r8[59] = r4;
            r2 = void 0;
            if (!(r6 === r2)) { block = 87; continue; }
            r6 = {};
          case 87:
            r4 = make21081(r8);
            r5 = {};
            r8[1] = r5;
            r9 = {transformList: null};
            r9.transformList = r4;
            r10 = make21089(r2);
            r8[2] = r10;
            r10 = make21090(r2);
            r8[3] = r10;
            r10 = "matrix";
            r8[4] = r10;
            r10 = {type: "literal", text: "matrix", ignoreCase: false};
            r8[5] = r10;
            r10 = "(";
            r8[6] = r10;
            r10 = {type: "literal", text: "(", ignoreCase: false};
            r8[7] = r10;
            r10 = ")";
            r8[8] = r10;
            r10 = {type: "literal", text: ")", ignoreCase: false};
            r8[9] = r10;
            r10 = make21091(r2);
            r8[10] = r10;
            r10 = "translate";
            r8[11] = r10;
            r10 = {type: "literal", text: "translate", ignoreCase: false};
            r8[12] = r10;
            r10 = make21092(r2);
            r8[13] = r10;
            r10 = "scale";
            r8[14] = r10;
            r10 = {type: "literal", text: "scale", ignoreCase: false};
            r8[15] = r10;
            r10 = make21093(r2);
            r8[16] = r10;
            r10 = "rotate";
            r8[17] = r10;
            r10 = {type: "literal", text: "rotate", ignoreCase: false};
            r8[18] = r10;
            r10 = make21094(r8);
            r8[19] = r10;
            r10 = "skewX";
            r8[20] = r10;
            r10 = {type: "literal", text: "skewX", ignoreCase: false};
            r8[21] = r10;
            r10 = make21095(r8);
            r8[22] = r10;
            r10 = "skewY";
            r8[23] = r10;
            r10 = {type: "literal", text: "skewY", ignoreCase: false};
            r8[24] = r10;
            r10 = make21096(r8);
            r8[25] = r10;
            r10 = make21097(r2);
            r8[26] = r10;
            r10 = make21098(r2);
            r8[27] = r10;
            r10 = make21099(r2);
            r8[28] = r10;
            r10 = make21100(r2);
            r8[29] = r10;
            r10 = ",";
            r8[30] = r10;
            r10 = {type: "literal", text: ",", ignoreCase: false};
            r8[31] = r10;
            r10 = make21101(r2);
            r8[32] = r10;
            r10 = make21102(r2);
            r8[33] = r10;
            r10 = make21103(r2);
            r8[34] = r10;
            r10 = {type: "other", description: "fractionalConstant"};
            r8[35] = r10;
            r10 = ".";
            r8[36] = r10;
            r10 = {type: "literal", text: ".", ignoreCase: false};
            r8[37] = r10;
            r10 = make21104(r2);
            r8[38] = r10;
            r10 = new RegExp("^[eE]", "");
            r8[39] = r10;
            r10 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r11 = ["e", "E"];
            r10.parts = r11;
            r8[40] = r10;
            r10 = make21105(r2);
            r8[41] = r10;
            r10 = new RegExp("^[+\\-]", "");
            r8[42] = r10;
            r10 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r11 = ["+", "-"];
            r10.parts = r11;
            r8[43] = r10;
            r10 = new RegExp("^[0-9]", "");
            r8[44] = r10;
            r11 = [];
            r10 = ["0", "9"];
            r11[0] = r10;
            r10 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r10.parts = r11;
            r8[45] = r10;
            r10 = new RegExp("^[ \\t\\r\\n]", "");
            r8[46] = r10;
            r10 = {type: "class", parts: null, inverted: false, ignoreCase: false};
            r11 = [" ", "\t", "\r", "\n"];
            r10.parts = r11;
            r8[47] = r10;
            r1 = 0;
            r8[48] = r1;
            r10 = [];
            r11 = {line: 1, column: 1};
            r10[0] = r11;
            r8[49] = r10;
            r8[50] = r1;
            r10 = [];
            r8[51] = r10;
            r8[52] = r1;
            r10 = "startRule";
            r3 = r10 in r6;
            if (!r3) { block = 822; continue; }
            r10 = r6.startRule;
            r3 = r10 in r9;
            if (r3) { block = 812; continue; }
            r10 = globalThis;
            r12 = H.globalValue("Error");
            r11 = r6.startRule;
            r10 = "Can't start parsing from rule \"";
            r13 = r10 + r11;
            r11 = void 0;
            r10 = "\".";
            r15 = r13 + r10;
            r16 = r11;
            r10 = Reflect.construct(r12, [r15]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
          case 812:
            r6 = r6.startRule;
            r4 = r9[r6];
          case 822:
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r9 = r9.PI;
            r0 = 180;
            r0 = r9 / r0;
            r8[60] = r0;
            r4 = Reflect.apply(r4, r2, []);
            r2 = r4 !== r5;
            if (!r2) { block = 874; continue; }
            r3 = r8[48];
            r5 = r7.length;
            if (r3 === r5) { block = 1127; continue; }
          case 874:
            if (!r2) { block = 942; continue; }
            r2 = r8[48];
            r5 = r7.length;
            if (!(r2 < r5)) { block = 942; continue; }
            r2 = r8[48];
            r3 = r8[50];
            if (r2 < r3) { block = 942; continue; }
            if (!(r2 > r3)) { block = 918; continue; }
            r8[50] = r2;
            r5 = [];
            r8[51] = r5;
          case 918:
            r10 = {type: "end"};
            r9 = r8[51];
            r5 = r9.push;
            r5 = Reflect.apply(r5, r9, [r10]);
          case 942:
            r10 = r8[51];
            r2 = r8[50];
            r5 = r7.length;
            r2 = r2 < r5;
            r9 = null;
            if (!r2) { block = 979; continue; }
            r5 = r7.charAt;
            r2 = r8[50];
            r9 = Reflect.apply(r5, r7, [r2]);
          case 979:
            r5 = make21080(r8);
            r2 = r8[50];
            r7 = r7.length;
            if (r2 < r7) { block = 1009; continue; }
            r2 = r8[50];
            r7 = Reflect.apply(r5, r1, [r2, r2]);
            block = 1026; continue;
          case 1009:
            r2 = r8[50];
            r0 = 1;
            r0 = r2 + r0;
            r7 = Reflect.apply(r5, r1, [r2, r0]);
          case 1026:
            r5 = env;
            r8 = r5[0];
            r5 = r8.buildMessage;
            r11 = Reflect.apply(r5, r8, [r10, r9]);
            r5 = r8.prototype;
            r5 = H.objectOf(r5);
            r5.message = r11;
            r5.expected = r10;
            r5.found = r9;
            r5.location = r7;
            r7 = "SyntaxError";
            r5.name = r7;
            r7 = H.globalValue("Error");
            r7 = r7.captureStackTrace;
            if (!(typeof r7 === "function")) { block = 1125; continue; }
            r7 = H.globalValue("Error");
            r6 = r7.captureStackTrace;
            r6 = Reflect.apply(r6, r7, [r5, r8]);
          case 1125:
            throw r5;
          case 1127:
            return r4;
        }
      }
    }, env);
  }

  // F7902
  function make7902(env) {
    return H.capture(function fn7902(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = arg1;
            r13 = {literal: null, class: null, any: null, end: null, other: null};
            r8 = void 0;
            r10 = make21106(r8);
            r13.literal = r10;
            r10 = make21107(r8);
            r13.class = r10;
            r10 = make21108(r8);
            r13.any = r10;
            r10 = make21109(r8);
            r13.end = r10;
            r10 = make21110(r8);
            r13.other = r10;
            r10 = globalThis;
            r15 = H.globalValue("Array");
            r19 = r14.length;
            r12 = void 0;
            r20 = r12;
            r11 = Reflect.construct(r15, [r19]);
            r11 = H.isObject(r11) ? r11 : r12;
            r12 = r14.length;
            r7 = 0;
            r9 = r7 < r12;
            r5 = 1;
            r0 = 0;
            if (!r9) { block = 142; continue; }
          case 107:
            r15 = r14[r0];
            r12 = r15.type;
            r12 = r13[r12];
            r12 = Reflect.apply(r12, r13, [r15]);
            r11[r0] = r12;
            r0 = r0 + r5;
            r12 = r14.length;
            if (r0 < r12) { block = 107; continue; }
          case 142:
            r12 = r11.sort;
            r12 = Reflect.apply(r12, r11, []);
            r12 = r11.length;
            if (!(r12 > r7)) { block = 243; continue; }
            r12 = r11.length;
            r9 = r5 < r12;
            r2 = r5;
            r1 = r2;
            r0 = r1;
            if (!r9) { block = 237; continue; }
          case 181:
            r4 = r1 - r5;
            r13 = r11[r4];
            r12 = r11[r1];
            r6 = r2;
            r4 = r1;
            r3 = r6;
            if (r13 === r12) { block = 218; continue; }
            r12 = r11[r4];
            r11[r6] = r12;
            r3 = r6 + r5;
          case 218:
            r1 = r4 + r5;
            r12 = r11.length;
            r2 = r3;
            r0 = r2;
            if (r1 < r12) { block = 181; continue; }
          case 237:
            r11.length = r0;
          case 243:
            r12 = r11.length;
            if (r5 === r12) { block = 343; continue; }
            r0 = 2;
            if (r0 === r12) { block = 319; continue; }
            r12 = r11.slice;
            r0 = -1;
            r14 = Reflect.apply(r12, r11, [r7, r0]);
            r13 = r14.join;
            r12 = ", ";
            r13 = Reflect.apply(r13, r14, [r12]);
            r12 = ", or ";
            r13 = r13 + r12;
            r12 = r11.length;
            r5 = r12 - r5;
            r12 = r11[r5];
            r12 = r13 + r12;
            block = 347; continue;
          case 319:
            r14 = r11[0];
            r13 = " or ";
            r14 = r14 + r13;
            r13 = r11[1];
            r12 = r14 + r13;
            block = 347; continue;
          case 343:
            r12 = r11[0];
          case 347:
            r16 = arg2;
            r11 = "Expected ";
            r14 = r11 + r12;
            r13 = "end of input";
            if (!r16) { block = 630; continue; }
            r15 = r16.replace;
            r12 = "\\\\";
            r11 = new RegExp("\\\\", "g");
            r16 = Reflect.apply(r15, r16, [r11, r12]);
            r15 = r16.replace;
            r12 = "\\\"";
            r11 = new RegExp("\"", "g");
            r16 = Reflect.apply(r15, r16, [r11, r12]);
            r15 = r16.replace;
            r12 = "\\0";
            r11 = new RegExp("\\0", "g");
            r16 = Reflect.apply(r15, r16, [r11, r12]);
            r15 = r16.replace;
            r12 = "\\t";
            r11 = new RegExp("\\t", "g");
            r16 = Reflect.apply(r15, r16, [r11, r12]);
            r15 = r16.replace;
            r12 = "\\n";
            r11 = new RegExp("\\n", "g");
            r16 = Reflect.apply(r15, r16, [r11, r12]);
            r15 = r16.replace;
            r12 = "\\r";
            r11 = new RegExp("\\r", "g");
            r16 = Reflect.apply(r15, r16, [r11, r12]);
            r15 = r16.replace;
            r12 = make31061(r8);
            r11 = new RegExp("[\\x00-\\x0F]", "g");
            r16 = Reflect.apply(r15, r16, [r11, r12]);
            r15 = r16.replace;
            r12 = make31062(r8);
            r11 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
            r11 = Reflect.apply(r15, r16, [r11, r12]);
            r12 = "\"";
            r11 = r12 + r11;
            r13 = r11 + r12;
          case 630:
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

  // F21079 · ctor
  function make21079(env) {
    return H.capture(function ctor() {
      "use strict";
      const value = env[0];
      this.constructor = value;
      return void 0;
    }, env);
  }

  // F21080 · peg$computeLocation
  function make21080(env) {
    return H.capture(function peg$computeLocation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r4 = arg1;
            r8 = r7[49];
            r9 = r8[r4];
            r6 = r8;
            if (r9) { block = 186; continue; }
            r3 = 1;
            r0 = r4 - r3;
            r10 = r8[r0];
            r1 = r0;
            r0 = r1;
            if (r10) { block = 67; continue; }
          case 43:
            r2 = r1 - r3;
            r11 = r7[49];
            r10 = r11[r2];
            r1 = r2;
            r0 = r1;
            r8 = r11;
            if (!r10) { block = 43; continue; }
          case 67:
            r10 = r8[r0];
            r8 = {line: null, column: null};
            r11 = r10.line;
            r8.line = r11;
            r10 = r10.column;
            r8.column = r10;
            r1 = 10;
            if (!(r0 < r4)) { block = 172; continue; }
          case 104:
            r11 = r7[0];
            r10 = r11.charCodeAt;
            r10 = Reflect.apply(r10, r11, [r0]);
            r2 = r0;
            if (r10 === r1) { block = 143; continue; }
            r10 = r8.column;
            r10 = H.inc(r10);
            r8.column = r10;
            block = 164; continue;
          case 143:
            r10 = r8.line;
            r10 = H.inc(r10);
            r8.line = r10;
            r8.column = r3;
          case 164:
            r0 = r2 + r3;
            if (r0 < r4) { block = 104; continue; }
          case 172:
            r10 = r7[49];
            r10[r4] = r8;
            r6 = r10;
            r9 = r8;
          case 186:
            r5 = arg2;
            r8 = r6[r5];
            if (r8) { block = 359; continue; }
            r3 = 1;
            r0 = r5 - r3;
            r10 = r6[r0];
            r1 = r0;
            r0 = r1;
            if (r10) { block = 243; continue; }
          case 219:
            r2 = r1 - r3;
            r11 = r7[49];
            r10 = r11[r2];
            r1 = r2;
            r0 = r1;
            r6 = r11;
            if (!r10) { block = 219; continue; }
          case 243:
            r10 = r6[r0];
            r6 = {line: null, column: null};
            r11 = r10.line;
            r6.line = r11;
            r10 = r10.column;
            r6.column = r10;
            r1 = 10;
            if (!(r0 < r5)) { block = 348; continue; }
          case 280:
            r11 = r7[0];
            r10 = r11.charCodeAt;
            r10 = Reflect.apply(r10, r11, [r0]);
            r2 = r0;
            if (r10 === r1) { block = 319; continue; }
            r10 = r6.column;
            r10 = H.inc(r10);
            r6.column = r10;
            block = 340; continue;
          case 319:
            r10 = r6.line;
            r10 = H.inc(r10);
            r6.line = r10;
            r6.column = r3;
          case 340:
            r0 = r2 + r3;
            if (r0 < r5) { block = 280; continue; }
          case 348:
            r7 = r7[49];
            r7[r5] = r6;
            r8 = r6;
          case 359:
            r6 = {start: null, end: null};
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

  // F21081 · peg$parsetransformList
  function make21081(env) {
    return H.capture(function peg$parsetransformList() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = r6[48];
            r8 = r6[59];
            r10 = r6[46];
            r7 = r10.test;
            r9 = r6[0];
            r5 = r9.charAt;
            r2 = r6[48];
            r5 = Reflect.apply(r5, r9, [r2]);
            r5 = Reflect.apply(r7, r10, [r5]);
            if (r5) { block = 118; continue; }
            r5 = r6[1];
            r2 = r6[52];
            r1 = 0;
            r7 = r5;
            if (!(r2 === r1)) { block = 144; continue; }
            r12 = r6[47];
            r2 = r6[48];
            r3 = r6[50];
            r7 = r5;
            if (r2 < r3) { block = 144; continue; }
            if (!(r2 > r3)) { block = 99; continue; }
            r6[50] = r2;
            r10 = [];
            r6[51] = r10;
          case 99:
            r11 = r6[51];
            r10 = r11.push;
            r10 = Reflect.apply(r10, r11, [r12]);
            r7 = r5;
            block = 144; continue;
          case 118:
            r5 = r9.charAt;
            r2 = r6[48];
            r7 = Reflect.apply(r5, r9, [r2]);
            r2 = r6[48];
            r1 = H.inc(r2);
            r6[48] = r1;
          case 144:
            r5 = [];
            r11 = r6[1];
            r1 = 0;
            if (r7 === r11) { block = 323; continue; }
          case 161:
            r9 = r5.push;
            r9 = Reflect.apply(r9, r5, [r7]);
            r12 = r6[59];
            r14 = r6[46];
            r10 = r14.test;
            r13 = r6[0];
            r9 = r13.charAt;
            r2 = r6[48];
            r9 = Reflect.apply(r9, r13, [r2]);
            r9 = Reflect.apply(r10, r14, [r9]);
            if (r9) { block = 280; continue; }
            r9 = r6[1];
            r2 = r6[52];
            r10 = r9;
            if (!(r2 === r1)) { block = 306; continue; }
            r16 = r6[47];
            r2 = r6[48];
            r3 = r6[50];
            r10 = r9;
            if (r2 < r3) { block = 306; continue; }
            if (!(r2 > r3)) { block = 261; continue; }
            r6[50] = r2;
            r14 = [];
            r6[51] = r14;
          case 261:
            r15 = r6[51];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r16]);
            r10 = r9;
            block = 306; continue;
          case 280:
            r9 = r13.charAt;
            r2 = r6[48];
            r10 = Reflect.apply(r9, r13, [r2]);
            r2 = r6[48];
            r0 = H.inc(r2);
            r6[48] = r0;
          case 306:
            r11 = r6[1];
            r7 = r10;
            r8 = r12;
            if (!(r7 === r11)) { block = 161; continue; }
          case 323:
            if (!(r5 === r11)) { block = 339; continue; }
            r6[48] = r4;
            r5 = r11;
            block = 582; continue;
          case 339:
            r7 = r6[53];
            r7 = Reflect.apply(r7, r1, []);
            if (!(r7 === r11)) { block = 353; continue; }
            r7 = null;
          case 353:
            if (!(r7 === r11)) { block = 369; continue; }
            r6[48] = r4;
            r5 = r11;
            block = 582; continue;
          case 369:
            r9 = [];
            r2 = void 0;
            r10 = Reflect.apply(r8, r2, []);
            r8 = r11;
            if (r10 === r11) { block = 544; continue; }
          case 389:
            r11 = r9.push;
            r11 = Reflect.apply(r11, r9, [r10]);
            r14 = r6[46];
            r12 = r14.test;
            r13 = r6[0];
            r11 = r13.charAt;
            r2 = r6[48];
            r11 = Reflect.apply(r11, r13, [r2]);
            r11 = Reflect.apply(r12, r14, [r11]);
            if (r11) { block = 504; continue; }
            r11 = r6[1];
            r2 = r6[52];
            r12 = r11;
            if (!(r2 === r1)) { block = 530; continue; }
            r16 = r6[47];
            r2 = r6[48];
            r3 = r6[50];
            r12 = r11;
            if (r2 < r3) { block = 530; continue; }
            if (!(r2 > r3)) { block = 485; continue; }
            r6[50] = r2;
            r14 = [];
            r6[51] = r14;
          case 485:
            r15 = r6[51];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r16]);
            r12 = r11;
            block = 530; continue;
          case 504:
            r11 = r13.charAt;
            r2 = r6[48];
            r12 = Reflect.apply(r11, r13, [r2]);
            r2 = r6[48];
            r0 = H.inc(r2);
            r6[48] = r0;
          case 530:
            r8 = r6[1];
            r10 = r12;
            if (!(r10 === r8)) { block = 389; continue; }
          case 544:
            if (!(r9 === r8)) { block = 557; continue; }
            r6[48] = r4;
            r5 = r8;
            block = 582; continue;
          case 557:
            r6 = r6[2];
            r5 = r7;
            if (typeof r6 === "function") { block = 582; continue; }
            r17 = "Trying to call a non-function";
            r6 = H.invalid(r17);
          case 582:
            return r5;
        }
      }
    }, env);
  }

  // F21082 · peg$parsetransforms
  function make21082(env) {
    return H.capture(function peg$parsetransforms() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = r3[48];
            r2 = r3[54];
            r0 = 0;
            r7 = Reflect.apply(r2, r0, []);
            r9 = r3[1];
            if (!(r7 === r9)) { block = 40; continue; }
            r3[48] = r1;
            r2 = r9;
            r4 = r2;
            block = 315; continue;
          case 40:
            r6 = [];
            r5 = r3[56];
            r8 = Reflect.apply(r5, r0, []);
            r5 = r9;
            if (r8 === r9) { block = 85; continue; }
          case 59:
            r9 = r6.push;
            r9 = Reflect.apply(r9, r6, [r8]);
            r9 = r3[56];
            r8 = Reflect.apply(r9, r0, []);
            r5 = r3[1];
            if (!(r8 === r5)) { block = 59; continue; }
          case 85:
            if (!(r6 === r5)) { block = 104; continue; }
            r3[48] = r1;
            r2 = r5;
            r4 = r2;
            block = 315; continue;
          case 104:
            r6 = r3[53];
            r6 = Reflect.apply(r6, r0, []);
            if (!(r6 === r5)) { block = 131; continue; }
            r3[48] = r1;
            r2 = r5;
            r4 = r2;
            block = 315; continue;
          case 131:
            r8 = r3[3];
            if (typeof r8 === "function") { block = 153; continue; }
            r21 = "Trying to call a non-function";
            r8 = H.invalid(r21);
          case 153:
            r19 = r7[0];
            r10 = r7[1];
            r18 = r7[2];
            r15 = r7[3];
            r14 = r7[4];
            r7 = r7[5];
            r17 = r6[0];
            r16 = r6[1];
            r13 = r6[2];
            r9 = r6[3];
            r8 = r6[4];
            r6 = r6[5];
            r12 = r19 * r17;
            r11 = r10 * r9;
            r12 = r12 + r11;
            r20 = r19 * r16;
            r11 = r10 * r8;
            r11 = r20 + r11;
            r19 = r19 * r13;
            r10 = r10 * r6;
            r10 = r19 + r10;
            r10 = r10 + r18;
            r17 = r15 * r17;
            r9 = r14 * r9;
            r9 = r17 + r9;
            r16 = r15 * r16;
            r8 = r14 * r8;
            r8 = r16 + r8;
            r13 = r15 * r13;
            r6 = r14 * r6;
            r6 = r13 + r6;
            r7 = r6 + r7;
            r6 = [];
            r6[0] = r12;
            r6[1] = r11;
            r6[2] = r10;
            r6[3] = r9;
            r6[4] = r8;
            r6[5] = r7;
            r2 = r6;
            r4 = r5;
          case 315:
            if (!(r2 === r4)) { block = 327; continue; }
            r3 = r3[54];
            r2 = Reflect.apply(r3, r0, []);
          case 327:
            return r2;
        }
      }
    }, env);
  }

  // F21083 · peg$parsetransform
  function make21083(env) {
    return H.capture(function peg$parsetransform() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r7 = r13[48];
            r11 = r13[0];
            r8 = r11.substr;
            r4 = r13[48];
            r1 = 6;
            r8 = Reflect.apply(r8, r11, [r4, r1]);
            r9 = r13[4];
            if (r8 === r9) { block = 109; continue; }
            r10 = r13[1];
            r4 = r13[52];
            r2 = 0;
            r8 = r10;
            if (!(r4 === r2)) { block = 124; continue; }
            r15 = r13[5];
            r4 = r13[48];
            r5 = r13[50];
            r8 = r10;
            if (r4 < r5) { block = 124; continue; }
            if (!(r4 > r5)) { block = 90; continue; }
            r13[50] = r4;
            r12 = [];
            r13[51] = r12;
          case 90:
            r14 = r13[51];
            r12 = r14.push;
            r12 = Reflect.apply(r12, r14, [r15]);
            r8 = r10;
            block = 124; continue;
          case 109:
            r4 = r13[48];
            r2 = r4 + r1;
            r13[48] = r2;
            r8 = r9;
          case 124:
            r18 = r13[1];
            if (!(r8 === r18)) { block = 150; continue; }
            r13[48] = r7;
            r9 = r18;
            r14 = r11;
            r8 = r9;
            block = 1497; continue;
          case 150:
            r10 = r13[59];
            r16 = r13[46];
            r15 = r16.test;
            r12 = r11.charAt;
            r4 = r13[48];
            r12 = Reflect.apply(r12, r11, [r4]);
            r12 = Reflect.apply(r15, r16, [r12]);
            if (r12) { block = 253; continue; }
            r4 = r13[52];
            r2 = 0;
            r16 = r18;
            if (!(r4 === r2)) { block = 279; continue; }
            r17 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r16 = r18;
            if (r4 < r5) { block = 279; continue; }
            if (!(r4 > r5)) { block = 234; continue; }
            r13[50] = r4;
            r12 = [];
            r13[51] = r12;
          case 234:
            r15 = r13[51];
            r12 = r15.push;
            r12 = Reflect.apply(r12, r15, [r17]);
            r16 = r18;
            block = 279; continue;
          case 253:
            r12 = r11.charAt;
            r4 = r13[48];
            r16 = Reflect.apply(r12, r11, [r4]);
            r4 = r13[48];
            r2 = H.inc(r4);
            r13[48] = r2;
          case 279:
            r15 = [];
            r2 = 0;
            r12 = r18;
            r17 = r12;
            if (r16 === r18) { block = 466; continue; }
          case 298:
            r18 = r15.push;
            r18 = Reflect.apply(r18, r15, [r16]);
            r20 = r13[59];
            r22 = r13[46];
            r19 = r22.test;
            r21 = r13[0];
            r18 = r21.charAt;
            r4 = r13[48];
            r18 = Reflect.apply(r18, r21, [r4]);
            r18 = Reflect.apply(r19, r22, [r18]);
            if (r18) { block = 417; continue; }
            r18 = r13[1];
            r4 = r13[52];
            r19 = r18;
            if (!(r4 === r2)) { block = 443; continue; }
            r24 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r19 = r18;
            if (r4 < r5) { block = 443; continue; }
            if (!(r4 > r5)) { block = 398; continue; }
            r13[50] = r4;
            r22 = [];
            r13[51] = r22;
          case 398:
            r23 = r13[51];
            r22 = r23.push;
            r22 = Reflect.apply(r22, r23, [r24]);
            r19 = r18;
            block = 443; continue;
          case 417:
            r18 = r21.charAt;
            r4 = r13[48];
            r19 = Reflect.apply(r18, r21, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 443:
            r12 = r13[1];
            r16 = r19;
            r11 = r21;
            r10 = r20;
            r17 = r12;
            if (!(r16 === r17)) { block = 298; continue; }
          case 466:
            if (!(r15 === r17)) { block = 488; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r17;
            block = 1497; continue;
          case 488:
            r15 = r11.charCodeAt;
            r4 = r13[48];
            r15 = Reflect.apply(r15, r11, [r4]);
            r0 = 40;
            if (r15 === r0) { block = 575; continue; }
            r4 = r13[52];
            r15 = r17;
            if (!(r4 === r2)) { block = 590; continue; }
            r19 = r13[7];
            r4 = r13[48];
            r5 = r13[50];
            r15 = r17;
            if (r4 < r5) { block = 590; continue; }
            if (!(r4 > r5)) { block = 556; continue; }
            r13[50] = r4;
            r16 = [];
            r13[51] = r16;
          case 556:
            r18 = r13[51];
            r16 = r18.push;
            r16 = Reflect.apply(r16, r18, [r19]);
            r15 = r17;
            block = 590; continue;
          case 575:
            r15 = r13[6];
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 590:
            if (!(r15 === r17)) { block = 612; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r17;
            block = 1497; continue;
          case 612:
            r15 = [];
            r4 = void 0;
            r16 = Reflect.apply(r10, r4, []);
            r23 = r17;
            if (r16 === r17) { block = 800; continue; }
          case 632:
            r17 = r15.push;
            r17 = Reflect.apply(r17, r15, [r16]);
            r19 = r13[59];
            r21 = r13[46];
            r18 = r21.test;
            r20 = r13[0];
            r17 = r20.charAt;
            r5 = r13[48];
            r17 = Reflect.apply(r17, r20, [r5]);
            r17 = Reflect.apply(r18, r21, [r17]);
            if (r17) { block = 751; continue; }
            r17 = r13[1];
            r5 = r13[52];
            r18 = r17;
            if (!(r5 === r2)) { block = 777; continue; }
            r24 = r13[47];
            r5 = r13[48];
            r6 = r13[50];
            r18 = r17;
            if (r5 < r6) { block = 777; continue; }
            if (!(r5 > r6)) { block = 732; continue; }
            r13[50] = r5;
            r21 = [];
            r13[51] = r21;
          case 732:
            r22 = r13[51];
            r21 = r22.push;
            r21 = Reflect.apply(r21, r22, [r24]);
            r18 = r17;
            block = 777; continue;
          case 751:
            r17 = r20.charAt;
            r5 = r13[48];
            r18 = Reflect.apply(r17, r20, [r5]);
            r5 = r13[48];
            r0 = H.inc(r5);
            r13[48] = r0;
          case 777:
            r12 = r13[1];
            r16 = r18;
            r11 = r20;
            r10 = r19;
            r23 = r12;
            if (!(r16 === r23)) { block = 632; continue; }
          case 800:
            if (!(r15 === r23)) { block = 822; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 822:
            r15 = r13[55];
            r20 = Reflect.apply(r15, r2, []);
            if (!(r20 === r23)) { block = 852; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 852:
            r21 = r13[56];
            r16 = Reflect.apply(r21, r2, []);
            if (!(r16 === r23)) { block = 882; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 882:
            r17 = Reflect.apply(r15, r2, []);
            if (!(r17 === r23)) { block = 908; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 908:
            r16 = Reflect.apply(r21, r2, []);
            if (!(r16 === r23)) { block = 934; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 934:
            r19 = Reflect.apply(r15, r2, []);
            if (!(r19 === r23)) { block = 960; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 960:
            r16 = Reflect.apply(r21, r2, []);
            if (!(r16 === r23)) { block = 986; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 986:
            r16 = Reflect.apply(r15, r2, []);
            if (!(r16 === r23)) { block = 1012; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 1012:
            r18 = Reflect.apply(r21, r2, []);
            if (!(r18 === r23)) { block = 1038; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 1038:
            r18 = Reflect.apply(r15, r2, []);
            if (!(r18 === r23)) { block = 1064; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 1064:
            r21 = Reflect.apply(r21, r2, []);
            if (!(r21 === r23)) { block = 1090; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 1090:
            r15 = Reflect.apply(r15, r2, []);
            if (!(r15 === r23)) { block = 1116; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r23;
            block = 1497; continue;
          case 1116:
            r21 = [];
            r22 = Reflect.apply(r10, r4, []);
            r10 = r23;
            if (r22 === r23) { block = 1295; continue; }
          case 1134:
            r23 = r21.push;
            r23 = Reflect.apply(r23, r21, [r22]);
            r26 = r13[46];
            r24 = r26.test;
            r25 = r13[0];
            r23 = r25.charAt;
            r4 = r13[48];
            r23 = Reflect.apply(r23, r25, [r4]);
            r23 = Reflect.apply(r24, r26, [r23]);
            if (r23) { block = 1249; continue; }
            r23 = r13[1];
            r4 = r13[52];
            r24 = r23;
            if (!(r4 === r2)) { block = 1275; continue; }
            r28 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r24 = r23;
            if (r4 < r5) { block = 1275; continue; }
            if (!(r4 > r5)) { block = 1230; continue; }
            r13[50] = r4;
            r26 = [];
            r13[51] = r26;
          case 1230:
            r27 = r13[51];
            r26 = r27.push;
            r26 = Reflect.apply(r26, r27, [r28]);
            r24 = r23;
            block = 1275; continue;
          case 1249:
            r23 = r25.charAt;
            r4 = r13[48];
            r24 = Reflect.apply(r23, r25, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 1275:
            r12 = r13[1];
            r22 = r24;
            r11 = r25;
            r10 = r12;
            if (!(r22 === r10)) { block = 1134; continue; }
          case 1295:
            if (!(r21 === r10)) { block = 1317; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r10;
            block = 1497; continue;
          case 1317:
            r21 = r11.charCodeAt;
            r4 = r13[48];
            r21 = Reflect.apply(r21, r11, [r4]);
            r0 = 41;
            if (r21 === r0) { block = 1404; continue; }
            r4 = r13[52];
            r21 = r10;
            if (!(r4 === r2)) { block = 1419; continue; }
            r24 = r13[9];
            r4 = r13[48];
            r5 = r13[50];
            r21 = r10;
            if (r4 < r5) { block = 1419; continue; }
            if (!(r4 > r5)) { block = 1385; continue; }
            r13[50] = r4;
            r22 = [];
            r13[51] = r22;
          case 1385:
            r23 = r13[51];
            r22 = r23.push;
            r22 = Reflect.apply(r22, r23, [r24]);
            r21 = r10;
            block = 1419; continue;
          case 1404:
            r21 = r13[8];
            r4 = r13[48];
            r2 = H.inc(r4);
            r13[48] = r2;
          case 1419:
            if (!(r21 === r10)) { block = 1438; continue; }
            r13[48] = r7;
            r9 = r12;
            r14 = r11;
            r8 = r10;
            block = 1497; continue;
          case 1438:
            r10 = r13[10];
            if (typeof r10 === "function") { block = 1460; continue; }
            r30 = "Trying to call a non-function";
            r10 = H.invalid(r30);
          case 1460:
            r10 = [];
            r10[0] = r20;
            r10[1] = r19;
            r10[2] = r18;
            r10[3] = r17;
            r10[4] = r16;
            r10[5] = r15;
            r9 = r12;
            r14 = r11;
            r8 = r10;
          case 1497:
            if (!(r8 === r9)) { block = 8121; continue; }
            r7 = r13[48];
            r10 = r14.substr;
            r4 = r13[48];
            r2 = 9;
            r10 = Reflect.apply(r10, r14, [r4, r2]);
            r11 = r13[11];
            if (r10 === r11) { block = 1602; continue; }
            r4 = r13[52];
            r0 = 0;
            r10 = r9;
            if (!(r4 === r0)) { block = 1617; continue; }
            r16 = r13[12];
            r4 = r13[48];
            r5 = r13[50];
            r10 = r9;
            if (r4 < r5) { block = 1617; continue; }
            if (!(r4 > r5)) { block = 1583; continue; }
            r13[50] = r4;
            r12 = [];
            r13[51] = r12;
          case 1583:
            r15 = r13[51];
            r12 = r15.push;
            r12 = Reflect.apply(r12, r15, [r16]);
            r10 = r9;
            block = 1617; continue;
          case 1602:
            r4 = r13[48];
            r2 = r4 + r2;
            r13[48] = r2;
            r10 = r11;
          case 1617:
            if (!(r10 === r9)) { block = 1639; continue; }
            r13[48] = r7;
            r20 = r9;
            r12 = r14;
            r10 = r20;
            block = 2823; continue;
          case 1639:
            r11 = r13[59];
            r17 = r13[46];
            r16 = r17.test;
            r15 = r14.charAt;
            r4 = r13[48];
            r15 = Reflect.apply(r15, r14, [r4]);
            r15 = Reflect.apply(r16, r17, [r15]);
            if (r15) { block = 1742; continue; }
            r4 = r13[52];
            r2 = 0;
            r17 = r9;
            if (!(r4 === r2)) { block = 1768; continue; }
            r18 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r9;
            if (r4 < r5) { block = 1768; continue; }
            if (!(r4 > r5)) { block = 1723; continue; }
            r13[50] = r4;
            r15 = [];
            r13[51] = r15;
          case 1723:
            r16 = r13[51];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r18]);
            r17 = r9;
            block = 1768; continue;
          case 1742:
            r15 = r14.charAt;
            r4 = r13[48];
            r17 = Reflect.apply(r15, r14, [r4]);
            r4 = r13[48];
            r2 = H.inc(r4);
            r13[48] = r2;
          case 1768:
            r16 = [];
            r2 = 0;
            r15 = r9;
            r18 = r15;
            if (r17 === r9) { block = 1955; continue; }
          case 1787:
            r19 = r16.push;
            r19 = Reflect.apply(r19, r16, [r17]);
            r22 = r13[59];
            r24 = r13[46];
            r21 = r24.test;
            r23 = r13[0];
            r19 = r23.charAt;
            r4 = r13[48];
            r19 = Reflect.apply(r19, r23, [r4]);
            r19 = Reflect.apply(r21, r24, [r19]);
            if (r19) { block = 1906; continue; }
            r19 = r13[1];
            r4 = r13[52];
            r21 = r19;
            if (!(r4 === r2)) { block = 1932; continue; }
            r26 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r21 = r19;
            if (r4 < r5) { block = 1932; continue; }
            if (!(r4 > r5)) { block = 1887; continue; }
            r13[50] = r4;
            r24 = [];
            r13[51] = r24;
          case 1887:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r21 = r19;
            block = 1932; continue;
          case 1906:
            r19 = r23.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r19, r23, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 1932:
            r15 = r13[1];
            r17 = r21;
            r14 = r23;
            r11 = r22;
            r18 = r15;
            if (!(r17 === r18)) { block = 1787; continue; }
          case 1955:
            if (!(r16 === r18)) { block = 1977; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r18;
            block = 2823; continue;
          case 1977:
            r16 = r14.charCodeAt;
            r4 = r13[48];
            r16 = Reflect.apply(r16, r14, [r4]);
            r0 = 40;
            if (r16 === r0) { block = 2064; continue; }
            r4 = r13[52];
            r16 = r18;
            if (!(r4 === r2)) { block = 2079; continue; }
            r21 = r13[7];
            r4 = r13[48];
            r5 = r13[50];
            r16 = r18;
            if (r4 < r5) { block = 2079; continue; }
            if (!(r4 > r5)) { block = 2045; continue; }
            r13[50] = r4;
            r17 = [];
            r13[51] = r17;
          case 2045:
            r19 = r13[51];
            r17 = r19.push;
            r17 = Reflect.apply(r17, r19, [r21]);
            r16 = r18;
            block = 2079; continue;
          case 2064:
            r16 = r13[6];
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 2079:
            if (!(r16 === r18)) { block = 2101; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r18;
            block = 2823; continue;
          case 2101:
            r16 = [];
            r4 = void 0;
            r17 = Reflect.apply(r11, r4, []);
            r21 = r18;
            if (r17 === r18) { block = 2289; continue; }
          case 2121:
            r18 = r16.push;
            r18 = Reflect.apply(r18, r16, [r17]);
            r22 = r13[59];
            r24 = r13[46];
            r19 = r24.test;
            r23 = r13[0];
            r18 = r23.charAt;
            r5 = r13[48];
            r18 = Reflect.apply(r18, r23, [r5]);
            r18 = Reflect.apply(r19, r24, [r18]);
            if (r18) { block = 2240; continue; }
            r18 = r13[1];
            r5 = r13[52];
            r19 = r18;
            if (!(r5 === r2)) { block = 2266; continue; }
            r26 = r13[47];
            r5 = r13[48];
            r6 = r13[50];
            r19 = r18;
            if (r5 < r6) { block = 2266; continue; }
            if (!(r5 > r6)) { block = 2221; continue; }
            r13[50] = r5;
            r24 = [];
            r13[51] = r24;
          case 2221:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r19 = r18;
            block = 2266; continue;
          case 2240:
            r18 = r23.charAt;
            r5 = r13[48];
            r19 = Reflect.apply(r18, r23, [r5]);
            r5 = r13[48];
            r0 = H.inc(r5);
            r13[48] = r0;
          case 2266:
            r15 = r13[1];
            r17 = r19;
            r14 = r23;
            r11 = r22;
            r21 = r15;
            if (!(r17 === r21)) { block = 2121; continue; }
          case 2289:
            if (!(r16 === r21)) { block = 2311; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r21;
            block = 2823; continue;
          case 2311:
            r18 = r13[55];
            r17 = Reflect.apply(r18, r2, []);
            if (!(r17 === r21)) { block = 2341; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r21;
            block = 2823; continue;
          case 2341:
            r5 = r13[48];
            r16 = r13[56];
            r16 = Reflect.apply(r16, r2, []);
            if (!(r16 === r15)) { block = 2366; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 2408; continue;
          case 2366:
            r19 = Reflect.apply(r18, r2, []);
            if (!(r19 === r15)) { block = 2383; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 2408; continue;
          case 2383:
            r18 = r13[28];
            r16 = r19;
            if (typeof r18 === "function") { block = 2408; continue; }
            r30 = "Trying to call a non-function";
            r18 = H.invalid(r30);
          case 2408:
            if (!(r16 === r21)) { block = 2414; continue; }
            r16 = null;
          case 2414:
            if (!(r16 === r21)) { block = 2436; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r21;
            block = 2823; continue;
          case 2436:
            r18 = [];
            r19 = Reflect.apply(r11, r4, []);
            r11 = r21;
            if (r19 === r21) { block = 2615; continue; }
          case 2454:
            r21 = r18.push;
            r21 = Reflect.apply(r21, r18, [r19]);
            r24 = r13[46];
            r22 = r24.test;
            r23 = r13[0];
            r21 = r23.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r21, r23, [r4]);
            r21 = Reflect.apply(r22, r24, [r21]);
            if (r21) { block = 2569; continue; }
            r21 = r13[1];
            r4 = r13[52];
            r22 = r21;
            if (!(r4 === r2)) { block = 2595; continue; }
            r26 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r22 = r21;
            if (r4 < r5) { block = 2595; continue; }
            if (!(r4 > r5)) { block = 2550; continue; }
            r13[50] = r4;
            r24 = [];
            r13[51] = r24;
          case 2550:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r22 = r21;
            block = 2595; continue;
          case 2569:
            r21 = r23.charAt;
            r4 = r13[48];
            r22 = Reflect.apply(r21, r23, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 2595:
            r15 = r13[1];
            r19 = r22;
            r14 = r23;
            r11 = r15;
            if (!(r19 === r11)) { block = 2454; continue; }
          case 2615:
            if (!(r18 === r11)) { block = 2637; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r11;
            block = 2823; continue;
          case 2637:
            r18 = r14.charCodeAt;
            r4 = r13[48];
            r18 = Reflect.apply(r18, r14, [r4]);
            r0 = 41;
            if (r18 === r0) { block = 2724; continue; }
            r4 = r13[52];
            r18 = r11;
            if (!(r4 === r2)) { block = 2739; continue; }
            r22 = r13[9];
            r4 = r13[48];
            r5 = r13[50];
            r18 = r11;
            if (r4 < r5) { block = 2739; continue; }
            if (!(r4 > r5)) { block = 2705; continue; }
            r13[50] = r4;
            r19 = [];
            r13[51] = r19;
          case 2705:
            r21 = r13[51];
            r19 = r21.push;
            r19 = Reflect.apply(r19, r21, [r22]);
            r18 = r11;
            block = 2739; continue;
          case 2724:
            r18 = r13[8];
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 2739:
            if (!(r18 === r11)) { block = 2758; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r11;
            block = 2823; continue;
          case 2758:
            r11 = r13[13];
            if (typeof r11 === "function") { block = 2780; continue; }
            r30 = "Trying to call a non-function";
            r11 = H.invalid(r30);
          case 2780:
            r11 = [1, 0];
            r11[2] = r17;
            r11[3] = r2;
            r0 = 1;
            r11[4] = r0;
            if (r16) { block = 2810; continue; }
            r16 = 0;
          case 2810:
            r11[5] = r16;
            r20 = r15;
            r12 = r14;
            r10 = r11;
          case 2823:
            r8 = r10;
            if (!(r8 === r9)) { block = 8121; continue; }
            r7 = r13[48];
            r10 = r12.substr;
            r4 = r13[48];
            r2 = 5;
            r10 = Reflect.apply(r10, r12, [r4, r2]);
            r11 = r13[14];
            if (r10 === r11) { block = 2931; continue; }
            r4 = r13[52];
            r0 = 0;
            r10 = r20;
            if (!(r4 === r0)) { block = 2946; continue; }
            r16 = r13[15];
            r4 = r13[48];
            r5 = r13[50];
            r10 = r20;
            if (r4 < r5) { block = 2946; continue; }
            if (!(r4 > r5)) { block = 2912; continue; }
            r13[50] = r4;
            r14 = [];
            r13[51] = r14;
          case 2912:
            r15 = r13[51];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r16]);
            r10 = r20;
            block = 2946; continue;
          case 2931:
            r4 = r13[48];
            r0 = r4 + r2;
            r13[48] = r0;
            r10 = r11;
          case 2946:
            if (!(r10 === r20)) { block = 2968; continue; }
            r13[48] = r7;
            r19 = r20;
            r14 = r12;
            r10 = r19;
            block = 4155; continue;
          case 2968:
            r11 = r13[59];
            r17 = r13[46];
            r16 = r17.test;
            r15 = r12.charAt;
            r4 = r13[48];
            r15 = Reflect.apply(r15, r12, [r4]);
            r15 = Reflect.apply(r16, r17, [r15]);
            if (r15) { block = 3071; continue; }
            r4 = r13[52];
            r0 = 0;
            r17 = r20;
            if (!(r4 === r0)) { block = 3097; continue; }
            r18 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r20;
            if (r4 < r5) { block = 3097; continue; }
            if (!(r4 > r5)) { block = 3052; continue; }
            r13[50] = r4;
            r15 = [];
            r13[51] = r15;
          case 3052:
            r16 = r13[51];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r18]);
            r17 = r20;
            block = 3097; continue;
          case 3071:
            r15 = r12.charAt;
            r4 = r13[48];
            r17 = Reflect.apply(r15, r12, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 3097:
            r16 = [];
            r0 = 0;
            r15 = r20;
            r18 = r15;
            if (r17 === r20) { block = 3284; continue; }
          case 3116:
            r20 = r16.push;
            r20 = Reflect.apply(r20, r16, [r17]);
            r22 = r13[59];
            r24 = r13[46];
            r21 = r24.test;
            r23 = r13[0];
            r20 = r23.charAt;
            r4 = r13[48];
            r20 = Reflect.apply(r20, r23, [r4]);
            r20 = Reflect.apply(r21, r24, [r20]);
            if (r20) { block = 3235; continue; }
            r20 = r13[1];
            r4 = r13[52];
            r21 = r20;
            if (!(r4 === r0)) { block = 3261; continue; }
            r26 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r21 = r20;
            if (r4 < r5) { block = 3261; continue; }
            if (!(r4 > r5)) { block = 3216; continue; }
            r13[50] = r4;
            r24 = [];
            r13[51] = r24;
          case 3216:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r21 = r20;
            block = 3261; continue;
          case 3235:
            r20 = r23.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r20, r23, [r4]);
            r4 = r13[48];
            r3 = H.inc(r4);
            r13[48] = r3;
          case 3261:
            r15 = r13[1];
            r17 = r21;
            r12 = r23;
            r11 = r22;
            r18 = r15;
            if (!(r17 === r18)) { block = 3116; continue; }
          case 3284:
            if (!(r16 === r18)) { block = 3306; continue; }
            r13[48] = r7;
            r19 = r15;
            r14 = r12;
            r10 = r18;
            block = 4155; continue;
          case 3306:
            r16 = r12.charCodeAt;
            r4 = r13[48];
            r16 = Reflect.apply(r16, r12, [r4]);
            r3 = 40;
            if (r16 === r3) { block = 3393; continue; }
            r4 = r13[52];
            r16 = r18;
            if (!(r4 === r0)) { block = 3408; continue; }
            r21 = r13[7];
            r4 = r13[48];
            r5 = r13[50];
            r16 = r18;
            if (r4 < r5) { block = 3408; continue; }
            if (!(r4 > r5)) { block = 3374; continue; }
            r13[50] = r4;
            r17 = [];
            r13[51] = r17;
          case 3374:
            r20 = r13[51];
            r17 = r20.push;
            r17 = Reflect.apply(r17, r20, [r21]);
            r16 = r18;
            block = 3408; continue;
          case 3393:
            r16 = r13[6];
            r4 = r13[48];
            r3 = H.inc(r4);
            r13[48] = r3;
          case 3408:
            if (!(r16 === r18)) { block = 3430; continue; }
            r13[48] = r7;
            r19 = r15;
            r14 = r12;
            r10 = r18;
            block = 4155; continue;
          case 3430:
            r16 = [];
            r4 = void 0;
            r17 = Reflect.apply(r11, r4, []);
            r21 = r18;
            if (r17 === r18) { block = 3618; continue; }
          case 3450:
            r18 = r16.push;
            r18 = Reflect.apply(r18, r16, [r17]);
            r22 = r13[59];
            r24 = r13[46];
            r20 = r24.test;
            r23 = r13[0];
            r18 = r23.charAt;
            r5 = r13[48];
            r18 = Reflect.apply(r18, r23, [r5]);
            r18 = Reflect.apply(r20, r24, [r18]);
            if (r18) { block = 3569; continue; }
            r18 = r13[1];
            r5 = r13[52];
            r20 = r18;
            if (!(r5 === r0)) { block = 3595; continue; }
            r26 = r13[47];
            r5 = r13[48];
            r6 = r13[50];
            r20 = r18;
            if (r5 < r6) { block = 3595; continue; }
            if (!(r5 > r6)) { block = 3550; continue; }
            r13[50] = r5;
            r24 = [];
            r13[51] = r24;
          case 3550:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r20 = r18;
            block = 3595; continue;
          case 3569:
            r18 = r23.charAt;
            r5 = r13[48];
            r20 = Reflect.apply(r18, r23, [r5]);
            r5 = r13[48];
            r3 = H.inc(r5);
            r13[48] = r3;
          case 3595:
            r15 = r13[1];
            r17 = r20;
            r12 = r23;
            r11 = r22;
            r21 = r15;
            if (!(r17 === r21)) { block = 3450; continue; }
          case 3618:
            if (!(r16 === r21)) { block = 3640; continue; }
            r13[48] = r7;
            r19 = r15;
            r14 = r12;
            r10 = r21;
            block = 4155; continue;
          case 3640:
            r18 = r13[55];
            r17 = Reflect.apply(r18, r0, []);
            if (!(r17 === r21)) { block = 3670; continue; }
            r13[48] = r7;
            r19 = r15;
            r14 = r12;
            r10 = r21;
            block = 4155; continue;
          case 3670:
            r5 = r13[48];
            r16 = r13[56];
            r16 = Reflect.apply(r16, r0, []);
            if (!(r16 === r15)) { block = 3695; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 3737; continue;
          case 3695:
            r20 = Reflect.apply(r18, r0, []);
            if (!(r20 === r15)) { block = 3712; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 3737; continue;
          case 3712:
            r18 = r13[28];
            r16 = r20;
            if (typeof r18 === "function") { block = 3737; continue; }
            r30 = "Trying to call a non-function";
            r18 = H.invalid(r30);
          case 3737:
            if (!(r16 === r21)) { block = 3743; continue; }
            r16 = null;
          case 3743:
            if (!(r16 === r21)) { block = 3765; continue; }
            r13[48] = r7;
            r19 = r15;
            r14 = r12;
            r10 = r21;
            block = 4155; continue;
          case 3765:
            r18 = [];
            r20 = Reflect.apply(r11, r4, []);
            r11 = r21;
            if (r20 === r21) { block = 3944; continue; }
          case 3783:
            r21 = r18.push;
            r21 = Reflect.apply(r21, r18, [r20]);
            r24 = r13[46];
            r22 = r24.test;
            r23 = r13[0];
            r21 = r23.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r21, r23, [r4]);
            r21 = Reflect.apply(r22, r24, [r21]);
            if (r21) { block = 3898; continue; }
            r21 = r13[1];
            r4 = r13[52];
            r22 = r21;
            if (!(r4 === r0)) { block = 3924; continue; }
            r26 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r22 = r21;
            if (r4 < r5) { block = 3924; continue; }
            if (!(r4 > r5)) { block = 3879; continue; }
            r13[50] = r4;
            r24 = [];
            r13[51] = r24;
          case 3879:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r22 = r21;
            block = 3924; continue;
          case 3898:
            r21 = r23.charAt;
            r4 = r13[48];
            r22 = Reflect.apply(r21, r23, [r4]);
            r4 = r13[48];
            r3 = H.inc(r4);
            r13[48] = r3;
          case 3924:
            r15 = r13[1];
            r20 = r22;
            r12 = r23;
            r11 = r15;
            if (!(r20 === r11)) { block = 3783; continue; }
          case 3944:
            if (!(r18 === r11)) { block = 3966; continue; }
            r13[48] = r7;
            r19 = r15;
            r14 = r12;
            r10 = r11;
            block = 4155; continue;
          case 3966:
            r18 = r12.charCodeAt;
            r4 = r13[48];
            r18 = Reflect.apply(r18, r12, [r4]);
            r3 = 41;
            if (r18 === r3) { block = 4053; continue; }
            r4 = r13[52];
            r18 = r11;
            if (!(r4 === r0)) { block = 4068; continue; }
            r22 = r13[9];
            r4 = r13[48];
            r5 = r13[50];
            r18 = r11;
            if (r4 < r5) { block = 4068; continue; }
            if (!(r4 > r5)) { block = 4034; continue; }
            r13[50] = r4;
            r20 = [];
            r13[51] = r20;
          case 4034:
            r21 = r13[51];
            r20 = r21.push;
            r20 = Reflect.apply(r20, r21, [r22]);
            r18 = r11;
            block = 4068; continue;
          case 4053:
            r18 = r13[8];
            r4 = r13[48];
            r3 = H.inc(r4);
            r13[48] = r3;
          case 4068:
            if (!(r18 === r11)) { block = 4087; continue; }
            r13[48] = r7;
            r19 = r15;
            r14 = r12;
            r10 = r11;
            block = 4155; continue;
          case 4087:
            r11 = r13[16];
            if (typeof r11 === "function") { block = 4109; continue; }
            r30 = "Trying to call a non-function";
            r11 = H.invalid(r30);
          case 4109:
            r11 = [];
            r11[0] = r17;
            r11[1] = r0;
            r11[2] = r0;
            r11[3] = r0;
            r7 = null;
            if (!(r16 === r7)) { block = 4138; continue; }
            r16 = r17;
          case 4138:
            r11[4] = r16;
            r11[5] = r0;
            r19 = r15;
            r14 = r12;
            r10 = r11;
          case 4155:
            r8 = r10;
            if (!(r8 === r9)) { block = 8121; continue; }
            r7 = r13[48];
            r10 = r14.substr;
            r4 = r13[48];
            r10 = Reflect.apply(r10, r14, [r4, r1]);
            r11 = r13[17];
            if (r10 === r11) { block = 4260; continue; }
            r4 = r13[52];
            r0 = 0;
            r10 = r19;
            if (!(r4 === r0)) { block = 4275; continue; }
            r16 = r13[18];
            r4 = r13[48];
            r5 = r13[50];
            r10 = r19;
            if (r4 < r5) { block = 4275; continue; }
            if (!(r4 > r5)) { block = 4241; continue; }
            r13[50] = r4;
            r12 = [];
            r13[51] = r12;
          case 4241:
            r15 = r13[51];
            r12 = r15.push;
            r12 = Reflect.apply(r12, r15, [r16]);
            r10 = r19;
            block = 4275; continue;
          case 4260:
            r4 = r13[48];
            r1 = r4 + r1;
            r13[48] = r1;
            r10 = r11;
          case 4275:
            if (!(r10 === r19)) { block = 4297; continue; }
            r13[48] = r7;
            r20 = r19;
            r12 = r14;
            r10 = r20;
            block = 5672; continue;
          case 4297:
            r11 = r13[59];
            r17 = r13[46];
            r16 = r17.test;
            r15 = r14.charAt;
            r4 = r13[48];
            r15 = Reflect.apply(r15, r14, [r4]);
            r15 = Reflect.apply(r16, r17, [r15]);
            if (r15) { block = 4400; continue; }
            r4 = r13[52];
            r1 = 0;
            r17 = r19;
            if (!(r4 === r1)) { block = 4426; continue; }
            r18 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r19;
            if (r4 < r5) { block = 4426; continue; }
            if (!(r4 > r5)) { block = 4381; continue; }
            r13[50] = r4;
            r15 = [];
            r13[51] = r15;
          case 4381:
            r16 = r13[51];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r18]);
            r17 = r19;
            block = 4426; continue;
          case 4400:
            r15 = r14.charAt;
            r4 = r13[48];
            r17 = Reflect.apply(r15, r14, [r4]);
            r4 = r13[48];
            r1 = H.inc(r4);
            r13[48] = r1;
          case 4426:
            r16 = [];
            r1 = 0;
            r15 = r19;
            r18 = r15;
            if (r17 === r19) { block = 4613; continue; }
          case 4445:
            r19 = r16.push;
            r19 = Reflect.apply(r19, r16, [r17]);
            r22 = r13[59];
            r24 = r13[46];
            r21 = r24.test;
            r23 = r13[0];
            r19 = r23.charAt;
            r4 = r13[48];
            r19 = Reflect.apply(r19, r23, [r4]);
            r19 = Reflect.apply(r21, r24, [r19]);
            if (r19) { block = 4564; continue; }
            r19 = r13[1];
            r4 = r13[52];
            r21 = r19;
            if (!(r4 === r1)) { block = 4590; continue; }
            r26 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r21 = r19;
            if (r4 < r5) { block = 4590; continue; }
            if (!(r4 > r5)) { block = 4545; continue; }
            r13[50] = r4;
            r24 = [];
            r13[51] = r24;
          case 4545:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r21 = r19;
            block = 4590; continue;
          case 4564:
            r19 = r23.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r19, r23, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 4590:
            r15 = r13[1];
            r17 = r21;
            r14 = r23;
            r11 = r22;
            r18 = r15;
            if (!(r17 === r18)) { block = 4445; continue; }
          case 4613:
            if (!(r16 === r18)) { block = 4635; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r18;
            block = 5672; continue;
          case 4635:
            r16 = r14.charCodeAt;
            r4 = r13[48];
            r16 = Reflect.apply(r16, r14, [r4]);
            r0 = 40;
            if (r16 === r0) { block = 4722; continue; }
            r4 = r13[52];
            r16 = r18;
            if (!(r4 === r1)) { block = 4737; continue; }
            r21 = r13[7];
            r4 = r13[48];
            r5 = r13[50];
            r16 = r18;
            if (r4 < r5) { block = 4737; continue; }
            if (!(r4 > r5)) { block = 4703; continue; }
            r13[50] = r4;
            r17 = [];
            r13[51] = r17;
          case 4703:
            r19 = r13[51];
            r17 = r19.push;
            r17 = Reflect.apply(r17, r19, [r21]);
            r16 = r18;
            block = 4737; continue;
          case 4722:
            r16 = r13[6];
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 4737:
            if (!(r16 === r18)) { block = 4759; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r18;
            block = 5672; continue;
          case 4759:
            r16 = [];
            r4 = void 0;
            r17 = Reflect.apply(r11, r4, []);
            r21 = r18;
            if (r17 === r18) { block = 4947; continue; }
          case 4779:
            r18 = r16.push;
            r18 = Reflect.apply(r18, r16, [r17]);
            r22 = r13[59];
            r24 = r13[46];
            r19 = r24.test;
            r23 = r13[0];
            r18 = r23.charAt;
            r5 = r13[48];
            r18 = Reflect.apply(r18, r23, [r5]);
            r18 = Reflect.apply(r19, r24, [r18]);
            if (r18) { block = 4898; continue; }
            r18 = r13[1];
            r5 = r13[52];
            r19 = r18;
            if (!(r5 === r1)) { block = 4924; continue; }
            r26 = r13[47];
            r5 = r13[48];
            r6 = r13[50];
            r19 = r18;
            if (r5 < r6) { block = 4924; continue; }
            if (!(r5 > r6)) { block = 4879; continue; }
            r13[50] = r5;
            r24 = [];
            r13[51] = r24;
          case 4879:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r19 = r18;
            block = 4924; continue;
          case 4898:
            r18 = r23.charAt;
            r5 = r13[48];
            r19 = Reflect.apply(r18, r23, [r5]);
            r5 = r13[48];
            r0 = H.inc(r5);
            r13[48] = r0;
          case 4924:
            r15 = r13[1];
            r17 = r19;
            r14 = r23;
            r11 = r22;
            r21 = r15;
            if (!(r17 === r21)) { block = 4779; continue; }
          case 4947:
            if (!(r16 === r21)) { block = 4969; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r21;
            block = 5672; continue;
          case 4969:
            r17 = r13[55];
            r18 = Reflect.apply(r17, r1, []);
            if (!(r18 === r21)) { block = 4999; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r21;
            block = 5672; continue;
          case 4999:
            r5 = r13[48];
            r19 = r13[56];
            r16 = Reflect.apply(r19, r1, []);
            if (!(r16 === r15)) { block = 5024; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 5112; continue;
          case 5024:
            r22 = Reflect.apply(r17, r1, []);
            if (!(r22 === r15)) { block = 5041; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 5112; continue;
          case 5041:
            r19 = Reflect.apply(r19, r1, []);
            if (!(r19 === r15)) { block = 5058; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 5112; continue;
          case 5058:
            r19 = Reflect.apply(r17, r1, []);
            if (!(r19 === r15)) { block = 5075; continue; }
            r13[48] = r5;
            r16 = r15;
            block = 5112; continue;
          case 5075:
            r17 = r13[29];
            if (typeof r17 === "function") { block = 5097; continue; }
            r30 = "Trying to call a non-function";
            r17 = H.invalid(r30);
          case 5097:
            r17 = [];
            r17[0] = r22;
            r17[1] = r19;
            r16 = r17;
          case 5112:
            if (!(r16 === r21)) { block = 5118; continue; }
            r16 = null;
          case 5118:
            if (!(r16 === r21)) { block = 5140; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r21;
            block = 5672; continue;
          case 5140:
            r17 = [];
            r19 = Reflect.apply(r11, r4, []);
            r11 = r21;
            if (r19 === r21) { block = 5319; continue; }
          case 5158:
            r21 = r17.push;
            r21 = Reflect.apply(r21, r17, [r19]);
            r24 = r13[46];
            r22 = r24.test;
            r23 = r13[0];
            r21 = r23.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r21, r23, [r4]);
            r21 = Reflect.apply(r22, r24, [r21]);
            if (r21) { block = 5273; continue; }
            r21 = r13[1];
            r4 = r13[52];
            r22 = r21;
            if (!(r4 === r1)) { block = 5299; continue; }
            r26 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r22 = r21;
            if (r4 < r5) { block = 5299; continue; }
            if (!(r4 > r5)) { block = 5254; continue; }
            r13[50] = r4;
            r24 = [];
            r13[51] = r24;
          case 5254:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r22 = r21;
            block = 5299; continue;
          case 5273:
            r21 = r23.charAt;
            r4 = r13[48];
            r22 = Reflect.apply(r21, r23, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 5299:
            r15 = r13[1];
            r19 = r22;
            r14 = r23;
            r11 = r15;
            if (!(r19 === r11)) { block = 5158; continue; }
          case 5319:
            if (!(r17 === r11)) { block = 5341; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r11;
            block = 5672; continue;
          case 5341:
            r17 = r14.charCodeAt;
            r4 = r13[48];
            r17 = Reflect.apply(r17, r14, [r4]);
            r0 = 41;
            if (r17 === r0) { block = 5428; continue; }
            r4 = r13[52];
            r17 = r11;
            if (!(r4 === r1)) { block = 5443; continue; }
            r22 = r13[9];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r11;
            if (r4 < r5) { block = 5443; continue; }
            if (!(r4 > r5)) { block = 5409; continue; }
            r13[50] = r4;
            r19 = [];
            r13[51] = r19;
          case 5409:
            r21 = r13[51];
            r19 = r21.push;
            r19 = Reflect.apply(r19, r21, [r22]);
            r17 = r11;
            block = 5443; continue;
          case 5428:
            r17 = r13[8];
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 5443:
            if (!(r17 === r11)) { block = 5465; continue; }
            r13[48] = r7;
            r20 = r15;
            r12 = r14;
            r10 = r11;
            block = 5672; continue;
          case 5465:
            r11 = r13[19];
            if (typeof r11 === "function") { block = 5487; continue; }
            r30 = "Trying to call a non-function";
            r11 = H.invalid(r30);
          case 5487:
            r11 = globalThis;
            r19 = H.globalValue("Math");
            r17 = r19.cos;
            r7 = r13[60];
            r0 = r7 * r18;
            r21 = Reflect.apply(r17, r19, [r0]);
            r17 = H.globalValue("Math");
            r11 = r17.sin;
            r0 = r7 * r18;
            r19 = Reflect.apply(r11, r17, [r0]);
            r7 = null;
            if (!(r16 === r7)) { block = 5574; continue; }
            r11 = [];
            r11[0] = r21;
            r17 = -r19;
            r11[1] = r17;
            r11[2] = r1;
            r11[3] = r19;
            r11[4] = r21;
            r11[5] = r1;
            block = 5663; continue;
          case 5574:
            r17 = r16[0];
            r18 = r16[1];
            r16 = [];
            r16[0] = r21;
            r22 = -r19;
            r16[1] = r22;
            r22 = -r17;
            r23 = r21 * r22;
            r24 = -r19;
            r22 = -r18;
            r22 = r24 * r22;
            r22 = r23 + r22;
            r22 = r22 + r17;
            r16[2] = r22;
            r16[3] = r19;
            r16[4] = r21;
            r17 = -r17;
            r19 = r19 * r17;
            r17 = -r18;
            r17 = r21 * r17;
            r17 = r19 + r17;
            r17 = r17 + r18;
            r16[5] = r17;
            r11 = r16;
          case 5663:
            r10 = r11;
            r20 = r15;
            r12 = r14;
          case 5672:
            r8 = r10;
            if (!(r8 === r9)) { block = 8121; continue; }
            r7 = r13[48];
            r10 = r12.substr;
            r4 = r13[48];
            r10 = Reflect.apply(r10, r12, [r4, r2]);
            r11 = r13[20];
            if (r10 === r11) { block = 5777; continue; }
            r4 = r13[52];
            r1 = 0;
            r10 = r20;
            if (!(r4 === r1)) { block = 5792; continue; }
            r16 = r13[21];
            r4 = r13[48];
            r5 = r13[50];
            r10 = r20;
            if (r4 < r5) { block = 5792; continue; }
            if (!(r4 > r5)) { block = 5758; continue; }
            r13[50] = r4;
            r14 = [];
            r13[51] = r14;
          case 5758:
            r15 = r13[51];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r16]);
            r10 = r20;
            block = 5792; continue;
          case 5777:
            r4 = r13[48];
            r1 = r4 + r2;
            r13[48] = r1;
            r10 = r11;
          case 5792:
            if (!(r10 === r20)) { block = 5814; continue; }
            r13[48] = r7;
            r16 = r20;
            r14 = r12;
            r10 = r16;
            block = 6929; continue;
          case 5814:
            r11 = r13[59];
            r18 = r13[46];
            r17 = r18.test;
            r15 = r12.charAt;
            r4 = r13[48];
            r15 = Reflect.apply(r15, r12, [r4]);
            r15 = Reflect.apply(r17, r18, [r15]);
            if (r15) { block = 5917; continue; }
            r4 = r13[52];
            r1 = 0;
            r18 = r20;
            if (!(r4 === r1)) { block = 5943; continue; }
            r19 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r18 = r20;
            if (r4 < r5) { block = 5943; continue; }
            if (!(r4 > r5)) { block = 5898; continue; }
            r13[50] = r4;
            r15 = [];
            r13[51] = r15;
          case 5898:
            r17 = r13[51];
            r15 = r17.push;
            r15 = Reflect.apply(r15, r17, [r19]);
            r18 = r20;
            block = 5943; continue;
          case 5917:
            r15 = r12.charAt;
            r4 = r13[48];
            r18 = Reflect.apply(r15, r12, [r4]);
            r4 = r13[48];
            r1 = H.inc(r4);
            r13[48] = r1;
          case 5943:
            r17 = [];
            r1 = 0;
            r15 = r20;
            r19 = r15;
            if (r18 === r20) { block = 6130; continue; }
          case 5962:
            r20 = r17.push;
            r20 = Reflect.apply(r20, r17, [r18]);
            r22 = r13[59];
            r24 = r13[46];
            r21 = r24.test;
            r23 = r13[0];
            r20 = r23.charAt;
            r4 = r13[48];
            r20 = Reflect.apply(r20, r23, [r4]);
            r20 = Reflect.apply(r21, r24, [r20]);
            if (r20) { block = 6081; continue; }
            r20 = r13[1];
            r4 = r13[52];
            r21 = r20;
            if (!(r4 === r1)) { block = 6107; continue; }
            r26 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r21 = r20;
            if (r4 < r5) { block = 6107; continue; }
            if (!(r4 > r5)) { block = 6062; continue; }
            r13[50] = r4;
            r24 = [];
            r13[51] = r24;
          case 6062:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r21 = r20;
            block = 6107; continue;
          case 6081:
            r20 = r23.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r20, r23, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 6107:
            r15 = r13[1];
            r18 = r21;
            r12 = r23;
            r11 = r22;
            r19 = r15;
            if (!(r18 === r19)) { block = 5962; continue; }
          case 6130:
            if (!(r17 === r19)) { block = 6152; continue; }
            r13[48] = r7;
            r16 = r15;
            r14 = r12;
            r10 = r19;
            block = 6929; continue;
          case 6152:
            r17 = r12.charCodeAt;
            r4 = r13[48];
            r17 = Reflect.apply(r17, r12, [r4]);
            r0 = 40;
            if (r17 === r0) { block = 6239; continue; }
            r4 = r13[52];
            r17 = r19;
            if (!(r4 === r1)) { block = 6254; continue; }
            r21 = r13[7];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r19;
            if (r4 < r5) { block = 6254; continue; }
            if (!(r4 > r5)) { block = 6220; continue; }
            r13[50] = r4;
            r18 = [];
            r13[51] = r18;
          case 6220:
            r20 = r13[51];
            r18 = r20.push;
            r18 = Reflect.apply(r18, r20, [r21]);
            r17 = r19;
            block = 6254; continue;
          case 6239:
            r17 = r13[6];
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 6254:
            if (!(r17 === r19)) { block = 6276; continue; }
            r13[48] = r7;
            r16 = r15;
            r14 = r12;
            r10 = r19;
            block = 6929; continue;
          case 6276:
            r17 = [];
            r4 = void 0;
            r18 = Reflect.apply(r11, r4, []);
            r20 = r19;
            if (r18 === r19) { block = 6464; continue; }
          case 6296:
            r19 = r17.push;
            r19 = Reflect.apply(r19, r17, [r18]);
            r22 = r13[59];
            r24 = r13[46];
            r21 = r24.test;
            r23 = r13[0];
            r19 = r23.charAt;
            r5 = r13[48];
            r19 = Reflect.apply(r19, r23, [r5]);
            r19 = Reflect.apply(r21, r24, [r19]);
            if (r19) { block = 6415; continue; }
            r19 = r13[1];
            r5 = r13[52];
            r21 = r19;
            if (!(r5 === r1)) { block = 6441; continue; }
            r26 = r13[47];
            r5 = r13[48];
            r6 = r13[50];
            r21 = r19;
            if (r5 < r6) { block = 6441; continue; }
            if (!(r5 > r6)) { block = 6396; continue; }
            r13[50] = r5;
            r24 = [];
            r13[51] = r24;
          case 6396:
            r25 = r13[51];
            r24 = r25.push;
            r24 = Reflect.apply(r24, r25, [r26]);
            r21 = r19;
            block = 6441; continue;
          case 6415:
            r19 = r23.charAt;
            r5 = r13[48];
            r21 = Reflect.apply(r19, r23, [r5]);
            r5 = r13[48];
            r0 = H.inc(r5);
            r13[48] = r0;
          case 6441:
            r15 = r13[1];
            r18 = r21;
            r12 = r23;
            r11 = r22;
            r20 = r15;
            if (!(r18 === r20)) { block = 6296; continue; }
          case 6464:
            if (!(r17 === r20)) { block = 6486; continue; }
            r13[48] = r7;
            r16 = r15;
            r14 = r12;
            r10 = r20;
            block = 6929; continue;
          case 6486:
            r17 = r13[55];
            r18 = Reflect.apply(r17, r1, []);
            if (!(r18 === r20)) { block = 6516; continue; }
            r13[48] = r7;
            r16 = r15;
            r14 = r12;
            r10 = r20;
            block = 6929; continue;
          case 6516:
            r17 = [];
            r19 = Reflect.apply(r11, r4, []);
            r11 = r20;
            if (r19 === r20) { block = 6695; continue; }
          case 6534:
            r20 = r17.push;
            r20 = Reflect.apply(r20, r17, [r19]);
            r23 = r13[46];
            r21 = r23.test;
            r22 = r13[0];
            r20 = r22.charAt;
            r4 = r13[48];
            r20 = Reflect.apply(r20, r22, [r4]);
            r20 = Reflect.apply(r21, r23, [r20]);
            if (r20) { block = 6649; continue; }
            r20 = r13[1];
            r4 = r13[52];
            r21 = r20;
            if (!(r4 === r1)) { block = 6675; continue; }
            r25 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r21 = r20;
            if (r4 < r5) { block = 6675; continue; }
            if (!(r4 > r5)) { block = 6630; continue; }
            r13[50] = r4;
            r23 = [];
            r13[51] = r23;
          case 6630:
            r24 = r13[51];
            r23 = r24.push;
            r23 = Reflect.apply(r23, r24, [r25]);
            r21 = r20;
            block = 6675; continue;
          case 6649:
            r20 = r22.charAt;
            r4 = r13[48];
            r21 = Reflect.apply(r20, r22, [r4]);
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 6675:
            r15 = r13[1];
            r19 = r21;
            r12 = r22;
            r11 = r15;
            if (!(r19 === r11)) { block = 6534; continue; }
          case 6695:
            if (!(r17 === r11)) { block = 6717; continue; }
            r13[48] = r7;
            r16 = r15;
            r14 = r12;
            r10 = r11;
            block = 6929; continue;
          case 6717:
            r17 = r12.charCodeAt;
            r4 = r13[48];
            r17 = Reflect.apply(r17, r12, [r4]);
            r0 = 41;
            if (r17 === r0) { block = 6804; continue; }
            r4 = r13[52];
            r17 = r11;
            if (!(r4 === r1)) { block = 6819; continue; }
            r21 = r13[9];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r11;
            if (r4 < r5) { block = 6819; continue; }
            if (!(r4 > r5)) { block = 6785; continue; }
            r13[50] = r4;
            r19 = [];
            r13[51] = r19;
          case 6785:
            r20 = r13[51];
            r19 = r20.push;
            r19 = Reflect.apply(r19, r20, [r21]);
            r17 = r11;
            block = 6819; continue;
          case 6804:
            r17 = r13[8];
            r4 = r13[48];
            r0 = H.inc(r4);
            r13[48] = r0;
          case 6819:
            if (!(r17 === r11)) { block = 6838; continue; }
            r13[48] = r7;
            r16 = r15;
            r14 = r12;
            r10 = r11;
            block = 6929; continue;
          case 6838:
            r11 = r13[22];
            if (typeof r11 === "function") { block = 6860; continue; }
            r30 = "Trying to call a non-function";
            r11 = H.invalid(r30);
          case 6860:
            r11 = globalThis;
            r17 = H.globalValue("Math");
            r11 = r17.tan;
            r7 = r13[60];
            r0 = r7 * r18;
            r17 = Reflect.apply(r11, r17, [r0]);
            r11 = [1];
            r11[1] = r17;
            r11[2] = r1;
            r11[3] = r1;
            r0 = 1;
            r11[4] = r0;
            r11[5] = r1;
            r16 = r15;
            r14 = r12;
            r10 = r11;
          case 6929:
            r8 = r10;
            if (!(r8 === r9)) { block = 8121; continue; }
            r7 = r13[48];
            r9 = r14.substr;
            r4 = r13[48];
            r9 = Reflect.apply(r9, r14, [r4, r2]);
            r10 = r13[23];
            if (r9 === r10) { block = 7034; continue; }
            r4 = r13[52];
            r1 = 0;
            r9 = r16;
            if (!(r4 === r1)) { block = 7049; continue; }
            r15 = r13[24];
            r4 = r13[48];
            r5 = r13[50];
            r9 = r16;
            if (r4 < r5) { block = 7049; continue; }
            if (!(r4 > r5)) { block = 7015; continue; }
            r13[50] = r4;
            r11 = [];
            r13[51] = r11;
          case 7015:
            r12 = r13[51];
            r11 = r12.push;
            r11 = Reflect.apply(r11, r12, [r15]);
            r9 = r16;
            block = 7049; continue;
          case 7034:
            r4 = r13[48];
            r2 = r4 + r2;
            r13[48] = r2;
            r9 = r10;
          case 7049:
            if (!(r9 === r16)) { block = 7065; continue; }
            r13[48] = r7;
            r9 = r16;
            block = 8118; continue;
          case 7065:
            r10 = r13[59];
            r15 = r13[46];
            r12 = r15.test;
            r11 = r14.charAt;
            r4 = r13[48];
            r11 = Reflect.apply(r11, r14, [r4]);
            r11 = Reflect.apply(r12, r15, [r11]);
            if (r11) { block = 7168; continue; }
            r4 = r13[52];
            r2 = 0;
            r12 = r16;
            if (!(r4 === r2)) { block = 7194; continue; }
            r17 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r12 = r16;
            if (r4 < r5) { block = 7194; continue; }
            if (!(r4 > r5)) { block = 7149; continue; }
            r13[50] = r4;
            r11 = [];
            r13[51] = r11;
          case 7149:
            r15 = r13[51];
            r11 = r15.push;
            r11 = Reflect.apply(r11, r15, [r17]);
            r12 = r16;
            block = 7194; continue;
          case 7168:
            r11 = r14.charAt;
            r4 = r13[48];
            r12 = Reflect.apply(r11, r14, [r4]);
            r4 = r13[48];
            r2 = H.inc(r4);
            r13[48] = r2;
          case 7194:
            r11 = [];
            r2 = 0;
            r15 = r16;
            if (r12 === r16) { block = 7375; continue; }
          case 7210:
            r16 = r11.push;
            r16 = Reflect.apply(r16, r11, [r12]);
            r18 = r13[59];
            r20 = r13[46];
            r17 = r20.test;
            r19 = r13[0];
            r16 = r19.charAt;
            r4 = r13[48];
            r16 = Reflect.apply(r16, r19, [r4]);
            r16 = Reflect.apply(r17, r20, [r16]);
            if (r16) { block = 7329; continue; }
            r16 = r13[1];
            r4 = r13[52];
            r17 = r16;
            if (!(r4 === r2)) { block = 7355; continue; }
            r22 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r16;
            if (r4 < r5) { block = 7355; continue; }
            if (!(r4 > r5)) { block = 7310; continue; }
            r13[50] = r4;
            r20 = [];
            r13[51] = r20;
          case 7310:
            r21 = r13[51];
            r20 = r21.push;
            r20 = Reflect.apply(r20, r21, [r22]);
            r17 = r16;
            block = 7355; continue;
          case 7329:
            r16 = r19.charAt;
            r4 = r13[48];
            r17 = Reflect.apply(r16, r19, [r4]);
            r4 = r13[48];
            r1 = H.inc(r4);
            r13[48] = r1;
          case 7355:
            r15 = r13[1];
            r12 = r17;
            r14 = r19;
            r10 = r18;
            if (!(r12 === r15)) { block = 7210; continue; }
          case 7375:
            if (!(r11 === r15)) { block = 7391; continue; }
            r13[48] = r7;
            r9 = r15;
            block = 8118; continue;
          case 7391:
            r11 = r14.charCodeAt;
            r4 = r13[48];
            r11 = Reflect.apply(r11, r14, [r4]);
            r1 = 40;
            if (r11 === r1) { block = 7478; continue; }
            r4 = r13[52];
            r11 = r15;
            if (!(r4 === r2)) { block = 7493; continue; }
            r17 = r13[7];
            r4 = r13[48];
            r5 = r13[50];
            r11 = r15;
            if (r4 < r5) { block = 7493; continue; }
            if (!(r4 > r5)) { block = 7459; continue; }
            r13[50] = r4;
            r12 = [];
            r13[51] = r12;
          case 7459:
            r16 = r13[51];
            r12 = r16.push;
            r12 = Reflect.apply(r12, r16, [r17]);
            r11 = r15;
            block = 7493; continue;
          case 7478:
            r11 = r13[6];
            r4 = r13[48];
            r1 = H.inc(r4);
            r13[48] = r1;
          case 7493:
            if (!(r11 === r15)) { block = 7509; continue; }
            r13[48] = r7;
            r9 = r15;
            block = 8118; continue;
          case 7509:
            r11 = [];
            r4 = void 0;
            r12 = Reflect.apply(r10, r4, []);
            r16 = r15;
            if (r12 === r15) { block = 7694; continue; }
          case 7529:
            r15 = r11.push;
            r15 = Reflect.apply(r15, r11, [r12]);
            r18 = r13[59];
            r20 = r13[46];
            r17 = r20.test;
            r19 = r13[0];
            r15 = r19.charAt;
            r5 = r13[48];
            r15 = Reflect.apply(r15, r19, [r5]);
            r15 = Reflect.apply(r17, r20, [r15]);
            if (r15) { block = 7648; continue; }
            r15 = r13[1];
            r5 = r13[52];
            r17 = r15;
            if (!(r5 === r2)) { block = 7674; continue; }
            r22 = r13[47];
            r5 = r13[48];
            r6 = r13[50];
            r17 = r15;
            if (r5 < r6) { block = 7674; continue; }
            if (!(r5 > r6)) { block = 7629; continue; }
            r13[50] = r5;
            r20 = [];
            r13[51] = r20;
          case 7629:
            r21 = r13[51];
            r20 = r21.push;
            r20 = Reflect.apply(r20, r21, [r22]);
            r17 = r15;
            block = 7674; continue;
          case 7648:
            r15 = r19.charAt;
            r5 = r13[48];
            r17 = Reflect.apply(r15, r19, [r5]);
            r5 = r13[48];
            r1 = H.inc(r5);
            r13[48] = r1;
          case 7674:
            r16 = r13[1];
            r12 = r17;
            r14 = r19;
            r10 = r18;
            if (!(r12 === r16)) { block = 7529; continue; }
          case 7694:
            if (!(r11 === r16)) { block = 7710; continue; }
            r13[48] = r7;
            r9 = r16;
            block = 8118; continue;
          case 7710:
            r11 = r13[55];
            r12 = Reflect.apply(r11, r2, []);
            if (!(r12 === r16)) { block = 7734; continue; }
            r13[48] = r7;
            r9 = r16;
            block = 8118; continue;
          case 7734:
            r11 = [];
            r15 = Reflect.apply(r10, r4, []);
            r10 = r16;
            if (r15 === r16) { block = 7910; continue; }
          case 7752:
            r16 = r11.push;
            r16 = Reflect.apply(r16, r11, [r15]);
            r19 = r13[46];
            r17 = r19.test;
            r18 = r13[0];
            r16 = r18.charAt;
            r4 = r13[48];
            r16 = Reflect.apply(r16, r18, [r4]);
            r16 = Reflect.apply(r17, r19, [r16]);
            if (r16) { block = 7867; continue; }
            r16 = r13[1];
            r4 = r13[52];
            r17 = r16;
            if (!(r4 === r2)) { block = 7893; continue; }
            r21 = r13[47];
            r4 = r13[48];
            r5 = r13[50];
            r17 = r16;
            if (r4 < r5) { block = 7893; continue; }
            if (!(r4 > r5)) { block = 7848; continue; }
            r13[50] = r4;
            r19 = [];
            r13[51] = r19;
          case 7848:
            r20 = r13[51];
            r19 = r20.push;
            r19 = Reflect.apply(r19, r20, [r21]);
            r17 = r16;
            block = 7893; continue;
          case 7867:
            r16 = r18.charAt;
            r4 = r13[48];
            r17 = Reflect.apply(r16, r18, [r4]);
            r4 = r13[48];
            r1 = H.inc(r4);
            r13[48] = r1;
          case 7893:
            r10 = r13[1];
            r15 = r17;
            r14 = r18;
            if (!(r15 === r10)) { block = 7752; continue; }
          case 7910:
            if (!(r11 === r10)) { block = 7926; continue; }
            r13[48] = r7;
            r9 = r10;
            block = 8118; continue;
          case 7926:
            r11 = r14.charCodeAt;
            r4 = r13[48];
            r11 = Reflect.apply(r11, r14, [r4]);
            r1 = 41;
            if (r11 === r1) { block = 8013; continue; }
            r4 = r13[52];
            r11 = r10;
            if (!(r4 === r2)) { block = 8028; continue; }
            r16 = r13[9];
            r4 = r13[48];
            r5 = r13[50];
            r11 = r10;
            if (r4 < r5) { block = 8028; continue; }
            if (!(r4 > r5)) { block = 7994; continue; }
            r13[50] = r4;
            r14 = [];
            r13[51] = r14;
          case 7994:
            r15 = r13[51];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r16]);
            r11 = r10;
            block = 8028; continue;
          case 8013:
            r11 = r13[8];
            r4 = r13[48];
            r1 = H.inc(r4);
            r13[48] = r1;
          case 8028:
            if (!(r11 === r10)) { block = 8041; continue; }
            r13[48] = r7;
            r9 = r10;
            block = 8118; continue;
          case 8041:
            r10 = r13[25];
            if (typeof r10 === "function") { block = 8063; continue; }
            r30 = "Trying to call a non-function";
            r10 = H.invalid(r30);
          case 8063:
            r10 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.tan;
            r7 = r13[60];
            r1 = r7 * r12;
            r11 = Reflect.apply(r10, r11, [r1]);
            r10 = [1, 0, 0];
            r10[3] = r11;
            r1 = 1;
            r10[4] = r1;
            r10[5] = r2;
            r9 = r10;
          case 8118:
            r8 = r9;
          case 8121:
            return r8;
        }
      }
    }, env);
  }

  // F21084 · peg$parsenumber
  function make21084(env) {
    return H.capture(function peg$parsenumber() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = r9[48];
            r13 = r9[42];
            r8 = r13.test;
            r11 = r9[0];
            r7 = r11.charAt;
            r2 = r9[48];
            r7 = Reflect.apply(r7, r11, [r2]);
            r7 = Reflect.apply(r8, r13, [r7]);
            if (r7) { block = 114; continue; }
            r7 = r9[1];
            r2 = r9[52];
            r0 = 0;
            r12 = r7;
            if (!(r2 === r0)) { block = 140; continue; }
            r14 = r9[43];
            r2 = r9[48];
            r3 = r9[50];
            r12 = r7;
            if (r2 < r3) { block = 140; continue; }
            if (!(r2 > r3)) { block = 95; continue; }
            r9[50] = r2;
            r8 = [];
            r9[51] = r8;
          case 95:
            r10 = r9[51];
            r8 = r10.push;
            r8 = Reflect.apply(r8, r10, [r14]);
            r12 = r7;
            block = 140; continue;
          case 114:
            r7 = r11.charAt;
            r2 = r9[48];
            r12 = Reflect.apply(r7, r11, [r2]);
            r2 = r9[48];
            r0 = H.inc(r2);
            r9[48] = r0;
          case 140:
            r10 = r9[1];
            if (!(r12 === r10)) { block = 150; continue; }
            r12 = null;
          case 150:
            if (!(r12 === r10)) { block = 166; continue; }
            r9[48] = r5;
            r15 = r10;
            block = 912; continue;
          case 166:
            r2 = r9[48];
            r3 = r9[52];
            r0 = H.inc(r3);
            r9[52] = r0;
            r7 = r9[58];
            r0 = 0;
            r19 = Reflect.apply(r7, r0, []);
            if (!(r19 === r10)) { block = 197; continue; }
            r19 = null;
          case 197:
            if (!(r19 === r10)) { block = 213; continue; }
            r9[48] = r2;
            r16 = r10;
            block = 432; continue;
          case 213:
            r8 = r11.charCodeAt;
            r3 = r9[48];
            r8 = Reflect.apply(r8, r11, [r3]);
            r1 = 46;
            if (r8 === r1) { block = 300; continue; }
            r3 = r9[52];
            r8 = r10;
            if (!(r3 === r0)) { block = 315; continue; }
            r18 = r9[37];
            r3 = r9[48];
            r4 = r9[50];
            r8 = r10;
            if (r3 < r4) { block = 315; continue; }
            if (!(r3 > r4)) { block = 281; continue; }
            r9[50] = r3;
            r14 = [];
            r9[51] = r14;
          case 281:
            r17 = r9[51];
            r14 = r17.push;
            r14 = Reflect.apply(r14, r17, [r18]);
            r8 = r10;
            block = 315; continue;
          case 300:
            r8 = r9[36];
            r3 = r9[48];
            r1 = H.inc(r3);
            r9[48] = r1;
          case 315:
            if (!(r8 === r10)) { block = 328; continue; }
            r9[48] = r2;
            r16 = r10;
            block = 432; continue;
          case 328:
            r18 = Reflect.apply(r7, r0, []);
            if (!(r18 === r10)) { block = 345; continue; }
            r9[48] = r2;
            r16 = r10;
            block = 432; continue;
          case 345:
            r8 = r9[38];
            if (typeof r8 === "function") { block = 367; continue; }
            r20 = "Trying to call a non-function";
            r8 = H.invalid(r20);
          case 367:
            r8 = null;
            if (!r19) { block = 386; continue; }
            r17 = r19.join;
            r14 = "";
            r8 = Reflect.apply(r17, r19, [r14]);
          case 386:
            r17 = [];
            r17[0] = r8;
            r8 = ".";
            r17[1] = r8;
            r8 = r18.join;
            r14 = "";
            r8 = Reflect.apply(r8, r18, [r14]);
            r17[2] = r8;
            r8 = r17.join;
            r16 = Reflect.apply(r8, r17, [r14]);
          case 432:
            if (!(r16 === r10)) { block = 614; continue; }
            r3 = r9[48];
            r17 = Reflect.apply(r7, r0, []);
            if (!(r17 === r10)) { block = 463; continue; }
            r9[48] = r3;
            r16 = r10;
            block = 614; continue;
          case 463:
            r8 = r11.charCodeAt;
            r4 = r9[48];
            r8 = Reflect.apply(r8, r11, [r4]);
            r1 = 46;
            if (r8 === r1) { block = 550; continue; }
            r4 = r9[52];
            r8 = r10;
            if (!(r4 === r0)) { block = 565; continue; }
            r19 = r9[37];
            r4 = r9[48];
            r6 = r9[50];
            r8 = r10;
            if (r4 < r6) { block = 565; continue; }
            if (!(r4 > r6)) { block = 531; continue; }
            r9[50] = r4;
            r14 = [];
            r9[51] = r14;
          case 531:
            r18 = r9[51];
            r14 = r18.push;
            r14 = Reflect.apply(r14, r18, [r19]);
            r8 = r10;
            block = 565; continue;
          case 550:
            r8 = r9[36];
            r4 = r9[48];
            r1 = H.inc(r4);
            r9[48] = r1;
          case 565:
            if (!(r8 === r10)) { block = 578; continue; }
            r9[48] = r3;
            r16 = r10;
            block = 614; continue;
          case 578:
            r8 = r9[34];
            if (typeof r8 === "function") { block = 600; continue; }
            r20 = "Trying to call a non-function";
            r8 = H.invalid(r20);
          case 600:
            r14 = r17.join;
            r8 = "";
            r16 = Reflect.apply(r14, r17, [r8]);
          case 614:
            r3 = r9[52];
            r1 = H.dec(r3);
            r9[52] = r1;
            if (!(r16 === r10)) { block = 679; continue; }
            if (!(r1 === r0)) { block = 679; continue; }
            r17 = r9[35];
            r3 = r9[48];
            r4 = r9[50];
            if (r3 < r4) { block = 679; continue; }
            if (!(r3 > r4)) { block = 665; continue; }
            r9[50] = r3;
            r8 = [];
            r9[51] = r8;
          case 665:
            r14 = r9[51];
            r8 = r14.push;
            r8 = Reflect.apply(r8, r14, [r17]);
          case 679:
            if (!(r16 === r10)) { block = 692; continue; }
            r9[48] = r2;
            r17 = r10;
            block = 734; continue;
          case 692:
            r8 = r9[57];
            r14 = Reflect.apply(r8, r0, []);
            if (!(r14 === r10)) { block = 706; continue; }
            r14 = null;
          case 706:
            if (!(r14 === r10)) { block = 719; continue; }
            r9[48] = r2;
            r17 = r10;
            block = 734; continue;
          case 719:
            r8 = [];
            r8[0] = r16;
            r8[1] = r14;
            r17 = r8;
          case 734:
            r8 = r17;
            if (r8 === r10) { block = 777; continue; }
            r14 = r9[33];
            if (typeof r14 === "function") { block = 763; continue; }
            r20 = "Trying to call a non-function";
            r14 = H.invalid(r20);
          case 763:
            r16 = r17.join;
            r14 = "";
            r8 = Reflect.apply(r16, r17, [r14]);
          case 777:
            if (!(r8 === r10)) { block = 884; continue; }
            r2 = r9[48];
            r16 = Reflect.apply(r7, r0, []);
            if (!(r16 === r10)) { block = 802; continue; }
            r9[48] = r2;
            r17 = r10;
            block = 838; continue;
          case 802:
            r7 = r9[57];
            r14 = Reflect.apply(r7, r0, []);
            if (!(r14 === r10)) { block = 823; continue; }
            r9[48] = r2;
            r17 = r10;
            block = 838; continue;
          case 823:
            r7 = [];
            r7[0] = r16;
            r7[1] = r14;
            r17 = r7;
          case 838:
            r7 = r17;
            if (r7 === r10) { block = 881; continue; }
            r14 = r9[34];
            if (typeof r14 === "function") { block = 867; continue; }
            r20 = "Trying to call a non-function";
            r14 = H.invalid(r20);
          case 867:
            r16 = r17.join;
            r14 = "";
            r7 = Reflect.apply(r16, r17, [r14]);
          case 881:
            r8 = r7;
          case 884:
            if (!(r8 === r10)) { block = 897; continue; }
            r9[48] = r5;
            r15 = r10;
            block = 912; continue;
          case 897:
            r7 = [];
            r7[0] = r12;
            r7[1] = r8;
            r15 = r7;
          case 912:
            r7 = r15;
            if (r7 === r10) { block = 970; continue; }
            r8 = r9[26];
            if (typeof r8 === "function") { block = 941; continue; }
            r20 = "Trying to call a non-function";
            r8 = H.invalid(r20);
          case 941:
            r8 = globalThis;
            r12 = H.globalValue("parseFloat");
            r14 = r15.join;
            r8 = "";
            r8 = Reflect.apply(r14, r15, [r8]);
            r5 = void 0;
            r7 = Reflect.apply(r12, r5, [r8]);
          case 970:
            if (!(r7 === r10)) { block = 1263; continue; }
            r5 = r9[48];
            r12 = r13.test;
            r8 = r11.charAt;
            r2 = r9[48];
            r8 = Reflect.apply(r8, r11, [r2]);
            r8 = Reflect.apply(r12, r13, [r8]);
            if (r8) { block = 1076; continue; }
            r2 = r9[52];
            r0 = 0;
            r13 = r10;
            if (!(r2 === r0)) { block = 1102; continue; }
            r14 = r9[43];
            r2 = r9[48];
            r3 = r9[50];
            r13 = r10;
            if (r2 < r3) { block = 1102; continue; }
            if (!(r2 > r3)) { block = 1057; continue; }
            r9[50] = r2;
            r8 = [];
            r9[51] = r8;
          case 1057:
            r12 = r9[51];
            r8 = r12.push;
            r8 = Reflect.apply(r8, r12, [r14]);
            r13 = r10;
            block = 1102; continue;
          case 1076:
            r8 = r11.charAt;
            r2 = r9[48];
            r13 = Reflect.apply(r8, r11, [r2]);
            r2 = r9[48];
            r0 = H.inc(r2);
            r9[48] = r0;
          case 1102:
            if (!(r13 === r10)) { block = 1108; continue; }
            r13 = null;
          case 1108:
            if (!(r13 === r10)) { block = 1121; continue; }
            r9[48] = r5;
            r12 = r10;
            block = 1202; continue;
          case 1121:
            r8 = r9[58];
            r0 = 0;
            r15 = Reflect.apply(r8, r0, []);
            r11 = r15;
            if (r11 === r10) { block = 1174; continue; }
            r8 = r9[32];
            if (typeof r8 === "function") { block = 1160; continue; }
            r20 = "Trying to call a non-function";
            r8 = H.invalid(r20);
          case 1160:
            r14 = r15.join;
            r8 = "";
            r11 = Reflect.apply(r14, r15, [r8]);
          case 1174:
            if (!(r11 === r10)) { block = 1187; continue; }
            r9[48] = r5;
            r12 = r10;
            block = 1202; continue;
          case 1187:
            r8 = [];
            r8[0] = r13;
            r8[1] = r11;
            r12 = r8;
          case 1202:
            r8 = r12;
            if (r8 === r10) { block = 1260; continue; }
            r9 = r9[27];
            if (typeof r9 === "function") { block = 1231; continue; }
            r20 = "Trying to call a non-function";
            r9 = H.invalid(r20);
          case 1231:
            r9 = globalThis;
            r10 = H.globalValue("parseInt");
            r11 = r12.join;
            r9 = "";
            r9 = Reflect.apply(r11, r12, [r9]);
            r5 = void 0;
            r8 = Reflect.apply(r10, r5, [r9]);
          case 1260:
            r7 = r8;
          case 1263:
            return r7;
        }
      }
    }, env);
  }

  // F21085 · peg$parsecommaWsp
  function make21085(env) {
    return H.capture(function peg$parsecommaWsp() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r4 = r9[48];
            r10 = r9[59];
            r7 = r9[46];
            r6 = r7.test;
            r11 = r9[0];
            r5 = r11.charAt;
            r2 = r9[48];
            r5 = Reflect.apply(r5, r11, [r2]);
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 118; continue; }
            r5 = r9[1];
            r2 = r9[52];
            r1 = 0;
            r6 = r5;
            if (!(r2 === r1)) { block = 144; continue; }
            r12 = r9[47];
            r2 = r9[48];
            r3 = r9[50];
            r6 = r5;
            if (r2 < r3) { block = 144; continue; }
            if (!(r2 > r3)) { block = 99; continue; }
            r9[50] = r2;
            r7 = [];
            r9[51] = r7;
          case 99:
            r8 = r9[51];
            r7 = r8.push;
            r7 = Reflect.apply(r7, r8, [r12]);
            r6 = r5;
            block = 144; continue;
          case 118:
            r5 = r11.charAt;
            r2 = r9[48];
            r6 = Reflect.apply(r5, r11, [r2]);
            r2 = r9[48];
            r1 = H.inc(r2);
            r9[48] = r1;
          case 144:
            r7 = r9[1];
            r2 = r6 !== r7;
            r12 = r11;
            r14 = r7;
            r18 = r14;
            r8 = r10;
            r19 = r18;
            if (!r2) { block = 371; continue; }
            r5 = [];
            r1 = 0;
            r12 = r11;
            r14 = r7;
            r18 = r5;
            r8 = r10;
            r19 = r14;
            if (!r2) { block = 371; continue; }
          case 200:
            r7 = r5.push;
            r7 = Reflect.apply(r7, r5, [r6]);
            r11 = r9[59];
            r15 = r9[46];
            r10 = r15.test;
            r13 = r9[0];
            r7 = r13.charAt;
            r2 = r9[48];
            r7 = Reflect.apply(r7, r13, [r2]);
            r7 = Reflect.apply(r10, r15, [r7]);
            if (r7) { block = 319; continue; }
            r7 = r9[1];
            r2 = r9[52];
            r10 = r7;
            if (!(r2 === r1)) { block = 345; continue; }
            r17 = r9[47];
            r2 = r9[48];
            r3 = r9[50];
            r10 = r7;
            if (r2 < r3) { block = 345; continue; }
            if (!(r2 > r3)) { block = 300; continue; }
            r9[50] = r2;
            r15 = [];
            r9[51] = r15;
          case 300:
            r16 = r9[51];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r10 = r7;
            block = 345; continue;
          case 319:
            r7 = r13.charAt;
            r2 = r9[48];
            r10 = Reflect.apply(r7, r13, [r2]);
            r2 = r9[48];
            r0 = H.inc(r2);
            r9[48] = r0;
          case 345:
            r14 = r9[1];
            r6 = r10;
            r12 = r13;
            r18 = r5;
            r8 = r11;
            r19 = r14;
            if (!(r6 === r19)) { block = 200; continue; }
          case 371:
            if (!(r18 === r19)) { block = 399; continue; }
            r9[48] = r4;
            r10 = r12;
            r7 = r14;
            r5 = r19;
            r6 = r8;
            r11 = r5;
            block = 789; continue;
          case 399:
            r13 = r12.charCodeAt;
            r2 = r9[48];
            r13 = Reflect.apply(r13, r12, [r2]);
            r1 = 44;
            if (r13 === r1) { block = 488; continue; }
            r2 = r9[52];
            r1 = 0;
            r17 = r14;
            if (!(r2 === r1)) { block = 503; continue; }
            r16 = r9[31];
            r2 = r9[48];
            r3 = r9[50];
            r17 = r14;
            if (r2 < r3) { block = 503; continue; }
            if (!(r2 > r3)) { block = 469; continue; }
            r9[50] = r2;
            r13 = [];
            r9[51] = r13;
          case 469:
            r15 = r9[51];
            r13 = r15.push;
            r13 = Reflect.apply(r13, r15, [r16]);
            r17 = r14;
            block = 503; continue;
          case 488:
            r17 = r9[30];
            r2 = r9[48];
            r1 = H.inc(r2);
            r9[48] = r1;
          case 503:
            if (!(r17 === r19)) { block = 509; continue; }
            r17 = null;
          case 509:
            if (!(r17 === r19)) { block = 537; continue; }
            r9[48] = r4;
            r10 = r12;
            r7 = r14;
            r5 = r19;
            r6 = r8;
            r11 = r5;
            block = 789; continue;
          case 537:
            r16 = [];
            r2 = void 0;
            r13 = Reflect.apply(r8, r2, []);
            r1 = 0;
            r15 = r12;
            r12 = r8;
            r8 = r19;
            if (r13 === r19) { block = 733; continue; }
          case 565:
            r19 = r16.push;
            r19 = Reflect.apply(r19, r16, [r13]);
            r21 = r9[59];
            r23 = r9[46];
            r20 = r23.test;
            r22 = r9[0];
            r19 = r22.charAt;
            r2 = r9[48];
            r19 = Reflect.apply(r19, r22, [r2]);
            r19 = Reflect.apply(r20, r23, [r19]);
            if (r19) { block = 684; continue; }
            r19 = r9[1];
            r2 = r9[52];
            r20 = r19;
            if (!(r2 === r1)) { block = 710; continue; }
            r25 = r9[47];
            r2 = r9[48];
            r3 = r9[50];
            r20 = r19;
            if (r2 < r3) { block = 710; continue; }
            if (!(r2 > r3)) { block = 665; continue; }
            r9[50] = r2;
            r23 = [];
            r9[51] = r23;
          case 665:
            r24 = r9[51];
            r23 = r24.push;
            r23 = Reflect.apply(r23, r24, [r25]);
            r20 = r19;
            block = 710; continue;
          case 684:
            r19 = r22.charAt;
            r2 = r9[48];
            r20 = Reflect.apply(r19, r22, [r2]);
            r2 = r9[48];
            r0 = H.inc(r2);
            r9[48] = r0;
          case 710:
            r14 = r9[1];
            r13 = r20;
            r15 = r22;
            r12 = r21;
            r8 = r14;
            if (!(r13 === r8)) { block = 565; continue; }
          case 733:
            if (!(r16 === r8)) { block = 758; continue; }
            r9[48] = r4;
            r10 = r15;
            r7 = r14;
            r5 = r8;
            r6 = r12;
            r11 = r5;
            block = 789; continue;
          case 758:
            r13 = [];
            r13[0] = r18;
            r13[1] = r17;
            r13[2] = r16;
            r10 = r15;
            r7 = r14;
            r5 = r13;
            r6 = r12;
            r11 = r8;
          case 789:
            if (!(r5 === r11)) { block = 1125; continue; }
            r4 = r9[48];
            r8 = r10.charCodeAt;
            r2 = r9[48];
            r8 = Reflect.apply(r8, r10, [r2]);
            r1 = 44;
            if (r8 === r1) { block = 889; continue; }
            r2 = r9[52];
            r1 = 0;
            r8 = r7;
            if (!(r2 === r1)) { block = 904; continue; }
            r13 = r9[31];
            r2 = r9[48];
            r3 = r9[50];
            r8 = r7;
            if (r2 < r3) { block = 904; continue; }
            if (!(r2 > r3)) { block = 870; continue; }
            r9[50] = r2;
            r10 = [];
            r9[51] = r10;
          case 870:
            r12 = r9[51];
            r10 = r12.push;
            r10 = Reflect.apply(r10, r12, [r13]);
            r8 = r7;
            block = 904; continue;
          case 889:
            r8 = r9[30];
            r2 = r9[48];
            r1 = H.inc(r2);
            r9[48] = r1;
          case 904:
            if (!(r8 === r11)) { block = 920; continue; }
            r9[48] = r4;
            r5 = r11;
            block = 1125; continue;
          case 920:
            r7 = [];
            r2 = void 0;
            r10 = Reflect.apply(r6, r2, []);
            r1 = 0;
            r6 = r11;
            if (r10 === r11) { block = 1097; continue; }
          case 942:
            r11 = r7.push;
            r11 = Reflect.apply(r11, r7, [r10]);
            r14 = r9[46];
            r12 = r14.test;
            r13 = r9[0];
            r11 = r13.charAt;
            r2 = r9[48];
            r11 = Reflect.apply(r11, r13, [r2]);
            r11 = Reflect.apply(r12, r14, [r11]);
            if (r11) { block = 1057; continue; }
            r11 = r9[1];
            r2 = r9[52];
            r12 = r11;
            if (!(r2 === r1)) { block = 1083; continue; }
            r16 = r9[47];
            r2 = r9[48];
            r3 = r9[50];
            r12 = r11;
            if (r2 < r3) { block = 1083; continue; }
            if (!(r2 > r3)) { block = 1038; continue; }
            r9[50] = r2;
            r14 = [];
            r9[51] = r14;
          case 1038:
            r15 = r9[51];
            r14 = r15.push;
            r14 = Reflect.apply(r14, r15, [r16]);
            r12 = r11;
            block = 1083; continue;
          case 1057:
            r11 = r13.charAt;
            r2 = r9[48];
            r12 = Reflect.apply(r11, r13, [r2]);
            r2 = r9[48];
            r0 = H.inc(r2);
            r9[48] = r0;
          case 1083:
            r6 = r9[1];
            r10 = r12;
            if (!(r10 === r6)) { block = 942; continue; }
          case 1097:
            if (!(r7 === r6)) { block = 1110; continue; }
            r9[48] = r4;
            r5 = r6;
            block = 1125; continue;
          case 1110:
            r6 = [];
            r6[0] = r8;
            r6[1] = r7;
            r5 = r6;
          case 1125:
            return r5;
        }
      }
    }, env);
  }

  // F21086 · peg$parseexponent
  function make21086(env) {
    return H.capture(function peg$parseexponent() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = r6[48];
            r7 = r6[39];
            r5 = r7.test;
            r8 = r6[0];
            r4 = r8.charAt;
            r1 = r6[48];
            r4 = Reflect.apply(r4, r8, [r1]);
            r4 = Reflect.apply(r5, r7, [r4]);
            if (r4) { block = 114; continue; }
            r4 = r6[1];
            r1 = r6[52];
            r0 = 0;
            r10 = r4;
            if (!(r1 === r0)) { block = 140; continue; }
            r9 = r6[40];
            r1 = r6[48];
            r2 = r6[50];
            r10 = r4;
            if (r1 < r2) { block = 140; continue; }
            if (!(r1 > r2)) { block = 95; continue; }
            r6[50] = r1;
            r5 = [];
            r6[51] = r5;
          case 95:
            r7 = r6[51];
            r5 = r7.push;
            r5 = Reflect.apply(r5, r7, [r9]);
            r10 = r4;
            block = 140; continue;
          case 114:
            r4 = r8.charAt;
            r1 = r6[48];
            r10 = Reflect.apply(r4, r8, [r1]);
            r1 = r6[48];
            r0 = H.inc(r1);
            r6[48] = r0;
          case 140:
            r7 = r6[1];
            if (!(r10 === r7)) { block = 160; continue; }
            r6[48] = r3;
            r5 = r7;
            block = 346; continue;
          case 160:
            r11 = r6[42];
            r9 = r11.test;
            r4 = r8.charAt;
            r1 = r6[48];
            r4 = Reflect.apply(r4, r8, [r1]);
            r4 = Reflect.apply(r9, r11, [r4]);
            if (r4) { block = 259; continue; }
            r1 = r6[52];
            r0 = 0;
            r9 = r7;
            if (!(r1 === r0)) { block = 285; continue; }
            r12 = r6[43];
            r1 = r6[48];
            r2 = r6[50];
            r9 = r7;
            if (r1 < r2) { block = 285; continue; }
            if (!(r1 > r2)) { block = 240; continue; }
            r6[50] = r1;
            r4 = [];
            r6[51] = r4;
          case 240:
            r11 = r6[51];
            r4 = r11.push;
            r4 = Reflect.apply(r4, r11, [r12]);
            r9 = r7;
            block = 285; continue;
          case 259:
            r4 = r8.charAt;
            r1 = r6[48];
            r9 = Reflect.apply(r4, r8, [r1]);
            r1 = r6[48];
            r0 = H.inc(r1);
            r6[48] = r0;
          case 285:
            if (!(r9 === r7)) { block = 291; continue; }
            r9 = null;
          case 291:
            if (!(r9 === r7)) { block = 304; continue; }
            r6[48] = r3;
            r5 = r7;
            block = 346; continue;
          case 304:
            r4 = r6[58];
            r0 = 0;
            r8 = Reflect.apply(r4, r0, []);
            if (!(r8 === r7)) { block = 327; continue; }
            r6[48] = r3;
            r5 = r7;
            block = 346; continue;
          case 327:
            r4 = [];
            r4[0] = r10;
            r4[1] = r9;
            r4[2] = r8;
            r5 = r4;
          case 346:
            r4 = r5;
            if (r4 === r7) { block = 427; continue; }
            r6 = r6[41];
            if (typeof r6 === "function") { block = 375; continue; }
            r13 = "Trying to call a non-function";
            r6 = H.invalid(r13);
          case 375:
            r6 = r5[0];
            r7 = [];
            r7[0] = r6;
            r6 = r5[1];
            r7[1] = r6;
            r8 = r5[2];
            r5 = r8.join;
            r6 = "";
            r5 = Reflect.apply(r5, r8, [r6]);
            r7[2] = r5;
            r5 = r7.join;
            r4 = Reflect.apply(r5, r7, [r6]);
          case 427:
            return r4;
        }
      }
    }, env);
  }

  // F21087 · peg$parsedigitSequence
  function make21087(env) {
    return H.capture(function peg$parsedigitSequence() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = r8[44];
            r6 = r7.test;
            r5 = r8[0];
            r4 = r5.charAt;
            r2 = r8[48];
            r4 = Reflect.apply(r4, r5, [r2]);
            r4 = Reflect.apply(r6, r7, [r4]);
            if (r4) { block = 110; continue; }
            r4 = r8[1];
            r2 = r8[52];
            r1 = 0;
            r7 = r4;
            if (!(r2 === r1)) { block = 136; continue; }
            r10 = r8[45];
            r2 = r8[48];
            r3 = r8[50];
            r7 = r4;
            if (r2 < r3) { block = 136; continue; }
            if (!(r2 > r3)) { block = 91; continue; }
            r8[50] = r2;
            r6 = [];
            r8[51] = r6;
          case 91:
            r9 = r8[51];
            r6 = r9.push;
            r6 = Reflect.apply(r6, r9, [r10]);
            r7 = r4;
            block = 136; continue;
          case 110:
            r4 = r5.charAt;
            r2 = r8[48];
            r7 = Reflect.apply(r4, r5, [r2]);
            r2 = r8[48];
            r1 = H.inc(r2);
            r8[48] = r1;
          case 136:
            r4 = r8[1];
            r2 = r7 !== r4;
            if (!r2) { block = 323; continue; }
            r6 = [];
            r1 = 0;
            r4 = r6;
            if (!r2) { block = 323; continue; }
          case 165:
            r5 = r6.push;
            r5 = Reflect.apply(r5, r6, [r7]);
            r11 = r8[44];
            r9 = r11.test;
            r10 = r8[0];
            r5 = r10.charAt;
            r2 = r8[48];
            r5 = Reflect.apply(r5, r10, [r2]);
            r5 = Reflect.apply(r9, r11, [r5]);
            if (r5) { block = 280; continue; }
            r5 = r8[1];
            r2 = r8[52];
            r9 = r5;
            if (!(r2 === r1)) { block = 306; continue; }
            r13 = r8[45];
            r2 = r8[48];
            r3 = r8[50];
            r9 = r5;
            if (r2 < r3) { block = 306; continue; }
            if (!(r2 > r3)) { block = 261; continue; }
            r8[50] = r2;
            r11 = [];
            r8[51] = r11;
          case 261:
            r12 = r8[51];
            r11 = r12.push;
            r11 = Reflect.apply(r11, r12, [r13]);
            r9 = r5;
            block = 306; continue;
          case 280:
            r5 = r10.charAt;
            r2 = r8[48];
            r9 = Reflect.apply(r5, r10, [r2]);
            r2 = r8[48];
            r0 = H.inc(r2);
            r8[48] = r0;
          case 306:
            r5 = r8[1];
            r7 = r9;
            r4 = r6;
            if (!(r7 === r5)) { block = 165; continue; }
          case 323:
            return r4;
        }
      }
    }, env);
  }

  // F21088 · peg$parsewsp
  function make21088(env) {
    return H.capture(function peg$parsewsp() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = r5[46];
            r4 = r7.test;
            r6 = r5[0];
            r3 = r6.charAt;
            r1 = r5[48];
            r3 = Reflect.apply(r3, r6, [r1]);
            r3 = Reflect.apply(r4, r7, [r3]);
            if (r3) { block = 110; continue; }
            r4 = r5[1];
            r1 = r5[52];
            r0 = 0;
            r3 = r4;
            if (!(r1 === r0)) { block = 136; continue; }
            r9 = r5[47];
            r1 = r5[48];
            r2 = r5[50];
            r3 = r4;
            if (r1 < r2) { block = 136; continue; }
            if (!(r1 > r2)) { block = 91; continue; }
            r5[50] = r1;
            r7 = [];
            r5[51] = r7;
          case 91:
            r8 = r5[51];
            r7 = r8.push;
            r7 = Reflect.apply(r7, r8, [r9]);
            r3 = r4;
            block = 136; continue;
          case 110:
            r4 = r6.charAt;
            r1 = r5[48];
            r3 = Reflect.apply(r4, r6, [r1]);
            r1 = r5[48];
            r0 = H.inc(r1);
            r5[48] = r0;
          case 136:
            return r3;
        }
      }
    }, env);
  }

  // F21089 · peg$c0
  function make21089(env) {
    return H.capture(function peg$c0(arg1) {
      "use strict";
    }, env);
  }

  // F21090 · peg$c1
  function make21090(env) {
    return H.capture(function peg$c1(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21091 · peg$c8
  function make21091(env) {
    return H.capture(function peg$c8(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
    }, env);
  }

  // F21092 · peg$c11
  function make21092(env) {
    return H.capture(function peg$c11(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21093 · peg$c14
  function make21093(env) {
    return H.capture(function peg$c14(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21094 · peg$c17
  function make21094(env) {
    return H.capture(function peg$c17(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21095 · peg$c20
  function make21095(env) {
    return H.capture(function peg$c20(arg1) {
      "use strict";
    }, env);
  }

  // F21096 · peg$c23
  function make21096(env) {
    return H.capture(function peg$c23(arg1) {
      "use strict";
    }, env);
  }

  // F21097 · peg$c24
  function make21097(env) {
    return H.capture(function peg$c24(arg1) {
      "use strict";
    }, env);
  }

  // F21098 · peg$c25
  function make21098(env) {
    return H.capture(function peg$c25(arg1) {
      "use strict";
    }, env);
  }

  // F21099 · peg$c26
  function make21099(env) {
    return H.capture(function peg$c26(arg1) {
      "use strict";
    }, env);
  }

  // F21100 · peg$c27
  function make21100(env) {
    return H.capture(function peg$c27(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21101 · peg$c30
  function make21101(env) {
    return H.capture(function peg$c30(arg1) {
      "use strict";
    }, env);
  }

  // F21102 · peg$c31
  function make21102(env) {
    return H.capture(function peg$c31(arg1) {
      "use strict";
    }, env);
  }

  // F21103 · peg$c32
  function make21103(env) {
    return H.capture(function peg$c32(arg1) {
      "use strict";
    }, env);
  }

  // F21104 · peg$c36
  function make21104(env) {
    return H.capture(function peg$c36(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F21105 · peg$c39
  function make21105(env) {
    return H.capture(function peg$c39(arg1) {
      "use strict";
    }, env);
  }

  // F21106 · literal
  function make21106(env) {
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
      const value13 = make31061(void 0);
      const value14 = new RegExp("[\\x00-\\x0F]", "g");
      const value15 = Reflect.apply(get_replace7, value12, [value14, value13]);
      const get_replace8 = value15.replace;
      const value16 = make31062(void 0);
      const value17 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
      const value18 = Reflect.apply(get_replace8, value15, [value17, value16]);
      const value19 = "\"" + value18;
      return value19 + "\"";
    }, env);
  }

  // F21107 · class
  function make21107(env) {
    return H.capture(function fn21107(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = r6.parts;
            r5 = r5.length;
            r0 = 0;
            r4 = r0 < r5;
            r9 = "";
            r2 = 1;
            r19 = "\\\\";
            r18 = "\\]";
            r17 = "\\^";
            r16 = "\\-";
            r15 = "\\0";
            r14 = "\\t";
            r13 = "\\n";
            r12 = "\\r";
            r3 = void 0;
            r11 = "-";
            r5 = globalThis;
            r10 = r9;
            r8 = r10;
            if (!r4) { block = 975; continue; }
          case 93:
            r7 = r6.parts;
            r20 = r7[r0];
            r7 = H.globalValue("Array");
            r4 = r20 instanceof r7;
            r7 = r6.parts;
            r21 = r7[r0];
            r1 = r0;
            r20 = r10;
            if (r4) { block = 400; continue; }
            r22 = r21.replace;
            r7 = new RegExp("\\\\", "g");
            r23 = Reflect.apply(r22, r21, [r7, r19]);
            r22 = r23.replace;
            r7 = new RegExp("\\]", "g");
            r23 = Reflect.apply(r22, r23, [r7, r18]);
            r22 = r23.replace;
            r7 = new RegExp("\\^", "g");
            r23 = Reflect.apply(r22, r23, [r7, r17]);
            r22 = r23.replace;
            r7 = new RegExp("-", "g");
            r23 = Reflect.apply(r22, r23, [r7, r16]);
            r22 = r23.replace;
            r7 = new RegExp("\\0", "g");
            r23 = Reflect.apply(r22, r23, [r7, r15]);
            r22 = r23.replace;
            r7 = new RegExp("\\t", "g");
            r23 = Reflect.apply(r22, r23, [r7, r14]);
            r22 = r23.replace;
            r7 = new RegExp("\\n", "g");
            r23 = Reflect.apply(r22, r23, [r7, r13]);
            r22 = r23.replace;
            r7 = new RegExp("\\r", "g");
            r24 = Reflect.apply(r22, r23, [r7, r12]);
            r23 = r24.replace;
            r22 = make31063(r3);
            r7 = new RegExp("[\\x00-\\x0F]", "g");
            r24 = Reflect.apply(r23, r24, [r7, r22]);
            r23 = r24.replace;
            r22 = make31064(r3);
            r7 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
            r7 = Reflect.apply(r23, r24, [r7, r22]);
            block = 946; continue;
          case 400:
            r23 = r21[0];
            r22 = r23.replace;
            r21 = new RegExp("\\\\", "g");
            r23 = Reflect.apply(r22, r23, [r21, r19]);
            r22 = r23.replace;
            r21 = new RegExp("\\]", "g");
            r23 = Reflect.apply(r22, r23, [r21, r18]);
            r22 = r23.replace;
            r21 = new RegExp("\\^", "g");
            r23 = Reflect.apply(r22, r23, [r21, r17]);
            r22 = r23.replace;
            r21 = new RegExp("-", "g");
            r23 = Reflect.apply(r22, r23, [r21, r16]);
            r22 = r23.replace;
            r21 = new RegExp("\\0", "g");
            r23 = Reflect.apply(r22, r23, [r21, r15]);
            r22 = r23.replace;
            r21 = new RegExp("\\t", "g");
            r23 = Reflect.apply(r22, r23, [r21, r14]);
            r22 = r23.replace;
            r21 = new RegExp("\\n", "g");
            r23 = Reflect.apply(r22, r23, [r21, r13]);
            r22 = r23.replace;
            r21 = new RegExp("\\r", "g");
            r24 = Reflect.apply(r22, r23, [r21, r12]);
            r23 = r24.replace;
            r22 = make31063(r3);
            r21 = new RegExp("[\\x00-\\x0F]", "g");
            r24 = Reflect.apply(r23, r24, [r21, r22]);
            r23 = r24.replace;
            r22 = make31064(r3);
            r21 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
            r21 = Reflect.apply(r23, r24, [r21, r22]);
            r22 = r21 + r11;
            r21 = r6.parts;
            r21 = r21[r1];
            r24 = r21[1];
            r23 = r24.replace;
            r21 = new RegExp("\\\\", "g");
            r24 = Reflect.apply(r23, r24, [r21, r19]);
            r23 = r24.replace;
            r21 = new RegExp("\\]", "g");
            r24 = Reflect.apply(r23, r24, [r21, r18]);
            r23 = r24.replace;
            r21 = new RegExp("\\^", "g");
            r24 = Reflect.apply(r23, r24, [r21, r17]);
            r23 = r24.replace;
            r21 = new RegExp("-", "g");
            r24 = Reflect.apply(r23, r24, [r21, r16]);
            r23 = r24.replace;
            r21 = new RegExp("\\0", "g");
            r24 = Reflect.apply(r23, r24, [r21, r15]);
            r23 = r24.replace;
            r21 = new RegExp("\\t", "g");
            r24 = Reflect.apply(r23, r24, [r21, r14]);
            r23 = r24.replace;
            r21 = new RegExp("\\n", "g");
            r24 = Reflect.apply(r23, r24, [r21, r13]);
            r23 = r24.replace;
            r21 = new RegExp("\\r", "g");
            r25 = Reflect.apply(r23, r24, [r21, r12]);
            r24 = r25.replace;
            r23 = make31063(r3);
            r21 = new RegExp("[\\x00-\\x0F]", "g");
            r25 = Reflect.apply(r24, r25, [r21, r23]);
            r24 = r25.replace;
            r23 = make31064(r3);
            r21 = new RegExp("[\\x10-\\x1F\\x7F-\\x9F]", "g");
            r21 = Reflect.apply(r24, r25, [r21, r23]);
            r7 = r22 + r21;
          case 946:
            r10 = r20 + r7;
            r0 = r1 + r2;
            r7 = r6.parts;
            r7 = r7.length;
            r8 = r10;
            if (r0 < r7) { block = 93; continue; }
          case 975:
            r6 = r6.inverted;
            if (!r6) { block = 990; continue; }
            r9 = "^";
          case 990:
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "]";
            r5 = "[";
            r5 = Reflect.apply(r7, r5, [r9, r8, r6]);
            return r5;
        }
      }
    }, env);
  }

  // F21108 · any
  function make21108(env) {
    return H.capture(function any(arg1) {
      "use strict";
      return "any character";
    }, env);
  }

  // F21109 · end
  function make21109(env) {
    return H.capture(function end(arg1) {
      "use strict";
      return "end of input";
    }, env);
  }

  // F21110 · other
  function make21110(env) {
    return H.capture(function other(arg1) {
      "use strict";
      return arg1.description;
    }, env);
  }

  // F31061
  function make31061(env) {
    return H.capture(function fn31061(arg1) {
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

  // F31062
  function make31062(env) {
    return H.capture(function fn31062(arg1) {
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

  // F31063
  function make31063(env) {
    return H.capture(function fn31063(arg1) {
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

  // F31064
  function make31064(env) {
    return H.capture(function fn31064(arg1) {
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

  return make1018(void 0);
};
