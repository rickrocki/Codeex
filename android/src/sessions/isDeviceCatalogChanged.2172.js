// Metro 2172 · isDeviceCatalogChanged
module.exports = function(H) {
  // F2173
  function make2173(env) {
    return H.capture(function module2172(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make15308(void 0);
      scope[10] = make15311(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make15312(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "deviceSessionStateOf", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make15313(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "deviceTurnRunningSignalOf", value3]);
      exports.isDeviceCatalogChanged = make15307(void 0);
      exports.isDeviceHeartbeat = make15304(void 0);
      exports.isDeviceListChanged = make15300(void 0);
      exports.isDeviceProfileChanged = make15305(void 0);
      exports.isDeviceRouteState = make15306(void 0);
      exports.isDeviceSessionActivity = make15302(void 0);
      exports.isDeviceSessionState = make15303(void 0);
      exports.isDeviceWorkspacesChanged = make15301(void 0);
      exports.openDeviceEventStream = make15310(scope);
      exports.openSessionStream = make15309(scope);
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      scope[2] = imported;
      const value5 = dependencies[2];
      const imported2 = metroRequire(value5);
      const get_default = imported2.default;
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      const value7 = Reflect.apply(get_default, imported2, [imported3]);
      scope[3] = value7;
      scope[4] = value7;
      scope[5] = 10;
      scope[6] = 3;
      scope[7] = 10000;
      scope[8] = 500;
      return void 0;
    }, env);
  }

  // F15300 · isDeviceListChanged
  function make15300(env) {
    return H.capture(function isDeviceListChanged(arg1) {
      const get_type = arg1.type;
      return get_type === "device/list-changed";
    }, env);
  }

  // F15301 · isDeviceWorkspacesChanged
  function make15301(env) {
    return H.capture(function isDeviceWorkspacesChanged(arg1) {
      const get_type = arg1.type;
      return get_type === "device/workspaces-changed";
    }, env);
  }

  // F15302 · isDeviceSessionActivity
  function make15302(env) {
    return H.capture(function isDeviceSessionActivity(arg1) {
      const get_type = arg1.type;
      return get_type === "device/session-activity";
    }, env);
  }

  // F15303 · isDeviceSessionState
  function make15303(env) {
    return H.capture(function isDeviceSessionState(arg1) {
      const get_type = arg1.type;
      return get_type === "device/session-state";
    }, env);
  }

  // F15304 · isDeviceHeartbeat
  function make15304(env) {
    return H.capture(function isDeviceHeartbeat(arg1) {
      const get_type = arg1.type;
      return get_type === "device/heartbeat";
    }, env);
  }

  // F15305 · isDeviceProfileChanged
  function make15305(env) {
    return H.capture(function isDeviceProfileChanged(arg1) {
      const get_type = arg1.type;
      return get_type === "device/profile-changed";
    }, env);
  }

  // F15306 · isDeviceRouteState
  function make15306(env) {
    return H.capture(function isDeviceRouteState(arg1) {
      const get_type = arg1.type;
      return get_type === "device/route-state";
    }, env);
  }

  // F15307 · isDeviceCatalogChanged
  function make15307(env) {
    return H.capture(function isDeviceCatalogChanged(arg1) {
      const get_type = arg1.type;
      return get_type === "device/catalog-changed";
    }, env);
  }

  // F15308 · asDeviceEventEnvelope
  function make15308(env) {
    return H.capture(function asDeviceEventEnvelope(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r3 = r1.type;
          r2 = "device/event";
          if (!(!(r3 === r2))) {
            r2 = r1.payload;
            if (r2) {
              r2 = r1.payload;
              if (!(!(typeof r2 === "object"))) {
                return r1;
              }
            }
            r0 = null;
            return r0;
          }
          r0 = null;
          return r0;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F15309 · openSessionStream
  function make15309(env) {
    return H.capture(function openSessionStream(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      const scope = H.scope(null);
      scope[0] = arg3;
      const value = env[10];
      const value2 = make25860(scope);
      return value(arg1, value2, arg4, arg2, arg5, arg6, arg7, arg8, arg9, arg10);
    }, env);
  }

  // F15310 · openDeviceEventStream
  function make15310(env) {
    return H.capture(function openDeviceEventStream(arg1, arg2, arg3, arg4, arg5, arg6) {
      const value = env[10];
      return value(arg1, arg2, arg3, void 0, arg4, void 0, arg5, void 0, void 0, arg6);
    }, env);
  }

  // F15311 · openDeviceStream
  function make15311(env) {
    return H.capture(function openDeviceStream(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = H.scope(env);
            r19 = arg1;
            r11[0] = r19;
            r6 = arg2;
            r11[1] = r6;
            r7 = arg3;
            r11[2] = r7;
            r16 = arg4;
            r11[3] = r16;
            r17 = arg5;
            r11[4] = r17;
            r6 = arg6;
            r11[5] = r6;
            r6 = arg7;
            r11[6] = r6;
            r8 = arg8;
            r11[7] = r8;
            r8 = arg9;
            r11[8] = r8;
            r15 = arg10;
            r11[9] = r15;
            r18 = make25861(r11);
            r11[10] = r18;
            if (typeof r6 === "function") { block = 142; continue; }
            if (!r6) { block = 104; continue; }
            r8 = r6.length;
            r13 = r6;
            if (r8) { block = 140; continue; }
          case 104:
            r9 = r19.lanBaseUrl;
            r8 = [];
            r8[0] = r9;
            r9 = r19.baseUrl;
            r8[1] = r9;
            r9 = r19.relayBaseUrl;
            r8[2] = r9;
            r13 = r8;
          case 140:
            block = 148; continue;
          case 142:
            r2 = void 0;
            r13 = Reflect.apply(r6, r2, []);
          case 148:
            r10 = env;
            r9 = globalThis;
            r8 = H.globalValue("Set");
            r12 = r13.filter;
            r2 = void 0;
            r6 = make33416(r2);
            r13 = Reflect.apply(r12, r13, [r6]);
            r12 = r13.map;
            r6 = make33417(r2);
            r25 = Reflect.apply(r12, r13, [r6]);
            r12 = void 0;
            r26 = r12;
            r8 = Reflect.construct(r8, [r25]);
            r6 = [];
            r1 = 0;
            r24 = H.isObject(r8) ? r8 : r12;
            r25 = r6;
            r23 = 0;
            r0 = H.append(r25, r24, r23);
            r11[11] = r6;
            r11[12] = r1;
            r4 = false;
            r11[13] = r4;
            r11[14] = r4;
            r6 = make25862(r11);
            r11[15] = r6;
            r21 = r10[0];
            r22 = r10[1];
            r6 = r22[5];
            r6 = Reflect.apply(r21, r2, [r6]);
            r20 = r6.PATH;
            if (r16) { block = 293; continue; }
            r12 = r20.eventsStream;
            r13 = r22;
            r14 = r21;
            r6 = r13;
            r8 = r14;
            block = 311; continue;
          case 293:
            r12 = r20.stream;
            r13 = r22;
            r14 = r21;
            r6 = r13;
            r8 = r14;
          case 311:
            r11[16] = r12;
            r12 = make25863(r11);
            r11[17] = r12;
            r12 = r6[6];
            r12 = Reflect.apply(r8, r2, [r12]);
            r12 = r12.e2eeContextOf;
            r12 = Reflect.apply(r12, r2, [r19]);
            r11[18] = r12;
            r12 = make25864(r2);
            r11[19] = r12;
            r12 = make25865(r11);
            r11[20] = r12;
            r12 = r11[11];
            r12 = r12.length;
            if (r12 === r1) { block = 1182; continue; }
            r12 = r10[3];
            r12 = r12.canNativeStream;
            r12 = Reflect.apply(r12, r2, []);
            if (r12) { block = 467; continue; }
            r12 = r6[10];
            r12 = Reflect.apply(r8, r2, [r12]);
            r21 = r12.ApiError;
            r19 = void 0;
            r25 = "stream-native-missing";
            r24 = {key: "svc.stream.nativeMissing"};
            r26 = r19;
            r12 = Reflect.construct(r21, [r25, r24]);
            r12 = H.isObject(r12) ? r12 : r19;
            r12 = Reflect.apply(r7, r2, [r12]);
            r12 = {close: null};
            r19 = make25867(r2);
            r12.close = r19;
            return r12;
          case 467:
            r0 = 1;
            r11[21] = r0;
            r11[22] = r0;
            r12 = make25868(r11);
            r11[23] = r12;
            r5 = null;
            r11[24] = r5;
            r11[25] = r5;
            r11[26] = r5;
            r12 = make25869(r11);
            r11[27] = r12;
            r12 = [];
            r11[28] = r12;
            r11[29] = r1;
            r12 = make25870(r11);
            r11[30] = r12;
            r12 = make25871(r11);
            r11[31] = r12;
            r11[32] = r4;
            r12 = "sync";
            if (!r16) { block = 555; continue; }
            r12 = "user";
          case 555:
            r11[33] = r12;
            r12 = make25872(r11);
            r11[34] = r12;
            r11[35] = r4;
            r11[36] = r1;
            r11[37] = r4;
            r11[38] = r5;
            r11[39] = r5;
            r16 = H.globalValue("Date");
            r12 = r16.now;
            r12 = Reflect.apply(r12, r16, []);
            r11[40] = r12;
            r11[41] = r4;
            r11[42] = r1;
            r11[43] = r4;
            r11[44] = r4;
            r11[45] = r4;
            r11[46] = r5;
            r11[47] = r1;
            r12 = make25873(r11);
            r11[48] = r12;
            r11[49] = r5;
            r12 = make25874(r11);
            r11[50] = r12;
            r12 = make25875(r11);
            r11[51] = r12;
            r12 = make25876(r11);
            r11[53] = r12;
            r16 = make25877(r11);
            r11[54] = r16;
            r16 = make25878(r11);
            r11[55] = r16;
            r16 = make25879(r11);
            r11[56] = r16;
            r16 = make25880(r11);
            r11[57] = r16;
            r16 = make25881(r11);
            r11[58] = r16;
            r16 = make25882(r11);
            r11[59] = r16;
            r16 = make25883(r11);
            r11[60] = r16;
            r16 = make25884(r11);
            r11[61] = r16;
            r16 = make25885(r11);
            r11[62] = r16;
            r16 = make25886(r11);
            r11[63] = r16;
            r16 = make25887(r11);
            r11[64] = r16;
            r16 = make25888(r11);
            r11[65] = r16;
            r16 = make25889(r11);
            r11[66] = r16;
            r16 = make25890(r11);
            r11[52] = r16;
            r16 = make25891(r11);
            r11[67] = r16;
            r16 = make25892(r11);
            r11[68] = r16;
            r16 = make25893(r11);
            r11[69] = r16;
            r16 = make25894(r11);
            r11[70] = r16;
            r16 = make25895(r11);
            r11[71] = r16;
            r16 = r6[11];
            r16 = Reflect.apply(r8, r2, [r16]);
            r16 = r16.isNetworkOnline;
            r16 = Reflect.apply(r16, r2, []);
            r4 = Reflect.apply(r18, r2, []);
            if (r16) { block = 948; continue; }
            if (r4) { block = 942; continue; }
            r3 = true;
            r11[37] = r3;
            if (r17 == r5) { block = 900; continue; }
            r16 = {phase: "close", channel: "unknown", reason: "paused", parked: "network"};
            r16 = Reflect.apply(r17, r2, [r16]);
          case 900:
            r16 = r11[49];
            if (!(r16 === r5)) { block = 1006; continue; }
            r3 = r11[32];
            if (r3) { block = 1006; continue; }
            r17 = H.globalValue("setInterval");
            r3 = r10[7];
            r16 = make33418(r11);
            r16 = Reflect.apply(r17, r2, [r16, r3]);
            r11[49] = r16;
            block = 1006; continue;
          case 942:
            r3 = Reflect.apply(r12, r2, []);
            block = 1006; continue;
          case 948:
            if (r4) { block = 1002; continue; }
            r13 = r13[19];
            r13 = Reflect.apply(r14, r2, [r13]);
            r13 = r13.ensureRandom;
            r16 = Reflect.apply(r13, r2, []);
            r14 = r16.catch;
            r13 = make33437(r2);
            r16 = Reflect.apply(r14, r16, [r13]);
            r14 = r16.then;
            r13 = make33438(r11);
            r13 = Reflect.apply(r14, r16, [r13]);
            block = 1006; continue;
          case 1002:
            r4 = Reflect.apply(r12, r2, []);
          case 1006:
            r12 = r6[11];
            r12 = Reflect.apply(r8, r2, [r12]);
            r13 = r12.subscribeNetworkChange;
            r12 = make25896(r11);
            r12 = Reflect.apply(r13, r2, [r12]);
            r11[38] = r12;
            r11[72] = r5;
            r12 = make25897(r11);
            r11[73] = r12;
            r12 = make25898(r11);
            r11[74] = r12;
            r4 = r15 == r5;
            r12 = void 0;
            if (r4) { block = 1091; continue; }
            r14 = r15.watchRoutes;
            r4 = r14 == r5;
            r12 = void 0;
            if (r4) { block = 1091; continue; }
            r13 = make25899(r11);
            r12 = Reflect.apply(r14, r15, [r13]);
          case 1091:
            if (!(r12 == r5)) { block = 1097; continue; }
            r12 = null;
          case 1097:
            r11[75] = r12;
            r10 = r10[2];
            r14 = r10.AppState;
            r13 = r14.addEventListener;
            r12 = "change";
            r10 = make25900(r11);
            r10 = Reflect.apply(r13, r14, [r12, r10]);
            r11[76] = r10;
            r10 = r6[20];
            r10 = Reflect.apply(r8, r2, [r10]);
            r12 = r10.onAppResume;
            r10 = make25901(r11);
            r10 = Reflect.apply(r12, r2, [r10]);
            r11[39] = r10;
            r10 = {close: null};
            r11 = make25902(r11);
            r10.close = r11;
            return r10;
          case 1182:
            r9 = H.globalValue("Error");
            r6 = r6[9];
            r6 = Reflect.apply(r8, r2, [r6]);
            r8 = r6.t;
            r6 = "svc.stream.noAddress";
            r25 = Reflect.apply(r8, r2, [r6]);
            r8 = void 0;
            r26 = r8;
            r6 = Reflect.construct(r9, [r25]);
            r6 = H.isObject(r6) ? r6 : r8;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = {close: null};
            r7 = make25866(r2);
            r6.close = r7;
            return r6;
        }
      }
    }, env);
  }

  // F15312 · get
  function make15312(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.deviceSessionStateOf;
    }, env);
  }

  // F15313 · get
  function make15313(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.deviceTurnRunningSignalOf;
    }, env);
  }

  // F25860
  function make25860(env) {
    return H.capture(function fn25860(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r3 = r2.type;
      r1 = "session/summary";
      if (!(r3 === r1)) {
        r1 = env;
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25861 · deviceOffline
  function make25861(env) {
    return H.capture(function deviceOffline() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 32;
              r0 = env;
              r2 = r0[8];
              r0 = null;
              r3 = r2 == r0;
              r0 = void 0;
              r1 = void 0;
              if (r3) { block = 24; continue; }
              r1 = Reflect.apply(r2, r0, []);
            case 24:
              handler = -1;
              r0 = true;
              r0 = r1 === r0;
              return r0;
            case 32:
              handler = -1;
              r0 = caught;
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

  // F25862 · reportRouteFailed
  function make25862(env) {
    return H.capture(function reportRouteFailed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arguments[2];
              r0 = void 0;
              if (!(r1 === r0)) { block = 11; continue; }
              r1 = false;
            case 11:
              handler = -1;
              r2 = arg2;
              if (r2) { block = 97; continue; }
              if (r1) { block = 97; continue; }
              r4 = arg1;
              if (!r4) { block = 97; continue; }
              handler = 93;
              r1 = env;
              r3 = r1[9];
              r5 = null;
              if (r3 == r5) { block = 91; continue; }
              r2 = r3.onRouteFailed;
              if (r2 == r5) { block = 91; continue; }
              r5 = env.p;
              r6 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r5 = Reflect.apply(r6, r0, [r5]);
              r5 = r5.channelOfAddress;
              r1 = r1[0];
              r1 = Reflect.apply(r5, r0, [r1, r4]);
              r1 = Reflect.apply(r2, r3, [r4, r1]);
            case 91:
              handler = 93;
              block = 95; continue;
            case 93:
              handler = -1;
              r1 = caught;
            case 95:
              handler = -1;
              return r0;
            case 97:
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

  // F25863 · streamUrl
  function make25863(env) {
    return H.capture(function streamUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r2 = globalThis;
      r4 = H.globalValue("URLSearchParams");
      r5 = void 0;
      r14 = r5;
      r4 = Reflect.construct(r4, []);
      r5 = H.isObject(r4) ? r4 : r5;
      r4 = r3[3];
      if (r4) {
        r7 = r5.set;
        r6 = "sessionId";
        r6 = Reflect.apply(r7, r5, [r6, r4]);
      }
      if (r4) {
        r6 = r3[7];
        if (r6) {
          r9 = r5.set;
          r8 = r6.parentSessionId;
          r7 = "parentSessionId";
          r7 = Reflect.apply(r9, r5, [r7, r8]);
          r8 = r5.set;
          r7 = r6.mode;
          r6 = "mode";
          r6 = Reflect.apply(r8, r5, [r6, r7]);
        }
      }
      r6 = r3[5];
      r7 = r6;
      if (!(!(typeof r7 === "function"))) {
        r1 = void 0;
        r7 = Reflect.apply(r6, r1, []);
      }
      if (r4) {
        r8 = H.globalValue("Number");
        r6 = r8.isSafeInteger;
        r6 = Reflect.apply(r6, r8, [r7]);
        if (r6) {
          r0 = 0;
          if (!(!(r7 > r0))) {
            r8 = r5.set;
            r6 = H.globalValue("String");
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            r6 = "lastSeq";
            r6 = Reflect.apply(r8, r5, [r6, r7]);
          }
        }
      }
      if (r4) {
        r7 = r5.set;
        r6 = "1";
        r4 = "frameBatch";
        r4 = Reflect.apply(r7, r5, [r4, r6]);
      }
      r4 = r5.toString;
      r9 = Reflect.apply(r4, r5, []);
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[5];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r7 = r4.API_BASE;
      r6 = r3[16];
      r5 = "";
      r4 = r5;
      if (r9) {
        r3 = H.globalValue("HermesInternal");
        r8 = r3.concat;
        r3 = "?";
        r4 = Reflect.apply(r8, r3, [r9]);
      }
      r13 = arg1;
      r2 = H.globalValue("HermesInternal");
      r2 = r2.concat;
      r14 = r5;
      r12 = r7;
      r11 = r6;
      r10 = r4;
      r2 = Reflect.apply(r2, r14, [r13, r12, r11, r10]);
      return r2;
    }, env);
  }

  // F25864 · newFrameContext
  function make25864(env) {
    return H.capture(function newFrameContext() {
      return {aad: null, seq: 0};
    }, env);
  }

  // F25865 · dialHeaders
  function make25865(env) {
    return H.capture(function dialHeaders(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = env.p;
            r8 = r3[0];
            r6 = r3[1];
            r3 = r6[7];
            r1 = void 0;
            r3 = Reflect.apply(r8, r1, [r3]);
            r4 = r3.authHeaders;
            r3 = r2[0];
            r5 = Reflect.apply(r4, r1, [r3]);
            r3 = r2[5];
            r12 = r3;
            if (!(typeof r12 === "function")) { block = 59; continue; }
            r12 = Reflect.apply(r3, r1, []);
          case 59:
            r11 = r2[3];
            if (!r11) { block = 94; continue; }
            r7 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isSafeInteger;
            r3 = Reflect.apply(r3, r4, [r12]);
            if (!r3) { block = 94; continue; }
            r0 = 0;
            if (r12 > r0) { block = 98; continue; }
          case 94:
            r3 = {};
            block = 137; continue;
          case 98:
            r4 = {"Last-Event-ID": null};
            r7 = H.globalValue("HermesInternal");
            r10 = r7.concat;
            r9 = ":";
            r7 = "";
            r7 = Reflect.apply(r10, r7, [r11, r9, r12]);
            r4["Last-Event-ID"] = r7;
            r3 = r4;
          case 137:
            r10 = r2[18];
            if (r10) { block = 168; continue; }
            r2 = {};
            r15 = r2;
            r14 = r5;
            r4 = H.spread(r15, r14);
            r15 = r2;
            r14 = r3;
            r4 = H.spread(r15, r14);
            return r2;
          case 168:
            r7 = arg1;
            r2 = arg2;
            r4 = r6[8];
            r4 = Reflect.apply(r8, r1, [r4]);
            r9 = r4.sealRequest;
            r4 = {method: "GET"};
            r4 = Reflect.apply(r9, r1, [r10, r7, r4]);
            r6 = r6[8];
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.splitForSignature;
            r6 = Reflect.apply(r6, r1, [r7]);
            r7 = r6.path;
            r6 = {path: null, ts: null, nonce: null};
            r6.path = r7;
            r7 = r4.ts;
            r6.ts = r7;
            r7 = r4.nonce;
            r6.nonce = r7;
            r2.aad = r6;
            r0 = 0;
            r2.seq = r0;
            r2 = {};
            r15 = r2;
            r14 = r5;
            r5 = H.spread(r15, r14);
            r14 = r4.headers;
            r15 = r2;
            r4 = H.spread(r15, r14);
            r15 = r2;
            r14 = r3;
            r3 = H.spread(r15, r14);
            return r2;
        }
      }
    }, env);
  }

  // F25866 · close
  function make25866(env) {
    return H.capture(function close() {
      return void 0;
    }, env);
  }

  // F25867 · close
  function make25867(env) {
    return H.capture(function close() {
      return void 0;
    }, env);
  }

  // F25868 · nextGeneration
  function make25868(env) {
    return H.capture(function nextGeneration() {
      const value = env[22];
      const value2 = value + 1;
      env[22] = value2;
      return value2;
    }, env);
  }

  // F25869 · abortTrial
  function make25869(env) {
    return H.capture(function abortTrial() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = r2[26];
              r0 = null;
              if (r1 === r0) { block = 91; continue; }
              r2[26] = r0;
              r2 = r1.timer;
              if (r2 === r0) { block = 48; continue; }
              r2 = globalThis;
              r4 = H.globalValue("clearTimeout");
              r3 = r1.timer;
              r2 = void 0;
              r2 = Reflect.apply(r4, r2, [r3]);
            case 48:
              handler = -1;
              r3 = r1.meta;
              r2 = r3.release;
              r2 = Reflect.apply(r2, r3, []);
              handler = 85;
              r1 = r1.source;
              if (r1 == r0) { block = 83; continue; }
              r0 = r1.close;
              r0 = Reflect.apply(r0, r1, []);
            case 83:
              handler = 85;
              block = 87; continue;
            case 85:
              handler = -1;
              r0 = caught;
            case 87:
              handler = -1;
              r0 = void 0;
              return r0;
            case 91:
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

  // F25870 · abortRace
  function make25870(env) {
    return H.capture(function abortRace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = void 0;
              r5 = void 0;
              r1 = r3[28];
              r2 = [];
              r3[28] = r2;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = null;
              r1 = globalThis;
            case 29:
              handler = -1;
              r6 = r4;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 130; continue; }
              handler = 123;
              r5 = r6;
              r6 = r6.timer;
              if (r6 === r3) { block = 76; continue; }
              r7 = H.globalValue("clearTimeout");
              r6 = r5;
              r6 = r6.timer;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 76:
              handler = 123;
              r6 = r5;
              r7 = r6.meta;
              r6 = r7.release;
              r6 = Reflect.apply(r6, r7, []);
              handler = 119;
              r6 = r5;
              r7 = r6.source;
              if (r7 == r3) { block = 117; continue; }
              r6 = r7.close;
              r6 = Reflect.apply(r6, r7, []);
            case 117:
              handler = 119;
              block = 121; continue;
            case 119:
              handler = 123;
              r6 = caught;
            case 121:
              handler = 123;
              block = 29; continue;
            case 123:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 130:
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

  // F25871 · endTrial
  function make25871(env) {
    return H.capture(function endTrial() {
      const value = env[27];
      value();
      env[14] = false;
      env[35] = false;
      return void 0;
    }, env);
  }

  // F25872 · dropStreamPermit
  function make25872(env) {
    return H.capture(function dropStreamPermit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r5 = r4[25];
      r0 = null;
      r2 = r5 == r0;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.release;
      }
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      r4[25] = r0;
      if (!(r3 == r0)) {
        r3 = Reflect.apply(r3, r1, []);
      }
      return r1;
    }, env);
  }

  // F25873 · stopWatchdog
  function make25873(env) {
    return H.capture(function stopWatchdog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[46];
      r2 = null;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearInterval");
        r4 = r3[46];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r3[46] = r2;
        r0 = 0;
        r3[47] = r0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25874 · stopPausedRetry
  function make25874(env) {
    return H.capture(function stopPausedRetry() {
    }, env);
  }

  // F25875 · schedulePausedRetry
  function make25875(env) {
    return H.capture(function schedulePausedRetry() {
    }, env);
  }

  // F25876 · parkForDevice
  function make25876(env) {
    return H.capture(function parkForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r1 = r5[32];
      if (!(r1)) {
        r1 = true;
        r5[37] = r1;
        r1 = false;
        r5[41] = r1;
        r5[35] = r1;
        r4 = r5[48];
        if (!(typeof r4 === "function")) {
          r11 = "Trying to call a non-function";
          r4 = H.invalid(r11);
        }
        r4 = r5[46];
        r2 = null;
        if (!(r4 === r2)) {
          r4 = globalThis;
          r6 = H.globalValue("clearInterval");
          r4 = r5[46];
          r1 = void 0;
          r4 = Reflect.apply(r6, r1, [r4]);
          r5[46] = r2;
          r0 = 0;
          r5[47] = r0;
        }
        r4 = r5[27];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, []);
        r4 = r5[30];
        r3 = Reflect.apply(r4, r1, []);
        r7 = r5[24];
        r5[24] = r2;
        r4 = r5[34];
        if (!(typeof r4 === "function")) {
          r11 = "Trying to call a non-function";
          r4 = H.invalid(r11);
        }
        r6 = r5[25];
        r3 = r6 == r2;
        r4 = void 0;
        if (!(r3)) {
          r4 = r6.release;
        }
        if (!(!(r4 == r2))) {
          r4 = null;
        }
        r5[25] = r2;
        if (!(r4 == r2)) {
          r4 = Reflect.apply(r4, r1, []);
        }
        r8 = r5[0];
        r4 = "unknown";
        r8.connectionChannel = r4;
        r4 = globalThis;
        r9 = H.globalValue("Date");
        r6 = r9.now;
        r6 = Reflect.apply(r6, r9, []);
        r8.connectionCheckedAt = r6;
        if (!(r7 == r2)) {
          r6 = r7.close;
          r6 = Reflect.apply(r6, r7, []);
        }
        r7 = r5[4];
        if (!(r7 == r2)) {
          r6 = {phase: "close", channel: "unknown", reason: "paused", parked: "device"};
          r6 = Reflect.apply(r7, r1, [r6]);
        }
        r6 = r5[51];
        if (!(typeof r6 === "function")) {
          r11 = "Trying to call a non-function";
          r6 = H.invalid(r11);
        }
        r6 = r5[49];
        if (!(!(r6 === r2))) {
          r2 = r5[32];
          if (!(r2)) {
            r6 = H.globalValue("setInterval");
            r4 = env.p;
            r2 = r4[7];
            r4 = make33418(r5);
            r4 = Reflect.apply(r6, r1, [r4, r2]);
            r5[49] = r4;
          }
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25877 · handleMessage
  function make25877(env) {
    return H.capture(function handleMessage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r1 = void 0;
              r11 = void 0;
              r14 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r13 = void 0;
              r5 = void 0;
              r3 = r2[32];
              if (r3) { block = 1452; continue; }
              r4 = arg2;
              r3 = r2[21];
              if (!(r4 === r3)) { block = 1452; continue; }
              r10 = arg1;
              if (!r10) { block = 1452; continue; }
              r3 = r10.payload;
              if (!(r3 === r0)) { block = 77; continue; }
              r3 = r10.data;
              if (!(typeof r3 === "string")) { block = 1452; continue; }
            case 77:
              handler = -1;
              r6 = r2[25];
              r16 = null;
              r12 = r6 == r16;
              r3 = void 0;
              if (r12) { block = 98; continue; }
              r3 = r6.ctx;
            case 98:
              handler = -1;
              if (r3) { block = 103; continue; }
              return r0;
            case 103:
              handler = 1355;
              r6 = r10.payload;
              if (r6 === r0) { block = 121; continue; }
              r6 = r10.payload;
              block = 144; continue;
            case 121:
              handler = 1355;
              r12 = globalThis;
              r17 = H.globalValue("JSON");
              r15 = r17.parse;
              r12 = r10.data;
              r6 = Reflect.apply(r15, r17, [r12]);
            case 144:
              handler = 1355;
              r1 = r6;
              r6 = r10.payload;
              if (!(r6 === r0)) { block = 424; continue; }
              r15 = r2[18];
              if (!r15) { block = 213; continue; }
              r6 = r1;
              if (!r6) { block = 213; continue; }
              r6 = r1;
              if (!(typeof r6 === "object")) { block = 213; continue; }
              r6 = globalThis;
              r17 = H.globalValue("Number");
              r12 = r1;
              r12 = r12.v;
              r17 = Reflect.apply(r17, r0, [r12]);
              r12 = 2;
              if (r17 === r12) { block = 278; continue; }
            case 213:
              handler = 1355;
              if (!r15) { block = 424; continue; }
              r12 = globalThis;
              r18 = H.globalValue("Error");
              r12 = env.p;
              r17 = r12[0];
              r12 = r12[1];
              r12 = r12[9];
              r12 = Reflect.apply(r17, r0, [r12]);
              r17 = r12.t;
              r12 = "svc.stream.notEncrypted";
              r22 = Reflect.apply(r17, r0, [r12]);
              r17 = void 0;
              r23 = r17;
              r12 = Reflect.construct(r18, [r22]);
              r12 = H.isObject(r12) ? r12 : r17;
              throw r12;
            case 278:
              handler = 1355;
              r12 = r3.aad;
              if (r12) { block = 344; continue; }
              r17 = H.globalValue("Error");
              r6 = env.p;
              r12 = r6[0];
              r6 = r6[1];
              r6 = r6[9];
              r6 = Reflect.apply(r12, r0, [r6]);
              r12 = r6.t;
              r6 = "svc.stream.keyMissing";
              r22 = Reflect.apply(r12, r0, [r6]);
              r12 = void 0;
              r23 = r12;
              r6 = Reflect.construct(r17, [r22]);
              r6 = H.isObject(r6) ? r6 : r12;
              throw r6;
            case 344:
              handler = 1355;
              r12 = r3.seq;
              r6 = 1;
              r6 = r12 + r6;
              r3.seq = r6;
              r6 = env.p;
              r12 = r6[0];
              r6 = r6[1];
              r6 = r6[8];
              r6 = Reflect.apply(r12, r0, [r6]);
              r12 = r6.openStreamFrame;
              r6 = {};
              r21 = r3.aad;
              r22 = r6;
              r17 = H.spread(r22, r21);
              r3 = r3.seq;
              H.own(r6, "seq", r3);
              r3 = r1;
              r1 = Reflect.apply(r12, r0, [r15, r6, r3]);
            case 424:
              handler = 1355;
              r3 = 0;
              r2[36] = r3;
              r6 = r1;
              r15 = "";
              r3 = r15;
              if (!r6) { block = 485; continue; }
              r6 = r1;
              r3 = r15;
              if (!(typeof r6 === "object")) { block = 485; continue; }
              r6 = globalThis;
              r12 = H.globalValue("String");
              r6 = r1;
              r6 = r6.type;
              if (!(r6 == r16)) { block = 480; continue; }
              r6 = r15;
            case 480:
              handler = 1355;
              r3 = Reflect.apply(r12, r0, [r6]);
            case 485:
              handler = 1355;
              r11 = r3;
              r3 = globalThis;
              r12 = H.globalValue("Boolean");
              r6 = r2[3];
              r6 = Reflect.apply(r12, r0, [r6]);
              if (!r6) { block = 521; continue; }
              r12 = r11;
              r11 = "session/heartbeat";
              r6 = r12 !== r11;
            case 521:
              handler = 1355;
              r14 = r6;
              r6 = env.p;
              r12 = r6[0];
              r11 = r6[1];
              r11 = r11[12];
              r11 = Reflect.apply(r12, r0, [r11]);
              r12 = r11.recordTransferBytes;
              r15 = r6[0];
              r11 = r6[1];
              r11 = r11[4];
              r11 = Reflect.apply(r15, r0, [r11]);
              r11 = r11.sessionDeviceId;
              r18 = r2[0];
              r11 = Reflect.apply(r11, r0, [r18]);
              r15 = r10.data;
              if (typeof r15 === "string") { block = 644; continue; }
              r16 = r6[0];
              r15 = r6[1];
              r15 = r15[13];
              r15 = Reflect.apply(r16, r0, [r15]);
              r16 = r15.utf8Bytes;
              r19 = H.globalValue("JSON");
              r17 = r19.stringify;
              r15 = r1;
              r15 = Reflect.apply(r17, r19, [r15]);
              r15 = Reflect.apply(r16, r0, [r15]);
              block = 677; continue;
            case 644:
              handler = 1355;
              r17 = r6[0];
              r16 = r6[1];
              r16 = r16[13];
              r16 = Reflect.apply(r17, r0, [r16]);
              r16 = r16.utf8Bytes;
              r10 = r10.data;
              r15 = Reflect.apply(r16, r0, [r10]);
            case 677:
              handler = 1355;
              r10 = {bytes: null, category: null, detail: null, line: null};
              r10.bytes = r15;
              r16 = r14;
              r15 = "misc";
              if (!r16) { block = 707; continue; }
              r15 = "chat";
            case 707:
              handler = 1355;
              r10.category = r15;
              r15 = r14;
              r14 = "heartbeat";
              if (!r15) { block = 725; continue; }
              r14 = "textReply";
            case 725:
              handler = 1355;
              r10.detail = r14;
              r15 = r6[0];
              r14 = r6[1];
              r14 = r14[13];
              r14 = Reflect.apply(r15, r0, [r14]);
              r15 = r14.lineOfChannel;
              r14 = r2[25];
              if (r14) { block = 767; continue; }
              r14 = r18.connectionChannel;
              block = 805; continue;
            case 767:
              handler = 1355;
              r17 = r6[0];
              r16 = r6[1];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r0, [r16]);
              r17 = r16.channelOfAddress;
              r16 = r2[25];
              r16 = r16.base;
              r14 = Reflect.apply(r17, r0, [r18, r16]);
            case 805:
              handler = 1355;
              r14 = Reflect.apply(r15, r0, [r14]);
              r10.line = r14;
              r10 = Reflect.apply(r12, r0, [r11, r10]);
              r10 = r1;
              if (!r10) { block = 884; continue; }
              r10 = r1;
              if (!(typeof r10 === "object")) { block = 884; continue; }
              r10 = r1;
              r11 = r10.type;
              r10 = "batch";
              if (!(r11 === r10)) { block = 884; continue; }
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r10 = r1;
              r10 = r10.events;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 1116; continue; }
            case 884:
              handler = 1355;
              r10 = r1;
              if (!r10) { block = 1109; continue; }
              r10 = r1;
              if (!(typeof r10 === "object")) { block = 1109; continue; }
              r11 = r6[9];
              r10 = r1;
              r10 = Reflect.apply(r11, r0, [r10]);
              r13 = r10;
              if (r10) { block = 927; continue; }
              r10 = r1;
              block = 936; continue;
            case 927:
              handler = 1355;
              r11 = r13;
              r10 = r11.payload;
            case 936:
              handler = 1355;
              r5 = r10;
              r12 = H.globalValue("Date");
              r11 = r12.now;
              r11 = Reflect.apply(r11, r12, []);
              r2[42] = r11;
              if (!r10) { block = 998; continue; }
              r10 = r5;
              r11 = r10.type;
              r10 = "session/resync-required";
              if (!(r11 === r10)) { block = 998; continue; }
              r10 = r5;
              r11 = r10.final;
              r10 = true;
              if (!(r11 === r10)) { block = 998; continue; }
              r2[43] = r10;
            case 998:
              handler = 1355;
              r10 = r5;
              if (!r10) { block = 1019; continue; }
              r10 = r5.type;
              r5 = "session/heartbeat";
              if (r10 === r5) { block = 1114; continue; }
            case 1019:
              handler = 1355;
              r5 = r13;
              r10 = r2[1];
              if (r5) { block = 1039; continue; }
              r5 = r1;
              r5 = Reflect.apply(r10, r0, [r5]);
              block = 1109; continue;
            case 1039:
              handler = 1355;
              r5 = {};
              r11 = r13;
              r21 = r11.payload;
              r22 = r5;
              r12 = H.spread(r22, r21);
              r11 = r11.eventId;
              if (typeof r11 === "string") { block = 1075; continue; }
              r11 = {};
              block = 1094; continue;
            case 1075:
              handler = 1355;
              r12 = {eventId: null};
              r13 = r13.eventId;
              r12.eventId = r13;
              r11 = r12;
            case 1094:
              handler = 1355;
              r22 = r5;
              r21 = r11;
              r11 = H.spread(r22, r21);
              r5 = Reflect.apply(r10, r0, [r5]);
            case 1109:
              handler = 1355;
              block = 1450; continue;
            case 1114:
              handler = -1;
              return r0;
            case 1116:
              handler = 1355;
              r5 = H.globalValue("Date");
              r3 = r5.now;
              r3 = Reflect.apply(r3, r5, []);
              r2[42] = r3;
              r1 = r1.events;
              r5 = r1;
              r3 = H.begin(r5);
              r1 = "session/heartbeat";
            case 1153:
              handler = 1355;
              r10 = r5;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r0) { block = 1353; continue; }
              handler = 1346;
              r9 = r10;
              if (!r10) { block = 1341; continue; }
              r10 = r9;
              if (!(typeof r10 === "object")) { block = 1341; continue; }
              r11 = r6[9];
              r10 = r9;
              r10 = Reflect.apply(r11, r0, [r10]);
              r8 = r10;
              if (r10) { block = 1213; continue; }
              r10 = r9;
              block = 1222; continue;
            case 1213:
              handler = 1346;
              r11 = r8;
              r10 = r11.payload;
            case 1222:
              handler = 1346;
              r7 = r10;
              if (!r10) { block = 1240; continue; }
              r10 = r7;
              r10 = r10.type;
              if (r10 === r1) { block = 1336; continue; }
            case 1240:
              handler = 1346;
              r11 = r2[1];
              r10 = r8;
              if (r10) { block = 1255; continue; }
              r10 = r7;
              block = 1326; continue;
            case 1255:
              handler = 1346;
              r12 = {};
              r13 = r8;
              r21 = r13.payload;
              r22 = r12;
              r14 = H.spread(r22, r21);
              r13 = r13.eventId;
              if (typeof r13 === "string") { block = 1291; continue; }
              r13 = {};
              block = 1313; continue;
            case 1291:
              handler = 1346;
              r14 = {eventId: null};
              r15 = r8;
              r15 = r15.eventId;
              r14.eventId = r15;
              r13 = r14;
            case 1313:
              handler = 1346;
              r22 = r12;
              r21 = r13;
              r13 = H.spread(r22, r21);
              r10 = r12;
            case 1326:
              handler = 1346;
              r10 = Reflect.apply(r11, r0, [r10]);
              block = 1153; continue;
            case 1336:
              handler = 1346;
              block = 1153; continue;
            case 1341:
              handler = 1346;
              block = 1153; continue;
            case 1346:
              handler = 1355;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 1353:
              handler = -1;
              return r0;
            case 1355:
              handler = -1;
              r1 = caught;
              r3 = r2[36];
              r1 = 1;
              r5 = r3 + r1;
              r2[36] = r5;
              r1 = env.p;
              r3 = r1[5];
              if (!(r5 >= r3)) { block = 1450; continue; }
              r3 = r2[52];
              r2 = globalThis;
              r2 = H.globalValue("Error");
              r5 = r1[0];
              r1 = r1[1];
              r1 = r1[9];
              r1 = Reflect.apply(r5, r0, [r1]);
              r5 = r1.t;
              r1 = "svc.stream.badFrame";
              r22 = Reflect.apply(r5, r0, [r1]);
              r5 = void 0;
              r23 = r5;
              r1 = Reflect.construct(r2, [r22]);
              r2 = true;
              r1 = H.isObject(r1) ? r1 : r5;
              r1 = Reflect.apply(r3, r0, [r1, r4, r2]);
            case 1450:
              handler = -1;
              return r0;
            case 1452:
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

  // F25878 · handleOpen
  function make25878(env) {
    return H.capture(function handleOpen(arg1) {
    }, env);
  }

  // F25879 · openConnection
  function make25879(env) {
    return H.capture(function openConnection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r8 = H.scope(env);
              r4 = arg2;
              r8[0] = r4;
              r9 = arguments[2];
              r2 = void 0;
              if (!(r9 === r2)) { block = 45; continue; }
              r1 = r10[24];
              r0 = null;
              r3 = r1 == r0;
              r0 = void 0;
              if (r3) { block = 42; continue; }
              r0 = r1.id;
            case 42:
              handler = -1;
              r9 = r0;
            case 45:
              handler = -1;
              r5 = arg1;
              r14 = void 0;
              r16 = void 0;
              r0 = r10[19];
              r7 = Reflect.apply(r0, r2, []);
              r0 = r10[11];
              r6 = r0[r5];
              r0 = r10[17];
              r15 = Reflect.apply(r0, r2, [r6]);
              r0 = env.p;
              r12 = r0[0];
              r11 = r0[1];
              r1 = r11[15];
              r1 = Reflect.apply(r12, r2, [r1]);
              r3 = r1.holdStreamPermit;
              r1 = r10[33];
              r1 = Reflect.apply(r3, r2, [r1, r2]);
              handler = 494;
              r3 = r10[20];
              r14 = Reflect.apply(r3, r2, [r15, r7]);
              r16 = r7.aad;
              r19 = r10[18];
              r13 = void 0;
              if (!r19) { block = 264; continue; }
              r3 = r16;
              r13 = void 0;
              if (!r3) { block = 264; continue; }
              r3 = {keyDown: null, aadPrefix: null};
              r17 = r11[16];
              r17 = Reflect.apply(r12, r2, [r17]);
              r18 = r17.bytesToBase64Url;
              r17 = r11[8];
              r17 = Reflect.apply(r12, r2, [r17]);
              r17 = r17.deriveSessionKeysFor;
              r17 = Reflect.apply(r17, r2, [r19]);
              r17 = r17.down;
              r17 = Reflect.apply(r18, r2, [r17]);
              r3.keyDown = r17;
              r26 = r16.path;
              r24 = r16.ts;
              r22 = r16.nonce;
              r16 = globalThis;
              r16 = H.globalValue("HermesInternal");
              r18 = r16.concat;
              r17 = "|";
              r27 = "v2|down|sse|";
              r25 = r17;
              r23 = r17;
              r16 = Reflect.apply(r18, r27, [r26, r25, r24, r23, r22]);
              r3.aadPrefix = r16;
              r13 = r3;
            case 264:
              handler = 494;
              r0 = r0[3];
              r3 = r0.openNativeStream;
              r0 = {url: null, headers: null, cipher: null, settledScope: null, replacing: null, liveness: null, onPayload: null, onOpen: null, onMessage: null, onError: null, onClose: null};
              r0.url = r15;
              r0.headers = r14;
              r0.cipher = r13;
              r13 = r11[17];
              r13 = Reflect.apply(r12, r2, [r13]);
              r14 = r13.identitySegment;
              r13 = r10[0];
              r13 = Reflect.apply(r14, r2, [r13]);
              r0.settledScope = r13;
              r0.replacing = r9;
              r9 = {connectMs: null, silentMs: null};
              r13 = r11[18];
              r13 = Reflect.apply(r12, r2, [r13]);
              r14 = r13.connectTimeoutMs;
              r10 = r10[64];
              r13 = Reflect.apply(r10, r2, []);
              r13 = Reflect.apply(r14, r2, [r13]);
              r9.connectMs = r13;
              r11 = r11[18];
              r11 = Reflect.apply(r12, r2, [r11]);
              r11 = r11.silentMs;
              r10 = Reflect.apply(r10, r2, []);
              r10 = Reflect.apply(r11, r2, [r10]);
              r9.silentMs = r10;
              r0.liveness = r9;
              r9 = make33420(r8);
              r0.onPayload = r9;
              r9 = make33421(r8);
              r0.onOpen = r9;
              r9 = make33422(r8);
              r0.onMessage = r9;
              r9 = make33423(r8);
              r0.onError = r9;
              r8 = make33424(r8);
              r0.onClose = r8;
              r3 = Reflect.apply(r3, r2, [r0]);
              r0 = {source: null, meta: null};
              r0.source = r3;
              r3 = {ctx: null, release: null, base: null, index: null, generation: null};
              r3.ctx = r7;
              r3.release = r1;
              r3.base = r6;
              r3.index = r5;
              r3.generation = r4;
              r0.meta = r3;
              handler = -1;
              return r0;
            case 494:
              handler = -1;
              r0 = caught;
              r1 = Reflect.apply(r1, r2, []);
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

  // F25880 · promote
  function make25880(env) {
    return H.capture(function promote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r4 = r5[26];
              r1 = null;
              if (r4 === r1) { block = 160; continue; }
              r5[26] = r1;
              r0 = r4.timer;
              if (r0 === r1) { block = 51; continue; }
              r0 = globalThis;
              r3 = H.globalValue("clearTimeout");
              r2 = r4.timer;
              r0 = void 0;
              r0 = Reflect.apply(r3, r0, [r2]);
            case 51:
              handler = -1;
              r2 = r5[24];
              r6 = r5[25];
              r7 = r6 == r1;
              r0 = void 0;
              r3 = void 0;
              if (r7) { block = 76; continue; }
              r3 = r6.release;
            case 76:
              handler = -1;
              if (!(r3 == r1)) { block = 82; continue; }
              r3 = null;
            case 82:
              handler = -1;
              r6 = r4.source;
              r5[24] = r6;
              r6 = r4.meta;
              r5[25] = r6;
              r6 = r4.meta;
              r6 = r6.generation;
              r5[21] = r6;
              r4 = r4.meta;
              r4 = r4.index;
              r5[12] = r4;
              if (r3 == r1) { block = 140; continue; }
              r3 = Reflect.apply(r3, r0, []);
            case 140:
              handler = 156;
              if (r2 == r1) { block = 154; continue; }
              r1 = r2.close;
              r1 = Reflect.apply(r1, r2, []);
            case 154:
              handler = 156;
              block = 158; continue;
            case 156:
              handler = -1;
              r1 = caught;
            case 158:
              handler = -1;
              return r0;
            case 160:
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

  // F25881 · promoteRaceDial
  function make25881(env) {
    return H.capture(function promoteRaceDial(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r1 = H.scope(null);
              r3 = arg1;
              r1[0] = r3;
              r0 = void 0;
              r6 = void 0;
              r4 = r9[28];
              r2 = r4.findIndex;
              r1 = make33425(r1);
              r2 = Reflect.apply(r2, r4, [r1]);
              r1 = 0;
              if (r2 < r1) { block = 332; continue; }
              r1 = r9[28];
              r5 = r1[r2];
              r7 = r9[28];
              r1 = [];
              r9[28] = r1;
              r1 = r5.timer;
              r4 = null;
              if (r1 === r4) { block = 100; continue; }
              r1 = globalThis;
              r2 = H.globalValue("clearTimeout");
              r1 = r5.timer;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 100:
              handler = -1;
              r2 = r9[24];
              r8 = r9[25];
              r10 = r8 == r4;
              r1 = void 0;
              if (r10) { block = 123; continue; }
              r1 = r8.release;
            case 123:
              handler = -1;
              if (!(r1 == r4)) { block = 129; continue; }
              r1 = null;
            case 129:
              handler = -1;
              r8 = r5.source;
              r9[24] = r8;
              r8 = r5.meta;
              r9[25] = r8;
              r9[21] = r3;
              r3 = r5.meta;
              r3 = r3.index;
              r9[12] = r3;
              r3 = globalThis;
              r10 = H.globalValue("Date");
              r8 = r10.now;
              r8 = Reflect.apply(r8, r10, []);
              r9[40] = r8;
              if (r1 == r4) { block = 196; continue; }
              r1 = Reflect.apply(r1, r0, []);
            case 196:
              handler = 212;
              if (r2 == r4) { block = 210; continue; }
              r1 = r2.close;
              r1 = Reflect.apply(r1, r2, []);
            case 210:
              handler = 212;
              block = 214; continue;
            case 212:
              handler = -1;
              r1 = caught;
            case 214:
              handler = -1;
              r1 = r7;
              r2 = H.begin(r1);
            case 220:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 330; continue; }
              handler = 323;
              r6 = r7;
              if (r7 === r5) { block = 321; continue; }
              r7 = r6;
              r7 = r7.timer;
              if (r7 === r4) { block = 274; continue; }
              r8 = H.globalValue("clearTimeout");
              r7 = r6;
              r7 = r7.timer;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 274:
              handler = 323;
              r7 = r6;
              r8 = r7.meta;
              r7 = r8.release;
              r7 = Reflect.apply(r7, r8, []);
              handler = 317;
              r7 = r6;
              r8 = r7.source;
              if (r8 == r4) { block = 315; continue; }
              r7 = r8.close;
              r7 = Reflect.apply(r7, r8, []);
            case 315:
              handler = 317;
              block = 319; continue;
            case 317:
              handler = 323;
              r7 = caught;
            case 319:
              handler = 323;
              block = 220; continue;
            case 321:
              handler = 323;
              block = 220; continue;
            case 323:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 330:
              handler = -1;
              return r0;
            case 332:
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

  // F25882 · handoverTo
  function make25882(env) {
    return H.capture(function handoverTo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = H.scope(env);
      r8 = arg1;
      r7[0] = r8;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = false;
      }
      r4 = env;
      r7[1] = r1;
      r6 = r4[26];
      r2 = null;
      if (!(r6 === r2)) {
        if (!(r5)) {
          r3 = false;
          r4[35] = r3;
          return r1;
        }
        r6 = r4[27];
        r3 = Reflect.apply(r6, r1, []);
      }
      r6 = make33426(r7);
      r9 = Reflect.apply(r6, r1, []);
      r7[1] = r9;
      if (!(r9 === r2)) {
        r6 = {source: null, meta: null, timer: null};
        r10 = r9.source;
        r6.source = r10;
        r9 = r9.meta;
        r6.meta = r9;
        r4[26] = r6;
        if (r5) {
          r6 = r4[11];
          r8 = r6[r8];
          r9 = r4[25];
          r3 = r9 == r2;
          r6 = void 0;
          if (!(r3)) {
            r6 = r9.base;
          }
          if (!(!(r6 == r2))) {
            r6 = "";
          }
          r5 = r8 !== r6;
        }
        r4[14] = r5;
        r5 = env.p;
        r9 = r5[4];
        r8 = r9.hasNativeStreamProtocol;
        r2 = r8 == r2;
        r6 = void 0;
        if (!(r2)) {
          r6 = Reflect.apply(r8, r9, []);
        }
        if (!(r6)) {
          r6 = r4[26];
          r11 = globalThis;
          r8 = H.globalValue("setTimeout");
          r9 = r5[0];
          r5 = r5[1];
          r5 = r5[18];
          r5 = Reflect.apply(r9, r1, [r5]);
          r9 = r5.connectTimeoutMs;
          r5 = r4[64];
          if (!(typeof r5 === "function")) {
            r14 = "Trying to call a non-function";
            r5 = H.invalid(r14);
          }
          r5 = r4[0];
          r10 = r5.connectionLatencyMs;
          r5 = void 0;
          if (!(!(typeof r10 === "number"))) {
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r10]);
            r5 = void 0;
            if (r11) {
              r0 = 0;
              r2 = r10 > r0;
              r5 = void 0;
              if (r2) {
                r5 = r10;
              }
            }
          }
          r7 = make33427(r7);
          r5 = Reflect.apply(r9, r1, [r5]);
          r5 = Reflect.apply(r8, r1, [r7, r5]);
          r6.timer = r5;
          return r1;
        }
        return r1;
      }
      r2 = false;
      r4[35] = r2;
      return r1;
    }, env);
  }

  // F25883 · startCandidate
  function make25883(env) {
    return H.capture(function startCandidate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r1 = H.scope(env);
              r3 = arg1;
              r4[12] = r3;
              r2 = r4[23];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              r4[21] = r2;
              r1[0] = r2;
              r2 = false;
              r4[41] = r2;
              r4[43] = r2;
              r4[44] = r2;
              r2 = 0;
              r4[36] = r2;
              r5 = globalThis;
              r6 = H.globalValue("Date");
              r5 = r6.now;
              r5 = Reflect.apply(r5, r6, []);
              r4[40] = r5;
              if (!(r3 > r2)) { block = 170; continue; }
              r2 = r4[3];
              if (!r2) { block = 170; continue; }
              r2 = env.p;
              r6 = r2[0];
              r5 = r2[1];
              r5 = r5[14];
              r5 = Reflect.apply(r6, r0, [r5]);
              r6 = r5.noteRouteSwitch;
              r5 = r2[0];
              r2 = r2[1];
              r2 = r2[4];
              r2 = Reflect.apply(r5, r0, [r2]);
              r5 = r2.sessionDeviceId;
              r2 = r4[0];
              r5 = Reflect.apply(r5, r0, [r2]);
              r2 = 1;
              r3 = r3 + r2;
              r2 = r4[11];
              r2 = r2.length;
              r2 = Reflect.apply(r6, r0, [r5, r3, r2]);
              r2 = true;
              r4[45] = r2;
            case 170:
              handler = -1;
              r2 = r4[27];
              r2 = Reflect.apply(r2, r0, []);
              r3 = r4[24];
              r2 = null;
              r4[24] = r2;
              r4 = r4[34];
              r4 = Reflect.apply(r4, r0, []);
              handler = 212;
              if (r3 == r2) { block = 210; continue; }
              r2 = r3.close;
              r2 = Reflect.apply(r2, r3, []);
            case 210:
              handler = 212;
              block = 214; continue;
            case 212:
              handler = -1;
              r2 = caught;
            case 214:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[19];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.ensureRandom;
              r4 = Reflect.apply(r2, r0, []);
              r3 = r4.catch;
              r2 = make33428(r0);
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.then;
              r1 = make33429(r1);
              r1 = Reflect.apply(r2, r3, [r1]);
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

  // F25884 · dialNow
  function make25884(env) {
    return H.capture(function dialNow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[32];
              if (r1) { block = 117; continue; }
              r1 = r0[37];
              if (r1) { block = 117; continue; }
              r2 = arg1;
              r1 = r0[21];
              if (!(r2 === r1)) { block = 113; continue; }
              r1 = globalThis;
              r3 = H.globalValue("Date");
              r1 = r3.now;
              r1 = Reflect.apply(r1, r3, []);
              r0[40] = r1;
              handler = 86;
              r4 = r0[56];
              r3 = r0[12];
              r1 = void 0;
              r1 = Reflect.apply(r4, r1, [r3, r2]);
              r3 = r1.source;
              r0[24] = r3;
              r1 = r1.meta;
              r0[25] = r1;
              block = 100; continue;
            case 86:
              handler = -1;
              r4 = caught;
              r3 = r0[52];
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r4, r2]);
            case 100:
              handler = -1;
              r1 = r0[62];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, [r2]);
              return r0;
            case 113:
              handler = -1;
              r0 = void 0;
              return r0;
            case 117:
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

  // F25885 · startRaceSiblings
  function make25885(env) {
    return H.capture(function startRaceSiblings(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = r3[32];
            if (r1) { block = 136; continue; }
            r1 = r3[37];
            if (r1) { block = 136; continue; }
            r5 = arg1;
            r4 = r3[21];
            if (!(r5 === r4)) { block = 136; continue; }
            r6 = H.scope(env);
            r4 = r3[30];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, []);
            r4 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.min;
            r4 = r3[12];
            r5 = env.p;
            r2 = r5[6];
            r5 = r4 + r2;
            r4 = r3[11];
            r4 = r4.length;
            r5 = Reflect.apply(r7, r8, [r5, r4]);
            r3[29] = r5;
            r4 = make33430(r6);
            r3 = r3[12];
            r0 = 1;
            r3 = r3 + r0;
            r6[0] = r3;
            if (!(r3 < r5)) { block = 134; continue; }
          case 115:
            r2 = Reflect.apply(r4, r1, []);
            r7 = r3 + r0;
            r6[0] = r7;
            r3 = r7;
            if (r3 < r5) { block = 115; continue; }
          case 134:
            return r1;
          case 136:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F25886 · switchTo
  function make25886(env) {
    return H.capture(function switchTo(arg1) {
    }, env);
  }

  // F25887 · linkRtt
  function make25887(env) {
    return H.capture(function linkRtt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r3 = r3[0];
      r4 = r3.connectionLatencyMs;
      r3 = void 0;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = void 0;
        if (r5) {
          r0 = 0;
          r2 = r4 > r0;
          r3 = void 0;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F25888 · finishAllFailed
  function make25888(env) {
    return H.capture(function finishAllFailed(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r7 = r6[30];
      r1 = void 0;
      r3 = Reflect.apply(r7, r1, []);
      r7 = r6[27];
      r3 = Reflect.apply(r7, r1, []);
      r5 = false;
      r6[14] = r5;
      r3 = true;
      r6[32] = r3;
      r7 = r6[48];
      if (!(typeof r7 === "function")) {
        r12 = "Trying to call a non-function";
        r7 = H.invalid(r12);
      }
      r7 = r6[46];
      r2 = null;
      if (!(r7 === r2)) {
        r7 = globalThis;
        r8 = H.globalValue("clearInterval");
        r7 = r6[46];
        r7 = Reflect.apply(r8, r1, [r7]);
        r6[46] = r2;
        r0 = 0;
        r6[47] = r0;
      }
      r8 = r6[24];
      r6[24] = r2;
      if (!(r8 == r2)) {
        r7 = r8.close;
        r7 = Reflect.apply(r7, r8, []);
      }
      r10 = r6[0];
      r7 = "unknown";
      r10.connectionChannel = r7;
      r7 = globalThis;
      r9 = H.globalValue("Date");
      r8 = r9.now;
      r8 = Reflect.apply(r8, r9, []);
      r10.connectionCheckedAt = r8;
      r8 = r6[34];
      if (!(typeof r8 === "function")) {
        r12 = "Trying to call a non-function";
        r8 = H.invalid(r12);
      }
      r9 = r6[25];
      r4 = r9 == r2;
      r8 = void 0;
      if (!(r4)) {
        r8 = r9.release;
      }
      if (!(!(r8 == r2))) {
        r8 = null;
      }
      r6[25] = r2;
      if (!(r8 == r2)) {
        r8 = Reflect.apply(r8, r1, []);
      }
      r8 = r6[3];
      if (r8) {
        r4 = r6[45];
        if (r4) {
          r6[45] = r5;
          r8 = env.p;
          r11 = r8[0];
          r8 = r8[1];
          r9 = r8[14];
          r9 = Reflect.apply(r11, r1, [r9]);
          r9 = r9.clearRouteSwitch;
          r8 = r8[4];
          r8 = Reflect.apply(r11, r1, [r8]);
          r8 = r8.sessionDeviceId;
          r8 = Reflect.apply(r8, r1, [r10]);
          r8 = Reflect.apply(r9, r1, [r8]);
        }
      }
      r9 = r6[4];
      if (!(r9 == r2)) {
        r8 = {phase: "close", channel: "unknown", reason: "error"};
        r8 = Reflect.apply(r9, r1, [r8]);
      }
      r12 = arg1;
      r8 = arg2;
      r7 = H.globalValue("Error");
      r9 = void 0;
      r13 = r9;
      r7 = Reflect.construct(r7, [r12]);
      r7 = H.isObject(r7) ? r7 : r9;
      if (r8) {
        r7.capacityLimited = r3;
      }
      r8 = arg3;
      r7.attemptMs = r8;
      r6 = r6[2];
      r6 = Reflect.apply(r6, r1, [r7]);
      return r1;
    }, env);
  }

  // F25889 · loseRaceDial
  function make25889(env) {
    return H.capture(function loseRaceDial(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(null);
              r0 = arg1;
              r2[0] = r0;
              r9 = arguments[2];
              r0 = void 0;
              if (!(r9 === r0)) { block = 24; continue; }
              r9 = false;
            case 24:
              handler = -1;
              r1 = env;
              r4 = r1[28];
              r3 = r4.findIndex;
              r2 = make33431(r2);
              r5 = Reflect.apply(r3, r4, [r2]);
              r8 = 0;
              if (r5 < r8) { block = 535; continue; }
              r4 = r1[28];
              r3 = r4.splice;
              r2 = 1;
              r4 = Reflect.apply(r3, r4, [r5, r2]);
              r3 = r4;
              r2 = H.begin(r3);
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r3 = r2;
              r4 = r3 === r0;
              r3 = void 0;
              if (r4) { block = 100; continue; }
              r3 = r5;
            case 100:
              handler = -1;
              if (r4) { block = 106; continue; }
              H.close(r2, false);
            case 106:
              handler = -1;
              r2 = r3.timer;
              r7 = null;
              if (r2 === r7) { block = 137; continue; }
              r2 = globalThis;
              r4 = H.globalValue("clearTimeout");
              r2 = r3.timer;
              r2 = Reflect.apply(r4, r0, [r2]);
            case 137:
              handler = -1;
              r10 = arg2;
              r2 = globalThis;
              r5 = H.globalValue("Number");
              r6 = r10 == r7;
              r4 = void 0;
              if (r6) { block = 163; continue; }
              r4 = r10.xhrStatus;
            case 163:
              handler = -1;
              r5 = Reflect.apply(r5, r0, [r4]);
              r4 = 429;
              r5 = r5 === r4;
              r6 = r1[15];
              r4 = r3.meta;
              r4 = r4.base;
              r4 = Reflect.apply(r6, r0, [r4, r5, r9]);
              r6 = r3.meta;
              r4 = r6.release;
              r4 = Reflect.apply(r4, r6, []);
              handler = 237;
              r4 = r3.source;
              if (r4 == r7) { block = 235; continue; }
              r3 = r4.close;
              r3 = Reflect.apply(r3, r4, []);
            case 235:
              handler = 237;
              block = 239; continue;
            case 237:
              handler = -1;
              r3 = caught;
            case 239:
              handler = -1;
              r3 = r1[10];
              r3 = Reflect.apply(r3, r0, []);
              if (r3) { block = 525; continue; }
              r3 = env.p;
              r6 = r3[0];
              r3 = r3[1];
              r4 = r3[11];
              r4 = Reflect.apply(r6, r0, [r4]);
              r4 = r4.isNetworkOnline;
              r4 = Reflect.apply(r4, r0, []);
              if (r4) { block = 296; continue; }
              r4 = r1[69];
              r4 = Reflect.apply(r4, r0, []);
              return r0;
            case 296:
              handler = -1;
              r4 = r1[28];
              r4 = r4.length;
              if (r4 > r8) { block = 523; continue; }
              r4 = r1[24];
              if (!(r4 === r7)) { block = 523; continue; }
              r7 = r1[29];
              r4 = r1[11];
              r4 = r4.length;
              if (r7 < r4) { block = 508; continue; }
              if (r5) { block = 432; continue; }
              if (!r10) { block = 373; continue; }
              r4 = r10.message;
              if (r4) { block = 398; continue; }
              r4 = r10.error;
              if (r4) { block = 398; continue; }
              r4 = r10.type;
              if (r4) { block = 398; continue; }
            case 373:
              handler = -1;
              r4 = r3[9];
              r4 = Reflect.apply(r6, r0, [r4]);
              r7 = r4.t;
              r4 = "svc.stream.disconnected";
              r4 = Reflect.apply(r7, r0, [r4]);
              block = 430; continue;
            case 398:
              handler = -1;
              r9 = H.globalValue("String");
              r7 = r10.message;
              if (r7) { block = 417; continue; }
              r7 = r10.error;
            case 417:
              handler = -1;
              if (r7) { block = 425; continue; }
              r7 = r10.type;
            case 425:
              handler = -1;
              r4 = Reflect.apply(r9, r0, [r7]);
            case 430:
              handler = -1;
              block = 455; continue;
            case 432:
              handler = -1;
              r3 = r3[9];
              r3 = Reflect.apply(r6, r0, [r3]);
              r6 = r3.t;
              r3 = "svc.stream.slotsFull";
              r4 = Reflect.apply(r6, r0, [r3]);
            case 455:
              handler = -1;
              r3 = r1[65];
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r9 = H.globalValue("Date");
              r2 = r9.now;
              r9 = Reflect.apply(r2, r9, []);
              r2 = r1[40];
              r2 = r9 - r2;
              r2 = Reflect.apply(r6, r7, [r8, r2]);
              r2 = Reflect.apply(r3, r0, [r4, r5, r2]);
              return r0;
            case 508:
              handler = -1;
              r3 = r1[60];
              r2 = r1[29];
              r2 = Reflect.apply(r3, r0, [r2]);
              return r0;
            case 523:
              handler = -1;
              return r0;
            case 525:
              handler = -1;
              r1 = r1[53];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 535:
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

  // F25890 · reportError
  function make25890(env) {
    return H.capture(function reportError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = H.scope(null);
              r4 = arg2;
              r5[0] = r4;
              r3 = arguments[2];
              r0 = void 0;
              if (!(r3 === r0)) { block = 24; continue; }
              r3 = false;
            case 24:
              handler = -1;
              r1 = env;
              r2 = r1[32];
              if (r2) { block = 1050; continue; }
              r2 = arg1;
              r7 = r1[28];
              r6 = r7.some;
              r5 = make33432(r5);
              r5 = Reflect.apply(r6, r7, [r5]);
              if (r5) { block = 1037; continue; }
              r5 = r1[26];
              r6 = null;
              if (r5 === r6) { block = 94; continue; }
              r5 = r5.meta;
              r5 = r5.generation;
              if (r5 === r4) { block = 929; continue; }
            case 94:
              handler = -1;
              r5 = r1[21];
              if (!(r4 === r5)) { block = 927; continue; }
              r7 = false;
              r1[35] = r7;
              r5 = r1[43];
              if (r5) { block = 122; continue; }
              r5 = r1[44];
            case 122:
              handler = -1;
              if (r5) { block = 179; continue; }
              r8 = r1[41];
              if (!r8) { block = 176; continue; }
              r9 = globalThis;
              r10 = H.globalValue("String");
              r11 = r2 == r6;
              r9 = void 0;
              if (r11) { block = 154; continue; }
              r9 = r2.message;
            case 154:
              handler = -1;
              if (r9) { block = 161; continue; }
              r9 = "";
            case 161:
              handler = -1;
              r10 = Reflect.apply(r10, r0, [r9]);
              r9 = "stream ended";
              r8 = r10 === r9;
            case 176:
              handler = -1;
              r5 = r8;
            case 179:
              handler = -1;
              if (!r5) { block = 453; continue; }
              if (r3) { block = 453; continue; }
              r5 = globalThis;
              r9 = H.globalValue("Number");
              r10 = r2 == r6;
              r8 = void 0;
              if (r10) { block = 214; continue; }
              r8 = r2.xhrStatus;
            case 214:
              handler = -1;
              r9 = Reflect.apply(r9, r0, [r8]);
              r8 = 429;
              if (r9 === r8) { block = 453; continue; }
              r8 = r1[43];
              r1[43] = r7;
              r1[44] = r7;
              r9 = r1[30];
              r9 = Reflect.apply(r9, r0, []);
              r9 = r1[27];
              r9 = Reflect.apply(r9, r0, []);
              r9 = true;
              r1[32] = r9;
              r9 = r1[48];
              r9 = Reflect.apply(r9, r0, []);
              r1[41] = r7;
              r10 = r1[24];
              r1[24] = r6;
              handler = 302;
              if (r10 == r6) { block = 300; continue; }
              r9 = r10.close;
              r9 = Reflect.apply(r9, r10, []);
            case 300:
              handler = 302;
              block = 304; continue;
            case 302:
              handler = -1;
              r9 = caught;
            case 304:
              handler = -1;
              r9 = r1[34];
              r9 = Reflect.apply(r9, r0, []);
              r10 = r1[4];
              if (r10 == r6) { block = 356; continue; }
              r9 = r1[0];
              r11 = r9.connectionChannel;
              if (r11) { block = 337; continue; }
              r11 = "unknown";
            case 337:
              handler = -1;
              r9 = {phase: "close", channel: null, reason: "client"};
              r9.channel = r11;
              r9 = Reflect.apply(r10, r0, [r9]);
            case 356:
              handler = -1;
              if (r8) { block = 451; continue; }
              r8 = r1[2];
              r11 = H.globalValue("Object");
              r10 = r11.assign;
              r9 = H.globalValue("Error");
              r5 = env.p;
              r12 = r5[0];
              r5 = r5[1];
              r5 = r5[9];
              r5 = Reflect.apply(r12, r0, [r5]);
              r12 = r5.t;
              r5 = "svc.stream.disconnected";
              r17 = Reflect.apply(r12, r0, [r5]);
              r12 = void 0;
              r18 = r12;
              r5 = Reflect.construct(r9, [r17]);
              r9 = {attemptMs: 0};
              r5 = H.isObject(r5) ? r5 : r12;
              r5 = Reflect.apply(r10, r11, [r5, r9]);
              r5 = Reflect.apply(r8, r0, [r5]);
            case 451:
              handler = -1;
              return r0;
            case 453:
              handler = -1;
              r5 = r1[10];
              r5 = Reflect.apply(r5, r0, []);
              if (r5) { block = 917; continue; }
              r5 = env.p;
              r9 = r5[0];
              r8 = r5[1];
              r8 = r8[11];
              r8 = Reflect.apply(r9, r0, [r8]);
              r8 = r8.isNetworkOnline;
              r8 = Reflect.apply(r8, r0, []);
              if (r8) { block = 510; continue; }
              r8 = r1[69];
              r8 = Reflect.apply(r8, r0, []);
              return r0;
            case 510:
              handler = -1;
              r9 = r1[41];
              r11 = 0;
              r8 = 0;
              if (r9) { block = 563; continue; }
              r9 = globalThis;
              r12 = H.globalValue("Math");
              r10 = r12.max;
              r13 = H.globalValue("Date");
              r9 = r13.now;
              r13 = Reflect.apply(r9, r13, []);
              r9 = r1[40];
              r9 = r13 - r9;
              r8 = Reflect.apply(r10, r12, [r11, r9]);
            case 563:
              handler = -1;
              r1[41] = r7;
              r9 = globalThis;
              r10 = H.globalValue("Number");
              r12 = r2 == r6;
              r7 = void 0;
              if (r12) { block = 590; continue; }
              r7 = r2.xhrStatus;
            case 590:
              handler = -1;
              r10 = Reflect.apply(r10, r0, [r7]);
              r7 = 429;
              r7 = r10 === r7;
              r12 = r1[15];
              r13 = r1[11];
              r10 = r1[12];
              r10 = r13[r10];
              r10 = Reflect.apply(r12, r0, [r10, r7, r3]);
              if (r7) { block = 776; continue; }
              r10 = r1[12];
              r13 = 1;
              r12 = r10 + r13;
              r10 = r1[11];
              r10 = r10.length;
              r10 = r12 < r10;
              r14 = -1;
              if (!r10) { block = 675; continue; }
              r10 = r1[12];
              r14 = r10 + r13;
            case 675:
              handler = -1;
              r10 = r14;
              if (!(r14 < r11)) { block = 716; continue; }
              r12 = r1[13];
              r10 = r14;
              if (r12) { block = 716; continue; }
              r12 = r1[11];
              r12 = r12.length;
              r10 = r14;
              if (!(r12 > r13)) { block = 716; continue; }
              r12 = true;
              r1[13] = r12;
              r10 = 0;
            case 716:
              handler = -1;
              if (!(r10 >= r11)) { block = 776; continue; }
              r12 = r1[24];
              r1[24] = r6;
              r13 = r1[34];
              r13 = Reflect.apply(r13, r0, []);
              if (r12 == r6) { block = 750; continue; }
              r6 = r12.close;
              r6 = Reflect.apply(r6, r12, []);
            case 750:
              handler = -1;
              r6 = r1[28];
              r6 = r6.length;
              if (r6 > r11) { block = 774; continue; }
              r6 = r1[60];
              r6 = Reflect.apply(r6, r0, [r10]);
              return r0;
            case 774:
              handler = -1;
              return r0;
            case 776:
              handler = -1;
              if (r7) { block = 873; continue; }
              if (!r2) { block = 806; continue; }
              r6 = r2.message;
              if (r6) { block = 839; continue; }
              r6 = r2.error;
              if (r6) { block = 839; continue; }
              r6 = r2.type;
              if (r6) { block = 839; continue; }
            case 806:
              handler = -1;
              r10 = r5[0];
              r6 = r5[1];
              r6 = r6[9];
              r6 = Reflect.apply(r10, r0, [r6]);
              r10 = r6.t;
              r6 = "svc.stream.disconnected";
              r6 = Reflect.apply(r10, r0, [r6]);
              block = 871; continue;
            case 839:
              handler = -1;
              r10 = H.globalValue("String");
              r9 = r2.message;
              if (r9) { block = 858; continue; }
              r9 = r2.error;
            case 858:
              handler = -1;
              if (r9) { block = 866; continue; }
              r9 = r2.type;
            case 866:
              handler = -1;
              r6 = Reflect.apply(r10, r0, [r9]);
            case 871:
              handler = -1;
              block = 904; continue;
            case 873:
              handler = -1;
              r9 = r5[0];
              r5 = r5[1];
              r5 = r5[9];
              r5 = Reflect.apply(r9, r0, [r5]);
              r9 = r5.t;
              r5 = "svc.stream.slotsFull";
              r6 = Reflect.apply(r9, r0, [r5]);
            case 904:
              handler = -1;
              r5 = r1[65];
              r5 = Reflect.apply(r5, r0, [r6, r7, r8]);
              return r0;
            case 917:
              handler = -1;
              r5 = r1[53];
              r5 = Reflect.apply(r5, r0, []);
              return r0;
            case 927:
              handler = -1;
              return r0;
            case 929:
              handler = -1;
              r5 = r1[14];
              r6 = r1[31];
              r6 = Reflect.apply(r6, r0, []);
              if (!r5) { block = 1035; continue; }
              r8 = r1[65];
              r5 = env.p;
              r6 = r5[0];
              r5 = r5[1];
              r5 = r5[9];
              r5 = Reflect.apply(r6, r0, [r5]);
              r6 = r5.t;
              r5 = "svc.stream.disconnected";
              r7 = Reflect.apply(r6, r0, [r5]);
              r5 = globalThis;
              r10 = H.globalValue("Math");
              r9 = r10.max;
              r6 = H.globalValue("Date");
              r5 = r6.now;
              r6 = Reflect.apply(r5, r6, []);
              r5 = r1[40];
              r6 = r6 - r5;
              r5 = 0;
              r6 = Reflect.apply(r9, r10, [r5, r6]);
              r5 = false;
              r5 = Reflect.apply(r8, r0, [r7, r5, r6]);
            case 1035:
              handler = -1;
              return r0;
            case 1037:
              handler = -1;
              r1 = r1[66];
              r1 = Reflect.apply(r1, r0, [r4, r2, r3]);
              return r0;
            case 1050:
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

  // F25891 · tick
  function make25891(env) {
    return H.capture(function tick() {
    }, env);
  }

  // F25892 · startWatchdog
  function make25892(env) {
    return H.capture(function startWatchdog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env.p;
            r7 = r4[4];
            r6 = r7.hasNativeStreamProtocol;
            r2 = null;
            r3 = r6 == r2;
            r1 = void 0;
            r5 = void 0;
            if (r3) { block = 30; continue; }
            r5 = Reflect.apply(r6, r7, []);
          case 30:
            if (r5) { block = 216; continue; }
            r5 = env;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[18];
            r4 = Reflect.apply(r6, r1, [r4]);
            r6 = r4.watchdogTickMs;
            r4 = r5[64];
            if (typeof r4 === "function") { block = 84; continue; }
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          case 84:
            r4 = r5[0];
            r7 = r4.connectionLatencyMs;
            r4 = void 0;
            if (!(typeof r7 === "number")) { block = 141; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r7]);
            r4 = void 0;
            if (!r8) { block = 141; continue; }
            r0 = 0;
            r3 = r7 > r0;
            r4 = void 0;
            if (!r3) { block = 141; continue; }
            r4 = r7;
          case 141:
            r7 = Reflect.apply(r6, r1, [r4]);
            r4 = r5[46];
            r2 = r4 !== r2;
            if (!r2) { block = 165; continue; }
            r4 = r5[47];
            if (r7 === r4) { block = 214; continue; }
          case 165:
            if (!r2) { block = 185; continue; }
            r4 = globalThis;
            r6 = H.globalValue("clearInterval");
            r4 = r5[46];
            r4 = Reflect.apply(r6, r1, [r4]);
          case 185:
            r5[47] = r7;
            r4 = globalThis;
            r6 = H.globalValue("setInterval");
            r4 = make33433(r5);
            r4 = Reflect.apply(r6, r1, [r4, r7]);
            r5[46] = r4;
            return r1;
          case 214:
            return r1;
          case 216:
            return r1;
        }
      }
    }, env);
  }

  // F25893 · pauseForNetwork
  function make25893(env) {
    return H.capture(function pauseForNetwork() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r1 = r5[32];
      if (!(r1)) {
        r1 = r5[37];
        if (!(r1)) {
          r1 = true;
          r5[37] = r1;
          r1 = false;
          r5[41] = r1;
          r4 = r5[48];
          if (!(typeof r4 === "function")) {
            r10 = "Trying to call a non-function";
            r4 = H.invalid(r10);
          }
          r4 = r5[46];
          r2 = null;
          if (!(r4 === r2)) {
            r4 = globalThis;
            r6 = H.globalValue("clearInterval");
            r4 = r5[46];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r5[46] = r2;
            r0 = 0;
            r5[47] = r0;
          }
          r4 = r5[27];
          r1 = void 0;
          r3 = Reflect.apply(r4, r1, []);
          r4 = r5[30];
          r3 = Reflect.apply(r4, r1, []);
          r6 = r5[24];
          r5[24] = r2;
          r4 = r5[23];
          if (!(typeof r4 === "function")) {
            r10 = "Trying to call a non-function";
            r4 = H.invalid(r10);
          }
          r3 = r5[22];
          r0 = 1;
          r0 = r3 + r0;
          r5[22] = r0;
          r5[21] = r0;
          r4 = r5[34];
          if (!(typeof r4 === "function")) {
            r10 = "Trying to call a non-function";
            r4 = H.invalid(r10);
          }
          r7 = r5[25];
          r3 = r7 == r2;
          r4 = void 0;
          if (!(r3)) {
            r4 = r7.release;
          }
          if (!(!(r4 == r2))) {
            r4 = null;
          }
          r5[25] = r2;
          if (!(r4 == r2)) {
            r4 = Reflect.apply(r4, r1, []);
          }
          if (!(r6 == r2)) {
            r4 = r6.close;
            r4 = Reflect.apply(r4, r6, []);
          }
          r7 = r5[0];
          r4 = "unknown";
          r7.connectionChannel = r4;
          r4 = globalThis;
          r8 = H.globalValue("Date");
          r6 = r8.now;
          r6 = Reflect.apply(r6, r8, []);
          r7.connectionCheckedAt = r6;
          r7 = r5[4];
          if (!(r7 == r2)) {
            r6 = {phase: "close", channel: "unknown", reason: "paused", parked: "network"};
            r6 = Reflect.apply(r7, r1, [r6]);
          }
          r6 = r5[51];
          if (!(typeof r6 === "function")) {
            r10 = "Trying to call a non-function";
            r6 = H.invalid(r10);
          }
          r6 = r5[49];
          if (!(!(r6 === r2))) {
            r2 = r5[32];
            if (!(r2)) {
              r6 = H.globalValue("setInterval");
              r4 = env.p;
              r2 = r4[7];
              r4 = make33418(r5);
              r4 = Reflect.apply(r6, r1, [r4, r2]);
              r5[49] = r4;
            }
          }
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25894 · resumeForNetwork
  function make25894(env) {
    return H.capture(function resumeForNetwork() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r2 = r6[32];
            if (r2) { block = 512; continue; }
            r2 = r6[35];
            if (r2) { block = 512; continue; }
            r5 = r6[50];
            if (typeof r5 === "function") { block = 45; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 45:
            r5 = r6[49];
            r3 = null;
            if (r5 === r3) { block = 78; continue; }
            r5 = globalThis;
            r7 = H.globalValue("clearInterval");
            r5 = r6[49];
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r5]);
            r6[49] = r3;
          case 78:
            r5 = r6[6];
            if (typeof r5 === "function") { block = 146; continue; }
            if (!r5) { block = 104; continue; }
            r7 = r5.length;
            r10 = r5;
            if (r7) { block = 144; continue; }
          case 104:
            r8 = r6[0];
            r9 = r8.lanBaseUrl;
            r7 = [];
            r7[0] = r9;
            r9 = r8.baseUrl;
            r7[1] = r9;
            r8 = r8.relayBaseUrl;
            r7[2] = r8;
            r10 = r7;
          case 144:
            block = 152; continue;
          case 146:
            r2 = void 0;
            r10 = Reflect.apply(r5, r2, []);
          case 152:
            r5 = globalThis;
            r8 = H.globalValue("Set");
            r9 = r10.filter;
            r2 = void 0;
            r7 = make33416(r2);
            r10 = Reflect.apply(r9, r10, [r7]);
            r9 = r10.map;
            r7 = make33417(r2);
            r13 = Reflect.apply(r9, r10, [r7]);
            r9 = void 0;
            r14 = r9;
            r8 = Reflect.construct(r8, [r13]);
            r7 = [];
            r0 = 0;
            r12 = H.isObject(r8) ? r8 : r9;
            r13 = r7;
            r11 = 0;
            r1 = H.append(r13, r12, r11);
            r6[11] = r7;
            r7 = r7.length;
            if (r7 === r0) { block = 440; continue; }
            r4 = false;
            r6[37] = r4;
            r4 = true;
            r6[35] = r4;
            r7 = r6[24];
            if (r7 === r3) { block = 335; continue; }
            r7 = env.p;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[19];
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.ensureRandom;
            r9 = Reflect.apply(r7, r2, []);
            r8 = r9.catch;
            r7 = make33434(r2);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.then;
            r7 = make33435(r6);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.catch;
            r7 = make33436(r6);
            r7 = Reflect.apply(r8, r9, [r7]);
            return r2;
          case 335:
            r7 = r6[71];
            if (typeof r7 === "function") { block = 357; continue; }
            r13 = "Trying to call a non-function";
            r7 = H.invalid(r13);
          case 357:
            r7 = r6[10];
            r3 = Reflect.apply(r7, r2, []);
            if (r3) { block = 430; continue; }
            r7 = env.p;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[19];
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.ensureRandom;
            r9 = Reflect.apply(r7, r2, []);
            r8 = r9.catch;
            r7 = make33437(r2);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.then;
            r7 = make33438(r6);
            r7 = Reflect.apply(r8, r9, [r7]);
            block = 438; continue;
          case 430:
            r7 = r6[53];
            r3 = Reflect.apply(r7, r2, []);
          case 438:
            return r2;
          case 440:
            r3 = false;
            r6[37] = r3;
            r6 = r6[2];
            r8 = H.globalValue("Error");
            r5 = env.p;
            r7 = r5[0];
            r5 = r5[1];
            r5 = r5[9];
            r5 = Reflect.apply(r7, r2, [r5]);
            r7 = r5.t;
            r5 = "svc.stream.noAddress";
            r13 = Reflect.apply(r7, r2, [r5]);
            r7 = void 0;
            r14 = r7;
            r5 = Reflect.construct(r8, [r13]);
            r5 = H.isObject(r5) ? r5 : r7;
            r5 = Reflect.apply(r6, r2, [r5]);
            return r2;
          case 512:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F25895 · warmThenStart
  function make25895(env) {
    return H.capture(function warmThenStart() {
    }, env);
  }

  // F25896
  function make25896(env) {
    return H.capture(function fn25896(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = r1[32];
            if (r0) { block = 59; continue; }
            r3 = arg1;
            r2 = "lost";
            if (r3 === r2) { block = 45; continue; }
            r2 = "restored";
            if (!(r3 === r2)) { block = 55; continue; }
            r2 = r1[70];
            r0 = void 0;
            r0 = Reflect.apply(r2, r0, []);
            block = 55; continue;
          case 45:
            r1 = r1[69];
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, []);
          case 55:
            r0 = void 0;
            return r0;
          case 59:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F25897 · followThrough
  function make25897(env) {
    return H.capture(function followThrough(arg1) {
    }, env);
  }

  // F25898 · adoptRouteCandidates
  function make25898(env) {
    return H.capture(function adoptRouteCandidates() {
    }, env);
  }

  // F25899 · followRouteChange
  function make25899(env) {
    return H.capture(function followRouteChange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[0];
            r2 = void 0;
            if (!(r5 === r2)) { block = 11; continue; }
            r5 = false;
          case 11:
            r4 = env;
            r3 = r4[32];
            if (r3) { block = 439; continue; }
            r3 = r4[37];
            if (r3) { block = 439; continue; }
            if (r5) { block = 90; continue; }
            r3 = r4[35];
            if (r3) { block = 88; continue; }
            r5 = r4[72];
            r3 = null;
            if (!(r5 === r3)) { block = 86; continue; }
            r5 = globalThis;
            r6 = H.globalValue("setTimeout");
            r5 = env.p;
            r3 = r5[8];
            r5 = make33442(r4);
            r5 = Reflect.apply(r6, r2, [r5, r3]);
            r4[72] = r5;
            return r2;
          case 86:
            return r2;
          case 88:
            return r2;
          case 90:
            r5 = r4[72];
            r3 = null;
            if (r5 === r3) { block = 121; continue; }
            r5 = globalThis;
            r6 = H.globalValue("clearTimeout");
            r5 = r4[72];
            r5 = Reflect.apply(r6, r2, [r5]);
            r4[72] = r3;
          case 121:
            r5 = r4[6];
            if (typeof r5 === "function") { block = 189; continue; }
            if (!r5) { block = 147; continue; }
            r6 = r5.length;
            r8 = r5;
            if (r6) { block = 187; continue; }
          case 147:
            r7 = r4[0];
            r9 = r7.lanBaseUrl;
            r6 = [];
            r6[0] = r9;
            r9 = r7.baseUrl;
            r6[1] = r9;
            r7 = r7.relayBaseUrl;
            r6[2] = r7;
            r8 = r6;
          case 187:
            block = 193; continue;
          case 189:
            r8 = Reflect.apply(r5, r2, []);
          case 193:
            r5 = globalThis;
            r6 = H.globalValue("Set");
            r7 = r8.filter;
            r5 = make33416(r2);
            r8 = Reflect.apply(r7, r8, [r5]);
            r7 = r8.map;
            r5 = make33417(r2);
            r12 = Reflect.apply(r7, r8, [r5]);
            r7 = void 0;
            r13 = r7;
            r6 = Reflect.construct(r6, [r12]);
            r5 = [];
            r0 = 0;
            r11 = H.isObject(r6) ? r6 : r7;
            r12 = r5;
            r10 = 0;
            r1 = H.append(r12, r11, r10);
            r6 = r5.length;
            if (r6 === r0) { block = 390; continue; }
            r4[11] = r5;
            r5 = r4[73];
            if (typeof r5 === "function") { block = 296; continue; }
            r12 = "Trying to call a non-function";
            r5 = H.invalid(r12);
          case 296:
            r5 = H.scope(env);
            r5[0] = r0;
            r3 = true;
            r5[1] = r3;
            r4[35] = r3;
            r6 = env.p;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[19];
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.ensureRandom;
            r8 = Reflect.apply(r6, r2, []);
            r7 = r8.catch;
            r6 = make33439(r2);
            r7 = Reflect.apply(r7, r8, [r6]);
            r6 = r7.then;
            r5 = make33440(r5);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.catch;
            r5 = make33441(r4);
            r5 = Reflect.apply(r6, r7, [r5]);
            return r2;
          case 390:
            r5 = r4[65];
            r4 = env.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[9];
            r4 = Reflect.apply(r6, r2, [r4]);
            r6 = r4.t;
            r4 = "svc.stream.disconnected";
            r4 = Reflect.apply(r6, r2, [r4]);
            r3 = false;
            r3 = Reflect.apply(r5, r2, [r4, r3, r0]);
            return r2;
          case 439:
            return r2;
        }
      }
    }, env);
  }

  // F25900
  function make25900(env) {
    return H.capture(function fn25900(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[32];
      if (!(r0)) {
        r2 = r1[24];
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.setActive;
          if (!(r1 == r0)) {
            r4 = arg1;
            r3 = "active";
            r0 = r4 === r3;
            r1 = Reflect.apply(r1, r2, [r0]);
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25901
  function make25901(env) {
    return H.capture(function fn25901() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[32];
      if (!(r0)) {
        r0 = r1[37];
        if (r0) {
          r2 = env.p;
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[11];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = r2.recheckNetwork;
          r3 = Reflect.apply(r2, r0, []);
          r2 = r3.then;
          r1 = make33443(r1);
          r3 = Reflect.apply(r2, r3, [r1]);
          r2 = r3.catch;
          r1 = make33444(r0);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25902 · close
  function make25902(env) {
    return H.capture(function close() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = r5[32];
      r1 = true;
      r5[32] = r1;
      r7 = r5[76];
      r6 = r7.remove;
      r6 = Reflect.apply(r6, r7, []);
      r6 = r5[48];
      if (!(typeof r6 === "function")) {
        r9 = "Trying to call a non-function";
        r6 = H.invalid(r9);
      }
      r6 = r5[46];
      r3 = null;
      if (!(r6 === r3)) {
        r6 = globalThis;
        r7 = H.globalValue("clearInterval");
        r6 = r5[46];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r5[46] = r3;
        r0 = 0;
        r5[47] = r0;
      }
      r6 = r5[50];
      if (!(typeof r6 === "function")) {
        r9 = "Trying to call a non-function";
        r6 = H.invalid(r9);
      }
      r6 = r5[49];
      if (!(r6 === r3)) {
        r6 = globalThis;
        r7 = H.globalValue("clearInterval");
        r6 = r5[49];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r5[49] = r3;
      }
      r6 = r5[72];
      if (!(r6 === r3)) {
        r6 = globalThis;
        r7 = H.globalValue("clearTimeout");
        r6 = r5[72];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r5[72] = r3;
      }
      r6 = r5[75];
      if (!(r6 == r3)) {
        r1 = void 0;
        r6 = Reflect.apply(r6, r1, []);
      }
      r6 = r5[38];
      if (!(r6 == r3)) {
        r1 = void 0;
        r6 = Reflect.apply(r6, r1, []);
      }
      r5[38] = r3;
      r6 = r5[39];
      if (!(r6 == r3)) {
        r1 = void 0;
        r6 = Reflect.apply(r6, r1, []);
      }
      r5[39] = r3;
      r6 = r5[27];
      r1 = void 0;
      r2 = Reflect.apply(r6, r1, []);
      r6 = r5[30];
      r2 = Reflect.apply(r6, r1, []);
      r7 = r5[24];
      r5[24] = r3;
      r6 = r5[34];
      if (!(typeof r6 === "function")) {
        r9 = "Trying to call a non-function";
        r6 = H.invalid(r9);
      }
      r8 = r5[25];
      r2 = r8 == r3;
      r6 = void 0;
      if (!(r2)) {
        r6 = r8.release;
      }
      if (!(!(r6 == r3))) {
        r6 = null;
      }
      r5[25] = r3;
      if (!(r6 == r3)) {
        r6 = Reflect.apply(r6, r1, []);
      }
      if (!(r7 == r3)) {
        r6 = r7.close;
        r6 = Reflect.apply(r6, r7, []);
      }
      if (!(r4)) {
        r6 = r5[4];
        if (!(r6 == r3)) {
          r5 = r5[0];
          r7 = r5.connectionChannel;
          if (!(r7)) {
            r7 = "unknown";
          }
          r5 = {phase: "close", channel: null, reason: "client"};
          r5.channel = r7;
          r5 = Reflect.apply(r6, r1, [r5]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F33416
  function make33416(env) {
    return H.capture(function fn33416(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arg1;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33417
  function make33417(env) {
    return H.capture(function fn33417(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_replace = value.replace;
      const value2 = new RegExp("\\/+$", "");
      return Reflect.apply(get_replace, value, [value2, ""]);
    }, env);
  }

  // F33418
  function make33418(env) {
    return H.capture(function fn33418() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r0 = r2[32];
      if (!(r0)) {
        r0 = r2[37];
        if (r0) {
          r3 = r2[10];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, []);
          if (!(r1)) {
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[11];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.recheckNetwork;
            r5 = Reflect.apply(r3, r0, []);
            r4 = r5.then;
            r3 = make37245(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.catch;
            r3 = make37246(r0);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r0;
          }
          return r0;
        }
      }
      r3 = r2[50];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = r2[49];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2[49];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r2[49] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33419
  function make33419(env) {
    return H.capture(function fn33419(arg1) {
      const get_meta = arg1.meta;
      const get_generation = get_meta.generation;
      const value = env[0];
      return get_generation === value;
    }, env);
  }

  // F33420 · onPayload
  function make33420(env) {
    return H.capture(function onPayload(arg1) {
      const get_p = env.p;
      const value = get_p[54];
      const value2 = {payload: null};
      value2.payload = arg1;
      const value3 = env[0];
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F33421 · onOpen
  function make33421(env) {
    return H.capture(function onOpen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env.p;
            r5 = r4[55];
            r6 = env;
            r6 = r6[0];
            if (typeof r5 === "function") { block = 32; continue; }
            r10 = "Trying to call a non-function";
            r5 = H.invalid(r10);
          case 32:
            r5 = H.scope(null);
            r5[0] = r6;
            r1 = r4[32];
            if (r1) { block = 408; continue; }
            r8 = r4[28];
            r7 = r8.some;
            r5 = make33419(r5);
            r5 = Reflect.apply(r7, r8, [r5]);
            if (r5) { block = 133; continue; }
            r5 = r4[30];
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, []);
            r5 = r4[26];
            r2 = null;
            if (r5 === r2) { block = 110; continue; }
            r5 = r5.meta;
            r5 = r5.generation;
            if (r5 === r6) { block = 123; continue; }
          case 110:
            r5 = r4[21];
            if (!(r6 === r5)) { block = 408; continue; }
            block = 144; continue;
          case 123:
            r5 = r4[57];
            r1 = Reflect.apply(r5, r1, []);
            block = 144; continue;
          case 133:
            r5 = r4[58];
            r1 = void 0;
            r1 = Reflect.apply(r5, r1, [r6]);
          case 144:
            r1 = r4[32];
            if (r1) { block = 408; continue; }
            r0 = 0;
            r4[36] = r0;
            r1 = true;
            r4[41] = r1;
            r1 = false;
            r4[43] = r1;
            r4[13] = r1;
            r4[35] = r1;
            r5 = r4[3];
            if (!r5) { block = 264; continue; }
            r2 = r4[45];
            if (!r2) { block = 264; continue; }
            r4[45] = r1;
            r5 = r4.p;
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[14];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.clearRouteSwitch;
            r7 = r5[0];
            r5 = r5[1];
            r5 = r5[4];
            r5 = Reflect.apply(r7, r1, [r5]);
            r7 = r5.sessionDeviceId;
            r5 = r4[0];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = Reflect.apply(r6, r1, [r5]);
          case 264:
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            r4[42] = r6;
            r6 = r4[25];
            r2 = null;
            r3 = r6 == r2;
            r1 = void 0;
            r8 = void 0;
            if (r3) { block = 307; continue; }
            r8 = r6.base;
          case 307:
            if (!(r8 == r2)) { block = 323; continue; }
            r7 = r4[11];
            r6 = r4[12];
            r8 = r7[r6];
          case 323:
            r6 = r4.p;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[4];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.channelOfAddress;
            r7 = r4[0];
            r6 = Reflect.apply(r6, r1, [r7, r8]);
            r8 = H.globalValue("Date");
            r5 = r8.now;
            r5 = Reflect.apply(r5, r8, []);
            r7.connectionCheckedAt = r5;
            r5 = r4[4];
            if (r5 == r2) { block = 408; continue; }
            r4 = {phase: "open", channel: null};
            r4.channel = r6;
            r4 = Reflect.apply(r5, r1, [r4]);
          case 408:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F33422 · onMessage
  function make33422(env) {
    return H.capture(function onMessage(arg1) {
      const get_p = env.p;
      const value = get_p[54];
      const value2 = {data: null};
      value2.data = arg1;
      const value3 = env[0];
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F33423 · onError
  function make33423(env) {
    return H.capture(function onError(arg1) {
      const get_p = env.p;
      const value = get_p[52];
      const value2 = env[0];
      const get_dataCorrupt = arg1.dataCorrupt;
      const value3 = get_dataCorrupt === true;
      value(arg1, value2, value3);
      return void 0;
    }, env);
  }

  // F33424 · onClose
  function make33424(env) {
    return H.capture(function onClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = r2[0];
      r2 = env.p;
      r3 = r2[21];
      if (!(!(r4 === r3))) {
        r0 = true;
        r2[44] = r0;
      }
      r3 = r2[52];
      r2 = globalThis;
      r6 = H.globalValue("Error");
      r2 = env.p.p;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r5 = r2.t;
      r2 = "svc.stream.disconnected";
      r8 = Reflect.apply(r5, r0, [r2]);
      r5 = void 0;
      r9 = r5;
      r2 = Reflect.construct(r6, [r8]);
      r2 = H.isObject(r2) ? r2 : r5;
      r1 = Reflect.apply(r3, r0, [r2, r4]);
      return r0;
    }, env);
  }

  // F33425
  function make33425(env) {
    return H.capture(function fn33425(arg1) {
      const get_meta = arg1.meta;
      const get_generation = get_meta.generation;
      const value = env[0];
      return get_generation === value;
    }, env);
  }

  // F33426
  function make33426(env) {
    return H.capture(function fn33426() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 32;
              r1 = env;
              r0 = env.p;
              r3 = r0[56];
              r2 = r1[0];
              r0 = r0[23];
              r1 = void 0;
              r0 = Reflect.apply(r0, r1, []);
              r0 = Reflect.apply(r3, r1, [r2, r0]);
              handler = -1;
              return r0;
            case 32:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F33427
  function make33427(env) {
    return H.capture(function fn33427() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[26];
      r0 = null;
      if (!(r4 === r0)) {
        r3 = env;
        r4 = r4.meta;
        r4 = r4.generation;
        r3 = r3[1];
        r3 = r3.meta;
        r3 = r3.generation;
        if (!(!(r4 === r3))) {
          r3 = r2[31];
          if (!(typeof r3 === "function")) {
            r5 = "Trying to call a non-function";
            r3 = H.invalid(r5);
          }
          r3 = r2[27];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, []);
          r1 = false;
          r2[14] = r1;
          r2[35] = r1;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33428
  function make33428(env) {
    return H.capture(function fn33428() {
      return void 0;
    }, env);
  }

  // F33429
  function make33429(env) {
    return H.capture(function fn33429() {
      const get_p = env.p;
      const value = get_p[61];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F33430 · _loop
  function make33430(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = env.p;
              r2 = H.scope(r1);
              r3 = void 0;
              r4 = void 0;
              r5 = r1[23];
              r7 = Reflect.apply(r5, r3, []);
              r2[0] = r7;
              handler = 160;
              r6 = r1[56];
              r5 = r0[0];
              r6 = Reflect.apply(r6, r3, [r5, r7, r3]);
              r5 = {source: null, meta: null, timer: null};
              r7 = r6.source;
              r5.source = r7;
              r6 = r6.meta;
              r5.meta = r6;
              r4 = r5;
              r2[1] = r5;
              handler = -1;
              r6 = r1[28];
              r5 = r6.push;
              r5 = Reflect.apply(r5, r6, [r4]);
              r5 = globalThis;
              r6 = H.globalValue("setTimeout");
              r5 = env.p.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[18];
              r5 = Reflect.apply(r7, r3, [r5]);
              r7 = r5.connectTimeoutMs;
              r5 = r1[64];
              r5 = Reflect.apply(r5, r3, []);
              r5 = Reflect.apply(r7, r3, [r5]);
              r2 = make37247(r2);
              r2 = Reflect.apply(r6, r3, [r2, r5]);
              r4.timer = r2;
              return r3;
            case 160:
              handler = -1;
              r2 = caught;
              r2 = r1[15];
              r1 = r1[11];
              r0 = r0[0];
              r1 = r1[r0];
              r0 = false;
              r0 = Reflect.apply(r2, r3, [r1, r0]);
              r0 = 1;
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

  // F33431
  function make33431(env) {
    return H.capture(function fn33431(arg1) {
      const get_meta = arg1.meta;
      const get_generation = get_meta.generation;
      const value = env[0];
      return get_generation === value;
    }, env);
  }

  // F33432
  function make33432(env) {
    return H.capture(function fn33432(arg1) {
      const get_meta = arg1.meta;
      const get_generation = get_meta.generation;
      const value = env[0];
      return get_generation === value;
    }, env);
  }

  // F33433
  function make33433(env) {
    return H.capture(function fn33433() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = env.p;
            r7 = r4[0];
            r4 = r4[1];
            r5 = r4[18];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r9 = r5.watchdogTickMs;
            r8 = r3[64];
            if (typeof r8 === "function") { block = 53; continue; }
            r17 = "Trying to call a non-function";
            r5 = H.invalid(r17);
          case 53:
            r6 = r3[0];
            r10 = r6.connectionLatencyMs;
            r5 = void 0;
            if (!(typeof r10 === "number")) { block = 110; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r10]);
            r5 = void 0;
            if (!r11) { block = 110; continue; }
            r0 = 0;
            r2 = r10 > r0;
            r5 = void 0;
            if (!r2) { block = 110; continue; }
            r5 = r10;
          case 110:
            r9 = Reflect.apply(r9, r1, [r5]);
            r5 = r3[47];
            if (!(r9 === r5)) { block = 505; continue; }
            r5 = r3[67];
            if (typeof r5 === "function") { block = 148; continue; }
            r17 = "Trying to call a non-function";
            r5 = H.invalid(r17);
          case 148:
            r2 = r3[32];
            if (r2) { block = 503; continue; }
            r2 = r3[37];
            if (r2) { block = 503; continue; }
            r5 = r3[28];
            r5 = r5.length;
            r0 = 0;
            if (!(r5 > r0)) { block = 193; continue; }
            r2 = r3[41];
            if (!r2) { block = 503; continue; }
          case 193:
            r5 = globalThis;
            r10 = H.globalValue("Date");
            r9 = r10.now;
            r10 = Reflect.apply(r9, r10, []);
            if (typeof r8 === "function") { block = 228; continue; }
            r17 = "Trying to call a non-function";
            r8 = H.invalid(r17);
          case 228:
            r6 = r6.connectionLatencyMs;
            r11 = void 0;
            if (!(typeof r6 === "number")) { block = 277; continue; }
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r6]);
            r11 = void 0;
            if (!r8) { block = 277; continue; }
            r2 = r6 > r0;
            r11 = void 0;
            if (!r2) { block = 277; continue; }
            r11 = r6;
          case 277:
            r2 = r3[41];
            r6 = r4[18];
            r6 = Reflect.apply(r7, r1, [r6]);
            if (r2) { block = 405; continue; }
            r12 = r6.shouldAbortConnect;
            r2 = r3[41];
            r16 = r3[40];
            r8 = r4[18];
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r8.connectTimeoutMs;
            r14 = Reflect.apply(r8, r1, [r11]);
            r18 = void 0;
            r17 = r2;
            r15 = r10;
            r8 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
            if (!r8) { block = 503; continue; }
            r12 = r3[52];
            r9 = H.globalValue("Error");
            r8 = r4[9];
            r8 = Reflect.apply(r7, r1, [r8]);
            r13 = r8.t;
            r8 = "svc.stream.openTimeout";
            r17 = Reflect.apply(r13, r1, [r8]);
            r13 = void 0;
            r18 = r13;
            r8 = Reflect.construct(r9, [r17]);
            r9 = r3[21];
            r8 = H.isObject(r8) ? r8 : r13;
            r2 = Reflect.apply(r12, r1, [r8, r9]);
            block = 503; continue;
          case 405:
            r9 = r6.shouldRestartSilentStream;
            r8 = r3[42];
            r6 = r4[18];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.silentMs;
            r6 = Reflect.apply(r6, r1, [r11]);
            r6 = Reflect.apply(r9, r1, [r8, r10, r6]);
            if (!r6) { block = 503; continue; }
            r6 = r3[52];
            r5 = H.globalValue("Error");
            r4 = r4[9];
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.t;
            r4 = "svc.stream.silentTimeout";
            r17 = Reflect.apply(r7, r1, [r4]);
            r7 = void 0;
            r18 = r7;
            r4 = Reflect.construct(r5, [r17]);
            r5 = r3[21];
            r4 = H.isObject(r4) ? r4 : r7;
            r2 = Reflect.apply(r6, r1, [r4, r5]);
          case 503:
            return r1;
          case 505:
            r3 = r3[68];
            r2 = Reflect.apply(r3, r1, []);
            return r1;
        }
      }
    }, env);
  }

  // F33434
  function make33434(env) {
    return H.capture(function fn33434() {
      return void 0;
    }, env);
  }

  // F33435
  function make33435(env) {
    return H.capture(function fn33435() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[32];
      if (!(r1)) {
        r1 = r3[37];
        if (!(r1)) {
          r4 = r3[10];
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, []);
          if (!(r2)) {
            r4 = r3[26];
            r2 = null;
            if (!(!(r4 === r2))) {
              r4 = r3[68];
              r2 = Reflect.apply(r4, r1, []);
              r4 = r3[59];
              r0 = 0;
              r2 = Reflect.apply(r4, r1, [r0]);
              return r1;
            }
            r2 = false;
            r3[35] = r2;
            return r1;
          }
          r2 = false;
          r3[35] = r2;
          r4 = r3[53];
          r2 = Reflect.apply(r4, r1, []);
          return r1;
        }
        r1 = false;
        r3[35] = r1;
        r1 = void 0;
        return r1;
      }
      r1 = false;
      r3[35] = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33436
  function make33436(env) {
    return H.capture(function fn33436() {
      env[35] = false;
      return void 0;
    }, env);
  }

  // F33437
  function make33437(env) {
    return H.capture(function fn33437() {
      return void 0;
    }, env);
  }

  // F33438
  function make33438(env) {
    return H.capture(function fn33438() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[32];
      if (!(r1)) {
        r1 = r3[37];
        if (!(r1)) {
          r4 = r3[10];
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, []);
          if (!(r2)) {
            r4 = r3[60];
            r0 = 0;
            r2 = Reflect.apply(r4, r1, [r0]);
            r4 = r3[68];
            r2 = Reflect.apply(r4, r1, []);
            return r1;
          }
          r4 = r3[53];
          r2 = Reflect.apply(r4, r1, []);
          return r1;
        }
      }
      r1 = false;
      r3[35] = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F33439
  function make33439(env) {
    return H.capture(function fn33439() {
      return void 0;
    }, env);
  }

  // F33440
  function make33440(env) {
    return H.capture(function fn33440() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env.p;
      r3 = r5[32];
      if (!(r3)) {
        r3 = r5[37];
        if (!(r3)) {
          r6 = r5[10];
          r3 = void 0;
          r2 = Reflect.apply(r6, r3, []);
          if (!(r2)) {
            r7 = env;
            r6 = r5[68];
            r2 = Reflect.apply(r6, r3, []);
            r6 = r5[63];
            r0 = r7[0];
            r2 = r7[1];
            if (!(typeof r6 === "function")) {
              r9 = "Trying to call a non-function";
              r6 = H.invalid(r9);
            }
            if (!(!(r2 === r3))) {
              r2 = false;
            }
            r6 = r5[24];
            r4 = null;
            if (!(!(r6 === r4))) {
              r6 = r5[48];
              if (!(typeof r6 === "function")) {
                r9 = "Trying to call a non-function";
                r6 = H.invalid(r9);
              }
              r6 = r5[46];
              if (!(r6 === r4)) {
                r6 = globalThis;
                r7 = H.globalValue("clearInterval");
                r6 = r5[46];
                r6 = Reflect.apply(r7, r3, [r6]);
                r5[46] = r4;
                r1 = 0;
                r5[47] = r1;
              }
              r6 = r5[60];
              r4 = Reflect.apply(r6, r3, [r0]);
            } else {
              r6 = r5[59];
              r2 = Reflect.apply(r6, r3, [r0, r2]);
            }
            return r3;
          }
          r2 = false;
          r5[35] = r2;
          r6 = r5[53];
          r2 = Reflect.apply(r6, r3, []);
          return r3;
        }
        r3 = false;
        r5[35] = r3;
        r3 = void 0;
        return r3;
      }
      r3 = false;
      r5[35] = r3;
      r3 = void 0;
      return r3;
    }, env);
  }

  // F33441
  function make33441(env) {
    return H.capture(function fn33441() {
      env[35] = false;
      return void 0;
    }, env);
  }

  // F33442
  function make33442(env) {
    return H.capture(function fn33442() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r2 = null;
            r4[72] = r2;
            r2 = r4[32];
            if (r2) { block = 250; continue; }
            r2 = r4[37];
            if (r2) { block = 250; continue; }
            r2 = r4[35];
            if (r2) { block = 250; continue; }
            r3 = r4[74];
            if (typeof r3 === "function") { block = 61; continue; }
            r11 = "Trying to call a non-function";
            r3 = H.invalid(r11);
          case 61:
            r3 = r4[6];
            if (typeof r3 === "function") { block = 129; continue; }
            if (!r3) { block = 87; continue; }
            r5 = r3.length;
            r7 = r3;
            if (r5) { block = 127; continue; }
          case 87:
            r6 = r4[0];
            r8 = r6.lanBaseUrl;
            r5 = [];
            r5[0] = r8;
            r8 = r6.baseUrl;
            r5[1] = r8;
            r6 = r6.relayBaseUrl;
            r5[2] = r6;
            r7 = r5;
          case 127:
            block = 135; continue;
          case 129:
            r2 = void 0;
            r7 = Reflect.apply(r3, r2, []);
          case 135:
            r3 = globalThis;
            r5 = H.globalValue("Set");
            r6 = r7.filter;
            r2 = void 0;
            r3 = make33416(r2);
            r7 = Reflect.apply(r6, r7, [r3]);
            r6 = r7.map;
            r3 = make33417(r2);
            r11 = Reflect.apply(r6, r7, [r3]);
            r6 = void 0;
            r12 = r6;
            r3 = Reflect.construct(r5, [r11]);
            r5 = [];
            r0 = 0;
            r10 = H.isObject(r3) ? r3 : r6;
            r11 = r5;
            r9 = 0;
            r1 = H.append(r11, r10, r9);
            r3 = r5.length;
            if (r3 === r0) { block = 248; continue; }
            r6 = r4[11];
            r3 = r4[12];
            r6 = r6[r3];
            r3 = r5.indexOf;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (r3 < r0) { block = 248; continue; }
            r4[11] = r5;
            r4[12] = r3;
          case 248:
            return r2;
          case 250:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F33443
  function make33443(env) {
    return H.capture(function fn33443(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[32];
      if (!(r0)) {
        r0 = r2[37];
        if (r0) {
          r3 = arg1;
          if (r3) {
            r2 = r2[70];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, []);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33444
  function make33444(env) {
    return H.capture(function fn33444() {
      return void 0;
    }, env);
  }

  // F37245
  function make37245(env) {
    return H.capture(function fn37245(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[32];
      if (!(r0)) {
        r0 = r2[37];
        if (r0) {
          r3 = arg1;
          if (r3) {
            r3 = r2[50];
            if (!(typeof r3 === "function")) {
              r5 = "Trying to call a non-function";
              r3 = H.invalid(r5);
            }
            r3 = r2[49];
            r0 = null;
            if (!(r3 === r0)) {
              r3 = globalThis;
              r4 = H.globalValue("clearInterval");
              r3 = r2[49];
              r1 = void 0;
              r3 = Reflect.apply(r4, r1, [r3]);
              r2[49] = r0;
            }
            r2 = r2[70];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, []);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37246
  function make37246(env) {
    return H.capture(function fn37246() {
      return void 0;
    }, env);
  }

  // F37247
  function make37247(env) {
    return H.capture(function fn37247() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = env.p;
      r6 = r3[28];
      r5 = r6.includes;
      r4 = r2[1];
      r4 = Reflect.apply(r5, r6, [r4]);
      if (r4) {
        r3 = r3[66];
        r1 = r2[0];
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r2 = env.p.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[9];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.t;
        r2 = "svc.stream.openTimeout";
        r8 = Reflect.apply(r4, r0, [r2]);
        r4 = void 0;
        r9 = r4;
        r2 = Reflect.construct(r5, [r8]);
        r2 = H.isObject(r2) ? r2 : r4;
        r0 = Reflect.apply(r3, r0, [r1, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2173(void 0);
};
