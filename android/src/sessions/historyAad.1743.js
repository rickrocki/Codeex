// Metro 1743 · historyAad
module.exports = function(H) {
  // F1744
  function make1744(env) {
    return H.capture(function module1743(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_historyAad = make11999(void 0);
      scope[4] = fn_historyAad;
      scope[5] = make12000(scope);
      scope[6] = make12001(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.historyAad = fn_historyAad;
      exports.openHistoryBlob = make12002(scope);
      exports.sealHistoryBlob = make12003(scope);
      scope[2] = 32;
      scope[3] = 12;
      return void 0;
    }, env);
  }

  // F11999 · historyAad
  function make11999(env) {
    return H.capture(function historyAad(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "dsh-history-v1|", [arg1, "|", arg2]);
    }, env);
  }

  // F12000 · hkBytes
  function make12000(env) {
    return H.capture(function hkBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = arg1;
      r1 = r4;
      if (!(!(typeof r1 === "string"))) {
        r5 = r3[0];
        r2 = r3[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.base64UrlToBytes;
        r1 = Reflect.apply(r2, r0, [r4]);
      }
      r2 = r1.length;
      r0 = r3[2];
      if (!(!(r2 === r0))) {
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r6 = "history key must be 32 bytes";
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F12001 · concat
  function make12001(env) {
    return H.capture(function concat(arg1, arg2) {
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

  // F12002 · openHistoryBlob
  function make12002(env) {
    return H.capture(function openHistoryBlob(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r5 = void 0;
              handler = 403;
              r4 = arg4;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r5 = Reflect.apply(r1, r2, [r4]);
              handler = -1;
              r1 = r5;
              if (!r1) { block = 374; continue; }
              r2 = H.globalValue("Number");
              r1 = r5;
              r1 = r1.v;
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = 1;
              if (!(r2 === r1)) { block = 374; continue; }
              r1 = r5;
              r1 = r1.n;
              if (!(typeof r1 === "string")) { block = 374; continue; }
              r1 = r5;
              r1 = r1.c;
              if (!(typeof r1 === "string")) { block = 374; continue; }
              r1 = r5;
              r1 = r1.z;
              if (r1 === r3) { block = 154; continue; }
              r1 = r5;
              r2 = r1.z;
              r1 = null;
              if (r2 === r1) { block = 154; continue; }
              r2 = H.globalValue("Number");
              r1 = r5;
              r1 = r1.z;
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = 0;
              if (!(r2 === r1)) { block = 345; continue; }
            case 154:
              handler = -1;
              r2 = env;
              r10 = arg1;
              r9 = arg2;
              r8 = arg3;
              r4 = r2[0];
              r1 = r2[1];
              r6 = r1[0];
              r6 = Reflect.apply(r4, r3, [r6]);
              r7 = r6.base64UrlToBytes;
              r6 = r5.n;
              r7 = Reflect.apply(r7, r3, [r6]);
              r6 = r1[0];
              r6 = Reflect.apply(r4, r3, [r6]);
              r6 = r6.base64UrlToBytes;
              r5 = r5.c;
              r6 = Reflect.apply(r6, r3, [r5]);
              r5 = r2[6];
              r7 = Reflect.apply(r5, r3, [r7, r6]);
              r5 = r1[0];
              r5 = Reflect.apply(r4, r3, [r5]);
              r6 = r5.open;
              r5 = r2[5];
              r5 = Reflect.apply(r5, r3, [r10]);
              r2 = r2[4];
              r2 = Reflect.apply(r2, r3, [r9, r8]);
              r2 = Reflect.apply(r6, r3, [r5, r7, r2]);
              r1 = r1[0];
              r1 = Reflect.apply(r4, r3, [r1]);
              r1 = r1.utf8Text;
              r3 = Reflect.apply(r1, r3, [r2]);
              handler = 314;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r1 = Reflect.apply(r1, r2, [r3]);
              handler = -1;
              return r1;
            case 314:
              handler = -1;
              r1 = caught;
              r3 = H.globalValue("Error");
              r2 = void 0;
              r13 = "history plaintext is not valid JSON";
              r14 = r2;
              r1 = Reflect.construct(r3, [r13]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 345:
              handler = -1;
              r3 = H.globalValue("Error");
              r2 = void 0;
              r13 = "unknown history envelope compression code";
              r14 = r2;
              r1 = Reflect.construct(r3, [r13]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 374:
              handler = -1;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r13 = "history envelope missing fields";
              r14 = r1;
              r0 = Reflect.construct(r2, [r13]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 403:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r13 = "history envelope is not valid JSON";
              r14 = r1;
              r0 = Reflect.construct(r2, [r13]);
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

  // F12003 · sealHistoryBlob
  function make12003(env) {
    return H.capture(function sealHistoryBlob(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r5 = env;
      r11 = arg5;
      r4 = r11.length;
      r2 = r5[3];
      if (!(!(r4 === r2))) {
        r14 = arg4;
        if (!(typeof r14 === "string")) {
          r6 = r5[0];
          r7 = r5[1];
          r4 = r7[0];
          r1 = void 0;
          r4 = Reflect.apply(r6, r1, [r4]);
          r8 = r4.utf8Bytes;
          r4 = globalThis;
          r9 = H.globalValue("JSON");
          r4 = r9.stringify;
          r4 = Reflect.apply(r4, r9, [r14]);
          r10 = Reflect.apply(r8, r1, [r4]);
          r4 = r7;
          r13 = r6;
          r7 = r4;
          r6 = r13;
        } else {
          r9 = r5[0];
          r12 = r5[1];
          r8 = r12[0];
          r1 = void 0;
          r8 = Reflect.apply(r9, r1, [r8]);
          r8 = r8.utf8Bytes;
          r10 = Reflect.apply(r8, r1, [r14]);
          r4 = r12;
          r13 = r9;
          r7 = r4;
          r6 = r13;
        }
        r12 = arg1;
        r8 = r7[0];
        r1 = void 0;
        r8 = Reflect.apply(r6, r1, [r8]);
        r8 = r8.seal;
        r9 = r6;
        r6 = r12;
        if (!(!(typeof r6 === "string"))) {
          r4 = r4[0];
          r4 = Reflect.apply(r13, r1, [r4]);
          r4 = r4.base64UrlToBytes;
          r6 = Reflect.apply(r4, r1, [r12]);
        }
        r4 = r6.length;
        r3 = r5[2];
        if (!(!(r4 === r3))) {
          r15 = arg2;
          r14 = arg3;
          r4 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r13 = r5.concat;
          r12 = "|";
          r5 = "dsh-history-v1|";
          r16 = Reflect.apply(r13, r5, [r15, r12, r14]);
          r20 = void 0;
          r19 = r6;
          r18 = r11;
          r17 = r10;
          r6 = Reflect.apply(r8, r20, [r19, r18, r17, r16]);
          r5 = r6.subarray;
          r0 = 0;
          r11 = Reflect.apply(r5, r6, [r0, r2]);
          r5 = r6.subarray;
          r8 = Reflect.apply(r5, r6, [r2]);
          r6 = H.globalValue("JSON");
          r5 = r6.stringify;
          r4 = {v: 1, z: 0, n: null, c: null};
          r10 = r7[0];
          r10 = Reflect.apply(r9, r1, [r10]);
          r10 = r10.bytesToBase64Url;
          r10 = Reflect.apply(r10, r1, [r11]);
          r4.n = r10;
          r7 = r7[0];
          r7 = Reflect.apply(r9, r1, [r7]);
          r7 = r7.bytesToBase64Url;
          r7 = Reflect.apply(r7, r1, [r8]);
          r4.c = r7;
          r4 = Reflect.apply(r5, r6, [r4]);
          return r4;
        }
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r19 = "history key must be 32 bytes";
        r20 = r5;
        r4 = Reflect.construct(r6, [r19]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r4 = globalThis;
      r6 = H.globalValue("Error");
      r5 = void 0;
      r19 = "history nonce must be 12 bytes";
      r20 = r5;
      r4 = Reflect.construct(r6, [r19]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  return make1744(void 0);
};
