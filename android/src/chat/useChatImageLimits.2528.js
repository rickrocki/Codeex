// Metro 2528 · useChatImageLimits
module.exports = function(H) {
  // F2529
  function make2529(env) {
    return H.capture(function module2528(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatImageLimits = make17272(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17272 · useChatImageLimits
  function make17272(env) {
    return H.capture(function useChatImageLimits(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = H.scope(env);
            r11 = arg1;
            r6[0] = r11;
            r9 = arg2;
            r6[1] = r9;
            r10 = arg3;
            r6[2] = r10;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[1];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r8 = Reflect.apply(r4, r1, [r0]);
            r3 = r3[2];
            r4 = r3.useRef;
            r2 = r2[2];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.DEFAULT_IMAGE_LIMITS;
            r2 = Reflect.apply(r4, r1, [r2]);
            r6[3] = r2;
            r4 = r8[0];
            if (!(r4 === r11)) { block = 126; continue; }
            r4 = r8[1];
            if (!(r4 === r10)) { block = 126; continue; }
            r4 = r8[2];
            if (!(r4 === r9)) { block = 126; continue; }
            r5 = r8[3];
            r4 = r8[4];
            block = 187; continue;
          case 126:
            r6 = make27733(r6);
            r7 = [];
            r7[0] = r11;
            r7[1] = r10;
            r7[2] = r9;
            r0 = 0;
            r8[r0] = r11;
            r0 = 1;
            r8[r0] = r10;
            r0 = 2;
            r8[r0] = r9;
            r0 = 3;
            r8[r0] = r6;
            r0 = 4;
            r8[r0] = r7;
            r4 = r7;
            r5 = r6;
          case 187:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
            return r2;
        }
      }
    }, env);
  }

  // F27733 · t0
  function make27733(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = r3[3];
            r1 = env.p;
            r5 = r1[0];
            r2 = r1[1];
            r1 = r2[2];
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r1]);
            r1 = r1.DEFAULT_IMAGE_LIMITS;
            r7.current = r1;
            r4 = r3[1];
            if (!r4) { block = 55; continue; }
            r1 = r3[2];
            if (r1) { block = 57; continue; }
          case 55:
            return r0;
          case 57:
            r1 = r2[3];
            r1 = Reflect.apply(r5, r0, [r1]);
            r8 = r1.sessionStatsSnapshot;
            r1 = r3[0];
            r6 = r1.session;
            r9 = Reflect.apply(r8, r0, [r6, r4]);
            r6 = r2[2];
            r6 = Reflect.apply(r5, r0, [r6]);
            r8 = r6.normalizeImageLimits;
            r6 = r9;
            if (!r6) { block = 114; continue; }
            r6 = r9.imageLimits;
          case 114:
            r3 = make34452(r3);
            r6 = Reflect.apply(r8, r0, [r6]);
            r7.current = r6;
            r2 = r2[3];
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.subscribeSessionStats;
            r1 = r1.session;
            r1 = Reflect.apply(r2, r0, [r1, r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F34452 · read
  function make34452(env) {
    return H.capture(function read() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r4 = r1[3];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r6 = r4.sessionStatsSnapshot;
      r4 = r2[0];
      r5 = r4.session;
      r4 = r2[1];
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r2 = r2[3];
      r1 = r1[2];
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.normalizeImageLimits;
      r1 = r4;
      if (r1) {
        r1 = r4.imageLimits;
      }
      r1 = Reflect.apply(r3, r0, [r1]);
      r2.current = r1;
      return r0;
    }, env);
  }

  return make2529(void 0);
};
