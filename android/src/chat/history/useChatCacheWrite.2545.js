// Metro 2545 · useChatCacheWrite
module.exports = function(H) {
  // F2546
  function make2546(env) {
    return H.capture(function module2545(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make17361(void 0);
      scope[7] = make17362(void 0);
      scope[8] = make17363(void 0);
      scope[9] = make17364(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatCacheWrite = make17360(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      scope[4] = 750;
      scope[5] = 60;
      return void 0;
    }, env);
  }

  // F17360 · useChatCacheWrite
  function make17360(env) {
    return H.capture(function useChatCacheWrite(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r4 = H.scope(env);
            r3 = arg1;
            r6 = r10[0];
            r5 = r10[1];
            r5 = r5[3];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 32;
            r7 = Reflect.apply(r5, r1, [r0]);
            r9 = r3.api;
            r4[0] = r9;
            r8 = r3.sessionId;
            r4[1] = r8;
            r14 = r3.messages;
            r4[2] = r14;
            r16 = r3.hasMore;
            r4[3] = r16;
            r12 = r3.presented;
            r4[4] = r12;
            r17 = r3.cacheHydratedRef;
            r4[5] = r17;
            r15 = r3.hydratedSessionRef;
            r4[6] = r15;
            r13 = r3.olderPoolRef;
            r4[7] = r13;
            r3 = r10[3];
            r5 = r3.useRef;
            r2 = null;
            r5 = Reflect.apply(r5, r1, [r2]);
            r4[8] = r5;
            r5 = r3.useRef;
            r5 = Reflect.apply(r5, r1, [r2]);
            r4[9] = r5;
            r5 = r3.useRef;
            r5 = Reflect.apply(r5, r1, [r2]);
            r4[10] = r5;
            r5 = r7[0];
            if (!(r5 === r9)) { block = 180; continue; }
            r6 = r7[1];
            block = 231; continue;
          case 180:
            r5 = H.scope(r4);
            r10 = r10[2];
            r11 = r10.default;
            r10 = make34469(r5);
            r10 = Reflect.apply(r11, r1, [r10]);
            r5[0] = r10;
            r5 = make34470(r5);
            r0 = 0;
            r7[r0] = r9;
            r0 = 1;
            r7[r0] = r5;
            r6 = r5;
          case 231:
            r4[11] = r6;
            r5 = r7[2];
            if (!(r5 === r9)) { block = 261; continue; }
            r5 = r7[3];
            if (!(r5 === r8)) { block = 261; continue; }
            r11 = r7[4];
            r10 = r7[5];
            block = 312; continue;
          case 261:
            r5 = make27817(r4);
            r18 = [];
            r18[0] = r9;
            r18[1] = r8;
            r0 = 2;
            r7[r0] = r9;
            r0 = 3;
            r7[r0] = r8;
            r0 = 4;
            r7[r0] = r5;
            r0 = 5;
            r7[r0] = r18;
            r10 = r18;
            r11 = r5;
          case 312:
            r5 = r3.useEffect;
            r5 = Reflect.apply(r5, r1, [r11, r10]);
            r5 = r7[6];
            if (!(r5 === r9)) { block = 401; continue; }
            r5 = r7[7];
            if (!(r5 === r17)) { block = 401; continue; }
            r5 = r7[8];
            if (!(r5 === r16)) { block = 401; continue; }
            r5 = r7[9];
            if (!(r5 === r15)) { block = 401; continue; }
            r5 = r7[10];
            if (!(r5 === r14)) { block = 401; continue; }
            r5 = r7[11];
            if (!(r5 === r13)) { block = 401; continue; }
            r5 = r7[12];
            if (!(r5 === r6)) { block = 401; continue; }
            r5 = r7[13];
            if (!(r5 === r12)) { block = 401; continue; }
            r5 = r7[14];
            if (!(r5 === r8)) { block = 401; continue; }
            r11 = r7[15];
            block = 479; continue;
          case 401:
            r5 = make27818(r4);
            r0 = 6;
            r7[r0] = r9;
            r0 = 7;
            r7[r0] = r17;
            r0 = 8;
            r7[r0] = r16;
            r0 = 9;
            r7[r0] = r15;
            r0 = 10;
            r7[r0] = r14;
            r0 = 11;
            r7[r0] = r13;
            r0 = 12;
            r7[r0] = r6;
            r0 = 13;
            r7[r0] = r12;
            r0 = 14;
            r7[r0] = r8;
            r0 = 15;
            r7[r0] = r5;
            r11 = r5;
          case 479:
            r5 = r7[16];
            if (!(r5 === r9)) { block = 549; continue; }
            r5 = r7[17];
            if (!(r5 === r17)) { block = 549; continue; }
            r5 = r7[18];
            if (!(r5 === r16)) { block = 549; continue; }
            r5 = r7[19];
            if (!(r5 === r15)) { block = 549; continue; }
            r5 = r7[20];
            if (!(r5 === r14)) { block = 549; continue; }
            r5 = r7[21];
            if (!(r5 === r13)) { block = 549; continue; }
            r5 = r7[22];
            if (!(r5 === r12)) { block = 549; continue; }
            r5 = r7[23];
            if (!(r5 === r8)) { block = 549; continue; }
            r10 = r7[24];
            block = 651; continue;
          case 549:
            r5 = [];
            r5[0] = r9;
            r5[1] = r17;
            r5[2] = r16;
            r5[3] = r15;
            r5[4] = r14;
            r5[5] = r13;
            r5[6] = r12;
            r5[7] = r8;
            r0 = 16;
            r7[r0] = r9;
            r0 = 17;
            r7[r0] = r17;
            r0 = 18;
            r7[r0] = r16;
            r0 = 19;
            r7[r0] = r15;
            r0 = 20;
            r7[r0] = r14;
            r0 = 21;
            r7[r0] = r13;
            r0 = 22;
            r7[r0] = r12;
            r0 = 23;
            r7[r0] = r8;
            r0 = 24;
            r7[r0] = r5;
            r10 = r5;
          case 651:
            r5 = r3.useEffect;
            r5 = Reflect.apply(r5, r1, [r11, r10]);
            r5 = r7[25];
            if (!(r5 === r9)) { block = 692; continue; }
            r5 = r7[26];
            if (!(r5 === r6)) { block = 692; continue; }
            r5 = r7[27];
            if (!(r5 === r8)) { block = 692; continue; }
            r5 = r7[28];
            block = 728; continue;
          case 692:
            r4 = make27819(r4);
            r0 = 25;
            r7[r0] = r9;
            r0 = 26;
            r7[r0] = r6;
            r0 = 27;
            r7[r0] = r8;
            r0 = 28;
            r7[r0] = r4;
            r5 = r4;
          case 728:
            r4 = r7[29];
            if (!(r4 === r9)) { block = 750; continue; }
            r4 = r7[30];
            if (!(r4 === r8)) { block = 750; continue; }
            r4 = r7[31];
            block = 786; continue;
          case 750:
            r6 = [];
            r6[0] = r9;
            r6[1] = r8;
            r0 = 29;
            r7[r0] = r9;
            r0 = 30;
            r7[r0] = r8;
            r0 = 31;
            r7[r0] = r6;
            r4 = r6;
          case 786:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F17361 · _temp4
  function make17361(env) {
    return H.capture(function _temp4() {
      return void 0;
    }, env);
  }

  // F17362 · _temp3
  function make17362(env) {
    return H.capture(function _temp3(arg1) {
      const get_pending = arg1.pending;
      return !get_pending;
    }, env);
  }

  // F17363 · _temp2
  function make17363(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F17364 · _temp
  function make17364(env) {
    return H.capture(function _temp(arg1) {
      const get_pending = arg1.pending;
      return !get_pending;
    }, env);
  }

  // F27817 · t2
  function make27817(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[1];
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r1 = H.scope(env);
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[7];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.getSessionStore;
      r2 = r2[0];
      r3 = Reflect.apply(r3, r0, [r2]);
      r1[0] = r3;
      r2 = r3.setOpenSession;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make34471(r1);
      return r1;
    }, env);
  }

  // F27818 · t4
  function make27818(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env.p;
      r3 = r6[0];
      r2 = r6[1];
      r2 = r2[8];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.isCacheWriteFrozen;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        r2 = env;
        r3 = r2[5];
        r3 = r3.current;
        if (r3) {
          r3 = r2[6];
          r3 = r3.current;
          r4 = r2[1];
          if (!(!(r3 === r4))) {
            r3 = H.scope(env);
            r5 = {sessionId: null, messages: null, older: null, presented: null, hasMore: null};
            r5.sessionId = r4;
            r4 = r2[2];
            r5.messages = r4;
            r4 = r2[7];
            r4 = r4.current;
            r5.older = r4;
            r4 = r2[4];
            r5.presented = r4;
            r4 = r2[3];
            r5.hasMore = r4;
            r3[0] = r5;
            r4 = r2[9];
            r4.current = r5;
            r4 = r2[8];
            r5 = r4.current;
            if (r5) {
              r5 = globalThis;
              r7 = H.globalValue("clearTimeout");
              r5 = r4.current;
              r5 = Reflect.apply(r7, r0, [r5]);
            }
            r5 = globalThis;
            r5 = H.globalValue("setTimeout");
            r1 = r6[4];
            r3 = make34472(r3);
            r3 = Reflect.apply(r5, r0, [r3, r1]);
            r4.current = r3;
            r2 = make34473(r2);
            return r2;
          }
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F27819 · t6
  function make27819(env) {
    return H.capture(function t6() {
      return make34474(env);
    }, env);
  }

  // F34469
  function make34469(env) {
    return H.capture(function fn34469(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37613(scope));
    }, env);
  }

  // F34470 · t1
  function make34470(env) {
    return H.capture(function t1(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F34471
  function make34471(env) {
    return H.capture(function fn34471() {
      const value = env[0];
      const get_clearOpenSession = value.clearOpenSession;
      const get_p = env.p;
      const value2 = get_p[1];
      return Reflect.apply(get_clearOpenSession, value, [value2]);
    }, env);
  }

  // F34472
  function make34472(env) {
    return H.capture(function fn34472() {
      const get_p = env.p;
      const value = get_p[8];
      value.current = null;
      const value2 = get_p[10];
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[9];
      const value7 = value4(value6);
      const get_whenIdle = value7.whenIdle;
      const value8 = make37614(env);
      const value9 = get_whenIdle(value8);
      value2.current = value9;
      return void 0;
    }, env);
  }

  // F34473
  function make34473(env) {
    return H.capture(function fn34473() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[8];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r0 = null;
      r2.current = r0;
      r1 = r1[10];
      r2 = r1.current;
      if (!(r2 == r0)) {
        r2 = Reflect.apply(r2, r1, []);
      }
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34474
  function make34474(env) {
    return H.capture(function fn34474() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env.p;
            r4 = r5[0];
            r3 = r5[1];
            r3 = r3[8];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.isCacheWriteFrozen;
            r3 = Reflect.apply(r3, r1, []);
            if (r3) { block = 128; continue; }
            r6 = env;
            r3 = H.scope(env);
            r4 = r6[9];
            r4 = r4.current;
            r3[0] = r4;
            if (!r4) { block = 126; continue; }
            r7 = r4.sessionId;
            r6 = r6[1];
            if (!(r7 === r6)) { block = 126; continue; }
            r6 = r4.messages;
            r6 = r6.length;
            r0 = 0;
            if (!(r6 === r0)) { block = 101; continue; }
            r4 = r4.older;
            r4 = r4.length;
            if (r4 === r0) { block = 126; continue; }
          case 101:
            r4 = globalThis;
            r4 = H.globalValue("setTimeout");
            r2 = r5[5];
            r3 = make37615(r3);
            r3 = Reflect.apply(r4, r1, [r3, r2]);
            return r1;
          case 126:
            return r1;
          case 128:
            return r1;
        }
      }
    }, env);
  }

  // F37613 · ?anon_0_
  function make37613(env) {
    return H.capture(function fn37613(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 336; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 299; continue; }
              handler = 288;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 114:
              handler = 288;
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r9 = env.p;
              r8 = r9.p;
              r7 = H.scope(r8);
              r11 = r1[0];
              r7[0] = r11;
              r10 = r1[1];
              r7[1] = r10;
              r10 = r1[2];
              r7[2] = r10;
              r12 = r9.p.p;
              r13 = r12[0];
              r9 = r12[1];
              r9 = r9[4];
              r10 = void 0;
              r9 = Reflect.apply(r13, r10, [r9]);
              r9 = r9.runConversationCacheTransaction;
              r8 = r8[0];
              r8 = r8.session;
              r12 = r12[2];
              r12 = r12.default;
              r7 = make38646(r7);
              r7 = Reflect.apply(r12, r10, [r7]);
              r7 = Reflect.apply(r9, r10, [r8, r11, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 260:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 279:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 288:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 299:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 322; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 322:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 334:
              handler = -1;
              throw r0;
            case 336:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37614
  function make37614(env) {
    return H.capture(function fn37614() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env.p;
      r2 = r3[10];
      r1 = null;
      r2.current = r1;
      r2 = env.p.p;
      r8 = r2[0];
      r7 = r2[1];
      r4 = r7[4];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r5 = r4.isConversationSessionArchived;
      r4 = r3[0];
      r4 = r4.session;
      r6 = r3[1];
      r4 = Reflect.apply(r5, r1, [r4, r6]);
      if (!(r4)) {
        r4 = env;
        r4 = r4[0];
        r12 = r4.older;
        r5 = [];
        r11 = 0;
        r13 = r5;
        r11 = H.append(r13, r12, r11);
        r7 = r7[10];
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = r7.withPresentedFiles;
        r10 = r4.messages;
        r9 = r10.filter;
        r7 = r2[9];
        r7 = Reflect.apply(r9, r10, [r7]);
        r4 = r4.presented;
        r12 = Reflect.apply(r8, r1, [r7, r4]);
        r13 = r5;
        r0 = H.append(r13, r12, r11);
        r4 = r3[11];
        r3 = r3[3];
        r4 = Reflect.apply(r4, r1, [r6, r5, r3]);
        r3 = r4.catch;
        r2 = r2[8];
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F37615
  function make37615(env) {
    return H.capture(function fn37615() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env.p.p;
      r7 = r2[0];
      r5 = r2[1];
      r3 = r5[4];
      r1 = void 0;
      r3 = Reflect.apply(r7, r1, [r3]);
      r9 = r3.isConversationSessionArchived;
      r4 = env.p;
      r3 = r4[0];
      r8 = r3.session;
      r3 = env;
      r3 = r3[0];
      r6 = r3.sessionId;
      r6 = Reflect.apply(r9, r1, [r8, r6]);
      if (!(r6)) {
        r11 = r3.older;
        r6 = [];
        r10 = 0;
        r12 = r6;
        r10 = H.append(r12, r11, r10);
        r5 = r5[10];
        r5 = Reflect.apply(r7, r1, [r5]);
        r8 = r5.withPresentedFiles;
        r9 = r3.messages;
        r7 = r9.filter;
        r5 = r2[7];
        r7 = Reflect.apply(r7, r9, [r5]);
        r5 = r3.presented;
        r11 = Reflect.apply(r8, r1, [r7, r5]);
        r12 = r6;
        r0 = H.append(r12, r11, r10);
        r5 = r4[11];
        r4 = r3.sessionId;
        r3 = r3.hasMore;
        r4 = Reflect.apply(r5, r1, [r4, r6, r3]);
        r3 = r4.catch;
        r2 = r2[6];
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F38646
  function make38646(env) {
    return H.capture(function fn38646() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39101(scope));
    }, env);
  }

  // F39101 · ?anon_0_
  function make39101(env) {
    return H.capture(function fn39101() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 848; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 811; continue; }
              handler = 800;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 255; continue; }
              r5 = 1;
              if (r5 === r7) { block = 210; continue; }
              if (r3 === r5) { block = 201; continue; }
              if (r3 === r4) { block = 182; continue; }
              r13 = r1[1];
              r12 = r1[2];
              r7 = r12.p.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r11 = void 0;
              r7 = Reflect.apply(r8, r11, [r7]);
              r10 = r7.saveConversationSnapshot;
              r7 = r12.p;
              r7 = r7[0];
              r9 = r7.session;
              r8 = r12[0];
              r7 = {items: null, hasMore: null};
              r13 = r13[1];
              r7.items = r13;
              r12 = r12[2];
              r7.hasMore = r12;
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 182:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 201:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 210:
              handler = 800;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 227; continue; }
              r1[0] = r0;
              block = 411; continue;
            case 227:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 246:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 255:
              handler = 800;
              r5 = 1;
              if (r3 === r5) { block = 791; continue; }
              if (r3 === r4) { block = 772; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(r7);
              r1[1] = r8;
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r8 = r7.p.p;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r9 = Reflect.apply(r11, r10, [r9]);
              r13 = r9.isConversationSessionArchived;
              r9 = r7.p;
              r11 = r9[0];
              r12 = r11.session;
              r11 = r7[0];
              r11 = Reflect.apply(r13, r10, [r12, r11]);
              if (r11) { block = 753; continue; }
              r12 = r8[0];
              r11 = r8[1];
              r11 = r11[4];
              r11 = Reflect.apply(r12, r10, [r11]);
              r12 = r11.cachedConversationCache;
              r9 = r9[0];
              r11 = r9.session;
              r9 = r7[0];
              r11 = Reflect.apply(r12, r10, [r11, r9]);
              r1[0] = r11;
              r9 = null;
              if (r11 == r9) { block = 686; continue; }
            case 411:
              handler = 800;
              r12 = r1[1];
              r9 = r1[2];
              r11 = r1[0];
              r12[0] = r11;
              r11 = r9.p.p;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[4];
              r14 = void 0;
              r11 = Reflect.apply(r12, r14, [r11]);
              r12 = r11.isConversationSessionArchived;
              r11 = r9.p;
              r11 = r11[0];
              r11 = r11.session;
              r9 = r9[0];
              r9 = Reflect.apply(r12, r14, [r11, r9]);
              if (r9) { block = 667; continue; }
              r12 = r1[1];
              r9 = r12[0];
              r11 = r1[2];
              if (r9) { block = 506; continue; }
              r9 = r11[1];
              block = 552; continue;
            case 506:
              handler = 800;
              r13 = r11.p.p;
              r15 = r13[0];
              r13 = r13[1];
              r13 = r13[6];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.mergeIncrementalMessages;
              r12 = r12[0];
              r12 = r12.items;
              r11 = r11[1];
              r9 = Reflect.apply(r13, r14, [r12, r11]);
            case 552:
              handler = 800;
              r16 = r1[1];
              r15 = r1[2];
              r16[1] = r9;
              r9 = r15.p.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r9 = Reflect.apply(r11, r14, [r9]);
              r13 = r9.saveConversationCache;
              r9 = r15.p;
              r9 = r9[0];
              r12 = r9.session;
              r11 = r15[0];
              r9 = {items: null, hasMore: null};
              r16 = r16[1];
              r9.items = r16;
              r15 = r15[2];
              r9.hasMore = r15;
              r11 = Reflect.apply(r13, r14, [r12, r11, r9]);
              r1[3] = r4;
              r9 = 1;
              r2 = r9;
              r1[4] = r9;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r11;
              return r9;
            case 667:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 686:
              handler = 800;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.measureAsync;
              r8 = "cache.load:write";
              r7 = make39257(r7);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 753:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 772:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 791:
              handler = 800;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 800:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 811:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 846; continue; }
              if (r3 === r4) { block = 834; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 834:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 846:
              handler = -1;
              throw r0;
            case 848:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F39257
  function make39257(env) {
    return H.capture(function fn39257() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[4];
      const value5 = value2(value4);
      const get_loadConversationCache = value5.loadConversationCache;
      const get_p = env.p;
      const value6 = get_p[0];
      const get_session = value6.session;
      const value7 = env[0];
      return get_loadConversationCache(get_session, value7);
    }, env);
  }

  return make2546(void 0);
};
