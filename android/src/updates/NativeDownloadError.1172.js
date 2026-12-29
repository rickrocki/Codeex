// Metro 1172 · NativeDownloadError
module.exports = function(H) {
  // F1173
  function make1173(env) {
    return H.capture(function module1172(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r2 = exports;
      r4 = dependencies;
      r3[1] = r4;
      r1 = make8921(r3);
      r3[8] = r1;
      r0 = void 0;
      r1 = make8924(r0);
      r3[9] = r1;
      r1 = make8926(r3);
      r3[10] = r1;
      r1 = make8928(r3);
      r3[11] = r1;
      r1 = make8929(r3);
      r3[12] = r1;
      r1 = make8932(r3);
      r3[13] = r1;
      r1 = make8935(r3);
      r3[14] = r1;
      r1 = make8938(r3);
      r3[15] = r1;
      r1 = make8941(r3);
      r3[16] = r1;
      r1 = make8943(r3);
      r3[17] = r1;
      r1 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r2, r7, r6]);
      r2.NATIVE_DOWNLOAD_EVENTS = r0;
      r2.NativeDownloadCancelled = r0;
      r2.NativeDownloadError = r0;
      r2.NativeDownloadUnavailable = r0;
      r6 = make8936(r3);
      r2.canConcatParts = r6;
      r6 = make8939(r3);
      r2.canCopyFile = r6;
      r6 = make8923(r3);
      r2.canListPending = r6;
      r6 = make8922(r3);
      r2.canNativeDownload = r6;
      r6 = make8930(r3);
      r2.canReadSlice = r6;
      r6 = make8933(r3);
      r2.canWriteBase64 = r6;
      r6 = make8937(r3);
      r2.concatParts = r6;
      r6 = make8940(r3);
      r2.copyFile = r6;
      r6 = make8927(r3);
      r2.downloadNatively = r6;
      r6 = make8925(r3);
      r2.listPendingDownloads = r6;
      r6 = make8931(r3);
      r2.readFileSlice = r6;
      r6 = make8942(r3);
      r2.reconcileForegroundDownloads = r6;
      r6 = make8934(r3);
      r2.writeBase64ToFile = r6;
      r6 = r4[0];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[1];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[2] = r6;
      r4 = r4[2];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r4 = {progress: "dsh.download.progress", done: "dsh.download.done", error: "dsh.download.error"};
      r2.NATIVE_DOWNLOAD_EVENTS = r4;
      r3[4] = r4;
      r4 = H.globalValue("Error");
      r4 = H.derived(make8944(r3), r4); r1 = r4.prototype;
      r3[18] = r4;
      r3[5] = r4;
      r2.NativeDownloadError = r4;
      r1 = H.derived(make8945(r3), r4);
      r3[19] = r1;
      r3[6] = r1;
      r2.NativeDownloadUnavailable = r1;
      r1 = H.derived(make8946(r3), r4);
      r3[20] = r1;
      r3[7] = r1;
      r2.NativeDownloadCancelled = r1;
      return r0;
    }, env);
  }

  // F8921 · downloaderModule
  function make8921(env) {
    return H.capture(function downloaderModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[3];
      r2 = r2.NativeModules;
      r3 = r2.DSHDownloader;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.start;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.cancel;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F8922 · canNativeDownload
  function make8922(env) {
    return H.capture(function canNativeDownload() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHDownloader;
      r1 = null;
      r3 = null;
      if (r5) {
        r4 = r5.start;
        r0 = typeof r4 === "function";
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.cancel;
          r0 = typeof r4 === "function";
        }
        r4 = null;
        if (r0) {
          r4 = r5;
        }
        r3 = r4;
      }
      r1 = r3 !== r1;
      return r1;
    }, env);
  }

  // F8923 · canListPending
  function make8923(env) {
    return H.capture(function canListPending() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHDownloader;
      r1 = null;
      r4 = null;
      if (r5) {
        r3 = r5.start;
        r0 = typeof r3 === "function";
        if (!(!(typeof r3 === "function"))) {
          r3 = r5.cancel;
          r0 = typeof r3 === "function";
        }
        r3 = null;
        if (r0) {
          r3 = r5;
        }
        r4 = r3;
      }
      r1 = r4 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4.listPending;
      }
      r1 = typeof r3 === "function";
      return r1;
    }, env);
  }

  // F8924 · parsePendingRecord
  function make8924(env) {
    return H.capture(function parsePendingRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 181; continue; }
            if (!(typeof r2 === "object")) { block = 181; continue; }
            r7 = r2.id;
            r6 = r2.destPath;
            r5 = r2.tempPath;
            r4 = r2.expectedBytes;
            r3 = r2.landedBytes;
            if (!(typeof r7 === "string")) { block = 177; continue; }
            if (!r7) { block = 177; continue; }
            if (!(typeof r6 === "string")) { block = 177; continue; }
            if (!r6) { block = 177; continue; }
            if (!(typeof r5 === "string")) { block = 177; continue; }
            if (!r5) { block = 177; continue; }
            if (!(typeof r4 === "number")) { block = 177; continue; }
            r2 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r4]);
            if (!r8) { block = 177; continue; }
            r0 = 0;
            if (r4 < r0) { block = 177; continue; }
            if (!(typeof r3 === "number")) { block = 177; continue; }
            r8 = H.globalValue("Number");
            r2 = r8.isFinite;
            r2 = Reflect.apply(r2, r8, [r3]);
            if (!r2) { block = 177; continue; }
            if (r3 < r0) { block = 177; continue; }
            r2 = {id: null, destPath: null, tempPath: null, expectedBytes: null, landedBytes: null};
            r2.id = r7;
            r2.destPath = r6;
            r2.tempPath = r5;
            r2.expectedBytes = r4;
            r2.landedBytes = r3;
            return r2;
          case 177:
            r1 = null;
            return r1;
          case 181:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F8925 · listPendingDownloads
  function make8925(env) {
    return H.capture(function listPendingDownloads() {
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

  // F8926 · _listPendingDownloads
  function make8926(env) {
    return H.capture(function _listPendingDownloads() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21662(r4);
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

  // F8927 · downloadNatively
  function make8927(env) {
    return H.capture(function downloadNatively(arg1) {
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

  // F8928 · _downloadNatively
  function make8928(env) {
    return H.capture(function _downloadNatively() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21663(r4);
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

  // F8929 · waitForDownload
  function make8929(env) {
    return H.capture(function waitForDownload(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = env[3];
      const get_NativeEventEmitter = value.NativeEventEmitter;
      const value2 = Reflect.construct(get_NativeEventEmitter, [arg1]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[4] = value3;
      scope[5] = make21664(scope);
      scope[6] = make21665(void 0);
      const global_Promise = H.globalValue("Promise");
      const value4 = make21666(scope);
      const value5 = Reflect.construct(global_Promise, [value4]);
      const value6 = {promise: null, fail: null};
      const value7 = H.isObject(value5) ? value5 : void 0;
      value6.promise = value7;
      value6.fail = make21667(scope);
      return value6;
    }, env);
  }

  // F8930 · canReadSlice
  function make8930(env) {
    return H.capture(function canReadSlice() {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHDownloader;
      r1 = null;
      r4 = null;
      if (r5) {
        r3 = r5.start;
        r0 = typeof r3 === "function";
        if (!(!(typeof r3 === "function"))) {
          r3 = r5.cancel;
          r0 = typeof r3 === "function";
        }
        r3 = null;
        if (r0) {
          r3 = r5;
        }
        r4 = r3;
      }
      r0 = r4 == r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4.readSliceBytes;
      }
      r0 = typeof r5 === "function";
      if (!(typeof r5 === "function")) {
        r1 = r4 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r4.readSlice;
        }
        r0 = typeof r3 === "function";
      }
      return r0;
    }, env);
  }

  // F8931 · readFileSlice
  function make8931(env) {
    return H.capture(function readFileSlice(arg1, arg2, arg3) {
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

  // F8932 · _readFileSlice
  function make8932(env) {
    return H.capture(function _readFileSlice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21668(r4);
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

  // F8933 · canWriteBase64
  function make8933(env) {
    return H.capture(function canWriteBase64() {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHDownloader;
      r1 = null;
      r4 = null;
      if (r5) {
        r3 = r5.start;
        r0 = typeof r3 === "function";
        if (!(!(typeof r3 === "function"))) {
          r3 = r5.cancel;
          r0 = typeof r3 === "function";
        }
        r3 = null;
        if (r0) {
          r3 = r5;
        }
        r4 = r3;
      }
      r0 = r4 == r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4.writeBytes;
      }
      r0 = typeof r5 === "function";
      if (!(typeof r5 === "function")) {
        r1 = r4 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r4.writeBase64;
        }
        r0 = typeof r3 === "function";
      }
      return r0;
    }, env);
  }

  // F8934 · writeBase64ToFile
  function make8934(env) {
    return H.capture(function writeBase64ToFile(arg1, arg2) {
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

  // F8935 · _writeBase64ToFile
  function make8935(env) {
    return H.capture(function _writeBase64ToFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21669(r4);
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

  // F8936 · canConcatParts
  function make8936(env) {
    return H.capture(function canConcatParts() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHDownloader;
      r1 = null;
      r4 = null;
      if (r5) {
        r3 = r5.start;
        r0 = typeof r3 === "function";
        if (!(!(typeof r3 === "function"))) {
          r3 = r5.cancel;
          r0 = typeof r3 === "function";
        }
        r3 = null;
        if (r0) {
          r3 = r5;
        }
        r4 = r3;
      }
      r1 = r4 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4.concatParts;
      }
      r1 = typeof r3 === "function";
      return r1;
    }, env);
  }

  // F8937 · concatParts
  function make8937(env) {
    return H.capture(function concatParts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F8938 · _concatParts
  function make8938(env) {
    return H.capture(function _concatParts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21670(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F8939 · canCopyFile
  function make8939(env) {
    return H.capture(function canCopyFile() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHDownloader;
      r1 = null;
      r4 = null;
      if (r5) {
        r3 = r5.start;
        r0 = typeof r3 === "function";
        if (!(!(typeof r3 === "function"))) {
          r3 = r5.cancel;
          r0 = typeof r3 === "function";
        }
        r3 = null;
        if (r0) {
          r3 = r5;
        }
        r4 = r3;
      }
      r1 = r4 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4.copyFile;
      }
      r1 = typeof r3 === "function";
      return r1;
    }, env);
  }

  // F8940 · copyFile
  function make8940(env) {
    return H.capture(function copyFile(arg1, arg2) {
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

  // F8941 · _copyFile
  function make8941(env) {
    return H.capture(function _copyFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21671(r4);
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

  // F8942 · reconcileForegroundDownloads
  function make8942(env) {
    return H.capture(function reconcileForegroundDownloads(arg1, arg2) {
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

  // F8943 · _reconcileForegroundDownloads
  function make8943(env) {
    return H.capture(function _reconcileForegroundDownloads() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21672(r4);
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

  // F8944 · NativeDownloadError
  function make8944(env) {
    return H.capture(function NativeDownloadError(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arguments[2];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = 0;
      }
      r4 = arguments[3];
      if (!(!(r4 === r1))) {
        r4 = 0;
      }
      r3 = arguments[4];
      if (!(!(r3 === r1))) {
        r3 = {};
      }
      r2 = env;
      r6 = arg1;
      r10 = arg2;
      r8 = new.target;
      r2 = r2[18];
      r2 = H.proto(r2);
      r7 = void 0;
      r11 = r7;
      r2 = Reflect.construct(r2, [r10], r8);
      r2 = H.isObject(r2) ? r2 : r7;
      r7 = H.EMPTY;
      if (r7 !== H.EMPTY) H.invalid('Repeated super call');
      r7 = "NativeDownloadError";
      r2.name = r7;
      r2.code = r6;
      r2.status = r5;
      r2.bytes = r4;
      r2.headers = r3;
      return r2;
    }, env);
  }

  // F8945 · NativeDownloadUnavailable
  function make8945(env) {
    return H.capture(function NativeDownloadUnavailable() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = "native downloader is not available";
      }
      r1 = env;
      r4 = new.target;
      r1 = r1[19];
      r3 = H.proto(r1);
      r2 = void 0;
      r7 = "unavailable";
      r8 = r2;
      r6 = r5;
      r1 = Reflect.construct(r3, [r7, r6], r4);
      r1 = H.isObject(r1) ? r1 : r2;
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = "NativeDownloadUnavailable";
      r1.name = r2;
      return r1;
    }, env);
  }

  // F8946 · NativeDownloadCancelled
  function make8946(env) {
    return H.capture(function NativeDownloadCancelled() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = "download cancelled";
      }
      r1 = env;
      r4 = new.target;
      r1 = r1[20];
      r3 = H.proto(r1);
      r2 = void 0;
      r7 = "cancelled";
      r8 = r2;
      r6 = r5;
      r1 = Reflect.construct(r3, [r7, r6], r4);
      r1 = H.isObject(r1) ? r1 : r2;
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = "NativeDownloadCancelled";
      r1.name = r2;
      return r1;
    }, env);
  }

  // F21662
  function make21662(env) {
    return H.capture(function fn21662() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31236(scope));
    }, env);
  }

  // F21663
  function make21663(env) {
    return H.capture(function fn21663(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make31237(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21664 · mine
  function make21664(env) {
    return H.capture(function mine(arg1) {
    }, env);
  }

  // F21665 · failOutside
  function make21665(env) {
    return H.capture(function failOutside() {
      return void 0;
    }, env);
  }

  // F21666
  function make21666(env) {
    return H.capture(function fn21666(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r5 = H.scope(env);
      r3 = arg1;
      r5[0] = r3;
      r3 = arg2;
      r5[1] = r3;
      r0 = false;
      r5[2] = r0;
      r10 = [];
      r5[3] = r10;
      r3 = make31238(r5);
      r5[4] = r3;
      r3 = make31239(r5);
      r5[5] = r3;
      r9 = r10.push;
      r13 = r4[4];
      r11 = r13.addListener;
      r6 = env.p;
      r6 = r6[4];
      r8 = r6.progress;
      r7 = make31240(r5);
      r8 = Reflect.apply(r11, r13, [r8, r7]);
      r12 = r13.addListener;
      r11 = r6.done;
      r7 = make31241(r5);
      r7 = Reflect.apply(r12, r13, [r11, r7]);
      r12 = r13.addListener;
      r11 = r6.error;
      r6 = make31242(r5);
      r6 = Reflect.apply(r12, r13, [r11, r6]);
      r6 = Reflect.apply(r9, r10, [r8, r7, r6]);
      r5 = make31243(r5);
      r4[6] = r5;
      r4 = r4[3];
      r6 = r4.signal;
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6.aborted;
      }
      if (!(r5)) {
        r6 = r4.signal;
        if (!(r6 == r1)) {
          r5 = r6.addEventListener;
          r4 = "abort";
          r4 = Reflect.apply(r5, r6, [r4, r3]);
        }
        return r0;
      }
      r1 = Reflect.apply(r3, r0, []);
      return r0;
    }, env);
  }

  // F21667 · fail
  function make21667(env) {
    return H.capture(function fail(arg1) {
      const value = env[6];
      return value(arg1);
    }, env);
  }

  // F21668
  function make21668(env) {
    return H.capture(function fn21668(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[7] = 0;
      scope[6] = 0;
      return H.generator(make31244(scope));
    }, env);
  }

  // F21669
  function make21669(env) {
    return H.capture(function fn21669(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31245(scope));
    }, env);
  }

  // F21670
  function make21670(env) {
    return H.capture(function fn21670(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31246(scope));
    }, env);
  }

  // F21671
  function make21671(env) {
    return H.capture(function fn21671(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31247(scope));
    }, env);
  }

  // F21672
  function make21672(env) {
    return H.capture(function fn21672(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[9] = 0;
      scope[12] = 0;
      scope[11] = 0;
      return H.generator(make31248(scope));
    }, env);
  }

  // F31236 · ?anon_0_
  function make31236(env) {
    return H.capture(function fn31236() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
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
              if (r0 === r4) { block = 663; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = globalThis;
              if (r13 === r7) { block = 629; continue; }
            case 53:
              handler = 581;
              r2 = r4;
              r1[7] = r4;
              r13 = r1[6];
              if (r12 === r13) { block = 410; continue; }
              if (r5 === r13) { block = 379; continue; }
              if (r4 === r13) { block = 102; continue; }
              r13 = r1[4];
              r6 = r13;
              r1[5] = r5;
              r14 = r1[0];
              H.close(r14, true);
              throw r13;
            case 102:
              handler = 581;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 347; continue; }
              r13 = r1[2];
              r13[0] = r0;
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r14 = r13[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13[1] = r14;
              r15 = H.globalValue("Array");
              r14 = r15.isArray;
              r13 = r13[1];
              r13 = Reflect.apply(r14, r15, [r13]);
              r14 = [];
              if (r13) { block = 198; continue; }
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 198:
              handler = 581;
              r13 = r1[2];
              r13[2] = r14;
              r13 = r13[1];
              r1[1] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[1] = r14;
              r1[0] = r13;
            case 228:
              handler = 581;
              r14 = r1[1];
              r13 = r1[0];
              step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
              r1[0] = r13;
              if (r13 === r10) { block = 316; continue; }
              r13 = r1[2];
              r14 = r1[3];
              r1[5] = r4;
              r13[3] = r15;
              r15 = r14[9];
              r14 = r13[3];
              r14 = Reflect.apply(r15, r10, [r14]);
              r13[4] = r14;
              r13 = r13[4];
              if (!r13) { block = 310; continue; }
              r13 = r1[2];
              r15 = r13[2];
              r14 = r15.push;
              r13 = r13[4];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 310:
              handler = 581;
              r1[5] = r5;
              block = 228; continue;
            case 316:
              handler = 581;
              r13 = r1[2];
              r14 = r13[2];
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 347:
              handler = 581;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 370:
              handler = 581;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 379:
              handler = 581;
              r6 = r1[4];
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = [];
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 410:
              handler = 581;
              if (r3 === r5) { block = 572; continue; }
              if (r3 === r4) { block = 553; continue; }
              r1[3] = r11;
              r13 = H.scope(null);
              r1[2] = r13;
              r13[0] = r10;
              r13[1] = r10;
              r13[2] = r10;
              r13[3] = r10;
              r13[4] = r10;
              r13 = r11[8];
              r14 = Reflect.apply(r13, r10, []);
              r15 = r14 == r9;
              r13 = void 0;
              if (r15) { block = 481; continue; }
              r13 = r14.listPending;
            case 481:
              handler = 581;
              if (!(typeof r13 === "function")) { block = 530; continue; }
              r1[5] = r5;
              r13 = r14.listPending;
              r14 = Reflect.apply(r13, r14, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 530:
              handler = 581;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = [];
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 553:
              handler = 581;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 572:
              handler = 581;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 581:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[5];
              if (r12 === r13) { block = 620; continue; }
              if (r5 === r13) { block = 611; continue; }
              r1[6] = r7;
              block = 53; continue;
            case 611:
              handler = -1;
              r1[6] = r5;
              block = 53; continue;
            case 620:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 629:
              handler = -1;
              if (r3 === r5) { block = 661; continue; }
              if (r3 === r4) { block = 649; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 649:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 661:
              handler = -1;
              throw r0;
            case 663:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31237 · ?anon_0_
  function make31237(env) {
    return H.capture(function fn31237(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 1215; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = void 0;
              r5 = 1;
              r19 = env.p;
              r18 = globalThis;
              r17 = 4;
              r16 = 36;
              r15 = 8;
              r14 = "-";
              r13 = "dl-";
              r12 = true;
              r11 = null;
              r10 = "POST";
              r9 = "";
              r8 = "bad-request";
              if (r22 === r7) { block = 1181; continue; }
            case 90:
              handler = 1146;
              r2 = r4;
              r1[8] = r4;
              r22 = r1[7];
              if (r21 === r22) { block = 1031; continue; }
              if (r5 === r22) { block = 392; continue; }
              if (r4 === r22) { block = 227; continue; }
              if (r7 === r22) { block = 172; continue; }
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 140; continue; }
              r1[6] = r21;
              block = 324; continue;
            case 140:
              handler = 1146;
              r1[6] = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 163:
              handler = 1146;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 172:
              handler = 1146;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 199; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 199:
              handler = 1146;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 218:
              handler = 1146;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 227:
              handler = 1146;
              r22 = r1[3];
              r23 = r1[5];
              r6 = r23;
              r1[6] = r21;
              r22[6] = r23;
              r24 = r22[5];
              r23 = r24.fail;
              r25 = r22[6];
              r22 = H.globalValue("Error");
              r22 = r25 instanceof r22;
              r25 = r1[3];
              if (r22) { block = 315; continue; }
              r22 = r1[4];
              r26 = r22[5];
              r27 = H.globalValue("String");
              r22 = r25[6];
              r31 = Reflect.apply(r27, r20, [r22]);
              r27 = void 0;
              r33 = void 0;
              r32 = r8;
              r22 = Reflect.construct(r26, [r32, r31]);
              block = 319; continue;
            case 315:
              handler = 1146;
              r22 = r25[6];
            case 319:
              handler = 1146;
              r22 = Reflect.apply(r23, r24, [r22]);
            case 324:
              handler = 1146;
              r22 = r1[3];
              r23 = r1[4];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[3];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.countWhileInFlight;
              r22 = make36290(r22);
              r23 = Reflect.apply(r23, r20, [r22]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 392:
              handler = 1146;
              if (r3 === r5) { block = 1022; continue; }
              if (r3 === r4) { block = 1003; continue; }
              r22 = r1[3];
              r23 = r1[4];
              r23 = r23[8];
              r23 = Reflect.apply(r23, r20, []);
              r22[2] = r23;
              r22 = r22[2];
              if (r22) { block = 453; continue; }
              r22 = r1[4];
              r22 = r22[6];
              r23 = void 0;
              r33 = void 0;
              r22 = Reflect.construct(r22, []);
              throw r22;
            case 453:
              handler = 1146;
              r22 = r1[3];
              r22 = r22[1];
              r23 = r22.signal;
              r24 = r23 == r11;
              r22 = void 0;
              if (r24) { block = 481; continue; }
              r22 = r23.aborted;
            case 481:
              handler = 1146;
              if (r22) { block = 983; continue; }
              r22 = r1[3];
              r23 = {url: null, headers: null, body: null, method: null, destPath: null, idleTimeoutMs: null, totalTimeoutMs: null, maxAttempts: null};
              r24 = r22[0];
              r24 = r24.url;
              r23.url = r24;
              r22 = r22[0];
              r24 = r22.headers;
              if (r24) { block = 524; continue; }
              r24 = {};
            case 524:
              handler = 1146;
              r22 = r1[3];
              r23.headers = r24;
              r22 = r22[0];
              r24 = r22.body;
              if (r24) { block = 547; continue; }
              r24 = r9;
            case 547:
              handler = 1146;
              r22 = r1[3];
              r23.body = r24;
              r22 = r22[0];
              r24 = r22.method;
              if (r24) { block = 570; continue; }
              r24 = r10;
            case 570:
              handler = 1146;
              r22 = r1[3];
              r23.method = r24;
              r24 = r22[0];
              r24 = r24.destPath;
              r23.destPath = r24;
              r24 = r22[0];
              r24 = r24.idleTimeoutMs;
              r23.idleTimeoutMs = r24;
              r24 = r22[0];
              r24 = r24.totalTimeoutMs;
              r23.totalTimeoutMs = r24;
              r22 = r22[0];
              r22 = r22.maxAttempts;
              r1[2] = r22;
              if (!(r22 == r11)) { block = 642; continue; }
              r1[2] = r5;
            case 642:
              handler = 1146;
              r22 = r1[3];
              r24 = r1[2];
              r23.maxAttempts = r24;
              r22 = r22[0];
              r22 = r22.maxBytes;
              if (r22 === r20) { block = 694; continue; }
              r22 = r1[3];
              r24 = {maxBytes: null};
              r22 = r22[0];
              r22 = r22.maxBytes;
              r24.maxBytes = r22;
              block = 696; continue;
            case 694:
              handler = 1146;
              r24 = {};
            case 696:
              handler = 1146;
              r22 = r1[3];
              r32 = r23;
              r31 = r24;
              r24 = H.spread(r32, r31);
              r24 = r22[0];
              r24 = r24.rangeResume;
              r24 = r24 === r12;
              H.own(r23, "rangeResume", r24);
              r24 = r22[0];
              r24 = r24.keepPartialOnError;
              r24 = r24 === r12;
              H.own(r23, "keepPartialOnError", r24);
              r22[3] = r23;
              r22 = r22[0];
              r24 = r22.downloadId;
              if (r24) { block = 847; continue; }
              r23 = H.globalValue("Date");
              r22 = r23.now;
              r23 = Reflect.apply(r22, r23, []);
              r22 = r23.toString;
              r25 = Reflect.apply(r22, r23, [r16]);
              r23 = H.globalValue("Math");
              r22 = r23.random;
              r23 = Reflect.apply(r22, r23, []);
              r22 = r23.toString;
              r23 = Reflect.apply(r22, r23, [r16]);
              r22 = r23.slice;
              r23 = Reflect.apply(r22, r23, [r4, r15]);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r24 = Reflect.apply(r22, r13, [r25, r14, r23]);
            case 847:
              handler = 1146;
              r23 = r1[3];
              r22 = r1[4];
              r23[4] = r24;
              r27 = r22[12];
              r32 = r23[2];
              r31 = r23[4];
              r22 = r23[0];
              r30 = r22.destPath;
              r29 = r23[1];
              r33 = void 0;
              r22 = Reflect.apply(r27, r33, [r32, r31, r30, r29]);
              r23[5] = r22;
              r27 = r1[3];
              r1[6] = r5;
              r24 = r27[2];
              r23 = r24.start;
              r26 = H.globalValue("JSON");
              r25 = r26.stringify;
              r22 = {};
              r31 = r27[3];
              r32 = r22;
              r28 = H.spread(r32, r31);
              r27 = r27[4];
              H.own(r22, "downloadId", r27);
              r22 = Reflect.apply(r25, r26, [r22]);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[7] = r17;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 983:
              handler = 1146;
              r22 = r1[4];
              r22 = r22[7];
              r23 = void 0;
              r33 = void 0;
              r22 = Reflect.construct(r22, []);
              throw r22;
            case 1003:
              handler = 1146;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1022:
              handler = 1146;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1031:
              handler = 1146;
              if (r3 === r5) { block = 1137; continue; }
              if (r3 === r4) { block = 1118; continue; }
              r1[4] = r19;
              r22 = H.scope(null);
              r1[3] = r22;
              r22[1] = r20;
              r23 = r1[0];
              r22[0] = r23;
              r23 = r1[1];
              if (!(r23 === r20)) { block = 1075; continue; }
              r23 = {};
            case 1075:
              handler = 1146;
              r22[1] = r23;
              r22[2] = r20;
              r22[3] = r20;
              r22[4] = r20;
              r22[5] = r20;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r22 = {value: void 0, done: false};
              return r22;
            case 1118:
              handler = 1146;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1137:
              handler = 1146;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1146:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[5] = r22;
              r22 = r1[6];
              if (r21 === r22) { block = 1172; continue; }
              r1[7] = r4;
              block = 90; continue;
            case 1172:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1181:
              handler = -1;
              if (r3 === r5) { block = 1213; continue; }
              if (r3 === r4) { block = 1201; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1201:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1213:
              handler = -1;
              throw r0;
            case 1215:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31238 · teardown
  function make31238(env) {
    return H.capture(function teardown() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r4 = void 0;
              r2 = true;
              r1[2] = r2;
              r5 = r1[3];
              r2 = r5;
              r3 = H.begin(r2);
            case 23:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 66; continue; }
              handler = 59;
              r4 = r5;
              handler = 55;
              r6 = r4;
              r5 = r6.remove;
              r5 = Reflect.apply(r5, r6, []);
              block = 57; continue;
            case 55:
              handler = 59;
              r5 = caught;
            case 57:
              handler = 59;
              block = 23; continue;
            case 59:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 66:
              handler = -1;
              r3 = r1[3];
              r2 = 0;
              r3.length = r2;
              r2 = env.p;
              r2 = r2[3];
              r4 = r2.signal;
              r2 = null;
              if (r4 == r2) { block = 116; continue; }
              r3 = r4.removeEventListener;
              r2 = r1[5];
              r1 = "abort";
              r1 = Reflect.apply(r3, r4, [r1, r2]);
            case 116:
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

  // F31239 · onAbort
  function make31239(env) {
    return H.capture(function onAbort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              if (r0) { block = 74; continue; }
              handler = 34;
              r0 = env.p;
              r3 = r0[0];
              r2 = r3.cancel;
              r0 = r0[1];
              r0 = Reflect.apply(r2, r3, [r0]);
              block = 36; continue;
            case 34:
              handler = -1;
              r0 = caught;
            case 36:
              handler = -1;
              r2 = r1[4];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              r2 = r1[1];
              r1 = env.p.p;
              r1 = r1[7];
              r3 = void 0;
              r5 = void 0;
              r1 = Reflect.construct(r1, []);
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 74:
              handler = -1;
              r0 = void 0;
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

  // F31240
  function make31240(env) {
    return H.capture(function fn31240(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r1 = r4[2];
      if (!(r1)) {
        r4 = env.p;
        r5 = r4[5];
        if (!(typeof r5 === "function")) {
          r11 = "Trying to call a non-function";
          r5 = H.invalid(r11);
        }
        r6 = arg1;
        r5 = globalThis;
        r7 = H.globalValue("Boolean");
        r1 = void 0;
        r7 = Reflect.apply(r7, r1, [r6]);
        if (r7) {
          r9 = H.globalValue("String");
          r2 = null;
          r3 = r6 == r2;
          r8 = void 0;
          if (!(r3)) {
            r8 = r6.downloadId;
          }
          if (!(!(r8 == r2))) {
            r8 = "";
          }
          r9 = Reflect.apply(r9, r1, [r8]);
          r8 = r4[1];
          r7 = r9 === r8;
        }
        if (r7) {
          r7 = H.globalValue("Number");
          r6 = r6.bytes;
          r6 = Reflect.apply(r7, r1, [r6]);
          r7 = H.globalValue("Number");
          r5 = r7.isFinite;
          r5 = Reflect.apply(r5, r7, [r6]);
          if (r5) {
            r0 = 0;
            if (!(!(r6 >= r0))) {
              r5 = r4[3];
              r4 = r5.onProgress;
              r2 = null;
              if (!(r4 == r2)) {
                r4 = Reflect.apply(r4, r5, [r6]);
              }
            }
          }
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31241
  function make31241(env) {
    return H.capture(function fn31241(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r1 = r4[2];
            if (r1) { block = 227; continue; }
            r6 = env.p;
            r5 = r6[5];
            if (typeof r5 === "function") { block = 38; continue; }
            r12 = "Trying to call a non-function";
            r5 = H.invalid(r12);
          case 38:
            r7 = arg1;
            r8 = globalThis;
            r5 = H.globalValue("Boolean");
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, [r7]);
            if (!r5) { block = 103; continue; }
            r10 = H.globalValue("String");
            r2 = null;
            r3 = r7 == r2;
            r9 = void 0;
            if (r3) { block = 82; continue; }
            r9 = r7.downloadId;
          case 82:
            if (!(r9 == r2)) { block = 90; continue; }
            r9 = "";
          case 90:
            r10 = Reflect.apply(r10, r1, [r9]);
            r9 = r6[1];
            r5 = r10 === r9;
          case 103:
            if (!r5) { block = 227; continue; }
            r5 = r7.headers;
            if (!r5) { block = 127; continue; }
            r5 = r7.headers;
            if (typeof r5 === "object") { block = 131; continue; }
          case 127:
            r9 = {};
            block = 136; continue;
          case 131:
            r9 = r7.headers;
          case 136:
            r10 = H.globalValue("Number");
            r5 = r7.status;
            r10 = Reflect.apply(r10, r1, [r5]);
            if (r10) { block = 157; continue; }
            r10 = 0;
          case 157:
            r5 = {status: null, headers: null, bytes: null, path: null};
            r5.status = r10;
            r5.headers = r9;
            r8 = H.globalValue("Number");
            r7 = r7.bytes;
            r7 = Reflect.apply(r8, r1, [r7]);
            if (r7) { block = 196; continue; }
            r7 = 0;
          case 196:
            r5.bytes = r7;
            r6 = r6[2];
            r5.path = r6;
            r6 = r4[4];
            r2 = Reflect.apply(r6, r1, []);
            r4 = r4[0];
            r4 = Reflect.apply(r4, r1, [r5]);
            return r1;
          case 227:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F31242
  function make31242(env) {
    return H.capture(function fn31242(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r1 = r4[2];
            if (r1) { block = 472; continue; }
            r8 = env.p;
            r5 = r8[5];
            if (typeof r5 === "function") { block = 38; continue; }
            r15 = "Trying to call a non-function";
            r5 = H.invalid(r15);
          case 38:
            r5 = arg1;
            r6 = globalThis;
            r7 = H.globalValue("Boolean");
            r1 = void 0;
            r7 = Reflect.apply(r7, r1, [r5]);
            if (!r7) { block = 103; continue; }
            r10 = H.globalValue("String");
            r2 = null;
            r3 = r5 == r2;
            r9 = void 0;
            if (r3) { block = 82; continue; }
            r9 = r5.downloadId;
          case 82:
            if (!(r9 == r2)) { block = 90; continue; }
            r9 = "";
          case 90:
            r9 = Reflect.apply(r10, r1, [r9]);
            r8 = r8[1];
            r7 = r9 === r8;
          case 103:
            if (!r7) { block = 472; continue; }
            r8 = H.globalValue("String");
            r7 = r5.code;
            if (r7) { block = 127; continue; }
            r7 = "network";
          case 127:
            r11 = Reflect.apply(r8, r1, [r7]);
            r8 = r5.message;
            r9 = "download failed";
            r7 = r9;
            if (!(typeof r8 === "string")) { block = 170; continue; }
            r8 = r5.message;
            r7 = r9;
            if (!r8) { block = 170; continue; }
            r7 = r5.message;
          case 170:
            r9 = H.globalValue("Number");
            r8 = r5.status;
            r9 = Reflect.apply(r9, r1, [r8]);
            if (r9) { block = 191; continue; }
            r9 = 0;
          case 191:
            r8 = H.globalValue("Number");
            r6 = r5.bytes;
            r8 = Reflect.apply(r8, r1, [r6]);
            if (r8) { block = 212; continue; }
            r8 = 0;
          case 212:
            r6 = r5.headers;
            if (!r6) { block = 233; continue; }
            r6 = r5.headers;
            if (typeof r6 === "object") { block = 237; continue; }
          case 233:
            r6 = {};
            block = 242; continue;
          case 237:
            r6 = r5.headers;
          case 242:
            r5 = r4[4];
            r2 = Reflect.apply(r5, r1, []);
            r5 = r4[1];
            r10 = "cancelled";
            if (r11 === r10) { block = 376; continue; }
            r4 = env.p.p;
            r13 = r4[5];
            r12 = void 0;
            if (typeof r13 === "function") { block = 291; continue; }
            r15 = "Trying to call a non-function";
            r12 = H.invalid(r15);
          case 291:
            if (!(r9 === r1)) { block = 297; continue; }
            r9 = 0;
          case 297:
            if (!(r8 === r1)) { block = 303; continue; }
            r8 = 0;
          case 303:
            if (!(r6 === r1)) { block = 309; continue; }
            r6 = {};
          case 309:
            r4 = r4[18];
            r4 = H.proto(r4);
            r12 = void 0;
            r16 = r12;
            r15 = r7;
            r4 = Reflect.construct(r4, [r15], r13);
            r4 = H.isObject(r4) ? r4 : r12;
            r12 = H.EMPTY;
            if (r12 !== H.EMPTY) H.invalid('Repeated super call');
            r12 = "NativeDownloadError";
            r4.name = r12;
            r4.code = r11;
            r4.status = r9;
            r4.bytes = r8;
            r4.headers = r6;
            block = 465; continue;
          case 376:
            r6 = env.p.p;
            r9 = r6[7];
            r8 = void 0;
            if (typeof r9 === "function") { block = 405; continue; }
            r15 = "Trying to call a non-function";
            r8 = H.invalid(r15);
          case 405:
            r8 = r7;
            if (!(r8 === r1)) { block = 418; continue; }
            r8 = "download cancelled";
          case 418:
            r6 = r6[20];
            r6 = H.proto(r6);
            r7 = void 0;
            r16 = r7;
            r15 = r10;
            r14 = r8;
            r6 = Reflect.construct(r6, [r15, r14], r9);
            r6 = H.isObject(r6) ? r6 : r7;
            r7 = H.EMPTY;
            if (r7 !== H.EMPTY) H.invalid('Repeated super call');
            r7 = "NativeDownloadCancelled";
            r6.name = r7;
            r4 = r6;
          case 465:
            r4 = Reflect.apply(r5, r1, [r4]);
            return r1;
          case 472:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F31243 · failOutside
  function make31243(env) {
    return H.capture(function failOutside(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[2];
      r0 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r4 = r2[4];
        r1 = Reflect.apply(r4, r0, []);
        r2 = r2[1];
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F31244 · ?anon_0_
  function make31244(env) {
    return H.capture(function fn31244(arg1, arg2, arg3) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 526; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = globalThis;
              r9 = null;
              r8 = env.p;
              if (r13 === r7) { block = 492; continue; }
            case 53:
              handler = 457;
              r2 = r4;
              r1[7] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 184; continue; }
              if (r5 === r13) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 129; continue; }
              r13 = r1[3];
              r13[0] = r0;
              r15 = r13[0];
              r14 = null;
              if (!(typeof r15 === "string")) { block = 106; continue; }
              r14 = r13[0];
            case 106:
              handler = 457;
              r1[6] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 129:
              handler = 457;
              r1[6] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 152:
              handler = 457;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 161:
              handler = 457;
              r6 = r1[5];
              r1[6] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 184:
              handler = 457;
              if (r3 === r5) { block = 448; continue; }
              if (r3 === r4) { block = 429; continue; }
              r13 = H.scope(null);
              r1[3] = r13;
              r17 = r1[0];
              r16 = r1[1];
              r15 = r1[2];
              r13[0] = r11;
              r13 = r8[8];
              r14 = Reflect.apply(r13, r11, []);
              r1[6] = r5;
              r18 = r14 == r9;
              r13 = void 0;
              if (r18) { block = 251; continue; }
              r13 = r14.readSliceBytes;
            case 251:
              handler = 457;
              if (typeof r13 === "function") { block = 341; continue; }
              r18 = r14 == r9;
              r13 = void 0;
              if (r18) { block = 274; continue; }
              r13 = r14.readSlice;
            case 274:
              handler = 457;
              if (typeof r13 === "function") { block = 301; continue; }
              r1[6] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 301:
              handler = 457;
              r13 = r14.readSlice;
              r18 = Reflect.apply(r13, r14, [r17, r16, r15]);
              r1[4] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r18;
              return r13;
            case 341:
              handler = 457;
              r13 = r14.readSliceBytes;
              r16 = Reflect.apply(r13, r14, [r17, r16, r15]);
              r14 = r8[0];
              r13 = r8[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r11, [r13]);
              r14 = r13.bytesToBase64;
              r13 = H.globalValue("Uint8Array");
              r15 = void 0;
              r22 = r15;
              r21 = r16;
              r13 = Reflect.construct(r13, [r21]);
              r13 = H.isObject(r13) ? r13 : r15;
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[6] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 429:
              handler = 457;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 448:
              handler = 457;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 457:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 483; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 483:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 492:
              handler = -1;
              if (r3 === r5) { block = 524; continue; }
              if (r3 === r4) { block = 512; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 512:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 524:
              handler = -1;
              throw r0;
            case 526:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31245 · ?anon_0_
  function make31245(env) {
    return H.capture(function fn31245(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 709; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "";
              r9 = null;
              r8 = env.p;
              if (r13 === r7) { block = 675; continue; }
            case 55:
              handler = 640;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[3];
              if (r12 === r13) { block = 285; continue; }
              if (r5 === r13) { block = 262; continue; }
              if (r4 === r13) { block = 173; continue; }
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 141; continue; }
              r13 = r1[2];
              r13[1] = r0;
              r15 = r13[1];
              r14 = 0;
              if (!(typeof r15 === "number")) { block = 118; continue; }
              r14 = r13[1];
            case 118:
              handler = 640;
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 141:
              handler = 640;
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 164:
              handler = 640;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 173:
              handler = 640;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 230; continue; }
              r13 = r1[2];
              r13[0] = r0;
              r15 = r13[0];
              r14 = 0;
              if (!(typeof r15 === "number")) { block = 207; continue; }
              r14 = r13[0];
            case 207:
              handler = 640;
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 230:
              handler = 640;
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 253:
              handler = 640;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 262:
              handler = 640;
              r6 = r1[4];
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 285:
              handler = 640;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 612; continue; }
              r13 = H.scope(null);
              r1[2] = r13;
              r18 = r1[0];
              r16 = r1[1];
              r13[0] = r11;
              r13[1] = r11;
              r13 = r8[8];
              r15 = Reflect.apply(r13, r11, []);
              r1[5] = r5;
              r14 = r15 == r9;
              r13 = void 0;
              if (r14) { block = 352; continue; }
              r13 = r15.writeBytes;
            case 352:
              handler = 640;
              if (typeof r13 === "function") { block = 441; continue; }
              r14 = r15 == r9;
              r13 = void 0;
              if (r14) { block = 375; continue; }
              r13 = r15.writeBase64;
            case 375:
              handler = 640;
              if (typeof r13 === "function") { block = 402; continue; }
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 402:
              handler = 640;
              r13 = r15.writeBase64;
              r14 = Reflect.apply(r13, r15, [r18, r16]);
              r1[3] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 441:
              handler = 640;
              r14 = r8[0];
              r13 = r8[1];
              r13 = r13[5];
              r13 = Reflect.apply(r14, r11, [r13]);
              r14 = r13.base64ToBytes;
              r17 = r18.replace;
              r13 = new RegExp("\\s+", "g");
              r13 = Reflect.apply(r17, r18, [r13, r10]);
              r13 = Reflect.apply(r14, r11, [r13]);
              r14 = r13.byteOffset;
              if (!(r14 === r12)) { block = 526; continue; }
              r17 = r13.byteLength;
              r14 = r13.buffer;
              r14 = r14.byteLength;
              if (r17 === r14) { block = 567; continue; }
            case 526:
              handler = 640;
              r19 = r13.buffer;
              r18 = r19.slice;
              r17 = r13.byteOffset;
              r20 = r13.byteOffset;
              r14 = r13.byteLength;
              r14 = r20 + r14;
              r14 = Reflect.apply(r18, r19, [r17, r14]);
              block = 573; continue;
            case 567:
              handler = 640;
              r14 = r13.buffer;
            case 573:
              handler = 640;
              r13 = r15.writeBytes;
              r14 = Reflect.apply(r13, r15, [r14, r16]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 612:
              handler = 640;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 631:
              handler = 640;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 640:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[5];
              if (r12 === r13) { block = 666; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 666:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 675:
              handler = -1;
              if (r3 === r5) { block = 707; continue; }
              if (r3 === r4) { block = 695; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 695:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 707:
              handler = -1;
              throw r0;
            case 709:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31246 · ?anon_0_
  function make31246(env) {
    return H.capture(function fn31246(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 401; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r12 === r7) { block = 367; continue; }
            case 51:
              handler = 332;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 182; continue; }
              if (r5 === r12) { block = 159; continue; }
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 127; continue; }
              r12 = r1[2];
              r12[0] = r0;
              r14 = r12[0];
              r13 = 0;
              if (!(typeof r14 === "number")) { block = 104; continue; }
              r13 = r12[0];
            case 104:
              handler = 332;
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 127:
              handler = 332;
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 150:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 159:
              handler = 332;
              r6 = r1[4];
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 182:
              handler = 332;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r12 = H.scope(null);
              r1[2] = r12;
              r15 = r1[0];
              r14 = r1[1];
              r12[0] = r10;
              r12 = r9[8];
              r13 = Reflect.apply(r12, r10, []);
              r16 = r13 == r8;
              r12 = void 0;
              if (r16) { block = 238; continue; }
              r12 = r13.concatParts;
            case 238:
              handler = 332;
              if (!(typeof r12 === "function")) { block = 289; continue; }
              r1[5] = r5;
              r12 = r13.concatParts;
              r13 = Reflect.apply(r12, r13, [r15, r14]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 289:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 304:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 323:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 332:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 358; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 358:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 367:
              handler = -1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 387; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 387:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 399:
              handler = -1;
              throw r0;
            case 401:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31247 · ?anon_0_
  function make31247(env) {
    return H.capture(function fn31247(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 401; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r12 === r7) { block = 367; continue; }
            case 51:
              handler = 332;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[3];
              if (r11 === r12) { block = 182; continue; }
              if (r5 === r12) { block = 159; continue; }
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 127; continue; }
              r12 = r1[2];
              r12[0] = r0;
              r14 = r12[0];
              r13 = 0;
              if (!(typeof r14 === "number")) { block = 104; continue; }
              r13 = r12[0];
            case 104:
              handler = 332;
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 127:
              handler = 332;
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 150:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 159:
              handler = 332;
              r6 = r1[4];
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 182:
              handler = 332;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r12 = H.scope(null);
              r1[2] = r12;
              r15 = r1[0];
              r14 = r1[1];
              r12[0] = r10;
              r12 = r9[8];
              r13 = Reflect.apply(r12, r10, []);
              r16 = r13 == r8;
              r12 = void 0;
              if (r16) { block = 238; continue; }
              r12 = r13.copyFile;
            case 238:
              handler = 332;
              if (!(typeof r12 === "function")) { block = 289; continue; }
              r1[5] = r5;
              r12 = r13.copyFile;
              r13 = Reflect.apply(r12, r13, [r15, r14]);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 289:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 304:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 323:
              handler = 332;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 332:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 358; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 358:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 367:
              handler = -1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 387; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 387:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 399:
              handler = -1;
              throw r0;
            case 401:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31248 · ?anon_0_
  function make31248(env) {
    return H.capture(function fn31248(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1810; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 10;
              r18 = 0;
              r17 = 11;
              r16 = 4;
              r15 = void 0;
              r14 = globalThis;
              r13 = 5;
              r12 = 8;
              r11 = 9;
              r10 = null;
              r9 = 6;
              r8 = 7;
              if (r20 === r7) { block = 1776; continue; }
            case 74:
              handler = 1715;
              r2 = r4;
              r1[12] = r4;
              r20 = r1[9];
              switch (r20) {
                case 0: block = 1141; break;
                case 1: block = 1121; break;
                case 2: block = 1101; break;
                case 3: block = 1042; break;
                case 4: block = 706; break;
                case 5: block = 553; break;
                case 6: block = 442; break;
                case 7: block = 338; break;
                case 8: block = 227; break;
                case 9: block = 123; break;
                case 10: block = 103; break;
                default: block = 1486;
              }
              continue;
            case 103:
              handler = 1715;
              r20 = r1[10];
              r6 = r20;
              r1[11] = r18;
              r21 = r1[6];
              H.close(r21, true);
              throw r20;
            case 123:
              handler = 1715;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 188; continue; }
              r23 = r1[8];
              r22 = r23[1];
              r21 = r22.push;
              r20 = {action: "redownload", id: null, tempPath: null};
              r24 = r23[3];
              r24 = r24.id;
              r20.id = r24;
              r23 = r23[3];
              r23 = r23.tempPath;
              r20.tempPath = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
              block = 290; continue;
            case 188:
              handler = 1715;
              r1[11] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 218:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 227:
              handler = 1715;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 299; continue; }
              r23 = r1[8];
              r22 = r23[1];
              r21 = r22.push;
              r20 = {action: "resume", id: null, tempPath: null};
              r24 = r23[3];
              r24 = r24.id;
              r20.id = r24;
              r23 = r23[3];
              r23 = r23.tempPath;
              r20.tempPath = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
            case 290:
              handler = 1715;
              r1[11] = r18;
              block = 1329; continue;
            case 299:
              handler = 1715;
              r1[11] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 329:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 338:
              handler = 1715;
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 403; continue; }
              r23 = r1[8];
              r22 = r23[1];
              r21 = r22.push;
              r20 = {action: "redownload", id: null, tempPath: null};
              r24 = r23[3];
              r24 = r24.id;
              r20.id = r24;
              r23 = r23[3];
              r23 = r23.tempPath;
              r20.tempPath = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
              block = 505; continue;
            case 403:
              handler = 1715;
              r1[11] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 433:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 442:
              handler = 1715;
              if (r3 === r5) { block = 544; continue; }
              if (r3 === r4) { block = 514; continue; }
              r23 = r1[8];
              r22 = r23[1];
              r21 = r22.push;
              r20 = {action: "claim", id: null, tempPath: null};
              r24 = r23[3];
              r24 = r24.id;
              r20.id = r24;
              r23 = r23[3];
              r23 = r23.tempPath;
              r20.tempPath = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
            case 505:
              handler = 1715;
              r1[11] = r18;
              block = 1329; continue;
            case 514:
              handler = 1715;
              r1[11] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 544:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 553:
              handler = 1715;
              if (r3 === r5) { block = 697; continue; }
              if (r3 === r4) { block = 667; continue; }
              r20 = r1[8];
              r20[5] = r0;
              r21 = r20[5];
              r22 = r20[0];
              if (r21) { block = 625; continue; }
              r23 = r22.redownload;
              r21 = r20[3];
              r23 = Reflect.apply(r23, r22, [r21]);
              r1[9] = r8;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r23;
              return r21;
            case 625:
              handler = 1715;
              r21 = r22.claim;
              r20 = r20[3];
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[9] = r9;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 667:
              handler = 1715;
              r1[11] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 697:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 706:
              handler = 1715;
              if (r3 === r5) { block = 1033; continue; }
              if (r3 === r4) { block = 1003; continue; }
              r23 = r1[8];
              r23[4] = r0;
              r20 = r23[4];
              if (r20 === r10) { block = 943; continue; }
              r20 = r23[3];
              r20 = r20.expectedBytes;
              if (!(r20 > r18)) { block = 775; continue; }
              r20 = r1[8];
              r21 = r20[4];
              r20 = r20[3];
              r20 = r20.expectedBytes;
              if (r21 >= r20) { block = 893; continue; }
            case 775:
              handler = 1715;
              r20 = r1[8];
              r22 = r20[0];
              r21 = r22.canResume;
              r20 = r20[3];
              r21 = Reflect.apply(r21, r22, [r20]);
              r20 = r1[8];
              r22 = r20[0];
              if (r21) { block = 851; continue; }
              r24 = r22.redownload;
              r21 = r20[3];
              r24 = Reflect.apply(r24, r22, [r21]);
              r1[9] = r11;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r24;
              return r21;
            case 851:
              handler = 1715;
              r21 = r22.resume;
              r20 = r20[3];
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[9] = r12;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 893:
              handler = 1715;
              r20 = r1[8];
              r22 = r20[0];
              r21 = r22.verify;
              r20 = r20[3];
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[9] = r13;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 943:
              handler = 1715;
              r22 = r23[1];
              r21 = r22.push;
              r20 = {action: "skip", id: null, tempPath: null};
              r24 = r23[3];
              r24 = r24.id;
              r20.id = r24;
              r23 = r23[3];
              r23 = r23.tempPath;
              r20.tempPath = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
              r1[11] = r18;
              block = 1329; continue;
            case 1003:
              handler = 1715;
              r1[11] = r18;
              r20 = r1[4];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1033:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1042:
              handler = 1715;
              if (r3 === r5) { block = 1092; continue; }
              if (r3 === r4) { block = 1073; continue; }
              r1[7] = r0;
              r21 = r0;
              r20 = H.begin(r21);
              r1[7] = r21;
              r1[6] = r20;
              block = 1540; continue;
            case 1073:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1092:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1101:
              handler = 1715;
              r20 = r1[10];
              r6 = r20;
              r1[11] = r18;
              r21 = r1[4];
              H.close(r21, true);
              throw r20;
            case 1121:
              handler = 1715;
              r20 = r1[10];
              r6 = r20;
              r1[11] = r18;
              r21 = r1[2];
              H.close(r21, true);
              throw r20;
            case 1141:
              handler = 1715;
              if (r3 === r5) { block = 1477; continue; }
              if (r3 === r4) { block = 1458; continue; }
              r22 = H.scope(null);
              r1[8] = r22;
              r20 = r1[0];
              r21 = r1[1];
              r22[0] = r21;
              r22[2] = r15;
              r22[3] = r15;
              r22[4] = r15;
              r22[5] = r15;
              r22[6] = r15;
              r21 = [];
              r22[1] = r21;
              r21 = H.globalValue("Set");
              r23 = void 0;
              r26 = r23;
              r21 = Reflect.construct(r21, []);
              r21 = H.isObject(r21) ? r21 : r23;
              r22[2] = r21;
              r1[3] = r20;
              r23 = r20;
              r22 = H.begin(r23);
              r1[3] = r23;
              r1[2] = r22;
            case 1248:
              handler = 1715;
              r22 = r1[3];
              r23 = r1[2];
              step = H.next(r23); if (step) { r22 = step.value; } else { r23 = r22 = void 0; };
              r1[2] = r23;
              if (r23 === r15) { block = 1311; continue; }
              r1[11] = r5;
              if (!r22) { block = 1305; continue; }
              r23 = r22.tempPath;
              if (!(typeof r23 === "string")) { block = 1305; continue; }
              r23 = r21.add;
              r22 = r22.tempPath;
              r22 = Reflect.apply(r23, r21, [r22]);
            case 1305:
              handler = 1715;
              r1[11] = r18;
              block = 1248; continue;
            case 1311:
              handler = 1715;
              r1[5] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[5] = r21;
              r1[4] = r20;
            case 1329:
              handler = 1715;
              r21 = r1[5];
              r20 = r1[4];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[4] = r20;
              if (r20 === r15) { block = 1413; continue; }
              r20 = r1[8];
              r1[11] = r4;
              r20[3] = r21;
              r22 = r20[0];
              r21 = r22.statBytes;
              r20 = r20[3];
              r20 = r20.tempPath;
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[9] = r16;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1413:
              handler = 1715;
              r20 = r1[8];
              r21 = r20[0];
              r20 = r21.listTempFiles;
              r21 = Reflect.apply(r20, r21, []);
              r1[9] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1458:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1477:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1486:
              handler = 1715;
              if (r3 === r5) { block = 1706; continue; }
              if (r3 === r4) { block = 1676; continue; }
              r23 = r1[8];
              r22 = r23[1];
              r21 = r22.push;
              r20 = {action: "drop-orphan", id: "", tempPath: null};
              r23 = r23[6];
              r20.tempPath = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
              r1[11] = r18;
            case 1540:
              handler = 1715;
              r21 = r1[7];
              r20 = r1[6];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[6] = r20;
              if (r20 === r15) { block = 1649; continue; }
              r20 = r1[8];
              r1[11] = r7;
              r20[6] = r21;
              r22 = r20[2];
              r21 = r22.has;
              r20 = r20[6];
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 1643; continue; }
              r20 = r1[8];
              r22 = r20[0];
              r21 = r22.removeTemp;
              r20 = r20[6];
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[9] = r17;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1643:
              handler = 1715;
              r1[11] = r18;
              block = 1540; continue;
            case 1649:
              handler = 1715;
              r20 = r1[8];
              r21 = r20[1];
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 1676:
              handler = 1715;
              r1[11] = r18;
              r20 = r1[6];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1706:
              handler = 1715;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1715:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[10] = r20;
              r20 = r1[11];
              if (r18 === r20) { block = 1767; continue; }
              if (r5 === r20) { block = 1758; continue; }
              if (r4 === r20) { block = 1749; continue; }
              r1[9] = r19;
              block = 74; continue;
            case 1749:
              handler = -1;
              r1[9] = r4;
              block = 74; continue;
            case 1758:
              handler = -1;
              r1[9] = r5;
              block = 74; continue;
            case 1767:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1776:
              handler = -1;
              if (r3 === r5) { block = 1808; continue; }
              if (r3 === r4) { block = 1796; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1796:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1808:
              handler = -1;
              throw r0;
            case 1810:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F36290
  function make36290(env) {
    return H.capture(function fn36290() {
      const value = env[5];
      return value.promise;
    }, env);
  }

  return make1173(void 0);
};
