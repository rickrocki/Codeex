// Metro 1722 · parseBookmarkEntries
module.exports = function(H) {
  // F1723
  function make1723(env) {
    return H.capture(function module1722(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[15] = make11871(scope);
      scope[16] = make11872(scope);
      const fn_parseBookmarkEntries = make11873(scope);
      scope[17] = fn_parseBookmarkEntries;
      scope[18] = make11874(scope);
      scope[19] = make11875(scope);
      const fn_ensureBookmarksLoaded = make11876(scope);
      scope[20] = fn_ensureBookmarksLoaded;
      scope[21] = make11883(scope);
      scope[22] = make11884(scope);
      scope[23] = make11885(scope);
      scope[24] = make11887(scope);
      scope[25] = make11889(scope);
      const fn_removeBookmarks = make11890(scope);
      scope[26] = fn_removeBookmarks;
      scope[27] = make11891(scope);
      scope[28] = make11893(scope);
      scope[29] = make11895(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make11896(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "BOOKMARK_EXCERPT_CHARS", value2]);
      exports.addBookmark = make11886(scope);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11897(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "bookmarkExcerpt", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11898(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "bookmarkIdOf", value4]);
      exports.bookmarksLoadFailed = make11877(scope);
      exports.bookmarksLoadState = make11878(scope);
      exports.ensureBookmarksLoaded = fn_ensureBookmarksLoaded;
      exports.getBookmarks = make11881(scope);
      exports.importBookmarks = make11894(scope);
      exports.parseBookmarkEntries = fn_parseBookmarkEntries;
      exports.removeBookmark = make11888(scope);
      exports.removeBookmarks = fn_removeBookmarks;
      exports.retryBookmarks = make11879(scope);
      exports.setDemoBookmarks = make11880(scope);
      exports.subscribeBookmarks = make11882(scope);
      exports.updateBookmark = make11892(scope);
      const value5 = dependencies[1];
      const imported = metroRequire(value5);
      const get_default = imported.default;
      const value6 = dependencies[2];
      const imported2 = metroRequire(value6);
      const value7 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value7;
      const value8 = dependencies[1];
      const imported3 = metroRequire(value8);
      const get_default2 = imported3.default;
      const value9 = dependencies[3];
      const imported4 = metroRequire(value9);
      const value10 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value10;
      const value11 = dependencies[1];
      const imported5 = metroRequire(value11);
      const get_default3 = imported5.default;
      const value12 = dependencies[4];
      const imported6 = metroRequire(value12);
      const value13 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value13;
      scope[5] = "dsh.mobile.bookmarks.v1";
      scope[6] = "dsh-bookmarks-v2-index";
      scope[7] = null;
      scope[8] = null;
      scope[9] = false;
      scope[10] = null;
      const global_Set = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[11] = value15;
      const value16 = [];
      scope[12] = value16;
      scope[13] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value17 = Reflect.apply(get_resolve, global_Promise, []);
      scope[14] = value17;
      return void 0;
    }, env);
  }

  // F11871 · notify
  function make11871(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[11];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F11872 · isEntry
  function make11872(env) {
    return H.capture(function isEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      if (r6) {
        if (!(!(typeof r6 === "object"))) {
          r3 = r6.id;
          r2 = typeof r3 === "string";
          if (!(!(typeof r3 === "string"))) {
            r3 = r6.id;
            r3 = r3.length;
            r0 = 0;
            r2 = r3 > r0;
          }
          if (r2) {
            r3 = r6.deviceId;
            r2 = typeof r3 === "string";
          }
          if (r2) {
            r3 = r6.sessionId;
            r2 = typeof r3 === "string";
          }
          if (r2) {
            r3 = r6.messageId;
            r2 = typeof r3 === "string";
          }
          if (r2) {
            r3 = r6.text;
            r2 = typeof r3 === "string";
          }
          if (r2) {
            r3 = r6.createdAt;
            r2 = typeof r3 === "number";
          }
          if (r2) {
            r3 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r3 = r6.createdAt;
            r2 = Reflect.apply(r4, r5, [r3]);
          }
          if (r2) {
            r3 = r6.kind;
            r1 = null;
            r3 = r3 == r1;
            if (!(r3)) {
              r7 = ["text", "message", "image", "file"];
              r5 = r7.includes;
              r4 = r6.kind;
              r3 = Reflect.apply(r5, r7, [r4]);
            }
            r2 = r3;
          }
          if (r2) {
            r3 = r6.assets;
            r1 = null;
            r3 = r3 == r1;
            if (!(r3)) {
              r4 = globalThis;
              r7 = H.globalValue("Array");
              r5 = r7.isArray;
              r4 = r6.assets;
              r4 = Reflect.apply(r5, r7, [r4]);
              if (r4) {
                r5 = env;
                r7 = r6.assets;
                r6 = r7.every;
                r5 = make23406(r5);
                r4 = Reflect.apply(r6, r7, [r5]);
              }
              r3 = r4;
            }
            r2 = r3;
          }
          return r2;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F11873 · parseBookmarkEntries
  function make11873(env) {
    return H.capture(function parseBookmarkEntries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = globalThis;
            r4 = H.globalValue("Array");
            r1 = r4.isArray;
            r1 = Reflect.apply(r1, r4, [r3]);
            if (!r1) { block = 45; continue; }
            r1 = env;
            r4 = r3.every;
            r1 = r1[16];
            r1 = Reflect.apply(r4, r3, [r1]);
            if (r1) { block = 74; continue; }
          case 45:
            r5 = H.globalValue("Error");
            r4 = void 0;
            r6 = "Invalid bookmark list";
            r7 = r4;
            r1 = Reflect.construct(r5, [r6]);
            r1 = H.isObject(r1) ? r1 : r4;
            throw r1;
          case 74:
            r1 = H.scope(null);
            r2 = H.globalValue("Set");
            r4 = void 0;
            r7 = r4;
            r2 = Reflect.construct(r2, []);
            r2 = H.isObject(r2) ? r2 : r4;
            r1[0] = r2;
            r2 = r3.filter;
            r1 = make23407(r1);
            r3 = Reflect.apply(r2, r3, [r1]);
            r2 = r3.map;
            r0 = void 0;
            r1 = make23408(r0);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F11874 · load
  function make11874(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F11875 · _load
  function make11875(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23409(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F11876 · ensureBookmarksLoaded
  function make11876(env) {
    return H.capture(function ensureBookmarksLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[8];
      if (!(r1)) {
        r0 = r3[9];
        if (!(r0)) {
          r1 = r3[10];
          if (!(r1)) {
            r2 = r3[18];
            r0 = void 0;
            r5 = Reflect.apply(r2, r0, []);
            r4 = r5.finally;
            r2 = make23410(r3);
            r2 = Reflect.apply(r4, r5, [r2]);
            r3[10] = r2;
            r1 = r2;
          }
          return r1;
        }
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F11877 · bookmarksLoadFailed
  function make11877(env) {
    return H.capture(function bookmarksLoadFailed() {
      return env[9];
    }, env);
  }

  // F11878 · bookmarksLoadState
  function make11878(env) {
    return H.capture(function bookmarksLoadState() {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r2 = r3[13];
      r1 = "ready";
      if (!(r2)) {
        r4 = r3[8];
        r2 = r1;
        if (!(r4)) {
          r0 = r3[9];
          r3 = "loading";
          if (r0) {
            r3 = "failed";
          }
          r2 = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F11879 · retryBookmarks
  function make11879(env) {
    return H.capture(function retryBookmarks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[10];
            if (r2) { block = 103; continue; }
            r2 = r3[8];
            if (r2) { block = 103; continue; }
            r0 = false;
            r3[9] = r0;
            r2 = r3[15];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, []);
            r2 = r3[8];
            if (r2) { block = 84; continue; }
            r1 = r3[9];
            if (r1) { block = 84; continue; }
            r2 = r3[10];
            if (r2) { block = 101; continue; }
            r2 = r3[18];
            r5 = Reflect.apply(r2, r0, []);
            r4 = r5.finally;
            r2 = make23410(r3);
            r2 = Reflect.apply(r4, r5, [r2]);
            r3[10] = r2;
            block = 101; continue;
          case 84:
            r2 = globalThis;
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 101:
            return r0;
          case 103:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F11880 · setDemoBookmarks
  function make11880(env) {
    return H.capture(function setDemoBookmarks(arg1) {
      env[13] = arg1;
      const value = env[15];
      value();
      return void 0;
    }, env);
  }

  // F11881 · getBookmarks
  function make11881(env) {
    return H.capture(function getBookmarks() {
      var r0, r1, r2, r3;
      r3 = env;
      r1 = r3[13];
      if (!(r1)) {
        r2 = r3[8];
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = r3[12];
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F11882 · subscribeBookmarks
  function make11882(env) {
    return H.capture(function subscribeBookmarks(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[11];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make23411(scope);
    }, env);
  }

  // F11883 · mutate
  function make11883(env) {
    return H.capture(function mutate(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[14];
      const get_then = value.then;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23412(scope);
      const value4 = get_default(value3);
      const value5 = Reflect.apply(get_then, value, [value4]);
      const get_catch = value5.catch;
      const value6 = make23413(void 0);
      const value7 = Reflect.apply(get_catch, value5, [value6]);
      env[14] = value7;
      return value5;
    }, env);
  }

  // F11884 · publish
  function make11884(env) {
    return H.capture(function publish(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F11885 · _publish
  function make11885(env) {
    return H.capture(function _publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23414(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F11886 · addBookmark
  function make11886(env) {
    return H.capture(function addBookmark(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F11887 · _addBookmark
  function make11887(env) {
    return H.capture(function _addBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23416(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F11888 · removeBookmark
  function make11888(env) {
    return H.capture(function removeBookmark(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F11889 · _removeBookmark
  function make11889(env) {
    return H.capture(function _removeBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23417(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F11890 · removeBookmarks
  function make11890(env) {
    return H.capture(function removeBookmarks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F11891 · _removeBookmarks
  function make11891(env) {
    return H.capture(function _removeBookmarks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23418(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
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

  // F11892 · updateBookmark
  function make11892(env) {
    return H.capture(function updateBookmark(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F11893 · _updateBookmark
  function make11893(env) {
    return H.capture(function _updateBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23419(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F11894 · importBookmarks
  function make11894(env) {
    return H.capture(function importBookmarks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F11895 · _importBookmarks
  function make11895(env) {
    return H.capture(function _importBookmarks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23420(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F11896 · get
  function make11896(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.BOOKMARK_EXCERPT_CHARS;
    }, env);
  }

  // F11897 · get
  function make11897(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.bookmarkExcerpt;
    }, env);
  }

  // F11898 · get
  function make11898(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.bookmarkIdOf;
    }, env);
  }

  // F23406
  function make23406(env) {
    return H.capture(function fn23406(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r1 = null;
      r2 = r4 == r1;
      r1 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r4.id;
      }
      r3 = typeof r5 === "string";
      if (!(!(typeof r5 === "string"))) {
        r5 = r4.name;
        r3 = typeof r5 === "string";
      }
      if (r3) {
        r5 = r4.mediaType;
        r3 = typeof r5 === "string";
      }
      if (r3) {
        r5 = r4.size;
        r3 = typeof r5 === "number";
      }
      if (r3) {
        r5 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r5 = r4.size;
        r3 = Reflect.apply(r6, r7, [r5]);
      }
      if (r3) {
        r5 = r4.size;
        r0 = 0;
        r3 = r5 >= r0;
      }
      if (r3) {
        r5 = env;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[5];
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.validBookmarkRelativePath;
        r4 = r4.relativePath;
        r3 = Reflect.apply(r5, r1, [r4]);
      }
      return r3;
    }, env);
  }

  // F23407
  function make23407(env) {
    return H.capture(function fn23407(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = env;
      r3 = r2[0];
      r4 = r3.has;
      r2 = r1.id;
      r2 = Reflect.apply(r4, r3, [r2]);
      if (!(r2)) {
        r2 = r3.add;
        r1 = r1.id;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F23408
  function make23408(env) {
    return H.capture(function fn23408(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.kind;
      r0 = null;
      r1 = r3;
      if (!(!(r2 == r0))) {
        r2 = {};
        r5 = r2;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r0 = true;
        H.own(r2, "legacyExcerpt", r0);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F23409
  function make23409(env) {
    return H.capture(function fn23409() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32097(scope));
    }, env);
  }

  // F23410
  function make23410(env) {
    return H.capture(function fn23410() {
      env[10] = null;
      return void 0;
    }, env);
  }

  // F23411
  function make23411(env) {
    return H.capture(function fn23411() {
      const get_p = env.p;
      const value = get_p[11];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F23412
  function make23412(env) {
    return H.capture(function fn23412() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32098(scope));
    }, env);
  }

  // F23413
  function make23413(env) {
    return H.capture(function fn23413() {
      return void 0;
    }, env);
  }

  // F23414
  function make23414(env) {
    return H.capture(function fn23414(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32099(scope));
    }, env);
  }

  // F23415
  function make23415(env) {
    return H.capture(function fn23415(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r2 = r1.name;
      r1 = env;
      r1 = r1[0];
      r4 = r1.assets;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg2;
        r3 = r4[r3];
        r1 = r3.name;
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F23416
  function make23416(env) {
    return H.capture(function fn23416(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32100(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23417
  function make23417(env) {
    return H.capture(function fn23417(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make32101(scope));
    }, env);
  }

  // F23418
  function make23418(env) {
    return H.capture(function fn23418(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make32102(scope));
    }, env);
  }

  // F23419
  function make23419(env) {
    return H.capture(function fn23419(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make32103(scope));
    }, env);
  }

  // F23420
  function make23420(env) {
    return H.capture(function fn23420(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[5] = 0;
      scope[6] = 0;
      const value3 = H.generator(make32104(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F32097 · ?anon_0_
  function make32097(env) {
    return H.capture(function fn32097() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 785; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = true;
              r14 = globalThis;
              r13 = "/";
              r12 = "";
              r11 = "utf8";
              r10 = 4;
              r9 = "Invalid bookmark index";
              r8 = false;
              if (r6 === r7) { block = 751; continue; }
            case 78:
              handler = 723;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r18 === r6) { block = 610; continue; }
              if (r5 === r6) { block = 567; continue; }
              if (r4 === r6) { block = 281; continue; }
              if (r7 === r6) { block = 154; continue; }
              if (r3 === r5) { block = 145; continue; }
              if (!(r3 === r4)) { block = 162; continue; }
              r1[2] = r18;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 145:
              handler = 723;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 154:
              handler = 723;
              if (r3 === r5) { block = 272; continue; }
              if (r3 === r4) { block = 249; continue; }
            case 162:
              handler = 723;
              r6 = r1[0];
              r19 = r1[1];
              r6[1] = r0;
              r21 = r19[17];
              r19 = r6[1];
              if (r19) { block = 191; continue; }
              r20 = [];
              block = 211; continue;
            case 191:
              handler = 723;
              r22 = H.globalValue("JSON");
              r19 = r22.parse;
              r6 = r6[1];
              r20 = Reflect.apply(r19, r22, [r6]);
            case 211:
              handler = 723;
              r19 = r1[0];
              r6 = r1[1];
              r20 = Reflect.apply(r21, r16, [r20]);
              r6[8] = r20;
              r19 = r19[0];
              r6[7] = r19;
              r6[9] = r8;
              r1[2] = r18;
              block = 579; continue;
            case 249:
              handler = 723;
              r1[2] = r18;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 272:
              handler = 723;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 281:
              handler = 723;
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 535; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r19 = r6[0];
              if (!r19) { block = 367; continue; }
              r20 = new RegExp("^indexes\\/[a-z0-9-]+\\.json$", "");
              r19 = r20.test;
              r6 = r6[0];
              r6 = Reflect.apply(r19, r20, [r6]);
              if (r6) { block = 367; continue; }
              r6 = H.globalValue("Error");
              r19 = void 0;
              r26 = r19;
              r25 = r9;
              r6 = Reflect.construct(r6, [r25]);
              r6 = H.isObject(r6) ? r6 : r19;
              throw r6;
            case 367:
              handler = 723;
              r6 = r1[0];
              r19 = r6[0];
              r21 = r1[1];
              if (r19) { block = 433; continue; }
              r19 = r21[3];
              r22 = r19.default;
              r20 = r22.getItem;
              r19 = r21[5];
              r20 = Reflect.apply(r20, r22, [r19]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 433:
              handler = 723;
              r19 = r21[4];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.readFile;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.bookmarkDirectory;
              r22 = Reflect.apply(r21, r16, []);
              r21 = r6[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r12, [r22, r13, r21]);
              r19 = Reflect.apply(r19, r20, [r6, r11]);
              r1[3] = r10;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 535:
              handler = 723;
              r1[2] = r18;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 558:
              handler = 723;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 567:
              handler = 723;
              r6 = r1[1];
              r1[2] = r18;
              r6[9] = r15;
            case 579:
              handler = 723;
              r6 = r1[1];
              r6 = r6[15];
              r6 = Reflect.apply(r6, r16, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 610:
              handler = 723;
              if (r3 === r5) { block = 714; continue; }
              if (r3 === r4) { block = 695; continue; }
              r1[1] = r17;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r16;
              r6[1] = r16;
              r1[2] = r5;
              r6 = r17[3];
              r20 = r6.default;
              r19 = r20.getItem;
              r6 = r17[6];
              r19 = Reflect.apply(r19, r20, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 695:
              handler = 723;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 714:
              handler = 723;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 723:
              handler = -1;
              r6 = caught;
              r19 = r1[2];
              if (r18 === r19) { block = 742; continue; }
              r1[3] = r5;
              block = 78; continue;
            case 742:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 751:
              handler = -1;
              if (r3 === r5) { block = 783; continue; }
              if (r3 === r4) { block = 771; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 771:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 783:
              handler = -1;
              throw r0;
            case 785:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32098 · ?anon_0_
  function make32098(env) {
    return H.capture(function fn32098() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 316; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 279; continue; }
              handler = 268;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 181; continue; }
              r5 = 1;
              if (r3 === r5) { block = 172; continue; }
              if (r3 === r4) { block = 153; continue; }
              r5 = r1[0];
              r7 = r5.p;
              r8 = r7[8];
              if (!r8) { block = 122; continue; }
              r7 = r7[9];
              if (r7) { block = 122; continue; }
              r7 = r5[0];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 122:
              handler = 268;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r9 = "Bookmark storage unavailable";
              r10 = r7;
              r5 = Reflect.construct(r8, [r9]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 153:
              handler = 268;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 172:
              handler = 268;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 181:
              handler = 268;
              r5 = 1;
              if (r3 === r5) { block = 259; continue; }
              if (r3 === r4) { block = 240; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p;
              r8 = r7[20];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 240:
              handler = 268;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 259:
              handler = 268;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 268:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 279:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 302; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 302:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 314:
              handler = -1;
              throw r0;
            case 316:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32099 · ?anon_0_
  function make32099(env) {
    return H.capture(function fn32099(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1283; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = env.p;
              r19 = void 0;
              r18 = globalThis;
              r17 = ".json";
              r16 = "indexes/";
              r15 = "/";
              r14 = "";
              r5 = 1;
              r13 = "/indexes";
              r12 = "utf8";
              r11 = 5;
              r10 = 4;
              r9 = 6;
              r8 = 7;
              if (r22 === r7) { block = 1249; continue; }
            case 95:
              handler = 1214;
              r2 = r4;
              r1[7] = r4;
              r22 = r1[6];
              if (r21 === r22) { block = 951; continue; }
              if (r5 === r22) { block = 809; continue; }
              if (r4 === r22) { block = 683; continue; }
              if (r7 === r22) { block = 601; continue; }
              if (r10 === r22) { block = 555; continue; }
              if (r11 === r22) { block = 416; continue; }
              if (r9 === r22) { block = 188; continue; }
              if (r3 === r5) { block = 179; continue; }
              if (!(r3 === r4)) { block = 253; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 179:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 188:
              handler = 1214;
              if (r3 === r5) { block = 407; continue; }
              if (r3 === r4) { block = 384; continue; }
              r1[5] = r21;
              r22 = r1[2];
              r23 = r1[3];
              r24 = r23[7];
              r22[4] = r24;
              r24 = r22[2];
              r23[7] = r24;
              r24 = r22[0];
              r23[8] = r24;
              r23 = r23[15];
              r23 = Reflect.apply(r23, r19, []);
              r22 = r22[4];
              if (r22) { block = 272; continue; }
            case 253:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 272:
              handler = 1214;
              r22 = r1[2];
              r24 = r1[3];
              r25 = r24[0];
              r23 = r24[1];
              r23 = r23[5];
              r23 = Reflect.apply(r25, r19, [r23]);
              r23 = r23.discardBookmarkFiles;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[5];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r24.bookmarkDirectory;
              r25 = Reflect.apply(r24, r19, []);
              r24 = r22[4];
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r14, [r25, r15, r24]);
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 384:
              handler = 1214;
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 407:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 416:
              handler = 1214;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 523; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r25 = r23[0];
              r24 = r23[1];
              r24 = r24[5];
              r24 = Reflect.apply(r25, r19, [r24]);
              r25 = r24.bookmarkAbort;
              r24 = r22[1];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r23[3];
              r25 = r24.default;
              r24 = r25.setItem;
              r23 = r23[6];
              r22 = r22[2];
              r23 = Reflect.apply(r24, r25, [r23, r22]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 523:
              handler = 1214;
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 546:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 555:
              handler = 1214;
              if (r3 === r5) { block = 592; continue; }
              if (r3 === r4) { block = 573; continue; }
              r22 = r1[2];
              r22 = r22[5];
              throw r22;
            case 573:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 592:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 601:
              handler = 1214;
              r22 = r1[2];
              r23 = r1[3];
              r24 = r1[4];
              r6 = r24;
              r1[5] = r21;
              r22[5] = r24;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.discardBookmarkFiles;
              r22 = r22[3];
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 683:
              handler = 1214;
              if (r3 === r5) { block = 800; continue; }
              if (r3 === r4) { block = 781; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r1[5] = r5;
              r23 = r23[4];
              r23 = r23.default;
              r25 = r23.fs;
              r24 = r25.writeFile;
              r23 = r22[3];
              r27 = H.globalValue("JSON");
              r26 = r27.stringify;
              r22 = r22[0];
              r22 = Reflect.apply(r26, r27, [r22]);
              r23 = Reflect.apply(r24, r25, [r23, r22, r12]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 781:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 800:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 809:
              handler = 1214;
              if (r3 === r5) { block = 942; continue; }
              if (r3 === r4) { block = 923; continue; }
              r22 = r1[3];
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[5];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.ensureBookmarkDirectory;
              r24 = r22[0];
              r22 = r22[1];
              r22 = r22[5];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = r22.bookmarkDirectory;
              r24 = Reflect.apply(r22, r19, []);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r14, [r24, r13]);
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 923:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 942:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 951:
              handler = 1214;
              if (r3 === r5) { block = 1205; continue; }
              if (r3 === r4) { block = 1186; continue; }
              r1[3] = r20;
              r23 = H.scope(null);
              r1[2] = r23;
              r22 = r1[0];
              r23[0] = r22;
              r22 = r1[1];
              r23[1] = r22;
              r23[2] = r19;
              r23[3] = r19;
              r23[4] = r19;
              r24 = r20[0];
              r22 = r20[1];
              r22 = r22[5];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = r22.bookmarkOperationId;
              r24 = Reflect.apply(r22, r19, []);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r25 = Reflect.apply(r22, r16, [r24, r17]);
              r23[2] = r25;
              r24 = r20[0];
              r22 = r20[1];
              r22 = r22[5];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = r22.bookmarkDirectory;
              r24 = Reflect.apply(r22, r19, []);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r14, [r24, r15, r25]);
              r23[3] = r22;
              r23 = r20[0];
              r22 = r20[1];
              r22 = r22[5];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.ensureBookmarkDirectory;
              r24 = r20[0];
              r22 = r20[1];
              r22 = r22[5];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = r22.bookmarkDirectory;
              r22 = Reflect.apply(r22, r19, []);
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1186:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1205:
              handler = 1214;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1214:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[4] = r22;
              r22 = r1[5];
              if (r21 === r22) { block = 1240; continue; }
              r1[6] = r7;
              block = 95; continue;
            case 1240:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1249:
              handler = -1;
              if (r3 === r5) { block = 1281; continue; }
              if (r3 === r4) { block = 1269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1281:
              handler = -1;
              throw r0;
            case 1283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32100 · ?anon_0_
  function make32100(env) {
    return H.capture(function fn32100(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 298; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 261; continue; }
              handler = 250;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 142; continue; }
              r5 = 1;
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 114; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r8 = r7[21];
              r7 = void 0;
              r5 = make36733(r5);
              r5 = Reflect.apply(r5, r7, []);
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 114:
              handler = 250;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 133:
              handler = 250;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 142:
              handler = 250;
              r5 = 1;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 222; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(r7);
              r1[2] = r8;
              r9 = void 0;
              r8[1] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              if (!(r7 === r9)) { block = 195; continue; }
              r7 = {};
            case 195:
              handler = 250;
              r8[1] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 222:
              handler = 250;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 241:
              handler = 250;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 250:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 261:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 296; continue; }
              if (r3 === r4) { block = 284; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 284:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 296:
              handler = -1;
              throw r0;
            case 298:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32101 · ?anon_0_
  function make32101(env) {
    return H.capture(function fn32101(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 175; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 138; continue; }
              handler = 127;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r5 = r1[0];
              r7 = env.p;
              r8 = r7[26];
              r7 = [];
              r7[0] = r5;
              r5 = void 0;
              r7 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 99:
              handler = 127;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 118:
              handler = 127;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 127:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 138:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 161; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 161:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 173:
              handler = -1;
              throw r0;
            case 175:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32102 · ?anon_0_
  function make32102(env) {
    return H.capture(function fn32102(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 187; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 150; continue; }
              handler = 139;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r8 = r1[0];
              r5[0] = r8;
              r8 = r7[21];
              r7 = void 0;
              r5 = make36734(r5);
              r5 = Reflect.apply(r5, r7, []);
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 111:
              handler = 139;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 130:
              handler = 139;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 139:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 150:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 185; continue; }
              if (r3 === r4) { block = 173; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 173:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 185:
              handler = -1;
              throw r0;
            case 187:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32103 · ?anon_0_
  function make32103(env) {
    return H.capture(function fn32103(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 198; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 161; continue; }
              handler = 150;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 141; continue; }
              if (r3 === r4) { block = 122; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r8 = r1[0];
              r5[0] = r8;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r7[21];
              r7 = void 0;
              r5 = make36735(r5);
              r5 = Reflect.apply(r5, r7, []);
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 122:
              handler = 150;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 141:
              handler = 150;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 150:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 161:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 196; continue; }
              if (r3 === r4) { block = 184; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 184:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 196:
              handler = -1;
              throw r0;
            case 198:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32104 · ?anon_0_
  function make32104(env) {
    return H.capture(function fn32104(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 337; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 300; continue; }
              handler = 289;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 159; continue; }
              r5 = 1;
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 131; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r10 = r7[17];
              r9 = r5[0];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r5[3] = r9;
              r7 = r7[21];
              r5 = make36736(r5);
              r5 = Reflect.apply(r5, r8, []);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 131:
              handler = 289;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 150:
              handler = 289;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 159:
              handler = 289;
              r5 = 1;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 261; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(r7);
              r1[3] = r8;
              r7 = void 0;
              r8[1] = r7;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 216; continue; }
              r9 = {};
            case 216:
              handler = 289;
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 230; continue; }
              r9 = {};
            case 230:
              handler = 289;
              r8[2] = r9;
              r8[3] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 261:
              handler = 289;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 280:
              handler = 289;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 289:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 300:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 323; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 323:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 335:
              handler = -1;
              throw r0;
            case 337:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36733
  function make36733(env) {
    return H.capture(function fn36733() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38315(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38316(scope);
    }, env);
  }

  // F36734
  function make36734(env) {
    return H.capture(function fn36734() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38317(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38318(scope);
    }, env);
  }

  // F36735
  function make36735(env) {
    return H.capture(function fn36735() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38319(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38320(scope);
    }, env);
  }

  // F36736
  function make36736(env) {
    return H.capture(function fn36736() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38321(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38322(scope);
    }, env);
  }

  // F38315
  function make38315(env) {
    return H.capture(function fn38315(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38916(scope));
    }, env);
  }

  // F38316
  function make38316(env) {
    return H.capture(function fn38316(arg1) {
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

  // F38317
  function make38317(env) {
    return H.capture(function fn38317(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38917(scope));
    }, env);
  }

  // F38318
  function make38318(env) {
    return H.capture(function fn38318(arg1) {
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

  // F38319
  function make38319(env) {
    return H.capture(function fn38319(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make38918(scope));
    }, env);
  }

  // F38320
  function make38320(env) {
    return H.capture(function fn38320(arg1) {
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

  // F38321
  function make38321(env) {
    return H.capture(function fn38321(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[13] = 0;
      scope[14] = 0;
      scope[11] = 0;
      return H.generator(make38919(scope));
    }, env);
  }

  // F38322
  function make38322(env) {
    return H.capture(function fn38322(arg1) {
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

  // F38916 · ?anon_0_
  function make38916(env) {
    return H.capture(function fn38916(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1560; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = void 0;
              r5 = 1;
              r19 = null;
              r18 = env.p;
              r17 = r18.p;
              r16 = r18.p.p;
              r15 = globalThis;
              r14 = 36;
              r13 = 8;
              r12 = "-";
              r11 = ":";
              r10 = "";
              r9 = "message";
              r8 = 4;
              if (r22 === r7) { block = 1526; continue; }
            case 86:
              handler = 1491;
              r2 = r4;
              r1[8] = r4;
              r22 = r1[7];
              if (r21 === r22) { block = 1066; continue; }
              if (r5 === r22) { block = 382; continue; }
              if (r4 === r22) { block = 263; continue; }
              if (r7 === r22) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (!(r3 === r4)) { block = 295; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 152:
              handler = 1491;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 161:
              handler = 1491;
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 231; continue; }
              r22 = r1[3];
              r23 = {status: "added", entry: null, count: null};
              r24 = r22[4];
              r23.entry = r24;
              r22 = r22[0];
              r22 = r22.length;
              r22 = r22 + r5;
              r23.count = r22;
              r1[6] = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 231:
              handler = 1491;
              r1[6] = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 254:
              handler = 1491;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 263:
              handler = 1491;
              r22 = r1[3];
              r23 = r1[5];
              r6 = r23;
              r1[6] = r21;
              r22[5] = r23;
              r22 = r22[2];
              r22 = r22.directory;
              if (r22) { block = 305; continue; }
            case 295:
              handler = 1491;
              r22 = r1[3];
              r22 = r22[5];
              throw r22;
            case 305:
              handler = 1491;
              r22 = r1[3];
              r23 = r1[4];
              r23 = r23.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.discardBookmarkFiles;
              r22 = r22[2];
              r22 = r22.directory;
              r23 = Reflect.apply(r23, r20, [r22]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 382:
              handler = 1491;
              if (r3 === r5) { block = 1057; continue; }
              if (r3 === r4) { block = 1038; continue; }
              r22 = r1[3];
              r22[2] = r0;
              r22 = r1[4];
              r1[6] = r5;
              r23 = r22.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r24, r20, [r23]);
              r24 = r23.bookmarkAbort;
              r22 = r22.p;
              r23 = r22[1];
              r23 = r23.signal;
              r23 = Reflect.apply(r24, r20, [r23]);
              r22 = r22[0];
              r22 = r22.kind;
              if (!(r22 === r9)) { block = 506; continue; }
              r22 = r1[3];
              r24 = r22[0];
              r23 = r24.some;
              r22 = make39192(r22);
              r22 = Reflect.apply(r23, r24, [r22]);
              if (r22) { block = 506; continue; }
              r22 = r1[3];
              r24 = r22[1];
              block = 613; continue;
            case 506:
              handler = 1491;
              r23 = r1[3];
              r22 = r1[4];
              r27 = r23[1];
              r22 = r22.p;
              r22 = r22[0];
              r33 = r22.kind;
              r23 = H.globalValue("Date");
              r22 = r23.now;
              r31 = Reflect.apply(r22, r23, []);
              r23 = H.globalValue("Math");
              r22 = r23.random;
              r23 = Reflect.apply(r22, r23, []);
              r22 = r23.toString;
              r23 = Reflect.apply(r22, r23, [r14]);
              r22 = r23.slice;
              r29 = Reflect.apply(r22, r23, [r4, r13]);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r36 = r10;
              r35 = r27;
              r34 = r11;
              r32 = r11;
              r30 = r12;
              r24 = Reflect.apply(r22, r36, [r35, r34, r33, r32, r31, r30, r29]);
            case 613:
              handler = 1491;
              r23 = r1[3];
              r22 = r1[4];
              r23[3] = r24;
              r24 = {id: null, deviceId: null, sessionId: null, sessionTitle: null, messageId: null, seq: null, role: null, sourceKind: null, identityId: null, deviceName: null, kind: null, text: null, format: null, title: null, note: null, tags: null, captureKey: null, createdAt: null, assets: null};
              r25 = r23[3];
              r24.id = r25;
              r22 = r22.p;
              r25 = r22[0];
              r25 = r25.deviceId;
              r24.deviceId = r25;
              r25 = r22[0];
              r25 = r25.sessionId;
              r24.sessionId = r25;
              r25 = r22[0];
              r25 = r25.sessionTitle;
              r24.sessionTitle = r25;
              r25 = r22[0];
              r25 = r25.messageId;
              r24.messageId = r25;
              r25 = r22[0];
              r25 = r25.seq;
              r24.seq = r25;
              r25 = r22[0];
              r25 = r25.role;
              r24.role = r25;
              r25 = r22[0];
              r25 = r25.sourceKind;
              r24.sourceKind = r25;
              r25 = r22[0];
              r25 = r25.identityId;
              r24.identityId = r25;
              r25 = r22[0];
              r25 = r25.deviceName;
              r24.deviceName = r25;
              r25 = r22[0];
              r25 = r25.kind;
              r24.kind = r25;
              r23 = r23[2];
              r23 = r23.text;
              r24.text = r23;
              r23 = r22[0];
              r23 = r23.format;
              r24.format = r23;
              r23 = r22[0];
              r23 = r23.title;
              r24.title = r23;
              r23 = r22[0];
              r23 = r23.note;
              r24.note = r23;
              r22 = r22[0];
              r23 = r22.tags;
              r22 = void 0;
              if (!r23) { block = 895; continue; }
              r23 = r1[4];
              r1[2] = r21;
              r23 = r23.p;
              r23 = r23[0];
              r34 = r23.tags;
              r23 = [];
              r33 = r1[2];
              r35 = r23;
              r25 = H.append(r35, r34, r33);
              r1[2] = r25;
              r22 = r23;
            case 895:
              handler = 1491;
              r25 = r1[3];
              r23 = r1[4];
              r24.tags = r22;
              r22 = r23.p;
              r26 = r22[0];
              r26 = r26.captureKey;
              r24.captureKey = r26;
              r27 = H.globalValue("Date");
              r26 = r27.now;
              r26 = Reflect.apply(r26, r27, []);
              r24.createdAt = r26;
              r26 = r25[2];
              r26 = r26.assets;
              r24.assets = r26;
              r25[4] = r24;
              r23 = r23.p.p;
              r24 = r23[22];
              r26 = r25[4];
              r23 = [];
              r23[0] = r26;
              r34 = r25[0];
              r35 = r23;
              r33 = r5;
              r25 = H.append(r35, r34, r33);
              r22 = r22[1];
              r22 = r22.signal;
              r23 = Reflect.apply(r24, r20, [r23, r22]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1038:
              handler = 1491;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1057:
              handler = 1491;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1066:
              handler = 1491;
              if (r3 === r5) { block = 1482; continue; }
              if (r3 === r4) { block = 1463; continue; }
              r1[4] = r18;
              r23 = H.scope(r17);
              r1[3] = r23;
              r22 = r1[0];
              r23[0] = r22;
              r23[1] = r20;
              r23[2] = r20;
              r23[3] = r20;
              r23[4] = r20;
              r25 = r16[0];
              r24 = r16[1];
              r24 = r24[5];
              r24 = Reflect.apply(r25, r20, [r24]);
              r25 = r24.bookmarkAbort;
              r24 = r17[1];
              r24 = r24.signal;
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r17[0];
              r25 = r24.text;
              r24 = r25.trim;
              r24 = Reflect.apply(r24, r25, []);
              if (r24) { block = 1233; continue; }
              r24 = r17[0];
              r25 = r24.assets;
              r26 = r25 == r19;
              r24 = void 0;
              if (r26) { block = 1201; continue; }
              r24 = r25.length;
            case 1201:
              handler = 1491;
              if (r24) { block = 1233; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {status: "empty"};
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 1233:
              handler = 1491;
              r25 = r16[0];
              r24 = r16[1];
              r24 = r24[0];
              r24 = Reflect.apply(r25, r20, [r24]);
              r28 = r24.bookmarkIdOf;
              r24 = r17[0];
              r35 = r24.deviceId;
              r24 = r17[0];
              r34 = r24.sessionId;
              r24 = r17[0];
              r33 = r24.messageId;
              r24 = r17[0];
              r32 = r24.seq;
              r36 = void 0;
              r24 = Reflect.apply(r28, r36, [r35, r34, r33, r32]);
              r23[1] = r24;
              r24 = r22.find;
              r23 = make39191(r23);
              r24 = Reflect.apply(r24, r22, [r23]);
              if (r24) { block = 1421; continue; }
              r25 = r16[0];
              r23 = r16[1];
              r23 = r23[5];
              r23 = Reflect.apply(r25, r20, [r23]);
              r27 = r23.prepareBookmarkAssets;
              r23 = r17[0];
              r23 = r23.assets;
              r1[1] = r23;
              if (!(r23 == r19)) { block = 1370; continue; }
              r23 = [];
              r1[1] = r23;
            case 1370:
              handler = 1491;
              r26 = r1[1];
              r23 = r17[0];
              r25 = r23.text;
              r23 = r17[1];
              r25 = Reflect.apply(r27, r20, [r26, r25, r23]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r25;
              return r23;
            case 1421:
              handler = 1491;
              r23 = {status: "existing", entry: null, count: null};
              r23.entry = r24;
              r22 = r22.length;
              r23.count = r22;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1463:
              handler = 1491;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1482:
              handler = 1491;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1491:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[5] = r22;
              r22 = r1[6];
              if (r21 === r22) { block = 1517; continue; }
              r1[7] = r4;
              block = 86; continue;
            case 1517:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1526:
              handler = -1;
              if (r3 === r5) { block = 1558; continue; }
              if (r3 === r4) { block = 1546; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1546:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1558:
              handler = -1;
              throw r0;
            case 1560:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38917 · ?anon_0_
  function make38917(env) {
    return H.capture(function fn38917(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 490; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 453; continue; }
              handler = 442;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 230; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 442;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 442;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 442;
              if (r3 === r5) { block = 221; continue; }
              if (r3 === r4) { block = 202; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.removeBookmarkAssetFiles;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 202:
              handler = 442;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 221:
              handler = 442;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 230:
              handler = 442;
              r5 = 1;
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r8 = env.p;
              r1[2] = r8;
              r7 = H.scope(null);
              r1[1] = r7;
              r11 = r1[0];
              r9 = void 0;
              r7[0] = r9;
              r7[1] = r9;
              r10 = globalThis;
              r13 = H.globalValue("Set");
              r10 = r8.p;
              r14 = r10[0];
              r12 = void 0;
              r15 = r12;
              r10 = Reflect.construct(r13, [r14]);
              r10 = H.isObject(r10) ? r10 : r12;
              r7[0] = r10;
              r12 = r11.filter;
              r10 = make39193(r7);
              r10 = Reflect.apply(r12, r11, [r10]);
              r7[1] = r10;
              r10 = r10.length;
              if (r10) { block = 359; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 359:
              handler = 442;
              r8 = r8.p.p;
              r8 = r8[22];
              r10 = r11.filter;
              r7 = make39194(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 414:
              handler = 442;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 433:
              handler = 442;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 442:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 453:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 476; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 476:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 488:
              handler = -1;
              throw r0;
            case 490:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F38918 · ?anon_0_
  function make38918(env) {
    return H.capture(function fn38918(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 470; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 433; continue; }
              handler = 422;
              r2 = r4;
              r1[2] = r4;
              r5 = r1[3];
              r14 = 0;
              if (r14 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 422;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 422;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 422;
              r5 = 1;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 394; continue; }
              r8 = env.p;
              r7 = r8.p;
              r11 = r1[0];
              r10 = r11.some;
              r9 = make39195(r7);
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 179; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 179:
              handler = 422;
              r13 = r7[1];
              r10 = r13.title;
              r9 = void 0;
              if (r10 === r9) { block = 211; continue; }
              r12 = {title: null};
              r10 = r13.title;
              r12.title = r10;
              block = 213; continue;
            case 211:
              handler = 422;
              r12 = {};
            case 213:
              handler = 422;
              r10 = {};
              r18 = r10;
              r17 = r12;
              r12 = H.spread(r18, r17);
              r12 = r13.note;
              if (r12 === r9) { block = 253; continue; }
              r12 = {note: null};
              r15 = r13.note;
              r12.note = r15;
              block = 255; continue;
            case 253:
              handler = 422;
              r12 = {};
            case 255:
              handler = 422;
              r18 = r10;
              r17 = r12;
              r12 = H.spread(r18, r17);
              r12 = r13.tags;
              if (r12 === r9) { block = 316; continue; }
              r12 = {tags: null};
              r1[1] = r14;
              r17 = r13.tags;
              r13 = [];
              r16 = r1[1];
              r18 = r13;
              r14 = H.append(r18, r17, r16);
              r1[1] = r14;
              r12.tags = r13;
              block = 318; continue;
            case 316:
              handler = 422;
              r12 = {};
            case 318:
              handler = 422;
              r7 = H.scope(r7);
              r18 = r10;
              r17 = r12;
              r12 = H.spread(r18, r17);
              r7[0] = r10;
              r8 = r8.p.p;
              r8 = r8[22];
              r10 = r11.map;
              r7 = make39196(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 394:
              handler = 422;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 413:
              handler = 422;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 422:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 433:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 468; continue; }
              if (r3 === r4) { block = 456; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 456:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 468:
              handler = -1;
              throw r0;
            case 470:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38919 · ?anon_0_
  function make38919(env) {
    return H.capture(function fn38919(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1438; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 4;
              r22 = 6;
              r21 = 0;
              r20 = void 0;
              r19 = 5;
              r18 = "iterator.next() did not return an object";
              r17 = Symbol;
              r16 = "iterator is not an object";
              r15 = env.p;
              r14 = r15.p;
              r13 = globalThis;
              r12 = 7;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r24 === r7) { block = 1404; continue; }
            case 102:
              handler = 1330;
              r2 = r4;
              r1[14] = r4;
              r24 = r1[13];
              if (r21 === r24) { block = 740; continue; }
              if (r5 === r24) { block = 590; continue; }
              if (r4 === r24) { block = 570; continue; }
              if (r7 === r24) { block = 390; continue; }
              if (r23 === r24) { block = 275; continue; }
              if (r19 === r24) { block = 232; continue; }
              if (r22 === r24) { block = 212; continue; }
              if (r3 === r5) { block = 203; continue; }
              if (r3 === r4) { block = 173; continue; }
              r1[11] = r21;
              block = 631; continue;
            case 173:
              handler = 1330;
              r1[11] = r21;
              r24 = r1[1];
              H.close(r24, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 203:
              handler = 1330;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 212:
              handler = 1330;
              r24 = r1[12];
              r6 = r24;
              r1[11] = r21;
              r25 = r1[1];
              H.close(r25, true);
              throw r24;
            case 232:
              handler = 1330;
              if (r3 === r5) { block = 266; continue; }
              if (!(r3 === r4)) { block = 1117; continue; }
              r1[11] = r21;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 266:
              handler = 1330;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 275:
              handler = 1330;
              r32 = r1[8];
              r26 = r1[12];
              r6 = r26;
              r1[11] = r4;
              r31 = r8;
              r25 = H.method(r32, r31);
              if (r25 === r20) { block = 350; continue; }
              r24 = r1[8];
              r24 = Reflect.apply(r25, r24, [r26]);
              r32 = r24;
              r31 = r9;
              r25 = H.verify(r32, r31);
              r25 = r24.done;
              if (r25) { block = 341; continue; }
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              return r24;
            case 341:
              handler = 1330;
              r1[6] = r24;
              block = 1026; continue;
            case 350:
              handler = 1330;
              r32 = r1[8];
              r31 = r10;
              r25 = H.method(r32, r31);
              if (r25 === r20) { block = 380; continue; }
              r24 = r1[8];
              r32 = Reflect.apply(r25, r24, []);
              r31 = r11;
              r24 = H.verify(r32, r31);
            case 380:
              handler = 1330;
              r32 = "yield* delegate must have a .throw() method";
              r24 = H.invalid(r32);
            case 390:
              handler = 1330;
              r1[11] = r7;
              if (r3 === r5) { block = 561; continue; }
              r1[5] = r0;
              if (r3 === r4) { block = 421; continue; }
              r1[11] = r4;
              r26 = r0;
              block = 978; continue;
            case 421:
              handler = 1330;
              r1[5] = r0;
              r1[11] = r4;
              r32 = r1[8];
              r31 = r10;
              r27 = H.method(r32, r31);
              if (r27 === r20) { block = 527; continue; }
              r25 = r1[8];
              r24 = r1[5];
              r24 = Reflect.apply(r27, r25, [r24]);
              r32 = r24;
              r31 = r11;
              r25 = H.verify(r32, r31);
              r25 = r24.done;
              if (r25) { block = 488; continue; }
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              return r24;
            case 488:
              handler = 1330;
              r25 = r24.value;
              r1[11] = r5;
              r24 = r1[3];
              H.close(r24, false);
              r1[11] = r21;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 527:
              handler = 1330;
              r1[11] = r5;
              r24 = r1[3];
              H.close(r24, false);
              r1[11] = r21;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 561:
              handler = 1330;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 570:
              handler = 1330;
              r24 = r1[12];
              r6 = r24;
              r1[11] = r5;
              r25 = r1[3];
              H.close(r25, true);
              throw r24;
            case 590:
              handler = 1330;
              r24 = r1[9];
              r25 = r1[12];
              r6 = r25;
              r1[11] = r21;
              r24[7] = r25;
              r24 = r24[3];
              r1[2] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[2] = r25;
              r1[1] = r24;
            case 631:
              handler = 1330;
              r25 = r1[2];
              r24 = r1[1];
              step = H.next(r24); if (step) { r27 = step.value; } else { r24 = r27 = void 0; };
              r1[1] = r24;
              if (r24 === r20) { block = 730; continue; }
              r24 = r1[9];
              r25 = r1[10];
              r1[11] = r23;
              r24[6] = r27;
              r25 = r25.p.p;
              r27 = r25[0];
              r25 = r25[1];
              r25 = r25[5];
              r25 = Reflect.apply(r27, r20, [r25]);
              r25 = r25.discardBookmarkFiles;
              r24 = r24[6];
              r25 = Reflect.apply(r25, r20, [r24]);
              r1[13] = r12;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 730:
              handler = 1330;
              r24 = r1[9];
              r24 = r24[7];
              throw r24;
            case 740:
              handler = 1330;
              if (r3 === r5) { block = 1321; continue; }
              if (r3 === r4) { block = 1302; continue; }
              r1[10] = r15;
              r25 = H.scope(r14);
              r1[9] = r25;
              r29 = r1[0];
              r25[0] = r29;
              r25[1] = r20;
              r25[2] = r20;
              r25[3] = r20;
              r25[4] = r20;
              r25[5] = r20;
              r25[6] = r20;
              r28 = H.globalValue("Set");
              r27 = r29.map;
              r24 = make39197(r20);
              r32 = Reflect.apply(r27, r29, [r24]);
              r27 = void 0;
              r33 = r27;
              r24 = Reflect.construct(r28, [r32]);
              r24 = H.isObject(r24) ? r24 : r27;
              r25[1] = r24;
              r24 = [];
              r25[2] = r24;
              r24 = [];
              r25[3] = r24;
              r1[11] = r5;
              r24 = make39198(r25);
              r25[4] = r24;
              r24 = r14[3];
              r1[4] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[4] = r25;
              r1[3] = r24;
            case 892:
              handler = 1330;
              r25 = r1[4];
              r24 = r1[3];
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r1[3] = r24;
              if (r24 === r20) { block = 1052; continue; }
              r24 = r1[9];
              r1[11] = r4;
              r24[5] = r25;
              r24 = r24[4];
              r25 = Reflect.apply(r24, r20, []);
              r24 = r17.iterator;
              r24 = r25[r24];
              r24 = Reflect.apply(r24, r25, []);
              r1[8] = r24;
              r32 = r24;
              r31 = r16;
              r25 = H.verify(r32, r31);
              r24 = r24.next;
              r1[7] = r24;
              r1[5] = r20;
              r26 = void 0;
            case 978:
              handler = 1330;
              r25 = r1[7];
              r24 = r1[8];
              r24 = Reflect.apply(r25, r24, [r26]);
              r32 = r24;
              r31 = r18;
              r25 = H.verify(r32, r31);
              r1[6] = r24;
              r25 = r24.done;
              if (r25) { block = 1026; continue; }
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              return r24;
            case 1026:
              handler = 1330;
              r24 = r1[6];
              r24 = r24.value;
              r1[11] = r5;
              if (r24) { block = 1047; continue; }
              block = 892; continue;
            case 1047:
              handler = 1330;
              block = 892; continue;
            case 1052:
              handler = 1330;
              r24 = r1[9];
              r25 = r1[10];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[5];
              r26 = Reflect.apply(r27, r20, [r26]);
              r26 = r26.bookmarkAbort;
              r25 = r25.p;
              r25 = r25[2];
              r25 = r25.signal;
              r25 = Reflect.apply(r26, r20, [r25]);
              r24 = r24[2];
              r24 = r24.length;
              if (r24) { block = 1197; continue; }
            case 1117:
              handler = 1330;
              r24 = r1[9];
              r26 = r1[10];
              r25 = {imported: null, skipped: null};
              r27 = r24[2];
              r27 = r27.length;
              r25.imported = r27;
              r26 = r26.p;
              r26 = r26[0];
              r26 = r26.length;
              r24 = r24[2];
              r24 = r24.length;
              r24 = r26 - r24;
              r25.skipped = r24;
              r1[11] = r21;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 1197:
              handler = 1330;
              r25 = r1[9];
              r24 = r1[10];
              r26 = r24.p.p;
              r26 = r26[22];
              r31 = r25[2];
              r28 = [];
              r32 = r28;
              r30 = 0;
              r30 = H.append(r32, r31, r30);
              r31 = r25[0];
              r32 = r28;
              r25 = H.append(r32, r31, r30);
              r27 = r28.sort;
              r25 = make39199(r20);
              r25 = Reflect.apply(r27, r28, [r25]);
              r24 = r24.p;
              r24 = r24[2];
              r24 = r24.signal;
              r25 = Reflect.apply(r26, r20, [r25, r24]);
              r1[13] = r19;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1302:
              handler = 1330;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1321:
              handler = 1330;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1330:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[12] = r24;
              r24 = r1[11];
              if (r21 === r24) { block = 1395; continue; }
              if (r5 === r24) { block = 1386; continue; }
              if (r4 === r24) { block = 1377; continue; }
              if (r7 === r24) { block = 1368; continue; }
              r1[13] = r22;
              block = 102; continue;
            case 1368:
              handler = -1;
              r1[13] = r23;
              block = 102; continue;
            case 1377:
              handler = -1;
              r1[13] = r4;
              block = 102; continue;
            case 1386:
              handler = -1;
              r1[13] = r5;
              block = 102; continue;
            case 1395:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1404:
              handler = -1;
              if (r3 === r5) { block = 1436; continue; }
              if (r3 === r4) { block = 1424; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1424:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1436:
              handler = -1;
              throw r0;
            case 1438:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39191
  function make39191(env) {
    return H.capture(function fn39191(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r5 = arg1;
      r3 = env.p;
      r4 = r3[0];
      r3 = env;
      r8 = r3[1];
      r7 = H.scope(null);
      r7[0] = r4;
      r9 = r5.kind;
      r6 = r4.kind;
      r3 = false;
      if (!(!(r9 === r6))) {
        r9 = r5.sourceKind;
        r2 = null;
        if (!(!(r9 == r2))) {
          r9 = "remote";
        }
        r6 = r4.sourceKind;
        if (!(!(r6 == r2))) {
          r6 = "remote";
        }
        r3 = false;
        if (!(!(r9 === r6))) {
          r9 = r5.identityId;
          r6 = r4.identityId;
          r3 = false;
          if (!(!(r9 === r6))) {
            r6 = env.p.p;
            r9 = r6[0];
            r6 = r6[1];
            r6 = r6[0];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r12 = r6.bookmarkIdOf;
            r16 = r5.deviceId;
            r15 = r5.sessionId;
            r14 = r5.messageId;
            r13 = r5.seq;
            r17 = void 0;
            r6 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
            r3 = false;
            if (!(!(r6 === r8))) {
              r8 = r4.kind;
              r3 = true;
              r6 = "message";
              if (!(r8 === r6)) {
                r6 = r4.captureKey;
                if (!(r6)) {
                  r8 = r5.text;
                  r6 = r4.text;
                  r6 = r8 === r6;
                  if (r6) {
                    r8 = r5.assets;
                    if (!(!(r8 == r2))) {
                      r8 = [];
                    }
                    r9 = r8.length;
                    r8 = r4.assets;
                    if (!(!(r8 == r2))) {
                      r8 = [];
                    }
                    r8 = r8.length;
                    r6 = r9 === r8;
                  }
                  if (r6) {
                    r9 = r5.assets;
                    if (!(!(r9 == r2))) {
                      r9 = [];
                    }
                    r8 = r9.every;
                    r7 = make23415(r7);
                    r6 = Reflect.apply(r8, r9, [r7]);
                  }
                  r3 = r6;
                } else {
                  r5 = r5.captureKey;
                  r4 = r4.captureKey;
                  r3 = r5 === r4;
                }
              }
            }
          }
        }
      }
      return r3;
    }, env);
  }

  // F39192
  function make39192(env) {
    return H.capture(function fn39192(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F39193
  function make39193(env) {
    return H.capture(function fn39193(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_id = arg1.id;
      return Reflect.apply(get_has, value, [get_id]);
    }, env);
  }

  // F39194
  function make39194(env) {
    return H.capture(function fn39194(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_id = arg1.id;
      const value2 = Reflect.apply(get_has, value, [get_id]);
      return !value2;
    }, env);
  }

  // F39195
  function make39195(env) {
    return H.capture(function fn39195(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F39196
  function make39196(env) {
    return H.capture(function fn39196(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.id;
      r0 = env.p;
      r1 = r0[0];
      r0 = r3;
      if (!(!(r2 === r1))) {
        r2 = env;
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r4 = r2[0];
        r5 = r1;
        r2 = H.spread(r5, r4);
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r2 = Reflect.apply(r2, r3, []);
        H.own(r1, "updatedAt", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F39197
  function make39197(env) {
    return H.capture(function fn39197(arg1) {
      return arg1.id;
    }, env);
  }

  // F39198 · _loop
  function make39198(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39282(scope));
    }, env);
  }

  // F39199
  function make39199(env) {
    return H.capture(function fn39199(arg1, arg2) {
      const get_createdAt = arg2.createdAt;
      const get_createdAt2 = arg1.createdAt;
      return get_createdAt - get_createdAt2;
    }, env);
  }

  // F39282 · _loop
  function make39282(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 585; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 548; continue; }
              handler = 537;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 265; continue; }
              r5 = 1;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 237; continue; }
              r5 = r1[1];
              r5[1] = r0;
              r5 = r5[1];
              r5 = r5.directory;
              if (!r5) { block = 129; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r8 = r7[3];
              r7 = r8.push;
              r5 = r5[1];
              r5 = r5.directory;
              r5 = Reflect.apply(r7, r8, [r5]);
            case 129:
              handler = 537;
              r10 = r1[1];
              r5 = r1[2];
              r9 = r5[2];
              r8 = r9.push;
              r7 = {};
              r18 = r5[5];
              r19 = r7;
              r11 = H.spread(r19, r18);
              r11 = r10[1];
              r12 = r11.assets;
              r11 = r12.map;
              r10 = make39317(r10);
              r10 = Reflect.apply(r11, r12, [r10]);
              H.own(r7, "assets", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r5[1];
              r7 = r8.add;
              r5 = r5[5];
              r5 = r5.id;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 237:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 256:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 265:
              handler = 537;
              r5 = 1;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 509; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = r7.p;
              r14 = H.scope(r8);
              r1[1] = r14;
              r11 = void 0;
              r14[0] = r11;
              r14[1] = r11;
              r9 = r7.p.p;
              r12 = r9[0];
              r9 = r9[1];
              r10 = r9[5];
              r10 = Reflect.apply(r12, r11, [r10]);
              r15 = r10.bookmarkAbort;
              r10 = r8[2];
              r13 = r10.signal;
              r13 = Reflect.apply(r15, r11, [r13]);
              r16 = r7[1];
              r15 = r16.has;
              r13 = r7[5];
              r13 = r13.id;
              r13 = Reflect.apply(r15, r16, [r13]);
              if (r13) { block = 490; continue; }
              r13 = r7[5];
              r15 = r13.assets;
              r1[0] = r15;
              r13 = null;
              if (!(r15 == r13)) { block = 409; continue; }
              r13 = [];
              r1[0] = r13;
            case 409:
              handler = 537;
              r13 = r1[0];
              r14[0] = r13;
              r9 = r9[5];
              r9 = Reflect.apply(r12, r11, [r9]);
              r9 = r9.prepareBookmarkAssets;
              r12 = r13.map;
              r8 = make39316(r8);
              r8 = Reflect.apply(r12, r13, [r8]);
              r7 = r7[5];
              r7 = r7.text;
              r7 = Reflect.apply(r9, r11, [r8, r7, r10]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 490:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: 1, done: true};
              return r5;
            case 509:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 528:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 537:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 548:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 583; continue; }
              if (r3 === r4) { block = 571; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 571:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 583:
              handler = -1;
              throw r0;
            case 585:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39316
  function make39316(env) {
    return H.capture(function fn39316(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = env;
      r1 = r0[1];
      r0 = r2.relativePath;
      r1 = r1[r0];
      if (!(r1)) {
        r0 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r6 = "Bookmark backup asset missing";
        r7 = r3;
        r0 = Reflect.construct(r4, [r6]);
        r0 = H.isObject(r0) ? r0 : r3;
        throw r0;
      }
      r0 = {};
      r6 = r0;
      r5 = r2;
      r2 = H.spread(r6, r5);
      H.own(r0, "uri", r1);
      return r0;
    }, env);
  }

  // F39317
  function make39317(env) {
    return H.capture(function fn39317(arg1, arg2) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = value2[arg2];
      const get_id = value3.id;
      H.own(value, "id", get_id);
      return value;
    }, env);
  }

  return make1723(void 0);
};
