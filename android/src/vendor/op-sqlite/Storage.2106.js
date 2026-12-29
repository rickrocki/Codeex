// Metro 2106 · Storage
module.exports = function(H) {
  // F2107
  function make2107(env) {
    return H.capture(function module2106(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.Storage = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[2] = r1;
      r1 = make14728(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "getItem";
      r4 = make14729(r3);
      H.own(r5, r6, r4, false);
      r6 = "getItemSync";
      r4 = make14730(r0);
      H.own(r5, r6, r4, false);
      r6 = "setItem";
      r4 = make14731(r3);
      H.own(r5, r6, r4, false);
      r6 = "setItemSync";
      r4 = make14732(r0);
      H.own(r5, r6, r4, false);
      r6 = "removeItem";
      r4 = make14733(r3);
      H.own(r5, r6, r4, false);
      r6 = "removeItemSync";
      r4 = make14734(r0);
      H.own(r5, r6, r4, false);
      r6 = "clear";
      r4 = make14735(r3);
      H.own(r5, r6, r4, false);
      r6 = "clearSync";
      r4 = make14736(r0);
      H.own(r5, r6, r4, false);
      r6 = "getAllKeys";
      r4 = make14737(r0);
      H.own(r5, r6, r4, false);
      r6 = "delete";
      r4 = make14738(r0);
      H.own(r5, r6, r4, false);
      r4 = "close";
      r3 = make14739(r3);
      H.own(r5, r4, r3, false);
      r4 = "closeSync";
      r3 = make14740(r0);
      H.own(r5, r4, r3, false);
      r2.Storage = r1;
      return r0;
    }, env);
  }

  // F14728 · Storage
  function make14728(env) {
    return H.capture(function Storage(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = new.target;
      r2 = r2.prototype;
      r6 = arg1;
      r7 = r6.name;
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = "__opsqlite_storage.sqlite";
      }
      r3 = env;
      r2 = H.objectOf(r2);
      r11 = {};
      r1 = null;
      r9 = Object.setPrototypeOf({name: 0}, r1);
      r10 = r6;
      r10 = H.spread(r11, r10, r9);
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[2];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.open;
      r5 = {};
      r11 = r5;
      r8 = H.spread(r11, r10);
      H.own(r5, "name", r7);
      r5 = Reflect.apply(r6, r0, [r5]);
      r2.db = r5;
      r5 = r3[2];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.isTurso;
      r5 = Reflect.apply(r5, r0, []);
      if (!(r5)) {
        r7 = r2.db;
        r6 = r7.executeSync;
        r5 = "PRAGMA mmap_size=268435456";
        r5 = Reflect.apply(r6, r7, [r5]);
      }
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.isTurso;
      r3 = Reflect.apply(r3, r0, []);
      r5 = "CREATE TABLE IF NOT EXISTS storage (key TEXT PRIMARY KEY, value TEXT) WITHOUT ROWID";
      if (r3) {
        r5 = "CREATE TABLE IF NOT EXISTS storage (key TEXT PRIMARY KEY, value TEXT)";
      }
      r4 = r2.db;
      r3 = r4.executeSync;
      r3 = Reflect.apply(r3, r4, [r5]);
      return r2;
    }, env);
  }

  // F14729 · getItem
  function make14729(env) {
    return H.capture(function getItem(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25466(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F14730 · getItemSync
  function make14730(env) {
    return H.capture(function getItemSync(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r6 = r3.db;
            r5 = r6.executeSync;
            r4 = [];
            r3 = arg1;
            r4[0] = r3;
            r3 = "SELECT value FROM storage WHERE key = ?";
            r3 = Reflect.apply(r5, r6, [r3, r4]);
            r4 = r3.rows;
            r0 = null;
            r2 = r4 == r0;
            r3 = void 0;
            if (r2) { block = 73; continue; }
            r4 = r4[0];
            r0 = r4 == r0;
            r3 = void 0;
            if (r0) { block = 73; continue; }
            r3 = r4.value;
          case 73:
            if (typeof r3 === "undefined") { block = 89; continue; }
            if (!(typeof r3 === "string")) { block = 91; continue; }
          case 89:
            return r3;
          case 91:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r8 = "Value must be a string or undefined";
            r9 = r4;
            r3 = Reflect.construct(r5, [r8]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F14731 · setItem
  function make14731(env) {
    return H.capture(function setItem(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25467(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F14732 · setItemSync
  function make14732(env) {
    return H.capture(function setItemSync(arg1, arg2) {
      "use strict";
      const get_db = this.db;
      const get_executeSync = get_db.executeSync;
      const value = [];
      value[0] = arg1;
      const get_toString = arg2.toString;
      const value2 = Reflect.apply(get_toString, arg2, []);
      value[1] = value2;
      Reflect.apply(get_executeSync, get_db, ["INSERT OR REPLACE INTO storage (key, value) VALUES (?, ?)", value]);
      return void 0;
    }, env);
  }

  // F14733 · removeItem
  function make14733(env) {
    return H.capture(function removeItem(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25468(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F14734 · removeItemSync
  function make14734(env) {
    return H.capture(function removeItemSync(arg1) {
      "use strict";
      const get_db = this.db;
      const get_executeSync = get_db.executeSync;
      const value = [];
      value[0] = arg1;
      Reflect.apply(get_executeSync, get_db, ["DELETE FROM storage WHERE key = ?", value]);
      return void 0;
    }, env);
  }

  // F14735 · clear
  function make14735(env) {
    return H.capture(function clear() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25469(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F14736 · clearSync
  function make14736(env) {
    return H.capture(function clearSync() {
      "use strict";
      const get_db = this.db;
      const get_executeSync = get_db.executeSync;
      Reflect.apply(get_executeSync, get_db, ["DELETE FROM storage"]);
      return void 0;
    }, env);
  }

  // F14737 · getAllKeys
  function make14737(env) {
    return H.capture(function getAllKeys() {
      "use strict";
      const get_db = this.db;
      const get_executeSync = get_db.executeSync;
      const value = Reflect.apply(get_executeSync, get_db, ["SELECT key FROM storage"]);
      const get_rows = value.rows;
      const get_map = get_rows.map;
      const value2 = make25470(void 0);
      return Reflect.apply(get_map, get_rows, [value2]);
    }, env);
  }

  // F14738 · delete
  function make14738(env) {
    return H.capture(function fn14738() {
      "use strict";
      const get_db = this.db;
      const get_delete = get_db.delete;
      Reflect.apply(get_delete, get_db, []);
      return void 0;
    }, env);
  }

  // F14739 · close
  function make14739(env) {
    return H.capture(function close() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make25471(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F14740 · closeSync
  function make14740(env) {
    return H.capture(function closeSync() {
      "use strict";
      const get_db = this.db;
      const get_close = get_db.close;
      Reflect.apply(get_close, get_db, []);
      return void 0;
    }, env);
  }

  // F25466
  function make25466(env) {
    return H.capture(function fn25466() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33178(scope));
    }, env);
  }

  // F25467
  function make25467(env) {
    return H.capture(function fn25467() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33179(scope));
    }, env);
  }

  // F25468
  function make25468(env) {
    return H.capture(function fn25468() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33180(scope));
    }, env);
  }

  // F25469
  function make25469(env) {
    return H.capture(function fn25469() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33181(scope));
    }, env);
  }

  // F25470
  function make25470(env) {
    return H.capture(function fn25470(arg1) {
      "use strict";
      return arg1.key;
    }, env);
  }

  // F25471
  function make25471(env) {
    return H.capture(function fn25471() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33182(scope));
    }, env);
  }

  // F33178 · ?anon_0_
  function make33178(env) {
    return H.capture(function fn33178() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 405; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 368; continue; }
              handler = 357;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 228; continue; }
              r5 = 1;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 200; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              r5 = r5.rows;
              r5 = r5[0];
              r7 = null;
              r8 = r5 == r7;
              r7 = void 0;
              if (r8) { block = 114; continue; }
              r7 = r5.value;
            case 114:
              handler = 357;
              r5 = r1[0];
              r5[1] = r7;
              r7 = r5[1];
              if (typeof r7 === "undefined") { block = 146; continue; }
              r7 = r5[1];
              if (!(typeof r7 === "string")) { block = 169; continue; }
            case 146:
              handler = 357;
              r7 = r5[1];
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 169:
              handler = 357;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r12 = "Value must be a string or undefined";
              r13 = r7;
              r5 = Reflect.construct(r8, [r12]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 200:
              handler = 357;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 219:
              handler = 357;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 228:
              handler = 357;
              r5 = 1;
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 329; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r8 = r7[1];
              r10 = r8.db;
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "SELECT value FROM storage WHERE key = ?";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 329:
              handler = 357;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 348:
              handler = 357;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 357:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 368:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 391; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 391:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 403:
              handler = -1;
              throw r0;
            case 405:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F33179 · ?anon_0_
  function make33179(env) {
    return H.capture(function fn33179() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 288; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 251; continue; }
              handler = 240;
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
              handler = 240;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 240;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 240;
              r5 = 1;
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 212; continue; }
              r7 = env.p;
              r8 = r7[2];
              r10 = r8.db;
              r9 = r10.execute;
              r11 = r7[0];
              r8 = [];
              r8[0] = r11;
              r11 = r7[1];
              r7 = r11.toString;
              r7 = Reflect.apply(r7, r11, []);
              r8[1] = r7;
              r7 = "INSERT OR REPLACE INTO storage (key, value) VALUES (?, ?)";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 212:
              handler = 240;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 231:
              handler = 240;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 240:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 251:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 274; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 274:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 286:
              handler = -1;
              throw r0;
            case 288:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F33180 · ?anon_0_
  function make33180(env) {
    return H.capture(function fn33180() {
      "use strict";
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
              if (r0 === r4) { block = 271; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 234; continue; }
              handler = 223;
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
              handler = 223;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 223;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 223;
              r5 = 1;
              if (r3 === r5) { block = 214; continue; }
              if (r3 === r4) { block = 195; continue; }
              r7 = env.p;
              r8 = r7[1];
              r10 = r8.db;
              r9 = r10.execute;
              r7 = r7[0];
              r8 = [];
              r8[0] = r7;
              r7 = "DELETE FROM storage WHERE key = ?";
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 195:
              handler = 223;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 214:
              handler = 223;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 223:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 234:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 257; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 257:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 269:
              handler = -1;
              throw r0;
            case 271:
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

  // F33181 · ?anon_0_
  function make33181(env) {
    return H.capture(function fn33181() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 258; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 221; continue; }
              handler = 210;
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
              handler = 210;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 210;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 210;
              r5 = 1;
              if (r3 === r5) { block = 201; continue; }
              if (r3 === r4) { block = 182; continue; }
              r7 = env.p;
              r7 = r7[0];
              r9 = r7.db;
              r8 = r9.execute;
              r7 = "DELETE FROM storage";
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 182:
              handler = 210;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 201:
              handler = 210;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 210:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 221:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 244; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 244:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 256:
              handler = -1;
              throw r0;
            case 258:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33182 · ?anon_0_
  function make33182(env) {
    return H.capture(function fn33182() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 251; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 214; continue; }
              handler = 203;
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
              handler = 203;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 203;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 203;
              r5 = 1;
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 175; continue; }
              r7 = env.p;
              r7 = r7[0];
              r8 = r7.db;
              r7 = r8.closeAsync;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 175:
              handler = 203;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 194:
              handler = 203;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 203:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 214:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 237; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 237:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 249:
              handler = -1;
              throw r0;
            case 251:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2107(void 0);
};
