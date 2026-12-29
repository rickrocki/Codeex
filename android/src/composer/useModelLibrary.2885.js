// Metro 2885 · useModelLibrary
module.exports = function(H) {
  // F2886
  function make2886(env) {
    return H.capture(function module2885(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r7 = metroRequire;
            r6 = exports;
            r5 = dependencies;
            r0 = void 0;
            r3 = make18652(r0);
            r4[9] = r3;
            r2 = make18653(r4);
            r4[10] = r2;
            r2 = make18654(r4);
            r4[11] = r2;
            r8 = make18655(r4);
            r4[12] = r8;
            r9 = make18656(r4);
            r4[13] = r9;
            r2 = make18657(r4);
            r4[14] = r2;
            r2 = make18659(r4);
            r4[15] = r2;
            r2 = make18661(r4);
            r4[16] = r2;
            r2 = globalThis;
            r13 = H.globalValue("Object");
            r12 = r13.defineProperty;
            r11 = "__esModule";
            r10 = {value: true};
            r10 = Reflect.apply(r12, r13, [r6, r11, r10]);
            r6.MODEL_LIBRARY_KEY = r0;
            r6.ensureModelLibraryLoaded = r9;
            r6.getModelLibrary = r8;
            r6.parseModelLibrary = r3;
            r3 = make18660(r4);
            r6.rememberRecentModel = r3;
            r3 = make18651(r0);
            r6.sameModel = r3;
            r3 = make18658(r4);
            r6.toggleFavoriteModel = r3;
            r3 = make18662(r4);
            r6.useModelLibrary = r3;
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
            r5 = "dsh-local-agent-model-library";
            r6.MODEL_LIBRARY_KEY = r5;
            r4[3] = r5;
            r5 = {favorites: null, recent: null};
            r6 = [];
            r5.favorites = r6;
            r6 = [];
            r5.recent = r6;
            r4[4] = r5;
            r1 = null;
            r4[5] = r1;
            r1 = false;
            r4[6] = r1;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
            r4[7] = r5;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r17 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[8] = r5;
            r1 = r4[6];
            if (r1) { block = 410; continue; }
            r5 = r4[5];
            if (r5) { block = 425; continue; }
            r5 = r3.default;
            r3 = make29499(r4);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r4[5] = r3;
            block = 425; continue;
          case 410:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 425:
            return r0;
        }
      }
    }, env);
  }

  // F18651 · sameModel
  function make18651(env) {
    return H.capture(function sameModel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.channelId;
      r4 = r2.channelId;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.model;
        r2 = r2.model;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F18652 · parseModelLibrary
  function make18652(env) {
    return H.capture(function parseModelLibrary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 14; continue; }
            if (typeof r5 === "object") { block = 16; continue; }
          case 14:
            r5 = {};
          case 16:
            r9 = r5.favorites;
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r3 = r6.isArray;
            r3 = Reflect.apply(r3, r6, [r9]);
            r8 = [];
            if (r3) { block = 52; continue; }
            r6 = r8;
            block = 71; continue;
          case 52:
            r7 = r9.reduce;
            r2 = void 0;
            r3 = make29496(r2);
            r6 = Reflect.apply(r7, r9, [r3, r8]);
          case 71:
            r3 = {favorites: null, recent: null};
            r3.favorites = r6;
            r8 = r5.recent;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r8]);
            r7 = [];
            if (r4) { block = 115; continue; }
            r5 = r7;
            block = 134; continue;
          case 115:
            r6 = r8.reduce;
            r2 = void 0;
            r4 = make29496(r2);
            r5 = Reflect.apply(r6, r8, [r4, r7]);
          case 134:
            r4 = r5.slice;
            r0 = 8;
            r1 = 0;
            r4 = Reflect.apply(r4, r5, [r1, r0]);
            r3.recent = r4;
            return r3;
        }
      }
    }, env);
  }

  // F18653 · emit
  function make18653(env) {
    return H.capture(function emit() {
      const value = env[8];
      const get_forEach = value.forEach;
      const value2 = make29497(void 0);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F18654 · subscribe
  function make18654(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[8];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make29498(scope);
    }, env);
  }

  // F18655 · getModelLibrary
  function make18655(env) {
    return H.capture(function getModelLibrary() {
      return env[4];
    }, env);
  }

  // F18656 · ensureModelLibraryLoaded
  function make18656(env) {
    return H.capture(function ensureModelLibraryLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[6];
      if (!(r0)) {
        r1 = r3[5];
        if (!(r1)) {
          r2 = r3[0];
          r4 = r2.default;
          r0 = void 0;
          r2 = make29499(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[5] = r2;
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

  // F18657 · persist
  function make18657(env) {
    return H.capture(function persist() {
      const scope = H.scope(env);
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = env[4];
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      scope[0] = value2;
      const value3 = env[8];
      const get_forEach = value3.forEach;
      const value4 = make29497(void 0);
      Reflect.apply(get_forEach, value3, [value4]);
      const value5 = env[7];
      const get_catch = value5.catch;
      const value6 = make29500(void 0);
      const value7 = Reflect.apply(get_catch, value5, [value6]);
      const get_then = value7.then;
      const value8 = make29501(scope);
      const value9 = Reflect.apply(get_then, value7, [value8]);
      env[7] = value9;
      return value9;
    }, env);
  }

  // F18658 · toggleFavoriteModel
  function make18658(env) {
    return H.capture(function toggleFavoriteModel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F18659 · _toggleFavoriteModel
  function make18659(env) {
    return H.capture(function _toggleFavoriteModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29502(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F18660 · rememberRecentModel
  function make18660(env) {
    return H.capture(function rememberRecentModel(arg1) {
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

  // F18661 · _rememberRecentModel
  function make18661(env) {
    return H.capture(function _rememberRecentModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29503(r4);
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

  // F18662 · useModelLibrary
  function make18662(env) {
    return H.capture(function useModelLibrary() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[11];
      const value3 = env[12];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F29496
  function make29496(env) {
    return H.capture(function fn29496(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r0 = arg1;
      r3 = arg2;
      r1[0] = r3;
      if (r3) {
        r2 = r3.channelId;
        if (!(!(typeof r2 === "string"))) {
          r2 = r3.channelId;
          if (r2) {
            r2 = r3.model;
            if (!(!(typeof r2 === "string"))) {
              r4 = r3.model;
              r2 = r4.trim;
              r2 = Reflect.apply(r2, r4, []);
              if (r2) {
                r2 = r0.some;
                r1 = make35330(r1);
                r1 = Reflect.apply(r2, r0, [r1]);
                if (!(r1)) {
                  r2 = r0.push;
                  r1 = {channelId: null, model: null};
                  r4 = r3.channelId;
                  r1.channelId = r4;
                  r3 = r3.model;
                  r1.model = r3;
                  r1 = Reflect.apply(r2, r0, [r1]);
                }
              }
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F29497
  function make29497(env) {
    return H.capture(function fn29497(arg1) {
      return arg1();
    }, env);
  }

  // F29498
  function make29498(env) {
    return H.capture(function fn29498() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F29499
  function make29499(env) {
    return H.capture(function fn29499() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make35331(scope));
    }, env);
  }

  // F29500
  function make29500(env) {
    return H.capture(function fn29500() {
      return void 0;
    }, env);
  }

  // F29501
  function make29501(env) {
    return H.capture(function fn29501() {
      const get_p = env.p;
      const value = get_p[1];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[3];
      const value3 = env[0];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  // F29502
  function make29502(env) {
    return H.capture(function fn29502(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make35332(scope));
    }, env);
  }

  // F29503
  function make29503(env) {
    return H.capture(function fn29503(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make35333(scope));
    }, env);
  }

  // F35330
  function make35330(env) {
    return H.capture(function fn35330(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r5 = r3.channelId;
      r4 = r2.channelId;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.model;
        r2 = r2.model;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F35331 · ?anon_0_
  function make35331(env) {
    return H.capture(function fn35331() {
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
              if (r0 === r4) { block = 473; continue; }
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
              if (r14 === r7) { block = 439; continue; }
            case 55:
              handler = 391;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 282; continue; }
              if (r5 === r14) { block = 249; continue; }
              if (r4 === r14) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 150; continue; }
              r14 = r1[0];
              r14[0] = r0;
              r15 = r14[0];
              if (!r15) { block = 144; continue; }
              r15 = r1[1];
              r16 = r15[9];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r14 = r14[0];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r16, r11, [r14]);
              r15[4] = r14;
            case 144:
              handler = 391;
              r1[3] = r5;
              block = 206; continue;
            case 150:
              handler = 391;
              r1[3] = r13;
              r14 = r1[1];
              r14[6] = r10;
              r14[5] = r9;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 193:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 202:
              handler = 391;
              r1[3] = r5;
            case 206:
              handler = 391;
              r1[3] = r13;
              r14 = r1[1];
              r14[6] = r10;
              r14[5] = r9;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 249:
              handler = 391;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15[6] = r10;
              r15[5] = r9;
              r15 = r15[10];
              r15 = Reflect.apply(r15, r11, []);
              throw r14;
            case 282:
              handler = 391;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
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
            case 363:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 382:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 391:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 430; continue; }
              if (r5 === r14) { block = 421; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 421:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 430:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 439:
              handler = -1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 459; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 459:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 471:
              handler = -1;
              throw r0;
            case 473:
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

  // F35332 · ?anon_0_
  function make35332(env) {
    return H.capture(function fn35332(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 526; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 489; continue; }
              handler = 478;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r9 = 0;
              if (r9 === r7) { block = 373; continue; }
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
              handler = 478;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 478;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 478;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r7 = r1[2];
              r10 = r1[3];
              r8 = r10[4];
              r12 = r8.favorites;
              r11 = r12.some;
              r8 = make37898(r7);
              r8 = Reflect.apply(r11, r12, [r8]);
              r7[1] = r8;
              r8 = {};
              r14 = r10[4];
              r15 = r8;
              r10 = H.spread(r15, r14);
              r11 = r7[1];
              r7 = r1[2];
              r10 = r1[3];
              if (r11) { block = 269; continue; }
              r1[1] = r9;
              r9 = r10[4];
              r14 = r9.favorites;
              r9 = [];
              r13 = r1[1];
              r15 = r9;
              r11 = H.append(r15, r14, r13);
              r1[1] = r11;
              r12 = {};
              r14 = r7[0];
              r15 = r12;
              r11 = H.spread(r15, r14);
              r11 = r1[1];
              H.own(r9, r11, r12, true);
              r11 = r1[1];
              r11 = r11 + r5;
              r1[1] = r11;
              block = 294; continue;
            case 269:
              handler = 478;
              r10 = r10[4];
              r11 = r10.favorites;
              r10 = r11.filter;
              r7 = make37899(r7);
              r9 = Reflect.apply(r10, r11, [r7]);
            case 294:
              handler = 478;
              r7 = r1[3];
              H.own(r8, "favorites", r9);
              r7[4] = r8;
              r8 = r7[14];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 345:
              handler = 478;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 478;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 373:
              handler = 478;
              r5 = 1;
              if (r3 === r5) { block = 469; continue; }
              if (r3 === r4) { block = 450; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r7 = r7[13];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 450:
              handler = 478;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 469:
              handler = 478;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 478:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 489:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 524; continue; }
              if (r3 === r4) { block = 512; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 512:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 524:
              handler = -1;
              throw r0;
            case 526:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F35333 · ?anon_0_
  function make35333(env) {
    return H.capture(function fn35333(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 471; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 434; continue; }
              handler = 423;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r12 = 0;
              if (r12 === r7) { block = 322; continue; }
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
              handler = 423;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 423;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 423;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 294; continue; }
              r9 = r1[2];
              r7 = r1[3];
              r8 = {};
              r15 = r7[4];
              r16 = r8;
              r10 = H.spread(r16, r15);
              r1[1] = r12;
              r10 = {};
              r15 = r9[0];
              r16 = r10;
              r11 = H.spread(r16, r15);
              r11 = [];
              r11[0] = r10;
              r10 = r1[1];
              r10 = r10 + r5;
              r1[1] = r10;
              r10 = r7[4];
              r13 = r10.recent;
              r10 = r13.filter;
              r9 = make37900(r9);
              r15 = Reflect.apply(r10, r13, [r9]);
              r14 = r1[1];
              r16 = r11;
              r9 = H.append(r16, r15, r14);
              r1[1] = r9;
              r10 = r11.slice;
              r9 = 8;
              r9 = Reflect.apply(r10, r11, [r12, r9]);
              H.own(r8, "recent", r9);
              r7[4] = r8;
              r8 = r7[14];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 294:
              handler = 423;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 313:
              handler = 423;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 322:
              handler = 423;
              r5 = 1;
              if (r3 === r5) { block = 414; continue; }
              if (r3 === r4) { block = 395; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r7[13];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 395:
              handler = 423;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 414:
              handler = 423;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 423:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 434:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 469; continue; }
              if (r3 === r4) { block = 457; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 457:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 469:
              handler = -1;
              throw r0;
            case 471:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F37898
  function make37898(env) {
    return H.capture(function fn37898(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r5 = r3.channelId;
      r4 = r2.channelId;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.model;
        r2 = r2.model;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F37899
  function make37899(env) {
    return H.capture(function fn37899(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r5 = r3.channelId;
      r4 = r2.channelId;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.model;
        r2 = r2.model;
        r0 = r3 === r2;
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  // F37900
  function make37900(env) {
    return H.capture(function fn37900(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r5 = r3.channelId;
      r4 = r2.channelId;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.model;
        r2 = r2.model;
        r0 = r3 === r2;
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  return make2886(void 0);
};
