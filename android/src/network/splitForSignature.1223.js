// Metro 1223 · splitForSignature
module.exports = function(H) {
  // F1224
  function make1224(env) {
    return H.capture(function module1223(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make9354(scope);
      const fn_splitForSignature = make9356(scope);
      scope[6] = fn_splitForSignature;
      scope[7] = make9357(scope);
      const fn_sealRequest = make9358(scope);
      scope[8] = fn_sealRequest;
      scope[9] = make9360(scope);
      const fn_extractPrivateParams = make9361(scope);
      scope[11] = fn_extractPrivateParams;
      scope[12] = make9363(scope);
      scope[13] = make9364(scope);
      scope[14] = make9365(scope);
      scope[15] = make9367(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PRIVATE_QUERY_KEYS = void 0;
      exports.deriveSessionKeysFor = make9355(scope);
      exports.extractPrivateParams = fn_extractPrivateParams;
      exports.openResponse = make9362(scope);
      exports.openStreamFrame = make9366(scope);
      exports.sealRequest = fn_sealRequest;
      exports.sealRequestLarge = make9359(scope);
      exports.splitForSignature = fn_splitForSignature;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = null;
      scope[4] = null;
      const value5 = ["path", "query", "refs"];
      exports.PRIVATE_QUERY_KEYS = value5;
      scope[10] = value5;
      return void 0;
    }, env);
  }

  // F9354 · sessionKeys
  function make9354(env) {
    return H.capture(function sessionKeys(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            r3 = r1[4];
            if (!r3) { block = 27; continue; }
            r4 = r1[3];
            r3 = r2.deviceKey;
            if (r4 === r3) { block = 103; continue; }
          case 27:
            r5 = r1[0];
            r3 = r1[1];
            r4 = r3[2];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.deriveSessionKeys;
            r3 = r3[2];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.base64UrlToBytes;
            r3 = r2.deviceKey;
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r4, r0, [r3]);
            r1[4] = r3;
            r2 = r2.deviceKey;
            r1[3] = r2;
            r2 = r1[4];
            return r2;
          case 103:
            r1 = r1[4];
            return r1;
        }
      }
    }, env);
  }

  // F9355 · deriveSessionKeysFor
  function make9355(env) {
    return H.capture(function deriveSessionKeysFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r3 = r2[4];
            if (!r3) { block = 27; continue; }
            r4 = r2[3];
            r3 = r1.deviceKey;
            if (r4 === r3) { block = 103; continue; }
          case 27:
            r5 = r2[0];
            r3 = r2[1];
            r4 = r3[2];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.deriveSessionKeys;
            r3 = r3[2];
            r3 = Reflect.apply(r5, r0, [r3]);
            r5 = r3.base64UrlToBytes;
            r3 = r1.deviceKey;
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r4, r0, [r3]);
            r2[4] = r3;
            r1 = r1.deviceKey;
            r2[3] = r1;
            r1 = r2[4];
            block = 107; continue;
          case 103:
            r1 = r2[4];
          case 107:
            return r1;
        }
      }
    }, env);
  }

  // F9356 · splitForSignature
  function make9356(env) {
    return H.capture(function splitForSignature(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r3 = globalThis;
      r3 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r1 = void 0;
      r6 = Reflect.apply(r3, r1, [r4]);
      r5 = r6.replace;
      r3 = "";
      r4 = new RegExp("^[a-z]+:\\/\\/[^/]+", "i");
      r6 = Reflect.apply(r5, r6, [r4, r3]);
      r5 = r6.indexOf;
      r4 = "?";
      r5 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      r7 = r6;
      if (!(!(r5 >= r0))) {
        r4 = r6.slice;
        r7 = Reflect.apply(r4, r6, [r0, r5]);
      }
      r2 = r5 >= r0;
      r4 = r3;
      if (r2) {
        r3 = r6.slice;
        r4 = Reflect.apply(r3, r6, [r5]);
      }
      r3 = env;
      r6 = r7.split;
      r5 = "#";
      r5 = Reflect.apply(r6, r7, [r5]);
      r7 = r5[0];
      r5 = r7.indexOf;
      r6 = r3[0];
      r3 = r3[1];
      r3 = r3[3];
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = r3.API_BASE;
      r6 = Reflect.apply(r5, r7, [r3]);
      r5 = r7;
      if (!(!(r6 >= r0))) {
        r3 = r7.slice;
        r5 = Reflect.apply(r3, r7, [r6]);
      }
      r3 = {path: null, query: null};
      r3.path = r5;
      r3.query = r4;
      return r3;
    }, env);
  }

  // F9357 · reassemble
  function make9357(env) {
    return H.capture(function reassemble(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r7 = arg1;
      if (!(!(typeof r7 === "string"))) {
        r5 = arg2;
        if (!(!(typeof r5 === "string"))) {
          r6 = r2[0];
          r3 = r2[1];
          r4 = r3[2];
          r1 = void 0;
          r4 = Reflect.apply(r6, r1, [r4]);
          r4 = r4.base64UrlToBytes;
          r4 = Reflect.apply(r4, r1, [r7]);
          r3 = r3[2];
          r3 = Reflect.apply(r6, r1, [r3]);
          r3 = r3.base64ToBytes;
          r6 = Reflect.apply(r3, r1, [r5]);
          r3 = globalThis;
          r7 = H.globalValue("Uint8Array");
          r5 = r4.length;
          r3 = r6.length;
          r9 = r5 + r3;
          r5 = void 0;
          r10 = r5;
          r3 = Reflect.construct(r7, [r9]);
          r3 = H.isObject(r3) ? r3 : r5;
          r5 = r3.set;
          r0 = 0;
          r5 = Reflect.apply(r5, r3, [r4, r0]);
          r5 = r3.set;
          r4 = r4.length;
          r4 = Reflect.apply(r5, r3, [r6, r4]);
          return r3;
        }
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[4];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r4 = r2.LocalizedError;
      r3 = void 0;
      r9 = "err.e2ee.missingNonce";
      r10 = r3;
      r2 = Reflect.construct(r4, [r9]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F9358 · sealRequest
  function make9358(env) {
    return H.capture(function sealRequest(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r15 = arg1;
            r3 = r5[4];
            if (!r3) { block = 27; continue; }
            r4 = r5[3];
            r3 = r15.deviceKey;
            if (r4 === r3) { block = 103; continue; }
          case 27:
            r6 = r5[0];
            r3 = r5[1];
            r4 = r3[2];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.deriveSessionKeys;
            r3 = r3[2];
            r3 = Reflect.apply(r6, r1, [r3]);
            r6 = r3.base64UrlToBytes;
            r3 = r15.deviceKey;
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = Reflect.apply(r4, r1, [r3]);
            r5[4] = r3;
            r3 = r15.deviceKey;
            r5[3] = r3;
            r3 = r5[4];
            block = 107; continue;
          case 103:
            r3 = r5[4];
          case 107:
            r7 = arg2;
            r4 = globalThis;
            r6 = H.globalValue("String");
            if (r7) { block = 125; continue; }
            r7 = "";
          case 125:
            r1 = void 0;
            r9 = Reflect.apply(r6, r1, [r7]);
            r8 = r9.replace;
            r7 = "";
            r6 = new RegExp("^[a-z]+:\\/\\/[^/]+", "i");
            r10 = Reflect.apply(r8, r9, [r6, r7]);
            r8 = r10.indexOf;
            r6 = "?";
            r8 = Reflect.apply(r8, r10, [r6]);
            r0 = 0;
            r9 = r10;
            if (!(r8 >= r0)) { block = 197; continue; }
            r6 = r10.slice;
            r9 = Reflect.apply(r6, r10, [r0, r8]);
          case 197:
            r2 = r8 >= r0;
            r13 = r7;
            if (!r2) { block = 217; continue; }
            r6 = r10.slice;
            r13 = Reflect.apply(r6, r10, [r8]);
          case 217:
            r8 = r9.split;
            r6 = "#";
            r6 = Reflect.apply(r8, r9, [r6]);
            r10 = r6[0];
            r8 = r10.indexOf;
            r14 = r5[0];
            r12 = r5[1];
            r6 = r12[3];
            r6 = Reflect.apply(r14, r1, [r6]);
            r6 = r6.API_BASE;
            r9 = Reflect.apply(r8, r10, [r6]);
            r6 = r10;
            if (!(r9 >= r0)) { block = 286; continue; }
            r8 = r10.slice;
            r6 = Reflect.apply(r8, r10, [r9]);
          case 286:
            r10 = arg3;
            r9 = H.globalValue("String");
            r8 = r10.method;
            if (r8) { block = 309; continue; }
            r8 = "GET";
          case 309:
            r9 = Reflect.apply(r9, r1, [r8]);
            r8 = r9.toUpperCase;
            r17 = Reflect.apply(r8, r9, []);
            r9 = H.globalValue("Date");
            r8 = r9.now;
            r9 = Reflect.apply(r8, r9, []);
            r8 = r15.clockSkewMs;
            if (r8) { block = 350; continue; }
            r8 = 0;
          case 350:
            r9 = r9 - r8;
            r8 = r12[5];
            r8 = Reflect.apply(r14, r1, [r8]);
            r8 = r8.randomNonce;
            r20 = Reflect.apply(r8, r1, []);
            r8 = r12[2];
            r8 = Reflect.apply(r14, r1, [r8]);
            r8 = r8.bytesToBase64Url;
            r8 = Reflect.apply(r8, r1, [r20]);
            r16 = r10.headers;
            if (r16) { block = 403; continue; }
            r16 = {};
          case 403:
            r11 = {};
            r25 = r11;
            r24 = r16;
            r16 = H.spread(r25, r24);
            r16 = "2";
            r11["X-Dsh-Proto"] = r16;
            r16 = r15.keyId;
            r11["X-Dsh-Key-Id"] = r16;
            r16 = H.globalValue("String");
            r16 = Reflect.apply(r16, r1, [r9]);
            r11["X-Dsh-Ts"] = r16;
            r11["X-Dsh-Nonce"] = r8;
            r16 = r12[6];
            r16 = Reflect.apply(r14, r1, [r16]);
            r18 = r16.ACCEPT_ENC_HEADER;
            r16 = r12[6];
            r16 = Reflect.apply(r14, r1, [r16]);
            r16 = r16.ACCEPT_ENC_VALUE;
            r11[r18] = r16;
            r5 = r5[11];
            r26 = void 0;
            r25 = r15;
            r24 = r13;
            r23 = r9;
            r22 = r8;
            r5 = Reflect.apply(r5, r26, [r25, r24, r23, r22]);
            r13 = r5.params;
            if (!r13) { block = 539; continue; }
            r13 = r5.params;
            r11["X-Dsh-Params"] = r13;
          case 539:
            r5 = r5.restQuery;
            r15 = r10.body;
            if (!(typeof r15 === "string")) { block = 567; continue; }
            r10 = r15.length;
            if (r10 > r0) { block = 597; continue; }
          case 567:
            r10 = H.globalValue("Uint8Array");
            r13 = void 0;
            r26 = r13;
            r25 = 0;
            r10 = Reflect.construct(r10, [r25]);
            r16 = H.isObject(r10) ? r10 : r13;
            r10 = void 0;
            block = 739; continue;
          case 597:
            r13 = r12[2];
            r13 = Reflect.apply(r14, r1, [r13]);
            r13 = r13.utf8Bytes;
            r15 = Reflect.apply(r13, r1, [r15]);
            r13 = r12[2];
            r13 = Reflect.apply(r14, r1, [r13]);
            r19 = r13.seal;
            r18 = r3.up;
            r13 = r12[2];
            r13 = Reflect.apply(r14, r1, [r13]);
            r13 = r13.upAad;
            r22 = Reflect.apply(r13, r1, [r17, r6]);
            r26 = void 0;
            r25 = r18;
            r24 = r20;
            r23 = r15;
            r21 = Reflect.apply(r19, r26, [r25, r24, r23, r22]);
            r19 = H.globalValue("JSON");
            r18 = r19.stringify;
            r13 = {v: 2, c: null};
            r20 = r12[2];
            r20 = Reflect.apply(r14, r1, [r20]);
            r20 = r20.bytesToBase64;
            r20 = Reflect.apply(r20, r1, [r21]);
            r13.c = r20;
            r10 = Reflect.apply(r18, r19, [r13]);
            r18 = "application/json";
            r11["content-type"] = r18;
            r16 = r15;
          case 739:
            r13 = r12[2];
            r13 = Reflect.apply(r14, r1, [r13]);
            r15 = r13.canonicalString;
            r13 = {method: null, path: null, query: null, ts: null, nonce: null, bodyBytes: null};
            r13.method = r17;
            r13.path = r6;
            r13.query = r5;
            r13.ts = r9;
            r13.nonce = r8;
            if (!(typeof r10 === "string")) { block = 812; continue; }
            r17 = r12[2];
            r17 = Reflect.apply(r14, r1, [r17]);
            r17 = r17.utf8Bytes;
            r16 = Reflect.apply(r17, r1, [r10]);
          case 812:
            r13.bodyBytes = r16;
            r13 = Reflect.apply(r15, r1, [r13]);
            r12 = r12[2];
            r12 = Reflect.apply(r14, r1, [r12]);
            r12 = r12.sign;
            r3 = r3.sig;
            r3 = Reflect.apply(r12, r1, [r3, r13]);
            r11["X-Dsh-Sig"] = r3;
            r3 = {headers: null, body: null, ts: null, nonce: null, suffix: null};
            r3.headers = r11;
            r3.body = r10;
            r3.ts = r9;
            r3.nonce = r8;
            r4 = H.globalValue("HermesInternal");
            r4 = r4.concat;
            r4 = Reflect.apply(r4, r7, [r6, r5]);
            r3.suffix = r4;
            return r3;
        }
      }
    }, env);
  }

  // F9359 · sealRequestLarge
  function make9359(env) {
    return H.capture(function sealRequestLarge(arg1, arg2, arg3) {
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

  // F9360 · _sealRequestLarge
  function make9360(env) {
    return H.capture(function _sealRequestLarge() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21962(r4);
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

  // F9361 · extractPrivateParams
  function make9361(env) {
    return H.capture(function extractPrivateParams(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg2;
              r4 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              if (r1) { block = 26; continue; }
              r0 = {restQuery: "", params: void 0};
              return r0;
            case 26:
              handler = -1;
              r2 = env;
              r3 = arg1;
              r0 = r2[5];
              r3 = Reflect.apply(r0, r4, [r3]);
              r9 = [];
              r16 = {};
              r5 = r1.replace;
              r6 = "";
              r0 = new RegExp("^\\?", "");
              r5 = Reflect.apply(r5, r1, [r0, r6]);
              r0 = r5.split;
              r8 = "&";
              r0 = Reflect.apply(r0, r5, [r8]);
              r12 = r0;
              r10 = H.begin(r12);
              r0 = globalThis;
              r11 = 1;
              r7 = 0;
              r5 = "=";
            case 109:
              handler = -1;
              r17 = r12;
              step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
              r18 = r10;
              if (r18 === r4) { block = 285; continue; }
              handler = 278;
              r15 = r17;
              if (r17) { block = 134; continue; }
              block = 109; continue;
            case 134:
              handler = 278;
              r18 = r15;
              r17 = r18.indexOf;
              r17 = Reflect.apply(r17, r18, [r5]);
              r14 = r17;
              if (r17 >= r7) { block = 159; continue; }
              r18 = r15;
              block = 176; continue;
            case 159:
              handler = 278;
              r20 = r15;
              r19 = r20.slice;
              r17 = r14;
              r18 = Reflect.apply(r19, r20, [r7, r17]);
            case 176:
              handler = 278;
              r17 = H.globalValue("decodeURIComponent");
              r19 = Reflect.apply(r17, r4, [r18]);
              r13 = r19;
              r18 = r2[10];
              r17 = r18.includes;
              r17 = Reflect.apply(r17, r18, [r19]);
              if (r17) { block = 222; continue; }
              r18 = r9.push;
              r17 = r15;
              r17 = Reflect.apply(r18, r9, [r17]);
              block = 109; continue;
            case 222:
              handler = 278;
              r18 = r13;
              r17 = r14;
              r19 = r17 >= r7;
              r17 = r6;
              if (!r19) { block = 269; continue; }
              r20 = H.globalValue("decodeURIComponent");
              r22 = r15;
              r21 = r22.slice;
              r19 = r14;
              r19 = r19 + r11;
              r19 = Reflect.apply(r21, r22, [r19]);
              r17 = Reflect.apply(r20, r4, [r19]);
            case 269:
              handler = 278;
              r16[r18] = r17;
              block = 109; continue;
            case 278:
              handler = -1;
              r5 = caught;
              H.close(r10, true);
              throw r5;
            case 285:
              handler = -1;
              r10 = H.globalValue("Object");
              r5 = r10.keys;
              r5 = Reflect.apply(r5, r10, [r16]);
              r5 = r5.length;
              if (r5 === r7) { block = 512; continue; }
              r14 = arg3;
              r13 = arg4;
              r5 = r2[0];
              r2 = r2[1];
              r7 = r2[2];
              r7 = Reflect.apply(r5, r4, [r7]);
              r12 = r7.seal;
              r11 = r3.up;
              r3 = r2[5];
              r3 = Reflect.apply(r5, r4, [r3]);
              r3 = r3.randomNonce;
              r10 = Reflect.apply(r3, r4, []);
              r3 = r2[2];
              r3 = Reflect.apply(r5, r4, [r3]);
              r7 = r3.utf8Bytes;
              r15 = H.globalValue("JSON");
              r3 = r15.stringify;
              r3 = Reflect.apply(r3, r15, [r16]);
              r24 = Reflect.apply(r7, r4, [r3]);
              r3 = r2[2];
              r3 = Reflect.apply(r5, r4, [r3]);
              r3 = r3.paramsAad;
              r23 = Reflect.apply(r3, r4, [r14, r13]);
              r27 = void 0;
              r26 = r11;
              r25 = r10;
              r3 = Reflect.apply(r12, r27, [r26, r25, r24, r23]);
              r7 = r9.length;
              if (!r7) { block = 476; continue; }
              r7 = r9.join;
              r8 = Reflect.apply(r7, r9, [r8]);
              r0 = H.globalValue("HermesInternal");
              r7 = r0.concat;
              r0 = "?";
              r6 = Reflect.apply(r7, r0, [r8]);
            case 476:
              handler = -1;
              r0 = {restQuery: null, params: null};
              r0.restQuery = r6;
              r2 = r2[2];
              r2 = Reflect.apply(r5, r4, [r2]);
              r2 = r2.bytesToBase64;
              r2 = Reflect.apply(r2, r4, [r3]);
              r0.params = r2;
              return r0;
            case 512:
              handler = -1;
              r0 = {restQuery: null, params: void 0};
              r0.restQuery = r1;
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

  // F9362 · openResponse
  function make9362(env) {
    return H.capture(function openResponse(arg1, arg2, arg3) {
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

  // F9363 · _openResponse
  function make9363(env) {
    return H.capture(function _openResponse() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21963(r4);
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

  // F9364 · openResponseInner
  function make9364(env) {
    return H.capture(function openResponseInner(arg1, arg2, arg3) {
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

  // F9365 · _openResponseInner
  function make9365(env) {
    return H.capture(function _openResponseInner() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21964(r4);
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

  // F9366 · openStreamFrame
  function make9366(env) {
    return H.capture(function openStreamFrame() {
      const scope = H.scope(env);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_measureSync = value5.measureSync;
      const value6 = make21965(scope);
      return get_measureSync("e2ee.frame", value6);
    }, env);
  }

  // F9367 · openStreamFrameInner
  function make9367(env) {
    return H.capture(function openStreamFrameInner(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg3;
              r2 = void 0;
              r1 = void 0;
              r7 = globalThis;
              r5 = H.globalValue("Number");
              r0 = null;
              r0 = r3 == r0;
              r4 = void 0;
              if (r0) { block = 32; continue; }
              r4 = r3.v;
            case 32:
              handler = -1;
              r0 = env;
              r5 = Reflect.apply(r5, r2, [r4]);
              r4 = 2;
              if (!(r5 === r4)) { block = 409; continue; }
              r4 = r3.c;
              if (!(typeof r4 === "string")) { block = 409; continue; }
              r4 = r3.n;
              if (!(typeof r4 === "string")) { block = 409; continue; }
              r5 = r0[0];
              r4 = r0[1];
              r6 = r4[9];
              r6 = Reflect.apply(r5, r2, [r6]);
              r6 = r6.beginActionWork;
              r6 = Reflect.apply(r6, r2, []);
              handler = 367;
              r10 = arg1;
              r9 = arg2;
              r8 = r0[5];
              r8 = Reflect.apply(r8, r2, [r10]);
              r22 = r9.path;
              r20 = r9.ts;
              r18 = r9.nonce;
              r16 = r9.seq;
              r9 = H.globalValue("HermesInternal");
              r11 = r9.concat;
              r10 = "|";
              r23 = "v2|down|sse|";
              r21 = r10;
              r19 = r10;
              r17 = r10;
              r12 = Reflect.apply(r11, r23, [r22, r21, r20, r19, r18, r17, r16]);
              r9 = r4[6];
              r9 = Reflect.apply(r5, r2, [r9]);
              r10 = r9.decompressPlain;
              r9 = r4[2];
              r9 = Reflect.apply(r5, r2, [r9]);
              r11 = r9.open;
              r9 = r8.down;
              r14 = r0[7];
              r13 = r3.n;
              r8 = r3.c;
              r8 = Reflect.apply(r14, r2, [r13, r8]);
              r9 = Reflect.apply(r11, r2, [r9, r8, r12]);
              r8 = r3.z;
              r1 = Reflect.apply(r10, r2, [r9, r8]);
              handler = 329;
              r8 = H.globalValue("JSON");
              r7 = r8.parse;
              r9 = r4[2];
              r9 = Reflect.apply(r5, r2, [r9]);
              r9 = r9.utf8Text;
              r1 = Reflect.apply(r9, r2, [r1]);
              r1 = Reflect.apply(r7, r8, [r1]);
              handler = -1;
              r7 = r4[9];
              r7 = Reflect.apply(r5, r2, [r7]);
              r9 = r7.endActionWork;
              r7 = r3.c;
              r8 = r7.length;
              r7 = "stream:decode";
              r7 = Reflect.apply(r9, r2, [r7, r6, r8]);
              return r1;
            case 329:
              handler = 367;
              r1 = caught;
              r1 = r4[4];
              r1 = Reflect.apply(r5, r2, [r1]);
              r8 = r1.LocalizedError;
              r7 = void 0;
              r22 = "err.e2ee.streamParse";
              r23 = r7;
              r1 = Reflect.construct(r8, [r22]);
              r1 = H.isObject(r1) ? r1 : r7;
              throw r1;
            case 367:
              handler = -1;
              r1 = caught;
              r4 = r4[9];
              r4 = Reflect.apply(r5, r2, [r4]);
              r5 = r4.endActionWork;
              r3 = r3.c;
              r4 = r3.length;
              r3 = "stream:decode";
              r3 = Reflect.apply(r5, r2, [r3, r6, r4]);
              throw r1;
            case 409:
              handler = -1;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[4];
              r0 = Reflect.apply(r1, r2, [r0]);
              r2 = r0.LocalizedError;
              r1 = void 0;
              r22 = "err.e2ee.streamEnvelope";
              r23 = r1;
              r0 = Reflect.construct(r2, [r22]);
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

  // F21962
  function make21962(env) {
    return H.capture(function fn21962(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make31399(scope));
    }, env);
  }

  // F21963
  function make21963(env) {
    return H.capture(function fn21963(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make31400(scope));
    }, env);
  }

  // F21964
  function make21964(env) {
    return H.capture(function fn21964(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31401(scope));
    }, env);
  }

  // F21965
  function make21965(env) {
    return H.capture(function fn21965() {
      const get_p = env.p;
      const value = get_p[15];
      const value2 = env[0];
      const value3 = [];
      H.append(value3, value2, 0);
      return Reflect.apply(value, void 0, value3);
    }, env);
  }

  // F31399 · ?anon_0_
  function make31399(env) {
    return H.capture(function fn31399(arg1, arg2, arg3) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1187; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1150; continue; }
              handler = 1139;
              r2 = r4;
              r1[6] = r4;
              r5 = r1[5];
              r19 = 0;
              if (r19 === r5) { block = 634; continue; }
              r5 = 1;
              if (r3 === r5) { block = 625; continue; }
              if (r3 === r4) { block = 606; continue; }
              r5 = r1[3];
              r5[8] = r0;
              r5 = r5[1];
              r9 = r5.headers;
              if (r9) { block = 98; continue; }
              r9 = {};
            case 98:
              handler = 1139;
              r5 = {};
              r7 = r1[3];
              r8 = r1[4];
              r24 = r5;
              r23 = r9;
              r9 = H.spread(r24, r23);
              r7[9] = r5;
              r9 = r7[9];
              r5 = "2";
              r9["X-Dsh-Proto"] = r5;
              r9 = r7[9];
              r5 = r7[0];
              r5 = r5.keyId;
              r9["X-Dsh-Key-Id"] = r5;
              r10 = r7[9];
              r5 = globalThis;
              r11 = H.globalValue("String");
              r9 = r7[6];
              r12 = void 0;
              r9 = Reflect.apply(r11, r12, [r9]);
              r10["X-Dsh-Ts"] = r9;
              r10 = r7[9];
              r9 = r7[7];
              r10["X-Dsh-Nonce"] = r9;
              r11 = r7[9];
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r12, [r9]);
              r10 = r9.ACCEPT_ENC_HEADER;
              r13 = r8[0];
              r9 = r8[1];
              r9 = r9[6];
              r9 = Reflect.apply(r13, r12, [r9]);
              r9 = r9.ACCEPT_ENC_VALUE;
              r11[r10] = r9;
              r13 = r8[11];
              r24 = r7[0];
              r23 = r7[4];
              r22 = r7[6];
              r21 = r7[7];
              r25 = void 0;
              r8 = Reflect.apply(r13, r25, [r24, r23, r22, r21]);
              r7[10] = r8;
              r7 = r7[10];
              r7 = r7.params;
              if (!r7) { block = 322; continue; }
              r7 = r1[3];
              r8 = r7[9];
              r7 = r7[10];
              r7 = r7.params;
              r8["X-Dsh-Params"] = r7;
            case 322:
              handler = 1139;
              r8 = r1[3];
              r7 = r1[4];
              r10 = r8[9];
              r9 = "application/json";
              r10["content-type"] = r9;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[2];
              r9 = Reflect.apply(r10, r12, [r9]);
              r10 = r9.canonicalString;
              r9 = {method: null, path: null, query: null, ts: null, nonce: null, bodyDigest: null};
              r11 = r8[5];
              r9.method = r11;
              r11 = r8[3];
              r9.path = r11;
              r11 = r8[10];
              r11 = r11.restQuery;
              r9.query = r11;
              r11 = r8[6];
              r9.ts = r11;
              r11 = r8[7];
              r9.nonce = r11;
              r11 = r8[8];
              r11 = r11.digestHex;
              r9.bodyDigest = r11;
              r9 = Reflect.apply(r10, r12, [r9]);
              r8[11] = r9;
              r9 = r8[9];
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r10, r12, [r7]);
              r11 = r7.sign;
              r7 = r8[2];
              r10 = r7.sig;
              r7 = r8[11];
              r7 = Reflect.apply(r11, r12, [r10, r7]);
              r9["X-Dsh-Sig"] = r7;
              r7 = {headers: null, body: null, ts: null, nonce: null, suffix: null};
              r9 = r8[9];
              r7.headers = r9;
              r9 = r8[8];
              r9 = r9.body;
              r7.body = r9;
              r9 = r8[6];
              r7.ts = r9;
              r9 = r8[7];
              r7.nonce = r9;
              r10 = r8[3];
              r8 = r8[10];
              r9 = r8.restQuery;
              r5 = H.globalValue("HermesInternal");
              r8 = r5.concat;
              r5 = "";
              r5 = Reflect.apply(r8, r5, [r10, r9]);
              r7.suffix = r5;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 606:
              handler = 1139;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 625:
              handler = 1139;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 634:
              handler = 1139;
              r11 = 1;
              if (r3 === r11) { block = 1130; continue; }
              if (r3 === r4) { block = 1111; continue; }
              r5 = env.p;
              r1[4] = r5;
              r13 = H.scope(null);
              r1[3] = r13;
              r10 = r1[0];
              r13[0] = r10;
              r9 = r1[1];
              r8 = r1[2];
              r13[1] = r8;
              r7 = void 0;
              r13[2] = r7;
              r13[3] = r7;
              r13[4] = r7;
              r13[5] = r7;
              r13[6] = r7;
              r13[7] = r7;
              r13[8] = r7;
              r13[9] = r7;
              r13[10] = r7;
              r13[11] = r7;
              r16 = r8.body;
              if (!(typeof r16 === "string")) { block = 1081; continue; }
              r14 = r16.length;
              r15 = r5[0];
              r12 = r5[1];
              r12 = r12[7];
              r12 = Reflect.apply(r15, r7, [r12]);
              r12 = r12.CIPHER_NATIVE_MIN_BYTES;
              if (r14 < r12) { block = 1081; continue; }
              r12 = r5[5];
              r12 = Reflect.apply(r12, r7, [r10]);
              r13[2] = r12;
              r14 = r5[6];
              r14 = Reflect.apply(r14, r7, [r9]);
              r18 = r14.path;
              r13[3] = r18;
              r14 = r14.query;
              r13[4] = r14;
              r14 = globalThis;
              r17 = H.globalValue("String");
              r15 = r8.method;
              if (r15) { block = 841; continue; }
              r15 = "GET";
            case 841:
              handler = 1139;
              r17 = Reflect.apply(r17, r7, [r15]);
              r15 = r17.toUpperCase;
              r17 = Reflect.apply(r15, r17, []);
              r13[5] = r17;
              r15 = H.globalValue("Date");
              r14 = r15.now;
              r15 = Reflect.apply(r14, r15, []);
              r14 = r10.clockSkewMs;
              if (r14) { block = 886; continue; }
              r14 = 0;
            case 886:
              handler = 1139;
              r14 = r15 - r14;
              r13[6] = r14;
              r15 = r5[0];
              r14 = r5[1];
              r14 = r14[5];
              r14 = Reflect.apply(r15, r7, [r14]);
              r14 = r14.randomNonce;
              r15 = Reflect.apply(r14, r7, []);
              r19 = r5[0];
              r14 = r5[1];
              r14 = r14[2];
              r14 = Reflect.apply(r19, r7, [r14]);
              r14 = r14.bytesToBase64Url;
              r15 = Reflect.apply(r14, r7, [r15]);
              r13[7] = r15;
              r14 = r5[0];
              r13 = r5[1];
              r13 = r13[7];
              r13 = Reflect.apply(r14, r7, [r13]);
              r14 = r13.nativeSealUp;
              r19 = r5[0];
              r13 = r5[1];
              r13 = r13[2];
              r13 = Reflect.apply(r19, r7, [r13]);
              r13 = r13.bytesToBase64Url;
              r12 = r12.up;
              r13 = Reflect.apply(r13, r7, [r12]);
              r19 = r5[0];
              r12 = r5[1];
              r12 = r12[2];
              r12 = Reflect.apply(r19, r7, [r12]);
              r12 = r12.upAad;
              r22 = Reflect.apply(r12, r7, [r17, r18]);
              r25 = void 0;
              r24 = r13;
              r23 = r15;
              r21 = r16;
              r12 = Reflect.apply(r14, r25, [r24, r23, r22, r21]);
              r1[5] = r11;
              r2 = r11;
              r1[6] = r11;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 1081:
              handler = 1139;
              r5 = r5[8];
              r7 = Reflect.apply(r5, r7, [r10, r9, r8]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1111:
              handler = 1139;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1130:
              handler = 1139;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1139:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1150:
              handler = -1;
              r5 = 1;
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
              r1[6] = r0;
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

  // F31400 · ?anon_0_
  function make31400(env) {
    return H.capture(function fn31400(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 228; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 191; continue; }
              handler = 180;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 152; continue; }
              r7 = env.p;
              r5 = H.scope(r7);
              r8 = r1[0];
              r5[0] = r8;
              r8 = r1[1];
              r5[1] = r8;
              r8 = r1[2];
              r5[2] = r8;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[8];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.measureAsync;
              r7 = "e2ee.open";
              r5 = make36356(r5);
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 152:
              handler = 180;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 171:
              handler = 180;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 180:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 191:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 214; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 214:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 226:
              handler = -1;
              throw r0;
            case 228:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31401 · ?anon_0_
  function make31401(env) {
    return H.capture(function fn31401(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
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
              if (r0 === r4) { block = 1363; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r19 = 4;
              r18 = 5;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = "err.e2ee.responseEnvelope";
              r14 = globalThis;
              r13 = "net:decode-js";
              r12 = "";
              r11 = null;
              r10 = env.p;
              r9 = "net:parse-native";
              r8 = "err.e2ee.responseParse";
              if (r20 === r7) { block = 1329; continue; }
            case 83:
              handler = 1255;
              r2 = r4;
              r1[8] = r4;
              r20 = r1[7];
              if (r17 === r20) { block = 545; continue; }
              if (r5 === r20) { block = 358; continue; }
              if (r4 === r20) { block = 289; continue; }
              if (r7 === r20) { block = 225; continue; }
              if (r19 === r20) { block = 174; continue; }
              r20 = r1[4];
              r1[6] = r5;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.LocalizedError;
              r21 = void 0;
              r36 = r21;
              r35 = r8;
              r20 = Reflect.construct(r20, [r35]);
              r20 = H.isObject(r20) ? r20 : r21;
              throw r20;
            case 174:
              handler = 1255;
              r20 = r1[4];
              r1[6] = r4;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.LocalizedError;
              r21 = void 0;
              r36 = r21;
              r35 = r8;
              r20 = Reflect.construct(r20, [r35]);
              r20 = H.isObject(r20) ? r20 : r21;
              throw r20;
            case 225:
              handler = 1255;
              r21 = r1[3];
              r22 = r1[4];
              r20 = r1[5];
              r6 = r20;
              r1[6] = r17;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r16, [r22]);
              r23 = r22.endActionWork;
              r22 = r21[2];
              r21 = r21[1];
              r21 = r21.length;
              r21 = Reflect.apply(r23, r16, [r9, r22, r21]);
              throw r20;
            case 289:
              handler = 1255;
              r21 = r1[3];
              r22 = r1[4];
              r20 = r1[5];
              r6 = r20;
              r1[6] = r17;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r16, [r22]);
              r23 = r22.endActionWork;
              r22 = r21[3];
              r21 = r21[0];
              r21 = r21.c;
              r21 = r21.length;
              r21 = Reflect.apply(r23, r16, [r13, r22, r21]);
              throw r20;
            case 358:
              handler = 1255;
              if (r3 === r5) { block = 536; continue; }
              if (r3 === r4) { block = 517; continue; }
              r21 = r1[3];
              r20 = r1[4];
              r21[1] = r0;
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r20.beginActionWork;
              r20 = Reflect.apply(r20, r16, []);
              r21[2] = r20;
              r20 = r1[3];
              r1[6] = r7;
              r22 = H.globalValue("JSON");
              r21 = r22.parse;
              r20 = r20[1];
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[6] = r17;
              r20 = r1[3];
              r22 = r1[4];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r16, [r22]);
              r23 = r22.endActionWork;
              r22 = r20[2];
              r20 = r20[1];
              r20 = r20.length;
              r20 = Reflect.apply(r23, r16, [r9, r22, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 517:
              handler = 1255;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 536:
              handler = 1255;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 545:
              handler = 1255;
              if (r3 === r5) { block = 1246; continue; }
              if (r3 === r4) { block = 1227; continue; }
              r1[4] = r10;
              r22 = H.scope(null);
              r1[3] = r22;
              r24 = r1[0];
              r23 = r1[1];
              r20 = r1[2];
              r22[0] = r20;
              r22[1] = r16;
              r22[2] = r16;
              r22[3] = r16;
              r25 = H.globalValue("Number");
              r26 = r20 == r11;
              r21 = void 0;
              if (r26) { block = 622; continue; }
              r21 = r20.v;
            case 622:
              handler = 1255;
              r21 = Reflect.apply(r25, r16, [r21]);
              if (!(r21 === r4)) { block = 1184; continue; }
              r21 = r20.c;
              if (!(typeof r21 === "string")) { block = 1184; continue; }
              r21 = r20.n;
              if (!(typeof r21 === "string")) { block = 1184; continue; }
              r21 = r10[5];
              r21 = Reflect.apply(r21, r16, [r24]);
              r25 = r10[0];
              r24 = r10[1];
              r24 = r24[2];
              r24 = Reflect.apply(r25, r16, [r24]);
              r27 = r24.downAad;
              r35 = r23.method;
              r34 = r23.path;
              r33 = r23.ts;
              r32 = r23.nonce;
              r36 = void 0;
              r25 = Reflect.apply(r27, r36, [r35, r34, r33, r32]);
              r26 = r20.z;
              r23 = r26 === r16;
              if (r23) { block = 738; continue; }
              r23 = r26 === r11;
            case 738:
              handler = 1255;
              if (r23) { block = 745; continue; }
              r23 = r26 === r12;
            case 745:
              handler = 1255;
              if (r23) { block = 775; continue; }
              r27 = r10[0];
              r24 = r10[1];
              r24 = r24[6];
              r24 = Reflect.apply(r27, r16, [r24]);
              r24 = r24.PLAIN_Z_GZIP;
              r23 = r26 === r24;
            case 775:
              handler = 1255;
              if (!r23) { block = 818; continue; }
              r23 = r20.c;
              r24 = r23.length;
              r27 = r10[0];
              r23 = r10[1];
              r23 = r23[7];
              r23 = Reflect.apply(r27, r16, [r23]);
              r23 = r23.CIPHER_NATIVE_MIN_BYTES;
              if (r24 >= r23) { block = 1050; continue; }
            case 818:
              handler = 1255;
              r24 = r10[0];
              r23 = r10[1];
              r23 = r23[9];
              r23 = Reflect.apply(r24, r16, [r23]);
              r23 = r23.beginActionWork;
              r27 = Reflect.apply(r23, r16, []);
              r22[3] = r27;
              r1[6] = r5;
              r23 = r10[0];
              r22 = r10[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r16, [r22]);
              r23 = r22.decompressPlain;
              r24 = r10[0];
              r22 = r10[1];
              r22 = r22[2];
              r22 = Reflect.apply(r24, r16, [r22]);
              r28 = r22.open;
              r24 = r21.down;
              r30 = r10[7];
              r29 = r20.n;
              r22 = r20.c;
              r22 = Reflect.apply(r30, r16, [r29, r22]);
              r22 = Reflect.apply(r28, r16, [r24, r22, r25]);
              r23 = Reflect.apply(r23, r16, [r22, r26]);
              r24 = r10[0];
              r22 = r10[1];
              r22 = r22[2];
              r22 = Reflect.apply(r24, r16, [r22]);
              r22 = r22.utf8Text;
              r24 = Reflect.apply(r22, r16, [r23]);
              r1[6] = r19;
              r23 = H.globalValue("JSON");
              r22 = r23.parse;
              r23 = Reflect.apply(r22, r23, [r24]);
              r1[6] = r17;
              r24 = r10[0];
              r22 = r10[1];
              r22 = r22[9];
              r22 = Reflect.apply(r24, r16, [r22]);
              r24 = r22.endActionWork;
              r22 = r20.c;
              r22 = r22.length;
              r22 = Reflect.apply(r24, r16, [r13, r27, r22]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 1050:
              handler = 1255;
              r23 = r10[0];
              r22 = r10[1];
              r22 = r22[7];
              r22 = Reflect.apply(r23, r16, [r22]);
              r24 = r22.nativeOpenDown;
              r23 = r10[0];
              r22 = r10[1];
              r22 = r22[2];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.bytesToBase64Url;
              r21 = r21.down;
              r23 = Reflect.apply(r22, r16, [r21]);
              r34 = r20.n;
              r33 = r20.c;
              r27 = r10[0];
              r20 = r10[1];
              r20 = r20[6];
              r20 = Reflect.apply(r27, r16, [r20]);
              r20 = r20.PLAIN_Z_GZIP;
              r31 = r26 === r20;
              r36 = void 0;
              r35 = r23;
              r32 = r25;
              r21 = Reflect.apply(r24, r36, [r35, r34, r33, r32, r31]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1184:
              handler = 1255;
              r21 = r10[0];
              r20 = r10[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.LocalizedError;
              r21 = void 0;
              r36 = r21;
              r35 = r15;
              r20 = Reflect.construct(r20, [r35]);
              r20 = H.isObject(r20) ? r20 : r21;
              throw r20;
            case 1227:
              handler = 1255;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1246:
              handler = 1255;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1255:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[5] = r20;
              r20 = r1[6];
              if (r17 === r20) { block = 1320; continue; }
              if (r5 === r20) { block = 1311; continue; }
              if (r4 === r20) { block = 1302; continue; }
              if (r7 === r20) { block = 1293; continue; }
              r1[7] = r18;
              block = 83; continue;
            case 1293:
              handler = -1;
              r1[7] = r19;
              block = 83; continue;
            case 1302:
              handler = -1;
              r1[7] = r7;
              block = 83; continue;
            case 1311:
              handler = -1;
              r1[7] = r4;
              block = 83; continue;
            case 1320:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1329:
              handler = -1;
              if (r3 === r5) { block = 1361; continue; }
              if (r3 === r4) { block = 1349; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1349:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1361:
              handler = -1;
              throw r0;
            case 1363:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36356
  function make36356(env) {
    return H.capture(function fn36356() {
      const get_p = env.p;
      const value = get_p[13];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      return value(value2, value3, value4);
    }, env);
  }

  return make1224(void 0);
};
