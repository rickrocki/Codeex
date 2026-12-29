// Metro 1193 · cleanupStaleUpdateFiles
module.exports = function(H) {
  // F1194
  function make1194(env) {
    return H.capture(function module1193(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make9021(scope);
      scope[8] = make9022(scope);
      scope[9] = make9023(void 0);
      scope[10] = make9024(void 0);
      scope[11] = make9025(scope);
      scope[12] = make9026(scope);
      scope[13] = make9027(scope);
      scope[14] = make9028(scope);
      scope[15] = make9029(scope);
      scope[16] = make9030(scope);
      scope[17] = make9031(scope);
      scope[18] = make9032(scope);
      scope[19] = make9033(void 0);
      scope[20] = make9034(scope);
      scope[21] = make9035(scope);
      scope[22] = make9036(scope);
      scope[23] = make9037(scope);
      scope[24] = make9038(scope);
      scope[25] = make9039(scope);
      scope[26] = make9040(scope);
      scope[27] = make9041(scope);
      scope[28] = make9042(scope);
      scope[29] = make9043(scope);
      scope[30] = make9044(scope);
      scope[31] = make9045(scope);
      scope[32] = make9046(scope);
      scope[33] = make9047(scope);
      scope[34] = make9048(void 0);
      scope[35] = make9049(scope);
      scope[36] = make9050(scope);
      scope[39] = make9051(scope);
      scope[40] = make9052(scope);
      scope[41] = make9053(scope);
      scope[42] = make9054(scope);
      scope[43] = make9055(scope);
      scope[44] = make9056(scope);
      scope[45] = make9057(scope);
      scope[46] = make9058(scope);
      scope[47] = make9059(void 0);
      scope[48] = make9060(scope);
      scope[49] = make9061(scope);
      scope[50] = make9062(scope);
      scope[51] = make9063(scope);
      scope[52] = make9065(scope);
      scope[53] = make9067(scope);
      scope[54] = make9069(scope);
      scope[55] = make9071(scope);
      scope[57] = make9073(scope);
      scope[58] = make9074(scope);
      scope[59] = make9075(scope);
      scope[60] = make9077(scope);
      scope[61] = make9079(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cleanupStaleUpdateFiles = make9072(scope);
      exports.clearUpdateResidues = make9078(scope);
      exports.downloadUpdate = make9064(scope);
      exports.markOtaActivated = make9066(scope);
      exports.reportDownloadFailed = make9070(scope);
      exports.reportRollbackIfAny = make9068(scope);
      exports.updateResidueBytes = make9076(scope);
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
      const value8 = dependencies[3];
      metroRequire(value8);
      scope[4] = 4;
      scope[5] = 2;
      scope[6] = 4194304;
      scope[37] = 4194304;
      scope[38] = 2;
      const value9 = new RegExp("^dsh-update-\\d+(\\.apk|-parts)$", "");
      scope[56] = value9;
      return void 0;
    }, env);
  }

  // F9021 · fetchChunkManifest
  function make9021(env) {
    return H.capture(function fetchChunkManifest(arg1, arg2) {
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

  // F9022 · _fetchChunkManifest
  function make9022(env) {
    return H.capture(function _fetchChunkManifest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21739(r4);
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

  // F9023 · normalizeSha
  function make9023(env) {
    return H.capture(function normalizeSha(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = arg1;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.toLowerCase;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F9024 · bytesToBase64
  function make9024(env) {
    return H.capture(function bytesToBase64(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg1;
            r15 = r19.length;
            r5 = 0;
            r14 = r5 < r15;
            r16 = "";
            r7 = 16;
            r8 = 8;
            r18 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            r3 = 63;
            r9 = 18;
            r10 = 12;
            r11 = 6;
            r6 = 3;
            r13 = 2;
            r12 = 1;
            r2 = 0;
            r17 = r16;
            if (!r14) { block = 191; continue; }
          case 60:
            r23 = r19[r2];
            r0 = r2 + r12;
            r14 = r0 < r15;
            r4 = r2;
            r21 = r16;
            r22 = 0;
            if (!r14) { block = 87; continue; }
            r22 = r19[r0];
          case 87:
            r0 = r4 + r13;
            r14 = r0 < r15;
            r20 = 0;
            if (!r14) { block = 104; continue; }
            r20 = r19[r0];
          case 104:
            r1 = r23 << r7;
            r0 = r22 << r8;
            r0 = r1 | r0;
            r0 = r0 | r20;
            r1 = r0 >> r9;
            r1 = r1 & r3;
            r22 = r18[r1];
            r1 = r0 >> r10;
            r1 = r1 & r3;
            r20 = r18[r1];
            r22 = r22 + r20;
            r1 = r0 >> r11;
            r1 = r1 & r3;
            r20 = r18[r1];
            r22 = r22 + r20;
            r0 = r0 & r3;
            r20 = r18[r0];
            r20 = r22 + r20;
            r16 = r21 + r20;
            r2 = r4 + r6;
            r17 = r16;
            if (r2 < r15) { block = 60; continue; }
          case 191:
            r6 = r15 % r6;
            if (r6 === r12) { block = 233; continue; }
            r15 = r17;
            if (!(r6 === r13)) { block = 260; continue; }
            r16 = r17.slice;
            r6 = -1;
            r18 = Reflect.apply(r16, r17, [r5, r6]);
            r16 = "=";
            r15 = r18 + r16;
            block = 260; continue;
          case 233:
            r16 = r17.slice;
            r6 = -2;
            r17 = Reflect.apply(r16, r17, [r5, r6]);
            r16 = "==";
            r15 = r17 + r16;
          case 260:
            return r15;
        }
      }
    }, env);
  }

  // F9025 · fetchToFile
  function make9025(env) {
    return H.capture(function fetchToFile(arg1, arg2, arg3) {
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

  // F9026 · _fetchToFile
  function make9026(env) {
    return H.capture(function _fetchToFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21740(r4);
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

  // F9027 · fetchToFileUnpermitted
  function make9027(env) {
    return H.capture(function fetchToFileUnpermitted(arg1, arg2, arg3, arg4) {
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

  // F9028 · _fetchToFileUnpermitted
  function make9028(env) {
    return H.capture(function _fetchToFileUnpermitted() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21741(r4);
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

  // F9029 · fetchToFileInRanges
  function make9029(env) {
    return H.capture(function fetchToFileInRanges(arg1, arg2, arg3) {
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

  // F9030 · _fetchToFileInRanges
  function make9030(env) {
    return H.capture(function _fetchToFileInRanges() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21742(r4);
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

  // F9031 · requestRange
  function make9031(env) {
    return H.capture(function requestRange(arg1, arg2, arg3, arg4) {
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

  // F9032 · _requestRange
  function make9032(env) {
    return H.capture(function _requestRange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21743(r4);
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

  // F9033 · totalBytesOf
  function make9033(env) {
    return H.capture(function totalBytesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r5 = r3.headers;
      r4 = r5.get;
      r3 = "content-range";
      r5 = Reflect.apply(r4, r5, [r3]);
      if (!(r5)) {
        r5 = "";
      }
      r4 = new RegExp("\\/(\\d+)\\s*$", "");
      r3 = r4.exec;
      r4 = Reflect.apply(r3, r4, [r5]);
      r3 = NaN;
      if (r4) {
        r5 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r4[1];
        r2 = void 0;
        r3 = Reflect.apply(r5, r2, [r4]);
      }
      r4 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isSafeInteger;
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r3;
      r3 = void 0;
      if (r5) {
        r0 = 0;
        r2 = r4 > r0;
        r3 = void 0;
        if (r2) {
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  // F9034 · writeBytesInSlices
  function make9034(env) {
    return H.capture(function writeBytesInSlices(arg1, arg2) {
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

  // F9035 · _writeBytesInSlices
  function make9035(env) {
    return H.capture(function _writeBytesInSlices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21744(r4);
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

  // F9036 · fetchChunkToFile
  function make9036(env) {
    return H.capture(function fetchChunkToFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F9037 · _fetchChunkToFile
  function make9037(env) {
    return H.capture(function _fetchChunkToFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21745(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F9038 · downloadChunk
  function make9038(env) {
    return H.capture(function downloadChunk(arg1, arg2, arg3) {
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

  // F9039 · _downloadChunk
  function make9039(env) {
    return H.capture(function _downloadChunk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21746(r4);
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

  // F9040 · ensureDirectory
  function make9040(env) {
    return H.capture(function ensureDirectory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F9041 · _ensureDirectory
  function make9041(env) {
    return H.capture(function _ensureDirectory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21747(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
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

  // F9042 · downloadOtaAssets
  function make9042(env) {
    return H.capture(function downloadOtaAssets(arg1, arg2) {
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

  // F9043 · _downloadOtaAssets
  function make9043(env) {
    return H.capture(function _downloadOtaAssets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21748(r4);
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

  // F9044 · mergePartsToFile
  function make9044(env) {
    return H.capture(function mergePartsToFile(arg1, arg2) {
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

  // F9045 · _mergePartsToFile
  function make9045(env) {
    return H.capture(function _mergePartsToFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21749(r4);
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

  // F9046 · downloadFullApk
  function make9046(env) {
    return H.capture(function downloadFullApk(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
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

  // F9047 · _downloadFullApk
  function make9047(env) {
    return H.capture(function _downloadFullApk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21750(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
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

  // F9048 · infoRoutes
  function make9048(env) {
    return H.capture(function infoRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r2 = r1.downloadRoutes;
            r2 = Reflect.apply(r3, r4, [r2]);
            if (!r2) { block = 47; continue; }
            r2 = r1.downloadRoutes;
            r2 = r2.length;
            r0 = 0;
            if (r2 > r0) { block = 132; continue; }
          case 47:
            r2 = r1.downloadUrl;
            if (r2) { block = 62; continue; }
            r2 = [];
            return r2;
          case 62:
            r3 = {origin: "platform", buildNumber: null, downloadUrl: null, fileSize: null, checksumSha256: null, chunkManifestUrl: null};
            r2 = r1.buildNumber;
            r3.buildNumber = r2;
            r2 = r1.downloadUrl;
            r3.downloadUrl = r2;
            r2 = r1.fileSize;
            r3.fileSize = r2;
            r2 = r1.checksumSha256;
            r3.checksumSha256 = r2;
            r2 = r1.chunkManifestUrl;
            r3.chunkManifestUrl = r2;
            r2 = [];
            r2[0] = r3;
            return r2;
          case 132:
            r1 = r1.downloadRoutes;
            return r1;
        }
      }
    }, env);
  }

  // F9049 · downloadFromRoute
  function make9049(env) {
    return H.capture(function downloadFromRoute(arg1, arg2, arg3) {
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

  // F9050 · _downloadFromRoute
  function make9050(env) {
    return H.capture(function _downloadFromRoute() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21751(r4);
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

  // F9051 · downloadUnchunked
  function make9051(env) {
    return H.capture(function downloadUnchunked(arg1, arg2, arg3, arg4) {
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

  // F9052 · _downloadUnchunked
  function make9052(env) {
    return H.capture(function _downloadUnchunked() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21752(r4);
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

  // F9053 · downloadPartsByRange
  function make9053(env) {
    return H.capture(function downloadPartsByRange(arg1, arg2, arg3, arg4) {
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

  // F9054 · _downloadPartsByRange
  function make9054(env) {
    return H.capture(function _downloadPartsByRange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21753(r4);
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

  // F9055 · downloadPartWithRetry
  function make9055(env) {
    return H.capture(function downloadPartWithRetry(arg1, arg2, arg3, arg4) {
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

  // F9056 · _downloadPartWithRetry
  function make9056(env) {
    return H.capture(function _downloadPartWithRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21754(r4);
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

  // F9057 · mergePartFiles
  function make9057(env) {
    return H.capture(function mergePartFiles(arg1, arg2, arg3) {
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

  // F9058 · _mergePartFiles
  function make9058(env) {
    return H.capture(function _mergePartFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21755(r4);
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

  // F9059 · otaRoutes
  function make9059(env) {
    return H.capture(function otaRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r2 = r1.downloadRoutes;
            r2 = Reflect.apply(r3, r4, [r2]);
            if (!r2) { block = 47; continue; }
            r2 = r1.downloadRoutes;
            r2 = r2.length;
            r0 = 0;
            if (r2 > r0) { block = 132; continue; }
          case 47:
            r2 = r1.downloadUrl;
            if (r2) { block = 62; continue; }
            r2 = [];
            return r2;
          case 62:
            r3 = {origin: "platform", buildNumber: null, downloadUrl: null, fileSize: null, checksumSha256: null, chunkManifestUrl: null};
            r2 = r1.buildNumber;
            r3.buildNumber = r2;
            r2 = r1.downloadUrl;
            r3.downloadUrl = r2;
            r2 = r1.fileSize;
            r3.fileSize = r2;
            r2 = r1.checksumSha256;
            r3.checksumSha256 = r2;
            r2 = r1.chunkManifestUrl;
            r3.chunkManifestUrl = r2;
            r2 = [];
            r2[0] = r3;
            return r2;
          case 132:
            r1 = r1.downloadRoutes;
            return r1;
        }
      }
    }, env);
  }

  // F9060 · downloadOtaRoute
  function make9060(env) {
    return H.capture(function downloadOtaRoute(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[49];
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

  // F9061 · _downloadOtaRoute
  function make9061(env) {
    return H.capture(function _downloadOtaRoute() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21756(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[49] = r2;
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

  // F9062 · downloadAssetsBundle
  function make9062(env) {
    return H.capture(function downloadAssetsBundle(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[51];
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

  // F9063 · _downloadAssetsBundle
  function make9063(env) {
    return H.capture(function _downloadAssetsBundle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21757(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[51] = r2;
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

  // F9064 · downloadUpdate
  function make9064(env) {
    return H.capture(function downloadUpdate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[52];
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

  // F9065 · _downloadUpdate
  function make9065(env) {
    return H.capture(function _downloadUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21758(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[52] = r2;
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

  // F9066 · markOtaActivated
  function make9066(env) {
    return H.capture(function markOtaActivated() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[53];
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

  // F9067 · _markOtaActivated
  function make9067(env) {
    return H.capture(function _markOtaActivated() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21759(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[53] = r2;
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

  // F9068 · reportRollbackIfAny
  function make9068(env) {
    return H.capture(function reportRollbackIfAny() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[54];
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

  // F9069 · _reportRollbackIfAny
  function make9069(env) {
    return H.capture(function _reportRollbackIfAny() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21760(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[54] = r2;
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

  // F9070 · reportDownloadFailed
  function make9070(env) {
    return H.capture(function reportDownloadFailed(arg1, arg2) {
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

  // F9071 · _reportDownloadFailed
  function make9071(env) {
    return H.capture(function _reportDownloadFailed() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21761(r4);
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

  // F9072 · cleanupStaleUpdateFiles
  function make9072(env) {
    return H.capture(function cleanupStaleUpdateFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[57];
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

  // F9073 · _cleanupStaleUpdateFiles
  function make9073(env) {
    return H.capture(function _cleanupStaleUpdateFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21762(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[57] = r2;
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

  // F9074 · residueBytes
  function make9074(env) {
    return H.capture(function residueBytes(arg1) {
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

  // F9075 · _residueBytes
  function make9075(env) {
    return H.capture(function _residueBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21763(r4);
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

  // F9076 · updateResidueBytes
  function make9076(env) {
    return H.capture(function updateResidueBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[60];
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

  // F9077 · _updateResidueBytes
  function make9077(env) {
    return H.capture(function _updateResidueBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21764(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[60] = r2;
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

  // F9078 · clearUpdateResidues
  function make9078(env) {
    return H.capture(function clearUpdateResidues() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[61];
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

  // F9079 · _clearUpdateResidues
  function make9079(env) {
    return H.capture(function _clearUpdateResidues() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21765(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[61] = r2;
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

  // F21739
  function make21739(env) {
    return H.capture(function fn21739(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31280(scope));
    }, env);
  }

  // F21740
  function make21740(env) {
    return H.capture(function fn21740(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      const value2 = arguments[4];
      scope[4] = value2;
      scope[7] = 0;
      scope[8] = 0;
      const value3 = H.generator(make31281(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F21741
  function make21741(env) {
    return H.capture(function fn21741(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31282(scope));
    }, env);
  }

  // F21742
  function make21742(env) {
    return H.capture(function fn21742(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make31283(scope));
    }, env);
  }

  // F21743
  function make21743(env) {
    return H.capture(function fn21743(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31284(scope));
    }, env);
  }

  // F21744
  function make21744(env) {
    return H.capture(function fn21744(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[9] = 0;
      scope[10] = 0;
      scope[7] = 0;
      return H.generator(make31285(scope));
    }, env);
  }

  // F21745
  function make21745(env) {
    return H.capture(function fn21745(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make31286(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21746
  function make21746(env) {
    return H.capture(function fn21746(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make31287(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21747
  function make21747(env) {
    return H.capture(function fn21747(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31288(scope));
    }, env);
  }

  // F21748
  function make21748(env) {
    return H.capture(function fn21748(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      const value2 = H.generator(make31289(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21749
  function make21749(env) {
    return H.capture(function fn21749(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31290(scope));
    }, env);
  }

  // F21750
  function make21750(env) {
    return H.capture(function fn21750(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make31291(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21751
  function make21751(env) {
    return H.capture(function fn21751(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      const value2 = arguments[4];
      scope[4] = value2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value3 = H.generator(make31292(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F21752
  function make21752(env) {
    return H.capture(function fn21752(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      const value2 = H.generator(make31293(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21753
  function make21753(env) {
    return H.capture(function fn21753(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      scope[7] = 0;
      scope[8] = 0;
      const value2 = H.generator(make31294(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21754
  function make21754(env) {
    return H.capture(function fn21754(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      const value2 = H.generator(make31295(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21755
  function make21755(env) {
    return H.capture(function fn21755(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31296(scope));
    }, env);
  }

  // F21756
  function make21756(env) {
    return H.capture(function fn21756(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make31297(scope));
    }, env);
  }

  // F21757
  function make21757(env) {
    return H.capture(function fn21757(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[13] = 0;
      scope[14] = 0;
      scope[11] = 0;
      return H.generator(make31298(scope));
    }, env);
  }

  // F21758
  function make21758(env) {
    return H.capture(function fn21758(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      const value2 = H.generator(make31299(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F21759
  function make21759(env) {
    return H.capture(function fn21759() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31300(scope));
    }, env);
  }

  // F21760
  function make21760(env) {
    return H.capture(function fn21760() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31301(scope));
    }, env);
  }

  // F21761
  function make21761(env) {
    return H.capture(function fn21761(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31302(scope));
    }, env);
  }

  // F21762
  function make21762(env) {
    return H.capture(function fn21762() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31303(scope));
    }, env);
  }

  // F21763
  function make21763(env) {
    return H.capture(function fn21763(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make31304(scope));
    }, env);
  }

  // F21764
  function make21764(env) {
    return H.capture(function fn21764() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make31305(scope));
    }, env);
  }

  // F21765
  function make21765(env) {
    return H.capture(function fn21765() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31306(scope));
    }, env);
  }

  // F31280 · ?anon_0_
  function make31280(env) {
    return H.capture(function fn31280(arg1, arg2) {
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
              if (r0 === r4) { block = 1327; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = "timeout";
              r13 = null;
              r12 = 4;
              r11 = globalThis;
              r10 = "update.error.manifestHttp";
              r9 = "update.error.manifestFormat";
              r8 = "update.error.manifestMismatch";
              if (r18 === r7) { block = 1293; continue; }
            case 72:
              handler = 1258;
              r2 = r4;
              r1[7] = r4;
              r18 = r1[6];
              if (r17 === r18) { block = 1073; continue; }
              if (r5 === r18) { block = 950; continue; }
              if (r4 === r18) { block = 758; continue; }
              if (r7 === r18) { block = 712; continue; }
              if (r3 === r5) { block = 703; continue; }
              if (r3 === r4) { block = 684; continue; }
              r18 = r1[2];
              r18[3] = r0;
              r19 = r18[3];
              if (!r19) { block = 152; continue; }
              r18 = r18[3];
              r18 = r18.data;
              if (r18) { block = 162; continue; }
            case 152:
              handler = 1258;
              r18 = r1[2];
              r19 = r18[3];
              block = 175; continue;
            case 162:
              handler = 1258;
              r18 = r1[2];
              r18 = r18[3];
              r19 = r18.data;
            case 175:
              handler = 1258;
              r18 = r1[2];
              r18[4] = r19;
              r19 = r18[4];
              if (!r19) { block = 630; continue; }
              r20 = H.globalValue("Number");
              r19 = r20.isSafeInteger;
              r18 = r18[4];
              r18 = r18.file_size;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (!r18) { block = 630; continue; }
              r18 = r1[2];
              r18 = r18[4];
              r18 = r18.file_size;
              if (r18 <= r17) { block = 630; continue; }
              r18 = r1[2];
              r20 = H.globalValue("Array");
              r19 = r20.isArray;
              r18 = r18[4];
              r18 = r18.chunks;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (!r18) { block = 630; continue; }
              r18 = r1[2];
              r18 = r18[4];
              r18 = r18.chunks;
              r18 = r18.length;
              if (r18 === r17) { block = 630; continue; }
              r18 = r1[2];
              r19 = r18[4];
              r21 = r19.chunks;
              r20 = r21.map;
              r19 = make36296(r18);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[5] = r19;
              r21 = r18[5];
              r20 = r21.reduce;
              r19 = make36297(r15);
              r19 = Reflect.apply(r20, r21, [r19, r17]);
              r18[6] = r19;
              r21 = H.globalValue("Set");
              r22 = r18[5];
              r20 = r22.map;
              r19 = make36298(r15);
              r24 = Reflect.apply(r20, r22, [r19]);
              r20 = void 0;
              r25 = r20;
              r19 = Reflect.construct(r21, [r24]);
              r19 = H.isObject(r19) ? r19 : r20;
              r18[7] = r19;
              r21 = H.globalValue("Set");
              r22 = r18[5];
              r20 = r22.map;
              r19 = make36299(r15);
              r24 = Reflect.apply(r20, r22, [r19]);
              r20 = void 0;
              r25 = r20;
              r19 = Reflect.construct(r21, [r24]);
              r19 = H.isObject(r19) ? r19 : r20;
              r18[8] = r19;
              r19 = r18[6];
              r18 = r18[4];
              r18 = r18.file_size;
              if (!(r19 === r18)) { block = 576; continue; }
              r18 = r1[2];
              r19 = r18[7];
              r19 = r19.size;
              r18 = r18[5];
              r18 = r18.length;
              if (!(r19 === r18)) { block = 576; continue; }
              r18 = r1[2];
              r19 = r18[8];
              r19 = r19.size;
              r18 = r18[5];
              r18 = r18.length;
              if (!(r19 === r18)) { block = 576; continue; }
              r18 = r1[2];
              r19 = {fileSize: null, chunks: null};
              r20 = r18[4];
              r20 = r20.file_size;
              r19.fileSize = r20;
              r18 = r18[5];
              r19.chunks = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 576:
              handler = 1258;
              r18 = r1[3];
              r20 = H.globalValue("Error");
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.t;
              r24 = Reflect.apply(r18, r15, [r8]);
              r19 = void 0;
              r25 = r19;
              r18 = Reflect.construct(r20, [r24]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 630:
              handler = 1258;
              r18 = r1[3];
              r20 = H.globalValue("Error");
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.t;
              r24 = Reflect.apply(r18, r15, [r9]);
              r19 = void 0;
              r25 = r19;
              r18 = Reflect.construct(r20, [r24]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 684:
              handler = 1258;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 703:
              handler = 1258;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 712:
              handler = 1258;
              if (r3 === r5) { block = 749; continue; }
              if (r3 === r4) { block = 730; continue; }
              r18 = r1[2];
              r18[2] = r0;
              block = 787; continue;
            case 730:
              handler = 1258;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 749:
              handler = 1258;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 758:
              handler = 1258;
              if (r3 === r5) { block = 941; continue; }
              if (r3 === r4) { block = 918; continue; }
              r19 = r1[2];
              r19[2] = r0;
              r1[5] = r17;
              r18 = r19;
            case 787:
              handler = 1258;
              r18 = r18[2];
              r19 = r18.ok;
              r18 = r1[2];
              if (r19) { block = 877; continue; }
              r19 = r1[3];
              r21 = H.globalValue("Error");
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.t;
              r19 = {status: null};
              r22 = r18[2];
              r22 = r22.status;
              r19.status = r22;
              r24 = Reflect.apply(r20, r15, [r10, r19]);
              r20 = void 0;
              r25 = r20;
              r19 = Reflect.construct(r21, [r24]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 877:
              handler = 1258;
              r19 = r18[2];
              r18 = r19.json;
              r19 = Reflect.apply(r18, r19, []);
              r1[6] = r12;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 918:
              handler = 1258;
              r1[5] = r17;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 941:
              handler = 1258;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 950:
              handler = 1258;
              r18 = r1[2];
              r19 = r1[4];
              r6 = r19;
              r1[5] = r17;
              r18[9] = r19;
              r19 = r18[9];
              r20 = r19 == r13;
              r18 = void 0;
              if (r20) { block = 987; continue; }
              r18 = r19.code;
            case 987:
              handler = 1258;
              if (!(r18 === r14)) { block = 1063; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.requestWithTimeout;
              r19 = r18[0];
              r18 = r18[1];
              r19 = Reflect.apply(r20, r15, [r19, r18]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1063:
              handler = 1258;
              r18 = r1[2];
              r18 = r18[9];
              throw r18;
            case 1073:
              handler = 1258;
              if (r3 === r5) { block = 1249; continue; }
              if (r3 === r4) { block = 1230; continue; }
              r1[3] = r16;
              r18 = H.scope(r16);
              r1[2] = r18;
              r20 = r1[0];
              r18[0] = r20;
              r21 = r1[1];
              r18[2] = r15;
              r18[3] = r15;
              r18[4] = r15;
              r18[5] = r15;
              r18[6] = r15;
              r18[7] = r15;
              r18[8] = r15;
              r19 = {headers: null, priority: null};
              r22 = {accept: "application/json"};
              r19.headers = r22;
              r19.priority = r21;
              r18[1] = r19;
              r1[5] = r5;
              r21 = r16[0];
              r18 = r16[1];
              r18 = r18[6];
              r18 = Reflect.apply(r21, r15, [r18]);
              r18 = r18.requestWithTimeout;
              r19 = Reflect.apply(r18, r15, [r20, r19]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1230:
              handler = 1258;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1249:
              handler = 1258;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1258:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[4] = r18;
              r18 = r1[5];
              if (r17 === r18) { block = 1284; continue; }
              r1[6] = r5;
              block = 72; continue;
            case 1284:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1293:
              handler = -1;
              if (r3 === r5) { block = 1325; continue; }
              if (r3 === r4) { block = 1313; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1313:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1325:
              handler = -1;
              throw r0;
            case 1327:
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

  // F31281 · ?anon_0_
  function make31281(env) {
    return H.capture(function fn31281(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 352; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 315; continue; }
              handler = 304;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 163; continue; }
              r5 = 1;
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 135; continue; }
              r5 = r1[5];
              r7 = r1[6];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.withTransferPermit;
              r7 = r5[3];
              r5 = make36300(r5);
              r7 = Reflect.apply(r8, r9, [r7, r9, r5]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 135:
              handler = 304;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 154:
              handler = 304;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 163:
              handler = 304;
              r5 = 1;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r7 = env.p;
              r1[6] = r7;
              r8 = H.scope(r7);
              r1[5] = r8;
              r9 = void 0;
              r8[3] = r9;
              r8[4] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              r8[2] = r7;
              r7 = r1[3];
              if (!(r7 === r9)) { block = 241; continue; }
              r7 = "idle";
            case 241:
              handler = 304;
              r8[3] = r7;
              r7 = r1[4];
              r8[4] = r7;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 276:
              handler = 304;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 295:
              handler = 304;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 304:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 315:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 338; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 338:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 350:
              handler = -1;
              throw r0;
            case 352:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31282 · ?anon_0_
  function make31282(env) {
    return H.capture(function fn31282(arg1, arg2, arg3, arg4) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 684; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = globalThis;
              r9 = 300;
              r8 = 200;
              if (r6 === r7) { block = 650; continue; }
            case 60:
              handler = 622;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r13 === r6) { block = 342; continue; }
              if (r5 === r6) { block = 336; continue; }
              if (r4 === r6) { block = 281; continue; }
              if (r3 === r5) { block = 272; continue; }
              if (r3 === r4) { block = 249; continue; }
              r6 = r1[4];
              r6[3] = r0;
              r6 = r6[3];
              r6 = r6.status;
              if (r6 < r8) { block = 167; continue; }
              r6 = r1[4];
              r6 = r6[3];
              r6 = r6.status;
              if (r6 >= r9) { block = 167; continue; }
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 167:
              handler = 622;
              r17 = r1[4];
              r6 = r1[5];
              r15 = H.globalValue("Error");
              r14 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r14, r12, [r6]);
              r16 = r6.t;
              r14 = r17[2];
              r6 = {status: null};
              r17 = r17[3];
              r17 = r17.status;
              r6.status = r17;
              r22 = Reflect.apply(r16, r12, [r14, r6]);
              r14 = void 0;
              r23 = r14;
              r6 = Reflect.construct(r15, [r22]);
              r6 = H.isObject(r6) ? r6 : r14;
              throw r6;
            case 249:
              handler = 622;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 272:
              handler = 622;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 281:
              handler = 622;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 308; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 308:
              handler = 622;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 327:
              handler = 622;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 336:
              handler = 622;
              r1[6] = r13;
              block = 432; continue;
            case 342:
              handler = 622;
              if (r3 === r5) { block = 613; continue; }
              if (r3 === r4) { block = 594; continue; }
              r1[5] = r11;
              r14 = H.scope(null);
              r1[4] = r14;
              r16 = r1[0];
              r14[0] = r16;
              r6 = r1[1];
              r14[1] = r6;
              r15 = r1[2];
              r14[2] = r15;
              r17 = r1[3];
              r14[3] = r12;
              r15 = r11[0];
              r14 = r11[1];
              r14 = r14[8];
              r14 = Reflect.apply(r15, r12, [r14]);
              r14 = r14.canNativeDownload;
              r14 = Reflect.apply(r14, r12, []);
              if (r14) { block = 490; continue; }
            case 432:
              handler = 622;
              r14 = r1[4];
              r15 = r1[5];
              r19 = r15[15];
              r18 = r14[0];
              r15 = r14[1];
              r14 = r14[2];
              r15 = Reflect.apply(r19, r12, [r18, r15, r14]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 490:
              handler = 622;
              r1[6] = r5;
              r15 = r11[0];
              r14 = r11[1];
              r14 = r14[8];
              r14 = Reflect.apply(r15, r12, [r14]);
              r15 = r14.downloadNatively;
              r14 = {url: null, headers: null, body: "", destPath: null, method: "GET", idleTimeoutMs: 15000, totalTimeoutMs: 600000, maxAttempts: 3, rangeResume: true};
              r14.url = r16;
              r16 = {};
              r14.headers = r16;
              r14.destPath = r6;
              if (r17) { block = 548; continue; }
              r6 = {};
              block = 561; continue;
            case 548:
              handler = 622;
              r16 = {onProgress: null};
              r16.onProgress = r17;
              r6 = r16;
            case 561:
              handler = 622;
              r14 = Reflect.apply(r15, r12, [r14, r6]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 594:
              handler = 622;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 613:
              handler = 622;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 622:
              handler = -1;
              r6 = caught;
              r14 = r1[6];
              if (r13 === r14) { block = 641; continue; }
              r1[7] = r5;
              block = 60; continue;
            case 641:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 650:
              handler = -1;
              if (r3 === r5) { block = 682; continue; }
              if (r3 === r4) { block = 670; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 670:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 682:
              handler = -1;
              throw r0;
            case 684:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31283 · ?anon_0_
  function make31283(env) {
    return H.capture(function fn31283(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 1842; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1805; continue; }
              handler = 1794;
              r2 = r4;
              r1[9] = r4;
              r8 = r1[8];
              r12 = 0;
              if (r12 === r8) { block = 1622; continue; }
              r5 = 1;
              if (r5 === r8) { block = 1419; continue; }
              if (r4 === r8) { block = 1299; continue; }
              if (r6 === r8) { block = 1128; continue; }
              r7 = 4;
              if (r7 === r8) { block = 1073; continue; }
              r7 = 5;
              if (r7 === r8) { block = 785; continue; }
              r7 = 6;
              if (r7 === r8) { block = 672; continue; }
              r7 = 7;
              if (r7 === r8) { block = 460; continue; }
              r7 = 8;
              if (r7 === r8) { block = 210; continue; }
              if (r3 === r5) { block = 201; continue; }
              if (r3 === r4) { block = 182; continue; }
              r7 = r1[6];
              r8 = r1[5];
              r9 = r7[7];
              r8 = r8[6];
              r8 = r9 + r8;
              r7[7] = r8;
              r8 = r7[7];
              r7 = r7[5];
              if (r8 < r7) { block = 858; continue; }
              block = 839; continue;
            case 182:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 201:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 210:
              handler = 1794;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 432; continue; }
              r8 = r1[3];
              r7 = r1[6];
              r9 = void 0;
              r20 = r9;
              r19 = r0;
              r8 = Reflect.construct(r8, [r19]);
              r8 = H.isObject(r8) ? r8 : r9;
              r7[10] = r8;
              r7 = r7[10];
              r7 = r7.length;
              if (r7 === r12) { block = 355; continue; }
              r7 = r1[6];
              r8 = r1[5];
              r9 = r8[3];
              r9 = r9.default;
              r11 = r9.fs;
              r10 = r11.appendFile;
              r9 = r7[1];
              r13 = r8[10];
              r8 = r7[10];
              r7 = void 0;
              r8 = Reflect.apply(r13, r7, [r8]);
              r7 = "base64";
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r7 = 9;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 355:
              handler = 1794;
              r7 = r1[6];
              r8 = r1[5];
              r9 = globalThis;
              r9 = H.globalValue("Error");
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r11 = void 0;
              r8 = Reflect.apply(r10, r11, [r8]);
              r10 = r8.t;
              r8 = r7[2];
              r7 = {status: 0};
              r19 = Reflect.apply(r10, r11, [r8, r7]);
              r8 = void 0;
              r20 = r8;
              r7 = Reflect.construct(r9, [r19]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 432:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 451:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 460:
              handler = 1794;
              if (r3 === r5) { block = 663; continue; }
              if (r3 === r4) { block = 644; continue; }
              r7 = r1[6];
              r7[9] = r0;
              r7 = r7[9];
              r8 = r7.status;
              r7 = 206;
              if (!(r8 === r7)) { block = 558; continue; }
              r7 = r1[6];
              r8 = globalThis;
              r8 = H.globalValue("Uint8Array");
              r1[3] = r8;
              r8 = r7[9];
              r7 = r8.arrayBuffer;
              r8 = Reflect.apply(r7, r8, []);
              r7 = 8;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 558:
              handler = 1794;
              r13 = r1[6];
              r7 = r1[5];
              r8 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r11 = void 0;
              r7 = Reflect.apply(r8, r11, [r7]);
              r10 = r7.t;
              r8 = r13[2];
              r7 = {status: null};
              r13 = r13[9];
              r13 = r13.status;
              r7.status = r13;
              r19 = Reflect.apply(r10, r11, [r8, r7]);
              r8 = void 0;
              r20 = r8;
              r7 = Reflect.construct(r9, [r19]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 644:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 663:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 672:
              handler = 1794;
              if (r3 === r5) { block = 776; continue; }
              if (r3 === r4) { block = 757; continue; }
              r7 = r1[6];
              r8 = r1[5];
              r9 = globalThis;
              r9 = H.globalValue("Error");
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r11 = void 0;
              r8 = Reflect.apply(r10, r11, [r8]);
              r10 = r8.t;
              r8 = r7[2];
              r7 = {status: 0};
              r19 = Reflect.apply(r10, r11, [r8, r7]);
              r8 = void 0;
              r20 = r8;
              r7 = Reflect.construct(r9, [r19]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 757:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 776:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 785:
              handler = 1794;
              if (r3 === r5) { block = 1064; continue; }
              if (r3 === r4) { block = 1045; continue; }
              r7 = r1[6];
              r8 = r7[5];
              if (!(typeof r8 === "number")) { block = 965; continue; }
              r8 = r1[5];
              r8 = r8[6];
              r7[7] = r8;
              r9 = r7[7];
              r8 = r7[5];
              if (r9 < r8) { block = 858; continue; }
            case 839:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 858:
              handler = 1794;
              r8 = r1[6];
              r9 = r1[5];
              r10 = globalThis;
              r14 = H.globalValue("Math");
              r13 = r14.min;
              r11 = r8[5];
              r15 = r8[7];
              r10 = r9[6];
              r10 = r15 + r10;
              r10 = Reflect.apply(r13, r14, [r11, r10]);
              r10 = r10 - r5;
              r8[8] = r10;
              r14 = r9[17];
              r19 = r8[0];
              r18 = r8[7];
              r17 = r8[8];
              r16 = r8[2];
              r20 = void 0;
              r9 = Reflect.apply(r14, r20, [r19, r18, r17, r16]);
              r8 = 7;
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 965:
              handler = 1794;
              r8 = r1[5];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.unlink;
              r7 = r7[1];
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make36302(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 6;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1045:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1064:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1073:
              handler = 1794;
              if (r3 === r5) { block = 1119; continue; }
              if (r3 === r4) { block = 1100; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 1100:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1119:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1128:
              handler = 1794;
              if (r3 === r5) { block = 1290; continue; }
              if (r3 === r4) { block = 1271; continue; }
              r9 = r1[4];
              r7 = r1[6];
              r8 = r1[5];
              r10 = void 0;
              r20 = r10;
              r19 = r0;
              r9 = Reflect.construct(r9, [r19]);
              r9 = H.isObject(r9) ? r9 : r10;
              r7[6] = r9;
              r9 = r8[3];
              r9 = r9.default;
              r13 = r9.fs;
              r11 = r13.writeFile;
              r10 = r7[1];
              r14 = r8[10];
              r9 = r7[6];
              r8 = void 0;
              r9 = Reflect.apply(r14, r8, [r9]);
              r8 = "base64";
              r9 = Reflect.apply(r11, r13, [r10, r9, r8]);
              r8 = r9.catch;
              r7 = make36301(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 5;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1271:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1290:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1299:
              handler = 1794;
              if (r3 === r5) { block = 1410; continue; }
              if (r3 === r4) { block = 1391; continue; }
              r9 = r1[7];
              r7 = r1[6];
              r8 = r1[5];
              r10 = void 0;
              r20 = r10;
              r19 = r0;
              r9 = Reflect.construct(r9, [r19]);
              r9 = H.isObject(r9) ? r9 : r10;
              r7[4] = r9;
              r10 = r8[20];
              r9 = r7[1];
              r8 = r7[4];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r7 = 4;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1391:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1410:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1419:
              handler = 1794;
              if (r3 === r5) { block = 1613; continue; }
              if (r3 === r4) { block = 1594; continue; }
              r7 = r1[6];
              r7[3] = r0;
              r7 = r7[3];
              r8 = r7.status;
              r7 = 206;
              if (!(r8 === r7)) { block = 1537; continue; }
              r7 = r1[6];
              r8 = r1[5];
              r10 = r8[19];
              r9 = r7[3];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r7[5] = r8;
              r8 = globalThis;
              r8 = H.globalValue("Uint8Array");
              r1[4] = r8;
              r8 = r7[3];
              r7 = r8.arrayBuffer;
              r8 = Reflect.apply(r7, r8, []);
              r1[8] = r6;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1537:
              handler = 1794;
              r7 = r1[6];
              r8 = globalThis;
              r8 = H.globalValue("Uint8Array");
              r1[7] = r8;
              r8 = r7[3];
              r7 = r8.arrayBuffer;
              r7 = Reflect.apply(r7, r8, []);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1594:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1613:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1622:
              handler = 1794;
              r5 = 1;
              if (r3 === r5) { block = 1785; continue; }
              if (r3 === r4) { block = 1766; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(r7);
              r1[6] = r8;
              r11 = r1[0];
              r8[0] = r11;
              r9 = r1[1];
              r8[1] = r9;
              r10 = r1[2];
              r8[2] = r10;
              r9 = void 0;
              r8[3] = r9;
              r8[4] = r9;
              r8[5] = r9;
              r8[6] = r9;
              r8[7] = r9;
              r8[8] = r9;
              r8[9] = r9;
              r8[10] = r9;
              r8 = r7[17];
              r17 = 4194303;
              r20 = void 0;
              r19 = r11;
              r18 = 0;
              r16 = r10;
              r7 = Reflect.apply(r8, r20, [r19, r18, r17, r16]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1766:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1785:
              handler = 1794;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1794:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 1805:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1840; continue; }
              if (r3 === r4) { block = 1828; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1828:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1840:
              handler = -1;
              throw r0;
            case 1842:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31284 · ?anon_0_
  function make31284(env) {
    return H.capture(function fn31284(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 479; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 442; continue; }
              handler = 431;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 233; continue; }
              r5 = 1;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r5 = r1[4];
              r5[1] = r0;
              r5 = r5[1];
              r7 = r5.ok;
              r5 = r1[4];
              if (r7) { block = 182; continue; }
              r7 = r1[5];
              r8 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r11 = void 0;
              r7 = Reflect.apply(r8, r11, [r7]);
              r10 = r7.t;
              r8 = r5[0];
              r7 = {status: null};
              r12 = r5[1];
              r12 = r12.status;
              r7.status = r12;
              r19 = Reflect.apply(r10, r11, [r8, r7]);
              r8 = void 0;
              r20 = r8;
              r7 = Reflect.construct(r9, [r19]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 182:
              handler = 431;
              r7 = r5[1];
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 205:
              handler = 431;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 224:
              handler = 431;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 233:
              handler = 431;
              r5 = 1;
              if (r3 === r5) { block = 422; continue; }
              if (r3 === r4) { block = 403; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r10 = r1[0];
              r16 = r1[1];
              r15 = r1[2];
              r9 = r1[3];
              r8[0] = r9;
              r9 = void 0;
              r8[1] = r9;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.requestWithTimeout;
              r7 = {headers: null};
              r11 = {range: null, "accept-encoding": "identity"};
              r12 = globalThis;
              r12 = H.globalValue("HermesInternal");
              r14 = r12.concat;
              r13 = "-";
              r12 = "bytes=";
              r12 = Reflect.apply(r14, r12, [r16, r13, r15]);
              r11.range = r12;
              r7.headers = r11;
              r7 = Reflect.apply(r8, r9, [r10, r7]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 403:
              handler = 431;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 422:
              handler = 431;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 431:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 442:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 477; continue; }
              if (r3 === r4) { block = 465; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 465:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 477:
              handler = -1;
              throw r0;
            case 479:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31285 · ?anon_0_
  function make31285(env) {
    return H.capture(function fn31285(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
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
              if (r0 === r4) { block = 1987; continue; }
              r0 = arg2;
              r3 = arg1;
              r27 = r2;
              r7 = 3;
              r5 = 1;
              r26 = 4;
              r25 = 0;
              r24 = globalThis;
              r23 = void 0;
              r22 = "base64";
              r21 = 11;
              r20 = "0";
              r19 = ".slice-";
              r18 = "";
              r17 = 5;
              r16 = 6;
              r15 = env.p;
              r14 = 10;
              r13 = 7;
              r12 = "native writeBase64 became unavailable";
              r11 = null;
              r10 = 8;
              r9 = "native concatParts became unavailable";
              r8 = 9;
              if (r27 === r7) { block = 1953; continue; }
            case 109:
              handler = 1905;
              r2 = r4;
              r1[10] = r4;
              r27 = r1[9];
              switch (r27) {
                case 0: block = 1028; break;
                case 1: block = 942; break;
                case 2: block = 865; break;
                case 3: block = 823; break;
                case 4: block = 748; break;
                case 5: block = 562; break;
                case 6: block = 350; break;
                case 7: block = 291; break;
                case 8: block = 232; break;
                case 9: block = 177; break;
                case 10: block = 138; break;
                default: block = 1662;
              }
              continue;
            case 138:
              handler = 1905;
              if (r3 === r5) { block = 168; continue; }
              if (!(r3 === r4)) { block = 1185; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 168:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 177:
              handler = 1905;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 204:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 223:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 232:
              handler = 1905;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r28 = r1[2];
              r27 = {value: null, done: true};
              r27.value = r28;
              return r27;
            case 263:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 282:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 291:
              handler = 1905;
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 322; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r28 = r1[3];
              r27 = {value: null, done: true};
              r27.value = r28;
              return r27;
            case 322:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 341:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 350:
              handler = 1905;
              if (r3 === r5) { block = 553; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 478; continue; }
              r27 = r1[5];
              r27[7] = r0;
              r28 = r27[7];
              if (r28 === r11) { block = 452; continue; }
              r1[7] = r25;
              r29 = H.globalValue("Promise");
              r28 = r29.all;
              r31 = r27[2];
              r30 = r31.map;
              r27 = r27.p;
              r27 = make36303(r27);
              r27 = Reflect.apply(r30, r31, [r27]);
              r28 = Reflect.apply(r28, r29, [r27]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 452:
              handler = 1905;
              r27 = H.globalValue("Error");
              r28 = void 0;
              r40 = r28;
              r39 = r9;
              r27 = Reflect.construct(r27, [r39]);
              r27 = H.isObject(r27) ? r27 : r28;
              throw r27;
            case 478:
              handler = 1905;
              r1[7] = r25;
              r27 = r1[5];
              r29 = H.globalValue("Promise");
              r28 = r29.all;
              r31 = r27[2];
              r30 = r31.map;
              r27 = r27.p;
              r27 = make36303(r27);
              r27 = Reflect.apply(r30, r31, [r27]);
              r28 = Reflect.apply(r28, r29, [r27]);
              r1[9] = r10;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 553:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 562:
              handler = 1905;
              if (r3 === r5) { block = 739; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 664; continue; }
              r27 = r1[5];
              r27[6] = r0;
              r28 = r27[6];
              if (r28 === r11) { block = 638; continue; }
              r28 = r1[6];
              r29 = r27[3];
              r28 = r28[6];
              r28 = r29 + r28;
              r27[3] = r28;
              r28 = r27[3];
              r27 = r27[1];
              r27 = r27.length;
              if (r28 < r27) { block = 1415; continue; }
              block = 1343; continue;
            case 638:
              handler = 1905;
              r27 = H.globalValue("Error");
              r28 = void 0;
              r40 = r28;
              r39 = r12;
              r27 = Reflect.construct(r27, [r39]);
              r27 = H.isObject(r27) ? r27 : r28;
              throw r27;
            case 664:
              handler = 1905;
              r1[7] = r25;
              r27 = r1[5];
              r29 = H.globalValue("Promise");
              r28 = r29.all;
              r31 = r27[2];
              r30 = r31.map;
              r27 = r27.p;
              r27 = make36303(r27);
              r27 = Reflect.apply(r30, r31, [r27]);
              r28 = Reflect.apply(r28, r29, [r27]);
              r1[9] = r13;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 739:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 748:
              handler = 1905;
              r1[7] = r25;
              r27 = r1[5];
              r29 = H.globalValue("Promise");
              r28 = r29.all;
              r31 = r27[2];
              r30 = r31.map;
              r27 = r27.p;
              r27 = make36303(r27);
              r27 = Reflect.apply(r30, r31, [r27]);
              r28 = Reflect.apply(r28, r29, [r27]);
              r1[9] = r14;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 823:
              handler = 1905;
              if (r3 === r5) { block = 856; continue; }
              if (r3 === r4) { block = 837; continue; }
              r27 = r1[4];
              throw r27;
            case 837:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 856:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 865:
              handler = 1905;
              if (r3 === r5) { block = 933; continue; }
              if (r3 === r4) { block = 914; continue; }
              r27 = r1[5];
              r28 = r1[6];
              r28 = r28[6];
              r27[9] = r28;
              r28 = r27[9];
              r27 = r27[1];
              r27 = r27.length;
              if (r28 < r27) { block = 1736; continue; }
              block = 1717; continue;
            case 914:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 933:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 942:
              handler = 1905;
              r27 = r1[5];
              r28 = r1[8];
              r6 = r28;
              r1[4] = r28;
              r1[7] = r25;
              r29 = H.globalValue("Promise");
              r28 = r29.all;
              r31 = r27[2];
              r30 = r31.map;
              r27 = r27.p;
              r27 = make36303(r27);
              r27 = Reflect.apply(r30, r31, [r27]);
              r28 = Reflect.apply(r28, r29, [r27]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1028:
              handler = 1905;
              if (r3 === r5) { block = 1653; continue; }
              if (r3 === r4) { block = 1634; continue; }
              r1[6] = r15;
              r28 = H.scope(r15);
              r1[5] = r28;
              r27 = r1[0];
              r28[0] = r27;
              r27 = r1[1];
              r28[1] = r27;
              r28[2] = r23;
              r28[3] = r23;
              r28[4] = r23;
              r28[5] = r23;
              r28[6] = r23;
              r28[7] = r23;
              r28[8] = r23;
              r28[9] = r23;
              r28[10] = r23;
              r30 = r15[0];
              r29 = r15[1];
              r29 = r29[8];
              r29 = Reflect.apply(r30, r23, [r29]);
              r29 = r29.canWriteBase64;
              r29 = Reflect.apply(r29, r23, []);
              if (!r29) { block = 1185; continue; }
              r30 = r15[0];
              r29 = r15[1];
              r29 = r29[8];
              r29 = Reflect.apply(r30, r23, [r29]);
              r29 = r29.canConcatParts;
              r29 = Reflect.apply(r29, r23, []);
              if (!r29) { block = 1185; continue; }
              r30 = r27.length;
              r29 = r15[6];
              if (r30 > r29) { block = 1314; continue; }
            case 1185:
              handler = 1905;
              r29 = r1[5];
              r33 = r1[6];
              r32 = r29[1];
              r31 = r32.subarray;
              r36 = H.globalValue("Math");
              r35 = r36.min;
              r30 = r29[1];
              r34 = r30.length;
              r30 = r33[6];
              r30 = Reflect.apply(r35, r36, [r34, r30]);
              r30 = Reflect.apply(r31, r32, [r25, r30]);
              r29[8] = r30;
              r30 = r33[3];
              r30 = r30.default;
              r32 = r30.fs;
              r31 = r32.writeFile;
              r30 = r29[0];
              r33 = r33[10];
              r29 = r29[8];
              r29 = Reflect.apply(r33, r23, [r29]);
              r30 = Reflect.apply(r31, r32, [r30, r29, r22]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1314:
              handler = 1905;
              r29 = [];
              r28[2] = r29;
              r1[7] = r4;
              r28[3] = r25;
              r28 = r28[3];
              r27 = r27.length;
              if (r28 < r27) { block = 1415; continue; }
            case 1343:
              handler = 1905;
              r27 = r1[5];
              r28 = r1[6];
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[8];
              r28 = Reflect.apply(r29, r23, [r28]);
              r29 = r28.concatParts;
              r28 = r27[2];
              r27 = r27[0];
              r28 = Reflect.apply(r29, r23, [r28, r27]);
              r1[9] = r16;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1415:
              handler = 1905;
              r27 = r1[5];
              r28 = r1[6];
              r32 = r27[1];
              r31 = r32.subarray;
              r30 = r27[3];
              r35 = H.globalValue("Math");
              r34 = r35.min;
              r29 = r27[1];
              r33 = r29.length;
              r36 = r27[3];
              r29 = r28[6];
              r29 = r36 + r29;
              r29 = Reflect.apply(r34, r35, [r33, r29]);
              r29 = Reflect.apply(r31, r32, [r30, r29]);
              r27[4] = r29;
              r31 = r27[0];
              r30 = H.globalValue("String");
              r29 = r27[2];
              r29 = r29.length;
              r30 = Reflect.apply(r30, r23, [r29]);
              r29 = r30.padStart;
              r30 = Reflect.apply(r29, r30, [r26, r20]);
              r29 = H.globalValue("HermesInternal");
              r29 = r29.concat;
              r29 = Reflect.apply(r29, r18, [r31, r19, r30]);
              r27[5] = r29;
              r31 = r27[2];
              r30 = r31.push;
              r29 = r27[5];
              r29 = Reflect.apply(r30, r31, [r29]);
              r30 = r28[0];
              r29 = r28[1];
              r29 = r29[8];
              r29 = Reflect.apply(r30, r23, [r29]);
              r29 = r29.writeBase64ToFile;
              r30 = r28[10];
              r28 = r27[4];
              r28 = Reflect.apply(r30, r23, [r28]);
              r27 = r27[5];
              r28 = Reflect.apply(r29, r23, [r28, r27]);
              r1[9] = r17;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1634:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1653:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1662:
              handler = 1905;
              if (r3 === r5) { block = 1896; continue; }
              if (r3 === r4) { block = 1877; continue; }
              r27 = r1[5];
              r28 = r1[6];
              r29 = r27[9];
              r28 = r28[6];
              r28 = r29 + r28;
              r27[9] = r28;
              r28 = r27[9];
              r27 = r27[1];
              r27 = r27.length;
              if (r28 < r27) { block = 1736; continue; }
            case 1717:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1736:
              handler = 1905;
              r27 = r1[5];
              r31 = r1[6];
              r32 = r27[1];
              r30 = r32.subarray;
              r29 = r27[9];
              r35 = H.globalValue("Math");
              r34 = r35.min;
              r28 = r27[1];
              r33 = r28.length;
              r36 = r27[9];
              r28 = r31[6];
              r28 = r36 + r28;
              r28 = Reflect.apply(r34, r35, [r33, r28]);
              r28 = Reflect.apply(r30, r32, [r29, r28]);
              r27[10] = r28;
              r28 = r31[3];
              r28 = r28.default;
              r30 = r28.fs;
              r29 = r30.appendFile;
              r28 = r27[0];
              r31 = r31[10];
              r27 = r27[10];
              r27 = Reflect.apply(r31, r23, [r27]);
              r28 = Reflect.apply(r29, r30, [r28, r27, r22]);
              r1[9] = r21;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1877:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1896:
              handler = 1905;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1905:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[8] = r27;
              r27 = r1[7];
              if (r25 === r27) { block = 1944; continue; }
              if (r5 === r27) { block = 1935; continue; }
              r1[9] = r26;
              block = 109; continue;
            case 1935:
              handler = -1;
              r1[9] = r5;
              block = 109; continue;
            case 1944:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1953:
              handler = -1;
              if (r3 === r5) { block = 1985; continue; }
              if (r3 === r4) { block = 1973; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1973:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1985:
              handler = -1;
              throw r0;
            case 1987:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r39 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r39);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31286 · ?anon_0_
  function make31286(env) {
    return H.capture(function fn31286(arg1, arg2) {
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
              if (r0 === r4) { block = 383; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 346; continue; }
              handler = 335;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 335;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 335;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 121:
              handler = 335;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r12 = r8[11];
              r16 = r7[0];
              r15 = r7[1];
              r13 = r7[2];
              r14 = "update.error.chunkHttp";
              r17 = void 0;
              r7 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 335;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 335;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 218:
              handler = 335;
              r5 = 1;
              if (r3 === r5) { block = 326; continue; }
              if (r3 === r4) { block = 307; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r9 = void 0;
              r8[2] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              if (!(r7 === r9)) { block = 280; continue; }
              r7 = "idle";
            case 280:
              handler = 335;
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 307:
              handler = 335;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 326:
              handler = 335;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 335:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 346:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 369; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 369:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 381:
              handler = -1;
              throw r0;
            case 383:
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

  // F31287 · ?anon_0_
  function make31287(env) {
    return H.capture(function fn31287(arg1, arg2, arg3) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1316; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 5;
              r20 = 6;
              r5 = 1;
              r19 = 0;
              r18 = void 0;
              r17 = "idle";
              r16 = env.p;
              r15 = "sha256";
              r14 = 4;
              r13 = 7;
              r12 = globalThis;
              r11 = null;
              r10 = 9;
              r9 = 8;
              r8 = "update.error.chunkSha";
              if (r22 === r7) { block = 1282; continue; }
            case 83:
              handler = 1221;
              r2 = r4;
              r1[9] = r4;
              r22 = r1[8];
              if (r19 === r22) { block = 1089; continue; }
              if (r5 === r22) { block = 989; continue; }
              if (r4 === r22) { block = 716; continue; }
              if (r7 === r22) { block = 710; continue; }
              if (r14 === r22) { block = 599; continue; }
              if (r21 === r22) { block = 520; continue; }
              if (r20 === r22) { block = 470; continue; }
              if (r13 === r22) { block = 365; continue; }
              if (r9 === r22) { block = 203; continue; }
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 171; continue; }
              r1[7] = r19;
              block = 474; continue;
            case 171:
              handler = 1221;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 194:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 203:
              handler = 1221;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 333; continue; }
              r22 = r1[4];
              r24 = r1[5];
              r22[7] = r0;
              r25 = r24[9];
              r23 = r22[7];
              r23 = Reflect.apply(r25, r18, [r23]);
              r24 = r24[9];
              r22 = r22[2];
              r22 = Reflect.apply(r24, r18, [r22]);
              if (r23 === r22) { block = 310; continue; }
              r22 = r1[5];
              r24 = H.globalValue("Error");
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[5];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.t;
              r31 = Reflect.apply(r22, r18, [r8]);
              r23 = void 0;
              r32 = r23;
              r22 = Reflect.construct(r24, [r31]);
              r22 = H.isObject(r22) ? r22 : r23;
              throw r22;
            case 310:
              handler = 1221;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 333:
              handler = 1221;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 356:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 365:
              handler = 1221;
              if (r3 === r5) { block = 461; continue; }
              if (r3 === r4) { block = 438; continue; }
              r22 = r1[4];
              r23 = r1[5];
              r23 = r23[3];
              r23 = r23.default;
              r24 = r23.fs;
              r23 = r24.hash;
              r22 = r22[1];
              r23 = Reflect.apply(r23, r24, [r22, r15]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 438:
              handler = 1221;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 461:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 470:
              handler = 1221;
              r1[7] = r19;
            case 474:
              handler = 1221;
              r22 = r1[4];
              r23 = r22[6];
              r23 = r23 + r5;
              r22[6] = r23;
              r23 = r1[5];
              r26 = r22[6];
              r25 = r23[5];
              r24 = r22;
              r22 = r24;
              if (r26 <= r25) { block = 838; continue; }
              block = 773; continue;
            case 520:
              handler = 1221;
              r25 = r1[4];
              r26 = r1[6];
              r6 = r26;
              r25[5] = r26;
              r26 = r1[5];
              r1[7] = r7;
              r26 = r26[3];
              r26 = r26.default;
              r27 = r26.fs;
              r26 = r27.unlink;
              r25 = r25[1];
              r26 = Reflect.apply(r26, r27, [r25]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 599:
              handler = 1221;
              if (r3 === r5) { block = 701; continue; }
              if (r3 === r4) { block = 678; continue; }
              r25 = r1[4];
              r27 = r1[5];
              r25[4] = r0;
              r28 = r27[9];
              r26 = r25[4];
              r26 = Reflect.apply(r28, r18, [r26]);
              r27 = r27[9];
              r25 = r25[2];
              r25 = Reflect.apply(r27, r18, [r25]);
              if (r26 === r25) { block = 655; continue; }
              r1[7] = r19;
              block = 736; continue;
            case 655:
              handler = 1221;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 678:
              handler = 1221;
              r1[7] = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 701:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 710:
              handler = 1221;
              r1[7] = r19;
              block = 736; continue;
            case 716:
              handler = 1221;
              if (r3 === r5) { block = 980; continue; }
              if (r3 === r4) { block = 961; continue; }
              if (r0) { block = 892; continue; }
            case 736:
              handler = 1221;
              r27 = r1[4];
              r28 = r1[5];
              r27[5] = r11;
              r27[6] = r19;
              r26 = r27[6];
              r25 = r28[5];
              r24 = r27;
              r23 = r28;
              r22 = r24;
              if (r26 <= r25) { block = 838; continue; }
            case 773:
              handler = 1221;
              r25 = r24[5];
              r24 = H.globalValue("Error");
              r24 = r25 instanceof r24;
              r25 = r1[4];
              if (r24) { block = 832; continue; }
              r27 = H.globalValue("Error");
              r26 = H.globalValue("String");
              r24 = r25[5];
              r31 = Reflect.apply(r26, r18, [r24]);
              r26 = void 0;
              r32 = r26;
              r24 = Reflect.construct(r27, [r31]);
              r24 = H.isObject(r24) ? r24 : r26;
              block = 836; continue;
            case 832:
              handler = 1221;
              r24 = r25[5];
            case 836:
              handler = 1221;
              throw r24;
            case 838:
              handler = 1221;
              r1[7] = r4;
              r25 = r23[22];
              r24 = r22[0];
              r23 = r22[1];
              r22 = r22[3];
              r23 = Reflect.apply(r25, r18, [r24, r23, r22]);
              r1[8] = r13;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 892:
              handler = 1221;
              r22 = r1[4];
              r23 = r1[5];
              r1[7] = r5;
              r23 = r23[3];
              r23 = r23.default;
              r24 = r23.fs;
              r23 = r24.hash;
              r22 = r22[1];
              r23 = Reflect.apply(r23, r24, [r22, r15]);
              r1[8] = r14;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 961:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 980:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 989:
              handler = 1221;
              if (r3 === r5) { block = 1080; continue; }
              if (r3 === r4) { block = 1061; continue; }
              r22 = r1[4];
              r23 = r1[5];
              r23 = r23[3];
              r23 = r23.default;
              r24 = r23.fs;
              r23 = r24.exists;
              r22 = r22[1];
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1061:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1080:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1089:
              handler = 1221;
              if (r3 === r5) { block = 1212; continue; }
              if (r3 === r4) { block = 1193; continue; }
              r1[5] = r16;
              r22 = H.scope(null);
              r1[4] = r22;
              r22[3] = r18;
              r23 = r1[0];
              r22[0] = r23;
              r23 = r1[1];
              r22[1] = r23;
              r23 = r1[2];
              r22[2] = r23;
              r23 = r1[3];
              if (!(r23 === r18)) { block = 1150; continue; }
              r23 = r17;
            case 1150:
              handler = 1221;
              r22[3] = r23;
              r22[4] = r18;
              r22[5] = r18;
              r22[6] = r18;
              r22[7] = r18;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r22 = {value: void 0, done: false};
              return r22;
            case 1193:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1212:
              handler = 1221;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1221:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[6] = r22;
              r22 = r1[7];
              if (r19 === r22) { block = 1273; continue; }
              if (r5 === r22) { block = 1264; continue; }
              if (r4 === r22) { block = 1255; continue; }
              r1[8] = r20;
              block = 83; continue;
            case 1255:
              handler = -1;
              r1[8] = r21;
              block = 83; continue;
            case 1264:
              handler = -1;
              r1[8] = r7;
              block = 83; continue;
            case 1273:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1282:
              handler = -1;
              if (r3 === r5) { block = 1314; continue; }
              if (r3 === r4) { block = 1302; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1302:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1314:
              handler = -1;
              throw r0;
            case 1316:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31288 · ?anon_0_
  function make31288(env) {
    return H.capture(function fn31288(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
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
              if (r0 === r4) { block = 497; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = "/";
              r10 = void 0;
              r9 = env.p;
              r8 = "";
              if (r14 === r7) { block = 463; continue; }
            case 59:
              handler = 428;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 154; continue; }
              if (r5 === r14) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 95; continue; }
              r1[6] = r13;
              block = 242; continue;
            case 95:
              handler = 428;
              r1[6] = r13;
              r14 = r1[1];
              H.close(r14, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 125:
              handler = 428;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 134:
              handler = 428;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 154:
              handler = 428;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 400; continue; }
              r1[4] = r9;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r10;
              r15[1] = r10;
              r14 = r16.split;
              r17 = Reflect.apply(r14, r16, [r11]);
              r16 = r17.filter;
              r14 = H.globalValue("Boolean");
              r14 = Reflect.apply(r16, r17, [r14]);
              r15[0] = r8;
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 242:
              handler = 428;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[1] = r14;
              if (r14 === r10) { block = 381; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r1[6] = r5;
              r14[1] = r16;
              r17 = r14[0];
              r18 = r14[1];
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r11, [r18]);
              r16 = r17 + r16;
              r14[0] = r16;
              r15 = r15[3];
              r15 = r15.default;
              r16 = r15.fs;
              r15 = r16.mkdir;
              r14 = r14[0];
              r16 = Reflect.apply(r15, r16, [r14]);
              r15 = r16.catch;
              r14 = make36304(r10);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 381:
              handler = 428;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 400:
              handler = 428;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 419:
              handler = 428;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 428:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 454; continue; }
              r1[7] = r5;
              block = 59; continue;
            case 454:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 463:
              handler = -1;
              if (r3 === r5) { block = 495; continue; }
              if (r3 === r4) { block = 483; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 483:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 495:
              handler = -1;
              throw r0;
            case 497:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31289 · ?anon_0_
  function make31289(env) {
    return H.capture(function fn31289(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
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
              if (r0 === r4) { block = 2384; continue; }
              r0 = arg2;
              r3 = arg1;
              r29 = r2;
              r7 = 3;
              r28 = 5;
              r27 = 0;
              r26 = void 0;
              r5 = 1;
              r25 = "idle";
              r24 = env.p;
              r23 = globalThis;
              r22 = "update.error.assetsHttp";
              r21 = "/assets";
              r20 = "";
              r19 = 4;
              r18 = null;
              r17 = "update.error.assetsFormat";
              r16 = "/";
              r15 = 6;
              r14 = "update.error.assetHttp";
              r13 = 7;
              r12 = 8;
              r11 = "update.error.assetSize";
              r10 = "sha256";
              r9 = 9;
              r8 = "update.error.assetSha";
              if (r29 === r7) { block = 2350; continue; }
            case 113:
              handler = 2315;
              r2 = r4;
              r1[11] = r4;
              r29 = r1[10];
              if (r27 === r29) { block = 2137; continue; }
              if (r5 === r29) { block = 1932; continue; }
              if (r4 === r29) { block = 1751; continue; }
              if (r7 === r29) { block = 1530; continue; }
              if (r19 === r29) { block = 1004; continue; }
              if (r28 === r29) { block = 984; continue; }
              if (r15 === r29) { block = 747; continue; }
              if (r13 === r29) { block = 621; continue; }
              if (r12 === r29) { block = 357; continue; }
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 318; continue; }
              r29 = r1[6];
              r30 = r1[7];
              r29[18] = r0;
              r31 = r30[9];
              r30 = r29[18];
              r30 = Reflect.apply(r31, r26, [r30]);
              r29 = r29[12];
              r29 = Reflect.apply(r31, r26, [r29]);
              if (!(r30 === r29)) { block = 245; continue; }
              r1[9] = r27;
              block = 1044; continue;
            case 245:
              handler = 2315;
              r32 = r1[6];
              r29 = r1[7];
              r31 = H.globalValue("Error");
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[5];
              r29 = Reflect.apply(r30, r26, [r29]);
              r30 = r29.t;
              r29 = {path: null};
              r32 = r32[10];
              r29.path = r32;
              r39 = Reflect.apply(r30, r26, [r8, r29]);
              r30 = void 0;
              r40 = r30;
              r29 = Reflect.construct(r31, [r39]);
              r29 = H.isObject(r29) ? r29 : r30;
              throw r29;
            case 318:
              handler = 2315;
              r1[9] = r27;
              r29 = r1[3];
              H.close(r29, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 348:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 357:
              handler = 2315;
              if (r3 === r5) { block = 612; continue; }
              if (r3 === r4) { block = 582; continue; }
              r29 = r1[6];
              r29[16] = r0;
              r31 = H.globalValue("Number");
              r30 = r29[16];
              r32 = r30 == r18;
              r29 = void 0;
              if (r32) { block = 403; continue; }
              r29 = r30.size;
            case 403:
              handler = 2315;
              r1[5] = r29;
              if (!(r29 == r18)) { block = 415; continue; }
              r1[5] = r27;
            case 415:
              handler = 2315;
              r29 = r1[6];
              r30 = r1[5];
              r30 = Reflect.apply(r31, r26, [r30]);
              r29[17] = r30;
              r30 = r29[17];
              r29 = r29[11];
              if (!(r30 === r29)) { block = 509; continue; }
              r29 = r1[6];
              r30 = r1[7];
              r30 = r30[3];
              r30 = r30.default;
              r31 = r30.fs;
              r30 = r31.hash;
              r29 = r29[13];
              r30 = Reflect.apply(r30, r31, [r29, r10]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 509:
              handler = 2315;
              r32 = r1[6];
              r29 = r1[7];
              r31 = H.globalValue("Error");
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[5];
              r29 = Reflect.apply(r30, r26, [r29]);
              r30 = r29.t;
              r29 = {path: null};
              r32 = r32[10];
              r29.path = r32;
              r39 = Reflect.apply(r30, r26, [r11, r29]);
              r30 = void 0;
              r40 = r30;
              r29 = Reflect.construct(r31, [r39]);
              r29 = H.isObject(r29) ? r29 : r30;
              throw r29;
            case 582:
              handler = 2315;
              r1[9] = r27;
              r29 = r1[3];
              H.close(r29, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 612:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 621:
              handler = 2315;
              if (r3 === r5) { block = 738; continue; }
              if (r3 === r4) { block = 708; continue; }
              r29 = r1[6];
              r30 = r1[7];
              r30 = r30[3];
              r30 = r30.default;
              r31 = r30.fs;
              r30 = r31.stat;
              r29 = r29[13];
              r31 = Reflect.apply(r30, r31, [r29]);
              r30 = r31.catch;
              r29 = make36306(r26);
              r30 = Reflect.apply(r30, r31, [r29]);
              r1[10] = r12;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 708:
              handler = 2315;
              r1[9] = r27;
              r29 = r1[3];
              H.close(r29, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 738:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 747:
              handler = 2315;
              if (r3 === r5) { block = 975; continue; }
              if (r3 === r4) { block = 945; continue; }
              r29 = r1[6];
              r30 = r1[7];
              r32 = r30[0];
              r31 = r30[1];
              r31 = r31[4];
              r31 = Reflect.apply(r32, r26, [r31]);
              r34 = r31.validateUpdateUrl;
              r35 = H.globalValue("URL");
              r32 = r29[10];
              r31 = r29[0];
              r31 = r31.assetQuerySuffix;
              r39 = r32 + r31;
              r31 = r29[0];
              r38 = r31.assetBaseUrl;
              r32 = void 0;
              r40 = r32;
              r31 = Reflect.construct(r35, [r39, r38]);
              r32 = H.isObject(r31) ? r31 : r32;
              r31 = r32.toString;
              r33 = Reflect.apply(r31, r32, []);
              r31 = r29[0];
              r32 = r31.assetBaseUrl;
              r35 = r30[0];
              r31 = r30[1];
              r31 = r31[5];
              r31 = Reflect.apply(r35, r26, [r31]);
              r31 = r31.t;
              r31 = Reflect.apply(r34, r26, [r33, r32, r31]);
              r29[15] = r31;
              r32 = r30[11];
              r39 = r29[15];
              r38 = r29[13];
              r36 = r29[2];
              r40 = void 0;
              r37 = r14;
              r30 = Reflect.apply(r32, r40, [r39, r38, r37, r36]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 945:
              handler = 2315;
              r1[9] = r27;
              r29 = r1[3];
              H.close(r29, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 975:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 984:
              handler = 2315;
              r29 = r1[8];
              r6 = r29;
              r1[9] = r27;
              r30 = r1[3];
              H.close(r30, true);
              throw r29;
            case 1004:
              handler = 2315;
              if (r3 === r5) { block = 1521; continue; }
              if (r3 === r4) { block = 1502; continue; }
              r29 = r1[6];
              r29 = r29[6];
              r1[4] = r29;
              r30 = r29;
              r29 = H.begin(r30);
              r1[4] = r30;
              r1[3] = r29;
            case 1044:
              handler = 2315;
              r30 = r1[4];
              r29 = r1[3];
              step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
              r1[3] = r29;
              if (r29 === r26) { block = 1483; continue; }
              r29 = r1[6];
              r1[9] = r5;
              r29[8] = r30;
              r30 = r29[8];
              r29[9] = r30;
              r30 = r29[9];
              r30 = r30.path;
              r29[10] = r30;
              r30 = r29[9];
              r30 = r30.size;
              r29[11] = r30;
              r30 = r29[9];
              r30 = r30.sha256;
              r29[12] = r30;
              r29 = r29[10];
              if (!(typeof r29 === "string")) { block = 1429; continue; }
              r29 = r1[6];
              r30 = r29[10];
              if (!r30) { block = 1429; continue; }
              r30 = r29[10];
              r29 = r30.startsWith;
              r29 = Reflect.apply(r29, r30, [r16]);
              if (r29) { block = 1429; continue; }
              r29 = r1[6];
              r30 = r29[10];
              r29 = r30.split;
              r31 = Reflect.apply(r29, r30, [r16]);
              r30 = r31.some;
              r29 = make36305(r26);
              r29 = Reflect.apply(r30, r31, [r29]);
              if (r29) { block = 1429; continue; }
              r29 = r1[6];
              r31 = H.globalValue("Number");
              r30 = r31.isSafeInteger;
              r29 = r29[11];
              r29 = Reflect.apply(r30, r31, [r29]);
              if (!r29) { block = 1429; continue; }
              r29 = r1[6];
              r30 = r29[11];
              if (!(typeof r30 === "number")) { block = 1429; continue; }
              r29 = r29[11];
              if (r29 <= r27) { block = 1429; continue; }
              r29 = r1[6];
              r30 = r29[12];
              if (!(typeof r30 === "string")) { block = 1429; continue; }
              r31 = new RegExp("^[a-f0-9]{64}$", "i");
              r30 = r31.test;
              r29 = r29[12];
              r29 = Reflect.apply(r30, r31, [r29]);
              if (!r29) { block = 1429; continue; }
              r29 = r1[6];
              r30 = r1[7];
              r33 = r29[7];
              r32 = r29[10];
              r31 = H.globalValue("HermesInternal");
              r31 = r31.concat;
              r31 = Reflect.apply(r31, r20, [r33, r16, r32]);
              r29[13] = r31;
              r33 = r29[13];
              r32 = r33.slice;
              r34 = r29[13];
              r31 = r34.lastIndexOf;
              r31 = Reflect.apply(r31, r34, [r16]);
              r31 = Reflect.apply(r32, r33, [r27, r31]);
              r29[14] = r31;
              r30 = r30[26];
              r29 = r29[14];
              r30 = Reflect.apply(r30, r26, [r29]);
              r1[10] = r15;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1429:
              handler = 2315;
              r29 = r1[7];
              r31 = H.globalValue("Error");
              r30 = r29[0];
              r29 = r29[1];
              r29 = r29[5];
              r29 = Reflect.apply(r30, r26, [r29]);
              r29 = r29.t;
              r39 = Reflect.apply(r29, r26, [r17]);
              r30 = void 0;
              r40 = r30;
              r29 = Reflect.construct(r31, [r39]);
              r29 = H.isObject(r29) ? r29 : r30;
              throw r29;
            case 1483:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1502:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1521:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1530:
              handler = 2315;
              if (r3 === r5) { block = 1742; continue; }
              if (r3 === r4) { block = 1723; continue; }
              r29 = r1[6];
              r29[5] = r0;
              r31 = H.globalValue("Array");
              r30 = r31.isArray;
              r32 = r29[5];
              r33 = r32 == r18;
              r29 = void 0;
              if (r33) { block = 1582; continue; }
              r29 = r32.assets;
            case 1582:
              handler = 2315;
              r29 = Reflect.apply(r30, r31, [r29]);
              if (r29) { block = 1596; continue; }
              r30 = [];
              block = 1610; continue;
            case 1596:
              handler = 2315;
              r29 = r1[6];
              r29 = r29[5];
              r30 = r29.assets;
            case 1610:
              handler = 2315;
              r29 = r1[6];
              r29[6] = r30;
              r29 = r29[6];
              r29 = r29.length;
              if (r29 === r27) { block = 1704; continue; }
              r29 = r1[6];
              r30 = r1[7];
              r32 = r29[1];
              r31 = H.globalValue("HermesInternal");
              r31 = r31.concat;
              r31 = Reflect.apply(r31, r20, [r32, r21]);
              r29[7] = r31;
              r30 = r30[26];
              r29 = r29[7];
              r30 = Reflect.apply(r30, r26, [r29]);
              r1[10] = r19;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1704:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1723:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1742:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1751:
              handler = 2315;
              if (r3 === r5) { block = 1923; continue; }
              if (r3 === r4) { block = 1904; continue; }
              r29 = r1[6];
              r29[4] = r0;
              r29 = r29[4];
              r30 = r29.ok;
              r29 = r1[6];
              if (r30) { block = 1863; continue; }
              r30 = r1[7];
              r32 = H.globalValue("Error");
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[5];
              r30 = Reflect.apply(r31, r26, [r30]);
              r31 = r30.t;
              r30 = {status: null};
              r33 = r29[4];
              r33 = r33.status;
              r30.status = r33;
              r39 = Reflect.apply(r31, r26, [r22, r30]);
              r31 = void 0;
              r40 = r31;
              r30 = Reflect.construct(r32, [r39]);
              r30 = H.isObject(r30) ? r30 : r31;
              throw r30;
            case 1863:
              handler = 2315;
              r30 = r29[4];
              r29 = r30.json;
              r30 = Reflect.apply(r29, r30, []);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1904:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 1923:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1932:
              handler = 2315;
              if (r3 === r5) { block = 2128; continue; }
              if (r3 === r4) { block = 2109; continue; }
              r29 = r1[6];
              r29 = r29[0];
              r29 = r29.assetsManifestUrl;
              if (!r29) { block = 1980; continue; }
              r29 = r1[6];
              r29 = r29[0];
              r29 = r29.assetBaseUrl;
              if (r29) { block = 1999; continue; }
            case 1980:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1999:
              handler = 2315;
              r29 = r1[6];
              r30 = r1[7];
              r31 = {headers: null, priority: null};
              r32 = {accept: "application/json"};
              r31.headers = r32;
              r32 = r29[2];
              r31.priority = r32;
              r29[3] = r31;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[6];
              r30 = Reflect.apply(r31, r26, [r30]);
              r31 = r30.requestWithTimeout;
              r30 = r29[0];
              r30 = r30.assetsManifestUrl;
              r29 = r29[3];
              r30 = Reflect.apply(r31, r26, [r30, r29]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 2109:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 2128:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2137:
              handler = 2315;
              if (r3 === r5) { block = 2306; continue; }
              if (r3 === r4) { block = 2287; continue; }
              r1[7] = r24;
              r29 = H.scope(null);
              r1[6] = r29;
              r29[2] = r26;
              r30 = r1[0];
              r29[0] = r30;
              r30 = r1[1];
              r29[1] = r30;
              r30 = r1[2];
              if (!(r30 === r26)) { block = 2196; continue; }
              r30 = r25;
            case 2196:
              handler = 2315;
              r29[2] = r30;
              r29[3] = r26;
              r29[4] = r26;
              r29[5] = r26;
              r29[6] = r26;
              r29[7] = r26;
              r29[8] = r26;
              r29[9] = r26;
              r29[10] = r26;
              r29[11] = r26;
              r29[12] = r26;
              r29[13] = r26;
              r29[14] = r26;
              r29[15] = r26;
              r29[16] = r26;
              r29[17] = r26;
              r29[18] = r26;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r29 = {value: void 0, done: false};
              return r29;
            case 2287:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r29 = {value: null, done: true};
              r29.value = r0;
              return r29;
            case 2306:
              handler = 2315;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2315:
              handler = -1;
              r29 = caught;
              r6 = r29;
              r1[8] = r29;
              r29 = r1[9];
              if (r27 === r29) { block = 2341; continue; }
              r1[10] = r28;
              block = 113; continue;
            case 2341:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 2350:
              handler = -1;
              if (r3 === r5) { block = 2382; continue; }
              if (r3 === r4) { block = 2370; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2370:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2382:
              handler = -1;
              throw r0;
            case 2384:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r39 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r39);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31290 · ?anon_0_
  function make31290(env) {
    return H.capture(function fn31290(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 1006; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 969; continue; }
              handler = 958;
              r2 = r4;
              r1[5] = r4;
              r8 = r1[4];
              r12 = 0;
              if (r12 === r8) { block = 640; continue; }
              r5 = 1;
              if (r5 === r8) { block = 564; continue; }
              if (r4 === r8) { block = 450; continue; }
              if (r6 === r8) { block = 284; continue; }
              r7 = 4;
              if (r7 === r8) { block = 167; continue; }
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r7 = r1[2];
              r8 = r7[4];
              r8 = r8 + r5;
              r7[4] = r8;
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.length;
              if (r8 < r7) { block = 342; continue; }
              block = 323; continue;
            case 139:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 158:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 167:
              handler = 958;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[5] = r0;
              r8 = r8[3];
              r8 = r8.default;
              r11 = r8.fs;
              r10 = r11.appendFile;
              r9 = r7[1];
              r8 = r7[5];
              r7 = "base64";
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r7 = 5;
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 256:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 275:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 284:
              handler = 958;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 422; continue; }
              r7 = r1[2];
              r7[4] = r5;
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.length;
              if (r8 < r7) { block = 342; continue; }
            case 323:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 342:
              handler = 958;
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.readFile;
              r8 = r7[0];
              r7 = r7[4];
              r8 = r8[r7];
              r7 = "base64";
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = 4;
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 422:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 441:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 450:
              handler = 958;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 536; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[3] = r0;
              r8 = r8[3];
              r8 = r8.default;
              r11 = r8.fs;
              r10 = r11.writeFile;
              r9 = r7[1];
              r8 = r7[3];
              r7 = "base64";
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 536:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 555:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 564:
              handler = 958;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 612; continue; }
              r5 = r1[2];
              r5[2] = r0;
              r7 = r5[2];
              r5 = null;
              if (r7 === r5) { block = 750; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 612:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 631:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 640:
              handler = 958;
              r7 = 1;
              if (r3 === r7) { block = 949; continue; }
              if (r3 === r4) { block = 930; continue; }
              r5 = env.p;
              r1[3] = r5;
              r8 = H.scope(null);
              r1[2] = r8;
              r11 = r1[0];
              r8[0] = r11;
              r10 = r1[1];
              r8[1] = r10;
              r9 = void 0;
              r8[2] = r9;
              r8[3] = r9;
              r8[4] = r9;
              r8[5] = r9;
              r8 = r11.length;
              if (r8 === r12) { block = 874; continue; }
              r12 = r5[0];
              r8 = r5[1];
              r13 = r8[8];
              r13 = Reflect.apply(r12, r9, [r13]);
              r13 = r13.canConcatParts;
              r13 = Reflect.apply(r13, r9, []);
              if (r13) { block = 826; continue; }
            case 750:
              handler = 958;
              r13 = r1[2];
              r14 = r1[3];
              r14 = r14[3];
              r14 = r14.default;
              r16 = r14.fs;
              r15 = r16.readFile;
              r13 = r13[0];
              r14 = r13[0];
              r13 = "base64";
              r14 = Reflect.apply(r15, r16, [r14, r13]);
              r1[4] = r4;
              r13 = 1;
              r2 = r13;
              r1[5] = r13;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 826:
              handler = 958;
              r8 = r8[8];
              r8 = Reflect.apply(r12, r9, [r8]);
              r8 = r8.concatParts;
              r8 = Reflect.apply(r8, r9, [r11, r10]);
              r1[4] = r7;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 874:
              handler = 958;
              r7 = globalThis;
              r8 = H.globalValue("Error");
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[5];
              r5 = Reflect.apply(r7, r9, [r5]);
              r7 = r5.t;
              r5 = "update.error.bundleNoUrl";
              r19 = Reflect.apply(r7, r9, [r5]);
              r7 = void 0;
              r20 = r7;
              r5 = Reflect.construct(r8, [r19]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 930:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 949:
              handler = 958;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 958:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 969:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1004; continue; }
              if (r3 === r4) { block = 992; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 992:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1004:
              handler = -1;
              throw r0;
            case 1006:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31291 · ?anon_0_
  function make31291(env) {
    return H.capture(function fn31291(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 684; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = "idle";
              r11 = env.p;
              r10 = globalThis;
              r9 = "update.error.fullMissing";
              r8 = null;
              if (r15 === r7) { block = 650; continue; }
            case 61:
              handler = 615;
              r2 = r4;
              r1[8] = r4;
              r15 = r1[7];
              if (r14 === r15) { block = 487; continue; }
              if (r5 === r15) { block = 203; continue; }
              if (r4 === r15) { block = 150; continue; }
              if (r3 === r5) { block = 141; continue; }
              if (r3 === r4) { block = 118; continue; }
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 118:
              handler = 615;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 141:
              handler = 615;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 150:
              handler = 615;
              r15 = r1[3];
              r16 = r1[5];
              r6 = r16;
              r1[6] = r14;
              r15[4] = r16;
              r16 = r15[7];
              r16 = r16 + r5;
              r15[7] = r16;
              r16 = r15[7];
              r15 = r15[3];
              r15 = r15.length;
              if (r16 < r15) { block = 365; continue; }
              block = 280; continue;
            case 203:
              handler = 615;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 459; continue; }
              r15 = r1[3];
              r16 = r1[4];
              r17 = r16[34];
              r16 = r15[0];
              r16 = Reflect.apply(r17, r13, [r16]);
              r15[3] = r16;
              r15[4] = r8;
              r15[5] = r14;
              r16 = make36307(r15);
              r15[6] = r16;
              r15[7] = r14;
              r16 = r15[7];
              r15 = r15[3];
              r15 = r15.length;
              if (r16 < r15) { block = 365; continue; }
            case 280:
              handler = 615;
              r15 = r1[3];
              r16 = r15[4];
              r15 = H.globalValue("Error");
              r15 = r16 instanceof r15;
              if (r15) { block = 355; continue; }
              r15 = r1[4];
              r17 = H.globalValue("Error");
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.t;
              r26 = Reflect.apply(r15, r13, [r9]);
              r16 = void 0;
              r27 = r16;
              r15 = Reflect.construct(r17, [r26]);
              r15 = H.isObject(r15) ? r15 : r16;
              block = 363; continue;
            case 355:
              handler = 615;
              r16 = r1[3];
              r15 = r16[4];
            case 363:
              handler = 615;
              throw r15;
            case 365:
              handler = 615;
              r15 = r1[3];
              r16 = r1[4];
              r1[6] = r5;
              r20 = r16[35];
              r26 = r15[0];
              r17 = r15[3];
              r16 = r15[7];
              r25 = r17[r16];
              r24 = r15[6];
              r16 = {fresh: null};
              r21 = r15[7];
              r21 = r21 > r14;
              r16.fresh = r21;
              r22 = r15[2];
              r27 = void 0;
              r23 = r16;
              r16 = Reflect.apply(r20, r27, [r26, r25, r24, r23, r22]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 459:
              handler = 615;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 478:
              handler = 615;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 487:
              handler = 615;
              if (r3 === r5) { block = 606; continue; }
              if (r3 === r4) { block = 587; continue; }
              r1[4] = r11;
              r15 = H.scope(null);
              r1[3] = r15;
              r15[2] = r13;
              r16 = r1[0];
              r15[0] = r16;
              r16 = r1[1];
              r15[1] = r16;
              r16 = r1[2];
              if (!(r16 === r13)) { block = 540; continue; }
              r16 = r12;
            case 540:
              handler = 615;
              r15[2] = r16;
              r15[3] = r13;
              r15[4] = r13;
              r15[5] = r13;
              r15[6] = r13;
              r15[7] = r13;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: void 0, done: false};
              return r15;
            case 587:
              handler = 615;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 606:
              handler = 615;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 615:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[5] = r15;
              r15 = r1[6];
              if (r14 === r15) { block = 641; continue; }
              r1[7] = r4;
              block = 61; continue;
            case 641:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 650:
              handler = -1;
              if (r3 === r5) { block = 682; continue; }
              if (r3 === r4) { block = 670; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 670:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 682:
              handler = -1;
              throw r0;
            case 684:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31292 · ?anon_0_
  function make31292(env) {
    return H.capture(function fn31292(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64;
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
              if (r0 === r4) { block = 3291; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r42 = 4;
              r41 = 14;
              r40 = 17;
              r5 = 1;
              r39 = 0;
              r38 = void 0;
              r37 = 18;
              r36 = "idle";
              r35 = env.p;
              r34 = globalThis;
              r33 = ".apk";
              r32 = "/dsh-update-";
              r31 = "";
              r30 = "-parts";
              r29 = "update.error.fullMissing";
              r28 = 6;
              r27 = 5;
              r26 = 7;
              r25 = 8;
              r24 = "update.progress.apkStart";
              r23 = null;
              r22 = "update.error.fullManifestMismatch";
              r21 = 10;
              r20 = "sha256";
              r19 = 9;
              r18 = 15;
              r17 = 16;
              r16 = 19;
              r15 = 11;
              r14 = "update.progress.apkChunks";
              r13 = 12;
              r12 = "update.progress.apkCacheCheck";
              r11 = "update.progress.apkIntegrating";
              r10 = 13;
              r9 = "update.error.fullSha";
              r8 = "update.progress.apkVerified";
              if (r6 === r7) { block = 3257; continue; }
            case 163:
              handler = 3190;
              r2 = r4;
              r1[9] = r4;
              r6 = r1[8];
              switch (r6) {
                case 0: block = 2869; break;
                case 1: block = 2517; break;
                case 2: block = 2349; break;
                case 3: block = 2303; break;
                case 4: block = 2297; break;
                case 5: block = 2057; break;
                case 6: block = 2008; break;
                case 7: block = 1746; break;
                case 8: block = 1645; break;
                case 9: block = 1346; break;
                case 10: block = 872; break;
                case 11: block = 695; break;
                case 12: block = 545; break;
                case 13: block = 492; break;
                case 14: block = 434; break;
                case 15: block = 388; break;
                case 16: block = 349; break;
                case 17: block = 340; break;
                case 18: block = 192; break;
                default: block = 3062;
              }
              continue;
            case 192:
              handler = 3190;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 312; continue; }
              r6 = r1[5];
              r46 = r6[2];
              r6 = r6[1];
              r45 = r6.fileSize;
              if (r45) { block = 227; continue; }
              r45 = r5;
            case 227:
              handler = 3190;
              r6 = r1[5];
              r6 = r6[1];
              r44 = r6.fileSize;
              if (r44) { block = 247; continue; }
              r44 = r5;
            case 247:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r47 = r43[0];
              r43 = r43[1];
              r43 = r43[5];
              r43 = Reflect.apply(r47, r38, [r43]);
              r43 = r43.t;
              r43 = Reflect.apply(r43, r38, [r8]);
              r43 = Reflect.apply(r46, r38, [r45, r44, r43]);
              r43 = r6[5];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r43;
              return r6;
            case 312:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 331:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 340:
              handler = 3190;
              r1[7] = r39;
              block = 3074; continue;
            case 349:
              handler = 3190;
              if (r3 === r5) { block = 379; continue; }
              if (!(r3 === r4)) { block = 1418; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 379:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 388:
              handler = 3190;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 402; continue; }
              r1[7] = r39;
              block = 438; continue;
            case 402:
              handler = 3190;
              r1[7] = r39;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 425:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 434:
              handler = 3190;
              r1[7] = r39;
            case 438:
              handler = 3190;
              r6 = r1[6];
              r44 = H.globalValue("Error");
              r43 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r43, r38, [r6]);
              r6 = r6.t;
              r56 = Reflect.apply(r6, r38, [r9]);
              r43 = void 0;
              r57 = r43;
              r6 = Reflect.construct(r44, [r56]);
              r6 = H.isObject(r6) ? r6 : r43;
              throw r6;
            case 492:
              handler = 3190;
              if (r3 === r5) { block = 536; continue; }
              if (r3 === r4) { block = 517; continue; }
              r43 = r1[5];
              r6 = r43[9];
              r43[7] = r6;
              block = 1653; continue;
            case 517:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 536:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 545:
              handler = 3190;
              if (r3 === r5) { block = 686; continue; }
              if (r3 === r4) { block = 667; continue; }
              r6 = r1[5];
              r43 = r1[6];
              r47 = r6[2];
              r44 = r6[8];
              r46 = r44.fileSize;
              r44 = r6[8];
              r45 = r44.fileSize;
              r48 = r43[0];
              r44 = r43[1];
              r44 = r44[5];
              r44 = Reflect.apply(r48, r38, [r44]);
              r44 = r44.t;
              r44 = Reflect.apply(r44, r38, [r11]);
              r44 = Reflect.apply(r47, r38, [r46, r45, r44]);
              r44 = r43[30];
              r43 = r6[10];
              r6 = r6[5];
              r43 = Reflect.apply(r44, r38, [r43, r6]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 667:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 686:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 695:
              handler = 3190;
              if (r3 === r5) { block = 863; continue; }
              if (r3 === r4) { block = 844; continue; }
              if (!r0) { block = 803; continue; }
              r43 = r1[5];
              r6 = r1[6];
              r45 = r43[10];
              r44 = r43[13];
              r46 = r6[0];
              r6 = r6[1];
              r6 = r6[9];
              r6 = Reflect.apply(r46, r38, [r6]);
              r46 = r6.chunkCachePath;
              r6 = r43[14];
              r6 = r6.sha256;
              r6 = Reflect.apply(r46, r38, [r6]);
              r45[r44] = r6;
              r44 = r43[11];
              r6 = r43[14];
              r6 = r6.size;
              r6 = r44 + r6;
              r43[11] = r6;
              r6 = r43[12];
              r6 = r6 + r5;
              r43[12] = r6;
            case 803:
              handler = 3190;
              r6 = r1[5];
              r43 = r6[13];
              r43 = r43 + r5;
              r6[13] = r43;
              r43 = r6[13];
              r6 = r6[9];
              r6 = r6.length;
              if (r43 < r6) { block = 1219; continue; }
              block = 1008; continue;
            case 844:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 863:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 872:
              handler = 3190;
              if (r3 === r5) { block = 1337; continue; }
              if (r3 === r4) { block = 1318; continue; }
              r6 = r1[5];
              r43 = r1[6];
              r45 = r6[2];
              r44 = r6[8];
              r44 = r44.fileSize;
              r46 = r43[0];
              r43 = r43[1];
              r43 = r43[5];
              r43 = Reflect.apply(r46, r38, [r43]);
              r43 = r43.t;
              r43 = Reflect.apply(r43, r38, [r12]);
              r43 = Reflect.apply(r45, r38, [r39, r44, r43]);
              r45 = H.globalValue("Array");
              r43 = r6[9];
              r56 = r43.length;
              r44 = void 0;
              r57 = r44;
              r43 = Reflect.construct(r45, [r56]);
              r43 = H.isObject(r43) ? r43 : r44;
              r6[10] = r43;
              r6[11] = r39;
              r6[12] = r39;
              r6[13] = r39;
              r43 = r6[13];
              r6 = r6[9];
              r6 = r6.length;
              if (r43 < r6) { block = 1219; continue; }
            case 1008:
              handler = 3190;
              r6 = r1[5];
              r48 = r1[6];
              r46 = r6[2];
              r45 = r6[11];
              r43 = r6[8];
              r44 = r43.fileSize;
              r47 = r48[0];
              r43 = r48[1];
              r43 = r43[5];
              r43 = Reflect.apply(r47, r38, [r43]);
              r47 = r43.t;
              r43 = {done: null, total: null};
              r49 = r6[12];
              r43.done = r49;
              r49 = r6[9];
              r49 = r49.length;
              r43.total = r49;
              r43 = Reflect.apply(r47, r38, [r14, r43]);
              r43 = Reflect.apply(r46, r38, [r45, r44, r43]);
              r6[15] = r39;
              r43 = make36310(r6);
              r43 = Reflect.apply(r43, r38, []);
              r6[16] = r43;
              r44 = H.globalValue("Promise");
              r43 = r44.all;
              r47 = H.globalValue("Array");
              r46 = r47.from;
              r45 = {length: null};
              r51 = H.globalValue("Math");
              r50 = r51.min;
              r49 = r48[4];
              r48 = r6[9];
              r48 = r48.length;
              r48 = Reflect.apply(r50, r51, [r49, r48]);
              r45.length = r48;
              r6 = make36311(r6);
              r6 = Reflect.apply(r46, r47, [r45, r6]);
              r43 = Reflect.apply(r43, r44, [r6]);
              r1[8] = r13;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 1219:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r45 = r6[9];
              r44 = r6[13];
              r44 = r45[r44];
              r6[14] = r44;
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[9];
              r43 = Reflect.apply(r44, r38, [r43]);
              r44 = r43.cachedChunkUsable;
              r43 = r6[14];
              r43 = r43.sha256;
              r6 = r6[14];
              r6 = r6.size;
              r43 = Reflect.apply(r44, r38, [r43, r6]);
              r1[8] = r15;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 1318:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1337:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1346:
              handler = 3190;
              if (r3 === r5) { block = 1636; continue; }
              if (r3 === r4) { block = 1617; continue; }
              r6 = r1[5];
              r43 = r1[6];
              r6[17] = r0;
              r44 = r43[9];
              r43 = r6[17];
              r43 = Reflect.apply(r44, r38, [r43]);
              r6 = r6[1];
              r6 = r6.checksumSha256;
              r6 = Reflect.apply(r44, r38, [r6]);
              if (!(r43 === r6)) { block = 1549; continue; }
              r6 = r1[5];
              r43 = r6[7];
              if (r43) { block = 1486; continue; }
            case 1418:
              handler = 3190;
              r43 = r1[5];
              r44 = r1[6];
              r1[7] = r42;
              r44 = r44[3];
              r44 = r44.default;
              r45 = r44.fs;
              r44 = r45.unlink;
              r43 = r43[6];
              r44 = Reflect.apply(r44, r45, [r43]);
              r1[8] = r16;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r43 = {value: null, done: false};
              r43.value = r44;
              return r43;
            case 1486:
              handler = 3190;
              r43 = r1[6];
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[9];
              r43 = Reflect.apply(r44, r38, [r43]);
              r43 = r43.pruneChunkCache;
              r6 = r6[7];
              r43 = Reflect.apply(r43, r38, [r6]);
              r1[8] = r17;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 1549:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r1[7] = r7;
              r43 = r43[3];
              r43 = r43.default;
              r44 = r43.fs;
              r43 = r44.unlink;
              r6 = r6[5];
              r43 = Reflect.apply(r43, r44, [r6]);
              r1[8] = r18;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 1617:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1636:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1645:
              handler = 3190;
              if (r3 === r5) { block = 1737; continue; }
              if (r3 === r4) { block = 1718; continue; }
            case 1653:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r43 = r43[3];
              r43 = r43.default;
              r44 = r43.fs;
              r43 = r44.hash;
              r6 = r6[5];
              r43 = Reflect.apply(r43, r44, [r6, r20]);
              r1[8] = r19;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 1718:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1737:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1746:
              handler = 3190;
              if (r3 === r5) { block = 1999; continue; }
              if (r3 === r4) { block = 1980; continue; }
              r6 = r1[5];
              r6[8] = r0;
              r6 = r6[1];
              r6 = r6.fileSize;
              if (!(r6 > r39)) { block = 1810; continue; }
              r6 = r1[5];
              r43 = r6[8];
              r43 = r43.fileSize;
              r6 = r6[1];
              r6 = r6.fileSize;
              if (!(r43 === r6)) { block = 1926; continue; }
            case 1810:
              handler = 3190;
              r44 = r1[5];
              r6 = r1[6];
              r43 = r44[8];
              r43 = r43.chunks;
              r44[9] = r43;
              r43 = r6[3];
              r43 = r43.default;
              r44 = r43.fs;
              r43 = r44.mkdir;
              r45 = r6[0];
              r6 = r6[1];
              r6 = r6[9];
              r6 = Reflect.apply(r45, r38, [r6]);
              r6 = r6.chunkCacheDir;
              r6 = Reflect.apply(r6, r38, []);
              r44 = Reflect.apply(r43, r44, [r6]);
              r43 = r44.catch;
              r6 = make36309(r38);
              r43 = Reflect.apply(r43, r44, [r6]);
              r1[8] = r21;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 1926:
              handler = 3190;
              r6 = r1[6];
              r44 = H.globalValue("Error");
              r43 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r43, r38, [r6]);
              r6 = r6.t;
              r56 = Reflect.apply(r6, r38, [r22]);
              r43 = void 0;
              r57 = r43;
              r6 = Reflect.construct(r44, [r56]);
              r6 = H.isObject(r6) ? r6 : r43;
              throw r6;
            case 1980:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1999:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2008:
              handler = 3190;
              if (r3 === r5) { block = 2048; continue; }
              if (r3 === r4) { block = 2025; continue; }
              r1[7] = r39;
              block = 2370; continue;
            case 2025:
              handler = 3190;
              r1[7] = r39;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2048:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2057:
              handler = 3190;
              if (r3 === r5) { block = 2288; continue; }
              if (r3 === r4) { block = 2269; continue; }
              r6 = r1[5];
              r45 = r6[2];
              r6 = r6[1];
              r44 = r6.fileSize;
              if (r44) { block = 2094; continue; }
              r44 = 0;
            case 2094:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r46 = r43[0];
              r43 = r43[1];
              r43 = r43[5];
              r43 = Reflect.apply(r46, r38, [r43]);
              r43 = r43.t;
              r43 = Reflect.apply(r43, r38, [r24]);
              r43 = Reflect.apply(r45, r38, [r39, r44, r43]);
              r6[7] = r23;
              r6 = r6[1];
              r44 = r6.chunkManifestUrl;
              r6 = r1[5];
              r43 = r1[6];
              if (r44) { block = 2218; continue; }
              r49 = r43[39];
              r56 = r6[1];
              r55 = r6[5];
              r54 = r6[6];
              r53 = r6[2];
              r52 = r6[4];
              r57 = void 0;
              r45 = Reflect.apply(r49, r57, [r56, r55, r54, r53, r52]);
              r1[8] = r25;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2218:
              handler = 3190;
              r44 = r43[7];
              r43 = r6[1];
              r43 = r43.chunkManifestUrl;
              r6 = r6[4];
              r43 = Reflect.apply(r44, r38, [r43, r6]);
              r1[8] = r26;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 2269:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2288:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2297:
              handler = 3190;
              r1[7] = r39;
              block = 2370; continue;
            case 2303:
              handler = 3190;
              if (r3 === r5) { block = 2340; continue; }
              if (r3 === r4) { block = 2317; continue; }
              r1[7] = r39;
              block = 2353; continue;
            case 2317:
              handler = 3190;
              r1[7] = r39;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2340:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2349:
              handler = 3190;
              r1[7] = r39;
            case 2353:
              handler = 3190;
              r6 = r1[5];
              r6 = r6[3];
              r6 = r6.fresh;
              if (r6) { block = 2449; continue; }
            case 2370:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r43 = r43[3];
              r43 = r43.default;
              r44 = r43.fs;
              r43 = r44.mkdir;
              r6 = r6[6];
              r44 = Reflect.apply(r43, r44, [r6]);
              r43 = r44.catch;
              r6 = make36308(r38);
              r43 = Reflect.apply(r43, r44, [r6]);
              r1[8] = r27;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 2449:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r1[7] = r4;
              r43 = r43[3];
              r43 = r43.default;
              r44 = r43.fs;
              r43 = r44.unlink;
              r6 = r6[6];
              r43 = Reflect.apply(r43, r44, [r6]);
              r1[8] = r28;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 2517:
              handler = 3190;
              if (r3 === r5) { block = 2860; continue; }
              if (r3 === r4) { block = 2841; continue; }
              r6 = r1[5];
              r6 = r6[1];
              r6 = r6.downloadUrl;
              if (!r6) { block = 2589; continue; }
              r6 = r1[5];
              r44 = new RegExp("^[a-f0-9]{64}$", "i");
              r43 = r44.test;
              r6 = r6[1];
              r6 = r6.checksumSha256;
              r6 = Reflect.apply(r43, r44, [r6]);
              if (r6) { block = 2643; continue; }
            case 2589:
              handler = 3190;
              r6 = r1[6];
              r44 = H.globalValue("Error");
              r43 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r43, r38, [r6]);
              r6 = r6.t;
              r56 = Reflect.apply(r6, r38, [r29]);
              r43 = void 0;
              r57 = r43;
              r6 = Reflect.construct(r44, [r56]);
              r6 = H.isObject(r6) ? r6 : r43;
              throw r6;
            case 2643:
              handler = 3190;
              r43 = r1[5];
              r6 = r1[6];
              r44 = r6[3];
              r44 = r44.default;
              r44 = r44.fs;
              r44 = r44.dirs;
              r56 = r44.DocumentDir;
              r44 = r43[0];
              r54 = r44.buildNumber;
              r44 = H.globalValue("HermesInternal");
              r44 = r44.concat;
              r57 = r31;
              r55 = r32;
              r53 = r33;
              r44 = Reflect.apply(r44, r57, [r56, r55, r54, r53]);
              r43[5] = r44;
              r6 = r6[3];
              r6 = r6.default;
              r6 = r6.fs;
              r6 = r6.dirs;
              r56 = r6.DocumentDir;
              r6 = r43[0];
              r54 = r6.buildNumber;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r53 = r30;
              r6 = Reflect.apply(r6, r57, [r56, r55, r54, r53]);
              r43[6] = r6;
              r6 = r1[5];
              r43 = r1[6];
              r1[7] = r5;
              r43 = r43[3];
              r43 = r43.default;
              r44 = r43.fs;
              r43 = r44.unlink;
              r6 = r6[5];
              r43 = Reflect.apply(r43, r44, [r6]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 2841:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 2860:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2869:
              handler = 3190;
              if (r3 === r5) { block = 3053; continue; }
              if (r3 === r4) { block = 3034; continue; }
              r1[6] = r35;
              r6 = H.scope(r35);
              r1[5] = r6;
              r6[3] = r38;
              r6[4] = r38;
              r43 = r1[0];
              r6[0] = r43;
              r43 = r1[1];
              r6[1] = r43;
              r43 = r1[2];
              r6[2] = r43;
              r43 = r1[3];
              if (!(r43 === r38)) { block = 2940; continue; }
              r43 = {};
            case 2940:
              handler = 3190;
              r6[3] = r43;
              r43 = r1[4];
              if (!(r43 === r38)) { block = 2955; continue; }
              r43 = r36;
            case 2955:
              handler = 3190;
              r6[4] = r43;
              r6[5] = r38;
              r6[6] = r38;
              r6[7] = r38;
              r6[8] = r38;
              r6[9] = r38;
              r6[10] = r38;
              r6[11] = r38;
              r6[12] = r38;
              r6[13] = r38;
              r6[14] = r38;
              r6[15] = r38;
              r6[16] = r38;
              r6[17] = r38;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 3034:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 3053:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 3062:
              handler = 3190;
              if (r3 === r5) { block = 3181; continue; }
              if (r3 === r4) { block = 3158; continue; }
              r1[7] = r39;
            case 3074:
              handler = 3190;
              r6 = r1[5];
              r43 = r1[6];
              r44 = r43[0];
              r43 = r43[1];
              r43 = r43[10];
              r43 = Reflect.apply(r44, r38, [r43]);
              r44 = r43.rememberFullUpdateNotes;
              r43 = r6[0];
              r43 = r43.buildNumber;
              r6 = r6[0];
              r6 = r6.releaseNotes;
              r43 = Reflect.apply(r44, r38, [r43, r6]);
              r1[8] = r37;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r43;
              return r6;
            case 3158:
              handler = 3190;
              r1[7] = r39;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 3181:
              handler = 3190;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 3190:
              handler = -1;
              r6 = caught;
              r43 = r1[7];
              if (r39 === r43) { block = 3248; continue; }
              if (r5 === r43) { block = 3239; continue; }
              if (r4 === r43) { block = 3230; continue; }
              if (r7 === r43) { block = 3221; continue; }
              r1[8] = r40;
              block = 163; continue;
            case 3221:
              handler = -1;
              r1[8] = r41;
              block = 163; continue;
            case 3230:
              handler = -1;
              r1[8] = r42;
              block = 163; continue;
            case 3239:
              handler = -1;
              r1[8] = r4;
              block = 163; continue;
            case 3248:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 3257:
              handler = -1;
              if (r3 === r5) { block = 3289; continue; }
              if (r3 === r4) { block = 3277; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3277:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3289:
              handler = -1;
              throw r0;
            case 3291:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r56 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r56);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31293 · ?anon_0_
  function make31293(env) {
    return H.capture(function fn31293(arg1, arg2, arg3, arg4) {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1185; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 0;
              r19 = void 0;
              r5 = 1;
              r18 = "idle";
              r17 = env.p;
              r16 = "update.progress.apkStart";
              r15 = "update.error.fullHttp";
              r14 = 5;
              r13 = "range-unsupported";
              r12 = null;
              r11 = globalThis;
              r10 = 4;
              r9 = 6;
              r8 = "update.progress.apkDownloaded";
              if (r21 === r7) { block = 1151; continue; }
            case 84:
              handler = 1116;
              r2 = r4;
              r1[11] = r4;
              r21 = r1[10];
              if (r20 === r21) { block = 977; continue; }
              if (r5 === r21) { block = 693; continue; }
              if (r4 === r21) { block = 642; continue; }
              if (r7 === r21) { block = 519; continue; }
              if (r10 === r21) { block = 456; continue; }
              if (r14 === r21) { block = 341; continue; }
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 313; continue; }
              r21 = r1[6];
              r21[6] = r0;
              r23 = H.globalValue("Number");
              r22 = r21[6];
              r24 = r22 == r12;
              r21 = void 0;
              if (r24) { block = 183; continue; }
              r21 = r22.size;
            case 183:
              handler = 1116;
              r1[5] = r21;
              if (!(r21 == r12)) { block = 195; continue; }
              r1[5] = r20;
            case 195:
              handler = 1116;
              r21 = r1[6];
              r22 = r1[5];
              r22 = Reflect.apply(r23, r19, [r22]);
              r21[7] = r22;
              r24 = r21[3];
              r23 = r21[7];
              if (r23) { block = 231; continue; }
              r21 = r1[6];
              r23 = r21[5];
            case 231:
              handler = 1116;
              if (r23) { block = 236; continue; }
              r23 = 0;
            case 236:
              handler = 1116;
              r21 = r1[6];
              r22 = r21[7];
              if (r22) { block = 251; continue; }
              r22 = r21[5];
            case 251:
              handler = 1116;
              if (r22) { block = 256; continue; }
              r22 = 0;
            case 256:
              handler = 1116;
              r21 = r1[7];
              r25 = r21[0];
              r21 = r21[1];
              r21 = r21[5];
              r21 = Reflect.apply(r25, r19, [r21]);
              r21 = r21.t;
              r21 = Reflect.apply(r21, r19, [r8]);
              r21 = Reflect.apply(r24, r19, [r23, r22, r21]);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 313:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 332:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 341:
              handler = 1116;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 428; continue; }
              r21 = r1[6];
              r22 = r1[7];
              r22 = r22[3];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.stat;
              r21 = r21[1];
              r23 = Reflect.apply(r22, r23, [r21]);
              r22 = r23.catch;
              r21 = make36312(r19);
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 428:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 447:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 456:
              handler = 1116;
              if (r3 === r5) { block = 510; continue; }
              if (r3 === r4) { block = 487; continue; }
              r1[9] = r20;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 487:
              handler = 1116;
              r1[9] = r20;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 510:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 519:
              handler = 1116;
              if (r3 === r5) { block = 633; continue; }
              if (r3 === r4) { block = 610; continue; }
              r27 = r1[6];
              r21 = r1[7];
              r24 = r21[45];
              r23 = r27[2];
              r22 = r27[1];
              r26 = H.globalValue("Math");
              r25 = r26.ceil;
              r27 = r27[5];
              r21 = r21[37];
              r21 = r27 / r21;
              r21 = Reflect.apply(r25, r26, [r21]);
              r22 = Reflect.apply(r24, r19, [r23, r22, r21]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 610:
              handler = 1116;
              r1[9] = r20;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 633:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 642:
              handler = 1116;
              r21 = r1[6];
              r22 = r1[8];
              r6 = r22;
              r1[9] = r20;
              r21[8] = r22;
              r22 = r21[8];
              r23 = r22 == r12;
              r21 = void 0;
              if (r23) { block = 679; continue; }
              r21 = r22.code;
            case 679:
              handler = 1116;
              if (r21 === r13) { block = 767; continue; }
              r21 = r1[6];
              r21 = r21[8];
              throw r21;
            case 693:
              handler = 1116;
              if (r3 === r5) { block = 968; continue; }
              if (r3 === r4) { block = 949; continue; }
              r21 = r1[6];
              r22 = r21[0];
              r22 = r22.fileSize;
              r21[5] = r22;
              r21 = r21[5];
              if (!(r21 > r20)) { block = 767; continue; }
              r21 = r1[7];
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[8];
              r21 = Reflect.apply(r22, r19, [r21]);
              r21 = r21.canNativeDownload;
              r21 = Reflect.apply(r21, r19, []);
              if (r21) { block = 880; continue; }
            case 767:
              handler = 1116;
              r21 = r1[6];
              r25 = r21[3];
              r24 = r21[5];
              if (r24) { block = 784; continue; }
              r24 = 0;
            case 784:
              handler = 1116;
              r22 = r1[7];
              r26 = r22[0];
              r23 = r22[1];
              r23 = r23[5];
              r23 = Reflect.apply(r26, r19, [r23]);
              r23 = r23.t;
              r23 = Reflect.apply(r23, r19, [r16]);
              r23 = Reflect.apply(r25, r19, [r20, r24, r23]);
              r24 = r22[11];
              r22 = r21[0];
              r32 = r22.downloadUrl;
              r31 = r21[1];
              r29 = r21[4];
              r33 = void 0;
              r30 = r15;
              r22 = Reflect.apply(r24, r33, [r32, r31, r30, r29]);
              r1[10] = r14;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 880:
              handler = 1116;
              r21 = r1[6];
              r22 = r1[7];
              r1[9] = r5;
              r26 = r22[41];
              r32 = r21[0];
              r31 = r21[2];
              r30 = r21[5];
              r29 = r21[3];
              r28 = r21[4];
              r33 = void 0;
              r22 = Reflect.apply(r26, r33, [r32, r31, r30, r29, r28]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 949:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 968:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 977:
              handler = 1116;
              if (r3 === r5) { block = 1107; continue; }
              if (r3 === r4) { block = 1088; continue; }
              r1[7] = r17;
              r21 = H.scope(null);
              r1[6] = r21;
              r21[4] = r19;
              r22 = r1[0];
              r21[0] = r22;
              r22 = r1[1];
              r21[1] = r22;
              r22 = r1[2];
              r21[2] = r22;
              r22 = r1[3];
              r21[3] = r22;
              r22 = r1[4];
              if (!(r22 === r19)) { block = 1049; continue; }
              r22 = r18;
            case 1049:
              handler = 1116;
              r21[4] = r22;
              r21[5] = r19;
              r21[6] = r19;
              r21[7] = r19;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r21 = {value: void 0, done: false};
              return r21;
            case 1088:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1107:
              handler = 1116;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1116:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[8] = r21;
              r21 = r1[9];
              if (r20 === r21) { block = 1142; continue; }
              r1[10] = r4;
              block = 84; continue;
            case 1142:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1151:
              handler = -1;
              if (r3 === r5) { block = 1183; continue; }
              if (r3 === r4) { block = 1171; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1171:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1183:
              handler = -1;
              throw r0;
            case 1185:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31294 · ?anon_0_
  function make31294(env) {
    return H.capture(function fn31294(arg1, arg2, arg3, arg4) {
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
              if (r0 === r4) { block = 857; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 820; continue; }
              handler = 809;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r14 = 0;
              if (r14 === r7) { block = 637; continue; }
              r5 = 1;
              if (r5 === r7) { block = 434; continue; }
              if (r4 === r7) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (!(r3 === r4)) { block = 303; continue; }
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 103:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 112:
              handler = 809;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 406; continue; }
              r7 = r1[5];
              r8 = r1[6];
              r10 = r7[6];
              r9 = r7[9];
              r11 = r9.end;
              r9 = r7[9];
              r9 = r9.start;
              r9 = r11 - r9;
              r9 = r9 + r5;
              r9 = r10 + r9;
              r7[6] = r9;
              r13 = r7[3];
              r12 = r7[6];
              r11 = r7[2];
              r15 = r8[0];
              r9 = r8[1];
              r9 = r9[5];
              r10 = void 0;
              r9 = Reflect.apply(r15, r10, [r9]);
              r16 = r9.t;
              r15 = {done: 1, total: null};
              r9 = r7[5];
              r15.total = r9;
              r9 = "update.progress.apkChunks";
              r9 = Reflect.apply(r16, r10, [r9, r15]);
              r9 = Reflect.apply(r13, r10, [r12, r11, r9]);
              r7[10] = r5;
              r9 = make36315(r7);
              r9 = Reflect.apply(r9, r10, []);
              r7[11] = r9;
              r10 = globalThis;
              r12 = H.globalValue("Math");
              r11 = r12.min;
              r9 = r8[4];
              r8 = r7[5];
              r8 = r8 - r5;
              r8 = Reflect.apply(r11, r12, [r9, r8]);
              r7[12] = r8;
              r7 = r7[12];
              if (r7 > r14) { block = 322; continue; }
            case 303:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 322:
              handler = 809;
              r7 = r1[5];
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r12 = H.globalValue("Array");
              r11 = r12.from;
              r10 = {length: null};
              r13 = r7[12];
              r10.length = r13;
              r7 = make36316(r7);
              r7 = Reflect.apply(r11, r12, [r10, r7]);
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[7] = r6;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 406:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 425:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 434:
              handler = 809;
              if (r3 === r5) { block = 628; continue; }
              if (r3 === r4) { block = 609; continue; }
              r7 = r1[5];
              r8 = r1[6];
              r9 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.ceil;
              r12 = r7[2];
              r9 = r8[37];
              r9 = r12 / r9;
              r9 = Reflect.apply(r10, r11, [r9]);
              r7[5] = r9;
              r7[6] = r14;
              r9 = make36313(r7);
              r7[7] = r9;
              r9 = make36314(r7);
              r7[8] = r9;
              r9 = r7[8];
              r13 = void 0;
              r9 = Reflect.apply(r9, r13, [r14]);
              r7[9] = r9;
              r12 = r8[43];
              r8 = r7[0];
              r11 = r8.downloadUrl;
              r8 = r7[9];
              r20 = r8.start;
              r8 = r7[9];
              r19 = r8.end;
              r8 = r7[7];
              r18 = Reflect.apply(r8, r13, [r14]);
              r17 = r7[4];
              r22 = void 0;
              r21 = r11;
              r7 = Reflect.apply(r12, r22, [r21, r20, r19, r18, r17]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 609:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 628:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 637:
              handler = 809;
              r5 = 1;
              if (r3 === r5) { block = 800; continue; }
              if (r3 === r4) { block = 781; continue; }
              r7 = env.p;
              r1[6] = r7;
              r8 = H.scope(r7);
              r1[5] = r8;
              r7 = void 0;
              r8[4] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              r8[3] = r9;
              r9 = r1[4];
              if (!(r9 === r7)) { block = 722; continue; }
              r9 = "idle";
            case 722:
              handler = 809;
              r8[4] = r9;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r8[11] = r7;
              r8[12] = r7;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 781:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 800:
              handler = 809;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 809:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 820:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 855; continue; }
              if (r3 === r4) { block = 843; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 843:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 855:
              handler = -1;
              throw r0;
            case 857:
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

  // F31295 · ?anon_0_
  function make31295(env) {
    return H.capture(function fn31295(arg1, arg2, arg3, arg4) {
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
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1572; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r22 = 5;
              r21 = 8;
              r5 = 1;
              r20 = 0;
              r19 = void 0;
              r18 = "idle";
              r17 = env.p;
              r16 = 4;
              r15 = globalThis;
              r14 = null;
              r13 = 9;
              r12 = "range-unsupported";
              r11 = 7;
              r10 = 6;
              r9 = 206;
              r8 = "update.error.chunkSize";
              if (r23 === r7) { block = 1538; continue; }
            case 88:
              handler = 1477;
              r2 = r4;
              r1[12] = r4;
              r23 = r1[11];
              if (r20 === r23) { block = 1321; continue; }
              if (r5 === r23) { block = 1183; continue; }
              if (r4 === r23) { block = 882; continue; }
              if (r7 === r23) { block = 755; continue; }
              if (r16 === r23) { block = 541; continue; }
              if (r22 === r23) { block = 489; continue; }
              if (r10 === r23) { block = 301; continue; }
              if (r11 === r23) { block = 252; continue; }
              if (r21 === r23) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 170; continue; }
              r1[10] = r20;
              block = 206; continue;
            case 170:
              handler = 1477;
              r1[10] = r20;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 193:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 202:
              handler = 1477;
              r1[10] = r20;
            case 206:
              handler = 1477;
              r23 = r1[7];
              r24 = r23[8];
              r24 = r24 + r5;
              r23[8] = r24;
              r24 = r1[8];
              r27 = r23[8];
              r26 = r24[38];
              r25 = r23;
              r23 = r25;
              if (r27 <= r26) { block = 1066; continue; }
              block = 1001; continue;
            case 252:
              handler = 1477;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 269; continue; }
              r1[10] = r5;
              block = 493; continue;
            case 269:
              handler = 1477;
              r1[10] = r20;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 292:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 301:
              handler = 1477;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 457; continue; }
              r26 = r1[7];
              r26[11] = r0;
              r28 = H.globalValue("Number");
              r27 = r26[11];
              r29 = r27 == r14;
              r26 = void 0;
              if (r29) { block = 347; continue; }
              r26 = r27.size;
            case 347:
              handler = 1477;
              r1[6] = r26;
              if (!(r26 == r14)) { block = 359; continue; }
              r1[6] = r20;
            case 359:
              handler = 1477;
              r26 = r1[7];
              r27 = r1[6];
              r27 = Reflect.apply(r28, r19, [r27]);
              r26 = r26[5];
              if (!(r27 === r26)) { block = 403; continue; }
              r1[10] = r20;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 403:
              handler = 1477;
              r26 = r1[8];
              r28 = H.globalValue("Error");
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[5];
              r26 = Reflect.apply(r27, r19, [r26]);
              r26 = r26.t;
              r32 = Reflect.apply(r26, r19, [r8]);
              r27 = void 0;
              r33 = r27;
              r26 = Reflect.construct(r28, [r32]);
              r26 = H.isObject(r26) ? r26 : r27;
              throw r26;
            case 457:
              handler = 1477;
              r1[10] = r20;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 480:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 489:
              handler = 1477;
              r1[10] = r5;
            case 493:
              handler = 1477;
              r26 = r1[7];
              r27 = H.globalValue("Error");
              r28 = void 0;
              r33 = r28;
              r32 = r12;
              r27 = Reflect.construct(r27, [r32]);
              r27 = H.isObject(r27) ? r27 : r28;
              r26[10] = r27;
              r27 = r26[10];
              r27.code = r12;
              r26 = r26[10];
              throw r26;
            case 541:
              handler = 1477;
              if (r3 === r5) { block = 746; continue; }
              if (r3 === r4) { block = 723; continue; }
              r26 = r1[7];
              r26[9] = r0;
              r26 = r26[9];
              r26 = r26.status;
              if (!(r26 === r9)) { block = 655; continue; }
              r26 = r1[7];
              r27 = r1[8];
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.stat;
              r26 = r26[3];
              r28 = Reflect.apply(r27, r28, [r26]);
              r27 = r28.catch;
              r26 = make36319(r19);
              r27 = Reflect.apply(r27, r28, [r26]);
              r1[11] = r10;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 655:
              handler = 1477;
              r26 = r1[7];
              r27 = r1[8];
              r1[10] = r4;
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.unlink;
              r26 = r26[3];
              r27 = Reflect.apply(r27, r28, [r26]);
              r1[11] = r11;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 723:
              handler = 1477;
              r1[10] = r20;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 746:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 755:
              handler = 1477;
              r26 = r1[7];
              r27 = r1[9];
              r6 = r27;
              r1[10] = r20;
              r26[12] = r27;
              r27 = r26[12];
              r26[7] = r27;
              r27 = r26[12];
              r28 = r27 == r14;
              r26 = void 0;
              if (r28) { block = 800; continue; }
              r26 = r27.code;
            case 800:
              handler = 1477;
              if (r26 === r12) { block = 872; continue; }
              r26 = r1[7];
              r27 = r1[8];
              r1[10] = r7;
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.unlink;
              r26 = r26[3];
              r27 = Reflect.apply(r27, r28, [r26]);
              r1[11] = r13;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 872:
              handler = 1477;
              r26 = r1[7];
              r26 = r26[12];
              throw r26;
            case 882:
              handler = 1477;
              if (r3 === r5) { block = 1174; continue; }
              if (r3 === r4) { block = 1155; continue; }
              r26 = r1[7];
              r26[6] = r0;
              r28 = H.globalValue("Number");
              r27 = r26[6];
              r29 = r27 == r14;
              r26 = void 0;
              if (r29) { block = 928; continue; }
              r26 = r27.size;
            case 928:
              handler = 1477;
              r1[5] = r26;
              if (!(r26 == r14)) { block = 940; continue; }
              r1[5] = r20;
            case 940:
              handler = 1477;
              r26 = r1[7];
              r27 = r1[5];
              r27 = Reflect.apply(r28, r19, [r27]);
              r26 = r26[5];
              if (r27 === r26) { block = 1136; continue; }
              r28 = r1[7];
              r29 = r1[8];
              r28[7] = r14;
              r28[8] = r20;
              r27 = r28[8];
              r26 = r29[38];
              r25 = r28;
              r24 = r29;
              r23 = r25;
              if (r27 <= r26) { block = 1066; continue; }
            case 1001:
              handler = 1477;
              r26 = r25[7];
              r25 = H.globalValue("Error");
              r25 = r26 instanceof r25;
              r26 = r1[7];
              if (r25) { block = 1060; continue; }
              r28 = H.globalValue("Error");
              r27 = H.globalValue("String");
              r25 = r26[7];
              r32 = Reflect.apply(r27, r19, [r25]);
              r27 = void 0;
              r33 = r27;
              r25 = Reflect.construct(r28, [r32]);
              r25 = H.isObject(r25) ? r25 : r27;
              block = 1064; continue;
            case 1060:
              handler = 1477;
              r25 = r26[7];
            case 1064:
              handler = 1477;
              throw r25;
            case 1066:
              handler = 1477;
              r1[10] = r5;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[7];
              r24 = Reflect.apply(r25, r19, [r24]);
              r25 = r24.withTransferPermit;
              r24 = r23[4];
              r23 = make36318(r23);
              r24 = Reflect.apply(r25, r19, [r24, r19, r23]);
              r1[11] = r16;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1136:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1155:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1174:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1183:
              handler = 1477;
              if (r3 === r5) { block = 1312; continue; }
              if (r3 === r4) { block = 1293; continue; }
              r23 = r1[7];
              r24 = r1[8];
              r26 = r23[2];
              r25 = r23[1];
              r25 = r26 - r25;
              r25 = r25 + r5;
              r23[5] = r25;
              r24 = r24[3];
              r24 = r24.default;
              r25 = r24.fs;
              r24 = r25.stat;
              r23 = r23[3];
              r25 = Reflect.apply(r24, r25, [r23]);
              r24 = r25.catch;
              r23 = make36317(r19);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1293:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1312:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1321:
              handler = 1477;
              if (r3 === r5) { block = 1468; continue; }
              if (r3 === r4) { block = 1449; continue; }
              r1[8] = r17;
              r23 = H.scope(r17);
              r1[7] = r23;
              r23[4] = r19;
              r24 = r1[0];
              r23[0] = r24;
              r24 = r1[1];
              r23[1] = r24;
              r24 = r1[2];
              r23[2] = r24;
              r24 = r1[3];
              r23[3] = r24;
              r24 = r1[4];
              if (!(r24 === r19)) { block = 1394; continue; }
              r24 = r18;
            case 1394:
              handler = 1477;
              r23[4] = r24;
              r23[5] = r19;
              r23[6] = r19;
              r23[7] = r19;
              r23[8] = r19;
              r23[9] = r19;
              r23[10] = r19;
              r23[11] = r19;
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: void 0, done: false};
              return r23;
            case 1449:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1468:
              handler = 1477;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1477:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[9] = r23;
              r23 = r1[10];
              if (r20 === r23) { block = 1529; continue; }
              if (r5 === r23) { block = 1520; continue; }
              if (r4 === r23) { block = 1511; continue; }
              r1[11] = r21;
              block = 88; continue;
            case 1511:
              handler = -1;
              r1[11] = r22;
              block = 88; continue;
            case 1520:
              handler = -1;
              r1[11] = r7;
              block = 88; continue;
            case 1529:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1538:
              handler = -1;
              if (r3 === r5) { block = 1570; continue; }
              if (r3 === r4) { block = 1558; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1558:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1570:
              handler = -1;
              throw r0;
            case 1572:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F31296 · ?anon_0_
  function make31296(env) {
    return H.capture(function fn31296(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 302; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 265; continue; }
              handler = 254;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 114:
              handler = 254;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r7 = H.scope(null);
              r8 = r1[0];
              r7[0] = r8;
              r10 = r1[1];
              r13 = r1[2];
              r8 = env.p;
              r9 = r8[30];
              r8 = globalThis;
              r12 = H.globalValue("Array");
              r11 = r12.from;
              r8 = {length: null};
              r8.length = r13;
              r7 = make36320(r7);
              r8 = Reflect.apply(r11, r12, [r8, r7]);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8, r10]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 226:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 245:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 254:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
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
              r1[3] = r0;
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

  // F31297 · ?anon_0_
  function make31297(env) {
    return H.capture(function fn31297(arg1, arg2, arg3, arg4) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1977; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1940; continue; }
              handler = 1929;
              r2 = r4;
              r1[9] = r4;
              r8 = r1[8];
              r16 = 0;
              if (r16 === r8) { block = 1535; continue; }
              r5 = 1;
              if (r5 === r8) { block = 1235; continue; }
              if (r4 === r8) { block = 804; continue; }
              if (r6 === r8) { block = 628; continue; }
              r7 = 4;
              if (r7 === r8) { block = 534; continue; }
              r7 = 5;
              if (r7 === r8) { block = 415; continue; }
              r7 = 6;
              if (r7 === r8) { block = 283; continue; }
              if (r3 === r5) { block = 274; continue; }
              if (r3 === r4) { block = 255; continue; }
              r8 = null;
              r9 = r0 == r8;
              r11 = void 0;
              r7 = void 0;
              if (r9) { block = 145; continue; }
              r7 = r0.size;
            case 145:
              handler = 1929;
              r1[4] = r7;
              if (!(r7 == r8)) { block = 157; continue; }
              r1[4] = r16;
            case 157:
              handler = 1929;
              r10 = r1[5];
              r8 = r1[6];
              r7 = r1[7];
              r9 = r1[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r8[15] = r9;
              r10 = r8[2];
              r9 = r8[15];
              r8 = r8[15];
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r12, r11, [r7]);
              r12 = r7.t;
              r7 = "update.progress.verifying";
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r8 = [];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 255:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 274:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 283:
              handler = 1929;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 387; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r9 = globalThis;
              r9 = H.globalValue("Number");
              r1[5] = r9;
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.stat;
              r7 = r7[1];
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make36326(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 7;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 387:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 406:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 415:
              handler = 1929;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 506; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r12 = r7[2];
              r11 = r7[6];
              r10 = r7[6];
              r13 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r13, r9, [r8]);
              r13 = r8.t;
              r8 = "update.progress.verifying";
              r8 = Reflect.apply(r13, r9, [r8]);
              r8 = Reflect.apply(r12, r9, [r11, r10, r8]);
              r8 = r7[5];
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 506:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 525:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 534:
              handler = 1929;
              if (r3 === r5) { block = 619; continue; }
              if (r3 === r4) { block = 600; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r10 = r8[30];
              r9 = r7[7];
              r8 = r7[1];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r7 = 5;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 600:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 619:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 628:
              handler = 1929;
              if (r3 === r5) { block = 795; continue; }
              if (r3 === r4) { block = 776; continue; }
              if (!r0) { block = 738; continue; }
              r8 = r1[6];
              r7 = r1[7];
              r10 = r8[7];
              r9 = r8[10];
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r12 = void 0;
              r7 = Reflect.apply(r11, r12, [r7]);
              r11 = r7.chunkCachePath;
              r7 = r8[11];
              r7 = r7.sha256;
              r7 = Reflect.apply(r11, r12, [r7]);
              r10[r9] = r7;
              r9 = r8[8];
              r7 = r8[11];
              r7 = r7.size;
              r7 = r9 + r7;
              r8[8] = r7;
              r7 = r8[9];
              r7 = r7 + r5;
              r8[9] = r7;
            case 738:
              handler = 1929;
              r7 = r1[6];
              r8 = r7[10];
              r8 = r8 + r5;
              r7[10] = r8;
              r8 = r7[10];
              r7 = r7[5];
              r7 = r7.length;
              if (r8 < r7) { block = 1106; continue; }
              block = 890; continue;
            case 776:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 795:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 804:
              handler = 1929;
              if (r3 === r5) { block = 1226; continue; }
              if (r3 === r4) { block = 1207; continue; }
              r7 = r1[6];
              r8 = globalThis;
              r10 = H.globalValue("Array");
              r8 = r7[5];
              r22 = r8.length;
              r9 = void 0;
              r23 = r9;
              r8 = Reflect.construct(r10, [r22]);
              r8 = H.isObject(r8) ? r8 : r9;
              r7[7] = r8;
              r7[8] = r16;
              r7[9] = r16;
              r7[10] = r16;
              r8 = r7[10];
              r7 = r7[5];
              r7 = r7.length;
              if (r8 < r7) { block = 1106; continue; }
            case 890:
              handler = 1929;
              r7 = r1[6];
              r13 = r1[7];
              r12 = r7[2];
              r11 = r7[8];
              r10 = r7[6];
              r14 = r13[0];
              r8 = r13[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r14, r9, [r8]);
              r15 = r8.t;
              r14 = {done: null, total: null};
              r8 = r7[9];
              r14.done = r8;
              r8 = r7[5];
              r8 = r8.length;
              r14.total = r8;
              r8 = "update.progress.chunks";
              r8 = Reflect.apply(r15, r9, [r8, r14]);
              r8 = Reflect.apply(r12, r9, [r11, r10, r8]);
              r7[12] = r16;
              r8 = make36323(r7);
              r8 = Reflect.apply(r8, r9, []);
              r7[13] = r8;
              r14 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r12 = H.globalValue("Array");
              r11 = r12.from;
              r10 = {length: null};
              r17 = H.globalValue("Math");
              r15 = r17.min;
              r14 = r13[4];
              r13 = r7[5];
              r13 = r13.length;
              r13 = Reflect.apply(r15, r17, [r14, r13]);
              r10.length = r13;
              r7 = make36324(r7);
              r7 = Reflect.apply(r11, r12, [r10, r7]);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 4;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1106:
              handler = 1929;
              r7 = r1[6];
              r8 = r1[7];
              r10 = r7[5];
              r9 = r7[10];
              r9 = r10[r9];
              r7[11] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.cachedChunkUsable;
              r8 = r7[11];
              r8 = r8.sha256;
              r7 = r7[11];
              r7 = r7.size;
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r1[8] = r6;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1207:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 1226:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1235:
              handler = 1929;
              if (r3 === r5) { block = 1526; continue; }
              if (r3 === r4) { block = 1507; continue; }
              r7 = r1[6];
              r7[4] = r0;
              r7 = r7[0];
              r7 = r7.fileSize;
              if (!(r7 > r16)) { block = 1302; continue; }
              r7 = r1[6];
              r8 = r7[4];
              r8 = r8.fileSize;
              r7 = r7[0];
              r7 = r7.fileSize;
              if (!(r8 === r7)) { block = 1445; continue; }
            case 1302:
              handler = 1929;
              r10 = r1[6];
              r8 = r1[7];
              r7 = r10[4];
              r7 = r7.chunks;
              r10[5] = r7;
              r12 = r10[5];
              r11 = r12.reduce;
              r7 = void 0;
              r9 = make36321(r7);
              r9 = Reflect.apply(r11, r12, [r9, r16]);
              r10[6] = r9;
              r9 = r8[3];
              r9 = r9.default;
              r10 = r9.fs;
              r9 = r10.mkdir;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r8 = Reflect.apply(r11, r7, [r8]);
              r8 = r8.chunkCacheDir;
              r8 = Reflect.apply(r8, r7, []);
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.catch;
              r7 = make36322(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1445:
              handler = 1929;
              r5 = r1[7];
              r7 = globalThis;
              r8 = H.globalValue("Error");
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[5];
              r9 = void 0;
              r5 = Reflect.apply(r7, r9, [r5]);
              r7 = r5.t;
              r5 = "update.error.bundleManifestMismatch";
              r22 = Reflect.apply(r7, r9, [r5]);
              r7 = void 0;
              r23 = r7;
              r5 = Reflect.construct(r8, [r22]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 1507:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1526:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1535:
              handler = 1929;
              r5 = 1;
              if (r3 === r5) { block = 1920; continue; }
              if (r3 === r4) { block = 1901; continue; }
              r8 = env.p;
              r1[7] = r8;
              r11 = H.scope(r8);
              r1[6] = r11;
              r7 = r1[0];
              r11[0] = r7;
              r15 = r1[1];
              r11[1] = r15;
              r14 = r1[2];
              r11[2] = r14;
              r10 = r1[3];
              r11[3] = r10;
              r9 = void 0;
              r11[4] = r9;
              r11[5] = r9;
              r11[6] = r9;
              r11[7] = r9;
              r11[8] = r9;
              r11[9] = r9;
              r11[10] = r9;
              r11[11] = r9;
              r11[12] = r9;
              r11[13] = r9;
              r11[14] = r9;
              r11[15] = r9;
              r12 = r7.downloadUrl;
              if (r12) { block = 1717; continue; }
              r12 = globalThis;
              r17 = H.globalValue("Error");
              r13 = r8[0];
              r12 = r8[1];
              r12 = r12[5];
              r12 = Reflect.apply(r13, r9, [r12]);
              r13 = r12.t;
              r12 = "update.error.bundleNoUrl";
              r22 = Reflect.apply(r13, r9, [r12]);
              r13 = void 0;
              r23 = r13;
              r12 = Reflect.construct(r17, [r22]);
              r12 = H.isObject(r12) ? r12 : r13;
              throw r12;
            case 1717:
              handler = 1929;
              r12 = r7.chunkManifestUrl;
              if (r12) { block = 1858; continue; }
              r12 = r7.fileSize;
              if (r12) { block = 1740; continue; }
              r12 = 0;
            case 1740:
              handler = 1929;
              r11[14] = r12;
              r17 = r8[0];
              r13 = r8[1];
              r13 = r13[5];
              r13 = Reflect.apply(r17, r9, [r13]);
              r17 = r13.t;
              r13 = "update.progress.bundleStart";
              r13 = Reflect.apply(r17, r9, [r13]);
              r13 = Reflect.apply(r14, r9, [r16, r12, r13]);
              r14 = r8[11];
              r13 = r7.downloadUrl;
              r16 = r12 > r16;
              r12 = void 0;
              if (!r16) { block = 1806; continue; }
              r12 = make36325(r11);
            case 1806:
              handler = 1929;
              r20 = "update.error.bundleHttp";
              r23 = void 0;
              r22 = r13;
              r21 = r15;
              r19 = r10;
              r18 = r12;
              r12 = Reflect.apply(r14, r23, [r22, r21, r20, r19, r18]);
              r11 = 6;
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 1858:
              handler = 1929;
              r8 = r8[7];
              r7 = r7.chunkManifestUrl;
              r7 = Reflect.apply(r8, r9, [r7, r10]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1901:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1920:
              handler = 1929;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1929:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 1940:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1975; continue; }
              if (r3 === r4) { block = 1963; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1963:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1975:
              handler = -1;
              throw r0;
            case 1977:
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

  // F31298 · ?anon_0_
  function make31298(env) {
    return H.capture(function fn31298(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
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
              if (r0 === r4) { block = 1791; continue; }
              r0 = arg2;
              r3 = arg1;
              r26 = r2;
              r7 = 3;
              r25 = 5;
              r24 = 0;
              r23 = globalThis;
              r22 = "/assets.zip";
              r21 = "";
              r20 = "update.error.assetsHttp";
              r19 = void 0;
              r5 = 1;
              r18 = env.p;
              r17 = "sha256";
              r16 = "base64";
              r15 = 4;
              r14 = "update.error.assetSha";
              r13 = 6;
              r12 = "update.error.assetsFormat";
              r11 = "/";
              r10 = 7;
              r9 = "/assets";
              r8 = 8;
              if (r26 === r7) { block = 1757; continue; }
            case 106:
              handler = 1722;
              r2 = r4;
              r1[14] = r4;
              r26 = r1[13];
              if (r24 === r26) { block = 1503; continue; }
              if (r5 === r26) { block = 1402; continue; }
              if (r4 === r26) { block = 1124; continue; }
              if (r7 === r26) { block = 1023; continue; }
              if (r15 === r26) { block = 427; continue; }
              if (r25 === r26) { block = 407; continue; }
              if (r13 === r26) { block = 352; continue; }
              if (r10 === r26) { block = 226; continue; }
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 187; continue; }
              r1[11] = r24;
              block = 530; continue;
            case 187:
              handler = 1722;
              r1[11] = r24;
              r26 = r1[3];
              H.close(r26, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 217:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 226:
              handler = 1722;
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 313; continue; }
              r26 = r1[9];
              r30 = r1[10];
              r27 = r30[3];
              r27 = r27.default;
              r29 = r27.fs;
              r28 = r29.writeFile;
              r27 = r26[9];
              r30 = r30[10];
              r26 = r26[7];
              r26 = Reflect.apply(r30, r19, [r26]);
              r27 = Reflect.apply(r28, r29, [r27, r26, r16]);
              r1[13] = r8;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 313:
              handler = 1722;
              r1[11] = r24;
              r26 = r1[3];
              H.close(r26, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 343:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 352:
              handler = 1722;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 379; continue; }
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 379:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 398:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 407:
              handler = 1722;
              r26 = r1[12];
              r6 = r26;
              r1[11] = r24;
              r27 = r1[3];
              H.close(r27, true);
              throw r26;
            case 427:
              handler = 1722;
              if (r3 === r5) { block = 1014; continue; }
              if (r3 === r4) { block = 995; continue; }
              r27 = r1[7];
              r28 = r1[8];
              r26 = r1[9];
              r27 = Reflect.apply(r27, r19, [r0]);
              r27 = Reflect.apply(r28, r19, [r27]);
              r26[4] = r27;
              r28 = r26[0];
              r27 = H.globalValue("HermesInternal");
              r27 = r27.concat;
              r27 = Reflect.apply(r27, r21, [r28, r9]);
              r26[5] = r27;
              r28 = H.globalValue("Object");
              r27 = r28.entries;
              r26 = r26[4];
              r26 = Reflect.apply(r27, r28, [r26]);
              r1[4] = r26;
              r27 = r26;
              r26 = H.begin(r27);
              r1[4] = r27;
              r1[3] = r26;
            case 530:
              handler = 1722;
              r27 = r1[4];
              r26 = r1[3];
              step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
              r1[3] = r26;
              if (r26 === r19) { block = 916; continue; }
              r1[11] = r5;
              r1[5] = r27;
              r26 = r27;
              r28 = H.begin(r26);
              r1[5] = r26;
              r1[6] = r19;
              r27 = r28;
              step = H.next(r27); if (step) { r26 = step.value; } else { r27 = r26 = void 0; };
              r30 = r27;
              r27 = r30 === r19;
              if (r27) { block = 596; continue; }
              r1[6] = r26;
            case 596:
              handler = 1722;
              r28 = r1[9];
              r26 = r1[6];
              r28[6] = r26;
              r1[6] = r19;
              r26 = r30;
              if (r27) { block = 652; continue; }
              r29 = r1[5];
              r28 = r30;
              step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
              r29 = r28 === r19;
              r27 = r29;
              r26 = r28;
              if (r29) { block = 652; continue; }
              r1[6] = r30;
              r27 = r29;
              r26 = r28;
            case 652:
              handler = 1722;
              r29 = r1[9];
              r28 = r1[6];
              r29[7] = r28;
              if (r27) { block = 670; continue; }
              H.close(r26, false);
            case 670:
              handler = 1722;
              r26 = r1[9];
              r27 = r26[6];
              if (!r27) { block = 907; continue; }
              r27 = r26[6];
              r26 = r27.endsWith;
              r26 = Reflect.apply(r26, r27, [r11]);
              if (r26) { block = 907; continue; }
              r26 = r1[9];
              r28 = r26[6];
              r27 = r28.split;
              r27 = Reflect.apply(r27, r28, [r11]);
              r26[8] = r27;
              r28 = r26[8];
              r27 = r28.some;
              r26 = make36328(r19);
              r26 = Reflect.apply(r27, r28, [r26]);
              if (r26) { block = 853; continue; }
              r26 = r1[9];
              r27 = r1[10];
              r30 = r26[5];
              r29 = r26[6];
              r28 = H.globalValue("HermesInternal");
              r28 = r28.concat;
              r28 = Reflect.apply(r28, r21, [r30, r11, r29]);
              r26[9] = r28;
              r27 = r27[26];
              r29 = r26[9];
              r28 = r29.slice;
              r30 = r26[9];
              r26 = r30.lastIndexOf;
              r26 = Reflect.apply(r26, r30, [r11]);
              r26 = Reflect.apply(r28, r29, [r24, r26]);
              r27 = Reflect.apply(r27, r19, [r26]);
              r1[13] = r10;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 853:
              handler = 1722;
              r26 = r1[10];
              r28 = H.globalValue("Error");
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[5];
              r26 = Reflect.apply(r27, r19, [r26]);
              r26 = r26.t;
              r34 = Reflect.apply(r26, r19, [r12]);
              r27 = void 0;
              r35 = r27;
              r26 = Reflect.construct(r28, [r34]);
              r26 = H.isObject(r26) ? r26 : r27;
              throw r26;
            case 907:
              handler = 1722;
              r1[11] = r24;
              block = 530; continue;
            case 916:
              handler = 1722;
              r26 = r1[9];
              r27 = r1[10];
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.unlink;
              r26 = r26[2];
              r28 = Reflect.apply(r27, r28, [r26]);
              r27 = r28.catch;
              r26 = make36329(r19);
              r27 = Reflect.apply(r27, r28, [r26]);
              r1[13] = r13;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 995:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1014:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1023:
              handler = 1722;
              if (r3 === r5) { block = 1115; continue; }
              if (r3 === r4) { block = 1096; continue; }
              r26 = r1[10];
              r28 = H.globalValue("Error");
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[5];
              r26 = Reflect.apply(r27, r19, [r26]);
              r27 = r26.t;
              r26 = {path: "assets.zip"};
              r34 = Reflect.apply(r27, r19, [r14, r26]);
              r27 = void 0;
              r35 = r27;
              r26 = Reflect.construct(r28, [r34]);
              r26 = H.isObject(r26) ? r26 : r27;
              throw r26;
            case 1096:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1115:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1124:
              handler = 1722;
              if (r3 === r5) { block = 1393; continue; }
              if (r3 === r4) { block = 1374; continue; }
              r26 = r1[9];
              r27 = r1[10];
              r26[3] = r0;
              r28 = r27[9];
              r27 = r26[3];
              r27 = Reflect.apply(r28, r19, [r27]);
              r26 = r26[1];
              r26 = Reflect.apply(r28, r19, [r26]);
              if (!(r27 === r26)) { block = 1295; continue; }
              r26 = r1[9];
              r27 = r1[10];
              r29 = r27[0];
              r28 = r27[1];
              r28 = r28[11];
              r28 = Reflect.apply(r29, r19, [r28]);
              r28 = r28.unzipSync;
              r1[8] = r28;
              r29 = r27[0];
              r28 = r27[1];
              r28 = r28[12];
              r28 = Reflect.apply(r29, r19, [r28]);
              r28 = r28.base64ToBytes;
              r1[7] = r28;
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.readFile;
              r26 = r26[2];
              r27 = Reflect.apply(r27, r28, [r26, r16]);
              r1[13] = r15;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1295:
              handler = 1722;
              r26 = r1[9];
              r27 = r1[10];
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.unlink;
              r26 = r26[2];
              r28 = Reflect.apply(r27, r28, [r26]);
              r27 = r28.catch;
              r26 = make36327(r19);
              r27 = Reflect.apply(r27, r28, [r26]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1374:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1393:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1402:
              handler = 1722;
              if (r3 === r5) { block = 1494; continue; }
              if (r3 === r4) { block = 1475; continue; }
              r26 = r1[9];
              r27 = r1[10];
              r27 = r27[3];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.hash;
              r26 = r26[2];
              r27 = Reflect.apply(r27, r28, [r26, r17]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1475:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1494:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1503:
              handler = 1722;
              if (r3 === r5) { block = 1713; continue; }
              if (r3 === r4) { block = 1694; continue; }
              r1[10] = r18;
              r26 = H.scope(null);
              r1[9] = r26;
              r27 = r1[0];
              r30 = r1[1];
              r26[0] = r30;
              r29 = r1[2];
              r26[1] = r19;
              r26[2] = r19;
              r26[3] = r19;
              r26[4] = r19;
              r26[5] = r19;
              r26[6] = r19;
              r26[7] = r19;
              r26[8] = r19;
              r26[9] = r19;
              r28 = r27.assetsBundleUrl;
              r27 = r27.assetsBundleSha256;
              r26[1] = r27;
              if (!r28) { block = 1605; continue; }
              if (r27) { block = 1624; continue; }
            case 1605:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1624:
              handler = 1722;
              r27 = H.globalValue("HermesInternal");
              r27 = r27.concat;
              r27 = Reflect.apply(r27, r21, [r30, r22]);
              r26[2] = r27;
              r26 = r18[11];
              r35 = void 0;
              r34 = r28;
              r33 = r27;
              r32 = r20;
              r31 = r29;
              r27 = Reflect.apply(r26, r35, [r34, r33, r32, r31]);
              r1[13] = r5;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1694:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1713:
              handler = 1722;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1722:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[12] = r26;
              r26 = r1[11];
              if (r24 === r26) { block = 1748; continue; }
              r1[13] = r25;
              block = 106; continue;
            case 1748:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1757:
              handler = -1;
              if (r3 === r5) { block = 1789; continue; }
              if (r3 === r4) { block = 1777; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1777:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1789:
              handler = -1;
              throw r0;
            case 1791:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31299 · ?anon_0_
  function make31299(env) {
    return H.capture(function fn31299(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, step;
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
              if (r0 === r4) { block = 3717; continue; }
              r0 = arg2;
              r3 = arg1;
              r51 = r2;
              r7 = 3;
              r50 = 4;
              r49 = 5;
              r48 = 9;
              r47 = 10;
              r46 = 18;
              r5 = 1;
              r45 = 0;
              r44 = void 0;
              r43 = "update.progress.ready";
              r42 = "idle";
              r41 = env.p;
              r40 = globalThis;
              r39 = "/";
              r38 = "";
              r37 = "/candidate-";
              r36 = "/current";
              r35 = "/previous";
              r34 = "/index.bundle";
              r33 = "update.error.bundleNoSha";
              r32 = "full";
              r31 = 13;
              r30 = 11;
              r29 = "update.error.bundleNoUrl";
              r28 = 6;
              r27 = null;
              r26 = false;
              r25 = 8;
              r24 = "sha256";
              r23 = 7;
              r22 = "update.error.bundleSha";
              r21 = true;
              r20 = 12;
              r19 = "update.error.bundleSignature";
              r18 = 14;
              r17 = 15;
              r16 = "/current.json";
              r15 = 16;
              r14 = "utf8";
              r13 = 17;
              r12 = 20;
              r11 = 19;
              r10 = 21;
              r9 = 22;
              r8 = 23;
              if (r51 === r7) { block = 3683; continue; }
            case 193:
              handler = 3583;
              r2 = r4;
              r1[11] = r4;
              r51 = r1[10];
              switch (r51) {
                case 0: block = 3308; break;
                case 1: block = 2799; break;
                case 2: block = 2160; break;
                case 3: block = 2140; break;
                case 4: block = 2061; break;
                case 5: block = 2048; break;
                case 6: block = 1932; break;
                case 7: block = 1757; break;
                case 8: block = 1701; break;
                case 9: block = 1618; break;
                case 10: block = 1560; break;
                case 11: block = 1514; break;
                case 12: block = 1322; break;
                case 13: block = 1273; break;
                case 14: block = 1115; break;
                case 15: block = 1079; break;
                case 16: block = 785; break;
                case 17: block = 681; break;
                case 18: block = 613; break;
                case 19: block = 430; break;
                case 20: block = 381; break;
                case 21: block = 345; break;
                case 22: block = 222; break;
                default: block = 3482;
              }
              continue;
            case 222:
              handler = 3583;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 317; continue; }
              r51 = r1[6];
              r51 = r51[9];
              r51 = r51.length;
              if (!(r51 > r45)) { block = 3490; continue; }
              r51 = r1[6];
              r52 = r1[7];
              r53 = r52[0];
              r52 = r52[1];
              r52 = r52[9];
              r52 = Reflect.apply(r53, r44, [r52]);
              r52 = r52.pruneChunkCache;
              r51 = r51[9];
              r52 = Reflect.apply(r52, r44, [r51]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 317:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 336:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 345:
              handler = 3583;
              if (r3 === r5) { block = 372; continue; }
              if (!(r3 === r4)) { block = 447; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 372:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 381:
              handler = 3583;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 398; continue; }
              r1[9] = r45;
              block = 617; continue;
            case 398:
              handler = 3583;
              r1[9] = r45;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 421:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 430:
              handler = 3583;
              if (r3 === r5) { block = 604; continue; }
              if (r3 === r4) { block = 585; continue; }
              if (r0) { block = 516; continue; }
            case 447:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r52 = r52[3];
              r52 = r52.default;
              r54 = r52.fs;
              r53 = r54.mv;
              r52 = r51[4];
              r51 = r51[5];
              r52 = Reflect.apply(r53, r54, [r52, r51]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 516:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r52 = r52[3];
              r52 = r52.default;
              r54 = r52.fs;
              r53 = r54.mv;
              r52 = r51[5];
              r51 = r51[6];
              r52 = Reflect.apply(r53, r54, [r52, r51]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 585:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 604:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 613:
              handler = 3583;
              r1[9] = r45;
            case 617:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.exists;
              r51 = r51[5];
              r52 = Reflect.apply(r52, r53, [r51]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 681:
              handler = 3583;
              if (r3 === r5) { block = 776; continue; }
              if (r3 === r4) { block = 757; continue; }
              r51 = r1[6];
              r52 = r1[7];
              r1[9] = r28;
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.unlink;
              r51 = r51[6];
              r52 = Reflect.apply(r52, r53, [r51]);
              r1[10] = r12;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 757:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 776:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 785:
              handler = 3583;
              if (r3 === r5) { block = 1070; continue; }
              if (r3 === r4) { block = 1051; continue; }
              r57 = r1[6];
              r58 = r1[7];
              r51 = r58[3];
              r51 = r51.default;
              r54 = r51.fs;
              r53 = r54.writeFile;
              r52 = r57[17];
              r56 = H.globalValue("JSON");
              r55 = r56.stringify;
              r51 = {version: null, buildNumber: null, runtimeVersion: null, otaId: null, sha256: null, activated: false, appliedAt: null, releaseNotes: null};
              r59 = r57[0];
              r59 = r59.versionName;
              r51.version = r59;
              r59 = r57[0];
              r59 = r59.buildNumber;
              r51.buildNumber = r59;
              r59 = r58[0];
              r58 = r58[1];
              r58 = r58[14];
              r58 = Reflect.apply(r59, r44, [r58]);
              r58 = r58.RUNTIME_VERSION;
              r51.runtimeVersion = r58;
              r57 = r57[0];
              r57 = r57.otaId;
              r58 = void 0;
              if (!(typeof r57 === "number")) { block = 941; continue; }
              r57 = r1[6];
              r57 = r57[0];
              r58 = r57.otaId;
            case 941:
              handler = 3583;
              r57 = r1[6];
              r51.otaId = r58;
              r58 = r57[0];
              r58 = r58.checksumSha256;
              r51.sha256 = r58;
              r59 = H.globalValue("Date");
              r58 = r59.now;
              r58 = Reflect.apply(r58, r59, []);
              r51.appliedAt = r58;
              r57 = r57[0];
              r57 = r57.releaseNotes;
              r1[5] = r57;
              if (!(r57 == r27)) { block = 1004; continue; }
              r1[5] = r44;
            case 1004:
              handler = 3583;
              r57 = r1[5];
              r51.releaseNotes = r57;
              r51 = Reflect.apply(r55, r56, [r51]);
              r52 = Reflect.apply(r53, r54, [r52, r51, r14]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 1051:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1070:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1079:
              handler = 3583;
              if (r3 === r5) { block = 1106; continue; }
              if (!(r3 === r4)) { block = 1126; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1106:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1115:
              handler = 3583;
              if (r3 === r5) { block = 1264; continue; }
              if (r3 === r4) { block = 1245; continue; }
            case 1126:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r54 = r51[4];
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r53 = Reflect.apply(r53, r38, [r54, r34]);
              r51[16] = r53;
              r54 = r51[4];
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r53 = Reflect.apply(r53, r38, [r54, r16]);
              r51[17] = r53;
              r52 = r52[3];
              r52 = r52.default;
              r54 = r52.fs;
              r53 = r54.mv;
              r52 = r51[7];
              r51 = r51[16];
              r52 = Reflect.apply(r53, r54, [r52, r51]);
              r1[10] = r15;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 1245:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1264:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1273:
              handler = 3583;
              if (r3 === r5) { block = 1313; continue; }
              if (r3 === r4) { block = 1290; continue; }
              r1[9] = r45;
              block = 1622; continue;
            case 1290:
              handler = 3583;
              r1[9] = r45;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1313:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1322:
              handler = 3583;
              if (r3 === r5) { block = 1505; continue; }
              if (r3 === r4) { block = 1486; continue; }
              r51 = r1[6];
              r51 = r51[0];
              r51 = r51.assetsBundleUrl;
              if (!r51) { block = 1370; continue; }
              r51 = r1[6];
              r51 = r51[0];
              r51 = r51.assetsBundleSha256;
              if (r51) { block = 1428; continue; }
            case 1370:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r54 = r52[28];
              r53 = r51[0];
              r52 = r51[4];
              r51 = r51[2];
              r52 = Reflect.apply(r54, r44, [r53, r52, r51]);
              r1[10] = r17;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 1428:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r54 = r52[50];
              r53 = r51[0];
              r52 = r51[4];
              r51 = r51[2];
              r52 = Reflect.apply(r54, r44, [r53, r52, r51]);
              r1[10] = r18;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 1486:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1505:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1514:
              handler = 3583;
              if (r3 === r5) { block = 1551; continue; }
              if (r3 === r4) { block = 1528; continue; }
              r1[9] = r45;
              block = 1564; continue;
            case 1528:
              handler = 3583;
              r1[9] = r45;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1551:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1560:
              handler = 3583;
              r1[9] = r45;
            case 1564:
              handler = 3583;
              r51 = r1[7];
              r53 = H.globalValue("Error");
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[5];
              r51 = Reflect.apply(r52, r44, [r51]);
              r51 = r51.t;
              r63 = Reflect.apply(r51, r44, [r19]);
              r52 = void 0;
              r64 = r52;
              r51 = Reflect.construct(r53, [r63]);
              r51 = H.isObject(r51) ? r51 : r52;
              throw r51;
            case 1618:
              handler = 3583;
              r1[9] = r45;
            case 1622:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.mkdir;
              r51 = r51[4];
              r53 = Reflect.apply(r52, r53, [r51]);
              r52 = r53.catch;
              r51 = make36331(r44);
              r52 = Reflect.apply(r52, r53, [r51]);
              r1[10] = r20;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 1701:
              handler = 3583;
              if (r3 === r5) { block = 1748; continue; }
              if (r3 === r4) { block = 1718; continue; }
              r1[9] = r5;
              block = 2052; continue;
            case 1718:
              handler = 3583;
              r1[9] = r45;
              r51 = r1[3];
              H.close(r51, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1748:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1757:
              handler = 3583;
              if (r3 === r5) { block = 1923; continue; }
              if (r3 === r4) { block = 1893; continue; }
              r51 = r1[6];
              r52 = r1[7];
              r51[13] = r0;
              r53 = r52[9];
              r52 = r51[13];
              r52 = Reflect.apply(r53, r44, [r52]);
              r51 = r51[12];
              r51 = r51.checksumSha256;
              r51 = Reflect.apply(r53, r44, [r51]);
              if (!(r52 === r51)) { block = 1839; continue; }
              r51 = r1[6];
              r51[11] = r21;
              r1[9] = r45;
              r51 = r1[3];
              H.close(r51, false);
              block = 2326; continue;
            case 1839:
              handler = 3583;
              r51 = r1[7];
              r53 = H.globalValue("Error");
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[5];
              r51 = Reflect.apply(r52, r44, [r51]);
              r51 = r51.t;
              r63 = Reflect.apply(r51, r44, [r22]);
              r52 = void 0;
              r64 = r52;
              r51 = Reflect.construct(r53, [r63]);
              r51 = H.isObject(r51) ? r51 : r52;
              throw r51;
            case 1893:
              handler = 3583;
              r1[9] = r45;
              r51 = r1[3];
              H.close(r51, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 1923:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1932:
              handler = 3583;
              if (r3 === r5) { block = 2039; continue; }
              if (r3 === r4) { block = 2009; continue; }
              r51 = r1[6];
              r52 = r1[7];
              r51[9] = r0;
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.hash;
              r51 = r51[7];
              r52 = Reflect.apply(r52, r53, [r51, r24]);
              r1[10] = r23;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 2009:
              handler = 3583;
              r1[9] = r45;
              r51 = r1[3];
              H.close(r51, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 2039:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2048:
              handler = 3583;
              r1[9] = r5;
            case 2052:
              handler = 3583;
              r1[9] = r45;
              block = 2237; continue;
            case 2061:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[8];
              r6 = r52;
              r51[10] = r52;
              r52 = r1[7];
              r1[9] = r7;
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.unlink;
              r51 = r51[7];
              r52 = Reflect.apply(r52, r53, [r51]);
              r1[10] = r25;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 2140:
              handler = 3583;
              r51 = r1[8];
              r6 = r51;
              r1[9] = r45;
              r52 = r1[3];
              H.close(r52, true);
              throw r51;
            case 2160:
              handler = 3583;
              if (r3 === r5) { block = 2790; continue; }
              if (r3 === r4) { block = 2771; continue; }
              r51 = r1[6];
              r52 = r1[7];
              r53 = r52[47];
              r52 = r51[0];
              r52 = Reflect.apply(r53, r44, [r52]);
              r51[8] = r52;
              r52 = [];
              r51[9] = r52;
              r51[10] = r27;
              r51[11] = r26;
              r51 = r51[8];
              r1[4] = r51;
              r52 = r51;
              r51 = H.begin(r52);
              r1[4] = r52;
              r1[3] = r51;
            case 2237:
              handler = 3583;
              r52 = r1[4];
              r51 = r1[3];
              step = H.next(r51); if (step) { r52 = step.value; } else { r51 = r52 = void 0; };
              r1[3] = r51;
              if (r51 === r44) { block = 2326; continue; }
              r51 = r1[6];
              r51[12] = r52;
              r52 = r1[7];
              r1[9] = r4;
              r55 = r52[48];
              r63 = r51[12];
              r62 = r51[7];
              r61 = r51[1];
              r60 = r51[2];
              r64 = void 0;
              r52 = Reflect.apply(r55, r64, [r63, r62, r61, r60]);
              r1[10] = r28;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 2326:
              handler = 3583;
              r51 = r1[6];
              r52 = r51[11];
              if (r52) { block = 2418; continue; }
              r52 = r51[10];
              r51 = H.globalValue("Error");
              r51 = r52 instanceof r51;
              if (r51) { block = 2408; continue; }
              r51 = r1[7];
              r53 = H.globalValue("Error");
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[5];
              r51 = Reflect.apply(r52, r44, [r51]);
              r51 = r51.t;
              r63 = Reflect.apply(r51, r44, [r29]);
              r52 = void 0;
              r64 = r52;
              r51 = Reflect.construct(r53, [r63]);
              r51 = H.isObject(r51) ? r51 : r52;
              block = 2416; continue;
            case 2408:
              handler = 3583;
              r52 = r1[6];
              r51 = r52[10];
            case 2416:
              handler = 3583;
              throw r51;
            case 2418:
              handler = 3583;
              r51 = r1[7];
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[13];
              r51 = Reflect.apply(r52, r44, [r51]);
              r51 = r51.hasOtaSigningKey;
              if (!r51) { block = 2703; continue; }
              r51 = r1[6];
              r51 = r51[0];
              r51 = r51.bundleSignature;
              r52 = r38;
              if (!(typeof r51 === "string")) { block = 2499; continue; }
              r51 = r1[6];
              r51 = r51[0];
              r53 = r51.bundleSignature;
              r51 = r53.trim;
              r52 = Reflect.apply(r51, r53, []);
            case 2499:
              handler = 3583;
              r51 = r1[6];
              r51[14] = r52;
              r51 = r51[14];
              r51 = r51.length;
              r52 = r51 > r45;
              if (!r52) { block = 2624; continue; }
              r51 = r1[6];
              r53 = r1[7];
              r55 = r53[0];
              r54 = r53[1];
              r54 = r54[13];
              r54 = Reflect.apply(r55, r44, [r54]);
              r54 = r54.verifyOtaSignature;
              r55 = r53[0];
              r53 = r53[1];
              r53 = r53[13];
              r53 = Reflect.apply(r55, r44, [r53]);
              r57 = r53.otaSignaturePayload;
              r53 = r51[0];
              r56 = r53.versionName;
              r53 = r51[0];
              r55 = r53.buildNumber;
              r53 = r51[0];
              r53 = r53.checksumSha256;
              r53 = Reflect.apply(r57, r44, [r56, r55, r53]);
              r51 = r51[14];
              r52 = Reflect.apply(r54, r44, [r53, r51]);
            case 2624:
              handler = 3583;
              r51 = r1[6];
              r51[15] = r52;
              r52 = r51[15];
              if (r52) { block = 2703; continue; }
              r52 = r1[7];
              r1[9] = r49;
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.unlink;
              r51 = r51[7];
              r52 = Reflect.apply(r52, r53, [r51]);
              r1[10] = r30;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 2703:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r1[9] = r50;
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.unlink;
              r51 = r51[4];
              r52 = Reflect.apply(r52, r53, [r51]);
              r1[10] = r31;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 2771:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 2790:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2799:
              handler = 3583;
              if (r3 === r5) { block = 3299; continue; }
              if (r3 === r4) { block = 3280; continue; }
              r51 = r1[6];
              r51 = r51[0];
              r51 = r51.kind;
              if (r51 === r32) { block = 3230; continue; }
              r51 = r1[6];
              r53 = new RegExp("^[a-f0-9]{64}$", "i");
              r52 = r53.test;
              r51 = r51[0];
              r51 = r51.checksumSha256;
              r51 = Reflect.apply(r52, r53, [r51]);
              if (r51) { block = 2928; continue; }
              r51 = r1[7];
              r53 = H.globalValue("Error");
              r52 = r51[0];
              r51 = r51[1];
              r51 = r51[5];
              r51 = Reflect.apply(r52, r44, [r51]);
              r51 = r51.t;
              r63 = Reflect.apply(r51, r44, [r33]);
              r52 = void 0;
              r64 = r52;
              r51 = Reflect.construct(r53, [r63]);
              r51 = H.isObject(r51) ? r51 : r52;
              throw r51;
            case 2928:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r54 = r52[0];
              r53 = r52[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r44, [r53]);
              r55 = r53.OTA_ROOT;
              r53 = r51[0];
              r54 = r53.buildNumber;
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r53 = Reflect.apply(r53, r38, [r55, r39, r54]);
              r51[3] = r53;
              r54 = r52[0];
              r53 = r52[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r44, [r53]);
              r55 = r53.OTA_ROOT;
              r53 = r51[0];
              r54 = r53.buildNumber;
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r53 = Reflect.apply(r53, r38, [r55, r37, r54]);
              r51[4] = r53;
              r54 = r52[0];
              r53 = r52[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r44, [r53]);
              r54 = r53.OTA_ROOT;
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r53 = Reflect.apply(r53, r38, [r54, r36]);
              r51[5] = r53;
              r54 = r52[0];
              r53 = r52[1];
              r53 = r53[6];
              r53 = Reflect.apply(r54, r44, [r53]);
              r54 = r53.OTA_ROOT;
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r53 = Reflect.apply(r53, r38, [r54, r35]);
              r51[6] = r53;
              r54 = r51[3];
              r53 = H.globalValue("HermesInternal");
              r53 = r53.concat;
              r53 = Reflect.apply(r53, r38, [r54, r34]);
              r51[7] = r53;
              r52 = r52[3];
              r52 = r52.default;
              r53 = r52.fs;
              r52 = r53.mkdir;
              r51 = r51[3];
              r53 = Reflect.apply(r52, r53, [r51]);
              r52 = r53.catch;
              r51 = make36330(r44);
              r52 = Reflect.apply(r52, r53, [r51]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: null, done: false};
              r51.value = r52;
              return r51;
            case 3230:
              handler = 3583;
              r51 = r1[6];
              r52 = r1[7];
              r54 = r52[32];
              r53 = r51[0];
              r52 = r51[1];
              r51 = r51[2];
              r52 = Reflect.apply(r54, r44, [r53, r52, r51]);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r52;
              return r51;
            case 3280:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 3299:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3308:
              handler = 3583;
              if (r3 === r5) { block = 3473; continue; }
              if (r3 === r4) { block = 3454; continue; }
              r1[7] = r41;
              r51 = H.scope(null);
              r1[6] = r51;
              r51[2] = r44;
              r52 = r1[0];
              r51[0] = r52;
              r52 = r1[1];
              r51[1] = r52;
              r52 = r1[2];
              if (!(r52 === r44)) { block = 3367; continue; }
              r52 = r42;
            case 3367:
              handler = 3583;
              r51[2] = r52;
              r51[3] = r44;
              r51[4] = r44;
              r51[5] = r44;
              r51[6] = r44;
              r51[7] = r44;
              r51[8] = r44;
              r51[9] = r44;
              r51[10] = r44;
              r51[11] = r44;
              r51[12] = r44;
              r51[13] = r44;
              r51[14] = r44;
              r51[15] = r44;
              r51[16] = r44;
              r51[17] = r44;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r51 = {value: void 0, done: false};
              return r51;
            case 3454:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 3473:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3482:
              handler = 3583;
              if (r3 === r5) { block = 3574; continue; }
              if (r3 === r4) { block = 3555; continue; }
            case 3490:
              handler = 3583;
              r52 = r1[6];
              r51 = r1[7];
              r52 = r52[1];
              r53 = r51[0];
              r51 = r51[1];
              r51 = r51[5];
              r51 = Reflect.apply(r53, r44, [r51]);
              r51 = r51.t;
              r51 = Reflect.apply(r51, r44, [r43]);
              r51 = Reflect.apply(r52, r44, [r5, r5, r51]);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: void 0, done: true};
              return r51;
            case 3555:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r51 = {value: null, done: true};
              r51.value = r0;
              return r51;
            case 3574:
              handler = 3583;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3583:
              handler = -1;
              r51 = caught;
              r6 = r51;
              r1[8] = r51;
              r51 = r1[9];
              if (r45 === r51) { block = 3674; continue; }
              if (r5 === r51) { block = 3665; continue; }
              if (r4 === r51) { block = 3656; continue; }
              if (r7 === r51) { block = 3647; continue; }
              if (r50 === r51) { block = 3638; continue; }
              if (r49 === r51) { block = 3629; continue; }
              r1[10] = r46;
              block = 193; continue;
            case 3629:
              handler = -1;
              r1[10] = r47;
              block = 193; continue;
            case 3638:
              handler = -1;
              r1[10] = r48;
              block = 193; continue;
            case 3647:
              handler = -1;
              r1[10] = r49;
              block = 193; continue;
            case 3656:
              handler = -1;
              r1[10] = r50;
              block = 193; continue;
            case 3665:
              handler = -1;
              r1[10] = r7;
              block = 193; continue;
            case 3674:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 3683:
              handler = -1;
              if (r3 === r5) { block = 3715; continue; }
              if (r3 === r4) { block = 3703; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3703:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3715:
              handler = -1;
              throw r0;
            case 3717:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F31300 · ?anon_0_
  function make31300(env) {
    return H.capture(function fn31300() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 783; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = "/current/current.json";
              r11 = "";
              r10 = "utf8";
              r9 = true;
              r8 = "activated";
              if (r6 === r7) { block = 749; continue; }
            case 73:
              handler = 721;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r16 === r6) { block = 552; continue; }
              if (r5 === r6) { block = 529; continue; }
              if (r4 === r6) { block = 276; continue; }
              if (r3 === r5) { block = 267; continue; }
              if (r3 === r4) { block = 244; continue; }
              r6 = r1[0];
              r17 = r1[1];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[10];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.recordAppliedOta;
              r17 = r6[2];
              r17 = Reflect.apply(r18, r14, [r17]);
              r6 = r6[2];
              r6 = r6.otaId;
              if (!(typeof r6 === "number")) { block = 235; continue; }
              r18 = r1[0];
              r6 = r1[1];
              r17 = r6[0];
              r6 = r6[1];
              r6 = r6[6];
              r6 = Reflect.apply(r17, r14, [r6]);
              r17 = r6.reportOtaEvent;
              r6 = {otaId: null};
              r18 = r18[2];
              r18 = r18.otaId;
              r6.otaId = r18;
              r6 = Reflect.apply(r17, r14, [r14, r8, r6]);
            case 235:
              handler = 721;
              r1[2] = r16;
              block = 533; continue;
            case 244:
              handler = 721;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 267:
              handler = 721;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 276:
              handler = 721;
              if (r3 === r5) { block = 520; continue; }
              if (r3 === r4) { block = 497; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r19 = H.globalValue("JSON");
              r18 = r19.parse;
              r17 = r6[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              r6[2] = r17;
              r6 = r6[2];
              if (!r6) { block = 474; continue; }
              r6 = r1[0];
              r6 = r6[2];
              r6 = r6.activated;
              if (r6 === r9) { block = 474; continue; }
              r6 = r1[0];
              r17 = r1[1];
              r18 = r6[2];
              r18.activated = r9;
              r19 = r6[2];
              r20 = H.globalValue("Date");
              r18 = r20.now;
              r18 = Reflect.apply(r18, r20, []);
              r19.appliedAt = r18;
              r17 = r17[3];
              r17 = r17.default;
              r19 = r17.fs;
              r18 = r19.writeFile;
              r17 = r6[0];
              r21 = H.globalValue("JSON");
              r20 = r21.stringify;
              r6 = r6[2];
              r6 = Reflect.apply(r20, r21, [r6]);
              r17 = Reflect.apply(r18, r19, [r17, r6, r10]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 474:
              handler = 721;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 497:
              handler = 721;
              r1[2] = r16;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 520:
              handler = 721;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 529:
              handler = 721;
              r1[2] = r16;
            case 533:
              handler = 721;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 552:
              handler = 721;
              if (r3 === r5) { block = 712; continue; }
              if (r3 === r4) { block = 693; continue; }
              r1[1] = r15;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r14;
              r6[1] = r14;
              r6[2] = r14;
              r18 = r15[0];
              r17 = r15[1];
              r17 = r17[6];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.OTA_ROOT;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r18 = Reflect.apply(r17, r11, [r18, r12]);
              r6[0] = r18;
              r1[2] = r5;
              r6 = r15[3];
              r6 = r6.default;
              r17 = r6.fs;
              r6 = r17.readFile;
              r17 = Reflect.apply(r6, r17, [r18, r10]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 693:
              handler = 721;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 712:
              handler = 721;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 721:
              handler = -1;
              r6 = caught;
              r17 = r1[2];
              if (r16 === r17) { block = 740; continue; }
              r1[3] = r5;
              block = 73; continue;
            case 740:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 749:
              handler = -1;
              if (r3 === r5) { block = 781; continue; }
              if (r3 === r4) { block = 769; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 769:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 781:
              handler = -1;
              throw r0;
            case 783:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31301 · ?anon_0_
  function make31301(env) {
    return H.capture(function fn31301() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 717; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = globalThis;
              r13 = "/rollbacked.json";
              r12 = "";
              r11 = "utf8";
              r10 = "rollback";
              r8 = 4;
              if (r6 === r7) { block = 683; continue; }
            case 74:
              handler = 655;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r17 === r6) { block = 486; continue; }
              if (r5 === r6) { block = 463; continue; }
              if (r4 === r6) { block = 263; continue; }
              if (r7 === r6) { block = 159; continue; }
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 127; continue; }
              r1[2] = r17;
              block = 467; continue;
            case 127:
              handler = 655;
              r1[2] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 150:
              handler = 655;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 159:
              handler = 655;
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 231; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r18 = r18[3];
              r18 = r18.default;
              r19 = r18.fs;
              r18 = r19.unlink;
              r6 = r6[0];
              r18 = Reflect.apply(r18, r19, [r6]);
              r1[3] = r8;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 231:
              handler = 655;
              r1[2] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 254:
              handler = 655;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 263:
              handler = 655;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 431; continue; }
              r6 = r1[0];
              r18 = r1[1];
              r6[1] = r0;
              r21 = H.globalValue("JSON");
              r20 = r21.parse;
              r19 = r6[1];
              r19 = Reflect.apply(r20, r21, [r19]);
              r6[2] = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.reportOtaEvent;
              r6 = r6[2];
              r19 = null;
              if (!r6) { block = 383; continue; }
              r6 = r1[0];
              r6 = r6[2];
              r6 = r6.otaId;
              r19 = null;
              if (!(typeof r6 === "number")) { block = 383; continue; }
              r6 = r1[0];
              r6 = r6[2];
              r19 = r6.otaId;
            case 383:
              handler = 655;
              r6 = {otaId: null, detail: "native auto rollback (update not activated in time)"};
              r6.otaId = r19;
              r18 = Reflect.apply(r18, r15, [r15, r10, r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 431:
              handler = 655;
              r1[2] = r17;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 454:
              handler = 655;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 463:
              handler = 655;
              r1[2] = r17;
            case 467:
              handler = 655;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 486:
              handler = 655;
              if (r3 === r5) { block = 646; continue; }
              if (r3 === r4) { block = 627; continue; }
              r1[1] = r16;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r15;
              r6[1] = r15;
              r6[2] = r15;
              r19 = r16[0];
              r18 = r16[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.OTA_ROOT;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r19 = Reflect.apply(r18, r12, [r19, r13]);
              r6[0] = r19;
              r1[2] = r5;
              r6 = r16[3];
              r6 = r6.default;
              r18 = r6.fs;
              r6 = r18.readFile;
              r18 = Reflect.apply(r6, r18, [r19, r11]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 627:
              handler = 655;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 646:
              handler = 655;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 655:
              handler = -1;
              r6 = caught;
              r18 = r1[2];
              if (r17 === r18) { block = 674; continue; }
              r1[3] = r5;
              block = 74; continue;
            case 674:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 683:
              handler = -1;
              if (r3 === r5) { block = 715; continue; }
              if (r3 === r4) { block = 703; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 703:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 715:
              handler = -1;
              throw r0;
            case 717:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31302 · ?anon_0_
  function make31302(env) {
    return H.capture(function fn31302(arg1, arg2) {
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
              if (r0 === r4) { block = 472; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 435; continue; }
              handler = 424;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r13 = 0;
              if (r13 === r7) { block = 278; continue; }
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
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 424;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 250; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.reportOtaEvent;
              r8 = {otaId: null, detail: null};
              r11 = r7[0];
              r11 = r11.otaId;
              r8.otaId = r11;
              r12 = r7[1];
              r11 = r12.slice;
              r7 = 500;
              r7 = Reflect.apply(r11, r12, [r13, r7]);
              r8.detail = r7;
              r7 = "download_failed";
              r7 = Reflect.apply(r9, r10, [r10, r7, r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 250:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 269:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 278:
              handler = 424;
              r5 = 1;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[15];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r8 = r8.markSourceUnreliable;
              r9 = Reflect.apply(r8, r7, []);
              r8 = r9.catch;
              r7 = make36332(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 396:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 415:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 424:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 435:
              handler = -1;
              r5 = 1;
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

  // F31303 · ?anon_0_
  function make31303(env) {
    return H.capture(function fn31303() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 775; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r8 = 4;
              if (r6 === r7) { block = 741; continue; }
            case 62:
              handler = 713;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 557; continue; }
              if (r5 === r6) { block = 534; continue; }
              if (r4 === r6) { block = 300; continue; }
              if (r7 === r6) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (!(r3 === r4)) { block = 173; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 125:
              handler = 713;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 134:
              handler = 713;
              if (r3 === r5) { block = 291; continue; }
              if (r3 === r4) { block = 272; continue; }
              r6 = r1[0];
              r15 = r6[3];
              r6 = r6[2];
              r6 = r6.length;
              r6 = r6 - r5;
              if (r15 < r6) { block = 214; continue; }
            case 173:
              handler = 713;
              r6 = r1[0];
              r15 = r6[3];
              r15 = r15 + r5;
              r6[3] = r15;
              r15 = r6[3];
              r6 = r6[2];
              r6 = r6.length;
              if (r15 < r6) { block = 393; continue; }
              block = 374; continue;
            case 214:
              handler = 713;
              r6 = r1[1];
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[16];
              r6 = Reflect.apply(r15, r12, [r6]);
              r6 = r6.yieldToMain;
              r15 = Reflect.apply(r6, r12, []);
              r1[3] = r8;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 272:
              handler = 713;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 291:
              handler = 713;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 300:
              handler = 713;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 502; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r1[2] = r14;
              r17 = r6[1];
              r16 = r17.filter;
              r15 = r6.p;
              r15 = make36333(r15);
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[2] = r15;
              r6[3] = r14;
              r15 = r6[3];
              r6 = r6[2];
              r6 = r6.length;
              if (r15 < r6) { block = 393; continue; }
            case 374:
              handler = 713;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 393:
              handler = 713;
              r6 = r1[0];
              r15 = r1[1];
              r15 = r15[3];
              r15 = r15.default;
              r16 = r15.fs;
              r15 = r16.unlink;
              r18 = r6[0];
              r17 = r6[2];
              r6 = r6[3];
              r17 = r17[r6];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r9, [r18, r10, r17]);
              r16 = Reflect.apply(r15, r16, [r6]);
              r15 = r16.catch;
              r6 = make36334(r12);
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 502:
              handler = 713;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 525:
              handler = 713;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 534:
              handler = 713;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 557:
              handler = 713;
              if (r3 === r5) { block = 704; continue; }
              if (r3 === r4) { block = 685; continue; }
              r1[1] = r13;
              r6 = H.scope(r13);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6[2] = r12;
              r6[3] = r12;
              r15 = r13[3];
              r15 = r15.default;
              r15 = r15.fs;
              r15 = r15.dirs;
              r16 = r15.DocumentDir;
              r6[0] = r16;
              r1[2] = r5;
              r6 = r13[3];
              r6 = r6.default;
              r15 = r6.fs;
              r6 = r15.ls;
              r15 = Reflect.apply(r6, r15, [r16]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 685:
              handler = 713;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 704:
              handler = 713;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 713:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 732; continue; }
              r1[3] = r5;
              block = 62; continue;
            case 732:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 741:
              handler = -1;
              if (r3 === r5) { block = 773; continue; }
              if (r3 === r4) { block = 761; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 761:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 773:
              handler = -1;
              throw r0;
            case 775:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31304 · ?anon_0_
  function make31304(env) {
    return H.capture(function fn31304(arg1) {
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
              if (r0 === r4) { block = 927; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 5;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = globalThis;
              r12 = 4;
              r11 = "directory";
              r10 = "/";
              r9 = "";
              r8 = 6;
              if (r18 === r7) { block = 893; continue; }
            case 72:
              handler = 832;
              r2 = r4;
              r1[9] = r4;
              r18 = r1[8];
              if (r16 === r18) { block = 702; continue; }
              if (r5 === r18) { block = 679; continue; }
              if (r4 === r18) { block = 448; continue; }
              if (r7 === r18) { block = 425; continue; }
              if (r12 === r18) { block = 208; continue; }
              if (r17 === r18) { block = 188; continue; }
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 149; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r18 = r18 + r0;
              r19[3] = r18;
              r1[6] = r16;
              block = 260; continue;
            case 149:
              handler = 832;
              r1[6] = r16;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 179:
              handler = 832;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 188:
              handler = 832;
              r18 = r1[7];
              r6 = r18;
              r1[6] = r16;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 208:
              handler = 832;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 393; continue; }
              r18 = r1[4];
              r18[2] = r0;
              r1[6] = r16;
              r18[3] = r16;
              r18 = r18[2];
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 260:
              handler = 832;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r1[1] = r18;
              if (r18 === r14) { block = 366; continue; }
              r18 = r1[4];
              r19 = r1[5];
              r1[6] = r7;
              r18[4] = r20;
              r20 = r18[3];
              r1[3] = r20;
              r19 = r19[58];
              r21 = r18[0];
              r20 = r18[4];
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r9, [r21, r10, r20]);
              r19 = Reflect.apply(r19, r14, [r18]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 366:
              handler = 832;
              r18 = r1[4];
              r19 = r18[3];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 393:
              handler = 832;
              r1[6] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 416:
              handler = 832;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 425:
              handler = 832;
              r1[6] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 448:
              handler = 832;
              if (r3 === r5) { block = 670; continue; }
              if (r3 === r4) { block = 647; continue; }
              r18 = r1[4];
              r18[1] = r0;
              r1[6] = r16;
              r19 = r18[1];
              if (r19) { block = 500; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: 0, done: true};
              return r19;
            case 500:
              handler = 832;
              r18 = r18[1];
              r18 = r18.type;
              if (!(r18 === r11)) { block = 581; continue; }
              r18 = r1[4];
              r19 = r1[5];
              r1[6] = r4;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.ls;
              r18 = r18[0];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[8] = r12;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 581:
              handler = 832;
              r18 = r1[4];
              r20 = H.globalValue("Number");
              r19 = r20.isFinite;
              r18 = r18[1];
              r18 = r18.size;
              r18 = Reflect.apply(r19, r20, [r18]);
              r19 = 0;
              if (!r18) { block = 628; continue; }
              r18 = r1[4];
              r18 = r18[1];
              r19 = r18.size;
            case 628:
              handler = 832;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 647:
              handler = 832;
              r1[6] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 670:
              handler = 832;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 679:
              handler = 832;
              r1[6] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: 0, done: true};
              return r18;
            case 702:
              handler = 832;
              if (r3 === r5) { block = 823; continue; }
              if (r3 === r4) { block = 804; continue; }
              r1[5] = r15;
              r18 = H.scope(null);
              r1[4] = r18;
              r20 = r1[0];
              r18[0] = r20;
              r18[1] = r14;
              r18[2] = r14;
              r18[3] = r14;
              r18[4] = r14;
              r1[6] = r5;
              r18 = r15[3];
              r18 = r18.default;
              r19 = r18.fs;
              r18 = r19.stat;
              r19 = Reflect.apply(r18, r19, [r20]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 804:
              handler = 832;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 823:
              handler = 832;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 832:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[7] = r18;
              r18 = r1[6];
              if (r16 === r18) { block = 884; continue; }
              if (r5 === r18) { block = 875; continue; }
              if (r4 === r18) { block = 866; continue; }
              r1[8] = r17;
              block = 72; continue;
            case 866:
              handler = -1;
              r1[8] = r7;
              block = 72; continue;
            case 875:
              handler = -1;
              r1[8] = r5;
              block = 72; continue;
            case 884:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 893:
              handler = -1;
              if (r3 === r5) { block = 925; continue; }
              if (r3 === r4) { block = 913; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 913:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 925:
              handler = -1;
              throw r0;
            case 927:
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

  // F31305 · ?anon_0_
  function make31305(env) {
    return H.capture(function fn31305() {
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
              if (r0 === r4) { block = 838; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = 4;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r8 = 5;
              if (r16 === r7) { block = 804; continue; }
            case 65:
              handler = 756;
              r2 = r4;
              r1[9] = r4;
              r16 = r1[8];
              if (r15 === r16) { block = 605; continue; }
              if (r5 === r16) { block = 582; continue; }
              if (r4 === r16) { block = 275; continue; }
              if (r7 === r16) { block = 255; continue; }
              if (r12 === r16) { block = 180; continue; }
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 141; continue; }
              r16 = r1[2];
              r17 = r1[4];
              r16 = r16 + r0;
              r17[2] = r16;
              r1[6] = r15;
              block = 327; continue;
            case 141:
              handler = 756;
              r1[6] = r15;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 171:
              handler = 756;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 180:
              handler = 756;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 227; continue; }
              r17 = r1[3];
              r16 = r1[4];
              r17 = r17 + r0;
              r16[2] = r17;
              r17 = r16[2];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 227:
              handler = 756;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 246:
              handler = 756;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 255:
              handler = 756;
              r16 = r1[7];
              r6 = r16;
              r1[6] = r15;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 275:
              handler = 756;
              if (r3 === r5) { block = 573; continue; }
              if (r3 === r4) { block = 550; continue; }
              r16 = r1[4];
              r16[1] = r0;
              r1[6] = r15;
              r16[2] = r15;
              r16 = r16[1];
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 327:
              handler = 756;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[0] = r16;
              if (r16 === r13) { block = 471; continue; }
              r16 = r1[4];
              r17 = r1[5];
              r1[6] = r4;
              r16[3] = r18;
              r18 = r17[56];
              r17 = r18.test;
              r16 = r16[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 393; continue; }
              r1[6] = r15;
              block = 327; continue;
            case 393:
              handler = 756;
              r16 = r1[4];
              r17 = r1[5];
              r18 = r16[2];
              r1[2] = r18;
              r17 = r17[58];
              r19 = r16[0];
              r18 = r16[3];
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r9, [r19, r10, r18]);
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 471:
              handler = 756;
              r17 = r1[4];
              r16 = r1[5];
              r17 = r17[2];
              r1[3] = r17;
              r17 = r16[58];
              r18 = r16[0];
              r16 = r16[1];
              r16 = r16[9];
              r16 = Reflect.apply(r18, r13, [r16]);
              r16 = r16.chunkCacheDir;
              r16 = Reflect.apply(r16, r13, []);
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[8] = r12;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 550:
              handler = 756;
              r1[6] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 573:
              handler = 756;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 582:
              handler = 756;
              r1[6] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: 0, done: true};
              return r16;
            case 605:
              handler = 756;
              if (r3 === r5) { block = 747; continue; }
              if (r3 === r4) { block = 728; continue; }
              r1[5] = r14;
              r17 = H.scope(null);
              r1[4] = r17;
              r17[0] = r13;
              r17[1] = r13;
              r17[2] = r13;
              r17[3] = r13;
              r16 = r14[3];
              r18 = r16.default;
              r18 = r18.fs;
              r18 = r18.dirs;
              r18 = r18.DocumentDir;
              r17[0] = r18;
              r1[6] = r5;
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.ls;
              r17 = Reflect.apply(r16, r17, [r18]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 728:
              handler = 756;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 747:
              handler = 756;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 756:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[7] = r16;
              r16 = r1[6];
              if (r15 === r16) { block = 795; continue; }
              if (r5 === r16) { block = 786; continue; }
              r1[8] = r7;
              block = 65; continue;
            case 786:
              handler = -1;
              r1[8] = r5;
              block = 65; continue;
            case 795:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 804:
              handler = -1;
              if (r3 === r5) { block = 836; continue; }
              if (r3 === r4) { block = 824; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 824:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 836:
              handler = -1;
              throw r0;
            case 838:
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

  // F31306 · ?anon_0_
  function make31306(env) {
    return H.capture(function fn31306() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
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
              if (r0 === r4) { block = 1187; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 6;
              r18 = 8;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = 4;
              r13 = globalThis;
              r12 = "/";
              r11 = "";
              r10 = 5;
              r9 = 9;
              r8 = 7;
              if (r20 === r7) { block = 1153; continue; }
            case 77:
              handler = 1079;
              r2 = r4;
              r1[7] = r4;
              r20 = r1[6];
              if (r17 === r20) { block = 905; continue; }
              if (r5 === r20) { block = 882; continue; }
              if (r4 === r20) { block = 575; continue; }
              if (r7 === r20) { block = 555; continue; }
              if (r14 === r20) { block = 447; continue; }
              if (r10 === r20) { block = 328; continue; }
              if (r19 === r20) { block = 315; continue; }
              if (r8 === r20) { block = 242; continue; }
              if (r18 === r20) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 179; continue; }
              r21 = r1[2];
              r22 = r21[2];
              r20 = r21[7];
              r20 = r22 + r20;
              r21[2] = r20;
              r1[5] = r17;
              block = 215; continue;
            case 179:
              handler = 1079;
              r1[5] = r17;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 202:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 211:
              handler = 1079;
              r1[5] = r17;
            case 215:
              handler = 1079;
              r20 = r1[2];
              r21 = r20[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 242:
              handler = 1079;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 276; continue; }
              r21 = r1[2];
              r22 = r21[2];
              r20 = r21[5];
              r20 = r22 + r20;
              r21[2] = r20;
              r1[5] = r4;
              block = 319; continue;
            case 276:
              handler = 1079;
              r1[5] = r17;
              r20 = r1[0];
              H.close(r20, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 306:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 315:
              handler = 1079;
              r1[5] = r4;
            case 319:
              handler = 1079;
              r1[5] = r17;
              block = 627; continue;
            case 328:
              handler = 1079;
              if (r3 === r5) { block = 438; continue; }
              if (r3 === r4) { block = 408; continue; }
              r20 = r1[2];
              r20[5] = r0;
              r21 = r1[3];
              r1[5] = r7;
              r21 = r21[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.unlink;
              r20 = r20[4];
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 408:
              handler = 1079;
              r1[5] = r17;
              r20 = r1[0];
              H.close(r20, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 438:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 447:
              handler = 1079;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 527; continue; }
              r20 = r1[2];
              r20[7] = r0;
              r21 = r1[3];
              r1[5] = r14;
              r21 = r21[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.unlink;
              r20 = r20[6];
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 527:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 546:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 555:
              handler = 1079;
              r20 = r1[4];
              r6 = r20;
              r1[5] = r17;
              r21 = r1[0];
              H.close(r21, true);
              throw r20;
            case 575:
              handler = 1079;
              if (r3 === r5) { block = 873; continue; }
              if (r3 === r4) { block = 850; continue; }
              r20 = r1[2];
              r20[1] = r0;
              r1[5] = r17;
              r20[2] = r17;
              r20 = r20[1];
              r1[1] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[1] = r21;
              r1[0] = r20;
            case 627:
              handler = 1079;
              r21 = r1[1];
              r20 = r1[0];
              step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
              r1[0] = r20;
              if (r20 === r15) { block = 771; continue; }
              r20 = r1[2];
              r21 = r1[3];
              r1[5] = r4;
              r20[3] = r22;
              r22 = r21[56];
              r21 = r22.test;
              r20 = r20[3];
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 693; continue; }
              r1[5] = r17;
              block = 627; continue;
            case 693:
              handler = 1079;
              r20 = r1[2];
              r21 = r1[3];
              r24 = r20[0];
              r23 = r20[3];
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r22 = Reflect.apply(r22, r11, [r24, r12, r23]);
              r20[4] = r22;
              r21 = r21[58];
              r20 = r20[4];
              r21 = Reflect.apply(r21, r15, [r20]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 771:
              handler = 1079;
              r20 = r1[2];
              r21 = r1[3];
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r15, [r22]);
              r22 = r22.chunkCacheDir;
              r22 = Reflect.apply(r22, r15, []);
              r20[6] = r22;
              r21 = r21[58];
              r20 = r20[6];
              r21 = Reflect.apply(r21, r15, [r20]);
              r1[6] = r14;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 850:
              handler = 1079;
              r1[5] = r17;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 873:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 882:
              handler = 1079;
              r1[5] = r17;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: 0, done: true};
              return r20;
            case 905:
              handler = 1079;
              if (r3 === r5) { block = 1070; continue; }
              if (r3 === r4) { block = 1051; continue; }
              r1[3] = r16;
              r20 = H.scope(null);
              r1[2] = r20;
              r20[0] = r15;
              r20[1] = r15;
              r20[2] = r15;
              r20[3] = r15;
              r20[4] = r15;
              r20[5] = r15;
              r20[6] = r15;
              r20[7] = r15;
              r21 = r16[3];
              r21 = r21.default;
              r21 = r21.fs;
              r21 = r21.dirs;
              r22 = r21.DocumentDir;
              r20[0] = r22;
              r1[5] = r5;
              r20 = r16[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.ls;
              r21 = Reflect.apply(r20, r21, [r22]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1051:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1070:
              handler = 1079;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1079:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[4] = r20;
              r20 = r1[5];
              if (r17 === r20) { block = 1144; continue; }
              if (r5 === r20) { block = 1135; continue; }
              if (r4 === r20) { block = 1126; continue; }
              if (r7 === r20) { block = 1117; continue; }
              r1[6] = r18;
              block = 77; continue;
            case 1117:
              handler = -1;
              r1[6] = r19;
              block = 77; continue;
            case 1126:
              handler = -1;
              r1[6] = r7;
              block = 77; continue;
            case 1135:
              handler = -1;
              r1[6] = r5;
              block = 77; continue;
            case 1144:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1153:
              handler = -1;
              if (r3 === r5) { block = 1185; continue; }
              if (r3 === r4) { block = 1173; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1173:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1185:
              handler = -1;
              throw r0;
            case 1187:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36296
  function make36296(env) {
    return H.capture(function fn36296(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      r2 = r3.url;
      if (!(!(typeof r2 === "string"))) {
        r2 = r3.size;
        if (!(!(typeof r2 === "number"))) {
          r2 = globalThis;
          r5 = H.globalValue("Number");
          r4 = r5.isSafeInteger;
          r2 = r3.size;
          r2 = Reflect.apply(r4, r5, [r2]);
          if (r2) {
            r2 = r3.size;
            r0 = 0;
            if (!(r2 <= r0)) {
              r2 = r3.sha256;
              if (!(!(typeof r2 === "string"))) {
                r5 = new RegExp("^[a-f0-9]{64}$", "i");
                r4 = r5.test;
                r2 = r3.sha256;
                r2 = Reflect.apply(r4, r5, [r2]);
                if (r2) {
                  r5 = env;
                  r2 = {url: null, size: null, sha256: null};
                  r4 = env.p;
                  r7 = r5[0];
                  r6 = r3.url;
                  r8 = r4[0];
                  r4 = r4[1];
                  r5 = r4[4];
                  r1 = void 0;
                  r5 = Reflect.apply(r8, r1, [r5]);
                  r5 = r5.validateUpdateUrl;
                  r4 = r4[5];
                  r4 = Reflect.apply(r8, r1, [r4]);
                  r4 = r4.t;
                  r4 = Reflect.apply(r5, r1, [r6, r7, r4]);
                  r2.url = r4;
                  r4 = r3.size;
                  r2.size = r4;
                  r4 = r3.sha256;
                  r3 = r4.toLowerCase;
                  r3 = Reflect.apply(r3, r4, []);
                  r2.sha256 = r3;
                  return r2;
                }
              }
            }
          }
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.t;
      r2 = "update.error.manifestEntry";
      r11 = Reflect.apply(r3, r1, [r2]);
      r3 = void 0;
      r12 = r3;
      r2 = Reflect.construct(r4, [r11]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F36297
  function make36297(env) {
    return H.capture(function fn36297(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F36298
  function make36298(env) {
    return H.capture(function fn36298(arg1) {
      return arg1.url;
    }, env);
  }

  // F36299
  function make36299(env) {
    return H.capture(function fn36299(arg1) {
      return arg1.sha256;
    }, env);
  }

  // F36300
  function make36300(env) {
    return H.capture(function fn36300() {
      const get_p = env.p;
      const value = get_p[13];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      const value5 = env[4];
      return value(value2, value3, value4, value5);
    }, env);
  }

  // F36301
  function make36301(env) {
    return H.capture(function fn36301() {
      const global_Error = H.globalValue("Error");
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_t = value4.t;
      const value5 = env[2];
      const value6 = {status: 0};
      const value7 = get_t(value5, value6);
      const value8 = Reflect.construct(global_Error, [value7]);
      const value9 = H.isObject(value8) ? value8 : void 0;
      throw value9;
    }, env);
  }

  // F36302
  function make36302(env) {
    return H.capture(function fn36302() {
      return void 0;
    }, env);
  }

  // F36303
  function make36303(env) {
    return H.capture(function fn36303(arg1) {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_unlink = get_fs.unlink;
      const value2 = Reflect.apply(get_unlink, get_fs, [arg1]);
      const get_catch = value2.catch;
      const value3 = make38187(void 0);
      return Reflect.apply(get_catch, value2, [value3]);
    }, env);
  }

  // F36304
  function make36304(env) {
    return H.capture(function fn36304() {
      return void 0;
    }, env);
  }

  // F36305
  function make36305(env) {
    return H.capture(function fn36305(arg1) {
      return arg1 === "..";
    }, env);
  }

  // F36306
  function make36306(env) {
    return H.capture(function fn36306() {
      return null;
    }, env);
  }

  // F36307 · track
  function make36307(env) {
    return H.capture(function track(arg1, arg2, arg3) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[5];
      const value2 = Reflect.apply(get_max, global_Math, [value, arg1]);
      env[5] = value2;
      const value3 = env[1];
      value3(value2, arg2, arg3);
      return void 0;
    }, env);
  }

  // F36308
  function make36308(env) {
    return H.capture(function fn36308() {
      return void 0;
    }, env);
  }

  // F36309
  function make36309(env) {
    return H.capture(function fn36309() {
      return void 0;
    }, env);
  }

  // F36310
  function make36310(env) {
    return H.capture(function fn36310() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38188(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38189(scope);
    }, env);
  }

  // F36311
  function make36311(env) {
    return H.capture(function fn36311() {
      const value = env[16];
      return value();
    }, env);
  }

  // F36312
  function make36312(env) {
    return H.capture(function fn36312() {
      return null;
    }, env);
  }

  // F36313 · partPathOf
  function make36313(env) {
    return H.capture(function partPathOf(arg1) {
      const value = env[1];
      const global_String = H.globalValue("String");
      const value2 = global_String(arg1);
      const get_padStart = value2.padStart;
      const value3 = Reflect.apply(get_padStart, value2, [4, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "/chunk-", value3, ".bin"]);
    }, env);
  }

  // F36314 · rangeOf
  function make36314(env) {
    return H.capture(function rangeOf(arg1) {
      const get_p = env.p;
      const value = get_p[37];
      const value2 = arg1 * value;
      const value3 = {start: null, end: null};
      value3.start = value2;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value4 = env[2];
      const value5 = value2 + value;
      const value6 = Reflect.apply(get_min, global_Math, [value4, value5]);
      const value7 = value6 - 1;
      value3.end = value7;
      return value3;
    }, env);
  }

  // F36315
  function make36315(env) {
    return H.capture(function fn36315() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38190(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38191(scope);
    }, env);
  }

  // F36316
  function make36316(env) {
    return H.capture(function fn36316() {
      const value = env[11];
      return value();
    }, env);
  }

  // F36317
  function make36317(env) {
    return H.capture(function fn36317() {
      return null;
    }, env);
  }

  // F36318
  function make36318(env) {
    return H.capture(function fn36318() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_downloadNatively = value4.downloadNatively;
      const value5 = {url: null, headers: null, body: "", destPath: null, method: "GET", idleTimeoutMs: 20000, totalTimeoutMs: 300000, maxAttempts: 2};
      const value6 = env[0];
      value5.url = value6;
      const value7 = {range: null, "accept-encoding": "identity"};
      const value8 = env[1];
      const value9 = env[2];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value10 = Reflect.apply(get_concat, "bytes=", [value8, "-", value9]);
      value7.range = value10;
      value5.headers = value7;
      const value11 = env[3];
      value5.destPath = value11;
      return get_downloadNatively(value5);
    }, env);
  }

  // F36319
  function make36319(env) {
    return H.capture(function fn36319() {
      return null;
    }, env);
  }

  // F36320
  function make36320(env) {
    return H.capture(function fn36320(arg1, arg2) {
      const value = env[0];
      const global_String = H.globalValue("String");
      const value2 = global_String(arg2);
      const get_padStart = value2.padStart;
      const value3 = Reflect.apply(get_padStart, value2, [4, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "/chunk-", value3, ".bin"]);
    }, env);
  }

  // F36321
  function make36321(env) {
    return H.capture(function fn36321(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F36322
  function make36322(env) {
    return H.capture(function fn36322() {
      return void 0;
    }, env);
  }

  // F36323
  function make36323(env) {
    return H.capture(function fn36323() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38192(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38193(scope);
    }, env);
  }

  // F36324
  function make36324(env) {
    return H.capture(function fn36324() {
      const value = env[13];
      return value();
    }, env);
  }

  // F36325
  function make36325(env) {
    return H.capture(function fn36325(arg1) {
      const value = env[2];
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value2 = env[14];
      const value3 = Reflect.apply(get_min, global_Math, [arg1, value2]);
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[5];
      const value7 = value4(value6);
      const get_t = value7.t;
      const value8 = get_t("update.progress.bundleStart");
      return value(value3, value2, value8);
    }, env);
  }

  // F36326
  function make36326(env) {
    return H.capture(function fn36326() {
      return null;
    }, env);
  }

  // F36327
  function make36327(env) {
    return H.capture(function fn36327() {
      return void 0;
    }, env);
  }

  // F36328
  function make36328(env) {
    return H.capture(function fn36328(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = "";
      r1 = r4 === r1;
      if (!(r1)) {
        r2 = "..";
        r1 = r4 === r2;
      }
      if (!(r1)) {
        r3 = r4.startsWith;
        r2 = "\\";
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F36329
  function make36329(env) {
    return H.capture(function fn36329() {
      return void 0;
    }, env);
  }

  // F36330
  function make36330(env) {
    return H.capture(function fn36330() {
      return void 0;
    }, env);
  }

  // F36331
  function make36331(env) {
    return H.capture(function fn36331() {
      return void 0;
    }, env);
  }

  // F36332
  function make36332(env) {
    return H.capture(function fn36332() {
      return void 0;
    }, env);
  }

  // F36333
  function make36333(env) {
    return H.capture(function fn36333(arg1) {
      const value = env[56];
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F36334
  function make36334(env) {
    return H.capture(function fn36334() {
      return void 0;
    }, env);
  }

  // F38187
  function make38187(env) {
    return H.capture(function fn38187() {
      return void 0;
    }, env);
  }

  // F38188
  function make38188(env) {
    return H.capture(function fn38188() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38843(scope));
    }, env);
  }

  // F38189 · worker
  function make38189(env) {
    return H.capture(function worker() {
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

  // F38190
  function make38190(env) {
    return H.capture(function fn38190() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38844(scope));
    }, env);
  }

  // F38191 · worker
  function make38191(env) {
    return H.capture(function worker() {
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

  // F38192
  function make38192(env) {
    return H.capture(function fn38192() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38845(scope));
    }, env);
  }

  // F38193 · worker
  function make38193(env) {
    return H.capture(function worker() {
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

  // F38843 · ?anon_0_
  function make38843(env) {
    return H.capture(function fn38843() {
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
              if (r0 === r4) { block = 619; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 582; continue; }
              handler = 571;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 253; continue; }
              r9 = 1;
              if (r3 === r9) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r5 = r7.p;
              r12 = r5[10];
              r11 = r8[0];
              r10 = r8[2];
              r12[r11] = r10;
              r10 = r5[11];
              r8 = r8[1];
              r8 = r8.size;
              r10 = r10 + r8;
              r5[11] = r10;
              r8 = r5[12];
              r8 = r8 + r9;
              r5[12] = r8;
              r9 = r5[2];
              r8 = r5[8];
              r8 = r8.fileSize;
              r7 = r7.p.p;
              r12 = r7[0];
              r7 = r7[1];
              r11 = r7[5];
              r7 = void 0;
              r11 = Reflect.apply(r12, r7, [r11]);
              r12 = r11.t;
              r11 = {done: null, total: null};
              r13 = r5[12];
              r11.done = r13;
              r5 = r5[9];
              r5 = r5.length;
              r11.total = r5;
              r5 = "update.progress.apkChunks";
              r5 = Reflect.apply(r12, r7, [r5, r11]);
              r5 = Reflect.apply(r9, r7, [r10, r8, r5]);
              block = 301; continue;
            case 225:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 244:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 253:
              handler = 571;
              r5 = 1;
              if (r3 === r5) { block = 562; continue; }
              if (r3 === r4) { block = 543; continue; }
              r5 = env.p;
              r1[1] = r5;
              r7 = H.scope(null);
              r1[0] = r7;
              r5 = void 0;
              r7[0] = r5;
              r7[1] = r5;
              r7[2] = r5;
            case 301:
              handler = 571;
              r8 = r1[0];
              r5 = r1[1];
              r7 = r5.p;
              r9 = r7[15];
              r8[0] = r9;
              r5 = 1;
              r9 = r9 + r5;
              r7[15] = r9;
              r8 = r8[0];
              r7 = r7[9];
              r7 = r7.length;
              if (r8 >= r7) { block = 524; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r8 = r8[10];
              r7 = r7[0];
              r7 = r8[r7];
              if (typeof r7 === "string") { block = 301; continue; }
              r8 = r1[0];
              r9 = r1[1];
              r7 = r9.p;
              r11 = r7[9];
              r10 = r8[0];
              r10 = r11[r10];
              r8[1] = r10;
              r9 = r9.p.p;
              r11 = r9[0];
              r10 = r9[1];
              r10 = r10[9];
              r12 = void 0;
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r10.chunkCachePath;
              r10 = r8[1];
              r10 = r10.sha256;
              r10 = Reflect.apply(r11, r12, [r10]);
              r8[2] = r10;
              r11 = r9[24];
              r9 = r8[1];
              r17 = r9.url;
              r16 = r8[2];
              r8 = r8[1];
              r15 = r8.sha256;
              r14 = r7[4];
              r18 = void 0;
              r7 = Reflect.apply(r11, r18, [r17, r16, r15, r14]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 524:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 543:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 562:
              handler = 571;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 571:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 582:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 617; continue; }
              if (r3 === r4) { block = 605; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 605:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 617:
              handler = -1;
              throw r0;
            case 619:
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

  // F38844 · ?anon_0_
  function make38844(env) {
    return H.capture(function fn38844() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 561; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 524; continue; }
              handler = 513;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 244; continue; }
              r10 = 1;
              if (r3 === r10) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r5 = r7.p;
              r9 = r5[6];
              r11 = r8[2];
              r8 = r8[1];
              r8 = r11 - r8;
              r8 = r8 + r10;
              r10 = r9 + r8;
              r5[6] = r10;
              r9 = r5[3];
              r8 = r5[2];
              r7 = r7.p.p;
              r12 = r7[0];
              r7 = r7[1];
              r11 = r7[5];
              r7 = void 0;
              r11 = Reflect.apply(r12, r7, [r11]);
              r12 = r11.t;
              r11 = {done: null, total: null};
              r13 = globalThis;
              r16 = H.globalValue("Math");
              r15 = r16.min;
              r14 = r5[10];
              r13 = r5[5];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r11.done = r13;
              r5 = r5[5];
              r11.total = r5;
              r5 = "update.progress.apkChunks";
              r5 = Reflect.apply(r12, r7, [r5, r11]);
              r5 = Reflect.apply(r9, r7, [r10, r8, r5]);
              block = 292; continue;
            case 216:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 235:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 244:
              handler = 513;
              r5 = 1;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 485; continue; }
              r5 = env.p;
              r1[1] = r5;
              r7 = H.scope(null);
              r1[0] = r7;
              r5 = void 0;
              r7[0] = r5;
              r7[1] = r5;
              r7[2] = r5;
            case 292:
              handler = 513;
              r8 = r1[0];
              r5 = r1[1];
              r7 = r5.p;
              r5 = r7[10];
              r8[0] = r5;
              r9 = r7[10];
              r5 = 1;
              r9 = r9 + r5;
              r7[10] = r9;
              r8 = r8[0];
              r7 = r7[5];
              if (r8 >= r7) { block = 466; continue; }
              r8 = r1[0];
              r9 = r1[1];
              r7 = r9.p;
              r11 = r7[8];
              r10 = r8[0];
              r13 = void 0;
              r10 = Reflect.apply(r11, r13, [r10]);
              r11 = r10.start;
              r8[1] = r11;
              r10 = r10.end;
              r8[2] = r10;
              r9 = r9.p.p;
              r12 = r9[43];
              r9 = r7[0];
              r11 = r9.downloadUrl;
              r20 = r8[1];
              r19 = r8[2];
              r14 = r7[7];
              r8 = r8[0];
              r18 = Reflect.apply(r14, r13, [r8]);
              r17 = r7[4];
              r22 = void 0;
              r21 = r11;
              r7 = Reflect.apply(r12, r22, [r21, r20, r19, r18, r17]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 466:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 485:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 504:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 513:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 524:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 559; continue; }
              if (r3 === r4) { block = 547; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 547:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 559:
              handler = -1;
              throw r0;
            case 561:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38845 · ?anon_0_
  function make38845(env) {
    return H.capture(function fn38845() {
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
              if (r0 === r4) { block = 613; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 576; continue; }
              handler = 565;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 247; continue; }
              r9 = 1;
              if (r3 === r9) { block = 238; continue; }
              if (r3 === r4) { block = 219; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r5 = r7.p;
              r12 = r5[7];
              r11 = r8[0];
              r10 = r8[2];
              r12[r11] = r10;
              r10 = r5[8];
              r8 = r8[1];
              r8 = r8.size;
              r10 = r10 + r8;
              r5[8] = r10;
              r8 = r5[9];
              r8 = r8 + r9;
              r5[9] = r8;
              r9 = r5[2];
              r8 = r5[6];
              r7 = r7.p.p;
              r12 = r7[0];
              r7 = r7[1];
              r11 = r7[5];
              r7 = void 0;
              r11 = Reflect.apply(r12, r7, [r11]);
              r12 = r11.t;
              r11 = {done: null, total: null};
              r13 = r5[9];
              r11.done = r13;
              r5 = r5[5];
              r5 = r5.length;
              r11.total = r5;
              r5 = "update.progress.chunks";
              r5 = Reflect.apply(r12, r7, [r5, r11]);
              r5 = Reflect.apply(r9, r7, [r10, r8, r5]);
              block = 295; continue;
            case 219:
              handler = 565;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 238:
              handler = 565;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 247:
              handler = 565;
              r5 = 1;
              if (r3 === r5) { block = 556; continue; }
              if (r3 === r4) { block = 537; continue; }
              r5 = env.p;
              r1[1] = r5;
              r7 = H.scope(null);
              r1[0] = r7;
              r5 = void 0;
              r7[0] = r5;
              r7[1] = r5;
              r7[2] = r5;
            case 295:
              handler = 565;
              r8 = r1[0];
              r5 = r1[1];
              r7 = r5.p;
              r9 = r7[12];
              r8[0] = r9;
              r5 = 1;
              r9 = r9 + r5;
              r7[12] = r9;
              r8 = r8[0];
              r7 = r7[5];
              r7 = r7.length;
              if (r8 >= r7) { block = 518; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p;
              r8 = r8[7];
              r7 = r7[0];
              r7 = r8[r7];
              if (typeof r7 === "string") { block = 295; continue; }
              r8 = r1[0];
              r9 = r1[1];
              r7 = r9.p;
              r11 = r7[5];
              r10 = r8[0];
              r10 = r11[r10];
              r8[1] = r10;
              r9 = r9.p.p;
              r11 = r9[0];
              r10 = r9[1];
              r10 = r10[9];
              r12 = void 0;
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r10.chunkCachePath;
              r10 = r8[1];
              r10 = r10.sha256;
              r10 = Reflect.apply(r11, r12, [r10]);
              r8[2] = r10;
              r11 = r9[24];
              r9 = r8[1];
              r17 = r9.url;
              r16 = r8[2];
              r8 = r8[1];
              r15 = r8.sha256;
              r14 = r7[3];
              r18 = void 0;
              r7 = Reflect.apply(r11, r18, [r17, r16, r15, r14]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 518:
              handler = 565;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 537:
              handler = 565;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 556:
              handler = 565;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 565:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 576:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 611; continue; }
              if (r3 === r4) { block = 599; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 599:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 611:
              handler = -1;
              throw r0;
            case 613:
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

  return make1194(void 0);
};
