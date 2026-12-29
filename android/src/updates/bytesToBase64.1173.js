// Metro 1173 · bytesToBase64
module.exports = function(H) {
  // F1174
  function make1174(env) {
    return H.capture(function module1173(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bytesToBase64 = make8947(void 0);
      return void 0;
    }, env);
  }

  // F8947 · bytesToBase64
  function make8947(env) {
    return H.capture(function bytesToBase64(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = arg1;
            r20 = r22.length;
            r19 = [];
            r17 = [];
            r10 = 3;
            r13 = r20 % r10;
            r14 = r20 - r13;
            r13 = 0;
            r18 = globalThis;
            r16 = null;
            r9 = 16;
            r8 = 1;
            r4 = 8;
            r12 = 2;
            r25 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            r3 = 63;
            r6 = 18;
            r7 = 12;
            r11 = 6;
            r15 = 8192;
            r2 = 0;
            if (!(r13 < r14)) { block = 270; continue; }
          case 76:
            r21 = r22[r2];
            r1 = r21 << r9;
            r0 = r2 + r8;
            r21 = r22[r0];
            r0 = r21 << r4;
            r5 = r2 + r12;
            r21 = r22[r5];
            r0 = r1 | r0;
            r0 = r0 | r21;
            r27 = r17.push;
            r21 = r25.charCodeAt;
            r1 = r0 >> r6;
            r1 = r1 & r3;
            r26 = Reflect.apply(r21, r25, [r1]);
            r21 = r25.charCodeAt;
            r1 = r0 >> r7;
            r1 = r1 & r3;
            r30 = Reflect.apply(r21, r25, [r1]);
            r21 = r25.charCodeAt;
            r1 = r0 >> r11;
            r1 = r1 & r3;
            r29 = Reflect.apply(r21, r25, [r1]);
            r21 = r25.charCodeAt;
            r0 = r0 & r3;
            r28 = Reflect.apply(r21, r25, [r0]);
            r32 = r17;
            r31 = r26;
            r21 = Reflect.apply(r27, r32, [r31, r30, r29, r28]);
            r21 = r17.length;
            r0 = r2;
            if (!(r21 >= r15)) { block = 259; continue; }
            r21 = r17.length;
            if (r21 === r13) { block = 259; continue; }
            r23 = r19.push;
            r21 = H.globalValue("String");
            r24 = r21.fromCharCode;
            r21 = r24.apply;
            r21 = Reflect.apply(r21, r24, [r16, r17]);
            r21 = Reflect.apply(r23, r19, [r21]);
            r17.length = r13;
          case 259:
            r2 = r0 + r10;
            if (r2 < r14) { block = 76; continue; }
          case 270:
            r2 = r20 - r14;
            if (!(r13 < r2)) { block = 425; continue; }
            r21 = r22[r14];
            r20 = 0;
            if (!(r2 === r12)) { block = 299; continue; }
            r8 = r14 + r8;
            r20 = r22[r8];
          case 299:
            r9 = r21 << r9;
            r4 = r20 << r4;
            r4 = r9 | r4;
            r24 = r17.push;
            r20 = r25.charCodeAt;
            r6 = r4 >> r6;
            r6 = r6 & r3;
            r23 = Reflect.apply(r20, r25, [r6]);
            r20 = r25.charCodeAt;
            r7 = r4 >> r7;
            r7 = r7 & r3;
            r22 = Reflect.apply(r20, r25, [r7]);
            if (r2 === r12) { block = 375; continue; }
            r21 = "=";
            r20 = r21.charCodeAt;
            r21 = Reflect.apply(r20, r21, [r13]);
            block = 394; continue;
          case 375:
            r20 = r25.charCodeAt;
            r4 = r4 >> r11;
            r4 = r4 & r3;
            r21 = Reflect.apply(r20, r25, [r4]);
          case 394:
            r25 = "=";
            r20 = r25.charCodeAt;
            r28 = Reflect.apply(r20, r25, [r13]);
            r32 = r17;
            r31 = r23;
            r30 = r22;
            r29 = r21;
            r20 = Reflect.apply(r24, r32, [r31, r30, r29, r28]);
          case 425:
            r20 = r17.length;
            if (r20 === r13) { block = 473; continue; }
            r20 = r19.push;
            r18 = H.globalValue("String");
            r21 = r18.fromCharCode;
            r18 = r21.apply;
            r18 = Reflect.apply(r18, r21, [r16, r17]);
            r18 = Reflect.apply(r20, r19, [r18]);
            r17.length = r13;
          case 473:
            r18 = r19.join;
            r17 = "";
            r17 = Reflect.apply(r18, r19, [r17]);
            return r17;
        }
      }
    }, env);
  }

  return make1174(void 0);
};
