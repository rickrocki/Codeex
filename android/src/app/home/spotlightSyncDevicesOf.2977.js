// Metro 2977 · spotlightSyncDevicesOf
module.exports = function(H) {
  // F2978
  function make2978(env) {
    return H.capture(function module2977(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make19041(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.spotlightSyncDevicesOf = make19043(void 0);
      exports.syncSpotlightIndex = make19042(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 280;
      const value3 = {};
      scope[4] = value3;
      scope[5] = null;
      scope[6] = null;
      scope[7] = false;
      scope[8] = false;
      return void 0;
    }, env);
  }

  // F19041 · planAndFlush
  function make19041(env) {
    return H.capture(function planAndFlush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r10 = void 0;
              r9 = void 0;
              r1 = r2[5];
              r3 = null;
              r2[5] = r3;
              r2[6] = r3;
              if (!r1) { block = 56; continue; }
              r4 = r2[0];
              r3 = r2[1];
              r3 = r3[1];
              r3 = Reflect.apply(r4, r0, [r3]);
              r3 = r3.canIndexSpotlight;
              r3 = Reflect.apply(r3, r0, []);
              if (r3) { block = 58; continue; }
            case 56:
              handler = -1;
              return r0;
            case 58:
              handler = -1;
              r3 = r2[2];
              r3 = r3.AppState;
              r4 = r3.currentState;
              r3 = "active";
              if (!(r4 === r3)) { block = 592; continue; }
              r6 = {};
              r3 = r1;
              r4 = H.begin(r3);
            case 93:
              handler = -1;
              r5 = r3;
              step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 131; continue; }
              handler = 124;
              r7 = r5.deviceId;
              r5 = r5.sessions;
              r6[r7] = r5;
              block = 93; continue;
            case 124:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 131:
              handler = -1;
              r3 = H.scope(env);
              r5 = r2[0];
              r4 = r2[1];
              r4 = r4[2];
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r4.buildSpotlightPlan;
              r4 = {devices: null, sessionsByDevice: null, lastIndexed: null};
              r8 = r1.map;
              r7 = make29970(r0);
              r7 = Reflect.apply(r8, r1, [r7]);
              r4.devices = r7;
              r4.sessionsByDevice = r6;
              r6 = r2[4];
              r4.lastIndexed = r6;
              r5 = Reflect.apply(r5, r0, [r4]);
              r3[0] = r5;
              r6 = {};
              r16 = r2[4];
              r17 = r6;
              r4 = H.spread(r17, r16);
              r8 = r5.index;
              r4 = r8;
              r7 = H.begin(r4);
            case 231:
              handler = -1;
              r8 = r4;
              step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
              r8 = r7;
              if (r8 === r0) { block = 301; continue; }
              handler = 294;
              r11 = r12.id;
              r8 = {title: null, at: null, device: null};
              r13 = r12.title;
              r8.title = r13;
              r13 = r12.at;
              r8.at = r13;
              r12 = r12.device;
              r8.device = r12;
              r6[r11] = r8;
              block = 231; continue;
            case 294:
              handler = -1;
              r4 = caught;
              H.close(r7, true);
              throw r4;
            case 301:
              handler = -1;
              r8 = r5.removeIds;
              r4 = r8;
              r7 = H.begin(r4);
            case 313:
              handler = -1;
              r8 = r4;
              step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
              r11 = r7;
              if (r11 === r0) { block = 341; continue; }
              handler = 334;
              r8 = delete r6[r8];
              block = 313; continue;
            case 334:
              handler = -1;
              r4 = caught;
              H.close(r7, true);
              throw r4;
            case 341:
              handler = -1;
              r4 = r5.removeDevices;
              r7 = r4;
              r8 = H.begin(r7);
              r4 = globalThis;
            case 355:
              handler = -1;
              r11 = r7;
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r12 = r8;
              if (r12 === r0) { block = 472; continue; }
              handler = 465;
              r10 = r11;
              r12 = H.globalValue("Object");
              r11 = r12.keys;
              r13 = Reflect.apply(r11, r12, [r6]);
              r11 = r13;
              r12 = H.begin(r11);
            case 394:
              handler = 465;
              r13 = r11;
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r13 = r12;
              if (r13 === r0) { block = 463; continue; }
              handler = 456;
              r9 = r14;
              r15 = r2[0];
              r13 = r2[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r0, [r13]);
              r13 = r13.spotlightDeviceOfItemId;
              r14 = Reflect.apply(r13, r0, [r14]);
              r13 = r10;
              if (!(r14 === r13)) { block = 454; continue; }
              r13 = r9;
              r13 = delete r6[r13];
            case 454:
              handler = 456;
              block = 394; continue;
            case 456:
              handler = 465;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 463:
              handler = 465;
              block = 355; continue;
            case 465:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 472:
              handler = -1;
              r2[4] = r6;
              r6 = r5.index;
              r7 = r6.length;
              r6 = 0;
              if (!(r7 === r6)) { block = 522; continue; }
              r7 = r5.removeIds;
              r7 = r7.length;
              if (!(r7 === r6)) { block = 522; continue; }
              r5 = r5.removeDevices;
              r5 = r5.length;
              if (r5 === r6) { block = 590; continue; }
            case 522:
              handler = -1;
              r5 = true;
              r2[7] = r5;
              r5 = H.globalValue("Promise");
              r4 = r5.resolve;
              r5 = Reflect.apply(r4, r5, []);
              r4 = r5.then;
              r3 = make29971(r3);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.catch;
              r3 = make29972(r0);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.then;
              r3 = make29973(r2);
              r3 = Reflect.apply(r4, r5, [r3]);
              return r0;
            case 590:
              handler = -1;
              return r0;
            case 592:
              handler = -1;
              r2[5] = r1;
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

  // F19042 · syncSpotlightIndex
  function make19042(env) {
    return H.capture(function syncSpotlightIndex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[1];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.canIndexSpotlight;
      r2 = Reflect.apply(r2, r1, []);
      if (!(r2)) {
        return r1;
      }
      r0 = r3[8];
      if (!(r0)) {
        r0 = true;
        r3[8] = r0;
        r2 = r3[2];
        r6 = r2.AppState;
        r5 = r6.addEventListener;
        r4 = "change";
        r2 = make29969(r3);
        r2 = Reflect.apply(r5, r6, [r4, r2]);
      }
      r2 = arg1;
      r3[5] = r2;
      r0 = r3[7];
      if (!(r0)) {
        r2 = r3[6];
        r0 = null;
        if (!(!(r2 === r0))) {
          r2 = globalThis;
          r4 = H.globalValue("setTimeout");
          r2 = r3[9];
          r0 = r3[3];
          r2 = Reflect.apply(r4, r1, [r2, r0]);
          r3[6] = r2;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F19043 · spotlightSyncDevicesOf
  function make19043(env) {
    return H.capture(function spotlightSyncDevicesOf(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make29974(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F29969
  function make29969(env) {
    return H.capture(function fn29969(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = "active";
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r3 = env;
        r2 = r3[5];
        r0 = null;
        if (!(r2 === r0)) {
          r2 = r3[6];
          if (!(!(r2 === r0))) {
            r2 = globalThis;
            r4 = H.globalValue("setTimeout");
            r2 = r3[9];
            r1 = r3[3];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2, r1]);
            r3[6] = r2;
          }
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29970
  function make29970(env) {
    return H.capture(function fn29970(arg1) {
      const value = {deviceId: null, name: null, enabled: null, ready: null};
      const get_deviceId = arg1.deviceId;
      value.deviceId = get_deviceId;
      const get_name = arg1.name;
      value.name = get_name;
      const get_enabled = arg1.enabled;
      value.enabled = get_enabled;
      const get_ready = arg1.ready;
      value.ready = get_ready;
      return value;
    }, env);
  }

  // F29971
  function make29971(env) {
    return H.capture(function fn29971() {
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_indexSessions = value4.indexSessions;
      const value5 = env[0];
      const get_index = value5.index;
      const value6 = get_indexSessions(get_index);
      const value7 = [];
      value7[0] = value6;
      const value8 = value2[1];
      const value9 = value(value8);
      const get_removeSessionIds = value9.removeSessionIds;
      const get_removeIds = value5.removeIds;
      const value10 = get_removeSessionIds(get_removeIds);
      value7[1] = value10;
      const value11 = value2[1];
      const value12 = value(value11);
      const get_removeDeviceIndex = value12.removeDeviceIndex;
      const get_removeDevices = value5.removeDevices;
      const value13 = get_removeDeviceIndex(get_removeDevices);
      value7[2] = value13;
      return Reflect.apply(get_all, global_Promise, [value7]);
    }, env);
  }

  // F29972
  function make29972(env) {
    return H.capture(function fn29972() {
      return void 0;
    }, env);
  }

  // F29973
  function make29973(env) {
    return H.capture(function fn29973() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = false;
      r3[7] = r0;
      r2 = r3[5];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = r3[6];
        if (!(!(r2 === r0))) {
          r2 = globalThis;
          r4 = H.globalValue("setTimeout");
          r2 = r3[9];
          r1 = r3[3];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2, r1]);
          r3[6] = r2;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29974
  function make29974(env) {
    return H.capture(function fn29974(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r2 = env;
      r3 = r2[0];
      r2 = r5.deviceId;
      r4 = r3[r2];
      r2 = {deviceId: null, name: null, enabled: true, ready: null, sessions: null};
      r3 = r5.deviceId;
      r2.deviceId = r3;
      r3 = r5.label;
      if (!(r3)) {
        r0 = null;
        r0 = r4 == r0;
        r6 = void 0;
        if (!(r0)) {
          r6 = r4.name;
        }
        r3 = r6;
      }
      if (!(r3)) {
        r3 = r5.hostName;
      }
      if (!(r3)) {
        r3 = r5.deviceId;
      }
      r2.name = r3;
      r0 = null;
      r1 = r4 == r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4.dataReady;
      }
      r1 = true;
      r1 = r5 === r1;
      r2.ready = r1;
      r0 = r4 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r4.dataReady;
      }
      if (!(r3)) {
        r3 = [];
      } else {
        r3 = r4.items;
      }
      r2.sessions = r3;
      return r2;
    }, env);
  }

  return make2978(void 0);
};
