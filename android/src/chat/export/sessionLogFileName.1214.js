// Metro 1214 · sessionLogFileName
module.exports = function(H) {
  // F1215
  function make1215(env) {
    return H.capture(function module1214(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_sessionLogFileName = make9267(scope);
      scope[9] = fn_sessionLogFileName;
      scope[10] = make9269(scope);
      scope[11] = make9270(scope);
      scope[12] = make9271(scope);
      scope[13] = make9272(scope);
      scope[14] = make9273(scope);
      scope[15] = make9274(scope);
      scope[16] = make9275(scope);
      scope[17] = make9276(scope);
      scope[18] = make9277(scope);
      scope[19] = make9278(scope);
      scope[20] = make9279(scope);
      scope[21] = make9280(scope);
      scope[22] = make9281(scope);
      scope[23] = make9282(scope);
      scope[24] = make9284(scope);
      scope[25] = make9286(scope);
      scope[26] = make9287(void 0);
      scope[27] = make9288(scope);
      scope[28] = make9289(scope);
      scope[29] = make9290(scope);
      scope[30] = make9291(scope);
      scope[31] = make9293(scope);
      scope[35] = make9295(scope);
      scope[36] = make9296(void 0);
      const fn_utf8Bytes = make9297(void 0);
      scope[37] = fn_utf8Bytes;
      scope[38] = make9299(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EXPORT_MAX_MESSAGES = void 0;
      exports.EXPORT_MAX_PAGES = void 0;
      exports.EXPORT_PAGE_LIMIT = void 0;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make9300(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "bytesToBase64", value2]);
      exports.clearSessionLogCaches = make9285(scope);
      exports.fetchSessionHistory = make9294(scope);
      exports.fetchSessionLog = make9268(scope);
      exports.saveMarkdownToPhone = make9298(scope);
      exports.saveSessionLogToPhone = make9292(scope);
      exports.sessionLogCacheBytes = make9283(scope);
      exports.sessionLogFileName = fn_sessionLogFileName;
      exports.utf8Bytes = fn_utf8Bytes;
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = dependencies[1];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      scope[4] = "dsh-session-log";
      scope[5] = "application/x-dsh-e2ee-chunks";
      scope[6] = 15000;
      scope[7] = 3600000;
      scope[8] = 2;
      exports.EXPORT_PAGE_LIMIT = 200;
      scope[32] = 200;
      exports.EXPORT_MAX_PAGES = 60;
      scope[33] = 60;
      exports.EXPORT_MAX_MESSAGES = 4000;
      scope[34] = 4000;
      return void 0;
    }, env);
  }

  // F9267 · sessionLogFileName
  function make9267(env) {
    return H.capture(function sessionLogFileName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("String");
      r0 = void 0;
      r2 = arg1;
      r6 = Reflect.apply(r3, r0, [r2]);
      r5 = r6.replace;
      r3 = "_";
      r2 = new RegExp("[^A-Za-z0-9_-]", "g");
      r5 = Reflect.apply(r5, r6, [r2, r3]);
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ".zip";
      r1 = "dsh-session-";
      r3 = Reflect.apply(r3, r1, [r5, r2]);
      r1 = r3;
      if (!(!(typeof r4 === "number"))) {
        r2 = env;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[4];
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.deliverableFileName;
        r1 = Reflect.apply(r2, r0, [r3, r4]);
      }
      return r1;
    }, env);
  }

  // F9268 · fetchSessionLog
  function make9268(env) {
    return H.capture(function fetchSessionLog(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F9269 · _fetchSessionLog
  function make9269(env) {
    return H.capture(function _fetchSessionLog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21933(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F9270 · fetchSessionLogOnce
  function make9270(env) {
    return H.capture(function fetchSessionLogOnce(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F9271 · _fetchSessionLogOnce
  function make9271(env) {
    return H.capture(function _fetchSessionLogOnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21934(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F9272 · prepareRequest
  function make9272(env) {
    return H.capture(function prepareRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F9273 · _prepareRequest
  function make9273(env) {
    return H.capture(function _prepareRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21935(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F9274 · fetchSessionLogToCacheFile
  function make9274(env) {
    return H.capture(function fetchSessionLogToCacheFile(arg1, arg2, arg3) {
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

  // F9275 · _fetchSessionLogToCacheFile
  function make9275(env) {
    return H.capture(function _fetchSessionLogToCacheFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21936(r4);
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

  // F9276 · decryptDownloadedFile
  function make9276(env) {
    return H.capture(function decryptDownloadedFile(arg1, arg2, arg3) {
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

  // F9277 · _decryptDownloadedFile
  function make9277(env) {
    return H.capture(function _decryptDownloadedFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21937(r4);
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

  // F9278 · promoteSessionLogTemp
  function make9278(env) {
    return H.capture(function promoteSessionLogTemp(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F9279 · _promoteSessionLogTemp
  function make9279(env) {
    return H.capture(function _promoteSessionLogTemp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21938(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F9280 · dropSessionLogTemp
  function make9280(env) {
    return H.capture(function dropSessionLogTemp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F9281 · _dropSessionLogTemp
  function make9281(env) {
    return H.capture(function _dropSessionLogTemp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21939(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F9282 · sessionLogCacheDir
  function make9282(env) {
    return H.capture(function sessionLogCacheDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/", value2]);
    }, env);
  }

  // F9283 · sessionLogCacheBytes
  function make9283(env) {
    return H.capture(function sessionLogCacheBytes() {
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

  // F9284 · _sessionLogCacheBytes
  function make9284(env) {
    return H.capture(function _sessionLogCacheBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21940(r4);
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

  // F9285 · clearSessionLogCaches
  function make9285(env) {
    return H.capture(function clearSessionLogCaches() {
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

  // F9286 · _clearSessionLogCaches
  function make9286(env) {
    return H.capture(function _clearSessionLogCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21941(r4);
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

  // F9287 · headerValue
  function make9287(env) {
    return H.capture(function headerValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r0 = void 0;
              r5 = void 0;
              r1 = void 0;
              if (r6) { block = 14; continue; }
              return r0;
            case 14:
              handler = -1;
              r3 = arg2;
              r2 = r3.toLowerCase;
              r4 = Reflect.apply(r2, r3, []);
              r2 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r6 = Reflect.apply(r2, r3, [r6]);
              r3 = r6;
              r2 = H.begin(r3);
            case 50:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 178; continue; }
              handler = 171;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 92; continue; }
              r8 = r10;
            case 92:
              handler = 171;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 125; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 125; continue; }
              r8 = r10;
              r7 = r9;
            case 125:
              handler = 171;
              r1 = r8;
              if (r7) { block = 134; continue; }
              H.close(r6, false);
            case 134:
              handler = 171;
              r7 = r5;
              r6 = r7.toLowerCase;
              r6 = Reflect.apply(r6, r7, []);
              if (!(r6 === r4)) { block = 161; continue; }
              r6 = r1;
              if (typeof r6 === "string") { block = 163; continue; }
            case 161:
              handler = 171;
              block = 50; continue;
            case 163:
              handler = -1;
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 171:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 178:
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

  // F9288 · isChunksType
  function make9288(env) {
    return H.capture(function isChunksType(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.startsWith;
        r1 = r1[5];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F9289 · detailOfBody
  function make9289(env) {
    return H.capture(function detailOfBody(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r5 = void 0;
              r2 = void 0;
              r0 = void 0;
              r4 = void 0;
              r1 = void 0;
              r6 = r7.byteLength;
              r3 = 0;
              if (r6 === r3) { block = 275; continue; }
              r6 = env;
              r8 = arg2;
              r2 = r7;
              r9 = r8.sealed;
              if (!r9) { block = 107; continue; }
              r9 = r8.session;
              if (!r9) { block = 107; continue; }
              handler = 102;
              r10 = r6[0];
              r9 = r6[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r5, [r9]);
              r10 = r9.openDownloadEnvelope;
              r9 = r8.session;
              r8 = r8.sealed;
              r8 = r8.request;
              r2 = Reflect.apply(r10, r5, [r9, r8, r7]);
              block = 107; continue;
            case 102:
              handler = -1;
              r8 = caught;
              r2 = r7;
            case 107:
              handler = 267;
              r7 = r6[0];
              r6 = r6[1];
              r6 = r6[11];
              r6 = Reflect.apply(r7, r5, [r6]);
              r6 = r6.utf8Text;
              r0 = Reflect.apply(r6, r5, [r2]);
              handler = 246;
              r2 = globalThis;
              r7 = H.globalValue("JSON");
              r6 = r7.parse;
              r2 = r0;
              r2 = Reflect.apply(r6, r7, [r2]);
              r4 = r2;
              r6 = null;
              r6 = r2 == r6;
              r5 = void 0;
              if (r6) { block = 175; continue; }
              r5 = r2.error;
            case 175:
              handler = 246;
              r6 = "";
              r2 = r6;
              if (!r5) { block = 219; continue; }
              r5 = r4;
              r5 = r5.error;
              r5 = r5.message;
              r2 = r6;
              if (!(typeof r5 === "string")) { block = 219; continue; }
              r4 = r4.error;
              r2 = r4.message;
            case 219:
              handler = 246;
              r1 = r2;
              if (r2) { block = 227; continue; }
              block = 248; continue;
            case 227:
              handler = 246;
              r4 = r1;
              r2 = r4.slice;
              r1 = 200;
              r1 = Reflect.apply(r2, r4, [r3, r1]);
              handler = -1;
              return r1;
            case 246:
              handler = -1;
              r1 = caught;
            case 248:
              handler = -1;
              r2 = r0;
              r1 = r2.slice;
              r0 = 200;
              r0 = Reflect.apply(r1, r2, [r3, r0]);
              return r0;
            case 267:
              handler = -1;
              r0 = caught;
              r0 = "";
              return r0;
            case 275:
              handler = -1;
              r0 = "";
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

  // F9290 · readErrorBytes
  function make9290(env) {
    return H.capture(function readErrorBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F9291 · _readErrorBytes
  function make9291(env) {
    return H.capture(function _readErrorBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21942(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F9292 · saveSessionLogToPhone
  function make9292(env) {
    return H.capture(function saveSessionLogToPhone(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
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

  // F9293 · _saveSessionLogToPhone
  function make9293(env) {
    return H.capture(function _saveSessionLogToPhone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21943(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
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

  // F9294 · fetchSessionHistory
  function make9294(env) {
    return H.capture(function fetchSessionHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F9295 · _fetchSessionHistory
  function make9295(env) {
    return H.capture(function _fetchSessionHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21944(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F9296 · sortBySeq
  function make9296(env) {
    return H.capture(function sortBySeq(arg1) {
      const value = [];
      H.append(value, arg1, 0);
      const get_sort = value.sort;
      const value2 = make21945(void 0);
      return Reflect.apply(get_sort, value, [value2]);
    }, env);
  }

  // F9297 · utf8Bytes
  function make9297(env) {
    return H.capture(function utf8Bytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = arg1;
            r25 = [];
            r23 = r24.length;
            r4 = 0;
            r22 = r4 < r23;
            r9 = 1;
            r8 = 6;
            r5 = 63;
            r6 = 128;
            r11 = 192;
            r10 = 12;
            r12 = 224;
            r13 = 18;
            r14 = 240;
            r15 = 65536;
            r19 = 2048;
            r16 = 55296;
            r17 = 56320;
            r18 = 10;
            r20 = 57343;
            r21 = 56319;
            if (!r22) { block = 363; continue; }
          case 90:
            r23 = r24.charCodeAt;
            r27 = Reflect.apply(r23, r24, [r4]);
            r0 = r4;
            r26 = r27;
            r1 = r0;
            if (!(r27 >= r16)) { block = 197; continue; }
            r26 = r27;
            r1 = r0;
            if (!(r27 <= r21)) { block = 197; continue; }
            r2 = r0 + r9;
            r23 = r24.length;
            r26 = r27;
            r1 = r0;
            if (!(r2 < r23)) { block = 197; continue; }
            r23 = r24.charCodeAt;
            r23 = Reflect.apply(r23, r24, [r2]);
            r26 = r27;
            r1 = r0;
            if (!(r23 >= r17)) { block = 197; continue; }
            r26 = r27;
            r1 = r0;
            if (!(r23 <= r20)) { block = 197; continue; }
            r0 = r27 - r16;
            r3 = r23 - r17;
            r0 = r0 << r18;
            r0 = r15 + r0;
            r26 = r0 + r3;
            r1 = r2;
          case 197:
            if (r26 < r6) { block = 337; continue; }
            if (r26 < r19) { block = 308; continue; }
            if (r26 < r15) { block = 266; continue; }
            r23 = r25.push;
            r2 = r26 >> r13;
            r0 = r26 >> r10;
            r3 = r26 >> r8;
            r7 = r26 & r5;
            r28 = r6 | r7;
            r3 = r3 & r5;
            r29 = r6 | r3;
            r0 = r0 & r5;
            r30 = r6 | r0;
            r31 = r14 | r2;
            r32 = r25;
            r23 = Reflect.apply(r23, r32, [r31, r30, r29, r28]);
            block = 347; continue;
          case 266:
            r23 = r25.push;
            r2 = r26 >> r10;
            r0 = r26 >> r8;
            r3 = r26 & r5;
            r3 = r6 | r3;
            r0 = r0 & r5;
            r0 = r6 | r0;
            r2 = r12 | r2;
            r23 = Reflect.apply(r23, r25, [r2, r0, r3]);
            block = 347; continue;
          case 308:
            r23 = r25.push;
            r2 = r26 >> r8;
            r0 = r26 & r5;
            r0 = r6 | r0;
            r2 = r11 | r2;
            r23 = Reflect.apply(r23, r25, [r2, r0]);
            block = 347; continue;
          case 337:
            r23 = r25.push;
            r23 = Reflect.apply(r23, r25, [r26]);
          case 347:
            r4 = r1 + r9;
            r23 = r24.length;
            if (r4 < r23) { block = 90; continue; }
          case 363:
            r23 = globalThis;
            r24 = H.globalValue("Uint8Array");
            r23 = r24.from;
            r23 = Reflect.apply(r23, r24, [r25]);
            return r23;
        }
      }
    }, env);
  }

  // F9298 · saveMarkdownToPhone
  function make9298(env) {
    return H.capture(function saveMarkdownToPhone(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[38];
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

  // F9299 · _saveMarkdownToPhone
  function make9299(env) {
    return H.capture(function _saveMarkdownToPhone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21946(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[38] = r2;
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

  // F9300 · get
  function make9300(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.bytesToBase64;
    }, env);
  }

  // F21933
  function make21933(env) {
    return H.capture(function fn21933(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make31377(scope));
    }, env);
  }

  // F21934
  function make21934(env) {
    return H.capture(function fn21934(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31378(scope));
    }, env);
  }

  // F21935
  function make21935(env) {
    return H.capture(function fn21935(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31379(scope));
    }, env);
  }

  // F21936
  function make21936(env) {
    return H.capture(function fn21936(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31380(scope));
    }, env);
  }

  // F21937
  function make21937(env) {
    return H.capture(function fn21937(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make31381(scope));
    }, env);
  }

  // F21938
  function make21938(env) {
    return H.capture(function fn21938(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31382(scope));
    }, env);
  }

  // F21939
  function make21939(env) {
    return H.capture(function fn21939(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31383(scope));
    }, env);
  }

  // F21940
  function make21940(env) {
    return H.capture(function fn21940() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31384(scope));
    }, env);
  }

  // F21941
  function make21941(env) {
    return H.capture(function fn21941() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31385(scope));
    }, env);
  }

  // F21942
  function make21942(env) {
    return H.capture(function fn21942(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31386(scope));
    }, env);
  }

  // F21943
  function make21943(env) {
    return H.capture(function fn21943(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31387(scope));
    }, env);
  }

  // F21944
  function make21944(env) {
    return H.capture(function fn21944(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make31388(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21945
  function make21945(env) {
    return H.capture(function fn21945(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r4 = arg1;
      r3 = arg2;
      r5 = r4.seq;
      r2 = r3.seq;
      r2 = r5 - r2;
      if (!(r2)) {
        r4 = r4.time;
        r1 = null;
        if (!(!(r4 == r1))) {
          r4 = 0;
        }
        r3 = r3.time;
        if (!(!(r3 == r1))) {
          r3 = 0;
        }
        r2 = r4 - r3;
      }
      return r2;
    }, env);
  }

  // F21946
  function make21946(env) {
    return H.capture(function fn21946(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31389(scope));
    }, env);
  }

  // F31377 · ?anon_0_
  function make31377(env) {
    return H.capture(function fn31377(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 221; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 184; continue; }
              handler = 173;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 145; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r8 = r1[0];
              r5[0] = r8;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r1[2];
              r5[2] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.withDownloadRetry;
              r5 = make36350(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 145:
              handler = 173;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 164:
              handler = 173;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 173:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 184:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 207; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 207:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 219:
              handler = -1;
              throw r0;
            case 221:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31378 · ?anon_0_
  function make31378(env) {
    return H.capture(function fn31378(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 773; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = "err.export.downloadFailed";
              r11 = globalThis;
              r10 = env.p;
              r9 = "timeout";
              r8 = "network";
              if (r15 === r7) { block = 739; continue; }
            case 63:
              handler = 704;
              r2 = r4;
              r1[8] = r4;
              r15 = r1[7];
              if (r14 === r15) { block = 460; continue; }
              if (r5 === r15) { block = 358; continue; }
              if (r4 === r15) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 123; continue; }
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 123:
              handler = 704;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 146:
              handler = 704;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 155:
              handler = 704;
              r16 = r1[3];
              r15 = r1[4];
              r17 = r1[5];
              r6 = r17;
              r1[6] = r14;
              r16[5] = r17;
              r17 = r16[5];
              r16[2] = r17;
              r16 = r16[5];
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[6];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.DownloadClockSkew;
              r15 = r16 instanceof r15;
              r16 = r1[3];
              if (r15) { block = 306; continue; }
              r15 = r1[4];
              r17 = r16[5];
              r18 = r15[0];
              r15 = r15[1];
              r15 = r15[7];
              r15 = Reflect.apply(r18, r13, [r15]);
              r15 = r15.NativeDownloadError;
              r15 = r17 instanceof r15;
              if (!r15) { block = 296; continue; }
              r15 = r1[3];
              r15 = r15[5];
              r15 = r15.code;
              if (r15 === r8) { block = 318; continue; }
              r15 = r1[3];
              r15 = r15[5];
              r15 = r15.code;
              if (r15 === r9) { block = 318; continue; }
            case 296:
              handler = 704;
              r15 = r1[3];
              r15 = r15[5];
              throw r15;
            case 306:
              handler = 704;
              r15 = r16[3];
              r15 = r15 - r5;
              r16[3] = r15;
            case 318:
              handler = 704;
              r16 = r1[3];
              r15 = r16[3];
              r15 = r15 + r5;
              r16[3] = r15;
              r15 = r1[4];
              r16 = r16[3];
              r15 = r15[8];
              if (r16 < r15) { block = 628; continue; }
              block = 550; continue;
            case 358:
              handler = 704;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 432; continue; }
              r15 = r1[3];
              r15[4] = r0;
              r16 = r1[4];
              r1[6] = r5;
              r18 = r16[15];
              r17 = r15[0];
              r16 = r15[1];
              r15 = r15[4];
              r16 = Reflect.apply(r18, r13, [r17, r16, r15]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 432:
              handler = 704;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 451:
              handler = 704;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 460:
              handler = 704;
              if (r3 === r5) { block = 695; continue; }
              if (r3 === r4) { block = 676; continue; }
              r1[4] = r10;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r15[1] = r13;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r16 = r10[9];
              r16 = Reflect.apply(r16, r13, [r18, r17]);
              r15[1] = r16;
              r15[3] = r14;
              r16 = r15[3];
              r15 = r10[8];
              if (r16 < r15) { block = 628; continue; }
            case 550:
              handler = 704;
              r15 = r1[3];
              r16 = r15[2];
              r15 = H.globalValue("Error");
              r15 = r16 instanceof r15;
              if (r15) { block = 618; continue; }
              r15 = r1[4];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[8];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.LocalizedError;
              r16 = void 0;
              r22 = r16;
              r21 = r12;
              r15 = Reflect.construct(r15, [r21]);
              r15 = H.isObject(r15) ? r15 : r16;
              block = 626; continue;
            case 618:
              handler = 704;
              r16 = r1[3];
              r15 = r16[2];
            case 626:
              handler = 704;
              throw r15;
            case 628:
              handler = 704;
              r15 = r1[3];
              r16 = r1[4];
              r16 = r16[13];
              r15 = r15[0];
              r16 = Reflect.apply(r16, r13, [r15]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 676:
              handler = 704;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 695:
              handler = 704;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 704:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[5] = r15;
              r15 = r1[6];
              if (r14 === r15) { block = 730; continue; }
              r1[7] = r4;
              block = 63; continue;
            case 730:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 739:
              handler = -1;
              if (r3 === r5) { block = 771; continue; }
              if (r3 === r4) { block = 759; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 759:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 771:
              handler = -1;
              throw r0;
            case 773:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31379 · ?anon_0_
  function make31379(env) {
    return H.capture(function fn31379(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 587; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 550; continue; }
              handler = 539;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 295; continue; }
              r5 = 1;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r11 = void 0;
              r7 = Reflect.apply(r8, r11, [r7]);
              r10 = r7.sealDownloadRequest;
              r9 = r5[1];
              r7 = r5[0];
              r8 = r7.url;
              r7 = "{}";
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r5[2] = r7;
              r8 = r5[2];
              r5 = r1[1];
              r7 = {headers: null, sealed: null, session: null};
              r9 = r5[0];
              r9 = r9.headers;
              if (r8) { block = 200; continue; }
              r7.headers = r9;
              r8 = r5[1];
              r7.session = r8;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r7;
              return r8;
            case 200:
              handler = 539;
              r8 = {};
              r16 = r8;
              r15 = r9;
              r9 = H.spread(r16, r15);
              r9 = r5[2];
              r15 = r9.headers;
              r16 = r8;
              r9 = H.spread(r16, r15);
              r7.headers = r8;
              r8 = r5[2];
              r7.sealed = r8;
              r5 = r5[1];
              r7.session = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 267:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 286:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 295:
              handler = 539;
              r5 = 1;
              if (r3 === r5) { block = 530; continue; }
              if (r3 === r4) { block = 511; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r11 = r1[0];
              r10[0] = r11;
              r8 = void 0;
              r10[1] = r8;
              r10[2] = r8;
              r9 = r11.e2ee;
              if (r9) { block = 358; continue; }
              r9 = null;
            case 358:
              handler = 539;
              r10[1] = r9;
              r10 = globalThis;
              r12 = H.globalValue("Boolean");
              r10 = r9;
              if (!r10) { block = 386; continue; }
              r13 = r9.proto;
              r10 = r13 === r4;
            case 386:
              handler = 539;
              if (!r10) { block = 395; continue; }
              r10 = r9.deviceKey;
            case 395:
              handler = 539;
              if (!r10) { block = 404; continue; }
              r10 = r9.keyId;
            case 404:
              handler = 539;
              r10 = Reflect.apply(r12, r8, [r10]);
              if (!r9) { block = 415; continue; }
              if (r10) { block = 457; continue; }
            case 415:
              handler = 539;
              r10 = {headers: null, sealed: null, session: null};
              r11 = r11.headers;
              r10.headers = r11;
              r10.session = r9;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r10;
              return r9;
            case 457:
              handler = 539;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.ensureRandom;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 511:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 530:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 539:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 550:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 585; continue; }
              if (r3 === r4) { block = 573; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 573:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 585:
              handler = -1;
              throw r0;
            case 587:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31380 · ?anon_0_
  function make31380(env) {
    return H.capture(function fn31380(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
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
              if (r0 === r4) { block = 2772; continue; }
              r0 = arg2;
              r3 = arg1;
              r44 = r2;
              r7 = 3;
              r43 = 0;
              r42 = void 0;
              r41 = "err.export.emptyZip";
              r5 = 1;
              r40 = env.p;
              r39 = globalThis;
              r38 = ".raw";
              r37 = "/";
              r36 = "";
              r35 = "user";
              r34 = 5;
              r33 = 4;
              r32 = "svc.file.needsUpdate";
              r31 = "unavailable";
              r30 = 6;
              r29 = 9;
              r28 = 13;
              r27 = 12;
              r26 = 10;
              r25 = 11;
              r24 = "content-type";
              r23 = 300;
              r22 = 200;
              r21 = 7;
              r20 = 8;
              r18 = 400;
              r17 = "network";
              r16 = 500;
              r15 = 429;
              r14 = "HTTP ";
              r13 = 408;
              r12 = " ";
              r11 = "err.export.needsEncryption";
              r10 = "err.export.downloadFailed";
              r9 = 14;
              r8 = 15;
              if (r44 === r7) { block = 2738; continue; }
            case 176:
              handler = 2703;
              r2 = r4;
              r1[8] = r4;
              r44 = r1[7];
              switch (r44) {
                case 0: block = 2346; break;
                case 1: block = 2231; break;
                case 2: block = 2121; break;
                case 3: block = 2058; break;
                case 4: block = 1903; break;
                case 5: block = 1419; break;
                case 6: block = 1103; break;
                case 7: block = 1023; break;
                case 8: block = 767; break;
                case 9: block = 684; break;
                case 10: block = 601; break;
                case 11: block = 520; break;
                case 12: block = 437; break;
                case 13: block = 349; break;
                case 14: block = 205; break;
                default: block = 2620;
              }
              continue;
            case 205:
              handler = 2703;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 321; continue; }
              r44 = r1[3];
              r44 = r44[10];
              if (r44 <= r43) { block = 273; continue; }
              r44 = r1[3];
              r45 = {name: null, path: null};
              r46 = r44[1];
              r45.name = r46;
              r44 = r44[5];
              r45.path = r44;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r45;
              return r44;
            case 273:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r45 = r45[21];
              r44 = r44[5];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 321:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 340:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 349:
              handler = 2703;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 409; continue; }
              r44 = r1[3];
              r45 = r1[4];
              r44[10] = r0;
              r45 = r45[21];
              r44 = r44[4];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 409:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 428:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 437:
              handler = 2703;
              if (r3 === r5) { block = 511; continue; }
              if (r3 === r4) { block = 492; continue; }
              r44 = r1[4];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[8];
              r44 = Reflect.apply(r45, r42, [r44]);
              r44 = r44.LocalizedError;
              r45 = void 0;
              r54 = r45;
              r53 = r10;
              r44 = Reflect.construct(r44, [r53]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 492:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 511:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 520:
              handler = 2703;
              if (r3 === r5) { block = 592; continue; }
              if (r3 === r4) { block = 573; continue; }
              r44 = r1[3];
              r45 = {name: null, path: null};
              r46 = r44[1];
              r45.name = r46;
              r44 = r44[5];
              r45.path = r44;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r45;
              return r44;
            case 573:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 592:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 601:
              handler = 2703;
              if (r3 === r5) { block = 675; continue; }
              if (r3 === r4) { block = 656; continue; }
              r44 = r1[4];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[8];
              r44 = Reflect.apply(r45, r42, [r44]);
              r44 = r44.LocalizedError;
              r45 = void 0;
              r54 = r45;
              r53 = r11;
              r44 = Reflect.construct(r44, [r53]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 656:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 675:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 684:
              handler = 2703;
              if (r3 === r5) { block = 758; continue; }
              if (r3 === r4) { block = 739; continue; }
              r44 = r1[4];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[8];
              r44 = Reflect.apply(r45, r42, [r44]);
              r44 = r44.LocalizedError;
              r45 = void 0;
              r54 = r45;
              r53 = r41;
              r44 = Reflect.construct(r44, [r53]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 739:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 758:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 767:
              handler = 2703;
              if (r3 === r5) { block = 1014; continue; }
              if (r3 === r4) { block = 995; continue; }
              r44 = r1[3];
              r45 = r44[6];
              r47 = r45.status;
              r44 = r44[8];
              r46 = r36;
              if (!r44) { block = 828; continue; }
              r44 = r1[3];
              r45 = r44[8];
              r44 = H.globalValue("HermesInternal");
              r44 = r44.concat;
              r46 = Reflect.apply(r44, r12, [r45]);
            case 828:
              handler = 2703;
              r44 = r1[3];
              r45 = H.globalValue("HermesInternal");
              r45 = r45.concat;
              r45 = Reflect.apply(r45, r14, [r47, r46]);
              r44[9] = r45;
              r44 = r44[6];
              r44 = r44.status;
              if (r44 === r13) { block = 931; continue; }
              r44 = r1[3];
              r44 = r44[6];
              r44 = r44.status;
              if (r44 === r15) { block = 931; continue; }
              r44 = r1[3];
              r44 = r44[6];
              r44 = r44.status;
              if (r44 >= r16) { block = 931; continue; }
              r44 = r1[3];
              r46 = H.globalValue("Error");
              r53 = r44[9];
              r45 = void 0;
              r54 = r45;
              r44 = Reflect.construct(r46, [r53]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 931:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r46 = r45[0];
              r45 = r45[1];
              r45 = r45[7];
              r45 = Reflect.apply(r46, r42, [r45]);
              r47 = r45.NativeDownloadError;
              r52 = r44[9];
              r44 = r44[6];
              r51 = r44.status;
              r45 = void 0;
              r54 = r45;
              r53 = r17;
              r44 = Reflect.construct(r47, [r53, r52, r51]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 995:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 1014:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1023:
              handler = 2703;
              if (r3 === r5) { block = 1094; continue; }
              if (r3 === r4) { block = 1075; continue; }
              r44 = r1[4];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[6];
              r44 = Reflect.apply(r45, r42, [r44]);
              r44 = r44.DownloadClockSkew;
              r45 = void 0;
              r54 = r45;
              r44 = Reflect.construct(r44, []);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 1075:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 1094:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1103:
              handler = 2703;
              if (r3 === r5) { block = 1410; continue; }
              if (r3 === r4) { block = 1391; continue; }
              r44 = r1[3];
              r44[7] = r0;
              r44 = r44[6];
              r44 = r44.status;
              if (!(r44 === r18)) { block = 1239; continue; }
              r44 = r1[3];
              r45 = r1[4];
              r46 = r45[0];
              r45 = r45[1];
              r45 = r45[6];
              r45 = Reflect.apply(r46, r42, [r45]);
              r47 = r45.adoptClockSkew;
              r44 = r44[2];
              r46 = r44.session;
              if (r46) { block = 1183; continue; }
              r46 = {};
            case 1183:
              handler = 2703;
              r44 = r1[3];
              r44 = r44[2];
              r44 = r44.sealed;
              r45 = null;
              if (!r44) { block = 1221; continue; }
              r44 = r1[3];
              r44 = r44[2];
              r44 = r44.sealed;
              r45 = r44.request;
            case 1221:
              handler = 2703;
              r44 = r1[3];
              r44 = r44[7];
              r44 = Reflect.apply(r47, r42, [r46, r45, r44]);
              if (r44) { block = 1343; continue; }
            case 1239:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r48 = r45[28];
              r47 = r44[7];
              if (r47) { block = 1281; continue; }
              r44 = H.globalValue("Uint8Array");
              r45 = void 0;
              r54 = r45;
              r53 = 0;
              r44 = Reflect.construct(r44, [r53]);
              r47 = H.isObject(r44) ? r44 : r45;
            case 1281:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r46 = r44[2];
              r46 = Reflect.apply(r48, r42, [r47, r46]);
              r44[8] = r46;
              r45 = r45[21];
              r44 = r44[4];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r20;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1343:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r45 = r45[21];
              r44 = r44[4];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r21;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1391:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 1410:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1419:
              handler = 2703;
              if (r3 === r5) { block = 1894; continue; }
              if (r3 === r4) { block = 1871; continue; }
              r44 = r1[3];
              r44[6] = r0;
              r1[6] = r43;
              r44 = r44[6];
              r44 = r44.status;
              if (r44 < r22) { block = 1823; continue; }
              r44 = r1[3];
              r44 = r44[6];
              r44 = r44.status;
              if (r44 >= r23) { block = 1823; continue; }
              r44 = r1[3];
              r44 = r44[6];
              r44 = r44.bytes;
              if (r44 <= r43) { block = 1775; continue; }
              r44 = r1[3];
              r46 = r1[4];
              r45 = r46[27];
              r46 = r46[26];
              r44 = r44[6];
              r44 = r44.headers;
              r44 = Reflect.apply(r46, r42, [r44, r24]);
              r45 = Reflect.apply(r45, r42, [r44]);
              r44 = r1[3];
              r44 = r44[2];
              r44 = r44.sealed;
              if (r45) { block = 1650; continue; }
              r45 = r1[3];
              r46 = r1[4];
              if (r44) { block = 1610; continue; }
              r49 = r46[19];
              r48 = r45[4];
              r47 = r45[5];
              r48 = Reflect.apply(r49, r42, [r48, r47]);
              r1[7] = r25;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r47 = {value: null, done: false};
              r47.value = r48;
              return r47;
            case 1610:
              handler = 2703;
              r46 = r46[21];
              r45 = r45[4];
              r46 = Reflect.apply(r46, r42, [r45]);
              r1[7] = r26;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1650:
              handler = 2703;
              if (!r44) { block = 1669; continue; }
              r44 = r1[3];
              r44 = r44[2];
              r44 = r44.session;
              if (r44) { block = 1717; continue; }
            case 1669:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r45 = r45[21];
              r44 = r44[4];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r27;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1717:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r47 = r45[17];
              r46 = r44[2];
              r45 = r44[4];
              r44 = r44[5];
              r45 = Reflect.apply(r47, r42, [r46, r45, r44]);
              r1[7] = r28;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1775:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r45 = r45[21];
              r44 = r44[4];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r29;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1823:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r45 = r45[29];
              r44 = r44[4];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r30;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1871:
              handler = 2703;
              r1[6] = r43;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 1894:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1903:
              handler = 2703;
              if (r3 === r5) { block = 2049; continue; }
              if (r3 === r4) { block = 2030; continue; }
              r45 = r1[3];
              r44 = r1[4];
              r45 = r45[11];
              r46 = r44[0];
              r44 = r44[1];
              r44 = r44[7];
              r44 = Reflect.apply(r46, r42, [r44]);
              r44 = r44.NativeDownloadError;
              r44 = r45 instanceof r44;
              if (!r44) { block = 1973; continue; }
              r44 = r1[3];
              r44 = r44[11];
              r44 = r44.code;
              if (r44 === r31) { block = 1983; continue; }
            case 1973:
              handler = 2703;
              r44 = r1[3];
              r44 = r44[11];
              throw r44;
            case 1983:
              handler = 2703;
              r44 = r1[4];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[8];
              r44 = Reflect.apply(r45, r42, [r44]);
              r44 = r44.LocalizedError;
              r45 = void 0;
              r54 = r45;
              r53 = r32;
              r44 = Reflect.construct(r44, [r53]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 2030:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2049:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2058:
              handler = 2703;
              r44 = r1[3];
              r45 = r1[4];
              r46 = r1[5];
              r6 = r46;
              r1[6] = r43;
              r44[11] = r46;
              r45 = r45[21];
              r44 = r44[4];
              r45 = Reflect.apply(r45, r42, [r44]);
              r1[7] = r33;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2121:
              handler = 2703;
              if (r3 === r5) { block = 2222; continue; }
              if (r3 === r4) { block = 2203; continue; }
              r44 = r1[3];
              r45 = r1[4];
              r1[6] = r5;
              r46 = r45[0];
              r45 = r45[1];
              r45 = r45[10];
              r45 = Reflect.apply(r46, r42, [r45]);
              r45 = r45.withTransferPermit;
              r44 = make36353(r44);
              r45 = Reflect.apply(r45, r42, [r35, r42, r44]);
              r1[7] = r34;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2203:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2222:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2231:
              handler = 2703;
              if (r3 === r5) { block = 2337; continue; }
              if (r3 === r4) { block = 2318; continue; }
              r44 = r1[3];
              r45 = r1[4];
              r45 = r45[3];
              r45 = r45.default;
              r46 = r45.fs;
              r45 = r46.mkdir;
              r44 = r44[3];
              r46 = Reflect.apply(r45, r46, [r44]);
              r45 = r46.catch;
              r44 = make36352(r42);
              r45 = Reflect.apply(r45, r46, [r44]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2318:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2337:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2346:
              handler = 2703;
              if (r3 === r5) { block = 2611; continue; }
              if (r3 === r4) { block = 2592; continue; }
              r1[4] = r40;
              r45 = H.scope(r40);
              r1[3] = r45;
              r44 = r1[0];
              r45[0] = r44;
              r47 = r1[1];
              r45[1] = r47;
              r44 = r1[2];
              r45[2] = r44;
              r45[3] = r42;
              r45[4] = r42;
              r45[5] = r42;
              r45[6] = r42;
              r45[7] = r42;
              r45[8] = r42;
              r45[9] = r42;
              r45[10] = r42;
              r44 = r40[23];
              r46 = Reflect.apply(r44, r42, []);
              r45[3] = r46;
              r44 = H.globalValue("HermesInternal");
              r44 = r44.concat;
              r54 = r36;
              r53 = r46;
              r52 = r37;
              r51 = r47;
              r50 = r38;
              r44 = Reflect.apply(r44, r54, [r53, r52, r51, r50]);
              r45[4] = r44;
              r44 = H.globalValue("HermesInternal");
              r44 = r44.concat;
              r44 = Reflect.apply(r44, r36, [r46, r37, r47]);
              r45[5] = r44;
              r44 = r40[3];
              r44 = r44.default;
              r46 = r44.fs;
              r45 = r46.mkdir;
              r44 = r40[3];
              r44 = r44.default;
              r44 = r44.fs;
              r44 = r44.dirs;
              r44 = r44.CacheDir;
              r46 = Reflect.apply(r45, r46, [r44]);
              r45 = r46.catch;
              r44 = make36351(r42);
              r45 = Reflect.apply(r45, r46, [r44]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2592:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2611:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2620:
              handler = 2703;
              if (r3 === r5) { block = 2694; continue; }
              if (r3 === r4) { block = 2675; continue; }
              r44 = r1[4];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[8];
              r44 = Reflect.apply(r45, r42, [r44]);
              r44 = r44.LocalizedError;
              r45 = void 0;
              r54 = r45;
              r53 = r41;
              r44 = Reflect.construct(r44, [r53]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 2675:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2694:
              handler = 2703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2703:
              handler = -1;
              r44 = caught;
              r6 = r44;
              r1[5] = r44;
              r44 = r1[6];
              if (r43 === r44) { block = 2729; continue; }
              r1[7] = r7;
              block = 176; continue;
            case 2729:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 2738:
              handler = -1;
              if (r3 === r5) { block = 2770; continue; }
              if (r3 === r4) { block = 2758; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2758:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2770:
              handler = -1;
              throw r0;
            case 2772:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r53 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r53);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31381 · ?anon_0_
  function make31381(env) {
    return H.capture(function fn31381(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 251; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 214; continue; }
              handler = 203;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 175; continue; }
              r5 = r1[0];
              r11 = r1[1];
              r10 = r1[2];
              r9 = r5.session;
              r5 = r5.sealed;
              if (!r9) { block = 89; continue; }
              if (r5) { block = 108; continue; }
            case 89:
              handler = 203;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: 0, done: true};
              return r7;
            case 108:
              handler = 203;
              r7 = env.p;
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r8 = void 0;
              r7 = Reflect.apply(r12, r8, [r7]);
              r7 = r7.openFileNative;
              r15 = r5.request;
              r17 = void 0;
              r16 = r9;
              r14 = r11;
              r13 = r10;
              r7 = Reflect.apply(r7, r17, [r16, r15, r14, r13]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 175:
              handler = 203;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 194:
              handler = 203;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 203:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 214:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 237; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 237:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 249:
              handler = -1;
              throw r0;
            case 251:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31382 · ?anon_0_
  function make31382(env) {
    return H.capture(function fn31382(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 418; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 381; continue; }
              handler = 370;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 226; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 370;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 370;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 370;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.mv;
              r8 = r7[0];
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 198:
              handler = 370;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 217:
              handler = 370;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 226:
              handler = 370;
              r5 = 1;
              if (r3 === r5) { block = 361; continue; }
              if (r3 === r4) { block = 342; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.unlink;
              r9 = Reflect.apply(r7, r8, [r9]);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make36354(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 342:
              handler = 370;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 361:
              handler = 370;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 370:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 381:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 404; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 404:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 416:
              handler = -1;
              throw r0;
            case 418:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31383 · ?anon_0_
  function make31383(env) {
    return H.capture(function fn31383(arg1) {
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
              r7 = make36355(r7);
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

  // F31384 · ?anon_0_
  function make31384(env) {
    return H.capture(function fn31384() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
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
              if (r0 === r4) { block = 770; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 4;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = 5;
              r8 = "directory";
              if (r17 === r7) { block = 736; continue; }
            case 69:
              handler = 675;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r15 === r17) { block = 534; continue; }
              if (r5 === r17) { block = 511; continue; }
              if (r4 === r17) { block = 286; continue; }
              if (r7 === r17) { block = 266; continue; }
              if (r16 === r17) { block = 256; continue; }
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 217; continue; }
              r17 = r1[2];
              r17[4] = r0;
              r18 = r17[4];
              if (!r18) { block = 211; continue; }
              r17 = r17[4];
              r17 = r17.type;
              if (r17 === r8) { block = 211; continue; }
              r17 = r1[2];
              r19 = H.globalValue("Number");
              r18 = r19.isFinite;
              r17 = r17[4];
              r17 = r17.size;
              r17 = Reflect.apply(r18, r19, [r17]);
              if (!r17) { block = 211; continue; }
              r18 = r1[2];
              r19 = r18[2];
              r17 = r18[4];
              r17 = r17.size;
              r17 = r19 + r17;
              r18[2] = r17;
            case 211:
              handler = 675;
              r1[5] = r4;
              block = 260; continue;
            case 217:
              handler = 675;
              r1[5] = r15;
              r17 = r1[0];
              H.close(r17, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 247:
              handler = 675;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 256:
              handler = 675;
              r1[5] = r4;
            case 260:
              handler = 675;
              r1[5] = r15;
              block = 338; continue;
            case 266:
              handler = 675;
              r17 = r1[4];
              r6 = r17;
              r1[5] = r15;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 286:
              handler = 675;
              if (r3 === r5) { block = 502; continue; }
              if (r3 === r4) { block = 479; continue; }
              r17 = r1[2];
              r17[1] = r0;
              r1[5] = r15;
              r17[2] = r15;
              r17 = r17[1];
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 338:
              handler = 675;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[0] = r17;
              if (r17 === r13) { block = 452; continue; }
              r17 = r1[2];
              r17[3] = r18;
              r18 = r1[3];
              r1[5] = r7;
              r18 = r18[3];
              r18 = r18.default;
              r19 = r18.fs;
              r18 = r19.stat;
              r21 = r17[0];
              r20 = r17[3];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r10, [r21, r11, r20]);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 452:
              handler = 675;
              r17 = r1[2];
              r18 = r17[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 479:
              handler = 675;
              r1[5] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 502:
              handler = 675;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 511:
              handler = 675;
              r1[5] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: 0, done: true};
              return r17;
            case 534:
              handler = 675;
              if (r3 === r5) { block = 666; continue; }
              if (r3 === r4) { block = 647; continue; }
              r1[3] = r14;
              r17 = H.scope(null);
              r1[2] = r17;
              r17[0] = r13;
              r17[1] = r13;
              r17[2] = r13;
              r17[3] = r13;
              r17[4] = r13;
              r18 = r14[23];
              r19 = Reflect.apply(r18, r13, []);
              r17[0] = r19;
              r1[5] = r5;
              r17 = r14[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.ls;
              r18 = Reflect.apply(r17, r18, [r19]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 647:
              handler = 675;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 666:
              handler = 675;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 675:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r15 === r17) { block = 727; continue; }
              if (r5 === r17) { block = 718; continue; }
              if (r4 === r17) { block = 709; continue; }
              r1[6] = r16;
              block = 69; continue;
            case 709:
              handler = -1;
              r1[6] = r7;
              block = 69; continue;
            case 718:
              handler = -1;
              r1[6] = r5;
              block = 69; continue;
            case 727:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 736:
              handler = -1;
              if (r3 === r5) { block = 768; continue; }
              if (r3 === r4) { block = 756; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 756:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 768:
              handler = -1;
              throw r0;
            case 770:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31385 · ?anon_0_
  function make31385(env) {
    return H.capture(function fn31385() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 438; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 404; continue; }
            case 49:
              handler = 376;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 254; continue; }
              if (r5 === r6) { block = 231; continue; }
              if (r4 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (!(r3 === r4)) { block = 129; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 118:
              handler = 376;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 199; continue; }
              if (r0) { block = 135; continue; }
            case 129:
              handler = 376;
              r1[2] = r10;
              block = 235; continue;
            case 135:
              handler = 376;
              r6 = r1[0];
              r11 = r1[1];
              r11 = r11[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r6 = r6[0];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 199:
              handler = 376;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 222:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 231:
              handler = 376;
              r1[2] = r10;
            case 235:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 376;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 348; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r1[2] = r5;
              r11 = r9[23];
              r12 = Reflect.apply(r11, r8, []);
              r6[0] = r12;
              r6 = r9[3];
              r6 = r6.default;
              r11 = r6.fs;
              r6 = r11.exists;
              r11 = Reflect.apply(r6, r11, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 348:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 367:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 376:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 395; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 395:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 404:
              handler = -1;
              if (r3 === r5) { block = 436; continue; }
              if (r3 === r4) { block = 424; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 424:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 436:
              handler = -1;
              throw r0;
            case 438:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31386 · ?anon_0_
  function make31386(env) {
    return H.capture(function fn31386(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 349; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = "base64";
              if (r6 === r7) { block = 315; continue; }
            case 53:
              handler = 287;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 163; continue; }
              if (r5 === r6) { block = 144; continue; }
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 112; continue; }
              r6 = r1[1];
              r12 = Reflect.apply(r6, r9, [r0]);
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 112:
              handler = 287;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 135:
              handler = 287;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 144:
              handler = 287;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 163:
              handler = 287;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r13 = r1[0];
              r1[3] = r5;
              r12 = r10[0];
              r6 = r10[1];
              r6 = r6[11];
              r6 = Reflect.apply(r12, r9, [r6]);
              r6 = r6.base64ToBytes;
              r1[1] = r6;
              r6 = r10[3];
              r6 = r6.default;
              r12 = r6.fs;
              r6 = r12.readFile;
              r12 = Reflect.apply(r6, r12, [r13, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 259:
              handler = 287;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 278:
              handler = 287;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 287:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 306; continue; }
              r1[2] = r5;
              block = 53; continue;
            case 306:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 315:
              handler = -1;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 335; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 335:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 347:
              handler = -1;
              throw r0;
            case 349:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31387 · ?anon_0_
  function make31387(env) {
    return H.capture(function fn31387(arg1) {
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
              if (r0 === r4) { block = 474; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 437; continue; }
              handler = 426;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 231; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 125; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 102:
              handler = 426;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 152; continue; }
            case 125:
              handler = 426;
              r8 = r1[1];
              r9 = r8[1];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 152:
              handler = 426;
              r8 = r1[2];
              r9 = r8[21];
              r7 = r7[0];
              r8 = r7.path;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 203:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 231:
              handler = 426;
              r5 = 1;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 398; continue; }
              r8 = env.p;
              r1[2] = r8;
              r9 = H.scope(null);
              r1[1] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r10 = void 0;
              r9[1] = r10;
              r9 = "path";
              r9 = r9 in r7;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r8 = Reflect.apply(r11, r10, [r8]);
              if (r9) { block = 349; continue; }
              r12 = r8.saveLocalFile;
              r11 = r7.name;
              r9 = r7.base64;
              r11 = Reflect.apply(r12, r10, [r11, r9]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r11;
              return r9;
            case 349:
              handler = 426;
              r9 = r8.saveLocalFileFromPath;
              r8 = r7.name;
              r7 = r7.path;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 398:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 417:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 426:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 437:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 472; continue; }
              if (r3 === r4) { block = 460; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 460:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 472:
              handler = -1;
              throw r0;
            case 474:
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

  // F31388 · ?anon_0_
  function make31388(env) {
    return H.capture(function fn31388(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 986; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r15 = 0;
              r14 = void 0;
              r5 = 1;
              r13 = env.p;
              r12 = "pages";
              r11 = globalThis;
              r10 = "cursor";
              r9 = "messages";
              r8 = null;
              if (r16 === r7) { block = 952; continue; }
            case 65:
              handler = 917;
              r2 = r4;
              r1[9] = r4;
              r16 = r1[8];
              if (r15 === r16) { block = 786; continue; }
              if (r5 === r16) { block = 565; continue; }
              if (r4 === r16) { block = 114; continue; }
              r16 = r1[6];
              r6 = r16;
              r1[7] = r15;
              r17 = r1[2];
              H.close(r17, true);
              throw r16;
            case 114:
              handler = 917;
              if (r3 === r5) { block = 556; continue; }
              if (r3 === r4) { block = 537; continue; }
              r16 = r1[4];
              r16[7] = r0;
              r17 = r16[5];
              r17 = r17 + r5;
              r16[5] = r17;
              r16 = r16[7];
              r16 = r16.items;
              r1[3] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[3] = r17;
              r1[2] = r16;
            case 175:
              handler = 917;
              r17 = r1[3];
              r16 = r1[2];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[2] = r16;
              if (r16 === r14) { block = 290; continue; }
              r16 = r1[4];
              r1[7] = r5;
              r16[8] = r17;
              r18 = r16[2];
              r17 = r18.has;
              r16 = r16[8];
              r16 = r16.id;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 284; continue; }
              r16 = r1[4];
              r19 = r16[2];
              r18 = r19.add;
              r17 = r16[8];
              r17 = r17.id;
              r17 = Reflect.apply(r18, r19, [r17]);
              r18 = r16[3];
              r17 = r18.push;
              r16 = r16[8];
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[7] = r15;
              block = 175; continue;
            case 284:
              handler = 917;
              r1[7] = r15;
              block = 175; continue;
            case 290:
              handler = 917;
              r16 = r1[4];
              r18 = r16[1];
              r17 = r18.onPage;
              if (r17 == r8) { block = 344; continue; }
              r19 = r1[4];
              r16 = {pages: null, count: null};
              r20 = r19[5];
              r16.pages = r20;
              r19 = r19[3];
              r19 = r19.length;
              r16.count = r19;
              r16 = Reflect.apply(r17, r18, [r16]);
            case 344:
              handler = 917;
              r16 = r1[4];
              r16 = r16[7];
              r18 = r16.hasMore;
              r16 = r1[4];
              r17 = r1[5];
              if (r18) { block = 419; continue; }
              r19 = {items: null, complete: true, pages: null};
              r20 = r17[36];
              r18 = r16[3];
              r18 = Reflect.apply(r20, r14, [r18]);
              r19.items = r18;
              r18 = r16[5];
              r19.pages = r18;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 419:
              handler = 917;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[13];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.olderPageCursor;
              r17 = r16[3];
              r17 = Reflect.apply(r18, r14, [r17]);
              r16[9] = r17;
              r16 = r16[9];
              if (r16 === r14) { block = 521; continue; }
              r17 = r1[4];
              r18 = r17[9];
              r16 = r17[4];
              if (r18 === r16) { block = 521; continue; }
              r16 = r1[5];
              r18 = r17[9];
              r17[4] = r18;
              r17 = r17[3];
              r17 = r17.length;
              r16 = r16[34];
              if (!(r17 >= r16)) { block = 620; continue; }
              r16 = r1[4];
              r16[6] = r9;
              block = 692; continue;
            case 521:
              handler = 917;
              r17 = r1[4];
              r17[6] = r10;
              r16 = r17;
              block = 692; continue;
            case 537:
              handler = 917;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 556:
              handler = 917;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 565:
              handler = 917;
              if (r3 === r5) { block = 777; continue; }
              if (r3 === r4) { block = 758; continue; }
              r17 = r1[4];
              r18 = H.globalValue("Set");
              r19 = void 0;
              r23 = r19;
              r18 = Reflect.construct(r18, []);
              r18 = H.isObject(r18) ? r18 : r19;
              r17[2] = r18;
              r18 = [];
              r17[3] = r18;
              r17[5] = r15;
            case 620:
              handler = 917;
              r17 = r1[4];
              r18 = r1[5];
              r20 = r17[5];
              r19 = r18[33];
              if (r20 >= r19) { block = 685; continue; }
              r20 = r17[0];
              r19 = r17[4];
              r18 = r18[32];
              r19 = Reflect.apply(r20, r14, [r19, r18]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 685:
              handler = 917;
              r17[6] = r12;
              r16 = r17;
            case 692:
              handler = 917;
              r18 = r1[5];
              r17 = {items: null, complete: false, pages: null, stopReason: null};
              r19 = r18[36];
              r18 = r16[3];
              r18 = Reflect.apply(r19, r14, [r18]);
              r17.items = r18;
              r18 = r16[5];
              r17.pages = r18;
              r16 = r16[6];
              r17.stopReason = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 758:
              handler = 917;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 777:
              handler = 917;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 786:
              handler = 917;
              if (r3 === r5) { block = 908; continue; }
              if (r3 === r4) { block = 889; continue; }
              r1[5] = r13;
              r16 = H.scope(null);
              r1[4] = r16;
              r16[1] = r14;
              r17 = r1[0];
              r16[0] = r17;
              r17 = r1[1];
              if (!(r17 === r14)) { block = 830; continue; }
              r17 = {};
            case 830:
              handler = 917;
              r16[1] = r17;
              r16[2] = r14;
              r16[3] = r14;
              r16[4] = r14;
              r16[5] = r14;
              r16[6] = r14;
              r16[7] = r14;
              r16[8] = r14;
              r16[9] = r14;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: void 0, done: false};
              return r16;
            case 889:
              handler = 917;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 908:
              handler = 917;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 917:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[6] = r16;
              r16 = r1[7];
              if (r15 === r16) { block = 943; continue; }
              r1[8] = r7;
              block = 65; continue;
            case 943:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 952:
              handler = -1;
              if (r3 === r5) { block = 984; continue; }
              if (r3 === r4) { block = 972; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 972:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 984:
              handler = -1;
              throw r0;
            case 986:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31389 · ?anon_0_
  function make31389(env) {
    return H.capture(function fn31389(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 407; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 370; continue; }
              handler = 359;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 130; continue; }
              r5 = 1;
              if (r3 === r5) { block = 121; continue; }
              if (r3 === r4) { block = 102; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r8, r0]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 102:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 121:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 130:
              handler = 359;
              r5 = 1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 331; continue; }
              r12 = env.p;
              r11 = r1[0];
              r9 = r1[1];
              r14 = r9.length;
              r10 = r12[0];
              r7 = r12[1];
              r13 = r7[14];
              r8 = void 0;
              r13 = Reflect.apply(r10, r8, [r13]);
              r13 = r13.CIPHER_NATIVE_MIN_BYTES;
              if (r14 >= r13) { block = 261; continue; }
              r13 = r7[12];
              r13 = Reflect.apply(r10, r8, [r13]);
              r13 = r13.saveLocalFile;
              r14 = r7[0];
              r14 = Reflect.apply(r10, r8, [r14]);
              r14 = r14.bytesToBase64;
              r12 = r12[37];
              r12 = Reflect.apply(r12, r8, [r9]);
              r12 = Reflect.apply(r14, r8, [r12]);
              r13 = Reflect.apply(r13, r8, [r11, r12]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 261:
              handler = 359;
              r12 = r7[12];
              r12 = Reflect.apply(r10, r8, [r12]);
              r12 = r12.saveLocalFile;
              r1[3] = r12;
              r1[2] = r11;
              r7 = r7[14];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.nativeEncodeText;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 331:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 350:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 359:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 370:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 405; continue; }
              if (r3 === r4) { block = 393; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 393:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 405:
              handler = -1;
              throw r0;
            case 407:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F36350
  function make36350(env) {
    return H.capture(function fn36350() {
      const get_p = env.p;
      const value = get_p[11];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      return value(value2, value3, value4);
    }, env);
  }

  // F36351
  function make36351(env) {
    return H.capture(function fn36351() {
      return void 0;
    }, env);
  }

  // F36352
  function make36352(env) {
    return H.capture(function fn36352() {
      return void 0;
    }, env);
  }

  // F36353
  function make36353(env) {
    return H.capture(function fn36353() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = env.p;
      r3 = r4[0];
      r2 = r4[1];
      r2 = r2[7];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.downloadNatively;
      r2 = {url: null, headers: null, body: null, destPath: null, idleTimeoutMs: null, totalTimeoutMs: null, maxAttempts: 1};
      r6 = r5[0];
      r6 = r6.url;
      r2.url = r6;
      r7 = r5[2];
      r6 = r7.headers;
      r2.headers = r6;
      r8 = r7.sealed;
      r6 = "{}";
      if (r8) {
        r7 = r7.sealed;
        r6 = r7.body;
      }
      r2.body = r6;
      r5 = r5[4];
      r2.destPath = r5;
      r1 = r4[6];
      r2.idleTimeoutMs = r1;
      r1 = r4[7];
      r2.totalTimeoutMs = r1;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F36354
  function make36354(env) {
    return H.capture(function fn36354() {
      return void 0;
    }, env);
  }

  // F36355
  function make36355(env) {
    return H.capture(function fn36355() {
      return void 0;
    }, env);
  }

  return make1215(void 0);
};
