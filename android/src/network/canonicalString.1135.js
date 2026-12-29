// Metro 1135 · canonicalString
module.exports = function(H) {
  // F1136
  function make1136(env) {
    return H.capture(function module1135(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_encodeUtf8 = make8401(void 0);
      scope[7] = make8402(void 0);
      scope[8] = make8403(void 0);
      scope[12] = make8404(void 0);
      scope[13] = make8406(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ENVELOPE_VERSION = void 0;
      exports.KEY_BYTES = void 0;
      exports.NONCE_BYTES = void 0;
      exports.PROTO_VERSION = void 0;
      exports.TAG_BYTES = void 0;
      exports.base64ToBytes = void 0;
      exports.base64UrlToBytes = void 0;
      exports.bytesToBase64 = void 0;
      exports.bytesToBase64Url = void 0;
      exports.canonicalString = make8410(scope);
      exports.derivePairKey = void 0;
      exports.deriveSessionKeys = make8407(scope);
      exports.downAad = void 0;
      exports.fileAad = void 0;
      exports.fileAadPrefix = void 0;
      exports.hexToBytes = make8405(void 0);
      exports.open = make8409(scope);
      exports.pairAad = void 0;
      exports.paramsAad = void 0;
      exports.seal = void 0;
      exports.sealWithNonce = make8408(scope);
      exports.sign = void 0;
      exports.sseAad = void 0;
      exports.upAad = void 0;
      exports.utf8Bytes = void 0;
      exports.utf8Text = void 0;
      exports.verifySignature = make8411(scope);
      exports.PROTO_VERSION = 2;
      exports.ENVELOPE_VERSION = 2;
      exports.NONCE_BYTES = 12;
      scope[2] = 12;
      exports.TAG_BYTES = 16;
      scope[3] = 16;
      exports.KEY_BYTES = 32;
      scope[4] = 32;
      scope[5] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
      scope[6] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      const fn_bytesToBase64Url = make8412(scope);
      scope[9] = fn_bytesToBase64Url;
      exports.bytesToBase64Url = fn_bytesToBase64Url;
      const fn_base64UrlToBytes = make8413(scope);
      scope[10] = fn_base64UrlToBytes;
      exports.base64UrlToBytes = fn_base64UrlToBytes;
      exports.bytesToBase64 = make8414(scope);
      exports.base64ToBytes = make8415(scope);
      scope[11] = fn_encodeUtf8;
      scope[14] = make8417(scope);
      exports.derivePairKey = make8418(scope);
      exports.seal = make8419(scope);
      exports.pairAad = make8420(void 0);
      exports.upAad = make8421(void 0);
      exports.downAad = make8422(void 0);
      exports.sseAad = make8423(void 0);
      const fn_fileAadPrefix = make8424(void 0);
      scope[15] = fn_fileAadPrefix;
      exports.fileAadPrefix = fn_fileAadPrefix;
      exports.fileAad = make8425(scope);
      exports.paramsAad = make8426(void 0);
      exports.sign = make8427(scope);
      exports.utf8Bytes = fn_encodeUtf8;
      exports.utf8Text = make8416(scope);
      return void 0;
    }, env);
  }

  // F8401 · encodeUtf8
  function make8401(env) {
    return H.capture(function encodeUtf8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r25 = arg1;
            r26 = [];
            r24 = r25.length;
            r4 = 0;
            r23 = r4 < r24;
            r9 = 1;
            r8 = 6;
            r5 = 63;
            r6 = 128;
            r11 = 192;
            r10 = 12;
            r12 = 224;
            r13 = 18;
            r14 = 240;
            r15 = 65536;
            r20 = 2048;
            r16 = 65533;
            r21 = 57343;
            r17 = 55296;
            r18 = 56320;
            r19 = 10;
            r22 = 56319;
            if (!r23) { block = 386; continue; }
          case 96:
            r24 = r25.charCodeAt;
            r28 = Reflect.apply(r24, r25, [r4]);
            r0 = r4;
            r24 = r28;
            r1 = r0;
            if (!(r28 >= r17)) { block = 203; continue; }
            r24 = r28;
            r1 = r0;
            if (!(r28 <= r22)) { block = 203; continue; }
            r2 = r0 + r9;
            r27 = r25.length;
            r24 = r28;
            r1 = r0;
            if (!(r2 < r27)) { block = 203; continue; }
            r27 = r25.charCodeAt;
            r27 = Reflect.apply(r27, r25, [r2]);
            r24 = r28;
            r1 = r0;
            if (!(r27 >= r18)) { block = 203; continue; }
            r24 = r28;
            r1 = r0;
            if (!(r27 <= r21)) { block = 203; continue; }
            r0 = r28 - r17;
            r3 = r27 - r18;
            r0 = r0 << r19;
            r0 = r15 + r0;
            r24 = r0 + r3;
            r1 = r2;
          case 203:
            r27 = r24;
            if (!(r24 >= r17)) { block = 220; continue; }
            r27 = r24;
            if (!(r27 <= r21)) { block = 220; continue; }
            r27 = r16;
          case 220:
            if (r27 < r6) { block = 360; continue; }
            if (r27 < r20) { block = 331; continue; }
            if (r27 < r15) { block = 289; continue; }
            r24 = r26.push;
            r2 = r27 >> r13;
            r0 = r27 >> r10;
            r3 = r27 >> r8;
            r7 = r27 & r5;
            r29 = r6 | r7;
            r3 = r3 & r5;
            r30 = r6 | r3;
            r0 = r0 & r5;
            r31 = r6 | r0;
            r32 = r14 | r2;
            r33 = r26;
            r24 = Reflect.apply(r24, r33, [r32, r31, r30, r29]);
            block = 370; continue;
          case 289:
            r24 = r26.push;
            r2 = r27 >> r10;
            r0 = r27 >> r8;
            r3 = r27 & r5;
            r3 = r6 | r3;
            r0 = r0 & r5;
            r0 = r6 | r0;
            r2 = r12 | r2;
            r24 = Reflect.apply(r24, r26, [r2, r0, r3]);
            block = 370; continue;
          case 331:
            r24 = r26.push;
            r2 = r27 >> r8;
            r0 = r27 & r5;
            r0 = r6 | r0;
            r2 = r11 | r2;
            r24 = Reflect.apply(r24, r26, [r2, r0]);
            block = 370; continue;
          case 360:
            r24 = r26.push;
            r24 = Reflect.apply(r24, r26, [r27]);
          case 370:
            r4 = r1 + r9;
            r24 = r25.length;
            if (r4 < r24) { block = 96; continue; }
          case 386:
            r24 = globalThis;
            r25 = H.globalValue("Uint8Array");
            r24 = r25.from;
            r24 = Reflect.apply(r24, r25, [r26]);
            return r24;
        }
      }
    }, env);
  }

  // F8402 · encodeBase64
  function make8402(env) {
    return H.capture(function encodeBase64(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = arg1;
            r20 = arg2;
            r19 = arg3;
            r15 = r21.length;
            r6 = 0;
            r14 = r6 < r15;
            r17 = "";
            r7 = 3;
            r10 = 63;
            r18 = "=";
            r11 = 15;
            r12 = 6;
            r4 = 2;
            r8 = 4;
            r13 = 1;
            r2 = 0;
            r15 = r17;
            if (!r14) { block = 250; continue; }
          case 60:
            r23 = r21[r2];
            r1 = r2 + r13;
            r16 = r21.length;
            r14 = r1 < r16;
            r5 = r2;
            r25 = r17;
            r22 = 0;
            if (!r14) { block = 92; continue; }
            r22 = r21[r1];
          case 92:
            r3 = r5 + r4;
            r16 = r21.length;
            r14 = r3 < r16;
            r16 = 0;
            if (!r14) { block = 114; continue; }
            r16 = r21[r3];
          case 114:
            r0 = r23 >> r4;
            r24 = r20[r0];
            r24 = r25 + r24;
            r0 = r23 & r7;
            r9 = r22 >> r8;
            r0 = r0 << r8;
            r0 = r0 | r9;
            r23 = r20[r0];
            r24 = r24 + r23;
            r23 = r21.length;
            if (r1 < r23) { block = 171; continue; }
            r23 = r24;
            if (!r19) { block = 195; continue; }
            r23 = r24 + r18;
            block = 195; continue;
          case 171:
            r1 = r22 & r11;
            r0 = r16 >> r12;
            r1 = r1 << r4;
            r1 = r1 | r0;
            r22 = r20[r1];
            r23 = r24 + r22;
          case 195:
            r22 = r21.length;
            if (r3 < r22) { block = 216; continue; }
            r22 = r23;
            if (!r19) { block = 228; continue; }
            r22 = r23 + r18;
            block = 228; continue;
          case 216:
            r3 = r16 & r10;
            r16 = r20[r3];
            r22 = r23 + r16;
          case 228:
            r2 = r5 + r7;
            r16 = r21.length;
            r17 = r22;
            r15 = r17;
            if (r2 < r16) { block = 60; continue; }
          case 250:
            return r15;
        }
      }
    }, env);
  }

  // F8403 · decodeBase64
  function make8403(env) {
    return H.capture(function decodeBase64(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = arg1;
            r20 = globalThis;
            r21 = H.globalValue("String");
            if (r22) { block = 18; continue; }
            r22 = "";
          case 18:
            r23 = arg2;
            r19 = void 0;
            r25 = Reflect.apply(r21, r19, [r22]);
            r24 = r25.replace;
            r22 = "";
            r21 = new RegExp("[=]+$", "");
            r24 = Reflect.apply(r24, r25, [r21, r22]);
            r21 = H.globalValue("Int16Array");
            r22 = void 0;
            r14 = 128;
            r29 = r22;
            r28 = r14;
            r21 = Reflect.construct(r21, [r28]);
            r22 = H.isObject(r21) ? r21 : r22;
            r21 = r22.fill;
            r15 = -1;
            r22 = Reflect.apply(r21, r22, [r15]);
            r21 = r23.length;
            r18 = 0;
            r19 = r18 < r21;
            r8 = 1;
            r1 = 0;
            if (!r19) { block = 147; continue; }
          case 119:
            r21 = r23.charCodeAt;
            r21 = Reflect.apply(r21, r23, [r1]);
            r22[r21] = r1;
            r1 = r1 + r8;
            r21 = r23.length;
            if (r1 < r21) { block = 119; continue; }
          case 147:
            r25 = H.globalValue("Uint8Array");
            r23 = H.globalValue("Math");
            r21 = r23.floor;
            r26 = r24.length;
            r1 = 3;
            r6 = r26 * r1;
            r1 = 4;
            r1 = r6 / r1;
            r28 = Reflect.apply(r21, r23, [r1]);
            r23 = void 0;
            r29 = r23;
            r21 = Reflect.construct(r25, [r28]);
            r23 = H.isObject(r21) ? r21 : r23;
            r21 = r24.length;
            r19 = r18 < r21;
            r16 = 8;
            r17 = 255;
            r12 = 6;
            r3 = 0;
            r4 = 0;
            r7 = 0;
            r6 = 0;
            r1 = 0;
            if (!r19) { block = 345; continue; }
          case 234:
            r21 = r24.charCodeAt;
            r25 = Reflect.apply(r21, r24, [r3]);
            r19 = r25 < r14;
            r13 = r3;
            r10 = r4;
            r0 = r7;
            r2 = r6;
            r21 = r15;
            if (!r19) { block = 271; continue; }
            r21 = r22[r25];
          case 271:
            if (r21 < r18) { block = 371; continue; }
            r0 = r0 << r12;
            r11 = r0 | r21;
            r5 = r2 + r12;
            r2 = r10;
            r0 = r5;
            if (!(r16 <= r0)) { block = 320; continue; }
            r5 = r5 - r16;
            r9 = r11 >> r5;
            r9 = r9 & r17;
            r23[r10] = r9;
            r2 = r10 + r8;
            r0 = r5;
          case 320:
            r3 = r13 + r8;
            r21 = r24.length;
            r4 = r2;
            r6 = r0;
            r7 = r11;
            r1 = r4;
            if (r3 < r21) { block = 234; continue; }
          case 345:
            r22 = r23.length;
            r21 = r23;
            if (r1 === r22) { block = 369; continue; }
            r22 = r23.subarray;
            r21 = Reflect.apply(r22, r23, [r18, r1]);
          case 369:
            return r21;
          case 371:
            r22 = H.globalValue("Error");
            r21 = void 0;
            r28 = "bad base64";
            r29 = r21;
            r20 = Reflect.construct(r22, [r28]);
            r20 = H.isObject(r20) ? r20 : r21;
            throw r20;
        }
      }
    }, env);
  }

  // F8404 · bytesToHex
  function make8404(env) {
    return H.capture(function bytesToHex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = "";
              r6 = arg1;
              r2 = H.begin(r6);
              r5 = 16;
              r4 = "0";
              r3 = 2;
              r1 = void 0;
            case 24:
              handler = -1;
              r7 = r6;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r7 = r2;
              if (r7 === r1) { block = 76; continue; }
              handler = 69;
              r8 = r0;
              r7 = r9.toString;
              r9 = Reflect.apply(r7, r9, [r5]);
              r7 = r9.padStart;
              r7 = Reflect.apply(r7, r9, [r3, r4]);
              r0 = r8 + r7;
              block = 24; continue;
            case 69:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 76:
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

  // F8405 · hexToBytes
  function make8405(env) {
    return H.capture(function hexToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r8 = globalThis;
            r9 = H.globalValue("String");
            if (r10) { block = 18; continue; }
            r10 = "";
          case 18:
            r6 = void 0;
            r11 = Reflect.apply(r9, r6, [r10]);
            r9 = r11.length;
            r2 = 2;
            r4 = r9 % r2;
            r0 = 0;
            if (!(r4 === r0)) { block = 173; continue; }
            r10 = new RegExp("^[0-9a-fA-F]*$", "");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r11]);
            if (!r9) { block = 173; continue; }
            r9 = H.globalValue("Uint8Array");
            r10 = r11.length;
            r14 = r10 / r2;
            r10 = void 0;
            r15 = r10;
            r9 = Reflect.construct(r9, [r14]);
            r9 = H.isObject(r9) ? r9 : r10;
            r10 = r9.length;
            r7 = r0 < r10;
            r5 = 16;
            r4 = 1;
            r0 = 0;
            if (!r7) { block = 171; continue; }
          case 123:
            r12 = H.globalValue("parseInt");
            r10 = r11.slice;
            r1 = r0 * r2;
            r3 = r1 + r2;
            r10 = Reflect.apply(r10, r11, [r1, r3]);
            r10 = Reflect.apply(r12, r6, [r10, r5]);
            r9[r0] = r10;
            r0 = r0 + r4;
            r10 = r9.length;
            if (r0 < r10) { block = 123; continue; }
          case 171:
            return r9;
          case 173:
            r10 = H.globalValue("Error");
            r9 = void 0;
            r14 = "bad hex";
            r15 = r9;
            r8 = Reflect.construct(r10, [r14]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
        }
      }
    }, env);
  }

  // F8406 · concat
  function make8406(env) {
    return H.capture(function concat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r3 = void 0;
              r4 = void 0;
              r2 = r5.reduce;
              r1 = 0;
              r0 = make21362(r3);
              r9 = Reflect.apply(r2, r5, [r0, r1]);
              r0 = globalThis;
              r0 = H.globalValue("Uint8Array");
              r2 = void 0;
              r10 = r2;
              r0 = Reflect.construct(r0, [r9]);
              r0 = H.isObject(r0) ? r0 : r2;
              r4 = 0;
              r1 = r5;
              r2 = H.begin(r1);
            case 57:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 103; continue; }
              handler = 96;
              r7 = r0.set;
              r6 = r4;
              r7 = Reflect.apply(r7, r0, [r5, r6]);
              r5 = r5.length;
              r4 = r6 + r5;
              block = 57; continue;
            case 96:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 103:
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

  // F8407 · deriveSessionKeys
  function make8407(env) {
    return H.capture(function deriveSessionKeys(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r13 = env;
      r3 = globalThis;
      r3 = H.globalValue("Uint8Array");
      r4 = void 0;
      r18 = 0;
      r19 = r4;
      r3 = Reflect.construct(r3, [r18]);
      r6 = r13[14];
      if (!(typeof r6 === "function")) {
        r18 = "Trying to call a non-function";
        r5 = H.invalid(r18);
      }
      r8 = arg1;
      r7 = H.isObject(r3) ? r3 : r4;
      r3 = {up: null, down: null, sig: null};
      r5 = r13[0];
      r4 = r13[1];
      r9 = r4[1];
      r1 = void 0;
      r9 = Reflect.apply(r5, r1, [r9]);
      r12 = r9.hkdf;
      r9 = r4[2];
      r9 = Reflect.apply(r5, r1, [r9]);
      r11 = r9.sha256;
      r9 = r13[11];
      r10 = "dsh-v2|up";
      r15 = Reflect.apply(r9, r1, [r10]);
      r2 = r13[4];
      r19 = void 0;
      r18 = r11;
      r17 = r8;
      r16 = r7;
      r14 = r2;
      r10 = Reflect.apply(r12, r19, [r18, r17, r16, r15, r14]);
      r3.up = r10;
      if (!(typeof r6 === "function")) {
        r18 = "Trying to call a non-function";
        r10 = H.invalid(r18);
      }
      r10 = r4[1];
      r10 = Reflect.apply(r5, r1, [r10]);
      r12 = r10.hkdf;
      r10 = r4[2];
      r10 = Reflect.apply(r5, r1, [r10]);
      r11 = r10.sha256;
      r10 = "dsh-v2|down";
      r15 = Reflect.apply(r9, r1, [r10]);
      r19 = void 0;
      r18 = r11;
      r17 = r8;
      r16 = r7;
      r14 = r2;
      r10 = Reflect.apply(r12, r19, [r18, r17, r16, r15, r14]);
      r3.down = r10;
      if (!(typeof r6 === "function")) {
        r18 = "Trying to call a non-function";
        r6 = H.invalid(r18);
      }
      r6 = r4[1];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.hkdf;
      r4 = r4[2];
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.sha256;
      r4 = "dsh-v2|sig";
      r15 = Reflect.apply(r9, r1, [r4]);
      r19 = void 0;
      r18 = r5;
      r17 = r8;
      r16 = r7;
      r14 = r2;
      r4 = Reflect.apply(r6, r19, [r18, r17, r16, r15, r14]);
      r3.sig = r4;
      return r3;
    }, env);
  }

  // F8408 · sealWithNonce
  function make8408(env) {
    return H.capture(function sealWithNonce(arg1, arg2, arg3, arg4) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_gcm = value4.gcm;
      const value5 = env[11];
      const value6 = value5(arg4);
      const value7 = get_gcm(arg1, arg2, value6);
      const get_encrypt = value7.encrypt;
      const value8 = Reflect.apply(get_encrypt, value7, [arg3]);
      const value9 = env[13];
      const value10 = [];
      value10[0] = arg2;
      value10[1] = value8;
      return value9(value10);
    }, env);
  }

  // F8409 · open
  function make8409(env) {
    return H.capture(function open(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r5 = arg2;
      r4 = r5.length;
      r1 = r3[2];
      r2 = r3[3];
      r0 = r1 + r2;
      if (!(r4 < r0)) {
        r7 = arg1;
        r8 = arg3;
        r4 = r5.subarray;
        r0 = 0;
        r6 = Reflect.apply(r4, r5, [r0, r1]);
        r4 = r5.subarray;
        r5 = Reflect.apply(r4, r5, [r1]);
        r9 = r3[0];
        r4 = r3[1];
        r4 = r4[3];
        r1 = void 0;
        r4 = Reflect.apply(r9, r1, [r4]);
        r4 = r4.gcm;
        r3 = r3[11];
        r3 = Reflect.apply(r3, r1, [r8]);
        r4 = Reflect.apply(r4, r1, [r7, r6, r3]);
        r3 = r4.decrypt;
        r3 = Reflect.apply(r3, r4, [r5]);
        return r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r12 = "ciphertext too short";
      r13 = r4;
      r3 = Reflect.construct(r5, [r12]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8410 · canonicalString
  function make8410(env) {
    return H.capture(function canonicalString(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = r3.bodyDigest;
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = env;
        r5 = r4[12];
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[2];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r6 = r4.sha256;
        r4 = r3.bodyBytes;
        if (!(r4)) {
          r7 = globalThis;
          r7 = H.globalValue("Uint8Array");
          r8 = void 0;
          r9 = 0;
          r10 = r8;
          r7 = Reflect.construct(r7, [r9]);
          r4 = H.isObject(r7) ? r7 : r8;
        }
        r4 = Reflect.apply(r6, r1, [r4]);
        r2 = Reflect.apply(r5, r1, [r4]);
      }
      r5 = globalThis;
      r6 = H.globalValue("String");
      r4 = r3.method;
      if (!(r4)) {
        r4 = "GET";
      }
      r1 = void 0;
      r6 = Reflect.apply(r6, r1, [r4]);
      r4 = r6.toUpperCase;
      r6 = Reflect.apply(r4, r6, []);
      r4 = ["v2"];
      r4[1] = r6;
      r6 = r3.path;
      r4[2] = r6;
      r6 = r3.query;
      if (!(r6)) {
        r6 = "";
      }
      r4[3] = r6;
      r6 = H.globalValue("String");
      r5 = r3.ts;
      r5 = Reflect.apply(r6, r1, [r5]);
      r4[4] = r5;
      r3 = r3.nonce;
      r4[5] = r3;
      r4[6] = r2;
      r3 = r4.join;
      r2 = "\n";
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F8411 · verifySignature
  function make8411(env) {
    return H.capture(function verifySignature(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r7 = void 0;
              handler = 165;
              r0 = env;
              r2 = arg3;
              r1 = r0[10];
              r7 = Reflect.apply(r1, r4, [r2]);
              handler = -1;
              r1 = r7;
              r2 = r1.length;
              r1 = 32;
              if (!(r2 === r1)) { block = 161; continue; }
              r3 = arg1;
              r5 = arg2;
              r6 = r0[0];
              r1 = r0[1];
              r2 = r1[4];
              r2 = Reflect.apply(r6, r4, [r2]);
              r2 = r2.hmac;
              r1 = r1[2];
              r1 = Reflect.apply(r6, r4, [r1]);
              r1 = r1.sha256;
              r0 = r0[11];
              r0 = Reflect.apply(r0, r4, [r5]);
              r6 = Reflect.apply(r2, r4, [r1, r3, r0]);
              r0 = r6.length;
              r1 = 0;
              r2 = r1 < r0;
              r5 = 1;
              r4 = 0;
              r3 = 0;
              r0 = 0;
              if (!r2) { block = 155; continue; }
            case 120:
              handler = -1;
              r8 = r6[r4];
              r2 = r7;
              r2 = r2[r4];
              r2 = r8 ^ r2;
              r3 = r3 | r2;
              r4 = r4 + r5;
              r2 = r6.length;
              r0 = r3;
              if (r4 < r2) { block = 120; continue; }
            case 155:
              handler = -1;
              r0 = r0 === r1;
              return r0;
            case 161:
              handler = -1;
              r0 = false;
              return r0;
            case 165:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F8412 · bytesToBase64Url
  function make8412(env) {
    return H.capture(function bytesToBase64Url(arg1) {
      const value = env[7];
      const value2 = env[5];
      return value(arg1, value2, false);
    }, env);
  }

  // F8413 · base64UrlToBytes
  function make8413(env) {
    return H.capture(function base64UrlToBytes(arg1) {
      const value = env[8];
      const value2 = env[5];
      return value(arg1, value2);
    }, env);
  }

  // F8414 · bytesToBase64
  function make8414(env) {
    return H.capture(function bytesToBase64(arg1) {
      const value = env[7];
      const value2 = env[6];
      return value(arg1, value2, true);
    }, env);
  }

  // F8415 · base64ToBytes
  function make8415(env) {
    return H.capture(function base64ToBytes(arg1) {
      const value = env[8];
      const value2 = env[6];
      return value(arg1, value2);
    }, env);
  }

  // F8416 · fromUtf8
  function make8416(env) {
    return H.capture(function fromUtf8(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_utf8Text = value4.utf8Text;
      const get_byteLength = arg1.byteLength;
      const value5 = get_utf8Text(arg1, get_byteLength);
      return value5.text;
    }, env);
  }

  // F8417 · hkdf32
  function make8417(env) {
    return H.capture(function hkdf32(arg1, arg2, arg3) {
    }, env);
  }

  // F8418 · derivePairKey
  function make8418(env) {
    return H.capture(function derivePairKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r2 = r7[14];
      r8 = r7[11];
      r3 = globalThis;
      r4 = H.globalValue("String");
      r0 = void 0;
      r3 = arg2;
      r3 = Reflect.apply(r4, r0, [r3]);
      r6 = Reflect.apply(r8, r0, [r3]);
      if (!(typeof r2 === "function")) {
        r13 = "Trying to call a non-function";
        r2 = H.invalid(r13);
      }
      r12 = arg1;
      r3 = r7[0];
      r2 = r7[1];
      r4 = r2[1];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.hkdf;
      r2 = r2[2];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.sha256;
      r2 = "dsh-pair-v2";
      r10 = Reflect.apply(r8, r0, [r2]);
      r9 = r7[4];
      r14 = void 0;
      r13 = r3;
      r11 = r6;
      r2 = Reflect.apply(r4, r14, [r13, r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  // F8419 · seal
  function make8419(env) {
    return H.capture(function seal(arg1, arg2, arg3, arg4) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_gcm = value4.gcm;
      const value5 = env[11];
      const value6 = value5(arg4);
      const value7 = get_gcm(arg1, arg2, value6);
      const get_encrypt = value7.encrypt;
      const value8 = Reflect.apply(get_encrypt, value7, [arg3]);
      const value9 = env[13];
      const value10 = [];
      value10[0] = arg2;
      value10[1] = value8;
      return value9(value10);
    }, env);
  }

  // F8420 · pairAad
  function make8420(env) {
    return H.capture(function pairAad(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "pair|v2|", [arg1]);
    }, env);
  }

  // F8421 · upAad
  function make8421(env) {
    return H.capture(function upAad(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|up|", [arg1, "|", arg2]);
    }, env);
  }

  // F8422 · downAad
  function make8422(env) {
    return H.capture(function downAad(arg1, arg2, arg3, arg4) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|down|", [arg1, "|", arg2, "|", arg3, "|", arg4]);
    }, env);
  }

  // F8423 · sseAad
  function make8423(env) {
    return H.capture(function sseAad(arg1, arg2, arg3, arg4) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|down|sse|", [arg1, "|", arg2, "|", arg3, "|", arg4]);
    }, env);
  }

  // F8424 · fileAadPrefix
  function make8424(env) {
    return H.capture(function fileAadPrefix(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|down|file|", [arg1, "|", arg2]);
    }, env);
  }

  // F8425 · fileAad
  function make8425(env) {
    return H.capture(function fileAad(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = env;
      r0 = r0[15];
      if (!(typeof r0 === "function")) {
        r9 = "Trying to call a non-function";
        r0 = H.invalid(r9);
      }
      r6 = arg1;
      r5 = arg2;
      r4 = arg3;
      r0 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r3 = "|";
      r1 = "v2|down|file|";
      r2 = Reflect.apply(r2, r1, [r6, r3, r5]);
      r0 = H.globalValue("HermesInternal");
      r1 = r0.concat;
      r0 = "";
      r0 = Reflect.apply(r1, r0, [r2, r3, r4]);
      return r0;
    }, env);
  }

  // F8426 · paramsAad
  function make8426(env) {
    return H.capture(function paramsAad(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "v2|params|", [arg1, "|", arg2]);
    }, env);
  }

  // F8427 · sign
  function make8427(env) {
    return H.capture(function sign(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = r2[9];
      r5 = r2[0];
      r4 = r2[1];
      r6 = r4[4];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r7 = r6.hmac;
      r4 = r4[2];
      r4 = Reflect.apply(r5, r0, [r4]);
      r6 = r4.sha256;
      r5 = r2[11];
      r4 = arg2;
      r5 = Reflect.apply(r5, r0, [r4]);
      r4 = arg1;
      r4 = Reflect.apply(r7, r0, [r6, r4, r5]);
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r3 = r2[7];
      r2 = r2[5];
      r1 = false;
      r2 = Reflect.apply(r3, r0, [r4, r2, r1]);
      return r2;
    }, env);
  }

  // F21362
  function make21362(env) {
    return H.capture(function fn21362(arg1, arg2) {
      const get_length = arg2.length;
      return arg1 + get_length;
    }, env);
  }

  return make1136(void 0);
};
