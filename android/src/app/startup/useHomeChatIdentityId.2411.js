// Metro 2411 · useHomeChatIdentityId
module.exports = function(H) {
  // F2412
  function make2412(env) {
    return H.capture(function module2411(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r7 = metroRequire;
            r6 = exports;
            r5 = dependencies;
            r2 = make16633(r4);
            r4[10] = r2;
            r2 = make16634(r4);
            r4[11] = r2;
            r0 = void 0;
            r3 = make16635(r0);
            r4[12] = r3;
            r8 = make16636(r4);
            r4[13] = r8;
            r9 = make16637(r4);
            r4[14] = r9;
            r10 = make16638(r4);
            r4[15] = r10;
            r2 = globalThis;
            r14 = H.globalValue("Object");
            r13 = r14.defineProperty;
            r12 = "__esModule";
            r11 = {value: true};
            r11 = Reflect.apply(r13, r14, [r6, r12, r11]);
            r6.DEFAULT_HOME_MODE_STATE = r0;
            r6.HOME_MODE_STORAGE_KEY = r0;
            r6.ensureHomeModeLoaded = r10;
            r6.getHomeChatIdentityId = r9;
            r6.getHomeMode = r8;
            r6.parseHomeModeState = r3;
            r3 = make16640(r4);
            r6.setHomeChatIdentityId = r3;
            r3 = make16639(r4);
            r6.setHomeMode = r3;
            r3 = make16642(r4);
            r6.useHomeChatIdentityId = r3;
            r3 = make16641(r4);
            r6.useHomeMode = r3;
            r3 = r5[0];
            r9 = Reflect.apply(r7, r0, [r3]);
            r8 = r9.default;
            r3 = r5[1];
            r3 = Reflect.apply(r7, r0, [r3]);
            r3 = Reflect.apply(r8, r9, [r3]);
            r4[0] = r3;
            r8 = r5[0];
            r10 = Reflect.apply(r7, r0, [r8]);
            r9 = r10.default;
            r8 = r5[2];
            r8 = Reflect.apply(r7, r0, [r8]);
            r8 = Reflect.apply(r9, r10, [r8]);
            r4[1] = r8;
            r5 = r5[3];
            r5 = Reflect.apply(r7, r0, [r5]);
            r4[2] = r5;
            r5 = "dsh-home-mode";
            r6.HOME_MODE_STORAGE_KEY = r5;
            r4[3] = r5;
            r5 = {mode: "work", chatIdentityId: null};
            r6.DEFAULT_HOME_MODE_STATE = r5;
            r4[4] = r5;
            r1 = false;
            r4[5] = r1;
            r4[6] = r1;
            r1 = null;
            r4[7] = r1;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
            r4[8] = r5;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r18 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[9] = r5;
            r1 = r4[6];
            if (r1) { block = 400; continue; }
            r5 = r4[7];
            if (r5) { block = 415; continue; }
            r5 = r3.default;
            r3 = make27194(r4);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r4[7] = r3;
            block = 415; continue;
          case 400:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 415:
            return r0;
        }
      }
    }, env);
  }

  // F16633 · emit
  function make16633(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[9];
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

  // F16634 · subscribe
  function make16634(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27193(scope);
    }, env);
  }

  // F16635 · parseHomeModeState
  function make16635(env) {
    return H.capture(function parseHomeModeState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 14; continue; }
            if (typeof r1 === "object") { block = 16; continue; }
          case 14:
            r1 = {};
          case 16:
            r4 = r1.mode;
            r3 = "work";
            r2 = "chat";
            if (!(r4 === r2)) { block = 36; continue; }
            r3 = r2;
          case 36:
            r4 = r1.chatIdentityId;
            r2 = null;
            if (!(typeof r4 === "string")) { block = 78; continue; }
            r5 = r1.chatIdentityId;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            r2 = null;
            if (!r4) { block = 78; continue; }
            r2 = r1.chatIdentityId;
          case 78:
            r1 = {mode: null, chatIdentityId: null};
            r1.mode = r3;
            r1.chatIdentityId = r2;
            return r1;
        }
      }
    }, env);
  }

  // F16636 · getHomeMode
  function make16636(env) {
    return H.capture(function getHomeMode() {
      var r0;
      r0 = "work";
      return r0;
    }, env);
  }

  // F16637 · getHomeChatIdentityId
  function make16637(env) {
    return H.capture(function getHomeChatIdentityId() {
      const value = env[4];
      return value.chatIdentityId;
    }, env);
  }

  // F16638 · ensureHomeModeLoaded
  function make16638(env) {
    return H.capture(function ensureHomeModeLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[6];
      if (!(r0)) {
        r1 = r3[7];
        if (!(r1)) {
          r2 = r3[0];
          r4 = r2.default;
          r0 = void 0;
          r2 = make27194(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[7] = r2;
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

  // F16639 · setHomeMode
  function make16639(env) {
    return H.capture(function setHomeMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = r2[4];
      r3 = r3.mode;
      if (!(r3 === r4)) {
        r0 = true;
        r2[5] = r0;
        r3 = {};
        r7 = r2[4];
        r8 = r3;
        r5 = H.spread(r8, r7);
        H.own(r3, "mode", r4);
        r2[4] = r3;
        r3 = r2[10];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        r5 = r2[8];
        r4 = r5.catch;
        r3 = make27195(r0);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.then;
        r3 = r2[0];
        r6 = r3.default;
        r3 = make27196(r2);
        r3 = Reflect.apply(r6, r0, [r3]);
        r4 = Reflect.apply(r4, r5, [r3]);
        r2[8] = r4;
        r3 = r4.catch;
        r2 = make27197(r0);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r2 = Reflect.apply(r2, r3, []);
      return r2;
    }, env);
  }

  // F16640 · setHomeChatIdentityId
  function make16640(env) {
    return H.capture(function setHomeChatIdentityId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = r2[4];
      r3 = r3.chatIdentityId;
      if (!(r3 === r4)) {
        r0 = true;
        r2[5] = r0;
        r3 = {};
        r7 = r2[4];
        r8 = r3;
        r5 = H.spread(r8, r7);
        H.own(r3, "chatIdentityId", r4);
        r2[4] = r3;
        r3 = r2[10];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        r5 = r2[8];
        r4 = r5.catch;
        r3 = make27195(r0);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.then;
        r3 = r2[0];
        r6 = r3.default;
        r3 = make27196(r2);
        r3 = Reflect.apply(r6, r0, [r3]);
        r4 = Reflect.apply(r4, r5, [r3]);
        r2[8] = r4;
        r3 = r4.catch;
        r2 = make27197(r0);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r2 = Reflect.apply(r2, r3, []);
      return r2;
    }, env);
  }

  // F16641 · useHomeMode
  function make16641(env) {
    return H.capture(function useHomeMode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = "work";
      return r0;
    }, env);
  }

  // F16642 · useHomeChatIdentityId
  function make16642(env) {
    return H.capture(function useHomeChatIdentityId() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[11];
      const value3 = env[14];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F27193
  function make27193(env) {
    return H.capture(function fn27193() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27194
  function make27194(env) {
    return H.capture(function fn27194() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34124(scope));
    }, env);
  }

  // F27195
  function make27195(env) {
    return H.capture(function fn27195() {
      return void 0;
    }, env);
  }

  // F27196
  function make27196(env) {
    return H.capture(function fn27196() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make34125(scope));
    }, env);
  }

  // F27197
  function make27197(env) {
    return H.capture(function fn27197() {
      return void 0;
    }, env);
  }

  // F34124 · ?anon_0_
  function make34124(env) {
    return H.capture(function fn34124() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 483; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = null;
              r8 = globalThis;
              if (r14 === r7) { block = 449; continue; }
            case 55:
              handler = 401;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 292; continue; }
              if (r5 === r14) { block = 259; continue; }
              if (r4 === r14) { block = 212; continue; }
              if (r3 === r5) { block = 203; continue; }
              if (r3 === r4) { block = 160; continue; }
              r14 = r1[0];
              r14[0] = r0;
              r15 = r14[0];
              if (!r15) { block = 154; continue; }
              r15 = r1[1];
              r16 = r15[5];
              if (r16) { block = 154; continue; }
              r16 = r15[12];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r14 = r14[0];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r16, r11, [r14]);
              r15[4] = r14;
            case 154:
              handler = 401;
              r1[3] = r5;
              block = 216; continue;
            case 160:
              handler = 401;
              r1[3] = r13;
              r14 = r1[1];
              r14[6] = r10;
              r14[7] = r9;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 203:
              handler = 401;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 212:
              handler = 401;
              r1[3] = r5;
            case 216:
              handler = 401;
              r1[3] = r13;
              r14 = r1[1];
              r14[6] = r10;
              r14[7] = r9;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 259:
              handler = 401;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15[6] = r10;
              r15[7] = r9;
              r15 = r15[10];
              r15 = Reflect.apply(r15, r11, []);
              throw r14;
            case 292:
              handler = 401;
              if (r3 === r5) { block = 392; continue; }
              if (r3 === r4) { block = 373; continue; }
              r1[1] = r12;
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r11;
              r1[3] = r4;
              r14 = r12[1];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r12[3];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 373:
              handler = 401;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 392:
              handler = 401;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 401:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 440; continue; }
              if (r5 === r14) { block = 431; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 431:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 440:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 449:
              handler = -1;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 469; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 469:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 481:
              handler = -1;
              throw r0;
            case 483:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F34125 · ?anon_0_
  function make34125(env) {
    return H.capture(function fn34125() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 366; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 329; continue; }
              handler = 318;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 235; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 318;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r7 = r1[0];
              r8 = r7[1];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[3];
              r11 = globalThis;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r7 = r7[4];
              r7 = Reflect.apply(r11, r12, [r7]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 235:
              handler = 318;
              r5 = 1;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 290; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7[15];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 290:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 309:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 318:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 329:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 352; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 352:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 364:
              handler = -1;
              throw r0;
            case 366:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2412(void 0);
};
