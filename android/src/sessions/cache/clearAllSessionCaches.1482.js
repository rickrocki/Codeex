// Metro 1482 · clearAllSessionCaches
module.exports = function(H) {
  // F1483
  function make1483(env) {
    return H.capture(function module1482(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10612(scope);
      scope[6] = make10613(void 0);
      scope[7] = make10614(void 0);
      scope[8] = make10615(scope);
      scope[9] = make10617(scope);
      scope[10] = make10619(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearAllSessionCaches = make10622(scope);
      exports.clearSessionCache = make10620(scope);
      exports.loadSessionCache = make10616(scope);
      exports.saveSessionCache = make10618(scope);
      exports.sessionCacheBytes = make10621(scope);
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
      scope[4] = 1;
      scope[11] = "@dsh/session-cache/v1/";
      return void 0;
    }, env);
  }

  // F10612 · cacheKey
  function make10612(env) {
    return H.capture(function cacheKey(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const value5 = get_identitySegment(arg1);
      return "@dsh/session-cache/v1/" + value5;
    }, env);
  }

  // F10613 · isSessionSummary
  function make10613(env) {
    return H.capture(function isSessionSummary(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r4 = r3.sessionId;
          r0 = typeof r4 === "string";
          if (!(!(typeof r4 === "string"))) {
            r4 = r3.title;
            r0 = typeof r4 === "string";
          }
          if (r0) {
            r4 = r3.running;
            r0 = typeof r4 === "boolean";
          }
          if (r0) {
            r4 = r3.blank;
            r0 = typeof r4 === "boolean";
          }
          if (r0) {
            r4 = r3.cwd;
            r1 = null;
            r1 = r4 === r1;
            if (!(r1)) {
              r4 = r3.cwd;
              r1 = typeof r4 === "string";
            }
            r0 = r1;
          }
          if (r0) {
            r4 = r3.updatedAt;
            r0 = typeof r4 === "number";
          }
          if (r0) {
            r4 = r3.lastMessage;
            r1 = null;
            r1 = r4 === r1;
            if (!(r1)) {
              r4 = r3.lastMessage;
              r1 = typeof r4 === "object";
            }
            r0 = r1;
          }
          if (r0) {
            r4 = r3.origin;
            r1 = void 0;
            r1 = r4 === r1;
            if (!(r1)) {
              r5 = r3.origin;
              r4 = "subagent";
              r1 = r5 === r4;
            }
            r0 = r1;
          }
          if (r0) {
            r4 = r3.parentSessionId;
            r1 = void 0;
            r1 = r4 === r1;
            if (!(r1)) {
              r3 = r3.parentSessionId;
              r1 = typeof r3 === "string";
            }
            r0 = r1;
          }
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F10614 · isWorkspace
  function make10614(env) {
    return H.capture(function isWorkspace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r3 = r2.workspaceId;
          r1 = typeof r3 === "string";
          if (!(!(typeof r3 === "string"))) {
            r3 = r2.path;
            r1 = typeof r3 === "string";
          }
          if (r1) {
            r3 = r2.title;
            r1 = typeof r3 === "string";
          }
          if (r1) {
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r3 = r2.sessionIds;
            r1 = Reflect.apply(r4, r5, [r3]);
          }
          if (r1) {
            r3 = r2.createdAt;
            r1 = typeof r3 === "string";
          }
          if (r1) {
            r2 = r2.updatedAt;
            r1 = typeof r2 === "string";
          }
          return r1;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F10615 · parseSnapshot
  function make10615(env) {
    return H.capture(function parseSnapshot(arg1) {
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
              if (r5) { block = 12; continue; }
              r0 = null;
              return r0;
            case 12:
              handler = 271;
              r4 = env;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r1 = r3.parse;
              r1 = Reflect.apply(r1, r3, [r5]);
              r2 = r1;
              r3 = r1.version;
              r1 = r4[4];
              if (!(r3 === r1)) { block = 267; continue; }
              r5 = H.globalValue("Array");
              r3 = r5.isArray;
              r1 = r2;
              r1 = r1.items;
              r1 = Reflect.apply(r3, r5, [r1]);
              if (!r1) { block = 267; continue; }
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r0 = r2;
              r0 = r0.workspaces;
              r0 = Reflect.apply(r1, r3, [r0]);
              if (!r0) { block = 267; continue; }
              r0 = r2;
              r0 = r0.savedAt;
              r3 = 0;
              if (!(typeof r0 === "number")) { block = 141; continue; }
              r0 = r2;
              r3 = r0.savedAt;
            case 141:
              handler = 271;
              r0 = {savedAt: null, items: null, workspaces: null, generatedAt: null, revision: null};
              r0.savedAt = r3;
              r3 = r2;
              r7 = r3.items;
              r6 = r7.filter;
              r5 = r4[6];
              r5 = Reflect.apply(r6, r7, [r5]);
              r0.items = r5;
              r6 = r3.workspaces;
              r5 = r6.filter;
              r4 = r4[7];
              r4 = Reflect.apply(r5, r6, [r4]);
              r0.workspaces = r4;
              r3 = r3.generatedAt;
              r1 = 0;
              if (!(typeof r3 === "number")) { block = 230; continue; }
              r3 = r2;
              r1 = r3.generatedAt;
            case 230:
              handler = 271;
              r0.generatedAt = r1;
              r1 = r2;
              r3 = r1.revision;
              r1 = "";
              if (!(typeof r3 === "string")) { block = 261; continue; }
              r1 = r2.revision;
            case 261:
              handler = 271;
              r0.revision = r1;
              handler = -1;
              return r0;
            case 267:
              handler = -1;
              r0 = null;
              return r0;
            case 271:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F10616 · loadSessionCache
  function make10616(env) {
    return H.capture(function loadSessionCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F10617 · _loadSessionCache
  function make10617(env) {
    return H.capture(function _loadSessionCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22708(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F10618 · saveSessionCache
  function make10618(env) {
    return H.capture(function saveSessionCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F10619 · _saveSessionCache
  function make10619(env) {
    return H.capture(function _saveSessionCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22709(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F10620 · clearSessionCache
  function make10620(env) {
    return H.capture(function clearSessionCache(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_removeByPrefix = value4.removeByPrefix;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_identitySegment = value6.identitySegment;
      const value7 = get_identitySegment(arg1);
      const value8 = "@dsh/session-cache/v1/" + value7;
      return get_removeByPrefix(value8);
    }, env);
  }

  // F10621 · sessionCacheBytes
  function make10621(env) {
    return H.capture(function sessionCacheBytes() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_bytesByPrefix = value4.bytesByPrefix;
      const value5 = env[11];
      return get_bytesByPrefix(value5);
    }, env);
  }

  // F10622 · clearAllSessionCaches
  function make10622(env) {
    return H.capture(function clearAllSessionCaches() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_removeByPrefix = value4.removeByPrefix;
      const value5 = env[11];
      return get_removeByPrefix(value5);
    }, env);
  }

  // F22708
  function make22708(env) {
    return H.capture(function fn22708(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31756(scope));
    }, env);
  }

  // F22709
  function make22709(env) {
    return H.capture(function fn22709(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31757(scope));
    }, env);
  }

  // F31756 · ?anon_0_
  function make31756(env) {
    return H.capture(function fn31756(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 329; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 295; continue; }
            case 49:
              handler = 267;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 159; continue; }
              if (r5 === r6) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 108; continue; }
              r6 = r1[1];
              r11 = Reflect.apply(r6, r8, [r0]);
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 108:
              handler = 267;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 131:
              handler = 267;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 140:
              handler = 267;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 159:
              handler = 267;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r13 = r1[0];
              r1[3] = r5;
              r6 = r9[8];
              r1[1] = r6;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.getItem;
              r6 = r9[5];
              r6 = Reflect.apply(r6, r8, [r13]);
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 239:
              handler = 267;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 267;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 267:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 286; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 286:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 295:
              handler = -1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 327:
              handler = -1;
              throw r0;
            case 329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31757 · ?anon_0_
  function make31757(env) {
    return H.capture(function fn31757(arg1, arg2) {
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
              if (r0 === r4) { block = 302; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 265; continue; }
              handler = 254;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 254;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r8 = env.p;
              r7 = H.scope(r8);
              r11 = r1[0];
              r7[0] = r11;
              r9 = r1[1];
              r7[1] = r9;
              r12 = r8[0];
              r9 = r8[1];
              r9 = r9[3];
              r10 = void 0;
              r9 = Reflect.apply(r12, r10, [r9]);
              r9 = r9.enqueueWrite;
              r8 = r8[5];
              r8 = Reflect.apply(r8, r10, [r11]);
              r7 = make36548(r7);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 226:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 245:
              handler = 254;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 254:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 265:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 300:
              handler = -1;
              throw r0;
            case 302:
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

  // F36548
  function make36548(env) {
    return H.capture(function fn36548() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[0];
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[3];
      const value6 = value3(value5);
      const get_identitySegment = value6.identitySegment;
      const value7 = get_identitySegment(value2);
      const value8 = "@dsh/session-cache/v1/" + value7;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value9 = {version: null};
      const value10 = get_p[4];
      value9.version = value10;
      const value11 = env[1];
      H.spread(value9, value11);
      const value12 = Reflect.apply(get_stringify, global_JSON, [value9]);
      return Reflect.apply(get_setItem, get_default, [value8, value12]);
    }, env);
  }

  return make1483(void 0);
};
