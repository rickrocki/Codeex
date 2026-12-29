// Metro 2625 · userMessageMarkdown
module.exports = function(H) {
  // F2626
  function make2626(env) {
    return H.capture(function module2625(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_referenceTokens = make17701(void 0);
      scope[3] = fn_referenceTokens;
      scope[5] = make17704(scope);
      scope[6] = make17705(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.REFERENCE_SCHEME = void 0;
      exports.escapeMarkdown = make17703(scope);
      exports.referenceTokenText = make17702(void 0);
      exports.referenceTokens = fn_referenceTokens;
      exports.userMessageMarkdown = make17706(scope);
      exports.REFERENCE_SCHEME = "dsh-ref:";
      scope[2] = "dsh-ref:";
      const value2 = new RegExp("[!-/:-@[-`{-~]", "g");
      scope[4] = value2;
      return void 0;
    }, env);
  }

  // F17701 · referenceTokens
  function make17701(env) {
    return H.capture(function referenceTokens(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = arg1;
              r4 = arguments[1];
              r0 = void 0;
              if (!(r4 === r0)) { block = 16; continue; }
              r4 = [];
            case 16:
              handler = -1;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r7 = void 0;
              r2 = [];
              r6 = globalThis;
              r1 = H.globalValue("Set");
              r3 = void 0;
              r24 = r3;
              r23 = r4;
              r1 = Reflect.construct(r1, [r23]);
              r4 = [];
              r5 = 0;
              r22 = H.isObject(r1) ? r1 : r3;
              r23 = r4;
              r21 = 0;
              r1 = H.append(r23, r22, r21);
              r3 = r4.sort;
              r1 = make28151(r0);
              r1 = Reflect.apply(r3, r4, [r1]);
              r4 = r1;
              r3 = H.begin(r4);
              r10 = "";
              r9 = null;
              r8 = 1;
              r1 = "@";
            case 107:
              handler = -1;
              r16 = r4;
              step = H.next(r3); if (step) { r17 = step.value; } else { r3 = r17 = void 0; };
              r16 = r3;
              if (r16 === r0) { block = 429; continue; }
              handler = 422;
              r15 = r17;
              r16 = r17.startsWith;
              r17 = Reflect.apply(r16, r17, [r1]);
              r16 = r15;
              if (r17) { block = 161; continue; }
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r1, [r16]);
              block = 164; continue;
            case 161:
              handler = 422;
              r17 = r16;
            case 164:
              handler = 422;
              r14 = r17;
              r16 = r11.indexOf;
              r16 = Reflect.apply(r16, r11, [r17]);
              r13 = r16;
              if (!(r16 >= r5)) { block = 417; continue; }
            case 187:
              handler = 422;
              r16 = r13;
              r16 = r16 === r5;
              if (r16) { block = 239; continue; }
              r19 = new RegExp("\\s", "");
              r18 = r19.test;
              r17 = r13;
              r17 = r17 - r8;
              r17 = r11[r17];
              if (!(r17 == r9)) { block = 234; continue; }
              r17 = r10;
            case 234:
              handler = 422;
              r16 = Reflect.apply(r18, r19, [r17]);
            case 239:
              handler = 422;
              r12 = r16;
              r17 = r13;
              r16 = r14;
              r16 = r16.length;
              r17 = r17 + r16;
              r16 = r11.length;
              r16 = r17 === r16;
              if (r16) { block = 319; continue; }
              r19 = new RegExp("\\s", "");
              r18 = r19.test;
              r20 = r13;
              r17 = r14;
              r17 = r17.length;
              r17 = r20 + r17;
              r17 = r11[r17];
              if (!(r17 == r9)) { block = 314; continue; }
              r17 = r10;
            case 314:
              handler = 422;
              r16 = Reflect.apply(r18, r19, [r17]);
            case 319:
              handler = 422;
              r7 = r16;
              r16 = r12;
              if (!r16) { block = 381; continue; }
              r16 = r7;
              if (!r16) { block = 381; continue; }
              r17 = r2.push;
              r16 = {start: null, end: null, label: null, kind: "session"};
              r20 = r13;
              r16.start = r20;
              r18 = r14;
              r19 = r18.length;
              r19 = r20 + r19;
              r16.end = r19;
              r16.label = r18;
              r16 = Reflect.apply(r17, r2, [r16]);
            case 381:
              handler = 422;
              r18 = r11.indexOf;
              r17 = r14;
              r19 = r13;
              r16 = r17.length;
              r16 = r19 + r16;
              r16 = Reflect.apply(r18, r11, [r17, r16]);
              r13 = r16;
              if (r16 >= r5) { block = 187; continue; }
            case 417:
              handler = 422;
              block = 107; continue;
            case 422:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 429:
              handler = -1;
              r7 = new RegExp("(^|\\s)(\\/[\\w-]+|@\"[^\"\\n]+\"|@[^\\s]+)", "gu");
              r1 = r7.exec;
              r1 = Reflect.apply(r1, r7, [r11]);
              r6 = "folder";
              r5 = "/";
              r4 = "file";
              r3 = "skill";
              if (r1 === r9) { block = 635; continue; }
            case 478:
              handler = -1;
              r13 = r1.index;
              r12 = r1[1];
              r12 = r12.length;
              r15 = r13 + r12;
              r14 = r1[2];
              r13 = r14.replace;
              r12 = new RegExp("[.,;:!?，。；：！？]+$", "gu");
              r16 = Reflect.apply(r13, r14, [r12, r10]);
              r12 = r16.length;
              if (r12 <= r8) { block = 618; continue; }
              r13 = r2.push;
              r12 = {start: null, end: null, label: null, kind: null};
              r12.start = r15;
              r14 = r16.length;
              r14 = r15 + r14;
              r12.end = r14;
              r12.label = r16;
              r14 = r16.startsWith;
              r15 = Reflect.apply(r14, r16, [r5]);
              r14 = r3;
              if (r15) { block = 609; continue; }
              r15 = r16.endsWith;
              r16 = Reflect.apply(r15, r16, [r5]);
              r15 = r4;
              if (!r16) { block = 606; continue; }
              r15 = r6;
            case 606:
              handler = -1;
              r14 = r15;
            case 609:
              handler = -1;
              r12.kind = r14;
              r12 = Reflect.apply(r13, r2, [r12]);
            case 618:
              handler = -1;
              r12 = r7.exec;
              r1 = Reflect.apply(r12, r7, [r11]);
              if (!(r1 === r9)) { block = 478; continue; }
            case 635:
              handler = -1;
              r1 = r2.sort;
              r0 = make28152(r0);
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

  // F17702 · referenceTokenText
  function make17702(env) {
    return H.capture(function referenceTokenText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = r4.label;
      r2 = r3.slice;
      r0 = 1;
      r6 = Reflect.apply(r2, r3, [r0]);
      r5 = r6.replace;
      r3 = "";
      r2 = new RegExp("^\"|\"$", "gu");
      r2 = Reflect.apply(r5, r6, [r2, r3]);
      r5 = r4.kind;
      r3 = "skill";
      if (!(r5 === r3)) {
        r5 = r4.kind;
        r3 = "session";
        if (!(r5 === r3)) {
          r5 = r2.split;
          r3 = new RegExp("[\\\\/]", "u");
          r6 = Reflect.apply(r5, r2, [r3]);
          r5 = r6.filter;
          r3 = globalThis;
          r3 = H.globalValue("Boolean");
          r5 = Reflect.apply(r5, r6, [r3]);
          r3 = r5.at;
          r0 = -1;
          r3 = Reflect.apply(r3, r5, [r0]);
          r1 = null;
          if (!(!(r3 == r1))) {
            r3 = r4.label;
          }
          return r3;
        }
      }
      return r2;
    }, env);
  }

  // F17703 · escapeMarkdown
  function make17703(env) {
    return H.capture(function escapeMarkdown(arg1) {
      const get_replace = arg1.replace;
      const value = env[4];
      return Reflect.apply(get_replace, arg1, [value, "\\$&"]);
    }, env);
  }

  // F17704 · plainToMarkdown
  function make17704(env) {
    return H.capture(function plainToMarkdown(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (!(r5)) {
        r2 = "";
        return r2;
      }
      r2 = env;
      r4 = arg2;
      if (!(r4)) {
        r7 = r5.replace;
        r6 = r2[4];
        r3 = "\\$&";
        r3 = Reflect.apply(r7, r5, [r6, r3]);
        return r3;
      }
      r6 = r2[0];
      r3 = r2[1];
      r3 = r3[0];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.splitHighlight;
      r6 = Reflect.apply(r3, r1, [r5, r4]);
      r3 = r6.length;
      r0 = 1;
      if (!(r3 === r0)) {
        r4 = r6.map;
        r3 = make28153(r2);
        r6 = Reflect.apply(r4, r6, [r3]);
        r4 = r6.join;
        r3 = "";
        r3 = Reflect.apply(r4, r6, [r3]);
        return r3;
      }
      r4 = r5.replace;
      r3 = r2[4];
      r2 = "\\$&";
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      return r2;
    }, env);
  }

  // F17705 · tokenToMarkdown
  function make17705(env) {
    return H.capture(function tokenToMarkdown(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg1;
      r3 = r4.label;
      r2 = r3.slice;
      r0 = 1;
      r5 = Reflect.apply(r2, r3, [r0]);
      r3 = r5.replace;
      r10 = "";
      r2 = new RegExp("^\"|\"$", "gu");
      r5 = Reflect.apply(r3, r5, [r2, r10]);
      r3 = r4.kind;
      r2 = "skill";
      r6 = r5;
      if (!(r3 === r2)) {
        r3 = r4.kind;
        r2 = "session";
        r6 = r5;
        if (!(r3 === r2)) {
          r3 = r5.split;
          r2 = new RegExp("[\\\\/]", "u");
          r5 = Reflect.apply(r3, r5, [r2]);
          r3 = r5.filter;
          r2 = globalThis;
          r2 = H.globalValue("Boolean");
          r3 = Reflect.apply(r3, r5, [r2]);
          r2 = r3.at;
          r0 = -1;
          r2 = Reflect.apply(r2, r3, [r0]);
          r1 = null;
          if (!(!(r2 == r1))) {
            r2 = r4.label;
          }
          r6 = r2;
        }
      }
      if (r6) {
        r3 = new RegExp("[[\\]\\n\\r]", "u");
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r6]);
        if (!(r2)) {
          r3 = env;
          r9 = r3[2];
          r8 = r4.kind;
          r2 = globalThis;
          r5 = H.globalValue("encodeURIComponent");
          r4 = r4.label;
          r1 = void 0;
          r11 = Reflect.apply(r5, r1, [r4]);
          r7 = r11.replace;
          r5 = "%28";
          r4 = new RegExp("\\(", "gu");
          r11 = Reflect.apply(r7, r11, [r4, r5]);
          r7 = r11.replace;
          r5 = "%29";
          r4 = new RegExp("\\)", "gu");
          r12 = Reflect.apply(r7, r11, [r4, r5]);
          r4 = H.globalValue("HermesInternal");
          r5 = r4.concat;
          r13 = "/";
          r16 = r10;
          r15 = r9;
          r14 = r8;
          r13 = Reflect.apply(r5, r16, [r15, r14, r13, r12]);
          r5 = r6.replace;
          r4 = r3[4];
          r3 = "\\$&";
          r15 = Reflect.apply(r5, r6, [r4, r3]);
          r2 = H.globalValue("HermesInternal");
          r5 = r2.concat;
          r12 = ")";
          r14 = "](";
          r16 = "[";
          r2 = Reflect.apply(r5, r16, [r15, r14, r13, r12]);
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F17706 · userMessageMarkdown
  function make17706(env) {
    return H.capture(function userMessageMarkdown(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg2;
              r3 = arguments[2];
              r5 = void 0;
              if (!(r3 === r5)) { block = 16; continue; }
              r3 = [];
            case 16:
              handler = -1;
              r1 = arg1;
              r0 = void 0;
              r10 = void 0;
              r2 = "";
              r8 = r2;
              if (!(typeof r1 === "string")) { block = 41; continue; }
              r8 = r1;
            case 41:
              handler = -1;
              if (r8) { block = 46; continue; }
              return r2;
            case 46:
              handler = -1;
              r4 = env;
              r1 = r4[3];
              r3 = Reflect.apply(r1, r5, [r8, r3]);
              r1 = [];
              r0 = 0;
              r9 = r3;
              r7 = H.begin(r9);
              r3 = null;
            case 73:
              handler = -1;
              r11 = r9;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r12 = r7;
              if (r12 === r5) { block = 250; continue; }
              handler = 243;
              r10 = r11;
              r12 = r11.start;
              r11 = r0;
              if (r12 < r11) { block = 238; continue; }
              r11 = r10;
              r12 = r11.start;
              r11 = r0;
              if (!(r12 > r11)) { block = 165; continue; }
              r12 = r1.push;
              r13 = r4[5];
              r15 = r8.slice;
              r14 = r0;
              r11 = r10;
              r11 = r11.start;
              r11 = Reflect.apply(r15, r8, [r14, r11]);
              r11 = Reflect.apply(r13, r5, [r11, r6]);
              r11 = Reflect.apply(r12, r1, [r11]);
            case 165:
              handler = 243;
              r12 = r4[6];
              r11 = r10;
              r11 = Reflect.apply(r12, r5, [r11]);
              r12 = r1.push;
              if (!(r11 == r3)) { block = 220; continue; }
              r14 = r4[5];
              r16 = r8.slice;
              r13 = r10;
              r15 = r13.start;
              r13 = r13.end;
              r13 = Reflect.apply(r16, r8, [r15, r13]);
              r11 = Reflect.apply(r14, r5, [r13, r6]);
            case 220:
              handler = 243;
              r11 = Reflect.apply(r12, r1, [r11]);
              r11 = r10;
              r0 = r11.end;
              block = 73; continue;
            case 238:
              handler = 243;
              block = 73; continue;
            case 243:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 250:
              handler = -1;
              r7 = r0;
              r3 = r8.length;
              if (!(r7 < r3)) { block = 292; continue; }
              r3 = r1.push;
              r4 = r4[5];
              r7 = r8.slice;
              r0 = Reflect.apply(r7, r8, [r0]);
              r0 = Reflect.apply(r4, r5, [r0, r6]);
              r0 = Reflect.apply(r3, r1, [r0]);
            case 292:
              handler = -1;
              r0 = r1.join;
              r0 = Reflect.apply(r0, r1, [r2]);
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

  // F28151
  function make28151(env) {
    return H.capture(function fn28151(arg1, arg2) {
      const get_length = arg2.length;
      const get_length2 = arg1.length;
      return get_length - get_length2;
    }, env);
  }

  // F28152
  function make28152(env) {
    return H.capture(function fn28152(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = arg2;
      r3 = r1.start;
      r0 = r2.start;
      r0 = r3 - r0;
      if (!(r0)) {
        r2 = r2.end;
        r1 = r1.end;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F28153
  function make28153(env) {
    return H.capture(function fn28153(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r0 = r1.hit;
      r4 = r1.text;
      r3 = r4.replace;
      r1 = env;
      r2 = r1[4];
      r1 = "\\$&";
      r3 = Reflect.apply(r3, r4, [r2, r1]);
      if (!(r0)) {
        r0 = r3;
      } else {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "==";
        r0 = Reflect.apply(r2, r1, [r3, r1]);
      }
      return r0;
    }, env);
  }

  return make2626(void 0);
};
