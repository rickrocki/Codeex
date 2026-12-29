// Metro 1467 · mergeIncrementalMessages
module.exports = function(H) {
  // F1468
  function make1468(env) {
    return H.capture(function module1467(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SESSION_ACTIVITY_DEBOUNCE_MS = void 0;
      exports.SESSION_ACTIVITY_HOT_MS = void 0;
      exports.SESSION_ACTIVITY_MESSAGE_LIMIT = void 0;
      exports.mergeIncrementalMessages = make10464(scope);
      exports.mergedActivityWatermark = make10465(scope);
      exports.prioritizeSessionActivity = make10462(void 0);
      exports.shouldFetchActivity = make10463(void 0);
      exports.SESSION_ACTIVITY_DEBOUNCE_MS = 400;
      exports.SESSION_ACTIVITY_HOT_MS = 900000;
      exports.SESSION_ACTIVITY_MESSAGE_LIMIT = 200;
      return void 0;
    }, env);
  }

  // F10462 · prioritizeSessionActivity
  function make10462(env) {
    return H.capture(function prioritizeSessionActivity(arg1, arg2) {
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const get_map = arg2.map;
      const value = make22637(void 0);
      const value2 = Reflect.apply(get_map, arg2, [value]);
      const value3 = Reflect.construct(global_Map, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      scope[1] = make22638(scope);
      const get_map2 = arg1.map;
      const value5 = make22639(scope);
      const value6 = Reflect.apply(get_map2, arg1, [value5]);
      const get_sort = value6.sort;
      const value7 = make22640(void 0);
      const value8 = Reflect.apply(get_sort, value6, [value7]);
      const get_map3 = value8.map;
      const value9 = make22641(void 0);
      return Reflect.apply(get_map3, value8, [value9]);
    }, env);
  }

  // F10463 · shouldFetchActivity
  function make10463(env) {
    return H.capture(function shouldFetchActivity(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg2;
      if (!(!(typeof r3 === "number"))) {
        r5 = globalThis;
        r4 = H.globalValue("Number");
        r2 = r4.isFinite;
        r2 = Reflect.apply(r2, r4, [r3]);
        if (r2) {
          r0 = 0;
          if (!(r3 <= r0)) {
            r4 = arg1;
            r2 = 0;
            if (!(!(typeof r4 === "number"))) {
              r6 = H.globalValue("Number");
              r5 = r6.isFinite;
              r5 = Reflect.apply(r5, r6, [r4]);
              r2 = 0;
              if (r5) {
                r1 = r4 > r0;
                r2 = 0;
                if (r1) {
                  r2 = r4;
                }
              }
            }
            r1 = r3 > r2;
            return r1;
          }
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F10464 · mergeIncrementalMessages
  function make10464(env) {
    return H.capture(function mergeIncrementalMessages(arg1, arg2) {
      const fn_cacheRow = make22642(void 0);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_mergeMany = value4.mergeMany;
      const get_filter = arg1.filter;
      const value5 = Reflect.apply(get_filter, arg1, [fn_cacheRow]);
      const get_filter2 = arg2.filter;
      const value6 = Reflect.apply(get_filter2, arg2, [fn_cacheRow]);
      return get_mergeMany(value5, value6);
    }, env);
  }

  // F10465 · mergedActivityWatermark
  function make10465(env) {
    return H.capture(function mergedActivityWatermark(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_messageWatermark = value4.messageWatermark;
      return get_messageWatermark(arg1);
    }, env);
  }

  // F22637
  function make22637(env) {
    return H.capture(function fn22637(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = [];
      value[0] = get_sessionId;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F22638 · priority
  function make22638(env) {
    return H.capture(function priority(arg1) {
    }, env);
  }

  // F22639
  function make22639(env) {
    return H.capture(function fn22639(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r5 = H.begin(r7);
            r6 = r7;
            step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
            r9 = r5;
            r6 = void 0;
            r3 = r9 === r6;
            r9 = void 0;
            if (r3) { block = 30; continue; }
            r9 = r8;
          case 30:
            r8 = void 0;
            if (r3) { block = 60; continue; }
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r10 = r5;
            r4 = r10 === r6;
            r8 = void 0;
            r3 = r4;
            if (r4) { block = 60; continue; }
            r8 = r7;
            r3 = r4;
          case 60:
            if (r3) { block = 66; continue; }
            H.close(r5, false);
          case 66:
            r7 = env;
            r5 = {sessionId: null, seq: null, index: null, rank: null, updatedAt: null};
            r5.sessionId = r9;
            r5.seq = r8;
            r8 = arg2;
            r5.index = r8;
            r8 = r7[1];
            if (typeof r8 === "function") { block = 116; continue; }
            r12 = "Trying to call a non-function";
            r8 = H.invalid(r12);
          case 116:
            r8 = r7[0];
            r7 = r8.get;
            r10 = Reflect.apply(r7, r8, [r9]);
            r3 = null;
            r4 = r10 == r3;
            r7 = void 0;
            if (r4) { block = 146; continue; }
            r7 = r10.running;
          case 146:
            r0 = 0;
            if (r7) { block = 211; continue; }
            r4 = r10 == r3;
            r7 = void 0;
            if (r4) { block = 166; continue; }
            r7 = r10.pendingInteraction;
          case 166:
            if (r7) { block = 208; continue; }
            r4 = r10 == r3;
            r7 = void 0;
            if (r4) { block = 184; continue; }
            r7 = r10.completed;
          case 184:
            if (r7) { block = 208; continue; }
            r4 = r10 == r3;
            r7 = void 0;
            if (r4) { block = 202; continue; }
            r7 = r10.lastTurnError;
          case 202:
            r0 = 2;
            if (!r7) { block = 211; continue; }
          case 208:
            r0 = 1;
          case 211:
            r5.rank = r0;
            r7 = r8.get;
            r7 = Reflect.apply(r7, r8, [r9]);
            r3 = r7 == r3;
            r6 = void 0;
            if (r3) { block = 240; continue; }
            r6 = r7.updatedAt;
          case 240:
            if (r6) { block = 245; continue; }
            r6 = 0;
          case 245:
            r5.updatedAt = r6;
            return r5;
        }
      }
    }, env);
  }

  // F22640
  function make22640(env) {
    return H.capture(function fn22640(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.rank;
      r0 = r1.rank;
      r0 = r3 - r0;
      if (!(r0)) {
        r4 = r1.updatedAt;
        r3 = r2.updatedAt;
        r0 = r4 - r3;
      }
      if (!(r0)) {
        r2 = r2.index;
        r1 = r1.index;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F22641
  function make22641(env) {
    return H.capture(function fn22641(arg1) {
      const get_sessionId = arg1.sessionId;
      const get_seq = arg1.seq;
      const value = [];
      value[0] = get_sessionId;
      value[1] = get_seq;
      return value;
    }, env);
  }

  // F22642 · cacheRow
  function make22642(env) {
    return H.capture(function cacheRow(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r1 = !r3;
      r1 = !r1;
      if (r1) {
        r4 = r3.id;
        r1 = typeof r4 === "string";
      }
      if (r1) {
        r4 = r3.id;
        r4 = r4.length;
        r0 = 0;
        r1 = r4 > r0;
      }
      if (r1) {
        r3 = r3.pending;
        r1 = !r3;
      }
      return r1;
    }, env);
  }

  return make1468(void 0);
};
