// Metro 2119 · useWebSearchEnabled
module.exports = function(H) {
  // F2120
  function make2120(env) {
    return H.capture(function module2119(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r6 = metroRequire;
            r4[0] = r6;
            r7 = exports;
            r5 = dependencies;
            r4[1] = r5;
            r2 = make14918(r4);
            r4[11] = r2;
            r2 = make14919(r4);
            r4[12] = r2;
            r0 = void 0;
            r8 = make14922(r0);
            r4[13] = r8;
            r9 = make14923(r4);
            r4[14] = r9;
            r3 = make14924(r4);
            r4[15] = r3;
            r2 = make14925(r4);
            r4[16] = r2;
            r2 = make14927(r4);
            r4[17] = r2;
            r2 = globalThis;
            r13 = H.globalValue("Object");
            r12 = r13.defineProperty;
            r11 = "__esModule";
            r10 = {value: true};
            r10 = Reflect.apply(r12, r13, [r7, r11, r10]);
            r7.ensureWebSearchPrefsLoaded = r9;
            r9 = make14926(r4);
            r7.forgetWebSearch = r9;
            r9 = make14920(r4);
            r7.isWebSearchEnabled = r9;
            r7.parseWebSearchPrefs = r8;
            r7.setWebSearchEnabled = r3;
            r3 = make14921(r4);
            r7.useWebSearchEnabled = r3;
            r3 = r5[0];
            r8 = Reflect.apply(r6, r0, [r3]);
            r7 = r8.default;
            r3 = r5[1];
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = Reflect.apply(r7, r8, [r3]);
            r4[2] = r3;
            r7 = r5[0];
            r9 = Reflect.apply(r6, r0, [r7]);
            r8 = r9.default;
            r7 = r5[2];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = Reflect.apply(r8, r9, [r7]);
            r4[3] = r7;
            r5 = r5[3];
            r5 = Reflect.apply(r6, r0, [r5]);
            r4[4] = r5;
            r5 = "dsh-local-agent-web-search";
            r4[5] = r5;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r17 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[6] = r5;
            r1 = false;
            r4[7] = r1;
            r1 = null;
            r4[8] = r1;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
            r4[9] = r5;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r17 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[10] = r5;
            r1 = r4[7];
            if (r1) { block = 381; continue; }
            r5 = r4[8];
            if (r5) { block = 396; continue; }
            r5 = r3.default;
            r3 = make25578(r4);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r4[8] = r3;
            block = 396; continue;
          case 381:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 396:
            return r0;
        }
      }
    }, env);
  }

  // F14918 · emit
  function make14918(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[10];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F14919 · subscribe
  function make14919(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25574(scope);
    }, env);
  }

  // F14920 · isWebSearchEnabled
  function make14920(env) {
    return H.capture(function isWebSearchEnabled(arg1) {
      const value = env[6];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F14921 · useWebSearchEnabled
  function make14921(env) {
    return H.capture(function useWebSearchEnabled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r6 = H.scope(env);
      r8 = arg1;
      r6[0] = r8;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[4];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 3;
      r7 = Reflect.apply(r3, r1, [r0]);
      r3 = r7[0];
      if (!(!(r3 === r8))) {
        r5 = r7[1];
        r4 = r7[2];
      } else {
        r3 = make25575(r6);
        r6 = make25576(r6);
        r0 = 0;
        r7[r0] = r8;
        r0 = 1;
        r7[r0] = r3;
        r0 = 2;
        r7[r0] = r6;
        r4 = r6;
        r5 = r3;
      }
      r3 = r2[4];
      r3 = r3.useSyncExternalStore;
      r2 = r2[12];
      r2 = Reflect.apply(r3, r1, [r2, r5, r4]);
      return r2;
    }, env);
  }

  // F14922 · parseWebSearchPrefs
  function make14922(env) {
    return H.capture(function parseWebSearchPrefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = [];
        return r1;
      }
      r2 = r3.filter;
      r0 = void 0;
      r1 = make25577(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14923 · ensureWebSearchPrefsLoaded
  function make14923(env) {
    return H.capture(function ensureWebSearchPrefsLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[7];
      if (!(r0)) {
        r1 = r3[8];
        if (!(r1)) {
          r2 = r3[2];
          r4 = r2.default;
          r0 = void 0;
          r2 = make25578(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[8] = r2;
          return r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F14924 · setWebSearchEnabled
  function make14924(env) {
    return H.capture(function setWebSearchEnabled(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F14925 · _setWebSearchEnabled
  function make14925(env) {
    return H.capture(function _setWebSearchEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25579(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14926 · forgetWebSearch
  function make14926(env) {
    return H.capture(function forgetWebSearch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F14927 · _forgetWebSearch
  function make14927(env) {
    return H.capture(function _forgetWebSearch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25580(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F25574
  function make25574(env) {
    return H.capture(function fn25574() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25575 · t0
  function make25575(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[6];
      const get_has = value.has;
      const value2 = env[0];
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F25576 · t1
  function make25576(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[6];
      const get_has = value.has;
      const value2 = env[0];
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F25577
  function make25577(env) {
    return H.capture(function fn25577(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F25578
  function make25578(env) {
    return H.capture(function fn25578() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33262(scope));
    }, env);
  }

  // F25579
  function make25579(env) {
    return H.capture(function fn25579(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33263(scope));
    }, env);
  }

  // F25580
  function make25580(env) {
    return H.capture(function fn25580(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make33264(scope));
    }, env);
  }

  // F33262 · ?anon_0_
  function make33262(env) {
    return H.capture(function fn33262() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 600; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 4;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = null;
              r8 = globalThis;
              if (r15 === r7) { block = 566; continue; }
            case 58:
              handler = 505;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r13 === r15) { block = 392; continue; }
              if (r5 === r15) { block = 359; continue; }
              if (r4 === r15) { block = 312; continue; }
              if (r7 === r15) { block = 114; continue; }
              r15 = r1[4];
              r6 = r15;
              r1[5] = r4;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 114:
              handler = 505;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 260; continue; }
              r15 = r1[2];
              r15[0] = r0;
              r16 = r15[0];
              if (!r16) { block = 254; continue; }
              r16 = r1[3];
              r16 = r16[13];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r15 = r15[0];
              r15 = Reflect.apply(r17, r18, [r15]);
              r15 = Reflect.apply(r16, r11, [r15]);
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 194:
              handler = 505;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[0] = r15;
              if (r15 === r11) { block = 254; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r1[5] = r7;
              r15[1] = r17;
              r17 = r16[6];
              r16 = r17.add;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[5] = r4;
              block = 194; continue;
            case 254:
              handler = 505;
              r1[5] = r5;
              block = 316; continue;
            case 260:
              handler = 505;
              r1[5] = r13;
              r15 = r1[3];
              r15[7] = r10;
              r15[8] = r9;
              r15 = r15[11];
              r15 = Reflect.apply(r15, r11, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 303:
              handler = 505;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 312:
              handler = 505;
              r1[5] = r5;
            case 316:
              handler = 505;
              r1[5] = r13;
              r15 = r1[3];
              r15[7] = r10;
              r15[8] = r9;
              r15 = r15[11];
              r15 = Reflect.apply(r15, r11, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 359:
              handler = 505;
              r16 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r13;
              r16[7] = r10;
              r16[8] = r9;
              r16 = r16[11];
              r16 = Reflect.apply(r16, r11, []);
              throw r15;
            case 392:
              handler = 505;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 477; continue; }
              r1[3] = r12;
              r15 = H.scope(null);
              r1[2] = r15;
              r15[0] = r11;
              r15[1] = r11;
              r1[5] = r4;
              r15 = r12[3];
              r17 = r15.default;
              r16 = r17.getItem;
              r15 = r12[5];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 477:
              handler = 505;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 496:
              handler = 505;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 505:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r13 === r15) { block = 557; continue; }
              if (r5 === r15) { block = 548; continue; }
              if (r4 === r15) { block = 539; continue; }
              r1[6] = r14;
              block = 58; continue;
            case 539:
              handler = -1;
              r1[6] = r4;
              block = 58; continue;
            case 548:
              handler = -1;
              r1[6] = r5;
              block = 58; continue;
            case 557:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 566:
              handler = -1;
              if (r3 === r5) { block = 598; continue; }
              if (r3 === r4) { block = 586; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 586:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 598:
              handler = -1;
              throw r0;
            case 600:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33263 · ?anon_0_
  function make33263(env) {
    return H.capture(function fn33263(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 496; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 459; continue; }
              handler = 448;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r14 = 0;
              if (r14 === r7) { block = 334; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 448;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 448;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 448;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 306; continue; }
              r7 = r1[2];
              r8 = r7[1];
              r9 = r1[3];
              r9 = r9[6];
              if (r8) { block = 170; continue; }
              r10 = r9.delete;
              r8 = r7[0];
              r8 = Reflect.apply(r10, r9, [r8]);
              block = 184; continue;
            case 170:
              handler = 448;
              r8 = r9.add;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
            case 184:
              handler = 448;
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[11];
              r9 = void 0;
              r10 = Reflect.apply(r10, r9, []);
              r10 = globalThis;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r16 = r8[6];
              r10 = [];
              r17 = r10;
              r15 = 0;
              r13 = H.append(r17, r16, r15);
              r10 = Reflect.apply(r11, r12, [r10]);
              r7[2] = r10;
              r11 = r8[9];
              r10 = r11.catch;
              r9 = make37165(r9);
              r10 = Reflect.apply(r10, r11, [r9]);
              r9 = r10.then;
              r7 = make37166(r7);
              r7 = Reflect.apply(r9, r10, [r7]);
              r8[9] = r7;
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 306:
              handler = 448;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 325:
              handler = 448;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 334:
              handler = 448;
              r5 = 1;
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 420; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(r7);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = void 0;
              r9[2] = r8;
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 420:
              handler = 448;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 439:
              handler = 448;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 448:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 459:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 494; continue; }
              if (r3 === r4) { block = 482; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 482:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 494:
              handler = -1;
              throw r0;
            case 496:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33264 · ?anon_0_
  function make33264(env) {
    return H.capture(function fn33264(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 285; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 248; continue; }
              handler = 237;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 237;
              r5 = 1;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r7 = env.p;
              r10 = r1[0];
              r9 = r7[6];
              r8 = r9.has;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (r8) { block = 168; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 168:
              handler = 237;
              r9 = r7[15];
              r8 = false;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r10, r8]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 209:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 237:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 248:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 271; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 271:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 283:
              handler = -1;
              throw r0;
            case 285:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37165
  function make37165(env) {
    return H.capture(function fn37165() {
      return void 0;
    }, env);
  }

  // F37166
  function make37166(env) {
    return H.capture(function fn37166() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[5];
      const value3 = env[2];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  return make2120(void 0);
};
