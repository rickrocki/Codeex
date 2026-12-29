// Metro 1264 · formatStamp
module.exports = function(H) {
  // F1265
  function make1265(env) {
    return H.capture(function module1264(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make9753(void 0);
      const fn_formatStamp = make9754(scope);
      scope[4] = fn_formatStamp;
      scope[6] = make9755(void 0);
      scope[7] = make9756(scope);
      scope[8] = make9757(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.formatStamp = fn_formatStamp;
      exports.sessionMarkdown = make9758(scope);
      exports.sessionMarkdownFileName = make9759(scope);
      scope[2] = make9760(void 0);
      scope[5] = make9761(scope);
      return void 0;
    }, env);
  }

  // F9753 · fill
  function make9753(env) {
    return H.capture(function fill(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_replace = arg1.replace;
      const value = make22135(scope);
      const value2 = new RegExp("\\{(\\w+)\\}", "g");
      return Reflect.apply(get_replace, arg1, [value2, value]);
    }, env);
  }

  // F9754 · formatStamp
  function make9754(env) {
    return H.capture(function formatStamp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r2 = globalThis;
      r5 = H.globalValue("Date");
      r4 = void 0;
      r23 = arg1;
      r24 = r4;
      r3 = Reflect.construct(r5, [r23]);
      r6 = H.isObject(r3) ? r3 : r4;
      r3 = r6.getFullYear;
      r12 = Reflect.apply(r3, r6, []);
      r3 = env;
      r3 = r3[2];
      r4 = r6.getMonth;
      r4 = Reflect.apply(r4, r6, []);
      r0 = 1;
      r5 = r4 + r0;
      if (!(typeof r3 === "function")) {
        r23 = "Trying to call a non-function";
        r4 = H.invalid(r23);
      }
      r4 = H.globalValue("String");
      r1 = void 0;
      r7 = Reflect.apply(r4, r1, [r5]);
      r4 = r7.padStart;
      r5 = "0";
      r0 = 2;
      r11 = Reflect.apply(r4, r7, [r0, r5]);
      r4 = r6.getDate;
      r7 = Reflect.apply(r4, r6, []);
      if (!(typeof r3 === "function")) {
        r23 = "Trying to call a non-function";
        r4 = H.invalid(r23);
      }
      r4 = H.globalValue("String");
      r7 = Reflect.apply(r4, r1, [r7]);
      r4 = r7.padStart;
      r10 = Reflect.apply(r4, r7, [r0, r5]);
      r4 = r6.getHours;
      r7 = Reflect.apply(r4, r6, []);
      if (!(typeof r3 === "function")) {
        r23 = "Trying to call a non-function";
        r4 = H.invalid(r23);
      }
      r4 = H.globalValue("String");
      r7 = Reflect.apply(r4, r1, [r7]);
      r4 = r7.padStart;
      r9 = Reflect.apply(r4, r7, [r0, r5]);
      r4 = r6.getMinutes;
      r7 = Reflect.apply(r4, r6, []);
      if (!(typeof r3 === "function")) {
        r23 = "Trying to call a non-function";
        r4 = H.invalid(r23);
      }
      r4 = H.globalValue("String");
      r7 = Reflect.apply(r4, r1, [r7]);
      r4 = r7.padStart;
      r8 = Reflect.apply(r4, r7, [r0, r5]);
      r4 = r6.getSeconds;
      r4 = Reflect.apply(r4, r6, []);
      if (!(typeof r3 === "function")) {
        r23 = "Trying to call a non-function";
        r3 = H.invalid(r23);
      }
      r3 = H.globalValue("String");
      r4 = Reflect.apply(r3, r1, [r4]);
      r3 = r4.padStart;
      r13 = Reflect.apply(r3, r4, [r0, r5]);
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r5 = ":";
      r18 = " ";
      r3 = "-";
      r24 = "";
      r23 = r12;
      r22 = r3;
      r21 = r11;
      r20 = r3;
      r19 = r10;
      r17 = r9;
      r16 = r5;
      r15 = r8;
      r14 = r5;
      r2 = Reflect.apply(r6, r24, [r23, r22, r21, r20, r19, r18, r17, r16, r15, r14, r13]);
      return r2;
    }, env);
  }

  // F9755 · sourceLine
  function make9755(env) {
    return H.capture(function sourceLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = arg1;
      r6 = r2.title;
      if (!(r6)) {
        r6 = r2.place;
      }
      if (!(r6)) {
        r6 = r2.kind;
      }
      r3 = r2.place;
      r5 = "";
      r4 = r5;
      if (r3) {
        r3 = r2.place;
        r4 = r5;
        if (!(r3 === r6)) {
          r7 = r2.place;
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r3 = r2.concat;
          r2 = " — ";
          r4 = Reflect.apply(r3, r2, [r7]);
        }
      }
      r2 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r5 = Reflect.apply(r3, r5, [r6, r4]);
      r4 = r5.replace;
      r6 = " ";
      r3 = new RegExp("[\\r\\n]", "g");
      r5 = Reflect.apply(r4, r5, [r3, r6]);
      r7 = "`";
      r4 = r7.repeat;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r10 = r5.match;
      r3 = new RegExp("`+", "g");
      r11 = Reflect.apply(r10, r5, [r3]);
      r1 = null;
      if (!(!(r11 == r1))) {
        r11 = [];
      }
      r10 = r11.map;
      r1 = void 0;
      r3 = make22136(r1);
      r15 = Reflect.apply(r10, r11, [r3]);
      r3 = [1];
      r14 = 1;
      r16 = r3;
      r0 = H.append(r16, r15, r14);
      r16 = r8;
      r15 = r3;
      r14 = r9;
      r3 = Reflect.apply(r16, r14, r15);
      r4 = Reflect.apply(r4, r7, [r3]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r17 = "- ";
      r16 = r4;
      r15 = r6;
      r14 = r5;
      r13 = r6;
      r12 = r4;
      r2 = Reflect.apply(r3, r17, [r16, r15, r14, r13, r12]);
      return r2;
    }, env);
  }

  // F9756 · toolLines
  function make9756(env) {
    return H.capture(function toolLines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg2;
      r1[0] = r2;
      r2 = arg1;
      r4 = r2.blocks;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = [];
      }
      r3 = r4.filter;
      r0 = void 0;
      r2 = make22137(r0);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.map;
      r1 = make22138(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F9757 · imageLines
  function make9757(env) {
    return H.capture(function imageLines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r3 = arg1;
      r4 = arg2;
      r2[0] = r4;
      r6 = r3.images;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = [];
      }
      r5 = r6.map;
      r4 = make22139(r2);
      r4 = Reflect.apply(r5, r6, [r4]);
      r5 = r3.unavailableImages;
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r3 = r5.map;
      r2 = make22140(r2);
      r3 = Reflect.apply(r3, r5, [r2]);
      r2 = [];
      r7 = 0;
      r9 = r2;
      r8 = r4;
      r7 = H.append(r9, r8, r7);
      r9 = r2;
      r8 = r3;
      r0 = H.append(r9, r8, r7);
      return r2;
    }, env);
  }

  // F9758 · sessionMarkdown
  function make9758(env) {
    return H.capture(function sessionMarkdown(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r25 = arguments[2];
              r24 = void 0;
              if (!(r25 === r24)) { block = 11; continue; }
              r25 = {};
            case 11:
              handler = -1;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r4 = [];
              r2 = r4.push;
              r1 = r25.title;
              r16 = null;
              r0 = r1 == r16;
              r5 = void 0;
              if (r0) { block = 59; continue; }
              r0 = r1.trim;
              r5 = Reflect.apply(r0, r1, []);
            case 59:
              handler = -1;
              r15 = arg2;
              if (r5) { block = 70; continue; }
              r5 = r15.title;
            case 70:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r3 = r1.concat;
              r1 = "# ";
              r1 = Reflect.apply(r3, r1, [r5]);
              r3 = "";
              r1 = Reflect.apply(r2, r4, [r1, r3]);
              r2 = r25.header;
              r1 = r2 == r16;
              r6 = void 0;
              if (r1) { block = 128; continue; }
              r1 = r2.trim;
              r6 = Reflect.apply(r1, r2, []);
            case 128:
              handler = -1;
              r14 = env;
              if (r6) { block = 219; continue; }
              r1 = r25.exportedAt;
              if (!r1) { block = 252; continue; }
              r2 = r4.push;
              r7 = r14[3];
              r5 = r15.exportedAt;
              r1 = {when: null};
              r9 = r14[4];
              r8 = r25.exportedAt;
              r8 = Reflect.apply(r9, r24, [r8]);
              r1.when = r8;
              r7 = Reflect.apply(r7, r24, [r5, r1]);
              r1 = H.globalValue("HermesInternal");
              r5 = r1.concat;
              r1 = "> ";
              r1 = Reflect.apply(r5, r1, [r7]);
              r1 = Reflect.apply(r2, r4, [r1, r3]);
              block = 252; continue;
            case 219:
              handler = -1;
              r2 = r4.push;
              r1 = H.globalValue("HermesInternal");
              r5 = r1.concat;
              r1 = "> ";
              r1 = Reflect.apply(r5, r1, [r6]);
              r1 = Reflect.apply(r2, r4, [r1, r3]);
            case 252:
              handler = -1;
              r1 = r25.incomplete;
              if (!r1) { block = 300; continue; }
              r2 = r4.push;
              r6 = r15.incomplete;
              r1 = H.globalValue("HermesInternal");
              r5 = r1.concat;
              r1 = "> ";
              r1 = Reflect.apply(r5, r1, [r6]);
              r1 = Reflect.apply(r2, r4, [r1, r3]);
            case 300:
              handler = -1;
              r2 = r25.answerSources;
              r5 = r2 == r16;
              r1 = void 0;
              if (r5) { block = 321; continue; }
              r1 = r2.missingTurns;
            case 321:
              handler = -1;
              if (!r1) { block = 404; continue; }
              r1 = r15.sourcesIncomplete;
              if (!r1) { block = 404; continue; }
              r2 = r4.push;
              r6 = r14[3];
              r5 = r15.sourcesIncomplete;
              r1 = {count: null};
              r7 = r25.answerSources;
              r7 = r7.missingTurns;
              r1.count = r7;
              r6 = Reflect.apply(r6, r24, [r5, r1]);
              r1 = H.globalValue("HermesInternal");
              r5 = r1.concat;
              r1 = "> ";
              r1 = Reflect.apply(r5, r1, [r6]);
              r1 = Reflect.apply(r2, r4, [r1, r3]);
            case 404:
              handler = -1;
              r1 = r25.imageExport;
              if (!r1) { block = 565; continue; }
              r1 = r15.imageSummary;
              if (!r1) { block = 565; continue; }
              r1 = r25.imageExport;
              r9 = r1.embedded;
              r8 = r1.missing;
              r7 = r1.overBudget;
              r2 = r4.push;
              r6 = r14[3];
              r5 = r15.imageSummary;
              r1 = {embedded: null, missing: null, overBudget: null};
              r1.embedded = r9;
              r1.missing = r8;
              r1.overBudget = r7;
              r5 = Reflect.apply(r6, r24, [r5, r1]);
              r1 = H.globalValue("HermesInternal");
              r1 = r1.concat;
              r6 = "> ";
              r1 = Reflect.apply(r1, r6, [r5]);
              r1 = Reflect.apply(r2, r4, [r1, r3]);
              r1 = r15.imageBudget;
              if (!r1) { block = 565; continue; }
              r2 = r4.push;
              r5 = r15.imageBudget;
              r1 = H.globalValue("HermesInternal");
              r1 = r1.concat;
              r1 = Reflect.apply(r1, r6, [r5]);
              r1 = Reflect.apply(r2, r4, [r1, r3]);
            case 565:
              handler = -1;
              r1 = arg1;
              r13 = r1;
              r2 = H.begin(r13);
              r12 = "**";
              r11 = "> **";
              r10 = "：";
              r9 = "### ";
              r8 = 2;
              r6 = "user";
              r5 = " · ";
              r1 = "## ";
            case 615:
              handler = -1;
              r26 = r13;
              step = H.next(r2); if (step) { r26 = step.value; } else { r2 = r26 = void 0; };
              r27 = r2;
              if (r27 === r24) { block = 1296; continue; }
              handler = 1289;
              r23 = r26;
              r26 = r26.pending;
              if (r26) { block = 1284; continue; }
              r26 = r23;
              r26 = r26.kind;
              if (r26) { block = 1160; continue; }
              r26 = r23;
              r26 = r26.role;
              if (r26) { block = 673; continue; }
              block = 615; continue;
            case 673:
              handler = 1289;
              r27 = r4.push;
              r26 = r23;
              r26 = r26.role;
              if (r26 === r6) { block = 698; continue; }
              r29 = r15.assistant;
              block = 704; continue;
            case 698:
              handler = 1289;
              r29 = r15.user;
            case 704:
              handler = 1289;
              r28 = r14[5];
              r26 = r23;
              r26 = r26.time;
              r28 = Reflect.apply(r28, r24, [r26]);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r1, [r29, r5, r28]);
              r26 = Reflect.apply(r27, r4, [r26, r3]);
              r26 = r25.imageExport;
              r28 = r26 == r16;
              r27 = void 0;
              if (r28) { block = 785; continue; }
              r29 = r26.byMessageId;
              r28 = r29.get;
              r26 = r23;
              r26 = r26.id;
              r27 = Reflect.apply(r28, r29, [r26]);
            case 785:
              handler = 1289;
              r20 = r27;
              r28 = r27 == r16;
              r26 = void 0;
              if (r28) { block = 802; continue; }
              r26 = r27.text;
            case 802:
              handler = 1289;
              if (!(r26 == r16)) { block = 814; continue; }
              r27 = r23;
              r26 = r27.text;
            case 814:
              handler = 1289;
              r19 = r26;
              if (!r26) { block = 879; continue; }
              r27 = r4.push;
              r26 = r23;
              r26 = r26.role;
              if (r26 === r6) { block = 842; continue; }
              r26 = r19;
              block = 873; continue;
            case 842:
              handler = 1289;
              r29 = r14[0];
              r28 = r14[1];
              r28 = r28[0];
              r28 = Reflect.apply(r29, r24, [r28]);
              r29 = r28.literalUserMarkdown;
              r28 = r19;
              r26 = Reflect.apply(r29, r24, [r28]);
            case 873:
              handler = 1289;
              r26 = Reflect.apply(r27, r4, [r26, r3]);
            case 879:
              handler = 1289;
              r27 = r14[7];
              r26 = r23;
              r32 = Reflect.apply(r27, r24, [r26, r15]);
              r26 = [];
              r33 = r26;
              r31 = 0;
              r28 = H.append(r33, r32, r31);
              r29 = r20;
              r30 = r29 == r16;
              r27 = void 0;
              if (r30) { block = 923; continue; }
              r27 = r29.images;
            case 923:
              handler = 1289;
              if (!(r27 == r16)) { block = 940; continue; }
              r30 = r14[8];
              r29 = r23;
              r27 = Reflect.apply(r30, r24, [r29, r15]);
            case 940:
              handler = 1289;
              r33 = r26;
              r32 = r27;
              r31 = r28;
              r27 = H.append(r33, r32, r31);
              r18 = r26;
              r26 = r26.length;
              if (!r26) { block = 1003; continue; }
              r27 = r4.push;
              r32 = r18;
              r26 = [];
              r33 = r26;
              r31 = 0;
              r28 = H.append(r33, r32, r31);
              H.own(r26, r28, r3, true);
              r33 = r27;
              r32 = r26;
              r31 = r4;
              r26 = Reflect.apply(r33, r31, r32);
            case 1003:
              handler = 1289;
              r26 = r25.answerSources;
              r28 = r26 == r16;
              r27 = void 0;
              if (r28) { block = 1042; continue; }
              r29 = r26.byMessageId;
              r28 = r29.get;
              r26 = r23;
              r26 = r26.id;
              r27 = Reflect.apply(r28, r29, [r26]);
            case 1042:
              handler = 1289;
              r17 = r27;
              r28 = r27 == r16;
              r26 = void 0;
              if (r28) { block = 1059; continue; }
              r26 = r27.length;
            case 1059:
              handler = 1289;
              if (!r26) { block = 1155; continue; }
              r26 = r15.sources;
              if (!r26) { block = 1155; continue; }
              r27 = r4.push;
              r28 = r15.sources;
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r28 = Reflect.apply(r26, r9, [r28]);
              r26 = [];
              r26[0] = r28;
              r26[1] = r3;
              r30 = r17;
              r29 = r30.map;
              r28 = r14[6];
              r32 = Reflect.apply(r29, r30, [r28]);
              r33 = r26;
              r31 = r8;
              r28 = H.append(r33, r32, r31);
              H.own(r26, r28, r3, true);
              r33 = r27;
              r32 = r26;
              r31 = r4;
              r26 = Reflect.apply(r33, r31, r32);
            case 1155:
              handler = 1289;
              block = 615; continue;
            case 1160:
              handler = 1289;
              r27 = r15.structural;
              r26 = r23;
              r26 = r26.kind;
              r26 = r27[r26];
              if (!(r26 == r16)) { block = 1190; continue; }
              r27 = r23;
              r26 = r27.kind;
            case 1190:
              handler = 1289;
              r22 = r26;
              r26 = r23;
              r28 = r26.text;
              r27 = r28 == r16;
              r26 = void 0;
              if (r27) { block = 1219; continue; }
              r27 = r28.trim;
              r26 = Reflect.apply(r27, r28, []);
            case 1219:
              handler = 1289;
              r21 = r26;
              r27 = r4.push;
              r29 = r22;
              r28 = r3;
              if (!r26) { block = 1255; continue; }
              r30 = r21;
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r28 = Reflect.apply(r26, r10, [r30]);
            case 1255:
              handler = 1289;
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r11, [r29, r12, r28]);
              r26 = Reflect.apply(r27, r4, [r26, r3]);
              block = 615; continue;
            case 1284:
              handler = 1289;
              block = 615; continue;
            case 1289:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 1296:
              handler = -1;
              r1 = r4.join;
              r2 = "\n";
              r1 = Reflect.apply(r1, r4, [r2]);
              r0 = H.globalValue("HermesInternal");
              r0 = r0.concat;
              r0 = Reflect.apply(r0, r3, [r1, r2]);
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

  // F9759 · sessionMarkdownFileName
  function make9759(env) {
    return H.capture(function sessionMarkdownFileName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = globalThis;
      r6 = H.globalValue("Date");
      r5 = void 0;
      r17 = arg2;
      r18 = r5;
      r4 = Reflect.construct(r6, [r17]);
      r6 = H.isObject(r4) ? r4 : r5;
      r4 = r6.getFullYear;
      r11 = Reflect.apply(r4, r6, []);
      r4 = env;
      r4 = r4[2];
      r5 = r6.getMonth;
      r5 = Reflect.apply(r5, r6, []);
      r0 = 1;
      r7 = r5 + r0;
      if (!(typeof r4 === "function")) {
        r17 = "Trying to call a non-function";
        r5 = H.invalid(r17);
      }
      r5 = H.globalValue("String");
      r2 = void 0;
      r7 = Reflect.apply(r5, r2, [r7]);
      r5 = r7.padStart;
      r10 = "0";
      r0 = 2;
      r9 = Reflect.apply(r5, r7, [r0, r10]);
      r5 = r6.getDate;
      r7 = Reflect.apply(r5, r6, []);
      if (!(typeof r4 === "function")) {
        r17 = "Trying to call a non-function";
        r5 = H.invalid(r17);
      }
      r5 = H.globalValue("String");
      r7 = Reflect.apply(r5, r2, [r7]);
      r5 = r7.padStart;
      r8 = Reflect.apply(r5, r7, [r0, r10]);
      r5 = H.globalValue("HermesInternal");
      r5 = r5.concat;
      r7 = "";
      r9 = Reflect.apply(r5, r7, [r11, r9, r8]);
      r5 = r6.getHours;
      r8 = Reflect.apply(r5, r6, []);
      if (!(typeof r4 === "function")) {
        r17 = "Trying to call a non-function";
        r5 = H.invalid(r17);
      }
      r5 = H.globalValue("String");
      r8 = Reflect.apply(r5, r2, [r8]);
      r5 = r8.padStart;
      r8 = Reflect.apply(r5, r8, [r0, r10]);
      r5 = r6.getMinutes;
      r5 = Reflect.apply(r5, r6, []);
      if (!(typeof r4 === "function")) {
        r17 = "Trying to call a non-function";
        r4 = H.invalid(r17);
      }
      r6 = arg1;
      r4 = H.globalValue("String");
      r5 = Reflect.apply(r4, r2, [r5]);
      r4 = r5.padStart;
      r5 = Reflect.apply(r4, r5, [r0, r10]);
      r4 = H.globalValue("HermesInternal");
      r4 = r4.concat;
      r8 = Reflect.apply(r4, r7, [r8, r5]);
      r5 = r6.replace;
      r4 = new RegExp("[^\\w-]", "g");
      r5 = Reflect.apply(r5, r6, [r4, r7]);
      r4 = r5.slice;
      r1 = 24;
      r0 = 0;
      r7 = Reflect.apply(r4, r5, [r0, r1]);
      if (!(r7)) {
        r7 = "session";
      }
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r12 = ".md";
      r4 = "-";
      r18 = "session-";
      r17 = r7;
      r16 = r4;
      r15 = r9;
      r14 = r4;
      r13 = r8;
      r3 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13, r12]);
      return r3;
    }, env);
  }

  // F9760 · pad
  function make9760(env) {
    return H.capture(function pad(arg1) {
    }, env);
  }

  // F9761 · clock
  function make9761(env) {
    return H.capture(function clock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = globalThis;
      r5 = H.globalValue("Date");
      r4 = void 0;
      r10 = arg1;
      r11 = r4;
      r3 = Reflect.construct(r5, [r10]);
      r7 = H.isObject(r3) ? r3 : r4;
      r3 = env;
      r3 = r3[2];
      r4 = r7.getHours;
      r5 = Reflect.apply(r4, r7, []);
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r4 = H.invalid(r10);
      }
      r4 = H.globalValue("String");
      r1 = void 0;
      r6 = Reflect.apply(r4, r1, [r5]);
      r4 = r6.padStart;
      r5 = "0";
      r0 = 2;
      r6 = Reflect.apply(r4, r6, [r0, r5]);
      r4 = r7.getMinutes;
      r4 = Reflect.apply(r4, r7, []);
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r3 = H.globalValue("String");
      r4 = Reflect.apply(r3, r1, [r4]);
      r3 = r4.padStart;
      r5 = Reflect.apply(r3, r4, [r0, r5]);
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ":";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      return r2;
    }, env);
  }

  // F22135
  function make22135(env) {
    return H.capture(function fn22135(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r4 = arg2;
      r2 = env;
      r2 = r2[0];
      r0 = r4 in r2;
      if (r0) {
        r3 = globalThis;
        r3 = H.globalValue("String");
        r2 = r2[r4];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F22136
  function make22136(env) {
    return H.capture(function fn22136(arg1) {
      const get_length = arg1.length;
      return get_length + 1;
    }, env);
  }

  // F22137
  function make22137(env) {
    return H.capture(function fn22137(arg1) {
      const get_type = arg1.type;
      return get_type === "tool-call";
    }, env);
  }

  // F22138
  function make22138(env) {
    return H.capture(function fn22138(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r1 = r1[0];
      r4 = r1.tool;
      r1 = arg1;
      r1 = r1.name;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      r2 = {name: null};
      r2.name = r1;
      r1 = H.scope(null);
      r1[0] = r2;
      r3 = r4.replace;
      r2 = make22135(r1);
      r1 = new RegExp("\\{(\\w+)\\}", "g");
      r3 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "- ";
      r1 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F22139
  function make22139(env) {
    return H.capture(function fn22139(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = env;
      r2 = r2[0];
      r4 = r2.image;
      r3 = r1.name;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = r1.mediaType;
      }
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r2 = {name: null, id: null};
      r2.name = r3;
      r1 = r1.attachmentId;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      r2.id = r1;
      r1 = H.scope(null);
      r1[0] = r2;
      r3 = r4.replace;
      r2 = make22135(r1);
      r1 = new RegExp("\\{(\\w+)\\}", "g");
      r3 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "- ";
      r1 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F22140
  function make22140(env) {
    return H.capture(function fn22140(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = env;
      r1 = r1[0];
      r4 = r1.imageLost;
      r1 = r2.name;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2.mediaType;
      }
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      r2 = {name: null};
      r2.name = r1;
      r1 = H.scope(null);
      r1[0] = r2;
      r3 = r4.replace;
      r2 = make22135(r1);
      r1 = new RegExp("\\{(\\w+)\\}", "g");
      r3 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "- ";
      r1 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  return make1265(void 0);
};
