// Metro 1252 · medianOf
module.exports = function(H) {
  // F1253
  function make1253(env) {
    return H.capture(function module1252(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEAD_AFTER_FAILURES = void 0;
      exports.DEMOTE_AFTER_SLOW = void 0;
      exports.PROMOTE_AFTER_FAST = void 0;
      exports.SHAKY_CELLULAR_MEDIAN_MS = void 0;
      exports.SHAKY_EXIT_CELLULAR_MS = void 0;
      exports.SHAKY_EXIT_MS = void 0;
      exports.SHAKY_MEDIAN_MS = void 0;
      exports.STRESS_BUFFER = void 0;
      exports.STRESS_MIN_SAMPLES = void 0;
      exports.STRESS_WINDOW = void 0;
      exports.medianOf = make9620(void 0);
      exports.networkStressTier = make9621(scope);
      exports.successMedianMs = make9622(scope);
      exports.STRESS_WINDOW = 5;
      scope[0] = 5;
      exports.STRESS_MIN_SAMPLES = 3;
      scope[1] = 3;
      exports.STRESS_BUFFER = 8;
      exports.SHAKY_MEDIAN_MS = 1500;
      scope[2] = 1500;
      exports.SHAKY_CELLULAR_MEDIAN_MS = 1000;
      scope[3] = 1000;
      exports.PROMOTE_AFTER_FAST = 3;
      scope[4] = 3;
      exports.SHAKY_EXIT_MS = 800;
      scope[5] = 800;
      exports.SHAKY_EXIT_CELLULAR_MS = 500;
      scope[6] = 500;
      exports.DEMOTE_AFTER_SLOW = 2;
      scope[7] = 2;
      exports.DEAD_AFTER_FAILURES = 3;
      scope[8] = 3;
      return void 0;
    }, env);
  }

  // F9620 · medianOf
  function make9620(env) {
    return H.capture(function medianOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r5 = r4.length;
      r2 = 0;
      if (!(r5 === r2)) {
        r6 = [];
        r10 = r6;
        r9 = r4;
        r8 = 0;
        r1 = H.append(r10, r9, r8);
        r5 = r6.sort;
        r3 = void 0;
        r4 = make22081(r3);
        r7 = Reflect.apply(r5, r6, [r4]);
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.floor;
        r6 = r7.length;
        r1 = 2;
        r0 = r6 / r1;
        r5 = Reflect.apply(r4, r5, [r0]);
        r4 = r7.length;
        r0 = r4 % r1;
        if (!(r0 === r2)) {
          r4 = r7[r5];
        } else {
          r0 = 1;
          r0 = r5 - r0;
          r6 = r7[r0];
          r5 = r7[r5];
          r5 = r6 + r5;
          r4 = r5 / r1;
        }
        return r4;
      }
      return r2;
    }, env);
  }

  // F9621 · networkStressTier
  function make9621(env) {
    return H.capture(function networkStressTier(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r10 = r11.type;
            r14 = "";
            if (!(typeof r10 === "string")) { block = 34; continue; }
            r12 = r11.type;
            r10 = r12.trim;
            r14 = Reflect.apply(r10, r12, []);
          case 34:
            if (!r14) { block = 569; continue; }
            r10 = "unknown";
            if (r14 === r10) { block = 569; continue; }
            r10 = r11.samples;
            r12 = r10.length;
            r3 = 1;
            r2 = r12 - r3;
            r6 = 0;
            r8 = null;
            r0 = 0;
            r1 = 0;
            if (!(r6 <= r2)) { block = 113; continue; }
          case 81:
            r12 = r10[r2];
            r5 = r2;
            r4 = r0;
            r1 = r4;
            if (!(r12 === r8)) { block = 113; continue; }
            r0 = r4 + r3;
            r2 = r5 - r3;
            r1 = r0;
            if (r6 <= r2) { block = 81; continue; }
          case 113:
            r12 = env;
            r7 = r12[8];
            if (r1 >= r7) { block = 563; continue; }
            r15 = r11.samples;
            r7 = r12[0];
            r13 = [];
            r10 = r15.length;
            r1 = r10 - r3;
            if (!(r6 <= r1)) { block = 205; continue; }
            r10 = r13.length;
            if (!(r10 < r7)) { block = 205; continue; }
          case 163:
            r16 = r15[r1];
            r0 = r1;
            if (r16 === r8) { block = 185; continue; }
            r10 = r13.unshift;
            r10 = Reflect.apply(r10, r13, [r16]);
          case 185:
            r0 = r0 - r3;
            if (!(r6 <= r0)) { block = 205; continue; }
            r10 = r13.length;
            r1 = r0;
            if (r10 < r7) { block = 163; continue; }
          case 205:
            r10 = r13.length;
            r7 = r12[1];
            if (r10 < r7) { block = 557; continue; }
            r10 = "cellular";
            r8 = r14 === r10;
            if (r8) { block = 244; continue; }
            r10 = r11.expensive;
            r7 = true;
            r8 = r10 === r7;
          case 244:
            if (r8) { block = 253; continue; }
            r7 = r12[2];
            block = 257; continue;
          case 253:
            r7 = r12[3];
          case 257:
            r10 = H.scope(null);
            r10[0] = r7;
            if (r8) { block = 276; continue; }
            r8 = r12[5];
            block = 280; continue;
          case 276:
            r8 = r12[6];
          case 280:
            r10[1] = r8;
            r14 = r11.previous;
            r11 = "good";
            if (!(r14 === r11)) { block = 492; continue; }
            r15 = r13.length;
            r14 = 0;
            if (r15 === r14) { block = 417; continue; }
            r17 = [];
            r21 = r17;
            r20 = r13;
            r19 = 0;
            r1 = H.append(r21, r20, r19);
            r16 = r17.sort;
            r8 = void 0;
            r15 = make22081(r8);
            r18 = Reflect.apply(r16, r17, [r15]);
            r15 = globalThis;
            r16 = H.globalValue("Math");
            r15 = r16.floor;
            r17 = r18.length;
            r1 = 2;
            r0 = r17 / r1;
            r16 = Reflect.apply(r15, r16, [r0]);
            r15 = r18.length;
            r0 = r15 % r1;
            if (r0 === r6) { block = 394; continue; }
            r15 = r18[r16];
            block = 414; continue;
          case 394:
            r3 = r16 - r3;
            r17 = r18[r3];
            r16 = r18[r16];
            r16 = r17 + r16;
            r15 = r16 / r1;
          case 414:
            r14 = r15;
          case 417:
            r7 = r14 > r7;
            r14 = r11;
            if (!r7) { block = 490; continue; }
            r7 = r12[7];
            r15 = r13.length;
            r8 = r15 < r7;
            r15 = false;
            if (r8) { block = 480; continue; }
            r18 = make22083(r10);
            r16 = r13.slice;
            r17 = r13.length;
            r1 = r17 - r7;
            r17 = Reflect.apply(r16, r13, [r1]);
            r16 = r17.every;
            r15 = Reflect.apply(r16, r17, [r18]);
          case 480:
            r14 = r11;
            if (!r15) { block = 490; continue; }
            r14 = "shaky";
          case 490:
            return r14;
          case 492:
            r7 = r12[4];
            r12 = r13.length;
            r8 = r12 < r7;
            r12 = false;
            if (r8) { block = 545; continue; }
            r14 = make22082(r10);
            r10 = r13.slice;
            r15 = r13.length;
            r1 = r15 - r7;
            r13 = Reflect.apply(r10, r13, [r1]);
            r10 = r13.every;
            r12 = Reflect.apply(r10, r13, [r14]);
          case 545:
            r10 = "shaky";
            if (!r12) { block = 555; continue; }
            r10 = r11;
          case 555:
            return r10;
          case 557:
            r10 = "good";
            return r10;
          case 563:
            r10 = "dead";
            return r10;
          case 569:
            r10 = "good";
            return r10;
        }
      }
    }, env);
  }

  // F9622 · successMedianMs
  function make9622(env) {
    return H.capture(function successMedianMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[1];
            r4 = void 0;
            if (!(r9 === r4)) { block = 16; continue; }
            r6 = env;
            r9 = r6[0];
          case 16:
            r7 = arg1;
            r8 = [];
            r6 = r7.length;
            r2 = 1;
            r0 = r6 - r2;
            r3 = 0;
            if (!(r3 <= r0)) { block = 94; continue; }
            r6 = r8.length;
            r5 = null;
            if (!(r6 < r9)) { block = 94; continue; }
          case 52:
            r10 = r7[r0];
            r1 = r0;
            if (r10 === r5) { block = 74; continue; }
            r6 = r8.unshift;
            r6 = Reflect.apply(r6, r8, [r10]);
          case 74:
            r1 = r1 - r2;
            if (!(r3 <= r1)) { block = 94; continue; }
            r6 = r8.length;
            r0 = r1;
            if (r6 < r9) { block = 52; continue; }
          case 94:
            r7 = r8.length;
            r6 = 0;
            if (r7 === r6) { block = 222; continue; }
            r9 = r8.length;
            r7 = 0;
            if (r9 === r3) { block = 219; continue; }
            r10 = [];
            r14 = r10;
            r13 = r8;
            r12 = 0;
            r0 = H.append(r14, r13, r12);
            r9 = r10.sort;
            r8 = make22081(r4);
            r11 = Reflect.apply(r9, r10, [r8]);
            r8 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.floor;
            r10 = r11.length;
            r0 = 2;
            r1 = r10 / r0;
            r9 = Reflect.apply(r8, r9, [r1]);
            r8 = r11.length;
            r1 = r8 % r0;
            if (r1 === r3) { block = 196; continue; }
            r8 = r11[r9];
            block = 216; continue;
          case 196:
            r2 = r9 - r2;
            r10 = r11[r2];
            r9 = r11[r9];
            r9 = r10 + r9;
            r8 = r9 / r0;
          case 216:
            r7 = r8;
          case 219:
            r6 = r7;
          case 222:
            return r6;
        }
      }
    }, env);
  }

  // F22081
  function make22081(env) {
    return H.capture(function fn22081(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F22082 · fast
  function make22082(env) {
    return H.capture(function fast(arg1) {
      const value = env[1];
      return arg1 <= value;
    }, env);
  }

  // F22083 · slow
  function make22083(env) {
    return H.capture(function slow(arg1) {
      const value = env[0];
      return arg1 > value;
    }, env);
  }

  return make1253(void 0);
};
