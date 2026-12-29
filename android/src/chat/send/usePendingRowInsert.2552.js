// Metro 2552 · usePendingRowInsert
module.exports = function(H) {
  // F2553
  function make2553(env) {
    return H.capture(function module2552(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePendingRowInsert = make17389(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F17389 · usePendingRowInsert
  function make17389(env) {
    return H.capture(function usePendingRowInsert(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(env);
            r2 = arg1;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[1];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.upsert;
            r3[0] = r5;
            r8 = r2.armPendingExpiry;
            r3[1] = r8;
            r6 = r2.stateRevisionRef;
            r3[2] = r6;
            r7 = r2.pendingOrderRef;
            r3[3] = r7;
            r2 = r4[0];
            if (!(r2 === r8)) { block = 119; continue; }
            r2 = r4[1];
            if (!(r2 === r7)) { block = 119; continue; }
            r2 = r4[2];
            if (!(r2 === r6)) { block = 119; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 119; continue; }
            r2 = r4[4];
            block = 161; continue;
          case 119:
            r3 = make27844(r3);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r7;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 161:
            return r2;
        }
      }
    }, env);
  }

  // F27844 · t0
  function make27844(env) {
    return H.capture(function t0(arg1) {
      const value = env[3];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[2];
      const value6 = value3(value5);
      const get_pendingUserRow = value6.pendingUserRow;
      const value7 = {};
      H.spread(value7, arg1);
      const get_current2 = value.current;
      H.own(value7, "order", get_current2);
      const value8 = get_pendingUserRow(value7);
      const value9 = env[0];
      value9(value8);
      const value10 = env[1];
      const get_id = value8.id;
      value10(get_id);
      const value11 = env[2];
      const get_current3 = value11.current;
      const value12 = get_current3 + 1;
      value11.current = value12;
      return void 0;
    }, env);
  }

  return make2553(void 0);
};
