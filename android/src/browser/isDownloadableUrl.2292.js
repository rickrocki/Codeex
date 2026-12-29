// Metro 2292 · isDownloadableUrl
module.exports = function(H) {
  // F2293
  function make2293(env) {
    return H.capture(function module2292(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isDownloadableUrl = make16109(void 0);
      scope[7] = fn_isDownloadableUrl;
      const fn_fileNameOfDisposition = make16111(void 0);
      scope[9] = fn_fileNameOfDisposition;
      const fn_downloadFileName = make16112(scope);
      scope[10] = fn_downloadFileName;
      scope[11] = make16113(void 0);
      const fn_downloadPreviewFileWithResult = make16114(scope);
      scope[12] = fn_downloadPreviewFileWithResult;
      scope[13] = make16115(scope);
      scope[14] = make16117(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canDownloadPreviewFile = make16108(scope);
      exports.downloadFileName = fn_downloadFileName;
      exports.downloadPreviewFile = make16116(scope);
      exports.downloadPreviewFileWithResult = fn_downloadPreviewFileWithResult;
      exports.fileNameOfDisposition = fn_fileNameOfDisposition;
      exports.isDownloadableUrl = fn_isDownloadableUrl;
      exports.isInlineOnlyUrl = make16110(void 0);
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
      scope[4] = "dsh-share-out";
      scope[5] = 30000;
      scope[6] = 600000;
      scope[8] = "\\/:*?\"<>|";
      return void 0;
    }, env);
  }

  // F16108 · canDownloadPreviewFile
  function make16108(env) {
    return H.capture(function canDownloadPreviewFile() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_canNativeDownload = value4.canNativeDownload;
      return get_canNativeDownload();
    }, env);
  }

  // F16109 · isDownloadableUrl
  function make16109(env) {
    return H.capture(function isDownloadableUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^https?:\\/\\/", "i");
        r2 = r3.test;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16110 · isInlineOnlyUrl
  function make16110(env) {
    return H.capture(function isInlineOnlyUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^(blob|data|filesystem):", "i");
        r2 = r3.test;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16111 · fileNameOfDisposition
  function make16111(env) {
    return H.capture(function fileNameOfDisposition(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              if (!(typeof r4 === "string")) { block = 148; continue; }
              if (!r4) { block = 148; continue; }
              r1 = new RegExp("filename\\*\\s*=\\s*(?:UTF-8|utf-8)''([^;]+)", "");
              r0 = r1.exec;
              r1 = Reflect.apply(r0, r1, [r4]);
              r0 = null;
              r5 = r1 == r0;
              r2 = void 0;
              r3 = void 0;
              if (r5) { block = 58; continue; }
              r3 = r1[1];
            case 58:
              handler = -1;
              if (!r3) { block = 91; continue; }
              handler = 89;
              r3 = globalThis;
              r3 = H.globalValue("decodeURIComponent");
              r5 = r1[1];
              r1 = r5.trim;
              r1 = Reflect.apply(r1, r5, []);
              r1 = Reflect.apply(r3, r2, [r1]);
              handler = -1;
              return r1;
            case 89:
              handler = -1;
              r1 = caught;
            case 91:
              handler = -1;
              r3 = new RegExp("filename\\s*=\\s*\\x22?([^\\x22;]+)\\x22?", "i");
              r1 = r3.exec;
              r1 = Reflect.apply(r1, r3, [r4]);
              r3 = r1 == r0;
              r2 = void 0;
              if (r3) { block = 128; continue; }
              r2 = r1[1];
            case 128:
              handler = -1;
              r0 = null;
              if (!r2) { block = 146; continue; }
              r2 = r1[1];
              r1 = r2.trim;
              r0 = Reflect.apply(r1, r2, []);
            case 146:
              handler = -1;
              return r0;
            case 148:
              handler = -1;
              r0 = null;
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

  // F16112 · downloadFileName
  function make16112(env) {
    return H.capture(function downloadFileName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = H.scope(env);
      r3 = arg2;
      r2[0] = r3;
      r4 = r1[9];
      r0 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = make26579(r2);
      r2 = Reflect.apply(r2, r0, []);
      if (!(r3)) {
        r3 = r2;
      }
      if (!(r3)) {
        r3 = "download";
      }
      r2 = r3.trim;
      r4 = Reflect.apply(r2, r3, []);
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.from;
      r3 = Reflect.apply(r2, r3, [r4]);
      r2 = r3.map;
      r1 = make26580(r1);
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = r2.join;
      r4 = "";
      r3 = Reflect.apply(r1, r2, [r4]);
      r2 = r3.replace;
      r1 = new RegExp("^\\.+", "");
      r1 = Reflect.apply(r2, r3, [r1, r4]);
      if (!(r1)) {
        r1 = "download";
      }
      return r1;
    }, env);
  }

  // F16113 · mimeOfHeaders
  function make16113(env) {
    return H.capture(function mimeOfHeaders(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      if (!(r3)) {
        r1 = "";
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Object");
      r1 = r2.entries;
      r3 = Reflect.apply(r1, r2, [r3]);
      r2 = r3.find;
      r4 = void 0;
      r1 = make26581(r4);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      r0 = r1 == r0;
      if (!(r0)) {
        r4 = r1[1];
      }
      r1 = "";
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.split;
        r2 = ";";
        r2 = Reflect.apply(r3, r4, [r2]);
        r3 = r2[0];
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.toLowerCase;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F16114 · downloadPreviewFileWithResult
  function make16114(env) {
    return H.capture(function downloadPreviewFileWithResult(arg1) {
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

  // F16115 · _downloadPreviewFileWithResult
  function make16115(env) {
    return H.capture(function _downloadPreviewFileWithResult() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26582(r4);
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

  // F16116 · downloadPreviewFile
  function make16116(env) {
    return H.capture(function downloadPreviewFile(arg1) {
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

  // F16117 · _downloadPreviewFile
  function make16117(env) {
    return H.capture(function _downloadPreviewFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26583(r4);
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

  // F26579
  function make26579(env) {
    return H.capture(function fn26579() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              handler = 106;
              r0 = env;
              r4 = r0[0];
              r2 = r4.split;
              r0 = "#";
              r0 = Reflect.apply(r2, r4, [r0]);
              r4 = r0[0];
              r2 = r4.split;
              r0 = "?";
              r0 = Reflect.apply(r2, r4, [r0]);
              r4 = r0[0];
              r2 = r4.slice;
              r5 = r4.lastIndexOf;
              r0 = "/";
              r5 = Reflect.apply(r5, r4, [r0]);
              r0 = 1;
              r0 = r5 + r0;
              r2 = Reflect.apply(r2, r4, [r0]);
              r1 = r2;
              r0 = null;
              if (!r2) { block = 104; continue; }
              r2 = globalThis;
              r2 = H.globalValue("decodeURIComponent");
              r0 = Reflect.apply(r2, r3, [r1]);
            case 104:
              handler = -1;
              return r0;
            case 106:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F26580
  function make26580(env) {
    return H.capture(function fn26580(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.charCodeAt;
      r0 = 0;
      r2 = Reflect.apply(r2, r3, [r0]);
      r0 = 32;
      r1 = r2 < r0;
      r5 = "_";
      r2 = r5;
      if (!(r1)) {
        r4 = env;
        r6 = r4[8];
        r4 = r6.includes;
        r4 = Reflect.apply(r4, r6, [r3]);
        r2 = r5;
        if (!(r4)) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F26581
  function make26581(env) {
    return H.capture(function fn26581(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
      r4 = r1;
      r2 = void 0;
      r0 = r4 === r2;
      if (!(r0)) {
        r2 = r3;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = r2.toLowerCase;
      r2 = Reflect.apply(r1, r2, []);
      r1 = "content-type";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F26582
  function make26582(env) {
    return H.capture(function fn26582(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value2 = H.generator(make33808(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26583
  function make26583(env) {
    return H.capture(function fn26583(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make33809(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33808 · ?anon_0_
  function make33808(env) {
    return H.capture(function fn33808(arg1) {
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
              if (r0 === r4) { block = 1664; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = void 0;
              r5 = 1;
              r19 = env.p;
              r18 = globalThis;
              r17 = "/";
              r16 = "";
              r15 = "request";
              r14 = 4;
              r13 = "HTTP ";
              r12 = "network";
              r11 = 5;
              r10 = "save";
              r9 = 300;
              r8 = 200;
              if (r22 === r7) { block = 1630; continue; }
            case 92:
              handler = 1595;
              r2 = r4;
              r1[7] = r4;
              r22 = r1[6];
              if (r21 === r22) { block = 1463; continue; }
              if (r5 === r22) { block = 955; continue; }
              if (r4 === r22) { block = 659; continue; }
              if (r7 === r22) { block = 537; continue; }
              if (r14 === r22) { block = 236; continue; }
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 204; continue; }
              r22 = r1[2];
              r23 = {outcome: "shared", localPath: null, mime: null, displayName: null};
              r24 = r22[8];
              r23.localPath = r24;
              r24 = r22[9];
              r23.mime = r24;
              r22 = r22[2];
              r23.displayName = r22;
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 204:
              handler = 1595;
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 227:
              handler = 1595;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 236:
              handler = 1595;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 505; continue; }
              r22 = r1[2];
              r22[7] = r0;
              r22 = r22[7];
              r22 = r22.status;
              if (r22 < r8) { block = 420; continue; }
              r22 = r1[2];
              r22 = r22[7];
              r22 = r22.status;
              if (r22 >= r9) { block = 420; continue; }
              r22 = r1[2];
              r22[6] = r10;
              r22 = r22[7];
              r24 = r22.path;
              if (r24) { block = 322; continue; }
              r22 = r1[2];
              r24 = r22[5];
            case 322:
              handler = 1595;
              r22 = r1[2];
              r23 = r1[3];
              r22[8] = r24;
              r25 = r23[11];
              r24 = r22[7];
              r24 = r24.headers;
              r24 = Reflect.apply(r25, r20, [r24]);
              r22[9] = r24;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r24, r20, [r23]);
              r24 = r23.shareFileToOtherApp;
              r23 = r22[8];
              r22 = r22[2];
              r23 = Reflect.apply(r24, r20, [r23, r22]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 420:
              handler = 1595;
              r22 = r1[2];
              r23 = r1[3];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[3];
              r23 = Reflect.apply(r24, r20, [r23]);
              r25 = r23.NativeDownloadError;
              r23 = r22[7];
              r24 = r23.status;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r29 = Reflect.apply(r23, r13, [r24]);
              r22 = r22[7];
              r28 = r22.status;
              r23 = void 0;
              r31 = r23;
              r30 = r12;
              r22 = Reflect.construct(r25, [r30, r29, r28]);
              r22 = H.isObject(r22) ? r22 : r23;
              throw r22;
            case 505:
              handler = 1595;
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 528:
              handler = 1595;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 537:
              handler = 1595;
              if (r3 === r5) { block = 650; continue; }
              if (r3 === r4) { block = 627; continue; }
              r22 = r1[2];
              r24 = r1[3];
              r25 = r24[0];
              r23 = r24[1];
              r23 = r23[4];
              r23 = Reflect.apply(r25, r20, [r23]);
              r23 = r23.withDownloadRetry;
              r24 = r24[2];
              r24 = r24.default;
              r22 = make37350(r22);
              r22 = Reflect.apply(r24, r20, [r22]);
              r23 = Reflect.apply(r23, r20, [r22]);
              r1[6] = r14;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 627:
              handler = 1595;
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 650:
              handler = 1595;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 659:
              handler = 1595;
              r23 = r1[2];
              r22 = r1[3];
              r24 = r1[4];
              r6 = r24;
              r1[5] = r21;
              r23[10] = r24;
              r23 = r23[10];
              r24 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r24, r20, [r22]);
              r22 = r22.NativeDownloadCancelled;
              r23 = r23 instanceof r22;
              r22 = r1[2];
              if (r23) { block = 918; continue; }
              r23 = r1[3];
              r24 = r22[10];
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[3];
              r23 = Reflect.apply(r25, r20, [r23]);
              r23 = r23.NativeDownloadUnavailable;
              r24 = r24 instanceof r23;
              r23 = r1[2];
              if (r24) { block = 881; continue; }
              r24 = r1[3];
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r20, [r24]);
              r26 = r24.reportTransferFailure;
              r25 = r23[10];
              r24 = {operation: "download", name: null, stage: null, requestUrl: null, destinationPath: null};
              r27 = r23[2];
              r24.name = r27;
              r27 = r23[6];
              r24.stage = r27;
              r27 = r23[0];
              r24.requestUrl = r27;
              r27 = r23[5];
              r24.destinationPath = r27;
              r24 = Reflect.apply(r26, r20, [r25, r24]);
              r25 = {outcome: "failed", displayName: null};
              r24 = r23[2];
              r25.displayName = r24;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 881:
              handler = 1595;
              r24 = {outcome: "unavailable", displayName: null};
              r23 = r23[2];
              r24.displayName = r23;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 918:
              handler = 1595;
              r23 = {outcome: "cancelled", displayName: null};
              r22 = r22[2];
              r23.displayName = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 955:
              handler = 1595;
              if (r3 === r5) { block = 1454; continue; }
              if (r3 === r4) { block = 1435; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r26 = r23[10];
              r24 = r22[1];
              r25 = r24.disposition;
              r24 = r22[0];
              r24 = Reflect.apply(r26, r20, [r25, r24]);
              r22[2] = r24;
              r23 = r23[7];
              r22 = r22[0];
              r22 = Reflect.apply(r23, r20, [r22]);
              if (r22) { block = 1062; continue; }
              r22 = r1[2];
              r23 = {outcome: "failed", displayName: null};
              r22 = r22[2];
              r23.displayName = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1062:
              handler = 1595;
              r22 = r1[3];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r20, [r22]);
              r22 = r22.canNativeDownload;
              r23 = Reflect.apply(r22, r20, []);
              r22 = r1[2];
              if (r23) { block = 1137; continue; }
              r24 = {outcome: "unavailable", displayName: null};
              r23 = r22[2];
              r24.displayName = r23;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 1137:
              handler = 1595;
              r22 = r22[1];
              r22 = r22.referer;
              r24 = r16;
              if (!(typeof r22 === "string")) { block = 1234; continue; }
              r22 = r1[2];
              r25 = new RegExp("^https?:\\/\\/", "i");
              r23 = r25.test;
              r22 = r22[1];
              r26 = r22.referer;
              r22 = r26.trim;
              r22 = Reflect.apply(r22, r26, []);
              r22 = Reflect.apply(r23, r25, [r22]);
              r24 = r16;
              if (!r22) { block = 1234; continue; }
              r22 = r1[2];
              r22 = r22[1];
              r23 = r22.referer;
              r22 = r23.trim;
              r24 = Reflect.apply(r22, r23, []);
            case 1234:
              handler = 1595;
              r22 = r1[2];
              r23 = r1[3];
              r22[3] = r24;
              r24 = r23[3];
              r24 = r24.default;
              r24 = r24.fs;
              r24 = r24.dirs;
              r26 = r24.CacheDir;
              r25 = r23[4];
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r16, [r26, r17, r25]);
              r22[4] = r24;
              r25 = r22[4];
              r26 = r23[10];
              r23 = r22[1];
              r24 = r23.disposition;
              r23 = r22[0];
              r24 = Reflect.apply(r26, r20, [r24, r23]);
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r16, [r25, r17, r24]);
              r22[5] = r23;
              r22[6] = r15;
              r22 = r1[2];
              r23 = r1[3];
              r1[5] = r5;
              r23 = r23[3];
              r23 = r23.default;
              r24 = r23.fs;
              r23 = r24.mkdir;
              r22 = r22[4];
              r24 = Reflect.apply(r23, r24, [r22]);
              r23 = r24.catch;
              r22 = make37349(r20);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1435:
              handler = 1595;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1454:
              handler = 1595;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1463:
              handler = 1595;
              if (r3 === r5) { block = 1586; continue; }
              if (r3 === r4) { block = 1567; continue; }
              r1[3] = r19;
              r22 = H.scope(r19);
              r1[2] = r22;
              r22[1] = r20;
              r23 = r1[0];
              r22[0] = r23;
              r23 = r1[1];
              if (!(r23 === r20)) { block = 1508; continue; }
              r23 = {};
            case 1508:
              handler = 1595;
              r22[1] = r23;
              r22[2] = r20;
              r22[3] = r20;
              r22[4] = r20;
              r22[5] = r20;
              r22[6] = r20;
              r22[7] = r20;
              r22[8] = r20;
              r22[9] = r20;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: void 0, done: false};
              return r22;
            case 1567:
              handler = 1595;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1586:
              handler = 1595;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1595:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[4] = r22;
              r22 = r1[5];
              if (r21 === r22) { block = 1621; continue; }
              r1[6] = r4;
              block = 92; continue;
            case 1621:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1630:
              handler = -1;
              if (r3 === r5) { block = 1662; continue; }
              if (r3 === r4) { block = 1650; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1650:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1662:
              handler = -1;
              throw r0;
            case 1664:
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

  // F33809 · ?anon_0_
  function make33809(env) {
    return H.capture(function fn33809(arg1) {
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
              if (r0 === r4) { block = 373; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 336; continue; }
              handler = 325;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r8 = r0.outcome;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 99:
              handler = 325;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 118:
              handler = 325;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 127:
              handler = 325;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[12];
              r9 = r7[0];
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 325;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 325;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 218:
              handler = 325;
              r5 = 1;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 297; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = void 0;
              r8[1] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              if (!(r7 === r9)) { block = 270; continue; }
              r7 = {};
            case 270:
              handler = 325;
              r8[1] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 297:
              handler = 325;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 316:
              handler = 325;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 325:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 336:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 359; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 359:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 371:
              handler = -1;
              throw r0;
            case 373:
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

  // F37349
  function make37349(env) {
    return H.capture(function fn37349() {
      return void 0;
    }, env);
  }

  // F37350
  function make37350(env) {
    return H.capture(function fn37350() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38533(scope));
    }, env);
  }

  // F38533 · ?anon_0_
  function make38533(env) {
    return H.capture(function fn38533() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 547; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 510; continue; }
              handler = 499;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 304; continue; }
              r5 = 1;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.status;
              r5 = 408;
              if (r7 === r5) { block = 176; continue; }
              r5 = r1[0];
              r5 = r5[0];
              r7 = r5.status;
              r5 = 429;
              if (r7 === r5) { block = 176; continue; }
              r5 = r1[0];
              r5 = r5[0];
              r7 = r5.status;
              r5 = 500;
              if (r7 >= r5) { block = 176; continue; }
              r5 = r1[0];
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 176:
              handler = 499;
              r5 = r1[0];
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[3];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r10 = r7.NativeDownloadError;
              r7 = r5[0];
              r9 = r7.status;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "HTTP ";
              r16 = Reflect.apply(r8, r7, [r9]);
              r5 = r5[0];
              r15 = r5.status;
              r7 = void 0;
              r17 = "network";
              r18 = r7;
              r5 = Reflect.construct(r10, [r17, r16, r15]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 276:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 295:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 304:
              handler = 499;
              r5 = 1;
              if (r3 === r5) { block = 490; continue; }
              if (r3 === r4) { block = 471; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r9 = void 0;
              r7[0] = r9;
              r10 = r11.p;
              r8 = r10[0];
              r7 = r10[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.downloadNatively;
              r7 = {url: null, method: "GET", headers: null, destPath: null, idleTimeoutMs: null, totalTimeoutMs: null, maxAttempts: 2};
              r12 = r11[0];
              r7.url = r12;
              r14 = r11[3];
              r12 = void 0;
              if (!r14) { block = 411; continue; }
              r13 = {Referer: null};
              r13.Referer = r14;
              r12 = r13;
            case 411:
              handler = 499;
              r7.headers = r12;
              r11 = r11[5];
              r7.destPath = r11;
              r11 = r10[5];
              r7.idleTimeoutMs = r11;
              r10 = r10[6];
              r7.totalTimeoutMs = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 471:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 490:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 499:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 510:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 533; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 533:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 545:
              handler = -1;
              throw r0;
            case 547:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make2293(void 0);
};
