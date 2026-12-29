// Metro 1490 · catalogKey
module.exports = function(H) {
  // F1491
  function make1491(env) {
    return H.capture(function module1490(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_catalogKey = make10717(scope);
      scope[7] = fn_catalogKey;
      scope[8] = make10718(scope);
      scope[9] = make10719(scope);
      const fn_readCatalog = make10720(scope);
      scope[10] = fn_readCatalog;
      scope[11] = make10721(scope);
      scope[12] = make10722(scope);
      scope[13] = make10724(scope);
      scope[14] = make10726(scope);
      scope[15] = make10728(scope);
      scope[16] = make10731(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.catalogCacheBytes = make10729(scope);
      exports.catalogKey = fn_catalogKey;
      exports.clearAllCatalogs = make10730(scope);
      exports.clearCatalogs = make10727(scope);
      exports.forgetCatalog = make10725(scope);
      exports.loadCatalog = make10723(scope);
      exports.readCatalog = fn_readCatalog;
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
      scope[4] = "@dsh/catalog-cache/v1";
      scope[5] = 262144;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      return void 0;
    }, env);
  }

  // F10717 · catalogKey
  function make10717(env) {
    return H.capture(function catalogKey(arg1, arg2) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "/", value6, "/", arg2]);
    }, env);
  }

  // F10718 · parse
  function make10718(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r1 = void 0;
              r2 = void 0;
              handler = 296;
              r7 = arg1;
              if (!r7) { block = 292; continue; }
              r0 = env;
              r5 = r7.length;
              r3 = r0[5];
              if (r5 > r3) { block = 292; continue; }
              r5 = globalThis;
              r6 = H.globalValue("JSON");
              r3 = r6.parse;
              r7 = Reflect.apply(r3, r6, [r7]);
              r1 = r7;
              r3 = r0[0];
              r0 = r0[1];
              r6 = r0[3];
              r6 = Reflect.apply(r3, r4, [r6]);
              r6 = r6.isRecord;
              r6 = Reflect.apply(r6, r4, [r7]);
              if (r6) { block = 90; continue; }
              handler = -1;
              r6 = null;
              return r6;
            case 90:
              handler = 296;
              r6 = r1;
              r6 = r6.revision;
              if (!(typeof r6 === "string")) { block = 288; continue; }
              r6 = r1;
              r7 = r6.revision;
              r6 = "";
              if (r7 === r6) { block = 288; continue; }
              r6 = r1;
              r6 = r6.savedAt;
              if (!(typeof r6 === "number")) { block = 284; continue; }
              r8 = H.globalValue("Number");
              r7 = r8.isSafeInteger;
              r6 = r1;
              r6 = r6.savedAt;
              r6 = Reflect.apply(r7, r8, [r6]);
              if (!r6) { block = 284; continue; }
              r6 = r1;
              r7 = r6.savedAt;
              r6 = 0;
              if (r7 < r6) { block = 284; continue; }
              r6 = r1;
              r7 = r6.items;
              r2 = r7;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r5 = Reflect.apply(r5, r6, [r7]);
              if (r5) { block = 248; continue; }
              r0 = r0[3];
              r0 = Reflect.apply(r3, r4, [r0]);
              r3 = r0.isRecord;
              r0 = r2;
              r0 = Reflect.apply(r3, r4, [r0]);
              if (r0) { block = 248; continue; }
              handler = -1;
              r0 = null;
              return r0;
            case 248:
              handler = 296;
              r0 = {items: null, revision: null, savedAt: null};
              r0.items = r2;
              r2 = r1.revision;
              r0.revision = r2;
              r1 = r1.savedAt;
              r0.savedAt = r1;
              handler = -1;
              return r0;
            case 284:
              handler = -1;
              r0 = null;
              return r0;
            case 288:
              handler = -1;
              r0 = null;
              return r0;
            case 292:
              handler = -1;
              r0 = null;
              return r0;
            case 296:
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

  // F10719 · readCatalogMemory
  function make10719(env) {
    return H.capture(function readCatalogMemory(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = env;
      r3 = r1[6];
      r2 = r3.get;
      r8 = r1[4];
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.identitySegment;
      r1 = arg1;
      r11 = Reflect.apply(r4, r0, [r1]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = "/";
      r14 = "";
      r9 = arg2;
      r13 = r8;
      r12 = r5;
      r10 = r5;
      r1 = Reflect.apply(r6, r14, [r13, r12, r11, r10, r9]);
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = null;
      if (r2) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10720 · readCatalog
  function make10720(env) {
    return H.capture(function readCatalog(arg1, arg2) {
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

  // F10721 · _readCatalog
  function make10721(env) {
    return H.capture(function _readCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22755(r4);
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

  // F10722 · persist
  function make10722(env) {
    return H.capture(function persist(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg3;
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [value, "/", value6, "/", arg2]);
      scope[1] = value7;
      const value8 = value3[3];
      const value9 = value2(value8);
      const get_enqueueWrite = value9.enqueueWrite;
      const value10 = env[2];
      const get_default = value10.default;
      const value11 = make22756(scope);
      const value12 = get_default(value11);
      return get_enqueueWrite(value7, value12);
    }, env);
  }

  // F10723 · loadCatalog
  function make10723(env) {
    return H.capture(function loadCatalog(arg1) {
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

  // F10724 · _loadCatalog
  function make10724(env) {
    return H.capture(function _loadCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22757(r4);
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

  // F10725 · forgetCatalog
  function make10725(env) {
    return H.capture(function forgetCatalog(arg1, arg2) {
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

  // F10726 · _forgetCatalog
  function make10726(env) {
    return H.capture(function _forgetCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22758(r4);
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

  // F10727 · clearCatalogs
  function make10727(env) {
    return H.capture(function clearCatalogs(arg1) {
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

  // F10728 · _clearCatalogs
  function make10728(env) {
    return H.capture(function _clearCatalogs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22759(r4);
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

  // F10729 · catalogCacheBytes
  function make10729(env) {
    return H.capture(function catalogCacheBytes() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_bytesByPrefix = value4.bytesByPrefix;
      const value5 = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "", [value5, "/"]);
      return get_bytesByPrefix(value6);
    }, env);
  }

  // F10730 · clearAllCatalogs
  function make10730(env) {
    return H.capture(function clearAllCatalogs() {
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

  // F10731 · _clearAllCatalogs
  function make10731(env) {
    return H.capture(function _clearAllCatalogs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22760(r4);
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

  // F22755
  function make22755(env) {
    return H.capture(function fn22755(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31772(scope));
    }, env);
  }

  // F22756
  function make22756(env) {
    return H.capture(function fn22756() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31773(scope));
    }, env);
  }

  // F22757
  function make22757(env) {
    return H.capture(function fn22757(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31774(scope));
    }, env);
  }

  // F22758
  function make22758(env) {
    return H.capture(function fn22758(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31775(scope));
    }, env);
  }

  // F22759
  function make22759(env) {
    return H.capture(function fn22759(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[3] = 0;
      scope[6] = 0;
      return H.generator(make31776(scope));
    }, env);
  }

  // F22760
  function make22760(env) {
    return H.capture(function fn22760() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[3] = 0;
      scope[6] = 0;
      return H.generator(make31777(scope));
    }, env);
  }

  // F31772 · ?anon_0_
  function make31772(env) {
    return H.capture(function fn31772(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 555; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 521; continue; }
            case 49:
              handler = 493;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r10 === r6) { block = 304; continue; }
              if (r5 === r6) { block = 285; continue; }
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 253; continue; }
              r11 = r1[2];
              r6 = r1[3];
              r11 = Reflect.apply(r11, r8, [r0]);
              r6[3] = r11;
              r6 = r6[3];
              if (r6) { block = 131; continue; }
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 131:
              handler = 493;
              r6 = r1[3];
              r11 = r1[4];
              r13 = r11[9];
              r12 = r6[0];
              r11 = r6[1];
              r11 = Reflect.apply(r13, r8, [r12, r11]);
              r6[4] = r11;
              r11 = r6[4];
              r6 = r1[3];
              if (r11) { block = 226; continue; }
              r11 = r1[4];
              r14 = r11[6];
              r13 = r14.set;
              r12 = r6[2];
              r11 = r6[3];
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              r12 = r6[3];
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 226:
              handler = 493;
              r11 = r6[4];
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 253:
              handler = 493;
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 276:
              handler = 493;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 285:
              handler = 493;
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 304:
              handler = 493;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 465; continue; }
              r1[4] = r9;
              r6 = H.scope(null);
              r1[3] = r6;
              r12 = r1[0];
              r6[0] = r12;
              r11 = r1[1];
              r6[1] = r11;
              r6[2] = r8;
              r6[3] = r8;
              r6[4] = r8;
              r13 = r9[7];
              r13 = Reflect.apply(r13, r8, [r12, r11]);
              r6[2] = r13;
              r6 = r9[9];
              r11 = Reflect.apply(r6, r8, [r12, r11]);
              if (r11) { block = 446; continue; }
              r1[5] = r5;
              r6 = r9[8];
              r1[2] = r6;
              r6 = r9[3];
              r12 = r6.default;
              r6 = r12.getItem;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 446:
              handler = 493;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 465:
              handler = 493;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 484:
              handler = 493;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 493:
              handler = -1;
              r6 = caught;
              r11 = r1[5];
              if (r10 === r11) { block = 512; continue; }
              r1[6] = r5;
              block = 49; continue;
            case 512:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 521:
              handler = -1;
              if (r3 === r5) { block = 553; continue; }
              if (r3 === r4) { block = 541; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 541:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 553:
              handler = -1;
              throw r0;
            case 555:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31773 · ?anon_0_
  function make31773(env) {
    return H.capture(function fn31773() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 381; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = globalThis;
              if (r6 === r7) { block = 347; continue; }
            case 53:
              handler = 319;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 150; continue; }
              if (r5 === r6) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 99:
              handler = 319;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 118:
              handler = 319;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 127:
              handler = 319;
              r1[2] = r11;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 150:
              handler = 319;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 291; continue; }
              r12 = r9[6];
              r6 = r12.set;
              r14 = r10[1];
              r13 = r10[0];
              r6 = Reflect.apply(r6, r12, [r14, r13]);
              r1[2] = r5;
              r12 = H.globalValue("JSON");
              r6 = r12.stringify;
              r13 = Reflect.apply(r6, r12, [r13]);
              r1[2] = r11;
              r12 = r13.length;
              r6 = r9[5];
              if (r12 > r6) { block = 272; continue; }
              r6 = r9[3];
              r12 = r6.default;
              r6 = r12.setItem;
              r12 = Reflect.apply(r6, r12, [r14, r13]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 272:
              handler = 319;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 291:
              handler = 319;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 310:
              handler = 319;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 319:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 338; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 338:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 347:
              handler = -1;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 367; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 367:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 379:
              handler = -1;
              throw r0;
            case 381:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F31774 · ?anon_0_
  function make31774(env) {
    return H.capture(function fn31774(arg1) {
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
              if (r0 === r4) { block = 905; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 868; continue; }
              handler = 857;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 728; continue; }
              r5 = 1;
              if (r5 === r7) { block = 552; continue; }
              if (r4 === r7) { block = 179; continue; }
              if (r6 === r7) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r7 = r1[1];
              r8 = r7[4];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 112:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 131:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 140:
              handler = 857;
              if (r3 === r5) { block = 170; continue; }
              r10 = r0;
              if (!(r3 === r4)) { block = 256; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 170:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 179:
              handler = 857;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r7 = r7[2];
              r7 = r7.unchanged;
              if (!r7) { block = 228; continue; }
              r7 = r1[1];
              r8 = r7[1];
              if (r8) { block = 501; continue; }
            case 228:
              handler = 857;
              r8 = r1[1];
              r8 = r8[2];
              r9 = r8.unchanged;
              r8 = r1[1];
              if (r9) { block = 446; continue; }
              r10 = r8[2];
            case 256:
              handler = 857;
              r9 = r1[1];
              r9[3] = r10;
              r9 = r9[3];
              r9 = r9.unchanged;
              if (r9) { block = 415; continue; }
              r9 = r1[1];
              r10 = r1[2];
              r11 = {items: null, revision: null, savedAt: null};
              r12 = r9[3];
              r12 = r12.items;
              r11.items = r12;
              r12 = r9[3];
              r12 = r12.revision;
              r11.revision = r12;
              r12 = globalThis;
              r13 = H.globalValue("Date");
              r12 = r13.now;
              r12 = Reflect.apply(r12, r13, []);
              r11.savedAt = r12;
              r9[4] = r11;
              r13 = r10[12];
              r10 = r9[0];
              r12 = r10.session;
              r10 = r9[0];
              r11 = r10.kind;
              r10 = r9[4];
              r9 = void 0;
              r10 = Reflect.apply(r13, r9, [r12, r11, r10]);
              r9 = 4;
              r1[3] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 415:
              handler = 857;
              r9 = globalThis;
              r11 = H.globalValue("Error");
              r10 = void 0;
              r16 = "catalog unchanged without a cached copy";
              r17 = r10;
              r9 = Reflect.construct(r11, [r16]);
              r9 = H.isObject(r9) ? r9 : r10;
              throw r9;
            case 446:
              handler = 857;
              r10 = r8[0];
              r9 = r10.call;
              if (r9 === Function.prototype.call) { block = 468; continue; }
              r8 = void 0;
              r9 = Reflect.apply(r9, r10, [r8]);
              block = 474; continue;
            case 468:
              handler = 857;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, []);
            case 474:
              handler = 857;
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 501:
              handler = 857;
              r8 = r7[1];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 524:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 543:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 552:
              handler = 857;
              if (r3 === r5) { block = 719; continue; }
              if (r3 === r4) { block = 700; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (!r8) { block = 622; continue; }
              r7 = r7[0];
              r7 = r7.onCached;
              if (!r7) { block = 622; continue; }
              r7 = r1[1];
              r9 = r7[0];
              r8 = r9.onCached;
              r7 = r7[1];
              r7 = r7.items;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 622:
              handler = 857;
              r8 = r1[1];
              r9 = r8[0];
              r7 = r9.call;
              r10 = r8[1];
              r8 = void 0;
              if (!r10) { block = 658; continue; }
              r10 = r1[1];
              r10 = r10[1];
              r8 = r10.revision;
            case 658:
              handler = 857;
              if (r7 === Function.prototype.call) { block = 669; continue; }
              r7 = Reflect.apply(r7, r9, [r8]);
              block = 673; continue;
            case 669:
              handler = 857;
              r7 = Reflect.apply(r9, r8, []);
            case 673:
              handler = 857;
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 700:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 719:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 728:
              handler = 857;
              r5 = 1;
              if (r3 === r5) { block = 848; continue; }
              if (r3 === r4) { block = 829; continue; }
              r8 = env.p;
              r1[2] = r8;
              r9 = H.scope(null);
              r1[1] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r10 = void 0;
              r9[1] = r10;
              r9[2] = r10;
              r9[3] = r10;
              r9[4] = r10;
              r9 = r8[10];
              r8 = r7.session;
              r7 = r7.kind;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 829:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 848:
              handler = 857;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 857:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 868:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 903; continue; }
              if (r3 === r4) { block = 891; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 891:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 903:
              handler = -1;
              throw r0;
            case 905:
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

  // F31775 · ?anon_0_
  function make31775(env) {
    return H.capture(function fn31775(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 302; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 265; continue; }
              handler = 254;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 254;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r8 = env.p;
              r11 = r1[0];
              r10 = r1[1];
              r14 = r8[6];
              r13 = r14.delete;
              r7 = r8[7];
              r9 = void 0;
              r12 = Reflect.apply(r7, r9, [r11, r10]);
              r12 = Reflect.apply(r13, r14, [r12]);
              r12 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r12, r9, [r8]);
              r8 = r8.removeByKey;
              r7 = Reflect.apply(r7, r9, [r11, r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 226:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 245:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 254:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 265:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 300:
              handler = -1;
              throw r0;
            case 302:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F31776 · ?anon_0_
  function make31776(env) {
    return H.capture(function fn31776(arg1) {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 456; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r8 = env.p;
              if (r14 === r7) { block = 422; continue; }
            case 59:
              handler = 387;
              r2 = r4;
              r1[3] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 153; continue; }
              if (r5 === r14) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 105; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 105:
              handler = 387;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 124:
              handler = 387;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 133:
              handler = 387;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 153:
              handler = 387;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 359; continue; }
              r16 = r1[0];
              r14 = ["providers", "models", "plugins", "channels", "presets"];
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 199:
              handler = 387;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r1[1] = r14;
              if (r14 === r12) { block = 253; continue; }
              r1[6] = r5;
              r17 = r8[6];
              r15 = r17.delete;
              r14 = r8[7];
              r14 = Reflect.apply(r14, r12, [r16, r18]);
              r14 = Reflect.apply(r15, r17, [r14]);
              r1[6] = r13;
              block = 199; continue;
            case 253:
              handler = 387;
              r18 = r8[0];
              r14 = r8[1];
              r15 = r14[3];
              r15 = Reflect.apply(r18, r12, [r15]);
              r15 = r15.removeByPrefix;
              r17 = r8[4];
              r14 = r14[3];
              r14 = Reflect.apply(r18, r12, [r14]);
              r14 = r14.identitySegment;
              r20 = Reflect.apply(r14, r12, [r16]);
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r23 = r9;
              r22 = r17;
              r21 = r10;
              r19 = r10;
              r14 = Reflect.apply(r14, r23, [r22, r21, r20, r19]);
              r15 = Reflect.apply(r15, r12, [r14]);
              r1[4] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 359:
              handler = 387;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 378:
              handler = 387;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 387:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 413; continue; }
              r1[4] = r5;
              block = 59; continue;
            case 413:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 422:
              handler = -1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 442; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 442:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 454:
              handler = -1;
              throw r0;
            case 456:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31777 · ?anon_0_
  function make31777(env) {
    return H.capture(function fn31777() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 472; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r8 = env.p;
              if (r14 === r7) { block = 438; continue; }
            case 59:
              handler = 403;
              r2 = r4;
              r1[3] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 153; continue; }
              if (r5 === r14) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 105; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 105:
              handler = 403;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 124:
              handler = 403;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 133:
              handler = 403;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 153:
              handler = 403;
              if (r3 === r5) { block = 394; continue; }
              if (r3 === r4) { block = 375; continue; }
              r1[0] = r13;
              r15 = r8[6];
              r14 = r15.keys;
              r19 = Reflect.apply(r14, r15, []);
              r14 = [];
              r18 = r1[0];
              r20 = r14;
              r15 = H.append(r20, r19, r18);
              r1[0] = r15;
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 221:
              handler = 403;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[1] = r14;
              if (r14 === r12) { block = 299; continue; }
              r1[6] = r5;
              r15 = r16.startsWith;
              r17 = r8[4];
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r14 = Reflect.apply(r14, r9, [r17, r10]);
              r14 = Reflect.apply(r15, r16, [r14]);
              if (!r14) { block = 293; continue; }
              r15 = r8[6];
              r14 = r15.delete;
              r14 = Reflect.apply(r14, r15, [r16]);
            case 293:
              handler = 403;
              r1[6] = r13;
              block = 221; continue;
            case 299:
              handler = 403;
              r15 = r8[0];
              r14 = r8[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r12, [r14]);
              r15 = r14.removeByPrefix;
              r16 = r8[4];
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r14 = Reflect.apply(r14, r9, [r16, r10]);
              r15 = Reflect.apply(r15, r12, [r14]);
              r1[4] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 375:
              handler = 403;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 394:
              handler = 403;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 403:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 429; continue; }
              r1[4] = r5;
              block = 59; continue;
            case 429:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 438:
              handler = -1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 458; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 458:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 470:
              handler = -1;
              throw r0;
            case 472:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1491(void 0);
};
