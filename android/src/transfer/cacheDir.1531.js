// Metro 1531 · cacheDir
module.exports = function(H) {
  // F1532
  function make1532(env) {
    return H.capture(function module1531(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_cacheDir = make11083(scope);
      scope[5] = fn_cacheDir;
      scope[7] = make11090(scope);
      scope[8] = make11092(scope);
      scope[9] = make11094(scope);
      const fn_unlinkQuietly = make11095(scope);
      scope[10] = fn_unlinkQuietly;
      scope[11] = make11096(scope);
      const fn_existsLocally = make11097(scope);
      scope[12] = fn_existsLocally;
      scope[13] = make11098(scope);
      const fn_readCacheBase64 = make11099(scope);
      scope[14] = fn_readCacheBase64;
      scope[15] = make11100(scope);
      const fn_readCacheBytes = make11101(scope);
      scope[16] = fn_readCacheBytes;
      scope[17] = make11102(scope);
      const fn_bytesOf = make11103(scope);
      scope[18] = make11104(scope);
      scope[19] = make11106(scope);
      scope[20] = make11107(scope);
      scope[21] = make11108(scope);
      scope[22] = make11111(scope);
      scope[27] = make11112(void 0);
      scope[28] = make11113(scope);
      scope[29] = make11114(scope);
      scope[30] = make11115(scope);
      scope[31] = make11116(scope);
      scope[34] = make11117(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.base64Of = make11105(scope);
      exports.bytesOf = fn_bytesOf;
      exports.cacheDir = fn_cacheDir;
      exports.cachedEntry = make11084(scope);
      exports.clearAllDeliverableCaches = make11110(scope);
      exports.clearDeliverableInUse = make11088(scope);
      exports.deliverableCacheBytes = make11109(scope);
      exports.ensureDir = make11089(scope);
      exports.existsLocally = fn_existsLocally;
      exports.forgetCached = make11086(scope);
      exports.markDeliverableInUse = make11087(scope);
      exports.promotePart = make11093(scope);
      exports.readCacheBase64 = fn_readCacheBase64;
      exports.readCacheBytes = fn_readCacheBytes;
      exports.readDeliverableBytes = void 0;
      exports.rememberCached = make11085(scope);
      exports.unlinkQuietly = fn_unlinkQuietly;
      exports.writeCacheFile = make11091(scope);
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
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[4] = value9;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      exports.readDeliverableBytes = fn_bytesOf;
      scope[23] = 536870912;
      scope[24] = 300000;
      scope[25] = 16;
      scope[26] = 8;
      scope[32] = 0;
      scope[33] = false;
      return void 0;
    }, env);
  }

  // F11083 · cacheDir
  function make11083(env) {
    return H.capture(function cacheDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_DELIVERABLE_CACHE_DIR_NAME = value5.DELIVERABLE_CACHE_DIR_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/", get_DELIVERABLE_CACHE_DIR_NAME]);
    }, env);
  }

  // F11084 · cachedEntry
  function make11084(env) {
    return H.capture(function cachedEntry(arg1) {
      const value = env[4];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F11085 · rememberCached
  function make11085(env) {
    return H.capture(function rememberCached(arg1, arg2) {
      const value = env[4];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F11086 · forgetCached
  function make11086(env) {
    return H.capture(function forgetCached(arg1) {
      const value = env[4];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F11087 · markDeliverableInUse
  function make11087(env) {
    return H.capture(function markDeliverableInUse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (r3) {
        r1 = env;
        r2 = r1[6];
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11088 · clearDeliverableInUse
  function make11088(env) {
    return H.capture(function clearDeliverableInUse(arg1) {
      const value = env[6];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F11089 · ensureDir
  function make11089(env) {
    return H.capture(function ensureDir(arg1) {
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

  // F11090 · _ensureDir
  function make11090(env) {
    return H.capture(function _ensureDir() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22956(r4);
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

  // F11091 · writeCacheFile
  function make11091(env) {
    return H.capture(function writeCacheFile(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F11092 · _writeCacheFile
  function make11092(env) {
    return H.capture(function _writeCacheFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22957(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F11093 · promotePart
  function make11093(env) {
    return H.capture(function promotePart(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F11094 · _promotePart
  function make11094(env) {
    return H.capture(function _promotePart() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22958(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F11095 · unlinkQuietly
  function make11095(env) {
    return H.capture(function unlinkQuietly(arg1) {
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

  // F11096 · _unlinkQuietly
  function make11096(env) {
    return H.capture(function _unlinkQuietly() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22959(r4);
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

  // F11097 · existsLocally
  function make11097(env) {
    return H.capture(function existsLocally(arg1) {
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

  // F11098 · _existsLocally
  function make11098(env) {
    return H.capture(function _existsLocally() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22960(r4);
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

  // F11099 · readCacheBase64
  function make11099(env) {
    return H.capture(function readCacheBase64(arg1) {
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

  // F11100 · _readCacheBase
  function make11100(env) {
    return H.capture(function _readCacheBase() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22961(r4);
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

  // F11101 · readCacheBytes
  function make11101(env) {
    return H.capture(function readCacheBytes(arg1) {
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

  // F11102 · _readCacheBytes
  function make11102(env) {
    return H.capture(function _readCacheBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22962(r4);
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

  // F11103 · bytesOf
  function make11103(env) {
    return H.capture(function bytesOf(arg1) {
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

  // F11104 · _bytesOf
  function make11104(env) {
    return H.capture(function _bytesOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22963(r4);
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

  // F11105 · base64Of
  function make11105(env) {
    return H.capture(function base64Of(arg1) {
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

  // F11106 · _base64Of
  function make11106(env) {
    return H.capture(function _base64Of() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22964(r4);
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

  // F11107 · treeBytes
  function make11107(env) {
    return H.capture(function treeBytes(arg1) {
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

  // F11108 · _treeBytes
  function make11108(env) {
    return H.capture(function _treeBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22965(r4);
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

  // F11109 · deliverableCacheBytes
  function make11109(env) {
    return H.capture(function deliverableCacheBytes() {
      const value = env[20];
      const value2 = env[3];
      const get_default = value2.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[3];
      const value6 = value3(value5);
      const get_DELIVERABLE_CACHE_DIR_NAME = value6.DELIVERABLE_CACHE_DIR_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [get_CacheDir, "/", get_DELIVERABLE_CACHE_DIR_NAME]);
      return value(value7);
    }, env);
  }

  // F11110 · clearAllDeliverableCaches
  function make11110(env) {
    return H.capture(function clearAllDeliverableCaches() {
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

  // F11111 · _clearAllDeliverableCaches
  function make11111(env) {
    return H.capture(function _clearAllDeliverableCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22966(r4);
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

  // F11112 · yieldTurn
  function make11112(env) {
    return H.capture(function yieldTurn() {
      const global_Promise = H.globalValue("Promise");
      const value = make22967(void 0);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F11113 · listDeliverableCacheEntries
  function make11113(env) {
    return H.capture(function listDeliverableCacheEntries() {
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

  // F11114 · _listDeliverableCacheEntries
  function make11114(env) {
    return H.capture(function _listDeliverableCacheEntries() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22968(r4);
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

  // F11115 · pruneDeliverableCache
  function make11115(env) {
    return H.capture(function pruneDeliverableCache() {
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

  // F11116 · _pruneDeliverableCache
  function make11116(env) {
    return H.capture(function _pruneDeliverableCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22969(r4);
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

  // F11117 · scheduleDeliverablePrune
  function make11117(env) {
    return H.capture(function scheduleDeliverablePrune() {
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
        r0 = r1[24];
        if (!(r3 < r0)) {
          r1[32] = r2;
          r0 = true;
          r1[33] = r0;
          r2 = r1[30];
          r0 = void 0;
          r4 = Reflect.apply(r2, r0, []);
          r3 = r4.catch;
          r2 = make22970(r0);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.finally;
          r1 = make22971(r1);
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

  // F22956
  function make22956(env) {
    return H.capture(function fn22956(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31885(scope));
    }, env);
  }

  // F22957
  function make22957(env) {
    return H.capture(function fn22957(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31886(scope));
    }, env);
  }

  // F22958
  function make22958(env) {
    return H.capture(function fn22958(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31887(scope));
    }, env);
  }

  // F22959
  function make22959(env) {
    return H.capture(function fn22959(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31888(scope));
    }, env);
  }

  // F22960
  function make22960(env) {
    return H.capture(function fn22960(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31889(scope));
    }, env);
  }

  // F22961
  function make22961(env) {
    return H.capture(function fn22961(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31890(scope));
    }, env);
  }

  // F22962
  function make22962(env) {
    return H.capture(function fn22962(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31891(scope));
    }, env);
  }

  // F22963
  function make22963(env) {
    return H.capture(function fn22963(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make31892(scope));
    }, env);
  }

  // F22964
  function make22964(env) {
    return H.capture(function fn22964(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make31893(scope));
    }, env);
  }

  // F22965
  function make22965(env) {
    return H.capture(function fn22965(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make31894(scope));
    }, env);
  }

  // F22966
  function make22966(env) {
    return H.capture(function fn22966() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31895(scope));
    }, env);
  }

  // F22967
  function make22967(env) {
    return H.capture(function fn22967(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, 0);
    }, env);
  }

  // F22968
  function make22968(env) {
    return H.capture(function fn22968() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31896(scope));
    }, env);
  }

  // F22969
  function make22969(env) {
    return H.capture(function fn22969() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make31897(scope));
    }, env);
  }

  // F22970
  function make22970(env) {
    return H.capture(function fn22970() {
      return void 0;
    }, env);
  }

  // F22971
  function make22971(env) {
    return H.capture(function fn22971() {
      env[33] = false;
      return void 0;
    }, env);
  }

  // F31885 · ?anon_0_
  function make31885(env) {
    return H.capture(function fn31885(arg1) {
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
              if (r0 === r4) { block = 453; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 419; continue; }
            case 47:
              handler = 391;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r9 === r6) { block = 252; continue; }
              if (r5 === r6) { block = 229; continue; }
              if (r4 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (!(r3 === r4)) { block = 191; continue; }
              r1[3] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 116:
              handler = 391;
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 197; continue; }
              if (r0) { block = 191; continue; }
              r6 = r1[1];
              r10 = r1[2];
              r10 = r10[3];
              r10 = r10.default;
              r11 = r10.fs;
              r10 = r11.mkdir;
              r6 = r6[0];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 191:
              handler = 391;
              r1[3] = r9;
              block = 233; continue;
            case 197:
              handler = 391;
              r1[3] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 220:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 229:
              handler = 391;
              r1[3] = r9;
            case 233:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 252:
              handler = 391;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r1[2] = r8;
              r6 = H.scope(null);
              r1[1] = r6;
              r11 = r1[0];
              r6[0] = r11;
              if (r11) { block = 307; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 307:
              handler = 391;
              r1[3] = r5;
              r6 = r8[3];
              r6 = r6.default;
              r10 = r6.fs;
              r6 = r10.exists;
              r10 = Reflect.apply(r6, r10, [r11]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 363:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 382:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 391:
              handler = -1;
              r6 = caught;
              r10 = r1[3];
              if (r9 === r10) { block = 410; continue; }
              r1[4] = r5;
              block = 47; continue;
            case 410:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 419:
              handler = -1;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 439; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 439:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 451:
              handler = -1;
              throw r0;
            case 453:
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

  // F31886 · ?anon_0_
  function make31886(env) {
    return H.capture(function fn31886(arg1, arg2, arg3) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 725; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = "/";
              r11 = "";
              r10 = "base64";
              r9 = "file://";
              r8 = 4;
              if (r6 === r7) { block = 691; continue; }
            case 72:
              handler = 663;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r16 === r6) { block = 510; continue; }
              if (r5 === r6) { block = 373; continue; }
              if (r4 === r6) { block = 264; continue; }
              if (r7 === r6) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (!(r3 === r4)) { block = 223; continue; }
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 139:
              handler = 663;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 148:
              handler = 663;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 232; continue; }
              if (r0) { block = 223; continue; }
              r6 = r1[3];
              r17 = r1[4];
              r17 = r17[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.mkdir;
              r6 = r6[3];
              r17 = Reflect.apply(r17, r18, [r6]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 223:
              handler = 663;
              r1[5] = r16;
              block = 377; continue;
            case 232:
              handler = 663;
              r1[5] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 255:
              handler = 663;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 264:
              handler = 663;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r6 = r1[3];
              r17 = r1[4];
              r17 = r17[34];
              r17 = Reflect.apply(r17, r14, []);
              r17 = {uri: null, path: null};
              r19 = r6[4];
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r9, [r19]);
              r17.uri = r18;
              r6 = r6[4];
              r17.path = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 345:
              handler = 663;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 364:
              handler = 663;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 373:
              handler = 663;
              r1[5] = r16;
            case 377:
              handler = 663;
              r6 = r1[3];
              r17 = r1[4];
              r20 = r6[3];
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r21 = r18.deliverableCacheName;
              r19 = r6[0];
              r18 = r6[1];
              r19 = Reflect.apply(r21, r14, [r19, r18]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r11, [r20, r12, r19]);
              r6[4] = r18;
              r17 = r17[3];
              r17 = r17.default;
              r19 = r17.fs;
              r18 = r19.writeFile;
              r17 = r6[4];
              r6 = r6[2];
              r17 = Reflect.apply(r18, r19, [r17, r6, r10]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 510:
              handler = 663;
              if (r3 === r5) { block = 654; continue; }
              if (r3 === r4) { block = 635; continue; }
              r1[4] = r15;
              r6 = H.scope(null);
              r1[3] = r6;
              r17 = r1[0];
              r6[0] = r17;
              r17 = r1[1];
              r6[1] = r17;
              r17 = r1[2];
              r6[2] = r17;
              r6[3] = r14;
              r6[4] = r14;
              r17 = r15[5];
              r18 = Reflect.apply(r17, r14, []);
              r6[3] = r18;
              r1[5] = r5;
              r6 = r15[3];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.exists;
              r17 = Reflect.apply(r6, r17, [r18]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 635:
              handler = 663;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 654:
              handler = 663;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 663:
              handler = -1;
              r6 = caught;
              r17 = r1[5];
              if (r16 === r17) { block = 682; continue; }
              r1[6] = r5;
              block = 72; continue;
            case 682:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 691:
              handler = -1;
              if (r3 === r5) { block = 723; continue; }
              if (r3 === r4) { block = 711; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 711:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 723:
              handler = -1;
              throw r0;
            case 725:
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

  // F31887 · ?anon_0_
  function make31887(env) {
    return H.capture(function fn31887(arg1, arg2) {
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
              if (r0 === r4) { block = 511; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 474; continue; }
              handler = 463;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 353; continue; }
              r5 = 1;
              if (r5 === r7) { block = 175; continue; }
              if (r4 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r7 = r1[3];
              r8 = r7[34];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 111:
              handler = 463;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 463;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 139:
              handler = 463;
              if (r3 === r5) { block = 166; continue; }
              if (!(r3 === r4)) { block = 192; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 166:
              handler = 463;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 175:
              handler = 463;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 325; continue; }
              if (r0) { block = 261; continue; }
            case 192:
              handler = 463;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.mv;
              r8 = r7[0];
              r7 = r7[1];
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 261:
              handler = 463;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.unlink;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 325:
              handler = 463;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 344:
              handler = 463;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 353:
              handler = 463;
              r5 = 1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 435; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r8 = r7[12];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 435:
              handler = 463;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 454:
              handler = 463;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 463:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 474:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 497; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 497:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 509:
              handler = -1;
              throw r0;
            case 511:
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

  // F31888 · ?anon_0_
  function make31888(env) {
    return H.capture(function fn31888(arg1) {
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
              if (r0 === r4) { block = 414; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 380; continue; }
            case 49:
              handler = 352;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r10 === r6) { block = 254; continue; }
              if (r5 === r6) { block = 231; continue; }
              if (r4 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (!(r3 === r4)) { block = 129; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 352;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 118:
              handler = 352;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 199; continue; }
              if (r0) { block = 135; continue; }
            case 129:
              handler = 352;
              r1[3] = r10;
              block = 235; continue;
            case 135:
              handler = 352;
              r6 = r1[1];
              r11 = r1[2];
              r11 = r11[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r6 = r6[0];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 199:
              handler = 352;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 222:
              handler = 352;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 231:
              handler = 352;
              r1[3] = r10;
            case 235:
              handler = 352;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 352;
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 324; continue; }
              r1[2] = r9;
              r6 = H.scope(null);
              r1[1] = r6;
              r11 = r1[0];
              r6[0] = r11;
              r1[3] = r5;
              r6 = r9[12];
              r11 = Reflect.apply(r6, r8, [r11]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 324:
              handler = 352;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 343:
              handler = 352;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 352:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 371; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 371:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 380:
              handler = -1;
              if (r3 === r5) { block = 412; continue; }
              if (r3 === r4) { block = 400; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 400:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 412:
              handler = -1;
              throw r0;
            case 414:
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

  // F31889 · ?anon_0_
  function make31889(env) {
    return H.capture(function fn31889(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 310; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 276; continue; }
            case 47:
              handler = 248;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r9 === r6) { block = 152; continue; }
              if (r5 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 97:
              handler = 248;
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 120:
              handler = 248;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 129:
              handler = 248;
              r1[3] = r9;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 152:
              handler = 248;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r11 = r1[0];
              r1[3] = r5;
              r6 = r8[3];
              r6 = r6.default;
              r10 = r6.fs;
              r6 = r10.exists;
              r10 = Reflect.apply(r6, r10, [r11]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 220:
              handler = 248;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 239:
              handler = 248;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 248:
              handler = -1;
              r6 = caught;
              r10 = r1[3];
              if (r9 === r10) { block = 267; continue; }
              r1[2] = r5;
              block = 47; continue;
            case 267:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 276:
              handler = -1;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 296; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 296:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 308:
              handler = -1;
              throw r0;
            case 310:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31890 · ?anon_0_
  function make31890(env) {
    return H.capture(function fn31890(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 265; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 228; continue; }
              handler = 217;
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
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 217;
              r5 = 1;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r10 = r1[0];
              r7 = env.p;
              r7 = r7[3];
              r7 = r7.default;
              r9 = r7.fs;
              r8 = r9.readFile;
              r7 = "base64";
              r7 = Reflect.apply(r8, r9, [r10, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 189:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 208:
              handler = 217;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 217:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 228:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 251; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 251:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 263:
              handler = -1;
              throw r0;
            case 265:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31891 · ?anon_0_
  function make31891(env) {
    return H.capture(function fn31891(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 284; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 247; continue; }
              handler = 236;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 125; continue; }
              r5 = 1;
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r7 = r1[1];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r0]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 97:
              handler = 236;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 116:
              handler = 236;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 125:
              handler = 236;
              r5 = 1;
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 208; continue; }
              r7 = env.p;
              r9 = r1[0];
              r11 = r7[0];
              r8 = r7[1];
              r10 = r8[4];
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              r10 = r10.base64ToBytes;
              r1[1] = r10;
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 208:
              handler = 236;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 227:
              handler = 236;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 236:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 247:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 270; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 270:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 282:
              handler = -1;
              throw r0;
            case 284:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31892 · ?anon_0_
  function make31892(env) {
    return H.capture(function fn31892(arg1) {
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
              if (r0 === r4) { block = 188; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 151; continue; }
              handler = 140;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r5 = r1[0];
              r7 = r5.bytes;
              r9 = void 0;
              if (!(r7 === r9)) { block = 88; continue; }
              r7 = env.p;
              r8 = r7[16];
              r7 = r5.path;
              r7 = Reflect.apply(r8, r9, [r7]);
              block = 93; continue;
            case 88:
              handler = 140;
              r7 = r5.bytes;
            case 93:
              handler = 140;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 112:
              handler = 140;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 131:
              handler = 140;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 140:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 151:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 174; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 174:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 186:
              handler = -1;
              throw r0;
            case 188:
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

  // F31893 · ?anon_0_
  function make31893(env) {
    return H.capture(function fn31893(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 219; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 182; continue; }
              handler = 171;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 162; continue; }
              if (r3 === r4) { block = 143; continue; }
              r8 = env.p;
              r5 = r1[0];
              r7 = r5.bytes;
              r9 = void 0;
              if (!(r7 === r9)) { block = 91; continue; }
              r10 = r8[14];
              r7 = r5.path;
              r7 = Reflect.apply(r10, r9, [r7]);
              block = 124; continue;
            case 91:
              handler = 171;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.bytesToBase64;
              r5 = r5.bytes;
              r7 = Reflect.apply(r8, r9, [r5]);
            case 124:
              handler = 171;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 143:
              handler = 171;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 162:
              handler = 171;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 171:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 182:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 205; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 205:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 217:
              handler = -1;
              throw r0;
            case 219:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31894 · ?anon_0_
  function make31894(env) {
    return H.capture(function fn31894(arg1) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 932; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 4;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = "/";
              r11 = "";
              r10 = 5;
              r9 = 6;
              r8 = "directory";
              if (r18 === r7) { block = 898; continue; }
            case 72:
              handler = 837;
              r2 = r4;
              r1[9] = r4;
              r18 = r1[8];
              if (r16 === r18) { block = 700; continue; }
              if (r5 === r18) { block = 677; continue; }
              if (r4 === r18) { block = 432; continue; }
              if (r7 === r18) { block = 412; continue; }
              if (r17 === r18) { block = 406; continue; }
              if (r10 === r18) { block = 190; continue; }
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 151; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r18 = r18 + r0;
              r19[2] = r18;
              block = 302; continue;
            case 151:
              handler = 837;
              r1[6] = r16;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 181:
              handler = 837;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 190:
              handler = 837;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 367; continue; }
              r18 = r1[4];
              r18[5] = r0;
              r1[6] = r4;
              r19 = r18[5];
              if (r19) { block = 232; continue; }
              r1[6] = r16;
              block = 484; continue;
            case 232:
              handler = 837;
              r18 = r18[5];
              r18 = r18.type;
              if (r18 === r8) { block = 311; continue; }
              r18 = r1[4];
              r20 = H.globalValue("Number");
              r19 = r20.isFinite;
              r18 = r18[5];
              r18 = r18.size;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (!r18) { block = 302; continue; }
              r19 = r1[4];
              r20 = r19[2];
              r18 = r19[5];
              r18 = r18.size;
              r18 = r20 + r18;
              r19[2] = r18;
            case 302:
              handler = 837;
              r1[6] = r16;
              block = 484; continue;
            case 311:
              handler = 837;
              r18 = r1[4];
              r19 = r1[5];
              r20 = r18[2];
              r1[3] = r20;
              r19 = r19[20];
              r18 = r18[4];
              r19 = Reflect.apply(r19, r14, [r18]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 367:
              handler = 837;
              r1[6] = r16;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 397:
              handler = 837;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 406:
              handler = 837;
              r1[6] = r16;
              block = 484; continue;
            case 412:
              handler = 837;
              r18 = r1[7];
              r6 = r18;
              r1[6] = r16;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 432:
              handler = 837;
              if (r3 === r5) { block = 668; continue; }
              if (r3 === r4) { block = 645; continue; }
              r18 = r1[4];
              r18[1] = r0;
              r1[6] = r16;
              r18[2] = r16;
              r18 = r18[1];
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 484:
              handler = 837;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[1] = r18;
              if (r18 === r14) { block = 618; continue; }
              r18 = r1[4];
              r1[6] = r4;
              r18[3] = r19;
              r21 = r18[0];
              r20 = r18[3];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r11, [r21, r12, r20]);
              r18[4] = r19;
              r18[5] = r14;
              r18 = r1[4];
              r19 = r1[5];
              r1[6] = r7;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.stat;
              r18 = r18[4];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 618:
              handler = 837;
              r18 = r1[4];
              r19 = r18[2];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 645:
              handler = 837;
              r1[6] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 668:
              handler = 837;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 677:
              handler = 837;
              r1[6] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 700:
              handler = 837;
              if (r3 === r5) { block = 828; continue; }
              if (r3 === r4) { block = 809; continue; }
              r1[5] = r15;
              r18 = H.scope(null);
              r1[4] = r18;
              r20 = r1[0];
              r18[0] = r20;
              r18[1] = r14;
              r18[2] = r14;
              r18[3] = r14;
              r18[4] = r14;
              r18[5] = r14;
              r1[6] = r5;
              r18 = r15[3];
              r18 = r18.default;
              r19 = r18.fs;
              r18 = r19.ls;
              r19 = Reflect.apply(r18, r19, [r20]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 809:
              handler = 837;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 828:
              handler = 837;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 837:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[7] = r18;
              r18 = r1[6];
              if (r16 === r18) { block = 889; continue; }
              if (r5 === r18) { block = 880; continue; }
              if (r4 === r18) { block = 871; continue; }
              r1[8] = r17;
              block = 72; continue;
            case 871:
              handler = -1;
              r1[8] = r7;
              block = 72; continue;
            case 880:
              handler = -1;
              r1[8] = r5;
              block = 72; continue;
            case 889:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 898:
              handler = -1;
              if (r3 === r5) { block = 930; continue; }
              if (r3 === r4) { block = 918; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 918:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 930:
              handler = -1;
              throw r0;
            case 932:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31895 · ?anon_0_
  function make31895(env) {
    return H.capture(function fn31895() {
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
              if (r0 === r4) { block = 455; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 421; continue; }
            case 49:
              handler = 393;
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
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 118:
              handler = 393;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 199; continue; }
              if (r0) { block = 135; continue; }
            case 129:
              handler = 393;
              r1[2] = r10;
              block = 235; continue;
            case 135:
              handler = 393;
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
              handler = 393;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 222:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 231:
              handler = 393;
              r1[2] = r10;
            case 235:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 393;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 365; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r12 = r9[4];
              r11 = r12.clear;
              r11 = Reflect.apply(r11, r12, []);
              r1[2] = r5;
              r11 = r9[5];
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
            case 365:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 384:
              handler = 393;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 393:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 412; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 412:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 421:
              handler = -1;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 441; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 441:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 453:
              handler = -1;
              throw r0;
            case 455:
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

  // F31896 · ?anon_0_
  function make31896(env) {
    return H.capture(function fn31896() {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 922; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 4;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = 5;
              if (r14 === r7) { block = 888; continue; }
            case 57:
              handler = 840;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r12 === r14) { block = 686; continue; }
              if (r5 === r14) { block = 659; continue; }
              if (r4 === r14) { block = 412; continue; }
              if (r7 === r14) { block = 156; continue; }
              if (r13 === r14) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (!(r3 === r4)) { block = 296; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 127:
              handler = 840;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 136:
              handler = 840;
              r14 = r1[4];
              r6 = r14;
              r1[5] = r12;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 156:
              handler = 840;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 384; continue; }
              r14 = r1[2];
              r14[6] = r0;
              r14 = r14[6];
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 200:
              handler = 840;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[0] = r14;
              if (r14 === r10) { block = 263; continue; }
              r14 = r1[2];
              r1[5] = r4;
              r14[7] = r15;
              r15 = r14[7];
              if (!r15) { block = 257; continue; }
              r16 = r14[3];
              r15 = r16.push;
              r14 = r14[7];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 257:
              handler = 840;
              r1[5] = r12;
              block = 200; continue;
            case 263:
              handler = 840;
              r15 = r1[2];
              r14 = r1[3];
              r16 = r15[4];
              r14 = r14[25];
              r15 = r15[2];
              r15 = r15.length;
              r14 = r16 + r14;
              if (r14 < r15) { block = 345; continue; }
            case 296:
              handler = 840;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r14[4];
              r15 = r15[25];
              r15 = r16 + r15;
              r14[4] = r15;
              r15 = r14[4];
              r14 = r14[2];
              r14 = r14.length;
              if (r15 < r14) { block = 517; continue; }
              block = 490; continue;
            case 345:
              handler = 840;
              r14 = r1[3];
              r14 = r14[27];
              r15 = Reflect.apply(r14, r10, []);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 384:
              handler = 840;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 403:
              handler = 840;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 412:
              handler = 840;
              if (r3 === r5) { block = 650; continue; }
              if (r3 === r4) { block = 627; continue; }
              r14 = r1[2];
              r14[1] = r0;
              r1[5] = r12;
              r17 = r14[1];
              r16 = r17.filter;
              r15 = make36611(r10);
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[2] = r15;
              r15 = [];
              r14[3] = r15;
              r14[4] = r12;
              r15 = r14[4];
              r14 = r14[2];
              r14 = r14.length;
              if (r15 < r14) { block = 517; continue; }
            case 490:
              handler = 840;
              r14 = r1[2];
              r15 = r14[3];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 517:
              handler = 840;
              r14 = r1[2];
              r15 = r1[3];
              r18 = r14[2];
              r17 = r18.slice;
              r16 = r14[4];
              r19 = r14[4];
              r15 = r15[25];
              r15 = r19 + r15;
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r14[5] = r15;
              r16 = H.globalValue("Promise");
              r15 = r16.all;
              r18 = r14[5];
              r17 = r18.map;
              r14 = make36612(r14);
              r14 = Reflect.apply(r14, r10, []);
              r14 = Reflect.apply(r17, r18, [r14]);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 627:
              handler = 840;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 650:
              handler = 840;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 659:
              handler = 840;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = [];
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 686:
              handler = 840;
              if (r3 === r5) { block = 831; continue; }
              if (r3 === r4) { block = 812; continue; }
              r1[3] = r11;
              r14 = H.scope(r11);
              r1[2] = r14;
              r14[0] = r10;
              r14[1] = r10;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r14[5] = r10;
              r14[6] = r10;
              r14[7] = r10;
              r15 = r11[5];
              r16 = Reflect.apply(r15, r10, []);
              r14[0] = r16;
              r1[5] = r5;
              r14 = r11[3];
              r14 = r14.default;
              r15 = r14.fs;
              r14 = r15.ls;
              r15 = Reflect.apply(r14, r15, [r16]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 812:
              handler = 840;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 831:
              handler = 840;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 840:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r12 === r14) { block = 879; continue; }
              if (r5 === r14) { block = 870; continue; }
              r1[6] = r13;
              block = 57; continue;
            case 870:
              handler = -1;
              r1[6] = r5;
              block = 57; continue;
            case 879:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 888:
              handler = -1;
              if (r3 === r5) { block = 920; continue; }
              if (r3 === r4) { block = 908; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 908:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 920:
              handler = -1;
              throw r0;
            case 922:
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

  // F31897 · ?anon_0_
  function make31897(env) {
    return H.capture(function fn31897() {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1212; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r16 = 5;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = 4;
              r11 = globalThis;
              r10 = ".resume.json";
              r9 = "";
              r8 = 6;
              if (r17 === r7) { block = 1178; continue; }
            case 70:
              handler = 1117;
              r2 = r4;
              r1[11] = r4;
              r17 = r1[10];
              if (r15 === r17) { block = 1003; continue; }
              if (r5 === r17) { block = 613; continue; }
              if (r4 === r17) { block = 593; continue; }
              if (r7 === r17) { block = 580; continue; }
              if (r12 === r17) { block = 230; continue; }
              if (r16 === r17) { block = 210; continue; }
              if (r3 === r5) { block = 201; continue; }
              if (r3 === r4) { block = 171; continue; }
              r18 = r1[6];
              r19 = r18[1];
              r17 = r18[4];
              r17 = r17.size;
              r17 = r19 - r17;
              r18[1] = r17;
              r17 = r18[3];
              r17 = r17 + r5;
              r18[3] = r17;
              r1[9] = r5;
              block = 584; continue;
            case 171:
              handler = 1117;
              r1[9] = r15;
              r17 = r1[0];
              H.close(r17, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 201:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 210:
              handler = 1117;
              r17 = r1[8];
              r6 = r17;
              r1[9] = r4;
              r18 = r1[2];
              H.close(r18, true);
              throw r17;
            case 230:
              handler = 1117;
              if (r3 === r5) { block = 571; continue; }
              if (r3 === r4) { block = 541; continue; }
              r17 = r1[7];
              r17 = r17[4];
              r1[3] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[3] = r18;
              r1[2] = r17;
            case 270:
              handler = 1117;
              r18 = r1[3];
              r17 = r1[2];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[2] = r17;
              if (r17 === r13) { block = 471; continue; }
              r1[9] = r7;
              r1[4] = r18;
              r17 = r18;
              r19 = H.begin(r17);
              r1[4] = r17;
              r1[5] = r13;
              r18 = r19;
              step = H.next(r18); if (step) { r17 = step.value; } else { r18 = r17 = void 0; };
              r21 = r18;
              r18 = r21 === r13;
              if (r18) { block = 336; continue; }
              r1[5] = r17;
            case 336:
              handler = 1117;
              r19 = r1[6];
              r17 = r1[5];
              r19[5] = r17;
              r1[5] = r13;
              r17 = r21;
              if (r18) { block = 392; continue; }
              r20 = r1[4];
              r19 = r21;
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r20 = r19 === r13;
              r18 = r20;
              r17 = r19;
              if (r20) { block = 392; continue; }
              r1[5] = r21;
              r18 = r20;
              r17 = r19;
            case 392:
              handler = 1117;
              r20 = r1[6];
              r19 = r1[5];
              r20[6] = r19;
              if (r18) { block = 410; continue; }
              H.close(r17, false);
            case 410:
              handler = 1117;
              r17 = r1[6];
              r18 = r17[6];
              r18 = r18.path;
              r17 = r17[4];
              r17 = r17.path;
              if (!(r18 === r17)) { block = 462; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r19 = r18[4];
              r18 = r19.delete;
              r17 = r17[5];
              r17 = Reflect.apply(r18, r19, [r17]);
            case 462:
              handler = 1117;
              r1[9] = r4;
              block = 270; continue;
            case 471:
              handler = 1117;
              r17 = r1[6];
              r18 = r1[7];
              r18 = r18[10];
              r17 = r17[4];
              r19 = r17.path;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r9, [r19, r10]);
              r18 = Reflect.apply(r18, r13, [r17]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 541:
              handler = 1117;
              r1[9] = r15;
              r17 = r1[0];
              H.close(r17, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 571:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 580:
              handler = 1117;
              r1[9] = r5;
            case 584:
              handler = 1117;
              r1[9] = r15;
              block = 771; continue;
            case 593:
              handler = 1117;
              r17 = r1[8];
              r6 = r17;
              r1[9] = r15;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 613:
              handler = 1117;
              if (r3 === r5) { block = 994; continue; }
              if (r3 === r4) { block = 975; continue; }
              r17 = r1[6];
              r17[0] = r0;
              r17 = r17[0];
              r17 = r17.length;
              if (r17 === r15) { block = 956; continue; }
              r18 = r1[6];
              r17 = r1[7];
              r21 = r18[0];
              r20 = r21.reduce;
              r19 = make36613(r13);
              r19 = Reflect.apply(r20, r21, [r19, r15]);
              r18[1] = r19;
              r18 = r18[1];
              r17 = r17[23];
              if (r18 <= r17) { block = 937; continue; }
              r17 = r1[6];
              r20 = r17[0];
              r19 = r20.filter;
              r18 = r17.p;
              r18 = make36614(r18);
              r20 = Reflect.apply(r19, r20, [r18]);
              r19 = r20.sort;
              r18 = make36615(r13);
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[2] = r18;
              r17[3] = r15;
              r17 = r17[2];
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 771:
              handler = 1117;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r1[0] = r17;
              if (r17 === r13) { block = 918; continue; }
              r18 = r1[6];
              r17 = r1[7];
              r1[9] = r5;
              r18[4] = r19;
              r18 = r18[1];
              r17 = r17[23];
              if (r18 <= r17) { block = 907; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r20 = r17[3];
              r19 = r18[26];
              if (r20 >= r19) { block = 907; continue; }
              r1[9] = r4;
              r18 = r18[3];
              r18 = r18.default;
              r19 = r18.fs;
              r18 = r19.unlink;
              r17 = r17[4];
              r17 = r17.path;
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[10] = r12;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 907:
              handler = 1117;
              r1[9] = r15;
              r17 = r1[0];
              H.close(r17, false);
            case 918:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 937:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 956:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 975:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 994:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1003:
              handler = 1117;
              if (r3 === r5) { block = 1108; continue; }
              if (r3 === r4) { block = 1089; continue; }
              r1[7] = r14;
              r17 = H.scope(r14);
              r1[6] = r17;
              r17[0] = r13;
              r17[1] = r13;
              r17[2] = r13;
              r17[3] = r13;
              r17[4] = r13;
              r17[5] = r13;
              r17[6] = r13;
              r17 = r14[28];
              r18 = Reflect.apply(r17, r13, []);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1089:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1108:
              handler = 1117;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1117:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[8] = r17;
              r17 = r1[9];
              if (r15 === r17) { block = 1169; continue; }
              if (r5 === r17) { block = 1160; continue; }
              if (r4 === r17) { block = 1151; continue; }
              r1[10] = r16;
              block = 70; continue;
            case 1151:
              handler = -1;
              r1[10] = r7;
              block = 70; continue;
            case 1160:
              handler = -1;
              r1[10] = r4;
              block = 70; continue;
            case 1169:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1178:
              handler = -1;
              if (r3 === r5) { block = 1210; continue; }
              if (r3 === r4) { block = 1198; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1198:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1210:
              handler = -1;
              throw r0;
            case 1212:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F36611
  function make36611(env) {
    return H.capture(function fn36611(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = r4.endsWith;
      r2 = ".tmp";
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = !r2;
      if (!(r2)) {
        r3 = r4.endsWith;
        r2 = ".resume.json";
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F36612
  function make36612(env) {
    return H.capture(function fn36612() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38292(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38293(scope);
    }, env);
  }

  // F36613
  function make36613(env) {
    return H.capture(function fn36613(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F36614
  function make36614(env) {
    return H.capture(function fn36614(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r4 = r3.at;
      r0 = 0;
      r1 = r4 > r0;
      if (r1) {
        r4 = env;
        r5 = r4[6];
        r4 = r5.has;
        r3 = r3.path;
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  // F36615
  function make36615(env) {
    return H.capture(function fn36615(arg1, arg2) {
      const get_at = arg1.at;
      const get_at2 = arg2.at;
      return get_at - get_at2;
    }, env);
  }

  // F38292
  function make38292(env) {
    return H.capture(function fn38292(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38911(scope));
    }, env);
  }

  // F38293
  function make38293(env) {
    return H.capture(function fn38293(arg1) {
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

  // F38911 · ?anon_0_
  function make38911(env) {
    return H.capture(function fn38911(arg1) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 682; continue; }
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
              if (r6 === r7) { block = 648; continue; }
            case 71:
              handler = 620;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r16 === r6) { block = 469; continue; }
              if (r5 === r6) { block = 450; continue; }
              if (r4 === r6) { block = 146; continue; }
              if (r3 === r5) { block = 137; continue; }
              r17 = r0;
              if (!(r3 === r4)) { block = 260; continue; }
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 137:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 146:
              handler = 620;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 418; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r18 = r6[1];
              if (r18) { block = 194; continue; }
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              return r18;
            case 194:
              handler = 620;
              r6 = r6[1];
              r6 = r6.type;
              if (r6 === r8) { block = 366; continue; }
              r6 = r1[1];
              r19 = H.globalValue("Number");
              r18 = r19.isFinite;
              r6 = r6[1];
              r6 = r6.size;
              r18 = Reflect.apply(r18, r19, [r6]);
              r6 = 0;
              if (!r18) { block = 257; continue; }
              r18 = r1[1];
              r18 = r18[1];
              r6 = r18.size;
            case 257:
              handler = 620;
              r17 = r6;
            case 260:
              handler = 620;
              r6 = r1[1];
              r6[2] = r17;
              r17 = {path: null, size: null, at: null};
              r18 = r6[0];
              r17.path = r18;
              r18 = r6[2];
              r17.size = r18;
              r19 = H.globalValue("Number");
              r18 = r19.isFinite;
              r6 = r6[1];
              r6 = r6.lastModified;
              r18 = Reflect.apply(r18, r19, [r6]);
              r6 = 0;
              if (!r18) { block = 339; continue; }
              r18 = r1[1];
              r18 = r18[1];
              r6 = r18.lastModified;
            case 339:
              handler = 620;
              r17.at = r6;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 366:
              handler = 620;
              r6 = r1[1];
              r17 = r1[2];
              r17 = r17.p.p;
              r17 = r17[20];
              r6 = r6[0];
              r17 = Reflect.apply(r17, r14, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 418:
              handler = 620;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 441:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 450:
              handler = 620;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 469:
              handler = 620;
              if (r3 === r5) { block = 611; continue; }
              if (r3 === r4) { block = 592; continue; }
              r1[2] = r15;
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r14;
              r6[1] = r14;
              r6[2] = r14;
              r18 = r13[0];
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
            case 592:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 611:
              handler = 620;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 620:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 639; continue; }
              r1[4] = r5;
              block = 71; continue;
            case 639:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 648:
              handler = -1;
              if (r3 === r5) { block = 680; continue; }
              if (r3 === r4) { block = 668; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 668:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 680:
              handler = -1;
              throw r0;
            case 682:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  return make1532(void 0);
};
