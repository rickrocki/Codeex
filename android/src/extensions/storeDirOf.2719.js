// Metro 2719 · storeDirOf
module.exports = function(H) {
  // F2720
  function make2720(env) {
    return H.capture(function module2719(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_storeDirOf = make18084(scope);
      scope[4] = fn_storeDirOf;
      const fn_utf8Bytes = make18087(void 0);
      scope[8] = fn_utf8Bytes;
      scope[9] = make18088(scope);
      scope[10] = make18089(scope);
      scope[11] = make18091(scope);
      const fn_listStoreKeys = make18092(scope);
      scope[12] = fn_listStoreKeys;
      scope[13] = make18093(scope);
      const fn_storeUsage = make18094(scope);
      scope[14] = fn_storeUsage;
      scope[15] = make18095(scope);
      scope[16] = make18097(scope);
      scope[17] = make18099(scope);
      scope[18] = make18101(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.STORE_KEY_LIMIT = void 0;
      exports.STORE_TOTAL_LIMIT = void 0;
      exports.STORE_VALUE_LIMIT = void 0;
      exports.clearStore = make18100(scope);
      exports.listStoreKeys = fn_listStoreKeys;
      exports.normalizeStoreKey = make18085(scope);
      exports.readStoreValue = make18090(scope);
      exports.removeStoreValue = make18098(scope);
      exports.storeDirOf = fn_storeDirOf;
      exports.storeUsage = fn_storeUsage;
      exports.utf8Bytes = fn_utf8Bytes;
      exports.valueTooLarge = make18086(scope);
      exports.writeStoreValue = make18096(scope);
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
      exports.STORE_VALUE_LIMIT = 1048576;
      scope[5] = 1048576;
      exports.STORE_TOTAL_LIMIT = 16777216;
      scope[6] = 16777216;
      exports.STORE_KEY_LIMIT = 128;
      const value8 = new RegExp("^[A-Za-z0-9._-]{1,128}$", "");
      scope[7] = value8;
      return void 0;
    }, env);
  }

  // F18084 · storeDirOf
  function make18084(env) {
    return H.capture(function storeDirOf(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_EXTENSIONS_ROOT = value4.EXTENSIONS_ROOT;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value5 = global_encodeURIComponent(arg1);
      const value6 = value2[3];
      const value7 = value(value6);
      const get_STORE_DIR_NAME = value7.STORE_DIR_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_EXTENSIONS_ROOT, "/", value5, "/", get_STORE_DIR_NAME]);
    }, env);
  }

  // F18085 · normalizeStoreKey
  function make18085(env) {
    return H.capture(function normalizeStoreKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = env;
        r1 = r3.trim;
        r1 = Reflect.apply(r1, r3, []);
        r3 = r2[7];
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r1]);
        if (!(r2)) {
          r0 = null;
          return r0;
        }
        r2 = ".";
        if (!(r1 === r2)) {
          r2 = "..";
          if (!(r1 === r2)) {
            return r1;
          }
        }
        r0 = null;
        return r0;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F18086 · valueTooLarge
  function make18086(env) {
    return H.capture(function valueTooLarge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = arg1;
            r20 = r21.length;
            r9 = 0;
            r19 = r9 < r20;
            r6 = 1;
            r10 = 2;
            r11 = 4;
            r8 = 3;
            r12 = 57343;
            r13 = 56320;
            r14 = 56319;
            r15 = 55296;
            r16 = 2048;
            r17 = 128;
            r2 = 0;
            r3 = 0;
            if (!r19) { block = 196; continue; }
          case 69:
            r20 = r21.charCodeAt;
            r20 = Reflect.apply(r20, r21, [r2]);
            r4 = r2;
            r5 = r3;
            if (r20 < r17) { block = 170; continue; }
            if (r20 < r16) { block = 161; continue; }
            if (!(r20 >= r15)) { block = 115; continue; }
            if (!(r20 <= r14)) { block = 115; continue; }
            r7 = r4 + r6;
            r20 = r21.length;
            if (r7 < r20) { block = 124; continue; }
          case 115:
            r0 = r5 + r8;
            r1 = r4;
            block = 177; continue;
          case 124:
            r20 = r21.charCodeAt;
            r20 = Reflect.apply(r20, r21, [r7]);
            if (!(r20 >= r13)) { block = 143; continue; }
            if (r20 <= r12) { block = 152; continue; }
          case 143:
            r0 = r5 + r8;
            r1 = r4;
            block = 177; continue;
          case 152:
            r0 = r5 + r11;
            r1 = r7;
            block = 177; continue;
          case 161:
            r0 = r5 + r10;
            r1 = r4;
            block = 177; continue;
          case 170:
            r0 = r5 + r6;
            r1 = r4;
          case 177:
            r2 = r1 + r6;
            r20 = r21.length;
            r3 = r0;
            r9 = r3;
            if (r2 < r20) { block = 69; continue; }
          case 196:
            r20 = env;
            r19 = r20[5];
            r19 = r9 > r19;
            return r19;
        }
      }
    }, env);
  }

  // F18087 · utf8Bytes
  function make18087(env) {
    return H.capture(function utf8Bytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = arg1;
            r20 = r21.length;
            r9 = 0;
            r19 = r9 < r20;
            r6 = 1;
            r10 = 2;
            r11 = 4;
            r8 = 3;
            r12 = 57343;
            r13 = 56320;
            r14 = 56319;
            r15 = 55296;
            r16 = 2048;
            r17 = 128;
            r2 = 0;
            r3 = 0;
            if (!r19) { block = 196; continue; }
          case 69:
            r20 = r21.charCodeAt;
            r20 = Reflect.apply(r20, r21, [r2]);
            r4 = r2;
            r5 = r3;
            if (r20 < r17) { block = 170; continue; }
            if (r20 < r16) { block = 161; continue; }
            if (!(r20 >= r15)) { block = 115; continue; }
            if (!(r20 <= r14)) { block = 115; continue; }
            r7 = r4 + r6;
            r20 = r21.length;
            if (r7 < r20) { block = 124; continue; }
          case 115:
            r0 = r5 + r8;
            r1 = r4;
            block = 177; continue;
          case 124:
            r20 = r21.charCodeAt;
            r20 = Reflect.apply(r20, r21, [r7]);
            if (!(r20 >= r13)) { block = 143; continue; }
            if (r20 <= r12) { block = 152; continue; }
          case 143:
            r0 = r5 + r8;
            r1 = r4;
            block = 177; continue;
          case 152:
            r0 = r5 + r11;
            r1 = r7;
            block = 177; continue;
          case 161:
            r0 = r5 + r10;
            r1 = r4;
            block = 177; continue;
          case 170:
            r0 = r5 + r6;
            r1 = r4;
          case 177:
            r2 = r1 + r6;
            r20 = r21.length;
            r3 = r0;
            r9 = r3;
            if (r2 < r20) { block = 69; continue; }
          case 196:
            return r9;
        }
      }
    }, env);
  }

  // F18088 · keyPathOf
  function make18088(env) {
    return H.capture(function keyPathOf(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_EXTENSIONS_ROOT = value4.EXTENSIONS_ROOT;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value5 = global_encodeURIComponent(arg1);
      const value6 = value2[3];
      const value7 = value(value6);
      const get_STORE_DIR_NAME = value7.STORE_DIR_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "", [get_EXTENSIONS_ROOT, "/", value5, "/", get_STORE_DIR_NAME]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      return Reflect.apply(get_concat2, "", [value8, "/", arg2]);
    }, env);
  }

  // F18089 · stagingPathOf
  function make18089(env) {
    return H.capture(function stagingPathOf(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_EXTENSIONS_ROOT = value4.EXTENSIONS_ROOT;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value5 = global_encodeURIComponent(arg1);
      const value6 = value2[3];
      const value7 = value(value6);
      const get_STORE_DIR_NAME = value7.STORE_DIR_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value8 = Reflect.apply(get_concat, "", [get_EXTENSIONS_ROOT, "/", value5, "/", get_STORE_DIR_NAME]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      return Reflect.apply(get_concat2, "", [value8, "/.staging-", arg2]);
    }, env);
  }

  // F18090 · readStoreValue
  function make18090(env) {
    return H.capture(function readStoreValue(arg1, arg2) {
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

  // F18091 · _readStoreValue
  function make18091(env) {
    return H.capture(function _readStoreValue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28653(r4);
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

  // F18092 · listStoreKeys
  function make18092(env) {
    return H.capture(function listStoreKeys(arg1) {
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

  // F18093 · _listStoreKeys
  function make18093(env) {
    return H.capture(function _listStoreKeys() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28654(r4);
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

  // F18094 · storeUsage
  function make18094(env) {
    return H.capture(function storeUsage(arg1) {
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

  // F18095 · _storeUsage
  function make18095(env) {
    return H.capture(function _storeUsage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28655(r4);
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

  // F18096 · writeStoreValue
  function make18096(env) {
    return H.capture(function writeStoreValue(arg1, arg2, arg3) {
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

  // F18097 · _writeStoreValue
  function make18097(env) {
    return H.capture(function _writeStoreValue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28656(r4);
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

  // F18098 · removeStoreValue
  function make18098(env) {
    return H.capture(function removeStoreValue(arg1, arg2) {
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

  // F18099 · _removeStoreValue
  function make18099(env) {
    return H.capture(function _removeStoreValue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28657(r4);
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

  // F18100 · clearStore
  function make18100(env) {
    return H.capture(function clearStore(arg1) {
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

  // F18101 · _clearStore
  function make18101(env) {
    return H.capture(function _clearStore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28658(r4);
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

  // F28653
  function make28653(env) {
    return H.capture(function fn28653(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make34924(scope));
    }, env);
  }

  // F28654
  function make28654(env) {
    return H.capture(function fn28654(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make34925(scope));
    }, env);
  }

  // F28655
  function make28655(env) {
    return H.capture(function fn28655(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34926(scope));
    }, env);
  }

  // F28656
  function make28656(env) {
    return H.capture(function fn28656(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make34927(scope));
    }, env);
  }

  // F28657
  function make28657(env) {
    return H.capture(function fn28657(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make34928(scope));
    }, env);
  }

  // F28658
  function make28658(env) {
    return H.capture(function fn28658(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make34929(scope));
    }, env);
  }

  // F34924 · ?anon_0_
  function make34924(env) {
    return H.capture(function fn34924(arg1, arg2) {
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
              if (r0 === r4) { block = 487; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = "utf8";
              if (r6 === r7) { block = 453; continue; }
            case 55:
              handler = 425;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r11 === r6) { block = 293; continue; }
              if (r5 === r6) { block = 274; continue; }
              if (r4 === r6) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 115; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 115:
              handler = 425;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 138:
              handler = 425;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 147:
              handler = 425;
              if (r3 === r5) { block = 265; continue; }
              if (r3 === r4) { block = 242; continue; }
              if (r0) { block = 177; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 177:
              handler = 425;
              r6 = r1[2];
              r12 = r1[3];
              r12 = r12[3];
              r12 = r12.default;
              r13 = r12.fs;
              r12 = r13.readFile;
              r6 = r6[0];
              r12 = Reflect.apply(r12, r13, [r6, r8]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 242:
              handler = 425;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 265:
              handler = 425;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 274:
              handler = 425;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 293:
              handler = 425;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 397; continue; }
              r1[3] = r10;
              r6 = H.scope(null);
              r1[2] = r6;
              r14 = r1[0];
              r13 = r1[1];
              r6[0] = r9;
              r1[4] = r5;
              r12 = r10[9];
              r13 = Reflect.apply(r12, r9, [r14, r13]);
              r6[0] = r13;
              r6 = r10[3];
              r6 = r6.default;
              r12 = r6.fs;
              r6 = r12.exists;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 397:
              handler = 425;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 416:
              handler = 425;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 425:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 444; continue; }
              r1[5] = r5;
              block = 55; continue;
            case 444:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 453:
              handler = -1;
              if (r3 === r5) { block = 485; continue; }
              if (r3 === r4) { block = 473; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 473:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 485:
              handler = -1;
              throw r0;
            case 487:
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

  // F34925 · ?anon_0_
  function make34925(env) {
    return H.capture(function fn34925(arg1) {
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
              if (r0 === r4) { block = 378; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 344; continue; }
            case 49:
              handler = 316;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 197; continue; }
              if (r5 === r6) { block = 170; continue; }
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 138; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r12 = r6[0];
              r11 = r12.filter;
              r6 = make37785(r8);
              r11 = Reflect.apply(r11, r12, [r6]);
              r6 = r11.sort;
              r11 = Reflect.apply(r6, r11, []);
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 138:
              handler = 316;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 161:
              handler = 316;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 170:
              handler = 316;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 197:
              handler = 316;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 288; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r13 = r1[0];
              r6[0] = r8;
              r1[3] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r12 = r6.fs;
              r11 = r12.ls;
              r6 = r9[4];
              r6 = Reflect.apply(r6, r8, [r13]);
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 288:
              handler = 316;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 307:
              handler = 316;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 316:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 335; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 335:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 344:
              handler = -1;
              if (r3 === r5) { block = 376; continue; }
              if (r3 === r4) { block = 364; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 364:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 376:
              handler = -1;
              throw r0;
            case 378:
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

  // F34926 · ?anon_0_
  function make34926(env) {
    return H.capture(function fn34926(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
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
              if (r0 === r4) { block = 686; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = 4;
              r9 = globalThis;
              r8 = null;
              if (r14 === r7) { block = 652; continue; }
            case 56:
              handler = 604;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 490; continue; }
              if (r5 === r14) { block = 281; continue; }
              if (r4 === r14) { block = 261; continue; }
              if (r7 === r14) { block = 251; continue; }
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 212; continue; }
              r14 = r1[3];
              r14[4] = r0;
              r16 = H.globalValue("Number");
              r14 = r14[4];
              r17 = r14 == r8;
              r15 = void 0;
              if (r17) { block = 138; continue; }
              r15 = r14.size;
            case 138:
              handler = 604;
              r14 = r1[3];
              r15 = Reflect.apply(r16, r11, [r15]);
              r14[5] = r15;
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r14 = r14[5];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (!r14) { block = 206; continue; }
              r14 = r1[3];
              r14 = r14[5];
              if (!(r14 > r13)) { block = 206; continue; }
              r15 = r1[3];
              r16 = r15[2];
              r14 = r15[5];
              r14 = r16 + r14;
              r15[2] = r14;
            case 206:
              handler = 604;
              r1[6] = r5;
              block = 255; continue;
            case 212:
              handler = 604;
              r1[6] = r13;
              r14 = r1[1];
              H.close(r14, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 242:
              handler = 604;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 251:
              handler = 604;
              r1[6] = r5;
            case 255:
              handler = 604;
              r1[6] = r13;
              block = 329; continue;
            case 261:
              handler = 604;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 281:
              handler = 604;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 462; continue; }
              r14 = r1[3];
              r14[1] = r0;
              r14[2] = r13;
              r14 = r14[1];
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 329:
              handler = 604;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[1] = r14;
              if (r14 === r11) { block = 435; continue; }
              r14 = r1[3];
              r14[3] = r15;
              r17 = r1[4];
              r1[6] = r4;
              r15 = r17[3];
              r15 = r15.default;
              r16 = r15.fs;
              r15 = r16.stat;
              r18 = r17[9];
              r17 = r14[0];
              r14 = r14[3];
              r14 = Reflect.apply(r18, r11, [r17, r14]);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 435:
              handler = 604;
              r14 = r1[3];
              r15 = r14[2];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 462:
              handler = 604;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 481:
              handler = 604;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 490:
              handler = 604;
              if (r3 === r5) { block = 595; continue; }
              if (r3 === r4) { block = 576; continue; }
              r1[4] = r12;
              r14 = H.scope(null);
              r1[3] = r14;
              r15 = r1[0];
              r14[0] = r15;
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r14[4] = r11;
              r14[5] = r11;
              r14 = r12[12];
              r15 = Reflect.apply(r14, r11, [r15]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 576:
              handler = 604;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 595:
              handler = 604;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 604:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 643; continue; }
              if (r5 === r14) { block = 634; continue; }
              r1[7] = r7;
              block = 56; continue;
            case 634:
              handler = -1;
              r1[7] = r4;
              block = 56; continue;
            case 643:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 652:
              handler = -1;
              if (r3 === r5) { block = 684; continue; }
              if (r3 === r4) { block = 672; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 672:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 684:
              handler = -1;
              throw r0;
            case 686:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34927 · ?anon_0_
  function make34927(env) {
    return H.capture(function fn34927(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1377; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 4;
              r19 = 0;
              r18 = globalThis;
              r17 = " > ";
              r16 = "";
              r15 = void 0;
              r14 = env.p;
              r13 = 200;
              r12 = null;
              r11 = 5;
              r10 = "utf8";
              r9 = 6;
              r8 = 7;
              if (r21 === r7) { block = 1343; continue; }
            case 84:
              handler = 1295;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r19 === r21) { block = 1039; continue; }
              if (r5 === r21) { block = 923; continue; }
              if (r4 === r21) { block = 835; continue; }
              if (r7 === r21) { block = 705; continue; }
              if (r20 === r21) { block = 486; continue; }
              if (r11 === r21) { block = 345; continue; }
              if (r9 === r21) { block = 222; continue; }
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 190; continue; }
              r21 = r1[4];
              r22 = {ok: true, bytes: null};
              r21 = r21[3];
              r22.bytes = r21;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 190:
              handler = 1295;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 213:
              handler = 1295;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 222:
              handler = 1295;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 313; continue; }
              r21 = r1[4];
              r25 = r1[5];
              r22 = r25[3];
              r22 = r22.default;
              r24 = r22.fs;
              r23 = r24.mv;
              r22 = r21[8];
              r26 = r25[9];
              r25 = r21[0];
              r21 = r21[1];
              r21 = Reflect.apply(r26, r15, [r25, r21]);
              r22 = Reflect.apply(r23, r24, [r22, r21]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 313:
              handler = 1295;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 336:
              handler = 1295;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 345:
              handler = 1295;
              if (r3 === r5) { block = 477; continue; }
              if (r3 === r4) { block = 454; continue; }
              r21 = r1[4];
              r21[6] = r0;
              r23 = H.globalValue("Number");
              r21 = r21[6];
              r24 = r21 == r12;
              r22 = void 0;
              if (r24) { block = 388; continue; }
              r22 = r21.size;
            case 388:
              handler = 1295;
              r21 = r1[4];
              r22 = Reflect.apply(r23, r15, [r22]);
              r21[7] = r22;
              r23 = H.globalValue("Number");
              r22 = r23.isFinite;
              r21 = r21[7];
              r21 = Reflect.apply(r22, r23, [r21]);
              if (!r21) { block = 448; continue; }
              r21 = r1[4];
              r21 = r21[7];
              if (!(r21 > r19)) { block = 448; continue; }
              r22 = r1[4];
              r21 = r22[7];
              r22[5] = r21;
            case 448:
              handler = 1295;
              r1[7] = r5;
              block = 490; continue;
            case 454:
              handler = 1295;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 477:
              handler = 1295;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 486:
              handler = 1295;
              r1[7] = r5;
            case 490:
              handler = 1295;
              r22 = r1[4];
              r21 = r1[5];
              r24 = r22[4];
              r23 = r22[5];
              r23 = r24 - r23;
              r22 = r22[3];
              r22 = r23 + r22;
              r21 = r21[6];
              if (r22 > r21) { block = 618; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r25 = r22[10];
              r24 = r21[0];
              r23 = r21[1];
              r23 = Reflect.apply(r25, r15, [r24, r23]);
              r21[8] = r23;
              r22 = r22[3];
              r22 = r22.default;
              r24 = r22.fs;
              r23 = r24.writeFile;
              r22 = r21[8];
              r21 = r21[2];
              r22 = Reflect.apply(r23, r24, [r22, r21, r10]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 618:
              handler = 1295;
              r23 = r1[4];
              r21 = r1[5];
              r22 = {ok: false, code: "store-full", message: null};
              r25 = r23[4];
              r24 = r23[5];
              r24 = r25 - r24;
              r23 = r23[3];
              r24 = r24 + r23;
              r23 = r21[6];
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r16, [r24, r17, r23]);
              r22.message = r21;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 705:
              handler = 1295;
              if (r3 === r5) { block = 826; continue; }
              if (r3 === r4) { block = 803; continue; }
              r21 = r1[4];
              r21[4] = r0;
              r21[5] = r19;
              r24 = r1[5];
              r1[7] = r4;
              r22 = r24[3];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.stat;
              r25 = r24[9];
              r24 = r21[0];
              r21 = r21[1];
              r21 = Reflect.apply(r25, r15, [r24, r21]);
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 803:
              handler = 1295;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 826:
              handler = 1295;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 835:
              handler = 1295;
              if (r3 === r5) { block = 914; continue; }
              if (r3 === r4) { block = 891; continue; }
              r21 = r1[4];
              r22 = r1[5];
              r22 = r22[14];
              r21 = r21[0];
              r22 = Reflect.apply(r22, r15, [r21]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 891:
              handler = 1295;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 914:
              handler = 1295;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 923:
              handler = 1295;
              r21 = r1[4];
              r22 = r1[6];
              r6 = r22;
              r1[7] = r19;
              r21[9] = r22;
              r23 = H.globalValue("String");
              r22 = r21[9];
              r24 = r22 == r12;
              r21 = void 0;
              if (r24) { block = 966; continue; }
              r21 = r22.message;
            case 966:
              handler = 1295;
              r1[3] = r21;
              if (!(r21 == r12)) { block = 986; continue; }
              r21 = r1[4];
              r21 = r21[9];
              r1[3] = r21;
            case 986:
              handler = 1295;
              r22 = {ok: false, code: "store-write-failed", message: null};
              r21 = r1[3];
              r23 = Reflect.apply(r23, r15, [r21]);
              r21 = r23.slice;
              r21 = Reflect.apply(r21, r23, [r19, r13]);
              r22.message = r21;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 1039:
              handler = 1295;
              if (r3 === r5) { block = 1286; continue; }
              if (r3 === r4) { block = 1267; continue; }
              r1[5] = r14;
              r21 = H.scope(null);
              r1[4] = r21;
              r22 = r1[0];
              r21[0] = r22;
              r23 = r1[1];
              r21[1] = r23;
              r24 = r1[2];
              r21[2] = r24;
              r21[3] = r15;
              r21[4] = r15;
              r21[5] = r15;
              r21[6] = r15;
              r21[7] = r15;
              r21[8] = r15;
              r23 = r14[8];
              r24 = Reflect.apply(r23, r15, [r24]);
              r21[3] = r24;
              r23 = r14[5];
              if (r24 > r23) { block = 1216; continue; }
              r1[7] = r5;
              r21 = r14[4];
              r25 = Reflect.apply(r21, r15, [r22]);
              r21 = r14[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.mkdir;
              r25 = Reflect.apply(r21, r22, [r25]);
              r22 = r25.catch;
              r21 = make37786(r15);
              r22 = Reflect.apply(r22, r25, [r21]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1216:
              handler = 1295;
              r22 = {ok: false, code: "store-value-too-large", message: null};
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r16, [r24, r17, r23]);
              r22.message = r21;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 1267:
              handler = 1295;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1286:
              handler = 1295;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1295:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[7];
              if (r19 === r21) { block = 1334; continue; }
              if (r5 === r21) { block = 1325; continue; }
              r1[8] = r20;
              block = 84; continue;
            case 1325:
              handler = -1;
              r1[8] = r5;
              block = 84; continue;
            case 1334:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1343:
              handler = -1;
              if (r3 === r5) { block = 1375; continue; }
              if (r3 === r4) { block = 1363; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1363:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1375:
              handler = -1;
              throw r0;
            case 1377:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34928 · ?anon_0_
  function make34928(env) {
    return H.capture(function fn34928(arg1, arg2) {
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
              if (r0 === r4) { block = 484; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 450; continue; }
            case 49:
              handler = 422;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r10 === r6) { block = 290; continue; }
              if (r5 === r6) { block = 267; continue; }
              if (r4 === r6) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 105; continue; }
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 105:
              handler = 422;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 128:
              handler = 422;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 137:
              handler = 422;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 235; continue; }
              if (r0) { block = 171; continue; }
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 171:
              handler = 422;
              r6 = r1[2];
              r11 = r1[3];
              r11 = r11[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r6 = r6[0];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 235:
              handler = 422;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 422;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 267:
              handler = 422;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 290:
              handler = 422;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 394; continue; }
              r1[3] = r9;
              r6 = H.scope(null);
              r1[2] = r6;
              r13 = r1[0];
              r12 = r1[1];
              r6[0] = r8;
              r11 = r9[9];
              r12 = Reflect.apply(r11, r8, [r13, r12]);
              r6[0] = r12;
              r1[4] = r5;
              r6 = r9[3];
              r6 = r6.default;
              r11 = r6.fs;
              r6 = r11.exists;
              r11 = Reflect.apply(r6, r11, [r12]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 394:
              handler = 422;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 413:
              handler = 422;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 422:
              handler = -1;
              r6 = caught;
              r11 = r1[4];
              if (r10 === r11) { block = 441; continue; }
              r1[5] = r5;
              block = 49; continue;
            case 441:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 450:
              handler = -1;
              if (r3 === r5) { block = 482; continue; }
              if (r3 === r4) { block = 470; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 470:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 482:
              handler = -1;
              throw r0;
            case 484:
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

  // F34929 · ?anon_0_
  function make34929(env) {
    return H.capture(function fn34929(arg1) {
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
              if (r0 === r4) { block = 286; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 249; continue; }
              handler = 238;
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
              handler = 238;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 238;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 238;
              r5 = 1;
              if (r3 === r5) { block = 229; continue; }
              if (r3 === r4) { block = 210; continue; }
              r7 = env.p;
              r11 = r1[0];
              r8 = r7[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.unlink;
              r8 = r7[4];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r11]);
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.catch;
              r7 = make37787(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 210:
              handler = 238;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 229:
              handler = 238;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 238:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 249:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 272; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 272:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 284:
              handler = -1;
              throw r0;
            case 286:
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

  // F37785
  function make37785(env) {
    return H.capture(function fn37785(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = Reflect.apply(get_startsWith, arg1, ["."]);
      return !value;
    }, env);
  }

  // F37786
  function make37786(env) {
    return H.capture(function fn37786() {
      return void 0;
    }, env);
  }

  // F37787
  function make37787(env) {
    return H.capture(function fn37787() {
      return void 0;
    }, env);
  }

  return make2720(void 0);
};
