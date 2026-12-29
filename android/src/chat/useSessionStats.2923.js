// Metro 2923 · useSessionStats
module.exports = function(H) {
  // F2924
  function make2924(env) {
    return H.capture(function module2923(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make18774(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSessionStats = make18775(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      scope[4] = 30000;
      scope[5] = 3;
      const value6 = [5000, 10000, 20000, 40000, 60000];
      scope[7] = value6;
      return void 0;
    }, env);
  }

  // F18774 · flattenGoal
  function make18774(env) {
    return H.capture(function flattenGoal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 15; continue; }
            r1 = r4.goal;
            if (r1) { block = 19; continue; }
          case 15:
            r0 = null;
            return r0;
          case 19:
            r6 = r4.goal;
            r1 = {};
            r7 = r1;
            r2 = H.spread(r7, r6);
            r2 = r4.createdAt;
            r0 = void 0;
            if (!(r2 === r0)) { block = 50; continue; }
            r2 = {};
            block = 69; continue;
          case 50:
            r3 = {createdAt: null};
            r5 = r4.createdAt;
            r3.createdAt = r5;
            r2 = r3;
          case 69:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            r2 = r4.updatedAt;
            if (!(r2 === r0)) { block = 93; continue; }
            r2 = {};
            block = 112; continue;
          case 93:
            r3 = {updatedAt: null};
            r5 = r4.updatedAt;
            r3.updatedAt = r5;
            r2 = r3;
          case 112:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            r2 = r4.roundsStarted;
            if (!(r2 === r0)) { block = 136; continue; }
            r2 = {};
            block = 155; continue;
          case 136:
            r3 = {roundsStarted: null};
            r4 = r4.roundsStarted;
            r3.roundsStarted = r4;
            r2 = r3;
          case 155:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            return r1;
        }
      }
    }, env);
  }

  // F18775 · useSessionStats
  function make18775(env) {
    return H.capture(function useSessionStats(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      r9 = H.scope(env);
      r22 = arg1;
      r9[0] = r22;
      r19 = arg2;
      r9[1] = r19;
      r11 = arguments[2];
      r1 = void 0;
      if (!(!(r11 === r1))) {
        r11 = false;
      }
      r9[2] = r11;
      r10 = arguments[3];
      r9[3] = r1;
      r9[4] = r1;
      r9[5] = r1;
      r9[6] = r1;
      r9[7] = r1;
      r9[8] = r1;
      r9[9] = r1;
      r9[10] = r1;
      r9[11] = r1;
      r9[12] = r1;
      r9[13] = r1;
      r9[14] = r1;
      r9[15] = r1;
      r9[16] = r1;
      r9[17] = r1;
      r9[18] = r1;
      r9[19] = r1;
      r5 = null;
      r6 = r10 == r5;
      r12 = void 0;
      if (!(r6)) {
        r12 = r10.enabled;
      }
      r3 = false;
      r8 = r12 !== r3;
      r9[3] = r8;
      r6 = r10 == r5;
      r12 = void 0;
      if (!(r6)) {
        r12 = r10.seedPermission;
      }
      r10 = env;
      r6 = true;
      r7 = r12 === r6;
      r9[4] = r7;
      r15 = r10[3];
      r13 = r15.useState;
      r12 = make29665(r9);
      r13 = Reflect.apply(r13, r1, [r12]);
      r14 = r13;
      r12 = H.begin(r14);
      r13 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r16 = r12;
      r2 = r16 === r1;
      r18 = void 0;
      if (!(r2)) {
        r18 = r13;
      }
      r9[5] = r18;
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r16 = r12;
        r4 = r16 === r1;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r14;
          r2 = r4;
        }
      }
      r9[6] = r13;
      if (!(r2)) {
        H.close(r12, false);
      }
      r13 = r15.useState;
      r12 = make29666(r9);
      r13 = Reflect.apply(r13, r1, [r12]);
      r16 = r13;
      r12 = H.begin(r16);
      r13 = r16;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r14 = r12;
      r2 = r14 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r13;
      }
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
        r17 = r12;
        r4 = r17 === r1;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r16;
          r2 = r4;
        }
      }
      r9[7] = r13;
      if (!(r2)) {
        H.close(r12, false);
      }
      r13 = r15.useState;
      r12 = "";
      r13 = Reflect.apply(r13, r1, [r12]);
      r17 = r13;
      r12 = H.begin(r17);
      r13 = r17;
      step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
      r13 = r12;
      r2 = r13 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r16;
      }
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r20 = r12;
        r4 = r20 === r1;
        r16 = void 0;
        r2 = r4;
        if (!(r4)) {
          r16 = r17;
          r2 = r4;
        }
      }
      r9[8] = r16;
      if (!(r2)) {
        H.close(r12, false);
      }
      r17 = r10[0];
      r12 = r10[1];
      r16 = r12[5];
      r16 = Reflect.apply(r17, r1, [r16]);
      r16 = r16.useChatPageLive;
      r16 = Reflect.apply(r16, r1, []);
      r9[9] = r16;
      r21 = r15.useSyncExternalStore;
      r12 = r12[6];
      r12 = Reflect.apply(r17, r1, [r12]);
      r20 = r12.subscribeSessionProjection;
      r17 = make29668(r9);
      r12 = make29667(r9);
      r17 = Reflect.apply(r21, r1, [r20, r12, r17]);
      r9[10] = r17;
      r12 = r15.useState;
      r12 = Reflect.apply(r12, r1, [r3]);
      r23 = r12;
      r20 = H.begin(r23);
      r12 = r23;
      step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
      r12 = r20;
      r3 = r12 === r1;
      r12 = void 0;
      if (!(r3)) {
        r12 = r21;
      }
      r21 = void 0;
      if (!(r3)) {
        step = H.next(r20); if (step) { r23 = step.value; } else { r20 = r23 = void 0; };
        r24 = r20;
        r2 = r24 === r1;
        r21 = void 0;
        r3 = r2;
        if (!(r2)) {
          r21 = r23;
          r3 = r2;
        }
      }
      r9[11] = r21;
      if (!(r3)) {
        H.close(r20, false);
      }
      r20 = r15.useRef;
      r0 = 0;
      r20 = Reflect.apply(r20, r1, [r0]);
      r9[12] = r20;
      r20 = r15.useRef;
      r20 = Reflect.apply(r20, r1, [r5]);
      r9[13] = r20;
      r20 = r15.useRef;
      r20 = Reflect.apply(r20, r1, [r11]);
      r9[14] = r20;
      r20.current = r11;
      r20 = r15.useRef;
      r20 = Reflect.apply(r20, r1, [r5]);
      r9[15] = r20;
      r20 = r15.useRef;
      r20 = Reflect.apply(r20, r1, [r5]);
      r9[16] = r20;
      r20 = r15.useRef;
      r20 = Reflect.apply(r20, r1, [r5]);
      r9[17] = r20;
      r20 = r15.useRef;
      r20 = Reflect.apply(r20, r1, [r16]);
      r9[18] = r20;
      r20.current = r16;
      r23 = r15.useEffect;
      r21 = [];
      r21[0] = r22;
      r21[1] = r7;
      r21[2] = r19;
      r20 = r18.permissions;
      r21[3] = r20;
      r20 = make29669(r9);
      r20 = Reflect.apply(r23, r1, [r20, r21]);
      r21 = r15.useEffect;
      r20 = [];
      r20[0] = r22;
      r20[1] = r8;
      r20[2] = r19;
      r19 = make29670(r9);
      r19 = Reflect.apply(r21, r1, [r19, r20]);
      r19 = r15.useRef;
      r19 = Reflect.apply(r19, r1, [r6]);
      r9[19] = r19;
      r20 = r15.useEffect;
      r19 = [];
      r19[0] = r16;
      r16 = make29671(r9);
      r16 = Reflect.apply(r20, r1, [r16, r19]);
      r19 = r15.useEffect;
      r16 = [];
      r16[0] = r11;
      r11 = make29672(r9);
      r11 = Reflect.apply(r19, r1, [r11, r16]);
      r16 = r15.useCallback;
      r10 = r10[2];
      r11 = r10.default;
      r10 = make29673(r9);
      r11 = Reflect.apply(r11, r1, [r10]);
      r10 = [];
      r11 = Reflect.apply(r16, r1, [r11, r10]);
      r19 = r15.useCallback;
      r16 = [];
      r10 = make29674(r9);
      r10 = Reflect.apply(r19, r1, [r10, r16]);
      r16 = r15.useMemo;
      r15 = [];
      r15[0] = r18;
      r15[1] = r17;
      r9 = make29675(r9);
      r15 = Reflect.apply(r16, r1, [r9, r15]);
      r9 = {sessionStats: null, goal: null, statsError: null, statsRetrying: null, reloadStats: null, refreshStats: null};
      r9.sessionStats = r15;
      r9.goal = r14;
      r9.statsError = r13;
      r9.statsRetrying = r12;
      r9.reloadStats = r11;
      r9.refreshStats = r10;
      return r9;
    }, env);
  }

  // F29665
  function make29665(env) {
    return H.capture(function fn29665() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r3 = env.p;
      r7 = r3[0];
      r5 = r3[1];
      r3 = r5[3];
      r0 = void 0;
      r3 = Reflect.apply(r7, r0, [r3]);
      r9 = r3.sessionStatsSnapshot;
      r4 = r6[0];
      r8 = r4.session;
      r3 = r6[1];
      r3 = Reflect.apply(r9, r0, [r8, r3]);
      r1 = null;
      r2 = r3 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r3.permissions;
      }
      if (!(r8)) {
        r2 = r6[4];
        r6 = null;
        if (r2) {
          r5 = r5[4];
          r5 = Reflect.apply(r7, r0, [r5]);
          r5 = r5.permissionSnapshot;
          r4 = r4.session;
          r6 = Reflect.apply(r5, r0, [r4]);
        }
        if (!(r6)) {
          r4 = r3;
          if (!(!(r3 == r1))) {
            r4 = {};
          }
        } else {
          r7 = r3;
          if (!(!(r7 == r1))) {
            r7 = {};
          }
          r5 = {};
          r11 = r5;
          r10 = r7;
          r7 = H.spread(r11, r10);
          H.own(r5, "permissions", r6);
          r4 = r5;
        }
        return r4;
      }
      return r3;
    }, env);
  }

  // F29666
  function make29666(env) {
    return H.capture(function fn29666() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r1 = r1[5];
            if (!r1) { block = 62; continue; }
            r2 = globalThis;
            r2 = H.globalValue("Object");
            r2 = r2.prototype;
            r4 = r2.hasOwnProperty;
            r3 = r4.call;
            if (r3 === Function.prototype.call) { block = 50; continue; }
            r2 = "goal";
            r2 = Reflect.apply(r3, r4, [r1, r2]);
            block = 59; continue;
          case 50:
            r3 = "goal";
            r2 = Reflect.apply(r4, r1, [r3]);
          case 59:
            if (r2) { block = 66; continue; }
          case 62:
            r0 = void 0;
            return r0;
          case 66:
            r5 = r1.goal;
            r1 = null;
            if (!r5) { block = 243; continue; }
            r2 = r5.goal;
            r1 = null;
            if (!r2) { block = 243; continue; }
            r7 = r5.goal;
            r2 = {};
            r8 = r2;
            r3 = H.spread(r8, r7);
            r3 = r5.createdAt;
            r0 = void 0;
            if (!(r3 === r0)) { block = 125; continue; }
            r3 = {};
            block = 144; continue;
          case 125:
            r4 = {createdAt: null};
            r6 = r5.createdAt;
            r4.createdAt = r6;
            r3 = r4;
          case 144:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.updatedAt;
            if (!(r3 === r0)) { block = 168; continue; }
            r3 = {};
            block = 187; continue;
          case 168:
            r4 = {updatedAt: null};
            r6 = r5.updatedAt;
            r4.updatedAt = r6;
            r3 = r4;
          case 187:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.roundsStarted;
            if (!(r3 === r0)) { block = 211; continue; }
            r3 = {};
            block = 230; continue;
          case 211:
            r4 = {roundsStarted: null};
            r5 = r5.roundsStarted;
            r4.roundsStarted = r5;
            r3 = r4;
          case 230:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r1 = r2;
          case 243:
            return r1;
        }
      }
    }, env);
  }

  // F29667
  function make29667(env) {
    return H.capture(function fn29667() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_sessionProjectionSnapshot = value4.sessionProjectionSnapshot;
      const value5 = env[1];
      return get_sessionProjectionSnapshot(value5);
    }, env);
  }

  // F29668
  function make29668(env) {
    return H.capture(function fn29668() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_sessionProjectionSnapshot = value4.sessionProjectionSnapshot;
      const value5 = env[1];
      return get_sessionProjectionSnapshot(value5);
    }, env);
  }

  // F29669
  function make29669(env) {
    return H.capture(function fn29669() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r0 = r3[4];
      if (r0) {
        r2 = r3[5];
        r2 = r2.permissions;
        if (!(r2)) {
          r2 = H.scope(env);
          r4 = env.p;
          r6 = r4[0];
          r5 = r4[1];
          r4 = r5[4];
          r0 = void 0;
          r4 = Reflect.apply(r6, r0, [r4]);
          r8 = r4.permissionSnapshot;
          r4 = r3[0];
          r7 = r4.session;
          r7 = Reflect.apply(r8, r0, [r7]);
          r2[0] = r7;
          if (!(r7)) {
            r1 = false;
            r2[1] = r1;
            r5 = r5[4];
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.loadPermission;
            r4 = r4.session;
            r6 = Reflect.apply(r5, r0, [r4]);
            r5 = r6.then;
            r4 = make35443(r2);
            r4 = Reflect.apply(r5, r6, [r4]);
            r4 = make35444(r2);
            return r4;
          }
          r3 = r3[6];
          r2 = make35442(r2);
          r2 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29670
  function make29670(env) {
    return H.capture(function fn29670() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = H.scope(env);
            r5 = make35445(r3);
            r3[4] = r5;
            r4 = make35446(r3);
            r3[5] = r4;
            r4 = r6[1];
            if (!r4) { block = 38; continue; }
            r1 = r6[3];
            if (r1) { block = 42; continue; }
          case 38:
            r1 = void 0;
            return r1;
          case 42:
            r1 = false;
            r3[0] = r1;
            r7 = make35447(r3);
            r3[3] = r7;
            r4 = r6[12];
            r0 = 0;
            r4.current = r0;
            r8 = r6[8];
            r4 = "";
            r2 = void 0;
            r4 = Reflect.apply(r8, r2, [r4]);
            r4 = r6[11];
            r4 = Reflect.apply(r4, r2, [r1]);
            r4 = r6[13];
            r4.current = r5;
            r8 = make35449(r3);
            r3[6] = r8;
            r9 = r6[15];
            r4 = make35448(r3);
            r9.current = r4;
            r4 = r6[16];
            r4.current = r8;
            r4 = r6[17];
            r4.current = r7;
            r4 = Reflect.apply(r5, r2, []);
            r4 = r6[18];
            r7 = r4.current;
            if (!r7) { block = 222; continue; }
            r7 = r3[1];
            if (r7) { block = 222; continue; }
            r1 = r3[0];
            if (r1) { block = 222; continue; }
            r6 = r6[14];
            r6 = r6.current;
            if (!r6) { block = 222; continue; }
            r4 = r4.current;
            if (!r4) { block = 222; continue; }
            r4 = globalThis;
            r4 = H.globalValue("setInterval");
            r6 = env.p;
            r1 = r6[4];
            r4 = Reflect.apply(r4, r2, [r5, r1]);
            r3[1] = r4;
          case 222:
            r3 = make35450(r3);
            return r3;
        }
      }
    }, env);
  }

  // F29671
  function make29671(env) {
    return H.capture(function fn29671() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[19];
      r3 = r2.current;
      if (!(r3)) {
        r3 = r1[9];
        if (!(r3)) {
          r4 = r1[16];
          r3 = r4.current;
          r0 = null;
          if (!(r3 == r0)) {
            r3 = Reflect.apply(r3, r4, []);
          }
          r4 = r1[17];
          r3 = r4.current;
          if (!(r3 == r0)) {
            r3 = Reflect.apply(r3, r4, []);
          }
          r0 = void 0;
          return r0;
        }
        r4 = r1[13];
        r3 = r4.current;
        r0 = null;
        if (!(r3 == r0)) {
          r3 = Reflect.apply(r3, r4, []);
        }
        r4 = r1[15];
        r3 = r4.current;
        if (!(r3 == r0)) {
          r3 = Reflect.apply(r3, r4, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r2.current = r0;
      r2 = r1[9];
      if (!(r2)) {
        r3 = r1[16];
        r2 = r3.current;
        r0 = null;
        if (!(r2 == r0)) {
          r2 = Reflect.apply(r2, r3, []);
        }
        r2 = r1[17];
        r1 = r2.current;
        if (!(r1 == r0)) {
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29672
  function make29672(env) {
    return H.capture(function fn29672() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[2];
            if (r2) { block = 31; continue; }
            r3 = r1[16];
            r2 = r3.current;
            r0 = null;
            if (r2 == r0) { block = 50; continue; }
            r2 = Reflect.apply(r2, r3, []);
            block = 50; continue;
          case 31:
            r2 = r1[15];
            r1 = r2.current;
            r0 = null;
            if (r1 == r0) { block = 50; continue; }
            r1 = Reflect.apply(r1, r2, []);
          case 50:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29673
  function make29673(env) {
    return H.capture(function fn29673() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make35451(scope));
    }, env);
  }

  // F29674
  function make29674(env) {
    return H.capture(function fn29674() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[13];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29675
  function make29675(env) {
    return H.capture(function fn29675() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[10];
      r1 = r4.agentTeam;
      r2 = globalThis;
      r2 = H.globalValue("Object");
      r2 = r2.prototype;
      r6 = r2.hasOwnProperty;
      r5 = r6.call;
      if (!(r5 === Function.prototype.call)) {
        r2 = "todos";
        r2 = Reflect.apply(r5, r6, [r4, r2]);
      } else {
        r5 = "todos";
        r2 = Reflect.apply(r6, r4, [r5]);
      }
      r0 = void 0;
      r0 = r1 !== r0;
      if (!(r0)) {
        if (!(r2)) {
          r1 = r3[5];
          return r1;
        }
      }
      r1 = {};
      r7 = r3[5];
      r8 = r1;
      r3 = H.spread(r8, r7);
      if (!(r0)) {
        r3 = {};
      } else {
        r5 = {agentTeam: null};
        r6 = r4.agentTeam;
        r5.agentTeam = r6;
        r3 = r5;
      }
      r8 = r1;
      r7 = r3;
      r3 = H.spread(r8, r7);
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {todos: null};
        r4 = r4.todos;
        r3.todos = r4;
        r2 = r3;
      }
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F35442
  function make35442(env) {
    return H.capture(function fn35442(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = r3.permissions;
      r0 = r3;
      if (!(r1)) {
        r2 = env;
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r2 = r2[0];
        H.own(r1, "permissions", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F35443
  function make35443(env) {
    return H.capture(function fn35443(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r3 = env;
      r0 = r3[1];
      if (!(r0)) {
        if (r2) {
          r2 = env.p;
          r2 = r2[6];
          r0 = void 0;
          r1 = make37934(r1);
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35444
  function make35444(env) {
    return H.capture(function fn35444() {
      env[1] = true;
      return void 0;
    }, env);
  }

  // F35445 · refresh
  function make35445(env) {
    return H.capture(function refresh(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F35446 · _refresh
  function make35446(env) {
    return H.capture(function _refresh() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make37935(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F35447 · stopRetry
  function make35447(env) {
    return H.capture(function stopRetry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[2];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[2];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      r1[2] = r0;
      return r0;
    }, env);
  }

  // F35448 · startPolling
  function make35448(env) {
    return H.capture(function startPolling() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[1];
      if (!(r2)) {
        r0 = r3[0];
        if (!(r0)) {
          r2 = env.p;
          r4 = r2[14];
          r4 = r4.current;
          if (r4) {
            r2 = r2[18];
            r2 = r2.current;
            if (r2) {
              r2 = globalThis;
              r4 = H.globalValue("setInterval");
              r2 = r3[4];
              r5 = env.p.p;
              r1 = r5[4];
              r0 = void 0;
              r2 = Reflect.apply(r4, r0, [r2, r1]);
              r3[1] = r2;
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35449 · stopPolling
  function make35449(env) {
    return H.capture(function stopPolling() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearInterval");
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      r1[1] = r0;
      return r0;
    }, env);
  }

  // F35450
  function make35450(env) {
    return H.capture(function fn35450() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = true;
      r1[0] = r0;
      r2 = env.p;
      r3 = r2[13];
      r0 = null;
      r3.current = r0;
      r3 = r2[15];
      r3.current = r0;
      r3 = r2[16];
      r3.current = r0;
      r2 = r2[17];
      r2.current = r0;
      r2 = r1[6];
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r2 = r1[1];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearInterval");
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      r1[1] = r0;
      r2 = r1[3];
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r2 = r1[2];
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[2];
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r1[2] = r0;
      return r0;
    }, env);
  }

  // F35451 · ?anon_0_
  function make35451(env) {
    return H.capture(function fn35451() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 382; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = true;
              r10 = void 0;
              r9 = env.p;
              r8 = false;
              if (r13 === r7) { block = 348; continue; }
            case 53:
              handler = 313;
              r2 = r4;
              r1[4] = r4;
              r13 = r1[1];
              if (r12 === r13) { block = 187; continue; }
              if (r5 === r13) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 116; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[11];
              r13 = Reflect.apply(r13, r10, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 116:
              handler = 313;
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[11];
              r13 = Reflect.apply(r13, r10, [r8]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 152:
              handler = 313;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 161:
              handler = 313;
              r14 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14[11];
              r14 = Reflect.apply(r14, r10, [r8]);
              throw r13;
            case 187:
              handler = 313;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 285; continue; }
              r1[0] = r9;
              r13 = r9[13];
              r14 = r13.current;
              if (r14) { block = 230; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 230:
              handler = 313;
              r13 = r9[11];
              r13 = Reflect.apply(r13, r10, [r11]);
              r1[3] = r5;
              r13 = {fresh: true};
              r14 = Reflect.apply(r14, r10, [r13]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 285:
              handler = 313;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 304:
              handler = 313;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 313:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 339; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 339:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 348:
              handler = -1;
              if (r3 === r5) { block = 380; continue; }
              if (r3 === r4) { block = 368; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 368:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 380:
              handler = -1;
              throw r0;
            case 382:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37934
  function make37934(env) {
    return H.capture(function fn37934(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = r3.permissions;
      r0 = r3;
      if (!(r1)) {
        r2 = env;
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r2 = r2[0];
        H.own(r1, "permissions", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37935
  function make37935(env) {
    return H.capture(function fn37935(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38772(scope));
    }, env);
  }

  // F38772 · ?anon_0_
  function make38772(env) {
    return H.capture(function fn38772(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1172; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p;
              r11 = globalThis;
              r10 = "err.stats.withCode";
              r9 = "goal";
              r8 = "";
              if (r16 === r7) { block = 1138; continue; }
            case 67:
              handler = 1103;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 989; continue; }
              if (r5 === r16) { block = 497; continue; }
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 465; continue; }
              r16 = r1[1];
              r17 = r1[2];
              r16[0] = r0;
              r18 = r17[0];
              if (r18) { block = 456; continue; }
              r18 = r17.p;
              r19 = r18[12];
              r19.current = r15;
              r18 = r18[8];
              r18 = Reflect.apply(r18, r13, [r8]);
              r17 = r17[3];
              r17 = Reflect.apply(r17, r13, []);
              r16 = r16[0];
              r16 = r16.permissions;
              if (!r16) { block = 236; continue; }
              r16 = r1[1];
              r17 = r1[2];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r13, [r18]);
              r18 = r18.rememberPermission;
              r17 = r17.p;
              r17 = r17[0];
              r17 = r17.session;
              r16 = r16[0];
              r16 = r16.permissions;
              r16 = Reflect.apply(r18, r13, [r17, r16]);
            case 236:
              handler = 1103;
              r16 = r1[1];
              r18 = r1[2];
              r17 = r18.p;
              r20 = r17[6];
              r19 = make39149(r16);
              r19 = Reflect.apply(r20, r13, [r19]);
              r18 = r18.p.p;
              r20 = r18[0];
              r19 = r18[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r13, [r19]);
              r22 = r19.rememberSessionStats;
              r19 = r17[0];
              r21 = r19.session;
              r20 = r17[1];
              r19 = r16[0];
              r19 = Reflect.apply(r22, r13, [r21, r20, r19]);
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.clearSessionProjection;
              r18 = r17[1];
              r17 = r17[0];
              r17 = r17.session;
              r17 = Reflect.apply(r19, r13, [r18, r17]);
              r16 = r16[0];
              if (!r16) { block = 456; continue; }
              r17 = r1[1];
              r16 = H.globalValue("Object");
              r16 = r16.prototype;
              r18 = r16.hasOwnProperty;
              r16 = r18.call;
              r17 = r17[0];
              if (r16 === Function.prototype.call) { block = 404; continue; }
              r16 = Reflect.apply(r16, r18, [r17, r9]);
              block = 409; continue;
            case 404:
              handler = 1103;
              r16 = Reflect.apply(r18, r17, [r9]);
            case 409:
              handler = 1103;
              if (!r16) { block = 456; continue; }
              r16 = r1[1];
              r18 = r1[2];
              r17 = r18.p;
              r17 = r17[7];
              r18 = r18.p.p;
              r18 = r18[6];
              r16 = r16[0];
              r16 = r16.goal;
              r16 = Reflect.apply(r18, r13, [r16]);
              r16 = Reflect.apply(r17, r13, [r16]);
            case 456:
              handler = 1103;
              r1[4] = r15;
              block = 951; continue;
            case 465:
              handler = 1103;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 488:
              handler = 1103;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 497:
              handler = 1103;
              r18 = r1[1];
              r16 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r15;
              r18[2] = r17;
              r17 = r16[0];
              if (r17) { block = 970; continue; }
              r17 = r16.p;
              r19 = r17[12];
              r18 = r19.current;
              r18 = r18 + r5;
              r19.current = r18;
              r17 = r17[12];
              r17 = r17.current;
              r16 = r16.p.p;
              r16 = r16[5];
              if (!(r17 >= r16)) { block = 839; continue; }
              r18 = r1[1];
              r16 = r1[2];
              r17 = r16.p;
              r17 = r17[8];
              r18 = r18[2];
              r16 = r16.p.p;
              r19 = r16[0];
              r16 = r16[1];
              r16 = r16[7];
              r16 = Reflect.apply(r19, r13, [r16]);
              r16 = r16.ApiError;
              r16 = r18 instanceof r16;
              if (!r16) { block = 647; continue; }
              r16 = r1[1];
              r16 = r16[2];
              r16 = r16.code;
              if (r16) { block = 716; continue; }
            case 647:
              handler = 1103;
              r18 = r1[1];
              r16 = r1[2];
              r16 = r16.p.p;
              r20 = r16[0];
              r19 = r16[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r19.errMsg;
              r18 = r18[2];
              r20 = r16[0];
              r16 = r16[1];
              r16 = r16[8];
              r16 = Reflect.apply(r20, r13, [r16]);
              r16 = r16.t;
              r16 = Reflect.apply(r19, r13, [r18, r16]);
              block = 834; continue;
            case 716:
              handler = 1103;
              r21 = r1[1];
              r18 = r1[2];
              r20 = r18.p.p;
              r19 = r20[0];
              r18 = r20[1];
              r18 = r18[8];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.t;
              r18 = {code: null, message: null};
              r22 = r21[2];
              r22 = r22.code;
              r18.code = r22;
              r23 = r20[0];
              r22 = r20[1];
              r22 = r22[9];
              r22 = Reflect.apply(r23, r13, [r22]);
              r22 = r22.errMsg;
              r21 = r21[2];
              r23 = r20[0];
              r20 = r20[1];
              r20 = r20[8];
              r20 = Reflect.apply(r23, r13, [r20]);
              r20 = r20.t;
              r20 = Reflect.apply(r22, r13, [r21, r20]);
              r18.message = r20;
              r16 = Reflect.apply(r19, r13, [r10, r18]);
            case 834:
              handler = 1103;
              r16 = Reflect.apply(r17, r13, [r16]);
            case 839:
              handler = 1103;
              r17 = r1[2];
              r16 = r17[1];
              if (!(r16 === r13)) { block = 951; continue; }
              r16 = r1[1];
              r18 = r17.p.p;
              r19 = r18[7];
              r22 = H.globalValue("Math");
              r21 = r22.min;
              r18 = r17.p;
              r18 = r18[12];
              r18 = r18.current;
              r20 = r18 - r5;
              r18 = r19.length;
              r18 = r18 - r5;
              r18 = Reflect.apply(r21, r22, [r20, r18]);
              r18 = r19[r18];
              r16[1] = r18;
              r18 = r17[3];
              r18 = Reflect.apply(r18, r13, []);
              r19 = H.globalValue("setTimeout");
              r18 = r16[1];
              r16 = r16.p;
              r16 = make39150(r16);
              r16 = Reflect.apply(r19, r13, [r16, r18]);
              r17[2] = r16;
            case 951:
              handler = 1103;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 970:
              handler = 1103;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 989:
              handler = 1103;
              if (r3 === r5) { block = 1094; continue; }
              if (r3 === r4) { block = 1075; continue; }
              r1[2] = r14;
              r16 = H.scope(r14);
              r1[1] = r16;
              r19 = r1[0];
              r16[0] = r13;
              r16[1] = r13;
              r1[4] = r5;
              r18 = r12[0];
              r17 = r18.stats;
              r16 = r12[1];
              r17 = Reflect.apply(r17, r18, [r16, r19]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1075:
              handler = 1103;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1094:
              handler = 1103;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1103:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[3] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 1129; continue; }
              r1[5] = r5;
              block = 67; continue;
            case 1129:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1138:
              handler = -1;
              if (r3 === r5) { block = 1170; continue; }
              if (r3 === r4) { block = 1158; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1158:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1170:
              handler = -1;
              throw r0;
            case 1172:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39149
  function make39149(env) {
    return H.capture(function fn39149(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = r1[0];
            r0 = r0.permissions;
            if (r0) { block = 55; continue; }
            r2 = arg1;
            r0 = r2.permissions;
            if (!r0) { block = 55; continue; }
            r0 = {};
            r4 = r1[0];
            r5 = r0;
            r3 = H.spread(r5, r4);
            r2 = r2.permissions;
            H.own(r0, "permissions", r2);
            block = 59; continue;
          case 55:
            r0 = r1[0];
          case 59:
            return r0;
        }
      }
    }, env);
  }

  // F39150
  function make39150(env) {
    return H.capture(function fn39150() {
      env[2] = void 0;
      const value = env[4];
      value();
      return void 0;
    }, env);
  }

  return make2924(void 0);
};
