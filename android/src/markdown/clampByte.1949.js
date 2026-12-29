// Metro 1949 · clampByte
module.exports = function(H) {
  // F1950
  function make1950(env) {
    return H.capture(function module1949(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clampByte = make13698(void 0);
      exports.hexToHsv = make13701(void 0);
      exports.hsvToHex = make13700(void 0);
      exports.normalizeHex = make13699(void 0);
      return void 0;
    }, env);
  }

  // F13698 · clampByte
  function make13698(env) {
    return H.capture(function clampByte(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r6 = H.globalValue("Math");
      r5 = r6.min;
      r8 = H.globalValue("Math");
      r7 = r8.round;
      r10 = H.globalValue("Number");
      r2 = r10.isFinite;
      r10 = Reflect.apply(r2, r10, [r9]);
      r0 = 0;
      r2 = 0;
      if (r10) {
        r2 = r9;
      }
      r2 = Reflect.apply(r7, r8, [r2]);
      r1 = 255;
      r2 = Reflect.apply(r5, r6, [r1, r2]);
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      return r2;
    }, env);
  }

  // F13699 · normalizeHex
  function make13699(env) {
    return H.capture(function normalizeHex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r4 = Reflect.apply(r1, r2, []);
        r2 = r4.replace;
        r3 = "";
        r1 = new RegExp("^#", "");
        r2 = Reflect.apply(r2, r4, [r1, r3]);
        r4 = new RegExp("^[0-9a-fA-F]{3}$", "");
        r1 = r4.test;
        r1 = Reflect.apply(r1, r4, [r2]);
        if (!(r1)) {
          r4 = new RegExp("^[0-9a-fA-F]{6}$", "");
          r1 = r4.test;
          r1 = Reflect.apply(r1, r4, [r2]);
          if (!(r1)) {
            r0 = null;
            return r0;
          }
          r1 = r2.toLowerCase;
          r5 = Reflect.apply(r1, r2, []);
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r4 = r1.concat;
          r1 = "#";
          r1 = Reflect.apply(r4, r1, [r5]);
          return r1;
        }
        r1 = r2.split;
        r4 = Reflect.apply(r1, r2, [r3]);
        r2 = r4.map;
        r0 = void 0;
        r1 = make24568(r0);
        r2 = Reflect.apply(r2, r4, [r1]);
        r1 = r2.join;
        r2 = Reflect.apply(r1, r2, [r3]);
        r1 = r2.toLowerCase;
        r3 = Reflect.apply(r1, r2, []);
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "#";
        r1 = Reflect.apply(r2, r1, [r3]);
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F13700 · hsvToHex
  function make13700(env) {
    return H.capture(function hsvToHex(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r0 = 360;
      r6 = arg1;
      r5 = r6 % r0;
      r5 = r5 + r0;
      r1 = r5 % r0;
      r6 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r11 = H.globalValue("Math");
      r10 = r11.min;
      r0 = 1;
      r7 = arg2;
      r7 = Reflect.apply(r10, r11, [r0, r7]);
      r2 = 0;
      r8 = Reflect.apply(r8, r9, [r2, r7]);
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r12 = H.globalValue("Math");
      r11 = r12.min;
      r7 = arg3;
      r7 = Reflect.apply(r11, r12, [r0, r7]);
      r7 = Reflect.apply(r9, r10, [r2, r7]);
      r11 = r7 * r8;
      r9 = H.globalValue("Math");
      r8 = r9.abs;
      r5 = 2;
      r3 = 60;
      r4 = r1 / r3;
      r4 = r4 % r5;
      r4 = r4 - r0;
      r8 = Reflect.apply(r8, r9, [r4]);
      r0 = r0 - r8;
      r0 = r11 * r0;
      r8 = r7 - r11;
      r7 = 0;
      r9 = r0;
      r10 = r11;
      if (!(r1 < r3)) {
        r3 = 120;
        r7 = 0;
        r9 = r11;
        r10 = r0;
        if (!(r1 < r3)) {
          r3 = 180;
          r7 = r0;
          r9 = r11;
          r10 = 0;
          if (!(r1 < r3)) {
            r3 = 240;
            r7 = r11;
            r9 = r0;
            r10 = 0;
            if (!(r1 < r3)) {
              r3 = 300;
              r7 = r11;
              r9 = 0;
              r10 = r0;
              if (!(r1 < r3)) {
                r7 = r0;
                r9 = 0;
                r10 = r11;
              }
            }
          }
        }
      }
      r10 = r10 + r8;
      r3 = 255;
      r1 = r10 * r3;
      r12 = H.globalValue("Math");
      r11 = r12.max;
      r14 = H.globalValue("Math");
      r13 = r14.min;
      r15 = H.globalValue("Math");
      r10 = r15.round;
      r17 = H.globalValue("Number");
      r16 = r17.isFinite;
      r16 = Reflect.apply(r16, r17, [r1]);
      r0 = 0;
      if (r16) {
        r0 = r1;
      }
      r10 = Reflect.apply(r10, r15, [r0]);
      r10 = Reflect.apply(r13, r14, [r3, r10]);
      r11 = Reflect.apply(r11, r12, [r2, r10]);
      r10 = r11.toString;
      r0 = 16;
      r12 = Reflect.apply(r10, r11, [r0]);
      r10 = r12.padStart;
      r11 = "0";
      r10 = Reflect.apply(r10, r12, [r5, r11]);
      r9 = r9 + r8;
      r4 = r9 * r3;
      r13 = H.globalValue("Math");
      r12 = r13.max;
      r15 = H.globalValue("Math");
      r14 = r15.min;
      r16 = H.globalValue("Math");
      r9 = r16.round;
      r18 = H.globalValue("Number");
      r17 = r18.isFinite;
      r17 = Reflect.apply(r17, r18, [r4]);
      r1 = 0;
      if (r17) {
        r1 = r4;
      }
      r9 = Reflect.apply(r9, r16, [r1]);
      r9 = Reflect.apply(r14, r15, [r3, r9]);
      r12 = Reflect.apply(r12, r13, [r2, r9]);
      r9 = r12.toString;
      r12 = Reflect.apply(r9, r12, [r0]);
      r9 = r12.padStart;
      r9 = Reflect.apply(r9, r12, [r5, r11]);
      r7 = r7 + r8;
      r4 = r7 * r3;
      r12 = H.globalValue("Math");
      r8 = r12.max;
      r14 = H.globalValue("Math");
      r13 = r14.min;
      r15 = H.globalValue("Math");
      r7 = r15.round;
      r17 = H.globalValue("Number");
      r16 = r17.isFinite;
      r16 = Reflect.apply(r16, r17, [r4]);
      r1 = 0;
      if (r16) {
        r1 = r4;
      }
      r7 = Reflect.apply(r7, r15, [r1]);
      r7 = Reflect.apply(r13, r14, [r3, r7]);
      r8 = Reflect.apply(r8, r12, [r2, r7]);
      r7 = r8.toString;
      r8 = Reflect.apply(r7, r8, [r0]);
      r7 = r8.padStart;
      r8 = Reflect.apply(r7, r8, [r5, r11]);
      r6 = H.globalValue("HermesInternal");
      r7 = r6.concat;
      r6 = "#";
      r6 = Reflect.apply(r7, r6, [r10, r9, r8]);
      return r6;
    }, env);
  }

  // F13701 · hexToHsv
  function make13701(env) {
    return H.capture(function hexToHsv(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r6 = null;
            r11 = null;
            if (!(typeof r9 === "string")) { block = 214; continue; }
            r8 = r9.trim;
            r12 = Reflect.apply(r8, r9, []);
            r9 = r12.replace;
            r10 = "";
            r8 = new RegExp("^#", "");
            r9 = Reflect.apply(r9, r12, [r8, r10]);
            r12 = new RegExp("^[0-9a-fA-F]{3}$", "");
            r8 = r12.test;
            r8 = Reflect.apply(r8, r12, [r9]);
            if (r8) { block = 144; continue; }
            r12 = new RegExp("^[0-9a-fA-F]{6}$", "");
            r8 = r12.test;
            r8 = Reflect.apply(r8, r12, [r9]);
            r11 = null;
            if (!r8) { block = 214; continue; }
            r8 = r9.toLowerCase;
            r13 = Reflect.apply(r8, r9, []);
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r8 = "#";
            r11 = Reflect.apply(r12, r8, [r13]);
            block = 214; continue;
          case 144:
            r8 = r9.split;
            r12 = Reflect.apply(r8, r9, [r10]);
            r9 = r12.map;
            r7 = void 0;
            r8 = make24568(r7);
            r9 = Reflect.apply(r9, r12, [r8]);
            r8 = r9.join;
            r9 = Reflect.apply(r8, r9, [r10]);
            r8 = r9.toLowerCase;
            r10 = Reflect.apply(r8, r9, []);
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r9 = r8.concat;
            r8 = "#";
            r11 = Reflect.apply(r9, r8, [r10]);
          case 214:
            if (!(r11 == r6)) { block = 262; continue; }
            r9 = "0";
            r8 = r9.repeat;
            r2 = 6;
            r10 = Reflect.apply(r8, r9, [r2]);
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r9 = r8.concat;
            r8 = "#";
            r11 = Reflect.apply(r9, r8, [r10]);
          case 262:
            r8 = globalThis;
            r10 = H.globalValue("parseInt");
            r9 = r11.slice;
            r0 = 3;
            r2 = 1;
            r9 = Reflect.apply(r9, r11, [r2, r0]);
            r1 = 16;
            r6 = void 0;
            r9 = Reflect.apply(r10, r6, [r9, r1]);
            r2 = 255;
            r3 = r9 / r2;
            r10 = H.globalValue("parseInt");
            r9 = r11.slice;
            r4 = 5;
            r9 = Reflect.apply(r9, r11, [r0, r4]);
            r9 = Reflect.apply(r10, r6, [r9, r1]);
            r5 = r9 / r2;
            r10 = H.globalValue("parseInt");
            r9 = r11.slice;
            r0 = 7;
            r9 = Reflect.apply(r9, r11, [r4, r0]);
            r9 = Reflect.apply(r10, r6, [r9, r1]);
            r1 = r9 / r2;
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r9 = Reflect.apply(r9, r10, [r3, r5, r1]);
            r10 = H.globalValue("Math");
            r8 = r10.min;
            r8 = Reflect.apply(r8, r10, [r3, r5, r1]);
            r11 = r9 - r8;
            r10 = 0;
            r2 = 0;
            if (r11 === r10) { block = 494; continue; }
            if (r9 === r3) { block = 455; continue; }
            if (r9 === r5) { block = 438; continue; }
            r0 = r3 - r5;
            r4 = r0 / r11;
            r0 = 4;
            r0 = r4 + r0;
            block = 470; continue;
          case 438:
            r3 = r1 - r3;
            r4 = r3 / r11;
            r3 = 2;
            r0 = r4 + r3;
            block = 470; continue;
          case 455:
            r1 = r5 - r1;
            r5 = r1 / r11;
            r1 = 6;
            r0 = r5 % r1;
          case 470:
            r1 = 60;
            r0 = r0 * r1;
            r2 = r0;
            if (!(r2 < r10)) { block = 494; continue; }
            r1 = 360;
            r2 = r0 + r1;
          case 494:
            r8 = {h: null, s: null, v: null};
            r8.h = r2;
            r10 = 0;
            if (r9 === r10) { block = 518; continue; }
            r10 = r11 / r9;
          case 518:
            r8.s = r10;
            r8.v = r9;
            return r8;
        }
      }
    }, env);
  }

  // F24568
  function make24568(env) {
    return H.capture(function fn24568(arg1) {
      return arg1 + arg1;
    }, env);
  }

  return make1950(void 0);
};
