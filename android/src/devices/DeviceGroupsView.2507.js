// Metro 2507 · DeviceGroupsView
module.exports = function(H) {
  // F2508
  function make2508(env) {
    return H.capture(function module2507(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DeviceGroupsView = make17179(scope);
      exports.DevicePresentation = make17176(scope);
      exports.DeviceSessionList = make17178(scope);
      exports.TabletLayout = make17177(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const get_createContext = value4.createContext;
      const value9 = {deviceGroups: null, deviceLoading: null};
      const value10 = [];
      value9.deviceGroups = value10;
      const value11 = {};
      value9.deviceLoading = value11;
      const value12 = get_createContext(value9);
      scope[5] = value12;
      scope[6] = make17180(void 0);
      return void 0;
    }, env);
  }

  // F17176 · DevicePresentation
  function make17176(env) {
    return H.capture(function DevicePresentation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r2 = env;
      r3 = H.scope(env);
      r4 = arg1;
      r7 = r4.source;
      r9 = r4.devices;
      r3[0] = r9;
      r10 = r4.ready;
      r3[1] = r10;
      r5 = r4.children;
      r0 = void 0;
      r3[2] = r0;
      r3[3] = r0;
      r3[4] = r0;
      r3[5] = r0;
      r3[6] = r0;
      r3[7] = r0;
      r3[8] = r0;
      r3[9] = r0;
      r13 = r2[0];
      r11 = r2[1];
      r4 = r11[5];
      r4 = Reflect.apply(r13, r0, [r4]);
      r6 = r4.useDeviceSnapshotView;
      r4 = r2[6];
      r8 = Reflect.apply(r6, r0, [r7, r4]);
      r3[2] = r8;
      r4 = r11[6];
      r4 = Reflect.apply(r13, r0, [r4]);
      r4 = r4.useActiveChat;
      r4 = Reflect.apply(r4, r0, []);
      r1 = null;
      r1 = r4 == r1;
      r16 = void 0;
      if (!(r1)) {
        r16 = r4.sessionId;
      }
      r3[3] = r16;
      r4 = r11[7];
      r4 = Reflect.apply(r13, r0, [r4]);
      r4 = r4.useLanguage;
      r6 = Reflect.apply(r4, r0, []);
      r3[4] = r6;
      r4 = r2[2];
      r12 = r4.useMemo;
      r7 = [];
      r7[0] = r6;
      r6 = make27483(r3);
      r14 = Reflect.apply(r12, r0, [r6, r7]);
      r3[5] = r14;
      r17 = r4.default;
      r15 = r17.useSyncExternalStore;
      r6 = r11[10];
      r6 = Reflect.apply(r13, r0, [r6]);
      r12 = r6.subscribeSessionLineage;
      r6 = r11[10];
      r6 = Reflect.apply(r13, r0, [r6]);
      r7 = r6.getSessionLineage;
      r6 = make27484(r2);
      r15 = Reflect.apply(r15, r17, [r12, r7, r6]);
      r3[6] = r15;
      r12 = r4.useEffect;
      r7 = [];
      r6 = make27485(r2);
      r6 = Reflect.apply(r12, r0, [r6, r7]);
      r6 = r11[11];
      r6 = Reflect.apply(r13, r0, [r6]);
      r6 = r6.usePromoScene;
      r6 = Reflect.apply(r6, r0, []);
      r3[7] = r6;
      r12 = r4.useMemo;
      r7 = [];
      r7[0] = r8;
      r7[1] = r9;
      r7[2] = r16;
      r7[3] = r15;
      r7[4] = r14;
      r7[5] = r6;
      r6 = make27486(r3);
      r12 = Reflect.apply(r12, r0, [r6, r7]);
      r3[8] = r12;
      r7 = r4.useRef;
      r6 = {};
      r6 = Reflect.apply(r7, r0, [r6]);
      r15 = r4.useMemo;
      r14 = [];
      r14[0] = r8;
      r7 = make27487(r3);
      r7 = Reflect.apply(r15, r0, [r7, r14]);
      r11 = r11[13];
      r11 = Reflect.apply(r13, r0, [r11]);
      r13 = r11.sameFields;
      r11 = r6.current;
      r11 = Reflect.apply(r13, r0, [r11, r7]);
      if (!(r11)) {
        r6.current = r7;
      }
      r6 = r6.current;
      r3[9] = r6;
      r11 = r4.useMemo;
      r7 = [];
      r7[0] = r12;
      r7[1] = r6;
      r6 = make27488(r3);
      r6 = Reflect.apply(r11, r0, [r6, r7]);
      r7 = r4.useEffect;
      r4 = [];
      r4[0] = r10;
      r4[1] = r9;
      r4[2] = r8;
      r3 = make27489(r3);
      r3 = Reflect.apply(r7, r0, [r3, r4]);
      r3 = r2[4];
      r4 = r3.jsx;
      r2 = r2[5];
      r3 = r2.Provider;
      r2 = {value: null, children: null};
      r2.value = r6;
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F17177 · TabletLayout
  function make17177(env) {
    return H.capture(function TabletLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r2 = H.scope(env);
            r8 = r9[0];
            r3 = r9[1];
            r4 = r3[16];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 6;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r9[2];
            r6 = r5.useContext;
            r5 = r9[5];
            r5 = Reflect.apply(r6, r1, [r5]);
            r7 = r5.deviceGroups;
            r2[0] = r7;
            r6 = r4[0];
            if (!(r6 === r7)) { block = 81; continue; }
            r6 = r4[1];
            block = 102; continue;
          case 81:
            r2 = make27490(r2);
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 102:
            r7 = arg1;
            r2 = r4[2];
            if (!(r2 === r7)) { block = 135; continue; }
            r2 = r4[3];
            if (!(r2 === r6)) { block = 135; continue; }
            r2 = r4[4];
            if (!(r2 === r5)) { block = 135; continue; }
            r2 = r4[5];
            block = 224; continue;
          case 135:
            r9 = r9[4];
            r9 = r9.jsx;
            r3 = r3[18];
            r3 = Reflect.apply(r8, r1, [r3]);
            r8 = r3.TabletLayout;
            r3 = {};
            r12 = r3;
            r11 = r7;
            r10 = H.spread(r12, r11);
            r12 = r3;
            r11 = r5;
            r10 = H.spread(r12, r11);
            H.own(r3, "onReorderSession", r6);
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r3;
            r2 = r3;
          case 224:
            return r2;
        }
      }
    }, env);
  }

  // F17178 · DeviceSessionList
  function make17178(env) {
    return H.capture(function DeviceSessionList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[16];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 3;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r3[2];
            r5 = r2.useContext;
            r2 = r3[5];
            r5 = Reflect.apply(r5, r1, [r2]);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 79; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 79; continue; }
            r2 = r4[2];
            block = 148; continue;
          case 79:
            r7 = r3[4];
            r8 = r7.jsx;
            r3 = r3[3];
            r7 = r3.default;
            r3 = {};
            r11 = r3;
            r10 = r6;
            r9 = H.spread(r11, r10);
            r11 = r3;
            r10 = r5;
            r9 = H.spread(r11, r10);
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 148:
            return r2;
        }
      }
    }, env);
  }

  // F17179 · DeviceGroupsView
  function make17179(env) {
    return H.capture(function DeviceGroupsView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[16];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 3;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r6 = r3.children;
            r3 = r2[2];
            r3 = r3.useContext;
            r2 = r2[5];
            r5 = Reflect.apply(r3, r1, [r2]);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 84; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 84; continue; }
            r2 = r4[2];
            block = 112; continue;
          case 84:
            r3 = Reflect.apply(r6, r1, [r5]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 112:
            return r2;
        }
      }
    }, env);
  }

  // F17180 · identity
  function make17180(env) {
    return H.capture(function identity(arg1) {
      return arg1;
    }, env);
  }

  // F27483
  function make27483(env) {
    return H.capture(function fn27483() {
      return make34328(env);
    }, env);
  }

  // F27484
  function make27484(env) {
    return H.capture(function fn27484() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.EMPTY_LINEAGE;
    }, env);
  }

  // F27485
  function make27485(env) {
    return H.capture(function fn27485() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_ensureSessionLineageLoaded = value4.ensureSessionLineageLoaded;
      get_ensureSessionLineageLoaded();
      return void 0;
    }, env);
  }

  // F27486
  function make27486(env) {
    return H.capture(function fn27486() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r7 = void 0;
              r4 = void 0;
              r1 = r0[7];
              r2 = null;
              r3 = r1 == r2;
              r2 = void 0;
              if (r3) { block = 28; continue; }
              r2 = r1.devices;
            case 28:
              handler = -1;
              if (!r2) { block = 52; continue; }
              r2 = r1.sessions;
              if (!r2) { block = 52; continue; }
              r2 = r1.workspaces;
              if (r2) { block = 291; continue; }
            case 52:
              handler = -1;
              r9 = [];
              r8 = [];
              r2 = globalThis;
              r5 = H.globalValue("Object");
              r3 = r5.values;
              r2 = r0[2];
              r5 = Reflect.apply(r3, r5, [r2]);
              r2 = r5;
              r3 = H.begin(r2);
            case 88:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r7) { block = 220; continue; }
              handler = 213;
              r4 = r5;
              r5 = r5.dataReady;
              if (r5) { block = 116; continue; }
              block = 88; continue;
            case 116:
              handler = 213;
              r5 = r4;
              r10 = r5.items;
              r5 = r10;
              r6 = H.begin(r5);
            case 130:
              handler = 213;
              r10 = r5;
              step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
              r10 = r6;
              if (r10 === r7) { block = 163; continue; }
              handler = 156;
              r10 = r9.push;
              r10 = Reflect.apply(r10, r9, [r11]);
              block = 130; continue;
            case 156:
              handler = 213;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 163:
              handler = 213;
              r5 = r4;
              r10 = r5.workspaces;
              r5 = r10;
              r6 = H.begin(r5);
            case 178:
              handler = 213;
              r10 = r5;
              step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
              r10 = r6;
              if (r10 === r7) { block = 211; continue; }
              handler = 204;
              r10 = r8.push;
              r10 = Reflect.apply(r10, r8, [r11]);
              block = 178; continue;
            case 204:
              handler = 213;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 211:
              handler = 213;
              block = 88; continue;
            case 213:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 220:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[12];
              r2 = Reflect.apply(r3, r7, [r2]);
              r6 = r2.buildDrawerDeviceGroups;
              r4 = r0[0];
              r3 = r4.map;
              r2 = make34330(r0);
              r15 = Reflect.apply(r3, r4, [r2]);
              r14 = r0[3];
              r13 = r0[6];
              r12 = r0[5];
              r18 = void 0;
              r17 = r9;
              r16 = r8;
              r2 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13, r12]);
              return r2;
            case 291:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[12];
              r2 = Reflect.apply(r3, r7, [r2]);
              r6 = r2.buildDrawerDeviceGroups;
              r5 = r1.sessions;
              r16 = r1.workspaces;
              r3 = r1.devices;
              r2 = r3.map;
              r1 = make34329(r7);
              r15 = Reflect.apply(r2, r3, [r1]);
              r14 = r0[3];
              r13 = r0[6];
              r12 = r0[5];
              r18 = void 0;
              r17 = r5;
              r0 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13, r12]);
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

  // F27487
  function make27487(env) {
    return H.capture(function fn27487() {
      const global_Object = H.globalValue("Object");
      const get_fromEntries = global_Object.fromEntries;
      const global_Object2 = H.globalValue("Object");
      const get_entries = global_Object2.entries;
      const value = env[2];
      const value2 = Reflect.apply(get_entries, global_Object2, [value]);
      const get_map = value2.map;
      const value3 = make34331(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      return Reflect.apply(get_fromEntries, global_Object, [value4]);
    }, env);
  }

  // F27488
  function make27488(env) {
    return H.capture(function fn27488() {
      const value = {deviceGroups: null, deviceLoading: null};
      const value2 = env[8];
      value.deviceGroups = value2;
      const value3 = env[9];
      value.deviceLoading = value3;
      return value;
    }, env);
  }

  // F27489
  function make27489(env) {
    return H.capture(function fn27489() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r2 = env.p;
        r4 = r2[0];
        r3 = r2[1];
        r2 = r3[14];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.canIndexSpotlight;
        r2 = Reflect.apply(r2, r0, []);
        if (r2) {
          r2 = r3[15];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.syncSpotlightIndex;
          r3 = r3[15];
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.spotlightSyncDevicesOf;
          r3 = r1[0];
          r1 = r1[2];
          r1 = Reflect.apply(r4, r0, [r3, r1]);
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27490 · t0
  function make27490(env) {
    return H.capture(function t0(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = H.scope(null);
      r7 = arg4;
      r2[0] = r7;
      r0 = void 0;
      r6 = void 0;
      if (r7) {
        r3 = env;
        r4 = r3[0];
        r3 = r4.find;
        r2 = make34332(r2);
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = null;
        r1 = r3 == r1;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.groups;
        }
        r6 = r2;
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[17];
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2.reorderSessionIn;
      if (!(r7)) {
        r7 = "";
      }
      r10 = arg1;
      r9 = arg2;
      r8 = arg3;
      r13 = void 0;
      r12 = r6;
      r11 = r7;
      r2 = Reflect.apply(r5, r13, [r12, r11, r10, r9, r8]);
      return r0;
    }, env);
  }

  // F34328
  function make34328(env) {
    return H.capture(function fn34328(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[9];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = env[4];
      return get_translate(get_MESSAGES, value7, arg1, arg2);
    }, env);
  }

  // F34329
  function make34329(env) {
    return H.capture(function fn34329(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = {deviceId: null, name: null, hostPlatform: null, online: null, dataReady: true, drawerSyncState: "settled"};
      r3 = r2.deviceId;
      r1.deviceId = r3;
      r3 = r2.name;
      r1.name = r3;
      r3 = r2.hostPlatform;
      r1.hostPlatform = r3;
      r2 = r2.online;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = true;
      }
      r1.online = r2;
      return r1;
    }, env);
  }

  // F34330
  function make34330(env) {
    return H.capture(function fn34330(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r4 = arg1;
      r2 = env;
      r3 = r2[2];
      r2 = r4.deviceId;
      r6 = r3[r2];
      r2 = r4.session;
      r2 = r2.credentialRevokedAt;
      r3 = void 0;
      if (r2) {
        r2 = r4.session;
        r2 = r2.credentialRevokedReason;
        if (!(r2)) {
          r2 = "revoked";
        }
        r3 = r2;
      }
      r2 = {deviceId: null, name: null, remark: null, os: null, online: null, degraded: null, dataReady: null, drawerSyncState: null, syncedAt: null, hostPlatform: null, connectionChannel: null, connectionLatencyMs: null, lanBaseUrl: null, customRoutes: null, baseUrl: null, credentialState: null};
      r7 = r4.deviceId;
      r2.deviceId = r7;
      r7 = r4.label;
      if (!(r7)) {
        r0 = null;
        r0 = r6 == r0;
        r8 = void 0;
        if (!(r0)) {
          r8 = r6.name;
        }
        r7 = r8;
      }
      if (!(r7)) {
        r7 = r4.hostName;
      }
      if (!(r7)) {
        r7 = r4.deviceId;
      }
      r2.name = r7;
      r7 = r4.label;
      r2.remark = r7;
      r0 = null;
      r1 = r6 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.os;
      }
      r2.os = r7;
      r7 = false;
      if (!(r3)) {
        r1 = r6 == r0;
        r8 = void 0;
        if (!(r1)) {
          r8 = r6.online;
        }
        r7 = r8;
      }
      r2.online = r7;
      r1 = r6 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.degraded;
      }
      r2.degraded = r7;
      r1 = r6 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.dataReady;
      }
      r2.dataReady = r7;
      r1 = r6 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.drawerSyncState;
      }
      if (!(r7)) {
        r7 = "syncing";
      }
      r2.drawerSyncState = r7;
      r1 = r6 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.syncedAt;
      }
      r2.syncedAt = r7;
      r0 = r6 == r0;
      r5 = void 0;
      if (!(r0)) {
        r5 = r6.hostPlatform;
      }
      if (!(r5)) {
        r6 = r4.session;
        r5 = r6.hostPlatform;
      }
      r2.hostPlatform = r5;
      r5 = r4.session;
      r5 = r5.connectionChannel;
      r2.connectionChannel = r5;
      r2.relayInstance = r3 ? undefined : r4.session.instanceId;
      r2.relayHealthUrl = H.pilot.codeexRelayHealthUrl(r4.session);
      r5 = r4.session;
      r5 = r5.connectionLatencyMs;
      r2.connectionLatencyMs = r5;
      r5 = r4.session;
      r5 = r5.lanBaseUrl;
      r2.lanBaseUrl = r5;
      r5 = r4.session;
      r5 = r5.customRoutes;
      r2.customRoutes = r5;
      r4 = r4.session;
      r4 = r4.baseUrl;
      r2.baseUrl = r4;
      r2.credentialState = r3;
      return r2;
    }, env);
  }

  // F34331
  function make34331(env) {
    return H.capture(function fn34331(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = [];
      r3[0] = r5;
      r4 = r4.loading;
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F34332
  function make34332(env) {
    return H.capture(function fn34332(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  return make2508(void 0);
};
