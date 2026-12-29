// Metro 2595 · useActionCards
module.exports = function(H) {
  // F2596
  function make2596(env) {
    return H.capture(function module2595(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useActionCards = make17570(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17570 · useActionCards
  function make17570(env) {
    return H.capture(function useActionCards(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r8 = H.scope(env);
            r10 = arg1;
            r8[0] = r10;
            r9 = arg2;
            r8[1] = r9;
            r6 = r2[0];
            r3 = r2[1];
            r4 = r3[1];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 8;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r4[0];
            r5 = r10.session;
            if (!(r7 === r5)) { block = 79; continue; }
            r5 = r4[1];
            if (!(r5 === r9)) { block = 79; continue; }
            r7 = r4[2];
            block = 112; continue;
          case 79:
            r5 = make27996(r8);
            r11 = r10.session;
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r9;
            r0 = 2;
            r4[r0] = r5;
            r7 = r5;
          case 112:
            r11 = r4[3];
            r5 = r10.session;
            if (!(r11 === r5)) { block = 139; continue; }
            r5 = r4[4];
            if (!(r5 === r9)) { block = 139; continue; }
            r5 = r4[5];
            block = 173; continue;
          case 139:
            r8 = make27997(r8);
            r10 = r10.session;
            r0 = 3;
            r4[r0] = r10;
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r8;
            r5 = r8;
          case 173:
            r2 = r2[2];
            r2 = r2.useSyncExternalStore;
            r5 = Reflect.apply(r2, r1, [r7, r5, r5]);
            r2 = r4[6];
            if (!(r2 === r5)) { block = 204; continue; }
            r2 = r4[7];
            block = 241; continue;
          case 204:
            r3 = r3[4];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.readActionCards;
            r3 = Reflect.apply(r3, r1, [r5]);
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 241:
            return r2;
        }
      }
    }, env);
  }

  // F27996 · t0
  function make27996(env) {
    return H.capture(function t0(arg1) {
      const scope = H.scope(null);
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeSessionStats = value4.subscribeSessionStats;
      const value5 = env[0];
      const get_session = value5.session;
      const value6 = env[1];
      const value7 = get_subscribeSessionStats(get_session, value6, arg1);
      scope[0] = value7;
      const value8 = value2[3];
      const value9 = value(value8);
      const get_subscribeSessionProjection = value9.subscribeSessionProjection;
      const value10 = get_subscribeSessionProjection(arg1);
      scope[1] = value10;
      return make34598(scope);
    }, env);
  }

  // F27997 · t1
  function make27997(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = env.p;
      r6 = r3[0];
      r4 = r3[1];
      r3 = r4[3];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r7 = r3.sessionActionCardsSnapshot;
      r5 = r2[1];
      r3 = r2[0];
      r2 = r3.session;
      r2 = Reflect.apply(r7, r0, [r5, r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = r4[2];
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.sessionStatsSnapshot;
        r3 = r3.session;
        r4 = Reflect.apply(r4, r0, [r3, r5]);
        r1 = r4 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r4.actionCards;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F34598
  function make34598(env) {
    return H.capture(function fn34598() {
      const value = env[0];
      value();
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  return make2596(void 0);
};
