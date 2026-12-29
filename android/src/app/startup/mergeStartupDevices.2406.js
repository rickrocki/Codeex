// Metro 2406 · mergeStartupDevices
module.exports = function(H) {
  // F2407
  function make2407(env) {
    return H.capture(function module2406(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.STARTUP_RETRY_MS = void 0;
      exports.mergeStartupDevices = make16618(void 0);
      exports.readStartup = make16616(scope);
      exports.startupRoute = make16617(scope);
      const value2 = [200, 400, 800, 1600];
      exports.STARTUP_RETRY_MS = value2;
      return void 0;
    }, env);
  }

  // F16616 · readStartup
  function make16616(env) {
    return H.capture(function readStartup(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getActiveDeviceId = value4.getActiveDeviceId;
      const value5 = get_getActiveDeviceId();
      const value6 = value2[1];
      const value7 = value(value6);
      const get_readLastChat = value7.readLastChat;
      const value8 = get_readLastChat();
      const value9 = value2[1];
      const value10 = value(value9);
      const get_readLastChatRestore = value10.readLastChatRestore;
      const value11 = get_readLastChatRestore();
      const value12 = value2[0];
      const value13 = value(value12);
      const get_isOnboarded = value13.isOnboarded;
      const value14 = get_isOnboarded();
      const value15 = [];
      scope[1] = value15;
      scope[2] = null;
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value16 = [];
      value16[0] = value5;
      value16[1] = value8;
      value16[2] = value11;
      const value17 = Reflect.apply(get_all, global_Promise, [value16]);
      const get_then = value17.then;
      const value18 = make27171(scope);
      const value19 = Reflect.apply(get_then, value17, [value18]);
      const value20 = value2[0];
      const value21 = value(value20);
      const get_loadDevicesWithStatus = value21.loadDevicesWithStatus;
      const value22 = {preferredDeviceIds: null, onPreferredDevice: null};
      value22.preferredDeviceIds = value15;
      value22.onPreferredDevice = make27172(scope);
      const value23 = get_loadDevicesWithStatus(value22);
      const global_Promise2 = H.globalValue("Promise");
      const get_all2 = global_Promise2.all;
      const value24 = [];
      value24[0] = value19;
      value24[1] = value14;
      const value25 = Reflect.apply(get_all2, global_Promise2, [value24]);
      const get_then2 = value25.then;
      const value26 = make27173(void 0);
      const value27 = Reflect.apply(get_then2, value25, [value26]);
      const value28 = value2[0];
      const value29 = value(value28);
      const get_readCachedDevices = value29.readCachedDevices;
      const value30 = get_readCachedDevices();
      const get_then3 = value23.then;
      const value31 = make27174(env);
      const value32 = Reflect.apply(get_then3, value23, [value31]);
      const value33 = {preferences: null, cachedRead: null, firstRead: null, keychainUnavailable: null};
      value33.preferences = value27;
      value33.cachedRead = value30;
      value33.firstRead = value23;
      value33.keychainUnavailable = value32;
      return value33;
    }, env);
  }

  // F16617 · startupRoute
  function make16617(env) {
    return H.capture(function startupRoute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(null);
            r5 = arg1;
            r6 = arg2;
            r7[0] = r6;
            r3 = r5.ok;
            if (r3) { block = 28; continue; }
            r1 = null;
            return r1;
          case 28:
            r3 = env;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[2];
            r2 = void 0;
            r3 = Reflect.apply(r4, r2, [r3]);
            r4 = r3.enabledDevices;
            r3 = r5.devices;
            r10 = Reflect.apply(r4, r2, [r3]);
            r4 = r10.filter;
            r3 = make27175(r2);
            r14 = Reflect.apply(r4, r10, [r3]);
            r4 = r14.find;
            r3 = make27176(r7);
            r8 = Reflect.apply(r4, r14, [r3]);
            r4 = r14.reduce;
            r1 = null;
            r3 = make27177(r2);
            r3 = Reflect.apply(r4, r14, [r3, r1]);
            r4 = r6.restoreLastChat;
            r11 = null;
            if (!r4) { block = 133; continue; }
            r11 = r6.lastChat;
          case 133:
            r7[1] = r11;
            r12 = void 0;
            if (!r11) { block = 180; continue; }
            r4 = r11.deviceId;
            if (r4) { block = 162; continue; }
            r4 = r8;
            if (!(r8 == r1)) { block = 160; continue; }
            r4 = r3;
          case 160:
            block = 177; continue;
          case 162:
            r13 = r14.find;
            r9 = make27178(r7);
            r4 = Reflect.apply(r13, r14, [r9]);
          case 177:
            r12 = r4;
          case 180:
            r4 = null;
            if (!r11) { block = 224; continue; }
            r4 = null;
            if (!r12) { block = 224; continue; }
            r9 = {};
            r16 = r9;
            r15 = r11;
            r13 = H.spread(r16, r15);
            r11 = r11.deviceId;
            if (r11) { block = 215; continue; }
            r11 = r12.deviceId;
          case 215:
            H.own(r9, "deviceId", r11);
            r4 = r9;
          case 224:
            r9 = r10.find;
            r7 = make27179(r7);
            r7 = Reflect.apply(r9, r10, [r7]);
            if (!(r7 == r1)) { block = 246; continue; }
            r7 = r8;
          case 246:
            if (!(r7 == r1)) { block = 253; continue; }
            r7 = r3;
          case 253:
            r3 = {device: null, chat: null, page: null};
            r3.device = r7;
            r3.chat = r4;
            r4 = "list";
            if (r7) { block = 320; continue; }
            r6 = r6.onboarded;
            if (r6) { block = 313; continue; }
            r5 = r5.devices;
            r5 = r5.length;
            r0 = 0;
            r1 = r5 > r0;
            r5 = "onboarding";
            if (!r1) { block = 317; continue; }
          case 313:
            r5 = "settings";
          case 317:
            r4 = r5;
          case 320:
            r3.page = r4;
            return r3;
        }
      }
    }, env);
  }

  // F16618 · mergeStartupDevices
  function make16618(env) {
    return H.capture(function mergeStartupDevices(arg1, arg2, arg3) {
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const get_map = arg1.map;
      const value = make27180(void 0);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const value3 = Reflect.construct(global_Map, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      const global_Set = H.globalValue("Set");
      const get_map2 = arg2.map;
      const value5 = make27181(void 0);
      const value6 = Reflect.apply(get_map2, arg2, [value5]);
      const value7 = Reflect.construct(global_Set, [value6]);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[1] = value8;
      const global_Set2 = H.globalValue("Set");
      const get_map3 = arg3.map;
      const value9 = make27182(void 0);
      const value10 = Reflect.apply(get_map3, arg3, [value9]);
      const value11 = Reflect.construct(global_Set2, [value10]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[2] = value12;
      const get_filter = arg3.filter;
      const value13 = make27183(scope);
      const value14 = Reflect.apply(get_filter, arg3, [value13]);
      const get_map4 = value14.map;
      const value15 = make27184(scope);
      const value16 = Reflect.apply(get_map4, value14, [value15]);
      const value17 = [];
      const value18 = H.append(value17, value16, 0);
      const get_filter2 = arg1.filter;
      const value19 = make27185(scope);
      const value20 = Reflect.apply(get_filter2, arg1, [value19]);
      H.append(value17, value20, value18);
      return value17;
    }, env);
  }

  // F27169
  function make27169(env) {
    return H.capture(function fn27169(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F27170
  function make27170(env) {
    return H.capture(function fn27170(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r1 = arg1;
      r2 = r1.deviceId;
      r1 = r3[0];
      r1 = r1.deviceId;
      if (!(r1)) {
        r1 = r3[1];
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F27171
  function make27171(env) {
    return H.capture(function fn27171(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r8 = arg1;
      r4 = H.begin(r8);
      r5 = r8;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r6 = r4;
      r2 = void 0;
      r1 = r6 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r5;
      }
      r6 = void 0;
      if (!(r1)) {
        r5 = r8;
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r9 = r4;
        r3 = r9 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r5;
          r1 = r3;
        }
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r9 = r4;
        r3 = r9 === r2;
        r5 = void 0;
        r1 = r3;
        if (!(r3)) {
          r5 = r8;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = env;
      r8 = {activeId: null, lastChat: null, restoreLastChat: null};
      r8.activeId = r7;
      r8.lastChat = r6;
      r8.restoreLastChat = r5;
      r4[2] = r8;
      r9 = r4[1];
      r8 = r9.push;
      r1 = null;
      r4 = null;
      if (r5) {
        r1 = r6 == r1;
        r10 = void 0;
        if (!(r1)) {
          r10 = r6.deviceId;
        }
        r4 = r10;
      }
      r11 = [];
      r11[0] = r4;
      r11[1] = r7;
      r10 = r11.filter;
      r4 = make34121(r2);
      r13 = Reflect.apply(r10, r11, [r4]);
      r4 = [];
      r12 = 0;
      r14 = r4;
      r0 = H.append(r14, r13, r12);
      r14 = r8;
      r13 = r4;
      r12 = r9;
      r4 = Reflect.apply(r14, r12, r13);
      r4 = [];
      r4[0] = r7;
      r4[1] = r6;
      r4[2] = r5;
      return r4;
    }, env);
  }

  // F27172 · onPreferredDevice
  function make27172(env) {
    return H.capture(function onPreferredDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r3 = r5.session;
            r6 = null;
            r1 = r3 == r6;
            r0 = void 0;
            r2 = void 0;
            if (r1) { block = 27; continue; }
            r2 = r3.credentialRevokedAt;
          case 27:
            if (r2) { block = 227; continue; }
            r2 = env;
            r4 = r2[2];
            r1 = r4 == r6;
            r3 = void 0;
            if (r1) { block = 55; continue; }
            r3 = r4.restoreLastChat;
          case 55:
            r4 = null;
            if (!r3) { block = 198; continue; }
            r3 = r2[2];
            r8 = r3.lastChat;
            r10 = [];
            r10[0] = r5;
            r3 = r2[2];
            r3 = r3.activeId;
            r7 = H.scope(null);
            r7[0] = r8;
            r7[1] = r3;
            r3 = null;
            if (!r8) { block = 195; continue; }
            r9 = r8.deviceId;
            if (!r9) { block = 138; continue; }
            r11 = r10.some;
            r9 = make27169(r7);
            r9 = Reflect.apply(r11, r10, [r9]);
            r3 = null;
            if (!r9) { block = 195; continue; }
          case 138:
            r9 = r10.find;
            r7 = make27170(r7);
            r9 = Reflect.apply(r9, r10, [r7]);
            r6 = null;
            if (!r9) { block = 192; continue; }
            r7 = {};
            r13 = r7;
            r12 = r8;
            r10 = H.spread(r13, r12);
            r8 = r8.deviceId;
            if (r8) { block = 183; continue; }
            r8 = r9.deviceId;
          case 183:
            H.own(r7, "deviceId", r8);
            r6 = r7;
          case 192:
            r3 = r6;
          case 195:
            r4 = r3;
          case 198:
            r3 = r2[0];
            r2 = {device: null, chat: null, page: "list"};
            r2.device = r5;
            r2.chat = r4;
            r2 = Reflect.apply(r3, r0, [r2]);
            return r0;
          case 227:
            return r0;
        }
      }
    }, env);
  }

  // F27173
  function make27173(env) {
    return H.capture(function fn27173(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r8 = arg1;
              r1 = H.begin(r8);
              r0 = r8;
              step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
              r2 = r1;
              r2 = r2 === r3;
              r4 = void 0;
              if (r2) { block = 36; continue; }
              r4 = r0;
            case 36:
              handler = 212;
              r10 = r4;
              r0 = H.begin(r10);
              r4 = r10;
              step = H.next(r0); if (step) { r11 = step.value; } else { r0 = r11 = void 0; };
              r4 = r0;
              r4 = r4 === r3;
              r9 = void 0;
              if (r4) { block = 64; continue; }
              r9 = r11;
            case 64:
              handler = 212;
              r7 = r9;
              r9 = void 0;
              if (r4) { block = 100; continue; }
              r11 = r10;
              step = H.next(r0); if (step) { r12 = step.value; } else { r0 = r12 = void 0; };
              r11 = r0;
              r11 = r11 === r3;
              r9 = void 0;
              r4 = r11;
              if (r11) { block = 100; continue; }
              r9 = r12;
              r4 = r11;
            case 100:
              handler = 212;
              r6 = r9;
              r9 = void 0;
              if (r4) { block = 133; continue; }
              step = H.next(r0); if (step) { r11 = step.value; } else { r0 = r11 = void 0; };
              r10 = r0;
              r10 = r10 === r3;
              r9 = void 0;
              r4 = r10;
              if (r10) { block = 133; continue; }
              r9 = r11;
              r4 = r10;
            case 133:
              handler = 212;
              r5 = r9;
              if (r4) { block = 142; continue; }
              H.close(r0, false);
            case 142:
              handler = -1;
              r4 = void 0;
              r0 = r2;
              if (r2) { block = 175; continue; }
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r8 = r1;
              r8 = r8 === r3;
              r4 = void 0;
              r0 = r8;
              if (r8) { block = 175; continue; }
              r4 = r9;
              r0 = r8;
            case 175:
              handler = -1;
              if (r0) { block = 184; continue; }
              r0 = r1;
              H.close(r0, false);
            case 184:
              handler = -1;
              r0 = {activeId: null, lastChat: null, restoreLastChat: null, onboarded: null};
              r0.activeId = r7;
              r0.lastChat = r6;
              r0.restoreLastChat = r5;
              r0.onboarded = r4;
              return r0;
            case 212:
              handler = -1;
              r0 = caught;
              block = 220; continue;
              r0 = caught;
              r2 = void 0;
            case 220:
              handler = -1;
              if (r2) { block = 226; continue; }
              H.close(r1, true);
            case 226:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F27174
  function make27174(env) {
    return H.capture(function fn27174() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_isKeychainUnavailable = value4.isKeychainUnavailable;
      return get_isKeychainUnavailable();
    }, env);
  }

  // F27175
  function make27175(env) {
    return H.capture(function fn27175(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.session;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.credentialRevokedAt;
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F27176
  function make27176(env) {
    return H.capture(function fn27176(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_activeId = value.activeId;
      return get_deviceId === get_activeId;
    }, env);
  }

  // F27177
  function make27177(env) {
    return H.capture(function fn27177(arg1, arg2) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            r1 = arg2;
            if (!r0) { block = 25; continue; }
            r3 = r1.lastUsedAt;
            r2 = r0.lastUsedAt;
            if (!(r3 > r2)) { block = 28; continue; }
          case 25:
            r0 = r1;
          case 28:
            return r0;
        }
      }
    }, env);
  }

  // F27178
  function make27178(env) {
    return H.capture(function fn27178(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[1];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F27179
  function make27179(env) {
    return H.capture(function fn27179(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r6 = env;
      r3 = arg1;
      r5 = r3.deviceId;
      r7 = r6[1];
      r1 = null;
      r0 = r7 == r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r7.deviceId;
      }
      if (!(r4)) {
        r6 = r6[0];
        r4 = r6.activeId;
      }
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.session;
        r1 = r3 == r1;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.credentialRevokedAt;
        }
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F27180
  function make27180(env) {
    return H.capture(function fn27180(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = [];
      value[0] = get_deviceId;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F27181
  function make27181(env) {
    return H.capture(function fn27181(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F27182
  function make27182(env) {
    return H.capture(function fn27182(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F27183
  function make27183(env) {
    return H.capture(function fn27183(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg1;
      r4 = r2[1];
      r3 = r4.has;
      r0 = r1.deviceId;
      r3 = Reflect.apply(r3, r4, [r0]);
      r0 = !r3;
      if (r3) {
        r3 = r2[0];
        r2 = r3.has;
        r1 = r1.deviceId;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F27184
  function make27184(env) {
    return H.capture(function fn27184(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = env;
      r4 = r1[0];
      r3 = r4.get;
      r1 = r2.deviceId;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F27185
  function make27185(env) {
    return H.capture(function fn27185(arg1) {
      const value = env[2];
      const get_has = value.has;
      const get_deviceId = arg1.deviceId;
      const value2 = Reflect.apply(get_has, value, [get_deviceId]);
      return !value2;
    }, env);
  }

  // F34121
  function make34121(env) {
    return H.capture(function fn34121(arg1) {
      const value = !arg1;
      return !value;
    }, env);
  }

  return make2407(void 0);
};
