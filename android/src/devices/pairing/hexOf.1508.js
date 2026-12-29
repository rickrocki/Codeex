// Metro 1508 · hexOf
module.exports = function(H) {
  // F1509
  function make1509(env) {
    return H.capture(function module1508(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_hexOf = make10896(void 0);
      scope[2] = fn_hexOf;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createDeviceSecret = make10897(scope);
      exports.hexOf = fn_hexOf;
      exports.openPairResponse = make10899(scope);
      exports.pairKeyFromTicket = void 0;
      exports.sealPairRequest = make10898(scope);
      const fn_pairKeyFromTicket = make10900(scope);
      scope[3] = fn_pairKeyFromTicket;
      exports.pairKeyFromTicket = fn_pairKeyFromTicket;
      return void 0;
    }, env);
  }

  // F10896 · hexOf
  function make10896(env) {
    return H.capture(function hexOf(arg1) {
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

  // F10897 · createDeviceSecret
  function make10897(env) {
    return H.capture(function createDeviceSecret(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = r4.length;
      r0 = 32;
      if (!(!(r3 === r0))) {
        r6 = arg2;
        r3 = r6.length;
        r0 = 8;
        if (!(!(r3 === r0))) {
          r3 = {deviceKey: null, keyId: null, deviceKeyBytes: null};
          r7 = r2[0];
          r5 = r2[1];
          r5 = r5[1];
          r1 = void 0;
          r5 = Reflect.apply(r7, r1, [r5]);
          r5 = r5.bytesToBase64Url;
          r5 = Reflect.apply(r5, r1, [r4]);
          r3.deviceKey = r5;
          r5 = r2[2];
          r5 = Reflect.apply(r5, r1, [r6]);
          r3.keyId = r5;
          r3.deviceKeyBytes = r4;
          return r3;
        }
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[0];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r5 = r3.LocalizedError;
        r4 = void 0;
        r8 = "err.e2ee.keyIdBytes";
        r9 = r4;
        r3 = Reflect.construct(r5, [r8]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r4 = r2.LocalizedError;
      r3 = void 0;
      r8 = "err.e2ee.deviceKeyBytes";
      r9 = r3;
      r2 = Reflect.construct(r4, [r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F10898 · sealPairRequest
  function make10898(env) {
    return H.capture(function sealPairRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = env;
      r7 = arg1;
      r2 = r1[3];
      r5 = r7.ticket;
      r3 = r7.instanceId;
      if (!(typeof r2 === "function")) {
        r13 = "Trying to call a non-function";
        r2 = H.invalid(r13);
      }
      r6 = r1[0];
      r4 = r1[1];
      r1 = r4[1];
      r0 = void 0;
      r1 = Reflect.apply(r6, r0, [r1]);
      r2 = r1.derivePairKey;
      r1 = r4[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = r1.base64UrlToBytes;
      r1 = Reflect.apply(r1, r0, [r5]);
      r2 = Reflect.apply(r2, r0, [r1, r3]);
      r1 = r4[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r3 = r1.utf8Bytes;
      r1 = globalThis;
      r8 = H.globalValue("JSON");
      r5 = r8.stringify;
      r1 = {deviceKey: null, keyId: null, device: null};
      r9 = r7.secret;
      r9 = r9.deviceKey;
      r1.deviceKey = r9;
      r9 = r7.secret;
      r9 = r9.keyId;
      r1.keyId = r9;
      r9 = r7.device;
      r1.device = r9;
      r1 = Reflect.apply(r5, r8, [r1]);
      r11 = Reflect.apply(r3, r0, [r1]);
      r1 = r4[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r5 = r1.seal;
      r12 = r7.nonce;
      r1 = r4[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r9 = r1.pairAad;
      r1 = r7.instanceId;
      r10 = Reflect.apply(r9, r0, [r1]);
      r14 = void 0;
      r13 = r2;
      r5 = Reflect.apply(r5, r14, [r13, r12, r11, r10]);
      r1 = {body: null, pairKey: null};
      r3 = {instanceId: null, sealed: null};
      r7 = r7.instanceId;
      r3.instanceId = r7;
      r4 = r4[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.bytesToBase64;
      r4 = Reflect.apply(r4, r0, [r5]);
      r3.sealed = r4;
      r1.body = r3;
      r1.pairKey = r2;
      return r1;
    }, env);
  }

  // F10899 · openPairResponse
  function make10899(env) {
    return H.capture(function openPairResponse(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg3;
              r2 = void 0;
              r1 = void 0;
              r3 = null;
              r3 = r0 == r3;
              r11 = void 0;
              if (r3) { block = 24; continue; }
              r11 = r0.sealed;
            case 24:
              handler = -1;
              r0 = env;
              if (!(typeof r11 === "string")) { block = 265; continue; }
              if (!r11) { block = 265; continue; }
              handler = 213;
              r8 = arg1;
              r9 = arg2;
              r10 = r0[0];
              r4 = r10;
              r5 = r0[1];
              r3 = r5;
              r6 = r5[1];
              r6 = Reflect.apply(r10, r2, [r6]);
              r7 = r6.open;
              r6 = r5[1];
              r6 = Reflect.apply(r10, r2, [r6]);
              r6 = r6.base64ToBytes;
              r6 = Reflect.apply(r6, r2, [r11]);
              r5 = r5[1];
              r5 = Reflect.apply(r10, r2, [r5]);
              r5 = r5.pairAad;
              r5 = Reflect.apply(r5, r2, [r9]);
              r1 = Reflect.apply(r7, r2, [r8, r6, r5]);
              handler = 169;
              r5 = globalThis;
              r6 = H.globalValue("JSON");
              r5 = r6.parse;
              r8 = r4;
              r7 = r3;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r2, [r7]);
              r7 = r7.utf8Text;
              r1 = Reflect.apply(r7, r2, [r1]);
              r1 = Reflect.apply(r5, r6, [r1]);
              handler = -1;
              return r1;
            case 169:
              handler = -1;
              r1 = caught;
              r5 = r4;
              r1 = r3;
              r1 = r1[0];
              r1 = Reflect.apply(r5, r2, [r1]);
              r6 = r1.LocalizedError;
              r5 = void 0;
              r14 = "err.e2ee.pairUnparsable";
              r15 = r5;
              r1 = Reflect.construct(r6, [r14]);
              r1 = H.isObject(r1) ? r1 : r5;
              throw r1;
            case 213:
              handler = -1;
              r1 = caught;
              r5 = r0[0];
              r4 = r5;
              r1 = r0[1];
              r3 = r1;
              r1 = r1[0];
              r1 = Reflect.apply(r5, r2, [r1]);
              r6 = r1.LocalizedError;
              r5 = void 0;
              r14 = "err.e2ee.pairVerifyFailed";
              r15 = r5;
              r1 = Reflect.construct(r6, [r14]);
              r1 = H.isObject(r1) ? r1 : r5;
              throw r1;
            case 265:
              handler = -1;
              r1 = r0[0];
              r4 = r1;
              r0 = r0[1];
              r3 = r0;
              r0 = r0[0];
              r0 = Reflect.apply(r1, r2, [r0]);
              r2 = r0.LocalizedError;
              r1 = void 0;
              r14 = "err.e2ee.pairNoCipher";
              r15 = r1;
              r0 = Reflect.construct(r2, [r14]);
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

  // F10900 · pairKeyFromTicket
  function make10900(env) {
    return H.capture(function pairKeyFromTicket(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_derivePairKey = value4.derivePairKey;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_base64UrlToBytes = value6.base64UrlToBytes;
      const value7 = get_base64UrlToBytes(arg1);
      return get_derivePairKey(value7, arg2);
    }, env);
  }

  return make1509(void 0);
};
