// Metro 1558 · isImageSaveCancelled
module.exports = function(H) {
  // F1559
  function make1559(env) {
    return H.capture(function module1558(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isImageSaveCancelled = make11320(scope);
      scope[6] = fn_isImageSaveCancelled;
      scope[7] = make11321(scope);
      scope[8] = make11322(scope);
      const fn_splitDataUri = make11324(scope);
      scope[10] = fn_splitDataUri;
      scope[13] = make11325(scope);
      scope[14] = make11326(scope);
      scope[15] = make11327(scope);
      const fn_fileNameFor = make11328(scope);
      scope[16] = fn_fileNameFor;
      const fn_bytesToBase64 = make11329(void 0);
      scope[17] = fn_bytesToBase64;
      scope[18] = make11330(void 0);
      scope[19] = make11331(scope);
      scope[20] = make11332(scope);
      scope[21] = make11334(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bytesToBase64 = fn_bytesToBase64;
      exports.canSaveImageToAlbum = make11323(scope);
      exports.fileNameFor = fn_fileNameFor;
      exports.isImageSaveCancelled = fn_isImageSaveCancelled;
      exports.saveImageToAlbum = make11333(scope);
      exports.splitDataUri = fn_splitDataUri;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = {image_bad_data: "nativeErr.album.badData", image_no_permission: "nativeErr.album.noPermission", image_save_failed: "nativeErr.album.saveFailed", image_cancelled: "nativeErr.album.cancelled"};
      scope[5] = value9;
      const value10 = new RegExp("^data:([a-z0-9.+-]+\\/[a-z0-9.+-]+)?(?:;[^,]*)?,", "i");
      scope[9] = value10;
      const value11 = {"image/jpeg": "jpg", "image/jpg": "jpg", "image/png": "png", "image/gif": "gif", "image/webp": "webp", "image/heic": "heic", "image/heif": "heic"};
      scope[11] = value11;
      const value12 = {jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp", heic: "image/heic", heif: "image/heif"};
      scope[12] = value12;
      return void 0;
    }, env);
  }

  // F11320 · isImageSaveCancelled
  function make11320(env) {
    return H.capture(function isImageSaveCancelled(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_nativeErrorCode = value4.nativeErrorCode;
      const value5 = get_nativeErrorCode(arg1);
      return value5 === "image_cancelled";
    }, env);
  }

  // F11321 · throwLocalizedNativeError
  function make11321(env) {
    return H.capture(function throwLocalizedNativeError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r7 = arg1;
      r5 = r2[0];
      r4 = r2[1];
      r3 = r4[4];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.nativeErrorCode;
      r3 = Reflect.apply(r3, r0, [r7]);
      r8 = void 0;
      if (!(!(typeof r3 === "string"))) {
        r2 = r2[5];
        r8 = r2[r3];
      }
      if (!(r8)) {
        throw r7;
      }
      r2 = r4[4];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.LocalizedError;
      r6 = void 0;
      r11 = r6;
      r10 = r8;
      r2 = Reflect.construct(r2, [r10]);
      r2 = H.isObject(r2) ? r2 : r6;
      r6 = "image_cancelled";
      if (!(!(r3 === r6))) {
        r2.code = r3;
      }
      r4 = r4[5];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.annotateTransferError;
      r5 = globalThis;
      r6 = H.globalValue("String");
      r1 = null;
      r1 = r7 == r1;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7.message;
      }
      if (!(r5)) {
        r5 = r3;
      }
      r3 = {originalMessage: null};
      r5 = Reflect.apply(r6, r0, [r5]);
      r3.originalMessage = r5;
      r3 = Reflect.apply(r4, r0, [r2, r3]);
      throw r2;
    }, env);
  }

  // F11322 · saveNative
  function make11322(env) {
    return H.capture(function saveNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHImageSave;
    }, env);
  }

  // F11323 · canSaveImageToAlbum
  function make11323(env) {
    return H.capture(function canSaveImageToAlbum() {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r4 = r3.DSHImageSave;
      r1 = null;
      r0 = r4 == r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4.saveImageAt;
      }
      r0 = typeof r5 === "function";
      if (!(typeof r5 === "function")) {
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.saveImageBytes;
        }
        r0 = typeof r5 === "function";
      }
      if (!(r0)) {
        r1 = r4 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r4.saveImage;
        }
        r0 = typeof r3 === "function";
      }
      return r0;
    }, env);
  }

  // F11324 · splitDataUri
  function make11324(env) {
    return H.capture(function splitDataUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r2 = r1[9];
      r1 = r2.exec;
      r2 = Reflect.apply(r1, r2, [r4]);
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = r2[1];
      if (!(r3)) {
        r3 = "image/jpeg";
      }
      r1 = r3.toLowerCase;
      r3 = Reflect.apply(r1, r3, []);
      r1 = {mimeType: null, base64: null};
      r1.mimeType = r3;
      r3 = r4.slice;
      r2 = r2[0];
      r2 = r2.length;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1.base64 = r2;
      return r1;
    }, env);
  }

  // F11325 · mimeFromPath
  function make11325(env) {
    return H.capture(function mimeFromPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = new RegExp("\\.([a-z0-9]+)$", "i");
      r2 = r3.exec;
      r1 = arg1;
      r2 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      r1 = null;
      if (r2) {
        r3 = env;
        r3 = r3[12];
        r4 = r2[1];
        r2 = r4.toLowerCase;
        r2 = Reflect.apply(r2, r4, []);
        r2 = r3[r2];
        if (!(!(r2 == r0))) {
          r2 = null;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F11326 · readLocalImageBase64
  function make11326(env) {
    return H.capture(function readLocalImageBase64(arg1) {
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

  // F11327 · _readLocalImageBase
  function make11327(env) {
    return H.capture(function _readLocalImageBase() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23108(r4);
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

  // F11328 · fileNameFor
  function make11328(env) {
    return H.capture(function fileNameFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = globalThis;
        r1 = H.globalValue("Date");
        r2 = void 0;
        r10 = r2;
        r1 = Reflect.construct(r1, []);
        r4 = H.isObject(r1) ? r1 : r2;
      }
      r1 = env;
      r3 = arg1;
      r2 = r4.toISOString;
      r5 = Reflect.apply(r2, r4, []);
      r4 = r5.replace;
      r6 = "";
      r2 = new RegExp("[-:]", "g");
      r5 = Reflect.apply(r4, r5, [r2, r6]);
      r4 = r5.replace;
      r2 = new RegExp("\\..*$", "");
      r6 = Reflect.apply(r4, r5, [r2, r6]);
      r5 = r6.replace;
      r4 = "-";
      r2 = "T";
      r5 = Reflect.apply(r5, r6, [r2, r4]);
      r2 = r1[11];
      r1 = r3.toLowerCase;
      r1 = Reflect.apply(r1, r3, []);
      r4 = r2[r1];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "jpg";
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ".";
      r1 = "dsh-";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  // F11329 · bytesToBase64
  function make11329(env) {
    return H.capture(function bytesToBase64(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r6 = r10.length;
            r2 = 0;
            r5 = r2 < r6;
            r9 = "";
            r6 = globalThis;
            r3 = 32768;
            r0 = 0;
            r7 = r9;
            if (!r5) { block = 107; continue; }
          case 34:
            r12 = H.globalValue("String");
            r11 = r12.fromCharCode;
            r8 = r10.subarray;
            r1 = r0 + r3;
            r15 = Reflect.apply(r8, r10, [r0, r1]);
            r8 = [];
            r16 = r8;
            r14 = 0;
            r4 = H.append(r16, r15, r14);
            r16 = r11;
            r15 = r8;
            r14 = r12;
            r8 = Reflect.apply(r16, r14, r15);
            r9 = r9 + r8;
            r8 = r10.length;
            r7 = r9;
            r0 = r1;
            if (r0 < r8) { block = 34; continue; }
          case 107:
            r6 = H.globalValue("btoa");
            r5 = void 0;
            r6 = Reflect.apply(r6, r5, [r7]);
            return r6;
        }
      }
    }, env);
  }

  // F11330 · arrayBufferOf
  function make11330(env) {
    return H.capture(function arrayBufferOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.byteOffset;
            r0 = 0;
            if (!(r2 === r0)) { block = 37; continue; }
            r3 = r1.byteLength;
            r2 = r1.buffer;
            r2 = r2.byteLength;
            if (r3 === r2) { block = 78; continue; }
          case 37:
            r5 = r1.buffer;
            r4 = r5.slice;
            r3 = r1.byteOffset;
            r6 = r1.byteOffset;
            r2 = r1.byteLength;
            r2 = r6 + r2;
            r2 = Reflect.apply(r4, r5, [r3, r2]);
            return r2;
          case 78:
            r1 = r1.buffer;
            return r1;
        }
      }
    }, env);
  }

  // F11331 · ensureAndroidPermission
  function make11331(env) {
    return H.capture(function ensureAndroidPermission() {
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

  // F11332 · _ensureAndroidPermission
  function make11332(env) {
    return H.capture(function _ensureAndroidPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23109(r4);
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

  // F11333 · saveImageToAlbum
  function make11333(env) {
    return H.capture(function saveImageToAlbum(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F11334 · _saveImageToAlbum
  function make11334(env) {
    return H.capture(function _saveImageToAlbum() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23110(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F23108
  function make23108(env) {
    return H.capture(function fn23108(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31998(scope));
    }, env);
  }

  // F23109
  function make23109(env) {
    return H.capture(function fn23109() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31999(scope));
    }, env);
  }

  // F23110
  function make23110(env) {
    return H.capture(function fn23110(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make32000(scope));
    }, env);
  }

  // F31998 · ?anon_0_
  function make31998(env) {
    return H.capture(function fn31998(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 350; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 313; continue; }
              handler = 302;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 154; continue; }
              r5 = 1;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
              r7 = r1[1];
              r5 = void 0;
              r9 = Reflect.apply(r7, r5, [r0]);
              r8 = r9.replace;
              r7 = "";
              r5 = new RegExp("\\s+", "g");
              r7 = Reflect.apply(r8, r9, [r5, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 126:
              handler = 302;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 302;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 154:
              handler = 302;
              r5 = 1;
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 274; continue; }
              r7 = env.p;
              r11 = r1[0];
              r8 = globalThis;
              r8 = H.globalValue("String");
              r1[1] = r8;
              r8 = r7[4];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.readFile;
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r8 = void 0;
              r7 = Reflect.apply(r12, r8, [r7]);
              r7 = r7.localPathOf;
              r8 = Reflect.apply(r7, r8, [r11]);
              r7 = "base64";
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 274:
              handler = 302;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 293:
              handler = 302;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 302:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 313:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 336; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 336:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 348:
              handler = -1;
              throw r0;
            case 350:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31999 · ?anon_0_
  function make31999(env) {
    return H.capture(function fn31999() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 524; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 487; continue; }
              handler = 476;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 264; continue; }
              r5 = 1;
              if (r5 === r7) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 123; continue; }
              r7 = r1[1];
              r7 = r7[3];
              r7 = r7.PermissionsAndroid;
              r7 = r7.RESULTS;
              r7 = r7.GRANTED;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = r0 === r7;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 123:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 142:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 151:
              handler = 476;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              if (r0) { block = 221; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8[3];
              r9 = r8.PermissionsAndroid;
              r8 = r9.request;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 221:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 236:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 264:
              handler = 476;
              r5 = 1;
              if (r3 === r5) { block = 467; continue; }
              if (r3 === r4) { block = 448; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r12 = void 0;
              r8[0] = r12;
              r9 = globalThis;
              r11 = H.globalValue("Number");
              r10 = r7[3];
              r10 = r10.Platform;
              r10 = r10.Version;
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = H.globalValue("Number");
              r9 = r11.isFinite;
              r9 = Reflect.apply(r9, r11, [r10]);
              if (!r9) { block = 359; continue; }
              r9 = 29;
              if (r10 >= r9) { block = 433; continue; }
            case 359:
              handler = 476;
              r9 = r7[3];
              r9 = r9.PermissionsAndroid;
              r9 = r9.PERMISSIONS;
              r9 = r9.WRITE_EXTERNAL_STORAGE;
              r8[0] = r9;
              r7 = r7[3];
              r8 = r7.PermissionsAndroid;
              r7 = r8.check;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 433:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 448:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 467:
              handler = 476;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 476:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 487:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 522; continue; }
              if (r3 === r4) { block = 510; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 510:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 522:
              handler = -1;
              throw r0;
            case 524:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32000 · ?anon_0_
  function make32000(env) {
    return H.capture(function fn32000(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58;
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
              if (r0 === r4) { block = 3685; continue; }
              r0 = arg2;
              r3 = arg1;
              r40 = r2;
              r7 = 3;
              r5 = 1;
              r39 = 5;
              r38 = 8;
              r37 = 10;
              r36 = 14;
              r35 = 16;
              r34 = 6;
              r33 = 4;
              r32 = 0;
              r31 = void 0;
              r30 = "nativeErr.album.unsupported";
              r29 = null;
              r28 = env.p;
              r27 = "data:";
              r26 = "image";
              r25 = "nativeErr.album.emptyContent";
              r24 = 11;
              r23 = "";
              r22 = globalThis;
              r21 = 9;
              r20 = "nativeErr.album.badAddress";
              r19 = "/";
              r18 = "file://";
              r17 = 17;
              r16 = 7;
              r15 = 12;
              r14 = 15;
              r13 = "image/jpeg";
              r12 = ";";
              r11 = "image/";
              r10 = "content-type";
              r9 = "nativeErr.album.downloadFailed";
              r8 = 13;
              if (r40 === r7) { block = 3651; continue; }
            case 155:
              handler = 3538;
              r2 = r4;
              r1[11] = r4;
              r40 = r1[10];
              switch (r40) {
                case 0: block = 3079; break;
                case 1: block = 2862; break;
                case 2: block = 1484; break;
                case 3: block = 1460; break;
                case 4: block = 1375; break;
                case 5: block = 1289; break;
                case 6: block = 1001; break;
                case 7: block = 926; break;
                case 8: block = 875; break;
                case 9: block = 809; break;
                case 10: block = 785; break;
                case 11: block = 700; break;
                case 12: block = 400; break;
                case 13: block = 316; break;
                case 14: block = 265; break;
                case 15: block = 208; break;
                case 16: block = 184; break;
                default: block = 3453;
              }
              continue;
            case 184:
              handler = 3538;
              r40 = r1[6];
              r41 = r1[9];
              r6 = r41;
              r1[8] = r5;
              r40 = r40[7];
              r40 = Reflect.apply(r40, r31, [r41]);
            case 208:
              handler = 3538;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 233; continue; }
              r40 = r1[7];
              r40[15] = r0;
              r1[8] = r5;
              block = 1951; continue;
            case 233:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 256:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 265:
              handler = 3538;
              r40 = r1[6];
              r1[8] = r5;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[4];
              r40 = Reflect.apply(r41, r31, [r40]);
              r40 = r40.LocalizedError;
              r41 = void 0;
              r51 = r41;
              r50 = r20;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r41;
              throw r40;
            case 316:
              handler = 3538;
              if (r3 === r5) { block = 391; continue; }
              if (r3 === r4) { block = 368; continue; }
              r40 = r1[2];
              r42 = r1[3];
              r41 = r1[7];
              r43 = void 0;
              r51 = r43;
              r50 = r0;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r43;
              r40 = Reflect.apply(r42, r31, [r40]);
              r41[15] = r40;
              block = 1951; continue;
            case 368:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 391:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 400:
              handler = 3538;
              if (r3 === r5) { block = 691; continue; }
              if (r3 === r4) { block = 668; continue; }
              r40 = r1[7];
              r40[16] = r0;
              r40 = r40[16];
              r41 = r40.ok;
              r40 = r1[7];
              if (r41) { block = 507; continue; }
              r41 = r1[6];
              r42 = r41[0];
              r41 = r41[1];
              r41 = r41[4];
              r41 = Reflect.apply(r42, r31, [r41]);
              r43 = r41.LocalizedError;
              r41 = {status: null};
              r42 = r40[16];
              r42 = r42.status;
              r41.status = r42;
              r42 = void 0;
              r51 = r42;
              r50 = r9;
              r49 = r41;
              r41 = Reflect.construct(r43, [r50, r49]);
              r41 = H.isObject(r41) ? r41 : r42;
              throw r41;
            case 507:
              handler = 3538;
              r40 = r40[16];
              r41 = r40.headers;
              r40 = r41.get;
              r42 = Reflect.apply(r40, r41, [r10]);
              if (r42) { block = 532; continue; }
              r42 = r23;
            case 532:
              handler = 3538;
              r40 = r1[7];
              r41 = r42.split;
              r41 = Reflect.apply(r41, r42, [r12]);
              r42 = r41[0];
              r41 = r42.trim;
              r42 = Reflect.apply(r41, r42, []);
              r41 = r42.toLowerCase;
              r41 = Reflect.apply(r41, r42, []);
              r40[17] = r41;
              r41 = r40[17];
              r40 = r41.startsWith;
              r40 = Reflect.apply(r40, r41, [r11]);
              if (!r40) { block = 601; continue; }
              r41 = r1[7];
              r40 = r41[17];
              r41[6] = r40;
            case 601:
              handler = 3538;
              r40 = r1[7];
              r41 = r1[6];
              r41 = r41[17];
              r1[3] = r41;
              r41 = H.globalValue("Uint8Array");
              r1[2] = r41;
              r41 = r40[16];
              r40 = r41.arrayBuffer;
              r41 = Reflect.apply(r40, r41, []);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r41;
              return r40;
            case 668:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 691:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 700:
              handler = 3538;
              if (r3 === r5) { block = 776; continue; }
              if (r3 === r4) { block = 753; continue; }
              r40 = r1[7];
              r40[14] = r0;
              r41 = {where: null};
              r40 = r40[14];
              r41.where = r40;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r41;
              return r40;
            case 753:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 776:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 785:
              handler = 3538;
              r40 = r1[6];
              r41 = r1[9];
              r6 = r41;
              r1[8] = r5;
              r40 = r40[7];
              r40 = Reflect.apply(r40, r31, [r41]);
            case 809:
              handler = 3538;
              if (r3 === r5) { block = 866; continue; }
              if (r3 === r4) { block = 843; continue; }
              r40 = r1[4];
              r41 = r1[7];
              r40 = Reflect.apply(r40, r31, [r0]);
              r41[9] = r40;
              r1[8] = r5;
              block = 2575; continue;
            case 843:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 866:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 875:
              handler = 3538;
              r40 = r1[6];
              r1[8] = r5;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[4];
              r40 = Reflect.apply(r41, r31, [r40]);
              r40 = r40.LocalizedError;
              r41 = void 0;
              r51 = r41;
              r50 = r20;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r41;
              throw r40;
            case 926:
              handler = 3538;
              if (r3 === r5) { block = 992; continue; }
              if (r3 === r4) { block = 969; continue; }
              r40 = r1[5];
              r41 = r1[7];
              r42 = void 0;
              r51 = r42;
              r50 = r0;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r42;
              r41[9] = r40;
              block = 2575; continue;
            case 969:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 992:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1001:
              handler = 3538;
              if (r3 === r5) { block = 1280; continue; }
              if (r3 === r4) { block = 1257; continue; }
              r40 = r1[7];
              r40[10] = r0;
              r40 = r40[10];
              r41 = r40.ok;
              r40 = r1[7];
              if (r41) { block = 1108; continue; }
              r41 = r1[6];
              r42 = r41[0];
              r41 = r41[1];
              r41 = r41[4];
              r41 = Reflect.apply(r42, r31, [r41]);
              r43 = r41.LocalizedError;
              r41 = {status: null};
              r42 = r40[10];
              r42 = r42.status;
              r41.status = r42;
              r42 = void 0;
              r51 = r42;
              r50 = r9;
              r49 = r41;
              r41 = Reflect.construct(r43, [r50, r49]);
              r41 = H.isObject(r41) ? r41 : r42;
              throw r41;
            case 1108:
              handler = 3538;
              r40 = r40[10];
              r41 = r40.headers;
              r40 = r41.get;
              r42 = Reflect.apply(r40, r41, [r10]);
              if (r42) { block = 1133; continue; }
              r42 = r23;
            case 1133:
              handler = 3538;
              r40 = r1[7];
              r41 = r42.split;
              r41 = Reflect.apply(r41, r42, [r12]);
              r42 = r41[0];
              r41 = r42.trim;
              r42 = Reflect.apply(r41, r42, []);
              r41 = r42.toLowerCase;
              r41 = Reflect.apply(r41, r42, []);
              r40[11] = r41;
              r41 = r40[11];
              r40 = r41.startsWith;
              r40 = Reflect.apply(r40, r41, [r11]);
              if (!r40) { block = 1202; continue; }
              r41 = r1[7];
              r40 = r41[11];
              r41[6] = r40;
            case 1202:
              handler = 3538;
              r40 = r1[7];
              r41 = H.globalValue("Uint8Array");
              r1[5] = r41;
              r41 = r40[10];
              r40 = r41.arrayBuffer;
              r41 = Reflect.apply(r40, r41, []);
              r1[10] = r16;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r41;
              return r40;
            case 1257:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 1280:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1289:
              handler = 3538;
              r40 = r1[7];
              r41 = r1[6];
              r42 = r1[9];
              r6 = r42;
              r1[8] = r5;
              r40[22] = r42;
              r41 = r41[7];
              r43 = H.globalValue("String");
              r40 = r40[22];
              r44 = r40 == r29;
              r42 = void 0;
              if (r44) { block = 1340; continue; }
              r42 = r40.message;
            case 1340:
              handler = 3538;
              if (r42) { block = 1351; continue; }
              r40 = r1[7];
              r42 = r40[22];
            case 1351:
              handler = 3538;
              r40 = {code: "image_bad_data", message: null};
              r42 = Reflect.apply(r43, r31, [r42]);
              r40.message = r42;
              r40 = Reflect.apply(r41, r31, [r40]);
            case 1375:
              handler = 3538;
              if (r3 === r5) { block = 1451; continue; }
              if (r3 === r4) { block = 1428; continue; }
              r40 = r1[7];
              r40[8] = r0;
              r41 = {where: null};
              r40 = r40[8];
              r41.where = r40;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r41;
              return r40;
            case 1428:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 1451:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1460:
              handler = 3538;
              r40 = r1[6];
              r41 = r1[9];
              r6 = r41;
              r1[8] = r5;
              r40 = r40[7];
              r40 = Reflect.apply(r40, r31, [r41]);
            case 1484:
              handler = 3538;
              if (r3 === r5) { block = 2853; continue; }
              if (r3 === r4) { block = 2830; continue; }
              if (r0) { block = 1534; continue; }
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r41 = {denied: true, where: ""};
              r40 = {value: null, done: true};
              r40.value = r41;
              return r40;
            case 1534:
              handler = 3538;
              r40 = r1[7];
              r41 = r1[6];
              r42 = r41[10];
              r41 = r40[0];
              r41 = Reflect.apply(r42, r31, [r41]);
              r40[5] = r41;
              r40 = r40[5];
              r41 = r13;
              if (!r40) { block = 1583; continue; }
              r40 = r1[7];
              r40 = r40[5];
              r41 = r40.mimeType;
            case 1583:
              handler = 3538;
              r40 = r1[7];
              r40[6] = r41;
              r40 = r40[2];
              r40 = r40.saveImageAt;
              if (typeof r40 === "function") { block = 2734; continue; }
              r41 = r1[7];
              r40 = r41[4];
              if (!r40) { block = 1630; continue; }
              r40 = r41[3];
              if (r40) { block = 2162; continue; }
            case 1630:
              handler = 3538;
              r40 = r41[5];
              if (r40) { block = 1937; continue; }
              r43 = new RegExp("^https?:\\/\\/", "");
              r42 = r43.test;
              r40 = r41[0];
              r42 = Reflect.apply(r42, r43, [r40]);
              r40 = r1[7];
              if (r42) { block = 1895; continue; }
              r43 = r40[0];
              r42 = r43.startsWith;
              r42 = Reflect.apply(r42, r43, [r18]);
              if (r42) { block = 1763; continue; }
              r42 = r1[7];
              r43 = r42[0];
              r42 = r43.startsWith;
              r42 = Reflect.apply(r42, r43, [r19]);
              if (r42) { block = 1763; continue; }
              r42 = r1[6];
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[4];
              r42 = Reflect.apply(r43, r31, [r42]);
              r42 = r42.LocalizedError;
              r43 = void 0;
              r51 = r43;
              r50 = r20;
              r42 = Reflect.construct(r42, [r50]);
              r42 = H.isObject(r42) ? r42 : r43;
              throw r42;
            case 1763:
              handler = 3538;
              r42 = r1[7];
              r43 = r1[6];
              r45 = r43[0];
              r44 = r43[1];
              r44 = r44[6];
              r44 = Reflect.apply(r45, r31, [r44]);
              r45 = r44.localPathOf;
              r44 = r42[0];
              r44 = Reflect.apply(r45, r31, [r44]);
              r42[18] = r44;
              r44 = r43[13];
              r43 = r42[18];
              r43 = Reflect.apply(r44, r31, [r43]);
              r42[19] = r43;
              r42 = r42[19];
              if (!r42) { block = 1843; continue; }
              r43 = r1[7];
              r42 = r43[19];
              r43[6] = r42;
            case 1843:
              handler = 3538;
              r42 = r1[7];
              r43 = r1[6];
              r1[8] = r34;
              r43 = r43[14];
              r42 = r42[0];
              r43 = Reflect.apply(r43, r31, [r42]);
              r1[10] = r14;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r42 = {value: null, done: false};
              r42.value = r43;
              return r42;
            case 1895:
              handler = 3538;
              r42 = H.globalValue("fetch");
              r40 = r40[0];
              r42 = Reflect.apply(r42, r31, [r40]);
              r1[10] = r15;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r42;
              return r40;
            case 1937:
              handler = 3538;
              r40 = r41[5];
              r40 = r40.base64;
              r41[15] = r40;
            case 1951:
              handler = 3538;
              r40 = r1[7];
              r42 = r40[15];
              if (r42) { block = 2009; continue; }
              r42 = r1[6];
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[4];
              r42 = Reflect.apply(r43, r31, [r42]);
              r42 = r42.LocalizedError;
              r43 = void 0;
              r51 = r43;
              r50 = r25;
              r42 = Reflect.construct(r42, [r50]);
              r42 = H.isObject(r42) ? r42 : r43;
              throw r42;
            case 2009:
              handler = 3538;
              r1[8] = r16;
              r40 = r40[2];
              r40 = r40.saveImage;
              if (!(typeof r40 === "function")) { block = 2115; continue; }
              r40 = r1[7];
              r45 = r40[2];
              r44 = r45.saveImage;
              r43 = r40[15];
              r42 = r40[6];
              r40 = r40[1];
              if (r40) { block = 2081; continue; }
              r46 = r1[7];
              r47 = r1[6];
              r47 = r47[16];
              r46 = r46[6];
              r40 = Reflect.apply(r47, r31, [r46]);
            case 2081:
              handler = 3538;
              r42 = Reflect.apply(r44, r45, [r43, r42, r40]);
              r1[10] = r17;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r42;
              return r40;
            case 2115:
              handler = 3538;
              r40 = r1[6];
              r42 = r40[0];
              r40 = r40[1];
              r40 = r40[4];
              r40 = Reflect.apply(r42, r31, [r40]);
              r40 = r40.LocalizedError;
              r42 = void 0;
              r51 = r42;
              r50 = r30;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r42;
              throw r40;
            case 2162:
              handler = 3538;
              r40 = r41[5];
              if (r40) { block = 2496; continue; }
              r43 = new RegExp("^https?:\\/\\/", "");
              r42 = r43.test;
              r40 = r41[0];
              r42 = Reflect.apply(r42, r43, [r40]);
              r40 = r1[7];
              if (r42) { block = 2454; continue; }
              r43 = r40[0];
              r42 = r43.startsWith;
              r42 = Reflect.apply(r42, r43, [r18]);
              if (r42) { block = 2295; continue; }
              r42 = r1[7];
              r43 = r42[0];
              r42 = r43.startsWith;
              r42 = Reflect.apply(r42, r43, [r19]);
              if (r42) { block = 2295; continue; }
              r42 = r1[6];
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[4];
              r42 = Reflect.apply(r43, r31, [r42]);
              r42 = r42.LocalizedError;
              r43 = void 0;
              r51 = r43;
              r50 = r20;
              r42 = Reflect.construct(r42, [r50]);
              r42 = H.isObject(r42) ? r42 : r43;
              throw r42;
            case 2295:
              handler = 3538;
              r42 = r1[7];
              r43 = r1[6];
              r45 = r43[0];
              r44 = r43[1];
              r44 = r44[6];
              r44 = Reflect.apply(r45, r31, [r44]);
              r45 = r44.localPathOf;
              r44 = r42[0];
              r44 = Reflect.apply(r45, r31, [r44]);
              r42[12] = r44;
              r44 = r43[13];
              r43 = r42[12];
              r43 = Reflect.apply(r44, r31, [r43]);
              r42[13] = r43;
              r42 = r42[13];
              if (!r42) { block = 2375; continue; }
              r43 = r1[7];
              r42 = r43[13];
              r43[6] = r42;
            case 2375:
              handler = 3538;
              r42 = r1[7];
              r43 = r1[6];
              r1[8] = r33;
              r45 = r43[0];
              r44 = r43[1];
              r44 = r44[7];
              r44 = Reflect.apply(r45, r31, [r44]);
              r44 = r44.base64ToBytes;
              r1[4] = r44;
              r43 = r43[14];
              r42 = r42[0];
              r43 = Reflect.apply(r43, r31, [r42]);
              r1[10] = r21;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r42 = {value: null, done: false};
              r42.value = r43;
              return r42;
            case 2454:
              handler = 3538;
              r42 = H.globalValue("fetch");
              r40 = r40[0];
              r42 = Reflect.apply(r42, r31, [r40]);
              r1[10] = r34;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r42;
              return r40;
            case 2496:
              handler = 3538;
              r40 = r1[6];
              r1[8] = r7;
              r42 = r40[0];
              r40 = r40[1];
              r40 = r40[7];
              r40 = Reflect.apply(r42, r31, [r40]);
              r42 = r40.base64ToBytes;
              r40 = r41[5];
              r44 = r40.base64;
              r43 = r44.replace;
              r40 = new RegExp("\\s+", "g");
              r40 = Reflect.apply(r43, r44, [r40, r23]);
              r40 = Reflect.apply(r42, r31, [r40]);
              r41[9] = r40;
              r1[8] = r5;
            case 2575:
              handler = 3538;
              r40 = r1[7];
              r40 = r40[9];
              r40 = r40.length;
              if (r40 === r32) { block = 2687; continue; }
              r40 = r1[7];
              r41 = r1[6];
              r1[8] = r39;
              r43 = r40[3];
              r42 = r41[18];
              r41 = r40[9];
              r42 = Reflect.apply(r42, r31, [r41]);
              r41 = r40[6];
              r40 = r40[1];
              if (r40) { block = 2653; continue; }
              r44 = r1[7];
              r45 = r1[6];
              r45 = r45[16];
              r44 = r44[6];
              r40 = Reflect.apply(r45, r31, [r44]);
            case 2653:
              handler = 3538;
              r41 = Reflect.apply(r43, r31, [r42, r41, r40]);
              r1[10] = r24;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r41;
              return r40;
            case 2687:
              handler = 3538;
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[4];
              r40 = Reflect.apply(r41, r31, [r40]);
              r40 = r40.LocalizedError;
              r41 = void 0;
              r51 = r41;
              r50 = r25;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r41;
              throw r40;
            case 2734:
              handler = 3538;
              r40 = r1[7];
              r41 = r40[1];
              if (r41) { block = 2762; continue; }
              r42 = r1[6];
              r42 = r42[16];
              r40 = r40[6];
              r41 = Reflect.apply(r42, r31, [r40]);
            case 2762:
              handler = 3538;
              r40 = r1[7];
              r40[7] = r41;
              r1[8] = r4;
              r44 = r40[2];
              r43 = r44.saveImageAt;
              r42 = r40[0];
              r41 = r40[6];
              r40 = r40[7];
              r41 = Reflect.apply(r43, r44, [r42, r41, r40]);
              r1[10] = r33;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r41;
              return r40;
            case 2830:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 2853:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2862:
              handler = 3538;
              r40 = r1[7];
              r41 = r1[6];
              r42 = r1[9];
              r6 = r42;
              r1[8] = r32;
              r40[23] = r42;
              r41 = r41[6];
              r40 = r40[23];
              r40 = Reflect.apply(r41, r31, [r40]);
              if (r40) { block = 3069; continue; }
              r40 = r1[7];
              r41 = r1[6];
              r44 = new RegExp("^https?:\\/\\/", "");
              r43 = r44.test;
              r42 = r40[0];
              r42 = Reflect.apply(r43, r44, [r42]);
              r40[21] = r42;
              r42 = r41[0];
              r41 = r41[1];
              r41 = r41[5];
              r41 = Reflect.apply(r42, r31, [r41]);
              r42 = r41.reportTransferFailure;
              r41 = r40[23];
              r44 = r40[1];
              if (r44) { block = 2981; continue; }
              r44 = r26;
            case 2981:
              handler = 3538;
              r40 = {operation: "download", name: null, stage: "save", sourcePath: null, requestUrl: null};
              r43 = r1[7];
              r40.name = r44;
              r44 = r43[0];
              r43 = r44.startsWith;
              r44 = Reflect.apply(r43, r44, [r27]);
              r43 = void 0;
              if (r44) { block = 3038; continue; }
              r45 = r1[7];
              r46 = r45[21];
              r44 = void 0;
              if (r46) { block = 3035; continue; }
              r44 = r45[0];
            case 3035:
              handler = 3538;
              r43 = r44;
            case 3038:
              handler = 3538;
              r44 = r1[7];
              r40.sourcePath = r43;
              r45 = r44[21];
              r43 = void 0;
              if (!r45) { block = 3059; continue; }
              r43 = r44[0];
            case 3059:
              handler = 3538;
              r40.requestUrl = r43;
              r40 = Reflect.apply(r42, r31, [r41, r40]);
            case 3069:
              handler = 3538;
              r40 = r1[7];
              r40 = r40[23];
              throw r40;
            case 3079:
              handler = 3538;
              if (r3 === r5) { block = 3444; continue; }
              if (r3 === r4) { block = 3425; continue; }
              r1[6] = r28;
              r44 = H.scope(null);
              r1[7] = r44;
              r40 = r1[0];
              r44[0] = r40;
              r40 = r1[1];
              r44[1] = r40;
              r44[2] = r31;
              r44[3] = r31;
              r44[4] = r31;
              r44[5] = r31;
              r44[6] = r31;
              r44[7] = r31;
              r44[8] = r31;
              r44[9] = r31;
              r44[10] = r31;
              r44[11] = r31;
              r44[12] = r31;
              r44[13] = r31;
              r44[14] = r31;
              r44[15] = r31;
              r44[16] = r31;
              r44[17] = r31;
              r44[18] = r31;
              r44[19] = r31;
              r44[20] = r31;
              r44[21] = r31;
              r1[8] = r5;
              r40 = r28[8];
              r41 = Reflect.apply(r40, r31, []);
              r44[2] = r41;
              if (r41) { block = 3265; continue; }
              r42 = r28[0];
              r40 = r28[1];
              r40 = r40[4];
              r40 = Reflect.apply(r42, r31, [r40]);
              r40 = r40.LocalizedError;
              r42 = void 0;
              r51 = r42;
              r50 = r30;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r42;
              throw r40;
            case 3265:
              handler = 3538;
              r40 = r41 == r29;
              r42 = void 0;
              if (r40) { block = 3280; continue; }
              r42 = r41.saveImageAt;
            case 3280:
              handler = 3538;
              r43 = r41 == r29;
              r40 = void 0;
              if (r43) { block = 3295; continue; }
              r40 = r41.saveImageBytes;
            case 3295:
              handler = 3538;
              r44[3] = r40;
              r43 = typeof r40 === "function";
              r44[4] = r43;
              if (typeof r42 === "function") { block = 3390; continue; }
              if (typeof r40 === "function") { block = 3390; continue; }
              r42 = r41 == r29;
              r40 = void 0;
              if (r42) { block = 3339; continue; }
              r40 = r41.saveImage;
            case 3339:
              handler = 3538;
              if (typeof r40 === "function") { block = 3390; continue; }
              r41 = r28[0];
              r40 = r28[1];
              r40 = r40[4];
              r40 = Reflect.apply(r41, r31, [r40]);
              r40 = r40.LocalizedError;
              r41 = void 0;
              r51 = r41;
              r50 = r30;
              r40 = Reflect.construct(r40, [r50]);
              r40 = H.isObject(r40) ? r40 : r41;
              throw r40;
            case 3390:
              handler = 3538;
              r40 = r28[19];
              r41 = Reflect.apply(r40, r31, []);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r41;
              return r40;
            case 3425:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 3444:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3453:
              handler = 3538;
              if (r3 === r5) { block = 3529; continue; }
              if (r3 === r4) { block = 3506; continue; }
              r40 = r1[7];
              r40[20] = r0;
              r41 = {where: null};
              r40 = r40[20];
              r41.where = r40;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r41;
              return r40;
            case 3506:
              handler = 3538;
              r1[8] = r32;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r40 = {value: null, done: true};
              r40.value = r0;
              return r40;
            case 3529:
              handler = 3538;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3538:
              handler = -1;
              r40 = caught;
              r6 = r40;
              r1[9] = r40;
              r40 = r1[8];
              if (r32 === r40) { block = 3642; continue; }
              if (r5 === r40) { block = 3633; continue; }
              if (r4 === r40) { block = 3624; continue; }
              if (r7 === r40) { block = 3615; continue; }
              if (r33 === r40) { block = 3606; continue; }
              if (r39 === r40) { block = 3597; continue; }
              if (r34 === r40) { block = 3588; continue; }
              r1[10] = r35;
              block = 155; continue;
            case 3588:
              handler = -1;
              r1[10] = r36;
              block = 155; continue;
            case 3597:
              handler = -1;
              r1[10] = r37;
              block = 155; continue;
            case 3606:
              handler = -1;
              r1[10] = r38;
              block = 155; continue;
            case 3615:
              handler = -1;
              r1[10] = r39;
              block = 155; continue;
            case 3624:
              handler = -1;
              r1[10] = r7;
              block = 155; continue;
            case 3633:
              handler = -1;
              r1[10] = r5;
              block = 155; continue;
            case 3642:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 3651:
              handler = -1;
              if (r3 === r5) { block = 3683; continue; }
              if (r3 === r4) { block = 3671; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3671:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3683:
              handler = -1;
              throw r0;
            case 3685:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r50 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r50);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1559(void 0);
};
