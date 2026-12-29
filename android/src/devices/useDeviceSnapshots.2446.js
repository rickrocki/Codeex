// Metro 2446 · useDeviceSnapshots
module.exports = function(H) {
  // F2447
  function make2447(env) {
    return H.capture(function module2446(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.emptyDeviceSnapshot = make16923(void 0);
      exports.useDeviceSnapshots = make16924(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 16384;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      const global_Map2 = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[5] = value6;
      scope[6] = make16925(void 0);
      const value7 = dependencies[1];
      const imported2 = metroRequire(value7);
      const get_LIST_FRESH_MS = imported2.LIST_FRESH_MS;
      const value8 = get_LIST_FRESH_MS / 2;
      scope[7] = value8;
      scope[8] = make16926(scope);
      return void 0;
    }, env);
  }

  // F16923 · emptyDeviceSnapshot
  function make16923(env) {
    return H.capture(function emptyDeviceSnapshot() {
      const value = {items: null, workspaces: null, dataReady: false, loading: false, drawerSyncState: "syncing", sourceAt: 0, syncedAt: 0, derived: false, stale: false, degraded: false};
      const value2 = [];
      value.items = value2;
      const value3 = [];
      value.workspaces = value3;
      return value;
    }, env);
  }

  // F16924 · useDeviceSnapshots
  function make16924(env) {
    return H.capture(function useDeviceSnapshots(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r11 = r3.booted;
      r2[0] = r11;
      r10 = r3.liveDevices;
      r2[1] = r10;
      r7 = r3.deviceApis;
      r2[2] = r7;
      r9 = r3.onSessionsRemoved;
      r6 = r4[2];
      r3 = r6.useRef;
      r1 = null;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r5 = r3.current;
      if (!(!(r5 === r1))) {
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[2];
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.createDeviceSnapshotSource;
        r4 = Reflect.apply(r4, r0, []);
        r3.current = r4;
      }
      r5 = r3.current;
      r2[3] = r5;
      r4 = r5.latest;
      r2[4] = r4;
      r12 = r6.useCallback;
      r8 = [];
      r8[0] = r5;
      r8[1] = r4;
      r3 = make27339(r2);
      r3 = Reflect.apply(r12, r0, [r3, r8]);
      r2[5] = r3;
      r12 = r6.useRef;
      r8 = globalThis;
      r8 = H.globalValue("Map");
      r13 = void 0;
      r16 = r13;
      r8 = Reflect.construct(r8, []);
      r8 = H.isObject(r8) ? r8 : r13;
      r8 = Reflect.apply(r12, r0, [r8]);
      r2[6] = r8;
      r8 = r6.useRef;
      r8 = Reflect.apply(r8, r0, [r10]);
      r2[7] = r8;
      r8.current = r10;
      r8 = r6.useRef;
      r8 = Reflect.apply(r8, r0, [r9]);
      r2[8] = r8;
      r8.current = r9;
      r9 = r6.useEffect;
      r8 = [];
      r8[0] = r11;
      r8[1] = r10;
      r8[2] = r7;
      r7 = make27340(r2);
      r7 = Reflect.apply(r9, r0, [r7, r8]);
      r7 = r6.useEffect;
      r6 = [];
      r6[0] = r5;
      r2 = make27341(r2);
      r2 = Reflect.apply(r7, r0, [r2, r6]);
      r2 = {source: null, snapshotsRef: null, patchSnapshot: null};
      r2.source = r5;
      r2.snapshotsRef = r4;
      r2.patchSnapshot = r3;
      return r2;
    }, env);
  }

  // F16925 · sameRowList
  function make16925(env) {
    return H.capture(function sameRowList(arg1, arg2) {
    }, env);
  }

  // F16926 · syncedBucket
  function make16926(env) {
    return H.capture(function syncedBucket(arg1) {
    }, env);
  }

  // F27339
  function make27339(env) {
    return H.capture(function fn27339(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r2 = r1[4];
      r2 = r2.current;
      r3 = env.p;
      r5 = r3[0];
      r4 = r3[1];
      r3 = r4[3];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.beginActionWork;
      r6 = Reflect.apply(r3, r0, []);
      r3 = r4[4];
      r3 = Reflect.apply(r5, r0, [r3]);
      r8 = r3.patchDeviceSnapshot;
      r7 = arg2;
      r3 = arg1;
      r3 = Reflect.apply(r8, r0, [r2, r3, r7]);
      r4 = r4[3];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.endActionWork;
      r4 = "devices:patch";
      r4 = Reflect.apply(r5, r0, [r4, r6]);
      if (!(r3 === r2)) {
        r2 = r1[3];
        r1 = r2.replace;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F27340
  function make27340(env) {
    return H.capture(function fn27340() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = H.scope(env);
              r0 = void 0;
              r9 = void 0;
              r7 = void 0;
              r2 = r1[6];
              r3 = r2.current;
              r4[0] = r3;
              r2 = r1[0];
              if (!r2) { block = 451; continue; }
              r8 = r1[1];
              r5 = r8.length;
              r2 = 0;
              if (r5 === r2) { block = 451; continue; }
              r6 = r8.flatMap;
              r5 = make34230(r1);
              r8 = Reflect.apply(r6, r8, [r5]);
              r4[1] = r8;
              r6 = make34231(r4);
              r10 = [];
              r17 = r10;
              r16 = r3;
              r15 = 0;
              r2 = H.append(r17, r16, r15);
              r2 = r10;
              r5 = H.begin(r2);
            case 100:
              handler = -1;
              r10 = r2;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r0) { block = 210; continue; }
              handler = 203;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 142; continue; }
              r12 = r14;
            case 142:
              handler = 203;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 175; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r0;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 175; continue; }
              r12 = r14;
              r11 = r13;
            case 175:
              handler = 203;
              r7 = r12;
              if (r11) { block = 184; continue; }
              H.close(r10, false);
            case 184:
              handler = 203;
              r11 = r9;
              r10 = r7;
              r10 = Reflect.apply(r6, r0, [r11, r10]);
              if (r10) { block = 201; continue; }
              block = 100; continue;
            case 201:
              handler = 203;
              block = 100; continue;
            case 203:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 210:
              handler = -1;
              r6 = make34232(r4);
              r2 = r8;
              r5 = H.begin(r2);
            case 221:
              handler = -1;
              r7 = r2;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 276; continue; }
              handler = 269;
              r9 = r7.deviceId;
              r10 = r7.remoteApi;
              r4[2] = r10;
              r7 = r7.store;
              r7 = Reflect.apply(r6, r0, [r9, r7]);
              if (r7) { block = 267; continue; }
              block = 221; continue;
            case 267:
              handler = 269;
              block = 221; continue;
            case 269:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 276:
              handler = -1;
              r2 = globalThis;
              r7 = H.globalValue("Set");
              r6 = r8.map;
              r5 = make34233(r0);
              r17 = Reflect.apply(r6, r8, [r5]);
              r6 = void 0;
              r18 = r6;
              r5 = Reflect.construct(r7, [r17]);
              r5 = H.isObject(r5) ? r5 : r6;
              r4[3] = r5;
              r5 = r1[4];
              r7 = r5.current;
              r6 = H.globalValue("Object");
              r5 = r6.fromEntries;
              r9 = H.globalValue("Object");
              r8 = r9.entries;
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = r9.filter;
              r4 = make34234(r4);
              r4 = Reflect.apply(r8, r9, [r4]);
              r5 = Reflect.apply(r5, r6, [r4]);
              r6 = H.globalValue("Object");
              r4 = r6.keys;
              r4 = Reflect.apply(r4, r6, [r5]);
              r4 = r4.length;
              r6 = H.globalValue("Object");
              r2 = r6.keys;
              r2 = Reflect.apply(r2, r6, [r7]);
              r2 = r2.length;
              if (r4 === r2) { block = 435; continue; }
              r4 = r1[3];
              r2 = r4.replace;
              r2 = Reflect.apply(r2, r4, [r5]);
            case 435:
              handler = -1;
              r4 = r1[3];
              r2 = r4.flush;
              r2 = Reflect.apply(r2, r4, []);
              return r0;
            case 451:
              handler = -1;
              r2 = r3.values;
              r5 = Reflect.apply(r2, r3, []);
              r2 = r5;
              r4 = H.begin(r2);
            case 466:
              handler = -1;
              r5 = r2;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r5 = r4;
              if (r5 === r0) { block = 499; continue; }
              handler = 492;
              r5 = r6.close;
              r5 = Reflect.apply(r5, r6, []);
              block = 466; continue;
            case 492:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 499:
              handler = -1;
              r2 = r3.clear;
              r2 = Reflect.apply(r2, r3, []);
              r2 = r1[3];
              r3 = r2.replace;
              r1 = {};
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = r2.flush;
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

  // F27341
  function make27341(env) {
    return H.capture(function fn27341() {
      return make34235(env);
    }, env);
  }

  // F27342
  function make27342(env) {
    return H.capture(function fn27342(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F34230
  function make34230(env) {
    return H.capture(function fn34230(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = env;
      r4 = r1[2];
      r3 = r4.get;
      r1 = r2.deviceId;
      r4 = Reflect.apply(r3, r4, [r1]);
      if (!(r4)) {
        r1 = [];
      } else {
        r3 = {deviceId: null, remoteApi: null, store: null};
        r2 = r2.deviceId;
        r3.deviceId = r2;
        r3.remoteApi = r4;
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.getSessionStore;
        r2 = Reflect.apply(r2, r0, [r4]);
        r3.store = r2;
        r2 = [];
        r2[0] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F34231 · _loop
  function make34231(env) {
    return H.capture(function _loop(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r5 = arg2;
      r3[1] = r5;
      r7 = r2[1];
      r6 = r7.some;
      r3 = make37520(r3);
      r3 = Reflect.apply(r6, r7, [r3]);
      if (!(r3)) {
        r3 = r5.close;
        r3 = Reflect.apply(r3, r5, []);
        r3 = r2[0];
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = void 0;
        return r1;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F34232 · _loop2
  function make34232(env) {
    return H.capture(function _loop2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = env;
      r2 = env.p;
      r2 = H.scope(r2);
      r8 = arg1;
      r2[0] = r8;
      r6 = arg2;
      r2[1] = r6;
      r7 = r9[0];
      r3 = r7.has;
      r3 = Reflect.apply(r3, r7, [r8]);
      if (!(r3)) {
        r3 = env.p.p;
        r4 = r3[0];
        r3 = r3[1];
        r5 = r3[4];
        r1 = void 0;
        r5 = Reflect.apply(r4, r1, [r5]);
        r5 = r5.createDeviceRowProjection;
        r5 = Reflect.apply(r5, r1, []);
        r2[2] = r5;
        r5 = globalThis;
        r5 = H.globalValue("Map");
        r10 = void 0;
        r13 = r10;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r10;
        r2[3] = r5;
        r0 = -1;
        r2[6] = r0;
        r0 = 0;
        r2[7] = r0;
        r10 = r6.subscribe;
        r5 = make37521(r2);
        r5 = Reflect.apply(r10, r6, [r5]);
        r2[8] = r5;
        r10 = r6.subscribeRemovedSessions;
        r5 = make37522(r2);
        r5 = Reflect.apply(r10, r6, [r5]);
        r2[9] = r5;
        r5 = r6.connect;
        r5 = Reflect.apply(r5, r6, []);
        r2[10] = r5;
        r6 = r7.set;
        r5 = {api: null, close: null};
        r9 = r9[2];
        r5.api = r9;
        r9 = make37523(r2);
        r5.close = r9;
        r5 = Reflect.apply(r6, r7, [r8, r5]);
        r3 = r3[6];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.measureSync;
        r3 = "sub.devicePublish";
        r2 = make38594(r2);
        r2 = Reflect.apply(r4, r1, [r3, r2]);
        return r1;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F34233
  function make34233(env) {
    return H.capture(function fn34233(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F34234
  function make34234(env) {
    return H.capture(function fn34234(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
      r4 = r1;
      r3 = void 0;
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r2;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = env;
      r2 = r1[3];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F34235
  function make34235(env) {
    return H.capture(function fn34235() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = r1[3];
              r0 = r2.cancel;
              r0 = Reflect.apply(r0, r2, []);
              r0 = r1[6];
              r2 = r0.current;
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 43:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 76; continue; }
              handler = 69;
              r4 = r5.close;
              r4 = Reflect.apply(r4, r5, []);
              block = 43; continue;
            case 69:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 76:
              handler = -1;
              r1 = r1[6];
              r2 = r1.current;
              r1 = r2.clear;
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

  // F37520
  function make37520(env) {
    return H.capture(function fn37520(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.deviceId;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.remoteApi;
        r2 = r2[1];
        r2 = r2.api;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F37521 · publish
  function make37521(env) {
    return H.capture(function publish() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[6];
      const value5 = value2(value4);
      const get_measureSync = value5.measureSync;
      const value6 = make38594(env);
      get_measureSync("sub.devicePublish", value6);
      return void 0;
    }, env);
  }

  // F37522
  function make37522(env) {
    return H.capture(function fn37522(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_current = value.current;
      const value2 = env[0];
      Reflect.apply(get_current, value, [value2, arg1]);
      return void 0;
    }, env);
  }

  // F37523 · close
  function make37523(env) {
    return H.capture(function close() {
      const value = env[8];
      value();
      const value2 = env[9];
      value2();
      const value3 = env[10];
      value3();
      return void 0;
    }, env);
  }

  // F38594
  function make38594(env) {
    return H.capture(function fn38594() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r6 = H.scope(env);
            r11 = r10[1];
            r7 = r11.getSnapshot;
            r14 = Reflect.apply(r7, r11, []);
            r6[0] = r14;
            r7 = env.p;
            r8 = r7[7];
            r12 = r8.current;
            r9 = r12.find;
            r8 = make39074(r10);
            r16 = Reflect.apply(r9, r12, [r8]);
            r8 = r7[4];
            r9 = r8.current;
            r8 = r10[0];
            r13 = r9[r8];
            r6[1] = r13;
            r9 = r11.getDecorationRevision;
            r12 = Reflect.apply(r9, r11, []);
            r6[2] = r12;
            r9 = r11.getClockSkew;
            r11 = Reflect.apply(r9, r11, []);
            r6[3] = r11;
            r9 = r10[4];
            r4 = void 0;
            r3 = r9 !== r4;
            if (!r3) { block = 126; continue; }
            r15 = r14.items;
            r9 = r10[5];
            r3 = r15 === r9;
          case 126:
            if (!r3) { block = 137; continue; }
            r9 = r10[6];
            r3 = r12 === r9;
          case 137:
            if (!r3) { block = 148; continue; }
            r9 = r10[7];
            r3 = r11 === r9;
          case 148:
            if (!r3) { block = 158; continue; }
            r9 = r10[4];
            if (r9) { block = 201; continue; }
          case 158:
            r15 = env.p.p;
            r17 = r15[0];
            r15 = r15[1];
            r15 = r15[6];
            r15 = Reflect.apply(r17, r4, [r15]);
            r18 = r15.measureSync;
            r17 = "sub.decorate";
            r15 = make39075(r6);
            r9 = Reflect.apply(r18, r4, [r17, r15]);
          case 201:
            r6[4] = r9;
            r15 = r14.items;
            r10[5] = r15;
            r10[6] = r12;
            r10[7] = r11;
            r11 = r13;
            if (r11) { block = 282; continue; }
            r3 = null;
            r5 = r16 == r3;
            r15 = void 0;
            if (r5) { block = 245; continue; }
            r15 = r16.hostName;
          case 245:
            if (r15) { block = 265; continue; }
            r3 = r16 == r3;
            r12 = void 0;
            if (r3) { block = 262; continue; }
            r12 = r16.label;
          case 262:
            r15 = r12;
          case 265:
            r12 = {name: null, os: void 0};
            r12.name = r15;
            r11 = r12;
          case 282:
            r12 = {};
            r21 = r12;
            r20 = r11;
            r11 = H.spread(r21, r20);
            r11 = env.p.p;
            r16 = r11[0];
            r15 = r11[1];
            r15 = r15[6];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.measureSync;
            r16 = "sub.stable";
            r15 = make39076(r6);
            r15 = Reflect.apply(r17, r4, [r16, r15]);
            H.own(r12, "items", r15);
            r16 = r11[0];
            r15 = r11[1];
            r15 = r15[6];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.measureSync;
            r16 = "sub.workspaces";
            r15 = make39077(r6);
            r15 = Reflect.apply(r17, r4, [r16, r15]);
            H.own(r12, "workspaces", r15);
            r15 = r14.cachedAt;
            r1 = 0;
            r3 = r15 > r1;
            if (r3) { block = 414; continue; }
            r15 = r14.syncedAt;
            r3 = r15 > r1;
          case 414:
            H.own(r12, "dataReady", r3);
            r15 = r14.loading;
            H.own(r12, "loading", r15);
            r15 = r14.drawerSyncState;
            H.own(r12, "drawerSyncState", r15);
            r15 = r14.sourceAt;
            H.own(r12, "sourceAt", r15);
            r15 = r14.syncedAt;
            H.own(r12, "syncedAt", r15);
            r15 = r14.derived;
            H.own(r12, "derived", r15);
            r15 = r14.stale;
            H.own(r12, "stale", r15);
            r14 = r14.degraded;
            H.own(r12, "degraded", r14);
            r6[5] = r12;
            r10[4] = r9;
            r9 = false;
            if (!r13) { block = 1174; continue; }
            r14 = r13.name;
            r10 = r12.name;
            r10 = r14 === r10;
            if (!r10) { block = 553; continue; }
            r15 = r13.os;
            r14 = r12.os;
            r10 = r15 === r14;
          case 553:
            if (!r10) { block = 572; continue; }
            r15 = r13.online;
            r14 = r12.online;
            r10 = r15 === r14;
          case 572:
            if (!r10) { block = 591; continue; }
            r15 = r13.hostPlatform;
            r14 = r12.hostPlatform;
            r10 = r15 === r14;
          case 591:
            if (!r10) { block = 610; continue; }
            r15 = r13.connectionChannel;
            r14 = r12.connectionChannel;
            r10 = r15 === r14;
          case 610:
            if (!r10) { block = 629; continue; }
            r15 = r13.connectionLatencyMs;
            r14 = r12.connectionLatencyMs;
            r10 = r15 === r14;
          case 629:
            if (!r10) { block = 648; continue; }
            r15 = r13.connectionCheckedAt;
            r14 = r12.connectionCheckedAt;
            r10 = r15 === r14;
          case 648:
            if (!r10) { block = 667; continue; }
            r15 = r13.routingRevision;
            r14 = r12.routingRevision;
            r10 = r15 === r14;
          case 667:
            if (!r10) { block = 686; continue; }
            r15 = r13.dataReady;
            r14 = r12.dataReady;
            r10 = r15 === r14;
          case 686:
            if (!r10) { block = 705; continue; }
            r15 = r13.loading;
            r14 = r12.loading;
            r10 = r15 === r14;
          case 705:
            if (!r10) { block = 724; continue; }
            r15 = r13.drawerSyncState;
            r14 = r12.drawerSyncState;
            r10 = r15 === r14;
          case 724:
            if (!r10) { block = 743; continue; }
            r15 = r13.derived;
            r14 = r12.derived;
            r10 = r15 === r14;
          case 743:
            if (!r10) { block = 762; continue; }
            r15 = r13.stale;
            r14 = r12.stale;
            r10 = r15 === r14;
          case 762:
            if (!r10) { block = 781; continue; }
            r15 = r13.degraded;
            r14 = r12.degraded;
            r10 = r15 === r14;
          case 781:
            if (!r10) { block = 987; continue; }
            r14 = r11[8];
            r18 = r13.syncedAt;
            if (typeof r14 === "function") { block = 815; continue; }
            r21 = "Trying to call a non-function";
            r15 = H.invalid(r21);
          case 815:
            r0 = -1;
            r15 = r0;
            if (!(typeof r18 === "number")) { block = 890; continue; }
            r16 = globalThis;
            r19 = H.globalValue("Number");
            r17 = r19.isFinite;
            r17 = Reflect.apply(r17, r19, [r18]);
            r15 = r0;
            if (!r17) { block = 890; continue; }
            r3 = r18 > r1;
            r15 = r0;
            if (!r3) { block = 890; continue; }
            r17 = H.globalValue("Math");
            r16 = r17.floor;
            r3 = r11[7];
            r2 = r18 / r3;
            r15 = Reflect.apply(r16, r17, [r2]);
          case 890:
            r18 = r12.syncedAt;
            if (typeof r14 === "function") { block = 914; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 914:
            r14 = r0;
            if (!(typeof r18 === "number")) { block = 983; continue; }
            r16 = globalThis;
            r19 = H.globalValue("Number");
            r17 = r19.isFinite;
            r17 = Reflect.apply(r17, r19, [r18]);
            r14 = r0;
            if (!r17) { block = 983; continue; }
            r3 = r18 > r1;
            r14 = r0;
            if (!r3) { block = 983; continue; }
            r17 = H.globalValue("Math");
            r16 = r17.floor;
            r3 = r11[7];
            r0 = r18 / r3;
            r14 = Reflect.apply(r16, r17, [r0]);
          case 983:
            r10 = r15 === r14;
          case 987:
            if (!r10) { block = 1078; continue; }
            r14 = r11[6];
            r18 = r13.items;
            r15 = r12.items;
            if (typeof r14 === "function") { block = 1022; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 1022:
            r16 = H.scope(null);
            r16[0] = r15;
            r14 = r18 === r15;
            if (r14) { block = 1075; continue; }
            r17 = r18.length;
            r15 = r15.length;
            r15 = r17 === r15;
            if (!r15) { block = 1072; continue; }
            r17 = r18.every;
            r16 = make27342(r16);
            r15 = Reflect.apply(r17, r18, [r16]);
          case 1072:
            r14 = r15;
          case 1075:
            r10 = r14;
          case 1078:
            if (!r10) { block = 1171; continue; }
            r11 = r11[6];
            r15 = r13.workspaces;
            r12 = r12.workspaces;
            if (typeof r11 === "function") { block = 1115; continue; }
            r21 = "Trying to call a non-function";
            r11 = H.invalid(r21);
          case 1115:
            r13 = H.scope(null);
            r13[0] = r12;
            r11 = r15 === r12;
            if (r11) { block = 1168; continue; }
            r14 = r15.length;
            r12 = r12.length;
            r12 = r14 === r12;
            if (!r12) { block = 1165; continue; }
            r14 = r15.every;
            r13 = make27342(r13);
            r12 = Reflect.apply(r14, r15, [r13]);
          case 1165:
            r11 = r12;
          case 1168:
            r10 = r11;
          case 1171:
            r9 = r10;
          case 1174:
            if (r9) { block = 1194; continue; }
            r7 = r7[5];
            r6 = make39078(r6);
            r6 = Reflect.apply(r7, r4, [r8, r6]);
            return r4;
          case 1194:
            return r4;
        }
      }
    }, env);
  }

  // F39074
  function make39074(env) {
    return H.capture(function fn39074(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F39075
  function make39075(env) {
    return H.capture(function fn39075() {
      const value = env[0];
      const get_items = value.items;
      const get_map = get_items.map;
      const value2 = make39244(env);
      const value3 = Reflect.apply(get_map, get_items, [value2]);
      const value4 = env.p.p.p;
      const value5 = value4[0];
      const value6 = value4[1];
      const value7 = value6[4];
      const value8 = value5(value7);
      const get_reuseRows = value8.reuseRows;
      const get_p = env.p;
      const value9 = get_p[4];
      return get_reuseRows(value9, value3);
    }, env);
  }

  // F39076
  function make39076(env) {
    return H.capture(function fn39076() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = env.p.p.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[7];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.stableSessionRows;
      r5 = r2[1];
      r1 = null;
      r1 = r5 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r5.items;
      }
      r2 = r2[4];
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F39077
  function make39077(env) {
    return H.capture(function fn39077() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const get_workspaces = value2.workspaces;
      const value3 = make39245(get_p);
      return value(get_workspaces, 0, value3);
    }, env);
  }

  // F39078
  function make39078(env) {
    return H.capture(function fn39078() {
      return env[5];
    }, env);
  }

  // F39244
  function make39244(env) {
    return H.capture(function fn39244(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r8 = arg1;
            r3 = env.p;
            r6 = r3[3];
            r2 = r6.get;
            r1 = r8.sessionId;
            r1 = Reflect.apply(r2, r6, [r1]);
            if (!r1) { block = 71; continue; }
            r2 = r1.source;
            if (!(r2 === r8)) { block = 71; continue; }
            r4 = r1.revision;
            r2 = r7[2];
            if (!(r4 === r2)) { block = 71; continue; }
            r4 = r1.skew;
            r2 = r7[3];
            if (r4 === r2) { block = 347; continue; }
          case 71:
            r2 = env.p.p.p;
            r5 = r3[1];
            r4 = r5.decorateSession;
            r12 = Reflect.apply(r4, r5, [r8]);
            r5 = r3[0];
            r10 = r2[4];
            r3 = r10.get;
            r4 = Reflect.apply(r3, r10, [r5]);
            if (r4) { block = 147; continue; }
            r3 = globalThis;
            r3 = H.globalValue("Map");
            r9 = void 0;
            r15 = r9;
            r3 = Reflect.construct(r3, []);
            r3 = H.isObject(r3) ? r3 : r9;
            r9 = r10.set;
            r9 = Reflect.apply(r9, r10, [r5, r3]);
            r4 = r3;
          case 147:
            r9 = r4.get;
            r3 = r12.sessionId;
            r3 = Reflect.apply(r9, r4, [r3]);
            r10 = r4;
            if (!r3) { block = 177; continue; }
            r4 = r3.source;
            if (r4 === r12) { block = 290; continue; }
          case 177:
            r4 = {};
            r14 = r4;
            r13 = r12;
            r9 = H.spread(r14, r13);
            H.own(r4, "deviceId", r5);
            r11 = r10.set;
            r9 = r12.sessionId;
            r5 = {source: null, value: null};
            r5.source = r12;
            r5.value = r4;
            r5 = Reflect.apply(r11, r10, [r9, r5]);
            r5 = r10.size;
            r0 = r2[3];
            r2 = r4;
            if (!(r5 > r0)) { block = 295; continue; }
            r5 = r10.keys;
            r9 = Reflect.apply(r5, r10, []);
            r5 = r9.next;
            r5 = Reflect.apply(r5, r9, []);
            r9 = r5.done;
            r2 = r4;
            if (r9) { block = 295; continue; }
            r9 = r10.delete;
            r5 = r5.value;
            r5 = Reflect.apply(r9, r10, [r5]);
            r2 = r4;
            block = 295; continue;
          case 290:
            r2 = r3.value;
          case 295:
            r5 = r6.set;
            r4 = r8.sessionId;
            r3 = {source: null, revision: null, skew: null, value: null};
            r3.source = r8;
            r8 = r7[2];
            r3.revision = r8;
            r7 = r7[3];
            r3.skew = r7;
            r3.value = r2;
            r3 = Reflect.apply(r5, r6, [r4, r3]);
            return r2;
          case 347:
            r1 = r1.value;
            return r1;
        }
      }
    }, env);
  }

  // F39245
  function make39245(env) {
    return H.capture(function fn39245(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env.p.p;
            r2 = env;
            r4 = r2[0];
            r6 = r1[5];
            r2 = r6.get;
            r3 = Reflect.apply(r2, r6, [r4]);
            if (r3) { block = 64; continue; }
            r2 = globalThis;
            r2 = H.globalValue("Map");
            r5 = void 0;
            r11 = r5;
            r2 = Reflect.construct(r2, []);
            r2 = H.isObject(r2) ? r2 : r5;
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r4, r2]);
            r3 = r2;
          case 64:
            r8 = arg1;
            r5 = r3.get;
            r2 = r8.workspaceId;
            r2 = Reflect.apply(r5, r3, [r2]);
            r6 = r3;
            if (!r2) { block = 98; continue; }
            r3 = r2.source;
            if (r3 === r8) { block = 212; continue; }
          case 98:
            r3 = {};
            r10 = r3;
            r9 = r8;
            r5 = H.spread(r10, r9);
            H.own(r3, "deviceId", r4);
            r7 = r6.set;
            r5 = r8.workspaceId;
            r4 = {source: null, value: null};
            r4.source = r8;
            r4.value = r3;
            r4 = Reflect.apply(r7, r6, [r5, r4]);
            r4 = r6.size;
            r0 = r1[3];
            r1 = r3;
            if (!(r4 > r0)) { block = 217; continue; }
            r4 = r6.keys;
            r5 = Reflect.apply(r4, r6, []);
            r4 = r5.next;
            r4 = Reflect.apply(r4, r5, []);
            r5 = r4.done;
            r1 = r3;
            if (r5) { block = 217; continue; }
            r5 = r6.delete;
            r4 = r4.value;
            r4 = Reflect.apply(r5, r6, [r4]);
            r1 = r3;
            block = 217; continue;
          case 212:
            r1 = r2.value;
          case 217:
            return r1;
        }
      }
    }, env);
  }

  return make2447(void 0);
};
