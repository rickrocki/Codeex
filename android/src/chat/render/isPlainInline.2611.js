// Metro 2611 · isPlainInline
module.exports = function(H) {
  // F2612
  function make2612(env) {
    return H.capture(function module2611(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isPlainInline = make17622(scope);
      scope[2] = fn_isPlainInline;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.INK_CARET_BLINK_MS = void 0;
      exports.createDraftTailSplitter = make17624(scope);
      exports.isPlainInline = fn_isPlainInline;
      exports.splitDraftTail = make17623(scope);
      exports.INK_CARET_BLINK_MS = 530;
      const value2 = new RegExp("[*_`[\\]()!<>|$~:/?#@.&=%^\"{}\\\\]", "");
      scope[3] = value2;
      const value3 = new RegExp("^ {0,3}(`{3,}|~{3,})\\s*([^\\s`]*)", "");
      scope[4] = value3;
      return void 0;
    }, env);
  }

  // F17622 · isPlainInline
  function make17622(env) {
    return H.capture(function isPlainInline(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r0 = void 0;
              r6 = void 0;
              if (r1) { block = 16; continue; }
              r2 = false;
              return r2;
            case 16:
              handler = -1;
              r2 = env;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[0];
              r2 = Reflect.apply(r3, r5, [r2]);
              r2 = r2.tokenize;
              r2 = Reflect.apply(r2, r5, [r1]);
              r0 = "";
              r4 = r2;
              r3 = H.begin(r4);
              r2 = "text";
            case 61:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r5) { block = 121; continue; }
              handler = 114;
              r6 = r7;
              r7 = r7.t;
              if (!(r7 === r2)) { block = 104; continue; }
              r8 = r0;
              r7 = r6;
              r7 = r7.s;
              r0 = r8 + r7;
              block = 61; continue;
            case 104:
              handler = -1;
              r2 = r3;
              H.close(r2, false);
              r2 = false;
              return r2;
            case 114:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 121:
              handler = -1;
              r0 = r0 === r1;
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

  // F17623 · splitDraftTail
  function make17623(env) {
    return H.capture(function splitDraftTail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = arg1;
            r5 = r7.replace;
            r11 = "";
            r4 = new RegExp("\\s+$", "");
            r7 = Reflect.apply(r5, r7, [r4, r11]);
            r4 = null;
            r1 = 0;
            r0 = 1;
            r2 = void 0;
            r9 = "\n";
            r8 = null;
            r5 = 0;
            if (r7) { block = 67; continue; }
            r10 = {head: "", tail: "", plain: false};
            return r10;
          case 67:
            r10 = r7.indexOf;
            r10 = Reflect.apply(r10, r7, [r9, r5]);
            r12 = r8;
            r13 = r5;
            if (r10 < r1) { block = 233; continue; }
            r14 = r7.slice;
            r17 = Reflect.apply(r14, r7, [r13, r10]);
            if (r12) { block = 175; continue; }
            r15 = r6[4];
            r14 = r15.exec;
            r16 = Reflect.apply(r14, r15, [r17]);
            r14 = null;
            if (!r16) { block = 221; continue; }
            r15 = {marker: null, lang: null, at: null};
            r18 = r16[1];
            r15.marker = r18;
            r18 = r16[2];
            if (!(r18 == r4)) { block = 153; continue; }
            r18 = r11;
          case 153:
            r16 = r18.trim;
            r16 = Reflect.apply(r16, r18, []);
            r15.lang = r16;
            r15.at = r13;
            r14 = r15;
            block = 221; continue;
          case 175:
            r16 = r6[0];
            r15 = r6[1];
            r15 = r15[0];
            r15 = Reflect.apply(r16, r2, [r15]);
            r16 = r15.isFenceClose;
            r15 = r12.marker;
            r16 = Reflect.apply(r16, r2, [r17, r15]);
            r15 = null;
            if (r16) { block = 218; continue; }
            r15 = r12;
          case 218:
            r14 = r15;
          case 221:
            r5 = r10 + r0;
            r8 = r14;
            block = 67; continue;
          case 233:
            r5 = r7.slice;
            r14 = Reflect.apply(r5, r7, [r13]);
            r8 = new RegExp("^ {0,3}[`~]", "");
            r5 = r8.test;
            r5 = Reflect.apply(r5, r8, [r14]);
            r10 = r12;
            if (!r5) { block = 398; continue; }
            if (r12) { block = 349; continue; }
            r8 = r6[4];
            r5 = r8.exec;
            r15 = Reflect.apply(r5, r8, [r14]);
            r5 = null;
            if (!r15) { block = 395; continue; }
            r8 = {marker: null, lang: null, at: null};
            r16 = r15[1];
            r8.marker = r16;
            r16 = r15[2];
            if (!(r16 == r4)) { block = 327; continue; }
            r16 = r11;
          case 327:
            r15 = r16.trim;
            r15 = Reflect.apply(r15, r16, []);
            r8.lang = r15;
            r8.at = r13;
            r5 = r8;
            block = 395; continue;
          case 349:
            r13 = r6[0];
            r8 = r6[1];
            r8 = r8[0];
            r8 = Reflect.apply(r13, r2, [r8]);
            r13 = r8.isFenceClose;
            r8 = r12.marker;
            r13 = Reflect.apply(r13, r2, [r14, r8]);
            r8 = null;
            if (r13) { block = 392; continue; }
            r8 = r12;
          case 392:
            r5 = r8;
          case 395:
            r10 = r5;
          case 398:
            r4 = null;
            if (!r10) { block = 541; continue; }
            r8 = r7.slice;
            r5 = r10.at;
            r12 = Reflect.apply(r8, r7, [r1, r5]);
            r8 = r12.replace;
            r5 = new RegExp("\\s+$", "");
            r12 = Reflect.apply(r8, r12, [r5, r11]);
            r8 = r7.slice;
            r5 = r10.at;
            r8 = Reflect.apply(r8, r7, [r5]);
            r5 = r8.indexOf;
            r5 = Reflect.apply(r5, r8, [r9]);
            r3 = r5 < r1;
            r9 = r11;
            if (r3) { block = 496; continue; }
            r13 = r8.slice;
            r5 = r5 + r0;
            r9 = Reflect.apply(r13, r8, [r5]);
          case 496:
            r5 = {head: null, tail: null, plain: true, fence: null};
            r5.head = r12;
            r5.tail = r8;
            r8 = {lang: null, code: null};
            r10 = r10.lang;
            r8.lang = r10;
            r8.code = r9;
            r5.fence = r8;
            r4 = r5;
          case 541:
            if (r4) { block = 787; continue; }
            r8 = r6[0];
            r5 = r6[1];
            r5 = r5[0];
            r5 = Reflect.apply(r8, r2, [r5]);
            r5 = r5.parseBlocksWithOffsets;
            r5 = Reflect.apply(r5, r2, [r7]);
            r5 = r5.blocks;
            r8 = r5.length;
            r0 = r8 - r0;
            r5 = r5[r0];
            if (!r5) { block = 768; continue; }
            r9 = r5.type;
            r8 = "para";
            if (!(r9 === r8)) { block = 768; continue; }
            r8 = r5.text;
            if (!r8) { block = 768; continue; }
            r8 = r5.text;
            r5 = r7.endsWith;
            r5 = Reflect.apply(r5, r7, [r8]);
            if (r5) { block = 664; continue; }
            r5 = {head: null, tail: "", plain: false};
            r5.head = r7;
            block = 785; continue;
          case 664:
            r6 = r6[2];
            r2 = Reflect.apply(r6, r2, [r8]);
            if (r2) { block = 695; continue; }
            r6 = {head: null, tail: "", plain: false};
            r6.head = r7;
            r5 = r6;
            block = 785; continue;
          case 695:
            r9 = r7.slice;
            r10 = r7.length;
            r6 = r8.length;
            r6 = r10 - r6;
            r10 = Reflect.apply(r9, r7, [r1, r6]);
            r9 = r10.replace;
            r6 = new RegExp("\\s+$", "");
            r9 = Reflect.apply(r9, r10, [r6, r11]);
            r6 = {head: null, tail: null, plain: true};
            r6.head = r9;
            r6.tail = r8;
            r5 = r6;
            block = 785; continue;
          case 768:
            r6 = {head: null, tail: "", plain: false};
            r6.head = r7;
            r5 = r6;
          case 785:
            return r5;
          case 787:
            return r4;
        }
      }
    }, env);
  }

  // F17624 · createDraftTailSplitter
  function make17624(env) {
    return H.capture(function createDraftTailSplitter() {
      const scope = H.scope(env);
      scope[0] = null;
      scope[1] = null;
      const value = {split: null};
      value.split = make28081(scope);
      return value;
    }, env);
  }

  // F28081 · split
  function make28081(env) {
    return H.capture(function split(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r7 = r8.replace;
            r13 = "";
            r6 = new RegExp("\\s+$", "");
            r11 = Reflect.apply(r7, r8, [r6, r13]);
            if (r11) { block = 60; continue; }
            r3 = null;
            r5[0] = r3;
            r5[1] = r3;
            r6 = {head: "", tail: "", plain: false};
            return r6;
          case 60:
            r6 = r5[1];
            if (!r6) { block = 79; continue; }
            r6 = r6.text;
            if (r6 === r11) { block = 1202; continue; }
          case 79:
            r7 = r5[1];
            r10 = null;
            r12 = r7 !== r10;
            if (!r12) { block = 107; continue; }
            r8 = r11.startsWith;
            r6 = r7.text;
            r12 = Reflect.apply(r8, r11, [r6]);
          case 107:
            r17 = r13;
            if (!r12) { block = 133; continue; }
            r8 = r11.slice;
            r6 = r7.text;
            r6 = r6.length;
            r17 = Reflect.apply(r8, r11, [r6]);
          case 133:
            r15 = env.p;
            r1 = 0;
            r14 = 0;
            if (!r12) { block = 149; continue; }
            r14 = r7.fenceLineStart;
          case 149:
            r6 = null;
            if (!r12) { block = 160; continue; }
            r6 = r7.fenceOpen;
          case 160:
            r0 = 1;
            r3 = void 0;
            r16 = "\n";
          case 169:
            r8 = r11.indexOf;
            r18 = Reflect.apply(r8, r11, [r16, r14]);
            r8 = r6;
            r9 = r14;
            if (r18 < r1) { block = 335; continue; }
            r19 = r11.slice;
            r22 = Reflect.apply(r19, r11, [r9, r18]);
            if (r8) { block = 277; continue; }
            r20 = r15[4];
            r19 = r20.exec;
            r21 = Reflect.apply(r19, r20, [r22]);
            r19 = null;
            if (!r21) { block = 323; continue; }
            r20 = {marker: null, lang: null, at: null};
            r23 = r21[1];
            r20.marker = r23;
            r23 = r21[2];
            if (!(r23 == r10)) { block = 255; continue; }
            r23 = r13;
          case 255:
            r21 = r23.trim;
            r21 = Reflect.apply(r21, r23, []);
            r20.lang = r21;
            r20.at = r9;
            r19 = r20;
            block = 323; continue;
          case 277:
            r21 = r15[0];
            r20 = r15[1];
            r20 = r20[0];
            r20 = Reflect.apply(r21, r3, [r20]);
            r21 = r20.isFenceClose;
            r20 = r8.marker;
            r21 = Reflect.apply(r21, r3, [r22, r20]);
            r20 = null;
            if (r21) { block = 320; continue; }
            r20 = r8;
          case 320:
            r19 = r20;
          case 323:
            r14 = r18 + r0;
            r6 = r19;
            block = 169; continue;
          case 335:
            r6 = r11.slice;
            r20 = Reflect.apply(r6, r11, [r9]);
            r14 = new RegExp("^ {0,3}[`~]", "");
            r6 = r14.test;
            r6 = Reflect.apply(r6, r14, [r20]);
            r14 = r8;
            if (!r6) { block = 500; continue; }
            if (r8) { block = 451; continue; }
            r18 = r15[4];
            r6 = r18.exec;
            r19 = Reflect.apply(r6, r18, [r20]);
            r6 = null;
            if (!r19) { block = 497; continue; }
            r18 = {marker: null, lang: null, at: null};
            r21 = r19[1];
            r18.marker = r21;
            r21 = r19[2];
            if (!(r21 == r10)) { block = 429; continue; }
            r21 = r13;
          case 429:
            r19 = r21.trim;
            r19 = Reflect.apply(r19, r21, []);
            r18.lang = r19;
            r18.at = r9;
            r6 = r18;
            block = 497; continue;
          case 451:
            r19 = r15[0];
            r18 = r15[1];
            r18 = r18[0];
            r18 = Reflect.apply(r19, r3, [r18]);
            r19 = r18.isFenceClose;
            r18 = r8.marker;
            r18 = Reflect.apply(r19, r3, [r20, r18]);
            r10 = null;
            if (r18) { block = 494; continue; }
            r10 = r8;
          case 494:
            r6 = r10;
          case 497:
            r14 = r6;
          case 500:
            if (r14) { block = 1032; continue; }
            if (!r12) { block = 662; continue; }
            if (!r17) { block = 662; continue; }
            r6 = r7.result;
            r6 = r6.plain;
            if (!r6) { block = 662; continue; }
            r6 = r7.result;
            r6 = r6.fence;
            if (r6) { block = 662; continue; }
            r6 = r7.tailSafe;
            if (!r6) { block = 662; continue; }
            r6 = r17.includes;
            r6 = Reflect.apply(r6, r17, [r16]);
            if (r6) { block = 662; continue; }
            r10 = r15[3];
            r6 = r10.test;
            r6 = Reflect.apply(r6, r10, [r17]);
            r4 = !r6;
            if (r6) { block = 662; continue; }
            r6 = r15[2];
            r4 = Reflect.apply(r6, r3, [r17]);
            if (!r4) { block = 662; continue; }
            r6 = {head: null, tail: null, plain: true};
            r10 = r7.result;
            r10 = r10.head;
            r6.head = r10;
            r10 = r7.result;
            r10 = r10.tail;
            r10 = r10 + r17;
            r6.tail = r10;
            r10 = r7.tailSafe;
            block = 1166; continue;
          case 662:
            if (!r12) { block = 720; continue; }
            if (!r17) { block = 720; continue; }
            r12 = r17.includes;
            r12 = Reflect.apply(r12, r17, [r16]);
            if (r12) { block = 720; continue; }
            r7 = r7.result;
            r7 = r7.plain;
            if (r7) { block = 720; continue; }
            r7 = {head: null, tail: "", plain: false};
            r7.head = r11;
            r10 = false;
            r6 = r7;
            block = 1166; continue;
          case 720:
            r12 = r15[0];
            r7 = r15[1];
            r7 = r7[1];
            r7 = Reflect.apply(r12, r3, [r7]);
            r12 = r7.parseBlocksAppended;
            r7 = r5[0];
            r7 = Reflect.apply(r12, r3, [r7, r11]);
            r5[0] = r7;
            r7 = r7.blocks;
            r12 = r5[0];
            r12 = r12.blocks;
            r12 = r12.length;
            r2 = r12 - r0;
            r7 = r7[r2];
            if (!r7) { block = 960; continue; }
            r17 = r7.type;
            r12 = "para";
            if (!(r17 === r12)) { block = 960; continue; }
            r12 = r7.text;
            if (!r12) { block = 960; continue; }
            r17 = r7.text;
            r7 = r11.endsWith;
            r7 = Reflect.apply(r7, r11, [r17]);
            if (r7) { block = 856; continue; }
            r7 = {head: null, tail: "", plain: false};
            r7.head = r11;
            block = 977; continue;
          case 856:
            r12 = r15[2];
            r3 = Reflect.apply(r12, r3, [r17]);
            if (r3) { block = 887; continue; }
            r12 = {head: null, tail: "", plain: false};
            r12.head = r11;
            r7 = r12;
            block = 977; continue;
          case 887:
            r18 = r11.slice;
            r19 = r11.length;
            r12 = r17.length;
            r12 = r19 - r12;
            r19 = Reflect.apply(r18, r11, [r1, r12]);
            r18 = r19.replace;
            r12 = new RegExp("\\s+$", "");
            r18 = Reflect.apply(r18, r19, [r12, r13]);
            r12 = {head: null, tail: null, plain: true};
            r12.head = r18;
            r12.tail = r17;
            r7 = r12;
            block = 977; continue;
          case 960:
            r12 = {head: null, tail: "", plain: false};
            r12.head = r11;
            r7 = r12;
          case 977:
            r12 = r7.plain;
            if (!r12) { block = 995; continue; }
            r17 = r7.fence;
            r12 = !r17;
          case 995:
            if (!r12) { block = 1021; continue; }
            r18 = r7.tail;
            r17 = r15[3];
            r15 = r17.test;
            r15 = Reflect.apply(r15, r17, [r18]);
            r12 = !r15;
          case 1021:
            r10 = r12;
            r6 = r7;
            block = 1166; continue;
          case 1032:
            r12 = r11.slice;
            r7 = r14.at;
            r15 = Reflect.apply(r12, r11, [r1, r7]);
            r12 = r15.replace;
            r7 = new RegExp("\\s+$", "");
            r15 = Reflect.apply(r12, r15, [r7, r13]);
            r12 = r11.slice;
            r7 = r14.at;
            r12 = Reflect.apply(r12, r11, [r7]);
            r7 = r12.indexOf;
            r7 = Reflect.apply(r7, r12, [r16]);
            r3 = r7 < r1;
            if (r3) { block = 1119; continue; }
            r16 = r12.slice;
            r7 = r7 + r0;
            r13 = Reflect.apply(r16, r12, [r7]);
          case 1119:
            r7 = {head: null, tail: null, plain: true, fence: null};
            r7.head = r15;
            r7.tail = r12;
            r12 = {lang: null, code: null};
            r14 = r14.lang;
            r12.lang = r14;
            r12.code = r13;
            r7.fence = r12;
            r10 = false;
            r6 = r7;
          case 1166:
            r7 = {text: null, result: null, tailSafe: null, fenceLineStart: null, fenceOpen: null};
            r7.text = r11;
            r7.result = r6;
            r7.tailSafe = r10;
            r7.fenceLineStart = r9;
            r7.fenceOpen = r8;
            r5[1] = r7;
            return r6;
          case 1202:
            r5 = r5[1];
            r5 = r5.result;
            return r5;
        }
      }
    }, env);
  }

  return make2612(void 0);
};
