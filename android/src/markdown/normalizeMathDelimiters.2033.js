// Metro 2033 · normalizeMathDelimiters
module.exports = function(H) {
  // F2034
  function make2034(env) {
    return H.capture(function module2033(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make14375(void 0);
      scope[6] = make14376(void 0);
      scope[7] = make14377(scope);
      scope[8] = make14378(void 0);
      scope[9] = make14379(scope);
      scope[10] = make14380(scope);
      scope[11] = make14381(void 0);
      scope[12] = make14382(scope);
      scope[13] = make14383(scope);
      scope[15] = make14387(scope);
      scope[16] = make14388(scope);
      const fn_normalizeMathDelimiters = make14389(scope);
      scope[17] = fn_normalizeMathDelimiters;
      scope[18] = make14390(scope);
      scope[21] = make14391(scope);
      const fn_decodeHtmlEntities = make14392(scope);
      scope[22] = fn_decodeHtmlEntities;
      const fn_autolinkBareUrls = make14393(scope);
      scope[27] = fn_autolinkBareUrls;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NARROW_COLUMN_WIDTH = void 0;
      exports.autolinkBareUrls = fn_autolinkBareUrls;
      exports.createEnrichedSplitter = make14385(scope);
      exports.decodeHtmlEntities = fn_decodeHtmlEntities;
      exports.estimateMathWidth = make14386(void 0);
      exports.normalizeMathDelimiters = fn_normalizeMathDelimiters;
      exports.splitEnrichedSource = make14384(scope);
      const value2 = new RegExp("^ {0,3}(`{3,}|~{3,})\\s*([^\\s`]*)", "");
      scope[2] = value2;
      const value3 = new RegExp("!\\[[^\\]]*\\]\\(", "");
      scope[3] = value3;
      const value4 = new RegExp("^\\s{0,3}#{1,6}\\s", "");
      scope[4] = value4;
      exports.NARROW_COLUMN_WIDTH = 360;
      scope[14] = 360;
      const value5 = {amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " "};
      scope[19] = value5;
      const value6 = new RegExp("&(?:#([0-9]+)|#[xX]([0-9a-fA-F]+)|([a-zA-Z][a-zA-Z0-9]*));", "g");
      scope[20] = value6;
      const value7 = new RegExp("https?:\\/\\/[^\\s<>\"'`，、。；：！？（）【】》」』“”‘’…]+", "g");
      scope[23] = value7;
      const global_Set = H.globalValue("Set");
      const value8 = [".", ",", ";", ":", "!", "?", "*", ")", "]", "}", "\"", "'", "。", "，", "、", "；", "：", "！", "？", "）", "】", "》", "」", "』", "”", "’", "…"];
      const value9 = Reflect.construct(global_Set, [value8]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[24] = value10;
      const value11 = new RegExp("[A-Za-z0-9_\\-/@%+&=~#?]", "");
      scope[25] = value11;
      const value12 = new RegExp("!?\\[([^\\]]*)\\]\\(([^)]*)\\)", "g");
      scope[26] = value12;
      return void 0;
    }, env);
  }

  // F14375 · containsMath
  function make14375(env) {
    return H.capture(function containsMath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = arg1;
            r14 = new RegExp("\\$\\$|\\\\\\[|\\\\\\(", "");
            r13 = r14.test;
            r13 = Reflect.apply(r13, r14, [r17]);
            if (r13) { block = 368; continue; }
            r13 = r17.length;
            r10 = 0;
            r11 = r10 < r13;
            r4 = 1;
            r16 = "";
            r12 = null;
            r6 = -1;
            r15 = "$";
            r14 = "\\";
            r9 = 0;
            if (!r11) { block = 364; continue; }
          case 79:
            r13 = r17[r9];
            r7 = r9;
            r5 = r7;
            if (!(r13 === r15)) { block = 348; continue; }
            r3 = r7 - r4;
            r13 = r17[r3];
            r5 = r7;
            if (r13 === r14) { block = 348; continue; }
            r8 = r7 + r4;
            r13 = r17[r8];
            r5 = r7;
            if (r13 === r15) { block = 348; continue; }
            r13 = r17[r8];
            r5 = r7;
            if (!r13) { block = 348; continue; }
            r19 = new RegExp("\\s", "");
            r18 = r19.test;
            r13 = r17[r8];
            r13 = Reflect.apply(r18, r19, [r13]);
            r5 = r7;
            if (r13) { block = 348; continue; }
            r13 = r17.length;
            r11 = r8 < r13;
            r1 = r8;
            r3 = r6;
            if (!r11) { block = 253; continue; }
          case 200:
            r13 = r17[r1];
            r2 = r1;
            if (r13 === r14) { block = 227; continue; }
            r13 = r17[r2];
            r0 = r2;
            r3 = r0;
            if (r13 === r15) { block = 253; continue; }
            block = 231; continue;
          case 227:
            r0 = r2 + r4;
          case 231:
            r0 = r0 + r4;
            r13 = r17.length;
            r11 = r0 < r13;
            r1 = r0;
            r3 = r6;
            if (r11) { block = 200; continue; }
          case 253:
            r5 = r7;
            if (r3 < r10) { block = 348; continue; }
            r13 = r17.slice;
            r18 = Reflect.apply(r13, r17, [r8, r3]);
            r8 = r3 + r4;
            r19 = r17[r8];
            if (!(r19 == r12)) { block = 286; continue; }
            r19 = r16;
          case 286:
            r13 = r18.length;
            r5 = r3;
            if (!(r13 > r10)) { block = 348; continue; }
            r13 = r18.trim;
            r13 = Reflect.apply(r13, r18, []);
            r5 = r3;
            if (!(r13 === r18)) { block = 348; continue; }
            r18 = new RegExp("[0-9]", "");
            r13 = r18.test;
            r13 = Reflect.apply(r13, r18, [r19]);
            r5 = r3;
            if (r13) { block = 348; continue; }
            r11 = true;
            return r11;
          case 348:
            r9 = r5 + r4;
            r13 = r17.length;
            if (r9 < r13) { block = 79; continue; }
          case 364:
            r12 = false;
            return r12;
          case 368:
            r12 = true;
            return r12;
        }
      }
    }, env);
  }

  // F14376 · tableRowCells
  function make14376(env) {
    return H.capture(function tableRowCells(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = r7.trim;
            r8 = Reflect.apply(r6, r7, []);
            r6 = r8.includes;
            r13 = "|";
            r6 = Reflect.apply(r6, r8, [r13]);
            if (r6) { block = 35; continue; }
            r5 = null;
            return r5;
          case 35:
            r6 = r8.startsWith;
            r6 = Reflect.apply(r6, r8, [r13]);
            r7 = r8;
            if (!r6) { block = 64; continue; }
            r6 = r8.slice;
            r4 = 1;
            r7 = Reflect.apply(r6, r8, [r4]);
          case 64:
            r6 = r7.endsWith;
            r6 = Reflect.apply(r6, r7, [r13]);
            r12 = r7;
            if (!r6) { block = 129; continue; }
            r6 = r7.length;
            r4 = 2;
            r4 = r6 - r4;
            r8 = r7[r4];
            r6 = "\\";
            r12 = r7;
            if (r8 === r6) { block = 129; continue; }
            r6 = r7.slice;
            r1 = -1;
            r4 = 0;
            r12 = Reflect.apply(r6, r7, [r4, r1]);
          case 129:
            r6 = [];
            r7 = r12.length;
            r1 = 0;
            r5 = r1 < r7;
            r11 = "";
            r4 = 1;
            r10 = "\\";
            r8 = r11;
            r9 = r8;
            if (!r5) { block = 258; continue; }
          case 166:
            r14 = r12[r1];
            r2 = r1;
            r7 = r8;
            if (!(r14 === r10)) { block = 192; continue; }
            r3 = r2 + r4;
            r15 = r12[r3];
            if (r15 === r13) { block = 232; continue; }
          case 192:
            if (r14 === r13) { block = 205; continue; }
            r14 = r7 + r14;
            r0 = r2;
            block = 239; continue;
          case 205:
            r16 = r6.push;
            r15 = r7.trim;
            r15 = Reflect.apply(r15, r7, []);
            r15 = Reflect.apply(r16, r6, [r15]);
            r0 = r2;
            r14 = r11;
            block = 239; continue;
          case 232:
            r14 = r7 + r13;
            r0 = r3;
          case 239:
            r1 = r0 + r4;
            r7 = r12.length;
            r8 = r14;
            r9 = r8;
            if (r1 < r7) { block = 166; continue; }
          case 258:
            r8 = r6.push;
            r7 = r9.trim;
            r7 = Reflect.apply(r7, r9, []);
            r7 = Reflect.apply(r8, r6, [r7]);
            return r6;
        }
      }
    }, env);
  }

  // F14377 · isTableBlock
  function make14377(env) {
    return H.capture(function isTableBlock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r10 = arg1;
            r9 = r10.split;
            r8 = "\n";
            r10 = Reflect.apply(r9, r10, [r8]);
            r8 = r10.length;
            r3 = 1;
            r5 = r3 < r8;
            r4 = 0;
            r7 = null;
            r6 = void 0;
            r0 = 0;
            r9 = null;
            if (!r5) { block = 290; continue; }
          case 48:
            r13 = r11[2];
            r12 = r13.exec;
            r8 = r10[r0];
            r8 = Reflect.apply(r12, r13, [r8]);
            r2 = r0;
            r14 = r9;
            if (!(r14 === r7)) { block = 216; continue; }
            if (r8) { block = 210; continue; }
            r15 = r11[6];
            r12 = r10[r2];
            r18 = Reflect.apply(r15, r6, [r12]);
            r12 = r14;
            if (!r18) { block = 264; continue; }
            r5 = !r18;
            r13 = !r5;
            if (!r13) { block = 125; continue; }
            r16 = r18.length;
            r13 = r16 > r4;
          case 125:
            if (!r13) { block = 144; continue; }
            r17 = r18.every;
            r16 = make33005(r6);
            r13 = Reflect.apply(r17, r18, [r16]);
          case 144:
            r12 = r14;
            if (r13) { block = 264; continue; }
            r1 = r2 + r3;
            r13 = r10[r1];
            r17 = Reflect.apply(r15, r6, [r13]);
            r5 = !r17;
            r13 = !r5;
            if (!r13) { block = 181; continue; }
            r15 = r17.length;
            r13 = r15 > r4;
          case 181:
            if (!r13) { block = 200; continue; }
            r16 = r17.every;
            r15 = make33005(r6);
            r13 = Reflect.apply(r16, r17, [r15]);
          case 200:
            r12 = r14;
            if (!r13) { block = 264; continue; }
            r5 = true;
            return r5;
          case 210:
            r12 = r8[1];
            block = 264; continue;
          case 216:
            r12 = r14;
            if (!r8) { block = 264; continue; }
            r13 = r8[1];
            r15 = r13[0];
            r13 = r14[0];
            r12 = r14;
            if (!(r15 === r13)) { block = 264; continue; }
            r8 = r8[1];
            r13 = r8.length;
            r8 = r14.length;
            r12 = r14;
            if (!(r13 >= r8)) { block = 264; continue; }
            r12 = null;
          case 264:
            r1 = r2 + r3;
            r8 = r10.length;
            r2 = r1 + r3;
            r9 = r12;
            r0 = r1;
            if (r2 < r8) { block = 48; continue; }
          case 290:
            r6 = false;
            return r6;
        }
      }
    }, env);
  }

  // F14378 · stripInlineCode
  function make14378(env) {
    return H.capture(function stripInlineCode(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("`[^`]*`", "g");
      return Reflect.apply(get_replace, arg1, [value, ""]);
    }, env);
  }

  // F14379 · isHeadingLine
  function make14379(env) {
    return H.capture(function isHeadingLine(arg1) {
      const value = env[4];
      const get_test = value.test;
      const get_replace = arg1.replace;
      const value2 = new RegExp("`[^`]*`", "g");
      const value3 = Reflect.apply(get_replace, arg1, [value2, ""]);
      return Reflect.apply(get_test, value, [value3]);
    }, env);
  }

  // F14380 · mapHeadingLines
  function make14380(env) {
    return H.capture(function mapHeadingLines(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r7 = H.scope(null);
              r5 = arg1;
              r6 = arg2;
              r0 = arg3;
              r7[0] = r0;
              r3 = void 0;
              r8 = void 0;
              r2 = [];
              r7[1] = r2;
              r0 = [];
              r7[2] = r0;
              r0 = make25133(r7);
              r4 = r5.split;
              r1 = "\n";
              r10 = Reflect.apply(r4, r5, [r1]);
              r4 = r10;
              r5 = H.begin(r4);
            case 67:
              handler = -1;
              r10 = r4;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r3) { block = 146; continue; }
              handler = 139;
              r8 = r11;
              r10 = r9[9];
              r10 = Reflect.apply(r10, r3, [r11]);
              if (r10) { block = 115; continue; }
              r12 = r7[2];
              r11 = r12.push;
              r10 = r8;
              r10 = Reflect.apply(r11, r12, [r10]);
              block = 137; continue;
            case 115:
              handler = 139;
              r10 = Reflect.apply(r0, r3, []);
              r11 = r2.push;
              r10 = r8;
              r10 = Reflect.apply(r6, r3, [r10]);
              r10 = Reflect.apply(r11, r2, [r10]);
            case 137:
              handler = 139;
              block = 67; continue;
            case 139:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 146:
              handler = -1;
              r0 = Reflect.apply(r0, r3, []);
              r0 = r2.join;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F14381 · convertMathDelimiters
  function make14381(env) {
    return H.capture(function convertMathDelimiters(arg1) {
      const get_replace = arg1.replace;
      const value = make25134(void 0);
      const value2 = new RegExp("\\\\\\[([\\s\\S]*?)\\\\\\]", "g");
      const value3 = Reflect.apply(get_replace, arg1, [value2, value]);
      const get_replace2 = value3.replace;
      const value4 = make25135(void 0);
      const value5 = new RegExp("\\\\\\(([\\s\\S]*?)\\\\\\)", "g");
      return Reflect.apply(get_replace2, value3, [value5, value4]);
    }, env);
  }

  // F14382 · splitImageParagraphs
  function make14382(env) {
    return H.capture(function splitImageParagraphs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r9 = H.scope(env);
              r5 = arg1;
              r8 = arg2;
              r9[0] = r8;
              r2 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = [];
              r9[1] = r0;
              r7 = null;
              r13 = null;
              r1 = [];
              r9[2] = r1;
              r6 = false;
              r9[3] = r6;
              r9[4] = r6;
              r9[5] = r6;
              r1 = make25136(r9);
              r4 = r5.split;
              r3 = "\n";
              r3 = Reflect.apply(r4, r5, [r3]);
              r5 = r3;
              r4 = H.begin(r5);
              r3 = true;
            case 85:
              handler = -1;
              r15 = r5;
              step = H.next(r4); if (step) { r17 = step.value; } else { r4 = r17 = void 0; };
              r15 = r4;
              if (r15 === r2) { block = 368; continue; }
              handler = 361;
              r12 = r17;
              r16 = r14[2];
              r15 = r16.exec;
              r11 = Reflect.apply(r15, r16, [r17]);
              r15 = r13;
              if (r15 === r7) { block = 199; continue; }
              r17 = r9[2];
              r16 = r17.push;
              r15 = r12;
              r15 = Reflect.apply(r16, r17, [r15]);
              r15 = r11;
              if (!r15) { block = 197; continue; }
              r15 = r11;
              r15 = r15[1];
              r16 = r15[0];
              r15 = r13;
              r15 = r15[0];
              if (!(r16 === r15)) { block = 197; continue; }
              r15 = r11;
              r15 = r15[1];
              r16 = r15.length;
              r15 = r13;
              r15 = r15.length;
              if (!(r16 >= r15)) { block = 197; continue; }
              r13 = null;
            case 197:
              handler = 361;
              block = 85; continue;
            case 199:
              handler = 361;
              r16 = r12;
              r15 = r16.trim;
              r15 = Reflect.apply(r15, r16, []);
              if (r15) { block = 223; continue; }
              r15 = Reflect.apply(r1, r2, []);
              block = 85; continue;
            case 223:
              handler = 361;
              r15 = r11;
              if (r15) { block = 332; continue; }
              r16 = r14[8];
              r15 = r12;
              r16 = Reflect.apply(r16, r2, [r15]);
              r10 = r16;
              r17 = r14[4];
              r15 = r17.test;
              r15 = Reflect.apply(r15, r17, [r16]);
              if (!(r15 === r6)) { block = 286; continue; }
              r18 = r14[3];
              r16 = r18.test;
              r15 = r10;
              r15 = Reflect.apply(r16, r18, [r15]);
              if (!r15) { block = 286; continue; }
              r9[3] = r3;
            case 286:
              handler = 361;
              if (!r8) { block = 339; continue; }
              r16 = r14[5];
              r15 = r10;
              r15 = Reflect.apply(r16, r2, [r15]);
              if (!r15) { block = 339; continue; }
              r16 = r17.test;
              r15 = r10;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 326; continue; }
              r9[4] = r3;
              block = 339; continue;
            case 326:
              handler = 361;
              r9[5] = r3;
              block = 339; continue;
            case 332:
              handler = 361;
              r15 = r11;
              r13 = r15[1];
            case 339:
              handler = 361;
              r17 = r9[2];
              r16 = r17.push;
              r15 = r12;
              r15 = Reflect.apply(r16, r17, [r15]);
              block = 85; continue;
            case 361:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 368:
              handler = -1;
              r1 = Reflect.apply(r1, r2, []);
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

  // F14383 · scanEnrichedInto
  function make14383(env) {
    return H.capture(function scanEnrichedInto(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = env;
            r10 = H.scope(env);
            r7 = arg4;
            r10[0] = r7;
            r8 = arguments[4];
            r2 = void 0;
            if (!(r8 === r2)) { block = 26; continue; }
            r8 = r22[14];
          case 26:
            r21 = arg1;
            r9 = arg2;
            r15 = arg3;
            r10[1] = r8;
            r10[2] = r2;
            r12 = r9.chunks;
            r10[2] = r12;
            r16 = r9.fence;
            r17 = [];
            r14 = make25137(r10);
            r20 = r9.from;
            r10 = r21.length;
            r0 = 1;
            r1 = 0;
            r13 = "\n";
            r19 = "";
            r18 = "mermaid";
            r5 = null;
            r11 = r17;
            r8 = r16;
            r7 = r15;
            if (!(r20 < r10)) { block = 829; continue; }
          case 115:
            r10 = r21.indexOf;
            r23 = Reflect.apply(r10, r21, [r13, r20]);
            r32 = r17;
            r25 = r20;
            r28 = r16;
            r27 = r15;
            r10 = r23;
            if (!(r10 < r1)) { block = 150; continue; }
            r10 = r21.length;
          case 150:
            r24 = r21.slice;
            r31 = Reflect.apply(r24, r21, [r25, r10]);
            r25 = r22[2];
            r24 = r25.exec;
            r29 = Reflect.apply(r24, r25, [r31]);
            if (r28 === r5) { block = 346; continue; }
            if (!r29) { block = 231; continue; }
            r24 = r29[1];
            r25 = r24[0];
            r24 = r28.marker;
            r24 = r24[0];
            if (!(r25 === r24)) { block = 231; continue; }
            r24 = r29[1];
            r25 = r24.length;
            r24 = r28.marker;
            r24 = r24.length;
            if (r25 >= r24) { block = 255; continue; }
          case 231:
            r24 = r32.push;
            r24 = Reflect.apply(r24, r32, [r31]);
            r26 = r32;
            r25 = r28;
            r24 = r27;
            block = 782; continue;
          case 255:
            r30 = r32.push;
            r30 = Reflect.apply(r30, r32, [r31]);
            r33 = r28.js;
            r30 = r32;
            if (!r33) { block = 333; continue; }
            r33 = r32.join;
            r36 = Reflect.apply(r33, r32, [r13]);
            r33 = [];
            r34 = r36.trim;
            r34 = Reflect.apply(r34, r36, []);
            r30 = r33;
            if (!r34) { block = 333; continue; }
            r35 = r12.push;
            r34 = {kind: "js", text: null};
            r34.text = r36;
            r34 = Reflect.apply(r35, r12, [r34]);
            r30 = r33;
          case 333:
            r26 = r30;
            r25 = null;
            r24 = r27;
            block = 782; continue;
          case 346:
            if (r29) { block = 554; continue; }
            r30 = r31.trim;
            r30 = Reflect.apply(r30, r31, []);
            if (r30) { block = 530; continue; }
            r30 = r32.length;
            if (!(r30 > r1)) { block = 417; continue; }
            r33 = r22[0];
            r30 = r22[1];
            r30 = r30[0];
            r30 = Reflect.apply(r33, r2, [r30]);
            r33 = r30.hasUnclosedHtmlBlock;
            r30 = r32.join;
            r30 = Reflect.apply(r30, r32, [r13]);
            r30 = Reflect.apply(r33, r2, [r30]);
            if (r30) { block = 506; continue; }
          case 417:
            r30 = r32.length;
            r33 = r32;
            if (r30 === r1) { block = 448; continue; }
            r30 = r32.join;
            r34 = Reflect.apply(r30, r32, [r13]);
            r33 = [];
            r3 = Reflect.apply(r14, r2, [r34]);
          case 448:
            if (r23 < r1) { block = 458; continue; }
            r34 = r10 + r0;
            block = 463; continue;
          case 458:
            r34 = r21.length;
          case 463:
            r30 = {mark: null, chunks: null};
            r30.mark = r34;
            r35 = r12.map;
            r34 = make25138(r2);
            r34 = Reflect.apply(r35, r12, [r34]);
            r30.chunks = r34;
            r26 = r33;
            r25 = r28;
            r24 = r30;
            block = 782; continue;
          case 506:
            r30 = r32.push;
            r30 = Reflect.apply(r30, r32, [r31]);
            r26 = r32;
            r25 = r28;
            r24 = r27;
            block = 782; continue;
          case 530:
            r30 = r32.push;
            r30 = Reflect.apply(r30, r32, [r31]);
            r26 = r32;
            r25 = r28;
            r24 = r27;
            block = 782; continue;
          case 554:
            r33 = r29[2];
            if (!(r33 == r5)) { block = 565; continue; }
            r33 = r19;
          case 565:
            r34 = r22[0];
            r28 = r22[1];
            r30 = r28[1];
            r30 = Reflect.apply(r34, r2, [r30]);
            r30 = r30.isGenuiFenceLang;
            r30 = Reflect.apply(r30, r2, [r33]);
            if (r30) { block = 616; continue; }
            r28 = r28[1];
            r28 = Reflect.apply(r34, r2, [r28]);
            r28 = r28.isSchemaJsonFenceLang;
            r30 = Reflect.apply(r28, r2, [r33]);
          case 616:
            if (r30) { block = 683; continue; }
            r3 = false;
            if (!r33) { block = 680; continue; }
            r28 = r33.trim;
            r33 = Reflect.apply(r28, r33, []);
            r28 = r33.toLowerCase;
            r34 = Reflect.apply(r28, r33, []);
            r33 = r34.replace;
            r28 = new RegExp("[>、。,.;:]+$", "");
            r33 = Reflect.apply(r33, r34, [r28, r19]);
            r28 = r33.trim;
            r28 = Reflect.apply(r28, r33, []);
            r3 = r28 === r18;
          case 680:
            r30 = r3;
          case 683:
            r28 = {marker: null, js: null};
            r29 = r29[1];
            r28.marker = r29;
            r28.js = r30;
            r29 = r32;
            if (!r30) { block = 763; continue; }
            r30 = r32.join;
            r34 = Reflect.apply(r30, r32, [r13]);
            r30 = [];
            r32 = r34.trim;
            r32 = Reflect.apply(r32, r34, []);
            r29 = r30;
            if (!r32) { block = 763; continue; }
            r33 = r12.push;
            r32 = {kind: "js", text: null};
            r32.text = r34;
            r32 = Reflect.apply(r33, r12, [r32]);
            r29 = r30;
          case 763:
            r30 = r29.push;
            r30 = Reflect.apply(r30, r29, [r31]);
            r26 = r29;
            r25 = r28;
            r24 = r27;
          case 782:
            r11 = r26;
            r8 = r25;
            r7 = r24;
            if (r23 < r1) { block = 829; continue; }
            r20 = r10 + r0;
            r10 = r21.length;
            r17 = r26;
            r16 = r25;
            r15 = r24;
            r11 = r17;
            r8 = r16;
            r7 = r15;
            if (r20 < r10) { block = 115; continue; }
          case 829:
            if (!r8) { block = 841; continue; }
            r10 = r8.js;
            if (r10) { block = 867; continue; }
          case 841:
            r10 = r11.length;
            if (r10 === r1) { block = 913; continue; }
            r10 = r11.join;
            r10 = Reflect.apply(r10, r11, [r13]);
            r2 = Reflect.apply(r14, r2, [r10]);
            block = 913; continue;
          case 867:
            r10 = r11.join;
            r13 = Reflect.apply(r10, r11, [r13]);
            r10 = r13.trim;
            r10 = Reflect.apply(r10, r13, []);
            if (!r10) { block = 913; continue; }
            r11 = r12.push;
            r10 = {kind: "js", text: null};
            r10.text = r13;
            r10 = Reflect.apply(r11, r12, [r10]);
          case 913:
            r9.fence = r8;
            return r7;
        }
      }
    }, env);
  }

  // F14384 · splitEnrichedSource
  function make14384(env) {
    return H.capture(function splitEnrichedSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = false;
      }
      r3 = env;
      r5 = arguments[2];
      if (!(!(r5 === r0))) {
        r5 = r3[14];
      }
      r4 = arg1;
      r7 = [];
      if (!(r4)) {
        return r7;
      }
      r2 = {from: 0, chunks: null, fence: null};
      r2.chunks = r7;
      r3 = r3[13];
      r10 = null;
      r13 = void 0;
      r12 = r4;
      r11 = r2;
      r9 = r6;
      r8 = r5;
      r3 = Reflect.apply(r3, r13, [r12, r11, r10, r9, r8]);
      r2 = r2.chunks;
      return r2;
    }, env);
  }

  // F14385 · createEnrichedSplitter
  function make14385(env) {
    return H.capture(function createEnrichedSplitter() {
      var r0, r1, r2, r3, r4;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = false;
      }
      r3 = H.scope(env);
      r3[0] = r2;
      r2 = arguments[1];
      if (!(!(r2 === r0))) {
        r4 = env;
        r2 = r4[14];
      }
      r3[1] = r2;
      r0 = null;
      r3[2] = r0;
      r2 = {split: null};
      r3 = make25139(r3);
      r2.split = r3;
      return r2;
    }, env);
  }

  // F14386 · estimateMathWidth
  function make14386(env) {
    return H.capture(function estimateMathWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = 16;
      }
      r5 = arg1;
      r4 = r5.replace;
      r6 = "";
      r2 = new RegExp("\\\\\\\\", "g");
      r5 = Reflect.apply(r4, r5, [r2, r6]);
      r4 = r5.replace;
      r2 = new RegExp("\\\\[a-zA-Z]+", "g");
      r5 = Reflect.apply(r4, r5, [r2, r6]);
      r4 = r5.replace;
      r2 = new RegExp("[{}]|[\\\\^_]|&", "g");
      r8 = Reflect.apply(r4, r5, [r2, r6]);
      r2 = [];
      r7 = 0;
      r9 = r2;
      r0 = H.append(r9, r8, r7);
      r2 = r2.length;
      r2 = r2 * r3;
      r0 = 0.6;
      r0 = r2 * r0;
      return r0;
    }, env);
  }

  // F14387 · promoteWideInlineMath
  function make14387(env) {
    return H.capture(function promoteWideInlineMath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r29 = env;
            r28 = arguments[1];
            r11 = void 0;
            if (!(r28 === r11)) { block = 16; continue; }
            r28 = r29[14];
          case 16:
            r27 = arg1;
            r13 = r27.length;
            r2 = 0;
            r9 = r2 < r13;
            r26 = "";
            r25 = " ";
            r24 = globalThis;
            r23 = "$$";
            r4 = 2;
            r0 = 1;
            r22 = "\n";
            r21 = "$$\n";
            r20 = "$$\n\n";
            r19 = "\n\n$$";
            r6 = 16;
            r7 = 24;
            r8 = 0.6;
            r18 = "$";
            r17 = "\\";
            r16 = 0;
            r15 = r26;
            r13 = r15;
            if (!r9) { block = 716; continue; }
          case 116:
            r14 = r27[r16];
            r35 = r16;
            r33 = r15;
            if (!(r14 === r18)) { block = 172; continue; }
            r3 = r35 - r0;
            r14 = r27[r3];
            if (r14 === r17) { block = 172; continue; }
            r34 = r35 + r0;
            r14 = r27[r34];
            if (r14 === r18) { block = 590; continue; }
            r14 = r27.indexOf;
            r32 = Reflect.apply(r14, r27, [r18, r34]);
            if (r32 > r35) { block = 189; continue; }
          case 172:
            r14 = r27[r35];
            r31 = r33 + r14;
            r30 = r35 + r0;
            block = 695; continue;
          case 189:
            r14 = r27.slice;
            r37 = Reflect.apply(r14, r27, [r34, r32]);
            r14 = r28;
            if (!(r14 === r11)) { block = 211; continue; }
            r14 = r29[14];
          case 211:
            r34 = r37.trim;
            r38 = Reflect.apply(r34, r37, []);
            r36 = new RegExp("\\\\begin\\{", "");
            r34 = r36.test;
            r34 = Reflect.apply(r34, r36, [r38]);
            r9 = true;
            if (r34) { block = 390; continue; }
            r36 = new RegExp("\\n", "");
            r34 = r36.test;
            r34 = Reflect.apply(r34, r36, [r38]);
            r9 = true;
            if (r34) { block = 390; continue; }
            r36 = r38.replace;
            r34 = new RegExp("\\\\\\\\", "g");
            r38 = Reflect.apply(r36, r38, [r34, r26]);
            r36 = r38.replace;
            r34 = new RegExp("\\\\[a-zA-Z]+", "g");
            r38 = Reflect.apply(r36, r38, [r34, r26]);
            r36 = r38.replace;
            r34 = new RegExp("[{}]|[\\\\^_]|&", "g");
            r46 = Reflect.apply(r36, r38, [r34, r26]);
            r34 = [];
            r47 = r34;
            r45 = 0;
            r1 = H.append(r47, r46, r45);
            r34 = r34.length;
            r1 = r34 * r6;
            r5 = r14 - r7;
            r1 = r1 * r8;
            r9 = r1 > r5;
          case 390:
            if (r9) { block = 417; continue; }
            r34 = r27.slice;
            r14 = r32 + r0;
            r14 = Reflect.apply(r34, r27, [r35, r14]);
            r14 = r33 + r14;
            block = 581; continue;
          case 417:
            r36 = r37.replace;
            r34 = new RegExp("\\s*\\n\\s*(?:>\\s*)*", "g");
            r36 = Reflect.apply(r36, r37, [r34, r25]);
            r34 = r36.trim;
            r38 = Reflect.apply(r34, r36, []);
            r34 = r27.lastIndexOf;
            r37 = Reflect.apply(r34, r27, [r22, r3]);
            r36 = r27.slice;
            r9 = r37 < r2;
            r34 = 0;
            if (r9) { block = 481; continue; }
            r34 = r37 + r0;
          case 481:
            r37 = Reflect.apply(r36, r27, [r34, r35]);
            r36 = new RegExp("^\\s*(>+[ \\t]?)", "");
            r34 = r36.exec;
            r34 = Reflect.apply(r34, r36, [r37]);
            r37 = r26;
            if (!r34) { block = 521; continue; }
            r37 = r34[1];
          case 521:
            r34 = H.globalValue("HermesInternal");
            r36 = r34.concat;
            if (r37) { block = 543; continue; }
            r34 = Reflect.apply(r36, r19, [r38, r20]);
            block = 577; continue;
          case 543:
            r48 = r22;
            r47 = r37;
            r46 = r22;
            r45 = r37;
            r44 = r23;
            r43 = r38;
            r42 = r21;
            r41 = r37;
            r40 = r22;
            r39 = r37;
            r34 = Reflect.apply(r36, r48, [r47, r46, r45, r44, r43, r42, r41, r40, r39]);
          case 577:
            r14 = r33 + r34;
          case 581:
            r30 = r32 + r0;
            r31 = r14;
            block = 695; continue;
          case 590:
            r14 = r27.indexOf;
            r34 = r35 + r4;
            r32 = Reflect.apply(r14, r27, [r23, r34]);
            if (r32 >= r2) { block = 625; continue; }
            r14 = r27.slice;
            r14 = Reflect.apply(r14, r27, [r35]);
            r13 = r33 + r14;
            block = 716; continue;
          case 625:
            r14 = r27.slice;
            r35 = Reflect.apply(r14, r27, [r34, r32]);
            r34 = r35.replace;
            r14 = new RegExp("\\s*\\n\\s*(?:>\\s*)*", "g");
            r34 = Reflect.apply(r34, r35, [r14, r25]);
            r14 = r34.trim;
            r34 = Reflect.apply(r14, r34, []);
            r14 = H.globalValue("HermesInternal");
            r14 = r14.concat;
            r14 = Reflect.apply(r14, r23, [r34, r23]);
            r31 = r33 + r14;
            r30 = r32 + r4;
          case 695:
            r14 = r27.length;
            r16 = r30;
            r15 = r31;
            r13 = r15;
            if (r16 < r14) { block = 116; continue; }
          case 716:
            return r13;
        }
      }
    }, env);
  }

  // F14388 · normalizeMathInSource
  function make14388(env) {
    return H.capture(function normalizeMathInSource(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r10 = H.scope(env);
              r0 = arg2;
              r10[0] = r0;
              r0 = arguments[2];
              r3 = void 0;
              if (!(r0 === r3)) { block = 26; continue; }
              r0 = r11[14];
            case 26:
              handler = -1;
              r5 = arg1;
              r10[1] = r0;
              r8 = void 0;
              r7 = void 0;
              r2 = [];
              r10[2] = r2;
              r0 = [];
              r10[3] = r0;
              r6 = null;
              r9 = null;
              r0 = make25142(r10);
              r4 = r5.split;
              r1 = "\n";
              r12 = Reflect.apply(r4, r5, [r1]);
              r4 = r12;
              r5 = H.begin(r4);
            case 82:
              handler = -1;
              r12 = r4;
              step = H.next(r5); if (step) { r14 = step.value; } else { r5 = r14 = void 0; };
              r12 = r5;
              if (r12 === r3) { block = 236; continue; }
              handler = 229;
              r8 = r14;
              r13 = r11[2];
              r12 = r13.exec;
              r7 = Reflect.apply(r12, r13, [r14]);
              r12 = r9;
              if (!(r12 === r6)) { block = 129; continue; }
              r12 = r7;
              if (r12) { block = 196; continue; }
            case 129:
              handler = 229;
              r12 = r9;
              if (!(r12 === r6)) { block = 155; continue; }
              r14 = r10[3];
              r13 = r14.push;
              r12 = r8;
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 82; continue;
            case 155:
              handler = 229;
              r12 = r7;
              if (!r12) { block = 181; continue; }
              r12 = r7;
              r12 = r12[1];
              r13 = r12[0];
              r12 = r9;
              if (!(r13 === r12)) { block = 181; continue; }
              r9 = null;
            case 181:
              handler = 229;
              r13 = r2.push;
              r12 = r8;
              r12 = Reflect.apply(r13, r2, [r12]);
              block = 82; continue;
            case 196:
              handler = 229;
              r12 = Reflect.apply(r0, r3, []);
              r12 = r7;
              r12 = r12[1];
              r9 = r12[0];
              r13 = r2.push;
              r12 = r8;
              r12 = Reflect.apply(r13, r2, [r12]);
              block = 82; continue;
            case 229:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 236:
              handler = -1;
              r0 = Reflect.apply(r0, r3, []);
              r0 = r2.join;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F14389 · normalizeMathDelimiters
  function make14389(env) {
    return H.capture(function normalizeMathDelimiters(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2[14];
      }
      r3 = arg1;
      r2 = r2[16];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r3, r1, r4]);
      return r2;
    }, env);
  }

  // F14390 · promoteWideMathDelimiters
  function make14390(env) {
    return H.capture(function promoteWideMathDelimiters(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2[14];
      }
      r3 = arg1;
      r2 = r2[16];
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r3, r1, r4]);
      return r2;
    }, env);
  }

  // F14391 · decodeEntity
  function make14391(env) {
    return H.capture(function decodeEntity(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = arg4;
            r1 = void 0;
            if (!(r4 === r1)) { block = 132; continue; }
            r5 = arg2;
            if (!(r5 === r1)) { block = 41; continue; }
            r6 = arg3;
            r2 = globalThis;
            r2 = H.globalValue("parseInt");
            r0 = 16;
            r6 = Reflect.apply(r2, r1, [r6, r0]);
            block = 54; continue;
          case 41:
            r2 = globalThis;
            r2 = H.globalValue("Number");
            r6 = Reflect.apply(r2, r1, [r5]);
          case 54:
            r2 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (!r5) { block = 130; continue; }
            r0 = 0;
            if (r6 <= r0) { block = 130; continue; }
            r0 = 1114111;
            if (r6 > r0) { block = 130; continue; }
            r0 = 55296;
            if (!(r6 >= r0)) { block = 111; continue; }
            r0 = 57343;
            if (r6 <= r0) { block = 130; continue; }
          case 111:
            r5 = H.globalValue("String");
            r2 = r5.fromCodePoint;
            r2 = Reflect.apply(r2, r5, [r6]);
            return r2;
          case 130:
            return r3;
          case 132:
            r2 = env;
            r2 = r2[19];
            r2 = r2[r4];
            r1 = null;
            if (!(r2 == r1)) { block = 152; continue; }
            r2 = r3;
          case 152:
            return r2;
        }
      }
    }, env);
  }

  // F14392 · decodeHtmlEntities
  function make14392(env) {
    return H.capture(function decodeHtmlEntities(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r3 = arg1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r2 = [];
              r5 = null;
              r9 = null;
              r0 = r3.split;
              r1 = "\n";
              r0 = Reflect.apply(r0, r3, [r1]);
              r4 = r0;
              r3 = H.begin(r4);
              r0 = "";
            case 44:
              handler = -1;
              r11 = r4;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r11 = r3;
              if (r11 === r6) { block = 242; continue; }
              handler = 235;
              r8 = r13;
              r12 = r10[2];
              r11 = r12.exec;
              r7 = Reflect.apply(r11, r12, [r13]);
              r11 = r9;
              if (!(r11 === r5)) { block = 91; continue; }
              r11 = r7;
              if (r11) { block = 206; continue; }
            case 91:
              handler = 235;
              r11 = r9;
              if (!(r11 === r5)) { block = 162; continue; }
              r12 = r2.push;
              r14 = r8;
              r13 = r14.split;
              r11 = new RegExp("(`[^`]*`)", "");
              r14 = Reflect.apply(r13, r14, [r11]);
              r13 = r14.map;
              r11 = make25143(r10);
              r13 = Reflect.apply(r13, r14, [r11]);
              r11 = r13.join;
              r11 = Reflect.apply(r11, r13, [r0]);
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 44; continue;
            case 162:
              handler = 235;
              r11 = r7;
              if (!r11) { block = 188; continue; }
              r11 = r7;
              r11 = r11[1];
              r12 = r11[0];
              r11 = r9;
              if (!(r12 === r11)) { block = 188; continue; }
              r9 = null;
            case 188:
              handler = 235;
              r12 = r2.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 44; continue;
            case 206:
              handler = 235;
              r11 = r7;
              r11 = r11[1];
              r9 = r11[0];
              r12 = r2.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 44; continue;
            case 235:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 242:
              handler = -1;
              r0 = r2.join;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F14393 · autolinkBareUrls
  function make14393(env) {
    return H.capture(function autolinkBareUrls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r3 = arg1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r2 = [];
              r5 = null;
              r9 = null;
              r0 = r3.split;
              r1 = "\n";
              r0 = Reflect.apply(r0, r3, [r1]);
              r4 = r0;
              r3 = H.begin(r4);
              r0 = "";
            case 44:
              handler = -1;
              r11 = r4;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r11 = r3;
              if (r11 === r6) { block = 242; continue; }
              handler = 235;
              r8 = r13;
              r12 = r10[2];
              r11 = r12.exec;
              r7 = Reflect.apply(r11, r12, [r13]);
              r11 = r9;
              if (!(r11 === r5)) { block = 91; continue; }
              r11 = r7;
              if (r11) { block = 206; continue; }
            case 91:
              handler = 235;
              r11 = r9;
              if (!(r11 === r5)) { block = 162; continue; }
              r12 = r2.push;
              r14 = r8;
              r13 = r14.split;
              r11 = new RegExp("(`[^`]*`)", "");
              r14 = Reflect.apply(r13, r14, [r11]);
              r13 = r14.map;
              r11 = make25144(r10);
              r13 = Reflect.apply(r13, r14, [r11]);
              r11 = r13.join;
              r11 = Reflect.apply(r11, r13, [r0]);
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 44; continue;
            case 162:
              handler = 235;
              r11 = r7;
              if (!r11) { block = 188; continue; }
              r11 = r7;
              r11 = r11[1];
              r12 = r11[0];
              r11 = r9;
              if (!(r12 === r11)) { block = 188; continue; }
              r9 = null;
            case 188:
              handler = 235;
              r12 = r2.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 44; continue;
            case 206:
              handler = 235;
              r11 = r7;
              r11 = r11[1];
              r9 = r11[0];
              r12 = r2.push;
              r11 = r8;
              r11 = Reflect.apply(r12, r2, [r11]);
              block = 44; continue;
            case 235:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 242:
              handler = -1;
              r0 = r2.join;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F25133 · flush
  function make25133(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = r3[2];
      r2 = r2.length;
      r0 = 0;
      if (!(!(r2 > r0))) {
        r5 = r3[1];
        r4 = r5.push;
        r6 = r3[0];
        r8 = r3[2];
        r7 = r8.join;
        r2 = "\n";
        r2 = Reflect.apply(r7, r8, [r2]);
        r1 = void 0;
        r2 = Reflect.apply(r6, r1, [r2]);
        r2 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = [];
      r3[2] = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25134
  function make25134(env) {
    return H.capture(function fn25134(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "$$", [arg2, "$$"]);
    }, env);
  }

  // F25135
  function make25135(env) {
    return H.capture(function fn25135(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "$", [arg2, "$"]);
    }, env);
  }

  // F25136 · flush
  function make25136(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = r6[2];
            r8 = r9.join;
            r7 = "\n";
            r11 = Reflect.apply(r8, r9, [r7]);
            r5 = r6[3];
            r1 = r6[4];
            if (r1) { block = 36; continue; }
            r1 = r6[5];
          case 36:
            r4 = r6[5];
            r7 = [];
            r6[2] = r7;
            r3 = false;
            r6[3] = r3;
            r6[4] = r3;
            r6[5] = r3;
            r7 = r11.trim;
            r7 = Reflect.apply(r7, r11, []);
            r3 = void 0;
            if (r7) { block = 78; continue; }
            return r3;
          case 78:
            r7 = env.p;
            r7 = r7[7];
            r2 = Reflect.apply(r7, r3, [r11]);
            r7 = r6[0];
            if (!r7) { block = 100; continue; }
            r7 = r1;
          case 100:
            if (!r7) { block = 106; continue; }
            r7 = !r5;
          case 106:
            if (!r7) { block = 112; continue; }
            r7 = !r2;
          case 112:
            r10 = r7;
            if (!r10) { block = 121; continue; }
            r10 = !r4;
          case 121:
            if (r5) { block = 134; continue; }
            if (r2) { block = 134; continue; }
            r12 = "md";
            if (!r7) { block = 138; continue; }
          case 134:
            r12 = "js";
          case 138:
            r9 = r6[1];
            r6 = r9.length;
            r0 = 1;
            r0 = r6 - r0;
            r7 = r9[r0];
            if (!r7) { block = 186; continue; }
            r6 = r7.kind;
            if (!(r6 === r12)) { block = 186; continue; }
            r6 = r7.mathOnly;
            r2 = !r6;
            r2 = !r2;
            if (r2 === r10) { block = 220; continue; }
          case 186:
            r8 = r9.push;
            r6 = {kind: null, text: null, mathOnly: null};
            r6.kind = r12;
            r6.text = r11;
            r6.mathOnly = r10;
            r6 = Reflect.apply(r8, r9, [r6]);
            return r3;
          case 220:
            r10 = r7.text;
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = "\n\n";
            r6 = "";
            r6 = Reflect.apply(r9, r6, [r10, r8, r11]);
            r7.text = r6;
            return r3;
        }
      }
    }, env);
  }

  // F25137 · push
  function make25137(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r0 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r1 = r6.trim;
              r1 = Reflect.apply(r1, r6, []);
              if (r1) { block = 27; continue; }
              return r0;
            case 27:
              handler = -1;
              r2 = env;
              r12 = env.p;
              r4 = r12[0];
              r3 = r12[1];
              r3 = r3[0];
              r3 = Reflect.apply(r4, r0, [r3]);
              r3 = r3.containsHtml;
              r3 = Reflect.apply(r3, r0, [r6]);
              if (r3) { block = 478; continue; }
              r4 = r12[12];
              r3 = r2[0];
              r3 = Reflect.apply(r4, r0, [r6, r3]);
              r11 = r3;
              r4 = H.begin(r11);
              r10 = 1;
              r9 = "js";
              r8 = globalThis;
              r7 = "\n\n";
              r5 = "";
              r3 = "md";
            case 110:
              handler = -1;
              r17 = r11;
              step = H.next(r4); if (step) { r17 = step.value; } else { r4 = r17 = void 0; };
              r18 = r4;
              if (r18 === r0) { block = 476; continue; }
              handler = 469;
              r16 = r17;
              r17 = r17.kind;
              r15 = r17;
              if (r17 === r3) { block = 188; continue; }
              r17 = r16;
              r17 = r17.mathOnly;
              if (r17) { block = 164; continue; }
              r17 = r16;
              r17 = r17.text;
              block = 186; continue;
            case 164:
              handler = 469;
              r20 = r12[18];
              r18 = r16;
              r19 = r18.text;
              r18 = r2[1];
              r17 = Reflect.apply(r20, r0, [r19, r18]);
            case 186:
              handler = 469;
              block = 228; continue;
            case 188:
              handler = 469;
              r19 = r12[27];
              r20 = r12[22];
              r22 = r12[17];
              r18 = r16;
              r21 = r18.text;
              r18 = r2[1];
              r18 = Reflect.apply(r22, r0, [r21, r18]);
              r18 = Reflect.apply(r20, r0, [r18]);
              r17 = Reflect.apply(r19, r0, [r18]);
            case 228:
              handler = 469;
              r14 = r17;
              r18 = r2[2];
              r1 = r18;
              r17 = r18.length;
              r17 = r17 - r10;
              r13 = r18[r17];
              r17 = r15;
              if (!(r17 === r9)) { block = 296; continue; }
              r18 = r12[7];
              r17 = r16;
              r17 = r17.text;
              r17 = Reflect.apply(r18, r0, [r17]);
              if (!r17) { block = 296; continue; }
              r17 = r13;
              if (!r17) { block = 296; continue; }
              r17 = r13;
              r17 = r17.kind;
              if (r17 === r3) { block = 395; continue; }
            case 296:
              handler = 469;
              r17 = r13;
              if (!r17) { block = 317; continue; }
              r17 = r13;
              r18 = r17.kind;
              r17 = r15;
              if (r18 === r17) { block = 355; continue; }
            case 317:
              handler = 469;
              r19 = r1;
              r18 = r19.push;
              r17 = {kind: null, text: null};
              r20 = r15;
              r17.kind = r20;
              r20 = r14;
              r17.text = r20;
              r17 = Reflect.apply(r18, r19, [r17]);
              block = 110; continue;
            case 355:
              handler = 469;
              r18 = r13;
              r20 = r18.text;
              r19 = r14;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r5, [r20, r7, r19]);
              r18.text = r17;
              block = 110; continue;
            case 395:
              handler = 469;
              r19 = r1;
              r17 = r19.length;
              r18 = r17 - r10;
              r17 = {};
              r20 = r13;
              r25 = r17;
              r24 = r20;
              r21 = H.spread(r25, r24);
              H.own(r17, "kind", r9);
              r22 = r20.text;
              r21 = r14;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r5, [r22, r7, r21]);
              H.own(r17, "text", r20);
              r19[r18] = r17;
              block = 110; continue;
            case 469:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 476:
              handler = -1;
              return r0;
            case 478:
              handler = -1;
              r3 = r2[2];
              r1 = r3;
              r4 = r3.length;
              r2 = 1;
              r2 = r4 - r2;
              r2 = r3[r2];
              if (!r2) { block = 517; continue; }
              r4 = r2.kind;
              r3 = "js";
              if (r4 === r3) { block = 546; continue; }
            case 517:
              handler = -1;
              r4 = r1;
              r3 = r4.push;
              r1 = {kind: "js", text: null};
              r1.text = r6;
              r1 = Reflect.apply(r3, r4, [r1]);
              return r0;
            case 546:
              handler = -1;
              r5 = r2.text;
              r1 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r4 = r1.concat;
              r3 = "\n\n";
              r1 = "";
              r1 = Reflect.apply(r4, r1, [r5, r3, r6]);
              r2.text = r1;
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

  // F25138
  function make25138(env) {
    return H.capture(function fn25138(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F25139 · split
  function make25139(env) {
    return H.capture(function split(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r4 = env;
      r9 = arg1;
      r5 = r4[2];
      r2 = null;
      r5 = r5 !== r2;
      if (r5) {
        r7 = r9.length;
        r6 = r4[2];
        r6 = r6.text;
        r6 = r6.length;
        r5 = r7 > r6;
      }
      if (r5) {
        r7 = r9.startsWith;
        r6 = r4[2];
        r6 = r6.text;
        r5 = Reflect.apply(r7, r9, [r6]);
      }
      if (!(r9)) {
        r4[2] = r2;
        r6 = [];
        return r6;
      }
      r6 = env.p;
      r8 = r6[0];
      r7 = r6[1];
      r7 = r7[0];
      r1 = void 0;
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = r7.containsHtml;
      r7 = Reflect.apply(r7, r1, [r9]);
      if (!(r7)) {
        if (!(r5)) {
          r5 = {from: 0, chunks: null, fence: null};
          r7 = [];
          r5.chunks = r7;
          r10 = r6[13];
          r15 = r4[0];
          r14 = r4[1];
          r19 = void 0;
          r18 = r9;
          r17 = r5;
          r16 = null;
          r10 = Reflect.apply(r10, r19, [r18, r17, r16, r15, r14]);
          r7 = null;
          if (r10) {
            r8 = {text: null, cursor: null};
            r12 = r9.slice;
            r11 = r10.mark;
            r0 = 0;
            r11 = Reflect.apply(r12, r9, [r0, r11]);
            r8.text = r11;
            r8.cursor = r10;
            r7 = r8;
          }
          r4[2] = r7;
          r5 = r5.chunks;
          return r5;
        }
        r7 = r4[2];
        r5 = r7.cursor;
        r10 = r5.chunks;
        r8 = r10.map;
        r5 = make33006(r1);
        r5 = Reflect.apply(r8, r10, [r5]);
        r13 = {from: null, chunks: null, fence: null};
        r8 = r7.cursor;
        r8 = r8.mark;
        r13.from = r8;
        r13.chunks = r5;
        r12 = r6[13];
        r16 = r7.cursor;
        r15 = r4[0];
        r14 = r4[1];
        r19 = void 0;
        r18 = r9;
        r17 = r13;
        r8 = Reflect.apply(r12, r19, [r18, r17, r16, r15, r14]);
        if (!(!(r8 == r2))) {
          r8 = r7.cursor;
        }
        r7 = {text: null, cursor: null};
        r11 = r9.slice;
        r10 = r8.mark;
        r0 = 0;
        r10 = Reflect.apply(r11, r9, [r0, r10]);
        r7.text = r10;
        r7.cursor = r8;
        r4[2] = r7;
        return r5;
      }
      r4[2] = r2;
      r8 = r4[0];
      r7 = r4[1];
      if (!(!(r8 === r1))) {
        r8 = false;
      }
      if (!(!(r7 === r1))) {
        r7 = r6[14];
      }
      r10 = [];
      if (!(r9)) {
        r4 = r10;
      } else {
        r5 = {from: 0, chunks: null, fence: null};
        r5.chunks = r10;
        r6 = r6[13];
        r19 = void 0;
        r18 = r9;
        r17 = r5;
        r16 = null;
        r15 = r8;
        r14 = r7;
        r6 = Reflect.apply(r6, r19, [r18, r17, r16, r15, r14]);
        r4 = r5.chunks;
      }
      return r4;
    }, env);
  }

  // F25140
  function make25140(env) {
    return H.capture(function fn25140(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = r5.startsWith;
      r1 = "`";
      r2 = Reflect.apply(r2, r5, [r1]);
      r1 = r5;
      if (!(r2)) {
        r2 = env;
        r3 = env.p;
        r4 = r3[10];
        r3 = r3[11];
        r0 = void 0;
        r2 = make33007(r2);
        r1 = Reflect.apply(r4, r0, [r5, r3, r2]);
      }
      return r1;
    }, env);
  }

  // F25141
  function make25141(env) {
    return H.capture(function fn25141(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = r5.startsWith;
      r1 = "`";
      r2 = Reflect.apply(r2, r5, [r1]);
      r1 = r5;
      if (!(r2)) {
        r2 = env;
        r3 = env.p;
        r4 = r3[10];
        r0 = void 0;
        r3 = make33009(r2);
        r2 = make33008(r0);
        r1 = Reflect.apply(r4, r0, [r5, r2, r3]);
      }
      return r1;
    }, env);
  }

  // F25142 · flush
  function make25142(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = r3[3];
      r2 = r2.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r5 = r3[3];
        r4 = r5.join;
        r2 = "\n";
        r9 = Reflect.apply(r4, r5, [r2]);
        r5 = r3[2];
        r4 = r5.push;
        r2 = r3[0];
        r6 = env.p;
        r7 = r3[1];
        if (!(r2)) {
          r1 = void 0;
          r8 = r7;
          if (!(!(r7 === r1))) {
            r8 = r6[14];
          }
          r2 = H.scope(r6);
          r2[0] = r8;
          r10 = r9.split;
          r8 = new RegExp("(`[^`\\n]*`)", "");
          r10 = Reflect.apply(r10, r9, [r8]);
          r8 = r10.map;
          r2 = make25141(r2);
          r10 = Reflect.apply(r8, r10, [r2]);
          r8 = r10.join;
          r2 = "";
          r2 = Reflect.apply(r8, r10, [r2]);
        } else {
          r1 = void 0;
          if (!(!(r7 === r1))) {
            r7 = r6[14];
          }
          r6 = H.scope(r6);
          r6[0] = r7;
          r8 = r9.split;
          r7 = new RegExp("(`[^`\\n]*`)", "");
          r8 = Reflect.apply(r8, r9, [r7]);
          r7 = r8.map;
          r6 = make25140(r6);
          r8 = Reflect.apply(r7, r8, [r6]);
          r7 = r8.join;
          r6 = "";
          r2 = Reflect.apply(r7, r8, [r6]);
        }
        r2 = Reflect.apply(r4, r5, [r2]);
        r2 = [];
        r3[3] = r2;
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25143
  function make25143(env) {
    return H.capture(function fn25143(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = r4.startsWith;
      r0 = "`";
      r1 = Reflect.apply(r1, r4, [r0]);
      r0 = r4;
      if (!(r1)) {
        r1 = env;
        r3 = r4.replace;
        r2 = r1[20];
        r1 = r1[21];
        r0 = Reflect.apply(r3, r4, [r2, r1]);
      }
      return r0;
    }, env);
  }

  // F25144
  function make25144(env) {
    return H.capture(function fn25144(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r6 = r9.startsWith;
            r5 = "`";
            r6 = Reflect.apply(r6, r9, [r5]);
            r5 = r9;
            if (r6) { block = 610; continue; }
            r18 = env;
            r17 = [];
            r7 = r18[26];
            r0 = 0;
            r7.lastIndex = r0;
            r6 = r7.exec;
            r6 = Reflect.apply(r6, r7, [r9]);
            r7 = "[";
            r1 = 1;
            r2 = 2;
            if (!r6) { block = 216; continue; }
          case 73:
            r10 = r6.index;
            r11 = r6[0];
            r8 = r11.indexOf;
            r8 = Reflect.apply(r8, r11, [r7]);
            r8 = r10 + r8;
            r11 = r8 + r1;
            r10 = r17.push;
            r8 = [];
            r8[0] = r11;
            r12 = r6[1];
            r12 = r12.length;
            r12 = r11 + r12;
            r8[1] = r12;
            r8 = Reflect.apply(r10, r17, [r8]);
            r10 = r17.push;
            r8 = r6[1];
            r8 = r8.length;
            r11 = r11 + r8;
            r8 = [];
            r11 = r11 + r2;
            r8[0] = r11;
            r12 = r6.index;
            r11 = r6[0];
            r11 = r11.length;
            r11 = r12 + r11;
            r3 = r11 - r1;
            r8[1] = r3;
            r8 = Reflect.apply(r10, r17, [r8]);
            r10 = r18[26];
            r8 = r10.exec;
            r6 = Reflect.apply(r8, r10, [r9]);
            if (r6) { block = 73; continue; }
          case 216:
            r7 = r18[23];
            r7.lastIndex = r0;
            r6 = r7.exec;
            r6 = Reflect.apply(r6, r7, [r9]);
            r16 = "";
            r4 = null;
            r15 = globalThis;
            r14 = ">";
            r13 = "<";
            r12 = "https://";
            r11 = 0;
            r10 = r16;
            r8 = 0;
            r7 = r10;
            if (r6 === r4) { block = 596; continue; }
          case 279:
            r26 = r6.index;
            r19 = r6[0];
            r19 = r19.length;
            r22 = r26 + r19;
            r24 = r11;
            r23 = r10;
            r20 = r22;
            if (!(r22 > r26)) { block = 383; continue; }
            r25 = r18[24];
            r21 = r25.has;
            r0 = r22 - r1;
            r19 = r9[r0];
            r19 = Reflect.apply(r21, r25, [r19]);
            r21 = r22;
            r20 = r21;
            if (!r19) { block = 383; continue; }
          case 341:
            r0 = r21 - r1;
            r20 = r0;
            if (!(r0 > r26)) { block = 383; continue; }
            r25 = r18[24];
            r22 = r25.has;
            r2 = r0 - r1;
            r19 = r9[r2];
            r19 = Reflect.apply(r22, r25, [r19]);
            r21 = r0;
            r20 = r21;
            if (r19) { block = 341; continue; }
          case 383:
            r19 = r9.slice;
            r25 = Reflect.apply(r19, r9, [r26, r20]);
            r27 = r25.length;
            r19 = r12.length;
            r22 = r20;
            r21 = r24;
            r20 = r23;
            if (r27 <= r19) { block = 563; continue; }
            r0 = r26 - r1;
            r19 = r9[r0];
            if (!(r19 === r13)) { block = 446; continue; }
            r19 = r9[r22];
            r21 = r24;
            r20 = r23;
            if (r19 === r14) { block = 563; continue; }
          case 446:
            r19 = H.scope(null);
            r19[0] = r26;
            r27 = r17.some;
            r19 = make33010(r19);
            r19 = Reflect.apply(r27, r17, [r19]);
            r21 = r24;
            r20 = r23;
            if (r19) { block = 563; continue; }
            r28 = r18[25];
            r27 = r28.test;
            r0 = r26 - r1;
            r19 = r9[r0];
            if (!(r19 == r4)) { block = 504; continue; }
            r19 = r16;
          case 504:
            r19 = Reflect.apply(r27, r28, [r19]);
            r21 = r24;
            r20 = r23;
            if (r19) { block = 563; continue; }
            r19 = r9.slice;
            r32 = Reflect.apply(r19, r9, [r24, r26]);
            r19 = H.globalValue("HermesInternal");
            r19 = r19.concat;
            r33 = r16;
            r31 = r13;
            r30 = r25;
            r29 = r14;
            r19 = Reflect.apply(r19, r33, [r32, r31, r30, r29]);
            r20 = r23 + r19;
            r21 = r22;
          case 563:
            r22 = r18[23];
            r19 = r22.exec;
            r6 = Reflect.apply(r19, r22, [r9]);
            r11 = r21;
            r10 = r20;
            r8 = r11;
            r7 = r10;
            if (!(r6 === r4)) { block = 279; continue; }
          case 596:
            r6 = r9.slice;
            r6 = Reflect.apply(r6, r9, [r8]);
            r5 = r7 + r6;
          case 610:
            return r5;
        }
      }
    }, env);
  }

  // F33005
  function make33005(env) {
    return H.capture(function fn33005(arg1) {
      const value = new RegExp("^:?-+:?$", "");
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F33006
  function make33006(env) {
    return H.capture(function fn33006(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F33007
  function make33007(env) {
    return H.capture(function fn33007(arg1) {
      const get_p = env.p;
      const value = get_p[15];
      const get_replace = arg1.replace;
      const value2 = make25134(void 0);
      const value3 = new RegExp("\\\\\\[([\\s\\S]*?)\\\\\\]", "g");
      const value4 = Reflect.apply(get_replace, arg1, [value3, value2]);
      const get_replace2 = value4.replace;
      const value5 = make25135(void 0);
      const value6 = new RegExp("\\\\\\(([\\s\\S]*?)\\\\\\)", "g");
      const value7 = Reflect.apply(get_replace2, value4, [value6, value5]);
      const value8 = env[0];
      return value(value7, value8);
    }, env);
  }

  // F33008
  function make33008(env) {
    return H.capture(function fn33008(arg1) {
      return arg1;
    }, env);
  }

  // F33009
  function make33009(env) {
    return H.capture(function fn33009(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[15];
      const get_replace = arg1.replace;
      const value2 = make37060(scope);
      const value3 = new RegExp("\\\\\\(([\\s\\S]*?)\\\\\\)", "g");
      const value4 = Reflect.apply(get_replace, arg1, [value3, value2]);
      const value5 = env[0];
      return value(value4, value5);
    }, env);
  }

  // F33010
  function make33010(env) {
    return H.capture(function fn33010(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r3 = r3[0];
      r0 = r3 >= r5;
      if (r0) {
        r0 = r3 < r4;
      }
      return r0;
    }, env);
  }

  // F37060
  function make37060(env) {
    return H.capture(function fn37060(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r5 = env.p;
      r5 = r5[0];
      r3 = void 0;
      if (!(!(r5 === r3))) {
        r6 = env.p.p;
        r5 = r6[14];
      }
      r11 = arg2;
      r6 = r11.trim;
      r8 = Reflect.apply(r6, r11, []);
      r7 = new RegExp("\\\\begin\\{", "");
      r6 = r7.test;
      r6 = Reflect.apply(r6, r7, [r8]);
      r3 = true;
      if (!(r6)) {
        r7 = new RegExp("\\n", "");
        r6 = r7.test;
        r6 = Reflect.apply(r6, r7, [r8]);
        r3 = true;
        if (!(r6)) {
          r7 = r8.replace;
          r9 = "";
          r6 = new RegExp("\\\\\\\\", "g");
          r8 = Reflect.apply(r7, r8, [r6, r9]);
          r7 = r8.replace;
          r6 = new RegExp("\\\\[a-zA-Z]+", "g");
          r8 = Reflect.apply(r7, r8, [r6, r9]);
          r7 = r8.replace;
          r6 = new RegExp("[{}]|[\\\\^_]|&", "g");
          r20 = Reflect.apply(r7, r8, [r6, r9]);
          r6 = [];
          r19 = 0;
          r21 = r6;
          r0 = H.append(r21, r20, r19);
          r6 = r6.length;
          r0 = 16;
          r2 = r6 * r0;
          r0 = 24;
          r1 = r5 - r0;
          r0 = 0.6;
          r0 = r2 * r0;
          r3 = r0 > r1;
        }
      }
      r5 = arg1;
      if (r3) {
        r6 = env;
        r9 = arg3;
        r8 = r6[0];
        r10 = r11.replace;
        r7 = " ";
        r6 = new RegExp("\\s*\\n\\s*(?:>\\s*)*", "g");
        r7 = Reflect.apply(r10, r11, [r6, r7]);
        r6 = r7.trim;
        r12 = Reflect.apply(r6, r7, []);
        r6 = r8.lastIndexOf;
        r0 = 1;
        r1 = r9 - r0;
        r11 = "\n";
        r10 = Reflect.apply(r6, r8, [r11, r1]);
        r7 = r8.slice;
        r6 = 0;
        r3 = r10 < r6;
        if (!(r3)) {
          r6 = r10 + r0;
        }
        r8 = Reflect.apply(r7, r8, [r6, r9]);
        r7 = new RegExp("^\\s*(>+[ \\t]?)", "");
        r6 = r7.exec;
        r6 = Reflect.apply(r6, r7, [r8]);
        r10 = "";
        if (r6) {
          r10 = r6[1];
        }
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r9 = r6.concat;
        if (!(r10)) {
          r7 = "$$\n\n";
          r6 = "\n\n$$";
          r6 = Reflect.apply(r9, r6, [r12, r7]);
        } else {
          r16 = "$$\n";
          r18 = "$$";
          r22 = r11;
          r21 = r10;
          r20 = r11;
          r19 = r10;
          r17 = r12;
          r15 = r10;
          r14 = r11;
          r13 = r10;
          r6 = Reflect.apply(r9, r22, [r21, r20, r19, r18, r17, r16, r15, r14, r13]);
        }
        r5 = r6;
      }
      return r5;
    }, env);
  }

  return make2034(void 0);
};
