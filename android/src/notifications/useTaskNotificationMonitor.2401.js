// Metro 2401 · useTaskNotificationMonitor
module.exports = function(H) {
  // F2402
  function make2402(env) {
    return H.capture(function module2401(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_clearRemovedSessionNotifications = make16603(scope);
      scope[3] = fn_clearRemovedSessionNotifications;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearRemovedSessionNotifications = fn_clearRemovedSessionNotifications;
      exports.useTaskNotificationMonitor = make16604(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16603 · clearRemovedSessionNotifications
  function make16603(env) {
    return H.capture(function clearRemovedSessionNotifications(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r1 = arg1;
              r0 = void 0;
              r4 = void 0;
              if (!r1) { block = 128; continue; }
              r6 = arg2;
              r3 = r6.length;
              r2 = 0;
              if (r3 === r2) { block = 128; continue; }
              r7 = arg3;
              r2 = null;
              r2 = r7 == r2;
              r3 = void 0;
              if (r2) { block = 51; continue; }
              r2 = r7.get;
              r3 = Reflect.apply(r2, r7, [r1]);
            case 51:
              handler = -1;
              if (r3) { block = 57; continue; }
              r3 = r1;
            case 57:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 63:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 126; continue; }
              handler = 119;
              r4 = r6;
              if (r6) { block = 85; continue; }
              block = 63; continue;
            case 85:
              handler = 119;
              r7 = r5[0];
              r6 = r5[1];
              r6 = r6[1];
              r6 = Reflect.apply(r7, r0, [r6]);
              r7 = r6.clearTaskNotifications;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6, r3]);
              block = 63; continue;
            case 119:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 126:
              handler = -1;
              return r0;
            case 128:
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

  // F16604 · useTaskNotificationMonitor
  function make16604(env) {
    return H.capture(function useTaskNotificationMonitor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r7 = arg2;
      r2[1] = r7;
      r6 = arguments[2];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = true;
      }
      r3 = env;
      r2[2] = r6;
      r2[3] = r0;
      r2[4] = r0;
      r2[5] = r0;
      r2[6] = r0;
      r2[7] = r0;
      r2[8] = r0;
      r8 = r3[0];
      r5 = r3[1];
      r5 = r5[2];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = r5.useTaskNotificationPreferences;
      r5 = Reflect.apply(r5, r0, []);
      r2[3] = r5;
      r3 = r3[2];
      r8 = r3.useRef;
      r1 = null;
      r8 = Reflect.apply(r8, r0, [r1]);
      r2[4] = r8;
      r8 = r3.useRef;
      r9 = Reflect.apply(r8, r0, [r1]);
      r2[5] = r9;
      r8 = r7;
      if (!(!(r8 == r1))) {
        r8 = null;
      }
      r9.current = r8;
      r9 = r3.useRef;
      r8 = globalThis;
      r8 = H.globalValue("Map");
      r10 = void 0;
      r13 = r10;
      r8 = Reflect.construct(r8, []);
      r8 = H.isObject(r8) ? r8 : r10;
      r8 = Reflect.apply(r9, r0, [r8]);
      r2[6] = r8;
      r9 = r3.useEffect;
      r8 = [];
      r8[0] = r7;
      r7 = make27156(r2);
      r7 = Reflect.apply(r9, r0, [r7, r8]);
      r8 = r3.useRef;
      r7 = [];
      r7 = Reflect.apply(r8, r0, [r7]);
      r2[7] = r7;
      r8 = r3.useMemo;
      r7 = [];
      r7[0] = r4;
      r4 = make27157(r2);
      r7 = Reflect.apply(r8, r0, [r4, r7]);
      r2[8] = r7;
      r4 = r3.useEffect;
      r3 = [];
      r3[0] = r7;
      r3[1] = r6;
      r3[2] = r5;
      r2 = make27158(r2);
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      return r0;
    }, env);
  }

  // F27156
  function make27156(env) {
    return H.capture(function fn27156() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = r3[1];
            r1 = null;
            if (!(r7 == r1)) { block = 15; continue; }
            r7 = null;
          case 15:
            r3 = r3[6];
            r8 = r3.current;
            r6 = -1;
            if (!r7) { block = 47; continue; }
            r4 = r7.indexOf;
            r3 = ":";
            r6 = Reflect.apply(r4, r7, [r3]);
          case 47:
            r3 = "";
            r5 = r3;
            if (!r7) { block = 86; continue; }
            r0 = 0;
            r2 = r6 > r0;
            r5 = r3;
            if (!r2) { block = 86; continue; }
            r4 = r7.slice;
            r0 = 1;
            r3 = r6 + r0;
            r5 = Reflect.apply(r4, r7, [r3]);
          case 86:
            r3 = env.p;
            if (!r7) { block = 95; continue; }
            if (r5) { block = 128; continue; }
          case 95:
            r9 = r3[0];
            r4 = r3[1];
            r4 = r4[1];
            r2 = void 0;
            r4 = Reflect.apply(r9, r2, [r4]);
            r4 = r4.setNativeActiveSession;
            r4 = Reflect.apply(r4, r2, [r1, r1]);
            block = 218; continue;
          case 128:
            r4 = r7.slice;
            r0 = 0;
            r6 = Reflect.apply(r4, r7, [r0, r6]);
            r2 = r8 == r1;
            r1 = void 0;
            r4 = void 0;
            if (r2) { block = 162; continue; }
            r7 = r8.get;
            r4 = Reflect.apply(r7, r8, [r6]);
          case 162:
            if (r4) { block = 168; continue; }
            r4 = r6;
          case 168:
            r6 = r3[0];
            r3 = r3[1];
            r7 = r3[1];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.setNativeActiveSession;
            r7 = Reflect.apply(r7, r1, [r4, r5]);
            r3 = r3[1];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.clearTaskNotifications;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
          case 218:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F27157
  function make27157(env) {
    return H.capture(function fn27157() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = env;
            r5 = r0[0];
            if (r5) { block = 16; continue; }
            r1 = [];
            block = 104; continue;
          case 16:
            r2 = r5.entries;
            if (typeof r2 === "function") { block = 77; continue; }
            r2 = r5.session;
            r2 = r2.deviceId;
            if (r2) { block = 52; continue; }
            r3 = r5.session;
            r2 = r3.instanceId;
          case 52:
            r3 = [];
            r3[0] = r2;
            r3[1] = r5;
            r2 = [];
            r2[0] = r3;
            r1 = r2;
            block = 104; continue;
          case 77:
            r2 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.from;
            r2 = r5.entries;
            r2 = Reflect.apply(r2, r5, []);
            r1 = Reflect.apply(r3, r4, [r2]);
          case 104:
            r3 = H.scope(null);
            r3[0] = r1;
            r2 = r0[7];
            r0 = r2.current;
            r5 = r0.length;
            r4 = r1.length;
            if (!(r5 === r4)) { block = 156; continue; }
            r4 = r0.every;
            r3 = make34091(r3);
            r3 = Reflect.apply(r4, r0, [r3]);
            if (r3) { block = 164; continue; }
          case 156:
            r2.current = r1;
            return r1;
          case 164:
            return r0;
        }
      }
    }, env);
  }

  // F27158
  function make27158(env) {
    return H.capture(function fn27158() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = r4[2];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r7 = r4[8];
      r2 = r7.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = H.scope(env);
        r1 = false;
        r2[0] = r1;
        r6 = r7.map;
        r3 = env.p;
        r5 = make34092(r3);
        r6 = Reflect.apply(r6, r7, [r5]);
        r2[1] = r6;
        r2[2] = r1;
        r2[3] = r1;
        r5 = make34093(r2);
        r2[4] = r5;
        r5 = make34094(r4);
        r2[5] = r5;
        r5 = make34095(r2);
        r2[6] = r5;
        r5 = make34096(r2);
        r2[7] = r5;
        r7 = r3[0];
        r5 = r3[1];
        r5 = r5[1];
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r5]);
        r7 = r5.setNativeAppForeground;
        r8 = r3[0];
        r5 = r3[1];
        r5 = r5[7];
        r5 = Reflect.apply(r8, r1, [r5]);
        r5 = r5.isAppActive;
        r5 = Reflect.apply(r5, r1, []);
        r5 = Reflect.apply(r7, r1, [r5]);
        r7 = r6.map;
        r5 = make34097(r2);
        r5 = Reflect.apply(r7, r6, [r5]);
        r2[8] = r5;
        r5 = r6.map;
        r4 = make34098(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
        r2[9] = r4;
        r5 = r6.map;
        r4 = make34099(r1);
        r4 = Reflect.apply(r5, r6, [r4]);
        r2[10] = r4;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[7];
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.onAppLeave;
        r4 = make34100(r3);
        r4 = Reflect.apply(r5, r1, [r4]);
        r2[11] = r4;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[7];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.onAppResume;
        r3 = make34101(r2);
        r3 = Reflect.apply(r4, r1, [r3]);
        r2[12] = r3;
        r2 = make34102(r2);
        return r2;
      }
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.syncNativeTaskMonitor;
      r2 = [];
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F34091
  function make34091(env) {
    return H.capture(function fn34091(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r5 = arg2;
      r3 = r3[0];
      r6 = r3[r5];
      r6 = r6[0];
      r0 = r6 === r7;
      if (r0) {
        r3 = r3[r5];
        r3 = r3[1];
        r0 = r3 === r4;
      }
      return r0;
    }, env);
  }

  // F34092
  function make34092(env) {
    return H.capture(function fn34092(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r4 = env;
      r3 = {deviceId: null, api: null, store: null};
      r3.deviceId = r6;
      r3.api = r5;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[3];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.getSessionStore;
      r4 = Reflect.apply(r4, r1, [r5]);
      r3.store = r4;
      return r3;
    }, env);
  }

  // F34093 · buildConfigs
  function make34093(env) {
    return H.capture(function buildConfigs() {
    }, env);
  }

  // F34094 · dedupeByInstance
  function make34094(env) {
    return H.capture(function dedupeByInstance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r21 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r21 = r2;
              r1 = Reflect.construct(r1, []);
              r2 = H.isObject(r1) ? r1 : r2;
              r7 = arg1;
              r5 = H.begin(r7);
              r1 = "";
            case 66:
              handler = -1;
              r13 = r7;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r14 = r5;
              if (r14 === r4) { block = 524; continue; }
              handler = 517;
              r12 = r13;
              r13 = r13.scopeId;
              if (r13) { block = 103; continue; }
              r14 = r12;
              r13 = r14.deviceId;
            case 103:
              handler = 517;
              if (r13) { block = 109; continue; }
              r13 = r1;
            case 109:
              handler = 517;
              r11 = r13;
              r13 = r12;
              r14 = r13.instanceId;
              if (r14) { block = 131; continue; }
              r13 = r12;
              r14 = r13.deviceId;
            case 131:
              handler = 517;
              if (r14) { block = 147; continue; }
              r13 = r12;
              r13 = r13.baseUrls;
              r14 = r13[0];
            case 147:
              handler = 517;
              r10 = r14;
              r13 = r3.get;
              r13 = Reflect.apply(r13, r3, [r14]);
              r9 = r13;
              if (r13) { block = 245; continue; }
              r15 = r3.set;
              r14 = r10;
              r13 = {};
              r16 = r12;
              r20 = r13;
              r19 = r16;
              r17 = H.spread(r20, r19);
              r19 = r16.baseUrls;
              r16 = [];
              r20 = r16;
              r18 = 0;
              r17 = H.append(r20, r19, r18);
              H.own(r13, "baseUrls", r16);
              r13 = Reflect.apply(r15, r3, [r14, r13]);
              r13 = r11;
              if (!r13) { block = 240; continue; }
              r14 = r2.set;
              r13 = r11;
              r13 = Reflect.apply(r14, r2, [r13, r13]);
            case 240:
              handler = 517;
              block = 66; continue;
            case 245:
              handler = 517;
              r13 = r9;
              r13 = r13.scopeId;
              if (r13) { block = 265; continue; }
              r14 = r9;
              r13 = r14.deviceId;
            case 265:
              handler = 517;
              if (r13) { block = 271; continue; }
              r13 = r1;
            case 271:
              handler = 517;
              r8 = r13;
              r13 = r11;
              if (!r13) { block = 303; continue; }
              r13 = r8;
              if (!r13) { block = 303; continue; }
              r15 = r2.set;
              r14 = r11;
              r13 = r8;
              r13 = Reflect.apply(r15, r2, [r14, r13]);
            case 303:
              handler = 517;
              r13 = r9;
              r15 = H.globalValue("Set");
              r19 = r13.baseUrls;
              r14 = [];
              r20 = r14;
              r18 = 0;
              r18 = H.append(r20, r19, r18);
              r16 = r12;
              r19 = r16.baseUrls;
              r20 = r14;
              r16 = H.append(r20, r19, r18);
              r16 = void 0;
              r21 = r16;
              r20 = r14;
              r15 = Reflect.construct(r15, [r20]);
              r14 = [];
              r19 = H.isObject(r15) ? r15 : r16;
              r20 = r14;
              r18 = 0;
              r15 = H.append(r20, r19, r18);
              r13.baseUrls = r14;
              r13 = r13.keyId;
              if (r13) { block = 447; continue; }
              r13 = r12;
              r13 = r13.keyId;
              if (!r13) { block = 447; continue; }
              r14 = r9;
              r13 = r12;
              r15 = r13.keyId;
              r14.keyId = r15;
              r15 = r13.deviceKey;
              r14.deviceKey = r15;
              r13 = r13.clockSkewMs;
              r14.clockSkewMs = r13;
            case 447:
              handler = 517;
              r13 = r9;
              r13 = r13.cookie;
              if (r13) { block = 512; continue; }
              r13 = r12;
              r13 = r13.cookie;
              if (!r13) { block = 512; continue; }
              r14 = r9;
              r13 = r12;
              r15 = r13.cookie;
              r14.cookie = r15;
              r15 = r13.token;
              r14.token = r15;
              r13 = r13.deviceId;
              r14.deviceId = r13;
            case 512:
              handler = 517;
              block = 66; continue;
            case 517:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 524:
              handler = -1;
              r1 = env;
              r1 = r1[6];
              r1.current = r2;
              r1 = env.p;
              r5 = r1[0];
              r1 = r1[1];
              r1 = r1[1];
              r1 = Reflect.apply(r5, r4, [r1]);
              r1 = r1.setNativeTaskScopes;
              r1 = Reflect.apply(r1, r4, [r2]);
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = r3.values;
              r0 = Reflect.apply(r0, r3, []);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F34095 · syncNativeMonitor
  function make34095(env) {
    return H.capture(function syncNativeMonitor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[4];
            if (typeof r4 === "function") { block = 25; continue; }
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          case 25:
            r7 = r3[1];
            r6 = r7.map;
            r4 = env.p;
            r5 = make37418(r4);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.filter;
            r1 = void 0;
            r5 = make37419(r1);
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r3[5];
            r7 = Reflect.apply(r5, r1, [r6]);
            r5 = env.p.p;
            r8 = r5[0];
            r6 = r5[1];
            r5 = r6[7];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.isAppActive;
            r5 = Reflect.apply(r5, r1, []);
            if (!r5) { block = 274; continue; }
            r5 = r7.length;
            r0 = 0;
            if (r5 === r0) { block = 274; continue; }
            r5 = H.scope(env);
            r9 = r6[1];
            r9 = Reflect.apply(r8, r1, [r9]);
            r9 = r9.requestNotificationPermission;
            r9 = Reflect.apply(r9, r1, []);
            require('./headsUp').offerOnce(r8, r9);
            r9 = globalThis;
            r10 = H.globalValue("JSON");
            r9 = r10.stringify;
            r10 = Reflect.apply(r9, r10, [r7]);
            r5[0] = r10;
            r2 = r3[2];
            if (r2) { block = 272; continue; }
            r2 = r3[3];
            if (!r2) { block = 194; continue; }
            r9 = r4[4];
            r9 = r9.current;
            if (r10 === r9) { block = 272; continue; }
          case 194:
            r2 = true;
            r3[2] = r2;
            r3[3] = r2;
            r6 = r6[1];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.syncNativeTaskMonitor;
            r7 = Reflect.apply(r6, r1, [r7]);
            r6 = r7.then;
            r5 = make37420(r5);
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r6.catch;
            r4 = make37421(r4);
            r5 = Reflect.apply(r5, r6, [r4]);
            r4 = r5.finally;
            r3 = make37422(r3);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r1;
          case 272:
            return r1;
          case 274:
            return r1;
        }
      }
    }, env);
  }

  // F34096 · consume
  function make34096(env) {
    return H.capture(function consume() {
    }, env);
  }

  // F34097
  function make34097(env) {
    return H.capture(function fn34097(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r2.store;
      r2 = r1[7];
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r0 = r1[0];
      if (!(r0)) {
        r2 = r1[6];
        r0 = void 0;
        r0 = Reflect.apply(r2, r0, []);
      }
      r2 = r3.subscribe;
      r1 = make37423(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F34098
  function make34098(env) {
    return H.capture(function fn34098(arg1) {
      const scope = H.scope(env);
      const get_deviceId = arg1.deviceId;
      scope[0] = get_deviceId;
      const get_store = arg1.store;
      const get_subscribeRemovedSessions = get_store.subscribeRemovedSessions;
      const value = make37424(scope);
      return Reflect.apply(get_subscribeRemovedSessions, get_store, [value]);
    }, env);
  }

  // F34099
  function make34099(env) {
    return H.capture(function fn34099(arg1) {
      const get_store = arg1.store;
      const get_connect = get_store.connect;
      return Reflect.apply(get_connect, get_store, []);
    }, env);
  }

  // F34100
  function make34100(env) {
    return H.capture(function fn34100() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_setNativeActiveSession = value4.setNativeActiveSession;
      get_setNativeActiveSession(null, null);
      const value5 = value2[1];
      const value6 = value(value5);
      const get_setNativeAppForeground = value6.setNativeAppForeground;
      get_setNativeAppForeground(false);
      return void 0;
    }, env);
  }

  // F34101
  function make34101(env) {
    return H.capture(function fn34101() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p.p;
            r6 = r3[0];
            r3 = r3[1];
            r4 = r3[1];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.setNativeAppForeground;
            r2 = true;
            r4 = Reflect.apply(r4, r1, [r2]);
            r4 = env.p;
            r5 = r4[5];
            r8 = r5.current;
            r4 = r4[6];
            r9 = r4.current;
            r7 = -1;
            if (!r8) { block = 79; continue; }
            r5 = r8.indexOf;
            r4 = ":";
            r7 = Reflect.apply(r5, r8, [r4]);
          case 79:
            r4 = "";
            r5 = r4;
            if (!r8) { block = 118; continue; }
            r0 = 0;
            r2 = r7 > r0;
            r5 = r4;
            if (!r2) { block = 118; continue; }
            r10 = r8.slice;
            r0 = 1;
            r4 = r7 + r0;
            r5 = Reflect.apply(r10, r8, [r4]);
          case 118:
            if (!r8) { block = 124; continue; }
            if (r5) { block = 149; continue; }
          case 124:
            r4 = r3[1];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.setNativeActiveSession;
            r2 = null;
            r4 = Reflect.apply(r4, r1, [r2, r2]);
            block = 231; continue;
          case 149:
            r4 = r8.slice;
            r0 = 0;
            r7 = Reflect.apply(r4, r8, [r0, r7]);
            r2 = null;
            r2 = r9 == r2;
            r4 = void 0;
            if (r2) { block = 183; continue; }
            r8 = r9.get;
            r4 = Reflect.apply(r8, r9, [r7]);
          case 183:
            if (r4) { block = 189; continue; }
            r4 = r7;
          case 189:
            r7 = r3[1];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.setNativeActiveSession;
            r7 = Reflect.apply(r7, r1, [r4, r5]);
            r3 = r3[1];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.clearTaskNotifications;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
          case 231:
            r3 = env;
            r3 = r3[6];
            r2 = Reflect.apply(r3, r1, []);
            return r1;
        }
      }
    }, env);
  }

  // F34102
  function make34102(env) {
    return H.capture(function fn34102() {
      env[0] = true;
      const value = env[8];
      const get_forEach = value.forEach;
      const value2 = make37425(void 0);
      Reflect.apply(get_forEach, value, [value2]);
      const value3 = env[9];
      const get_forEach2 = value3.forEach;
      const value4 = make37426(void 0);
      Reflect.apply(get_forEach2, value3, [value4]);
      const value5 = env[10];
      const get_forEach3 = value5.forEach;
      const value6 = make37427(void 0);
      Reflect.apply(get_forEach3, value5, [value6]);
      const value7 = env[11];
      value7();
      const value8 = env[12];
      value8();
      return void 0;
    }, env);
  }

  // F37418
  function make37418(env) {
    return H.capture(function fn37418(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = r2.deviceId;
            r5 = r2.api;
            r2 = {baseUrls: null, cookie: null, token: null, instanceId: null, scopeId: null};
            r3 = r5.connectionBases;
            r3 = Reflect.apply(r3, r5, []);
            r2.baseUrls = r3;
            r3 = r5.session;
            r3 = r3.cookie;
            r2.cookie = r3;
            r3 = r5.session;
            r3 = r3.token;
            r2.token = r3;
            r3 = r5.session;
            r3 = r3.instanceId;
            r2.instanceId = r3;
            r2.scopeId = r4;
            r3 = r5.session;
            r6 = r3.deviceId;
            r3 = {deviceId: null};
            if (r6) { block = 113; continue; }
            r3.deviceId = r4;
            r4 = r3;
            block = 130; continue;
          case 113:
            r6 = r5.session;
            r6 = r6.deviceId;
            r3.deviceId = r6;
            r4 = r3;
          case 130:
            r3 = env;
            r10 = r2;
            r9 = r4;
            r4 = H.spread(r10, r9);
            r4 = env.p;
            r6 = r4[0];
            r4 = r4[1];
            r7 = r4[4];
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            r8 = r7.tunnelMonitorFields;
            r7 = r5.session;
            r9 = Reflect.apply(r8, r1, [r7]);
            r10 = r2;
            r7 = H.spread(r10, r9);
            r7 = r4[5];
            r7 = Reflect.apply(r6, r1, [r7]);
            r8 = r7.p2pMonitorFields;
            r7 = r5.session;
            r9 = Reflect.apply(r8, r1, [r7]);
            r10 = r2;
            r7 = H.spread(r10, r9);
            r4 = r4[6];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.nativeTaskNotificationPreferences;
            r3 = r3[3];
            r3 = Reflect.apply(r4, r1, [r3]);
            H.own(r2, "notificationPreferences", r3);
            r3 = r5.session;
            r3 = r3.proto;
            r0 = 2;
            if (!(r3 === r0)) { block = 296; continue; }
            r3 = r5.session;
            r3 = r3.keyId;
            if (!r3) { block = 296; continue; }
            r3 = r5.session;
            r3 = r3.deviceKey;
            if (r3) { block = 300; continue; }
          case 296:
            r3 = {};
            block = 363; continue;
          case 300:
            r4 = {keyId: null, deviceKey: null, clockSkewMs: null};
            r6 = r5.session;
            r6 = r6.keyId;
            r4.keyId = r6;
            r6 = r5.session;
            r6 = r6.deviceKey;
            r4.deviceKey = r6;
            r5 = r5.session;
            r5 = r5.clockSkewMs;
            if (r5) { block = 356; continue; }
            r5 = 0;
          case 356:
            r4.clockSkewMs = r5;
            r3 = r4;
          case 363:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            return r2;
        }
      }
    }, env);
  }

  // F37419
  function make37419(env) {
    return H.capture(function fn37419(arg1) {
      const get_baseUrls = arg1.baseUrls;
      const get_length = get_baseUrls.length;
      return get_length > 0;
    }, env);
  }

  // F37420
  function make37420(env) {
    return H.capture(function fn37420() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p.p;
            r5 = r3[4];
            r4 = env;
            r4 = r4[0];
            r5.current = r4;
            r4 = r3[5];
            r7 = r4.current;
            r3 = r3[6];
            r8 = r3.current;
            r6 = -1;
            if (!r7) { block = 61; continue; }
            r4 = r7.indexOf;
            r3 = ":";
            r6 = Reflect.apply(r4, r7, [r3]);
          case 61:
            r3 = "";
            r5 = r3;
            if (!r7) { block = 100; continue; }
            r0 = 0;
            r1 = r6 > r0;
            r5 = r3;
            if (!r1) { block = 100; continue; }
            r4 = r7.slice;
            r0 = 1;
            r3 = r6 + r0;
            r5 = Reflect.apply(r4, r7, [r3]);
          case 100:
            r3 = env.p.p.p;
            if (!r7) { block = 109; continue; }
            if (r5) { block = 144; continue; }
          case 109:
            r9 = r3[0];
            r4 = r3[1];
            r4 = r4[1];
            r2 = void 0;
            r4 = Reflect.apply(r9, r2, [r4]);
            r4 = r4.setNativeActiveSession;
            r1 = null;
            r4 = Reflect.apply(r4, r2, [r1, r1]);
            block = 236; continue;
          case 144:
            r4 = r7.slice;
            r0 = 0;
            r6 = Reflect.apply(r4, r7, [r0, r6]);
            r1 = null;
            r2 = r8 == r1;
            r1 = void 0;
            r4 = void 0;
            if (r2) { block = 180; continue; }
            r7 = r8.get;
            r4 = Reflect.apply(r7, r8, [r6]);
          case 180:
            if (r4) { block = 186; continue; }
            r4 = r6;
          case 186:
            r6 = r3[0];
            r3 = r3[1];
            r7 = r3[1];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.setNativeActiveSession;
            r7 = Reflect.apply(r7, r1, [r4, r5]);
            r3 = r3[1];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.clearTaskNotifications;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
          case 236:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F37421
  function make37421(env) {
    return H.capture(function fn37421(arg1) {
      const value = env[4];
      value.current = null;
      return void 0;
    }, env);
  }

  // F37422
  function make37422(env) {
    return H.capture(function fn37422() {
      env[2] = false;
      return void 0;
    }, env);
  }

  // F37423
  function make37423(env) {
    return H.capture(function fn37423() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[7];
      if (!(typeof r2 === "function")) {
        r3 = "Trying to call a non-function";
        r2 = H.invalid(r3);
      }
      r0 = r1[0];
      if (!(r0)) {
        r1 = r1[6];
        r0 = void 0;
        r0 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37424
  function make37424(env) {
    return H.capture(function fn37424(arg1) {
      const value = env.p.p;
      const value2 = value[3];
      const value3 = env[0];
      const get_p = env.p;
      const value4 = get_p[6];
      const get_current = value4.current;
      value2(value3, arg1, get_current);
      return void 0;
    }, env);
  }

  // F37425
  function make37425(env) {
    return H.capture(function fn37425(arg1) {
      return arg1();
    }, env);
  }

  // F37426
  function make37426(env) {
    return H.capture(function fn37426(arg1) {
      return arg1();
    }, env);
  }

  // F37427
  function make37427(env) {
    return H.capture(function fn37427(arg1) {
      return arg1();
    }, env);
  }

  return make2402(void 0);
};
