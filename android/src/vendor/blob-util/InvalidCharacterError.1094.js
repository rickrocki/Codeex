// Metro 1094 · InvalidCharacterError
module.exports = function(H) {
  // F1095
  function make1095(env) {
    return H.capture(function module1094(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = exports;
            r11 = typeof r3 === "object";
            if (!(typeof r3 === "object")) { block = 19; continue; }
            r11 = r3;
          case 19:
            r3 = moduleRecord;
            r7 = typeof r3 === "object";
            if (!(typeof r3 === "object")) { block = 38; continue; }
            r7 = r3;
          case 38:
            if (!r7) { block = 51; continue; }
            r4 = r3.exports;
            r7 = r4 == r11;
          case 51:
            if (!r7) { block = 57; continue; }
            r7 = r3;
          case 57:
            r4 = global;
            r3 = typeof r4 === "object";
            if (!(typeof r4 === "object")) { block = 76; continue; }
            r3 = r4;
          case 76:
            r4 = r3.global;
            if (r4 === r3) { block = 98; continue; }
            r6 = H.thisArg(this);
            r4 = r3.window;
            if (!(r4 === r3)) { block = 101; continue; }
          case 98:
            r6 = r3;
          case 101:
            r3 = H.scope(env);
            r2 = void 0;
            r5 = make21255(r2);
            r3[0] = r5;
            r4 = globalThis;
            r8 = H.globalValue("Error");
            r9 = void 0;
            r15 = r9;
            r8 = Reflect.construct(r8, []);
            r8 = H.isObject(r8) ? r8 : r9;
            r5.prototype = r8;
            r8 = r5.prototype;
            r5 = "InvalidCharacterError";
            r8.name = r5;
            r5 = make21256(r3);
            r3[1] = r5;
            r5 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            r3[2] = r5;
            r5 = new RegExp("[\\t\\n\\f\\r ]", "g");
            r3[3] = r5;
            r5 = {encode: null, decode: null, version: "1.0.0"};
            r8 = make21258(r3);
            r5.encode = r8;
            r8 = make21257(r3);
            r5.decode = r8;
            r3[4] = r5;
            r8 = r4.define;
            if (!(typeof r8 === "function")) { block = 275; continue; }
            r8 = H.globalValue("define");
            r8 = r8.amd;
            if (!(typeof r8 === "object")) { block = 275; continue; }
            r8 = H.globalValue("define");
            r8 = r8.amd;
            if (r8) { block = 353; continue; }
          case 275:
            if (!r11) { block = 345; continue; }
            r8 = r11.nodeType;
            if (r8) { block = 345; continue; }
            if (r7) { block = 337; continue; }
            r9 = r5;
            r10 = H.keys(r9); r0 = 0; r1 = r10 && r10.length;
            if (r10 === void 0) { block = 369; continue; }
          case 301:
            r8 = r10[r0++];
            if (r8 === void 0) { block = 369; continue; }
            r13 = r8;
            r12 = r5.hasOwnProperty;
            r12 = Reflect.apply(r12, r5, [r13]);
            if (!r12) { block = 301; continue; }
            r12 = r5[r13];
            r11[r13] = r12;
            block = 301; continue;
          case 337:
            r7.exports = r5;
            block = 369; continue;
          case 345:
            r6.base64 = r5;
            block = 369; continue;
          case 353:
            r4 = H.globalValue("define");
            r3 = make21259(r3);
            r3 = Reflect.apply(r4, r2, [r3]);
          case 369:
            return r2;
        }
      }
    }, env);
  }

  // F21255 · InvalidCharacterError
  function make21255(env) {
    return H.capture(function InvalidCharacterError(arg1) {
      const value = H.thisArg(this);
      value.message = arg1;
      return void 0;
    }, env);
  }

  // F21256 · error
  function make21256(env) {
    return H.capture(function error(arg1) {
    }, env);
  }

  // F21257 · decode
  function make21257(env) {
    return H.capture(function decode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r20 = globalThis;
            r16 = H.globalValue("String");
            r12 = void 0;
            r15 = arg1;
            r18 = Reflect.apply(r16, r12, [r15]);
            r17 = r18.replace;
            r16 = r14[3];
            r15 = "";
            r21 = Reflect.apply(r17, r18, [r16, r15]);
            r19 = r21.length;
            r7 = 4;
            r1 = r19 % r7;
            r2 = 0;
            r18 = r21;
            if (!(r1 === r2)) { block = 94; continue; }
            r17 = r21.replace;
            r16 = new RegExp("==?$", "");
            r16 = Reflect.apply(r17, r21, [r16, r15]);
            r19 = r16.length;
            r18 = r16;
          case 94:
            r1 = r19 % r7;
            r4 = 1;
            if (r1 === r4) { block = 299; continue; }
            r17 = new RegExp("[^+a-zA-Z0-9/]", "");
            r16 = r17.test;
            r16 = Reflect.apply(r16, r17, [r18]);
            if (r16) { block = 299; continue; }
            r13 = r2 < r19;
            r8 = 6;
            r9 = -2;
            r10 = 255;
            r11 = 64;
            r1 = 0;
            r17 = r15;
            r16 = void 0;
            r2 = 0;
            r15 = r17;
            if (!r13) { block = 297; continue; }
          case 175:
            r23 = r14[2];
            r22 = r23.indexOf;
            r21 = r18.charAt;
            r21 = Reflect.apply(r21, r18, [r1]);
            r21 = Reflect.apply(r22, r23, [r21]);
            r0 = r2 % r7;
            r6 = r1;
            r24 = r17;
            r23 = r16;
            r3 = r2;
            r22 = r21;
            if (!r0) { block = 230; continue; }
            r5 = r23 * r11;
            r22 = r5 + r21;
          case 230:
            r3 = r3 + r4;
            r21 = r24;
            if (!r0) { block = 277; continue; }
            r25 = H.globalValue("String");
            r23 = r25.fromCharCode;
            r0 = r9 * r3;
            r0 = r0 & r8;
            r0 = r22 >> r0;
            r0 = r10 & r0;
            r23 = Reflect.apply(r23, r25, [r0]);
            r21 = r24 + r23;
          case 277:
            r1 = r6 + r4;
            r17 = r21;
            r16 = r22;
            r2 = r3;
            r15 = r17;
            if (r1 < r19) { block = 175; continue; }
          case 297:
            return r15;
          case 299:
            r15 = r14[1];
            if (typeof r15 === "function") { block = 321; continue; }
            r27 = "Trying to call a non-function";
            r15 = H.invalid(r27);
          case 321:
            r15 = r14[0];
            r14 = void 0;
            if (typeof r15 === "function") { block = 347; continue; }
            r27 = "Trying to call a non-function";
            r15 = H.invalid(r27);
          case 347:
            r15 = "Invalid character: the string to be decoded is not correctly encoded.";
            r14.message = r15;
            throw r14;
        }
      }
    }, env);
  }

  // F21258 · encode
  function make21258(env) {
    return H.capture(function encode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r16 = globalThis;
            r17 = H.globalValue("String");
            r14 = void 0;
            r16 = arg1;
            r19 = Reflect.apply(r17, r14, [r16]);
            r17 = new RegExp("[^\\0-\\xFF]", "");
            r16 = r17.test;
            r16 = Reflect.apply(r16, r17, [r19]);
            if (r16) { block = 485; continue; }
            r16 = r19.length;
            r1 = 3;
            r12 = r16 % r1;
            r16 = r19.length;
            r13 = r16 - r12;
            r1 = 0;
            r16 = "";
            r8 = 16;
            r4 = 1;
            r5 = 8;
            r3 = 63;
            r9 = 18;
            r10 = 12;
            r11 = 6;
            r18 = r16;
            r6 = 0;
            if (!(r6 < r13)) { block = 277; continue; }
          case 111:
            r17 = r19.charCodeAt;
            r17 = Reflect.apply(r17, r19, [r1]);
            r7 = r17 << r8;
            r17 = r19.charCodeAt;
            r2 = r1 + r4;
            r17 = Reflect.apply(r17, r19, [r2]);
            r0 = r17 << r5;
            r17 = r19.charCodeAt;
            r2 = r2 + r4;
            r17 = Reflect.apply(r17, r19, [r2]);
            r0 = r7 + r0;
            r22 = r0 + r17;
            r21 = r15[2];
            r17 = r21.charAt;
            r0 = r22 >> r9;
            r0 = r0 & r3;
            r20 = Reflect.apply(r17, r21, [r0]);
            r17 = r21.charAt;
            r0 = r22 >> r10;
            r0 = r0 & r3;
            r17 = Reflect.apply(r17, r21, [r0]);
            r20 = r20 + r17;
            r17 = r21.charAt;
            r0 = r22 >> r11;
            r0 = r0 & r3;
            r17 = Reflect.apply(r17, r21, [r0]);
            r20 = r20 + r17;
            r17 = r21.charAt;
            r0 = r22 & r3;
            r17 = Reflect.apply(r17, r21, [r0]);
            r17 = r20 + r17;
            r16 = r16 + r17;
            r1 = r2 + r4;
            r18 = r16;
            r6 = r1;
            if (r6 < r13) { block = 111; continue; }
          case 277:
            r1 = 2;
            if (r12 === r1) { block = 366; continue; }
            r16 = r18;
            if (!(r12 === r4)) { block = 483; continue; }
            r17 = r19.charCodeAt;
            r22 = Reflect.apply(r17, r19, [r6]);
            r21 = r15[2];
            r17 = r21.charAt;
            r12 = r22 >> r1;
            r20 = Reflect.apply(r17, r21, [r12]);
            r17 = r21.charAt;
            r12 = 4;
            r12 = r22 << r12;
            r12 = r12 & r3;
            r17 = Reflect.apply(r17, r21, [r12]);
            r20 = r20 + r17;
            r17 = "==";
            r17 = r20 + r17;
            r16 = r18 + r17;
            block = 483; continue;
          case 366:
            r17 = r19.charCodeAt;
            r17 = Reflect.apply(r17, r19, [r6]);
            r5 = r17 << r5;
            r17 = r19.charCodeAt;
            r6 = r6 + r4;
            r17 = Reflect.apply(r17, r19, [r6]);
            r21 = r5 + r17;
            r20 = r15[2];
            r17 = r20.charAt;
            r5 = 10;
            r5 = r21 >> r5;
            r19 = Reflect.apply(r17, r20, [r5]);
            r17 = r20.charAt;
            r5 = 4;
            r5 = r21 >> r5;
            r5 = r5 & r3;
            r17 = Reflect.apply(r17, r20, [r5]);
            r19 = r19 + r17;
            r17 = r20.charAt;
            r1 = r21 << r1;
            r1 = r1 & r3;
            r17 = Reflect.apply(r17, r20, [r1]);
            r19 = r19 + r17;
            r17 = "=";
            r17 = r19 + r17;
            r16 = r18 + r17;
          case 483:
            return r16;
          case 485:
            r16 = r15[1];
            if (typeof r16 === "function") { block = 507; continue; }
            r23 = "Trying to call a non-function";
            r16 = H.invalid(r23);
          case 507:
            r16 = r15[0];
            r15 = void 0;
            if (typeof r16 === "function") { block = 533; continue; }
            r23 = "Trying to call a non-function";
            r16 = H.invalid(r23);
          case 533:
            r16 = "The string to be encoded contains characters outside of the Latin1 range.";
            r15.message = r16;
            throw r15;
        }
      }
    }, env);
  }

  // F21259
  function make21259(env) {
    return H.capture(function fn21259() {
      return env[4];
    }, env);
  }

  return make1095(void 0);
};
