// Metro 2278 · addBookmark
module.exports = function(H) {
  // F2279
  function make2279(env) {
    return H.capture(function module2278(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r9 = metroRequire;
      r7 = exports;
      r3 = dependencies;
      r5 = make16027(r4);
      r4[9] = r5;
      r1 = void 0;
      r5 = make16028(r1);
      r4[10] = r5;
      r5 = make16029(r1);
      r4[11] = r5;
      r5 = make16030(r4);
      r4[12] = r5;
      r5 = make16031(r4);
      r4[13] = r5;
      r5 = make16032(r4);
      r4[14] = r5;
      r5 = make16037(r4);
      r4[15] = r5;
      r5 = make16039(r4);
      r4[16] = r5;
      r5 = make16041(r4);
      r4[17] = r5;
      r5 = make16043(r4);
      r4[18] = r5;
      r5 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r7, r8, r6]);
      r7.MAX_BROWSER_BOOKMARKS = r1;
      r6 = make16036(r4);
      r7.addBookmark = r6;
      r6 = make16042(r4);
      r7.clearBookmarks = r6;
      r6 = make16035(r4);
      r7.isBookmarked = r6;
      r6 = make16033(r4);
      r7.listBookmarks = r6;
      r6 = make16038(r4);
      r7.removeBookmark = r6;
      r6 = make16040(r4);
      r7.renameBookmark = r6;
      r6 = make16034(r4);
      r7.subscribeBookmarks = r6;
      r6 = r3[0];
      r10 = Reflect.apply(r9, r1, [r6]);
      r8 = r10.default;
      r6 = r3[1];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = Reflect.apply(r8, r10, [r6]);
      r4[0] = r6;
      r6 = r3[0];
      r8 = Reflect.apply(r9, r1, [r6]);
      r6 = r8.default;
      r3 = r3[2];
      r3 = Reflect.apply(r9, r1, [r3]);
      r3 = Reflect.apply(r6, r8, [r3]);
      r4[1] = r3;
      r6 = "dsh.browser.bookmarks.v1";
      r4[2] = r6;
      r0 = 500;
      r7.MAX_BROWSER_BOOKMARKS = r0;
      r4[3] = r0;
      r7 = [];
      r4[4] = r7;
      r2 = false;
      r4[5] = r2;
      r2 = null;
      r4[6] = r2;
      r8 = H.globalValue("Promise");
      r7 = r8.resolve;
      r7 = Reflect.apply(r7, r8, []);
      r4[7] = r7;
      r5 = H.globalValue("Set");
      r7 = void 0;
      r15 = r7;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r7;
      r4[8] = r5;
      r5 = r4[6];
      if (!(!(r5 === r2))) {
        r5 = r3.default;
        r3 = r5.getItem;
        r6 = Reflect.apply(r3, r5, [r6]);
        r5 = r6.then;
        r3 = make26478(r4);
        r6 = Reflect.apply(r5, r6, [r3]);
        r5 = r6.catch;
        r3 = make26479(r1);
        r6 = Reflect.apply(r5, r6, [r3]);
        r5 = r6.finally;
        r3 = make26480(r4);
        r3 = Reflect.apply(r5, r6, [r3]);
        r4[6] = r3;
      }
      return r1;
    }, env);
  }

  // F16027 · notify
  function make16027(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[8];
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

  // F16028 · newId
  function make16028(env) {
    return H.capture(function newId(arg1) {
      const get_toString = arg1.toString;
      const value = Reflect.apply(get_toString, arg1, [36]);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value2 = Reflect.apply(get_random, global_Math, []);
      const get_toString2 = value2.toString;
      const value3 = Reflect.apply(get_toString2, value2, [36]);
      const get_slice = value3.slice;
      const value4 = Reflect.apply(get_slice, value3, [2, 8]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "bm-", [value, "-", value4]);
    }, env);
  }

  // F16029 · isBookmark
  function make16029(env) {
    return H.capture(function isBookmark(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r4 = r3.id;
          r2 = typeof r4 === "string";
          if (!(!(typeof r4 === "string"))) {
            r4 = r3.id;
            r4 = r4.length;
            r0 = 0;
            r2 = r4 > r0;
          }
          if (r2) {
            r4 = r3.url;
            r2 = typeof r4 === "string";
          }
          if (r2) {
            r5 = r3.url;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            r4 = r4.length;
            r0 = 0;
            r2 = r4 > r0;
          }
          if (r2) {
            r4 = r3.title;
            r2 = typeof r4 === "string";
          }
          if (r2) {
            r4 = r3.addedAt;
            r2 = typeof r4 === "number";
          }
          if (r2) {
            r4 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r3 = r3.addedAt;
            r2 = Reflect.apply(r4, r5, [r3]);
          }
          return r2;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F16030 · parse
  function make16030(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r2 = void 0;
              r3 = void 0;
              if (r5) { block = 16; continue; }
              r0 = [];
              return r0;
            case 16:
              handler = 192;
              r4 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r3 = Reflect.apply(r0, r1, [r5]);
              handler = -1;
              r5 = H.globalValue("Array");
              r1 = r5.isArray;
              r0 = r3;
              r0 = Reflect.apply(r1, r5, [r0]);
              if (r0) { block = 62; continue; }
              r0 = [];
              return r0;
            case 62:
              handler = -1;
              r0 = env;
              r1 = H.scope(null);
              r4 = H.globalValue("Set");
              r5 = void 0;
              r8 = r5;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r5;
              r1[0] = r4;
              r5 = r3;
              r4 = r5.filter;
              r3 = r0[11];
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.map;
              r3 = make26474(r2);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.filter;
              r3 = make26475(r2);
              r4 = Reflect.apply(r4, r5, [r3]);
              r3 = r4.sort;
              r2 = make26476(r2);
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.filter;
              r1 = make26477(r1);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.slice;
              r1 = r0[3];
              r0 = 0;
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              return r0;
            case 192:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F16031 · ensureLoaded
  function make16031(env) {
    return H.capture(function ensureLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = r4[5];
      if (!(r1)) {
        r2 = r4[6];
        r1 = null;
        if (!(!(r2 === r1))) {
          r3 = r4[1];
          r6 = r3.default;
          r5 = r6.getItem;
          r3 = r4[2];
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.then;
          r3 = make26478(r4);
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.catch;
          r0 = void 0;
          r3 = make26479(r0);
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.finally;
          r3 = make26480(r4);
          r3 = Reflect.apply(r5, r6, [r3]);
          r4[6] = r3;
          r2 = r3;
        }
        if (!(!(r2 == r1))) {
          r3 = globalThis;
          r4 = H.globalValue("Promise");
          r3 = r4.resolve;
          r2 = Reflect.apply(r3, r4, []);
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r2 = Reflect.apply(r2, r3, []);
      return r2;
    }, env);
  }

  // F16032 · persist
  function make16032(env) {
    return H.capture(function persist() {
      const value = env[7];
      const get_then = value.then;
      const value2 = make26481(env);
      const value3 = Reflect.apply(get_then, value, [value2]);
      const get_catch = value3.catch;
      const value4 = make26482(void 0);
      const value5 = Reflect.apply(get_catch, value3, [value4]);
      env[7] = value5;
      return value5;
    }, env);
  }

  // F16033 · listBookmarks
  function make16033(env) {
    return H.capture(function listBookmarks() {
      return env[4];
    }, env);
  }

  // F16034 · subscribeBookmarks
  function make16034(env) {
    return H.capture(function subscribeBookmarks(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[8];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26483(scope);
    }, env);
  }

  // F16035 · isBookmarked
  function make16035(env) {
    return H.capture(function isBookmarked(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(null);
      r3 = arg1;
      r1 = r3.trim;
      r1 = Reflect.apply(r1, r3, []);
      r2[0] = r1;
      r1 = r1.length;
      r0 = 0;
      r1 = r1 > r0;
      if (r1) {
        r3 = env;
        r4 = r3[4];
        r3 = r4.some;
        r2 = make26484(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F16036 · addBookmark
  function make16036(env) {
    return H.capture(function addBookmark(arg1, arg2) {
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

  // F16037 · _addBookmark
  function make16037(env) {
    return H.capture(function _addBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26485(r4);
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

  // F16038 · removeBookmark
  function make16038(env) {
    return H.capture(function removeBookmark(arg1) {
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

  // F16039 · _removeBookmark
  function make16039(env) {
    return H.capture(function _removeBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26486(r4);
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

  // F16040 · renameBookmark
  function make16040(env) {
    return H.capture(function renameBookmark(arg1, arg2) {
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

  // F16041 · _renameBookmark
  function make16041(env) {
    return H.capture(function _renameBookmark() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26487(r4);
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

  // F16042 · clearBookmarks
  function make16042(env) {
    return H.capture(function clearBookmarks() {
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

  // F16043 · _clearBookmarks
  function make16043(env) {
    return H.capture(function _clearBookmarks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26488(r4);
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

  // F26474
  function make26474(env) {
    return H.capture(function fn26474(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_url = arg1.url;
      const get_trim = get_url.trim;
      const value2 = Reflect.apply(get_trim, get_url, []);
      H.own(value, "url", value2);
      const get_title = arg1.title;
      const get_trim2 = get_title.trim;
      const value3 = Reflect.apply(get_trim2, get_title, []);
      H.own(value, "title", value3);
      return value;
    }, env);
  }

  // F26475
  function make26475(env) {
    return H.capture(function fn26475(arg1) {
      const get_url = arg1.url;
      const get_length = get_url.length;
      return get_length > 0;
    }, env);
  }

  // F26476
  function make26476(env) {
    return H.capture(function fn26476(arg1, arg2) {
      const get_addedAt = arg2.addedAt;
      const get_addedAt2 = arg1.addedAt;
      return get_addedAt - get_addedAt2;
    }, env);
  }

  // F26477
  function make26477(env) {
    return H.capture(function fn26477(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = env;
      r3 = r2[0];
      r4 = r3.has;
      r2 = r1.url;
      r2 = Reflect.apply(r4, r3, [r2]);
      if (!(r2)) {
        r2 = r3.add;
        r1 = r1.url;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F26478
  function make26478(env) {
    return H.capture(function fn26478(arg1) {
      const value = env[12];
      const value2 = value(arg1);
      env[4] = value2;
      const value3 = env[9];
      value3();
      return void 0;
    }, env);
  }

  // F26479
  function make26479(env) {
    return H.capture(function fn26479() {
      return void 0;
    }, env);
  }

  // F26480
  function make26480(env) {
    return H.capture(function fn26480() {
      env[5] = true;
      env[6] = null;
      return void 0;
    }, env);
  }

  // F26481
  function make26481(env) {
    return H.capture(function fn26481() {
      const value = env[1];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[2];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value3 = env[4];
      const value4 = Reflect.apply(get_stringify, global_JSON, [value3]);
      return Reflect.apply(get_setItem, get_default, [value2, value4]);
    }, env);
  }

  // F26482
  function make26482(env) {
    return H.capture(function fn26482() {
      return void 0;
    }, env);
  }

  // F26483
  function make26483(env) {
    return H.capture(function fn26483() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26484
  function make26484(env) {
    return H.capture(function fn26484(arg1) {
      const get_url = arg1.url;
      const value = env[0];
      return get_url === value;
    }, env);
  }

  // F26485
  function make26485(env) {
    return H.capture(function fn26485(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33755(scope));
    }, env);
  }

  // F26486
  function make26486(env) {
    return H.capture(function fn26486(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33756(scope));
    }, env);
  }

  // F26487
  function make26487(env) {
    return H.capture(function fn26487(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33757(scope));
    }, env);
  }

  // F26488
  function make26488(env) {
    return H.capture(function fn26488() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33758(scope));
    }, env);
  }

  // F33755 · ?anon_0_
  function make33755(env) {
    return H.capture(function fn33755(arg1, arg2) {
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
              if (r0 === r4) { block = 705; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 668; continue; }
              handler = 657;
              r2 = r4;
              r1[5] = r4;
              r5 = r1[4];
              r12 = 0;
              if (r12 === r5) { block = 476; continue; }
              r10 = 1;
              if (r3 === r10) { block = 467; continue; }
              if (r3 === r4) { block = 448; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r9 = r7[4];
              r8 = r9.find;
              r7 = make37335(r5);
              r7 = Reflect.apply(r8, r9, [r7]);
              r5[2] = r7;
              r7 = r5[2];
              r5 = r1[2];
              if (r7) { block = 287; continue; }
              r7 = r1[3];
              r8 = globalThis;
              r9 = H.globalValue("Date");
              r8 = r9.now;
              r8 = Reflect.apply(r8, r9, []);
              r5[4] = r8;
              r9 = {id: null, url: null, title: null, addedAt: null};
              r13 = r7[10];
              r11 = r5[4];
              r8 = void 0;
              r11 = Reflect.apply(r13, r8, [r11]);
              r9.id = r11;
              r11 = r5[0];
              r9.url = r11;
              r11 = r5[1];
              r9.title = r11;
              r11 = r5[4];
              r9.addedAt = r11;
              r5[5] = r9;
              r9 = r5[5];
              r11 = [];
              r11[0] = r9;
              r15 = r7[4];
              r16 = r11;
              r14 = r10;
              r9 = H.append(r16, r15, r14);
              r10 = r11.slice;
              r9 = r7[3];
              r9 = Reflect.apply(r10, r11, [r12, r9]);
              r7[4] = r9;
              r9 = r7[9];
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r8 = r5[5];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 287:
              handler = 657;
              r5 = r5[2];
              r5 = r5.title;
              r5 = r5.length;
              if (r5 > r12) { block = 421; continue; }
              r5 = r1[2];
              r5 = r5[1];
              r5 = r5.length;
              if (r5 === r12) { block = 421; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r8 = {};
              r15 = r5[2];
              r16 = r8;
              r9 = H.spread(r16, r15);
              r9 = r5[1];
              H.own(r8, "title", r9);
              r5[3] = r8;
              r10 = r7[4];
              r9 = r10.map;
              r8 = make37336(r5);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[4] = r8;
              r9 = r7[9];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r7 = r5[3];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 421:
              handler = 657;
              r5 = r1[2];
              r7 = r5[2];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 448:
              handler = 657;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 467:
              handler = 657;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 476:
              handler = 657;
              r5 = 1;
              if (r3 === r5) { block = 648; continue; }
              if (r3 === r4) { block = 629; continue; }
              r7 = env.p;
              r1[3] = r7;
              r10 = H.scope(null);
              r1[2] = r10;
              r13 = r1[0];
              r11 = r1[1];
              r8 = void 0;
              r10[0] = r8;
              r10[1] = r8;
              r10[2] = r8;
              r10[3] = r8;
              r10[4] = r8;
              r10[5] = r8;
              r9 = r13.trim;
              r9 = Reflect.apply(r9, r13, []);
              r10[0] = r9;
              r9 = r9.length;
              if (r9 === r12) { block = 614; continue; }
              r9 = r11.trim;
              r9 = Reflect.apply(r9, r11, []);
              r10[1] = r9;
              r7 = r7[13];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 614:
              handler = 657;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 629:
              handler = 657;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 648:
              handler = 657;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 657:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 668:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 703; continue; }
              if (r3 === r4) { block = 691; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 691:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 703:
              handler = -1;
              throw r0;
            case 705:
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

  // F33756 · ?anon_0_
  function make33756(env) {
    return H.capture(function fn33756(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 437; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 400; continue; }
              handler = 389;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 288; continue; }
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
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 389;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[4];
              r8 = r9.some;
              r7 = make37337(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 184; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 184:
              handler = 389;
              r8 = r1[1];
              r7 = r1[2];
              r10 = r7[4];
              r9 = r10.filter;
              r8 = make37338(r8);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[4] = r8;
              r9 = r7[9];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 260:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 279:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 288:
              handler = 389;
              r5 = 1;
              if (r3 === r5) { block = 380; continue; }
              if (r3 === r4) { block = 361; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r7[13];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 361:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 380:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 389:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 400:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 435; continue; }
              if (r3 === r4) { block = 423; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 423:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 435:
              handler = -1;
              throw r0;
            case 437:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33757 · ?anon_0_
  function make33757(env) {
    return H.capture(function fn33757(arg1, arg2) {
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
              if (r0 === r4) { block = 518; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 481; continue; }
              handler = 470;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r10 = 0;
              if (r10 === r7) { block = 313; continue; }
              r5 = 1;
              if (r5 === r7) { block = 117; continue; }
              if (r3 === r5) { block = 108; continue; }
              if (r3 === r4) { block = 89; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 89:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 108:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 117:
              handler = 470;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 285; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r11 = r8[4];
              r9 = r11.find;
              r8 = make37339(r7);
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[2] = r8;
              r7 = r7[2];
              if (!r7) { block = 266; continue; }
              r7 = r1[2];
              r8 = r7[2];
              r8 = r8.title;
              r7 = r7[1];
              if (r8 === r7) { block = 266; continue; }
              r8 = r1[2];
              r7 = r1[3];
              r11 = r7[4];
              r9 = r11.map;
              r8 = make37340(r8);
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[4] = r8;
              r9 = r7[9];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 266:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 285:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 304:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 313:
              handler = 470;
              r5 = 1;
              if (r3 === r5) { block = 461; continue; }
              if (r3 === r4) { block = 442; continue; }
              r7 = env.p;
              r1[3] = r7;
              r11 = H.scope(null);
              r1[2] = r11;
              r8 = r1[0];
              r11[0] = r8;
              r12 = r1[1];
              r8 = void 0;
              r11[1] = r8;
              r11[2] = r8;
              r9 = r12.trim;
              r9 = Reflect.apply(r9, r12, []);
              r11[1] = r9;
              r9 = r9.length;
              if (r9 === r10) { block = 423; continue; }
              r7 = r7[13];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 423:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 442:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 461:
              handler = 470;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 470:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 481:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 516; continue; }
              if (r3 === r4) { block = 504; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 504:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 516:
              handler = -1;
              throw r0;
            case 518:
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

  // F33758 · ?anon_0_
  function make33758(env) {
    return H.capture(function fn33758() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 381; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 344; continue; }
              handler = 333;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r8 = 0;
              if (r8 === r7) { block = 250; continue; }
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
              handler = 333;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 333;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 333;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 222; continue; }
              r7 = r1[0];
              r7 = r7[4];
              r7 = r7.length;
              if (r7 === r8) { block = 203; continue; }
              r7 = r1[0];
              r8 = [];
              r7[4] = r8;
              r9 = r7[9];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 203:
              handler = 333;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 222:
              handler = 333;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 241:
              handler = 333;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 250:
              handler = 333;
              r5 = 1;
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 305; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7[13];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 305:
              handler = 333;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 324:
              handler = 333;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 333:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 344:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 367; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 367:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 379:
              handler = -1;
              throw r0;
            case 381:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F37335
  function make37335(env) {
    return H.capture(function fn37335(arg1) {
      const get_url = arg1.url;
      const value = env[0];
      return get_url === value;
    }, env);
  }

  // F37336
  function make37336(env) {
    return H.capture(function fn37336(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r0 = arg1;
      r3 = r0.id;
      r2 = r1[2];
      r2 = r2.id;
      if (!(!(r3 === r2))) {
        r0 = r1[3];
      }
      return r0;
    }, env);
  }

  // F37337
  function make37337(env) {
    return H.capture(function fn37337(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37338
  function make37338(env) {
    return H.capture(function fn37338(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F37339
  function make37339(env) {
    return H.capture(function fn37339(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37340
  function make37340(env) {
    return H.capture(function fn37340(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "title", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2279(void 0);
};
