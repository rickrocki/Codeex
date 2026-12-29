// Metro 1724 · bookmarkDirectory
module.exports = function(H) {
  // F1725
  function make1725(env) {
    return H.capture(function module1724(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_bookmarkDirectory = make11902(scope);
      scope[6] = fn_bookmarkDirectory;
      const fn_bookmarkOperationId = make11904(void 0);
      scope[7] = fn_bookmarkOperationId;
      const fn_bookmarkAbort = make11905(void 0);
      scope[8] = fn_bookmarkAbort;
      const fn_bookmarkAssetPath = make11907(scope);
      scope[9] = fn_bookmarkAssetPath;
      const fn_ensureBookmarkDirectory = make11910(scope);
      scope[10] = fn_ensureBookmarkDirectory;
      scope[11] = make11911(scope);
      const fn_discardBookmarkFiles = make11912(scope);
      scope[12] = fn_discardBookmarkFiles;
      scope[13] = make11913(scope);
      scope[14] = make11914(void 0);
      scope[15] = make11915(scope);
      scope[16] = make11916(scope);
      scope[17] = make11918(scope);
      scope[18] = make11920(scope);
      scope[19] = make11922(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BOOKMARK_FILE_CHUNK_BYTES = void 0;
      exports.MAX_BOOKMARK_ASSET_BYTES = void 0;
      exports.bookmarkAbort = fn_bookmarkAbort;
      exports.bookmarkAssetPath = fn_bookmarkAssetPath;
      exports.bookmarkAssetUri = make11908(scope);
      exports.bookmarkDirectory = fn_bookmarkDirectory;
      exports.bookmarkOperationId = fn_bookmarkOperationId;
      exports.bookmarkTemporaryDirectory = make11903(scope);
      exports.bookmarkUsageBytes = make11909(void 0);
      exports.discardBookmarkFiles = fn_discardBookmarkFiles;
      exports.ensureBookmarkDirectory = fn_ensureBookmarkDirectory;
      exports.prepareBookmarkAssets = make11917(scope);
      exports.readBookmarkFileChunks = make11919(scope);
      exports.removeBookmarkAssetFiles = make11921(scope);
      exports.validBookmarkRelativePath = make11906(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      exports.MAX_BOOKMARK_ASSET_BYTES = 209715200;
      scope[4] = 209715200;
      exports.BOOKMARK_FILE_CHUNK_BYTES = 393216;
      scope[5] = 393216;
      return void 0;
    }, env);
  }

  // F11902 · bookmarkDirectory
  function make11902(env) {
    return H.capture(function bookmarkDirectory() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_DocumentDir, "/dsh-bookmarks"]);
    }, env);
  }

  // F11903 · bookmarkTemporaryDirectory
  function make11903(env) {
    return H.capture(function bookmarkTemporaryDirectory() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/dsh-bookmarks"]);
    }, env);
  }

  // F11904 · bookmarkOperationId
  function make11904(env) {
    return H.capture(function bookmarkOperationId() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value2 = Reflect.apply(get_random, global_Math, []);
      const get_toString = value2.toString;
      const value3 = Reflect.apply(get_toString, value2, [36]);
      const get_slice = value3.slice;
      const value4 = Reflect.apply(get_slice, value3, [2, 10]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "-", value4]);
    }, env);
  }

  // F11905 · bookmarkAbort
  function make11905(env) {
    return H.capture(function bookmarkAbort(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.aborted;
      }
      if (!(r2)) {
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r5 = "Aborted";
      r6 = r3;
      r2 = Reflect.construct(r4, [r5]);
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = "AbortError";
      r2.name = r3;
      throw r2;
    }, env);
  }

  // F11906 · validBookmarkRelativePath
  function make11906(env) {
    return H.capture(function validBookmarkRelativePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.startsWith;
        r2 = "assets/";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      if (r1) {
        r3 = r4.includes;
        r2 = "\\";
        r2 = Reflect.apply(r3, r4, [r2]);
        r1 = !r2;
      }
      if (r1) {
        r3 = r4.split;
        r2 = "/";
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.every;
        r0 = void 0;
        r2 = make23421(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F11907 · bookmarkAssetPath
  function make11907(env) {
    return H.capture(function bookmarkAssetPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r5 = r2.relativePath;
      r1 = typeof r5 === "string";
      if (!(!(typeof r5 === "string"))) {
        r4 = r5.startsWith;
        r3 = "assets/";
        r1 = Reflect.apply(r4, r5, [r3]);
      }
      if (r1) {
        r4 = r5.includes;
        r3 = "\\";
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = !r3;
      }
      if (r1) {
        r4 = r5.split;
        r3 = "/";
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.every;
        r0 = void 0;
        r3 = make23421(r0);
        r1 = Reflect.apply(r4, r5, [r3]);
      }
      if (!(r1)) {
        r1 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r9 = "Invalid bookmark asset path";
        r10 = r3;
        r1 = Reflect.construct(r4, [r9]);
        r1 = H.isObject(r1) ? r1 : r3;
        throw r1;
      }
      r1 = env;
      r1 = r1[3];
      r1 = r1.default;
      r1 = r1.fs;
      r1 = r1.dirs;
      r6 = r1.DocumentDir;
      r1 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r4 = r3.concat;
      r3 = "/dsh-bookmarks";
      r5 = "";
      r4 = Reflect.apply(r4, r5, [r6, r3]);
      r3 = r2.relativePath;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "/";
      r1 = Reflect.apply(r2, r5, [r4, r1, r3]);
      return r1;
    }, env);
  }

  // F11908 · bookmarkAssetUri
  function make11908(env) {
    return H.capture(function bookmarkAssetUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("encodeURI");
      r7 = r2.relativePath;
      r4 = typeof r7 === "string";
      if (!(!(typeof r7 === "string"))) {
        r6 = r7.startsWith;
        r5 = "assets/";
        r4 = Reflect.apply(r6, r7, [r5]);
      }
      if (r4) {
        r6 = r7.includes;
        r5 = "\\";
        r5 = Reflect.apply(r6, r7, [r5]);
        r4 = !r5;
      }
      if (r4) {
        r6 = r7.split;
        r5 = "/";
        r7 = Reflect.apply(r6, r7, [r5]);
        r6 = r7.every;
        r0 = void 0;
        r5 = make23421(r0);
        r4 = Reflect.apply(r6, r7, [r5]);
      }
      if (!(r4)) {
        r6 = H.globalValue("Error");
        r5 = void 0;
        r10 = "Invalid bookmark asset path";
        r11 = r5;
        r4 = Reflect.construct(r6, [r10]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r4 = env;
      r4 = r4[3];
      r4 = r4.default;
      r4 = r4.fs;
      r4 = r4.dirs;
      r6 = r4.DocumentDir;
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "/dsh-bookmarks";
      r7 = "";
      r6 = Reflect.apply(r5, r7, [r6, r4]);
      r5 = r2.relativePath;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r2 = "/";
      r2 = Reflect.apply(r4, r7, [r6, r2, r5]);
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r2]);
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "file://";
      r1 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F11909 · bookmarkUsageBytes
  function make11909(env) {
    return H.capture(function bookmarkUsageBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r0 = void 0;
              r13 = void 0;
              r3 = 0;
              r1 = 0;
              r2 = globalThis;
              r5 = H.globalValue("JSON");
              r2 = r5.stringify;
              r2 = Reflect.apply(r2, r5, [r4]);
              r12 = r2;
              r5 = H.begin(r12);
              r11 = 3;
              r10 = 65535;
              r9 = 4;
              r8 = 2047;
              r7 = 2;
              r6 = 127;
              r2 = 1;
            case 62:
              handler = -1;
              r14 = r12;
              step = H.next(r5); if (step) { r15 = step.value; } else { r5 = r15 = void 0; };
              r14 = r5;
              if (r14 === r0) { block = 151; continue; }
              handler = 144;
              r14 = r15.codePointAt;
              r14 = Reflect.apply(r14, r15, [r3]);
              r13 = r14;
              r15 = r1;
              r16 = r14 <= r6;
              r14 = r2;
              if (r16) { block = 138; continue; }
              r16 = r13;
              r17 = r16 <= r8;
              r16 = r7;
              if (r17) { block = 135; continue; }
              r17 = r13;
              r18 = r17 <= r10;
              r17 = r9;
              if (!r18) { block = 132; continue; }
              r17 = r11;
            case 132:
              handler = 144;
              r16 = r17;
            case 135:
              handler = 144;
              r14 = r16;
            case 138:
              handler = 144;
              r1 = r15 + r14;
              block = 62; continue;
            case 144:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 151:
              handler = -1;
              r2 = r4.reduce;
              r0 = make23422(r0);
              r0 = Reflect.apply(r2, r4, [r0, r3]);
              r0 = r1 + r0;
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

  // F11910 · ensureBookmarkDirectory
  function make11910(env) {
    return H.capture(function ensureBookmarkDirectory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F11911 · _ensureBookmarkDirectory
  function make11911(env) {
    return H.capture(function _ensureBookmarkDirectory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23423(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F11912 · discardBookmarkFiles
  function make11912(env) {
    return H.capture(function discardBookmarkFiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F11913 · _discardBookmarkFiles
  function make11913(env) {
    return H.capture(function _discardBookmarkFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23424(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F11914 · assetName
  function make11914(env) {
    return H.capture(function assetName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = r3.replace;
      r2 = "_";
      r0 = new RegExp("[\\\\/#?%]", "g");
      r3 = Reflect.apply(r1, r3, [r0, r2]);
      r1 = r3.split;
      r0 = "\u0000";
      r1 = Reflect.apply(r1, r3, [r0]);
      r0 = r1.join;
      r0 = Reflect.apply(r0, r1, [r2]);
      if (!(r0)) {
        r0 = "file";
      }
      return r0;
    }, env);
  }

  // F11915 · copyAsset
  function make11915(env) {
    return H.capture(function copyAsset(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F11916 · _copyAsset
  function make11916(env) {
    return H.capture(function _copyAsset() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23425(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F11917 · prepareBookmarkAssets
  function make11917(env) {
    return H.capture(function prepareBookmarkAssets(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F11918 · _prepareBookmarkAssets
  function make11918(env) {
    return H.capture(function _prepareBookmarkAssets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23426(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F11919 · readBookmarkFileChunks
  function make11919(env) {
    return H.capture(function readBookmarkFileChunks(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F11920 · _readBookmarkFileChunks
  function make11920(env) {
    return H.capture(function _readBookmarkFileChunks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23427(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F11921 · removeBookmarkAssetFiles
  function make11921(env) {
    return H.capture(function removeBookmarkAssetFiles(arg1) {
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

  // F11922 · _removeBookmarkAssetFiles
  function make11922(env) {
    return H.capture(function _removeBookmarkAssetFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23428(r4);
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

  // F23421
  function make23421(env) {
    return H.capture(function fn23421(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "";
      r0 = r3 !== r2;
      if (r0) {
        r2 = ".";
        r0 = r3 !== r2;
      }
      if (r0) {
        r2 = "..";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F23422
  function make23422(env) {
    return H.capture(function fn23422(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r5 = r2.assets;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r3 = arg1;
      r4 = r5.reduce;
      r0 = 0;
      r1 = void 0;
      r2 = make32105(r1);
      r2 = Reflect.apply(r4, r5, [r2, r0]);
      r2 = r3 + r2;
      return r2;
    }, env);
  }

  // F23423
  function make23423(env) {
    return H.capture(function fn23423(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32106(scope));
    }, env);
  }

  // F23424
  function make23424(env) {
    return H.capture(function fn23424(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32107(scope));
    }, env);
  }

  // F23425
  function make23425(env) {
    return H.capture(function fn23425(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make32108(scope));
    }, env);
  }

  // F23426
  function make23426(env) {
    return H.capture(function fn23426(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      const value2 = H.generator(make32109(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23427
  function make23427(env) {
    return H.capture(function fn23427(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      scope[16] = 0;
      scope[17] = 0;
      scope[14] = 0;
      const value2 = H.generator(make32110(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23428
  function make23428(env) {
    return H.capture(function fn23428(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make32111(scope));
    }, env);
  }

  // F32105
  function make32105(env) {
    return H.capture(function fn32105(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F32106 · ?anon_0_
  function make32106(env) {
    return H.capture(function fn32106(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 388; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 351; continue; }
              handler = 340;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 224; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 177; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 102:
              handler = 340;
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 196; continue; }
              if (r0) { block = 177; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.mkdir;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 177:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 196:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 215:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 224:
              handler = 340;
              r5 = 1;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 312; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.exists;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 312:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 331:
              handler = 340;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 340:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 351:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 374; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 374:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 386:
              handler = -1;
              throw r0;
            case 388:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32107 · ?anon_0_
  function make32107(env) {
    return H.capture(function fn32107(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 277; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 240; continue; }
              handler = 229;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 229;
              r5 = 1;
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 201; continue; }
              r9 = r1[0];
              r7 = env.p;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.unlink;
              r9 = Reflect.apply(r7, r8, [r9]);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make36737(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 201:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 220:
              handler = 229;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 229:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 240:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 263; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 263:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 275:
              handler = -1;
              throw r0;
            case 277:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32108 · ?anon_0_
  function make32108(env) {
    return H.capture(function fn32108(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 1409; continue; }
              r0 = arg2;
              r3 = arg1;
              r25 = r2;
              r7 = 3;
              r24 = 0;
              r23 = globalThis;
              r22 = "Invalid bookmark data URI";
              r21 = "Bookmark file exceeds 200 MiB";
              r20 = "base64";
              r5 = 1;
              r19 = 4;
              r18 = ";base64";
              r17 = ",";
              r16 = "abort";
              r15 = "GET";
              r14 = null;
              r13 = void 0;
              r12 = env.p;
              r11 = "data:";
              r10 = 5;
              r9 = "HTTP ";
              r8 = 400;
              if (r25 === r7) { block = 1375; continue; }
            case 115:
              handler = 1340;
              r2 = r4;
              r1[8] = r4;
              r25 = r1[7];
              if (r24 === r25) { block = 730; continue; }
              if (r5 === r25) { block = 649; continue; }
              if (r4 === r25) { block = 472; continue; }
              if (r7 === r25) { block = 422; continue; }
              if (r19 === r25) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (!(r3 === r4)) { block = 657; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 188:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 197:
              handler = 1340;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 353; continue; }
              r25 = r1[3];
              r25[4] = r0;
              r26 = r25[4];
              r25 = r26.info;
              r25 = Reflect.apply(r25, r26, []);
              r25 = r25.status;
              if (r25 >= r8) { block = 291; continue; }
              r1[6] = r24;
              r25 = r1[3];
              r25 = r25[1];
              r27 = r25.signal;
              if (r27 == r14) { block = 657; continue; }
              r25 = r1[3];
              r26 = r27.removeEventListener;
              r25 = r25[3];
              r25 = Reflect.apply(r26, r27, [r16, r25]);
              block = 657; continue;
            case 291:
              handler = 1340;
              r25 = r1[3];
              r27 = H.globalValue("Error");
              r26 = r25[4];
              r25 = r26.info;
              r25 = Reflect.apply(r25, r26, []);
              r26 = r25.status;
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r35 = Reflect.apply(r25, r9, [r26]);
              r26 = void 0;
              r36 = r26;
              r25 = Reflect.construct(r27, [r35]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 353:
              handler = 1340;
              r1[6] = r24;
              r25 = r1[3];
              r25 = r25[1];
              r27 = r25.signal;
              if (r27 == r14) { block = 394; continue; }
              r25 = r1[3];
              r26 = r27.removeEventListener;
              r25 = r25[3];
              r25 = Reflect.apply(r26, r27, [r16, r25]);
            case 394:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 413:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 422:
              handler = 1340;
              r26 = r1[3];
              r25 = r1[5];
              r6 = r25;
              r1[6] = r24;
              r26 = r26[1];
              r28 = r26.signal;
              if (r28 == r14) { block = 470; continue; }
              r26 = r1[3];
              r27 = r28.removeEventListener;
              r26 = r26[3];
              r26 = Reflect.apply(r27, r28, [r16, r26]);
            case 470:
              handler = 1340;
              throw r25;
            case 472:
              handler = 1340;
              if (r3 === r5) { block = 640; continue; }
              if (r3 === r4) { block = 621; continue; }
              r26 = r1[3];
              r25 = r1[4];
              r26[6] = r0;
              r27 = H.globalValue("Number");
              r26 = r26[6];
              r26 = r26.size;
              r26 = Reflect.apply(r27, r13, [r26]);
              r25 = r25[4];
              if (r26 > r25) { block = 595; continue; }
              r25 = r1[3];
              r26 = r1[4];
              r26 = r26[3];
              r26 = r26.default;
              r28 = r26.fs;
              r27 = r28.cp;
              r26 = r25[5];
              r25 = r25[0];
              r26 = Reflect.apply(r27, r28, [r26, r25]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 595:
              handler = 1340;
              r25 = H.globalValue("Error");
              r26 = void 0;
              r36 = r26;
              r35 = r21;
              r25 = Reflect.construct(r25, [r35]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 621:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 640:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 649:
              handler = 1340;
              if (r3 === r5) { block = 721; continue; }
              if (r3 === r4) { block = 702; continue; }
            case 657:
              handler = 1340;
              r25 = r1[3];
              r26 = r1[4];
              r26 = r26[8];
              r25 = r25[1];
              r25 = r25.signal;
              r25 = Reflect.apply(r26, r13, [r25]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 702:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 721:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 730:
              handler = 1340;
              if (r3 === r5) { block = 1331; continue; }
              if (r3 === r4) { block = 1312; continue; }
              r1[4] = r12;
              r25 = H.scope(r12);
              r1[3] = r25;
              r26 = r1[0];
              r28 = r1[1];
              r25[0] = r28;
              r29 = r1[2];
              r25[1] = r29;
              r25[2] = r13;
              r25[3] = r13;
              r25[4] = r13;
              r25[5] = r13;
              r25[6] = r13;
              r30 = r12[8];
              r27 = r29.signal;
              r27 = Reflect.apply(r30, r13, [r27]);
              r30 = r26.uri;
              r27 = r30.startsWith;
              r27 = Reflect.apply(r27, r30, [r11]);
              if (r27) { block = 1094; continue; }
              r31 = new RegExp("^https?:\\/\\/", "i");
              r30 = r31.test;
              r27 = r26.uri;
              r27 = Reflect.apply(r30, r31, [r27]);
              if (r27) { block = 955; continue; }
              r30 = r12[0];
              r27 = r12[1];
              r27 = r27[3];
              r27 = Reflect.apply(r30, r13, [r27]);
              r30 = r27.localPathOf;
              r27 = r26.uri;
              r31 = Reflect.apply(r30, r13, [r27]);
              r25[5] = r31;
              r27 = r12[3];
              r27 = r27.default;
              r30 = r27.fs;
              r27 = r30.stat;
              r30 = Reflect.apply(r27, r30, [r31]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r30;
              return r27;
            case 955:
              handler = 1340;
              r27 = r12[3];
              r31 = r27.default;
              r30 = r31.config;
              r27 = {path: null};
              r27.path = r28;
              r31 = Reflect.apply(r30, r31, [r27]);
              r30 = r31.fetch;
              r27 = r26.uri;
              r27 = Reflect.apply(r30, r31, [r15, r27]);
              r25[2] = r27;
              r32 = make36738(r25);
              r25[3] = r32;
              r31 = r29.signal;
              if (r31 == r14) { block = 1047; continue; }
              r30 = r31.addEventListener;
              r29 = {once: true};
              r29 = Reflect.apply(r30, r31, [r16, r32, r29]);
            case 1047:
              handler = 1340;
              r29 = r27.progress;
              r25 = make36739(r25);
              r25 = Reflect.apply(r29, r27, [r25]);
              r1[6] = r5;
              r1[7] = r19;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r27;
              return r25;
            case 1094:
              handler = 1340;
              r27 = r26.uri;
              r25 = r27.indexOf;
              r25 = Reflect.apply(r25, r27, [r17]);
              if (r25 < r24) { block = 1286; continue; }
              r29 = r26.uri;
              r27 = r29.slice;
              r29 = Reflect.apply(r27, r29, [r24, r25]);
              r27 = r29.endsWith;
              r27 = Reflect.apply(r27, r29, [r18]);
              if (!r27) { block = 1286; continue; }
              r27 = r26.uri;
              r26 = r27.slice;
              r25 = r25 + r5;
              r27 = Reflect.apply(r26, r27, [r25]);
              r26 = r27.length;
              r30 = H.globalValue("Math");
              r29 = r30.ceil;
              r25 = r12[4];
              r25 = r25 / r7;
              r25 = Reflect.apply(r29, r30, [r25]);
              r25 = r25 * r19;
              if (r26 > r25) { block = 1260; continue; }
              r25 = r12[3];
              r25 = r25.default;
              r26 = r25.fs;
              r25 = r26.writeFile;
              r26 = Reflect.apply(r25, r26, [r28, r27, r20]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1260:
              handler = 1340;
              r25 = H.globalValue("Error");
              r26 = void 0;
              r36 = r26;
              r35 = r21;
              r25 = Reflect.construct(r25, [r35]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 1286:
              handler = 1340;
              r25 = H.globalValue("Error");
              r26 = void 0;
              r36 = r26;
              r35 = r22;
              r25 = Reflect.construct(r25, [r35]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 1312:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1331:
              handler = 1340;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1340:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[5] = r25;
              r25 = r1[6];
              if (r24 === r25) { block = 1366; continue; }
              r1[7] = r7;
              block = 115; continue;
            case 1366:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1375:
              handler = -1;
              if (r3 === r5) { block = 1407; continue; }
              if (r3 === r4) { block = 1395; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1395:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1407:
              handler = -1;
              throw r0;
            case 1409:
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

  // F32109 · ?anon_0_
  function make32109(env) {
    return H.capture(function fn32109(arg1, arg2) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1868; continue; }
              r0 = arg2;
              r3 = arg1;
              r25 = r2;
              r7 = 3;
              r24 = 5;
              r23 = 0;
              r22 = void 0;
              r5 = 1;
              r21 = env.p;
              r20 = globalThis;
              r19 = "assets/";
              r18 = "/";
              r17 = "";
              r16 = "/assets";
              r15 = 4;
              r14 = "asset-";
              r13 = "-";
              r12 = 7;
              r11 = 6;
              r10 = 8;
              r9 = "Bookmark file exceeds 200 MiB";
              r8 = null;
              if (r25 === r7) { block = 1834; continue; }
            case 104:
              handler = 1799;
              r2 = r4;
              r1[9] = r4;
              r25 = r1[8];
              if (r23 === r25) { block = 1649; continue; }
              if (r5 === r25) { block = 1405; continue; }
              if (r4 === r25) { block = 1304; continue; }
              if (r7 === r25) { block = 1220; continue; }
              if (r15 === r25) { block = 845; continue; }
              if (r24 === r25) { block = 782; continue; }
              if (r11 === r25) { block = 714; continue; }
              if (r12 === r25) { block = 600; continue; }
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 568; continue; }
              r27 = r1[3];
              r25 = r1[4];
              r26 = r0.size;
              r26 = Reflect.apply(r27, r22, [r26]);
              r25[12] = r26;
              r27 = H.globalValue("Number");
              r26 = r27.isFinite;
              r25 = r25[12];
              r25 = Reflect.apply(r26, r27, [r25]);
              if (!r25) { block = 542; continue; }
              r25 = r1[4];
              r25 = r25[12];
              if (r25 < r23) { block = 542; continue; }
              r26 = r1[4];
              r25 = r1[5];
              r26 = r26[12];
              r25 = r25[4];
              if (r26 > r25) { block = 542; continue; }
              r25 = r1[4];
              r28 = r25[5];
              r27 = r28.push;
              r26 = {id: null, name: null, mediaType: null, size: null, relativePath: null};
              r29 = r25[9];
              r26.id = r29;
              r29 = r25[8];
              r29 = r29.name;
              r26.name = r29;
              r29 = r25[8];
              r29 = r29.mediaType;
              r26.mediaType = r29;
              r29 = r25[12];
              r26.size = r29;
              r29 = r25[10];
              r26.relativePath = r29;
              r25 = r25[8];
              r25 = r25.width;
              if (r25 == r8) { block = 382; continue; }
              r25 = r1[4];
              r29 = {width: null};
              r25 = r25[8];
              r25 = r25.width;
              r29.width = r25;
              block = 384; continue;
            case 382:
              handler = 1799;
              r29 = {};
            case 384:
              handler = 1799;
              r25 = r1[4];
              r35 = r26;
              r34 = r29;
              r29 = H.spread(r35, r34);
              r25 = r25[8];
              r25 = r25.height;
              if (r25 == r8) { block = 436; continue; }
              r25 = r1[4];
              r29 = {height: null};
              r25 = r25[8];
              r25 = r25.height;
              r29.height = r25;
              block = 438; continue;
            case 436:
              handler = 1799;
              r29 = {};
            case 438:
              handler = 1799;
              r25 = r1[4];
              r35 = r26;
              r34 = r29;
              r29 = H.spread(r35, r34);
              r26 = Reflect.apply(r27, r28, [r26]);
              r27 = r25[6];
              r26 = r25[12];
              r26 = r27 + r26;
              r25[6] = r26;
              r27 = r25[2];
              r26 = r27.onProgress;
              if (r26 == r8) { block = 501; continue; }
              r25 = r1[4];
              r25 = r25[6];
              r25 = Reflect.apply(r26, r27, [r25, r8]);
            case 501:
              handler = 1799;
              r25 = r1[4];
              r26 = r25[7];
              r26 = r26 + r5;
              r25[7] = r26;
              r26 = r25[7];
              r25 = r25[0];
              r25 = r25.length;
              if (r26 < r25) { block = 983; continue; }
              block = 900; continue;
            case 542:
              handler = 1799;
              r25 = H.globalValue("Error");
              r26 = void 0;
              r36 = r26;
              r35 = r9;
              r25 = Reflect.construct(r25, [r35]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 568:
              handler = 1799;
              r1[6] = r23;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 591:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 600:
              handler = 1799;
              if (r3 === r5) { block = 705; continue; }
              if (r3 === r4) { block = 682; continue; }
              r25 = r1[4];
              r26 = r1[5];
              r27 = H.globalValue("Number");
              r1[3] = r27;
              r26 = r26[3];
              r26 = r26.default;
              r27 = r26.fs;
              r26 = r27.stat;
              r25 = r25[11];
              r26 = Reflect.apply(r26, r27, [r25]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 682:
              handler = 1799;
              r1[6] = r23;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 705:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 714:
              handler = 1799;
              if (r3 === r5) { block = 773; continue; }
              if (r3 === r4) { block = 754; continue; }
              r25 = r1[4];
              r26 = r1[5];
              r27 = r26[8];
              r26 = r25[2];
              r26 = r26.signal;
              r26 = Reflect.apply(r27, r22, [r26]);
              r25 = r25[13];
              throw r25;
            case 754:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 773:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 782:
              handler = 1799;
              r25 = r1[4];
              r26 = r1[5];
              r27 = r1[7];
              r6 = r27;
              r1[6] = r23;
              r25[13] = r27;
              r26 = r26[12];
              r25 = r25[4];
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 845:
              handler = 1799;
              if (r3 === r5) { block = 1211; continue; }
              if (r3 === r4) { block = 1192; continue; }
              r25 = r1[4];
              r26 = [];
              r25[5] = r26;
              r25[6] = r23;
              r1[6] = r5;
              r25[7] = r23;
              r26 = r25[7];
              r25 = r25[0];
              r25 = r25.length;
              if (r26 < r25) { block = 983; continue; }
            case 900:
              handler = 1799;
              r25 = r1[4];
              r26 = r1[5];
              r27 = r26[8];
              r26 = r25[2];
              r26 = r26.signal;
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = {assets: null, directory: null, text: null};
              r27 = r25[5];
              r26.assets = r27;
              r27 = r25[4];
              r26.directory = r27;
              r25 = r25[1];
              r26.text = r25;
              r1[6] = r23;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 983:
              handler = 1799;
              r29 = r1[4];
              r25 = r1[5];
              r27 = r29[0];
              r26 = r29[7];
              r26 = r27[r26];
              r29[8] = r26;
              r27 = r29[7];
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r14, [r27]);
              r29[9] = r26;
              r30 = r29[3];
              r33 = r29[7];
              r27 = r25[14];
              r26 = r29[8];
              r26 = r26.name;
              r31 = Reflect.apply(r27, r22, [r26]);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r36 = r17;
              r35 = r30;
              r34 = r18;
              r32 = r13;
              r26 = Reflect.apply(r26, r36, [r35, r34, r33, r32, r31]);
              r29[10] = r26;
              r26 = r25[6];
              r28 = Reflect.apply(r26, r22, []);
              r27 = r29[10];
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r17, [r28, r18, r27]);
              r29[11] = r26;
              r28 = r25[15];
              r27 = r29[8];
              r26 = r29[11];
              r25 = {};
              r34 = r29[2];
              r35 = r25;
              r30 = H.spread(r35, r34);
              r29 = make36740(r29);
              H.own(r25, "onProgress", r29);
              r26 = Reflect.apply(r28, r22, [r27, r26, r25]);
              r1[8] = r12;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1192:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1211:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1220:
              handler = 1799;
              if (r3 === r5) { block = 1295; continue; }
              if (r3 === r4) { block = 1276; continue; }
              r25 = r1[4];
              r26 = r1[5];
              r26 = r26[10];
              r25 = r25[4];
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[8] = r15;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1276:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1295:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1304:
              handler = 1799;
              if (r3 === r5) { block = 1396; continue; }
              if (r3 === r4) { block = 1377; continue; }
              r25 = r1[5];
              r26 = r25[10];
              r25 = r25[6];
              r27 = Reflect.apply(r25, r22, []);
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r17, [r27, r16]);
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1377:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1396:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1405:
              handler = 1799;
              if (r3 === r5) { block = 1640; continue; }
              if (r3 === r4) { block = 1621; continue; }
              r25 = r1[4];
              r25 = r25[0];
              r25 = r25.length;
              if (r25 === r23) { block = 1550; continue; }
              r27 = r1[4];
              r25 = r1[5];
              r26 = r25[7];
              r28 = Reflect.apply(r26, r22, []);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r19, [r28]);
              r27[3] = r26;
              r26 = r25[6];
              r29 = Reflect.apply(r26, r22, []);
              r28 = r27[3];
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r17, [r29, r18, r28]);
              r27[4] = r26;
              r26 = r25[10];
              r25 = r25[6];
              r25 = Reflect.apply(r25, r22, []);
              r26 = Reflect.apply(r26, r22, [r25]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1550:
              handler = 1799;
              r25 = r1[4];
              r26 = r1[5];
              r27 = r26[8];
              r26 = r25[2];
              r26 = r26.signal;
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = {assets: null, directory: null, text: null};
              r27 = [];
              r26.assets = r27;
              r25 = r25[1];
              r26.text = r25;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 1621:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1640:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1649:
              handler = 1799;
              if (r3 === r5) { block = 1790; continue; }
              if (r3 === r4) { block = 1771; continue; }
              r1[5] = r21;
              r25 = H.scope(null);
              r1[4] = r25;
              r25[2] = r22;
              r26 = r1[0];
              r25[0] = r26;
              r26 = r1[1];
              r25[1] = r26;
              r26 = r1[2];
              if (!(r26 === r22)) { block = 1704; continue; }
              r26 = {};
            case 1704:
              handler = 1799;
              r25[2] = r26;
              r25[3] = r22;
              r25[4] = r22;
              r25[5] = r22;
              r25[6] = r22;
              r25[7] = r22;
              r25[8] = r22;
              r25[9] = r22;
              r25[10] = r22;
              r25[11] = r22;
              r25[12] = r22;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: void 0, done: false};
              return r25;
            case 1771:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1790:
              handler = 1799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1799:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[7] = r25;
              r25 = r1[6];
              if (r23 === r25) { block = 1825; continue; }
              r1[8] = r24;
              block = 104; continue;
            case 1825:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1834:
              handler = -1;
              if (r3 === r5) { block = 1866; continue; }
              if (r3 === r4) { block = 1854; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1854:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1866:
              handler = -1;
              throw r0;
            case 1868:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F32110 · ?anon_0_
  function make32110(env) {
    return H.capture(function fn32110(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[17];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1819; continue; }
              r0 = arg2;
              r3 = arg1;
              r26 = r2;
              r7 = 3;
              r25 = 0;
              r5 = 1;
              r24 = void 0;
              r23 = env.p;
              r22 = globalThis;
              r21 = true;
              r20 = 5;
              r19 = 7;
              r18 = 13;
              r17 = 4;
              r16 = 6;
              r15 = 9;
              r14 = "base64";
              r13 = 8;
              r12 = 10;
              r11 = "Incomplete bookmark file";
              r10 = 11;
              r9 = 12;
              r8 = null;
              if (r26 === r7) { block = 1785; continue; }
            case 95:
              handler = 1750;
              r2 = r4;
              r1[17] = r4;
              r26 = r1[16];
              switch (r26) {
                case 0: block = 1553; break;
                case 1: block = 1443; break;
                case 2: block = 1050; break;
                case 3: block = 987; break;
                case 4: block = 945; break;
                case 5: block = 869; break;
                case 6: block = 810; break;
                case 7: block = 661; break;
                case 8: block = 457; break;
                case 9: block = 398; break;
                case 10: block = 339; break;
                case 11: block = 183; break;
                case 12: block = 124; break;
                default: block = 1695;
              }
              continue;
            case 124:
              handler = 1750;
              if (r3 === r5) { block = 174; continue; }
              if (r3 === r4) { block = 155; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r27 = r1[5];
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 155:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 174:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 183:
              handler = 1750;
              if (r3 === r5) { block = 330; continue; }
              r1[5] = r0;
              if (r3 === r4) { block = 278; continue; }
              r26 = r1[10];
              r29 = r26[4];
              r28 = r29.onProgress;
              if (r28 == r8) { block = 234; continue; }
              r26 = r1[10];
              r27 = r26[7];
              r26 = r26[5];
              r26 = Reflect.apply(r28, r29, [r27, r26]);
            case 234:
              handler = 1750;
              r26 = r1[10];
              r27 = r1[9];
              r28 = r26[6];
              r27 = r27[5];
              r27 = r28 + r27;
              r26[6] = r27;
              r27 = r26[6];
              r26 = r26[5];
              if (r27 < r26) { block = 1203; continue; }
              block = 1125; continue;
            case 278:
              handler = 1750;
              r1[14] = r25;
              r26 = r1[10];
              r27 = r1[9];
              r27 = r27[12];
              r26 = r26[1];
              r27 = Reflect.apply(r27, r24, [r26]);
              r1[16] = r9;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 330:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 339:
              handler = 1750;
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 370; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r27 = r1[6];
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 370:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 389:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 398:
              handler = 1750;
              if (r3 === r5) { block = 448; continue; }
              if (r3 === r4) { block = 429; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r27 = r1[7];
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 429:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 448:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 457:
              handler = 1750;
              if (r3 === r5) { block = 652; continue; }
              r1[6] = r0;
              if (r3 === r4) { block = 600; continue; }
              r27 = r1[13];
              r26 = r1[10];
              r27 = Reflect.apply(r27, r24, [r0]);
              r26[8] = r27;
              r27 = r26[8];
              r27 = r27.length;
              r28 = r26[7];
              r26 = r26[6];
              r26 = r28 - r26;
              if (!(r27 === r26)) { block = 574; continue; }
              r26 = r1[10];
              r28 = r26[2];
              r27 = r26[8];
              r29 = r26[7];
              r26 = r26[5];
              r26 = r29 === r26;
              r27 = Reflect.apply(r28, r24, [r27, r26]);
              r1[16] = r10;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 574:
              handler = 1750;
              r26 = H.globalValue("Error");
              r27 = void 0;
              r38 = r27;
              r37 = r11;
              r26 = Reflect.construct(r26, [r37]);
              r26 = H.isObject(r26) ? r26 : r27;
              throw r26;
            case 600:
              handler = 1750;
              r1[14] = r25;
              r26 = r1[10];
              r27 = r1[9];
              r27 = r27[12];
              r26 = r26[1];
              r27 = Reflect.apply(r27, r24, [r26]);
              r1[16] = r12;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 652:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 661:
              handler = 1750;
              if (r3 === r5) { block = 801; continue; }
              r1[7] = r0;
              if (r3 === r4) { block = 749; continue; }
              r26 = r1[10];
              r27 = r1[9];
              r28 = r26[3];
              r1[13] = r28;
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.readFile;
              r26 = r26[1];
              r27 = Reflect.apply(r27, r28, [r26, r14]);
              r1[16] = r13;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 749:
              handler = 1750;
              r1[14] = r25;
              r26 = r1[10];
              r27 = r1[9];
              r27 = r27[12];
              r26 = r26[1];
              r27 = Reflect.apply(r27, r24, [r26]);
              r1[16] = r15;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 801:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 810:
              handler = 1750;
              if (r3 === r5) { block = 860; continue; }
              if (r3 === r4) { block = 841; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r27 = r1[8];
              r26 = {value: null, done: true};
              r26.value = r27;
              return r26;
            case 841:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 860:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 869:
              handler = 1750;
              if (r3 === r5) { block = 936; continue; }
              r1[8] = r0;
              if (!(r3 === r4)) { block = 1105; continue; }
              r1[14] = r25;
              r26 = r1[10];
              r27 = r1[9];
              r27 = r27[12];
              r26 = r26[1];
              r27 = Reflect.apply(r27, r24, [r26]);
              r1[16] = r16;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 936:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 945:
              handler = 1750;
              if (r3 === r5) { block = 978; continue; }
              if (r3 === r4) { block = 959; continue; }
              r26 = r1[12];
              throw r26;
            case 959:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 978:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 987:
              handler = 1750;
              r26 = r1[10];
              r27 = r1[9];
              r28 = r1[15];
              r6 = r28;
              r1[12] = r28;
              r1[14] = r25;
              r27 = r27[12];
              r26 = r26[1];
              r27 = Reflect.apply(r27, r24, [r26]);
              r1[16] = r17;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1050:
              handler = 1750;
              if (r3 === r5) { block = 1434; continue; }
              if (r3 === r4) { block = 1415; continue; }
              r28 = r1[11];
              r27 = r1[10];
              r26 = r0.size;
              r26 = Reflect.apply(r28, r24, [r26]);
              r27[5] = r26;
              r26 = r1[10];
              r1[14] = r5;
              r27 = r26[5];
              if (r27 === r25) { block = 1335; continue; }
            case 1105:
              handler = 1750;
              r27 = r1[10];
              r27[6] = r25;
              r28 = r27[6];
              r27 = r27[5];
              if (r28 < r27) { block = 1203; continue; }
            case 1125:
              handler = 1750;
              r27 = r1[10];
              r28 = r1[9];
              r28 = r28[8];
              r27 = r27[4];
              r27 = r27.signal;
              r27 = Reflect.apply(r28, r24, [r27]);
              r1[14] = r25;
              r27 = r1[10];
              r28 = r1[9];
              r28 = r28[12];
              r27 = r27[1];
              r28 = Reflect.apply(r28, r24, [r27]);
              r1[16] = r18;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1203:
              handler = 1750;
              r27 = r1[10];
              r28 = r1[9];
              r30 = r28[8];
              r29 = r27[4];
              r29 = r29.signal;
              r29 = Reflect.apply(r30, r24, [r29]);
              r32 = H.globalValue("Math");
              r31 = r32.min;
              r30 = r27[5];
              r33 = r27[6];
              r29 = r28[5];
              r29 = r33 + r29;
              r29 = Reflect.apply(r31, r32, [r30, r29]);
              r27[7] = r29;
              r28 = r28[3];
              r28 = r28.default;
              r32 = r28.fs;
              r31 = r32.slice;
              r37 = r27[0];
              r36 = r27[1];
              r35 = r27[6];
              r34 = r27[7];
              r38 = r32;
              r28 = Reflect.apply(r31, r38, [r37, r36, r35, r34]);
              r1[16] = r19;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1335:
              handler = 1750;
              r27 = r1[9];
              r28 = r27[8];
              r27 = r26[4];
              r27 = r27.signal;
              r27 = Reflect.apply(r28, r24, [r27]);
              r27 = r26[2];
              r26 = H.globalValue("Uint8Array");
              r28 = void 0;
              r38 = r28;
              r26 = Reflect.construct(r26, []);
              r26 = H.isObject(r26) ? r26 : r28;
              r27 = Reflect.apply(r27, r24, [r26, r21]);
              r1[16] = r20;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1415:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1434:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1443:
              handler = 1750;
              if (r3 === r5) { block = 1544; continue; }
              if (r3 === r4) { block = 1525; continue; }
              r26 = r1[10];
              r27 = r1[9];
              r28 = H.globalValue("Number");
              r1[11] = r28;
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.stat;
              r26 = r26[0];
              r27 = Reflect.apply(r27, r28, [r26]);
              r1[16] = r4;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1525:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1544:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1553:
              handler = 1750;
              if (r3 === r5) { block = 1686; continue; }
              if (r3 === r4) { block = 1667; continue; }
              r1[9] = r23;
              r26 = H.scope(null);
              r1[10] = r26;
              r26[4] = r24;
              r27 = r1[0];
              r26[0] = r27;
              r27 = r1[1];
              r26[1] = r27;
              r27 = r1[2];
              r26[2] = r27;
              r27 = r1[3];
              r26[3] = r27;
              r27 = r1[4];
              if (!(r27 === r24)) { block = 1624; continue; }
              r27 = {};
            case 1624:
              handler = 1750;
              r26[4] = r27;
              r26[5] = r24;
              r26[6] = r24;
              r26[7] = r24;
              r26[8] = r24;
              r1[16] = r5;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r26 = {value: void 0, done: false};
              return r26;
            case 1667:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1686:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1695:
              handler = 1750;
              if (r3 === r5) { block = 1741; continue; }
              if (r3 === r4) { block = 1722; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1722:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1741:
              handler = 1750;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1750:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[15] = r26;
              r26 = r1[14];
              if (r25 === r26) { block = 1776; continue; }
              r1[16] = r7;
              block = 95; continue;
            case 1776:
              handler = -1;
              r2 = r7;
              r1[17] = r7;
              throw r6;
            case 1785:
              handler = -1;
              if (r3 === r5) { block = 1817; continue; }
              if (r3 === r4) { block = 1805; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1805:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1817:
              handler = -1;
              throw r0;
            case 1819:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[17] = r0;
              r37 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r37);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32111 · ?anon_0_
  function make32111(env) {
    return H.capture(function fn32111(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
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
              if (r0 === r4) { block = 545; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 511; continue; }
            case 49:
              handler = 463;
              r2 = r4;
              r1[11] = r4;
              r11 = r1[10];
              if (r10 === r11) { block = 179; continue; }
              if (r5 === r11) { block = 159; continue; }
              if (r4 === r11) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 89; continue; }
              r1[9] = r5;
              block = 322; continue;
            case 89:
              handler = 463;
              r1[9] = r5;
              r11 = r1[4];
              H.close(r11, false);
              r1[9] = r10;
              r11 = r1[1];
              H.close(r11, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 130:
              handler = 463;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 139:
              handler = 463;
              r11 = r1[8];
              r6 = r11;
              r1[9] = r5;
              r12 = r1[4];
              H.close(r12, true);
              throw r11;
            case 159:
              handler = 463;
              r11 = r1[8];
              r6 = r11;
              r1[9] = r10;
              r12 = r1[1];
              H.close(r12, true);
              throw r11;
            case 179:
              handler = 463;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 435; continue; }
              r1[7] = r8;
              r12 = H.scope(null);
              r1[6] = r12;
              r11 = r1[0];
              r12[0] = r9;
              r12[1] = r9;
              r1[2] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[2] = r12;
              r1[1] = r11;
            case 237:
              handler = 463;
              r12 = r1[2];
              r11 = r1[1];
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r1[1] = r11;
              if (r11 === r9) { block = 416; continue; }
              r11 = r1[6];
              r1[9] = r5;
              r11[0] = r12;
              r11 = r11[0];
              r12 = r11.assets;
              r1[3] = r12;
              r11 = null;
              if (!(r12 == r11)) { block = 300; continue; }
              r11 = [];
              r1[3] = r11;
            case 300:
              handler = 463;
              r11 = r1[3];
              r1[5] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[5] = r12;
              r1[4] = r11;
            case 322:
              handler = 463;
              r12 = r1[5];
              r11 = r1[4];
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r1[4] = r11;
              if (r11 === r9) { block = 407; continue; }
              r11 = r1[6];
              r13 = r1[7];
              r1[9] = r4;
              r11[1] = r12;
              r12 = r13[12];
              r13 = r13[9];
              r11 = r11[1];
              r11 = Reflect.apply(r13, r9, [r11]);
              r12 = Reflect.apply(r12, r9, [r11]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 407:
              handler = 463;
              r1[9] = r10;
              block = 237; continue;
            case 416:
              handler = 463;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 435:
              handler = 463;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 454:
              handler = 463;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 463:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[8] = r11;
              r11 = r1[9];
              if (r10 === r11) { block = 502; continue; }
              if (r5 === r11) { block = 493; continue; }
              r1[10] = r4;
              block = 49; continue;
            case 493:
              handler = -1;
              r1[10] = r5;
              block = 49; continue;
            case 502:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 511:
              handler = -1;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 531; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 531:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 543:
              handler = -1;
              throw r0;
            case 545:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F36737
  function make36737(env) {
    return H.capture(function fn36737() {
      return void 0;
    }, env);
  }

  // F36738 · cancel
  function make36738(env) {
    return H.capture(function cancel() {
      const value = env[2];
      const get_cancel = value.cancel;
      const value2 = make38323(void 0);
      Reflect.apply(get_cancel, value, [value2]);
      return void 0;
    }, env);
  }

  // F36739
  function make36739(env) {
    return H.capture(function fn36739(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r5 = arg1;
      r8 = r3[1];
      r7 = r8.onProgress;
      r6 = null;
      if (!(r7 == r6)) {
        r10 = arg2;
        r9 = globalThis;
        r4 = H.globalValue("Number");
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r5]);
        r11 = H.globalValue("Number");
        r11 = Reflect.apply(r11, r1, [r10]);
        r0 = 0;
        r2 = r11 > r0;
        r6 = null;
        if (r2) {
          r9 = H.globalValue("Number");
          r6 = Reflect.apply(r9, r1, [r10]);
        }
        r4 = Reflect.apply(r7, r8, [r4, r6]);
      }
      r4 = globalThis;
      r4 = H.globalValue("Number");
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r5]);
      r5 = env.p;
      r2 = r5[4];
      if (!(!(r4 > r2))) {
        r4 = r3[3];
        if (!(typeof r4 === "function")) {
          r13 = "Trying to call a non-function";
          r4 = H.invalid(r13);
        }
        r5 = r3[2];
        r4 = r5.cancel;
        r3 = make38323(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F36740 · onProgress
  function make36740(env) {
    return H.capture(function onProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r5 = r3[2];
      r4 = r5.onProgress;
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r6 = arg1;
        r3 = r3[6];
        r3 = r3 + r6;
        r2 = Reflect.apply(r4, r5, [r3, r0]);
      }
      return r2;
    }, env);
  }

  // F38323
  function make38323(env) {
    return H.capture(function fn38323() {
      return void 0;
    }, env);
  }

  return make1725(void 0);
};
