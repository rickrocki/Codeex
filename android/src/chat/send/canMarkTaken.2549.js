// Metro 2549 · canMarkTaken
module.exports = function(H) {
  // F2550
  function make2550(env) {
    return H.capture(function module2549(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canMarkTaken = make17378(void 0);
      exports.markTakenRows = make17379(scope);
      return void 0;
    }, env);
  }

  // F17378 · canMarkTaken
  function make17378(env) {
    return H.capture(function canMarkTaken(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.pending;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r2 = r1.queued;
      if (!(r2)) {
        r2 = r1.pendingState;
        r1 = "delivered";
        r0 = r2 === r1;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F17379 · markTakenRows
  function make17379(env) {
    return H.capture(function markTakenRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = H.scope(env);
      r1 = arg1;
      r3[0] = r1;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = [];
      }
      r3[1] = r2;
      r0 = false;
      r3[2] = r0;
      r4 = r1.map;
      r2 = make27839(r3);
      r2 = Reflect.apply(r4, r1, [r2]);
      r0 = r3[2];
      if (r0) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F27839
  function make27839(env) {
    return H.capture(function fn27839(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.pending;
            r1 = false;
            if (!r4) { block = 38; continue; }
            r4 = r3.queued;
            r1 = false;
            if (r4) { block = 38; continue; }
            r5 = r3.pendingState;
            r4 = "delivered";
            r1 = r5 === r4;
          case 38:
            if (r1) { block = 43; continue; }
            return r3;
          case 43:
            r4 = env;
            r7 = r4[1];
            r5 = r7.length;
            r0 = 0;
            if (!(r5 > r0)) { block = 103; continue; }
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.matchedQueuedEntry;
            r5 = r4[0];
            r5 = Reflect.apply(r6, r1, [r7, r5, r3]);
            if (r5) { block = 135; continue; }
          case 103:
            r1 = true;
            r4[2] = r1;
            r4 = {};
            r10 = r4;
            r9 = r3;
            r5 = H.spread(r10, r9);
            r5 = "taken";
            H.own(r4, "pendingState", r5);
            return r4;
          case 135:
            return r3;
        }
      }
    }, env);
  }

  return make2550(void 0);
};
