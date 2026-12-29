// Metro 1232 · hasOlderAfterResync
module.exports = function(H) {
  // F1233
  function make1233(env) {
    return H.capture(function module1232(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OLDER_PAGE_SIZE = void 0;
      exports.OLDER_POOL_LIMIT = void 0;
      exports.hasOlderAfterResync = make9460(void 0);
      exports.mergeOlderPool = make9465(scope);
      exports.olderCursorAdvanced = make9463(void 0);
      exports.olderPageCursor = make9459(void 0);
      exports.olderPageGrew = make9462(void 0);
      exports.shouldAutoFillEntry = make9466(void 0);
      exports.shouldAutoLoadOlder = make9461(void 0);
      exports.shouldLoadOlderNearTop = make9467(void 0);
      exports.takeOlderFromPool = make9464(scope);
      exports.OLDER_PAGE_SIZE = 50;
      scope[0] = 50;
      exports.OLDER_POOL_LIMIT = 500;
      scope[1] = 500;
      return void 0;
    }, env);
  }

  // F9459 · olderPageCursor
  function make9459(env) {
    return H.capture(function olderPageCursor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r1 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = globalThis;
              r3 = H.globalValue("Number");
              r1 = r3.MAX_SAFE_INTEGER;
              r5 = arg1;
              r4 = H.begin(r5);
              r3 = 0;
            case 30:
              handler = -1;
              r8 = r5;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r9 = r4;
              if (r9 === r0) { block = 119; continue; }
              handler = 112;
              r7 = r8;
              r8 = r8.pending;
              if (r8) { block = 110; continue; }
              r8 = r7;
              r10 = r8.seq;
              r6 = r10;
              r9 = H.globalValue("Number");
              r8 = r9.isSafeInteger;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (!r8) { block = 108; continue; }
              r8 = r6;
              if (r8 <= r3) { block = 108; continue; }
              r9 = r6;
              r8 = r1;
              if (!(r9 < r8)) { block = 106; continue; }
              r1 = r6;
            case 106:
              handler = 112;
              block = 30; continue;
            case 108:
              handler = 112;
              block = 30; continue;
            case 110:
              handler = 112;
              block = 30; continue;
            case 112:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 119:
              handler = -1;
              r3 = r1;
              r2 = H.globalValue("Number");
              r2 = r2.MAX_SAFE_INTEGER;
              r0 = void 0;
              if (r3 === r2) { block = 143; continue; }
              r0 = r1;
            case 143:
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

  // F9460 · hasOlderAfterResync
  function make9460(env) {
    return H.capture(function hasOlderAfterResync(arg1, arg2) {
      var r0, r1, r2;
      r1 = arg1;
      if (!(r1)) {
        r2 = arg2;
        r0 = true;
        r1 = r2 === r0;
      }
      return r1;
    }, env);
  }

  // F9461 · shouldAutoLoadOlder
  function make9461(env) {
    return H.capture(function shouldAutoLoadOlder(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.hasMore;
      if (r1) {
        r3 = r2.loading;
        r1 = !r3;
      }
      if (r1) {
        r2 = r2.stalled;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F9462 · olderPageGrew
  function make9462(env) {
    return H.capture(function olderPageGrew(arg1, arg2) {
      return arg2 > arg1;
    }, env);
  }

  // F9463 · olderCursorAdvanced
  function make9463(env) {
    return H.capture(function olderCursorAdvanced(arg1, arg2) {
      var r0, r1, r2;
      r2 = arg1;
      if (!(!(typeof r2 === "number"))) {
        r1 = arg2;
        if (!(!(typeof r1 === "number"))) {
          r0 = r1 < r2;
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F9464 · takeOlderFromPool
  function make9464(env) {
    return H.capture(function takeOlderFromPool(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r10 = arguments[2];
      r2 = void 0;
      if (!(!(r10 === r2))) {
        r4 = env;
        r10 = r4[0];
      }
      r5 = H.scope(null);
      r7 = arg1;
      r5[0] = r2;
      r4 = globalThis;
      r8 = H.globalValue("Array");
      r6 = r8.isArray;
      r6 = Reflect.apply(r6, r8, [r7]);
      if (r6) {
        r6 = r7.length;
        r0 = 0;
        if (!(r6 === r0)) {
          r6 = arg2;
          if (!(typeof r6 === "number")) {
            r8 = H.globalValue("Number");
            r6 = r8.MAX_SAFE_INTEGER;
          }
          r5[0] = r6;
          r6 = r7.filter;
          r5 = make22003(r5);
          r7 = Reflect.apply(r6, r7, [r5]);
          r5 = r7.length;
          if (!(r5 === r0)) {
            r8 = H.globalValue("Math");
            r6 = r8.max;
            r9 = H.globalValue("Math");
            r5 = r9.floor;
            r5 = Reflect.apply(r5, r9, [r10]);
            r1 = 1;
            r8 = Reflect.apply(r6, r8, [r1, r5]);
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r4 = r7.length;
            r4 = r4 - r8;
            r6 = Reflect.apply(r5, r6, [r0, r4]);
            r4 = {items: null, rest: null};
            r5 = r7.slice;
            r5 = Reflect.apply(r5, r7, [r6]);
            r4.items = r5;
            r5 = r7.slice;
            r5 = Reflect.apply(r5, r7, [r0, r6]);
            r4.rest = r5;
            return r4;
          }
          r4 = {items: null, rest: null};
          r5 = [];
          r4.items = r5;
          r5 = [];
          r4.rest = r5;
          return r4;
        }
      }
      r4 = {items: null, rest: null};
      r5 = [];
      r4.items = r5;
      r5 = [];
      r4.rest = r5;
      return r4;
    }, env);
  }

  // F9465 · mergeOlderPool
  function make9465(env) {
    return H.capture(function mergeOlderPool(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arguments[2];
              r1 = void 0;
              if (!(r6 === r1)) { block = 16; continue; }
              r0 = env;
              r6 = r0[1];
            case 16:
              handler = -1;
              r8 = arg1;
              r7 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r14 = r3;
              r2 = Reflect.construct(r2, []);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = r8;
              r4 = H.begin(r2);
            case 52:
              handler = -1;
              r8 = r2;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r9 = r4;
              if (r9 === r1) { block = 111; continue; }
              handler = 104;
              r7 = r8;
              if (!r8) { block = 102; continue; }
              r8 = r7;
              r8 = r8.pending;
              if (r8) { block = 102; continue; }
              r10 = r3.set;
              r9 = r7;
              r8 = r9.id;
              r8 = Reflect.apply(r10, r3, [r8, r9]);
            case 102:
              handler = 104;
              block = 52; continue;
            case 104:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 111:
              handler = -1;
              r7 = arg2;
              r2 = r7;
              r4 = H.begin(r2);
            case 120:
              handler = -1;
              r7 = r2;
              step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
              r8 = r4;
              if (r8 === r1) { block = 179; continue; }
              handler = 172;
              r5 = r7;
              if (!r7) { block = 170; continue; }
              r7 = r5;
              r7 = r7.pending;
              if (r7) { block = 170; continue; }
              r9 = r3.set;
              r8 = r5;
              r7 = r8.id;
              r7 = Reflect.apply(r9, r3, [r7, r8]);
            case 170:
              handler = 172;
              block = 120; continue;
            case 172:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 179:
              handler = -1;
              r2 = r3.values;
              r12 = Reflect.apply(r2, r3, []);
              r5 = [];
              r4 = 0;
              r13 = r5;
              r11 = 0;
              r2 = H.append(r13, r12, r11);
              r3 = r5.filter;
              r2 = make22004(r1);
              r3 = Reflect.apply(r3, r5, [r2]);
              r2 = r3.sort;
              r1 = make22005(r1);
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = H.globalValue("Math");
              r1 = r2.max;
              r5 = H.globalValue("Math");
              r0 = r5.floor;
              r0 = Reflect.apply(r0, r5, [r6]);
              r4 = Reflect.apply(r1, r2, [r4, r0]);
              r1 = r3.length;
              r0 = r3;
              if (r1 <= r4) { block = 297; continue; }
              r2 = r3.slice;
              r1 = r3.length;
              r1 = r1 - r4;
              r0 = Reflect.apply(r2, r3, [r1]);
            case 297:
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

  // F9466 · shouldAutoFillEntry
  function make9466(env) {
    return H.capture(function shouldAutoFillEntry(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.ready;
            if (!r3) { block = 83; continue; }
            r3 = r2.hasMore;
            if (!r3) { block = 83; continue; }
            r3 = r2.loading;
            if (r3) { block = 83; continue; }
            r3 = r2.stalled;
            if (r3) { block = 83; continue; }
            r3 = r2.viewportHeight;
            r0 = 0;
            if (!(r3 > r0)) { block = 61; continue; }
            r3 = r2.contentHeight;
            if (r3 > r0) { block = 65; continue; }
          case 61:
            r1 = false;
            return r1;
          case 65:
            r3 = r2.contentHeight;
            r2 = r2.viewportHeight;
            r1 = r3 <= r2;
            return r1;
          case 83:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F9467 · shouldLoadOlderNearTop
  function make9467(env) {
    return H.capture(function shouldLoadOlderNearTop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.armed;
            if (r3) { block = 16; continue; }
            r1 = false;
            return r1;
          case 16:
            r3 = r2.ready;
            if (!r3) { block = 134; continue; }
            r3 = r2.hasMore;
            if (!r3) { block = 134; continue; }
            r3 = r2.loading;
            if (r3) { block = 134; continue; }
            r3 = r2.stalled;
            if (r3) { block = 134; continue; }
            r3 = r2.viewportHeight;
            r0 = 0;
            if (!(r3 > r0)) { block = 80; continue; }
            r4 = r2.contentHeight;
            r3 = r2.viewportHeight;
            if (r4 > r3) { block = 84; continue; }
          case 80:
            r1 = false;
            return r1;
          case 84:
            r3 = globalThis;
            r5 = H.globalValue("Math");
            r4 = r5.max;
            r3 = r2.triggerScreens;
            r0 = 1;
            r4 = Reflect.apply(r4, r5, [r0, r3]);
            r3 = r2.offsetY;
            r2 = r2.viewportHeight;
            r2 = r2 * r4;
            r1 = r3 <= r2;
            return r1;
          case 134:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F22003
  function make22003(env) {
    return H.capture(function fn22003(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = r4.pending;
      r2 = !r3;
      if (!(r3)) {
        r3 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r3 = r4.seq;
        r2 = Reflect.apply(r5, r6, [r3]);
      }
      if (r2) {
        r3 = r4.seq;
        r0 = 0;
        r2 = r3 > r0;
      }
      if (r2) {
        r3 = env;
        r4 = r4.seq;
        r3 = r3[0];
        r2 = r4 < r3;
      }
      return r2;
    }, env);
  }

  // F22004
  function make22004(env) {
    return H.capture(function fn22004(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isSafeInteger;
      r2 = r3.seq;
      r2 = Reflect.apply(r4, r5, [r2]);
      if (r2) {
        r3 = r3.seq;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F22005
  function make22005(env) {
    return H.capture(function fn22005(arg1, arg2) {
      const get_seq = arg1.seq;
      const get_seq2 = arg2.seq;
      return get_seq - get_seq2;
    }, env);
  }

  return make1233(void 0);
};
