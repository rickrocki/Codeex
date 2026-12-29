// Metro 2425 · useNetworkHealthPatrol
module.exports = function(H) {
  // F2426
  function make2426(env) {
    return H.capture(function module2425(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useNetworkHealthPatrol = make16758(scope);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      scope[5] = 2000;
      scope[6] = 8000;
      return void 0;
    }, env);
  }

  // F16758 · useNetworkHealthPatrol
  function make16758(env) {
    return H.capture(function useNetworkHealthPatrol(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg3;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = {devices: null, deviceApis: null};
      value2.devices = arg1;
      value2.deviceApis = arg2;
      const value3 = get_useRef(value2);
      scope[1] = value3;
      const value4 = {devices: null, deviceApis: null};
      value4.devices = arg1;
      value4.deviceApis = arg2;
      value3.current = value4;
      const get_useRef2 = value.useRef;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      const value7 = get_useRef2(value6);
      scope[2] = value7;
      const get_useRef3 = value.useRef;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      const value10 = get_useRef3(value9);
      scope[3] = value10;
      const get_useEffect = value.useEffect;
      const value11 = [];
      const value12 = make27260(scope);
      get_useEffect(value12, value11);
      return void 0;
    }, env);
  }

  // F27260
  function make27260(env) {
    return H.capture(function fn27260() {
      const scope = H.scope(env);
      scope[0] = true;
      const value = [];
      scope[1] = value;
      const value2 = [];
      scope[2] = value2;
      scope[3] = make34169(scope);
      const scope2 = H.scope(scope);
      const get_p = env.p;
      const value3 = get_p[2];
      const get_default = value3.default;
      const value4 = make37468(scope2);
      const value5 = get_default(value4);
      scope2[0] = value5;
      scope[4] = make37469(scope2);
      scope[5] = make34170(env);
      scope[6] = make34171(scope);
      const value6 = get_p[0];
      const value7 = get_p[1];
      const value8 = value7[10];
      const value9 = value6(value8);
      const get_onStartupSettled = value9.onStartupSettled;
      const value10 = make34172(scope);
      const value11 = get_onStartupSettled(value10);
      scope[7] = value11;
      const value12 = value7[8];
      const value13 = value6(value12);
      const get_subscribeNetworkChange = value13.subscribeNetworkChange;
      const value14 = make34173(scope);
      const value15 = get_subscribeNetworkChange(value14);
      scope[8] = value15;
      const value16 = get_p[4];
      const get_AppState = value16.AppState;
      const get_addEventListener = get_AppState.addEventListener;
      const value17 = make34174(scope);
      const value18 = Reflect.apply(get_addEventListener, get_AppState, ["change", value17]);
      scope[9] = value18;
      return make34175(scope);
    }, env);
  }

  // F34169 · arm
  function make34169(env) {
    return H.capture(function arm(arg1, arg2) {
      const value = env[1];
      const get_push = value.push;
      const global_setTimeout = H.globalValue("setTimeout");
      const value2 = global_setTimeout(arg1, arg2);
      Reflect.apply(get_push, value, [value2]);
      return void 0;
    }, env);
  }

  // F34170 · firstListSettled
  function make34170(env) {
    return H.capture(function firstListSettled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = env;
              r0 = r0[1];
              r1 = r0.current;
              r0 = r1.devices;
              r4 = r1.deviceApis;
              r3 = r0;
              r1 = H.begin(r3);
              r2 = env.p;
              r0 = 0;
            case 41:
              handler = -1;
              r8 = r3;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r9 = r1;
              if (r9 === r5) { block = 167; continue; }
              handler = 160;
              r9 = r4.get;
              r8 = r8.deviceId;
              r8 = Reflect.apply(r9, r4, [r8]);
              r7 = r8;
              if (r8) { block = 78; continue; }
              block = 41; continue;
            case 78:
              handler = 156;
              r9 = r2[0];
              r8 = r2[1];
              r8 = r8[9];
              r8 = Reflect.apply(r9, r5, [r8]);
              r9 = r8.getSessionStore;
              r8 = r7;
              r9 = Reflect.apply(r9, r5, [r8]);
              r8 = r9.getSnapshot;
              r8 = Reflect.apply(r8, r9, []);
              r6 = r8;
              r8 = r8.syncedAt;
              if (r8 > r0) { block = 146; continue; }
              r8 = r6;
              r8 = r8.loading;
              if (!r8) { block = 146; continue; }
              block = 158; continue;
            case 146:
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              r8 = true;
              return r8;
            case 156:
              handler = 160;
              r8 = caught;
            case 158:
              handler = 160;
              block = 41; continue;
            case 160:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 167:
              handler = -1;
              r0 = false;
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

  // F34171 · runFirstRound
  function make34171(env) {
    return H.capture(function runFirstRound() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = void 0;
              r9 = void 0;
              r1 = r3[0];
              if (r1) { block = 16; continue; }
              return r0;
            case 16:
              handler = -1;
              r8 = H.scope(env);
              r1 = false;
              r8[0] = r1;
              r4 = [];
              r8[1] = r4;
              r1 = make37470(r8);
              r8[2] = r1;
              r2 = r3[5];
              r2 = Reflect.apply(r2, r0, []);
              if (r2) { block = 216; continue; }
              r2 = env.p;
              r2 = r2[1];
              r5 = r2.current;
              r2 = r5.devices;
              r7 = r5.deviceApis;
              r5 = r2;
              r6 = H.begin(r5);
              r2 = env.p.p;
            case 89:
              handler = -1;
              r10 = r5;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r0) { block = 196; continue; }
              handler = 189;
              r11 = r7.get;
              r10 = r10.deviceId;
              r10 = Reflect.apply(r11, r7, [r10]);
              r9 = r10;
              if (r10) { block = 126; continue; }
              block = 89; continue;
            case 126:
              handler = 185;
              r11 = r4.push;
              r12 = r2[0];
              r10 = r2[1];
              r10 = r10[9];
              r10 = Reflect.apply(r12, r0, [r10]);
              r12 = r10.getSessionStore;
              r10 = r9;
              r13 = Reflect.apply(r12, r0, [r10]);
              r12 = r13.subscribe;
              r10 = make37471(r8);
              r10 = Reflect.apply(r12, r13, [r10]);
              r10 = Reflect.apply(r11, r4, [r10]);
              block = 187; continue;
            case 185:
              handler = 189;
              r10 = caught;
            case 187:
              handler = 189;
              block = 89; continue;
            case 189:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 196:
              handler = -1;
              r3[2] = r4;
              r3 = r3[3];
              r2 = r2[6];
              r2 = Reflect.apply(r3, r0, [r1, r2]);
              return r0;
            case 216:
              handler = -1;
              r1 = Reflect.apply(r1, r0, []);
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

  // F34172
  function make34172(env) {
    return H.capture(function fn34172() {
      const value = env[6];
      const value2 = env.p.p;
      const value3 = value2[5];
      const value4 = env[1];
      const get_push = value4.push;
      const global_setTimeout = H.globalValue("setTimeout");
      const value5 = global_setTimeout(value, value3);
      Reflect.apply(get_push, value4, [value5]);
      return void 0;
    }, env);
  }

  // F34173
  function make34173(env) {
    return H.capture(function fn34173(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = "restored";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env.p.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[8];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.isRecentFlapRestore;
        r1 = Reflect.apply(r1, r0, []);
        if (!(r1)) {
          r1 = env;
          r2 = env.p;
          r2 = r2[2];
          r3 = r2.current;
          r2 = r3.clear;
          r2 = Reflect.apply(r2, r3, []);
          r1 = r1[4];
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34174
  function make34174(env) {
    return H.capture(function fn34174(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = "active";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34175
  function make34175(env) {
    return H.capture(function fn34175() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = false;
              r1[0] = r0;
              r2 = r1[7];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              r2 = r1[1];
              r4 = r2;
              r3 = H.begin(r4);
              r2 = globalThis;
            case 31:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 65; continue; }
              handler = 58;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 31; continue;
            case 58:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 65:
              handler = -1;
              r4 = r1[2];
              r2 = r4;
              r3 = H.begin(r2);
            case 75:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 102; continue; }
              handler = 95;
              r4 = Reflect.apply(r4, r0, []);
              block = 75; continue;
            case 95:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 102:
              handler = -1;
              r2 = [];
              r1[2] = r2;
              r2 = r1[8];
              r2 = Reflect.apply(r2, r0, []);
              r2 = r1[9];
              r1 = r2.remove;
              r1 = Reflect.apply(r1, r2, []);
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

  // F37468
  function make37468(env) {
    return H.capture(function fn37468() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38581(scope));
    }, env);
  }

  // F37469 · patrol
  function make37469(env) {
    return H.capture(function patrol() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F37470 · fire
  function make37470(env) {
    return H.capture(function fire() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              if (r0) { block = 87; continue; }
              r0 = true;
              r1[0] = r0;
              r0 = r1[1];
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 28:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 55; continue; }
              handler = 48;
              r4 = Reflect.apply(r4, r0, []);
              block = 28; continue;
            case 48:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 55:
              handler = -1;
              r2 = r1[1];
              r1 = 0;
              r2.length = r1;
              r1 = env.p;
              r2 = r1[0];
              if (!r2) { block = 85; continue; }
              r1 = r1[4];
              r1 = Reflect.apply(r1, r0, []);
            case 85:
              handler = -1;
              return r0;
            case 87:
              handler = -1;
              r0 = void 0;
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

  // F37471
  function make37471(env) {
    return H.capture(function fn37471() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = env.p;
      r2 = r2[5];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, []);
      if (r1) {
        r2 = env;
        r2 = r2[2];
        r1 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F38581 · ?anon_0_
  function make38581(env) {
    return H.capture(function fn38581() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1644; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = 4;
              r11 = globalThis;
              r10 = env.p;
              r9 = r10.p;
              r8 = 5;
              if (r15 === r7) { block = 1610; continue; }
            case 61:
              handler = 1549;
              r2 = r4;
              r1[8] = r4;
              r15 = r1[7];
              if (r14 === r15) { block = 849; continue; }
              if (r5 === r15) { block = 829; continue; }
              if (r4 === r15) { block = 781; continue; }
              if (r7 === r15) { block = 729; continue; }
              if (r12 === r15) { block = 497; continue; }
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 419; continue; }
              r19 = r1[3];
              r15 = r1[4];
              r19[6] = r0;
              r16 = r15.p;
              r16 = r16[0];
              if (r16) { block = 205; continue; }
              r1[6] = r5;
              r16 = r15.p.p;
              r16 = r16[3];
              r18 = r16.current;
              r17 = r18.delete;
              r16 = r19[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[6] = r14;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 205:
              handler = 1549;
              r20 = r15.p.p.p;
              r16 = r20[0];
              r15 = r20[1];
              r15 = r15[6];
              r15 = Reflect.apply(r16, r13, [r15]);
              r17 = r15.reportNetworkHealth;
              r16 = r19[3];
              r18 = r20[0];
              r15 = r20[1];
              r15 = r15[7];
              r15 = Reflect.apply(r18, r13, [r15]);
              r18 = r15.buildHealthContext;
              r15 = {session: null, networkType: null, phoneAddress: null, routes: null, deviceReachable: null, diag: null, credentialOk: true, checkedAt: null};
              r21 = r19[4];
              r21 = r21.session;
              r15.session = r21;
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[8];
              r21 = Reflect.apply(r22, r13, [r21]);
              r21 = r21.currentNetworkType;
              r21 = Reflect.apply(r21, r13, []);
              r15.networkType = r21;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[8];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.currentNetworkAddress;
              r20 = Reflect.apply(r20, r13, []);
              r15.phoneAddress = r20;
              r20 = r19[5];
              r20 = r20.routes;
              r15.routes = r20;
              r20 = r19[5];
              r20 = r20.deviceReachable;
              r15.deviceReachable = r20;
              r19 = r19[6];
              r15.diag = r19;
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r19 = Reflect.apply(r19, r20, []);
              r15.checkedAt = r19;
              r15 = Reflect.apply(r18, r13, [r15]);
              r15 = Reflect.apply(r17, r13, [r16, r15]);
              r1[6] = r4;
              block = 733; continue;
            case 419:
              handler = 1549;
              r1[6] = r5;
              r15 = r1[3];
              r16 = r1[4];
              r16 = r16.p.p;
              r16 = r16[3];
              r17 = r16.current;
              r16 = r17.delete;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 488:
              handler = 1549;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 497:
              handler = 1549;
              if (r3 === r5) { block = 720; continue; }
              if (r3 === r4) { block = 651; continue; }
              r15 = r1[3];
              r16 = r1[4];
              r15[5] = r0;
              r17 = r16.p;
              r17 = r17[0];
              if (r17) { block = 595; continue; }
              r1[6] = r5;
              r16 = r16.p.p;
              r16 = r16[3];
              r18 = r16.current;
              r17 = r18.delete;
              r16 = r15[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[6] = r14;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 595:
              handler = 1549;
              r16 = r15[4];
              r15 = r16.relayDiagnostics;
              r17 = Reflect.apply(r15, r16, []);
              r16 = r17.catch;
              r15 = make39063(r13);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 651:
              handler = 1549;
              r1[6] = r5;
              r15 = r1[3];
              r16 = r1[4];
              r16 = r16.p.p;
              r16 = r16[3];
              r17 = r16.current;
              r16 = r17.delete;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 720:
              handler = 1549;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 729:
              handler = 1549;
              r1[6] = r4;
            case 733:
              handler = 1549;
              r1[6] = r5;
              r15 = r1[3];
              r16 = r1[4];
              r16 = r16.p.p;
              r16 = r16[3];
              r17 = r16.current;
              r16 = r17.delete;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r14;
              block = 997; continue;
            case 781:
              handler = 1549;
              r16 = r1[3];
              r17 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r5;
              r17 = r17.p.p;
              r17 = r17[3];
              r18 = r17.current;
              r17 = r18.delete;
              r16 = r16[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              throw r15;
            case 829:
              handler = 1549;
              r15 = r1[5];
              r6 = r15;
              r1[6] = r14;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 849:
              handler = 1549;
              if (r3 === r5) { block = 1540; continue; }
              if (r3 === r4) { block = 1521; continue; }
              r1[4] = r10;
              r17 = H.scope(null);
              r1[3] = r17;
              r17[0] = r13;
              r17[1] = r13;
              r17[2] = r13;
              r17[3] = r13;
              r17[4] = r13;
              r17[5] = r13;
              r17[6] = r13;
              r15 = r9[0];
              if (r15) { block = 931; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 931:
              handler = 1549;
              r16 = H.globalValue("Date");
              r15 = r16.now;
              r15 = Reflect.apply(r15, r16, []);
              r17[0] = r15;
              r15 = r10.p.p;
              r15 = r15[1];
              r16 = r15.current;
              r15 = r16.devices;
              r16 = r16.deviceApis;
              r17[1] = r16;
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 997:
              handler = 1549;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
              r16 = r15;
              r1[0] = r16;
              if (r16 === r13) { block = 1502; continue; }
              r15 = r1[3];
              r17 = r1[4];
              r1[6] = r5;
              r15[2] = r18;
              r17 = r17.p;
              r17 = r17[0];
              if (r17) { block = 1076; continue; }
              r1[6] = r14;
              H.close(r16, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1076:
              handler = 1549;
              r16 = r15[2];
              r16 = r16.deviceId;
              r15[3] = r16;
              r15 = r15[3];
              if (!r15) { block = 1493; continue; }
              r15 = r1[3];
              r15 = r15[2];
              r16 = r15.online;
              r15 = false;
              if (r16 === r15) { block = 1493; continue; }
              r15 = r1[3];
              r18 = r15[1];
              r17 = r18.get;
              r16 = r15[3];
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[4] = r16;
              r15 = r15[4];
              if (!r15) { block = 1484; continue; }
              r15 = r1[3];
              r16 = r1[4];
              r16 = r16.p.p;
              r16 = r16[3];
              r17 = r16.current;
              r16 = r17.has;
              r15 = r15[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 1484; continue; }
              r15 = r1[3];
              r16 = r1[4];
              r17 = r16.p.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.shouldPatrol;
              r16 = r16.p.p;
              r16 = r16[2];
              r17 = r16.current;
              r16 = r17.get;
              r15 = r15[3];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[2] = r16;
              r15 = null;
              if (!(r16 == r15)) { block = 1275; continue; }
              r1[2] = r14;
            case 1275:
              handler = 1549;
              r16 = r1[3];
              r15 = r1[4];
              r17 = r1[2];
              r16 = r16[0];
              r15 = r15.p.p.p;
              r19 = r15[0];
              r15 = r15[1];
              r15 = r15[4];
              r15 = Reflect.apply(r19, r13, [r15]);
              r15 = r15.HEALTH_PATROL_INTERVAL_MS;
              r15 = Reflect.apply(r18, r13, [r17, r16, r15]);
              if (r15) { block = 1337; continue; }
              r1[6] = r14;
              block = 997; continue;
            case 1337:
              handler = 1549;
              r15 = r1[3];
              r16 = r1[4];
              r16 = r16.p.p;
              r17 = r16[3];
              r19 = r17.current;
              r18 = r19.add;
              r17 = r15[3];
              r17 = Reflect.apply(r18, r19, [r17]);
              r16 = r16[2];
              r18 = r16.current;
              r17 = r18.set;
              r16 = r15[3];
              r15 = r15[0];
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r16 = r1[3];
              r15 = r1[4];
              r1[6] = r7;
              r17 = r15.p.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.testDeviceRoutes;
              r16 = r16[4];
              r15 = r15.p.p;
              r15 = r15[0];
              r16 = Reflect.apply(r17, r13, [r16, r15]);
              r1[7] = r12;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1484:
              handler = 1549;
              r1[6] = r14;
              block = 997; continue;
            case 1493:
              handler = 1549;
              r1[6] = r14;
              block = 997; continue;
            case 1502:
              handler = 1549;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 1521:
              handler = 1549;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1540:
              handler = 1549;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1549:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[5] = r15;
              r15 = r1[6];
              if (r14 === r15) { block = 1601; continue; }
              if (r5 === r15) { block = 1592; continue; }
              if (r4 === r15) { block = 1583; continue; }
              r1[7] = r7;
              block = 61; continue;
            case 1583:
              handler = -1;
              r1[7] = r4;
              block = 61; continue;
            case 1592:
              handler = -1;
              r1[7] = r5;
              block = 61; continue;
            case 1601:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1610:
              handler = -1;
              if (r3 === r5) { block = 1642; continue; }
              if (r3 === r4) { block = 1630; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1630:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1642:
              handler = -1;
              throw r0;
            case 1644:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39063
  function make39063(env) {
    return H.capture(function fn39063() {
      return null;
    }, env);
  }

  return make2426(void 0);
};
