// Metro 1222 · DownloadClockSkew
module.exports = function(H) {
  // F1223
  function make1223(env) {
    return H.capture(function module1222(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make9344(scope);
      scope[6] = make9346(scope);
      const fn_openDownloadEnvelope = make9347(scope);
      scope[7] = fn_openDownloadEnvelope;
      scope[8] = make9348(void 0);
      const fn_clockSkewFromError = make9349(scope);
      scope[9] = fn_clockSkewFromError;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DownloadClockSkew = void 0;
      exports.adoptClockSkew = make9352(scope);
      exports.applyClockSkew = make9350(void 0);
      exports.clockSkewFromError = fn_clockSkewFromError;
      exports.looksLikeClockSkew = make9351(scope);
      exports.openDownloadEnvelope = fn_openDownloadEnvelope;
      exports.openFileChunk = make9342(scope);
      exports.openFileNative = make9343(scope);
      exports.recoverFileNative = make9345(scope);
      exports.sealDownloadRequest = make9341(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 12;
      scope[4] = 8388608;
      const global_Error = H.globalValue("Error");
      const value5 = H.derived(make9353(scope), global_Error);
      scope[10] = value5;
      exports.DownloadClockSkew = value5;
      return void 0;
    }, env);
  }

  // F9341 · sealDownloadRequest
  function make9341(env) {
    return H.capture(function sealDownloadRequest(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r4 = arg1;
      r3 = r4.proto;
      r1 = null;
      r0 = 2;
      r14 = null;
      if (!(!(r3 === r0))) {
        r3 = r4.deviceKey;
        r14 = null;
        if (r3) {
          r3 = r4.keyId;
          r14 = null;
          if (r3) {
            r3 = {proto: 2, deviceKey: null, keyId: null, clockSkewMs: null};
            r5 = r4.deviceKey;
            r3.deviceKey = r5;
            r5 = r4.keyId;
            r3.keyId = r5;
            r4 = r4.clockSkewMs;
            if (!(r4)) {
              r4 = 0;
            }
            r3.clockSkewMs = r4;
            r14 = r3;
          }
        }
      }
      if (!(r14)) {
        return r1;
      }
      r3 = env;
      r4 = arg2;
      r12 = r3[0];
      r10 = r3[1];
      r3 = r10[2];
      r1 = void 0;
      r3 = Reflect.apply(r12, r1, [r3]);
      r3 = r3.deriveSessionKeysFor;
      r9 = Reflect.apply(r3, r1, [r14]);
      r13 = globalThis;
      r3 = H.globalValue("String");
      r6 = Reflect.apply(r3, r1, [r4]);
      r5 = r6.replace;
      r3 = "";
      r4 = new RegExp("^[a-z]+:\\/\\/[^/]+", "i");
      r6 = Reflect.apply(r5, r6, [r4, r3]);
      r5 = r6.indexOf;
      r4 = "?";
      r4 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      r5 = r6;
      if (!(!(r4 >= r0))) {
        r7 = r6.slice;
        r5 = Reflect.apply(r7, r6, [r0, r4]);
      }
      r2 = r4 >= r0;
      r11 = r3;
      if (r2) {
        r3 = r6.slice;
        r11 = Reflect.apply(r3, r6, [r4]);
      }
      r4 = r5.indexOf;
      r3 = r10[3];
      r3 = Reflect.apply(r12, r1, [r3]);
      r3 = r3.API_BASE;
      r4 = Reflect.apply(r4, r5, [r3]);
      r7 = r5;
      if (!(!(r4 >= r0))) {
        r3 = r5.slice;
        r7 = Reflect.apply(r3, r5, [r4]);
      }
      r8 = arg3;
      r4 = H.globalValue("Date");
      r3 = r4.now;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r14.clockSkewMs;
      r6 = r4 - r3;
      r3 = r10[4];
      r3 = Reflect.apply(r12, r1, [r3]);
      r3 = r3.randomNonce;
      r17 = Reflect.apply(r3, r1, []);
      r3 = r10[5];
      r3 = Reflect.apply(r12, r1, [r3]);
      r3 = r3.bytesToBase64Url;
      r5 = Reflect.apply(r3, r1, [r17]);
      r3 = r10[5];
      r3 = Reflect.apply(r12, r1, [r3]);
      r4 = r3.bytesToBase64;
      r3 = r10[5];
      r3 = Reflect.apply(r12, r1, [r3]);
      r16 = r3.seal;
      r15 = r9.up;
      r3 = r10[5];
      r3 = Reflect.apply(r12, r1, [r3]);
      r3 = r3.utf8Bytes;
      r20 = Reflect.apply(r3, r1, [r8]);
      r3 = r10[5];
      r3 = Reflect.apply(r12, r1, [r3]);
      r18 = r3.upAad;
      r3 = "POST";
      r19 = Reflect.apply(r18, r1, [r3, r7]);
      r23 = void 0;
      r22 = r15;
      r21 = r17;
      r3 = Reflect.apply(r16, r23, [r22, r21, r20, r19]);
      r15 = Reflect.apply(r4, r1, [r3]);
      r8 = H.globalValue("JSON");
      r4 = r8.stringify;
      r3 = {v: 2, c: null};
      r3.c = r15;
      r4 = Reflect.apply(r4, r8, [r3]);
      r3 = r10[5];
      r3 = Reflect.apply(r12, r1, [r3]);
      r8 = r3.canonicalString;
      r3 = {method: "POST", path: null, query: null, ts: null, nonce: null, bodyBytes: null};
      r3.path = r7;
      r3.query = r11;
      r3.ts = r6;
      r3.nonce = r5;
      r11 = r10[5];
      r11 = Reflect.apply(r12, r1, [r11]);
      r11 = r11.utf8Bytes;
      r11 = Reflect.apply(r11, r1, [r4]);
      r3.bodyBytes = r11;
      r11 = Reflect.apply(r8, r1, [r3]);
      r3 = {headers: null, body: null, request: null};
      r8 = {"content-type": "application/json", "X-Dsh-Proto": "2", "X-Dsh-Key-Id": null, "X-Dsh-Ts": null, "X-Dsh-Nonce": null, "X-Dsh-Sig": null};
      r14 = r14.keyId;
      r8["X-Dsh-Key-Id"] = r14;
      r13 = H.globalValue("String");
      r13 = Reflect.apply(r13, r1, [r6]);
      r8["X-Dsh-Ts"] = r13;
      r8["X-Dsh-Nonce"] = r5;
      r10 = r10[5];
      r10 = Reflect.apply(r12, r1, [r10]);
      r10 = r10.sign;
      r9 = r9.sig;
      r9 = Reflect.apply(r10, r1, [r9, r11]);
      r8["X-Dsh-Sig"] = r9;
      r3.headers = r8;
      r3.body = r4;
      r4 = {method: "POST", path: null, ts: null, nonce: null};
      r4.path = r7;
      r4.ts = r6;
      r4.nonce = r5;
      r3.request = r4;
      return r3;
    }, env);
  }

  // F9342 · openFileChunk
  function make9342(env) {
    return H.capture(function openFileChunk(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = arg1;
              r20 = arg2;
              r2 = void 0;
              r9 = void 0;
              r3 = r6.proto;
              r1 = 2;
              if (!(r3 === r1)) { block = 599; continue; }
              r1 = r6.deviceKey;
              if (!r1) { block = 599; continue; }
              r1 = r6.keyId;
              if (!r1) { block = 599; continue; }
              r3 = r0[0];
              r4 = r0[1];
              r1 = r4[2];
              r1 = Reflect.apply(r3, r2, [r1]);
              r5 = r1.deriveSessionKeysFor;
              r1 = {proto: 2, deviceKey: null, keyId: null, clockSkewMs: null};
              r7 = r6.deviceKey;
              r1.deviceKey = r7;
              r7 = r6.keyId;
              r1.keyId = r7;
              r6 = r6.clockSkewMs;
              if (r6) { block = 117; continue; }
              r6 = 0;
            case 117:
              handler = -1;
              r8 = arg3;
              r1.clockSkewMs = r6;
              r1 = Reflect.apply(r5, r2, [r1]);
              r19 = r1.down;
              r10 = [];
              r1 = r8.length;
              r18 = 4;
              r1 = r18 <= r1;
              r7 = 0;
              r17 = 1;
              r6 = globalThis;
              r16 = false;
              r15 = 0;
              r14 = 0;
              r11 = 0;
              r5 = r3;
              if (!r1) { block = 378; continue; }
            case 175:
              handler = -1;
              r13 = H.globalValue("DataView");
              r27 = r8.buffer;
              r1 = r8.byteOffset;
              r26 = r1 + r14;
              r3 = void 0;
              r28 = r3;
              r25 = r18;
              r1 = Reflect.construct(r13, [r27, r26, r25]);
              r3 = H.isObject(r1) ? r1 : r3;
              r1 = r3.getUint32;
              r3 = Reflect.apply(r1, r3, [r7, r16]);
              r12 = r14 + r18;
              r1 = r0[3];
              r1 = r1 + r3;
              r21 = r12 + r1;
              r3 = r8.length;
              r1 = r15;
              if (r21 > r3) { block = 555; continue; }
              r3 = r8.subarray;
              r24 = Reflect.apply(r3, r8, [r12, r21]);
              r22 = r1 + r17;
              r3 = r0[0];
              r1 = r0[1];
              r12 = r1[5];
              r12 = Reflect.apply(r3, r2, [r12]);
              r23 = r12.fileAad;
              r13 = r20.path;
              r12 = r20.nonce;
              r23 = Reflect.apply(r23, r2, [r13, r12, r22]);
              handler = 517;
              r13 = r10.push;
              r12 = r1[5];
              r12 = Reflect.apply(r3, r2, [r12]);
              r12 = r12.open;
              r12 = Reflect.apply(r12, r2, [r19, r24, r23]);
              r12 = Reflect.apply(r13, r10, [r12]);
              handler = -1;
              r13 = r8.length;
              r12 = r21 + r18;
              r15 = r22;
              r14 = r21;
              r11 = r14;
              r4 = r1;
              r5 = r3;
              if (r12 <= r13) { block = 175; continue; }
            case 378:
              handler = -1;
              r8 = r8.length;
              if (!(r11 === r8)) { block = 481; continue; }
              r11 = r10.reduce;
              r8 = make21959(r2);
              r27 = Reflect.apply(r11, r10, [r8, r7]);
              r6 = H.globalValue("Uint8Array");
              r8 = void 0;
              r28 = r8;
              r6 = Reflect.construct(r6, [r27]);
              r6 = H.isObject(r6) ? r6 : r8;
              r9 = 0;
              r7 = r10;
              r8 = H.begin(r7);
            case 433:
              handler = -1;
              r10 = r7;
              step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
              r11 = r8;
              if (r11 === r2) { block = 479; continue; }
              handler = 472;
              r12 = r6.set;
              r11 = r9;
              r12 = Reflect.apply(r12, r6, [r10, r11]);
              r10 = r10.length;
              r9 = r11 + r10;
              block = 433; continue;
            case 472:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 479:
              handler = -1;
              return r6;
            case 481:
              handler = -1;
              r4 = r4[6];
              r4 = Reflect.apply(r5, r2, [r4]);
              r6 = r4.LocalizedError;
              r5 = void 0;
              r27 = "err.e2ee.fileTrailing";
              r28 = r5;
              r4 = Reflect.construct(r6, [r27]);
              r4 = H.isObject(r4) ? r4 : r5;
              throw r4;
            case 517:
              handler = -1;
              r4 = caught;
              r1 = r1[6];
              r1 = Reflect.apply(r3, r2, [r1]);
              r4 = r1.LocalizedError;
              r3 = void 0;
              r27 = "err.e2ee.fileVerify";
              r28 = r3;
              r1 = Reflect.construct(r4, [r27]);
              r1 = H.isObject(r1) ? r1 : r3;
              throw r1;
            case 555:
              handler = -1;
              r3 = r0[0];
              r1 = r0[1];
              r1 = r1[6];
              r1 = Reflect.apply(r3, r2, [r1]);
              r4 = r1.LocalizedError;
              r3 = void 0;
              r27 = "err.e2ee.fileTruncated";
              r28 = r3;
              r1 = Reflect.construct(r4, [r27]);
              r1 = H.isObject(r1) ? r1 : r3;
              throw r1;
            case 599:
              handler = -1;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[6];
              r0 = Reflect.apply(r1, r2, [r0]);
              r2 = r0.LocalizedError;
              r1 = void 0;
              r27 = "err.e2ee.fileKey";
              r28 = r1;
              r0 = Reflect.construct(r2, [r27]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9343 · openFileNative
  function make9343(env) {
    return H.capture(function openFileNative(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F9344 · _openFileNative
  function make9344(env) {
    return H.capture(function _openFileNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21960(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F9345 · recoverFileNative
  function make9345(env) {
    return H.capture(function recoverFileNative(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F9346 · _recoverFileNative
  function make9346(env) {
    return H.capture(function _recoverFileNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21961(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F9347 · openDownloadEnvelope
  function make9347(env) {
    return H.capture(function openDownloadEnvelope(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = arg1;
              r0 = arg3;
              r3 = void 0;
              r2 = void 0;
              r1 = r8.proto;
              r7 = 2;
              if (!(r1 === r7)) { block = 529; continue; }
              r1 = r8.deviceKey;
              if (!r1) { block = 529; continue; }
              r1 = r8.keyId;
              if (!r1) { block = 529; continue; }
              r1 = env;
              handler = 477;
              r6 = globalThis;
              r11 = H.globalValue("JSON");
              r10 = r11.parse;
              r12 = r1[0];
              r5 = r12;
              r9 = r1[1];
              r4 = r9;
              r9 = r9[8];
              r9 = Reflect.apply(r12, r3, [r9]);
              r12 = r9.utf8Text;
              r9 = r1[4];
              r9 = Reflect.apply(r12, r3, [r0, r9]);
              r9 = r9.text;
              r2 = Reflect.apply(r10, r11, [r9]);
              handler = -1;
              r9 = H.globalValue("Number");
              r6 = r2;
              r6 = r6.v;
              r6 = Reflect.apply(r9, r3, [r6]);
              if (!(r6 === r7)) { block = 435; continue; }
              r6 = r2;
              r6 = r6.c;
              if (!(typeof r6 === "string")) { block = 435; continue; }
              r7 = r5;
              r6 = r4;
              r6 = r6[2];
              r6 = Reflect.apply(r7, r3, [r6]);
              r7 = r6.deriveSessionKeysFor;
              r6 = {proto: 2, deviceKey: null, keyId: null, clockSkewMs: null};
              r9 = r8.deviceKey;
              r6.deviceKey = r9;
              r9 = r8.keyId;
              r6.keyId = r9;
              r8 = r8.clockSkewMs;
              if (r8) { block = 220; continue; }
              r8 = 0;
            case 220:
              handler = -1;
              r6.clockSkewMs = r8;
              r6 = Reflect.apply(r7, r3, [r6]);
              r10 = r6.down;
              r7 = r5;
              r6 = r4;
              r6 = r6[5];
              r6 = Reflect.apply(r7, r3, [r6]);
              r8 = r6.base64ToBytes;
              r6 = r2;
              r7 = r6.c;
              r8 = Reflect.apply(r8, r3, [r7]);
              r6 = r6.n;
              r9 = r8;
              if (!(typeof r6 === "string")) { block = 331; continue; }
              r7 = r1[8];
              r11 = r5;
              r6 = r4;
              r6 = r6[5];
              r6 = Reflect.apply(r11, r3, [r6]);
              r11 = r6.base64UrlToBytes;
              r6 = r2;
              r6 = r6.n;
              r6 = Reflect.apply(r11, r3, [r6]);
              r9 = Reflect.apply(r7, r3, [r6, r8]);
            case 331:
              handler = -1;
              r6 = arg2;
              r12 = r5;
              r11 = r4;
              r7 = r11[9];
              r7 = Reflect.apply(r12, r3, [r7]);
              r7 = r7.decompressPlain;
              r8 = r11[5];
              r8 = Reflect.apply(r12, r3, [r8]);
              r8 = r8.open;
              r11 = r11[5];
              r11 = Reflect.apply(r12, r3, [r11]);
              r14 = r11.downAad;
              r17 = r6.path;
              r16 = r6.ts;
              r15 = r6.nonce;
              r18 = "POST";
              r19 = void 0;
              r6 = Reflect.apply(r14, r19, [r18, r17, r16, r15]);
              r6 = Reflect.apply(r8, r3, [r10, r9, r6]);
              r2 = r2.z;
              r2 = Reflect.apply(r7, r3, [r6, r2]);
              return r2;
            case 435:
              handler = -1;
              r6 = r5;
              r2 = r4;
              r2 = r2[6];
              r2 = Reflect.apply(r6, r3, [r2]);
              r7 = r2.LocalizedError;
              r6 = void 0;
              r18 = "err.e2ee.downloadEnvelope";
              r19 = r6;
              r2 = Reflect.construct(r7, [r18]);
              r2 = H.isObject(r2) ? r2 : r6;
              throw r2;
            case 477:
              handler = -1;
              r2 = caught;
              r2 = r1[0];
              r5 = r2;
              r1 = r1[1];
              r4 = r1;
              r1 = r1[6];
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1.LocalizedError;
              r2 = void 0;
              r18 = "err.e2ee.downloadEnvelope";
              r19 = r2;
              r1 = Reflect.construct(r3, [r18]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 529:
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

  // F9348 · joinBytes
  function make9348(env) {
    return H.capture(function joinBytes(arg1, arg2) {
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_length = arg1.length;
      const get_length2 = arg2.length;
      const value = get_length + get_length2;
      const value2 = Reflect.construct(global_Uint8Array, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      const get_set = value3.set;
      Reflect.apply(get_set, value3, [arg1, 0]);
      const get_set2 = value3.set;
      const get_length3 = arg1.length;
      Reflect.apply(get_set2, value3, [arg2, get_length3]);
      return value3;
    }, env);
  }

  // F9349 · clockSkewFromError
  function make9349(env) {
    return H.capture(function clockSkewFromError(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg3;
              r7 = void 0;
              r1 = void 0;
              r2 = void 0;
              if (!r0) { block = 207; continue; }
              r4 = r0.byteLength;
              r3 = 0;
              if (r4 === r3) { block = 207; continue; }
              r6 = env;
              r1 = r0;
              handler = 55;
              r5 = arg1;
              r4 = arg2;
              r3 = r6[7];
              r1 = Reflect.apply(r3, r7, [r5, r4, r0]);
              block = 60; continue;
            case 55:
              handler = -1;
              r3 = caught;
              r1 = r0;
            case 60:
              handler = -1;
              r0 = null;
              r2 = null;
              handler = 203;
              r3 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.parse;
              r8 = r6[0];
              r6 = r6[1];
              r6 = r6[8];
              r6 = Reflect.apply(r8, r7, [r6]);
              r6 = r6.utf8Text;
              r1 = Reflect.apply(r6, r7, [r1]);
              r1 = r1.text;
              r2 = Reflect.apply(r4, r5, [r1]);
              handler = -1;
              r4 = r2;
              r1 = null;
              if (!r4) { block = 141; continue; }
              r4 = r2;
              r1 = null;
              if (!(typeof r4 === "object")) { block = 141; continue; }
              r1 = r2.error;
            case 141:
              handler = -1;
              if (!r1) { block = 201; continue; }
              r4 = r1.code;
              r2 = "e2ee-clock-skew";
              if (!(r4 === r2)) { block = 201; continue; }
              r2 = r1.serverTime;
              r1 = null;
              if (!(typeof r2 === "number")) { block = 199; continue; }
              r4 = H.globalValue("Number");
              r3 = r4.isFinite;
              r3 = Reflect.apply(r3, r4, [r2]);
              r1 = null;
              if (!r3) { block = 199; continue; }
              r1 = r2;
            case 199:
              handler = -1;
              return r1;
            case 201:
              handler = -1;
              return r0;
            case 203:
              handler = -1;
              r1 = caught;
              return r0;
            case 207:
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

  // F9350 · applyClockSkew
  function make9350(env) {
    return H.capture(function applyClockSkew(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Date");
      r1 = r3.now;
      r3 = Reflect.apply(r1, r3, []);
      r1 = arg2;
      r1 = r3 - r1;
      r3 = r2.clockSkewMs;
      if (!(r3 === r1)) {
        r2.clockSkewMs = r1;
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F9351 · looksLikeClockSkew
  function make9351(env) {
    return H.capture(function looksLikeClockSkew(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      if (r3) {
        r2 = r3.byteLength;
        r0 = 0;
        if (!(r2 === r0)) {
          r2 = env;
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[8];
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, [r2]);
          r2 = r2.utf8Text;
          r2 = Reflect.apply(r2, r1, [r3]);
          r4 = r2.text;
          r3 = r4.includes;
          r2 = "e2ee-clock-skew";
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F9352 · adoptClockSkew
  function make9352(env) {
    return H.capture(function adoptClockSkew(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      if (!(r4)) {
        r0 = false;
        return r0;
      }
      r1 = env;
      r2 = arg1;
      r3 = arg3;
      r1 = r1[9];
      r0 = void 0;
      r3 = Reflect.apply(r1, r0, [r2, r4, r3]);
      r0 = null;
      if (!(r3 === r0)) {
        r1 = globalThis;
        r4 = H.globalValue("Date");
        r1 = r4.now;
        r1 = Reflect.apply(r1, r4, []);
        r1 = r1 - r3;
        r3 = r2.clockSkewMs;
        if (!(r3 === r1)) {
          r2.clockSkewMs = r1;
        }
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F9353 · DownloadClockSkew
  function make9353(env) {
    return H.capture(function DownloadClockSkew() {
      "use strict";
      const get_target = new.target;
      const value = env[10];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["e2ee-clock-skew"], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "DownloadClockSkew";
      return value4;
    }, env);
  }

  // F21959
  function make21959(env) {
    return H.capture(function fn21959(arg1, arg2) {
      const get_length = arg2.length;
      return arg1 + get_length;
    }, env);
  }

  // F21960
  function make21960(env) {
    return H.capture(function fn21960(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = 0;
      return H.generator(make31397(scope));
    }, env);
  }

  // F21961
  function make21961(env) {
    return H.capture(function fn21961(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = 0;
      return H.generator(make31398(scope));
    }, env);
  }

  // F31397 · ?anon_0_
  function make31397(env) {
    return H.capture(function fn31397(arg1, arg2, arg3, arg4, arg5) {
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
              if (r0 === r4) { block = 430; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 393; continue; }
              handler = 382;
              r2 = r4;
              r1[5] = r4;
              r5 = 1;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r5 = env.p;
              r16 = r1[0];
              r7 = r1[1];
              r13 = r1[2];
              r12 = r1[3];
              r11 = r1[4];
              r8 = r16.proto;
              if (!(r8 === r4)) { block = 308; continue; }
              r8 = r16.deviceKey;
              if (!r8) { block = 308; continue; }
              r8 = r16.keyId;
              if (!r8) { block = 308; continue; }
              r15 = r5[0];
              r14 = r5[1];
              r8 = r14[2];
              r10 = void 0;
              r8 = Reflect.apply(r15, r10, [r8]);
              r9 = r8.deriveSessionKeysFor;
              r8 = {proto: 2, deviceKey: null, keyId: null, clockSkewMs: null};
              r17 = r16.deviceKey;
              r8.deviceKey = r17;
              r17 = r16.keyId;
              r8.keyId = r17;
              r16 = r16.clockSkewMs;
              if (r16) { block = 189; continue; }
              r16 = 0;
            case 189:
              handler = 382;
              r8.clockSkewMs = r16;
              r8 = Reflect.apply(r9, r10, [r8]);
              r16 = r8.down;
              r8 = r14[7];
              r8 = Reflect.apply(r15, r10, [r8]);
              r9 = r8.nativeOpenFile;
              r8 = r14[5];
              r8 = Reflect.apply(r15, r10, [r8]);
              r8 = r8.bytesToBase64Url;
              r8 = Reflect.apply(r8, r10, [r16]);
              r14 = r14[5];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.fileAadPrefix;
              r14 = r7.path;
              r7 = r7.nonce;
              r21 = Reflect.apply(r15, r10, [r14, r7]);
              r23 = void 0;
              r22 = r8;
              r20 = r13;
              r19 = r12;
              r18 = r11;
              r8 = Reflect.apply(r9, r23, [r22, r21, r20, r19, r18]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 308:
              handler = 382;
              r8 = r5[0];
              r5 = r5[1];
              r7 = r5[6];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r22 = "err.e2ee.fileKeyMissing";
              r23 = r7;
              r5 = Reflect.construct(r8, [r22]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 354:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 373:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 382:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 393:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 416; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 416:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 428:
              handler = -1;
              throw r0;
            case 430:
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

  // F31398 · ?anon_0_
  function make31398(env) {
    return H.capture(function fn31398(arg1, arg2, arg3, arg4, arg5) {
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
              if (r0 === r4) { block = 430; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 393; continue; }
              handler = 382;
              r2 = r4;
              r1[5] = r4;
              r5 = 1;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r5 = env.p;
              r16 = r1[0];
              r7 = r1[1];
              r13 = r1[2];
              r12 = r1[3];
              r11 = r1[4];
              r8 = r16.proto;
              if (!(r8 === r4)) { block = 308; continue; }
              r8 = r16.deviceKey;
              if (!r8) { block = 308; continue; }
              r8 = r16.keyId;
              if (!r8) { block = 308; continue; }
              r15 = r5[0];
              r14 = r5[1];
              r8 = r14[2];
              r10 = void 0;
              r8 = Reflect.apply(r15, r10, [r8]);
              r9 = r8.deriveSessionKeysFor;
              r8 = {proto: 2, deviceKey: null, keyId: null, clockSkewMs: null};
              r17 = r16.deviceKey;
              r8.deviceKey = r17;
              r17 = r16.keyId;
              r8.keyId = r17;
              r16 = r16.clockSkewMs;
              if (r16) { block = 189; continue; }
              r16 = 0;
            case 189:
              handler = 382;
              r8.clockSkewMs = r16;
              r8 = Reflect.apply(r9, r10, [r8]);
              r16 = r8.down;
              r8 = r14[7];
              r8 = Reflect.apply(r15, r10, [r8]);
              r9 = r8.nativeOpenFilePartial;
              r8 = r14[5];
              r8 = Reflect.apply(r15, r10, [r8]);
              r8 = r8.bytesToBase64Url;
              r8 = Reflect.apply(r8, r10, [r16]);
              r14 = r14[5];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.fileAadPrefix;
              r14 = r7.path;
              r7 = r7.nonce;
              r21 = Reflect.apply(r15, r10, [r14, r7]);
              r23 = void 0;
              r22 = r8;
              r20 = r13;
              r19 = r12;
              r18 = r11;
              r8 = Reflect.apply(r9, r23, [r22, r21, r20, r19, r18]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 308:
              handler = 382;
              r8 = r5[0];
              r5 = r5[1];
              r7 = r5[6];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r22 = "err.e2ee.fileKeyMissing";
              r23 = r7;
              r5 = Reflect.construct(r8, [r22]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 354:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 373:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 382:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 393:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 416; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 416:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 428:
              handler = -1;
              throw r0;
            case 430:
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

  return make1223(void 0);
};
