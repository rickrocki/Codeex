// Metro 2999 · bookmarkKind
module.exports = function(H) {
  // F3000
  function make3000(env) {
    return H.capture(function module2999(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make19134(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bookmarkKind = make19133(void 0);
      exports.bookmarkListMarkdown = make19135(scope);
      exports.filterBookmarks = make19132(scope);
      return void 0;
    }, env);
  }

  // F19132 · filterBookmarks
  function make19132(env) {
    return H.capture(function filterBookmarks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "all";
      }
      r1 = H.scope(env);
      r3 = arg1;
      r5 = arg2;
      r1[0] = r4;
      r1[1] = r0;
      r2 = r5.trim;
      r5 = Reflect.apply(r2, r5, []);
      r2 = r5.toLocaleLowerCase;
      r2 = Reflect.apply(r2, r5, []);
      r1[1] = r2;
      if (!(r2)) {
        r2 = "all";
        if (!(!(r4 === r2))) {
          return r3;
        }
      }
      r2 = r3.filter;
      r1 = make30236(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F19133 · bookmarkKind
  function make19133(env) {
    return H.capture(function bookmarkKind(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r1 = r1.kind;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "text";
      }
      return r1;
    }, env);
  }

  // F19134 · markdownText
  function make19134(env) {
    return H.capture(function markdownText(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("&", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "&amp;"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("([\\\\`*_{}[\\]()<>#+.!|~-])", "g");
      return Reflect.apply(get_replace2, value2, [value3, "\\$1"]);
    }, env);
  }

  // F19135 · bookmarkListMarkdown
  function make19135(env) {
    return H.capture(function bookmarkListMarkdown(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make30238(scope);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_title = arg2.title;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "# ", [get_title]);
      const value4 = [];
      value4[0] = value3;
      value4[1] = "";
      const get_hint = arg2.hint;
      value4[2] = get_hint;
      value4[3] = "";
      const get_flatMap = value2.flatMap;
      const value5 = make30239(void 0);
      const value6 = Reflect.apply(get_flatMap, value2, [value5]);
      H.append(value4, value6, 4);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, ["\n"]);
    }, env);
  }

  // F30235
  function make30235(env) {
    return H.capture(function fn30235(arg1) {
      return arg1.name;
    }, env);
  }

  // F30236
  function make30236(env) {
    return H.capture(function fn30236(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = arg1;
      r7 = r4[0];
      r3 = "all";
      r3 = r7 === r3;
      if (!(r3)) {
        r6 = r5.kind;
        r2 = null;
        if (!(!(r6 == r2))) {
          r6 = "text";
        }
        r3 = r6 === r7;
      }
      if (r3) {
        r7 = r4[1];
        r4 = !r7;
        if (r7) {
          r6 = r5.sessionTitle;
          r8 = [];
          r8[0] = r6;
          r6 = r5.deviceName;
          r8[1] = r6;
          r6 = r5.deviceId;
          r8[2] = r6;
          r6 = r5.sessionId;
          r8[3] = r6;
          r6 = r5.messageId;
          r8[4] = r6;
          r6 = r5.title;
          r8[5] = r6;
          r6 = r5.note;
          r8[6] = r6;
          r6 = r5.tags;
          r2 = null;
          if (!(!(r6 == r2))) {
            r6 = [];
          }
          r10 = 7;
          r12 = r8;
          r11 = r6;
          r1 = H.append(r12, r11, r10);
          r6 = r5.text;
          H.own(r8, r1, r6, true);
          r9 = r5.assets;
          if (!(!(r9 == r2))) {
            r9 = [];
          }
          r0 = 1;
          r10 = r1 + r0;
          r6 = r9.map;
          r2 = void 0;
          r5 = make30235(r2);
          r11 = Reflect.apply(r6, r9, [r5]);
          r12 = r8;
          r0 = H.append(r12, r11, r10);
          r6 = r8.filter;
          r5 = globalThis;
          r5 = H.globalValue("Boolean");
          r8 = Reflect.apply(r6, r8, [r5]);
          r6 = r8.join;
          r5 = "\n";
          r6 = Reflect.apply(r6, r8, [r5]);
          r5 = r6.toLocaleLowerCase;
          r6 = Reflect.apply(r5, r6, []);
          r5 = r6.includes;
          r4 = Reflect.apply(r5, r6, [r7]);
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F30237
  function make30237(env) {
    return H.capture(function fn30237(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(null);
      r1 = arg2;
      r2[0] = r1;
      r1 = env;
      r1 = r1[0];
      r4 = r1.assets;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = [];
      }
      r1 = arg1;
      r3 = r4.find;
      r2 = make35763(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (r2) {
        r3 = globalThis;
        r3 = H.globalValue("encodeURI");
        r2 = r2.relativePath;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F30238
  function make30238(env) {
    return H.capture(function fn30238(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r10 = arg1;
      r7 = r10.title;
      if (!(r7)) {
        r7 = r10.sessionTitle;
      }
      r11 = env;
      if (!(r7)) {
        r5 = r11[0];
        r7 = r5.untitled;
      }
      r6 = r7.replace;
      r20 = "&amp;";
      r5 = new RegExp("&", "g");
      r7 = Reflect.apply(r6, r7, [r5, r20]);
      r6 = r7.replace;
      r19 = "\\$1";
      r5 = new RegExp("([\\\\`*_{}[\\]()<>#+.!|~-])", "g");
      r15 = Reflect.apply(r6, r7, [r5, r19]);
      r8 = r10.text;
      r5 = H.scope(null);
      r5[0] = r10;
      r7 = r8.replace;
      r6 = make30237(r5);
      r5 = new RegExp("bookmark-asset:([^\\s)\\]}>\"']+)", "g");
      r8 = Reflect.apply(r7, r8, [r5, r6]);
      r7 = r10.format;
      r5 = "markdown";
      r6 = r8;
      if (!(r7 === r5)) {
        r7 = r8.replace;
        r5 = new RegExp("&", "g");
        r8 = Reflect.apply(r7, r8, [r5, r20]);
        r7 = r8.replace;
        r5 = new RegExp("([\\\\`*_{}[\\]()<>#+.!|~-])", "g");
        r9 = Reflect.apply(r7, r8, [r5, r19]);
        r8 = r9.replace;
        r7 = "\n> ";
        r5 = new RegExp("\\r?\\n", "g");
        r8 = Reflect.apply(r8, r9, [r5, r7]);
        r5 = globalThis;
        r5 = H.globalValue("HermesInternal");
        r7 = r5.concat;
        r5 = "> ";
        r6 = Reflect.apply(r7, r5, [r8]);
      }
      r7 = r10.assets;
      r3 = null;
      r4 = r7 == r3;
      r2 = void 0;
      r5 = void 0;
      if (!(r4)) {
        r5 = r7.length;
      }
      if (!(r5)) {
        r5 = [];
      } else {
        r7 = r11[0];
        r8 = r7.assets;
        if (!(r8)) {
          r8 = [];
        } else {
          r12 = r7.assets;
          r7 = globalThis;
          r7 = H.globalValue("HermesInternal");
          r9 = r7.concat;
          r7 = "### ";
          r9 = Reflect.apply(r9, r7, [r12]);
          r7 = [];
          r7[0] = r9;
          r8 = r7;
        }
        r7 = [""];
        r22 = 1;
        r24 = r7;
        r23 = r8;
        r22 = H.append(r24, r23, r22);
        r12 = r10.assets;
        r9 = r12.map;
        r8 = make35764(r2);
        r23 = Reflect.apply(r9, r12, [r8]);
        r24 = r7;
        r0 = H.append(r24, r23, r22);
        r5 = r7;
      }
      r7 = arg2;
      r14 = env.p;
      r1 = 1;
      r13 = r7 + r1;
      r9 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r12 = r7.concat;
      r8 = ". ";
      r7 = "## ";
      r8 = Reflect.apply(r12, r7, [r13, r8, r15]);
      r7 = [];
      r7[0] = r8;
      r8 = "";
      r7[1] = r8;
      r12 = r11[0];
      r15 = r12.savedAt;
      r13 = r14[0];
      r11 = r14[1];
      r11 = r11[0];
      r11 = Reflect.apply(r13, r2, [r11]);
      r13 = r11.bookmarkStamp;
      r11 = r10.createdAt;
      r13 = Reflect.apply(r13, r2, [r11]);
      r11 = H.globalValue("HermesInternal");
      r11 = r11.concat;
      r17 = "：";
      r13 = Reflect.apply(r11, r8, [r15, r17, r13]);
      r11 = [];
      r11[0] = r13;
      r15 = r10.title;
      r13 = r8;
      if (r15) {
        r15 = r12.content;
        r13 = r8;
        if (r15) {
          r18 = r12.content;
          r21 = r10.title;
          r16 = r21.replace;
          r15 = new RegExp("&", "g");
          r21 = Reflect.apply(r16, r21, [r15, r20]);
          r16 = r21.replace;
          r15 = new RegExp("([\\\\`*_{}[\\]()<>#+.!|~-])", "g");
          r16 = Reflect.apply(r16, r21, [r15, r19]);
          r15 = H.globalValue("HermesInternal");
          r15 = r15.concat;
          r13 = Reflect.apply(r15, r8, [r18, r17, r16]);
        }
      }
      r11[1] = r13;
      r15 = r10.note;
      r13 = r8;
      if (r15) {
        r15 = r12.note;
        r18 = r8;
        if (r15) {
          r16 = r12.note;
          r15 = H.globalValue("HermesInternal");
          r15 = r15.concat;
          r18 = Reflect.apply(r15, r8, [r16, r17]);
        }
        r21 = r10.note;
        r16 = r21.replace;
        r15 = new RegExp("&", "g");
        r21 = Reflect.apply(r16, r21, [r15, r20]);
        r16 = r21.replace;
        r15 = new RegExp("([\\\\`*_{}[\\]()<>#+.!|~-])", "g");
        r16 = Reflect.apply(r16, r21, [r15, r19]);
        r15 = H.globalValue("HermesInternal");
        r15 = r15.concat;
        r13 = Reflect.apply(r15, r8, [r18, r16]);
      }
      r11[2] = r13;
      r13 = r10.tags;
      r3 = r13 == r3;
      r15 = void 0;
      if (!(r3)) {
        r15 = r13.length;
      }
      r13 = r8;
      if (r15) {
        r15 = r12.tags;
        r16 = r8;
        if (r15) {
          r18 = r12.tags;
          r15 = H.globalValue("HermesInternal");
          r15 = r15.concat;
          r16 = Reflect.apply(r15, r8, [r18, r17]);
        }
        r18 = r10.tags;
        r15 = r18.map;
        r14 = r14[2];
        r18 = Reflect.apply(r15, r18, [r14]);
        r15 = r18.join;
        r14 = ", ";
        r15 = Reflect.apply(r15, r18, [r14]);
        r14 = H.globalValue("HermesInternal");
        r14 = r14.concat;
        r13 = Reflect.apply(r14, r8, [r16, r15]);
      }
      r11[3] = r13;
      r14 = r12.source;
      r13 = r8;
      if (r14) {
        r16 = r12.source;
        r14 = r10.deviceName;
        if (!(r14)) {
          r14 = r10.deviceId;
        }
        r18 = [];
        r18[0] = r14;
        r14 = r10.sessionTitle;
        if (!(r14)) {
          r14 = r10.sessionId;
        }
        r18[1] = r14;
        r14 = r10.role;
        r18[2] = r14;
        r15 = r18.filter;
        r14 = H.globalValue("Boolean");
        r18 = Reflect.apply(r15, r18, [r14]);
        r15 = r18.join;
        r14 = " · ";
        r18 = Reflect.apply(r15, r18, [r14]);
        r15 = r18.replace;
        r14 = new RegExp("&", "g");
        r18 = Reflect.apply(r15, r18, [r14, r20]);
        r15 = r18.replace;
        r14 = new RegExp("([\\\\`*_{}[\\]()<>#+.!|~-])", "g");
        r15 = Reflect.apply(r15, r18, [r14, r19]);
        r14 = H.globalValue("HermesInternal");
        r14 = r14.concat;
        r13 = Reflect.apply(r14, r8, [r16, r17, r15]);
      }
      r11[4] = r13;
      r13 = r10.legacyExcerpt;
      r10 = r8;
      if (r13) {
        r13 = r12.legacy;
        r10 = r8;
        if (r13) {
          r10 = r12.legacy;
        }
      }
      r11[5] = r10;
      r10 = r11.filter;
      r9 = H.globalValue("Boolean");
      r23 = Reflect.apply(r10, r11, [r9]);
      r22 = 2;
      r24 = r7;
      r0 = H.append(r24, r23, r22);
      H.own(r7, r0, r8, true);
      r0 = r0 + r1;
      H.own(r7, r0, r6, true);
      r22 = r0 + r1;
      r24 = r7;
      r23 = r5;
      r0 = H.append(r24, r23, r22);
      r6 = r7.join;
      r5 = "\n";
      r5 = Reflect.apply(r6, r7, [r5]);
      return r5;
    }, env);
  }

  // F30239
  function make30239(env) {
    return H.capture(function fn30239(arg1) {
      const value = [];
      value[0] = arg1;
      value[1] = "";
      return value;
    }, env);
  }

  // F35763
  function make35763(env) {
    return H.capture(function fn35763(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F35764
  function make35764(env) {
    return H.capture(function fn35764(arg1) {
      const get_name = arg1.name;
      const get_replace = get_name.replace;
      const value = new RegExp("&", "g");
      const value2 = Reflect.apply(get_replace, get_name, [value, "&amp;"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("([\\\\`*_{}[\\]()<>#+.!|~-])", "g");
      const value4 = Reflect.apply(get_replace2, value2, [value3, "\\$1"]);
      const global_encodeURI = H.globalValue("encodeURI");
      const get_relativePath = arg1.relativePath;
      const value5 = global_encodeURI(get_relativePath);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "- [", [value4, "](<", value5, ">)"]);
    }, env);
  }

  return make3000(void 0);
};
