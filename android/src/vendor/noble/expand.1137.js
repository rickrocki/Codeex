// Metro 1137 · expand
module.exports = function(H) {
  // F1138
  function make1138(env) {
    return H.capture(function module1137(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_expand = make8430(scope);
      scope[4] = fn_expand;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.expand = fn_expand;
      exports.extract = make8429(scope);
      exports.hkdf = void 0;
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_of = global_Uint8Array.of;
      const value2 = Reflect.apply(get_of, global_Uint8Array, [0]);
      scope[2] = value2;
      const global_Uint8Array2 = H.globalValue("Uint8Array");
      const get_of2 = global_Uint8Array2.of;
      const value3 = Reflect.apply(get_of2, global_Uint8Array2, []);
      scope[3] = value3;
      exports.hkdf = make8431(scope);
      return void 0;
    }, env);
  }

  // F8429 · extract
  function make8429(env) {
    return H.capture(function extract(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r4 = arg1;
      r3 = arg3;
      r5 = r1[0];
      r1 = r1[1];
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.ahash;
      r2 = Reflect.apply(r2, r0, [r4]);
      if (!(!(r3 === r0))) {
        r2 = globalThis;
        r7 = H.globalValue("Uint8Array");
        r10 = r4.outputLen;
        r6 = void 0;
        r11 = r6;
        r2 = Reflect.construct(r7, [r10]);
        r3 = H.isObject(r2) ? r2 : r6;
      }
      r2 = arg2;
      r1 = r1[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = r1.hmac;
      r1 = Reflect.apply(r1, r0, [r4, r3, r2]);
      return r1;
    }, env);
  }

  // F8430 · expand
  function make8430(env) {
    return H.capture(function expand(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[3];
            r5 = void 0;
            if (!(r9 === r5)) { block = 12; continue; }
            r9 = 32;
          case 12:
            r8 = env;
            r19 = arg1;
            r10 = arg2;
            r14 = r8[0];
            r13 = r8[1];
            r7 = r13[0];
            r7 = Reflect.apply(r14, r5, [r7]);
            r7 = r7.ahash;
            r7 = Reflect.apply(r7, r5, [r19]);
            r7 = r13[0];
            r7 = Reflect.apply(r14, r5, [r7]);
            r11 = r7.anumber;
            r7 = "length";
            r7 = Reflect.apply(r11, r5, [r9, r7]);
            r7 = r13[0];
            r7 = Reflect.apply(r14, r5, [r7]);
            r11 = r7.abytes;
            r7 = "prk";
            r7 = Reflect.apply(r11, r5, [r10, r5, r7]);
            r16 = r19.outputLen;
            r7 = r10.length;
            r11 = r9;
            if (r7 < r16) { block = 816; continue; }
            r4 = 255;
            r4 = r4 * r16;
            if (r11 > r4) { block = 785; continue; }
            r7 = arg3;
            r9 = globalThis;
            r17 = H.globalValue("Math");
            r15 = r17.ceil;
            r12 = r11 / r16;
            r17 = Reflect.apply(r15, r17, [r12]);
            if (r7 === r5) { block = 198; continue; }
            r12 = r13[0];
            r12 = Reflect.apply(r14, r5, [r12]);
            r15 = r12.abytes;
            r12 = "info";
            r12 = Reflect.apply(r15, r5, [r7, r5, r12]);
            r18 = r7;
            block = 202; continue;
          case 198:
            r18 = r8[3];
          case 202:
            r12 = arguments[4];
            if (r17) { block = 254; continue; }
            if (!r12) { block = 231; continue; }
            r7 = r13[0];
            r7 = Reflect.apply(r14, r5, [r7]);
            r7 = r7.clean;
            r7 = Reflect.apply(r7, r5, [r10]);
          case 231:
            r7 = H.globalValue("Uint8Array");
            r15 = void 0;
            r25 = r15;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r15;
            return r7;
          case 254:
            if (!r12) { block = 267; continue; }
            r4 = 1;
            r7 = r10;
            if (r17 === r4) { block = 292; continue; }
          case 267:
            r21 = H.globalValue("Uint8Array");
            r24 = r17 * r16;
            r20 = void 0;
            r25 = r20;
            r15 = Reflect.construct(r21, [r24]);
            r7 = H.isObject(r15) ? r15 : r20;
          case 292:
            r13 = r13[1];
            r13 = Reflect.apply(r14, r5, [r13]);
            r14 = r13.hmac;
            r13 = r14.create;
            r13 = Reflect.apply(r13, r14, [r19, r10]);
            r15 = r13.iHash;
            r14 = r13.oHash;
            if (r12) { block = 357; continue; }
            r9 = H.globalValue("Uint8Array");
            r13 = void 0;
            r25 = r13;
            r24 = r16;
            r9 = Reflect.construct(r9, [r24]);
            r10 = H.isObject(r9) ? r9 : r13;
          case 357:
            r2 = 1;
            r6 = r17 > r2;
            r13 = void 0;
            if (!r6) { block = 401; continue; }
            r6 = null;
            r6 = r12 == r6;
            r9 = void 0;
            if (r6) { block = 386; continue; }
            r9 = r12.iHash;
          case 386:
            if (r9) { block = 398; continue; }
            r12 = r19.create;
            r9 = Reflect.apply(r12, r19, []);
          case 398:
            r13 = r9;
          case 401:
            r1 = r17 - r2;
            r4 = 0;
            r0 = 0;
            if (!(r0 < r1)) { block = 548; continue; }
          case 416:
            r19 = r8[2];
            r3 = r0 + r2;
            r19[r4] = r3;
            r9 = r15._cloneInto;
            r12 = Reflect.apply(r9, r15, [r13]);
            r1 = r0;
            if (!r1) { block = 456; continue; }
            r9 = r12.update;
            r9 = Reflect.apply(r9, r12, [r10]);
          case 456:
            r9 = r12.update;
            r12 = Reflect.apply(r9, r12, [r18]);
            r9 = r12.update;
            r12 = Reflect.apply(r9, r12, [r19]);
            r9 = r12.digestInto;
            r9 = Reflect.apply(r9, r12, [r10]);
            r9 = r14._cloneInto;
            r12 = Reflect.apply(r9, r14, [r13]);
            r9 = r12.update;
            r12 = Reflect.apply(r9, r12, [r10]);
            r9 = r12.digestInto;
            r9 = Reflect.apply(r9, r12, [r10]);
            r9 = r7.set;
            r1 = r16 * r1;
            r9 = Reflect.apply(r9, r7, [r10, r1]);
            r1 = r17 - r2;
            r0 = r3;
            if (r0 < r1) { block = 416; continue; }
          case 548:
            r12 = r8[2];
            r12[r4] = r17;
            if (!(r17 > r2)) { block = 571; continue; }
            r9 = r15.update;
            r9 = Reflect.apply(r9, r15, [r10]);
          case 571:
            r9 = r15.update;
            r18 = Reflect.apply(r9, r15, [r18]);
            r9 = r18.update;
            r18 = Reflect.apply(r9, r18, [r12]);
            r9 = r18.digestInto;
            r9 = Reflect.apply(r9, r18, [r10]);
            r9 = r14.update;
            r18 = Reflect.apply(r9, r14, [r10]);
            r9 = r18.digestInto;
            r9 = Reflect.apply(r9, r18, [r10]);
            r9 = r7.set;
            r2 = r17 - r2;
            r2 = r16 * r2;
            r9 = Reflect.apply(r9, r7, [r10, r2]);
            r9 = r15.destroy;
            r9 = Reflect.apply(r9, r15, []);
            r9 = r14.destroy;
            r9 = Reflect.apply(r9, r14, []);
            r6 = null;
            if (r13 == r6) { block = 681; continue; }
            r9 = r13.destroy;
            r9 = Reflect.apply(r9, r13, []);
          case 681:
            if (r10 === r7) { block = 713; continue; }
            r13 = r8[0];
            r9 = r8[1];
            r9 = r9[0];
            r9 = Reflect.apply(r13, r5, [r9]);
            r9 = r9.clean;
            r9 = Reflect.apply(r9, r5, [r10]);
          case 713:
            r10 = r8[0];
            r9 = r8[1];
            r8 = r9[0];
            r8 = Reflect.apply(r10, r5, [r8]);
            r8 = r8.clean;
            r8 = Reflect.apply(r8, r5, [r12]);
            r8 = r7.length;
            if (r11 === r8) { block = 783; continue; }
            r8 = r7.slice;
            r8 = Reflect.apply(r8, r7, [r4, r11]);
            r9 = r9[0];
            r9 = Reflect.apply(r10, r5, [r9]);
            r9 = r9.clean;
            r9 = Reflect.apply(r9, r5, [r7]);
            return r8;
          case 783:
            return r7;
          case 785:
            r7 = globalThis;
            r9 = H.globalValue("Error");
            r8 = void 0;
            r24 = "Length must be <= 255*HashLen";
            r25 = r8;
            r7 = Reflect.construct(r9, [r24]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 816:
            r7 = globalThis;
            r9 = H.globalValue("Error");
            r8 = void 0;
            r24 = "\"prk\" must be at least HashLen octets";
            r25 = r8;
            r7 = Reflect.construct(r9, [r24]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
        }
      }
    }, env);
  }

  // F8431 · hkdf
  function make8431(env) {
    return H.capture(function hkdf(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = env;
      r6 = arg1;
      r8 = arg3;
      r5 = arg5;
      r3 = r1[0];
      r2 = r1[1];
      r4 = r2[0];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.ahash;
      r4 = Reflect.apply(r4, r0, [r6]);
      r4 = r2[0];
      r4 = Reflect.apply(r3, r0, [r4]);
      r7 = r4.anumber;
      r4 = "length";
      r4 = Reflect.apply(r7, r0, [r5, r4]);
      if (!(!(r8 === r0))) {
        r4 = globalThis;
        r9 = H.globalValue("Uint8Array");
        r14 = r6.outputLen;
        r7 = void 0;
        r15 = r7;
        r4 = Reflect.construct(r9, [r14]);
        r8 = H.isObject(r4) ? r4 : r7;
      }
      r7 = arg2;
      r12 = arg4;
      r2 = r2[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.hmac;
      r2 = r3.create;
      r3 = Reflect.apply(r2, r3, [r6, r8]);
      r2 = r3.update;
      r3 = Reflect.apply(r2, r3, [r7]);
      r2 = r1[4];
      r1 = r3.digest;
      r13 = Reflect.apply(r1, r3, []);
      r15 = void 0;
      r14 = r6;
      r11 = r5;
      r10 = r3;
      r1 = Reflect.apply(r2, r15, [r14, r13, r12, r11, r10]);
      return r1;
    }, env);
  }

  return make1138(void 0);
};
