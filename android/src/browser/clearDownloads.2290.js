// Metro 2290 · clearDownloads
module.exports = function(H) {
  // F2291
  function make2291(env) {
    return H.capture(function module2290(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r9 = metroRequire;
      r7 = exports;
      r3 = dependencies;
      r5 = make16089(r4);
      r4[10] = r5;
      r1 = void 0;
      r5 = make16090(r1);
      r4[11] = r5;
      r5 = make16091(r1);
      r4[12] = r5;
      r5 = make16092(r4);
      r4[13] = r5;
      r5 = make16093(r4);
      r4[14] = r5;
      r5 = make16094(r4);
      r4[15] = r5;
      r5 = make16098(r4);
      r4[16] = r5;
      r5 = make16100(r4);
      r4[17] = r5;
      r5 = make16102(r4);
      r4[18] = r5;
      r5 = make16104(r4);
      r4[19] = r5;
      r5 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r7, r8, r6]);
      r7.MAX_BROWSER_DOWNLOADS = r1;
      r6 = make16101(r4);
      r7.clearDownloads = r6;
      r6 = make16103(r4);
      r7.clearFinishedDownloads = r6;
      r6 = make16095(r4);
      r7.listDownloads = r6;
      r6 = make16097(r4);
      r7.recordDownload = r6;
      r6 = make16099(r4);
      r7.removeDownload = r6;
      r6 = make16096(r4);
      r7.subscribeDownloads = r6;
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
      r6 = "dsh.browser.downloads.v1";
      r4[2] = r6;
      r0 = 200;
      r7.MAX_BROWSER_DOWNLOADS = r0;
      r4[3] = r0;
      r0 = 86400000;
      r4[4] = r0;
      r7 = [];
      r4[5] = r7;
      r2 = false;
      r4[6] = r2;
      r2 = null;
      r4[7] = r2;
      r8 = H.globalValue("Promise");
      r7 = r8.resolve;
      r7 = Reflect.apply(r7, r8, []);
      r4[8] = r7;
      r5 = H.globalValue("Set");
      r7 = void 0;
      r15 = r7;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r7;
      r4[9] = r5;
      r5 = r4[7];
      if (!(!(r5 === r2))) {
        r5 = r3.default;
        r3 = r5.getItem;
        r6 = Reflect.apply(r3, r5, [r6]);
        r5 = r6.then;
        r3 = make26568(r4);
        r6 = Reflect.apply(r5, r6, [r3]);
        r5 = r6.catch;
        r3 = make26569(r1);
        r6 = Reflect.apply(r5, r6, [r3]);
        r5 = r6.finally;
        r3 = make26570(r4);
        r3 = Reflect.apply(r5, r6, [r3]);
        r4[7] = r3;
      }
      return r1;
    }, env);
  }

  // F16089 · notify
  function make16089(env) {
    return H.capture(function notify() {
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

  // F16090 · newId
  function make16090(env) {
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
      return Reflect.apply(get_concat, "dl-", [value, "-", value4]);
    }, env);
  }

  // F16091 · isEntry
  function make16091(env) {
    return H.capture(function isEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r5 = r4.id;
          r3 = typeof r5 === "string";
          if (!(!(typeof r5 === "string"))) {
            r5 = r4.id;
            r5 = r5.length;
            r0 = 0;
            r3 = r5 > r0;
          }
          if (r3) {
            r5 = r4.url;
            r3 = typeof r5 === "string";
          }
          if (r3) {
            r6 = r4.url;
            r5 = r6.trim;
            r5 = Reflect.apply(r5, r6, []);
            r5 = r5.length;
            r0 = 0;
            r3 = r5 > r0;
          }
          if (r3) {
            r5 = r4.fileName;
            r3 = typeof r5 === "string";
          }
          if (r3) {
            r6 = r4.status;
            r5 = "started";
            r1 = r6 === r5;
            if (!(r1)) {
              r6 = r4.status;
              r5 = "done";
              r1 = r6 === r5;
            }
            if (!(r1)) {
              r6 = r4.status;
              r5 = "failed";
              r1 = r6 === r5;
            }
            r3 = r1;
          }
          if (r3) {
            r5 = r4.at;
            r3 = typeof r5 === "number";
          }
          if (r3) {
            r5 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r4 = r4.at;
            r3 = Reflect.apply(r5, r6, [r4]);
          }
          return r3;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F16092 · parse
  function make16092(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              handler = 193;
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
              r1 = H.scope(env);
              r6 = H.globalValue("Date");
              r5 = r6.now;
              r5 = Reflect.apply(r5, r6, []);
              r1[0] = r5;
              r4 = H.globalValue("Set");
              r5 = void 0;
              r9 = r5;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r5;
              r1[1] = r4;
              r5 = r3;
              r4 = r5.filter;
              r3 = r0[12];
              r4 = Reflect.apply(r4, r5, [r3]);
              r3 = r4.sort;
              r2 = make26565(r2);
              r4 = Reflect.apply(r3, r4, [r2]);
              r3 = r4.map;
              r2 = make26566(r1);
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.filter;
              r1 = make26567(r1);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.slice;
              r1 = r0[3];
              r0 = 0;
              r0 = Reflect.apply(r2, r3, [r0, r1]);
              return r0;
            case 193:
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

  // F16093 · ensureLoaded
  function make16093(env) {
    return H.capture(function ensureLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = r4[6];
      if (!(r1)) {
        r2 = r4[7];
        r1 = null;
        if (!(!(r2 === r1))) {
          r3 = r4[1];
          r6 = r3.default;
          r5 = r6.getItem;
          r3 = r4[2];
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.then;
          r3 = make26568(r4);
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.catch;
          r0 = void 0;
          r3 = make26569(r0);
          r6 = Reflect.apply(r5, r6, [r3]);
          r5 = r6.finally;
          r3 = make26570(r4);
          r3 = Reflect.apply(r5, r6, [r3]);
          r4[7] = r3;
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

  // F16094 · persist
  function make16094(env) {
    return H.capture(function persist() {
      const value = env[8];
      const get_then = value.then;
      const value2 = make26571(env);
      const value3 = Reflect.apply(get_then, value, [value2]);
      const get_catch = value3.catch;
      const value4 = make26572(void 0);
      const value5 = Reflect.apply(get_catch, value3, [value4]);
      env[8] = value5;
      return value5;
    }, env);
  }

  // F16095 · listDownloads
  function make16095(env) {
    return H.capture(function listDownloads() {
      return env[5];
    }, env);
  }

  // F16096 · subscribeDownloads
  function make16096(env) {
    return H.capture(function subscribeDownloads(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26573(scope);
    }, env);
  }

  // F16097 · recordDownload
  function make16097(env) {
    return H.capture(function recordDownload(arg1) {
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

  // F16098 · _recordDownload
  function make16098(env) {
    return H.capture(function _recordDownload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26574(r4);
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

  // F16099 · removeDownload
  function make16099(env) {
    return H.capture(function removeDownload(arg1) {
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

  // F16100 · _removeDownload
  function make16100(env) {
    return H.capture(function _removeDownload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26575(r4);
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

  // F16101 · clearDownloads
  function make16101(env) {
    return H.capture(function clearDownloads() {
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

  // F16102 · _clearDownloads
  function make16102(env) {
    return H.capture(function _clearDownloads() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26576(r4);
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

  // F16103 · clearFinishedDownloads
  function make16103(env) {
    return H.capture(function clearFinishedDownloads() {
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

  // F16104 · _clearFinishedDownloads
  function make16104(env) {
    return H.capture(function _clearFinishedDownloads() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26577(r4);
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

  // F26565
  function make26565(env) {
    return H.capture(function fn26565(arg1, arg2) {
      const get_at = arg2.at;
      const get_at2 = arg1.at;
      return get_at - get_at2;
    }, env);
  }

  // F26566
  function make26566(env) {
    return H.capture(function fn26566(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r5 = r4.status;
      r3 = "started";
      r2 = r4;
      if (!(!(r5 === r3))) {
        r5 = env;
        r3 = r4.at;
        r5 = r5[0];
        r6 = env.p;
        r1 = r6[4];
        r0 = r5 - r1;
        r2 = r4;
        if (!(!(r3 < r0))) {
          r3 = {};
          r8 = r3;
          r7 = r4;
          r4 = H.spread(r8, r7);
          r4 = "failed";
          H.own(r3, "status", r4);
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F26567
  function make26567(env) {
    return H.capture(function fn26567(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = r1.url;
      r4 = r1.fileName;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "\u0000";
      r1 = "";
      r3 = Reflect.apply(r3, r1, [r5, r2, r4]);
      r1 = env;
      r2 = r1[1];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F26568
  function make26568(env) {
    return H.capture(function fn26568(arg1) {
      const value = env[13];
      const value2 = value(arg1);
      env[5] = value2;
      const value3 = env[10];
      value3();
      return void 0;
    }, env);
  }

  // F26569
  function make26569(env) {
    return H.capture(function fn26569() {
      return void 0;
    }, env);
  }

  // F26570
  function make26570(env) {
    return H.capture(function fn26570() {
      env[6] = true;
      env[7] = null;
      return void 0;
    }, env);
  }

  // F26571
  function make26571(env) {
    return H.capture(function fn26571() {
      const value = env[1];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[2];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value3 = env[5];
      const value4 = Reflect.apply(get_stringify, global_JSON, [value3]);
      return Reflect.apply(get_setItem, get_default, [value2, value4]);
    }, env);
  }

  // F26572
  function make26572(env) {
    return H.capture(function fn26572() {
      return void 0;
    }, env);
  }

  // F26573
  function make26573(env) {
    return H.capture(function fn26573() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26574
  function make26574(env) {
    return H.capture(function fn26574(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33803(scope));
    }, env);
  }

  // F26575
  function make26575(env) {
    return H.capture(function fn26575(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33804(scope));
    }, env);
  }

  // F26576
  function make26576(env) {
    return H.capture(function fn26576() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33805(scope));
    }, env);
  }

  // F26577
  function make26577(env) {
    return H.capture(function fn26577() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33806(scope));
    }, env);
  }

  // F33803 · ?anon_0_
  function make33803(env) {
    return H.capture(function fn33803(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 1005; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 968; continue; }
              handler = 957;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r10 = 0;
              if (r10 === r7) { block = 776; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[1];
              r8 = r7[7];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 101:
              handler = 957;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 957;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 129:
              handler = 957;
              if (r3 === r5) { block = 767; continue; }
              if (r3 === r4) { block = 748; continue; }
              r7 = r1[1];
              r8 = globalThis;
              r9 = H.globalValue("Date");
              r8 = r9.now;
              r8 = Reflect.apply(r8, r9, []);
              r7[2] = r8;
              r8 = r7[0];
              r9 = r8.fileName;
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              r7[3] = r8;
              r8 = {};
              r7[4] = r8;
              r7 = r7[0];
              r7 = r7.localPath;
              if (!(typeof r7 === "string")) { block = 239; continue; }
              r7 = r1[1];
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.localPath;
              r8.localPath = r7;
            case 239:
              handler = 957;
              r7 = r1[1];
              r7 = r7[0];
              r7 = r7.mime;
              if (!(typeof r7 === "string")) { block = 285; continue; }
              r7 = r1[1];
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.mime;
              r8.mime = r7;
            case 285:
              handler = 957;
              r7 = r1[1];
              r7 = r7[0];
              r7 = r7.displayName;
              if (!(typeof r7 === "string")) { block = 331; continue; }
              r7 = r1[1];
              r8 = r7[4];
              r7 = r7[0];
              r7 = r7.displayName;
              r8.displayName = r7;
            case 331:
              handler = 957;
              r7 = r1[1];
              r8 = r1[2];
              r11 = r8[5];
              r9 = r11.filter;
              r8 = make37344(r7);
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[5] = r8;
              r7 = r7[0];
              r8 = r7.status;
              r7 = "started";
              if (r8 === r7) { block = 420; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r11 = r8[5];
              r9 = r11.find;
              r8 = make37345(r7);
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[6] = r8;
              r7 = r7[6];
              if (r7) { block = 597; continue; }
            case 420:
              handler = 957;
              r7 = r1[1];
              r8 = r1[2];
              r11 = {id: null, url: null, fileName: null};
              r13 = r8[11];
              r12 = r7[2];
              r9 = void 0;
              r12 = Reflect.apply(r13, r9, [r12]);
              r11.id = r12;
              r12 = r7[1];
              r11.url = r12;
              r12 = r7[3];
              r11.fileName = r12;
              r15 = r7[4];
              r16 = r11;
              r12 = H.spread(r16, r15);
              r12 = r7[0];
              r12 = r12.status;
              H.own(r11, "status", r12);
              r12 = r7[2];
              H.own(r11, "at", r12);
              r7[8] = r11;
              r11 = r7[8];
              r13 = [];
              r13[0] = r11;
              r15 = r7[5];
              r16 = r13;
              r14 = r5;
              r11 = H.append(r16, r15, r14);
              r12 = r13.slice;
              r11 = r8[3];
              r11 = Reflect.apply(r12, r13, [r10, r11]);
              r8[5] = r11;
              r11 = r8[10];
              r11 = Reflect.apply(r11, r9, []);
              r8 = r8[15];
              r8 = Reflect.apply(r8, r9, []);
              r8 = r7[8];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 597:
              handler = 957;
              r8 = r1[1];
              r7 = r1[2];
              r9 = {};
              r15 = r8[6];
              r16 = r9;
              r11 = H.spread(r16, r15);
              r15 = r8[4];
              r16 = r9;
              r11 = H.spread(r16, r15);
              r11 = r8[0];
              r11 = r11.status;
              H.own(r9, "status", r11);
              r11 = r8[2];
              H.own(r9, "at", r11);
              r8[7] = r9;
              r9 = r8[7];
              r11 = [];
              r11[0] = r9;
              r15 = r8[5];
              r16 = r11;
              r14 = r5;
              r8 = H.append(r16, r15, r14);
              r9 = r11.slice;
              r8 = r7[3];
              r8 = Reflect.apply(r9, r11, [r10, r8]);
              r7[5] = r8;
              r9 = r7[10];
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
            case 748:
              handler = 957;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 767:
              handler = 957;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 776:
              handler = 957;
              r5 = 1;
              if (r3 === r5) { block = 948; continue; }
              if (r3 === r4) { block = 929; continue; }
              r7 = env.p;
              r1[2] = r7;
              r11 = H.scope(null);
              r1[1] = r11;
              r9 = r1[0];
              r11[0] = r9;
              r8 = void 0;
              r11[1] = r8;
              r11[2] = r8;
              r11[3] = r8;
              r11[4] = r8;
              r11[5] = r8;
              r11[6] = r8;
              r11[7] = r8;
              r11[8] = r8;
              r12 = r9.url;
              r9 = r12.trim;
              r9 = Reflect.apply(r9, r12, []);
              r11[1] = r9;
              r9 = r9.length;
              if (r9 === r10) { block = 914; continue; }
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 914:
              handler = 957;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 929:
              handler = 957;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 948:
              handler = 957;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 957:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 968:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1003; continue; }
              if (r3 === r4) { block = 991; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 991:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1003:
              handler = -1;
              throw r0;
            case 1005:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33804 · ?anon_0_
  function make33804(env) {
    return H.capture(function fn33804(arg1) {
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
              r9 = r8[5];
              r8 = r9.some;
              r7 = make37346(r7);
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
              r10 = r7[5];
              r9 = r10.filter;
              r8 = make37347(r8);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[5] = r8;
              r9 = r7[10];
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
              r8 = r7[14];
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

  // F33805 · ?anon_0_
  function make33805(env) {
    return H.capture(function fn33805() {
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
              r7 = r7[5];
              r7 = r7.length;
              if (r7 === r8) { block = 203; continue; }
              r7 = r1[0];
              r8 = [];
              r7[5] = r8;
              r9 = r7[10];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[15];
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
              r8 = r7[14];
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

  // F33806 · ?anon_0_
  function make33806(env) {
    return H.capture(function fn33806() {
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
              if (r0 === r4) { block = 457; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 420; continue; }
              handler = 409;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r9 = 0;
              if (r9 === r7) { block = 308; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[0];
              r8 = r7[1];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 101:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 129:
              handler = 409;
              if (r3 === r5) { block = 299; continue; }
              if (r3 === r4) { block = 280; continue; }
              r7 = r1[0];
              r11 = r1[1];
              r8 = r11[5];
              r8 = r8.length;
              r7[0] = r8;
              r13 = r11[5];
              r12 = r13.filter;
              r8 = void 0;
              r10 = make37348(r8);
              r10 = Reflect.apply(r12, r13, [r10]);
              r11[5] = r10;
              r11 = r7[0];
              r10 = r10.length;
              r10 = r11 - r10;
              r7[1] = r10;
              r7 = r7[1];
              if (r7 === r9) { block = 261; continue; }
              r7 = r1[1];
              r9 = r7[10];
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[15];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 261:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 280:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 299:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 308:
              handler = 409;
              r5 = 1;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r7 = r7[14];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 381:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 400:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 409:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 420:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 443; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 443:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 455:
              handler = -1;
              throw r0;
            case 457:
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

  // F37344
  function make37344(env) {
    return H.capture(function fn37344(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.url;
      r4 = r2[1];
      r0 = r5 !== r4;
      if (!(r0)) {
        r3 = r3.fileName;
        r2 = r2[3];
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F37345
  function make37345(env) {
    return H.capture(function fn37345(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r2 = arg1;
      r5 = r2.url;
      r4 = r3[1];
      r0 = r5 === r4;
      if (r0) {
        r4 = r2.fileName;
        r3 = r3[3];
        r0 = r4 === r3;
      }
      if (r0) {
        r3 = r2.status;
        r2 = "started";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F37346
  function make37346(env) {
    return H.capture(function fn37346(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37347
  function make37347(env) {
    return H.capture(function fn37347(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F37348
  function make37348(env) {
    return H.capture(function fn37348(arg1) {
      const get_status = arg1.status;
      return get_status === "started";
    }, env);
  }

  return make2291(void 0);
};
