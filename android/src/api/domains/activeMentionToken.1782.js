// Metro 1782 · activeMentionToken
module.exports = function(H) {
  // F1783
  function make1783(env) {
    return H.capture(function module1782(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12298(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MENTION_DEBOUNCE_MS = void 0;
      exports.MENTION_EMPTY_HINT = void 0;
      exports.MENTION_GROUP_FILE = void 0;
      exports.MENTION_GROUP_FOLDER = void 0;
      exports.MENTION_GROUP_SESSION = void 0;
      exports.MENTION_MAX_ITEMS = void 0;
      exports.MENTION_QUERY_MAX_CHARS = void 0;
      exports.MENTION_UNAVAILABLE_HINT = void 0;
      exports.activeMentionToken = make12294(void 0);
      exports.applyMention = make12295(void 0);
      exports.formatFileMention = make12296(scope);
      exports.mentionErrorText = make12301(scope);
      exports.mentionInsertText = make12297(scope);
      exports.mentionItemCount = make12300(void 0);
      exports.mentionMenuRows = make12299(scope);
      exports.mentionQueryKey = make12302(void 0);
      exports.normalizeFileReferences = make12305(scope);
      exports.normalizeSessionReferences = make12306(scope);
      exports.pendingFileCandidates = make12304(scope);
      exports.pendingMentionQuery = make12303(void 0);
      exports.MENTION_MAX_ITEMS = 50;
      scope[2] = 50;
      exports.MENTION_DEBOUNCE_MS = 200;
      exports.MENTION_QUERY_MAX_CHARS = 200;
      scope[3] = make12307(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_translate = imported.translate;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_MESSAGES = imported2.MESSAGES;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_SOURCE_LANGUAGE = imported3.SOURCE_LANGUAGE;
      const value5 = get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, "svc.mention.folder", void 0);
      exports.MENTION_GROUP_FOLDER = value5;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_translate2 = imported4.translate;
      const value7 = dependencies[1];
      const imported5 = metroRequire(value7);
      const get_MESSAGES2 = imported5.MESSAGES;
      const value8 = dependencies[2];
      const imported6 = metroRequire(value8);
      const get_SOURCE_LANGUAGE2 = imported6.SOURCE_LANGUAGE;
      const value9 = get_translate2(get_MESSAGES2, get_SOURCE_LANGUAGE2, "svc.mention.file", void 0);
      exports.MENTION_GROUP_FILE = value9;
      const value10 = dependencies[0];
      const imported7 = metroRequire(value10);
      const get_translate3 = imported7.translate;
      const value11 = dependencies[1];
      const imported8 = metroRequire(value11);
      const get_MESSAGES3 = imported8.MESSAGES;
      const value12 = dependencies[2];
      const imported9 = metroRequire(value12);
      const get_SOURCE_LANGUAGE3 = imported9.SOURCE_LANGUAGE;
      const value13 = get_translate3(get_MESSAGES3, get_SOURCE_LANGUAGE3, "svc.mention.session", void 0);
      exports.MENTION_GROUP_SESSION = value13;
      const value14 = dependencies[0];
      const imported10 = metroRequire(value14);
      const get_translate4 = imported10.translate;
      const value15 = dependencies[1];
      const imported11 = metroRequire(value15);
      const get_MESSAGES4 = imported11.MESSAGES;
      const value16 = dependencies[2];
      const imported12 = metroRequire(value16);
      const get_SOURCE_LANGUAGE4 = imported12.SOURCE_LANGUAGE;
      const value17 = get_translate4(get_MESSAGES4, get_SOURCE_LANGUAGE4, "svc.mention.empty", void 0);
      exports.MENTION_EMPTY_HINT = value17;
      const value18 = dependencies[0];
      const imported13 = metroRequire(value18);
      const get_translate5 = imported13.translate;
      const value19 = dependencies[1];
      const imported14 = metroRequire(value19);
      const get_MESSAGES5 = imported14.MESSAGES;
      const value20 = dependencies[2];
      const imported15 = metroRequire(value20);
      const get_SOURCE_LANGUAGE5 = imported15.SOURCE_LANGUAGE;
      const value21 = get_translate5(get_MESSAGES5, get_SOURCE_LANGUAGE5, "svc.mention.unavailable", void 0);
      exports.MENTION_UNAVAILABLE_HINT = value21;
      const value22 = new RegExp("[\\u0000-\\u001f\\u007f\"]", "");
      scope[4] = value22;
      return void 0;
    }, env);
  }

  // F12294 · activeMentionToken
  function make12294(env) {
    return H.capture(function activeMentionToken(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      if (!(!(typeof r6 === "string"))) {
        r2 = r6.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r3 = r6.lastIndexOf;
          r2 = "@";
          r3 = Reflect.apply(r3, r6, [r2]);
          if (!(r3 < r0)) {
            if (!(!(r3 > r0))) {
              r5 = new RegExp("\\s", "");
              r4 = r5.test;
              r0 = 1;
              r0 = r3 - r0;
              r2 = r6[r0];
              r2 = Reflect.apply(r4, r5, [r2]);
              if (!(r2)) {
                r1 = null;
                return r1;
              }
            }
            r4 = r6.slice;
            r0 = 1;
            r2 = r3 + r0;
            r4 = Reflect.apply(r4, r6, [r2]);
            r2 = r4.startsWith;
            r5 = "\"";
            r2 = Reflect.apply(r2, r4, [r5]);
            if (!(r2)) {
              r7 = new RegExp("\\s", "");
              r2 = r7.test;
              r2 = Reflect.apply(r2, r7, [r4]);
              if (!(r2)) {
                r2 = {raw: null, query: null, quoted: false, start: null};
                r7 = r6.slice;
                r7 = Reflect.apply(r7, r6, [r3]);
                r2.raw = r7;
                r2.query = r4;
                r2.start = r3;
                return r2;
              }
              r1 = null;
              return r1;
            }
            r2 = r4.slice;
            r4 = Reflect.apply(r2, r4, [r0]);
            r2 = r4.includes;
            r2 = Reflect.apply(r2, r4, [r5]);
            if (!(r2)) {
              r2 = {raw: null, query: null, quoted: true, start: null};
              r5 = r6.slice;
              r5 = Reflect.apply(r5, r6, [r3]);
              r2.raw = r5;
              r2.query = r4;
              r2.start = r3;
              return r2;
            }
            r1 = null;
            return r1;
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F12295 · applyMention
  function make12295(env) {
    return H.capture(function applyMention(arg1, arg2, arg3) {
      const get_slice = arg1.slice;
      const get_start = arg2.start;
      const value = Reflect.apply(get_slice, arg1, [0, get_start]);
      return value + arg3;
    }, env);
  }

  // F12296 · formatFileMention
  function make12296(env) {
    return H.capture(function formatFileMention(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = "";
      r3 = r5;
      if (r1) {
        r2 = r1.path;
        r3 = r5;
        if (!(!(typeof r2 === "string"))) {
          r3 = r1.path;
        }
      }
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = env;
      r4 = r2[4];
      r2 = r4.test;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r2 = r1.kind;
        r1 = "directory";
        r4 = r3;
        if (!(!(r2 === r1))) {
          r1 = r3.endsWith;
          r2 = "/";
          r1 = Reflect.apply(r1, r3, [r2]);
          r4 = r3;
          if (!(r1)) {
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r1 = r1.concat;
            r4 = Reflect.apply(r1, r5, [r3, r2]);
          }
        }
        r2 = arg2;
        r1 = globalThis;
        if (!(r2)) {
          r3 = new RegExp("\\s", "");
          r2 = r3.test;
          r2 = Reflect.apply(r2, r3, [r4]);
          r3 = H.globalValue("HermesInternal");
          r6 = r3.concat;
          if (!(r2)) {
            r2 = "@";
            r2 = Reflect.apply(r6, r2, [r4]);
          } else {
            r5 = "\"";
            r3 = "@\"";
            r2 = Reflect.apply(r6, r3, [r4, r5]);
          }
          return r2;
        }
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r2 = "\"";
        r1 = "@\"";
        r1 = Reflect.apply(r3, r1, [r4, r2]);
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F12297 · mentionInsertText
  function make12297(env) {
    return H.capture(function mentionInsertText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arg2;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = r2.domain;
      r1 = "session";
      if (!(r3 === r1)) {
        r1 = arg1;
        r3 = {path: null, kind: null};
        r4 = r2.path;
        r3.path = r4;
        r4 = r2.kind;
        r3.kind = r4;
        r4 = r1.quoted;
        r1 = r3.path;
        r6 = "";
        r9 = r6;
        if (!(!(typeof r1 === "string"))) {
          r9 = r3.path;
        }
        r5 = null;
        if (r9) {
          r7 = env;
          r8 = r7[4];
          r7 = r8.test;
          r7 = Reflect.apply(r7, r8, [r9]);
          r5 = null;
          if (!(r7)) {
            r7 = r3.kind;
            r3 = "directory";
            r8 = r9;
            if (!(!(r7 === r3))) {
              r3 = r9.endsWith;
              r7 = "/";
              r3 = Reflect.apply(r3, r9, [r7]);
              r8 = r9;
              if (!(r3)) {
                r3 = globalThis;
                r3 = H.globalValue("HermesInternal");
                r3 = r3.concat;
                r8 = Reflect.apply(r3, r6, [r9, r7]);
              }
            }
            r3 = globalThis;
            if (!(r4)) {
              r7 = new RegExp("\\s", "");
              r4 = r7.test;
              r4 = Reflect.apply(r4, r7, [r8]);
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              if (!(r4)) {
                r4 = "@";
                r4 = Reflect.apply(r10, r4, [r8]);
              } else {
                r9 = "\"";
                r7 = "@\"";
                r4 = Reflect.apply(r10, r7, [r8, r9]);
              }
              r5 = r4;
            } else {
              r3 = H.globalValue("HermesInternal");
              r7 = r3.concat;
              r4 = "\"";
              r3 = "@\"";
              r5 = Reflect.apply(r7, r3, [r8, r4]);
            }
          }
        }
        r1 = null;
        if (r5) {
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = " ";
          r1 = Reflect.apply(r4, r6, [r5, r3]);
        }
        return r1;
      }
      r3 = r2.mention;
      r1 = null;
      if (r3) {
        r5 = r2.mention;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = " ";
        r2 = "";
        r1 = Reflect.apply(r4, r2, [r5, r3]);
      }
      return r1;
    }, env);
  }

  // F12298 · baseName
  function make12298(env) {
    return H.capture(function baseName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r2 = r4.lastIndexOf;
      r1 = "/";
      r2 = Reflect.apply(r2, r4, [r1]);
      r0 = 0;
      r1 = r4;
      if (!(!(r2 >= r0))) {
        r3 = r4.slice;
        r0 = 1;
        r2 = r2 + r0;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F12299 · mentionMenuRows
  function make12299(env) {
    return H.capture(function mentionMenuRows() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arguments[0];
              r9 = void 0;
              if (!(r4 === r9)) { block = 13; continue; }
              r4 = [];
            case 13:
              handler = -1;
              r5 = arguments[1];
              if (!(r5 === r9)) { block = 24; continue; }
              r5 = [];
            case 24:
              handler = -1;
              r0 = env;
              r6 = arguments[2];
              if (!(r6 === r9)) { block = 38; continue; }
              r6 = r0[3];
            case 38:
              handler = -1;
              r2 = H.scope(null);
              r16 = void 0;
              r14 = void 0;
              r8 = void 0;
              r3 = [];
              r2[0] = r3;
              r7 = globalThis;
              r10 = H.globalValue("Array");
              r1 = r10.isArray;
              r1 = Reflect.apply(r1, r10, [r4]);
              r11 = r4;
              if (r1) { block = 86; continue; }
              r11 = [];
            case 86:
              handler = -1;
              r10 = r11.filter;
              r1 = make23654(r9);
              r10 = Reflect.apply(r10, r11, [r1]);
              r11 = H.globalValue("Array");
              r1 = r11.isArray;
              r1 = Reflect.apply(r1, r11, [r4]);
              r11 = r4;
              if (r1) { block = 127; continue; }
              r11 = [];
            case 127:
              handler = -1;
              r4 = r11.filter;
              r1 = make23655(r9);
              r4 = Reflect.apply(r4, r11, [r1]);
              r11 = H.globalValue("Array");
              r1 = r11.isArray;
              r1 = Reflect.apply(r1, r11, [r5]);
              r11 = r5;
              if (r1) { block = 168; continue; }
              r11 = [];
            case 168:
              handler = -1;
              r5 = r11.filter;
              r1 = make23656(r9);
              r1 = Reflect.apply(r5, r11, [r1]);
              r5 = make23657(r2);
              r13 = make23658(r2);
              r11 = r10.length;
              r2 = 0;
              if (!(r11 > r2)) { block = 291; continue; }
              r11 = "svc.mention.folder";
              r11 = Reflect.apply(r6, r9, [r11]);
              r11 = Reflect.apply(r5, r9, [r11]);
              r15 = r10;
              r11 = H.begin(r15);
              r12 = "file";
              r10 = 3;
            case 231:
              handler = -1;
              r17 = r15;
              step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
              r18 = r11;
              if (r18 === r9) { block = 291; continue; }
              handler = 284;
              r16 = r17;
              r18 = r3.length;
              r17 = r0[2];
              r17 = r17 + r10;
              if (r18 >= r17) { block = 276; continue; }
              r17 = r16;
              r17 = Reflect.apply(r13, r9, [r17, r12]);
              block = 231; continue;
            case 276:
              handler = -1;
              r10 = r11;
              H.close(r10, false);
              block = 291; continue;
            case 284:
              handler = -1;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 291:
              handler = -1;
              r10 = r4.length;
              if (!(r10 > r2)) { block = 387; continue; }
              r10 = "svc.mention.file";
              r10 = Reflect.apply(r6, r9, [r10]);
              r10 = Reflect.apply(r5, r9, [r10]);
              r12 = r4;
              r10 = H.begin(r12);
              r11 = "file";
              r4 = 3;
            case 327:
              handler = -1;
              r15 = r12;
              step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
              r16 = r10;
              if (r16 === r9) { block = 387; continue; }
              handler = 380;
              r14 = r15;
              r16 = r3.length;
              r15 = r0[2];
              r15 = r15 + r4;
              if (r16 >= r15) { block = 372; continue; }
              r15 = r14;
              r15 = Reflect.apply(r13, r9, [r15, r11]);
              block = 327; continue;
            case 372:
              handler = -1;
              r4 = r10;
              H.close(r4, false);
              block = 387; continue;
            case 380:
              handler = -1;
              r4 = caught;
              H.close(r10, true);
              throw r4;
            case 387:
              handler = -1;
              r4 = r1.length;
              if (!(r4 > r2)) { block = 661; continue; }
              r4 = "svc.mention.session";
              r4 = Reflect.apply(r6, r9, [r4]);
              r4 = Reflect.apply(r5, r9, [r4]);
              r6 = r1;
              r4 = H.begin(r6);
              r5 = "session:";
              r1 = 3;
            case 428:
              handler = -1;
              r10 = r6;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r11 = r4;
              if (r11 === r9) { block = 661; continue; }
              handler = 654;
              r8 = r10;
              r11 = r3.length;
              r10 = r0[2];
              r10 = r10 + r1;
              if (r11 >= r10) { block = 646; continue; }
              r11 = r3.push;
              r10 = {key: null, type: "session", label: null, hint: null, item: null};
              r12 = r8;
              r14 = r12.sessionId;
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r13 = Reflect.apply(r13, r5, [r14]);
              r10.key = r13;
              r12 = r12.label;
              if (r12) { block = 527; continue; }
              r13 = r8;
              r12 = r13.sessionId;
            case 527:
              handler = 654;
              r10.label = r12;
              r12 = r8;
              r13 = r12.cwd;
              r12 = void 0;
              if (!r13) { block = 563; continue; }
              r14 = r0[5];
              r13 = r8;
              r13 = r13.cwd;
              r12 = Reflect.apply(r14, r9, [r13]);
            case 563:
              handler = 654;
              r10.hint = r12;
              r12 = {domain: "session", sessionId: null, label: null, mention: null, cwd: null};
              r13 = r8;
              r14 = r13.sessionId;
              r12.sessionId = r14;
              r13 = r13.label;
              if (r13) { block = 605; continue; }
              r14 = r8;
              r13 = r14.sessionId;
            case 605:
              handler = 654;
              r12.label = r13;
              r13 = r8;
              r14 = r13.mention;
              r12.mention = r14;
              r13 = r13.cwd;
              r12.cwd = r13;
              r10.item = r12;
              r10 = Reflect.apply(r11, r3, [r10]);
              block = 428; continue;
            case 646:
              handler = -1;
              r1 = r4;
              H.close(r1, false);
              block = 661; continue;
            case 654:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 661:
              handler = -1;
              r1 = r3.slice;
              r4 = r0[2];
              r0 = 3;
              r0 = r4 + r0;
              r0 = Reflect.apply(r1, r3, [r2, r0]);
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

  // F12300 · mentionItemCount
  function make12300(env) {
    return H.capture(function mentionItemCount(arg1) {
      const get_filter = arg1.filter;
      const value = make23659(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      return value2.length;
    }, env);
  }

  // F12301 · mentionErrorText
  function make12301(env) {
    return H.capture(function mentionErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r2 = env;
        r3 = r2[3];
      }
      r4 = arg1;
      r2 = "";
      r6 = r2;
      if (r4) {
        r6 = r2;
        if (!(!(typeof r4 === "object"))) {
          r5 = "code";
          r1 = r5 in r4;
          r6 = r2;
          if (r1) {
            r5 = globalThis;
            r7 = H.globalValue("String");
            r5 = r4.code;
            r6 = Reflect.apply(r7, r0, [r5]);
          }
        }
      }
      r5 = "reference-unavailable";
      if (!(r6 === r5)) {
        r5 = globalThis;
        r5 = H.globalValue("Error");
        r1 = r4 instanceof r5;
        if (r1) {
          r2 = r4.message;
        }
        if (!(r2)) {
          r4 = "svc.mention.failed";
          r2 = Reflect.apply(r3, r0, [r4]);
        }
        return r2;
      }
      r2 = "svc.mention.unavailable";
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F12302 · mentionQueryKey
  function make12302(env) {
    return H.capture(function mentionQueryKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = "u";
      r0 = arg2;
      if (r0) {
        r4 = "q";
      }
      r3 = arg1;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F12303 · pendingMentionQuery
  function make12303(env) {
    return H.capture(function pendingMentionQuery(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arg1;
      r8 = "";
      r7 = r8;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.replace;
        r2 = new RegExp("[\\\\/]+$", "");
        r7 = Reflect.apply(r3, r4, [r2, r8]);
      }
      if (!(r7)) {
        r1 = null;
        return r1;
      }
      r2 = arg2;
      r3 = r8;
      if (!(!(typeof r2 === "string"))) {
        r3 = r2;
      }
      r2 = r3.lastIndexOf;
      r6 = "/";
      r2 = Reflect.apply(r2, r3, [r6]);
      r0 = 0;
      r1 = r2 >= r0;
      r9 = r3;
      r4 = r8;
      if (r1) {
        r3 = r9.slice;
        r4 = Reflect.apply(r3, r9, [r0, r2]);
      }
      r3 = r9;
      if (!(!(r2 >= r0))) {
        r5 = r9.slice;
        r0 = 1;
        r2 = r2 + r0;
        r3 = Reflect.apply(r5, r9, [r2]);
      }
      r5 = r7;
      if (r4) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r2 = r2.concat;
        r5 = Reflect.apply(r2, r8, [r7, r6, r4]);
      }
      r2 = {directory: null, prefix: null, filter: null};
      r2.directory = r5;
      r2.prefix = r4;
      r2.filter = r3;
      return r2;
    }, env);
  }

  // F12304 · pendingFileCandidates
  function make12304(env) {
    return H.capture(function pendingFileCandidates(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r15 = env;
              r2 = arg3;
              r10 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r0 = [];
              r9 = "";
              r8 = r9;
              if (!(typeof r2 === "string")) { block = 53; continue; }
              r1 = r2.trim;
              r2 = Reflect.apply(r1, r2, []);
              r1 = r2.toLowerCase;
              r8 = Reflect.apply(r1, r2, []);
            case 53:
              handler = -1;
              r3 = arg2;
              r7 = r9;
              if (!(typeof r3 === "string")) { block = 121; continue; }
              r7 = r9;
              if (!r3) { block = 121; continue; }
              r2 = r3.replace;
              r1 = new RegExp("[\\\\/]+$", "");
              r3 = Reflect.apply(r2, r3, [r1, r9]);
              r1 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r2 = r1.concat;
              r1 = "/";
              r7 = Reflect.apply(r2, r9, [r3, r1]);
            case 121:
              handler = -1;
              r1 = arg1;
              r6 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r2 = Reflect.apply(r2, r3, [r1]);
              if (r2) { block = 149; continue; }
              r1 = [];
            case 149:
              handler = -1;
              r5 = r1;
              r2 = H.begin(r5);
              r4 = "directory";
              r3 = "file";
              r1 = "folder";
            case 169:
              handler = -1;
              r16 = r5;
              step = H.next(r2); if (step) { r16 = step.value; } else { r2 = r16 = void 0; };
              r17 = r2;
              if (r17 === r10) { block = 408; continue; }
              handler = 401;
              r14 = r16;
              if (!r16) { block = 396; continue; }
              r16 = r14;
              if (!(typeof r16 === "object")) { block = 396; continue; }
              r16 = r14;
              r13 = r16.path;
              r16 = r16.name;
              r12 = r16;
              if (!(typeof r16 === "string")) { block = 236; continue; }
              r16 = r12;
              if (r16) { block = 264; continue; }
            case 236:
              handler = 401;
              r17 = r13;
              r16 = r9;
              if (!(typeof r17 === "string")) { block = 262; continue; }
              r18 = r15[5];
              r17 = r13;
              r16 = Reflect.apply(r18, r10, [r17]);
            case 262:
              handler = 401;
              block = 267; continue;
            case 264:
              handler = 401;
              r16 = r12;
            case 267:
              handler = 401;
              r11 = r16;
              if (r16) { block = 275; continue; }
              block = 169; continue;
            case 275:
              handler = 401;
              if (!r8) { block = 308; continue; }
              r17 = r11;
              r16 = r17.toLowerCase;
              r17 = Reflect.apply(r16, r17, []);
              r16 = r17.includes;
              r16 = Reflect.apply(r16, r17, [r8]);
              if (r16) { block = 308; continue; }
              block = 169; continue;
            case 308:
              handler = 401;
              r16 = r14;
              r19 = r16.kind;
              r17 = r0.push;
              r16 = {path: null, kind: null};
              r20 = r11;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r9, [r7, r20]);
              r16.path = r18;
              r18 = r3;
              if (!(r19 === r1)) { block = 361; continue; }
              r18 = r4;
            case 361:
              handler = 401;
              r16.kind = r18;
              r16 = Reflect.apply(r17, r0, [r16]);
              r17 = r0.length;
              r16 = r15[2];
              if (r17 >= r16) { block = 388; continue; }
              block = 169; continue;
            case 388:
              handler = -1;
              r16 = r2;
              H.close(r16, false);
              block = 408; continue;
            case 396:
              handler = 401;
              block = 169; continue;
            case 401:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 408:
              handler = -1;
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

  // F12305 · normalizeFileReferences
  function make12305(env) {
    return H.capture(function normalizeFileReferences(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r1 = arg1;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 41; continue; }
              return r0;
            case 41:
              handler = -1;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "directory";
              r1 = "file";
            case 55:
              handler = -1;
              r10 = r4;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r5) { block = 208; continue; }
              handler = 201;
              r8 = r10;
              if (!r10) { block = 196; continue; }
              r10 = r8;
              if (!(typeof r10 === "object")) { block = 196; continue; }
              r11 = r8;
              r10 = r11.path;
              r7 = r10;
              r6 = r11.kind;
              if (!(typeof r10 === "string")) { block = 191; continue; }
              r10 = r7;
              if (!r10) { block = 191; continue; }
              r10 = r6;
              if (r10 === r1) { block = 133; continue; }
              r10 = r6;
              if (!(r10 === r3)) { block = 186; continue; }
            case 133:
              handler = 201;
              r11 = r0.push;
              r10 = {path: null, kind: null};
              r12 = r7;
              r10.path = r12;
              r12 = r6;
              r10.kind = r12;
              r10 = Reflect.apply(r11, r0, [r10]);
              r11 = r0.length;
              r10 = r9[2];
              if (r11 >= r10) { block = 178; continue; }
              block = 55; continue;
            case 178:
              handler = -1;
              r10 = r2;
              H.close(r10, false);
              block = 208; continue;
            case 186:
              handler = 201;
              block = 55; continue;
            case 191:
              handler = 201;
              block = 55; continue;
            case 196:
              handler = 201;
              block = 55; continue;
            case 201:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 208:
              handler = -1;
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

  // F12306 · normalizeSessionReferences
  function make12306(env) {
    return H.capture(function normalizeSessionReferences(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r1 = arg1;
              r5 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 47; continue; }
              return r0;
            case 47:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
            case 53:
              handler = -1;
              r13 = r3;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r5) { block = 368; continue; }
              handler = 361;
              r11 = r13;
              if (!r13) { block = 356; continue; }
              r13 = r11;
              if (!(typeof r13 === "object")) { block = 356; continue; }
              r14 = r11;
              r13 = r14.sessionId;
              r10 = r13;
              r9 = r14.mention;
              if (!(typeof r13 === "string")) { block = 351; continue; }
              r13 = r10;
              if (!r13) { block = 351; continue; }
              r13 = r9;
              if (!(typeof r13 === "string")) { block = 346; continue; }
              r13 = r9;
              if (!r13) { block = 346; continue; }
              r13 = r11;
              r15 = r13.label;
              r8 = r15;
              r7 = r13.cwd;
              r6 = r13.createdAt;
              r14 = r0.push;
              r13 = {sessionId: null, mention: null, label: null};
              r16 = r10;
              r13.sessionId = r16;
              r16 = r9;
              r13.mention = r16;
              if (!(typeof r15 === "string")) { block = 210; continue; }
              r15 = r8;
              if (r15) { block = 215; continue; }
            case 210:
              handler = 361;
              r15 = r10;
              block = 218; continue;
            case 215:
              handler = 361;
              r15 = r8;
            case 218:
              handler = 361;
              r13.label = r15;
              r15 = r7;
              if (!(typeof r15 === "string")) { block = 239; continue; }
              r15 = r7;
              if (r15) { block = 243; continue; }
            case 239:
              handler = 361;
              r15 = {};
              block = 259; continue;
            case 243:
              handler = 361;
              r16 = {cwd: null};
              r17 = r7;
              r16.cwd = r17;
              r15 = r16;
            case 259:
              handler = 361;
              r20 = r13;
              r19 = r15;
              r15 = H.spread(r20, r19);
              r16 = r6;
              r15 = 0;
              if (!(typeof r16 === "number")) { block = 309; continue; }
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r16 = r6;
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = 0;
              if (!r16) { block = 309; continue; }
              r15 = r6;
            case 309:
              handler = 361;
              H.own(r13, "createdAt", r15);
              r13 = Reflect.apply(r14, r0, [r13]);
              r14 = r0.length;
              r13 = r12[2];
              if (r14 >= r13) { block = 338; continue; }
              block = 53; continue;
            case 338:
              handler = -1;
              r13 = r2;
              H.close(r13, false);
              block = 368; continue;
            case 346:
              handler = 361;
              block = 53; continue;
            case 351:
              handler = 361;
              block = 53; continue;
            case 356:
              handler = 361;
              block = 53; continue;
            case 361:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 368:
              handler = -1;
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

  // F12307 · sourceMentionText
  function make12307(env) {
    return H.capture(function sourceMentionText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F23654
  function make23654(env) {
    return H.capture(function fn23654(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r4 = r2.kind;
        r3 = "directory";
        r1 = r4 === r3;
      }
      if (r1) {
        r1 = r2.path;
      }
      return r1;
    }, env);
  }

  // F23655
  function make23655(env) {
    return H.capture(function fn23655(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r4 = r2.kind;
        r3 = "file";
        r1 = r4 === r3;
      }
      if (r1) {
        r1 = r2.path;
      }
      return r1;
    }, env);
  }

  // F23656
  function make23656(env) {
    return H.capture(function fn23656(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = r1;
      if (r0) {
        r0 = r1.sessionId;
      }
      if (r0) {
        r0 = r1.mention;
      }
      return r0;
    }, env);
  }

  // F23657 · pushHeader
  function make23657(env) {
    return H.capture(function pushHeader(arg1) {
      const value = env[0];
      const get_push = value.push;
      const value2 = {key: null, type: "header", label: null};
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "header:", [arg1]);
      value2.key = value3;
      value2.label = arg1;
      return Reflect.apply(get_push, value, [value2]);
    }, env);
  }

  // F23658 · pushFile
  function make23658(env) {
    return H.capture(function pushFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = arg1;
      r2 = env;
      r4 = r2[0];
      r3 = r4.push;
      r2 = {key: null, type: null, label: null, hint: null, item: null};
      r10 = r6.kind;
      r9 = r6.path;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r8 = r5.concat;
      r7 = ":";
      r5 = "file:";
      r5 = Reflect.apply(r8, r5, [r10, r7, r9]);
      r2.key = r5;
      r5 = arg2;
      r2.type = r5;
      r5 = r6.path;
      r2.label = r5;
      r9 = r6.path;
      r8 = r9.replace;
      r7 = "";
      r5 = new RegExp("\\/+$", "");
      r9 = Reflect.apply(r8, r9, [r5, r7]);
      r7 = r9.lastIndexOf;
      r5 = "/";
      r7 = Reflect.apply(r7, r9, [r5]);
      r0 = 0;
      r5 = r9;
      if (!(!(r7 >= r0))) {
        r8 = r9.slice;
        r0 = 1;
        r7 = r7 + r0;
        r5 = Reflect.apply(r8, r9, [r7]);
      }
      r2.hint = r5;
      r5 = {domain: "file", path: null, kind: null};
      r7 = r6.path;
      r5.path = r7;
      r6 = r6.kind;
      r5.kind = r6;
      r2.item = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23659
  function make23659(env) {
    return H.capture(function fn23659(arg1) {
      const get_type = arg1.type;
      return get_type !== "header";
    }, env);
  }

  return make1783(void 0);
};
