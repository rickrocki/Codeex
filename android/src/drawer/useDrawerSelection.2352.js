// Metro 2352 · useDrawerSelection
module.exports = function(H) {
  // F2353
  function make2353(env) {
    return H.capture(function module2352(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make16365(scope);
      const fn_drawerSelectionSnapshot = make16375(scope);
      scope[8] = fn_drawerSelectionSnapshot;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.drawerSelectionSnapshot = fn_drawerSelectionSnapshot;
      exports.drawerSessionKey = make16366(void 0);
      exports.drawerWorkspaceKey = make16367(void 0);
      exports.enterDrawerSelection = make16368(scope);
      exports.exitDrawerSelection = make16370(scope);
      exports.isDrawerSelectionActive = make16369(scope);
      exports.isDrawerSessionSelected = make16371(scope);
      exports.isDrawerWorkspaceSelected = make16372(scope);
      exports.toggleDrawerSession = make16373(scope);
      exports.toggleDrawerWorkspace = make16374(scope);
      exports.useDrawerSelection = make16376(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = false;
      scope[4] = null;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[5] = value4;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[6] = value6;
      return void 0;
    }, env);
  }

  // F16365 · emit
  function make16365(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[6];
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

  // F16366 · drawerSessionKey
  function make16366(env) {
    return H.capture(function drawerSessionKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg2;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r4 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r1 = "s:";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  // F16367 · drawerWorkspaceKey
  function make16367(env) {
    return H.capture(function drawerWorkspaceKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg2;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r4 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r1 = "w:";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  // F16368 · enterDrawerSelection
  function make16368(env) {
    return H.capture(function enterDrawerSelection() {
      env[3] = true;
      env[4] = null;
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      env[5] = value2;
      const value3 = env[7];
      value3();
      return void 0;
    }, env);
  }

  // F16369 · isDrawerSelectionActive
  function make16369(env) {
    return H.capture(function isDrawerSelectionActive() {
      return env[3];
    }, env);
  }

  // F16370 · exitDrawerSelection
  function make16370(env) {
    return H.capture(function exitDrawerSelection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r0 = r2[3];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r2[3] = r0;
      r0 = null;
      r2[4] = r0;
      r3 = globalThis;
      r3 = H.globalValue("Map");
      r4 = void 0;
      r5 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r2[5] = r3;
      r2 = r2[7];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F16371 · isDrawerSessionSelected
  function make16371(env) {
    return H.capture(function isDrawerSessionSelected(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg2;
      r1 = env;
      r3 = r1[5];
      r2 = r3.has;
      r0 = null;
      if (!(!(r7 == r0))) {
        r7 = "";
      }
      r6 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ":";
      r1 = "s:";
      r1 = Reflect.apply(r5, r1, [r7, r4, r6]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F16372 · isDrawerWorkspaceSelected
  function make16372(env) {
    return H.capture(function isDrawerWorkspaceSelected(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg2;
      r1 = env;
      r3 = r1[5];
      r2 = r3.has;
      r0 = null;
      if (!(!(r7 == r0))) {
        r7 = "";
      }
      r6 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ":";
      r1 = "w:";
      r1 = Reflect.apply(r5, r1, [r7, r4, r6]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F16373 · toggleDrawerSession
  function make16373(env) {
    return H.capture(function toggleDrawerSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r5 = r3[4];
      r4 = "workspaces";
      if (!(r5 === r4)) {
        r9 = arg1;
        r8 = arg2;
        r10 = r9.sessionId;
        r1 = null;
        r7 = r8;
        if (!(!(r7 == r1))) {
          r7 = "";
        }
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = ":";
        r4 = "s:";
        r6 = Reflect.apply(r6, r4, [r7, r5, r10]);
        r5 = r3[5];
        r4 = r5.has;
        r4 = Reflect.apply(r4, r5, [r6]);
        if (!(r4)) {
          r2 = true;
          r3[3] = r2;
          r4 = "sessions";
          r3[4] = r4;
          r7 = r3[5];
          r5 = r7.set;
          r4 = {session: null, deviceId: null};
          r4.session = r9;
          r4.deviceId = r8;
          r4 = Reflect.apply(r5, r7, [r6, r4]);
        } else {
          r5 = r3[5];
          r4 = r5.delete;
          r4 = Reflect.apply(r4, r5, [r6]);
        }
        r4 = r3[5];
        r4 = r4.size;
        r0 = 0;
        if (!(!(r4 === r0))) {
          r3[4] = r1;
        }
        r3 = r3[7];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F16374 · toggleDrawerWorkspace
  function make16374(env) {
    return H.capture(function toggleDrawerWorkspace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r5 = r3[4];
      r4 = "sessions";
      if (!(r5 === r4)) {
        r8 = arg1;
        r9 = r8.workspaceId;
        r7 = r8.deviceId;
        r1 = null;
        if (!(!(r7 == r1))) {
          r7 = "";
        }
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = ":";
        r4 = "w:";
        r6 = Reflect.apply(r6, r4, [r7, r5, r9]);
        r5 = r3[5];
        r4 = r5.has;
        r4 = Reflect.apply(r4, r5, [r6]);
        if (!(r4)) {
          r2 = true;
          r3[3] = r2;
          r4 = "workspaces";
          r3[4] = r4;
          r7 = r3[5];
          r5 = r7.set;
          r4 = {workspace: null};
          r4.workspace = r8;
          r4 = Reflect.apply(r5, r7, [r6, r4]);
        } else {
          r5 = r3[5];
          r4 = r5.delete;
          r4 = Reflect.apply(r4, r5, [r6]);
        }
        r4 = r3[5];
        r4 = r4.size;
        r0 = 0;
        if (!(!(r4 === r0))) {
          r3[4] = r1;
        }
        r3 = r3[7];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F16375 · drawerSelectionSnapshot
  function make16375(env) {
    return H.capture(function drawerSelectionSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r6 = void 0;
              r7 = void 0;
              r3 = [];
              r2 = [];
              r1 = [];
              r5 = r4[5];
              r0 = r5.values;
              r8 = Reflect.apply(r0, r5, []);
              r0 = r8;
              r5 = H.begin(r0);
            case 38:
              handler = -1;
              r8 = r0;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r6) { block = 155; continue; }
              handler = 148;
              r7 = r8;
              r8 = r8.session;
              if (!r8) { block = 115; continue; }
              r9 = r3.push;
              r10 = r7;
              r8 = r10.session;
              r8 = Reflect.apply(r9, r3, [r8]);
              r9 = r2.push;
              r8 = {session: null, deviceId: null};
              r11 = r10.session;
              r8.session = r11;
              r10 = r10.deviceId;
              r8.deviceId = r10;
              r8 = Reflect.apply(r9, r2, [r8]);
            case 115:
              handler = 148;
              r8 = r7;
              r8 = r8.workspace;
              if (!r8) { block = 146; continue; }
              r9 = r1.push;
              r8 = r7;
              r8 = r8.workspace;
              r8 = Reflect.apply(r9, r1, [r8]);
            case 146:
              handler = 148;
              block = 38; continue;
            case 148:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 155:
              handler = -1;
              r0 = {active: null, kind: null, count: null, sessions: null, sessionTargets: null, workspaces: null};
              r5 = r4[3];
              r0.active = r5;
              r5 = r4[4];
              r0.kind = r5;
              r4 = r4[5];
              r4 = r4.size;
              r0.count = r4;
              r0.sessions = r3;
              r0.sessionTargets = r2;
              r0.workspaces = r1;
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

  // F16376 · useDrawerSelection
  function make16376(env) {
    return H.capture(function useDrawerSelection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[8];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make26874(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F26874 · t0
  function make26874(env) {
    return H.capture(function t0() {
      const scope = H.scope(env);
      const fn_listener = make33940(env);
      scope[0] = fn_listener;
      const get_p = env.p;
      const value = get_p[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [fn_listener]);
      const value2 = env[0];
      const value3 = get_p[8];
      const value4 = value3();
      value2(value4);
      return make33941(scope);
    }, env);
  }

  // F33940 · listener
  function make33940(env) {
    return H.capture(function listener() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[8];
      const value3 = value2();
      return value(value3);
    }, env);
  }

  // F33941
  function make33941(env) {
    return H.capture(function fn33941() {
      const value = env.p.p;
      const value2 = value[6];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return void 0;
    }, env);
  }

  return make2353(void 0);
};
