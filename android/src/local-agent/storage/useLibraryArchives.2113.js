// Metro 2113 · useLibraryArchives
module.exports = function(H) {
  // F2114
  function make2114(env) {
    return H.capture(function module2113(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make14817(scope);
      scope[13] = make14818(scope);
      const fn_parseLibraryArchives = make14819(void 0);
      scope[14] = fn_parseLibraryArchives;
      const fn_ensureLibraryLoaded = make14822(scope);
      scope[15] = fn_ensureLibraryLoaded;
      const fn_listLibraryConversations = make14823(scope);
      scope[16] = fn_listLibraryConversations;
      scope[17] = make14824(scope);
      scope[18] = make14826(scope);
      scope[19] = make14828(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_AGENT_LIBRARY_KEY = void 0;
      exports.deleteLibraryConversations = make14827(scope);
      exports.ensureLibraryLoaded = fn_ensureLibraryLoaded;
      exports.getLibraryArchives = make14820(scope);
      exports.listLibraryConversations = fn_listLibraryConversations;
      exports.parseLibraryArchives = fn_parseLibraryArchives;
      exports.setLibraryArchived = make14825(scope);
      exports.useLibraryArchives = make14821(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      exports.LOCAL_AGENT_LIBRARY_KEY = "dsh-local-agent-library";
      scope[5] = "dsh-local-agent-library";
      const value9 = [];
      scope[6] = value9;
      scope[7] = false;
      scope[8] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value10 = Reflect.apply(get_resolve, global_Promise, []);
      scope[9] = value10;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[10] = value12;
      scope[11] = make14829(scope);
      return void 0;
    }, env);
  }

  // F14817 · subscribe
  function make14817(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25504(scope);
    }, env);
  }

  // F14818 · publish
  function make14818(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r0[6] = r1;
              r0 = r0[10];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 49; continue; }
              handler = 42;
              r3 = Reflect.apply(r3, r0, []);
              block = 22; continue;
            case 42:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 49:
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

  // F14819 · parseLibraryArchives
  function make14819(env) {
    return H.capture(function parseLibraryArchives(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r3 = [];
        return r3;
      }
      r3 = H.globalValue("Set");
      r4 = r5.filter;
      r1 = void 0;
      r2 = make25505(r1);
      r8 = Reflect.apply(r4, r5, [r2]);
      r4 = void 0;
      r9 = r4;
      r3 = Reflect.construct(r3, [r8]);
      r2 = [];
      r6 = 0;
      r7 = H.isObject(r3) ? r3 : r4;
      r8 = r2;
      r0 = H.append(r8, r7, r6);
      return r2;
    }, env);
  }

  // F14820 · getLibraryArchives
  function make14820(env) {
    return H.capture(function getLibraryArchives() {
      return env[6];
    }, env);
  }

  // F14821 · useLibraryArchives
  function make14821(env) {
    return H.capture(function useLibraryArchives() {
      const value = env[4];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[12];
      const value3 = env[11];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F14822 · ensureLibraryLoaded
  function make14822(env) {
    return H.capture(function ensureLibraryLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[7];
      if (!(r0)) {
        r1 = r3[8];
        if (!(r1)) {
          r2 = r3[2];
          r4 = r2.default;
          r0 = void 0;
          r2 = make25506(r3);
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

  // F14823 · listLibraryConversations
  function make14823(env) {
    return H.capture(function listLibraryConversations(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r1 = env;
        r5 = r1[6];
      }
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r0;
      r3 = globalThis;
      r3 = H.globalValue("Set");
      r4 = void 0;
      r7 = r4;
      r6 = r5;
      r3 = Reflect.construct(r3, [r6]);
      r3 = H.isObject(r3) ? r3 : r4;
      r1[0] = r3;
      r3 = r2.identities;
      r2 = r3.flatMap;
      r1 = make25507(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14824 · writeArchives
  function make14824(env) {
    return H.capture(function writeArchives(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_catch = value.catch;
      const value2 = make25508(void 0);
      const value3 = Reflect.apply(get_catch, value, [value2]);
      const get_then = value3.then;
      const value4 = env[2];
      const get_default = value4.default;
      const value5 = make25509(scope);
      const value6 = get_default(value5);
      const value7 = Reflect.apply(get_then, value3, [value6]);
      env[9] = value7;
      return value7;
    }, env);
  }

  // F14825 · setLibraryArchived
  function make14825(env) {
    return H.capture(function setLibraryArchived(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F14826 · _setLibraryArchived
  function make14826(env) {
    return H.capture(function _setLibraryArchived() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25510(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F14827 · deleteLibraryConversations
  function make14827(env) {
    return H.capture(function deleteLibraryConversations(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F14828 · _deleteLibraryConversations
  function make14828(env) {
    return H.capture(function _deleteLibraryConversations() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25511(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F14829 · snapshot
  function make14829(env) {
    return H.capture(function snapshot() {
      return env[6];
    }, env);
  }

  // F25504
  function make25504(env) {
    return H.capture(function fn25504() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25505
  function make25505(env) {
    return H.capture(function fn25505(arg1) {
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

  // F25506
  function make25506(env) {
    return H.capture(function fn25506() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33225(scope));
    }, env);
  }

  // F25507
  function make25507(env) {
    return H.capture(function fn25507(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_chats = arg1.chats;
      const get_map = get_chats.map;
      const value = make33226(scope);
      return Reflect.apply(get_map, get_chats, [value]);
    }, env);
  }

  // F25508
  function make25508(env) {
    return H.capture(function fn25508() {
      return void 0;
    }, env);
  }

  // F25509
  function make25509(env) {
    return H.capture(function fn25509() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33227(scope));
    }, env);
  }

  // F25510
  function make25510(env) {
    return H.capture(function fn25510(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33228(scope));
    }, env);
  }

  // F25511
  function make25511(env) {
    return H.capture(function fn25511(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33229(scope));
    }, env);
  }

  // F33225 · ?anon_0_
  function make33225(env) {
    return H.capture(function fn33225() {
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
              if (r0 === r4) { block = 454; continue; }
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
              if (r14 === r7) { block = 420; continue; }
            case 55:
              handler = 372;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 263; continue; }
              if (r5 === r14) { block = 238; continue; }
              if (r4 === r14) { block = 199; continue; }
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 155; continue; }
              r14 = r1[0];
              r14[0] = r0;
              r15 = r14[0];
              if (!r15) { block = 149; continue; }
              r16 = r1[1];
              r15 = r16[13];
              r16 = r16[14];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r14 = r14[0];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r16, r11, [r14]);
              r14 = Reflect.apply(r15, r11, [r14]);
            case 149:
              handler = 372;
              r1[3] = r5;
              block = 203; continue;
            case 155:
              handler = 372;
              r1[3] = r13;
              r14 = r1[1];
              r14[7] = r10;
              r14[8] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 190:
              handler = 372;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 199:
              handler = 372;
              r1[3] = r5;
            case 203:
              handler = 372;
              r1[3] = r13;
              r14 = r1[1];
              r14[7] = r10;
              r14[8] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 238:
              handler = 372;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15[7] = r10;
              r15[8] = r9;
              throw r14;
            case 263:
              handler = 372;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r1[1] = r12;
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r11;
              r1[3] = r4;
              r14 = r12[3];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r12[5];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 344:
              handler = 372;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 363:
              handler = 372;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 372:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 411; continue; }
              if (r5 === r14) { block = 402; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 402:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 411:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 420:
              handler = -1;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 440; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 440:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 452:
              handler = -1;
              throw r0;
            case 454:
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

  // F33226
  function make33226(env) {
    return H.capture(function fn33226(arg1) {
      const value = {identityId: null, chatId: null, title: null, at: null, identityName: "", archived: null};
      const value2 = env[0];
      const get_id = value2.id;
      value.identityId = get_id;
      const get_id2 = arg1.id;
      value.chatId = get_id2;
      const get_title = arg1.title;
      value.title = get_title;
      const get_at = arg1.at;
      value.at = get_at;
      const get_p = env.p;
      const value3 = get_p[0];
      const get_has = value3.has;
      const get_id3 = arg1.id;
      const value4 = Reflect.apply(get_has, value3, [get_id3]);
      value.archived = value4;
      return value;
    }, env);
  }

  // F33227 · ?anon_0_
  function make33227(env) {
    return H.capture(function fn33227() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 345; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 308; continue; }
              handler = 297;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 141; continue; }
              r5 = 1;
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 113; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[13];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 113:
              handler = 297;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 132:
              handler = 297;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 141:
              handler = 297;
              r5 = 1;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 269; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r11 = void 0;
              r8[0] = r11;
              r10 = r7[0];
              r7 = r7.p;
              r9 = r7[6];
              r12 = Reflect.apply(r10, r11, [r9]);
              r8[0] = r12;
              r8 = r7[3];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[5];
              r7 = globalThis;
              r11 = H.globalValue("JSON");
              r7 = r11.stringify;
              r7 = Reflect.apply(r7, r11, [r12]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 269:
              handler = 297;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 288:
              handler = 297;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 297:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 308:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 331; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 331:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 343:
              handler = -1;
              throw r0;
            case 345:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F33228 · ?anon_0_
  function make33228(env) {
    return H.capture(function fn33228(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 430; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 393; continue; }
              handler = 382;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 208; continue; }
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
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 382;
              if (r3 === r5) { block = 199; continue; }
              if (r3 === r4) { block = 180; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[17];
              r8 = void 0;
              r7 = make37130(r7);
              r7 = Reflect.apply(r9, r8, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 180:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 199:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 208:
              handler = 382;
              r5 = 1;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r10 = env.p;
              r1[3] = r10;
              r8 = H.scope(r10);
              r1[2] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r7 = r10[15];
              r11 = void 0;
              r12 = Reflect.apply(r7, r11, []);
              r7 = [];
              r7[0] = r12;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[4];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.ensureLocalAgentConfigLoaded;
              r10 = Reflect.apply(r10, r11, []);
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 354:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 373:
              handler = 382;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 382:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 393:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 416; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 416:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 428:
              handler = -1;
              throw r0;
            case 430:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33229 · ?anon_0_
  function make33229(env) {
    return H.capture(function fn33229(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 917; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 5;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = globalThis;
              r9 = 6;
              r8 = 4;
              if (r15 === r7) { block = 883; continue; }
            case 60:
              handler = 822;
              r2 = r4;
              r1[8] = r4;
              r15 = r1[7];
              if (r13 === r15) { block = 713; continue; }
              if (r5 === r15) { block = 304; continue; }
              if (r4 === r15) { block = 284; continue; }
              if (r7 === r15) { block = 246; continue; }
              if (r8 === r15) { block = 165; continue; }
              if (r14 === r15) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 124; continue; }
              r1[6] = r13;
              block = 488; continue;
            case 124:
              handler = 822;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 147:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 156:
              handler = 822;
              r1[6] = r13;
              block = 488; continue;
            case 165:
              handler = 822;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 207; continue; }
              r15 = r1[3];
              r17 = r15[1];
              r16 = r17.push;
              r15 = r15[3];
              r15 = r15.chatId;
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r5;
              block = 278; continue;
            case 207:
              handler = 822;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 237:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 246:
              handler = 822;
              r15 = r1[3];
              r1[6] = r5;
              r17 = r15[2];
              r16 = r17.push;
              r15 = r15[3];
              r15 = r15.chatId;
              r15 = Reflect.apply(r16, r17, [r15]);
            case 278:
              handler = 822;
              r1[6] = r13;
              block = 360; continue;
            case 284:
              handler = 822;
              r15 = r1[5];
              r6 = r15;
              r1[6] = r13;
              r16 = r1[1];
              H.close(r16, true);
              throw r15;
            case 304:
              handler = 822;
              if (r3 === r5) { block = 704; continue; }
              if (r3 === r4) { block = 685; continue; }
              r15 = r1[3];
              r16 = [];
              r15[1] = r16;
              r16 = [];
              r15[2] = r16;
              r15 = r15[0];
              r1[2] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[2] = r16;
              r1[1] = r15;
            case 360:
              handler = 822;
              r16 = r1[2];
              r15 = r1[1];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[1] = r15;
              if (r15 === r11) { block = 472; continue; }
              r15 = r1[3];
              r15[3] = r16;
              r16 = r1[4];
              r1[6] = r4;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r11, [r16]);
              r17 = r16.deleteLocalAgentChat;
              r16 = r15[3];
              r16 = r16.identityId;
              r15 = r15[3];
              r15 = r15.chatId;
              r16 = Reflect.apply(r17, r11, [r16, r15]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 472:
              handler = 822;
              r15 = r1[3];
              r15 = r15[1];
              r15 = r15.length;
              if (r15) { block = 533; continue; }
            case 488:
              handler = 822;
              r15 = r1[3];
              r16 = {deleted: null, failed: null};
              r17 = r15[1];
              r16.deleted = r17;
              r15 = r15[2];
              r16.failed = r15;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 533:
              handler = 822;
              r16 = r1[3];
              r15 = r1[4];
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[6];
              r15 = Reflect.apply(r17, r11, [r15]);
              r17 = r15.closeLocalAgentChats;
              r19 = r16[0];
              r18 = r19.filter;
              r15 = make37131(r16);
              r19 = Reflect.apply(r18, r19, [r15]);
              r18 = r19.map;
              r15 = make37132(r11);
              r15 = Reflect.apply(r18, r19, [r15]);
              r15 = Reflect.apply(r17, r11, [r15]);
              r18 = H.globalValue("Set");
              r21 = r16[1];
              r17 = void 0;
              r22 = r17;
              r15 = Reflect.construct(r18, [r21]);
              r15 = H.isObject(r15) ? r15 : r17;
              r16[4] = r15;
              r15 = r1[3];
              r16 = r1[4];
              r1[6] = r7;
              r16 = r16[17];
              r15 = make37133(r15);
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 685:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 704:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 713:
              handler = 822;
              if (r3 === r5) { block = 813; continue; }
              if (r3 === r4) { block = 794; continue; }
              r1[4] = r12;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r15[1] = r11;
              r15[2] = r11;
              r15[3] = r11;
              r15[4] = r11;
              r15 = r12[15];
              r16 = Reflect.apply(r15, r11, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 794:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 813:
              handler = 822;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 822:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[5] = r15;
              r15 = r1[6];
              if (r13 === r15) { block = 874; continue; }
              if (r5 === r15) { block = 865; continue; }
              if (r4 === r15) { block = 856; continue; }
              r1[7] = r14;
              block = 60; continue;
            case 856:
              handler = -1;
              r1[7] = r7;
              block = 60; continue;
            case 865:
              handler = -1;
              r1[7] = r4;
              block = 60; continue;
            case 874:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 883:
              handler = -1;
              if (r3 === r5) { block = 915; continue; }
              if (r3 === r4) { block = 903; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 903:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 915:
              handler = -1;
              throw r0;
            case 917:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F37130
  function make37130(env) {
    return H.capture(function fn37130(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r5 = arg1;
              r1 = globalThis;
              r6 = H.globalValue("Set");
              r2 = env.p;
              r7 = r2[16];
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[4];
              r4 = void 0;
              r2 = Reflect.apply(r3, r4, [r2]);
              r2 = r2.localAgentConfig;
              r3 = Reflect.apply(r2, r4, []);
              r2 = [];
              r7 = Reflect.apply(r7, r4, [r3, r2]);
              r3 = r7.map;
              r2 = make38483(r4);
              r10 = Reflect.apply(r3, r7, [r2]);
              r3 = void 0;
              r11 = r3;
              r2 = Reflect.construct(r6, [r10]);
              r2 = H.isObject(r2) ? r2 : r3;
              r0[0] = r2;
              r3 = H.globalValue("Set");
              r2 = r5.filter;
              r1 = make38484(r0);
              r10 = Reflect.apply(r2, r5, [r1]);
              r2 = void 0;
              r11 = r2;
              r1 = Reflect.construct(r3, [r10]);
              r2 = H.isObject(r1) ? r1 : r2;
              r0[1] = r2;
              r3 = make38485(r0);
              r0 = env;
              r5 = r0[0];
              r0 = r5;
              r1 = H.begin(r0);
            case 152:
              handler = -1;
              r5 = r0;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r4) { block = 185; continue; }
              handler = 178;
              r5 = Reflect.apply(r3, r4, [r5]);
              if (r5) { block = 176; continue; }
              block = 152; continue;
            case 176:
              handler = 178;
              block = 152; continue;
            case 178:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 185:
              handler = -1;
              r0 = [];
              r8 = 0;
              r10 = r0;
              r9 = r2;
              r1 = H.append(r10, r9, r8);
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

  // F37131
  function make37131(env) {
    return H.capture(function fn37131(arg1) {
      const value = env[1];
      const get_includes = value.includes;
      const get_chatId = arg1.chatId;
      return Reflect.apply(get_includes, value, [get_chatId]);
    }, env);
  }

  // F37132
  function make37132(env) {
    return H.capture(function fn37132(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F37133
  function make37133(env) {
    return H.capture(function fn37133(arg1) {
      const get_filter = arg1.filter;
      const value = make38486(env);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F38483
  function make38483(env) {
    return H.capture(function fn38483(arg1) {
      return arg1.chatId;
    }, env);
  }

  // F38484
  function make38484(env) {
    return H.capture(function fn38484(arg1) {
      const value = env[0];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F38485 · _loop
  function make38485(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = H.scope(null);
      r3 = arg1;
      r5[0] = r3;
      r4 = env.p.p;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.localAgentConfig;
      r4 = Reflect.apply(r4, r1, []);
      r7 = r4.identities;
      r6 = r7.find;
      r4 = make38994(r5);
      r6 = Reflect.apply(r6, r7, [r4]);
      r2 = null;
      r2 = r6 == r2;
      r4 = void 0;
      if (!(r2)) {
        r7 = r6.chats;
        r6 = r7.some;
        r5 = make38995(r5);
        r4 = Reflect.apply(r6, r7, [r5]);
      }
      if (!(r4)) {
        r0 = 1;
        return r0;
      }
      r5 = env;
      r4 = env.p;
      r4 = r4[1];
      r5 = r5[1];
      if (!(r4)) {
        r6 = r5.delete;
        r4 = r3.chatId;
        r4 = Reflect.apply(r6, r5, [r4]);
      } else {
        r4 = r5.add;
        r3 = r3.chatId;
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F38486
  function make38486(env) {
    return H.capture(function fn38486(arg1) {
      const value = env[4];
      const get_has = value.has;
      const value2 = Reflect.apply(get_has, value, [arg1]);
      return !value2;
    }, env);
  }

  // F38994
  function make38994(env) {
    return H.capture(function fn38994(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_identityId = value.identityId;
      return get_id === get_identityId;
    }, env);
  }

  // F38995
  function make38995(env) {
    return H.capture(function fn38995(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_chatId = value.chatId;
      return get_id === get_chatId;
    }, env);
  }

  return make2114(void 0);
};
