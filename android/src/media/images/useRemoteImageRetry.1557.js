// Metro 1557 · useRemoteImageRetry
module.exports = function(H) {
  // F1558
  function make1558(env) {
    return H.capture(function module1557(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useRemoteImageRetry = make11319(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F11319 · useRemoteImageRetry
  function make11319(env) {
    return H.capture(function useRemoteImageRetry(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = H.scope(env);
            r12 = arg2;
            r5[0] = r12;
            r13 = arg3;
            r5[1] = r13;
            r10 = arg4;
            r5[2] = r10;
            r6 = r4[0];
            r3 = r4[1];
            r3 = r3[1];
            r1 = void 0;
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.c;
            r0 = 16;
            r8 = Reflect.apply(r3, r1, [r0]);
            r6 = r8[0];
            r3 = globalThis;
            r9 = H.globalValue("Symbol");
            r7 = r9.for;
            r3 = "react.memo_cache_sentinel";
            r3 = Reflect.apply(r7, r9, [r3]);
            if (r6 === r3) { block = 95; continue; }
            r6 = r8[0];
            block = 118; continue;
          case 95:
            r3 = new RegExp("^https?:\\/\\/", "i");
            r0 = 0;
            r8[r0] = r3;
            r6 = r3;
          case 118:
            r9 = arg1;
            r3 = r8[1];
            if (!(r3 === r9)) { block = 135; continue; }
            r11 = r8[2];
            block = 162; continue;
          case 135:
            r3 = r6.test;
            r3 = Reflect.apply(r3, r6, [r9]);
            r0 = 1;
            r8[r0] = r9;
            r0 = 2;
            r8[r0] = r3;
            r11 = r3;
          case 162:
            r5[3] = r11;
            r3 = r12;
            if (!r3) { block = 175; continue; }
            r3 = r11;
          case 175:
            if (!r3) { block = 185; continue; }
            r0 = 3;
            r3 = r13 < r0;
          case 185:
            r5[4] = r3;
            r6 = r8[3];
            if (!(r6 === r13)) { block = 235; continue; }
            r6 = r8[4];
            if (!(r6 === r3)) { block = 235; continue; }
            r6 = r8[5];
            if (!(r6 === r12)) { block = 235; continue; }
            r6 = r8[6];
            if (!(r6 === r11)) { block = 235; continue; }
            r6 = r8[7];
            if (!(r6 === r10)) { block = 235; continue; }
            r6 = r8[8];
            block = 285; continue;
          case 235:
            r5 = make23107(r5);
            r0 = 3;
            r8[r0] = r13;
            r0 = 4;
            r8[r0] = r3;
            r0 = 5;
            r8[r0] = r12;
            r0 = 6;
            r8[r0] = r11;
            r0 = 7;
            r8[r0] = r10;
            r0 = 8;
            r8[r0] = r5;
            r6 = r5;
          case 285:
            r5 = r8[9];
            if (!(r5 === r13)) { block = 339; continue; }
            r5 = r8[10];
            if (!(r5 === r3)) { block = 339; continue; }
            r5 = r8[11];
            if (!(r5 === r12)) { block = 339; continue; }
            r5 = r8[12];
            if (!(r5 === r11)) { block = 339; continue; }
            r5 = r8[13];
            if (!(r5 === r10)) { block = 339; continue; }
            r5 = r8[14];
            if (!(r5 === r9)) { block = 339; continue; }
            r5 = r8[15];
            block = 419; continue;
          case 339:
            r7 = [];
            r7[0] = r9;
            r7[1] = r12;
            r7[2] = r11;
            r7[3] = r3;
            r7[4] = r13;
            r7[5] = r10;
            r0 = 9;
            r8[r0] = r13;
            r0 = 10;
            r8[r0] = r3;
            r0 = 11;
            r8[r0] = r12;
            r0 = 12;
            r8[r0] = r11;
            r0 = 13;
            r8[r0] = r10;
            r0 = 14;
            r8[r0] = r9;
            r0 = 15;
            r8[r0] = r7;
            r5 = r7;
          case 419:
            r4 = r4[2];
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r1, [r6, r5]);
            return r3;
        }
      }
    }, env);
  }

  // F23107 · t2
  function make23107(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[0];
            if (!r2) { block = 17; continue; }
            r2 = r3[3];
            if (r2) { block = 21; continue; }
          case 17:
            r1 = void 0;
            return r1;
          case 21:
            r2 = r3[4];
            r1 = void 0;
            r4 = void 0;
            if (!r2) { block = 92; continue; }
            r2 = globalThis;
            r6 = H.globalValue("setTimeout");
            r5 = r3[2];
            r2 = env.p;
            r7 = r2[0];
            r2 = r2[1];
            r2 = r2[2];
            r2 = Reflect.apply(r7, r1, [r2]);
            r7 = r2.imageRetryDelayMs;
            r2 = r3[1];
            r0 = 1;
            r2 = r2 + r0;
            r2 = Reflect.apply(r7, r1, [r2]);
            r4 = Reflect.apply(r6, r1, [r5, r2]);
          case 92:
            r2 = H.scope(env);
            r2[0] = r4;
            r4 = env.p;
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[3];
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.subscribeNetworkChange;
            r5 = make31996(r3);
            r5 = Reflect.apply(r6, r1, [r5]);
            r2[1] = r5;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[4];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.onAppResume;
            r3 = r3[2];
            r3 = Reflect.apply(r4, r1, [r3]);
            r2[2] = r3;
            r2 = make31997(r2);
            return r2;
        }
      }
    }, env);
  }

  // F31996
  function make31996(env) {
    return H.capture(function fn31996(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = "restored";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.isRecentFlapRestore;
        r1 = Reflect.apply(r1, r0, []);
        if (!(r1)) {
          r1 = env;
          r1 = r1[2];
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31997
  function make31997(env) {
    return H.capture(function fn31997() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r0 = void 0;
      if (!(r3 === r0)) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r2 = r1[1];
      r2 = Reflect.apply(r2, r0, []);
      r1 = r1[2];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  return make1558(void 0);
};
