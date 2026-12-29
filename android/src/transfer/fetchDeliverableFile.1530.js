// Metro 1530 · fetchDeliverableFile
module.exports = function(H) {
  // F1531
  function make1531(env) {
    return H.capture(function module1530(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make11014(scope);
      const fn_fetchDeliverableFile = make11015(scope);
      scope[11] = fn_fetchDeliverableFile;
      scope[12] = make11016(scope);
      scope[13] = make11017(scope);
      scope[14] = make11018(scope);
      scope[15] = make11019(void 0);
      scope[16] = make11021(scope);
      scope[17] = make11022(void 0);
      scope[18] = make11024(scope);
      scope[19] = make11025(scope);
      scope[20] = make11026(scope);
      scope[21] = make11027(scope);
      scope[22] = make11028(scope);
      const fn_writeDeliverableRange = make11029(scope);
      scope[23] = fn_writeDeliverableRange;
      scope[24] = make11030(scope);
      scope[25] = make11031(scope);
      scope[26] = make11032(scope);
      scope[27] = make11033(scope);
      scope[28] = make11034(scope);
      scope[29] = make11035(scope);
      scope[30] = make11036(scope);
      scope[31] = make11037(scope);
      scope[32] = make11038(scope);
      scope[33] = make11039(scope);
      scope[34] = make11040(scope);
      scope[35] = make11041(scope);
      scope[36] = make11042(scope);
      scope[37] = make11043(scope);
      scope[38] = make11044(scope);
      scope[39] = make11045(scope);
      scope[40] = make11046(scope);
      scope[41] = make11047(scope);
      scope[42] = make11048(scope);
      scope[43] = make11049(scope);
      scope[44] = make11050(scope);
      const fn_fetchDeliverableRange = make11051(scope);
      scope[45] = fn_fetchDeliverableRange;
      scope[46] = make11052(scope);
      scope[47] = make11053(void 0);
      scope[48] = make11054(scope);
      scope[49] = make11055(scope);
      scope[50] = make11056(void 0);
      scope[51] = make11057(void 0);
      scope[52] = make11058(void 0);
      scope[53] = make11059(scope);
      scope[54] = make11060(scope);
      scope[55] = make11061(scope);
      scope[56] = make11062(scope);
      scope[57] = make11063(scope);
      scope[58] = make11064(scope);
      scope[59] = make11065(scope);
      scope[60] = make11066(scope);
      scope[61] = make11067(void 0);
      scope[62] = make11068(void 0);
      scope[63] = make11069(scope);
      scope[64] = make11070(scope);
      scope[65] = make11071(scope);
      scope[66] = make11072(scope);
      scope[67] = make11073(scope);
      scope[68] = make11074(scope);
      scope[69] = make11075(scope);
      scope[70] = make11076(scope);
      scope[71] = make11077(scope);
      scope[72] = make11078(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SESSION_FILE_ROUTE = void 0;
      exports.downloadDeliverableFile = make11020(scope);
      exports.fetchDeliverableFile = fn_fetchDeliverableFile;
      exports.fetchDeliverablePreview = make11023(scope);
      exports.fetchDeliverableRange = fn_fetchDeliverableRange;
      exports.foregroundDownloadHandlers = make11079(scope);
      exports.hasLocalDeliverable = make11013(scope);
      exports.hostFileRoute = make11012(scope);
      exports.writeDeliverableRange = fn_writeDeliverableRange;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 15000;
      scope[4] = 3600000;
      scope[5] = 2;
      scope[6] = 65536;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[7] = value6;
      scope[8] = make11080(scope);
      const value7 = {endpoint: null, body: null, fallback: null};
      const value8 = dependencies[5];
      const imported3 = metroRequire(value8);
      const get_PATH = imported3.PATH;
      const get_sessionFile = get_PATH.sessionFile;
      value7.endpoint = get_sessionFile;
      value7.body = make11081(void 0);
      value7.fallback = make11082(void 0);
      exports.SESSION_FILE_ROUTE = value7;
      scope[9] = value7;
      return void 0;
    }, env);
  }

  // F11012 · hostFileRoute
  function make11012(env) {
    return H.capture(function hostFileRoute(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = {endpoint: null, body: null};
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_fileRead = get_PATH.fileRead;
      value.endpoint = get_fileRead;
      value.body = make22927(scope);
      return value;
    }, env);
  }

  // F11013 · hasLocalDeliverable
  function make11013(env) {
    return H.capture(function hasLocalDeliverable(arg1, arg2, arg3) {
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

  // F11014 · _hasLocalDeliverable
  function make11014(env) {
    return H.capture(function _hasLocalDeliverable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22928(r4);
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

  // F11015 · fetchDeliverableFile
  function make11015(env) {
    return H.capture(function fetchDeliverableFile(arg1, arg2, arg3, arg4) {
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

  // F11016 · _fetchDeliverableFile
  function make11016(env) {
    return H.capture(function _fetchDeliverableFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22929(r4);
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

  // F11017 · fetchIntoCache
  function make11017(env) {
    return H.capture(function fetchIntoCache(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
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

  // F11018 · _fetchIntoCache
  function make11018(env) {
    return H.capture(function _fetchIntoCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22930(r4);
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

  // F11019 · streamsFromLocalCopy
  function make11019(env) {
    return H.capture(function streamsFromLocalCopy(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "video";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "audio";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F11020 · downloadDeliverableFile
  function make11020(env) {
    return H.capture(function downloadDeliverableFile(arg1, arg2, arg3, arg4, arg5) {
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

  // F11021 · _downloadDeliverableFile
  function make11021(env) {
    return H.capture(function _downloadDeliverableFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22931(r4);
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

  // F11022 · tempStamp
  function make11022(env) {
    return H.capture(function tempStamp() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [36]);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value3 = Reflect.apply(get_random, global_Math, []);
      const get_toString2 = value3.toString;
      const value4 = Reflect.apply(get_toString2, value3, [36]);
      const get_slice = value4.slice;
      const value5 = Reflect.apply(get_slice, value4, [2, 8]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value2, "-", value5]);
    }, env);
  }

  // F11023 · fetchDeliverablePreview
  function make11023(env) {
    return H.capture(function fetchDeliverablePreview(arg1, arg2, arg3, arg4) {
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

  // F11024 · _fetchDeliverablePreview
  function make11024(env) {
    return H.capture(function _fetchDeliverablePreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22932(r4);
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

  // F11025 · previewFromLocal
  function make11025(env) {
    return H.capture(function previewFromLocal(arg1, arg2, arg3) {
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

  // F11026 · _previewFromLocal
  function make11026(env) {
    return H.capture(function _previewFromLocal() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22933(r4);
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

  // F11027 · readHeadOf
  function make11027(env) {
    return H.capture(function readHeadOf(arg1, arg2) {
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

  // F11028 · _readHeadOf
  function make11028(env) {
    return H.capture(function _readHeadOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22934(r4);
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

  // F11029 · writeDeliverableRange
  function make11029(env) {
    return H.capture(function writeDeliverableRange(arg1, arg2, arg3) {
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

  // F11030 · _writeDeliverableRange
  function make11030(env) {
    return H.capture(function _writeDeliverableRange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22935(r4);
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

  // F11031 · writePlainRange
  function make11031(env) {
    return H.capture(function writePlainRange(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F11032 · _writePlainRange
  function make11032(env) {
    return H.capture(function _writePlainRange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22936(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F11033 · fetchResumableFile
  function make11033(env) {
    return H.capture(function fetchResumableFile(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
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

  // F11034 · _fetchResumableFile
  function make11034(env) {
    return H.capture(function _fetchResumableFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22937(r4);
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

  // F11035 · fetchOnce
  function make11035(env) {
    return H.capture(function fetchOnce(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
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

  // F11036 · _fetchOnce
  function make11036(env) {
    return H.capture(function _fetchOnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22938(r4);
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

  // F11037 · fetchAttempt
  function make11037(env) {
    return H.capture(function fetchAttempt(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F11038 · _fetchAttempt
  function make11038(env) {
    return H.capture(function _fetchAttempt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22939(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F11039 · downloadOne
  function make11039(env) {
    return H.capture(function downloadOne(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[34];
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

  // F11040 · _downloadOne
  function make11040(env) {
    return H.capture(function _downloadOne() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22940(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[34] = r2;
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

  // F11041 · probeFileSize
  function make11041(env) {
    return H.capture(function probeFileSize(arg1, arg2, arg3) {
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

  // F11042 · _probeFileSize
  function make11042(env) {
    return H.capture(function _probeFileSize() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22941(r4);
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

  // F11043 · trySalvageDownload
  function make11043(env) {
    return H.capture(function trySalvageDownload(arg1, arg2, arg3, arg4, arg5, arg6) {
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

  // F11044 · _trySalvageDownload
  function make11044(env) {
    return H.capture(function _trySalvageDownload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22942(r4);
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

  // F11045 · decryptToFile
  function make11045(env) {
    return H.capture(function decryptToFile(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[40];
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

  // F11046 · _decryptToFile
  function make11046(env) {
    return H.capture(function _decryptToFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22943(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[40] = r2;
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

  // F11047 · fileSizeOf
  function make11047(env) {
    return H.capture(function fileSizeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[42];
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

  // F11048 · _fileSizeOf
  function make11048(env) {
    return H.capture(function _fileSizeOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22944(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[42] = r2;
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

  // F11049 · readStat
  function make11049(env) {
    return H.capture(function readStat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[44];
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

  // F11050 · _readStat
  function make11050(env) {
    return H.capture(function _readStat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22945(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[44] = r2;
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

  // F11051 · fetchDeliverableRange
  function make11051(env) {
    return H.capture(function fetchDeliverableRange(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[46];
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

  // F11052 · _fetchDeliverableRange
  function make11052(env) {
    return H.capture(function _fetchDeliverableRange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22946(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[46] = r2;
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

  // F11053 · rangeRoute
  function make11053(env) {
    return H.capture(function rangeRoute(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = {endpoint: null, body: null};
      const get_endpoint = arg3.endpoint;
      value.endpoint = get_endpoint;
      value.body = make22947(scope);
      return value;
    }, env);
  }

  // F11054 · captureRange
  function make11054(env) {
    return H.capture(function captureRange(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r9 = r3[50];
            r4 = "x-dsh-range-start";
            r1 = void 0;
            r7 = Reflect.apply(r9, r1, [r6, r4]);
            r5 = new RegExp("^\\d+$", "");
            r4 = r5.test;
            r4 = Reflect.apply(r4, r5, [r7]);
            r5 = NaN;
            r8 = r5;
            if (!r4) { block = 77; continue; }
            r4 = globalThis;
            r4 = H.globalValue("Number");
            r8 = Reflect.apply(r4, r1, [r7]);
          case 77:
            r4 = "x-dsh-range-length";
            r10 = Reflect.apply(r9, r1, [r6, r4]);
            r7 = new RegExp("^\\d+$", "");
            r4 = r7.test;
            r4 = Reflect.apply(r4, r7, [r10]);
            r7 = r5;
            if (!r4) { block = 132; continue; }
            r4 = globalThis;
            r4 = H.globalValue("Number");
            r7 = Reflect.apply(r4, r1, [r10]);
          case 132:
            r4 = "x-dsh-file-size";
            r9 = Reflect.apply(r9, r1, [r6, r4]);
            r10 = new RegExp("^\\d+$", "");
            r4 = r10.test;
            r4 = Reflect.apply(r4, r10, [r9]);
            if (!r4) { block = 184; continue; }
            r4 = globalThis;
            r4 = H.globalValue("Number");
            r5 = Reflect.apply(r4, r1, [r9]);
          case 184:
            r9 = globalThis;
            r10 = H.globalValue("Number");
            r4 = r10.isSafeInteger;
            r4 = Reflect.apply(r4, r10, [r8]);
            if (!r4) { block = 493; continue; }
            r10 = H.globalValue("Number");
            r4 = r10.isSafeInteger;
            r4 = Reflect.apply(r4, r10, [r7]);
            if (!r4) { block = 493; continue; }
            r10 = H.globalValue("Number");
            r4 = r10.isSafeInteger;
            r4 = Reflect.apply(r4, r10, [r5]);
            if (!r4) { block = 493; continue; }
            r4 = arg2;
            r10 = r4.offset;
            if (!(r8 === r10)) { block = 493; continue; }
            if (r5 < r8) { block = 493; continue; }
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r9 = r4.length;
            r4 = r5 - r8;
            r4 = Reflect.apply(r10, r11, [r9, r4]);
            if (!(r7 === r4)) { block = 493; continue; }
            r4 = r8 + r7;
            if (!(r4 < r5)) { block = 354; continue; }
            r9 = r3[0];
            r4 = r3[1];
            r4 = r4[8];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.DELIVERABLE_CHUNK_BYTES;
            r4 = r7 % r4;
            r0 = 0;
            if (!(r4 === r0)) { block = 493; continue; }
          case 354:
            r4 = {totalBytes: null, mediaType: null, rangeStart: null, rangeLength: null, interrupted: null, request: null};
            r4.totalBytes = r5;
            r5 = r3[51];
            r9 = Reflect.apply(r5, r1, [r6]);
            if (r9) { block = 465; continue; }
            r11 = arg4;
            r6 = r11.lastIndexOf;
            r5 = ".";
            r5 = Reflect.apply(r6, r11, [r5]);
            r0 = 0;
            r2 = r5 > r0;
            r6 = "";
            if (!r2) { block = 439; continue; }
            r10 = r11.slice;
            r0 = 1;
            r5 = r5 + r0;
            r10 = Reflect.apply(r10, r11, [r5]);
            r5 = r10.toLowerCase;
            r6 = Reflect.apply(r5, r10, []);
          case 439:
            r5 = {png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", mp4: "video/mp4", mov: "video/quicktime", webm: "video/webm", mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", pdf: "application/pdf", zip: "application/zip"};
            r5 = r5[r6];
            if (r5) { block = 462; continue; }
            r5 = "application/octet-stream";
          case 462:
            r9 = r5;
          case 465:
            r5 = arg3;
            r6 = arg5;
            r4.mediaType = r9;
            r4.rangeStart = r8;
            r4.rangeLength = r7;
            r4.interrupted = r6;
            r4.request = r5;
            return r4;
          case 493:
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[9];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.DeliverableRangeUnsupportedError;
            r4 = void 0;
            r14 = r4;
            r3 = Reflect.construct(r3, []);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F11055 · conflictingPlainType
  function make11055(env) {
    return H.capture(function conflictingPlainType(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = env;
      r4 = r2[50];
      r3 = "content-type";
      r1 = void 0;
      r2 = arg2;
      r4 = Reflect.apply(r4, r1, [r2, r3]);
      r3 = r4.split;
      r2 = ";";
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = r2[0];
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.toLowerCase;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r5.split;
      r2 = new RegExp("[?#]", "");
      r2 = Reflect.apply(r3, r5, [r2]);
      r5 = r2[0];
      r3 = r5.split;
      r2 = ".";
      r3 = Reflect.apply(r3, r5, [r2]);
      r2 = r3.pop;
      r3 = Reflect.apply(r2, r3, []);
      r0 = null;
      r0 = r3 == r0;
      r5 = void 0;
      if (!(r0)) {
        r2 = r3.toLowerCase;
        r5 = Reflect.apply(r2, r3, []);
      }
      if (!(r5)) {
        r5 = "";
      }
      r3 = new RegExp("^(png|jpe?g|gif|webp|svg|mp4|m4v|mov|webm|mp3|m4a|wav|pdf|docx|xlsx|pptx|zip|7z|rar|tar|gz)$", "");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (r2) {
        r3 = "text/html";
        r0 = r4 === r3;
        if (!(r0)) {
          r3 = "application/xhtml+xml";
          r0 = r4 === r3;
        }
        if (!(r0)) {
          r3 = "application/json";
          r0 = r4 === r3;
        }
        if (!(r0)) {
          r3 = "application/problem+json";
          r0 = r4 === r3;
        }
        r2 = r0;
      }
      return r2;
    }, env);
  }

  // F11056 · headerValue
  function make11056(env) {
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
              r2 = arg2;
              r4 = void 0;
              r5 = void 0;
              r0 = void 0;
              r1 = r2.toLowerCase;
              r3 = Reflect.apply(r1, r2, []);
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              if (r6) { block = 39; continue; }
              r6 = {};
            case 39:
              handler = -1;
              r6 = Reflect.apply(r1, r2, [r6]);
              r2 = r6;
              r1 = H.begin(r2);
            case 50:
              handler = -1;
              r6 = r2;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r6 = r1;
              if (r6 === r4) { block = 178; continue; }
              handler = 171;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r4;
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
              r9 = r9 === r4;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 125; continue; }
              r8 = r10;
              r7 = r9;
            case 125:
              handler = 171;
              r0 = r8;
              if (r7) { block = 134; continue; }
              H.close(r6, false);
            case 134:
              handler = 171;
              r7 = r5;
              r6 = r7.toLowerCase;
              r6 = Reflect.apply(r6, r7, []);
              if (!(r6 === r3)) { block = 161; continue; }
              r6 = r0;
              if (typeof r6 === "string") { block = 163; continue; }
            case 161:
              handler = 171;
              block = 50; continue;
            case 163:
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 171:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 178:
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

  // F11057 · mediaTypeOfHeader
  function make11057(env) {
    return H.capture(function mediaTypeOfHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r3 = ["x-dsh-content-type", "content-type"];
              r1 = H.begin(r3);
              r2 = "application/x-dsh-e2ee-chunks";
              r0 = globalThis;
            case 32:
              handler = -1;
              r9 = r3;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r10 = r1;
              if (r10 === r4) { block = 262; continue; }
              handler = 255;
              r8 = r9;
              r11 = H.globalValue("Object");
              r10 = r11.entries;
              r9 = r5;
              if (r9) { block = 71; continue; }
              r9 = {};
            case 71:
              handler = 255;
              r11 = Reflect.apply(r10, r11, [r9]);
              r9 = r11;
              r10 = H.begin(r9);
            case 82:
              handler = 255;
              r11 = r9;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10;
              if (r11 === r4) { block = 250; continue; }
              handler = 243;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r4;
              r13 = void 0;
              if (r12) { block = 127; continue; }
              r13 = r15;
            case 127:
              handler = 243;
              r7 = r13;
              r13 = void 0;
              if (r12) { block = 160; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r4;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 160; continue; }
              r13 = r15;
              r12 = r14;
            case 160:
              handler = 243;
              r6 = r13;
              if (r12) { block = 169; continue; }
              H.close(r11, false);
            case 169:
              handler = 243;
              r12 = r7;
              r11 = r12.toLowerCase;
              r12 = Reflect.apply(r11, r12, []);
              r11 = r8;
              if (!(r12 === r11)) { block = 238; continue; }
              r11 = r6;
              if (!(typeof r11 === "string")) { block = 238; continue; }
              r11 = r6;
              if (!r11) { block = 238; continue; }
              r12 = r6;
              r11 = r12.startsWith;
              r11 = Reflect.apply(r11, r12, [r2]);
              if (r11) { block = 238; continue; }
              r11 = r6;
              handler = 255;
              r12 = r10;
              H.close(r12, false);
              handler = -1;
              r12 = r1;
              H.close(r12, false);
              return r11;
            case 238:
              handler = 243;
              block = 82; continue;
            case 243:
              handler = 255;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 250:
              handler = 255;
              block = 32; continue;
            case 255:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 262:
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

  // F11058 · mediaTypeOfPath
  function make11058(env) {
    return H.capture(function mediaTypeOfPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r3 = r5.lastIndexOf;
      r2 = ".";
      r2 = Reflect.apply(r3, r5, [r2]);
      r0 = 0;
      r1 = r2 > r0;
      r3 = "";
      if (r1) {
        r4 = r5.slice;
        r0 = 1;
        r2 = r2 + r0;
        r4 = Reflect.apply(r4, r5, [r2]);
        r2 = r4.toLowerCase;
        r3 = Reflect.apply(r2, r4, []);
      }
      r2 = {png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", mp4: "video/mp4", mov: "video/quicktime", webm: "video/webm", mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", pdf: "application/pdf", zip: "application/zip"};
      r2 = r2[r3];
      if (!(r2)) {
        r2 = "application/octet-stream";
      }
      return r2;
    }, env);
  }

  // F11059 · downloadBases
  function make11059(env) {
    return H.capture(function downloadBases(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_downloadBases = value4.downloadBases;
      return get_downloadBases(arg1);
    }, env);
  }

  // F11060 · readErrorBytes
  function make11060(env) {
    return H.capture(function readErrorBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[55];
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

  // F11061 · _readErrorBytes
  function make11061(env) {
    return H.capture(function _readErrorBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22948(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[55] = r2;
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

  // F11062 · responseErrorText
  function make11062(env) {
    return H.capture(function responseErrorText(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r3 = void 0;
              r0 = void 0;
              r1 = void 0;
              if (!r7) { block = 340; continue; }
              r4 = r7.byteLength;
              r2 = 0;
              if (!(r4 > r2)) { block = 340; continue; }
              r4 = env;
              r2 = arg3;
              r8 = r4[0];
              r6 = r4[1];
              r4 = r6[24];
              r4 = Reflect.apply(r8, r3, [r4]);
              r4 = r4.utf8Text;
              r4 = Reflect.apply(r4, r3, [r7]);
              r0 = r4.text;
              if (!r2) { block = 166; continue; }
              r9 = new RegExp("^\\s*\\{\\s*\"v\"\\s*:\\s*2\\s*[,}]", "u");
              r5 = r9.test;
              r4 = r0;
              r4 = Reflect.apply(r5, r9, [r4]);
              if (!r4) { block = 166; continue; }
              handler = 164;
              r5 = arg4;
              r4 = r6[24];
              r4 = Reflect.apply(r8, r3, [r4]);
              r4 = r4.utf8Text;
              r6 = r6[13];
              r6 = Reflect.apply(r8, r3, [r6]);
              r6 = r6.openDownloadEnvelope;
              r5 = r5.session;
              r2 = r2.request;
              r2 = Reflect.apply(r6, r3, [r5, r2, r7]);
              r2 = Reflect.apply(r4, r3, [r2]);
              r0 = r2.text;
              block = 166; continue;
            case 164:
              handler = -1;
              r2 = caught;
            case 166:
              handler = 255;
              r2 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.parse;
              r2 = r0;
              r2 = Reflect.apply(r4, r5, [r2]);
              r1 = r2;
              if (!r2) { block = 241; continue; }
              r2 = r1;
              r2 = r2.error;
              if (!r2) { block = 241; continue; }
              r2 = r1;
              r2 = r2.error;
              r2 = r2.message;
              if (!(typeof r2 === "string")) { block = 241; continue; }
              r2 = r1;
              r2 = r2.error;
              r2 = r2.message;
              if (r2) { block = 243; continue; }
            case 241:
              handler = 255;
              block = 340; continue;
            case 243:
              handler = 255;
              r1 = r1.error;
              r1 = r1.message;
              handler = -1;
              return r1;
            case 255:
              handler = -1;
              r1 = caught;
              r1 = r0;
              r0 = r1.trim;
              r2 = Reflect.apply(r0, r1, []);
              r1 = r2.split;
              r0 = "\n";
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0[0];
              r0 = r1.trim;
              r0 = Reflect.apply(r0, r1, []);
              if (!r0) { block = 340; continue; }
              r2 = r0.length;
              r1 = 120;
              if (!(r2 <= r1)) { block = 340; continue; }
              r2 = new RegExp("^<!doctype|^<html", "iu");
              r1 = r2.test;
              r1 = Reflect.apply(r1, r2, [r0]);
              if (r1) { block = 340; continue; }
              return r0;
            case 340:
              handler = -1;
              r0 = arg2;
              r2 = arg5;
              r1 = {status: null};
              r1.status = r0;
              r0 = "svc.file.fetchHttp";
              r0 = Reflect.apply(r2, r3, [r0, r1]);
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

  // F11063 · retryOnStatus
  function make11063(env) {
    return H.capture(function retryOnStatus(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[25];
      const value4 = value(value3);
      const get_shouldTryNextRoute = value4.shouldTryNextRoute;
      return get_shouldTryNextRoute(arg1, true);
    }, env);
  }

  // F11064 · listBridgeTempFiles
  function make11064(env) {
    return H.capture(function listBridgeTempFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[59];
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

  // F11065 · _listBridgeTempFiles
  function make11065(env) {
    return H.capture(function _listBridgeTempFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22949(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[59] = r2;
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

  // F11066 · bridgePartName
  function make11066(env) {
    return H.capture(function bridgePartName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg2;
      r3 = r4.slice;
      r0 = -5;
      r1 = 0;
      r5 = Reflect.apply(r3, r4, [r1, r0]);
      r4 = new RegExp("^dl-[A-Za-z0-9_-]+$", "u");
      r3 = r4.test;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r6 = arg1;
        r4 = r6.endsWith;
        r3 = "/dsh-downloads";
        r3 = Reflect.apply(r4, r6, [r3]);
        if (!(r3)) {
          r3 = env;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[6];
          r2 = void 0;
          r3 = Reflect.apply(r4, r2, [r3]);
          r3 = r3.cacheDir;
          r3 = Reflect.apply(r3, r2, []);
          if (!(r6 === r3)) {
            r4 = r6.endsWith;
            r3 = "/dsh-share-out";
            r3 = Reflect.apply(r4, r6, [r3]);
            if (!(r3)) {
              r4 = new RegExp("^dsh-update-\\d+\\.apk$", "u");
              r3 = r4.test;
              r3 = Reflect.apply(r3, r4, [r5]);
              if (!(r3)) {
                r4 = "assets.zip";
                r3 = r5 === r4;
              }
              return r3;
            }
          }
        }
        r2 = true;
        return r2;
      }
      r2 = true;
      return r2;
    }, env);
  }

  // F11067 · staticPackageDest
  function make11067(env) {
    return H.capture(function staticPackageDest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = new RegExp("\\/dsh-update-\\d+\\.apk$", "u");
      r0 = r1.test;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (!(r0)) {
        r2 = new RegExp("\\/assets\\.zip$", "u");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      if (!(r0)) {
        r2 = r3.includes;
        r1 = "/dsh-share-out/";
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F11068 · confirmedPlain
  function make11068(env) {
    return H.capture(function confirmedPlain(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg2;
      if (!(r1)) {
        r0 = arg1;
        r4 = r0.destPath;
        r2 = new RegExp("\\/dsh-update-\\d+\\.apk$", "u");
        r0 = r2.test;
        r0 = Reflect.apply(r0, r2, [r4]);
        if (!(r0)) {
          r3 = new RegExp("\\/assets\\.zip$", "u");
          r2 = r3.test;
          r0 = Reflect.apply(r2, r3, [r4]);
        }
        if (!(r0)) {
          r3 = r4.includes;
          r2 = "/dsh-share-out/";
          r0 = Reflect.apply(r3, r4, [r2]);
        }
      } else {
        r0 = r1.plain;
      }
      return r0;
    }, env);
  }

  // F11069 · verifyForegroundDownload
  function make11069(env) {
    return H.capture(function verifyForegroundDownload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[64];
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

  // F11070 · _verifyForegroundDownload
  function make11070(env) {
    return H.capture(function _verifyForegroundDownload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22950(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[64] = r2;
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

  // F11071 · claimForegroundDownload
  function make11071(env) {
    return H.capture(function claimForegroundDownload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[66];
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

  // F11072 · _claimForegroundDownload
  function make11072(env) {
    return H.capture(function _claimForegroundDownload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22951(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[66] = r2;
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

  // F11073 · resumeForegroundDownload
  function make11073(env) {
    return H.capture(function resumeForegroundDownload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[68];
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

  // F11074 · _resumeForegroundDownload
  function make11074(env) {
    return H.capture(function _resumeForegroundDownload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22952(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[68] = r2;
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

  // F11075 · redownloadForegroundDownload
  function make11075(env) {
    return H.capture(function redownloadForegroundDownload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[70];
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

  // F11076 · _redownloadForegroundDownload
  function make11076(env) {
    return H.capture(function _redownloadForegroundDownload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22953(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[70] = r2;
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

  // F11077 · removeForegroundTemp
  function make11077(env) {
    return H.capture(function removeForegroundTemp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[72];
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

  // F11078 · _removeForegroundTemp
  function make11078(env) {
    return H.capture(function _removeForegroundTemp() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22954(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[72] = r2;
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

  // F11079 · foregroundDownloadHandlers
  function make11079(env) {
    return H.capture(function foregroundDownloadHandlers() {
      const value = {statBytes: null, listTempFiles: null, canResume: null, verify: null, claim: null, resume: null, redownload: null, removeTemp: null};
      const scope = H.scope(env);
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make31883(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      value.statBytes = make31884(scope);
      const value5 = env[58];
      value.listTempFiles = value5;
      value.canResume = make22955(void 0);
      const value6 = env[63];
      value.verify = value6;
      const value7 = env[65];
      value.claim = value7;
      const value8 = env[67];
      value.resume = value8;
      const value9 = env[69];
      value.redownload = value9;
      const value10 = env[71];
      value.removeTemp = value10;
      return value;
    }, env);
  }

  // F11080 · sourceDeliverableText
  function make11080(env) {
    return H.capture(function sourceDeliverableText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F11081 · body
  function make11081(env) {
    return H.capture(function body(arg1, arg2) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {sessionId: null, path: null};
      value.sessionId = arg1;
      value.path = arg2;
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  // F11082 · fallback
  function make11082(env) {
    return H.capture(function fallback(arg1, arg2, arg3) {
      const get_sessionFile = arg1.sessionFile;
      return Reflect.apply(get_sessionFile, arg1, [arg2, arg3]);
    }, env);
  }

  // F22927 · body
  function make22927(env) {
    return H.capture(function body(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg2;
      r0 = globalThis;
      r2 = H.globalValue("JSON");
      r1 = r2.stringify;
      r0 = env;
      r4 = r0[0];
      if (!(r4)) {
        r0 = {path: null};
        r0.path = r5;
      } else {
        r3 = {path: null, sessionId: null};
        r3.path = r5;
        r3.sessionId = r4;
        r0 = r3;
      }
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F22928
  function make22928(env) {
    return H.capture(function fn22928(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31857(scope));
    }, env);
  }

  // F22929
  function make22929(env) {
    return H.capture(function fn22929(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      const value2 = arguments[5];
      scope[5] = value2;
      const value3 = arguments[6];
      scope[6] = value3;
      const value4 = arguments[7];
      scope[7] = value4;
      const value5 = arguments[8];
      scope[8] = value5;
      scope[11] = 0;
      scope[12] = 0;
      const value6 = H.generator(make31858(scope));
      const get_next = value6.next;
      Reflect.apply(get_next, value6, []);
      return value6;
    }, env);
  }

  // F22930
  function make22930(env) {
    return H.capture(function fn22930(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[8] = arg9;
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      return H.generator(make31859(scope));
    }, env);
  }

  // F22931
  function make22931(env) {
    return H.capture(function fn22931(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const value = arguments[5];
      scope[5] = value;
      const value2 = arguments[6];
      scope[6] = value2;
      scope[10] = 0;
      scope[11] = 0;
      const value3 = H.generator(make31860(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F22932
  function make22932(env) {
    return H.capture(function fn22932(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      const value2 = arguments[5];
      scope[5] = value2;
      const value3 = arguments[6];
      scope[6] = value3;
      const value4 = arguments[7];
      scope[7] = value4;
      scope[22] = 0;
      scope[23] = 0;
      scope[20] = 0;
      const value5 = H.generator(make31861(scope));
      const get_next = value5.next;
      Reflect.apply(get_next, value5, []);
      return value5;
    }, env);
  }

  // F22933
  function make22933(env) {
    return H.capture(function fn22933(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make31862(scope));
    }, env);
  }

  // F22934
  function make22934(env) {
    return H.capture(function fn22934(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make31863(scope));
    }, env);
  }

  // F22935
  function make22935(env) {
    return H.capture(function fn22935(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make31864(scope));
    }, env);
  }

  // F22936
  function make22936(env) {
    return H.capture(function fn22936(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[16] = 0;
      scope[17] = 0;
      scope[14] = 0;
      return H.generator(make31865(scope));
    }, env);
  }

  // F22937
  function make22937(env) {
    return H.capture(function fn22937(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[8] = arg9;
      scope[9] = arg10;
      scope[29] = 0;
      scope[30] = 0;
      scope[27] = 0;
      return H.generator(make31866(scope));
    }, env);
  }

  // F22938
  function make22938(env) {
    return H.capture(function fn22938(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[8] = arg9;
      scope[9] = arg10;
      scope[15] = 0;
      scope[16] = 0;
      scope[14] = 0;
      return H.generator(make31867(scope));
    }, env);
  }

  // F22939
  function make22939(env) {
    return H.capture(function fn22939(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[8] = arg9;
      scope[9] = arg10;
      scope[10] = arg11;
      scope[17] = 0;
      scope[18] = 0;
      scope[16] = 0;
      return H.generator(make31868(scope));
    }, env);
  }

  // F22940
  function make22940(env) {
    return H.capture(function fn22940(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[8] = arg9;
      scope[9] = arg10;
      scope[10] = arg11;
      scope[11] = arg12;
      scope[12] = arg13;
      scope[13] = arg14;
      scope[37] = 0;
      scope[38] = 0;
      scope[35] = 0;
      return H.generator(make31869(scope));
    }, env);
  }

  // F22941
  function make22941(env) {
    return H.capture(function fn22941(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make31870(scope));
    }, env);
  }

  // F22942
  function make22942(env) {
    return H.capture(function fn22942(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make31871(scope));
    }, env);
  }

  // F22943
  function make22943(env) {
    return H.capture(function fn22943(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make31872(scope));
    }, env);
  }

  // F22944
  function make22944(env) {
    return H.capture(function fn22944(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31873(scope));
    }, env);
  }

  // F22945
  function make22945(env) {
    return H.capture(function fn22945(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31874(scope));
    }, env);
  }

  // F22946
  function make22946(env) {
    return H.capture(function fn22946(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const value = arguments[5];
      scope[5] = value;
      scope[13] = 0;
      scope[14] = 0;
      const value2 = H.generator(make31875(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22947 · body
  function make22947(env) {
    return H.capture(function body(arg1, arg2) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = {};
      const global_JSON2 = H.globalValue("JSON");
      const get_parse = global_JSON2.parse;
      const value2 = env[2];
      const get_body = value2.body;
      const value3 = Reflect.apply(get_body, value2, [arg1, arg2]);
      const value4 = Reflect.apply(get_parse, global_JSON2, [value3]);
      H.spread(value, value4);
      const value5 = env[0];
      H.own(value, "offset", value5);
      const value6 = env[1];
      H.own(value, "length", value6);
      return Reflect.apply(get_stringify, global_JSON, [value]);
    }, env);
  }

  // F22948
  function make22948(env) {
    return H.capture(function fn22948(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31876(scope));
    }, env);
  }

  // F22949
  function make22949(env) {
    return H.capture(function fn22949() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make31877(scope));
    }, env);
  }

  // F22950
  function make22950(env) {
    return H.capture(function fn22950(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[9] = 0;
      scope[10] = 0;
      scope[7] = 0;
      return H.generator(make31878(scope));
    }, env);
  }

  // F22951
  function make22951(env) {
    return H.capture(function fn22951(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make31879(scope));
    }, env);
  }

  // F22952
  function make22952(env) {
    return H.capture(function fn22952(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31880(scope));
    }, env);
  }

  // F22953
  function make22953(env) {
    return H.capture(function fn22953(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31881(scope));
    }, env);
  }

  // F22954
  function make22954(env) {
    return H.capture(function fn22954(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31882(scope));
    }, env);
  }

  // F22955 · canResume
  function make22955(env) {
    return H.capture(function canResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r3 = r0.destPath;
      r1 = new RegExp("\\/dsh-update-\\d+\\.apk$", "u");
      r0 = r1.test;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (!(r0)) {
        r2 = new RegExp("\\/assets\\.zip$", "u");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      if (!(r0)) {
        r2 = r3.includes;
        r1 = "/dsh-share-out/";
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F31857 · ?anon_0_
  function make31857(env) {
    return H.capture(function fn31857(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 376; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 339; continue; }
              handler = 328;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 101; continue; }
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              r12 = r0;
              if (!(r3 === r4)) { block = 210; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 328;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 101:
              handler = 328;
              r5 = 1;
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 300; continue; }
              r15 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r7 = "";
              if (r15 === r7) { block = 281; continue; }
              if (r13 === r7) { block = 281; continue; }
              r7 = env.p;
              r10 = r7[0];
              r8 = r7[1];
              r7 = r8[6];
              r9 = void 0;
              r7 = Reflect.apply(r10, r9, [r7]);
              r11 = r7.cachedEntry;
              r7 = r8[7];
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = r7.deliverableCacheKey;
              r7 = Reflect.apply(r7, r9, [r15, r14, r13]);
              r7 = Reflect.apply(r11, r9, [r7]);
              r12 = r7 !== r9;
              if (r12) { block = 229; continue; }
            case 210:
              handler = 328;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 229:
              handler = 328;
              r8 = r8[6];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.existsLocally;
              r7 = r7.path;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 281:
              handler = 328;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 300:
              handler = 328;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 319:
              handler = 328;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 328:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 339:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 362; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 362:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 374:
              handler = -1;
              throw r0;
            case 376:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31858 · ?anon_0_
  function make31858(env) {
    return H.capture(function fn31858(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 648; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 611; continue; }
              handler = 600;
              r2 = r4;
              r1[12] = r4;
              r7 = r1[11];
              r5 = 0;
              if (r5 === r7) { block = 381; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 600;
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 600;
              r2 = r6;
              r1[12] = r6;
              throw r0;
            case 121:
              handler = 600;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r7 = r1[9];
              r8 = r1[10];
              r9 = r8[0];
              r8 = r8[1];
              r10 = r8[7];
              r11 = void 0;
              r10 = Reflect.apply(r9, r11, [r10]);
              r14 = r10.deliverableCacheKey;
              r13 = r7[1];
              r10 = r7[2];
              r12 = r10.presentation;
              r10 = r7[2];
              r10 = r10.path;
              r10 = Reflect.apply(r14, r11, [r13, r12, r10]);
              r7[9] = r10;
              r10 = r8[6];
              r10 = Reflect.apply(r9, r11, [r10]);
              r10 = r10.cacheDir;
              r15 = Reflect.apply(r10, r11, []);
              r10 = r8[7];
              r10 = Reflect.apply(r9, r11, [r10]);
              r13 = r10.deliverableCacheName;
              r12 = r7[9];
              r10 = r7[2];
              r10 = r10.name;
              r14 = Reflect.apply(r13, r11, [r12, r10]);
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r13 = r10.concat;
              r12 = "/";
              r10 = "";
              r10 = Reflect.apply(r13, r10, [r15, r12, r14]);
              r7[10] = r10;
              r8 = r8[8];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.withDeliverableFile;
              r9 = r7[10];
              r8 = make36589(r7);
              r8 = Reflect.apply(r8, r11, []);
              r7 = r7[7];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 353:
              handler = 600;
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 372:
              handler = 600;
              r2 = r6;
              r1[12] = r6;
              throw r0;
            case 381:
              handler = 600;
              r5 = 1;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 572; continue; }
              r10 = env.p;
              r1[10] = r10;
              r8 = H.scope(r10);
              r1[9] = r8;
              r7 = void 0;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              r8[3] = r9;
              r9 = r1[4];
              if (!(r9 === r7)) { block = 482; continue; }
              r9 = r10[8];
            case 482:
              handler = 600;
              r8[4] = r9;
              r9 = r1[5];
              if (!(r9 === r7)) { block = 499; continue; }
              r9 = make36588(r7);
            case 499:
              handler = 600;
              r8[5] = r9;
              r9 = r1[6];
              if (!(r9 === r7)) { block = 515; continue; }
              r9 = r10[9];
            case 515:
              handler = 600;
              r8[6] = r9;
              r9 = r1[7];
              r8[7] = r9;
              r9 = r1[8];
              if (!(r9 === r7)) { block = 537; continue; }
              r9 = false;
            case 537:
              handler = 600;
              r8[8] = r9;
              r8[9] = r7;
              r8[10] = r7;
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 572:
              handler = 600;
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 591:
              handler = 600;
              r2 = r6;
              r1[12] = r6;
              throw r0;
            case 600:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[12] = r6;
              throw r5;
            case 611:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 646; continue; }
              if (r3 === r4) { block = 634; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 634:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 646:
              handler = -1;
              throw r0;
            case 648:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F31859 · ?anon_0_
  function make31859(env) {
    return H.capture(function fn31859(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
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
              if (r0 === r4) { block = 710; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = globalThis;
              r9 = "/";
              r8 = "";
              if (r14 === r7) { block = 676; continue; }
            case 59:
              handler = 641;
              r2 = r4;
              r1[14] = r4;
              r14 = r1[13];
              if (r13 === r14) { block = 359; continue; }
              if (r5 === r14) { block = 206; continue; }
              if (r4 === r14) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 119; continue; }
              r1[12] = r13;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 119:
              handler = 641;
              r1[12] = r13;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 142:
              handler = 641;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 151:
              handler = 641;
              if (r3 === r5) { block = 197; continue; }
              if (r3 === r4) { block = 178; continue; }
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 178:
              handler = 641;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 197:
              handler = 641;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 206:
              handler = 641;
              r15 = r1[9];
              r14 = r1[10];
              r16 = r1[11];
              r6 = r16;
              r1[12] = r13;
              r15[9] = r16;
              r15 = r15[9];
              r16 = r14[0];
              r14 = r14[1];
              r14 = r14[9];
              r14 = Reflect.apply(r16, r11, [r14]);
              r14 = r14.DeliverableRangeUnsupportedError;
              r15 = r15 instanceof r14;
              r14 = r1[9];
              if (r15) { block = 273; continue; }
              r15 = r14[9];
              throw r15;
            case 273:
              handler = 641;
              r15 = r1[10];
              r16 = r14[7];
              r16 = Reflect.apply(r16, r11, []);
              r22 = r15[29];
              r36 = r14[0];
              r35 = r14[1];
              r15 = r14[2];
              r34 = r15.path;
              r33 = r14[3];
              r32 = r14[4];
              r31 = r14[5];
              r30 = r14[6];
              r29 = r14[8];
              r37 = void 0;
              r15 = Reflect.apply(r22, r37, [r36, r35, r34, r33, r32, r31, r30, r29]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 359:
              handler = 641;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 613; continue; }
              r1[10] = r12;
              r14 = H.scope(null);
              r1[9] = r14;
              r24 = r1[0];
              r14[0] = r24;
              r23 = r1[1];
              r14[1] = r23;
              r22 = r1[2];
              r14[2] = r22;
              r21 = r1[3];
              r20 = r1[4];
              r14[3] = r20;
              r19 = r1[5];
              r14[4] = r19;
              r18 = r1[6];
              r14[5] = r18;
              r17 = r1[7];
              r14[6] = r17;
              r16 = r1[8];
              r14[7] = r16;
              r14[8] = r11;
              r25 = r12[0];
              r15 = r12[1];
              r15 = r15[6];
              r15 = Reflect.apply(r25, r11, [r15]);
              r15 = r15.cacheDir;
              r26 = Reflect.apply(r15, r11, []);
              r25 = r12[0];
              r15 = r12[1];
              r15 = r15[7];
              r15 = Reflect.apply(r25, r11, [r15]);
              r25 = r15.deliverableCacheName;
              r15 = r22.name;
              r25 = Reflect.apply(r25, r11, [r21, r15]);
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r8, [r26, r9, r25]);
              r14[8] = r15;
              r1[12] = r5;
              r14 = r12[27];
              r37 = void 0;
              r36 = r24;
              r35 = r23;
              r34 = r22;
              r33 = r21;
              r32 = r15;
              r31 = r20;
              r30 = r19;
              r29 = r18;
              r28 = r17;
              r27 = r16;
              r15 = Reflect.apply(r14, r37, [r36, r35, r34, r33, r32, r31, r30, r29, r28, r27]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 613:
              handler = 641;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 632:
              handler = 641;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 641:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[11] = r14;
              r14 = r1[12];
              if (r13 === r14) { block = 667; continue; }
              r1[13] = r5;
              block = 59; continue;
            case 667:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 676:
              handler = -1;
              if (r3 === r5) { block = 708; continue; }
              if (r3 === r4) { block = 696; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 696:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 708:
              handler = -1;
              throw r0;
            case 710:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r36 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r36);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31860 · ?anon_0_
  function make31860(env) {
    return H.capture(function fn31860(arg1, arg2, arg3, arg4, arg5) {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 674; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 637; continue; }
              handler = 626;
              r2 = r4;
              r1[11] = r4;
              r7 = r1[10];
              r5 = 0;
              if (r5 === r7) { block = 466; continue; }
              r5 = 1;
              if (r5 === r7) { block = 355; continue; }
              if (r4 === r7) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 114; continue; }
              r7 = r1[7];
              H.own(r7, "bytes", r0);
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r8 = r1[7];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 114:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 133:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 142:
              handler = 626;
              if (r3 === r5) { block = 346; continue; }
              if (r3 === r4) { block = 327; continue; }
              r7 = r1[8];
              r7[7] = r0;
              r7 = r7[7];
              r7 = r7.bytes;
              r9 = void 0;
              if (!(r7 === r9)) { block = 272; continue; }
              r7 = r1[8];
              r8 = r1[9];
              r11 = {};
              r1[7] = r11;
              r10 = r7[7];
              r10 = r10.mediaType;
              H.own(r11, "mediaType", r10);
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.readCacheBytes;
              r7 = r7[7];
              r7 = r7.path;
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[10] = r6;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 272:
              handler = 626;
              r7 = r1[8];
              r8 = {mediaType: null, bytes: null};
              r9 = r7[7];
              r9 = r9.mediaType;
              r8.mediaType = r9;
              r7 = r7[7];
              r7 = r7.bytes;
              r8.bytes = r7;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 327:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 346:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 355:
              handler = 626;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r7 = r1[8];
              r8 = r1[9];
              r16 = r8[29];
              r24 = r7[0];
              r23 = r7[1];
              r22 = r7[2];
              r21 = r7[3];
              r20 = r7[4];
              r19 = r7[5];
              r18 = r7[6];
              r17 = null;
              r25 = void 0;
              r7 = Reflect.apply(r16, r25, [r24, r23, r22, r21, r20, r19, r18, r17]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 438:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 457:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 466:
              handler = 626;
              r5 = 1;
              if (r3 === r5) { block = 617; continue; }
              if (r3 === r4) { block = 598; continue; }
              r10 = env.p;
              r1[9] = r10;
              r8 = H.scope(null);
              r1[8] = r8;
              r7 = void 0;
              r8[5] = r7;
              r8[6] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              r8[3] = r9;
              r9 = r1[4];
              r8[4] = r9;
              r9 = r1[5];
              if (!(r9 === r7)) { block = 559; continue; }
              r9 = r10[9];
            case 559:
              handler = 626;
              r8[5] = r9;
              r9 = r1[6];
              r8[6] = r9;
              r8[7] = r7;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 598:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 617:
              handler = 626;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 626:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[11] = r6;
              throw r5;
            case 637:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 672; continue; }
              if (r3 === r4) { block = 660; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 660:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 672:
              handler = -1;
              throw r0;
            case 674:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31861 · ?anon_0_
  function make31861(env) {
    return H.capture(function fn31861(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[23];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 5366; continue; }
              r0 = arg2;
              r3 = arg1;
              r52 = r2;
              r7 = 3;
              r51 = 5;
              r50 = 7;
              r5 = 1;
              r49 = 0;
              r48 = void 0;
              r47 = env.p;
              r46 = 4;
              r45 = globalThis;
              r44 = ".tmp";
              r43 = "/preview-";
              r42 = "";
              r41 = "-plain.tmp";
              r40 = null;
              r39 = 8;
              r38 = 6;
              r37 = 35;
              r35 = 11;
              r34 = 9;
              r33 = 20;
              r32 = 19;
              r31 = 10;
              r30 = 13;
              r29 = 12;
              r28 = 15;
              r27 = 17;
              r26 = 14;
              r25 = 16;
              r24 = 18;
              r23 = 23;
              r22 = "/";
              r21 = 25;
              r20 = "file://";
              r19 = 33;
              r18 = 21;
              r17 = 22;
              r16 = 24;
              r15 = 27;
              r14 = 26;
              r13 = 29;
              r12 = 31;
              r11 = 28;
              r10 = 30;
              r9 = 32;
              r8 = 34;
              if (r52 === r7) { block = 5332; continue; }
            case 181:
              handler = 5284;
              r2 = r4;
              r1[23] = r4;
              r52 = r1[22];
              switch (r52) {
                case 0: block = 5001; break;
                case 1: block = 4671; break;
                case 2: block = 4616; break;
                case 3: block = 4339; break;
                case 4: block = 4239; break;
                case 5: block = 4157; break;
                case 6: block = 4031; break;
                case 7: block = 3888; break;
                case 8: block = 3503; break;
                case 9: block = 3354; break;
                case 10: block = 3318; break;
                case 11: block = 3146; break;
                case 12: block = 2980; break;
                case 13: block = 2831; break;
                case 14: block = 2795; break;
                case 15: block = 2646; break;
                case 16: block = 2610; break;
                case 17: block = 2461; break;
                case 18: block = 2425; break;
                case 19: block = 1907; break;
                case 20: block = 1798; break;
                case 21: block = 1649; break;
                case 22: block = 1613; break;
                case 23: block = 1464; break;
                case 24: block = 1428; break;
                case 25: block = 1266; break;
                case 26: block = 950; break;
                case 27: block = 801; break;
                case 28: block = 765; break;
                case 29: block = 616; break;
                case 30: block = 580; break;
                case 31: block = 431; break;
                case 32: block = 395; break;
                case 33: block = 246; break;
                case 34: block = 210; break;
                default: block = 5242;
              }
              continue;
            case 210:
              handler = 5284;
              if (r3 === r5) { block = 237; continue; }
              if (!(r3 === r4)) { block = 281; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 237:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 246:
              handler = 5284;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 367; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 304; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 304; continue; }
            case 281:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[15];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 304:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r8;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 367:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 386:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 395:
              handler = 5284;
              if (r3 === r5) { block = 422; continue; }
              if (!(r3 === r4)) { block = 466; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 422:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 431:
              handler = 5284;
              if (r3 === r5) { block = 571; continue; }
              if (r3 === r4) { block = 552; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 489; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 489; continue; }
            case 466:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[16];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 489:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r9;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 552:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 571:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 580:
              handler = 5284;
              if (r3 === r5) { block = 607; continue; }
              if (!(r3 === r4)) { block = 651; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 607:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 616:
              handler = 5284;
              if (r3 === r5) { block = 756; continue; }
              if (r3 === r4) { block = 737; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 674; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 674; continue; }
            case 651:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[8];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 674:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r10;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 737:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 756:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 765:
              handler = 5284;
              if (r3 === r5) { block = 792; continue; }
              if (!(r3 === r4)) { block = 836; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 792:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 801:
              handler = 5284;
              if (r3 === r5) { block = 941; continue; }
              if (r3 === r4) { block = 922; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 859; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 859; continue; }
            case 836:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[9];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 859:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r11;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 922:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 941:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 950:
              handler = 5284;
              if (r3 === r5) { block = 1257; continue; }
              r1[8] = r0;
              if (r3 === r4) { block = 1186; continue; }
              r52 = r1[13];
              r53 = r1[12];
              r54 = r52[20];
              r52[14] = r54;
              r54 = {uri: null, path: null, mediaType: null, byteLength: null};
              r56 = r52[20];
              r55 = H.globalValue("HermesInternal");
              r55 = r55.concat;
              r55 = Reflect.apply(r55, r20, [r56]);
              r54.uri = r55;
              r55 = r52[20];
              r54.path = r55;
              r55 = r52[15];
              r55 = r55.mediaType;
              r54.mediaType = r55;
              r55 = r52[17];
              r54.byteLength = r55;
              r52[21] = r54;
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r55 = r53.rememberCached;
              r54 = r52[8];
              r53 = r52[21];
              r53 = Reflect.apply(r55, r48, [r54, r53]);
              r53 = {};
              r1[16] = r53;
              r68 = r52[21];
              r69 = r53;
              r54 = H.spread(r69, r68);
              r52 = r52[19];
              H.own(r53, "bytes", r52);
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r12;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 1186:
              handler = 5284;
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r13;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 1257:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1266:
              handler = 5284;
              if (r3 === r5) { block = 1419; continue; }
              r1[9] = r0;
              if (r3 === r4) { block = 1348; continue; }
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[8];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.forgetDeliverableResume;
              r52 = r52[20];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r14;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 1348:
              handler = 5284;
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r15;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 1419:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1428:
              handler = 5284;
              if (r3 === r5) { block = 1455; continue; }
              if (!(r3 === r4)) { block = 1499; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 1455:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1464:
              handler = 5284;
              if (r3 === r5) { block = 1604; continue; }
              if (r3 === r4) { block = 1585; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 1522; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 1522; continue; }
            case 1499:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[10];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 1522:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r16;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 1585:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 1604:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1613:
              handler = 5284;
              if (r3 === r5) { block = 1640; continue; }
              if (!(r3 === r4)) { block = 1684; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 1640:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1649:
              handler = 5284;
              if (r3 === r5) { block = 1789; continue; }
              if (r3 === r4) { block = 1770; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 1707; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 1707; continue; }
            case 1684:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[11];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 1707:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r17;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 1770:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 1789:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1798:
              handler = 5284;
              if (r3 === r5) { block = 1898; continue; }
              r1[11] = r0;
              if (r3 === r4) { block = 1827; continue; }
              r53 = r1[13];
              r52 = r53[13];
              r53[18] = r52;
              block = 3580; continue;
            case 1827:
              handler = 5284;
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r18;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 1898:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1907:
              handler = 5284;
              if (r3 === r5) { block = 2416; continue; }
              r1[10] = r0;
              if (r3 === r4) { block = 2345; continue; }
              r52 = r1[13];
              r52[19] = r0;
              r53 = r52[7];
              r54 = r53 == r40;
              r52 = void 0;
              if (r54) { block = 1952; continue; }
              r52 = r53.aborted;
            case 1952:
              handler = 5284;
              if (r52) { block = 2301; continue; }
              r52 = r1[13];
              r53 = r52[17];
              r52 = r52[19];
              r52 = r52.byteLength;
              if (r53 <= r52) { block = 2161; continue; }
              r52 = r1[13];
              r53 = {};
              r1[15] = r53;
              r55 = r52[18];
              r54 = H.globalValue("HermesInternal");
              r54 = r54.concat;
              r54 = Reflect.apply(r54, r20, [r55]);
              H.own(r53, "uri", r54);
              r54 = r52[18];
              H.own(r53, "path", r54);
              r54 = r52[15];
              r54 = r54.mediaType;
              H.own(r53, "mediaType", r54);
              r54 = r52[17];
              H.own(r53, "byteLength", r54);
              r54 = r52[19];
              H.own(r53, "bytes", r54);
              r54 = {truncated: true};
              H.own(r53, "preview", r54);
              r52 = r52[9];
              H.own(r53, "refreshFull", r52);
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r19;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 2161:
              handler = 5284;
              r52 = r1[13];
              r53 = r1[12];
              r56 = r52[11];
              r55 = r53[0];
              r54 = r53[1];
              r54 = r54[7];
              r54 = Reflect.apply(r55, r48, [r54]);
              r57 = r54.deliverableCacheName;
              r55 = r52[8];
              r54 = r52[2];
              r54 = r54.name;
              r55 = Reflect.apply(r57, r48, [r55, r54]);
              r54 = H.globalValue("HermesInternal");
              r54 = r54.concat;
              r54 = Reflect.apply(r54, r42, [r56, r22, r55]);
              r52[20] = r54;
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r54 = r53.promotePart;
              r53 = r52[18];
              r52 = r52[20];
              r53 = Reflect.apply(r54, r48, [r53, r52]);
              r1[22] = r21;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 2301:
              handler = 5284;
              r52 = r1[12];
              r53 = r52[0];
              r52 = r52[1];
              r52 = r52[9];
              r52 = Reflect.apply(r53, r48, [r52]);
              r52 = r52.DeliverableCancelledError;
              r53 = void 0;
              r70 = r53;
              r52 = Reflect.construct(r52, []);
              r52 = H.isObject(r52) ? r52 : r53;
              throw r52;
            case 2345:
              handler = 5284;
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r23;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 2416:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 2425:
              handler = 5284;
              if (r3 === r5) { block = 2452; continue; }
              if (!(r3 === r4)) { block = 2496; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 2452:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 2461:
              handler = 5284;
              if (r3 === r5) { block = 2601; continue; }
              if (r3 === r4) { block = 2582; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 2519; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 2519; continue; }
            case 2496:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[19];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 2519:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r24;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 2582:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 2601:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 2610:
              handler = 5284;
              if (r3 === r5) { block = 2637; continue; }
              if (!(r3 === r4)) { block = 2681; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 2637:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 2646:
              handler = 5284;
              if (r3 === r5) { block = 2786; continue; }
              if (r3 === r4) { block = 2767; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 2704; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 2704; continue; }
            case 2681:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[19];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 2704:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r25;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 2767:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 2786:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 2795:
              handler = 5284;
              if (r3 === r5) { block = 2822; continue; }
              if (!(r3 === r4)) { block = 2866; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 2822:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 2831:
              handler = 5284;
              if (r3 === r5) { block = 2971; continue; }
              if (r3 === r4) { block = 2952; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 2889; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 2889; continue; }
            case 2866:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[18];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 2889:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r26;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 2952:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 2971:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 2980:
              handler = 5284;
              if (r3 === r5) { block = 3137; continue; }
              r1[19] = r0;
              if (r3 === r4) { block = 3066; continue; }
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r27;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3066:
              handler = 5284;
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r28;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3137:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3146:
              handler = 5284;
              if (r3 === r5) { block = 3309; continue; }
              r1[18] = r0;
              if (r3 === r4) { block = 3238; continue; }
              r52 = r1[13];
              r56 = r1[12];
              r52[16] = r0;
              r55 = r56[19];
              r54 = r52[16];
              r53 = r52[7];
              r56 = r56[2];
              r56 = r56.default;
              r52 = make36593(r52);
              r52 = Reflect.apply(r56, r48, [r52]);
              r53 = Reflect.apply(r55, r48, [r54, r53, r52]);
              r1[22] = r29;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3238:
              handler = 5284;
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r30;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3309:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3318:
              handler = 5284;
              if (r3 === r5) { block = 3345; continue; }
              if (!(r3 === r4)) { block = 3389; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 3345:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3354:
              handler = 5284;
              if (r3 === r5) { block = 3494; continue; }
              if (r3 === r4) { block = 3475; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 3412; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (!(r54 === r53)) { block = 3412; continue; }
            case 3389:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r54 = r1[17];
              r53 = {value: null, done: true};
              r53.value = r54;
              return r53;
            case 3412:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r31;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3475:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 3494:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3503:
              handler = 5284;
              if (r3 === r5) { block = 3879; continue; }
              r1[17] = r0;
              if (r3 === r4) { block = 3808; continue; }
              r52 = r1[13];
              r52[15] = r0;
              r1[20] = r5;
              r53 = r52[15];
              r53 = r53.totalBytes;
              r52[17] = r53;
              r53 = r52[15];
              r53 = r53.bytePath;
              r52[18] = r53;
              r52 = r52[0];
              r52 = r52.session;
              r52 = r52.proto;
              if (r52 === r4) { block = 3652; continue; }
            case 3580:
              handler = 5284;
              r53 = r1[13];
              r52 = r1[12];
              r54 = r52[21];
              r53 = r53[18];
              r55 = r52[0];
              r52 = r52[1];
              r52 = r52[12];
              r52 = Reflect.apply(r55, r48, [r52]);
              r52 = r52.TEXT_PREVIEW_RANGE_BYTES;
              r53 = Reflect.apply(r54, r48, [r53, r52]);
              r1[22] = r32;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3652:
              handler = 5284;
              r52 = r1[13];
              r52 = r52[15];
              r52 = r52.request;
              if (r52) { block = 3712; continue; }
              r52 = r1[12];
              r53 = r52[0];
              r52 = r52[1];
              r52 = r52[9];
              r52 = Reflect.apply(r53, r48, [r52]);
              r52 = r52.DeliverableRangeUnsupportedError;
              r53 = void 0;
              r70 = r53;
              r52 = Reflect.construct(r52, []);
              r52 = H.isObject(r52) ? r52 : r53;
              throw r52;
            case 3712:
              handler = 5284;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[13];
              r53 = Reflect.apply(r54, r48, [r53]);
              r56 = r53.openFileNative;
              r53 = r52[0];
              r69 = r53.session;
              r53 = r52[15];
              r68 = r53.request;
              r53 = r52[15];
              r67 = r53.bytePath;
              r66 = r52[13];
              r70 = void 0;
              r53 = Reflect.apply(r56, r70, [r69, r68, r67, r66]);
              r1[22] = r33;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3808:
              handler = 5284;
              r1[20] = r49;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r34;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 3879:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3888:
              handler = 5284;
              r53 = r1[13];
              r52 = r1[12];
              r54 = r1[21];
              r6 = r54;
              r1[20] = r5;
              r53[22] = r54;
              r53 = r53[22];
              r54 = r52[0];
              r52 = r52[1];
              r52 = r52[9];
              r52 = Reflect.apply(r54, r48, [r52]);
              r52 = r52.DeliverableRangeUnsupportedError;
              r53 = r53 instanceof r52;
              r52 = r1[13];
              if (r53) { block = 3955; continue; }
              r53 = r52[22];
              throw r53;
            case 3955:
              handler = 5284;
              r53 = r1[12];
              r60 = r53[11];
              r69 = r52[0];
              r68 = r52[1];
              r67 = r52[2];
              r66 = r52[3];
              r65 = r52[4];
              r63 = r52[6];
              r62 = r52[7];
              r64 = make36592(r48);
              r70 = void 0;
              r61 = true;
              r53 = Reflect.apply(r60, r70, [r69, r68, r67, r66, r65, r64, r63, r62, r61]);
              r1[22] = r35;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 4031:
              handler = 5284;
              if (r3 === r5) { block = 4148; continue; }
              if (r3 === r4) { block = 4129; continue; }
              r52 = r1[13];
              r53 = r52[14];
              if (r53 === r40) { block = 4066; continue; }
              r54 = r52[14];
              r53 = r52[13];
              if (r54 === r53) { block = 5250; continue; }
            case 4066:
              handler = 5284;
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[13];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r37;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 4129:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 4148:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 4157:
              handler = 5284;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r1[21];
              r6 = r54;
              r1[14] = r54;
              r1[20] = r49;
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.unlinkQuietly;
              r52 = r52[12];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r38;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 4239:
              handler = 5284;
              if (r3 === r5) { block = 4330; continue; }
              if (r3 === r4) { block = 4311; continue; }
              if (!r0) { block = 4803; continue; }
              r52 = r1[13];
              r53 = r1[12];
              r55 = r53[19];
              r54 = r52[10];
              r53 = r52[7];
              r52 = r52[9];
              r53 = Reflect.apply(r55, r48, [r54, r53, r52]);
              r1[22] = r4;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 4311:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 4330:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 4339:
              handler = 5284;
              if (r3 === r5) { block = 4607; continue; }
              if (r3 === r4) { block = 4588; continue; }
              r52 = r1[13];
              r53 = r1[12];
              r54 = r52[5];
              r54 = Reflect.apply(r54, r48, []);
              r69 = r52[11];
              r53 = r53[17];
              r67 = Reflect.apply(r53, r48, []);
              r54 = H.globalValue("HermesInternal");
              r54 = r54.concat;
              r70 = r42;
              r68 = r43;
              r66 = r44;
              r54 = Reflect.apply(r54, r70, [r69, r68, r67, r66]);
              r52[12] = r54;
              r69 = r52[11];
              r67 = Reflect.apply(r53, r48, []);
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r70 = r42;
              r66 = r41;
              r53 = Reflect.apply(r53, r70, [r69, r68, r67, r66]);
              r52[13] = r53;
              r52[14] = r40;
              r59 = r1[13];
              r58 = r1[12];
              r1[20] = r4;
              r57 = r58[45];
              r56 = r59[0];
              r68 = r59[1];
              r67 = r59[2];
              r65 = r59[12];
              r52 = {onProgress: null, text: null, signal: null, route: null, length: null};
              r60 = r59[3];
              r52.onProgress = r60;
              r60 = r59[4];
              r52.text = r60;
              r60 = r59[7];
              r52.signal = r60;
              r59 = r59[6];
              r52.route = r59;
              r59 = r58[0];
              r58 = r58[1];
              r58 = r58[12];
              r58 = Reflect.apply(r59, r48, [r58]);
              r58 = r58.TEXT_PREVIEW_RANGE_BYTES;
              r52.length = r58;
              r70 = void 0;
              r69 = r56;
              r66 = 0;
              r64 = r52;
              r53 = Reflect.apply(r57, r70, [r69, r68, r67, r66, r65, r64]);
              r1[22] = r39;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 4588:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 4607:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 4616:
              handler = 5284;
              if (r3 === r5) { block = 4662; continue; }
              if (r3 === r4) { block = 4643; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 4643:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 4662:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 4671:
              handler = 5284;
              if (r3 === r5) { block = 4992; continue; }
              if (r3 === r4) { block = 4973; continue; }
              r52 = r1[13];
              r53 = r1[12];
              r55 = r53[0];
              r54 = r53[1];
              r54 = r54[7];
              r54 = Reflect.apply(r55, r48, [r54]);
              r57 = r54.deliverableCacheKey;
              r56 = r52[1];
              r54 = r52[2];
              r55 = r54.presentation;
              r54 = r52[2];
              r54 = r54.path;
              r54 = Reflect.apply(r57, r48, [r56, r55, r54]);
              r52[8] = r54;
              r54 = make36591(r52);
              r52[9] = r54;
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r54 = r53.cachedEntry;
              r53 = r52[8];
              r53 = Reflect.apply(r54, r48, [r53]);
              r52[10] = r53;
              r52 = r52[10];
              if (!(r52 === r48)) { block = 4901; continue; }
            case 4803:
              handler = 5284;
              r52 = r1[13];
              r53 = r1[12];
              r55 = r53[0];
              r54 = r53[1];
              r54 = r54[6];
              r54 = Reflect.apply(r55, r48, [r54]);
              r54 = r54.cacheDir;
              r54 = Reflect.apply(r54, r48, []);
              r52[11] = r54;
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.ensureDir;
              r52 = r52[11];
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r7;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 4901:
              handler = 5284;
              r52 = r1[13];
              r53 = r1[12];
              r54 = r53[0];
              r53 = r53[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r48, [r53]);
              r53 = r53.existsLocally;
              r52 = r52[10];
              r52 = r52.path;
              r53 = Reflect.apply(r53, r48, [r52]);
              r1[22] = r46;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: null, done: false};
              r52.value = r53;
              return r52;
            case 4973:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 4992:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 5001:
              handler = 5284;
              if (r3 === r5) { block = 5233; continue; }
              if (r3 === r4) { block = 5214; continue; }
              r1[12] = r47;
              r52 = H.scope(r47);
              r1[13] = r52;
              r52[4] = r48;
              r52[5] = r48;
              r52[6] = r48;
              r52[7] = r48;
              r53 = r1[0];
              r52[0] = r53;
              r53 = r1[1];
              r52[1] = r53;
              r53 = r1[2];
              r52[2] = r53;
              r53 = r1[3];
              r52[3] = r53;
              r53 = r1[4];
              if (!(r53 === r48)) { block = 5090; continue; }
              r53 = r47[8];
            case 5090:
              handler = 5284;
              r52[4] = r53;
              r53 = r1[5];
              if (!(r53 === r48)) { block = 5107; continue; }
              r53 = make36590(r48);
            case 5107:
              handler = 5284;
              r52[5] = r53;
              r53 = r1[6];
              if (!(r53 === r48)) { block = 5123; continue; }
              r53 = r47[9];
            case 5123:
              handler = 5284;
              r52[6] = r53;
              r53 = r1[7];
              r52[7] = r53;
              r52[8] = r48;
              r52[9] = r48;
              r52[10] = r48;
              r52[11] = r48;
              r52[12] = r48;
              r52[13] = r48;
              r52[14] = r48;
              r52[15] = r48;
              r52[16] = r48;
              r52[17] = r48;
              r52[18] = r48;
              r52[19] = r48;
              r52[20] = r48;
              r52[21] = r48;
              r1[22] = r5;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r52 = {value: void 0, done: false};
              return r52;
            case 5214:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 5233:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 5242:
              handler = 5284;
              if (r3 === r5) { block = 5275; continue; }
              if (r3 === r4) { block = 5256; continue; }
            case 5250:
              handler = 5284;
              r52 = r1[14];
              throw r52;
            case 5256:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r52 = {value: null, done: true};
              r52.value = r0;
              return r52;
            case 5275:
              handler = 5284;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 5284:
              handler = -1;
              r52 = caught;
              r6 = r52;
              r1[21] = r52;
              r52 = r1[20];
              if (r49 === r52) { block = 5323; continue; }
              if (r5 === r52) { block = 5314; continue; }
              r1[22] = r50;
              block = 181; continue;
            case 5314:
              handler = -1;
              r1[22] = r51;
              block = 181; continue;
            case 5323:
              handler = -1;
              r2 = r7;
              r1[23] = r7;
              throw r6;
            case 5332:
              handler = -1;
              if (r3 === r5) { block = 5364; continue; }
              if (r3 === r4) { block = 5352; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 5352:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 5364:
              handler = -1;
              throw r0;
            case 5366:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[23] = r0;
              r69 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r69);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31862 · ?anon_0_
  function make31862(env) {
    return H.capture(function fn31862(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 533; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 496; continue; }
              handler = 485;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 331; continue; }
              r5 = 1;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 303; continue; }
              r5 = r1[3];
              r5[3] = r0;
              r7 = r5[1];
              r5 = null;
              r9 = r7 == r5;
              r8 = void 0;
              r5 = void 0;
              if (r9) { block = 107; continue; }
              r5 = r7.aborted;
            case 107:
              handler = 485;
              if (r5) { block = 259; continue; }
              r5 = r1[3];
              r7 = r5[0];
              r7 = r7.byteLength;
              r5 = r5[3];
              r5 = r5.byteLength;
              if (r7 <= r5) { block = 213; continue; }
              r5 = r1[3];
              r7 = {};
              r12 = r5[0];
              r13 = r7;
              r9 = H.spread(r13, r12);
              r9 = r5[3];
              H.own(r7, "bytes", r9);
              r9 = {truncated: true};
              H.own(r7, "preview", r9);
              r5 = r5[2];
              H.own(r7, "refreshFull", r5);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 213:
              handler = 485;
              r5 = r1[3];
              r7 = {};
              r12 = r5[0];
              r13 = r7;
              r9 = H.spread(r13, r12);
              r5 = r5[3];
              H.own(r7, "bytes", r5);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 259:
              handler = 485;
              r5 = r1[4];
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[9];
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = r5.DeliverableCancelledError;
              r7 = void 0;
              r14 = r7;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 303:
              handler = 485;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 322:
              handler = 485;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 331:
              handler = 485;
              r5 = 1;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 457; continue; }
              r7 = env.p;
              r1[4] = r7;
              r9 = H.scope(null);
              r1[3] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r10 = r1[1];
              r9[1] = r10;
              r10 = r1[2];
              r9[2] = r10;
              r10 = void 0;
              r9[3] = r10;
              r9 = r7[21];
              r8 = r8.path;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[12];
              r7 = Reflect.apply(r11, r10, [r7]);
              r7 = r7.TEXT_PREVIEW_RANGE_BYTES;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 457:
              handler = 485;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 476:
              handler = 485;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 485:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 496:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 519; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 519:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 531:
              handler = -1;
              throw r0;
            case 533:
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

  // F31863 · ?anon_0_
  function make31863(env) {
    return H.capture(function fn31863(arg1, arg2) {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1378; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 4;
              r19 = 0;
              r5 = 1;
              r18 = env.p;
              r17 = void 0;
              r16 = globalThis;
              r15 = ".head-";
              r14 = "";
              r13 = 6;
              r12 = 5;
              r11 = 8;
              r10 = 7;
              r9 = 9;
              r8 = 10;
              if (r21 === r7) { block = 1344; continue; }
            case 82:
              handler = 1309;
              r2 = r4;
              r1[11] = r4;
              r21 = r1[10];
              switch (r21) {
                case 0: block = 1101; break;
                case 1: block = 991; break;
                case 2: block = 736; break;
                case 3: block = 681; break;
                case 4: block = 599; break;
                case 5: block = 557; break;
                case 6: block = 395; break;
                case 7: block = 229; break;
                case 8: block = 170; break;
                case 9: block = 111; break;
                default: block = 1250;
              }
              continue;
            case 111:
              handler = 1309;
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 142; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = r1[2];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 142:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 161:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 170:
              handler = 1309;
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 201; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = r1[3];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 201:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 220:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 229:
              handler = 1309;
              if (r3 === r5) { block = 386; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 315; continue; }
              r1[8] = r19;
              r21 = r1[7];
              r22 = r1[6];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[4];
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 315:
              handler = 1309;
              r1[8] = r19;
              r21 = r1[7];
              r22 = r1[6];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[4];
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 386:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 395:
              handler = 1309;
              if (r3 === r5) { block = 548; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 477; continue; }
              r21 = r1[7];
              r22 = r1[6];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.readCacheBytes;
              r21 = r21[4];
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 477:
              handler = 1309;
              r1[8] = r19;
              r21 = r1[7];
              r22 = r1[6];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[4];
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 548:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 557:
              handler = 1309;
              if (r3 === r5) { block = 590; continue; }
              if (r3 === r4) { block = 571; continue; }
              r21 = r1[4];
              throw r21;
            case 571:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 590:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 599:
              handler = 1309;
              r21 = r1[7];
              r22 = r1[6];
              r23 = r1[9];
              r6 = r23;
              r1[4] = r23;
              r1[8] = r19;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[4];
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[10] = r12;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 681:
              handler = 1309;
              if (r3 === r5) { block = 727; continue; }
              if (r3 === r4) { block = 708; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 708:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 727:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 736:
              handler = 1309;
              if (r3 === r5) { block = 982; continue; }
              if (r3 === r4) { block = 963; continue; }
              r23 = r1[5];
              r21 = r1[7];
              r22 = r0.size;
              r22 = Reflect.apply(r23, r17, [r22]);
              r21[3] = r22;
              r22 = r21[3];
              r21 = r21[1];
              if (r22 > r21) { block = 851; continue; }
              r21 = r1[7];
              r22 = r1[6];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.readCacheBytes;
              r21 = r21[0];
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 851:
              handler = 1309;
              r22 = r1[7];
              r21 = r1[6];
              r24 = r22[0];
              r21 = r21[17];
              r23 = Reflect.apply(r21, r17, []);
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r14, [r24, r15, r23]);
              r22[4] = r21;
              r21 = r1[7];
              r1[8] = r5;
              r22 = r21[2];
              r25 = r22.fs;
              r24 = r25.slice;
              r29 = r21[0];
              r28 = r21[4];
              r26 = r21[1];
              r30 = r25;
              r27 = 0;
              r22 = Reflect.apply(r24, r30, [r29, r28, r27, r26]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 963:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 982:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 991:
              handler = 1309;
              if (r3 === r5) { block = 1092; continue; }
              if (r3 === r4) { block = 1073; continue; }
              r21 = r1[7];
              r22 = r0.default;
              r21[2] = r22;
              r22 = H.globalValue("Number");
              r1[5] = r22;
              r22 = r21[2];
              r23 = r22.fs;
              r22 = r23.stat;
              r21 = r21[0];
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1073:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1092:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1101:
              handler = 1309;
              if (r3 === r5) { block = 1241; continue; }
              if (r3 === r4) { block = 1222; continue; }
              r1[6] = r18;
              r21 = H.scope(null);
              r1[7] = r21;
              r22 = r1[0];
              r21[0] = r22;
              r22 = r1[1];
              r21[1] = r22;
              r21[2] = r17;
              r21[3] = r17;
              r21[4] = r17;
              r22 = r18[0];
              r21 = r18[1];
              r21 = r21[15];
              r23 = Reflect.apply(r22, r17, [r21]);
              r21 = r18[1];
              r22 = r21[14];
              r21 = r18[1];
              r21 = r21.paths;
              r22 = Reflect.apply(r23, r17, [r22, r21]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1222:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1241:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1250:
              handler = 1309;
              if (r3 === r5) { block = 1300; continue; }
              if (r3 === r4) { block = 1281; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = r1[2];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 1281:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1300:
              handler = 1309;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1309:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[9] = r21;
              r21 = r1[8];
              if (r19 === r21) { block = 1335; continue; }
              r1[10] = r20;
              block = 82; continue;
            case 1335:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1344:
              handler = -1;
              if (r3 === r5) { block = 1376; continue; }
              if (r3 === r4) { block = 1364; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1364:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1376:
              handler = -1;
              throw r0;
            case 1378:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31864 · ?anon_0_
  function make31864(env) {
    return H.capture(function fn31864(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 998; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 961; continue; }
              handler = 950;
              r2 = r4;
              r1[6] = r4;
              r5 = r1[5];
              r8 = 0;
              if (r8 === r5) { block = 537; continue; }
              r7 = 1;
              if (r7 === r5) { block = 154; continue; }
              if (r4 === r5) { block = 113; continue; }
              if (r3 === r7) { block = 104; continue; }
              if (r3 === r4) { block = 85; continue; }
              r5 = r0.bytes;
              block = 124; continue;
            case 85:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r0;
              return r9;
            case 104:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 113:
              handler = 950;
              if (r3 === r7) { block = 145; continue; }
              r5 = r0;
              if (r3 === r4) { block = 126; continue; }
            case 124:
              handler = 950;
              block = 171; continue;
            case 126:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r0;
              return r9;
            case 145:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 154:
              handler = 950;
              if (r3 === r7) { block = 528; continue; }
              r5 = r0;
              if (r3 === r4) { block = 509; continue; }
            case 171:
              handler = 950;
              r7 = r1[3];
              r7[1] = r5;
              r5 = globalThis;
              r10 = H.globalValue("Number");
              r9 = r10.isSafeInteger;
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r7]);
              if (!r7) { block = 480; continue; }
              r7 = r1[3];
              r7 = r7[1];
              if (r7 < r8) { block = 480; continue; }
              r7 = r1[3];
              r9 = r7[1];
              r7 = r7[0];
              r7 = r7.rangeLength;
              if (r9 > r7) { block = 480; continue; }
              r7 = r1[3];
              r7 = r7[0];
              r7 = r7.interrupted;
              if (r7) { block = 290; continue; }
              r7 = r1[3];
              r9 = r7[1];
              r7 = r7[0];
              r7 = r7.rangeLength;
              if (!(r9 === r7)) { block = 480; continue; }
            case 290:
              handler = 950;
              r7 = r1[3];
              r9 = r7[0];
              r10 = r9.rangeStart;
              r9 = r7[1];
              r9 = r10 + r9;
              r7 = r7[0];
              r7 = r7.totalBytes;
              if (!(r9 < r7)) { block = 371; continue; }
              r9 = r1[3];
              r7 = r1[4];
              r9 = r9[1];
              r11 = r7[0];
              r7 = r7[1];
              r10 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r10]);
              r7 = r7.DELIVERABLE_CHUNK_BYTES;
              r7 = r9 % r7;
              if (!(r7 === r8)) { block = 480; continue; }
            case 371:
              handler = 950;
              r7 = r1[3];
              r9 = r7[1];
              if (!(r9 === r8)) { block = 397; continue; }
              r7 = r7[0];
              r7 = r7.rangeLength;
              if (r7 > r8) { block = 424; continue; }
            case 397:
              handler = 950;
              r7 = r1[3];
              r8 = r7[1];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 424:
              handler = 950;
              r7 = r1[4];
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[16];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r10 = r7.NativeDownloadError;
              r8 = void 0;
              r21 = "segment interrupted before an authenticated block";
              r22 = "network";
              r23 = r8;
              r7 = Reflect.construct(r10, [r22, r21]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 480:
              handler = 950;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r22 = "invalid authenticated segment length";
              r23 = r7;
              r5 = Reflect.construct(r8, [r22]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 509:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 528:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 537:
              handler = 950;
              r7 = 1;
              if (r3 === r7) { block = 941; continue; }
              if (r3 === r4) { block = 922; continue; }
              r5 = env.p;
              r1[4] = r5;
              r12 = H.scope(null);
              r1[3] = r12;
              r9 = r1[0];
              r11 = r1[1];
              r12[0] = r11;
              r10 = r1[2];
              r8 = void 0;
              r12[1] = r8;
              r15 = {seqStart: null, destOffset: null};
              r13 = r11.rangeStart;
              r14 = r5[0];
              r12 = r5[1];
              r12 = r12[8];
              r12 = Reflect.apply(r14, r8, [r12]);
              r12 = r12.DELIVERABLE_CHUNK_BYTES;
              r12 = r13 / r12;
              r12 = r12 + r7;
              r15.seqStart = r12;
              r12 = r11.rangeStart;
              r15.destOffset = r12;
              r12 = r9.session;
              r12 = r12.proto;
              if (!(r12 === r4)) { block = 679; continue; }
              r13 = r11.request;
              r12 = null;
              if (r13 === r12) { block = 882; continue; }
            case 679:
              handler = 950;
              r12 = r9.session;
              r12 = r12.proto;
              if (!(r12 === r4)) { block = 845; continue; }
              r13 = r11.interrupted;
              r14 = r5[0];
              r12 = r5[1];
              r12 = r12[13];
              r12 = Reflect.apply(r14, r8, [r12]);
              if (r13) { block = 784; continue; }
              r17 = r12.openFileNative;
              r22 = r9.session;
              r21 = r11.request;
              r20 = r11.bytePath;
              r23 = void 0;
              r19 = r10;
              r18 = r15;
              r14 = Reflect.apply(r17, r23, [r22, r21, r20, r19, r18]);
              r1[5] = r4;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 784:
              handler = 950;
              r14 = r12.recoverFileNative;
              r22 = r9.session;
              r21 = r11.request;
              r20 = r11.bytePath;
              r23 = void 0;
              r19 = r10;
              r18 = r15;
              r12 = Reflect.apply(r14, r23, [r22, r21, r20, r19, r18]);
              r1[5] = r6;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r12;
              return r9;
            case 845:
              handler = 950;
              r9 = r5[25];
              r9 = Reflect.apply(r9, r8, [r11, r10]);
              r1[5] = r7;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 882:
              handler = 950;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[9];
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = r5.DeliverableRangeUnsupportedError;
              r7 = void 0;
              r23 = r7;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 922:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 941:
              handler = 950;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 950:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 961:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 996; continue; }
              if (r3 === r4) { block = 984; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 984:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 996:
              handler = -1;
              throw r0;
            case 998:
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

  // F31865 · ?anon_0_
  function make31865(env) {
    return H.capture(function fn31865(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57;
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
              if (r0 === r4) { block = 3230; continue; }
              r0 = arg2;
              r3 = arg1;
              r39 = r2;
              r7 = 3;
              r38 = 4;
              r37 = 0;
              r5 = 1;
              r36 = env.p;
              r35 = void 0;
              r34 = globalThis;
              r33 = "invalid plain segment length";
              r32 = "plain segment is not contiguous";
              r31 = 6;
              r30 = 12;
              r29 = 13;
              r28 = ".prefix";
              r27 = "";
              r26 = ".trimmed";
              r25 = 5;
              r24 = 23;
              r23 = 8;
              r22 = 7;
              r21 = 10;
              r20 = 9;
              r19 = 11;
              r18 = 15;
              r17 = "uri";
              r16 = 14;
              r15 = 19;
              r14 = "plain segment write incomplete";
              r13 = 21;
              r12 = 17;
              r11 = 16;
              r10 = 18;
              r9 = 20;
              r8 = 22;
              if (r39 === r7) { block = 3196; continue; }
            case 149:
              handler = 3161;
              r2 = r4;
              r1[17] = r4;
              r39 = r1[16];
              switch (r39) {
                case 0: block = 2955; break;
                case 1: block = 2839; break;
                case 2: block = 2518; break;
                case 3: block = 2091; break;
                case 4: block = 2009; break;
                case 5: block = 1906; break;
                case 6: block = 1739; break;
                case 7: block = 1644; break;
                case 8: block = 1541; break;
                case 9: block = 1482; break;
                case 10: block = 1379; break;
                case 11: block = 1320; break;
                case 12: block = 1164; break;
                case 13: block = 921; break;
                case 14: block = 826; break;
                case 15: block = 723; break;
                case 16: block = 664; break;
                case 17: block = 561; break;
                case 18: block = 502; break;
                case 19: block = 399; break;
                case 20: block = 340; break;
                case 21: block = 237; break;
                case 22: block = 178; break;
                default: block = 3119;
              }
              continue;
            case 178:
              handler = 3161;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r40 = r1[12];
              r39 = {value: null, done: true};
              r39.value = r40;
              return r39;
            case 209:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 228:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 237:
              handler = 3161;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 312; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[7];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r8;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 312:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 331:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 340:
              handler = 3161;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 371; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r40 = r1[2];
              r39 = {value: null, done: true};
              r39.value = r40;
              return r39;
            case 371:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 390:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 399:
              handler = 3161;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 474; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[7];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r9;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 474:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 493:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 502:
              handler = 3161;
              if (r3 === r5) { block = 552; continue; }
              if (r3 === r4) { block = 533; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r40 = r1[3];
              r39 = {value: null, done: true};
              r39.value = r40;
              return r39;
            case 533:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 552:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 561:
              handler = 3161;
              if (r3 === r5) { block = 655; continue; }
              if (r3 === r4) { block = 636; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[7];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r10;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 636:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 655:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 664:
              handler = 3161;
              if (r3 === r5) { block = 714; continue; }
              if (r3 === r4) { block = 695; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r40 = r1[4];
              r39 = {value: null, done: true};
              r39.value = r40;
              return r39;
            case 695:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 714:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 723:
              handler = 3161;
              if (r3 === r5) { block = 817; continue; }
              if (r3 === r4) { block = 798; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[7];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r11;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 798:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 817:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 826:
              handler = 3161;
              if (r3 === r5) { block = 912; continue; }
              r1[3] = r0;
              if (!(r3 === r4)) { block = 2255; continue; }
              r1[14] = r37;
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[6];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r12;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 912:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 921:
              handler = 3161;
              if (r3 === r5) { block = 1155; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 1084; continue; }
              r41 = r1[11];
              r39 = r1[7];
              r40 = r0.size;
              r40 = Reflect.apply(r41, r35, [r40]);
              r41 = r39[0];
              r41 = r41.rangeStart;
              r39 = r39[4];
              r39 = r41 + r39;
              if (!(r40 === r39)) { block = 1058; continue; }
              r39 = r1[7];
              r40 = r39[4];
              r1[12] = r40;
              r1[14] = r37;
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[6];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r13;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1058:
              handler = 3161;
              r39 = H.globalValue("Error");
              r40 = void 0;
              r50 = r40;
              r49 = r14;
              r39 = Reflect.construct(r39, [r49]);
              r39 = H.isObject(r39) ? r39 : r40;
              throw r39;
            case 1084:
              handler = 3161;
              r1[14] = r37;
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[6];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r15;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1155:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1164:
              handler = 3161;
              if (r3 === r5) { block = 1311; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 1240; continue; }
              r39 = r1[7];
              r40 = r39[2];
              r42 = r40.fs;
              r41 = r42.appendFile;
              r40 = r39[1];
              r39 = r39[6];
              r40 = Reflect.apply(r41, r42, [r40, r39, r17]);
              r1[16] = r16;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1240:
              handler = 3161;
              r1[14] = r37;
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[6];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r18;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1311:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1320:
              handler = 3161;
              if (r3 === r5) { block = 1370; continue; }
              if (r3 === r4) { block = 1351; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r40 = r1[5];
              r39 = {value: null, done: true};
              r39.value = r40;
              return r39;
            case 1351:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 1370:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1379:
              handler = 3161;
              if (r3 === r5) { block = 1473; continue; }
              if (r3 === r4) { block = 1454; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[7];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r19;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1454:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 1473:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1482:
              handler = 3161;
              if (r3 === r5) { block = 1532; continue; }
              if (r3 === r4) { block = 1513; continue; }
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r40 = r1[13];
              r39 = {value: null, done: true};
              r39.value = r40;
              return r39;
            case 1513:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 1532:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1541:
              handler = 3161;
              if (r3 === r5) { block = 1635; continue; }
              if (r3 === r4) { block = 1616; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[7];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r20;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1616:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 1635:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1644:
              handler = 3161;
              if (r3 === r5) { block = 1730; continue; }
              r1[5] = r0;
              if (!(r3 === r4)) { block = 2243; continue; }
              r1[14] = r37;
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[6];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r21;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1730:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1739:
              handler = 3161;
              if (r3 === r5) { block = 1897; continue; }
              r1[13] = r0;
              if (r3 === r4) { block = 1826; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r41 = r40.promotePart;
              r40 = r39[7];
              r39 = r39[1];
              r40 = Reflect.apply(r41, r35, [r40, r39]);
              r1[16] = r22;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1826:
              handler = 3161;
              r1[14] = r37;
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[6];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r23;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1897:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1906:
              handler = 3161;
              if (r3 === r5) { block = 2000; continue; }
              if (r3 === r4) { block = 1981; continue; }
              r39 = r1[7];
              r40 = r1[6];
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[7];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r24;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1981:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 2000:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 2009:
              handler = 3161;
              r39 = r1[7];
              r40 = r1[6];
              r41 = r1[15];
              r6 = r41;
              r1[10] = r41;
              r1[14] = r37;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[6];
              r40 = Reflect.apply(r41, r35, [r40]);
              r40 = r40.unlinkQuietly;
              r39 = r39[6];
              r40 = Reflect.apply(r40, r35, [r39]);
              r1[16] = r25;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 2091:
              handler = 3161;
              if (r3 === r5) { block = 2509; continue; }
              if (r3 === r4) { block = 2490; continue; }
              r41 = r1[9];
              r39 = r1[7];
              r40 = r0.size;
              r40 = Reflect.apply(r41, r35, [r40]);
              r39[5] = r40;
              r40 = r39[5];
              r39 = r39[0];
              r39 = r39.rangeStart;
              if (r40 < r39) { block = 2464; continue; }
              r40 = r1[7];
              r39 = r40[0];
              r41 = r39.bytePath;
              r39 = H.globalValue("HermesInternal");
              r39 = r39.concat;
              r39 = Reflect.apply(r39, r27, [r41, r28]);
              r40[6] = r39;
              r39 = r40[0];
              r41 = r39.bytePath;
              r39 = H.globalValue("HermesInternal");
              r39 = r39.concat;
              r39 = Reflect.apply(r39, r27, [r41, r26]);
              r40[7] = r39;
              r39 = r1[7];
              r1[14] = r5;
              r40 = r39[5];
              r39 = r39[0];
              r39 = r39.rangeStart;
              if (r40 > r39) { block = 2392; continue; }
            case 2243:
              handler = 3161;
              r39 = r1[7];
              r39 = r39[4];
              if (r39 > r37) { block = 2320; continue; }
            case 2255:
              handler = 3161;
              r39 = r1[7];
              r40 = H.globalValue("Number");
              r1[11] = r40;
              r40 = r39[2];
              r41 = r40.fs;
              r40 = r41.stat;
              r39 = r39[1];
              r40 = Reflect.apply(r40, r41, [r39]);
              r1[16] = r29;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 2320:
              handler = 3161;
              r39 = r1[7];
              r40 = r39[2];
              r43 = r40.fs;
              r42 = r43.slice;
              r40 = r39[0];
              r49 = r40.bytePath;
              r48 = r39[6];
              r46 = r39[4];
              r50 = r43;
              r47 = 0;
              r40 = Reflect.apply(r42, r50, [r49, r48, r47, r46]);
              r1[16] = r30;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 2392:
              handler = 3161;
              r39 = r1[7];
              r40 = r39[2];
              r43 = r40.fs;
              r42 = r43.slice;
              r49 = r39[1];
              r48 = r39[7];
              r39 = r39[0];
              r46 = r39.rangeStart;
              r50 = r43;
              r47 = 0;
              r40 = Reflect.apply(r42, r50, [r49, r48, r47, r46]);
              r1[16] = r31;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 2464:
              handler = 3161;
              r39 = H.globalValue("Error");
              r40 = void 0;
              r50 = r40;
              r49 = r32;
              r39 = Reflect.construct(r39, [r49]);
              r39 = H.isObject(r39) ? r39 : r40;
              throw r39;
            case 2490:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 2509:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 2518:
              handler = 3161;
              if (r3 === r5) { block = 2830; continue; }
              if (r3 === r4) { block = 2811; continue; }
              r41 = r1[8];
              r39 = r1[7];
              r40 = r0.size;
              r40 = Reflect.apply(r41, r35, [r40]);
              r39[3] = r40;
              r39 = r39[0];
              r39 = r39.interrupted;
              r41 = r1[7];
              if (r39) { block = 2577; continue; }
              r40 = r41[3];
              block = 2655; continue;
            case 2577:
              handler = 3161;
              r39 = r1[6];
              r43 = H.globalValue("Math");
              r42 = r43.floor;
              r44 = r41[3];
              r45 = r39[0];
              r41 = r39[1];
              r41 = r41[8];
              r41 = Reflect.apply(r45, r35, [r41]);
              r41 = r41.DELIVERABLE_CHUNK_BYTES;
              r41 = r44 / r41;
              r41 = Reflect.apply(r42, r43, [r41]);
              r42 = r39[0];
              r39 = r39[1];
              r39 = r39[8];
              r39 = Reflect.apply(r42, r35, [r39]);
              r39 = r39.DELIVERABLE_CHUNK_BYTES;
              r40 = r41 * r39;
            case 2655:
              handler = 3161;
              r39 = r1[7];
              r39[4] = r40;
              r40 = r39[4];
              r39 = r39[0];
              r39 = r39.rangeLength;
              if (r40 > r39) { block = 2785; continue; }
              r39 = r1[7];
              r39 = r39[0];
              r39 = r39.interrupted;
              if (r39) { block = 2720; continue; }
              r39 = r1[7];
              r40 = r39[4];
              r39 = r39[0];
              r39 = r39.rangeLength;
              if (!(r40 === r39)) { block = 2785; continue; }
            case 2720:
              handler = 3161;
              r39 = r1[7];
              r40 = H.globalValue("Number");
              r1[9] = r40;
              r40 = r39[2];
              r41 = r40.fs;
              r40 = r41.stat;
              r39 = r39[1];
              r40 = Reflect.apply(r40, r41, [r39]);
              r1[16] = r7;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 2785:
              handler = 3161;
              r39 = H.globalValue("Error");
              r40 = void 0;
              r50 = r40;
              r49 = r33;
              r39 = Reflect.construct(r39, [r49]);
              r39 = H.isObject(r39) ? r39 : r40;
              throw r39;
            case 2811:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 2830:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 2839:
              handler = 3161;
              if (r3 === r5) { block = 2946; continue; }
              if (r3 === r4) { block = 2927; continue; }
              r39 = r1[7];
              r40 = r0.default;
              r39[2] = r40;
              r40 = H.globalValue("Number");
              r1[8] = r40;
              r40 = r39[2];
              r41 = r40.fs;
              r40 = r41.stat;
              r39 = r39[0];
              r39 = r39.bytePath;
              r40 = Reflect.apply(r40, r41, [r39]);
              r1[16] = r4;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 2927:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 2946:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 2955:
              handler = 3161;
              if (r3 === r5) { block = 3110; continue; }
              if (r3 === r4) { block = 3091; continue; }
              r1[6] = r36;
              r39 = H.scope(null);
              r1[7] = r39;
              r40 = r1[0];
              r39[0] = r40;
              r40 = r1[1];
              r39[1] = r40;
              r39[2] = r35;
              r39[3] = r35;
              r39[4] = r35;
              r39[5] = r35;
              r39[6] = r35;
              r39[7] = r35;
              r40 = r36[0];
              r39 = r36[1];
              r39 = r39[15];
              r41 = Reflect.apply(r40, r35, [r39]);
              r39 = r36[1];
              r40 = r39[14];
              r39 = r36[1];
              r39 = r39.paths;
              r40 = Reflect.apply(r41, r35, [r40, r39]);
              r1[16] = r5;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 3091:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 3110:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 3119:
              handler = 3161;
              if (r3 === r5) { block = 3152; continue; }
              if (r3 === r4) { block = 3133; continue; }
              r39 = r1[10];
              throw r39;
            case 3133:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r39 = {value: null, done: true};
              r39.value = r0;
              return r39;
            case 3152:
              handler = 3161;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 3161:
              handler = -1;
              r39 = caught;
              r6 = r39;
              r1[15] = r39;
              r39 = r1[14];
              if (r37 === r39) { block = 3187; continue; }
              r1[16] = r38;
              block = 149; continue;
            case 3187:
              handler = -1;
              r2 = r7;
              r1[17] = r7;
              throw r6;
            case 3196:
              handler = -1;
              if (r3 === r5) { block = 3228; continue; }
              if (r3 === r4) { block = 3216; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3216:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3228:
              handler = -1;
              throw r0;
            case 3230:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[17] = r0;
              r49 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r49);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31866 · ?anon_0_
  function make31866(env) {
    return H.capture(function fn31866(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[30];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 3588; continue; }
              r0 = arg2;
              r3 = arg1;
              r45 = r2;
              r7 = 3;
              r44 = 14;
              r43 = 18;
              r5 = 1;
              r42 = 0;
              r41 = void 0;
              r40 = env.p;
              r39 = globalThis;
              r38 = 36;
              r37 = ".tmp";
              r36 = "-";
              r35 = "/head-";
              r34 = "";
              r33 = 5;
              r32 = 6;
              r31 = 4;
              r30 = 16;
              r29 = 17;
              r28 = "iterator.next() did not return an object";
              r27 = Symbol;
              r26 = "iterator is not an object";
              r25 = 9;
              r24 = 8;
              r23 = 11;
              r22 = 7;
              r21 = 12;
              r20 = null;
              r19 = "file://";
              r18 = 13;
              r17 = 10;
              r16 = 15;
              r15 = 21;
              r14 = 22;
              r13 = 20;
              r12 = 19;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r45 === r7) { block = 3554; continue; }
            case 174:
              handler = 3493;
              r2 = r4;
              r1[30] = r4;
              r45 = r1[29];
              switch (r45) {
                case 0: block = 3022; break;
                case 1: block = 2668; break;
                case 2: block = 2580; break;
                case 3: block = 2220; break;
                case 4: block = 2178; break;
                case 5: block = 2016; break;
                case 6: block = 1836; break;
                case 7: block = 1567; break;
                case 8: block = 1452; break;
                case 9: block = 1393; break;
                case 10: block = 1334; break;
                case 11: block = 1275; break;
                case 12: block = 1216; break;
                case 13: block = 1157; break;
                case 14: block = 1069; break;
                case 15: block = 1027; break;
                case 16: block = 772; break;
                case 17: block = 495; break;
                case 18: block = 380; break;
                case 19: block = 321; break;
                case 20: block = 262; break;
                case 21: block = 203; break;
                default: block = 3434;
              }
              continue;
            case 203:
              handler = 3493;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[12];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 234:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 253:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 262:
              handler = 3493;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[13];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 293:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 312:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 321:
              handler = 3493;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 352; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[23];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 352:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 371:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 380:
              handler = 3493;
              r63 = r1[21];
              r47 = r1[28];
              r6 = r47;
              r1[27] = r4;
              r62 = r8;
              r46 = H.method(r63, r62);
              if (r46 === r41) { block = 455; continue; }
              r45 = r1[21];
              r45 = Reflect.apply(r46, r45, [r47]);
              r63 = r45;
              r62 = r9;
              r46 = H.verify(r63, r62);
              r46 = r45.done;
              if (r46) { block = 446; continue; }
              r1[29] = r29;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              return r45;
            case 446:
              handler = 3493;
              r1[11] = r45;
              block = 2417; continue;
            case 455:
              handler = 3493;
              r63 = r1[21];
              r62 = r10;
              r46 = H.method(r63, r62);
              if (r46 === r41) { block = 485; continue; }
              r45 = r1[21];
              r63 = Reflect.apply(r46, r45, []);
              r62 = r11;
              r45 = H.verify(r63, r62);
            case 485:
              handler = 3493;
              r63 = "yield* delegate must have a .throw() method";
              r45 = H.invalid(r63);
            case 495:
              handler = 3493;
              r1[27] = r7;
              if (r3 === r5) { block = 763; continue; }
              r1[13] = r0;
              r1[10] = r0;
              if (r3 === r4) { block = 530; continue; }
              r1[27] = r4;
              r47 = r0;
              block = 2369; continue;
            case 530:
              handler = 3493;
              r1[10] = r0;
              r1[27] = r4;
              r63 = r1[21];
              r62 = r10;
              r48 = H.method(r63, r62);
              if (r48 === r41) { block = 686; continue; }
              r46 = r1[21];
              r45 = r1[10];
              r45 = Reflect.apply(r48, r46, [r45]);
              r63 = r45;
              r62 = r11;
              r46 = H.verify(r63, r62);
              r46 = r45.done;
              if (r46) { block = 600; continue; }
              r1[29] = r29;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              return r45;
            case 600:
              handler = 3493;
              r45 = r45.value;
              r1[23] = r45;
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r12;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 686:
              handler = 3493;
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r13;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 763:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 772:
              handler = 3493;
              if (r3 === r5) { block = 1018; continue; }
              r1[12] = r0;
              if (r3 === r4) { block = 941; continue; }
              r45 = r1[17];
              r46 = r45[9];
              r46 = Reflect.apply(r46, r41, []);
              r46 = {};
              r1[24] = r46;
              r49 = r45[4];
              r48 = H.globalValue("HermesInternal");
              r48 = r48.concat;
              r48 = Reflect.apply(r48, r19, [r49]);
              H.own(r46, "uri", r48);
              r48 = r45[4];
              H.own(r46, "path", r48);
              r48 = r45[13];
              H.own(r46, "mediaType", r48);
              r45 = r45[12];
              H.own(r46, "byteLength", r45);
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r14;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 941:
              handler = 3493;
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r15;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1018:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1027:
              handler = 3493;
              if (r3 === r5) { block = 1060; continue; }
              if (r3 === r4) { block = 1041; continue; }
              r45 = r1[20];
              throw r45;
            case 1041:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 1060:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1069:
              handler = 3493;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r1[28];
              r6 = r48;
              r1[20] = r48;
              r1[27] = r42;
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r16;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1157:
              handler = 3493;
              if (r3 === r5) { block = 1207; continue; }
              if (r3 === r4) { block = 1188; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[19];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 1188:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 1207:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1216:
              handler = 3493;
              if (r3 === r5) { block = 1266; continue; }
              if (r3 === r4) { block = 1247; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[14];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 1247:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 1266:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1275:
              handler = 3493;
              if (r3 === r5) { block = 1325; continue; }
              if (r3 === r4) { block = 1306; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[15];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 1306:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 1325:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1334:
              handler = 3493;
              if (r3 === r5) { block = 1384; continue; }
              if (r3 === r4) { block = 1365; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[26];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 1365:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 1384:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1393:
              handler = 3493;
              if (r3 === r5) { block = 1443; continue; }
              if (r3 === r4) { block = 1424; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[25];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 1424:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 1443:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1452:
              handler = 3493;
              if (r3 === r5) { block = 1558; continue; }
              r1[26] = r0;
              if (r3 === r4) { block = 1481; continue; }
              r45 = r1[17];
              r45 = r45[9];
              r45 = Reflect.apply(r45, r41, []);
              block = 1863; continue;
            case 1481:
              handler = 3493;
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r17;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1558:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1567:
              handler = 3493;
              if (r3 === r5) { block = 1827; continue; }
              r1[14] = r0;
              if (r3 === r4) { block = 1750; continue; }
              r45 = r1[17];
              r46 = r45[9];
              r46 = Reflect.apply(r46, r41, []);
              r48 = r45[5];
              r46 = r45[12];
              r46 = Reflect.apply(r48, r41, [r46, r20]);
              r46 = {};
              r1[19] = r46;
              r49 = r45[4];
              r48 = H.globalValue("HermesInternal");
              r48 = r48.concat;
              r48 = Reflect.apply(r48, r19, [r49]);
              H.own(r46, "uri", r48);
              r48 = r45[4];
              H.own(r46, "path", r48);
              r48 = r45[13];
              H.own(r46, "mediaType", r48);
              r45 = r45[12];
              H.own(r46, "byteLength", r45);
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r18;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1750:
              handler = 3493;
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r21;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1827:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 1836:
              handler = 3493;
              if (r3 === r5) { block = 2007; continue; }
              r1[15] = r0;
              if (r3 === r4) { block = 1930; continue; }
              r45 = r1[17];
              r45 = r45[9];
              r45 = Reflect.apply(r45, r41, []);
            case 1863:
              handler = 3493;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[8];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.forgetDeliverableResume;
              r45 = r45[4];
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r22;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1930:
              handler = 3493;
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r23;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 2007:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 2016:
              handler = 3493;
              if (r3 === r5) { block = 2169; continue; }
              r1[25] = r0;
              if (r3 === r4) { block = 2092; continue; }
              r45 = r1[17];
              r46 = r1[16];
              r48 = r45[9];
              r48 = Reflect.apply(r48, r41, []);
              r48 = r46[25];
              r46 = r45[11];
              r45 = r45[4];
              r46 = Reflect.apply(r48, r41, [r46, r45]);
              r1[29] = r24;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 2092:
              handler = 3493;
              r1[27] = r42;
              r45 = r1[17];
              r46 = r1[16];
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r48, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r25;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 2169:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 2178:
              handler = 3493;
              if (r3 === r5) { block = 2211; continue; }
              if (r3 === r4) { block = 2192; continue; }
              r45 = r1[18];
              throw r45;
            case 2192:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 2211:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 2220:
              handler = 3493;
              if (r3 === r5) { block = 2571; continue; }
              if (r3 === r4) { block = 2552; continue; }
              r45 = r1[17];
              r45[14] = r0;
              r45 = r45[9];
              r45 = Reflect.apply(r45, r41, []);
              r45 = r1[17];
              r46 = r1[16];
              r1[27] = r4;
              r48 = make36594(r45);
              r45[15] = r48;
              r48 = r46[0];
              r46 = r46[1];
              r46 = r46[8];
              r46 = Reflect.apply(r48, r41, [r46]);
              r48 = r46.contiguousCoverage;
              r46 = r45[14];
              r46 = Reflect.apply(r48, r41, [r46]);
              r45 = r45[12];
              if (!(r46 < r45)) { block = 2477; continue; }
            case 2314:
              handler = 3493;
              r45 = r1[17];
              r45 = r45[15];
              r46 = Reflect.apply(r45, r41, []);
              r45 = r27.iterator;
              r45 = r46[r45];
              r45 = Reflect.apply(r45, r46, []);
              r1[21] = r45;
              r63 = r45;
              r62 = r26;
              r46 = H.verify(r63, r62);
              r45 = r45.next;
              r1[22] = r45;
              r1[10] = r41;
              r47 = void 0;
            case 2369:
              handler = 3493;
              r46 = r1[22];
              r45 = r1[21];
              r45 = Reflect.apply(r46, r45, [r47]);
              r63 = r45;
              r62 = r28;
              r46 = H.verify(r63, r62);
              r1[11] = r45;
              r46 = r45.done;
              if (r46) { block = 2417; continue; }
              r1[29] = r29;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              return r45;
            case 2417:
              handler = 3493;
              r45 = r1[11];
              r45 = r45.value;
              r45 = r1[17];
              r46 = r1[16];
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[8];
              r46 = Reflect.apply(r47, r41, [r46]);
              r47 = r46.contiguousCoverage;
              r46 = r45[14];
              r46 = Reflect.apply(r47, r41, [r46]);
              r45 = r45[12];
              if (r46 < r45) { block = 2314; continue; }
            case 2477:
              handler = 3493;
              r45 = r1[17];
              r46 = r1[16];
              r47 = r45[9];
              r47 = Reflect.apply(r47, r41, []);
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[8];
              r46 = Reflect.apply(r47, r41, [r46]);
              r46 = r46.forgetDeliverableResume;
              r45 = r45[4];
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r30;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 2552:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 2571:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 2580:
              handler = 3493;
              r45 = r1[17];
              r46 = r1[16];
              r47 = r1[28];
              r6 = r47;
              r1[18] = r47;
              r1[27] = r42;
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r47, r41, [r46]);
              r46 = r46.unlinkQuietly;
              r45 = r45[11];
              r45 = r45.bytePath;
              r46 = Reflect.apply(r46, r41, [r45]);
              r1[29] = r31;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 2668:
              handler = 3493;
              if (r3 === r5) { block = 3013; continue; }
              if (r3 === r4) { block = 2994; continue; }
              r45 = r1[17];
              r45[11] = r0;
              r46 = r45[11];
              r46 = r46.totalBytes;
              r45[12] = r46;
              r46 = r45[11];
              r46 = r46.mediaType;
              r45[13] = r46;
              r46 = r45[9];
              r46 = Reflect.apply(r46, r41, []);
              r45 = r45[11];
              r46 = r45.complete;
              r45 = r1[17];
              if (r46) { block = 2815; continue; }
              r46 = r1[16];
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[8];
              r46 = Reflect.apply(r47, r41, [r46]);
              r49 = r46.prepareDeliverableResume;
              r48 = r45[3];
              r47 = r45[4];
              r46 = r45[12];
              r47 = Reflect.apply(r49, r41, [r48, r47, r46]);
              r1[29] = r7;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r46 = {value: null, done: false};
              r46.value = r47;
              return r46;
            case 2815:
              handler = 3493;
              r1[27] = r5;
              r46 = r45[10];
              if (!r46) { block = 2839; continue; }
              r45 = r45[11];
              r45 = r45.plainAppend;
              if (r45) { block = 2917; continue; }
            case 2839:
              handler = 3493;
              r45 = r1[17];
              r46 = r1[16];
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[6];
              r46 = Reflect.apply(r47, r41, [r46]);
              r47 = r46.promotePart;
              r46 = r45[11];
              r46 = r46.bytePath;
              r45 = r45[4];
              r46 = Reflect.apply(r47, r41, [r46, r45]);
              r1[29] = r32;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 2917:
              handler = 3493;
              r45 = r1[17];
              r46 = r1[16];
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[8];
              r46 = Reflect.apply(r47, r41, [r46]);
              r48 = r46.prepareDeliverableResume;
              r47 = r45[3];
              r46 = r45[4];
              r45 = r45[12];
              r46 = Reflect.apply(r48, r41, [r47, r46, r45]);
              r1[29] = r33;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 2994:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 3013:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 3022:
              handler = 3493;
              if (r3 === r5) { block = 3425; continue; }
              if (r3 === r4) { block = 3406; continue; }
              r1[16] = r40;
              r46 = H.scope(r40);
              r1[17] = r46;
              r50 = r1[0];
              r46[0] = r50;
              r49 = r1[1];
              r46[1] = r49;
              r48 = r1[2];
              r46[2] = r48;
              r45 = r1[3];
              r46[3] = r45;
              r45 = r1[4];
              r46[4] = r45;
              r52 = r1[5];
              r46[5] = r52;
              r54 = r1[6];
              r46[6] = r54;
              r55 = r1[7];
              r46[7] = r55;
              r53 = r1[8];
              r46[8] = r53;
              r45 = r1[9];
              r46[9] = r45;
              r46[10] = r41;
              r46[11] = r41;
              r46[12] = r41;
              r46[13] = r41;
              r46[14] = r41;
              r46[15] = r41;
              r45 = r50.session;
              r45 = r45.proto;
              r45 = r45 !== r4;
              r46[10] = r45;
              r47 = r40[45];
              r51 = r40[0];
              r46 = r40[1];
              r46 = r46[6];
              r46 = Reflect.apply(r51, r41, [r46]);
              r46 = r46.cacheDir;
              r57 = Reflect.apply(r46, r41, []);
              r51 = H.globalValue("Date");
              r46 = r51.now;
              r51 = Reflect.apply(r46, r51, []);
              r46 = r51.toString;
              r61 = Reflect.apply(r46, r51, [r38]);
              r51 = H.globalValue("Math");
              r46 = r51.random;
              r51 = Reflect.apply(r46, r51, []);
              r46 = r51.toString;
              r51 = Reflect.apply(r46, r51, [r38]);
              r46 = r51.slice;
              r59 = Reflect.apply(r46, r51, [r4]);
              r46 = H.globalValue("HermesInternal");
              r46 = r46.concat;
              r64 = r34;
              r63 = r57;
              r62 = r35;
              r60 = r36;
              r58 = r37;
              r46 = Reflect.apply(r46, r64, [r63, r62, r61, r60, r59, r58]);
              if (r45) { block = 3327; continue; }
              r45 = {route: null, text: null, signal: null, onProgress: null, allowLegacyFull: true};
              r45.route = r55;
              r45.text = r54;
              r45.signal = r53;
              r45.onProgress = r52;
              block = 3356; continue;
            case 3327:
              handler = 3493;
              r51 = {route: null, text: null, signal: null, onProgress: null, unbounded: true};
              r51.route = r55;
              r51.text = r54;
              r51.signal = r53;
              r51.onProgress = r52;
              r45 = r51;
            case 3356:
              handler = 3493;
              r64 = void 0;
              r63 = r50;
              r62 = r49;
              r61 = r48;
              r60 = 0;
              r59 = r46;
              r58 = r45;
              r46 = Reflect.apply(r47, r64, [r63, r62, r61, r60, r59, r58]);
              r1[29] = r5;
              r2 = r5;
              r1[30] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 3406:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 3425:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 3434:
              handler = 3493;
              if (r3 === r5) { block = 3484; continue; }
              if (r3 === r4) { block = 3465; continue; }
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r46 = r1[24];
              r45 = {value: null, done: true};
              r45.value = r46;
              return r45;
            case 3465:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              handler = -1;
              r45 = {value: null, done: true};
              r45.value = r0;
              return r45;
            case 3484:
              handler = 3493;
              r2 = r7;
              r1[30] = r7;
              throw r0;
            case 3493:
              handler = -1;
              r45 = caught;
              r6 = r45;
              r1[28] = r45;
              r45 = r1[27];
              if (r42 === r45) { block = 3545; continue; }
              if (r5 === r45) { block = 3536; continue; }
              if (r4 === r45) { block = 3527; continue; }
              r1[29] = r43;
              block = 174; continue;
            case 3527:
              handler = -1;
              r1[29] = r44;
              block = 174; continue;
            case 3536:
              handler = -1;
              r1[29] = r4;
              block = 174; continue;
            case 3545:
              handler = -1;
              r2 = r7;
              r1[30] = r7;
              throw r6;
            case 3554:
              handler = -1;
              if (r3 === r5) { block = 3586; continue; }
              if (r3 === r4) { block = 3574; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3574:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3586:
              handler = -1;
              throw r0;
            case 3588:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[30] = r0;
              r63 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r63);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31867 · ?anon_0_
  function make31867(env) {
    return H.capture(function fn31867(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 756; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = "download";
              if (r13 === r7) { block = 722; continue; }
            case 55:
              handler = 687;
              r2 = r4;
              r1[16] = r4;
              r13 = r1[15];
              if (r12 === r13) { block = 458; continue; }
              if (r5 === r13) { block = 252; continue; }
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 220; continue; }
              r13 = r1[11];
              r14 = r1[12];
              r13[13] = r0;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[18];
              r14 = Reflect.apply(r15, r10, [r14]);
              r16 = r14.resolveTransferFailure;
              r15 = r13[2];
              r14 = r15.split;
              r13 = new RegExp("[\\\\/]", "");
              r14 = Reflect.apply(r14, r15, [r13]);
              r13 = r14.pop;
              r15 = Reflect.apply(r13, r14, []);
              if (r15) { block = 178; continue; }
              r13 = r1[11];
              r15 = r13[2];
            case 178:
              handler = 687;
              r13 = r1[11];
              r14 = r13[2];
              r14 = Reflect.apply(r16, r10, [r8, r15, r14]);
              r14 = r13[13];
              r1[14] = r12;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 220:
              handler = 687;
              r1[14] = r12;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 243:
              handler = 687;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 252:
              handler = 687;
              r13 = r1[11];
              r14 = r1[13];
              r6 = r14;
              r1[14] = r12;
              r13[14] = r14;
              r14 = r13[6];
              r15 = r14 == r9;
              r13 = void 0;
              if (r15) { block = 290; continue; }
              r13 = r14.aborted;
            case 290:
              handler = 687;
              if (r13) { block = 448; continue; }
              r13 = r1[11];
              r14 = r1[12];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[18];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.reportTransferFailure;
              r14 = r13[14];
              r17 = r13[2];
              r16 = r17.split;
              r13 = new RegExp("[\\\\/]", "");
              r16 = Reflect.apply(r16, r17, [r13]);
              r13 = r16.pop;
              r17 = Reflect.apply(r13, r16, []);
              if (r17) { block = 380; continue; }
              r13 = r1[11];
              r17 = r13[2];
            case 380:
              handler = 687;
              r13 = {operation: "download", name: null, stage: "prepare", sourcePath: null, destinationPath: null, sessionId: null};
              r16 = r1[11];
              r13.name = r17;
              r17 = r16[2];
              r13.sourcePath = r17;
              r16 = r16[7];
              r1[10] = r16;
              if (!(r16 == r9)) { block = 422; continue; }
              r1[10] = r10;
            case 422:
              handler = 687;
              r16 = r1[11];
              r17 = r1[10];
              r13.destinationPath = r17;
              r16 = r16[1];
              r13.sessionId = r16;
              r13 = Reflect.apply(r15, r10, [r14, r13]);
            case 448:
              handler = 687;
              r13 = r1[11];
              r13 = r13[14];
              throw r13;
            case 458:
              handler = 687;
              if (r3 === r5) { block = 678; continue; }
              if (r3 === r4) { block = 659; continue; }
              r1[12] = r11;
              r13 = H.scope(r11);
              r1[11] = r13;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              r13[2] = r14;
              r14 = r1[3];
              r13[3] = r14;
              r14 = r1[4];
              r13[4] = r14;
              r14 = r1[5];
              r13[5] = r14;
              r16 = r1[6];
              r13[6] = r16;
              r14 = r1[7];
              r13[7] = r14;
              r14 = r1[8];
              r13[8] = r14;
              r14 = r1[9];
              r13[9] = r14;
              r13[13] = r10;
              r13[10] = r12;
              r13[11] = r9;
              r14 = make36595(r13);
              r13[12] = r14;
              r1[14] = r5;
              r15 = r11[0];
              r14 = r11[1];
              r14 = r14[17];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.withDownloadRetry;
              r14 = make36597(r13);
              r13 = make36596(r13);
              r14 = Reflect.apply(r15, r10, [r13, r16, r14]);
              r1[15] = r4;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 659:
              handler = 687;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 678:
              handler = 687;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 687:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[13] = r13;
              r13 = r1[14];
              if (r12 === r13) { block = 713; continue; }
              r1[15] = r5;
              block = 55; continue;
            case 713:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 722:
              handler = -1;
              if (r3 === r5) { block = 754; continue; }
              if (r3 === r4) { block = 742; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 742:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 754:
              handler = -1;
              throw r0;
            case 756:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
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

  // F31868 · ?anon_0_
  function make31868(env) {
    return H.capture(function fn31868(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[18];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2711; continue; }
              r0 = arg2;
              r3 = arg1;
              r27 = r2;
              r7 = 3;
              r26 = 5;
              r25 = 0;
              r24 = void 0;
              r23 = globalThis;
              r22 = "svc.file.needsUpdate";
              r5 = 1;
              r21 = null;
              r20 = env.p;
              r19 = 6;
              r18 = "http-";
              r17 = "network";
              r16 = "svc.file.networkDown";
              r15 = 403;
              r14 = 401;
              r13 = "";
              r12 = 4;
              r11 = "file://";
              r10 = "timeout";
              r9 = "cancelled";
              r8 = "AbortError";
              if (r27 === r7) { block = 2677; continue; }
            case 114:
              handler = 2642;
              r2 = r4;
              r1[18] = r4;
              r27 = r1[17];
              if (r25 === r27) { block = 2074; continue; }
              if (r5 === r27) { block = 2035; continue; }
              if (r4 === r27) { block = 976; continue; }
              if (r7 === r27) { block = 825; continue; }
              if (r12 === r27) { block = 717; continue; }
              if (r26 === r27) { block = 239; continue; }
              if (r3 === r5) { block = 230; continue; }
              if (r3 === r4) { block = 207; continue; }
              r27 = r1[13];
              r27[22] = r0;
              r28 = r27[22];
              r1[16] = r25;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r28;
              return r27;
            case 207:
              handler = 2642;
              r1[16] = r25;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 230:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 239:
              handler = 2642;
              r28 = r1[13];
              r27 = r1[14];
              r29 = r1[15];
              r6 = r29;
              r1[16] = r25;
              r28[24] = r29;
              r28 = r28[24];
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r29, r24, [r27]);
              r27 = r27.DeliverableCancelledError;
              r28 = r28 instanceof r27;
              r27 = r1[13];
              r27 = r27[24];
              if (r28) { block = 715; continue; }
              r29 = r27 == r21;
              r28 = void 0;
              if (r29) { block = 321; continue; }
              r28 = r27.name;
            case 321:
              handler = 2642;
              if (r28 === r8) { block = 671; continue; }
              r29 = r1[13];
              r28 = r1[14];
              r29 = r29[24];
              r30 = r28[0];
              r28 = r28[1];
              r28 = r28[13];
              r28 = Reflect.apply(r30, r24, [r28]);
              r28 = r28.DownloadClockSkew;
              r28 = r29 instanceof r28;
              r29 = r1[13];
              if (r28) { block = 624; continue; }
              r28 = r1[14];
              r30 = r29[24];
              r31 = r28[0];
              r28 = r28[1];
              r28 = r28[22];
              r28 = Reflect.apply(r31, r24, [r28]);
              r28 = r28.ApiError;
              r28 = r30 instanceof r28;
              r30 = r1[13];
              if (r28) { block = 618; continue; }
              r28 = r1[14];
              r31 = r30[24];
              r32 = r28[0];
              r28 = r28[1];
              r28 = r28[16];
              r28 = Reflect.apply(r32, r24, [r28]);
              r28 = r28.NativeDownloadError;
              r32 = r31 instanceof r28;
              r28 = r1[13];
              r31 = r28[24];
              if (r32) { block = 470; continue; }
              throw r31;
            case 470:
              handler = 2642;
              r31 = r31.bytes;
              r28 = r28[24];
              r28 = r28.code;
              if (r28 === r9) { block = 574; continue; }
              r28 = r1[13];
              r28 = r28[24];
              r28 = r28.code;
              if (r28 === r17) { block = 522; continue; }
              r28 = r1[13];
              r28 = r28[24];
              r28 = r28.code;
              if (!(r28 === r10)) { block = 564; continue; }
            case 522:
              handler = 2642;
              r28 = r1[13];
              r31 = r28[24];
              r28[13] = r31;
              r28 = r28[24];
              r31 = r28.message;
              if (r31) { block = 554; continue; }
              r28 = r1[13];
              r31 = r28[12];
            case 554:
              handler = 2642;
              r28 = r1[13];
              r28[12] = r31;
              block = 639; continue;
            case 564:
              handler = 2642;
              r31 = r1[13];
              r31 = r31[24];
              throw r31;
            case 574:
              handler = 2642;
              r31 = r1[14];
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[9];
              r31 = Reflect.apply(r32, r24, [r31]);
              r31 = r31.DeliverableCancelledError;
              r32 = void 0;
              r58 = r32;
              r31 = Reflect.construct(r31, []);
              r31 = H.isObject(r31) ? r31 : r32;
              throw r31;
            case 618:
              handler = 2642;
              r30 = r30[24];
              throw r30;
            case 624:
              handler = 2642;
              r30 = r29[20];
              r30 = r30 - r5;
              r29[20] = r30;
              r28 = r29;
            case 639:
              handler = 2642;
              r29 = r28[20];
              r29 = r29 + r5;
              r28[20] = r29;
              r29 = r28[20];
              r28 = r28[19];
              if (r29 < r28) { block = 1645; continue; }
              block = 1334; continue;
            case 671:
              handler = 2642;
              r28 = r1[14];
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[9];
              r28 = Reflect.apply(r29, r24, [r28]);
              r28 = r28.DeliverableCancelledError;
              r29 = void 0;
              r58 = r29;
              r28 = Reflect.construct(r28, []);
              r28 = H.isObject(r28) ? r28 : r29;
              throw r28;
            case 715:
              handler = 2642;
              throw r27;
            case 717:
              handler = 2642;
              if (r3 === r5) { block = 816; continue; }
              if (r3 === r4) { block = 797; continue; }
              r27 = r1[13];
              r28 = {};
              r56 = r27[15];
              r57 = r28;
              r29 = H.spread(r57, r56);
              r30 = r27[7];
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r29 = Reflect.apply(r29, r11, [r30]);
              H.own(r28, "uri", r29);
              r27 = r27[7];
              H.own(r28, "path", r27);
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r28;
              return r27;
            case 797:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 816:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 825:
              handler = 2642;
              if (r3 === r5) { block = 967; continue; }
              if (r3 === r4) { block = 948; continue; }
              r27 = r1[13];
              r27[15] = r0;
              r28 = r27[7];
              if (!(r28 === r21)) { block = 875; continue; }
              r29 = r27[15];
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 875:
              handler = 2642;
              r28 = r1[14];
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[6];
              r28 = Reflect.apply(r29, r24, [r28]);
              r29 = r28.promotePart;
              r28 = r27[15];
              r28 = r28.path;
              r27 = r27[7];
              r28 = Reflect.apply(r29, r24, [r28, r27]);
              r1[17] = r12;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 948:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 967:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 976:
              handler = 2642;
              if (r3 === r5) { block = 2026; continue; }
              if (r3 === r4) { block = 2007; continue; }
              r27 = r1[13];
              r27[12] = r13;
              r28 = r27[9];
              if (r28 === r24) { block = 1020; continue; }
              r29 = r27[9];
              r28 = [];
              r28[0] = r29;
              block = 1037; continue;
            case 1020:
              handler = 2642;
              r29 = r1[14];
              r29 = r29[53];
              r27 = r27[0];
              r28 = Reflect.apply(r29, r24, [r27]);
            case 1037:
              handler = 2642;
              r27 = r1[13];
              r27[14] = r28;
              r28 = r27[8];
              if (r28) { block = 1168; continue; }
              r28 = r27[9];
              if (!(r28 === r24)) { block = 1168; continue; }
              r27 = r27[14];
              r27 = r27.length;
              if (!(r27 > r5)) { block = 1168; continue; }
              r28 = r1[13];
              r27 = r1[14];
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[21];
              r27 = Reflect.apply(r29, r24, [r27]);
              r32 = r27.raceDownloadRoutes;
              r57 = r28[14];
              r27 = make36598(r28);
              r56 = Reflect.apply(r27, r24, []);
              r27 = r28.p;
              r53 = r28[6];
              r54 = make36600(r27);
              r55 = make36599(r27);
              r58 = void 0;
              r28 = Reflect.apply(r32, r58, [r57, r56, r55, r54, r53]);
              r1[17] = r7;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1168:
              handler = 2642;
              r27 = r1[13];
              r27[16] = r25;
              r28 = r27[16];
              r27 = r27[14];
              r27 = r27.length;
              if (!(r28 < r27)) { block = 1370; continue; }
            case 1196:
              handler = 2642;
              r27 = r1[13];
              r28 = r27[6];
              r29 = r28 == r21;
              r27 = void 0;
              if (r29) { block = 1219; continue; }
              r27 = r28.aborted;
            case 1219:
              handler = 2642;
              if (r27) { block = 1963; continue; }
              r27 = r1[13];
              r28 = r1[14];
              r30 = r27[14];
              r29 = r27[16];
              r29 = r30[r29];
              r27[17] = r29;
              r32 = r27[17];
              r30 = r28[0];
              r29 = r28[1];
              r29 = r29[5];
              r29 = Reflect.apply(r30, r24, [r29]);
              r31 = r29.API_BASE;
              r29 = r27[5];
              r30 = r29.endpoint;
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r29 = Reflect.apply(r29, r13, [r32, r31, r30]);
              r27[18] = r29;
              r28 = r28[5];
              r27[19] = r28;
              r27[20] = r25;
              r28 = r27[20];
              r27 = r27[19];
              if (r28 < r27) { block = 1645; continue; }
            case 1334:
              handler = 2642;
              r27 = r1[13];
              r28 = r27[16];
              r28 = r28 + r5;
              r27[16] = r28;
              r28 = r27[16];
              r27 = r27[14];
              r27 = r27.length;
              if (r28 < r27) { block = 1196; continue; }
            case 1370:
              handler = 2642;
              r27 = r1[13];
              r28 = r27[13];
              r29 = r28 == r21;
              r27 = void 0;
              if (r29) { block = 1392; continue; }
              r27 = r28.status;
            case 1392:
              handler = 2642;
              if (r27 === r14) { block = 1523; continue; }
              r27 = r1[13];
              r28 = r27[13];
              r29 = r28 == r21;
              r27 = void 0;
              if (r29) { block = 1421; continue; }
              r27 = r28.status;
            case 1421:
              handler = 2642;
              if (r27 === r15) { block = 1523; continue; }
              r27 = r1[13];
              r27 = r27[13];
              r1[12] = r27;
              if (!(r27 == r21)) { block = 1517; continue; }
              r27 = r1[13];
              r28 = r1[14];
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[16];
              r28 = Reflect.apply(r29, r24, [r28]);
              r29 = r28.NativeDownloadError;
              r27 = r27[12];
              if (r27) { block = 1492; continue; }
              r28 = r1[13];
              r28 = r28[4];
              r27 = Reflect.apply(r28, r24, [r16]);
            case 1492:
              handler = 2642;
              r28 = void 0;
              r58 = r28;
              r57 = r17;
              r56 = r27;
              r27 = Reflect.construct(r29, [r57, r56]);
              r27 = H.isObject(r27) ? r27 : r28;
              r1[12] = r27;
            case 1517:
              handler = 2642;
              r27 = r1[12];
              throw r27;
            case 1523:
              handler = 2642;
              r27 = r1[13];
              r28 = r1[14];
              r30 = r28[0];
              r29 = r28[1];
              r29 = r29[22];
              r29 = Reflect.apply(r30, r24, [r29]);
              r32 = r29.ApiError;
              r29 = r27[13];
              r30 = r29.status;
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r57 = Reflect.apply(r29, r18, [r30]);
              r56 = r27[12];
              r30 = void 0;
              r58 = r30;
              r29 = Reflect.construct(r32, [r57, r56]);
              r29 = H.isObject(r29) ? r29 : r30;
              r27[23] = r29;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[18];
              r28 = Reflect.apply(r29, r24, [r28]);
              r30 = r28.copyTransferErrorContext;
              r29 = r27[13];
              r28 = r27[23];
              r28 = Reflect.apply(r30, r24, [r29, r28]);
              r27 = r27[23];
              throw r27;
            case 1645:
              handler = 2642;
              r28 = r1[13];
              r27 = r1[14];
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[13];
              r27 = Reflect.apply(r29, r24, [r27]);
              r31 = r27.sealDownloadRequest;
              r27 = r28[0];
              r30 = r27.session;
              r29 = r28[18];
              r34 = r28[5];
              r33 = r34.body;
              r32 = r28[1];
              r27 = r28[2];
              r27 = Reflect.apply(r33, r34, [r32, r27]);
              r27 = Reflect.apply(r31, r24, [r30, r29, r27]);
              r28[21] = r27;
              r27 = r1[13];
              r28 = r1[14];
              r1[16] = r5;
              r41 = r28[33];
              r40 = r27[0];
              r39 = r27[1];
              r38 = r27[18];
              r37 = r27[21];
              r31 = r27[5];
              r30 = r31.body;
              r29 = r27[1];
              r28 = r27[2];
              r36 = Reflect.apply(r30, r31, [r29, r28]);
              r35 = r27[2];
              r34 = r27[11];
              r33 = r27[7];
              r32 = r27[3];
              r31 = r27[4];
              r30 = r27[5];
              r29 = r27[6];
              r28 = r27[8];
              r27 = r27[10];
              r1[11] = r27;
              if (!(r27 == r21)) { block = 1887; continue; }
              r42 = r1[13];
              r27 = r1[14];
              r42 = r42[5];
              r43 = r42.endpoint;
              r42 = r27[0];
              r27 = r27[1];
              r27 = r27[5];
              r27 = Reflect.apply(r42, r24, [r27]);
              r27 = r27.PATH;
              r42 = r27.fileRead;
              r27 = null;
              if (!(r43 === r42)) { block = 1883; continue; }
              r42 = r1[13];
              r27 = make36601(r42);
            case 1883:
              handler = 2642;
              r1[11] = r27;
            case 1887:
              handler = 2642;
              r44 = r1[11];
              r58 = void 0;
              r57 = r40;
              r56 = r39;
              r55 = r38;
              r54 = r37;
              r53 = r36;
              r52 = r35;
              r51 = r34;
              r50 = r33;
              r49 = r32;
              r48 = r31;
              r47 = r30;
              r46 = r29;
              r45 = r28;
              r28 = Reflect.apply(r41, r58, [r57, r56, r55, r54, r53, r52, r51, r50, r49, r48, r47, r46, r45, r44]);
              r1[17] = r19;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1963:
              handler = 2642;
              r27 = r1[14];
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r24, [r27]);
              r27 = r27.DeliverableCancelledError;
              r28 = void 0;
              r58 = r28;
              r27 = Reflect.construct(r27, []);
              r27 = H.isObject(r27) ? r27 : r28;
              throw r27;
            case 2007:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2026:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2035:
              handler = 2642;
              if (r3 === r5) { block = 2065; continue; }
              if (!(r3 === r4)) { block = 2402; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2065:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2074:
              handler = 2642;
              if (r3 === r5) { block = 2633; continue; }
              if (r3 === r4) { block = 2614; continue; }
              r1[14] = r20;
              r28 = H.scope(r20);
              r1[13] = r28;
              r30 = r1[0];
              r28[0] = r30;
              r27 = r1[1];
              r28[1] = r27;
              r27 = r1[2];
              r28[2] = r27;
              r27 = r1[3];
              r28[3] = r27;
              r29 = r1[4];
              r28[4] = r29;
              r27 = r1[5];
              r28[5] = r27;
              r27 = r1[6];
              r28[6] = r27;
              r31 = r1[7];
              r28[7] = r31;
              r31 = r1[8];
              r28[8] = r31;
              r31 = r1[9];
              r28[9] = r31;
              r31 = r1[10];
              r28[10] = r31;
              r28[11] = r24;
              r28[12] = r24;
              r28[13] = r24;
              r28[14] = r24;
              r28[15] = r24;
              r28[16] = r24;
              r28[17] = r24;
              r28[18] = r24;
              r28[19] = r24;
              r28[20] = r24;
              r28[21] = r24;
              r28[22] = r24;
              r28[23] = r24;
              r28 = r27 == r21;
              r31 = void 0;
              if (r28) { block = 2258; continue; }
              r31 = r27.aborted;
            case 2258:
              handler = 2642;
              r28 = r20[0];
              r27 = r20[1];
              if (r31) { block = 2582; continue; }
              r31 = r27[16];
              r31 = Reflect.apply(r28, r24, [r31]);
              r31 = r31.canNativeDownload;
              r31 = Reflect.apply(r31, r24, []);
              if (r31) { block = 2322; continue; }
              r33 = H.globalValue("Error");
              r57 = Reflect.apply(r29, r24, [r22]);
              r32 = void 0;
              r58 = r32;
              r31 = Reflect.construct(r33, [r57]);
              r31 = H.isObject(r31) ? r31 : r32;
              throw r31;
            case 2322:
              handler = 2642;
              r31 = r30.session;
              r31 = r31.proto;
              if (!(r31 === r4)) { block = 2387; continue; }
              r32 = r20[0];
              r31 = r20[1];
              r31 = r31[19];
              r31 = Reflect.apply(r32, r24, [r31]);
              r31 = r31.cipherNative;
              r32 = Reflect.apply(r31, r24, []);
              r33 = r32 == r21;
              r31 = void 0;
              if (r33) { block = 2379; continue; }
              r31 = r32.openFile;
            case 2379:
              handler = 2642;
              if (!(typeof r31 === "function")) { block = 2554; continue; }
            case 2387:
              handler = 2642;
              r30 = r30.session;
              r30 = r30.proto;
              if (r30 === r4) { block = 2500; continue; }
            case 2402:
              handler = 2642;
              r30 = r1[13];
              r31 = r1[14];
              r33 = r31[0];
              r32 = r31[1];
              r32 = r32[6];
              r32 = Reflect.apply(r33, r24, [r32]);
              r32 = r32.cacheDir;
              r32 = Reflect.apply(r32, r24, []);
              r30[11] = r32;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[6];
              r31 = Reflect.apply(r32, r24, [r31]);
              r31 = r31.ensureDir;
              r30 = r30[11];
              r31 = Reflect.apply(r31, r24, [r30]);
              r1[17] = r4;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 2500:
              handler = 2642;
              r31 = r20[0];
              r30 = r20[1];
              r30 = r30[20];
              r30 = Reflect.apply(r31, r24, [r30]);
              r30 = r30.ensureRandom;
              r31 = Reflect.apply(r30, r24, []);
              r1[17] = r5;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 2554:
              handler = 2642;
              r31 = H.globalValue("Error");
              r57 = Reflect.apply(r29, r24, [r22]);
              r30 = void 0;
              r58 = r30;
              r29 = Reflect.construct(r31, [r57]);
              r29 = H.isObject(r29) ? r29 : r30;
              throw r29;
            case 2582:
              handler = 2642;
              r27 = r27[9];
              r27 = Reflect.apply(r28, r24, [r27]);
              r27 = r27.DeliverableCancelledError;
              r28 = void 0;
              r58 = r28;
              r27 = Reflect.construct(r27, []);
              r27 = H.isObject(r27) ? r27 : r28;
              throw r27;
            case 2614:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2633:
              handler = 2642;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2642:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[15] = r27;
              r27 = r1[16];
              if (r25 === r27) { block = 2668; continue; }
              r1[17] = r26;
              block = 114; continue;
            case 2668:
              handler = -1;
              r2 = r7;
              r1[18] = r7;
              throw r6;
            case 2677:
              handler = -1;
              if (r3 === r5) { block = 2709; continue; }
              if (r3 === r4) { block = 2697; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2697:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2709:
              handler = -1;
              throw r0;
            case 2711:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[18] = r0;
              r57 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r57);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31869 · ?anon_0_
  function make31869(env) {
    return H.capture(function fn31869(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[38];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 9901; continue; }
              r0 = arg2;
              r3 = arg1;
              r73 = r2;
              r7 = 3;
              r5 = 1;
              r72 = 0;
              r71 = null;
              r70 = void 0;
              r69 = "user";
              r68 = false;
              r67 = "request";
              r66 = true;
              r65 = "identity";
              r64 = globalThis;
              r63 = ".tmp";
              r62 = "/asset-";
              r61 = "";
              r60 = "/part-";
              r59 = "/raw-";
              r58 = env.p;
              r57 = 36;
              r56 = 8;
              r55 = "-";
              r54 = 37;
              r53 = 64;
              r52 = 26;
              r51 = "svc.file.typeMismatch";
              r50 = "unexpected-content";
              r49 = 30;
              r48 = 29;
              r47 = "file://";
              r46 = 31;
              r45 = 35;
              r44 = 34;
              r43 = "timeout";
              r42 = "network";
              r41 = 300;
              r40 = 200;
              r39 = 32;
              r38 = "too-large";
              r37 = 5;
              r36 = 4;
              r35 = 6;
              r34 = 10;
              r33 = 9;
              r32 = "svc.file.networkDown";
              r31 = 20;
              r30 = 19;
              r29 = "x-dsh-range-start";
              r28 = 21;
              r27 = "decrypt";
              r26 = "save";
              r25 = 7;
              r24 = "http-";
              r23 = 400;
              r22 = 16;
              r21 = 15;
              r20 = 18;
              r19 = 17;
              r18 = 12;
              r17 = 11;
              r16 = 14;
              r15 = 13;
              r14 = 23;
              r13 = 22;
              r12 = 25;
              r11 = 24;
              r10 = 28;
              r9 = 27;
              r8 = 33;
              if (r73 === r7) { block = 9867; continue; }
            case 275:
              handler = 9819;
              r2 = r4;
              r1[38] = r4;
              r73 = r1[37];
              switch (r73) {
                case 0: block = 9109; break;
                case 1: block = 8812; break;
                case 2: block = 7239; break;
                case 3: block = 5467; break;
                case 4: block = 5428; break;
                case 5: block = 5369; break;
                case 6: block = 4706; break;
                case 7: block = 4667; break;
                case 8: block = 4608; break;
                case 9: block = 3857; break;
                case 10: block = 3136; break;
                case 11: block = 3097; break;
                case 12: block = 3038; break;
                case 13: block = 2999; break;
                case 14: block = 2940; break;
                case 15: block = 2901; break;
                case 16: block = 2842; break;
                case 17: block = 2803; break;
                case 18: block = 2744; break;
                case 19: block = 2705; break;
                case 20: block = 2646; break;
                case 21: block = 1931; break;
                case 22: block = 1892; break;
                case 23: block = 1833; break;
                case 24: block = 1794; break;
                case 25: block = 1735; break;
                case 26: block = 1051; break;
                case 27: block = 1012; break;
                case 28: block = 953; break;
                case 29: block = 914; break;
                case 30: block = 855; break;
                case 31: block = 539; break;
                case 32: block = 500; break;
                case 33: block = 441; break;
                case 34: block = 402; break;
                case 35: block = 343; break;
                case 36: block = 304; break;
                default: block = 9777;
              }
              continue;
            case 304:
              handler = 9819;
              if (r3 === r5) { block = 334; continue; }
              if (!(r3 === r4)) { block = 9042; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 334:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 343:
              handler = 9819;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 374; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r74 = r1[31];
              r73 = {value: null, done: true};
              r73.value = r74;
              return r73;
            case 374:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 393:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 402:
              handler = 9819;
              if (r3 === r5) { block = 432; continue; }
              if (!(r3 === r4)) { block = 7990; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 432:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 441:
              handler = 9819;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r74 = r1[19];
              r73 = {value: null, done: true};
              r73.value = r74;
              return r73;
            case 472:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 491:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 500:
              handler = 9819;
              if (r3 === r5) { block = 530; continue; }
              if (!(r3 === r4)) { block = 779; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 530:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 539:
              handler = 9819;
              if (r3 === r5) { block = 846; continue; }
              r1[19] = r0;
              r74 = r0;
              if (!(r3 === r4)) { block = 7667; continue; }
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 615; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 615:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 705; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 705; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 705:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 779; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r39;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 779:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r8;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 846:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 855:
              handler = 9819;
              if (r3 === r5) { block = 905; continue; }
              if (r3 === r4) { block = 886; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[30];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 886:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 905:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 914:
              handler = 9819;
              if (r3 === r5) { block = 944; continue; }
              if (!(r3 === r4)) { block = 8593; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 944:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 953:
              handler = 9819;
              if (r3 === r5) { block = 1003; continue; }
              if (r3 === r4) { block = 984; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[20];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 984:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 1003:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 1012:
              handler = 9819;
              if (r3 === r5) { block = 1042; continue; }
              if (!(r3 === r4)) { block = 1659; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 1042:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 1051:
              handler = 9819;
              if (r3 === r5) { block = 1726; continue; }
              r1[20] = r0;
              if (r3 === r4) { block = 1440; continue; }
              r73 = r1[24];
              r73[24] = r0;
              r73 = r73[29];
              r73 = r73.status;
              if (!(r73 === r23)) { block = 1185; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[13];
              r75 = Reflect.apply(r76, r70, [r75]);
              r77 = r75.adoptClockSkew;
              r75 = r73[0];
              r76 = r75.session;
              r75 = r73[2];
              r78 = r75 == r71;
              r73 = void 0;
              if (r78) { block = 1148; continue; }
              r73 = r75.request;
            case 1148:
              handler = 9819;
              r1[17] = r73;
              if (!(r73 == r71)) { block = 1160; continue; }
              r1[17] = r71;
            case 1160:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[17];
              r73 = r73[24];
              r73 = Reflect.apply(r77, r70, [r76, r75, r73]);
              if (r73) { block = 1396; continue; }
            case 1185:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r81 = r75[56];
              r95 = r73[24];
              r76 = r73[29];
              r94 = r76.status;
              r93 = r73[2];
              r92 = r73[0];
              r91 = r73[6];
              r96 = void 0;
              r76 = Reflect.apply(r81, r96, [r95, r94, r93, r92, r91]);
              r73[25] = r76;
              r75 = r75[57];
              r73 = r73[29];
              r73 = r73.status;
              r77 = Reflect.apply(r75, r70, [r73]);
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              if (r77) { block = 1330; continue; }
              r77 = r75[22];
              r77 = Reflect.apply(r76, r70, [r77]);
              r80 = r77.ApiError;
              r77 = r73[29];
              r78 = r77.status;
              r77 = H.globalValue("HermesInternal");
              r77 = r77.concat;
              r95 = Reflect.apply(r77, r24, [r78]);
              r94 = r73[25];
              r78 = void 0;
              r96 = r78;
              r77 = Reflect.construct(r80, [r95, r94]);
              r77 = H.isObject(r77) ? r77 : r78;
              throw r77;
            case 1330:
              handler = 9819;
              r75 = r75[16];
              r75 = Reflect.apply(r76, r70, [r75]);
              r79 = r75.NativeDownloadError;
              r94 = r73[25];
              r75 = r73[29];
              r93 = r75.status;
              r75 = r73[29];
              r92 = r75.bytes;
              r73 = r73[29];
              r91 = r73.headers;
              r75 = void 0;
              r96 = r75;
              r95 = r42;
              r73 = Reflect.construct(r79, [r95, r94, r93, r92, r91]);
              r73 = H.isObject(r73) ? r73 : r75;
              throw r73;
            case 1396:
              handler = 9819;
              r73 = r1[23];
              r75 = r73[0];
              r73 = r73[1];
              r73 = r73[13];
              r73 = Reflect.apply(r75, r70, [r73]);
              r73 = r73.DownloadClockSkew;
              r75 = void 0;
              r96 = r75;
              r73 = Reflect.construct(r73, []);
              r73 = H.isObject(r73) ? r73 : r75;
              throw r73;
            case 1440:
              handler = 9819;
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 1495; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 1495:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 1585; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 1585; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 1585:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 1659; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r9;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 1659:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r10;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 1726:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 1735:
              handler = 9819;
              if (r3 === r5) { block = 1785; continue; }
              if (r3 === r4) { block = 1766; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[29];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 1766:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 1785:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 1794:
              handler = 9819;
              if (r3 === r5) { block = 1824; continue; }
              if (!(r3 === r4)) { block = 2284; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 1824:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 1833:
              handler = 9819;
              if (r3 === r5) { block = 1883; continue; }
              if (r3 === r4) { block = 1864; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[21];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 1864:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 1883:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 1892:
              handler = 9819;
              if (r3 === r5) { block = 1922; continue; }
              if (!(r3 === r4)) { block = 2570; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 1922:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 1931:
              handler = 9819;
              if (r3 === r5) { block = 2637; continue; }
              r1[21] = r0;
              if (r3 === r4) { block = 2351; continue; }
              r73 = r1[24];
              r76 = r1[23];
              r73[23] = r0;
              r75 = {};
              r1[29] = r75;
              r78 = r73[12];
              r77 = H.globalValue("HermesInternal");
              r77 = r77.concat;
              r77 = Reflect.apply(r77, r47, [r78]);
              H.own(r75, "uri", r77);
              r77 = r73[12];
              H.own(r75, "path", r77);
              r76 = r76[51];
              r73 = r73[15];
              r73 = r73.headers;
              r76 = Reflect.apply(r76, r70, [r73]);
              if (r76) { block = 2045; continue; }
              r73 = r1[24];
              r77 = r1[23];
              r77 = r77[52];
              r73 = r73[4];
              r76 = Reflect.apply(r77, r70, [r73]);
            case 2045:
              handler = 9819;
              r73 = r1[24];
              H.own(r75, "mediaType", r76);
              r73 = r73[23];
              H.own(r75, "byteLength", r73);
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 2120; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 2120:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 2210; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 2210; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 2210:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 2284; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r11;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 2284:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r12;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 2351:
              handler = 9819;
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 2406; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 2406:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 2496; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 2496; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 2496:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 2570; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r13;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 2570:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r14;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 2637:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2646:
              handler = 9819;
              if (r3 === r5) { block = 2696; continue; }
              if (r3 === r4) { block = 2677; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[28];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 2677:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 2696:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2705:
              handler = 9819;
              if (r3 === r5) { block = 2735; continue; }
              if (!(r3 === r4)) { block = 6414; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 2735:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2744:
              handler = 9819;
              if (r3 === r5) { block = 2794; continue; }
              if (r3 === r4) { block = 2775; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[27];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 2775:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 2794:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2803:
              handler = 9819;
              if (r3 === r5) { block = 2833; continue; }
              if (!(r3 === r4)) { block = 4246; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 2833:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2842:
              handler = 9819;
              if (r3 === r5) { block = 2892; continue; }
              if (r3 === r4) { block = 2873; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[22];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 2873:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 2892:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2901:
              handler = 9819;
              if (r3 === r5) { block = 2931; continue; }
              if (!(r3 === r4)) { block = 4532; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 2931:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2940:
              handler = 9819;
              if (r3 === r5) { block = 2990; continue; }
              if (r3 === r4) { block = 2971; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[26];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 2971:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 2990:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 2999:
              handler = 9819;
              if (r3 === r5) { block = 3029; continue; }
              if (!(r3 === r4)) { block = 3495; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 3029:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 3038:
              handler = 9819;
              if (r3 === r5) { block = 3088; continue; }
              if (r3 === r4) { block = 3069; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[34];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 3069:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 3088:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 3097:
              handler = 9819;
              if (r3 === r5) { block = 3127; continue; }
              if (!(r3 === r4)) { block = 3781; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 3127:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 3136:
              handler = 9819;
              if (r3 === r5) { block = 3848; continue; }
              r1[34] = r0;
              if (r3 === r4) { block = 3562; continue; }
              r73 = r1[24];
              r73[21] = r0;
              r76 = r73[8];
              r75 = {totalBytes: null, mediaType: null, request: null, plainAppend: null};
              r77 = r73[21];
              r75.totalBytes = r77;
              r77 = r73[20];
              r75.mediaType = r77;
              r77 = r73[18];
              r77 = r77 !== r61;
              r75.plainAppend = r77;
              r76.complete = r75;
              r73[13] = r66;
              r75 = {};
              r1[26] = r75;
              r77 = r73[10];
              r76 = H.globalValue("HermesInternal");
              r76 = r76.concat;
              r76 = Reflect.apply(r76, r47, [r77]);
              H.own(r75, "uri", r76);
              r76 = r73[10];
              H.own(r75, "path", r76);
              r76 = r73[20];
              H.own(r75, "mediaType", r76);
              r73 = r73[21];
              H.own(r75, "byteLength", r73);
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 3331; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 3331:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 3421; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 3421; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 3421:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 3495; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r15;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 3495:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r16;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 3562:
              handler = 9819;
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 3617; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 3617:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 3707; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 3707; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 3707:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 3781; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r17;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 3781:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r18;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 3848:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 3857:
              handler = 9819;
              if (r3 === r5) { block = 4599; continue; }
              r1[22] = r0;
              if (r3 === r4) { block = 4313; continue; }
              r73 = r1[24];
              r73[22] = r0;
              r76 = r73[8];
              r75 = {totalBytes: null, mediaType: null, request: null, plainAppend: false};
              r77 = r73[22];
              r75.totalBytes = r77;
              r77 = r73[20];
              r75.mediaType = r77;
              r77 = r73[2];
              r78 = r77 == r71;
              r73 = void 0;
              if (r78) { block = 3931; continue; }
              r73 = r77.request;
            case 3931:
              handler = 9819;
              r1[16] = r73;
              if (!(r73 == r71)) { block = 3943; continue; }
              r1[16] = r71;
            case 3943:
              handler = 9819;
              r73 = r1[24];
              r77 = r1[16];
              r75.request = r77;
              r76.complete = r75;
              r73[13] = r66;
              r75 = {};
              r1[27] = r75;
              r77 = r73[10];
              r76 = H.globalValue("HermesInternal");
              r76 = r76.concat;
              r76 = Reflect.apply(r76, r47, [r77]);
              H.own(r75, "uri", r76);
              r76 = r73[10];
              H.own(r75, "path", r76);
              r76 = r73[20];
              H.own(r75, "mediaType", r76);
              r73 = r73[22];
              H.own(r75, "byteLength", r73);
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 4082; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 4082:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 4172; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 4172; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 4172:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 4246; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r19;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 4246:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r20;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 4313:
              handler = 9819;
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 4368; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 4368:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 4458; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 4458; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 4458:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 4532; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r21;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 4532:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r22;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 4599:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 4608:
              handler = 9819;
              if (r3 === r5) { block = 4658; continue; }
              if (r3 === r4) { block = 4639; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[33];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 4639:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 4658:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 4667:
              handler = 9819;
              if (r3 === r5) { block = 4697; continue; }
              if (!(r3 === r4)) { block = 5293; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 4697:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 4706:
              handler = 9819;
              if (r3 === r5) { block = 5360; continue; }
              r1[33] = r0;
              if (r3 === r4) { block = 5074; continue; }
              r73 = r1[24];
              r73[16] = r0;
              r73 = r73[15];
              r73 = r73.status;
              if (!(r73 === r23)) { block = 4828; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[13];
              r75 = Reflect.apply(r76, r70, [r75]);
              r77 = r75.adoptClockSkew;
              r75 = r73[0];
              r76 = r75.session;
              r73 = r73[2];
              r75 = null;
              if (!r73) { block = 4807; continue; }
              r73 = r1[24];
              r73 = r73[2];
              r75 = r73.request;
            case 4807:
              handler = 9819;
              r73 = r1[24];
              r73 = r73[16];
              r73 = Reflect.apply(r77, r70, [r76, r75, r73]);
              if (r73) { block = 5030; continue; }
            case 4828:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r81 = r75[56];
              r95 = r73[16];
              r76 = r73[15];
              r94 = r76.status;
              r93 = r73[2];
              r92 = r73[0];
              r91 = r73[6];
              r96 = void 0;
              r76 = Reflect.apply(r81, r96, [r95, r94, r93, r92, r91]);
              r73[17] = r76;
              r75 = r75[57];
              r73 = r73[15];
              r73 = r73.status;
              r77 = Reflect.apply(r75, r70, [r73]);
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              if (r77) { block = 4973; continue; }
              r77 = r75[22];
              r77 = Reflect.apply(r76, r70, [r77]);
              r80 = r77.ApiError;
              r77 = r73[15];
              r78 = r77.status;
              r77 = H.globalValue("HermesInternal");
              r77 = r77.concat;
              r95 = Reflect.apply(r77, r24, [r78]);
              r94 = r73[17];
              r78 = void 0;
              r96 = r78;
              r77 = Reflect.construct(r80, [r95, r94]);
              r77 = H.isObject(r77) ? r77 : r78;
              throw r77;
            case 4973:
              handler = 9819;
              r75 = r75[16];
              r75 = Reflect.apply(r76, r70, [r75]);
              r78 = r75.NativeDownloadError;
              r94 = r73[17];
              r75 = r73[15];
              r93 = r75.status;
              r73 = r73[15];
              r92 = r73.bytes;
              r75 = void 0;
              r96 = r75;
              r95 = r42;
              r73 = Reflect.construct(r78, [r95, r94, r93, r92]);
              r73 = H.isObject(r73) ? r73 : r75;
              throw r73;
            case 5030:
              handler = 9819;
              r73 = r1[23];
              r75 = r73[0];
              r73 = r73[1];
              r73 = r73[13];
              r73 = Reflect.apply(r75, r70, [r73]);
              r73 = r73.DownloadClockSkew;
              r75 = void 0;
              r96 = r75;
              r73 = Reflect.construct(r73, []);
              r73 = H.isObject(r73) ? r73 : r75;
              throw r73;
            case 5074:
              handler = 9819;
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 5129; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 5129:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 5219; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 5219; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 5219:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 5293; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r25;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 5293:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r56;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 5360:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 5369:
              handler = 9819;
              if (r3 === r5) { block = 5419; continue; }
              if (r3 === r4) { block = 5400; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r75 = r1[32];
              r73 = {value: null, done: true};
              r73.value = r75;
              return r73;
            case 5400:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 5419:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 5428:
              handler = 9819;
              if (r3 === r5) { block = 5458; continue; }
              if (!(r3 === r4)) { block = 7163; continue; }
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 5458:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 5467:
              handler = 9819;
              if (r3 === r5) { block = 7230; continue; }
              r1[32] = r0;
              if (r3 === r4) { block = 6944; continue; }
              r73 = r1[24];
              r73[15] = r0;
              r73 = r73[15];
              r73 = r73.status;
              if (r73 < r40) { block = 6896; continue; }
              r73 = r1[24];
              r73 = r73[15];
              r73 = r73.status;
              if (r73 >= r41) { block = 6896; continue; }
              r73 = r1[24];
              r75 = r73[8];
              if (!(r75 === r70)) { block = 5755; continue; }
              r75 = r73[0];
              r75 = r75.session;
              r75 = r75.proto;
              if (r75 === r4) { block = 5597; continue; }
              r75 = r1[24];
              r76 = r1[23];
              r77 = r76[49];
              r76 = r75[4];
              r75 = r75[15];
              r75 = r75.headers;
              r75 = Reflect.apply(r77, r70, [r76, r75]);
              if (r75) { block = 5695; continue; }
            case 5597:
              handler = 9819;
              r75 = r1[24];
              r75 = r75[0];
              r75 = r75.session;
              r75 = r75.proto;
              r77 = r26;
              if (!(r75 === r4)) { block = 5626; continue; }
              r77 = r27;
            case 5626:
              handler = 9819;
              r75 = r1[24];
              r76 = r1[23];
              r75[14] = r77;
              r80 = r76[39];
              r95 = r75[0];
              r94 = r75[2];
              r93 = r75[10];
              r92 = r75[11];
              r91 = r75[12];
              r96 = void 0;
              r76 = Reflect.apply(r80, r96, [r95, r94, r93, r92, r91]);
              r1[37] = r28;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r75 = {value: null, done: false};
              r75.value = r76;
              return r75;
            case 5695:
              handler = 9819;
              r75 = r1[24];
              r76 = r1[23];
              r77 = r76[0];
              r76 = r76[1];
              r76 = r76[22];
              r76 = Reflect.apply(r77, r70, [r76]);
              r77 = r76.ApiError;
              r75 = r75[6];
              r94 = Reflect.apply(r75, r70, [r51]);
              r76 = void 0;
              r96 = r76;
              r95 = r50;
              r75 = Reflect.construct(r77, [r95, r94]);
              r75 = H.isObject(r75) ? r75 : r76;
              throw r75;
            case 5755:
              handler = 9819;
              r75 = r1[23];
              r76 = r75[50];
              r75 = r73[15];
              r75 = r75.headers;
              r75 = Reflect.apply(r76, r70, [r75, r29]);
              r73[18] = r75;
              r73 = r73[8];
              r73 = r73.unbounded;
              r75 = r73 === r66;
              if (r75) { block = 5835; continue; }
              r73 = r1[24];
              r73 = r73[8];
              r73 = r73.allowLegacyFull;
              r73 = r73 === r66;
              if (!r73) { block = 5832; continue; }
              r76 = r1[24];
              r76 = r76[18];
              r73 = r76 === r61;
            case 5832:
              handler = 9819;
              r75 = r73;
            case 5835:
              handler = 9819;
              r73 = r1[24];
              r73[19] = r75;
              r76 = r73[19];
              r75 = r1[23];
              if (r76) { block = 6628; continue; }
              r78 = r73[8];
              r82 = r75[48];
              r76 = r73[15];
              r81 = r76.headers;
              r80 = r73[8];
              r77 = r73[2];
              r79 = r77 == r71;
              r76 = void 0;
              if (r79) { block = 5896; continue; }
              r76 = r77.request;
            case 5896:
              handler = 9819;
              r1[15] = r76;
              if (!(r76 == r71)) { block = 5908; continue; }
              r1[15] = r71;
            case 5908:
              handler = 9819;
              r76 = r1[24];
              r93 = r1[15];
              r92 = r76[4];
              r96 = void 0;
              r95 = r81;
              r94 = r80;
              r91 = false;
              r77 = Reflect.apply(r82, r96, [r95, r94, r93, r92, r91]);
              r78.capture = r77;
              r76 = r76[0];
              r76 = r76.session;
              r76 = r76.proto;
              if (r76 === r4) { block = 5996; continue; }
              r76 = r1[24];
              r77 = r1[23];
              r78 = r77[49];
              r77 = r76[4];
              r76 = r76[15];
              r76 = r76.headers;
              r76 = Reflect.apply(r78, r70, [r77, r76]);
              if (r76) { block = 6568; continue; }
            case 5996:
              handler = 9819;
              r76 = r1[24];
              r77 = r76[15];
              r77 = r77.bytes;
              r76 = r76[0];
              r76 = r76.session;
              r76 = r76.proto;
              if (r76 === r4) { block = 6050; continue; }
              r76 = r1[24];
              r76 = r76[8];
              r76 = r76.capture;
              r76 = r76.rangeLength;
              block = 6102; continue;
            case 6050:
              handler = 9819;
              r78 = r1[24];
              r79 = r1[23];
              r80 = r79[0];
              r79 = r79[1];
              r79 = r79[8];
              r79 = Reflect.apply(r80, r70, [r79]);
              r79 = r79.encryptedSegmentBytes;
              r78 = r78[8];
              r78 = r78.capture;
              r78 = r78.rangeLength;
              r76 = Reflect.apply(r79, r70, [r78]);
            case 6102:
              handler = 9819;
              if (!(r77 === r76)) { block = 6481; continue; }
              r76 = r1[24];
              r76[13] = r66;
              r77 = {};
              r1[28] = r77;
              r79 = r76[10];
              r78 = H.globalValue("HermesInternal");
              r78 = r78.concat;
              r78 = Reflect.apply(r78, r47, [r79]);
              H.own(r77, "uri", r78);
              r78 = r76[10];
              H.own(r77, "path", r78);
              r78 = r76[8];
              r78 = r78.capture;
              r78 = r78.mediaType;
              H.own(r77, "mediaType", r78);
              r76 = r76[15];
              r76 = r76.bytes;
              H.own(r77, "byteLength", r76);
              r1[35] = r72;
              r76 = r1[24];
              r77 = r1[23];
              r79 = r77[7];
              r78 = r79.get;
              r77 = r76[10];
              r77 = Reflect.apply(r78, r79, [r77]);
              r76[27] = r77;
              r76 = r76[27];
              if (!r76) { block = 6250; continue; }
              r76 = r1[24];
              r76 = r76[27];
              r76.live = r68;
            case 6250:
              handler = 9819;
              r76 = r1[23];
              r76 = r76[7];
              r76 = r76.size;
              if (!(r76 > r53)) { block = 6340; continue; }
              r76 = r1[24];
              r77 = r1[23];
              r78 = r77[7];
              r77 = r78.keys;
              r78 = Reflect.apply(r77, r78, []);
              r77 = r78.next;
              r77 = Reflect.apply(r77, r78, []);
              r77 = r77.value;
              r76[28] = r77;
              r76 = r76[28];
              if (r76 === r70) { block = 6340; continue; }
              r76 = r1[24];
              r77 = r1[23];
              r78 = r77[7];
              r77 = r78.delete;
              r76 = r76[28];
              r76 = Reflect.apply(r77, r78, [r76]);
            case 6340:
              handler = 9819;
              r76 = r1[24];
              r77 = r76[13];
              if (r77) { block = 6414; continue; }
              r77 = r1[23];
              r78 = r77[0];
              r77 = r77[1];
              r77 = r77[6];
              r77 = Reflect.apply(r78, r70, [r77]);
              r77 = r77.unlinkQuietly;
              r76 = r76[10];
              r77 = Reflect.apply(r77, r70, [r76]);
              r1[37] = r30;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r76 = {value: null, done: false};
              r76.value = r77;
              return r76;
            case 6414:
              handler = 9819;
              r76 = r1[24];
              r77 = r1[23];
              r78 = r77[0];
              r77 = r77[1];
              r77 = r77[6];
              r77 = Reflect.apply(r78, r70, [r77]);
              r77 = r77.unlinkQuietly;
              r76 = r76[11];
              r77 = Reflect.apply(r77, r70, [r76]);
              r1[37] = r31;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r76 = {value: null, done: false};
              r76.value = r77;
              return r76;
            case 6481:
              handler = 9819;
              r76 = r1[24];
              r77 = r1[23];
              r78 = r77[0];
              r77 = r77[1];
              r77 = r77[16];
              r77 = Reflect.apply(r78, r70, [r77]);
              r81 = r77.NativeDownloadError;
              r77 = r76[6];
              r94 = Reflect.apply(r77, r70, [r32]);
              r77 = r76[15];
              r93 = r77.status;
              r77 = r76[15];
              r92 = r77.bytes;
              r76 = r76[15];
              r91 = r76.headers;
              r77 = void 0;
              r96 = r77;
              r95 = r42;
              r76 = Reflect.construct(r81, [r95, r94, r93, r92, r91]);
              r76 = H.isObject(r76) ? r76 : r77;
              throw r76;
            case 6568:
              handler = 9819;
              r76 = r1[24];
              r77 = r1[23];
              r78 = r77[0];
              r77 = r77[1];
              r77 = r77[22];
              r77 = Reflect.apply(r78, r70, [r77]);
              r78 = r77.ApiError;
              r76 = r76[6];
              r94 = Reflect.apply(r76, r70, [r51]);
              r77 = void 0;
              r96 = r77;
              r95 = r50;
              r76 = Reflect.construct(r78, [r95, r94]);
              r76 = H.isObject(r76) ? r76 : r77;
              throw r76;
            case 6628:
              handler = 9819;
              r75 = r75[51];
              r73 = r73[15];
              r73 = r73.headers;
              r75 = Reflect.apply(r75, r70, [r73]);
              if (r75) { block = 6670; continue; }
              r73 = r1[24];
              r76 = r1[23];
              r76 = r76[52];
              r73 = r73[4];
              r75 = Reflect.apply(r76, r70, [r73]);
            case 6670:
              handler = 9819;
              r73 = r1[24];
              r73[20] = r75;
              r73 = r73[0];
              r73 = r73.session;
              r73 = r73.proto;
              if (!(r73 === r4)) { block = 6762; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r79 = r75[39];
              r95 = r73[0];
              r94 = r73[2];
              r93 = r73[10];
              r92 = r73[11];
              r91 = r73[12];
              r96 = void 0;
              r75 = Reflect.apply(r79, r96, [r95, r94, r93, r92, r91]);
              r1[37] = r33;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 6762:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[49];
              r75 = r73[4];
              r73 = r73[15];
              r73 = r73.headers;
              r76 = Reflect.apply(r76, r70, [r75, r73]);
              r73 = r1[24];
              r75 = r1[23];
              if (r76) { block = 6844; continue; }
              r77 = r75[41];
              r76 = r73[10];
              r77 = Reflect.apply(r77, r70, [r76]);
              r1[37] = r34;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r76 = {value: null, done: false};
              r76.value = r77;
              return r76;
            case 6844:
              handler = 9819;
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[22];
              r75 = Reflect.apply(r76, r70, [r75]);
              r76 = r75.ApiError;
              r73 = r73[6];
              r94 = Reflect.apply(r73, r70, [r51]);
              r75 = void 0;
              r96 = r75;
              r95 = r50;
              r73 = Reflect.construct(r76, [r95, r94]);
              r73 = H.isObject(r73) ? r73 : r75;
              throw r73;
            case 6896:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r75 = r75[54];
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r35;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 6944:
              handler = 9819;
              r1[35] = r72;
              r73 = r1[24];
              r75 = r1[23];
              r77 = r75[7];
              r76 = r77.get;
              r75 = r73[10];
              r75 = Reflect.apply(r76, r77, [r75]);
              r73[27] = r75;
              r73 = r73[27];
              if (!r73) { block = 6999; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 6999:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 7089; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.keys;
              r76 = Reflect.apply(r75, r76, []);
              r75 = r76.next;
              r75 = Reflect.apply(r75, r76, []);
              r75 = r75.value;
              r73[28] = r75;
              r73 = r73[28];
              if (r73 === r70) { block = 7089; continue; }
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[7];
              r75 = r76.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r75, r76, [r73]);
            case 7089:
              handler = 9819;
              r73 = r1[24];
              r75 = r73[13];
              if (r75) { block = 7163; continue; }
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[10];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r36;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 7163:
              handler = 9819;
              r73 = r1[24];
              r75 = r1[23];
              r76 = r75[0];
              r75 = r75[1];
              r75 = r75[6];
              r75 = Reflect.apply(r76, r70, [r75]);
              r75 = r75.unlinkQuietly;
              r73 = r73[11];
              r75 = Reflect.apply(r75, r70, [r73]);
              r1[37] = r37;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r75;
              return r73;
            case 7230:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 7239:
              handler = 9819;
              r75 = r1[24];
              r73 = r1[36];
              r6 = r73;
              r1[35] = r5;
              r75[29] = r73;
              r73 = r75[8];
              if (!r73) { block = 7543; continue; }
              r73 = r1[23];
              r75 = r75[29];
              r76 = r73[0];
              r73 = r73[1];
              r73 = r73[16];
              r73 = Reflect.apply(r76, r70, [r73]);
              r73 = r73.NativeDownloadError;
              r73 = r75 instanceof r73;
              if (!r73) { block = 7543; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.code;
              if (!(r73 === r38)) { block = 7363; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.status;
              if (!(r73 >= r40)) { block = 7363; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.status;
              if (r73 < r41) { block = 8768; continue; }
            case 7363:
              handler = 9819;
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.code;
              if (!(r73 === r38)) { block = 7400; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.status;
              if (r73 > r72) { block = 8720; continue; }
            case 7400:
              handler = 9819;
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.code;
              if (r73 === r42) { block = 7434; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.code;
              if (!(r73 === r43)) { block = 7543; continue; }
            case 7434:
              handler = 9819;
              r73 = r1[24];
              r76 = r1[23];
              r75 = r73[29];
              r75 = r75.bytes;
              r77 = r76[0];
              r76 = r76[1];
              r76 = r76[8];
              r76 = Reflect.apply(r77, r70, [r76]);
              r76 = r76.DELIVERABLE_CHUNK_BYTES;
              r73 = r73[0];
              r73 = r73.session;
              r77 = r73.proto;
              r73 = 0;
              if (!(r77 === r4)) { block = 7498; continue; }
              r73 = r39;
            case 7498:
              handler = 9819;
              r73 = r76 + r73;
              if (!(r75 >= r73)) { block = 7543; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.status;
              if (!(r73 >= r40)) { block = 7543; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.status;
              if (r73 < r41) { block = 8141; continue; }
            case 7543:
              handler = 9819;
              r75 = r1[24];
              r73 = r75[8];
              r74 = null;
              if (!(r73 === r70)) { block = 7667; continue; }
              r73 = r75[9];
              r74 = null;
              if (!r73) { block = 7667; continue; }
              r73 = r1[23];
              r75 = r75[29];
              r76 = r73[0];
              r73 = r73[1];
              r73 = r73[16];
              r73 = Reflect.apply(r76, r70, [r73]);
              r73 = r73.NativeDownloadError;
              r73 = r75 instanceof r73;
              r74 = null;
              if (!r73) { block = 7667; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.code;
              if (r73 === r42) { block = 7642; continue; }
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.code;
              r74 = null;
              if (!(r73 === r43)) { block = 7667; continue; }
            case 7642:
              handler = 9819;
              r73 = r1[24];
              r73 = r73[29];
              r73 = r73.bytes;
              r73 = r73 > r72;
              r74 = null;
              if (r73) { block = 8057; continue; }
            case 7667:
              handler = 9819;
              r73 = r1[24];
              r73[26] = r74;
              r74 = r73[26];
              if (r74) { block = 7767; continue; }
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[18];
              r74 = Reflect.apply(r75, r70, [r74]);
              r76 = r74.annotateTransferError;
              r75 = r73[29];
              r74 = {stage: null, requestUrl: null, sourcePath: null, destinationPath: null};
              r77 = r73[14];
              r74.stage = r77;
              r77 = r73[1];
              r74.requestUrl = r77;
              r77 = r73[4];
              r74.sourcePath = r77;
              r77 = r73[12];
              r74.destinationPath = r77;
              r74 = Reflect.apply(r76, r70, [r75, r74]);
              r74 = r73[29];
              throw r74;
            case 7767:
              handler = 9819;
              r74 = r73[26];
              r1[31] = r74;
              r1[35] = r72;
              r74 = r1[23];
              r76 = r74[7];
              r75 = r76.get;
              r74 = r73[10];
              r74 = Reflect.apply(r75, r76, [r74]);
              r73[27] = r74;
              r73 = r73[27];
              if (!r73) { block = 7826; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 7826:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 7916; continue; }
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[7];
              r74 = r75.keys;
              r75 = Reflect.apply(r74, r75, []);
              r74 = r75.next;
              r74 = Reflect.apply(r74, r75, []);
              r74 = r74.value;
              r73[28] = r74;
              r73 = r73[28];
              if (r73 === r70) { block = 7916; continue; }
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[7];
              r74 = r75.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r74, r75, [r73]);
            case 7916:
              handler = 9819;
              r73 = r1[24];
              r74 = r73[13];
              if (r74) { block = 7990; continue; }
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[6];
              r74 = Reflect.apply(r75, r70, [r74]);
              r74 = r74.unlinkQuietly;
              r73 = r73[10];
              r74 = Reflect.apply(r74, r70, [r73]);
              r1[37] = r44;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 7990:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[6];
              r74 = Reflect.apply(r75, r70, [r74]);
              r74 = r74.unlinkQuietly;
              r73 = r73[11];
              r74 = Reflect.apply(r74, r70, [r73]);
              r1[37] = r45;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 8057:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r79 = r74[37];
              r95 = r73[0];
              r94 = r73[2];
              r93 = r73[10];
              r92 = r73[12];
              r91 = r73[4];
              r90 = r73[9];
              r96 = void 0;
              r75 = Reflect.apply(r79, r96, [r95, r94, r93, r92, r91, r90]);
              r74 = r75.catch;
              r73 = make36603(r70);
              r74 = Reflect.apply(r74, r75, [r73]);
              r1[37] = r46;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 8141:
              handler = 9819;
              r73 = r1[24];
              r73 = r73[0];
              r73 = r73.session;
              r73 = r73.proto;
              if (r73 === r4) { block = 8201; continue; }
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[49];
              r74 = r73[4];
              r73 = r73[29];
              r73 = r73.headers;
              r73 = Reflect.apply(r75, r70, [r74, r73]);
              if (r73) { block = 8660; continue; }
            case 8201:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r75 = r73[8];
              r79 = r74[48];
              r74 = r73[29];
              r78 = r74.headers;
              r77 = r73[8];
              r74 = r73[2];
              r76 = r74 == r71;
              r73 = void 0;
              if (r76) { block = 8248; continue; }
              r73 = r74.request;
            case 8248:
              handler = 9819;
              r1[18] = r73;
              if (!(r73 == r71)) { block = 8260; continue; }
              r1[18] = r71;
            case 8260:
              handler = 9819;
              r73 = r1[24];
              r93 = r1[18];
              r92 = r73[4];
              r96 = void 0;
              r95 = r78;
              r94 = r77;
              r91 = true;
              r74 = Reflect.apply(r79, r96, [r95, r94, r93, r92, r91]);
              r75.capture = r74;
              r73[13] = r66;
              r74 = {};
              r1[30] = r74;
              r76 = r73[10];
              r75 = H.globalValue("HermesInternal");
              r75 = r75.concat;
              r75 = Reflect.apply(r75, r47, [r76]);
              H.own(r74, "uri", r75);
              r75 = r73[10];
              H.own(r74, "path", r75);
              r75 = r73[8];
              r75 = r75.capture;
              r75 = r75.mediaType;
              H.own(r74, "mediaType", r75);
              r73 = r73[29];
              r73 = r73.bytes;
              H.own(r74, "byteLength", r73);
              r1[35] = r72;
              r73 = r1[24];
              r74 = r1[23];
              r76 = r74[7];
              r75 = r76.get;
              r74 = r73[10];
              r74 = Reflect.apply(r75, r76, [r74]);
              r73[27] = r74;
              r73 = r73[27];
              if (!r73) { block = 8429; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 8429:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 8519; continue; }
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[7];
              r74 = r75.keys;
              r75 = Reflect.apply(r74, r75, []);
              r74 = r75.next;
              r74 = Reflect.apply(r74, r75, []);
              r74 = r74.value;
              r73[28] = r74;
              r73 = r73[28];
              if (r73 === r70) { block = 8519; continue; }
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[7];
              r74 = r75.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r74, r75, [r73]);
            case 8519:
              handler = 9819;
              r73 = r1[24];
              r74 = r73[13];
              if (r74) { block = 8593; continue; }
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[6];
              r74 = Reflect.apply(r75, r70, [r74]);
              r74 = r74.unlinkQuietly;
              r73 = r73[10];
              r74 = Reflect.apply(r74, r70, [r73]);
              r1[37] = r48;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 8593:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[6];
              r74 = Reflect.apply(r75, r70, [r74]);
              r74 = r74.unlinkQuietly;
              r73 = r73[11];
              r74 = Reflect.apply(r74, r70, [r73]);
              r1[37] = r49;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 8660:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[22];
              r74 = Reflect.apply(r75, r70, [r74]);
              r75 = r74.ApiError;
              r73 = r73[6];
              r94 = Reflect.apply(r73, r70, [r51]);
              r74 = void 0;
              r96 = r74;
              r95 = r50;
              r73 = Reflect.construct(r75, [r95, r94]);
              r73 = H.isObject(r73) ? r73 : r74;
              throw r73;
            case 8720:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r74 = r74[54];
              r73 = r73[10];
              r74 = Reflect.apply(r74, r70, [r73]);
              r1[37] = r52;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 8768:
              handler = 9819;
              r73 = r1[23];
              r74 = r73[0];
              r73 = r73[1];
              r73 = r73[9];
              r73 = Reflect.apply(r74, r70, [r73]);
              r73 = r73.DeliverableRangeUnsupportedError;
              r74 = void 0;
              r96 = r74;
              r73 = Reflect.construct(r73, []);
              r73 = H.isObject(r73) ? r73 : r74;
              throw r73;
            case 8812:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r75 = r1[36];
              r6 = r75;
              r1[25] = r75;
              r1[35] = r72;
              r76 = r74[7];
              r75 = r76.get;
              r74 = r73[10];
              r74 = Reflect.apply(r75, r76, [r74]);
              r73[27] = r74;
              r73 = r73[27];
              if (!r73) { block = 8878; continue; }
              r73 = r1[24];
              r73 = r73[27];
              r73.live = r68;
            case 8878:
              handler = 9819;
              r73 = r1[23];
              r73 = r73[7];
              r73 = r73.size;
              if (!(r73 > r53)) { block = 8968; continue; }
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[7];
              r74 = r75.keys;
              r75 = Reflect.apply(r74, r75, []);
              r74 = r75.next;
              r74 = Reflect.apply(r74, r75, []);
              r74 = r74.value;
              r73[28] = r74;
              r73 = r73[28];
              if (r73 === r70) { block = 8968; continue; }
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[7];
              r74 = r75.delete;
              r73 = r73[28];
              r73 = Reflect.apply(r74, r75, [r73]);
            case 8968:
              handler = 9819;
              r73 = r1[24];
              r74 = r73[13];
              if (r74) { block = 9042; continue; }
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[6];
              r74 = Reflect.apply(r75, r70, [r74]);
              r74 = r74.unlinkQuietly;
              r73 = r73[10];
              r74 = Reflect.apply(r74, r70, [r73]);
              r1[37] = r57;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 9042:
              handler = 9819;
              r73 = r1[24];
              r74 = r1[23];
              r75 = r74[0];
              r74 = r74[1];
              r74 = r74[6];
              r74 = Reflect.apply(r75, r70, [r74]);
              r74 = r74.unlinkQuietly;
              r73 = r73[11];
              r74 = Reflect.apply(r74, r70, [r73]);
              r1[37] = r54;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 9109:
              handler = 9819;
              if (r3 === r5) { block = 9768; continue; }
              if (r3 === r4) { block = 9749; continue; }
              r1[23] = r58;
              r73 = H.scope(r58);
              r1[24] = r73;
              r80 = r1[0];
              r73[0] = r80;
              r88 = r1[1];
              r83 = r1[2];
              r73[1] = r83;
              r81 = r1[3];
              r73[2] = r81;
              r82 = r1[4];
              r73[3] = r82;
              r87 = r1[5];
              r73[4] = r87;
              r78 = r1[6];
              r86 = r1[7];
              r74 = r1[8];
              r73[5] = r74;
              r85 = r1[9];
              r73[6] = r85;
              r84 = r1[10];
              r75 = r1[11];
              r73[7] = r75;
              r76 = r1[12];
              r73[8] = r76;
              r77 = r1[13];
              r73[9] = r77;
              r73[10] = r70;
              r73[11] = r70;
              r73[12] = r70;
              r73[13] = r70;
              r73[14] = r70;
              r73[15] = r70;
              r73[16] = r70;
              r73[17] = r70;
              r73[18] = r70;
              r73[19] = r70;
              r73[20] = r70;
              r73[21] = r70;
              r73[22] = r70;
              r73[23] = r70;
              r73[24] = r70;
              r73[25] = r70;
              r73[26] = r70;
              r73[27] = r70;
              r73[28] = r70;
              r79 = H.globalValue("Date");
              r77 = r79.now;
              r79 = Reflect.apply(r77, r79, []);
              r77 = r79.toString;
              r89 = Reflect.apply(r77, r79, [r57]);
              r79 = H.globalValue("Math");
              r77 = r79.random;
              r79 = Reflect.apply(r77, r79, []);
              r77 = r79.toString;
              r79 = Reflect.apply(r77, r79, [r57]);
              r77 = r79.slice;
              r79 = Reflect.apply(r77, r79, [r4, r56]);
              r77 = H.globalValue("HermesInternal");
              r77 = r77.concat;
              r77 = Reflect.apply(r77, r61, [r89, r55, r79]);
              if (r76 === r70) { block = 9401; continue; }
              r79 = r86;
              if (!(r79 === r71)) { block = 9431; continue; }
            case 9401:
              handler = 9819;
              r76 = H.globalValue("HermesInternal");
              r76 = r76.concat;
              r96 = r61;
              r95 = r78;
              r94 = r59;
              r93 = r77;
              r92 = r63;
              r79 = Reflect.apply(r76, r96, [r95, r94, r93, r92]);
            case 9431:
              handler = 9819;
              r73[10] = r79;
              r76 = H.globalValue("HermesInternal");
              r76 = r76.concat;
              r96 = r61;
              r95 = r78;
              r94 = r60;
              r93 = r77;
              r92 = r63;
              r76 = Reflect.apply(r76, r96, [r95, r94, r93, r92]);
              r73[11] = r76;
              r1[14] = r86;
              if (!(r86 == r71)) { block = 9511; continue; }
              r76 = H.globalValue("HermesInternal");
              r76 = r76.concat;
              r96 = r61;
              r95 = r78;
              r94 = r62;
              r93 = r77;
              r92 = r63;
              r76 = Reflect.apply(r76, r96, [r95, r94, r93, r92]);
              r1[14] = r76;
            case 9511:
              handler = 9819;
              r76 = r1[14];
              r73[12] = r76;
              r73[13] = r68;
              r73[14] = r67;
              r78 = r58[7];
              r77 = r78.set;
              r76 = {api: null, sessionId: null, sourcePath: null, finalPath: null, text: null, route: null, signal: null, url: null, headers: null, body: null, sealed: null, plain: null, live: true};
              r76.api = r80;
              r76.sessionId = r88;
              r76.sourcePath = r87;
              r76.finalPath = r86;
              r76.text = r85;
              r76.route = r84;
              r76.signal = r75;
              r76.url = r83;
              r83 = {};
              r84 = r80.headers;
              r94 = Reflect.apply(r84, r80, [r66]);
              r95 = r83;
              r84 = H.spread(r95, r94);
              H.own(r83, "accept-encoding", r65);
              if (r81) { block = 9610; continue; }
              r84 = {};
              block = 9615; continue;
            case 9610:
              handler = 9819;
              r84 = r81.headers;
            case 9615:
              handler = 9819;
              r95 = r83;
              r94 = r84;
              r84 = H.spread(r95, r94);
              r76.headers = r83;
              if (!r81) { block = 9637; continue; }
              r82 = r81.body;
            case 9637:
              handler = 9819;
              r76.body = r82;
              r76.sealed = r81;
              r80 = r80.session;
              r80 = r80.proto;
              r80 = r80 !== r4;
              r76.plain = r80;
              r76 = Reflect.apply(r77, r78, [r79, r76]);
              r1[35] = r4;
              r74 = Reflect.apply(r74, r70, [r72, r71]);
              r76 = r58[0];
              r74 = r58[1];
              r74 = r74[23];
              r74 = Reflect.apply(r76, r70, [r74]);
              r74 = r74.withTransferPermit;
              r93 = make36602(r73);
              r96 = void 0;
              r95 = r69;
              r94 = void 0;
              r92 = r75;
              r74 = Reflect.apply(r74, r96, [r95, r94, r93, r92]);
              r1[37] = r7;
              r2 = r5;
              r1[38] = r5;
              handler = -1;
              r73 = {value: null, done: false};
              r73.value = r74;
              return r73;
            case 9749:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 9768:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 9777:
              handler = 9819;
              if (r3 === r5) { block = 9810; continue; }
              if (r3 === r4) { block = 9791; continue; }
              r73 = r1[25];
              throw r73;
            case 9791:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              handler = -1;
              r73 = {value: null, done: true};
              r73.value = r0;
              return r73;
            case 9810:
              handler = 9819;
              r2 = r7;
              r1[38] = r7;
              throw r0;
            case 9819:
              handler = -1;
              r73 = caught;
              r6 = r73;
              r1[36] = r73;
              r73 = r1[35];
              if (r72 === r73) { block = 9858; continue; }
              if (r5 === r73) { block = 9849; continue; }
              r1[37] = r4;
              block = 275; continue;
            case 9849:
              handler = -1;
              r1[37] = r5;
              block = 275; continue;
            case 9858:
              handler = -1;
              r2 = r7;
              r1[38] = r7;
              throw r6;
            case 9867:
              handler = -1;
              if (r3 === r5) { block = 9899; continue; }
              if (r3 === r4) { block = 9887; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 9887:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 9899:
              handler = -1;
              throw r0;
            case 9901:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[38] = r0;
              r95 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r95);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31870 · ?anon_0_
  function make31870(env) {
    return H.capture(function fn31870(arg1, arg2, arg3) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 755; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "";
              r9 = true;
              r8 = null;
              if (r6 === r7) { block = 721; continue; }
            case 59:
              handler = 693;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[4];
              if (r14 === r6) { block = 364; continue; }
              if (r5 === r6) { block = 345; continue; }
              if (r4 === r6) { block = 252; continue; }
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 220; continue; }
              r6 = r1[3];
              r6[2] = r0;
              r16 = H.globalValue("Number");
              r6 = r6[2];
              r17 = r6 == r8;
              r15 = void 0;
              if (r17) { block = 134; continue; }
              r15 = r6.size;
            case 134:
              handler = 693;
              r6 = r1[3];
              r15 = Reflect.apply(r16, r12, [r15]);
              r6[3] = r15;
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r6 = r6[3];
              r6 = Reflect.apply(r15, r16, [r6]);
              r15 = null;
              if (!r6) { block = 197; continue; }
              r6 = r1[3];
              r6 = r6[3];
              r6 = r6 >= r14;
              r15 = null;
              if (!r6) { block = 197; continue; }
              r6 = r1[3];
              r15 = r6[3];
            case 197:
              handler = 693;
              r1[5] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 220:
              handler = 693;
              r1[5] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 243:
              handler = 693;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 252:
              handler = 693;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 313; continue; }
              r6 = r1[3];
              r6[1] = r0;
              r16 = r6[0];
              r15 = r16.unwrap;
              r6 = r6[1];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 313:
              handler = 693;
              r1[5] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 336:
              handler = 693;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 345:
              handler = 693;
              r1[5] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 364:
              handler = 693;
              if (r3 === r5) { block = 684; continue; }
              if (r3 === r4) { block = 665; continue; }
              r6 = H.scope(null);
              r1[3] = r6;
              r17 = r1[0];
              r6[0] = r17;
              r23 = r1[1];
              r21 = r1[2];
              r6[1] = r12;
              r6[2] = r12;
              r6[3] = r12;
              r6 = r17.request;
              if (!(typeof r6 === "function")) { block = 650; continue; }
              r6 = r17.unwrap;
              if (!(typeof r6 === "function")) { block = 650; continue; }
              r6 = r17.base;
              if (!(typeof r6 === "function")) { block = 650; continue; }
              r1[5] = r5;
              r16 = r17.request;
              r15 = r17.base;
              r18 = r13[0];
              r6 = r13[1];
              r19 = r6[5];
              r19 = Reflect.apply(r18, r12, [r19]);
              r19 = r19.API_BASE;
              r6 = r6[5];
              r6 = Reflect.apply(r18, r12, [r6]);
              r6 = r6.PATH;
              r18 = r6.fileStat;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r10, [r19, r18]);
              r15 = Reflect.apply(r15, r17, [r6]);
              r6 = {method: "POST", headers: null, body: null};
              r18 = r17.headers;
              r18 = Reflect.apply(r18, r17, [r9]);
              r6.headers = r18;
              r20 = H.globalValue("JSON");
              r19 = r20.stringify;
              r18 = {path: null};
              r18.path = r21;
              if (r23) { block = 585; continue; }
              r21 = {};
              block = 598; continue;
            case 585:
              handler = 693;
              r22 = {sessionId: null};
              r22.sessionId = r23;
              r21 = r22;
            case 598:
              handler = 693;
              r25 = r18;
              r24 = r21;
              r21 = H.spread(r25, r24);
              r18 = Reflect.apply(r19, r20, [r18]);
              r6.body = r18;
              r15 = Reflect.apply(r16, r17, [r15, r6]);
              r1[4] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 650:
              handler = 693;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 665:
              handler = 693;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 684:
              handler = 693;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 693:
              handler = -1;
              r6 = caught;
              r15 = r1[5];
              if (r14 === r15) { block = 712; continue; }
              r1[4] = r5;
              block = 59; continue;
            case 712:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 721:
              handler = -1;
              if (r3 === r5) { block = 753; continue; }
              if (r3 === r4) { block = 741; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 741:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 753:
              handler = -1;
              throw r0;
            case 755:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31871 · ?anon_0_
  function make31871(env) {
    return H.capture(function fn31871(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1531; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r23 = 7;
              r22 = 10;
              r5 = 1;
              r21 = 0;
              r20 = globalThis;
              r19 = "file://";
              r18 = void 0;
              r17 = env.p;
              r16 = 36;
              r15 = ".recover-";
              r14 = "";
              r13 = 5;
              r12 = 11;
              r11 = 4;
              r10 = 6;
              r9 = 9;
              r8 = 8;
              if (r6 === r7) { block = 1497; continue; }
            case 94:
              handler = 1443;
              r2 = r4;
              r1[10] = r4;
              r6 = r1[9];
              switch (r6) {
                case 0: block = 1161; break;
                case 1: block = 829; break;
                case 2: block = 691; break;
                case 3: block = 620; break;
                case 4: block = 569; break;
                case 5: block = 364; break;
                case 6: block = 313; break;
                case 7: block = 242; break;
                case 8: block = 191; break;
                case 9: block = 142; break;
                case 10: block = 123; break;
                default: block = 1302;
              }
              continue;
            case 123:
              handler = 1443;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 142:
              handler = 1443;
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 159; continue; }
              r1[8] = r21;
              block = 1317; continue;
            case 159:
              handler = 1443;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 182:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 191:
              handler = 1443;
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 214:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 233:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 242:
              handler = 1443;
              r6 = r1[6];
              r24 = r1[7];
              r1[8] = r21;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.unlinkQuietly;
              r6 = r6[6];
              r24 = Reflect.apply(r24, r18, [r6]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r24;
              return r6;
            case 313:
              handler = 1443;
              if (r3 === r5) { block = 355; continue; }
              if (r3 === r4) { block = 336; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 336:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 355:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 364:
              handler = 1443;
              if (r3 === r5) { block = 560; continue; }
              if (r3 === r4) { block = 537; continue; }
              r6 = r1[6];
              r6[7] = r0;
              r1[8] = r21;
              r25 = r6[7];
              r24 = r6[5];
              if (!(r25 === r24)) { block = 474; continue; }
              r24 = r1[7];
              r1[8] = r4;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r18, [r24]);
              r26 = r24.promotePart;
              r25 = r6[6];
              r24 = r6[3];
              r25 = Reflect.apply(r26, r18, [r25, r24]);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 474:
              handler = 1443;
              r24 = r1[7];
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.unlinkQuietly;
              r6 = r6[6];
              r24 = Reflect.apply(r24, r18, [r6]);
              r1[9] = r10;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r24;
              return r6;
            case 537:
              handler = 1443;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 560:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 569:
              handler = 1443;
              if (r3 === r5) { block = 611; continue; }
              if (r3 === r4) { block = 592; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 592:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 611:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 620:
              handler = 1443;
              r6 = r1[6];
              r24 = r1[7];
              r1[8] = r21;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.unlinkQuietly;
              r6 = r6[6];
              r24 = Reflect.apply(r24, r18, [r6]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r24;
              return r6;
            case 691:
              handler = 1443;
              if (r3 === r5) { block = 820; continue; }
              if (r3 === r4) { block = 801; continue; }
              r6 = r1[6];
              r24 = r6[5];
              if (!(r0 === r24)) { block = 786; continue; }
              r24 = r1[7];
              r1[8] = r7;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r18, [r24]);
              r25 = r24.promotePart;
              r24 = r6[2];
              r6 = r6[3];
              r24 = Reflect.apply(r25, r18, [r24, r6]);
              r1[9] = r12;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r24;
              return r6;
            case 786:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 801:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 820:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 829:
              handler = 1443;
              if (r3 === r5) { block = 1152; continue; }
              if (r3 === r4) { block = 1133; continue; }
              r6 = r1[6];
              r6[5] = r0;
              r24 = r6[5];
              if (!r24) { block = 1118; continue; }
              r6 = r6[5];
              if (r6 <= r21) { block = 1118; continue; }
              r6 = r1[6];
              r6 = r6[0];
              r6 = r6.session;
              r6 = r6.proto;
              if (r6 === r4) { block = 943; continue; }
              r6 = r1[6];
              r24 = r1[7];
              r24 = r24[41];
              r6 = r6[2];
              r24 = Reflect.apply(r24, r18, [r6]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r24;
              return r6;
            case 943:
              handler = 1443;
              r6 = r1[6];
              r24 = r6[1];
              if (r24) { block = 969; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              return r24;
            case 969:
              handler = 1443;
              r26 = r6[3];
              r25 = H.globalValue("Date");
              r24 = r25.now;
              r25 = Reflect.apply(r24, r25, []);
              r24 = r25.toString;
              r25 = Reflect.apply(r24, r25, [r16]);
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r14, [r26, r15, r25]);
              r6[6] = r24;
              r6[7] = r21;
              r6 = r1[6];
              r24 = r1[7];
              r1[8] = r5;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[13];
              r24 = Reflect.apply(r25, r18, [r24]);
              r27 = r24.openFileNative;
              r24 = r6[0];
              r31 = r24.session;
              r24 = r6[1];
              r30 = r24.request;
              r29 = r6[2];
              r28 = r6[6];
              r32 = void 0;
              r24 = Reflect.apply(r27, r32, [r31, r30, r29, r28]);
              r1[9] = r13;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r24;
              return r6;
            case 1118:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 1133:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1152:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1161:
              handler = 1443;
              if (r3 === r5) { block = 1293; continue; }
              if (r3 === r4) { block = 1274; continue; }
              r1[7] = r17;
              r25 = H.scope(null);
              r1[6] = r25;
              r6 = r1[0];
              r25[0] = r6;
              r6 = r1[1];
              r25[1] = r6;
              r6 = r1[2];
              r25[2] = r6;
              r6 = r1[3];
              r25[3] = r6;
              r24 = r1[4];
              r25[4] = r24;
              r6 = r1[5];
              r25[5] = r18;
              r25[6] = r18;
              r25[7] = r18;
              r24 = Reflect.apply(r6, r18, [r24]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r24;
              return r6;
            case 1274:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1293:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1302:
              handler = 1443;
              if (r3 === r5) { block = 1434; continue; }
              if (r3 === r4) { block = 1411; continue; }
              r1[8] = r21;
            case 1317:
              handler = 1443;
              r6 = r1[6];
              r25 = r1[7];
              r24 = {uri: null, path: null, mediaType: null, byteLength: null};
              r27 = r6[3];
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r19, [r27]);
              r24.uri = r26;
              r26 = r6[3];
              r24.path = r26;
              r26 = r25[52];
              r25 = r6[4];
              r25 = Reflect.apply(r26, r18, [r25]);
              r24.mediaType = r25;
              r6 = r6[5];
              r24.byteLength = r6;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r24;
              return r6;
            case 1411:
              handler = 1443;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1434:
              handler = 1443;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1443:
              handler = -1;
              r6 = caught;
              r24 = r1[8];
              if (r21 === r24) { block = 1488; continue; }
              if (r5 === r24) { block = 1479; continue; }
              if (r4 === r24) { block = 1470; continue; }
              r1[9] = r22;
              block = 94; continue;
            case 1470:
              handler = -1;
              r1[9] = r23;
              block = 94; continue;
            case 1479:
              handler = -1;
              r1[9] = r7;
              block = 94; continue;
            case 1488:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1497:
              handler = -1;
              if (r3 === r5) { block = 1529; continue; }
              if (r3 === r4) { block = 1517; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1517:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1529:
              handler = -1;
              throw r0;
            case 1531:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31872 · ?anon_0_
  function make31872(env) {
    return H.capture(function fn31872(arg1, arg2, arg3, arg4, arg5) {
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 849; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 4;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r11 = globalThis;
              r10 = "sealed request missing on an encrypted session";
              r9 = env.p;
              r8 = 5;
              if (r15 === r7) { block = 815; continue; }
            case 63:
              handler = 780;
              r2 = r4;
              r1[10] = r4;
              r15 = r1[9];
              if (r13 === r15) { block = 516; continue; }
              if (r5 === r15) { block = 432; continue; }
              if (r4 === r15) { block = 365; continue; }
              if (r7 === r15) { block = 249; continue; }
              if (r14 === r15) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 145; continue; }
              r1[8] = r13;
              r15 = r1[5];
              r16 = r15[3];
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 145:
              handler = 780;
              r1[8] = r13;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 168:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 177:
              handler = 780;
              r15 = r1[5];
              r16 = r1[6];
              r17 = r1[7];
              r6 = r17;
              r1[8] = r13;
              r15[4] = r17;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[18];
              r16 = Reflect.apply(r17, r12, [r16]);
              r18 = r16.annotateTransferError;
              r17 = r15[4];
              r16 = {stage: "save"};
              r16 = Reflect.apply(r18, r12, [r17, r16]);
              r15 = r15[4];
              throw r15;
            case 249:
              handler = 780;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 337; continue; }
              r15 = r1[5];
              r15[3] = r0;
              r16 = r1[6];
              r1[8] = r5;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r16.promotePart;
              r16 = r15[0];
              r15 = r15[1];
              r16 = Reflect.apply(r17, r12, [r16, r15]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 337:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 356:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 365:
              handler = 780;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r15 = r1[5];
              r15[2] = r0;
              r16 = r15[2];
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 404:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 423:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 432:
              handler = 780;
              if (r3 === r5) { block = 507; continue; }
              if (r3 === r4) { block = 488; continue; }
              r15 = r1[5];
              r16 = r1[6];
              r16 = r16[41];
              r15 = r15[1];
              r16 = Reflect.apply(r16, r12, [r15]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 488:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 507:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 516:
              handler = 780;
              if (r3 === r5) { block = 771; continue; }
              if (r3 === r4) { block = 752; continue; }
              r1[6] = r9;
              r19 = H.scope(null);
              r1[5] = r19;
              r18 = r1[0];
              r15 = r1[1];
              r17 = r1[2];
              r20 = r1[3];
              r19[0] = r20;
              r16 = r1[4];
              r19[1] = r16;
              r19[2] = r12;
              r19[3] = r12;
              r19 = r18.session;
              r19 = r19.proto;
              if (!(r19 === r4)) { block = 696; continue; }
              if (r15) { block = 624; continue; }
              r19 = H.globalValue("Error");
              r21 = void 0;
              r26 = r21;
              r25 = r10;
              r19 = Reflect.construct(r19, [r25]);
              r19 = H.isObject(r19) ? r19 : r21;
              throw r19;
            case 624:
              handler = 780;
              r21 = r9[0];
              r19 = r9[1];
              r19 = r19[13];
              r19 = Reflect.apply(r21, r12, [r19]);
              r19 = r19.openFileNative;
              r25 = r18.session;
              r24 = r15.request;
              r26 = void 0;
              r23 = r17;
              r22 = r20;
              r18 = Reflect.apply(r19, r26, [r25, r24, r23, r22]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r18;
              return r15;
            case 696:
              handler = 780;
              r18 = r9[0];
              r15 = r9[1];
              r15 = r15[6];
              r15 = Reflect.apply(r18, r12, [r15]);
              r15 = r15.promotePart;
              r16 = Reflect.apply(r15, r12, [r17, r16]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 752:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 771:
              handler = 780;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 780:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[7] = r15;
              r15 = r1[8];
              if (r13 === r15) { block = 806; continue; }
              r1[9] = r14;
              block = 63; continue;
            case 806:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 815:
              handler = -1;
              if (r3 === r5) { block = 847; continue; }
              if (r3 === r4) { block = 835; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 835:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 847:
              handler = -1;
              throw r0;
            case 849:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F31873 · ?anon_0_
  function make31873(env) {
    return H.capture(function fn31873(arg1) {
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
              if (r0 === r4) { block = 348; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 314; continue; }
            case 51:
              handler = 286;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 192; continue; }
              if (r5 === r6) { block = 169; continue; }
              if (r3 === r5) { block = 160; continue; }
              if (r3 === r4) { block = 137; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r12 = H.globalValue("Number");
              r6 = r6[0];
              r6 = r6.size;
              if (r6) { block = 109; continue; }
              r6 = 0;
            case 109:
              handler = 286;
              r12 = Reflect.apply(r12, r10, [r6]);
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 137:
              handler = 286;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 160:
              handler = 286;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 169:
              handler = 286;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 192:
              handler = 286;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r12 = r1[0];
              r6[0] = r10;
              r1[3] = r5;
              r6 = r9[43];
              r12 = Reflect.apply(r6, r10, [r12]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 258:
              handler = 286;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 277:
              handler = 286;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 286:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 305; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 305:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 314:
              handler = -1;
              if (r3 === r5) { block = 346; continue; }
              if (r3 === r4) { block = 334; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 334:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 346:
              handler = -1;
              throw r0;
            case 348:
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

  // F31874 · ?anon_0_
  function make31874(env) {
    return H.capture(function fn31874(arg1) {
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
              if (r0 === r4) { block = 457; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 420; continue; }
              handler = 409;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r8 = 0;
              if (r8 === r7) { block = 279; continue; }
              r5 = 1;
              if (r5 === r7) { block = 179; continue; }
              if (r3 === r5) { block = 170; continue; }
              if (r3 === r4) { block = 151; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r9 = globalThis;
              r10 = H.globalValue("Number");
              r11 = r7[2];
              r7 = null;
              r12 = r11 == r7;
              r9 = void 0;
              r7 = void 0;
              if (r12) { block = 112; continue; }
              r7 = r11.size;
            case 112:
              handler = 409;
              if (r7) { block = 117; continue; }
              r7 = 0;
            case 117:
              handler = 409;
              r8 = {size: null};
              r7 = Reflect.apply(r10, r9, [r7]);
              r8.size = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 151:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 170:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 179:
              handler = 409;
              if (r3 === r5) { block = 270; continue; }
              if (r3 === r4) { block = 251; continue; }
              r7 = r1[1];
              r8 = r0.default;
              r7[1] = r8;
              r8 = r7[1];
              r9 = r8.fs;
              r8 = r9.stat;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 251:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 270:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 279:
              handler = 409;
              r5 = 1;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r10 = void 0;
              r8[1] = r10;
              r8[2] = r10;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[15];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[14];
              r7 = r7.paths;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 381:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 400:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 409:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 420:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 443; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 443:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 455:
              handler = -1;
              throw r0;
            case 457:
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

  // F31875 · ?anon_0_
  function make31875(env) {
    return H.capture(function fn31875(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1409; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1372; continue; }
              handler = 1361;
              r2 = r4;
              r1[14] = r4;
              r7 = r1[13];
              r10 = 0;
              if (r10 === r7) { block = 1199; continue; }
              r5 = 1;
              if (r5 === r7) { block = 519; continue; }
              if (r3 === r5) { block = 510; continue; }
              if (r3 === r4) { block = 491; continue; }
              r7 = r1[11];
              r7[9] = r0;
              r7 = r7[8];
              r8 = r7.complete;
              r7 = r1[11];
              r9 = r7[8];
              if (r8) { block = 355; continue; }
              r8 = r9.capture;
              r7[10] = r8;
              r8 = r7[10];
              r11 = null;
              if (r8 === r11) { block = 309; continue; }
              r8 = r1[11];
              r8 = r8[0];
              r8 = r8.session;
              r8 = r8.proto;
              if (!(r8 === r4)) { block = 181; continue; }
              r8 = r1[11];
              r8 = r8[10];
              r8 = r8.request;
              if (r8 === r11) { block = 309; continue; }
            case 181:
              handler = 1361;
              r8 = r1[11];
              r11 = {totalBytes: null, mediaType: null, rangeStart: null, rangeLength: null, interrupted: null, bytePath: null, request: null};
              r12 = r8[10];
              r12 = r12.totalBytes;
              r11.totalBytes = r12;
              r12 = r8[10];
              r12 = r12.mediaType;
              r11.mediaType = r12;
              r12 = r8[10];
              r12 = r12.rangeStart;
              r11.rangeStart = r12;
              r12 = r8[10];
              r12 = r12.rangeLength;
              r11.rangeLength = r12;
              r12 = r8[10];
              r12 = r12.interrupted;
              r11.interrupted = r12;
              r12 = r8[9];
              r12 = r12.path;
              r11.bytePath = r12;
              r8 = r8[10];
              r8 = r8.request;
              r11.request = r8;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r11;
              return r8;
            case 309:
              handler = 1361;
              r8 = r1[12];
              r12 = r8[0];
              r8 = r8[1];
              r11 = r8[9];
              r8 = void 0;
              r8 = Reflect.apply(r12, r8, [r11]);
              r8 = r8.DeliverableRangeUnsupportedError;
              r11 = void 0;
              r29 = r11;
              r8 = Reflect.construct(r8, []);
              r8 = H.isObject(r8) ? r8 : r11;
              throw r8;
            case 355:
              handler = 1361;
              r8 = {totalBytes: null, mediaType: null, rangeStart: 0, rangeLength: null, interrupted: false, bytePath: null, request: null, complete: true, plainAppend: null};
              r9 = r9.complete;
              r9 = r9.totalBytes;
              r8.totalBytes = r9;
              r9 = r7[8];
              r9 = r9.complete;
              r9 = r9.mediaType;
              r8.mediaType = r9;
              r9 = r7[8];
              r9 = r9.complete;
              r9 = r9.totalBytes;
              r8.rangeLength = r9;
              r9 = r7[9];
              r9 = r9.path;
              r8.bytePath = r9;
              r9 = r7[8];
              r9 = r9.complete;
              r9 = r9.request;
              r8.request = r9;
              r7 = r7[8];
              r7 = r7.complete;
              r7 = r7.plainAppend;
              r8.plainAppend = r7;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 491:
              handler = 1361;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 510:
              handler = 1361;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 519:
              handler = 1361;
              if (r3 === r5) { block = 1190; continue; }
              if (r3 === r4) { block = 1171; continue; }
              r7 = r1[11];
              r7 = r7[5];
              r7 = r7.text;
              r1[6] = r7;
              r8 = null;
              if (!(r7 == r8)) { block = 568; continue; }
              r7 = r1[12];
              r7 = r7[8];
              r1[6] = r7;
            case 568:
              handler = 1361;
              r7 = r1[11];
              r9 = r1[6];
              r7[6] = r9;
              r7 = r7[5];
              r7 = r7.length;
              r1[7] = r7;
              if (!(r7 == r8)) { block = 630; continue; }
              r7 = r1[12];
              r11 = r7[0];
              r7 = r7[1];
              r9 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r9]);
              r7 = r7.DELIVERABLE_SEGMENT_BYTES;
              r1[7] = r7;
            case 630:
              handler = 1361;
              r7 = r1[11];
              r9 = r1[7];
              r7[7] = r9;
              r7 = r7[5];
              r7 = r7.unbounded;
              if (r7) { block = 859; continue; }
              r9 = r1[11];
              r7 = globalThis;
              r12 = H.globalValue("Number");
              r11 = r12.isSafeInteger;
              r9 = r9[3];
              r9 = Reflect.apply(r11, r12, [r9]);
              if (!r9) { block = 830; continue; }
              r9 = r1[11];
              r9 = r9[3];
              if (r9 < r10) { block = 830; continue; }
              r11 = r1[11];
              r9 = r1[12];
              r11 = r11[3];
              r13 = r9[0];
              r9 = r9[1];
              r9 = r9[8];
              r12 = void 0;
              r9 = Reflect.apply(r13, r12, [r9]);
              r9 = r9.DELIVERABLE_CHUNK_BYTES;
              r9 = r11 % r9;
              if (!(r9 === r10)) { block = 830; continue; }
              r9 = r1[11];
              r13 = H.globalValue("Number");
              r11 = r13.isSafeInteger;
              r9 = r9[7];
              r9 = Reflect.apply(r11, r13, [r9]);
              if (!r9) { block = 830; continue; }
              r9 = r1[11];
              r9 = r9[7];
              if (r9 <= r10) { block = 830; continue; }
              r10 = r1[11];
              r9 = r1[12];
              r10 = r10[7];
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[8];
              r9 = Reflect.apply(r11, r12, [r9]);
              r9 = r9.DELIVERABLE_SEGMENT_BYTES;
              if (!(r10 > r9)) { block = 859; continue; }
            case 830:
              handler = 1361;
              r10 = H.globalValue("Error");
              r9 = void 0;
              r28 = "invalid deliverable range";
              r29 = r9;
              r7 = Reflect.construct(r10, [r28]);
              r7 = H.isObject(r7) ? r7 : r9;
              throw r7;
            case 859:
              handler = 1361;
              r7 = r1[11];
              r9 = r1[12];
              r10 = {offset: null, length: null, capture: null, unbounded: null, allowLegacyFull: null};
              r11 = r7[3];
              r10.offset = r11;
              r11 = r7[7];
              r10.length = r11;
              r11 = r7[5];
              r11 = r11.unbounded;
              r10.unbounded = r11;
              r11 = r7[5];
              r11 = r11.allowLegacyFull;
              r10.allowLegacyFull = r11;
              r7[8] = r10;
              r17 = r9[29];
              r16 = r7[0];
              r15 = r7[1];
              r9 = r7[2];
              r14 = r9.path;
              r7 = r7[5];
              r7 = r7.onProgress;
              r1[8] = r7;
              if (!(r7 == r8)) { block = 975; continue; }
              r7 = void 0;
              r7 = make36604(r7);
              r1[8] = r7;
            case 975:
              handler = 1361;
              r7 = r1[11];
              r13 = r1[8];
              r12 = r7[6];
              r7 = r7[5];
              r9 = r7.unbounded;
              r7 = r1[11];
              if (r9) { block = 1065; continue; }
              r9 = r1[12];
              r19 = r9[47];
              r18 = r7[3];
              r11 = r7[7];
              r9 = r7[5];
              r9 = r9.route;
              r1[9] = r9;
              if (!(r9 == r8)) { block = 1050; continue; }
              r9 = r1[12];
              r9 = r9[9];
              r1[9] = r9;
            case 1050:
              handler = 1361;
              r10 = r1[9];
              r9 = void 0;
              r11 = Reflect.apply(r19, r9, [r18, r11, r10]);
              block = 1099; continue;
            case 1065:
              handler = 1361;
              r7 = r7[5];
              r7 = r7.route;
              r1[10] = r7;
              if (!(r7 == r8)) { block = 1095; continue; }
              r7 = r1[12];
              r7 = r7[9];
              r1[10] = r7;
            case 1095:
              handler = 1361;
              r11 = r1[10];
            case 1099:
              handler = 1361;
              r7 = r1[11];
              r8 = r7[5];
              r22 = r8.signal;
              r21 = r7[4];
              r20 = r7[8];
              r29 = void 0;
              r28 = r16;
              r27 = r15;
              r26 = r14;
              r25 = r13;
              r24 = r12;
              r23 = r11;
              r7 = Reflect.apply(r17, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1171:
              handler = 1361;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1190:
              handler = 1361;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 1199:
              handler = 1361;
              r5 = 1;
              if (r3 === r5) { block = 1352; continue; }
              if (r3 === r4) { block = 1333; continue; }
              r7 = env.p;
              r1[12] = r7;
              r8 = H.scope(null);
              r1[11] = r8;
              r7 = void 0;
              r8[5] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              r8[3] = r9;
              r9 = r1[4];
              r8[4] = r9;
              r9 = r1[5];
              if (!(r9 === r7)) { block = 1286; continue; }
              r9 = {};
            case 1286:
              handler = 1361;
              r8[5] = r9;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r1[13] = r5;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1333:
              handler = 1361;
              r2 = r6;
              r1[14] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1352:
              handler = 1361;
              r2 = r6;
              r1[14] = r6;
              throw r0;
            case 1361:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[14] = r6;
              throw r5;
            case 1372:
              handler = -1;
              r5 = 1;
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
              r1[14] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31876 · ?anon_0_
  function make31876(env) {
    return H.capture(function fn31876(arg1) {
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
              if (r0 === r4) { block = 502; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 468; continue; }
            case 49:
              handler = 440;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r10 === r6) { block = 338; continue; }
              if (r5 === r6) { block = 319; continue; }
              if (r4 === r6) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 440;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 132:
              handler = 440;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 141:
              handler = 440;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 287; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r6 = r6[1];
              r6 = r6.size;
              if (r6 <= r10) { block = 268; continue; }
              r11 = r1[1];
              r6 = r1[2];
              r11 = r11[1];
              r11 = r11.size;
              r6 = r6[6];
              if (r11 > r6) { block = 268; continue; }
              r6 = r1[1];
              r11 = r1[2];
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[6];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.readCacheBytes;
              r6 = r6[0];
              r11 = Reflect.apply(r11, r8, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 268:
              handler = 440;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 287:
              handler = 440;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 310:
              handler = 440;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 319:
              handler = 440;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 338:
              handler = 440;
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 412; continue; }
              r1[2] = r9;
              r6 = H.scope(null);
              r1[1] = r6;
              r11 = r1[0];
              r6[0] = r11;
              r6[1] = r8;
              r1[3] = r5;
              r6 = r9[43];
              r11 = Reflect.apply(r6, r8, [r11]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 412:
              handler = 440;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 431:
              handler = 440;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 440:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 459; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 459:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 468:
              handler = -1;
              if (r3 === r5) { block = 500; continue; }
              if (r3 === r4) { block = 488; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 488:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 500:
              handler = -1;
              throw r0;
            case 502:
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

  // F31877 · ?anon_0_
  function make31877(env) {
    return H.capture(function fn31877() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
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
              if (r0 === r4) { block = 1395; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r22 = 4;
              r21 = 5;
              r20 = 6;
              r19 = 8;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = globalThis;
              r14 = "/dsh-downloads";
              r13 = "";
              r12 = "/dsh-share-out";
              r11 = "/mobile-ota";
              r10 = 7;
              r9 = "/mobile-ota/";
              r8 = "/";
              if (r23 === r7) { block = 1361; continue; }
            case 98:
              handler = 1274;
              r2 = r4;
              r1[11] = r4;
              r23 = r1[10];
              if (r18 === r23) { block = 1110; continue; }
              if (r5 === r23) { block = 820; continue; }
              if (r4 === r23) { block = 529; continue; }
              if (r7 === r23) { block = 475; continue; }
              if (r22 === r23) { block = 455; continue; }
              if (r21 === r23) { block = 435; continue; }
              if (r20 === r23) { block = 426; continue; }
              if (r10 === r23) { block = 182; continue; }
              r23 = r1[8];
              r6 = r23;
              r1[9] = r7;
              r24 = r1[4];
              H.close(r24, true);
              throw r23;
            case 182:
              handler = 1274;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 387; continue; }
              r23 = r1[6];
              r23[8] = r0;
              r1[9] = r7;
              r23 = r23[8];
              r1[5] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[5] = r24;
              r1[4] = r23;
            case 230:
              handler = 1274;
              r24 = r1[5];
              r23 = r1[4];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[4] = r23;
              if (r23 === r16) { block = 378; continue; }
              r23 = r1[6];
              r1[9] = r21;
              r23[9] = r24;
              r25 = new RegExp("\\.part$", "u");
              r24 = r25.test;
              r23 = r23[9];
              r23 = Reflect.apply(r24, r25, [r23]);
              if (!r23) { block = 369; continue; }
              r23 = r1[6];
              r24 = r1[7];
              r25 = r24[60];
              r24 = r23[7];
              r23 = r23[9];
              r23 = Reflect.apply(r25, r16, [r24, r23]);
              if (!r23) { block = 369; continue; }
              r23 = r1[6];
              r25 = r23[6];
              r24 = r25.push;
              r27 = r23[7];
              r26 = r23[9];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r13, [r27, r8, r26]);
              r23 = Reflect.apply(r24, r25, [r23]);
            case 369:
              handler = 1274;
              r1[9] = r7;
              block = 230; continue;
            case 378:
              handler = 1274;
              r1[9] = r18;
              block = 706; continue;
            case 387:
              handler = 1274;
              r1[9] = r18;
              r23 = r1[2];
              H.close(r23, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 417:
              handler = 1274;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 426:
              handler = 1274;
              r1[9] = r18;
              block = 706; continue;
            case 435:
              handler = 1274;
              r23 = r1[8];
              r6 = r23;
              r1[9] = r18;
              r24 = r1[2];
              H.close(r24, true);
              throw r23;
            case 455:
              handler = 1274;
              r23 = r1[8];
              r6 = r23;
              r1[9] = r18;
              r24 = r1[0];
              H.close(r24, true);
              throw r23;
            case 475:
              handler = 1274;
              if (r3 === r5) { block = 520; continue; }
              if (r3 === r4) { block = 497; continue; }
              r23 = r1[6];
              r23[4] = r0;
              r1[9] = r18;
              block = 533; continue;
            case 497:
              handler = 1274;
              r1[9] = r18;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 520:
              handler = 1274;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 529:
              handler = 1274;
              r1[9] = r18;
            case 533:
              handler = 1274;
              r23 = r1[6];
              r23 = r23[4];
              r1[1] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[1] = r24;
              r1[0] = r23;
            case 559:
              handler = 1274;
              r24 = r1[1];
              r23 = r1[0];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[0] = r23;
              if (r23 === r16) { block = 672; continue; }
              r23 = r1[6];
              r1[9] = r4;
              r23[5] = r24;
              r25 = new RegExp("^candidate-\\d+$", "u");
              r24 = r25.test;
              r23 = r23[5];
              r23 = Reflect.apply(r24, r25, [r23]);
              if (!r23) { block = 666; continue; }
              r23 = r1[6];
              r25 = r23[3];
              r24 = r25.push;
              r27 = r23[1];
              r26 = r23[5];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r13, [r27, r9, r26]);
              r23 = Reflect.apply(r24, r25, [r23]);
            case 666:
              handler = 1274;
              r1[9] = r18;
              block = 559; continue;
            case 672:
              handler = 1274;
              r23 = r1[6];
              r24 = [];
              r23[6] = r24;
              r23 = r23[3];
              r1[3] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[3] = r24;
              r1[2] = r23;
            case 706:
              handler = 1274;
              r24 = r1[3];
              r23 = r1[2];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[2] = r23;
              if (r23 === r16) { block = 793; continue; }
              r23 = r1[6];
              r23[7] = r24;
              r23[8] = r16;
              r1[9] = r22;
              r24 = r23[0];
              r25 = r24.fs;
              r24 = r25.ls;
              r23 = r23[7];
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 793:
              handler = 1274;
              r23 = r1[6];
              r24 = r23[6];
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 820:
              handler = 1274;
              if (r3 === r5) { block = 1101; continue; }
              if (r3 === r4) { block = 1082; continue; }
              r24 = r1[6];
              r25 = r1[7];
              r23 = r0.default;
              r24[0] = r23;
              r23 = r24[0];
              r23 = r23.fs;
              r23 = r23.dirs;
              r23 = r23.DocumentDir;
              r24[1] = r23;
              r23 = r24[0];
              r23 = r23.fs;
              r23 = r23.dirs;
              r23 = r23.CacheDir;
              r24[2] = r23;
              r26 = r24[2];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r26 = Reflect.apply(r23, r13, [r26, r14]);
              r23 = [];
              r23[0] = r26;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[6];
              r25 = Reflect.apply(r26, r16, [r25]);
              r25 = r25.cacheDir;
              r25 = Reflect.apply(r25, r16, []);
              r23[1] = r25;
              r26 = r24[2];
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r13, [r26, r12]);
              r23[2] = r25;
              r25 = r24[1];
              r23[3] = r25;
              r24[3] = r23;
              r23 = [];
              r24[4] = r23;
              r23 = r1[6];
              r1[9] = r5;
              r24 = r23[0];
              r25 = r24.fs;
              r24 = r25.ls;
              r26 = r23[1];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r13, [r26, r11]);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1082:
              handler = 1274;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1101:
              handler = 1274;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1110:
              handler = 1274;
              if (r3 === r5) { block = 1265; continue; }
              if (r3 === r4) { block = 1246; continue; }
              r1[7] = r17;
              r23 = H.scope(null);
              r1[6] = r23;
              r23[0] = r16;
              r23[1] = r16;
              r23[2] = r16;
              r23[3] = r16;
              r23[4] = r16;
              r23[5] = r16;
              r23[6] = r16;
              r23[7] = r16;
              r23[8] = r16;
              r23[9] = r16;
              r24 = r17[0];
              r23 = r17[1];
              r23 = r23[15];
              r25 = Reflect.apply(r24, r16, [r23]);
              r23 = r17[1];
              r24 = r23[14];
              r23 = r17[1];
              r23 = r23.paths;
              r24 = Reflect.apply(r25, r16, [r24, r23]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1246:
              handler = 1274;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1265:
              handler = 1274;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1274:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[8] = r23;
              r23 = r1[9];
              if (r18 === r23) { block = 1352; continue; }
              if (r5 === r23) { block = 1343; continue; }
              if (r4 === r23) { block = 1334; continue; }
              if (r7 === r23) { block = 1325; continue; }
              if (r22 === r23) { block = 1316; continue; }
              r1[10] = r19;
              block = 98; continue;
            case 1316:
              handler = -1;
              r1[10] = r20;
              block = 98; continue;
            case 1325:
              handler = -1;
              r1[10] = r21;
              block = 98; continue;
            case 1334:
              handler = -1;
              r1[10] = r22;
              block = 98; continue;
            case 1343:
              handler = -1;
              r1[10] = r4;
              block = 98; continue;
            case 1352:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1361:
              handler = -1;
              if (r3 === r5) { block = 1393; continue; }
              if (r3 === r4) { block = 1381; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1381:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1393:
              handler = -1;
              throw r0;
            case 1395:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31878 · ?anon_0_
  function make31878(env) {
    return H.capture(function fn31878(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1312; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r22 = 5;
              r5 = 1;
              r21 = 0;
              r20 = void 0;
              r19 = null;
              r18 = globalThis;
              r17 = ".tmp";
              r16 = "/verify-";
              r15 = "";
              r14 = 6;
              r13 = env.p;
              r12 = 4;
              r11 = 9;
              r10 = 7;
              r9 = r0 !== r19;
              r8 = 8;
              if (r23 === r7) { block = 1278; continue; }
            case 91:
              handler = 1230;
              r2 = r4;
              r1[10] = r4;
              r23 = r1[9];
              if (r21 === r23) { block = 799; continue; }
              if (r5 === r23) { block = 755; continue; }
              if (r4 === r23) { block = 673; continue; }
              if (r7 === r23) { block = 615; continue; }
              if (r12 === r23) { block = 573; continue; }
              if (r22 === r23) { block = 502; continue; }
              if (r14 === r23) { block = 332; continue; }
              if (r10 === r23) { block = 273; continue; }
              if (r8 === r23) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: false, done: true};
              return r23;
            case 186:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 205:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 214:
              handler = 1230;
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 245; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r24 = r1[3];
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 245:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 264:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 273:
              handler = 1230;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r24 = r1[2];
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 304:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 323:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 332:
              handler = 1230;
              if (r3 === r5) { block = 493; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 422; continue; }
              r1[3] = r9;
              r1[7] = r21;
              r23 = r1[5];
              r24 = r1[6];
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[1];
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 422:
              handler = 1230;
              r1[7] = r21;
              r23 = r1[5];
              r24 = r1[6];
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[1];
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[9] = r10;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 493:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 502:
              handler = 1230;
              r1[7] = r21;
              r23 = r1[5];
              r24 = r1[6];
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[1];
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 573:
              handler = 1230;
              if (r3 === r5) { block = 606; continue; }
              if (r3 === r4) { block = 587; continue; }
              r23 = r1[4];
              throw r23;
            case 587:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 606:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 615:
              handler = 1230;
              if (r3 === r5) { block = 664; continue; }
              if (r3 === r4) { block = 645; continue; }
              r24 = !r0;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 645:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 664:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 673:
              handler = 1230;
              r23 = r1[5];
              r24 = r1[6];
              r25 = r1[8];
              r6 = r25;
              r1[4] = r25;
              r1[7] = r21;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[1];
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[9] = r12;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 755:
              handler = 1230;
              if (r3 === r5) { block = 790; continue; }
              if (r3 === r4) { block = 771; continue; }
              r25 = !r0;
              block = 1122; continue;
            case 771:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 790:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 799:
              handler = 1230;
              if (r3 === r5) { block = 1221; continue; }
              if (r3 === r4) { block = 1202; continue; }
              r1[6] = r13;
              r28 = H.scope(r13);
              r1[5] = r28;
              r23 = r1[0];
              r28[0] = r20;
              r28[1] = r20;
              r27 = r13[7];
              r26 = r27.get;
              r24 = r23.destPath;
              r24 = Reflect.apply(r26, r27, [r24]);
              r28[0] = r24;
              if (!r24) { block = 1104; continue; }
              r26 = r24.live;
              if (r26) { block = 1104; continue; }
              r29 = r24.plain;
              r27 = r13[0];
              r26 = r13[1];
              if (r29) { block = 1029; continue; }
              r29 = r26[6];
              r29 = Reflect.apply(r27, r20, [r29]);
              r29 = r29.cacheDir;
              r40 = Reflect.apply(r29, r20, []);
              r29 = r13[17];
              r38 = Reflect.apply(r29, r20, []);
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r41 = r15;
              r39 = r16;
              r37 = r17;
              r34 = Reflect.apply(r29, r41, [r40, r39, r38, r37]);
              r28[1] = r34;
              r1[7] = r4;
              r33 = r13[37];
              r40 = r24.api;
              r39 = r24.sealed;
              r38 = r23.tempPath;
              r36 = r24.sourcePath;
              r35 = make36605(r28);
              r41 = void 0;
              r37 = r34;
              r29 = Reflect.apply(r33, r41, [r40, r39, r38, r37, r36, r35]);
              r1[9] = r14;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1029:
              handler = 1230;
              r26 = r26[8];
              r26 = Reflect.apply(r27, r20, [r26]);
              r26 = r26.hasPendingDeliverableResume;
              r24 = r24.finalPath;
              r1[1] = r24;
              if (!(r24 == r19)) { block = 1068; continue; }
              r24 = r23.destPath;
              r1[1] = r24;
            case 1068:
              handler = 1230;
              r24 = r1[1];
              r26 = Reflect.apply(r26, r20, [r24]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r26;
              return r24;
            case 1104:
              handler = 1230;
              r26 = r13[61];
              r24 = r23.destPath;
              r25 = Reflect.apply(r26, r20, [r24]);
              if (r25) { block = 1141; continue; }
            case 1122:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 1141:
              handler = 1230;
              r25 = r13[0];
              r24 = r13[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.hasPendingDeliverableResume;
              r23 = r23.destPath;
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1202:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1221:
              handler = 1230;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1230:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[8] = r23;
              r23 = r1[7];
              if (r21 === r23) { block = 1269; continue; }
              if (r5 === r23) { block = 1260; continue; }
              r1[9] = r22;
              block = 91; continue;
            case 1260:
              handler = -1;
              r1[9] = r4;
              block = 91; continue;
            case 1269:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1278:
              handler = -1;
              if (r3 === r5) { block = 1310; continue; }
              if (r3 === r4) { block = 1298; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1298:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1310:
              handler = -1;
              throw r0;
            case 1312:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r40 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r40);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31879 · ?anon_0_
  function make31879(env) {
    return H.capture(function fn31879(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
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
              if (r0 === r4) { block = 2394; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r32 = r2;
              r7 = 3;
              r31 = 0;
              r5 = 1;
              r30 = void 0;
              r29 = globalThis;
              r28 = ".tmp";
              r27 = "/claim-";
              r26 = "";
              r25 = 5;
              r24 = null;
              r23 = 15;
              r22 = 14;
              r21 = env.p;
              r20 = ".json";
              r19 = 13;
              r18 = 4;
              r17 = 6;
              r16 = 7;
              r15 = 8;
              r14 = 9;
              r13 = 10;
              r12 = 11;
              r11 = 12;
              r10 = "deliverable foreground claim failed verification";
              r9 = 16;
              r8 = 17;
              if (r32 === r7) { block = 2360; continue; }
            case 123:
              handler = 2325;
              r2 = r4;
              r1[11] = r4;
              r32 = r1[10];
              switch (r32) {
                case 0: block = 1662; break;
                case 1: block = 1536; break;
                case 2: block = 1481; break;
                case 3: block = 1399; break;
                case 4: block = 1357; break;
                case 5: block = 1120; break;
                case 6: block = 1061; break;
                case 7: block = 895; break;
                case 8: block = 729; break;
                case 9: block = 670; break;
                case 10: block = 615; break;
                case 11: block = 556; break;
                case 12: block = 517; break;
                case 13: block = 462; break;
                case 14: block = 314; break;
                case 15: block = 278; break;
                case 16: block = 152; break;
                default: block = 2270;
              }
              continue;
            case 152:
              handler = 2325;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 250; continue; }
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[0];
              r34 = r32.tempPath;
              r32 = H.globalValue("HermesInternal");
              r32 = r32.concat;
              r32 = Reflect.apply(r32, r26, [r34, r20]);
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 250:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 269:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 278:
              handler = 2325;
              if (r3 === r5) { block = 305; continue; }
              if (!(r3 === r4)) { block = 341; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 305:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 314:
              handler = 2325;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 434; continue; }
              r32 = r1[7];
              r32[5] = r0;
              r32 = r32[5];
              if (r32 === r24) { block = 408; continue; }
            case 341:
              handler = 2325;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.forgetDeliverableResume;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 408:
              handler = 2325;
              r32 = H.globalValue("Error");
              r33 = void 0;
              r49 = r33;
              r48 = r10;
              r32 = Reflect.construct(r32, [r48]);
              r32 = H.isObject(r32) ? r32 : r33;
              throw r32;
            case 434:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 453:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 462:
              handler = 2325;
              if (r3 === r5) { block = 508; continue; }
              if (r3 === r4) { block = 489; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: void 0, done: true};
              return r32;
            case 489:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 508:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 517:
              handler = 2325;
              if (r3 === r5) { block = 547; continue; }
              if (!(r3 === r4)) { block = 2175; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 547:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 556:
              handler = 2325;
              if (r3 === r5) { block = 606; continue; }
              if (r3 === r4) { block = 587; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r33 = r1[2];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 587:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 606:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 615:
              handler = 2325;
              if (r3 === r5) { block = 661; continue; }
              if (r3 === r4) { block = 642; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: void 0, done: true};
              return r32;
            case 642:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 661:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 670:
              handler = 2325;
              if (r3 === r5) { block = 720; continue; }
              if (r3 === r4) { block = 701; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r33 = r1[3];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 701:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 720:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 729:
              handler = 2325;
              if (r3 === r5) { block = 886; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 815; continue; }
              r1[8] = r31;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[3];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 815:
              handler = 2325;
              r1[8] = r31;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[3];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r12;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 886:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 895:
              handler = 2325;
              if (r3 === r5) { block = 1052; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 981; continue; }
              r1[8] = r31;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[3];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 981:
              handler = 2325;
              r1[8] = r31;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[3];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r14;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1052:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1061:
              handler = 2325;
              if (r3 === r5) { block = 1111; continue; }
              if (r3 === r4) { block = 1092; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r33 = r1[4];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 1092:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1111:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1120:
              handler = 2325;
              if (r3 === r5) { block = 1348; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 1277; continue; }
              r32 = r1[7];
              r32[4] = r0;
              r33 = r32[4];
              if (r33 === r24) { block = 1227; continue; }
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r35 = r33.promotePart;
              r33 = r32[4];
              r34 = r33.path;
              r33 = r32[2];
              r34 = Reflect.apply(r35, r30, [r34, r33]);
              r1[10] = r15;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1227:
              handler = 2325;
              r33 = r1[6];
              r33 = r33[71];
              r32 = r32[0];
              r32 = r32.tempPath;
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r16;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1277:
              handler = 2325;
              r1[8] = r31;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[3];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r17;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1348:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1357:
              handler = 2325;
              if (r3 === r5) { block = 1390; continue; }
              if (r3 === r4) { block = 1371; continue; }
              r32 = r1[5];
              throw r32;
            case 1371:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1390:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1399:
              handler = 2325;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r1[9];
              r6 = r34;
              r1[5] = r34;
              r1[8] = r31;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[3];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r18;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1481:
              handler = 2325;
              if (r3 === r5) { block = 1527; continue; }
              if (r3 === r4) { block = 1508; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: void 0, done: true};
              return r32;
            case 1508:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1527:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1536:
              handler = 2325;
              if (r3 === r5) { block = 1653; continue; }
              if (r3 === r4) { block = 1634; continue; }
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[6];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.unlinkQuietly;
              r32 = r32[0];
              r34 = r32.tempPath;
              r32 = H.globalValue("HermesInternal");
              r32 = r32.concat;
              r32 = Reflect.apply(r32, r26, [r34, r20]);
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r19;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1634:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1653:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1662:
              handler = 2325;
              if (r3 === r5) { block = 2261; continue; }
              if (r3 === r4) { block = 2242; continue; }
              r1[6] = r21;
              r33 = H.scope(r21);
              r1[7] = r33;
              r32 = r1[0];
              r33[0] = r32;
              r33[1] = r30;
              r33[2] = r30;
              r33[3] = r30;
              r33[4] = r30;
              r33[5] = r30;
              r36 = r21[7];
              r35 = r36.get;
              r34 = r32.destPath;
              r34 = Reflect.apply(r35, r36, [r34]);
              r33[1] = r34;
              r36 = r34 == r24;
              r35 = void 0;
              if (r36) { block = 1758; continue; }
              r35 = r34.finalPath;
            case 1758:
              handler = 2325;
              r1[1] = r35;
              if (!(r35 == r24)) { block = 1776; continue; }
              r35 = r32.destPath;
              r1[1] = r35;
            case 1776:
              handler = 2325;
              r38 = r1[1];
              r33[2] = r38;
              r35 = r21[62];
              r35 = Reflect.apply(r35, r30, [r32, r34]);
              r36 = r32.tempPath;
              if (r36 === r38) { block = 1961; continue; }
              if (!r34) { block = 1899; continue; }
              if (r35) { block = 1899; continue; }
              r36 = r34.sealed;
              if (!r36) { block = 1899; continue; }
              r36 = r34.live;
              if (r36) { block = 1899; continue; }
              r42 = r21[37];
              r48 = r34.api;
              r47 = r34.sealed;
              r46 = r32.tempPath;
              r44 = r34.sourcePath;
              r43 = make36607(r33);
              r49 = void 0;
              r45 = r38;
              r37 = Reflect.apply(r42, r49, [r48, r47, r46, r45, r44, r43]);
              r1[10] = r22;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r36 = {value: null, done: false};
              r36.value = r37;
              return r36;
            case 1899:
              handler = 2325;
              r37 = r21[0];
              r36 = r21[1];
              r36 = r36[6];
              r36 = Reflect.apply(r37, r30, [r36]);
              r37 = r36.promotePart;
              r36 = r32.tempPath;
              r37 = Reflect.apply(r37, r30, [r36, r38]);
              r1[10] = r23;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r36 = {value: null, done: false};
              r36.value = r37;
              return r36;
            case 1961:
              handler = 2325;
              if (r35) { block = 2175; continue; }
              if (!r34) { block = 2133; continue; }
              r35 = r34.sealed;
              if (r35 === r24) { block = 2133; continue; }
              r35 = r34.live;
              if (r35) { block = 2133; continue; }
              r36 = r21[0];
              r35 = r21[1];
              r35 = r35[6];
              r35 = Reflect.apply(r36, r30, [r35]);
              r35 = r35.cacheDir;
              r48 = Reflect.apply(r35, r30, []);
              r35 = r21[17];
              r46 = Reflect.apply(r35, r30, []);
              r35 = H.globalValue("HermesInternal");
              r35 = r35.concat;
              r49 = r26;
              r47 = r27;
              r45 = r28;
              r39 = Reflect.apply(r35, r49, [r48, r47, r46, r45]);
              r33[3] = r39;
              r1[8] = r5;
              r38 = r21[37];
              r48 = r34.api;
              r47 = r34.sealed;
              r46 = r32.tempPath;
              r44 = r34.sourcePath;
              r43 = make36606(r33);
              r49 = void 0;
              r45 = r39;
              r34 = Reflect.apply(r38, r49, [r48, r47, r46, r45, r44, r43]);
              r1[10] = r25;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 2133:
              handler = 2325;
              r33 = r21[71];
              r32 = r32.tempPath;
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 2175:
              handler = 2325;
              r32 = r1[7];
              r33 = r1[6];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r34, r30, [r33]);
              r33 = r33.forgetDeliverableResume;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r30, [r32]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 2242:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 2261:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2270:
              handler = 2325;
              if (r3 === r5) { block = 2316; continue; }
              if (r3 === r4) { block = 2297; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: void 0, done: true};
              return r32;
            case 2297:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 2316:
              handler = 2325;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2325:
              handler = -1;
              r32 = caught;
              r6 = r32;
              r1[9] = r32;
              r32 = r1[8];
              if (r31 === r32) { block = 2351; continue; }
              r1[10] = r7;
              block = 123; continue;
            case 2351:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 2360:
              handler = -1;
              if (r3 === r5) { block = 2392; continue; }
              if (r3 === r4) { block = 2380; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2380:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2392:
              handler = -1;
              throw r0;
            case 2394:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r48 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r48);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31880 · ?anon_0_
  function make31880(env) {
    return H.capture(function fn31880(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 528; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 491; continue; }
              handler = 480;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 173; continue; }
              r5 = 1;
              if (r5 === r7) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 90; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 90:
              handler = 480;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 109:
              handler = 480;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 118:
              handler = 480;
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 145; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 145:
              handler = 480;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 164:
              handler = 480;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 173:
              handler = 480;
              r5 = 1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 452; continue; }
              r7 = env.p;
              r12 = r1[0];
              r10 = r7[7];
              r9 = r10.get;
              r8 = r12.destPath;
              r11 = Reflect.apply(r9, r10, [r8]);
              if (r11) { block = 264; continue; }
              r10 = r7[71];
              r9 = r12.tempPath;
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 264:
              handler = 480;
              r8 = r11.live;
              if (r8) { block = 433; continue; }
              r9 = r7[61];
              r8 = r12.destPath;
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (!r8) { block = 433; continue; }
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[16];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.downloadNatively;
              r8 = {url: null, headers: null, body: null, method: "POST", destPath: null, idleTimeoutMs: null, totalTimeoutMs: null, maxAttempts: 2, rangeResume: true, keepPartialOnError: true};
              r13 = r11.url;
              r8.url = r13;
              r13 = r11.headers;
              r8.headers = r13;
              r13 = r11.body;
              r8.body = r13;
              r12 = r12.destPath;
              r8.destPath = r12;
              r12 = r7[3];
              r8.idleTimeoutMs = r12;
              r7 = r7[4];
              r8.totalTimeoutMs = r7;
              r7 = {signal: null};
              r11 = r11.signal;
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 433:
              handler = 480;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 452:
              handler = 480;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 471:
              handler = 480;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 480:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 491:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 514; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 514:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 526:
              handler = -1;
              throw r0;
            case 528:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31881 · ?anon_0_
  function make31881(env) {
    return H.capture(function fn31881(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 680; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 643; continue; }
              handler = 632;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 326; continue; }
              r5 = 1;
              if (r5 === r7) { block = 271; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 128:
              handler = 632;
              if (r3 === r5) { block = 262; continue; }
              if (r3 === r4) { block = 243; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.unlinkQuietly;
              r7 = r7[0];
              r12 = r7.tempPath;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r11 = r7.concat;
              r10 = ".json";
              r7 = "";
              r7 = Reflect.apply(r11, r7, [r12, r10]);
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 243:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 262:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 271:
              handler = 632;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 298:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 317:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 326:
              handler = 632;
              r5 = 1;
              if (r3 === r5) { block = 623; continue; }
              if (r3 === r4) { block = 604; continue; }
              r10 = env.p;
              r1[3] = r10;
              r7 = H.scope(r10);
              r1[2] = r7;
              r8 = r1[0];
              r7[0] = r8;
              r17 = void 0;
              r7[1] = r17;
              r12 = r10[7];
              r11 = r12.get;
              r9 = r8.destPath;
              r9 = Reflect.apply(r11, r12, [r9]);
              r7[1] = r9;
              if (r9) { block = 444; continue; }
              r12 = r10[71];
              r11 = r8.tempPath;
              r12 = Reflect.apply(r12, r17, [r11]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 444:
              handler = 632;
              r11 = r9.live;
              if (r11) { block = 585; continue; }
              r16 = r10[29];
              r15 = r9.api;
              r14 = r9.sessionId;
              r13 = r9.sourcePath;
              r12 = r9.text;
              r11 = r9.route;
              r10 = r9.signal;
              r18 = r9.finalPath;
              r1[1] = r18;
              r9 = null;
              if (!(r18 == r9)) { block = 518; continue; }
              r8 = r8.destPath;
              r1[1] = r8;
            case 518:
              handler = 632;
              r25 = make36608(r17);
              r21 = r1[1];
              r19 = make36609(r7);
              r29 = void 0;
              r28 = r15;
              r27 = r14;
              r26 = r13;
              r24 = r12;
              r23 = r11;
              r22 = r10;
              r20 = void 0;
              r7 = Reflect.apply(r16, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20, r19]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 585:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 604:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 623:
              handler = 632;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 632:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 643:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 678; continue; }
              if (r3 === r4) { block = 666; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 666:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 678:
              handler = -1;
              throw r0;
            case 680:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31882 · ?anon_0_
  function make31882(env) {
    return H.capture(function fn31882(arg1) {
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
              if (r0 === r4) { block = 427; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 390; continue; }
              handler = 379;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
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
              handler = 379;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 379;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 379;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.unlinkQuietly;
              r12 = r7[0];
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r11 = r7.concat;
              r10 = ".json";
              r7 = "";
              r7 = Reflect.apply(r11, r7, [r12, r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 379;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 379;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = 379;
              r5 = 1;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 351; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r8 = void 0;
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.unlinkQuietly;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 351:
              handler = 379;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 370:
              handler = 379;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 379:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 390:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 413; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 413:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 425:
              handler = -1;
              throw r0;
            case 427:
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

  // F31883
  function make31883(env) {
    return H.capture(function fn31883(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36610(scope));
    }, env);
  }

  // F31884 · statBytes
  function make31884(env) {
    return H.capture(function statBytes(arg1) {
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

  // F36588 · onStart
  function make36588(env) {
    return H.capture(function onStart() {
      return void 0;
    }, env);
  }

  // F36589
  function make36589(env) {
    return H.capture(function fn36589() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38284(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38285(scope);
    }, env);
  }

  // F36590 · onStart
  function make36590(env) {
    return H.capture(function onStart() {
      return void 0;
    }, env);
  }

  // F36591 · reload
  function make36591(env) {
    return H.capture(function reload() {
      const get_p = env.p;
      const value = get_p[11];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      const value5 = env[3];
      const value6 = env[4];
      const value7 = env[6];
      const value8 = make38286(void 0);
      return value(value2, value3, value4, value5, value6, value8, value7);
    }, env);
  }

  // F36592
  function make36592(env) {
    return H.capture(function fn36592() {
      return void 0;
    }, env);
  }

  // F36593
  function make36593(env) {
    return H.capture(function fn36593() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make38287(scope));
    }, env);
  }

  // F36594 · _loop
  function make36594(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make38288(scope));
    }, env);
  }

  // F36595 · report
  function make36595(env) {
    return H.capture(function report(arg1, arg2) {
      env[10] = arg1;
      env[11] = arg2;
      const value = env[3];
      value(arg1, arg2);
      return void 0;
    }, env);
  }

  // F36596
  function make36596(env) {
    return H.capture(function fn36596() {
      const get_p = env.p;
      const value = get_p[31];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      const value5 = env[12];
      const value6 = env[4];
      const value7 = env[5];
      const value8 = env[6];
      const value9 = env[7];
      const value10 = env[8];
      const value11 = env[9];
      return value(value2, value3, value4, value5, value6, value7, value8, value9, value10, void 0, value11);
    }, env);
  }

  // F36597
  function make36597(env) {
    return H.capture(function fn36597(arg1) {
      const value = env[3];
      const value2 = env[10];
      const value3 = env[11];
      return value(value2, value3, arg1);
    }, env);
  }

  // F36598
  function make36598(env) {
    return H.capture(function fn36598() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38289(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38290(scope);
    }, env);
  }

  // F36599
  function make36599(env) {
    return H.capture(function fn36599(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = arg1;
      r6 = r5[0];
      r5 = r5[1];
      r7 = r5[16];
      r2 = void 0;
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.NativeDownloadError;
      r0 = r4 instanceof r7;
      if (r0) {
        r8 = r4.code;
        r7 = "network";
        r1 = r8 === r7;
        if (!(r1)) {
          r8 = r4.code;
          r7 = "timeout";
          r1 = r8 === r7;
        }
        r0 = r1;
      }
      if (!(r0)) {
        r5 = r5[22];
        r5 = Reflect.apply(r6, r2, [r5]);
        r5 = r5.ApiError;
        r2 = r4 instanceof r5;
        if (r2) {
          r6 = r4.code;
          r5 = "http-401";
          r1 = r6 === r5;
          if (!(r1)) {
            r5 = r4.code;
            r4 = "http-403";
            r1 = r5 === r4;
          }
          r2 = r1;
        }
        r0 = r2;
      }
      return r0;
    }, env);
  }

  // F36600
  function make36600(env) {
    return H.capture(function fn36600(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_unlinkQuietly = value4.unlinkQuietly;
      const get_path = arg1.path;
      return get_unlinkQuietly(get_path);
    }, env);
  }

  // F36601
  function make36601(env) {
    return H.capture(function fn36601(arg1) {
      const get_p = env.p;
      const value = get_p[35];
      const value2 = env[0];
      const value3 = env[1];
      return value(value2, value3, arg1);
    }, env);
  }

  // F36602
  function make36602(env) {
    return H.capture(function fn36602() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r13 = env.p;
            r12 = r13[0];
            r8 = r13[1];
            r4 = r8[16];
            r2 = void 0;
            r4 = Reflect.apply(r12, r2, [r4]);
            r6 = r4.downloadNatively;
            r5 = {url: null, headers: null, body: null, destPath: null, idleTimeoutMs: null, totalTimeoutMs: null, maxAttempts: 1};
            r4 = r7[1];
            r5.url = r4;
            r4 = {};
            r9 = r7[0];
            r10 = r9.headers;
            r1 = true;
            r15 = Reflect.apply(r10, r9, [r1]);
            r16 = r4;
            r10 = H.spread(r16, r15);
            r10 = "identity";
            H.own(r4, "accept-encoding", r10);
            r10 = r7[2];
            if (r10) { block = 95; continue; }
            r11 = {};
            block = 100; continue;
          case 95:
            r11 = r10.headers;
          case 100:
            r16 = r4;
            r15 = r11;
            r11 = H.spread(r16, r15);
            r5.headers = r4;
            if (r10) { block = 123; continue; }
            r4 = r7[3];
            block = 128; continue;
          case 123:
            r4 = r10.body;
          case 128:
            r5.body = r4;
            r4 = r7[10];
            r5.destPath = r4;
            r1 = r13[3];
            r5.idleTimeoutMs = r1;
            r1 = r13[4];
            r5.totalTimeoutMs = r1;
            r4 = r7[8];
            if (!r4) { block = 257; continue; }
            r10 = r4.unbounded;
            if (r10) { block = 257; continue; }
            r10 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r1 = r13[6];
            r9 = r9.session;
            r9 = r9.proto;
            r0 = 2;
            if (r9 === r0) { block = 214; continue; }
            r9 = r4.length;
            block = 239; continue;
          case 214:
            r8 = r8[8];
            r8 = Reflect.apply(r12, r2, [r8]);
            r12 = r8.encryptedSegmentBytes;
            r8 = r4.length;
            r9 = Reflect.apply(r12, r2, [r8]);
          case 239:
            r8 = {maxBytes: null};
            r9 = Reflect.apply(r10, r11, [r1, r9]);
            r8.maxBytes = r9;
            block = 259; continue;
          case 257:
            r8 = {};
          case 259:
            r16 = r5;
            r15 = r8;
            r8 = H.spread(r16, r15);
            r1 = r4 !== r2;
            if (r1) { block = 286; continue; }
            r4 = r7[9];
            r3 = null;
            r1 = r4 != r3;
          case 286:
            H.own(r5, "keepPartialOnError", r1);
            r4 = {signal: null, onProgress: null};
            r8 = r7[7];
            r4.signal = r8;
            r7 = make38291(r7);
            r4.onProgress = r7;
            r4 = Reflect.apply(r6, r2, [r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F36603
  function make36603(env) {
    return H.capture(function fn36603() {
      return null;
    }, env);
  }

  // F36604
  function make36604(env) {
    return H.capture(function fn36604() {
      return void 0;
    }, env);
  }

  // F36605
  function make36605(env) {
    return H.capture(function fn36605(arg1) {
      const get_p = env.p;
      const value = get_p[35];
      const value2 = env[0];
      const get_api = value2.api;
      const get_sessionId = value2.sessionId;
      return value(get_api, get_sessionId, arg1);
    }, env);
  }

  // F36606
  function make36606(env) {
    return H.capture(function fn36606(arg1) {
      const get_p = env.p;
      const value = get_p[35];
      const value2 = env[1];
      const get_api = value2.api;
      const get_sessionId = value2.sessionId;
      return value(get_api, get_sessionId, arg1);
    }, env);
  }

  // F36607
  function make36607(env) {
    return H.capture(function fn36607(arg1) {
      const get_p = env.p;
      const value = get_p[35];
      const value2 = env[1];
      const get_api = value2.api;
      const get_sessionId = value2.sessionId;
      return value(get_api, get_sessionId, arg1);
    }, env);
  }

  // F36608
  function make36608(env) {
    return H.capture(function fn36608() {
      return void 0;
    }, env);
  }

  // F36609
  function make36609(env) {
    return H.capture(function fn36609(arg1) {
      const get_p = env.p;
      const value = get_p[35];
      const value2 = env[1];
      const get_api = value2.api;
      const get_sessionId = value2.sessionId;
      return value(get_api, get_sessionId, arg1);
    }, env);
  }

  // F36610 · ?anon_0_
  function make36610(env) {
    return H.capture(function fn36610(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 462; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r6 === r7) { block = 428; continue; }
            case 53:
              handler = 400;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 283; continue; }
              if (r5 === r6) { block = 264; continue; }
              if (r4 === r6) { block = 150; continue; }
              if (r3 === r5) { block = 141; continue; }
              if (r3 === r4) { block = 118; continue; }
              r12 = r0.size;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 118:
              handler = 400;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 141:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 150:
              handler = 400;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 232; continue; }
              if (r0) { block = 180; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 180:
              handler = 400;
              r6 = r1[1];
              r12 = r1[2];
              r12 = r12.p;
              r12 = r12[43];
              r6 = r6[0];
              r12 = Reflect.apply(r12, r8, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 232:
              handler = 400;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 255:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 264:
              handler = 400;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 283:
              handler = 400;
              if (r3 === r5) { block = 391; continue; }
              if (r3 === r4) { block = 372; continue; }
              r1[2] = r10;
              r6 = H.scope(null);
              r1[1] = r6;
              r12 = r1[0];
              r6[0] = r12;
              r1[3] = r5;
              r13 = r9[0];
              r6 = r9[1];
              r6 = r6[6];
              r6 = Reflect.apply(r13, r8, [r6]);
              r6 = r6.existsLocally;
              r12 = Reflect.apply(r6, r8, [r12]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 372:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 391:
              handler = 400;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 400:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 419; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 419:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 428:
              handler = -1;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 448; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 448:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 460:
              handler = -1;
              throw r0;
            case 462:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38284
  function make38284(env) {
    return H.capture(function fn38284(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38906(scope));
    }, env);
  }

  // F38285
  function make38285(env) {
    return H.capture(function fn38285(arg1) {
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

  // F38286
  function make38286(env) {
    return H.capture(function fn38286() {
      return void 0;
    }, env);
  }

  // F38287 · ?anon_0_
  function make38287(env) {
    return H.capture(function fn38287() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 156; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 119; continue; }
              handler = 108;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 99; continue; }
              if (r3 === r4) { block = 80; continue; }
              r5 = env.p;
              r7 = r5[16];
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 80:
              handler = 108;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 99:
              handler = 108;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 108:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 119:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 142; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 142:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 154:
              handler = -1;
              throw r0;
            case 156:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38288 · _loop
  function make38288(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 456; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 419; continue; }
              handler = 408;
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
              handler = 408;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 408;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 408;
              r9 = 1;
              if (r3 === r9) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r10 = env.p;
              r13 = r10[8];
              r15 = null;
              r5 = r13 == r15;
              r8 = void 0;
              r11 = void 0;
              if (r5) { block = 157; continue; }
              r11 = r13.aborted;
            case 157:
              handler = 408;
              r14 = r10.p;
              r7 = r14[0];
              r5 = r14[1];
              if (r11) { block = 348; continue; }
              r11 = H.scope(r10);
              r12 = r5[8];
              r12 = Reflect.apply(r7, r8, [r12]);
              r16 = r12.contiguousCoverage;
              r12 = r10[14];
              r12 = Reflect.apply(r16, r8, [r12]);
              r11[0] = r12;
              r17 = r10[14];
              r16 = r17.find;
              r12 = make38907(r11);
              r16 = Reflect.apply(r16, r17, [r12]);
              r17 = r16 == r15;
              r12 = void 0;
              if (r17) { block = 243; continue; }
              r12 = r16.start;
            case 243:
              handler = 408;
              r1[0] = r12;
              if (!(r12 == r15)) { block = 259; continue; }
              r12 = r10[12];
              r1[0] = r12;
            case 259:
              handler = 408;
              r12 = r1[0];
              r11[1] = r12;
              r15 = r14[0];
              r12 = r14[1];
              r12 = r12[17];
              r12 = Reflect.apply(r15, r8, [r12]);
              r12 = r12.withDownloadRetry;
              r14 = r14[2];
              r14 = r14.default;
              r11 = make38908(r11);
              r11 = Reflect.apply(r14, r8, [r11]);
              r10 = make38909(r10);
              r10 = Reflect.apply(r12, r8, [r11, r13, r10]);
              r1[2] = r9;
              r2 = r9;
              r1[1] = r9;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 348:
              handler = 408;
              r5 = r5[9];
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = r5.DeliverableCancelledError;
              r7 = void 0;
              r21 = r7;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 380:
              handler = 408;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 399:
              handler = 408;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 408:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 419:
              handler = -1;
              r5 = 1;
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
              r1[1] = r0;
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

  // F38289
  function make38289(env) {
    return H.capture(function fn38289(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38910(scope));
    }, env);
  }

  // F38290
  function make38290(env) {
    return H.capture(function fn38290(arg1, arg2, arg3) {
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

  // F38291 · onProgress
  function make38291(env) {
    return H.capture(function onProgress(arg1) {
      const value = env[5];
      value(arg1, null);
      return void 0;
    }, env);
  }

  // F38906 · ?anon_0_
  function make38906(env) {
    return H.capture(function fn38906(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54;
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
              if (r0 === r4) { block = 2517; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r28 = r2;
              r7 = 3;
              r27 = 0;
              r26 = void 0;
              r5 = 1;
              r25 = env.p;
              r24 = r25.p.p;
              r23 = r25.p;
              r22 = 4;
              r21 = 7;
              r20 = 6;
              r19 = null;
              r18 = 8;
              r17 = globalThis;
              r16 = "file://";
              r15 = "imageAttachment";
              r14 = "fileDownload";
              r13 = "image";
              r12 = "videoStream";
              r11 = "audio";
              r10 = "video";
              r9 = "file";
              r8 = 5;
              if (r28 === r7) { block = 2483; continue; }
            case 110:
              handler = 2448;
              r2 = r4;
              r1[6] = r4;
              r28 = r1[5];
              if (r27 === r28) { block = 2177; continue; }
              if (r5 === r28) { block = 1920; continue; }
              if (r4 === r28) { block = 1707; continue; }
              if (r7 === r28) { block = 1633; continue; }
              if (r22 === r28) { block = 1451; continue; }
              if (r8 === r28) { block = 1115; continue; }
              if (r20 === r28) { block = 445; continue; }
              if (r21 === r28) { block = 351; continue; }
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 323; continue; }
              r29 = r1[1];
              r28 = r1[2];
              r29[5] = r0;
              r28 = r28.p;
              r29 = r28[7];
              r30 = r29 == r19;
              r28 = void 0;
              if (r30) { block = 226; continue; }
              r28 = r29.aborted;
            case 226:
              handler = 2448;
              if (r28) { block = 275; continue; }
              r28 = r1[1];
              r29 = {};
              r45 = r28[4];
              r46 = r29;
              r30 = H.spread(r46, r45);
              r28 = r28[5];
              H.own(r29, "bytes", r28);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 275:
              handler = 2448;
              r28 = r1[2];
              r28 = r28.p.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[9];
              r28 = Reflect.apply(r29, r26, [r28]);
              r28 = r28.DeliverableCancelledError;
              r29 = void 0;
              r47 = r29;
              r28 = Reflect.construct(r28, []);
              r28 = H.isObject(r28) ? r28 : r29;
              throw r28;
            case 323:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 342:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 351:
              handler = 2448;
              if (r3 === r5) { block = 436; continue; }
              if (r3 === r4) { block = 417; continue; }
              if (r0) { block = 1724; continue; }
              r28 = r1[2];
              r29 = r28.p.p;
              r29 = r29[41];
              r28 = r28.p;
              r28 = r28[10];
              r29 = Reflect.apply(r29, r26, [r28]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 417:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 436:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 445:
              handler = 2448;
              if (r3 === r5) { block = 1106; continue; }
              if (r3 === r4) { block = 1087; continue; }
              r28 = r1[1];
              r29 = r1[2];
              r28[6] = r0;
              r30 = r28[0];
              r30 = Reflect.apply(r30, r26, []);
              r30 = r29.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[10];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.deviceKeyOfSession;
              r29 = r29.p;
              r29 = r29[0];
              r29 = r29.session;
              r29 = Reflect.apply(r30, r26, [r29]);
              r28[7] = r29;
              r28 = r28[7];
              if (!r28) { block = 826; continue; }
              r32 = r1[1];
              r31 = r1[2];
              r28 = r31.p.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[11];
              r28 = Reflect.apply(r29, r26, [r28]);
              r30 = r28.recordTransferBytes;
              r29 = r32[7];
              r28 = {bytes: null, category: null, detail: null, line: null};
              r32 = r32[6];
              r32 = r32.byteLength;
              r28.bytes = r32;
              r31 = r31.p;
              r31 = r31[2];
              r31 = r31.kind;
              r32 = r9;
              if (r31 === r10) { block = 675; continue; }
              r31 = r1[2];
              r31 = r31.p;
              r31 = r31[2];
              r31 = r31.kind;
              r32 = r9;
              if (r31 === r11) { block = 675; continue; }
              r31 = r1[2];
              r31 = r31.p;
              r31 = r31[2];
              r33 = r31.kind;
              r31 = r9;
              if (!(r33 === r13)) { block = 672; continue; }
              r31 = r13;
            case 672:
              handler = 2448;
              r32 = r31;
            case 675:
              handler = 2448;
              r31 = r1[2];
              r28.category = r32;
              r31 = r31.p;
              r31 = r31[2];
              r31 = r31.kind;
              r32 = r12;
              if (r31 === r10) { block = 757; continue; }
              r31 = r1[2];
              r31 = r31.p;
              r31 = r31[2];
              r31 = r31.kind;
              r32 = r12;
              if (r31 === r11) { block = 757; continue; }
              r31 = r1[2];
              r31 = r31.p;
              r31 = r31[2];
              r33 = r31.kind;
              r31 = r14;
              if (!(r33 === r13)) { block = 754; continue; }
              r31 = r15;
            case 754:
              handler = 2448;
              r32 = r31;
            case 757:
              handler = 2448;
              r31 = r1[2];
              r28.detail = r32;
              r32 = r31.p.p;
              r33 = r32[0];
              r32 = r32[1];
              r32 = r32[10];
              r32 = Reflect.apply(r33, r26, [r32]);
              r32 = r32.lineOfChannel;
              r31 = r31.p;
              r31 = r31[0];
              r31 = r31.session;
              r31 = r31.connectionChannel;
              r31 = Reflect.apply(r32, r26, [r31]);
              r28.line = r31;
              r28 = Reflect.apply(r30, r26, [r29, r28]);
            case 826:
              handler = 2448;
              r30 = r1[1];
              r28 = r1[2];
              r29 = {uri: null, path: null, mediaType: null, byteLength: null};
              r31 = r30[6];
              r31 = r31.uri;
              r29.uri = r31;
              r31 = r30[6];
              r31 = r31.path;
              r29.path = r31;
              r31 = r30[6];
              r31 = r31.mediaType;
              r29.mediaType = r31;
              r31 = r30[6];
              r31 = r31.byteLength;
              r29.byteLength = r31;
              r30[8] = r29;
              r28 = r28.p;
              r28 = r28[8];
              if (r28) { block = 952; continue; }
              r28 = r1[1];
              r28 = r28[6];
              r28 = r28.bytes;
              if (r28 === r26) { block = 952; continue; }
              r28 = r1[1];
              r29 = r28[8];
              r28 = r28[6];
              r28 = r28.bytes;
              r29.bytes = r28;
            case 952:
              handler = 2448;
              r28 = r1[1];
              r29 = r1[2];
              r30 = r29.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[6];
              r30 = Reflect.apply(r31, r26, [r30]);
              r31 = r30.rememberCached;
              r29 = r29.p;
              r30 = r29[9];
              r29 = {uri: null, path: null, mediaType: null, byteLength: null};
              r32 = r28[8];
              r32 = r32.uri;
              r29.uri = r32;
              r32 = r28[8];
              r32 = r32.path;
              r29.path = r32;
              r32 = r28[8];
              r32 = r32.mediaType;
              r29.mediaType = r32;
              r32 = r28[8];
              r32 = r32.byteLength;
              r29.byteLength = r32;
              r29 = Reflect.apply(r31, r26, [r30, r29]);
              r29 = r28[8];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 1087:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1106:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1115:
              handler = 2448;
              if (r3 === r5) { block = 1442; continue; }
              if (r3 === r4) { block = 1423; continue; }
              r28 = r1[1];
              r28[3] = r0;
              r28 = r28[3];
              if (!(r28 > r27)) { block = 1724; continue; }
              r29 = r1[1];
              r30 = r1[2];
              r28 = r29[0];
              r28 = Reflect.apply(r28, r26, []);
              r31 = {uri: null, path: null, mediaType: null, byteLength: null};
              r28 = r30.p;
              r33 = r28[10];
              r32 = H.globalValue("HermesInternal");
              r32 = r32.concat;
              r32 = Reflect.apply(r32, r16, [r33]);
              r31.uri = r32;
              r32 = r28[10];
              r31.path = r32;
              r30 = r30.p.p;
              r33 = r30[52];
              r32 = r28[2];
              r32 = r32.name;
              r32 = Reflect.apply(r33, r26, [r32]);
              r31.mediaType = r32;
              r32 = r29[3];
              r31.byteLength = r32;
              r29[4] = r31;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[6];
              r30 = Reflect.apply(r31, r26, [r30]);
              r31 = r30.rememberCached;
              r30 = r28[9];
              r29 = r29[4];
              r29 = Reflect.apply(r31, r26, [r30, r29]);
              r28 = r28[8];
              if (r28) { block = 1396; continue; }
              r28 = r1[2];
              r29 = r28.p.p;
              r29 = r29[15];
              r28 = r28.p;
              r28 = r28[2];
              r28 = r28.kind;
              r28 = Reflect.apply(r29, r26, [r28]);
              if (r28) { block = 1396; continue; }
              r28 = r1[2];
              r29 = r28.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[6];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.readCacheBytes;
              r28 = r28.p;
              r28 = r28[10];
              r29 = Reflect.apply(r29, r26, [r28]);
              r1[5] = r18;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1396:
              handler = 2448;
              r28 = r1[1];
              r29 = r28[4];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 1423:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1442:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1451:
              handler = 2448;
              if (r3 === r5) { block = 1624; continue; }
              if (r3 === r4) { block = 1601; continue; }
              r29 = r1[1];
              r28 = r1[2];
              r29[2] = r0;
              r28 = r28.p;
              r29 = r28[7];
              r30 = r29 == r19;
              r28 = void 0;
              if (r30) { block = 1500; continue; }
              r28 = r29.aborted;
            case 1500:
              handler = 2448;
              if (r28) { block = 1553; continue; }
              r28 = r1[1];
              r29 = {};
              r45 = r28[1];
              r46 = r29;
              r30 = H.spread(r46, r45);
              r28 = r28[2];
              H.own(r29, "bytes", r28);
              r1[4] = r27;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 1553:
              handler = 2448;
              r28 = r1[2];
              r28 = r28.p.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[9];
              r28 = Reflect.apply(r29, r26, [r28]);
              r28 = r28.DeliverableCancelledError;
              r29 = void 0;
              r47 = r29;
              r28 = Reflect.construct(r28, []);
              r28 = H.isObject(r28) ? r28 : r29;
              throw r28;
            case 1601:
              handler = 2448;
              r1[4] = r27;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1624:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1633:
              handler = 2448;
              r29 = r1[1];
              r28 = r1[2];
              r30 = r1[3];
              r6 = r30;
              r1[4] = r27;
              r29[9] = r30;
              r29 = r29[9];
              r28 = r28.p.p;
              r30 = r28[0];
              r28 = r28[1];
              r28 = r28[9];
              r28 = Reflect.apply(r30, r26, [r28]);
              r28 = r28.DeliverableCancelledError;
              r28 = r29 instanceof r28;
              if (!r28) { block = 1937; continue; }
              r28 = r1[1];
              r28 = r28[9];
              throw r28;
            case 1707:
              handler = 2448;
              if (r3 === r5) { block = 1911; continue; }
              if (r3 === r4) { block = 1892; continue; }
              if (r0) { block = 1821; continue; }
            case 1724:
              handler = 2448;
              r28 = r1[1];
              r30 = r1[2];
              r29 = r30.p;
              r31 = r29[5];
              r31 = Reflect.apply(r31, r26, []);
              r30 = r30.p.p;
              r37 = r30[13];
              r46 = r29[0];
              r45 = r29[1];
              r44 = r29[2];
              r43 = r29[9];
              r42 = r29[3];
              r41 = r29[4];
              r40 = r29[6];
              r39 = r29[7];
              r38 = r28[0];
              r47 = void 0;
              r29 = Reflect.apply(r37, r47, [r46, r45, r44, r43, r42, r41, r40, r39, r38]);
              r1[5] = r20;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1821:
              handler = 2448;
              r28 = r1[2];
              r29 = r28.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[8];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.hasPendingDeliverableResume;
              r28 = r28.p;
              r28 = r28[10];
              r29 = Reflect.apply(r29, r26, [r28]);
              r1[5] = r21;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1892:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1911:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1920:
              handler = 2448;
              if (r3 === r5) { block = 2168; continue; }
              if (r3 === r4) { block = 2149; continue; }
              if (r0) { block = 1986; continue; }
            case 1937:
              handler = 2448;
              r28 = r1[2];
              r29 = r28.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[6];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.forgetCached;
              r28 = r28.p;
              r28 = r28[9];
              r28 = Reflect.apply(r29, r26, [r28]);
              block = 2289; continue;
            case 1986:
              handler = 2448;
              r28 = r1[1];
              r28 = r28[0];
              r28 = Reflect.apply(r28, r26, []);
              r29 = r1[2];
              r1[4] = r5;
              r28 = r29.p;
              r30 = r28[8];
              if (r30) { block = 2118; continue; }
              r29 = r29.p.p;
              r29 = r29[15];
              r28 = r28[2];
              r28 = r28.kind;
              r28 = Reflect.apply(r29, r26, [r28]);
              if (r28) { block = 2118; continue; }
              r28 = r1[1];
              r29 = r1[2];
              r29 = r29.p.p;
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[6];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.readCacheBytes;
              r28 = r28[1];
              r28 = r28.path;
              r29 = Reflect.apply(r29, r26, [r28]);
              r1[5] = r22;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 2118:
              handler = 2448;
              r28 = r1[1];
              r29 = r28[1];
              r1[4] = r27;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 2149:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 2168:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 2177:
              handler = 2448;
              if (r3 === r5) { block = 2439; continue; }
              if (r3 === r4) { block = 2420; continue; }
              r1[2] = r25;
              r29 = H.scope(null);
              r1[1] = r29;
              r28 = r1[0];
              r29[0] = r28;
              r29[1] = r26;
              r29[2] = r26;
              r29[3] = r26;
              r29[4] = r26;
              r29[5] = r26;
              r29[6] = r26;
              r29[7] = r26;
              r29[8] = r26;
              r28 = Reflect.apply(r28, r26, []);
              r30 = r24[0];
              r28 = r24[1];
              r28 = r28[6];
              r28 = Reflect.apply(r30, r26, [r28]);
              r30 = r28.cachedEntry;
              r28 = r23[9];
              r28 = Reflect.apply(r30, r26, [r28]);
              r29[1] = r28;
              if (!(r28 === r26)) { block = 2360; continue; }
            case 2289:
              handler = 2448;
              r29 = r1[2];
              r30 = r29.p.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[6];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.existsLocally;
              r29 = r29.p;
              r29 = r29[10];
              r30 = Reflect.apply(r30, r26, [r29]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 2360:
              handler = 2448;
              r30 = r24[0];
              r29 = r24[1];
              r29 = r29[6];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.existsLocally;
              r28 = r28.path;
              r29 = Reflect.apply(r29, r26, [r28]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 2420:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 2439:
              handler = 2448;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 2448:
              handler = -1;
              r28 = caught;
              r6 = r28;
              r1[3] = r28;
              r28 = r1[4];
              if (r27 === r28) { block = 2474; continue; }
              r1[5] = r7;
              block = 110; continue;
            case 2474:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 2483:
              handler = -1;
              if (r3 === r5) { block = 2515; continue; }
              if (r3 === r4) { block = 2503; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2503:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2515:
              handler = -1;
              throw r0;
            case 2517:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r46 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r46);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38907
  function make38907(env) {
    return H.capture(function fn38907(arg1) {
      const get_start = arg1.start;
      const value = env[0];
      return get_start > value;
    }, env);
  }

  // F38908
  function make38908(env) {
    return H.capture(function fn38908() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[5] = 0;
      return H.generator(make39189(scope));
    }, env);
  }

  // F38909
  function make38909(env) {
    return H.capture(function fn38909(arg1) {
      const value = env[5];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_contiguousCoverage = value5.contiguousCoverage;
      const value6 = env[14];
      const value7 = get_contiguousCoverage(value6);
      const value8 = env[12];
      return value(value7, value8, arg1);
    }, env);
  }

  // F38910 · ?anon_0_
  function make38910(env) {
    return H.capture(function fn38910(arg1, arg2, arg3) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 330; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 293; continue; }
              handler = 282;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 126; continue; }
              r5 = 1;
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 98; continue; }
              r5 = r1[3];
              r5[1] = r0;
              r7 = r5[1];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 98:
              handler = 282;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 117:
              handler = 282;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 126:
              handler = 282;
              r5 = 1;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r9 = env.p;
              r8 = r9.p;
              r7 = H.scope(r8);
              r1[3] = r7;
              r20 = r1[0];
              r23 = r1[1];
              r10 = r1[2];
              r7[0] = r10;
              r16 = void 0;
              r7[1] = r16;
              r9 = r9.p.p;
              r15 = r9[31];
              r29 = r8[0];
              r28 = r8[1];
              r27 = r8[2];
              r25 = r8[4];
              r24 = r8[5];
              r19 = r8[10];
              r22 = null;
              r26 = make39190(r7);
              r30 = void 0;
              r21 = void 0;
              r7 = Reflect.apply(r15, r30, [r29, r28, r27, r26, r25, r24, r23, r22, r21, r20, r19]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 254:
              handler = 282;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 273:
              handler = 282;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 282:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 293:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 316; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 316:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 328:
              handler = -1;
              throw r0;
            case 330:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39189 · ?anon_0_
  function make39189(env) {
    return H.capture(function fn39189() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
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
              if (r0 === r4) { block = 1636; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r22 = 0;
              r21 = globalThis;
              r20 = "file size changed during download";
              r19 = void 0;
              r18 = 4;
              r5 = 1;
              r17 = 36;
              r16 = ".tmp";
              r15 = "-";
              r14 = "/part-";
              r13 = "";
              r12 = env.p;
              r11 = 5;
              r10 = 6;
              r9 = 7;
              r8 = 8;
              if (r23 === r7) { block = 1602; continue; }
            case 95:
              handler = 1567;
              r2 = r4;
              r1[8] = r4;
              r23 = r1[7];
              if (r22 === r23) { block = 1052; continue; }
              if (r5 === r23) { block = 1010; continue; }
              if (r4 === r23) { block = 918; continue; }
              if (r7 === r23) { block = 876; continue; }
              if (r18 === r23) { block = 569; continue; }
              if (r11 === r23) { block = 510; continue; }
              if (r10 === r23) { block = 270; continue; }
              if (r9 === r23) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 183:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 202:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 211:
              handler = 1567;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = r1[0];
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 242:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 261:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 270:
              handler = 1567;
              if (r3 === r5) { block = 501; continue; }
              r1[0] = r0;
              if (r3 === r4) { block = 420; continue; }
              r23 = r1[4];
              r23 = r23.p;
              r24 = r23[9];
              r24 = Reflect.apply(r24, r19, []);
              r25 = r23[5];
              r27 = r23[14];
              r26 = r27.reduce;
              r24 = make39281(r19);
              r24 = Reflect.apply(r26, r27, [r24, r22]);
              r23 = r23[12];
              r23 = Reflect.apply(r25, r19, [r24, r23]);
              r1[5] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[0];
              r23 = r23.bytePath;
              r24 = Reflect.apply(r24, r19, [r23]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 420:
              handler = 1567;
              r1[5] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[0];
              r23 = r23.bytePath;
              r24 = Reflect.apply(r24, r19, [r23]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 501:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 510:
              handler = 1567;
              if (r3 === r5) { block = 560; continue; }
              if (r3 === r4) { block = 541; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = r1[1];
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 541:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 560:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 569:
              handler = 1567;
              if (r3 === r5) { block = 867; continue; }
              r1[1] = r0;
              if (r3 === r4) { block = 786; continue; }
              r23 = r1[3];
              r24 = r1[4];
              r23[1] = r0;
              r24 = r24.p;
              r24 = r24[9];
              r24 = Reflect.apply(r24, r19, []);
              r23 = r23[1];
              if (!(r23 > r22)) { block = 702; continue; }
              r27 = r1[3];
              r28 = r1[4];
              r23 = r28.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r19, [r23]);
              r26 = r23.mergeCoverage;
              r24 = r28.p;
              r25 = r24[14];
              r23 = {start: null, end: null};
              r29 = r28[0];
              r23.start = r29;
              r28 = r28[0];
              r27 = r27[1];
              r27 = r28 + r27;
              r23.end = r27;
              r23 = Reflect.apply(r26, r19, [r25, r23]);
              r24[14] = r23;
            case 702:
              handler = 1567;
              r23 = r1[4];
              r24 = r23.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r19, [r24]);
              r27 = r24.saveDeliverableResume;
              r23 = r23.p;
              r41 = r23[3];
              r40 = r23[4];
              r39 = r23[12];
              r38 = r23[14];
              r42 = void 0;
              r24 = Reflect.apply(r27, r42, [r41, r40, r39, r38]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 786:
              handler = 1567;
              r1[5] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[0];
              r23 = r23.bytePath;
              r24 = Reflect.apply(r24, r19, [r23]);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 867:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 876:
              handler = 1567;
              if (r3 === r5) { block = 909; continue; }
              if (r3 === r4) { block = 890; continue; }
              r23 = r1[2];
              throw r23;
            case 890:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 909:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 918:
              handler = 1567;
              r23 = r1[3];
              r24 = r1[4];
              r25 = r1[6];
              r6 = r25;
              r1[2] = r25;
              r1[5] = r22;
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r24.unlinkQuietly;
              r23 = r23[0];
              r23 = r23.bytePath;
              r24 = Reflect.apply(r24, r19, [r23]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1010:
              handler = 1567;
              if (r3 === r5) { block = 1043; continue; }
              r23 = r0;
              if (!(r3 === r4)) { block = 1401; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1043:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1052:
              handler = 1567;
              if (r3 === r5) { block = 1558; continue; }
              if (r3 === r4) { block = 1539; continue; }
              r1[4] = r12;
              r24 = H.scope(r12);
              r1[3] = r24;
              r24[0] = r19;
              r24[1] = r19;
              r24 = r12[0];
              if (r24 === r22) { block = 1393; continue; }
              r31 = r12.p.p;
              r30 = r31[45];
              r32 = r12.p;
              r29 = r32[0];
              r28 = r32[1];
              r27 = r32[2];
              r26 = r12[0];
              r25 = r31[0];
              r24 = r31[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r19, [r24]);
              r24 = r24.cacheDir;
              r34 = Reflect.apply(r24, r19, []);
              r25 = H.globalValue("Date");
              r24 = r25.now;
              r25 = Reflect.apply(r24, r25, []);
              r24 = r25.toString;
              r39 = Reflect.apply(r24, r25, [r17]);
              r25 = H.globalValue("Math");
              r24 = r25.random;
              r25 = Reflect.apply(r24, r25, []);
              r24 = r25.toString;
              r25 = Reflect.apply(r24, r25, [r17]);
              r24 = r25.slice;
              r37 = Reflect.apply(r24, r25, [r4]);
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r42 = r13;
              r41 = r34;
              r40 = r14;
              r38 = r15;
              r36 = r16;
              r37 = Reflect.apply(r24, r42, [r41, r40, r39, r38, r37, r36]);
              r24 = {route: null, text: null, signal: null, length: null, onProgress: null};
              r33 = r32[7];
              r24.route = r33;
              r33 = r32[6];
              r24.text = r33;
              r32 = r32[8];
              r24.signal = r32;
              r34 = H.globalValue("Math");
              r33 = r34.min;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[8];
              r31 = Reflect.apply(r32, r19, [r31]);
              r32 = r31.DELIVERABLE_SEGMENT_BYTES;
              r35 = r12[1];
              r31 = r12[0];
              r31 = r35 - r31;
              r31 = Reflect.apply(r33, r34, [r32, r31]);
              r24.length = r31;
              r31 = make39280(r12);
              r24.onProgress = r31;
              r42 = void 0;
              r41 = r29;
              r40 = r28;
              r39 = r27;
              r38 = r26;
              r36 = r24;
              r25 = Reflect.apply(r30, r42, [r41, r40, r39, r38, r37, r36]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1393:
              handler = 1567;
              r24 = r12.p;
              r23 = r24[11];
            case 1401:
              handler = 1567;
              r24 = r1[3];
              r24[0] = r23;
              r23 = r1[4];
              r1[5] = r5;
              r23 = r23.p;
              r25 = r23[9];
              r25 = Reflect.apply(r25, r19, []);
              r24 = r24[0];
              r24 = r24.totalBytes;
              r23 = r23[12];
              if (!(r24 === r23)) { block = 1513; continue; }
              r24 = r1[3];
              r23 = r1[4];
              r25 = r23.p.p;
              r26 = r25[23];
              r23 = r23.p;
              r25 = r23[0];
              r24 = r24[0];
              r23 = r23[4];
              r24 = Reflect.apply(r26, r19, [r25, r24, r23]);
              r1[7] = r18;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1513:
              handler = 1567;
              r23 = H.globalValue("Error");
              r24 = void 0;
              r42 = r24;
              r41 = r20;
              r23 = Reflect.construct(r23, [r41]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 1539:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1558:
              handler = 1567;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1567:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[6] = r23;
              r23 = r1[5];
              if (r22 === r23) { block = 1593; continue; }
              r1[7] = r4;
              block = 95; continue;
            case 1593:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1602:
              handler = -1;
              if (r3 === r5) { block = 1634; continue; }
              if (r3 === r4) { block = 1622; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1622:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1634:
              handler = -1;
              throw r0;
            case 1636:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r41 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r41);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39190
  function make39190(env) {
    return H.capture(function fn39190(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r2 = env;
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, []);
      }
      r3 = arg2;
      r2 = env.p;
      r2 = r2[3];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F39280 · onProgress
  function make39280(env) {
    return H.capture(function onProgress(arg1) {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      const value3 = value2 + arg1;
      const value4 = get_p[12];
      return value(value3, value4);
    }, env);
  }

  // F39281
  function make39281(env) {
    return H.capture(function fn39281(arg1, arg2) {
      const get_end = arg2.end;
      const value = arg1 + get_end;
      const get_start = arg2.start;
      return value - get_start;
    }, env);
  }

  return make1531(void 0);
};
