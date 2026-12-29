// Metro 1853 · fileUriToPath
module.exports = function(H) {
  // F1854
  function make1854(env) {
    return H.capture(function module1853(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make12927(scope);
      const fn_fileUriToPath = make12928(scope);
      scope[8] = fn_fileUriToPath;
      const fn_pickedImageDestPath = make12929(scope);
      scope[9] = fn_pickedImageDestPath;
      scope[10] = make12930(scope);
      const fn_cachePickedImage = make12931(scope);
      scope[11] = fn_cachePickedImage;
      scope[12] = make12932(scope);
      const fn_cachePickedImagesWith = make12933(scope);
      scope[13] = fn_cachePickedImagesWith;
      scope[14] = make12934(scope);
      scope[18] = make12936(scope);
      scope[19] = make12937(scope);
      scope[20] = make12938(scope);
      scope[21] = make12939(scope);
      scope[22] = make12940(scope);
      scope[28] = make12941(scope);
      scope[29] = make12942(scope);
      scope[30] = make12943(scope);
      scope[31] = make12944(scope);
      scope[34] = make12945(scope);
      scope[35] = make12946(scope);
      scope[36] = make12948(scope);
      scope[37] = make12950(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachePickedImage = fn_cachePickedImage;
      exports.cachePickedImages = make12935(scope);
      exports.cachePickedImagesWith = fn_cachePickedImagesWith;
      exports.clearPickedImageCaches = make12949(scope);
      exports.fileUriToPath = fn_fileUriToPath;
      exports.pickedImageCacheBytes = make12947(scope);
      exports.pickedImageDestPath = fn_pickedImageDestPath;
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
      scope[4] = 0;
      scope[5] = "file://";
      scope[6] = "dsh-chat-images";
      scope[15] = "chat-image-";
      const value8 = new RegExp("^chat-image-(\\d+)-\\d+$", "");
      scope[16] = value8;
      scope[17] = 21600000;
      scope[23] = 268435456;
      const value9 = dependencies[5];
      const imported5 = metroRequire(value9);
      const get_OUTBOX_MAX_AGE_MS = imported5.OUTBOX_MAX_AGE_MS;
      const value10 = get_OUTBOX_MAX_AGE_MS + 21600000;
      scope[24] = value10;
      scope[25] = 300000;
      scope[26] = 64;
      scope[27] = 200;
      scope[32] = 0;
      scope[33] = false;
      return void 0;
    }, env);
  }

  // F12927 · pickedDir
  function make12927(env) {
    return H.capture(function pickedDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const value2 = env[6];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_DocumentDir, "/", value2]);
    }, env);
  }

  // F12928 · fileUriToPath
  function make12928(env) {
    return H.capture(function fileUriToPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = r4.startsWith;
      r1 = env;
      r1 = r1[5];
      r2 = Reflect.apply(r2, r4, [r1]);
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r2 = globalThis;
      r2 = H.globalValue("decodeURIComponent");
      r3 = r4.slice;
      r1 = r1.length;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12929 · pickedImageDestPath
  function make12929(env) {
    return H.capture(function pickedImageDestPath() {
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

  // F12930 · _pickedImageDestPath
  function make12930(env) {
    return H.capture(function _pickedImageDestPath() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24073(r4);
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

  // F12931 · cachePickedImage
  function make12931(env) {
    return H.capture(function cachePickedImage(arg1) {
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

  // F12932 · _cachePickedImage
  function make12932(env) {
    return H.capture(function _cachePickedImage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24074(r4);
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

  // F12933 · cachePickedImagesWith
  function make12933(env) {
    return H.capture(function cachePickedImagesWith(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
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

  // F12934 · _cachePickedImagesWith
  function make12934(env) {
    return H.capture(function _cachePickedImagesWith() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24075(r4);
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

  // F12935 · cachePickedImages
  function make12935(env) {
    return H.capture(function cachePickedImages(arg1, arg2, arg3, arg4, arg5, arg6) {
      const value = env[13];
      const value2 = env[11];
      return value(arg1, arg2, arg3, arg4, value2, arg5, arg6);
    }, env);
  }

  // F12936 · pickedAt
  function make12936(env) {
    return H.capture(function pickedAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[16];
      r3 = r4.exec;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      if (!(r3)) {
        r0 = 0;
        return r0;
      }
      r4 = arg2;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r5 = H.globalValue("Number");
      r2 = r5.isFinite;
      r5 = Reflect.apply(r2, r5, [r3]);
      r2 = r4;
      if (r5) {
        r0 = 0;
        r2 = r4;
        if (!(!(r3 > r0))) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F12937 · eachSliced
  function make12937(env) {
    return H.capture(function eachSliced(arg1, arg2) {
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

  // F12938 · _eachSliced
  function make12938(env) {
    return H.capture(function _eachSliced() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24076(r4);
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

  // F12939 · pickedCopies
  function make12939(env) {
    return H.capture(function pickedCopies() {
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

  // F12940 · _pickedCopies
  function make12940(env) {
    return H.capture(function _pickedCopies() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24077(r4);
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

  // F12941 · pickedCopyNames
  function make12941(env) {
    return H.capture(function pickedCopyNames() {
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

  // F12942 · _pickedCopyNames
  function make12942(env) {
    return H.capture(function _pickedCopyNames() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24078(r4);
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

  // F12943 · prunePickedCopies
  function make12943(env) {
    return H.capture(function prunePickedCopies() {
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

  // F12944 · _prunePickedCopies
  function make12944(env) {
    return H.capture(function _prunePickedCopies() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24079(r4);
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

  // F12945 · schedulePickedCopyPrune
  function make12945(env) {
    return H.capture(function schedulePickedCopyPrune() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[33];
      if (!(r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r2 = Reflect.apply(r2, r3, []);
        r3 = r1[32];
        r3 = r2 - r3;
        r0 = r1[25];
        if (!(r3 < r0)) {
          r1[32] = r2;
          r0 = true;
          r1[33] = r0;
          r2 = r1[30];
          r0 = void 0;
          r4 = Reflect.apply(r2, r0, []);
          r3 = r4.catch;
          r2 = make24080(r0);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make24081(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12946 · isProtected
  function make12946(env) {
    return H.capture(function isProtected(arg1, arg2) {
      const get_has = arg2.has;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_localPathOf = value4.localPathOf;
      const value5 = get_localPathOf(arg1);
      return Reflect.apply(get_has, arg2, [value5]);
    }, env);
  }

  // F12947 · pickedImageCacheBytes
  function make12947(env) {
    return H.capture(function pickedImageCacheBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[36];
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

  // F12948 · _pickedImageCacheBytes
  function make12948(env) {
    return H.capture(function _pickedImageCacheBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24082(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[36] = r2;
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

  // F12949 · clearPickedImageCaches
  function make12949(env) {
    return H.capture(function clearPickedImageCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[37];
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

  // F12950 · _clearPickedImageCaches
  function make12950(env) {
    return H.capture(function _clearPickedImageCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24083(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[37] = r2;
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

  // F24073
  function make24073(env) {
    return H.capture(function fn24073() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32508(scope));
    }, env);
  }

  // F24074
  function make24074(env) {
    return H.capture(function fn24074(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32509(scope));
    }, env);
  }

  // F24075
  function make24075(env) {
    return H.capture(function fn24075(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[15] = 0;
      scope[16] = 0;
      scope[13] = 0;
      return H.generator(make32510(scope));
    }, env);
  }

  // F24076
  function make24076(env) {
    return H.capture(function fn24076(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make32511(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24077
  function make24077(env) {
    return H.capture(function fn24077() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32512(scope));
    }, env);
  }

  // F24078
  function make24078(env) {
    return H.capture(function fn24078() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make32513(scope));
    }, env);
  }

  // F24079
  function make24079(env) {
    return H.capture(function fn24079() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make32514(scope));
    }, env);
  }

  // F24080
  function make24080(env) {
    return H.capture(function fn24080() {
      return void 0;
    }, env);
  }

  // F24081
  function make24081(env) {
    return H.capture(function fn24081() {
      env[33] = false;
      return void 0;
    }, env);
  }

  // F24082
  function make24082(env) {
    return H.capture(function fn24082() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value3 = H.generator(make32515(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F24083
  function make24083(env) {
    return H.capture(function fn24083() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value3 = H.generator(make32516(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F32508 · ?anon_0_
  function make32508(env) {
    return H.capture(function fn32508() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 410; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "-";
              r9 = "/chat-image-";
              r8 = "";
              if (r6 === r7) { block = 376; continue; }
            case 65:
              handler = 348;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 211; continue; }
              if (r5 === r6) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r1[2] = r14;
              block = 137; continue;
            case 101:
              handler = 348;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 124:
              handler = 348;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 133:
              handler = 348;
              r1[2] = r14;
            case 137:
              handler = 348;
              r15 = r1[0];
              r6 = r1[1];
              r22 = r15[0];
              r16 = H.globalValue("Date");
              r15 = r16.now;
              r20 = Reflect.apply(r15, r16, []);
              r18 = r6[4];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r23 = r8;
              r21 = r9;
              r19 = r10;
              r15 = Reflect.apply(r6, r23, [r22, r21, r20, r19, r18]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 211:
              handler = 348;
              if (r3 === r5) { block = 339; continue; }
              if (r3 === r4) { block = 320; continue; }
              r1[1] = r13;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r15 = r13[4];
              r15 = r15 + r5;
              r13[4] = r15;
              r15 = r13[7];
              r16 = Reflect.apply(r15, r12, []);
              r6[0] = r16;
              r1[2] = r5;
              r6 = r13[3];
              r6 = r6.default;
              r15 = r6.fs;
              r6 = r15.mkdir;
              r15 = Reflect.apply(r6, r15, [r16]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 320:
              handler = 348;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 339:
              handler = 348;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 348:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 367; continue; }
              r1[3] = r5;
              block = 65; continue;
            case 367:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 376:
              handler = -1;
              if (r3 === r5) { block = 408; continue; }
              if (r3 === r4) { block = 396; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 396:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 408:
              handler = -1;
              throw r0;
            case 410:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32509 · ?anon_0_
  function make32509(env) {
    return H.capture(function fn32509(arg1) {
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
              if (r0 === r4) { block = 480; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 443; continue; }
              handler = 432;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 319; continue; }
              r5 = 1;
              if (r5 === r7) { block = 143; continue; }
              if (r3 === r5) { block = 134; continue; }
              if (r3 === r4) { block = 115; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[34];
              r8 = void 0;
              r8 = Reflect.apply(r9, r8, []);
              r8 = r7[1];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 115:
              handler = 432;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 134:
              handler = 432;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 143:
              handler = 432;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 291; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[1] = r0;
              r10 = r8[8];
              r9 = r7[0];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r7[2] = r8;
              r8 = r7[2];
              r1[1] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 214; continue; }
              r7 = r1[2];
              r7 = r7[0];
              r1[1] = r7;
            case 214:
              handler = 432;
              r7 = r1[2];
              r8 = r1[3];
              r9 = r1[1];
              r7[3] = r9;
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.cp;
              r8 = r7[3];
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 291:
              handler = 432;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 310:
              handler = 432;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 319:
              handler = 432;
              r5 = 1;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r7 = r7[9];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 404:
              handler = 432;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 423:
              handler = 432;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 432:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 443:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 466; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 466:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 478:
              handler = -1;
              throw r0;
            case 480:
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

  // F32510 · ?anon_0_
  function make32510(env) {
    return H.capture(function fn32510(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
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
              r0 = r1[16];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 669; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r12 === r7) { block = 635; continue; }
            case 51:
              handler = 600;
              r2 = r4;
              r1[16] = r4;
              r12 = r1[15];
              if (r11 === r12) { block = 235; continue; }
              if (r5 === r12) { block = 215; continue; }
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 176; continue; }
              r15 = r1[9];
              r14 = r1[10];
              r13 = r1[11];
              r12 = r1[12];
              H.own(r15, "uri", r0);
              r13 = Reflect.apply(r14, r13, [r15]);
              r15 = r12[1];
              if (r15 == r8) { block = 167; continue; }
              r12 = r1[12];
              r14 = r12[3];
              r13 = r12[3];
              r13 = r13.length;
              r13 = r13 - r5;
              r14 = r14[r13];
              r13 = r12[3];
              r13 = r13.length;
              r12 = r12[4];
              r12 = Reflect.apply(r15, r10, [r14, r13, r12]);
            case 167:
              handler = 600;
              r1[13] = r11;
              block = 394; continue;
            case 176:
              handler = 600;
              r1[13] = r11;
              r12 = r1[7];
              H.close(r12, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 206:
              handler = 600;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 215:
              handler = 600;
              r12 = r1[14];
              r6 = r12;
              r1[13] = r11;
              r13 = r1[7];
              H.close(r13, true);
              throw r12;
            case 235:
              handler = 600;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 572; continue; }
              r14 = H.scope(null);
              r1[12] = r14;
              r18 = r1[0];
              r23 = r1[1];
              r22 = r1[2];
              r21 = r1[3];
              r12 = r1[4];
              r14[0] = r12;
              r20 = r1[5];
              r12 = r1[6];
              r14[1] = r12;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r14[5] = r10;
              r19 = r9[0];
              r12 = r9[1];
              r12 = r12[3];
              r12 = Reflect.apply(r19, r10, [r12]);
              r12 = r12.collectPickedImages;
              r25 = void 0;
              r24 = r18;
              r12 = Reflect.apply(r12, r25, [r24, r23, r22, r21, r20]);
              r14[2] = r12;
              r13 = [];
              r14[3] = r13;
              r13 = r12.attachments;
              r13 = r13.length;
              r14[4] = r13;
              r12 = r12.attachments;
              r1[8] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[8] = r13;
              r1[7] = r12;
            case 394:
              handler = 600;
              r13 = r1[8];
              r12 = r1[7];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[7] = r12;
              if (r12 === r10) { block = 505; continue; }
              r12 = r1[12];
              r1[13] = r5;
              r12[5] = r13;
              r13 = r12[3];
              r1[11] = r13;
              r13 = r13.push;
              r1[10] = r13;
              r14 = {};
              r1[9] = r14;
              r23 = r12[5];
              r24 = r14;
              r13 = H.spread(r24, r23);
              r13 = r12[0];
              r12 = r12[5];
              r12 = r12.uri;
              r13 = Reflect.apply(r13, r10, [r12]);
              r1[15] = r4;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 505:
              handler = 600;
              r12 = r1[12];
              r13 = {attachments: null, error: null, reason: null};
              r14 = r12[3];
              r13.attachments = r14;
              r14 = r12[2];
              r14 = r14.error;
              r13.error = r14;
              r12 = r12[2];
              r12 = r12.reason;
              r13.reason = r12;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 572:
              handler = 600;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 591:
              handler = 600;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 600:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[14] = r12;
              r12 = r1[13];
              if (r11 === r12) { block = 626; continue; }
              r1[15] = r5;
              block = 51; continue;
            case 626:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 635:
              handler = -1;
              if (r3 === r5) { block = 667; continue; }
              if (r3 === r4) { block = 655; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 655:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 667:
              handler = -1;
              throw r0;
            case 669:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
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

  // F32511 · ?anon_0_
  function make32511(env) {
    return H.capture(function fn32511(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 792; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 755; continue; }
              handler = 744;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r8 = 0;
              if (r8 === r7) { block = 589; continue; }
              r5 = 1;
              if (r5 === r7) { block = 217; continue; }
              if (r4 === r7) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (!(r3 === r4)) { block = 387; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 103:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 112:
              handler = 744;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r7 = r1[3];
              r9 = r7[4];
              r7 = r7[0];
              r7 = r7.length;
              if (!(r9 < r7)) { block = 366; continue; }
              r7 = r1[3];
              r9 = globalThis;
              r10 = H.globalValue("Date");
              r9 = r10.now;
              r10 = Reflect.apply(r9, r10, []);
              r9 = r7[5];
              r9 = r10 - r9;
              r7 = r7[3];
              if (r9 < r7) { block = 487; continue; }
              block = 366; continue;
            case 189:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 208:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 217:
              handler = 744;
              if (r3 === r5) { block = 580; continue; }
              if (r3 === r4) { block = 561; continue; }
              r7 = r1[3];
              r9 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r9 = r7[2];
              r9 = Reflect.apply(r10, r11, [r5, r9]);
              r7[3] = r9;
              r7[4] = r8;
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.length;
              if (!(r8 < r7)) { block = 408; continue; }
            case 286:
              handler = 744;
              r7 = r1[3];
              r8 = globalThis;
              r10 = H.globalValue("Date");
              r9 = r10.now;
              r9 = Reflect.apply(r9, r10, []);
              r7[5] = r9;
              r9 = r7[4];
              r7 = r7[0];
              r7 = r7.length;
              if (!(r9 < r7)) { block = 366; continue; }
              r7 = r1[3];
              r9 = H.globalValue("Date");
              r8 = r9.now;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r7[5];
              r8 = r9 - r8;
              r7 = r7[3];
              if (r8 < r7) { block = 487; continue; }
            case 366:
              handler = 744;
              r7 = r1[3];
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.length;
              if (r8 < r7) { block = 427; continue; }
            case 387:
              handler = 744;
              r7 = r1[3];
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.length;
              if (r8 < r7) { block = 286; continue; }
            case 408:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 427:
              handler = 744;
              r7 = r1[4];
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.yieldToMain;
              r8 = Reflect.apply(r7, r8, []);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 487:
              handler = 744;
              r7 = r1[3];
              r9 = r7[0];
              r8 = r7[4];
              r8 = r9[r8];
              r7[6] = r8;
              r8 = r7[4];
              r8 = r8 + r5;
              r7[4] = r8;
              r9 = r7[1];
              r8 = r7[6];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 561:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 580:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 589:
              handler = 744;
              r5 = 1;
              if (r3 === r5) { block = 735; continue; }
              if (r3 === r4) { block = 716; continue; }
              r10 = env.p;
              r1[4] = r10;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 673; continue; }
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[4];
              r10 = Reflect.apply(r11, r7, [r10]);
              r9 = r10.DEFAULT_SLICE_MS;
            case 673:
              handler = 744;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 716:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 735:
              handler = 744;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 744:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 755:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 790; continue; }
              if (r3 === r4) { block = 778; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 778:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 790:
              handler = -1;
              throw r0;
            case 792:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32512 · ?anon_0_
  function make32512(env) {
    return H.capture(function fn32512() {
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
              if (r0 === r4) { block = 515; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 481; continue; }
            case 49:
              handler = 453;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 315; continue; }
              if (r5 === r6) { block = 288; continue; }
              if (r4 === r6) { block = 225; continue; }
              if (r3 === r5) { block = 216; continue; }
              if (r3 === r4) { block = 193; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r1[2] = r10;
              r11 = r1[1];
              r12 = [];
              r6[2] = r12;
              r14 = r6[1];
              r13 = r14.filter;
              r12 = r6.p;
              r12 = make36891(r12);
              r12 = Reflect.apply(r13, r14, [r12]);
              r6[3] = r12;
              r12 = r11[19];
              r11 = r6[3];
              r6 = make36892(r6);
              r6 = Reflect.apply(r6, r8, []);
              r11 = Reflect.apply(r12, r8, [r11, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 193:
              handler = 453;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 216:
              handler = 453;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 225:
              handler = 453;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r6 = r1[0];
              r11 = r6[2];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 260:
              handler = 453;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 279:
              handler = 453;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 288:
              handler = 453;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 315:
              handler = 453;
              if (r3 === r5) { block = 444; continue; }
              if (r3 === r4) { block = 425; continue; }
              r1[1] = r9;
              r6 = H.scope(r9);
              r1[0] = r6;
              r6[0] = r8;
              r6[1] = r8;
              r6[2] = r8;
              r6[3] = r8;
              r11 = r9[7];
              r12 = Reflect.apply(r11, r8, []);
              r6[0] = r12;
              r1[2] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r11 = r6.fs;
              r6 = r11.ls;
              r11 = Reflect.apply(r6, r11, [r12]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 425:
              handler = 453;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 444:
              handler = 453;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 453:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 472; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 472:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 481:
              handler = -1;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 501; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 501:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 513:
              handler = -1;
              throw r0;
            case 515:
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

  // F32513 · ?anon_0_
  function make32513(env) {
    return H.capture(function fn32513() {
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
              if (r0 === r4) { block = 369; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 335; continue; }
            case 49:
              handler = 307;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 192; continue; }
              if (r5 === r6) { block = 165; continue; }
              if (r3 === r5) { block = 156; continue; }
              if (r3 === r4) { block = 133; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r12 = r6[0];
              r11 = r12.filter;
              r6 = r6.p;
              r6 = make36893(r6);
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 133:
              handler = 307;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 156:
              handler = 307;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 165:
              handler = 307;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 192:
              handler = 307;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 279; continue; }
              r6 = H.scope(r9);
              r1[0] = r6;
              r6[0] = r8;
              r1[2] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r12 = r6.fs;
              r11 = r12.ls;
              r6 = r9[7];
              r6 = Reflect.apply(r6, r8, []);
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 279:
              handler = 307;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 298:
              handler = 307;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 307:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 326; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 326:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 335:
              handler = -1;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 355; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 355:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 367:
              handler = -1;
              throw r0;
            case 369:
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

  // F32514 · ?anon_0_
  function make32514(env) {
    return H.capture(function fn32514() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 906; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 869; continue; }
              handler = 858;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r8 = 0;
              if (r8 === r7) { block = 700; continue; }
              r5 = 1;
              if (r5 === r7) { block = 516; continue; }
              if (r4 === r7) { block = 304; continue; }
              if (r6 === r7) { block = 135; continue; }
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 107:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 126:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 135:
              handler = 858;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r14 = r1[0];
              r12 = r1[1];
              r13 = r1[4];
              r7 = r1[3];
              r9 = r1[2];
              r15 = r9[0];
              r10 = r9[1];
              r10 = r10[7];
              r11 = void 0;
              r10 = Reflect.apply(r15, r11, [r10]);
              r10 = r10.localPathOf;
              r17 = Reflect.apply(r14, r12, [r0, r10]);
              r12 = void 0;
              r18 = r12;
              r10 = Reflect.construct(r13, [r17]);
              r10 = H.isObject(r10) ? r10 : r12;
              r7[5] = r10;
              r7[6] = r8;
              r10 = r9[19];
              r9 = r7[3];
              r7 = make36899(r7);
              r7 = Reflect.apply(r7, r11, []);
              r9 = Reflect.apply(r10, r11, [r9, r7]);
              r7 = 4;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 276:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 295:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 304:
              handler = 858;
              if (r3 === r5) { block = 507; continue; }
              if (r3 === r4) { block = 488; continue; }
              r10 = r1[3];
              r9 = r1[2];
              r13 = r10[3];
              r12 = r13.reduce;
              r7 = void 0;
              r11 = make36897(r7);
              r11 = Reflect.apply(r12, r13, [r11, r8]);
              r10[4] = r11;
              r10 = r10[4];
              r9 = r9[23];
              if (r10 <= r9) { block = 469; continue; }
              r9 = r1[2];
              r10 = globalThis;
              r11 = H.globalValue("Set");
              r1[4] = r11;
              r10 = H.globalValue("Array");
              r1[1] = r10;
              r10 = r10.from;
              r1[0] = r10;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r7, [r9]);
              r9 = r9.referencedOutboxImagePaths;
              r10 = Reflect.apply(r9, r7, []);
              r9 = r10.catch;
              r7 = make36898(r7);
              r9 = Reflect.apply(r9, r10, [r7]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 469:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 488:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 507:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 516:
              handler = 858;
              if (r3 === r5) { block = 691; continue; }
              if (r3 === r4) { block = 672; continue; }
              r7 = r1[3];
              r10 = r0.filter;
              r9 = make36894(r7);
              r11 = Reflect.apply(r10, r0, [r9]);
              r10 = r11.sort;
              r9 = r7.p;
              r9 = make36895(r9);
              r9 = Reflect.apply(r10, r11, [r9]);
              r7[2] = r9;
              r7 = r7[2];
              r7 = r7.length;
              if (r7 === r8) { block = 653; continue; }
              r7 = r1[3];
              r8 = r1[2];
              r9 = [];
              r7[3] = r9;
              r10 = r8[19];
              r9 = r7[2];
              r8 = void 0;
              r7 = make36896(r7);
              r7 = Reflect.apply(r7, r8, []);
              r7 = Reflect.apply(r10, r8, [r9, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 653:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 672:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 691:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 700:
              handler = 858;
              r5 = 1;
              if (r3 === r5) { block = 849; continue; }
              if (r3 === r4) { block = 830; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(r7);
              r1[3] = r10;
              r8 = void 0;
              r10[0] = r8;
              r10[1] = r8;
              r10[2] = r8;
              r10[3] = r8;
              r10[4] = r8;
              r10[5] = r8;
              r10[6] = r8;
              r9 = globalThis;
              r11 = H.globalValue("Date");
              r9 = r11.now;
              r9 = Reflect.apply(r9, r11, []);
              r10[0] = r9;
              r9 = r7[7];
              r9 = Reflect.apply(r9, r8, []);
              r10[1] = r9;
              r7 = r7[28];
              r7 = Reflect.apply(r7, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 830:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 849:
              handler = 858;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 858:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 869:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 904; continue; }
              if (r3 === r4) { block = 892; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 892:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 904:
              handler = -1;
              throw r0;
            case 906:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32515 · ?anon_0_
  function make32515(env) {
    return H.capture(function fn32515() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 735; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r11 = 0;
              r10 = void 0;
              r5 = 1;
              r9 = globalThis;
              r8 = env.p;
              if (r12 === r7) { block = 701; continue; }
            case 51:
              handler = 666;
              r2 = r4;
              r1[9] = r4;
              r12 = r1[8];
              if (r11 === r12) { block = 523; continue; }
              if (r5 === r12) { block = 372; continue; }
              if (r4 === r12) { block = 100; continue; }
              r12 = r1[6];
              r6 = r12;
              r1[7] = r11;
              r13 = r1[2];
              H.close(r13, true);
              throw r12;
            case 100:
              handler = 666;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r12 = r1[4];
              r12[3] = r0;
              r12[4] = r11;
              r12 = r12[3];
              r1[3] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[3] = r13;
              r1[2] = r12;
            case 148:
              handler = 666;
              r13 = r1[3];
              r12 = r1[2];
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r1[2] = r12;
              if (r12 === r10) { block = 317; continue; }
              r12 = r1[4];
              r13 = r1[5];
              r1[7] = r5;
              r12[5] = r14;
              r14 = r13[35];
              r13 = r12[5];
              r13 = r13.path;
              r12 = r12[2];
              r12 = Reflect.apply(r14, r10, [r13, r12]);
              if (r12) { block = 308; continue; }
              r12 = r1[4];
              r12 = r12[5];
              r12 = r12.pickedAt;
              if (!(r12 > r11)) { block = 265; continue; }
              r13 = r1[4];
              r12 = r1[5];
              r14 = r13[0];
              r13 = r13[5];
              r13 = r13.pickedAt;
              r13 = r14 - r13;
              r12 = r12[17];
              if (r13 < r12) { block = 299; continue; }
            case 265:
              handler = 666;
              r13 = r1[4];
              r14 = r13[4];
              r12 = r13[5];
              r12 = r12.size;
              r12 = r14 + r12;
              r13[4] = r12;
              r1[7] = r11;
              block = 148; continue;
            case 299:
              handler = 666;
              r1[7] = r11;
              block = 148; continue;
            case 308:
              handler = 666;
              r1[7] = r11;
              block = 148; continue;
            case 317:
              handler = 666;
              r12 = r1[4];
              r13 = r12[4];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 344:
              handler = 666;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 363:
              handler = 666;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 372:
              handler = 666;
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 495; continue; }
              r14 = r1[4];
              r12 = r1[5];
              r16 = H.globalValue("Set");
              r18 = H.globalValue("Array");
              r17 = r18.from;
              r15 = r14[1];
              r19 = r12[0];
              r13 = r12[1];
              r13 = r13[7];
              r13 = Reflect.apply(r19, r10, [r13]);
              r13 = r13.localPathOf;
              r21 = Reflect.apply(r17, r18, [r15, r13]);
              r15 = void 0;
              r22 = r15;
              r13 = Reflect.construct(r16, [r21]);
              r13 = H.isObject(r13) ? r13 : r15;
              r14[2] = r13;
              r12 = r12[21];
              r13 = Reflect.apply(r12, r10, []);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 495:
              handler = 666;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 514:
              handler = 666;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 523:
              handler = 666;
              if (r3 === r5) { block = 657; continue; }
              if (r3 === r4) { block = 638; continue; }
              r1[5] = r8;
              r12 = H.scope(null);
              r1[4] = r12;
              r12[0] = r10;
              r12[1] = r10;
              r13 = r1[0];
              if (!(r13 === r10)) { block = 579; continue; }
              r15 = H.globalValue("Date");
              r14 = r15.now;
              r13 = Reflect.apply(r14, r15, []);
            case 579:
              handler = 666;
              r12[0] = r13;
              r13 = r1[1];
              if (!(r13 === r10)) { block = 595; continue; }
              r13 = [];
            case 595:
              handler = 666;
              r12[1] = r13;
              r12[2] = r10;
              r12[3] = r10;
              r12[4] = r10;
              r12[5] = r10;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: void 0, done: false};
              return r12;
            case 638:
              handler = 666;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 657:
              handler = 666;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 666:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 692; continue; }
              r1[8] = r7;
              block = 51; continue;
            case 692:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 701:
              handler = -1;
              if (r3 === r5) { block = 733; continue; }
              if (r3 === r4) { block = 721; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 721:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 733:
              handler = -1;
              throw r0;
            case 735:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F32516 · ?anon_0_
  function make32516(env) {
    return H.capture(function fn32516() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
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
              if (r0 === r4) { block = 963; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r13 = 4;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = globalThis;
              r9 = env.p;
              r8 = 5;
              if (r14 === r7) { block = 929; continue; }
            case 57:
              handler = 894;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r12 === r14) { block = 738; continue; }
              if (r5 === r14) { block = 572; continue; }
              if (r4 === r14) { block = 414; continue; }
              if (r7 === r14) { block = 180; continue; }
              if (r13 === r14) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 132; continue; }
              r14 = r1[4];
              r15 = r14[6];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 132:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 151:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 160:
              handler = 894;
              r14 = r1[6];
              r6 = r14;
              r1[7] = r12;
              r15 = r1[2];
              H.close(r15, true);
              throw r14;
            case 180:
              handler = 894;
              if (r3 === r5) { block = 405; continue; }
              if (r3 === r4) { block = 386; continue; }
              r14 = r1[4];
              r14[6] = r12;
              r15 = [];
              r14[7] = r15;
              r14 = r14[5];
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 232:
              handler = 894;
              r15 = r1[3];
              r14 = r1[2];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[2] = r14;
              if (r14 === r11) { block = 328; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r1[7] = r5;
              r14[8] = r16;
              r16 = r15[35];
              r15 = r14[8];
              r15 = r15.path;
              r14 = r14[2];
              r14 = Reflect.apply(r16, r11, [r15, r14]);
              if (r14) { block = 322; continue; }
              r14 = r1[4];
              r16 = r14[7];
              r15 = r16.push;
              r14 = r14[8];
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r12;
              block = 232; continue;
            case 322:
              handler = 894;
              r1[7] = r12;
              block = 232; continue;
            case 328:
              handler = 894;
              r14 = r1[4];
              r15 = r1[5];
              r16 = r15[19];
              r15 = r14[7];
              r14 = make36903(r14);
              r14 = Reflect.apply(r14, r11, []);
              r15 = Reflect.apply(r16, r11, [r15, r14]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 386:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 405:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 414:
              handler = 894;
              if (r3 === r5) { block = 563; continue; }
              if (r3 === r4) { block = 544; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r17 = r0.filter;
              r16 = make36900(r14);
              r18 = Reflect.apply(r17, r0, [r16]);
              r17 = r18.sort;
              r16 = r14.p;
              r16 = make36901(r16);
              r18 = Reflect.apply(r17, r18, [r16]);
              r17 = r18.slice;
              r16 = r15[27];
              r16 = Reflect.apply(r17, r18, [r12, r16]);
              r14[4] = r16;
              r16 = [];
              r14[5] = r16;
              r16 = r15[19];
              r15 = r14[4];
              r14 = make36902(r14);
              r14 = Reflect.apply(r14, r11, []);
              r15 = Reflect.apply(r16, r11, [r15, r14]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 544:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 563:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 572:
              handler = 894;
              if (r3 === r5) { block = 729; continue; }
              if (r3 === r4) { block = 710; continue; }
              r16 = r1[4];
              r14 = r1[5];
              r18 = H.globalValue("Set");
              r20 = H.globalValue("Array");
              r19 = r20.from;
              r17 = r16[1];
              r21 = r14[0];
              r15 = r14[1];
              r15 = r15[7];
              r15 = Reflect.apply(r21, r11, [r15]);
              r15 = r15.localPathOf;
              r23 = Reflect.apply(r19, r20, [r17, r15]);
              r17 = void 0;
              r24 = r17;
              r15 = Reflect.construct(r18, [r23]);
              r15 = H.isObject(r15) ? r15 : r17;
              r16[2] = r15;
              r15 = r14[7];
              r15 = Reflect.apply(r15, r11, []);
              r16[3] = r15;
              r14 = r14[28];
              r15 = Reflect.apply(r14, r11, []);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 710:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 729:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 738:
              handler = 894;
              if (r3 === r5) { block = 885; continue; }
              if (r3 === r4) { block = 866; continue; }
              r1[5] = r9;
              r14 = H.scope(r9);
              r1[4] = r14;
              r14[0] = r11;
              r14[1] = r11;
              r15 = r1[0];
              if (!(r15 === r11)) { block = 795; continue; }
              r17 = H.globalValue("Date");
              r16 = r17.now;
              r15 = Reflect.apply(r16, r17, []);
            case 795:
              handler = 894;
              r14[0] = r15;
              r15 = r1[1];
              if (!(r15 === r11)) { block = 811; continue; }
              r15 = [];
            case 811:
              handler = 894;
              r14[1] = r15;
              r14[2] = r11;
              r14[3] = r11;
              r14[4] = r11;
              r14[5] = r11;
              r14[6] = r11;
              r14[7] = r11;
              r14[8] = r11;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: void 0, done: false};
              return r14;
            case 866:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 885:
              handler = 894;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 894:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[6] = r14;
              r14 = r1[7];
              if (r12 === r14) { block = 920; continue; }
              r1[8] = r13;
              block = 57; continue;
            case 920:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 929:
              handler = -1;
              if (r3 === r5) { block = 961; continue; }
              if (r3 === r4) { block = 949; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 949:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 961:
              handler = -1;
              throw r0;
            case 963:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36891
  function make36891(env) {
    return H.capture(function fn36891(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[15];
      return Reflect.apply(get_startsWith, arg1, [value]);
    }, env);
  }

  // F36892
  function make36892(env) {
    return H.capture(function fn36892() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38386(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38387(scope);
    }, env);
  }

  // F36893
  function make36893(env) {
    return H.capture(function fn36893(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[15];
      return Reflect.apply(get_startsWith, arg1, [value]);
    }, env);
  }

  // F36894
  function make36894(env) {
    return H.capture(function fn36894(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env.p;
      r6 = r3[16];
      r5 = r6.exec;
      r4 = arg1;
      r6 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      r5 = 0;
      if (r6) {
        r4 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r6[1];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = H.globalValue("Number");
        r4 = r7.isFinite;
        r7 = Reflect.apply(r4, r7, [r6]);
        r4 = 0;
        if (r7) {
          r1 = r6 > r0;
          r4 = 0;
          if (r1) {
            r4 = r6;
          }
        }
        r5 = r4;
      }
      r1 = r5 > r0;
      if (r1) {
        r4 = env;
        r4 = r4[0];
        r4 = r4 - r5;
        r3 = r3[24];
        r1 = r4 >= r3;
      }
      return r1;
    }, env);
  }

  // F36895
  function make36895(env) {
    return H.capture(function fn36895(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[16];
      r3 = r5.exec;
      r2 = arg1;
      r4 = Reflect.apply(r3, r5, [r2]);
      r0 = 0;
      r3 = 0;
      if (r4) {
        r2 = globalThis;
        r6 = H.globalValue("Number");
        r4 = r4[1];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r6 = H.globalValue("Number");
        r2 = r6.isFinite;
        r6 = Reflect.apply(r2, r6, [r4]);
        r2 = 0;
        if (r6) {
          r1 = r4 > r0;
          r2 = 0;
          if (r1) {
            r2 = r4;
          }
        }
        r3 = r2;
      }
      r4 = arg2;
      r2 = r5.exec;
      r5 = Reflect.apply(r2, r5, [r4]);
      r2 = 0;
      if (r5) {
        r4 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r5[1];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = H.globalValue("Number");
        r4 = r6.isFinite;
        r6 = Reflect.apply(r4, r6, [r5]);
        r4 = 0;
        if (r6) {
          r1 = r5 > r0;
          r4 = 0;
          if (r1) {
            r4 = r5;
          }
        }
        r2 = r4;
      }
      r2 = r3 - r2;
      return r2;
    }, env);
  }

  // F36896
  function make36896(env) {
    return H.capture(function fn36896() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38388(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38389(scope);
    }, env);
  }

  // F36897
  function make36897(env) {
    return H.capture(function fn36897(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F36898
  function make36898(env) {
    return H.capture(function fn36898() {
      return [];
    }, env);
  }

  // F36899
  function make36899(env) {
    return H.capture(function fn36899() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38390(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38391(scope);
    }, env);
  }

  // F36900
  function make36900(env) {
    return H.capture(function fn36900(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env.p;
      r6 = r4[16];
      r5 = r6.exec;
      r3 = arg1;
      r6 = Reflect.apply(r5, r6, [r3]);
      r0 = 0;
      r5 = 0;
      if (r6) {
        r3 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r6[1];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r7 = H.globalValue("Number");
        r3 = r7.isFinite;
        r7 = Reflect.apply(r3, r7, [r6]);
        r3 = 0;
        if (r7) {
          r1 = r6 > r0;
          r3 = 0;
          if (r1) {
            r3 = r6;
          }
        }
        r5 = r3;
      }
      r1 = r5 > r0;
      if (r1) {
        r3 = env;
        r3 = r3[0];
        r3 = r3 - r5;
        r2 = r4[17];
        r1 = r3 < r2;
      }
      r1 = !r1;
      return r1;
    }, env);
  }

  // F36901
  function make36901(env) {
    return H.capture(function fn36901(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[16];
      r3 = r5.exec;
      r2 = arg1;
      r4 = Reflect.apply(r3, r5, [r2]);
      r0 = 0;
      r3 = 0;
      if (r4) {
        r2 = globalThis;
        r6 = H.globalValue("Number");
        r4 = r4[1];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r6 = H.globalValue("Number");
        r2 = r6.isFinite;
        r6 = Reflect.apply(r2, r6, [r4]);
        r2 = 0;
        if (r6) {
          r1 = r4 > r0;
          r2 = 0;
          if (r1) {
            r2 = r4;
          }
        }
        r3 = r2;
      }
      r4 = arg2;
      r2 = r5.exec;
      r5 = Reflect.apply(r2, r5, [r4]);
      r2 = 0;
      if (r5) {
        r4 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r5[1];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r6 = H.globalValue("Number");
        r4 = r6.isFinite;
        r6 = Reflect.apply(r4, r6, [r5]);
        r4 = 0;
        if (r6) {
          r1 = r5 > r0;
          r4 = 0;
          if (r1) {
            r4 = r5;
          }
        }
        r2 = r4;
      }
      r2 = r3 - r2;
      return r2;
    }, env);
  }

  // F36902
  function make36902(env) {
    return H.capture(function fn36902() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38392(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38393(scope);
    }, env);
  }

  // F36903
  function make36903(env) {
    return H.capture(function fn36903() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38394(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38395(scope);
    }, env);
  }

  // F38386
  function make38386(env) {
    return H.capture(function fn38386(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38948(scope));
    }, env);
  }

  // F38387
  function make38387(env) {
    return H.capture(function fn38387(arg1) {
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

  // F38388
  function make38388(env) {
    return H.capture(function fn38388(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38949(scope));
    }, env);
  }

  // F38389
  function make38389(env) {
    return H.capture(function fn38389(arg1) {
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

  // F38390
  function make38390(env) {
    return H.capture(function fn38390(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38950(scope));
    }, env);
  }

  // F38391
  function make38391(env) {
    return H.capture(function fn38391(arg1) {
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

  // F38392
  function make38392(env) {
    return H.capture(function fn38392(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38951(scope));
    }, env);
  }

  // F38393
  function make38393(env) {
    return H.capture(function fn38393(arg1) {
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

  // F38394
  function make38394(env) {
    return H.capture(function fn38394(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38952(scope));
    }, env);
  }

  // F38395
  function make38395(env) {
    return H.capture(function fn38395(arg1) {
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

  // F38948 · ?anon_0_
  function make38948(env) {
    return H.capture(function fn38948(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 623; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = r15.p.p;
              r8 = "directory";
              if (r6 === r7) { block = 589; continue; }
            case 71:
              handler = 561;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r16 === r6) { block = 406; continue; }
              if (r5 === r6) { block = 383; continue; }
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 351; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r17 = r6[2];
              if (!r17) { block = 328; continue; }
              r6 = r6[2];
              r6 = r6.type;
              if (r6 === r8) { block = 328; continue; }
              r6 = r1[1];
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r6 = r6[2];
              r6 = r6.lastModified;
              r6 = Reflect.apply(r17, r18, [r6]);
              r17 = 0;
              if (!r6) { block = 193; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r17 = r6.lastModified;
            case 193:
              handler = 561;
              r19 = r1[1];
              r6 = r1[2];
              r19[3] = r17;
              r6 = r6.p;
              r18 = r6[2];
              r17 = r18.push;
              r6 = {path: null, size: null, pickedAt: null};
              r20 = r19[1];
              r6.path = r20;
              r21 = H.globalValue("Number");
              r20 = r21.isFinite;
              r19 = r19[2];
              r19 = r19.size;
              r19 = Reflect.apply(r20, r21, [r19]);
              r21 = 0;
              if (!r19) { block = 279; continue; }
              r19 = r1[1];
              r19 = r19[2];
              r21 = r19.size;
            case 279:
              handler = 561;
              r19 = r1[1];
              r20 = r1[2];
              r6.size = r21;
              r20 = r20.p.p;
              r21 = r20[18];
              r20 = r19[0];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r14, [r20, r19]);
              r6.pickedAt = r19;
              r6 = Reflect.apply(r17, r18, [r6]);
              r1[3] = r16;
              block = 387; continue;
            case 328:
              handler = 561;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 351:
              handler = 561;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 374:
              handler = 561;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 383:
              handler = 561;
              r1[3] = r16;
            case 387:
              handler = 561;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 406:
              handler = 561;
              if (r3 === r5) { block = 552; continue; }
              if (r3 === r4) { block = 533; continue; }
              r1[2] = r15;
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r19;
              r6[1] = r14;
              r6[2] = r14;
              r6[3] = r14;
              r18 = r13[0];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r10, [r18, r11, r19]);
              r6[1] = r18;
              r1[3] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.stat;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 533:
              handler = 561;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 552:
              handler = 561;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 561:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 580; continue; }
              r1[4] = r5;
              block = 71; continue;
            case 580:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 589:
              handler = -1;
              if (r3 === r5) { block = 621; continue; }
              if (r3 === r4) { block = 609; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 609:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 621:
              handler = -1;
              throw r0;
            case 623:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38949 · ?anon_0_
  function make38949(env) {
    return H.capture(function fn38949(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 518; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = r15.p.p;
              r8 = "directory";
              if (r6 === r7) { block = 484; continue; }
            case 71:
              handler = 456;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r16 === r6) { block = 309; continue; }
              if (r5 === r6) { block = 286; continue; }
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 254; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r17 = r6[1];
              if (!r17) { block = 231; continue; }
              r6 = r6[1];
              r6 = r6.type;
              if (r6 === r8) { block = 231; continue; }
              r19 = r1[1];
              r6 = r1[2];
              r6 = r6.p;
              r18 = r6[3];
              r17 = r18.push;
              r6 = {path: null, size: null};
              r20 = r19[0];
              r6.path = r20;
              r21 = H.globalValue("Number");
              r20 = r21.isFinite;
              r19 = r19[1];
              r19 = r19.size;
              r20 = Reflect.apply(r20, r21, [r19]);
              r19 = 0;
              if (!r20) { block = 216; continue; }
              r20 = r1[1];
              r20 = r20[1];
              r19 = r20.size;
            case 216:
              handler = 456;
              r6.size = r19;
              r6 = Reflect.apply(r17, r18, [r6]);
              r1[3] = r16;
              block = 290; continue;
            case 231:
              handler = 456;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 456;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 277:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 286:
              handler = 456;
              r1[3] = r16;
            case 290:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 309:
              handler = 456;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 428; continue; }
              r1[2] = r15;
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r14;
              r6[1] = r14;
              r18 = r13[1];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r10, [r18, r11, r19]);
              r6[0] = r18;
              r1[3] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.stat;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 428:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 447:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 456:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 475; continue; }
              r1[4] = r5;
              block = 71; continue;
            case 475:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 484:
              handler = -1;
              if (r3 === r5) { block = 516; continue; }
              if (r3 === r4) { block = 504; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 504:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 516:
              handler = -1;
              throw r0;
            case 518:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38950 · ?anon_0_
  function make38950(env) {
    return H.capture(function fn38950(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 461; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = r11.p.p;
              r9 = r11.p;
              r8 = void 0;
              if (r6 === r7) { block = 427; continue; }
            case 57:
              handler = 399;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 190; continue; }
              if (r5 === r6) { block = 167; continue; }
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 135; continue; }
              r6 = r1[1];
              r13 = r1[2];
              r13 = r13.p;
              r14 = r13[4];
              r6 = r6[0];
              r6 = r6.size;
              r6 = r14 - r6;
              r13[4] = r6;
              r6 = r13[6];
              r6 = r6 + r5;
              r13[6] = r6;
              r1[3] = r12;
              block = 171; continue;
            case 135:
              handler = 399;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 158:
              handler = 399;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 167:
              handler = 399;
              r1[3] = r12;
            case 171:
              handler = 399;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 190:
              handler = 399;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 371; continue; }
              r1[2] = r11;
              r13 = H.scope(null);
              r1[1] = r13;
              r6 = r1[0];
              r13[0] = r6;
              r15 = r10[35];
              r14 = r6.path;
              r13 = r9[5];
              r13 = Reflect.apply(r15, r8, [r14, r13]);
              if (r13) { block = 352; continue; }
              r14 = r9[4];
              r13 = r10[23];
              if (r14 <= r13) { block = 333; continue; }
              r14 = r9[6];
              r13 = r10[26];
              if (r14 >= r13) { block = 333; continue; }
              r1[3] = r5;
              r13 = r10[3];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.unlink;
              r6 = r6.path;
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 333:
              handler = 399;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 352:
              handler = 399;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 371:
              handler = 399;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 390:
              handler = 399;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 399:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 418; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 418:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 427:
              handler = -1;
              if (r3 === r5) { block = 459; continue; }
              if (r3 === r4) { block = 447; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 447:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 459:
              handler = -1;
              throw r0;
            case 461:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38951 · ?anon_0_
  function make38951(env) {
    return H.capture(function fn38951(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 518; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p;
              r12 = globalThis;
              r11 = "/";
              r10 = "";
              r9 = r15.p.p;
              r8 = "directory";
              if (r6 === r7) { block = 484; continue; }
            case 71:
              handler = 456;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r16 === r6) { block = 309; continue; }
              if (r5 === r6) { block = 286; continue; }
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 254; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r17 = r6[1];
              if (!r17) { block = 231; continue; }
              r6 = r6[1];
              r6 = r6.type;
              if (r6 === r8) { block = 231; continue; }
              r19 = r1[1];
              r6 = r1[2];
              r6 = r6.p;
              r18 = r6[5];
              r17 = r18.push;
              r6 = {path: null, size: null};
              r20 = r19[0];
              r6.path = r20;
              r21 = H.globalValue("Number");
              r20 = r21.isFinite;
              r19 = r19[1];
              r19 = r19.size;
              r20 = Reflect.apply(r20, r21, [r19]);
              r19 = 0;
              if (!r20) { block = 216; continue; }
              r20 = r1[1];
              r20 = r20[1];
              r19 = r20.size;
            case 216:
              handler = 456;
              r6.size = r19;
              r6 = Reflect.apply(r17, r18, [r6]);
              r1[3] = r16;
              block = 290; continue;
            case 231:
              handler = 456;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 456;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 277:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 286:
              handler = 456;
              r1[3] = r16;
            case 290:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 309:
              handler = 456;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 428; continue; }
              r1[2] = r15;
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r14;
              r6[1] = r14;
              r18 = r13[3];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r10, [r18, r11, r19]);
              r6[0] = r18;
              r1[3] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.stat;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 428:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 447:
              handler = 456;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 456:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 475; continue; }
              r1[4] = r5;
              block = 71; continue;
            case 475:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 484:
              handler = -1;
              if (r3 === r5) { block = 516; continue; }
              if (r3 === r4) { block = 504; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 504:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 516:
              handler = -1;
              throw r0;
            case 518:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38952 · ?anon_0_
  function make38952(env) {
    return H.capture(function fn38952(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 353; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = r9.p.p;
              if (r6 === r7) { block = 319; continue; }
            case 51:
              handler = 291;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r10 === r6) { block = 172; continue; }
              if (r5 === r6) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 117; continue; }
              r6 = r1[1];
              r11 = r1[2];
              r11 = r11.p;
              r12 = r11[6];
              r6 = r6[0];
              r6 = r6.size;
              r6 = r12 + r6;
              r11[6] = r6;
              r1[3] = r10;
              block = 153; continue;
            case 117:
              handler = 291;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 140:
              handler = 291;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 149:
              handler = 291;
              r1[3] = r10;
            case 153:
              handler = 291;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 172:
              handler = 291;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r1[2] = r9;
              r11 = H.scope(null);
              r1[1] = r11;
              r6 = r1[0];
              r11[0] = r6;
              r1[3] = r5;
              r11 = r8[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r6 = r6.path;
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 263:
              handler = 291;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 282:
              handler = 291;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 291:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 310; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 310:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 319:
              handler = -1;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 339; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 339:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 351:
              handler = -1;
              throw r0;
            case 353:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  return make1854(void 0);
};
