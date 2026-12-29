// Metro 2162 · cachedNewestMessageTime
module.exports = function(H) {
  // F2163
  function make2163(env) {
    return H.capture(function module2162(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PREFETCH_BUSY_SETTLE_MS = void 0;
      exports.PREFETCH_FOREGROUND_GAP_MS = void 0;
      exports.PREFETCH_MESSAGE_LIMIT = void 0;
      exports.PREFETCH_OFFLINE_BACKOFF_MAX_MS = void 0;
      exports.PREFETCH_OFFLINE_BACKOFF_MS = void 0;
      exports.RECENT_PREFETCH_COUNT = void 0;
      exports.cachedNewestMessageTime = make15253(void 0);
      exports.conversationCacheCovers = make15255(void 0);
      exports.listNewestMessageTime = make15254(void 0);
      exports.pickRecentSessions = make15256(scope);
      exports.RECENT_PREFETCH_COUNT = 10;
      scope[0] = 10;
      exports.PREFETCH_MESSAGE_LIMIT = 200;
      exports.PREFETCH_FOREGROUND_GAP_MS = 1200;
      exports.PREFETCH_BUSY_SETTLE_MS = 300;
      exports.PREFETCH_OFFLINE_BACKOFF_MS = 15000;
      exports.PREFETCH_OFFLINE_BACKOFF_MAX_MS = 60000;
      return void 0;
    }, env);
  }

  // F15253 · cachedNewestMessageTime
  function make15253(env) {
    return H.capture(function cachedNewestMessageTime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = 0;
              r5 = arg1;
              r2 = H.begin(r5);
              r4 = globalThis;
              r3 = "assistant";
              r1 = "user";
            case 24:
              handler = -1;
              r9 = r5;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r6) { block = 134; continue; }
              handler = 127;
              r8 = r9;
              if (!r9) { block = 125; continue; }
              r9 = r8;
              r9 = r9.role;
              if (r9 === r1) { block = 68; continue; }
              r9 = r8;
              r9 = r9.role;
              if (!(r9 === r3)) { block = 125; continue; }
            case 68:
              handler = 127;
              r9 = r8;
              r9 = r9.time;
              r7 = r9;
              if (!(typeof r9 === "number")) { block = 123; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (!r9) { block = 123; continue; }
              r10 = r7;
              r9 = r0;
              if (!(r10 > r9)) { block = 123; continue; }
              r0 = r7;
            case 123:
              handler = 127;
              block = 24; continue;
            case 125:
              handler = 127;
              block = 24; continue;
            case 127:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 134:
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

  // F15254 · listNewestMessageTime
  function make15254(env) {
    return H.capture(function listNewestMessageTime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r2 = r2.lastMessage;
      r1 = null;
      r1 = r2 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.at;
      }
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r3 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = 0;
        if (r4) {
          r1 = r3 > r0;
          r2 = 0;
          if (r1) {
            r2 = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F15255 · conversationCacheCovers
  function make15255(env) {
    return H.capture(function conversationCacheCovers(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg2;
      r3 = r2.lastMessage;
      r1 = null;
      r1 = r3 == r1;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.at;
      }
      r0 = 0;
      r3 = 0;
      if (!(!(typeof r2 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r2]);
        r3 = 0;
        if (r4) {
          r1 = r2 > r0;
          r3 = 0;
          if (r1) {
            r3 = r2;
          }
        }
      }
      if (!(r3 <= r0)) {
        r2 = arg1;
        r1 = r2 >= r3;
        return r1;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F15256 · pickRecentSessions
  function make15256(env) {
    return H.capture(function pickRecentSessions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arguments[1];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r3 = env;
        r7 = r3[0];
      }
      r3 = H.scope(null);
      r6 = arg1;
      r4 = arguments[2];
      r3[0] = r4;
      r5 = r6.filter;
      r4 = make25848(r1);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.map;
      r3 = make25849(r3);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.sort;
      r3 = make25850(r1);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.slice;
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r3 = r6.max;
      r0 = 0;
      r3 = Reflect.apply(r3, r6, [r0, r7]);
      r5 = Reflect.apply(r4, r5, [r0, r3]);
      r4 = r5.map;
      r3 = make25851(r1);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F25848
  function make25848(env) {
    return H.capture(function fn25848(arg1) {
      const get_origin = arg1.origin;
      return get_origin !== "subagent";
    }, env);
  }

  // F25849
  function make25849(env) {
    return H.capture(function fn25849(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = {item: null, index: null, hot: null};
      r3.item = r5;
      r4 = arg2;
      r3.index = r4;
      r4 = env;
      r7 = r4[0];
      r2 = null;
      r2 = r7 == r2;
      r4 = void 0;
      if (!(r2)) {
        r6 = r7.has;
        r5 = r5.sessionId;
        r4 = Reflect.apply(r6, r7, [r5]);
      }
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r3.hot = r0;
      return r3;
    }, env);
  }

  // F25850
  function make25850(env) {
    return H.capture(function fn25850(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r4 = r2.hot;
      r1 = r3.hot;
      r1 = r4 - r1;
      if (!(r1)) {
        r4 = r2.item;
        r5 = r4.updatedAt;
        if (!(r5)) {
          r5 = 0;
        }
        r4 = r3.item;
        r4 = r4.updatedAt;
        if (!(r4)) {
          r4 = 0;
        }
        r1 = r5 - r4;
      }
      if (!(r1)) {
        r3 = r3.index;
        r2 = r2.index;
        r1 = r3 - r2;
      }
      return r1;
    }, env);
  }

  // F25851
  function make25851(env) {
    return H.capture(function fn25851(arg1) {
      return arg1.item;
    }, env);
  }

  return make2163(void 0);
};
