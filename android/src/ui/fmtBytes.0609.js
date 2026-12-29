// Metro 609 · fmtBytes
module.exports = function(H) {
  // F610
  function make610(env) {
    return H.capture(function module609(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COPY_FEEDBACK_MS = void 0;
      exports.fmtBytes = make5837(void 0);
      exports.formatBytesMB = make5838(void 0);
      exports.formatCount = make5840(void 0);
      exports.formatDeliverableSize = make5839(void 0);
      exports.formatTokens = make5841(void 0);
      exports.COPY_FEEDBACK_MS = 1200;
      return void 0;
    }, env);
  }

  // F5837 · fmtBytes
  function make5837(env) {
    return H.capture(function fmtBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      if (r3) {
        r2 = 0;
        if (!(r3 <= r2)) {
          r0 = 1048576;
          if (!(r3 < r0)) {
            r1 = 1024;
            r0 = r3 / r1;
            r1 = r0 / r1;
            r4 = r1.toFixed;
            r0 = 1;
            r7 = Reflect.apply(r4, r1, [r0]);
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = " MB";
            r4 = "";
            r4 = Reflect.apply(r6, r4, [r7, r5]);
            return r4;
          }
          r0 = 1024;
          r0 = r3 / r0;
          r3 = r0.toFixed;
          r6 = Reflect.apply(r3, r0, [r2]);
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = " KB";
          r3 = "";
          r3 = Reflect.apply(r5, r3, [r6, r4]);
          return r3;
        }
      }
      r3 = "";
      return r3;
    }, env);
  }

  // F5838 · formatBytesMB
  function make5838(env) {
    return H.capture(function formatBytesMB(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r4]);
      r0 = 0;
      r8 = 0;
      if (r5) {
        r2 = r4 > r0;
        r8 = 0;
        if (r2) {
          r8 = r4;
        }
      }
      if (!(r8 === r0)) {
        r0 = 1048576;
        if (!(r8 < r0)) {
          r1 = 1024;
          r0 = r8 / r1;
          r1 = r0 / r1;
          r4 = r1.toFixed;
          r0 = 1;
          r7 = Reflect.apply(r4, r1, [r0]);
          r4 = H.globalValue("HermesInternal");
          r6 = r4.concat;
          r5 = " MB";
          r4 = "";
          r4 = Reflect.apply(r6, r4, [r7, r5]);
          return r4;
        }
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r7 = H.globalValue("Math");
        r4 = r7.round;
        r0 = 1024;
        r0 = r8 / r0;
        r4 = Reflect.apply(r4, r7, [r0]);
        r0 = 1;
        r6 = Reflect.apply(r5, r6, [r0, r4]);
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = " KB";
        r3 = "";
        r3 = Reflect.apply(r5, r3, [r6, r4]);
        return r3;
      }
      r3 = "0 MB";
      return r3;
    }, env);
  }

  // F5839 · formatDeliverableSize
  function make5839(env) {
    return H.capture(function formatDeliverableSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = arg1;
      r6 = globalThis;
      r8 = H.globalValue("Number");
      r7 = r8.isFinite;
      r7 = Reflect.apply(r7, r8, [r9]);
      if (r7) {
        r2 = 0;
        if (!(r9 <= r2)) {
          r2 = 1024;
          if (!(r9 < r2)) {
            r0 = 1048576;
            if (!(r9 < r0)) {
              r0 = r9 / r2;
              r3 = r0 / r2;
              r0 = 10;
              if (!(r3 < r0)) {
                r8 = H.globalValue("Math");
                r7 = r8.round;
                r11 = Reflect.apply(r7, r8, [r3]);
                if (!(r11 < r2)) {
                  r1 = r9 / r2;
                  r1 = r1 / r2;
                  r1 = r1 / r2;
                  if (!(r1 < r0)) {
                    r8 = H.globalValue("Math");
                    r7 = r8.round;
                    r12 = Reflect.apply(r7, r8, [r1]);
                    r7 = H.globalValue("HermesInternal");
                    r10 = r7.concat;
                    r8 = " GB";
                    r7 = "";
                    r7 = Reflect.apply(r10, r7, [r12, r8]);
                  } else {
                    r10 = H.globalValue("Math");
                    r8 = r10.round;
                    r1 = r1 * r0;
                    r8 = Reflect.apply(r8, r10, [r1]);
                    r4 = r8 / r0;
                    r8 = r4.toFixed;
                    r1 = 1;
                    r13 = Reflect.apply(r8, r4, [r1]);
                    r8 = H.globalValue("HermesInternal");
                    r12 = r8.concat;
                    r10 = " GB";
                    r8 = "";
                    r7 = Reflect.apply(r12, r8, [r13, r10]);
                  }
                  return r7;
                }
                r7 = H.globalValue("HermesInternal");
                r10 = r7.concat;
                r8 = " MB";
                r7 = "";
                r7 = Reflect.apply(r10, r7, [r11, r8]);
                return r7;
              }
              r8 = H.globalValue("Math");
              r7 = r8.round;
              r3 = r3 * r0;
              r7 = Reflect.apply(r7, r8, [r3]);
              r3 = r7 / r0;
              r7 = r3.toFixed;
              r0 = 1;
              r11 = Reflect.apply(r7, r3, [r0]);
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r8 = " MB";
              r7 = "";
              r7 = Reflect.apply(r10, r7, [r11, r8]);
              return r7;
            }
            r8 = H.globalValue("Math");
            r7 = r8.round;
            r0 = r9 / r2;
            r12 = Reflect.apply(r7, r8, [r0]);
            r5 = r12 < r2;
            r7 = "1.0 MB";
            if (r5) {
              r8 = H.globalValue("HermesInternal");
              r11 = r8.concat;
              r10 = " KB";
              r8 = "";
              r7 = Reflect.apply(r11, r8, [r12, r10]);
            }
            return r7;
          }
          r8 = H.globalValue("Math");
          r7 = r8.round;
          r9 = Reflect.apply(r7, r8, [r9]);
          r6 = H.globalValue("HermesInternal");
          r8 = r6.concat;
          r7 = " B";
          r6 = "";
          r6 = Reflect.apply(r8, r6, [r9, r7]);
          return r6;
        }
      }
      r6 = "";
      return r6;
    }, env);
  }

  // F5840 · formatCount
  function make5840(env) {
    return H.capture(function formatCount(arg1) {
      const global_String = H.globalValue("String");
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_round = global_Math2.round;
      const value = Reflect.apply(get_round, global_Math2, [arg1]);
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      const value3 = global_String(value2);
      const get_replace = value3.replace;
      const value4 = new RegExp("\\B(?=(\\d{3})+(?!\\d))", "g");
      return Reflect.apply(get_replace, value3, [value4, ","]);
    }, env);
  }

  // F5841 · formatTokens
  function make5841(env) {
    return H.capture(function formatTokens(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r9 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r14 = H.globalValue("Number");
            r10 = r14.isFinite;
            r14 = Reflect.apply(r10, r14, [r13]);
            r2 = 0;
            r10 = 0;
            if (!r14) { block = 42; continue; }
            r10 = r13;
          case 42:
            r12 = Reflect.apply(r11, r12, [r2, r10]);
            r6 = 1000;
            if (r12 < r6) { block = 298; continue; }
            r10 = ["K", "M", "B", "T"];
            r0 = r12 / r6;
            r11 = r10.length;
            r3 = 1;
            r1 = r11 - r3;
            r4 = r0;
            r5 = 0;
            if (!(r2 < r1)) { block = 193; continue; }
            r13 = H.globalValue("Math");
            r11 = r13.round;
            r11 = Reflect.apply(r11, r13, [r0]);
            r8 = r11 >= r6;
            r1 = 0;
            r4 = r0;
            r5 = 0;
            if (!r8) { block = 193; continue; }
          case 126:
            r2 = r1 + r3;
            r16 = r2 + r3;
            r17 = r6;
            r0 = r17 ** r16;
            r0 = r12 / r0;
            r11 = r10.length;
            r7 = r11 - r3;
            r4 = r0;
            r5 = r2;
            if (!(r2 < r7)) { block = 193; continue; }
            r13 = H.globalValue("Math");
            r11 = r13.round;
            r11 = Reflect.apply(r11, r13, [r0]);
            r1 = r2;
            r4 = r0;
            r5 = r1;
            if (r11 >= r6) { block = 126; continue; }
          case 193:
            r1 = 100;
            if (r1 <= r4) { block = 242; continue; }
            r11 = H.globalValue("String");
            r14 = H.globalValue("Math");
            r13 = r14.round;
            r1 = 10;
            r3 = r4 * r1;
            r13 = Reflect.apply(r13, r14, [r3]);
            r1 = r13 / r1;
            r8 = void 0;
            r14 = Reflect.apply(r11, r8, [r1]);
            block = 271; continue;
          case 242:
            r13 = H.globalValue("String");
            r15 = H.globalValue("Math");
            r11 = r15.round;
            r11 = Reflect.apply(r11, r15, [r4]);
            r8 = void 0;
            r14 = Reflect.apply(r13, r8, [r11]);
          case 271:
            r13 = r10[r5];
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = "";
            r10 = Reflect.apply(r11, r10, [r14, r13]);
            return r10;
          case 298:
            r10 = H.globalValue("String");
            r11 = H.globalValue("Math");
            r9 = r11.round;
            r9 = Reflect.apply(r9, r11, [r12]);
            r8 = void 0;
            r9 = Reflect.apply(r10, r8, [r9]);
            return r9;
        }
      }
    }, env);
  }

  return make610(void 0);
};
