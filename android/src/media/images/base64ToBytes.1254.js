// Metro 1254 · base64ToBytes
module.exports = function(H) {
  // F1255
  function make1255(env) {
    return H.capture(function module1254(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DELIVERABLE_CACHE_DIR_NAME = void 0;
      exports.base64ToBytes = make9630(scope);
      exports.deliverableCacheKey = make9628(void 0);
      exports.deliverableCacheName = make9629(void 0);
      exports.DELIVERABLE_CACHE_DIR_NAME = "dsh-deliverables";
      scope[0] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      return void 0;
    }, env);
  }

  // F9628 · deliverableCacheKey
  function make9628(env) {
    return H.capture(function deliverableCacheKey(arg1, arg2, arg3) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "\u0000", arg2, "\u0000", arg3]);
    }, env);
  }

  // F9629 · deliverableCacheName
  function make9629(env) {
    return H.capture(function deliverableCacheName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg2;
            r10 = r11.slice;
            r8 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r12 = r11.lastIndexOf;
            r9 = "/";
            r12 = Reflect.apply(r12, r11, [r9]);
            r15 = r11.lastIndexOf;
            r9 = "\\";
            r9 = Reflect.apply(r15, r11, [r9]);
            r9 = Reflect.apply(r13, r14, [r12, r9]);
            r4 = 1;
            r9 = r9 + r4;
            r12 = Reflect.apply(r10, r11, [r9]);
            r9 = r12.lastIndexOf;
            r14 = ".";
            r11 = Reflect.apply(r9, r12, [r14]);
            r0 = 0;
            r7 = r11 > r0;
            r13 = "";
            r10 = r13;
            if (!r7) { block = 185; continue; }
            r9 = r12.length;
            r2 = r9 - r4;
            r7 = r11 < r2;
            r10 = r13;
            if (!r7) { block = 185; continue; }
            r15 = r12.slice;
            r9 = r11 + r4;
            r15 = Reflect.apply(r15, r12, [r9]);
            r9 = r15.toLowerCase;
            r16 = Reflect.apply(r9, r15, []);
            r15 = r16.replace;
            r9 = new RegExp("[^a-z0-9]", "gu");
            r15 = Reflect.apply(r15, r16, [r9, r13]);
            r9 = r15.slice;
            r2 = 8;
            r10 = Reflect.apply(r9, r15, [r0, r2]);
          case 185:
            r15 = r12;
            if (!(r11 > r0)) { block = 203; continue; }
            r9 = r12.slice;
            r15 = Reflect.apply(r9, r12, [r0, r11]);
          case 203:
            r12 = r15.replace;
            r11 = "_";
            r9 = new RegExp("[^A-Za-z0-9._-]", "gu");
            r11 = Reflect.apply(r12, r15, [r9, r11]);
            r9 = r11.slice;
            r2 = 40;
            r12 = Reflect.apply(r9, r11, [r0, r2]);
            if (r12) { block = 253; continue; }
            r12 = "file";
          case 253:
            r11 = r13;
            if (!r10) { block = 275; continue; }
            r9 = H.globalValue("HermesInternal");
            r9 = r9.concat;
            r11 = Reflect.apply(r9, r14, [r10]);
          case 275:
            r10 = arg1;
            r9 = r10.length;
            r7 = r0 < r9;
            r2 = 2166136261.0;
            r5 = 16777619;
            r1 = 0;
            r0 = r2;
            r2 = r0;
            if (!r7) { block = 366; continue; }
          case 314:
            r9 = r10.charCodeAt;
            r9 = Reflect.apply(r9, r10, [r1]);
            r3 = r0 ^ r9;
            r14 = H.globalValue("Math");
            r9 = r14.imul;
            r9 = Reflect.apply(r9, r14, [r3, r5]);
            r0 = r9 >>> 0;
            r1 = r1 + r4;
            r9 = r10.length;
            r2 = r0;
            if (r1 < r9) { block = 314; continue; }
          case 366:
            r9 = r2.toString;
            r0 = 16;
            r14 = Reflect.apply(r9, r2, [r0]);
            r10 = r14.padStart;
            r9 = "0";
            r0 = 8;
            r18 = Reflect.apply(r10, r14, [r0, r9]);
            r8 = H.globalValue("HermesInternal");
            r9 = r8.concat;
            r19 = "-";
            r21 = r13;
            r20 = r12;
            r17 = r11;
            r8 = Reflect.apply(r9, r21, [r20, r19, r18, r17]);
            return r8;
        }
      }
    }, env);
  }

  // F9630 · base64ToBytes
  function make9630(env) {
    return H.capture(function base64ToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r4 = arg1;
              r9 = void 0;
              r12 = void 0;
              r11 = void 0;
              r1 = void 0;
              r10 = void 0;
              r3 = r4.replace;
              r2 = "";
              r0 = new RegExp("[^A-Za-z0-9+/]", "gu");
              r0 = Reflect.apply(r3, r4, [r0, r2]);
              r2 = globalThis;
              r4 = H.globalValue("Uint8Array");
              r3 = r0.length;
              r2 = 3;
              r5 = r3 * r2;
              r3 = void 0;
              r2 = 2;
              r19 = r5 >> r2;
              r20 = r3;
              r2 = Reflect.construct(r4, [r19]);
              r4 = H.isObject(r2) ? r2 : r3;
              r3 = 0;
              r12 = 0;
              r11 = 0;
              r1 = 0;
              r8 = r0;
              r2 = H.begin(r8);
              r7 = 8;
              r6 = 255;
              r5 = 1;
              r0 = 6;
            case 113:
              handler = -1;
              r14 = r8;
              step = H.next(r2); if (step) { r16 = step.value; } else { r2 = r16 = void 0; };
              r14 = r2;
              if (r14 === r9) { block = 231; continue; }
              handler = 224;
              r15 = r13[0];
              r14 = r15.indexOf;
              r14 = Reflect.apply(r14, r15, [r16]);
              r10 = r14;
              if (r14 < r3) { block = 222; continue; }
              r14 = r12;
              r15 = r10;
              r14 = r14 << r0;
              r12 = r14 | r15;
              r14 = r11;
              r14 = r14 + r0;
              r11 = r14;
              if (!(r7 <= r14)) { block = 220; continue; }
              r14 = r11;
              r14 = r14 - r7;
              r11 = r14;
              r16 = r1;
              r15 = r12;
              r17 = r15 >> r14;
              r17 = r17 & r6;
              r4[r16] = r17;
              r1 = r16 + r5;
              r14 = r5 << r14;
              r14 = r14 - r5;
              r12 = r15 & r14;
            case 220:
              handler = 224;
              block = 113; continue;
            case 222:
              handler = 224;
              block = 113; continue;
            case 224:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 231:
              handler = -1;
              r5 = r1;
              r2 = r4.length;
              r0 = r4;
              if (r5 === r2) { block = 258; continue; }
              r2 = r4.subarray;
              r0 = Reflect.apply(r2, r4, [r3, r1]);
            case 258:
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

  return make1255(void 0);
};
