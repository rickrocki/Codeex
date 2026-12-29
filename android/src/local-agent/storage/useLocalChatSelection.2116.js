// Metro 2116 · useLocalChatSelection
module.exports = function(H) {
  // F2117
  function make2117(env) {
    return H.capture(function module2116(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
            r2 = make14842(r4);
            r4[12] = r2;
            r2 = make14843(r4);
            r4[13] = r2;
            r3 = make14846(r4);
            r4[14] = r3;
            r2 = make14847(r4);
            r4[15] = r2;
            r2 = make14849(r4);
            r4[16] = r2;
            r2 = make14851(r4);
            r4[17] = r2;
            r2 = globalThis;
            r11 = H.globalValue("Object");
            r10 = r11.defineProperty;
            r9 = "__esModule";
            r8 = {value: true};
            r8 = Reflect.apply(r10, r11, [r7, r9, r8]);
            r8 = make14850(r4);
            r7.clearLocalChatSelection = r8;
            r7.ensureLocalChatSelectionLoaded = r3;
            r3 = make14844(r4);
            r7.getLocalChatSelection = r3;
            r3 = make14845(r4);
            r7.parseLocalChatSelection = r3;
            r3 = make14848(r4);
            r7.setLocalChatSelection = r3;
            r3 = make14852(r4);
            r7.useLocalChatSelection = r3;
            r3 = r5[0];
            r0 = void 0;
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
            r5 = {channelId: "", model: ""};
            r4[5] = r5;
            r5 = "dsh-local-chat-per-session-selection-v1";
            r4[6] = r5;
            r5 = {};
            r4[7] = r5;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
            r4[8] = r5;
            r1 = false;
            r4[9] = r1;
            r1 = null;
            r4[10] = r1;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r15 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[11] = r5;
            r1 = r4[9];
            if (r1) { block = 375; continue; }
            r5 = r4[10];
            if (r5) { block = 390; continue; }
            r5 = r3.default;
            r3 = make25525(r4);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r4[10] = r3;
            block = 390; continue;
          case 375:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 390:
            return r0;
        }
      }
    }, env);
  }

  // F14842 · subscribe
  function make14842(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[11];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25524(scope);
    }, env);
  }

  // F14843 · emit
  function make14843(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[11];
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

  // F14844 · getLocalChatSelection
  function make14844(env) {
    return H.capture(function getLocalChatSelection(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[7];
      r1 = arg1;
      r1 = r3[r1];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[5];
      }
      return r1;
    }, env);
  }

  // F14845 · parseLocalChatSelection
  function make14845(env) {
    return H.capture(function parseLocalChatSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 155; continue; }
            if (!(typeof r3 === "object")) { block = 155; continue; }
            r0 = globalThis;
            r1 = H.globalValue("Array");
            r0 = r1.isArray;
            r0 = Reflect.apply(r0, r1, [r3]);
            if (r0) { block = 155; continue; }
            r0 = r3.channelId;
            r1 = "";
            r2 = r1;
            if (!(typeof r0 === "string")) { block = 65; continue; }
            r2 = r3.channelId;
          case 65:
            r0 = {channelId: null, model: null};
            r0.channelId = r2;
            r2 = r3.model;
            if (!(typeof r2 === "string")) { block = 93; continue; }
            r1 = r3.model;
          case 93:
            r0.model = r1;
            r1 = r3.reasoningEffort;
            if (!(typeof r1 === "string")) { block = 120; continue; }
            r1 = r3.reasoningEffort;
            if (r1) { block = 124; continue; }
          case 120:
            r1 = {};
            block = 143; continue;
          case 124:
            r2 = {reasoningEffort: null};
            r3 = r3.reasoningEffort;
            r2.reasoningEffort = r3;
            r1 = r2;
          case 143:
            r5 = r0;
            r4 = r1;
            r1 = H.spread(r5, r4);
            return r0;
          case 155:
            r0 = env;
            r0 = r0[5];
            return r0;
        }
      }
    }, env);
  }

  // F14846 · ensureLocalChatSelectionLoaded
  function make14846(env) {
    return H.capture(function ensureLocalChatSelectionLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[9];
      if (!(r0)) {
        r1 = r3[10];
        if (!(r1)) {
          r2 = r3[2];
          r4 = r2.default;
          r0 = void 0;
          r2 = make25525(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[10] = r2;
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

  // F14847 · persistSelections
  function make14847(env) {
    return H.capture(function persistSelections() {
      const scope = H.scope(env);
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = env[7];
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      scope[0] = value2;
      const value3 = env[8];
      const get_catch = value3.catch;
      const value4 = make25526(void 0);
      const value5 = Reflect.apply(get_catch, value3, [value4]);
      const get_then = value5.then;
      const value6 = env[2];
      const get_default = value6.default;
      const value7 = make25527(scope);
      const value8 = get_default(value7);
      const value9 = Reflect.apply(get_then, value5, [value8]);
      env[8] = value9;
      return value9;
    }, env);
  }

  // F14848 · setLocalChatSelection
  function make14848(env) {
    return H.capture(function setLocalChatSelection(arg1, arg2) {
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

  // F14849 · _setLocalChatSelection
  function make14849(env) {
    return H.capture(function _setLocalChatSelection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25528(r4);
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

  // F14850 · clearLocalChatSelection
  function make14850(env) {
    return H.capture(function clearLocalChatSelection(arg1) {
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

  // F14851 · _clearLocalChatSelection
  function make14851(env) {
    return H.capture(function _clearLocalChatSelection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25529(r4);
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

  // F14852 · useLocalChatSelection
  function make14852(env) {
    return H.capture(function useLocalChatSelection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r6 = H.scope(env);
      r8 = arg1;
      r6[0] = r8;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[5];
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
        r3 = make25530(r6);
        r6 = make25531(r6);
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

  // F25524
  function make25524(env) {
    return H.capture(function fn25524() {
      const get_p = env.p;
      const value = get_p[11];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25525
  function make25525(env) {
    return H.capture(function fn25525() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33236(scope));
    }, env);
  }

  // F25526
  function make25526(env) {
    return H.capture(function fn25526() {
      return void 0;
    }, env);
  }

  // F25527
  function make25527(env) {
    return H.capture(function fn25527() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33237(scope));
    }, env);
  }

  // F25528
  function make25528(env) {
    return H.capture(function fn25528(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make33238(scope));
    }, env);
  }

  // F25529
  function make25529(env) {
    return H.capture(function fn25529(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33239(scope));
    }, env);
  }

  // F25530 · t0
  function make25530(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3;
      r2 = env.p;
      r1 = env;
      r3 = r1[0];
      r1 = r2[7];
      r1 = r1[r3];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[5];
      }
      return r1;
    }, env);
  }

  // F25531 · t1
  function make25531(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3;
      r2 = env.p;
      r1 = env;
      r3 = r1[0];
      r1 = r2[7];
      r1 = r1[r3];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[5];
      }
      return r1;
    }, env);
  }

  // F33236 · ?anon_0_
  function make33236(env) {
    return H.capture(function fn33236() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 579; continue; }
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
              if (r14 === r7) { block = 545; continue; }
            case 55:
              handler = 497;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 383; continue; }
              if (r5 === r14) { block = 358; continue; }
              if (r4 === r14) { block = 319; continue; }
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 275; continue; }
              r14 = r1[0];
              r14[0] = r0;
              r15 = r14[0];
              if (!r15) { block = 257; continue; }
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r15 = r14[0];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[1] = r15;
              r14 = r14[1];
              if (!r14) { block = 257; continue; }
              r14 = r1[0];
              r15 = r14[1];
              if (!(typeof r15 === "object")) { block = 257; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r14[1];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 257; continue; }
              r14 = r1[0];
              r15 = r1[1];
              r17 = H.globalValue("Object");
              r16 = r17.fromEntries;
              r20 = H.globalValue("Object");
              r19 = r20.entries;
              r18 = r14[1];
              r19 = Reflect.apply(r19, r20, [r18]);
              r18 = r19.map;
              r14 = r14.p;
              r14 = make37143(r14);
              r14 = Reflect.apply(r18, r19, [r14]);
              r14 = Reflect.apply(r16, r17, [r14]);
              r15[7] = r14;
            case 257:
              handler = 497;
              r14 = r1[1];
              r14 = r14[13];
              r14 = Reflect.apply(r14, r11, []);
              r1[3] = r5;
              block = 323; continue;
            case 275:
              handler = 497;
              r1[3] = r13;
              r14 = r1[1];
              r14[9] = r10;
              r14[10] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 310:
              handler = 497;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 319:
              handler = 497;
              r1[3] = r5;
            case 323:
              handler = 497;
              r1[3] = r13;
              r14 = r1[1];
              r14[9] = r10;
              r14[10] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 358:
              handler = 497;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15[9] = r10;
              r15[10] = r9;
              throw r14;
            case 383:
              handler = 497;
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 469; continue; }
              r1[1] = r12;
              r14 = H.scope(r12);
              r1[0] = r14;
              r14[0] = r11;
              r14[1] = r11;
              r1[3] = r4;
              r14 = r12[3];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r12[6];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 469:
              handler = 497;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 488:
              handler = 497;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 497:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 536; continue; }
              if (r5 === r14) { block = 527; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 527:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 536:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 545:
              handler = -1;
              if (r3 === r5) { block = 577; continue; }
              if (r3 === r4) { block = 565; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 565:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 577:
              handler = -1;
              throw r0;
            case 579:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33237 · ?anon_0_
  function make33237(env) {
    return H.capture(function fn33237() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 264; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 227; continue; }
              handler = 216;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 216;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 216;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 216;
              r5 = 1;
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 188; continue; }
              r7 = env.p;
              r8 = r7.p;
              r9 = r8[3];
              r10 = r9.default;
              r9 = r10.setItem;
              r8 = r8[6];
              r7 = r7[0];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 188:
              handler = 216;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 207:
              handler = 216;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 216:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 227:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 262; continue; }
              if (r3 === r4) { block = 250; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 250:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 262:
              handler = -1;
              throw r0;
            case 264:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F33238 · ?anon_0_
  function make33238(env) {
    return H.capture(function fn33238(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 602; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              r5 = 1;
              if (r6 === r7) { block = 568; continue; }
            case 49:
              handler = 540;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r10 === r6) { block = 435; continue; }
              if (r5 === r6) { block = 144; continue; }
              if (r4 === r6) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 89; continue; }
              r1[4] = r10;
              block = 125; continue;
            case 89:
              handler = 540;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 112:
              handler = 540;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 121:
              handler = 540;
              r1[4] = r10;
            case 125:
              handler = 540;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 144:
              handler = 540;
              if (r3 === r5) { block = 426; continue; }
              if (r3 === r4) { block = 407; continue; }
              r6 = r1[2];
              r11 = r1[3];
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[4];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.isLocalChatDeleted;
              r6 = r6[1];
              r6 = Reflect.apply(r11, r8, [r6]);
              if (r6) { block = 388; continue; }
              r6 = r1[2];
              r11 = {channelId: null, model: null};
              r12 = r6[0];
              r12 = r12.channelId;
              r11.channelId = r12;
              r12 = r6[0];
              r12 = r12.model;
              r11.model = r12;
              r6 = r6[0];
              r6 = r6.reasoningEffort;
              if (r6) { block = 258; continue; }
              r13 = {};
              block = 285; continue;
            case 258:
              handler = 540;
              r12 = r1[2];
              r6 = {reasoningEffort: null};
              r12 = r12[0];
              r12 = r12.reasoningEffort;
              r6.reasoningEffort = r12;
              r13 = r6;
            case 285:
              handler = 540;
              r12 = r1[2];
              r6 = r1[3];
              r15 = r11;
              r14 = r13;
              r13 = H.spread(r15, r14);
              r12[2] = r11;
              r11 = {};
              r14 = r6[7];
              r15 = r11;
              r13 = H.spread(r15, r14);
              r13 = r12[1];
              r12 = r12[2];
              H.own(r11, r13, r12, true);
              r6[7] = r11;
              r6 = r6[13];
              r6 = Reflect.apply(r6, r8, []);
              r6 = r1[3];
              r1[4] = r5;
              r6 = r6[15];
              r11 = Reflect.apply(r6, r8, []);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 388:
              handler = 540;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 407:
              handler = 540;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 426:
              handler = 540;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 435:
              handler = 540;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 512; continue; }
              r1[3] = r9;
              r6 = H.scope(null);
              r1[2] = r6;
              r11 = r1[0];
              r6[0] = r11;
              r11 = r1[1];
              r6[1] = r11;
              r6[2] = r8;
              r6 = r9[14];
              r11 = Reflect.apply(r6, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 512:
              handler = 540;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 531:
              handler = 540;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 540:
              handler = -1;
              r6 = caught;
              r11 = r1[4];
              if (r10 === r11) { block = 559; continue; }
              r1[5] = r4;
              block = 49; continue;
            case 559:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 568:
              handler = -1;
              if (r3 === r5) { block = 600; continue; }
              if (r3 === r4) { block = 588; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 588:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 600:
              handler = -1;
              throw r0;
            case 602:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33239 · ?anon_0_
  function make33239(env) {
    return H.capture(function fn33239(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 401; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 364; continue; }
              handler = 353;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 248; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 353;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r9 = {};
              r11 = r7[7];
              r12 = r9;
              r10 = H.spread(r12, r11);
              r8[1] = r9;
              r10 = r8[1];
              r9 = r8[0];
              r9 = delete r10[r9];
              r8 = r8[1];
              r7[7] = r8;
              r9 = r7[13];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[15];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 220:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 239:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 248:
              handler = 353;
              r5 = 1;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 325; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 325:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 344:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 353:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 364:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 387; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 387:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 399:
              handler = -1;
              throw r0;
            case 401:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37143
  function make37143(env) {
    return H.capture(function fn37143(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r3 = H.begin(r5);
            r4 = r5;
            step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
            r4 = r3;
            r1 = void 0;
            r0 = r4 === r1;
            r4 = void 0;
            if (r0) { block = 30; continue; }
            r4 = r6;
          case 30:
            r7 = void 0;
            if (r0) { block = 60; continue; }
            step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
            r6 = r3;
            r2 = r6 === r1;
            r7 = void 0;
            r0 = r2;
            if (r2) { block = 60; continue; }
            r7 = r5;
            r0 = r2;
          case 60:
            if (r0) { block = 66; continue; }
            H.close(r3, false);
          case 66:
            r3 = [];
            r3[0] = r4;
            if (!r7) { block = 226; continue; }
            if (!(typeof r7 === "object")) { block = 226; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r7]);
            if (r4) { block = 226; continue; }
            r4 = r7.channelId;
            r5 = "";
            r6 = r5;
            if (!(typeof r4 === "string")) { block = 136; continue; }
            r6 = r7.channelId;
          case 136:
            r4 = {channelId: null, model: null};
            r4.channelId = r6;
            r6 = r7.model;
            if (!(typeof r6 === "string")) { block = 164; continue; }
            r5 = r7.model;
          case 164:
            r4.model = r5;
            r5 = r7.reasoningEffort;
            if (!(typeof r5 === "string")) { block = 191; continue; }
            r5 = r7.reasoningEffort;
            if (r5) { block = 195; continue; }
          case 191:
            r5 = {};
            block = 214; continue;
          case 195:
            r6 = {reasoningEffort: null};
            r7 = r7.reasoningEffort;
            r6.reasoningEffort = r7;
            r5 = r6;
          case 214:
            r9 = r4;
            r8 = r5;
            r5 = H.spread(r9, r8);
            block = 233; continue;
          case 226:
            r5 = env;
            r4 = r5[5];
          case 233:
            r3[1] = r4;
            return r3;
        }
      }
    }, env);
  }

  return make2117(void 0);
};
