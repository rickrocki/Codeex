// Metro 3000 · canSaveBookmarksToPhone
module.exports = function(H) {
  // F3001
  function make3001(env) {
    return H.capture(function module3000(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make19137(scope);
      scope[5] = make19138(scope);
      scope[6] = make19140(scope);
      scope[7] = make19142(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canSaveBookmarksToPhone = make19136(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make19143(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "exportBookmarksBackup", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make19144(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "restoreBookmarksBackup", value3]);
      exports.saveBookmarksToPhone = make19139(scope);
      exports.shareBookmarksToOtherApp = make19141(scope);
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      const get_default = imported.default;
      const value5 = dependencies[2];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value6;
      const value7 = dependencies[1];
      const imported3 = metroRequire(value7);
      const get_default2 = imported3.default;
      const value8 = dependencies[3];
      const imported4 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value9;
      return void 0;
    }, env);
  }

  // F19136 · canSaveBookmarksToPhone
  function make19136(env) {
    return H.capture(function canSaveBookmarksToPhone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[4];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.canSaveLocalFilesFromPath;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r2 = r2[4];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.canSaveLocalFiles;
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F19137 · withBackup
  function make19137(env) {
    return H.capture(function withBackup(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F19138 · _withBackup
  function make19138(env) {
    return H.capture(function _withBackup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30240(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F19139 · saveBookmarksToPhone
  function make19139(env) {
    return H.capture(function saveBookmarksToPhone(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F19140 · _saveBookmarksToPhone
  function make19140(env) {
    return H.capture(function _saveBookmarksToPhone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30241(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F19141 · shareBookmarksToOtherApp
  function make19141(env) {
    return H.capture(function shareBookmarksToOtherApp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F19142 · _shareBookmarksToOtherApp
  function make19142(env) {
    return H.capture(function _shareBookmarksToOtherApp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30242(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F19143 · get
  function make19143(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.exportBookmarksBackup;
    }, env);
  }

  // F19144 · get
  function make19144(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.restoreBookmarksBackup;
    }, env);
  }

  // F30240
  function make30240(env) {
    return H.capture(function fn30240(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make35765(scope));
    }, env);
  }

  // F30241
  function make30241(env) {
    return H.capture(function fn30241(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make35766(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F30242
  function make30242(env) {
    return H.capture(function fn30242(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make35767(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F35765 · ?anon_0_
  function make35765(env) {
    return H.capture(function fn35765(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1185; continue; }
              r0 = arg2;
              r3 = arg1;
              r25 = r2;
              r7 = 3;
              r24 = 0;
              r23 = env.p;
              r22 = void 0;
              r21 = "bookmarks.export.title";
              r20 = "bookmarks.export.hint";
              r19 = "sessions.untitled";
              r18 = "bookmarks.export.savedAt";
              r17 = "bookmarks.export.content";
              r16 = "bookmarks.export.note";
              r15 = "bookmarks.export.tags";
              r14 = "bookmarks.export.attachments";
              r13 = "bookmarks.export.legacy";
              r12 = "bookmarks.source";
              r5 = 1;
              r11 = 4;
              r10 = "/";
              r9 = 5;
              r8 = 6;
              if (r25 === r7) { block = 1151; continue; }
            case 102:
              handler = 1116;
              r2 = r4;
              r1[11] = r4;
              r25 = r1[10];
              if (r24 === r25) { block = 816; continue; }
              if (r5 === r25) { block = 668; continue; }
              if (r4 === r25) { block = 550; continue; }
              if (r7 === r25) { block = 508; continue; }
              if (r11 === r25) { block = 270; continue; }
              if (r9 === r25) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r26 = r1[4];
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 183:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 202:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 211:
              handler = 1116;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r26 = r1[4];
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 242:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 261:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 270:
              handler = 1116;
              if (r3 === r5) { block = 499; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 392; continue; }
              r1[8] = r24;
              r25 = r1[6];
              r26 = r1[7];
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[6];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.discardBookmarkFiles;
              r27 = r25[2];
              r28 = r27.path;
              r27 = r28.slice;
              r25 = r25[2];
              r29 = r25.path;
              r25 = r29.lastIndexOf;
              r25 = Reflect.apply(r25, r29, [r10]);
              r25 = Reflect.apply(r27, r28, [r24, r25]);
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 392:
              handler = 1116;
              r1[8] = r24;
              r25 = r1[6];
              r26 = r1[7];
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[6];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.discardBookmarkFiles;
              r27 = r25[2];
              r28 = r27.path;
              r27 = r28.slice;
              r25 = r25[2];
              r29 = r25.path;
              r25 = r29.lastIndexOf;
              r25 = Reflect.apply(r25, r29, [r10]);
              r25 = Reflect.apply(r27, r28, [r24, r25]);
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 499:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 508:
              handler = 1116;
              if (r3 === r5) { block = 541; continue; }
              if (r3 === r4) { block = 522; continue; }
              r25 = r1[5];
              throw r25;
            case 522:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 541:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 550:
              handler = 1116;
              r25 = r1[6];
              r26 = r1[7];
              r27 = r1[9];
              r6 = r27;
              r1[5] = r27;
              r1[8] = r24;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[6];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.discardBookmarkFiles;
              r27 = r25[2];
              r28 = r27.path;
              r27 = r28.slice;
              r25 = r25[2];
              r29 = r25.path;
              r25 = r29.lastIndexOf;
              r25 = Reflect.apply(r25, r29, [r10]);
              r25 = Reflect.apply(r27, r28, [r24, r25]);
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 668:
              handler = 1116;
              if (r3 === r5) { block = 807; continue; }
              if (r3 === r4) { block = 788; continue; }
              r25 = r1[6];
              r25[2] = r0;
              r26 = r1[7];
              r1[8] = r5;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[6];
              r26 = Reflect.apply(r27, r22, [r26]);
              r27 = r26.bookmarkAbort;
              r26 = r25[1];
              r26 = r26.signal;
              r26 = Reflect.apply(r27, r22, [r26]);
              r27 = r25[0];
              r26 = r25[2];
              r26 = r26.path;
              r25 = r25[2];
              r25 = r25.fileName;
              r26 = Reflect.apply(r27, r22, [r26, r25]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 788:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 807:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 816:
              handler = 1116;
              if (r3 === r5) { block = 1107; continue; }
              if (r3 === r4) { block = 1088; continue; }
              r1[7] = r23;
              r25 = H.scope(null);
              r1[6] = r25;
              r28 = r1[0];
              r29 = r1[1];
              r26 = r1[2];
              r25[0] = r26;
              r27 = r1[3];
              r25[1] = r27;
              r25[2] = r22;
              r26 = r23[0];
              r25 = r23[1];
              r25 = r25[5];
              r25 = Reflect.apply(r26, r22, [r25]);
              r26 = r25.bookmarkListMarkdown;
              r25 = {title: null, hint: null, untitled: null, savedAt: null, content: null, note: null, tags: null, assets: null, legacy: null, source: null};
              r30 = Reflect.apply(r29, r22, [r21]);
              r25.title = r30;
              r30 = {count: null};
              r31 = r28.length;
              r30.count = r31;
              r30 = Reflect.apply(r29, r22, [r20, r30]);
              r25.hint = r30;
              r30 = Reflect.apply(r29, r22, [r19]);
              r25.untitled = r30;
              r30 = Reflect.apply(r29, r22, [r18]);
              r25.savedAt = r30;
              r30 = Reflect.apply(r29, r22, [r17]);
              r25.content = r30;
              r30 = Reflect.apply(r29, r22, [r16]);
              r25.note = r30;
              r30 = Reflect.apply(r29, r22, [r15]);
              r25.tags = r30;
              r30 = Reflect.apply(r29, r22, [r14]);
              r25.assets = r30;
              r30 = Reflect.apply(r29, r22, [r13]);
              r25.legacy = r30;
              r29 = Reflect.apply(r29, r22, [r12]);
              r25.source = r29;
              r29 = Reflect.apply(r26, r22, [r28, r25]);
              r26 = r23[0];
              r25 = r23[1];
              r25 = r25[0];
              r25 = Reflect.apply(r26, r22, [r25]);
              r26 = r25.exportBookmarksBackup;
              r25 = {fileName: "bookmarks.md", text: null};
              r25.text = r29;
              r26 = Reflect.apply(r26, r22, [r28, r27, r25]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1088:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1107:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1116:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[9] = r25;
              r25 = r1[8];
              if (r24 === r25) { block = 1142; continue; }
              r1[10] = r4;
              block = 102; continue;
            case 1142:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1151:
              handler = -1;
              if (r3 === r5) { block = 1183; continue; }
              if (r3 === r4) { block = 1171; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1171:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1183:
              handler = -1;
              throw r0;
            case 1185:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35766 · ?anon_0_
  function make35766(env) {
    return H.capture(function fn35766(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 319; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 282; continue; }
              handler = 271;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 155; continue; }
              r5 = 1;
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r11 = r7[4];
              r15 = r5[0];
              r14 = r5[1];
              r8 = void 0;
              r7 = make38008(r5);
              r13 = Reflect.apply(r7, r8, []);
              r12 = r5[2];
              r16 = void 0;
              r7 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 127:
              handler = 271;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 146:
              handler = 271;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 155:
              handler = 271;
              r5 = 1;
              if (r3 === r5) { block = 262; continue; }
              if (r3 === r4) { block = 243; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(r7);
              r1[3] = r8;
              r9 = void 0;
              r8[2] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              if (!(r7 === r9)) { block = 216; continue; }
              r7 = {};
            case 216:
              handler = 271;
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 243:
              handler = 271;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 262:
              handler = 271;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 271:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 282:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 305; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 305:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 317:
              handler = -1;
              throw r0;
            case 319:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35767 · ?anon_0_
  function make35767(env) {
    return H.capture(function fn35767(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 335; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 298; continue; }
              handler = 287;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 172; continue; }
              r5 = 1;
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 144; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r11 = r7[4];
              r10 = r5[0];
              r15 = r5[1];
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[8];
              r8 = void 0;
              r7 = Reflect.apply(r12, r8, [r7]);
              r14 = r7.shareFileToOtherApp;
              r13 = r5[2];
              r17 = void 0;
              r16 = r10;
              r7 = Reflect.apply(r11, r17, [r16, r15, r14, r13]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 144:
              handler = 287;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 163:
              handler = 287;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 172:
              handler = 287;
              r5 = 1;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r9 = void 0;
              r8[2] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              if (!(r7 === r9)) { block = 232; continue; }
              r7 = {};
            case 232:
              handler = 287;
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 259:
              handler = 287;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 278:
              handler = 287;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 287:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 298:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 321; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 321:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 333:
              handler = -1;
              throw r0;
            case 335:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38008
  function make38008(env) {
    return H.capture(function fn38008() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38795(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38796(scope);
    }, env);
  }

  // F38795
  function make38795(env) {
    return H.capture(function fn38795(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make39156(scope));
    }, env);
  }

  // F38796
  function make38796(env) {
    return H.capture(function fn38796(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F39156 · ?anon_0_
  function make39156(env) {
    return H.capture(function fn39156(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 694; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 657; continue; }
              handler = 646;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 416; continue; }
              r5 = 1;
              if (r5 === r7) { block = 223; continue; }
              if (r3 === r5) { block = 214; continue; }
              if (r3 === r4) { block = 195; continue; }
              r7 = r1[3];
              r9 = r1[4];
              r7[2] = r0;
              r8 = r9.p.p;
              r12 = r8[0];
              r10 = r8[1];
              r11 = r10[6];
              r10 = void 0;
              r11 = Reflect.apply(r12, r10, [r11]);
              r11 = r11.bookmarkAbort;
              r9 = r9.p;
              r9 = r9[2];
              r9 = r9.signal;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.saveLocalFile;
              r8 = r7[1];
              r7 = r7[2];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 195:
              handler = 646;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 214:
              handler = 646;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 223:
              handler = 646;
              if (r3 === r5) { block = 407; continue; }
              if (r3 === r4) { block = 388; continue; }
              r9 = r1[2];
              r7 = r0.size;
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, [r7]);
              r7 = 4194304;
              if (r9 > r7) { block = 336; continue; }
              r7 = r1[3];
              r9 = r1[4];
              r9 = r9.p.p;
              r9 = r9[3];
              r9 = r9.default;
              r11 = r9.fs;
              r10 = r11.readFile;
              r9 = r7[0];
              r7 = "base64";
              r7 = Reflect.apply(r10, r11, [r9, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 336:
              handler = 646;
              r5 = r1[4];
              r5 = r5.p.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[7];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r14 = "nativeErr.picker.unsupportedSave";
              r15 = r7;
              r5 = Reflect.construct(r8, [r14]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 388:
              handler = 646;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 407:
              handler = 646;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 416:
              handler = 646;
              r10 = 1;
              if (r3 === r10) { block = 637; continue; }
              if (r3 === r4) { block = 618; continue; }
              r5 = env.p;
              r1[4] = r5;
              r11 = H.scope(null);
              r1[3] = r11;
              r9 = r1[0];
              r11[0] = r9;
              r8 = r1[1];
              r11[1] = r8;
              r7 = void 0;
              r11[2] = r7;
              r5 = r5.p.p;
              r12 = r5[0];
              r11 = r5[1];
              r11 = r11[4];
              r11 = Reflect.apply(r12, r7, [r11]);
              r11 = r11.canSaveLocalFilesFromPath;
              r11 = Reflect.apply(r11, r7, []);
              if (r11) { block = 570; continue; }
              r11 = globalThis;
              r11 = H.globalValue("Number");
              r1[2] = r11;
              r11 = r5[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.stat;
              r11 = Reflect.apply(r11, r12, [r9]);
              r1[5] = r10;
              r2 = r10;
              r1[6] = r10;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 570:
              handler = 646;
              r10 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r5 = Reflect.apply(r10, r7, [r5]);
              r5 = r5.saveLocalFileFromPath;
              r7 = Reflect.apply(r5, r7, [r8, r9]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 618:
              handler = 646;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 637:
              handler = 646;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 646:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 657:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 692; continue; }
              if (r3 === r4) { block = 680; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 680:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 692:
              handler = -1;
              throw r0;
            case 694:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3001(void 0);
};
