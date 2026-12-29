const pilotRoutes = require('./pilotRoutes');
// Metro 1457 · sessionDeviceId
module.exports = function(H) {
  // F1458
  function make1458(env) {
    return H.capture(function module1457(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[19] = make10277(scope);
      scope[20] = make10278(scope);
      scope[27] = make10279(scope);
      scope[28] = make10280(scope);
      scope[29] = make10281(scope);
      scope[30] = make10282(scope);
      scope[31] = make10283(scope);
      scope[32] = make10284(scope);
      scope[33] = make10285(scope);
      scope[34] = make10286(scope);
      scope[35] = make10288(scope);
      scope[36] = make10289(scope);
      scope[37] = make10290(scope);
      scope[38] = make10291(scope);
      scope[39] = make10292(scope);
      scope[40] = make10293(void 0);
      scope[41] = make10294(scope);
      scope[42] = make10295(scope);
      scope[43] = make10296(scope);
      scope[44] = make10297(void 0);
      const fn_sessionDeviceId = make10298(scope);
      scope[45] = fn_sessionDeviceId;
      scope[46] = make10300(scope);
      scope[47] = make10302(scope);
      scope[48] = make10303(scope);
      const fn_stripRelayFromLan = make10304(void 0);
      scope[49] = fn_stripRelayFromLan;
      scope[50] = make10305(scope);
      scope[51] = make10306(scope);
      scope[52] = make10307(scope);
      scope[53] = make10308(scope);
      scope[54] = make10309(scope);
      scope[55] = make10310(scope);
      scope[56] = make10311(scope);
      scope[57] = make10312(scope);
      scope[58] = make10313(scope);
      scope[59] = make10314(scope);
      scope[60] = make10315(scope);
      scope[61] = make10316(scope);
      scope[62] = make10317(scope);
      scope[63] = make10318(scope);
      scope[64] = make10319(scope);
      scope[66] = make10320(scope);
      scope[68] = make10321(scope);
      scope[69] = make10322(scope);
      scope[70] = make10323(scope);
      scope[71] = make10324(scope);
      scope[72] = make10326(scope);
      const fn_isKeychainUnavailable = make10327(scope);
      scope[73] = fn_isKeychainUnavailable;
      scope[74] = make10328(scope);
      scope[75] = make10329(scope);
      scope[76] = make10330(scope);
      scope[77] = make10331(scope);
      scope[78] = make10332(scope);
      scope[79] = make10333(scope);
      scope[80] = make10334(scope);
      scope[81] = make10335(scope);
      scope[82] = make10336(scope);
      scope[83] = make10337(scope);
      scope[84] = make10338(scope);
      scope[85] = make10339(scope);
      scope[86] = make10340(scope);
      scope[87] = make10342(scope);
      scope[88] = make10343(scope);
      scope[89] = make10344(scope);
      scope[90] = make10345(scope);
      scope[91] = make10346(scope);
      const fn_loadDevicesWithStatus = make10347(scope);
      scope[92] = fn_loadDevicesWithStatus;
      scope[93] = make10348(scope);
      const fn_loadDevices = make10350(scope);
      scope[94] = fn_loadDevices;
      scope[95] = make10351(scope);
      const fn_getActiveDeviceId = make10352(scope);
      scope[96] = fn_getActiveDeviceId;
      scope[97] = make10353(scope);
      const fn_setActiveDeviceId = make10354(scope);
      scope[98] = fn_setActiveDeviceId;
      scope[99] = make10355(scope);
      scope[100] = make10357(scope);
      scope[101] = make10359(scope);
      scope[102] = make10361(scope);
      scope[103] = make10363(scope);
      scope[104] = make10364(scope);
      scope[105] = make10365(scope);
      scope[106] = make10366(scope);
      scope[107] = make10367(scope);
      scope[108] = make10369(scope);
      scope[109] = make10371(scope);
      scope[110] = make10373(scope);
      const fn_updateDevice = make10375(scope);
      scope[113] = fn_updateDevice;
      scope[114] = make10376(scope);
      scope[115] = make10378(scope);
      scope[116] = make10380(scope);
      scope[118] = make10382(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.channelOfAddress = make10299(scope);
      exports.earliestPairedAt = make10349(void 0);
      exports.getActiveDeviceId = fn_getActiveDeviceId;
      exports.getDeviceHistoryKey = make10377(scope);
      exports.getMobileDeviceId = make10301(scope);
      exports.hasSeenSwipeHint = make10360(scope);
      exports.isKeychainUnavailable = fn_isKeychainUnavailable;
      exports.isOnboarded = make10356(scope);
      exports.lanBaseUrl = make10383(void 0);
      exports.loadDevices = fn_loadDevices;
      exports.loadDevicesWithStatus = fn_loadDevicesWithStatus;
      exports.markOnboarded = make10358(scope);
      exports.markSwipeHintSeen = make10362(scope);
      exports.noteDeviceUsed = make10374(scope);
      exports.probeKeychainAvailability = make10341(scope);
      exports.readCachedDevices = make10325(scope);
      exports.removeDevice = make10370(scope);
      exports.reorderDevices = make10381(scope);
      exports.resetDeviceCredentials = make10372(scope);
      exports.saveDeviceHistoryKey = make10379(scope);
      exports.saveSession = make10368(scope);
      exports.sessionDeviceId = fn_sessionDeviceId;
      exports.setActiveDeviceId = fn_setActiveDeviceId;
      exports.setDeviceEnabledFlag = make10287(scope);
      exports.stripRelayFromLan = fn_stripRelayFromLan;
      exports.updateDevice = fn_updateDevice;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      scope[5] = "dsh.mobile.session.v2";
      scope[6] = "com.dsh.mobile.session";
      scope[7] = "dsh.mobile.device-id.v1";
      scope[8] = "dsh.mobile.active-device.v1";
      scope[9] = "dsh.mobile.device-index.v2";
      scope[10] = "dsh.mobile.aggregate-invalid-ids.v1";
      scope[11] = "dsh.mobile.onboarded.v1";
      scope[12] = "dsh.mobile.swipe-hint.v1";
      scope[13] = "com.dsh.mobile.session";
      scope[14] = "mobile:devices:fallback:v1";
      scope[15] = "mobile:keychain:unavailable:v1";
      scope[16] = "mobile:devices:tombstone:v1";
      scope[17] = "mobile:devices:enabled:v1";
      const global_Map = H.globalValue("Map");
      const value11 = Reflect.construct(global_Map, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[18] = value12;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value13 = Reflect.apply(get_resolve, global_Promise, []);
      scope[21] = value13;
      scope[22] = null;
      scope[23] = null;
      const value14 = {};
      scope[24] = value14;
      scope[25] = false;
      scope[26] = null;
      const value15 = ["connectionCheckedAt", "connectionLatencyMs", "tunnelBaseUrl", "tunnelNote", "p2pBaseUrl", "p2pNote", "tcpBaseUrl", "ipv6BaseUrl"];
      scope[65] = value15;
      const global_Map2 = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map2, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[67] = value17;
      scope[111] = 300000;
      const global_Map3 = H.globalValue("Map");
      const value18 = Reflect.construct(global_Map3, []);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[112] = value19;
      const global_Set = H.globalValue("Set");
      const value20 = Reflect.construct(global_Set, []);
      const value21 = H.isObject(value20) ? value20 : void 0;
      scope[117] = value21;
      return void 0;
    }, env);
  }

  // F10277 · generationOf
  function make10277(env) {
    return H.capture(function generationOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[18];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  // F10278 · advanceGeneration
  function make10278(env) {
    return H.capture(function advanceGeneration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = env;
      r4 = r2[18];
      r3 = r4.set;
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r5]);
      if (!(r2)) {
        r2 = 0;
      }
      r0 = 1;
      r2 = r2 + r0;
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F10279 · readEnabledFlags
  function make10279(env) {
    return H.capture(function readEnabledFlags() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F10280 · _readEnabledFlags
  function make10280(env) {
    return H.capture(function _readEnabledFlags() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22557(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F10281 · ensureEnabledFlags
  function make10281(env) {
    return H.capture(function ensureEnabledFlags() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = r3[25];
      if (!(r0)) {
        r1 = r3[26];
        if (!(r1)) {
          r2 = r3[27];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.then;
          r2 = make22558(r3);
          r2 = Reflect.apply(r4, r5, [r2]);
          r3[26] = r2;
          r1 = r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F10282 · isEnabledByPreference
  function make10282(env) {
    return H.capture(function isEnabledByPreference(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = env;
      r3 = r1[24];
      r1 = r2.deviceId;
      r1 = r3[r1];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = r2.enabled;
        r0 = false;
        r1 = r2 !== r0;
      }
      return r1;
    }, env);
  }

  // F10283 · withEnabledFlag
  function make10283(env) {
    return H.capture(function withEnabledFlag(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r2 = r1[24];
      r1 = r4.deviceId;
      r3 = r2[r1];
      r0 = void 0;
      r1 = r4;
      if (!(r3 === r0)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        H.own(r2, "enabled", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10284 · withEnabledFlags
  function make10284(env) {
    return H.capture(function withEnabledFlags(arg1) {
      const get_map = arg1.map;
      const value = env[31];
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F10285 · persistEnabledFlags
  function make10285(env) {
    return H.capture(function persistEnabledFlags(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[34];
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

  // F10286 · _persistEnabledFlags
  function make10286(env) {
    return H.capture(function _persistEnabledFlags() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22559(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[34] = r2;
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

  // F10287 · setDeviceEnabledFlag
  function make10287(env) {
    return H.capture(function setDeviceEnabledFlag(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F10288 · _setDeviceEnabledFlag
  function make10288(env) {
    return H.capture(function _setDeviceEnabledFlag() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22560(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F10289 · serializeDeviceWrite
  function make10289(env) {
    return H.capture(function serializeDeviceWrite(arg1) {
      const value = env[21];
      const get_then = value.then;
      const value2 = Reflect.apply(get_then, value, [arg1, arg1]);
      const get_then2 = value2.then;
      const value3 = make22562(void 0);
      const value4 = make22561(void 0);
      const value5 = Reflect.apply(get_then2, value2, [value4, value3]);
      env[21] = value5;
      return value2;
    }, env);
  }

  // F10290 · deviceKeychainService
  function make10290(env) {
    return H.capture(function deviceKeychainService(arg1) {
      const value = env[6];
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value2 = global_encodeURIComponent(arg1);
      const get_replace = value2.replace;
      const value3 = new RegExp("%", "g");
      const value4 = Reflect.apply(get_replace, value2, [value3, "_"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, ".", value4]);
    }, env);
  }

  // F10291 · readKeychain
  function make10291(env) {
    return H.capture(function readKeychain(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[39];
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

  // F10292 · _readKeychain
  function make10292(env) {
    return H.capture(function _readKeychain() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22563(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[39] = r2;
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

  // F10293 · repairSession
  function make10293(env) {
    return H.capture(function repairSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.instanceId;
            if (!(typeof r3 === "string")) { block = 36; continue; }
            r5 = r4.instanceId;
            r3 = r5.trim;
            r3 = Reflect.apply(r3, r5, []);
            if (r3) { block = 248; continue; }
          case 36:
            r6 = r4.token;
            r8 = "";
            r7 = r8;
            if (!(typeof r6 === "string")) { block = 196; continue; }
            r5 = r6.split;
            r3 = ".";
            r5 = Reflect.apply(r5, r6, [r3]);
            r10 = r5;
            r3 = H.begin(r10);
            r5 = r10;
            step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
            r5 = r3;
            r1 = void 0;
            r0 = r5 === r1;
            r5 = void 0;
            if (r0) { block = 103; continue; }
            r5 = r6;
          case 103:
            r9 = void 0;
            if (r0) { block = 136; continue; }
            r6 = r10;
            step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
            r11 = r3;
            r2 = r11 === r1;
            r9 = void 0;
            r0 = r2;
            if (r2) { block = 136; continue; }
            r9 = r6;
            r0 = r2;
          case 136:
            r6 = void 0;
            if (r0) { block = 166; continue; }
            step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
            r11 = r3;
            r2 = r11 === r1;
            r6 = void 0;
            r0 = r2;
            if (r2) { block = 166; continue; }
            r6 = r10;
            r0 = r2;
          case 166:
            if (r0) { block = 172; continue; }
            H.close(r3, false);
          case 172:
            r3 = r8;
            if (!r5) { block = 193; continue; }
            r3 = r8;
            if (!r9) { block = 193; continue; }
            r3 = r8;
            if (!r6) { block = 193; continue; }
            r3 = r5;
          case 193:
            r7 = r3;
          case 196:
            if (r7) { block = 215; continue; }
            r3 = {session: null, repaired: false};
            r3.session = r4;
            block = 246; continue;
          case 215:
            r5 = {session: null, repaired: true};
            r6 = {};
            r13 = r6;
            r12 = r4;
            r8 = H.spread(r13, r12);
            H.own(r6, "instanceId", r7);
            r5.session = r6;
            r3 = r5;
          case 246:
            return r3;
          case 248:
            r3 = {session: null, repaired: false};
            r3.session = r4;
            return r3;
        }
      }
    }, env);
  }

  // F10294 · repairDevice
  function make10294(env) {
    return H.capture(function repairDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = env;
      r2 = r1[40];
      r1 = r5.session;
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r1]);
      r1 = r4.repaired;
      if (!(r1)) {
        r1 = {device: null, repaired: false};
        r1.device = r5;
      } else {
        r2 = {device: null, repaired: true};
        r3 = {};
        r7 = r3;
        r6 = r5;
        r5 = H.spread(r7, r6);
        r4 = r4.session;
        H.own(r3, "session", r4);
        r2.device = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10295 · persistRepairedDevices
  function make10295(env) {
    return H.capture(function persistRepairedDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[43];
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

  // F10296 · _persistRepairedDevices
  function make10296(env) {
    return H.capture(function _persistRepairedDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22564(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[43] = r2;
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

  // F10297 · hostOfUrl
  function make10297(env) {
    return H.capture(function hostOfUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              handler = 43;
              r1 = globalThis;
              r1 = H.globalValue("URL");
              r2 = void 0;
              r4 = r2;
              r3 = r0;
              r1 = Reflect.construct(r1, [r3]);
              r1 = H.isObject(r1) ? r1 : r2;
              r1 = r1.host;
              if (r1) { block = 41; continue; }
              r1 = r0;
            case 41:
              handler = -1;
              return r1;
            case 43:
              handler = -1;
              r1 = caught;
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

  // F10298 · sessionDeviceId
  function make10298(env) {
    return H.capture(function sessionDeviceId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r6 = arg1;
      r4 = r6.instanceId;
      r9 = "";
      r3 = r9;
      if (!(!(typeof r4 === "string"))) {
        r5 = r6.instanceId;
        r4 = r5.trim;
        r3 = Reflect.apply(r4, r5, []);
      }
      if (!(r3)) {
        r8 = r6.token;
        r4 = r9;
        if (!(!(typeof r8 === "string"))) {
          r7 = r8.split;
          r5 = ".";
          r7 = Reflect.apply(r7, r8, [r5]);
          r11 = r7;
          r5 = H.begin(r11);
          r7 = r11;
          step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
          r7 = r5;
          r1 = void 0;
          r0 = r7 === r1;
          r7 = void 0;
          if (!(r0)) {
            r7 = r8;
          }
          r10 = void 0;
          if (!(r0)) {
            r8 = r11;
            step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
            r12 = r5;
            r2 = r12 === r1;
            r10 = void 0;
            r0 = r2;
            if (!(r2)) {
              r10 = r8;
              r0 = r2;
            }
          }
          r8 = void 0;
          if (!(r0)) {
            step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
            r12 = r5;
            r2 = r12 === r1;
            r8 = void 0;
            r0 = r2;
            if (!(r2)) {
              r8 = r11;
              r0 = r2;
            }
          }
          if (!(r0)) {
            H.close(r5, false);
          }
          r5 = r9;
          if (r7) {
            r5 = r9;
            if (r10) {
              r5 = r9;
              if (r8) {
                r5 = r7;
              }
            }
          }
          r4 = r5;
        }
        if (!(r4)) {
          r5 = env;
          r7 = r5[44];
          r5 = globalThis;
          r8 = H.globalValue("String");
          r6 = r6.baseUrl;
          if (!(r6)) {
            r6 = r9;
          }
          r0 = void 0;
          r6 = Reflect.apply(r8, r0, [r6]);
          r7 = Reflect.apply(r7, r0, [r6]);
          r5 = H.globalValue("HermesInternal");
          r6 = r5.concat;
          r5 = "unbound:";
          r5 = Reflect.apply(r6, r5, [r7]);
          return r5;
        }
        return r4;
      }
      return r3;
    }, env);
  }

  // F10299 · channelOfAddress
  function make10299(env) {
    return H.capture(function channelOfAddress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r11 = void 0;
              r12 = void 0;
              if (r1) { block = 16; continue; }
              r0 = "unknown";
              return r0;
            case 16:
              handler = -1;
              r0 = arg2;
              if (r0) { block = 27; continue; }
              r0 = r1.baseUrl;
            case 27:
              handler = -1;
              r6 = make22565(r11);
              r2 = Reflect.apply(r6, r11, [r0]);
              r0 = r1.lanBaseUrl;
              r5 = Reflect.apply(r6, r11, [r0]);
              r0 = r1.ipv6BaseUrl;
              r3 = Reflect.apply(r6, r11, [r0]);
              r0 = r1.relayBaseUrl;
              r0 = Reflect.apply(r6, r11, [r0]);
              r4 = r1.p2pBaseUrl;
              r4 = Reflect.apply(r6, r11, [r4]);
              if (!r2) { block = 94; continue; }
              if (!r4) { block = 94; continue; }
              if (r2 === r4) { block = 728; continue; }
            case 94:
              handler = -1;
              r4 = r1.tcpBaseUrl;
              r4 = Reflect.apply(r6, r11, [r4]);
              if (!r2) { block = 118; continue; }
              if (!r4) { block = 118; continue; }
              if (r2 === r4) { block = 722; continue; }
            case 118:
              handler = -1;
              r4 = r1.tunnelBaseUrl;
              r4 = Reflect.apply(r6, r11, [r4]);
              if (!r2) { block = 142; continue; }
              if (!r4) { block = 142; continue; }
              if (r2 === r4) { block = 716; continue; }
            case 142:
              handler = -1;
              r4 = r1.cloudflareBaseUrl;
              r4 = Reflect.apply(r6, r11, [r4]);
              if (!r2) { block = 166; continue; }
              if (!r4) { block = 166; continue; }
              if (r2 === r4) { block = 710; continue; }
            case 166:
              handler = -1;
              r8 = env;
              r4 = r1.lanManualBaseUrl;
              r6 = Reflect.apply(r6, r11, [r4]);
              r7 = r8[0];
              r10 = r7;
              r4 = r8[1];
              r9 = r4;
              r4 = r4[5];
              r4 = Reflect.apply(r7, r11, [r4]);
              r7 = r4.urlDialBase;
              r4 = r1.lanManualBaseUrl;
              r4 = Reflect.apply(r7, r11, [r4]);
              if (!r2) { block = 237; continue; }
              if (r2 === r6) { block = 704; continue; }
              if (r2 === r4) { block = 704; continue; }
            case 237:
              handler = -1;
              r6 = r10;
              r4 = r9;
              r4 = r4[5];
              r4 = Reflect.apply(r6, r11, [r4]);
              r6 = r4.urlDialBase;
              r4 = r1.lanBaseUrl;
              r4 = Reflect.apply(r6, r11, [r4]);
              if (!r2) { block = 289; continue; }
              if (!r5) { block = 289; continue; }
              if (r2 === r5) { block = 698; continue; }
              if (r2 === r4) { block = 698; continue; }
            case 289:
              handler = -1;
              if (!r2) { block = 536; continue; }
              r7 = globalThis;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r4 = r1.customRoutes;
              r4 = Reflect.apply(r5, r6, [r4]);
              if (!r4) { block = 536; continue; }
              r4 = r1.customRoutes;
              r5 = r4.length;
              r4 = 0;
              if (!(r5 > r4)) { block = 536; continue; }
              r4 = r1.customRoutes;
              r6 = r4;
              r5 = H.begin(r6);
              r4 = "";
            case 361:
              handler = -1;
              r13 = r6;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r14 = r5;
              if (r14 === r11) { block = 536; continue; }
              handler = 529;
              r12 = r13;
              if (!r13) { block = 524; continue; }
              r13 = r12;
              r13 = r13.url;
              if (!(typeof r13 === "string")) { block = 524; continue; }
              r14 = H.globalValue("String");
              r13 = r12;
              r13 = r13.url;
              r14 = Reflect.apply(r14, r11, [r13]);
              r13 = r14.trim;
              r15 = Reflect.apply(r13, r14, []);
              r14 = r15.replace;
              r13 = new RegExp("\\/+$", "");
              r13 = Reflect.apply(r14, r15, [r13, r4]);
              if (r2 === r13) { block = 512; continue; }
              r14 = r8[0];
              r10 = r14;
              r13 = r8[1];
              r9 = r13;
              r13 = r13[5];
              r13 = Reflect.apply(r14, r11, [r13]);
              r15 = r13.customRouteDialBase;
              r14 = r12;
              r13 = r1.instanceId;
              r13 = Reflect.apply(r15, r11, [r14, r13]);
              if (r2 === r13) { block = 512; continue; }
              block = 361; continue;
            case 512:
              handler = -1;
              r13 = r5;
              H.close(r13, false);
              r13 = "custom";
              return r13;
            case 524:
              handler = 529;
              block = 361; continue;
            case 529:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 536:
              handler = -1;
              if (!r2) { block = 549; continue; }
              if (!r3) { block = 549; continue; }
              if (r2 === r3) { block = 692; continue; }
            case 549:
              handler = -1;
              if (!r2) { block = 562; continue; }
              if (!r0) { block = 562; continue; }
              if (r2 === r0) { block = 686; continue; }
            case 562:
              handler = -1;
              r2 = r1.connectionChannel;
              r0 = "lan";
              if (r2 === r0) { block = 678; continue; }
              r2 = r1.connectionChannel;
              r0 = "ipv6";
              if (r2 === r0) { block = 678; continue; }
              r2 = r1.connectionChannel;
              r0 = "relay";
              if (r2 === r0) { block = 678; continue; }
              r2 = r1.connectionChannel;
              r0 = "tunnel";
              if (r2 === r0) { block = 678; continue; }
              r2 = r1.connectionChannel;
              r0 = "p2p";
              if (r2 === r0) { block = 678; continue; }
              r2 = r1.connectionChannel;
              r0 = "tcp";
              if (r2 === r0) { block = 678; continue; }
              r2 = r1.connectionChannel;
              r0 = "cloudflare";
              if (r2 === r0) { block = 678; continue; }
              r3 = r1.connectionChannel;
              r0 = "unknown";
              r2 = "custom";
              if (!(r3 === r2)) { block = 684; continue; }
            case 678:
              handler = -1;
              r0 = r1.connectionChannel;
            case 684:
              handler = -1;
              return r0;
            case 686:
              handler = -1;
              r0 = "relay";
              return r0;
            case 692:
              handler = -1;
              r0 = "ipv6";
              return r0;
            case 698:
              handler = -1;
              r0 = "lan";
              return r0;
            case 704:
              handler = -1;
              r0 = "lan";
              return r0;
            case 710:
              handler = -1;
              r0 = "cloudflare";
              return r0;
            case 716:
              handler = -1;
              r0 = "tunnel";
              return r0;
            case 722:
              handler = -1;
              r0 = "tcp";
              return r0;
            case 728:
              handler = -1;
              r0 = "p2p";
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

  // F10300 · makeDeviceId
  function make10300(env) {
    return H.capture(function makeDeviceId() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_randomUuid = value4.randomUuid;
      return get_randomUuid();
    }, env);
  }

  // F10301 · getMobileDeviceId
  function make10301(env) {
    return H.capture(function getMobileDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[47];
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

  // F10302 · _getMobileDeviceId
  function make10302(env) {
    return H.capture(function _getMobileDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22566(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[47] = r2;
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

  // F10303 · parseRelayUrlList
  function make10303(env) {
    return H.capture(function parseRelayUrlList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = [];
              r4 = arg1;
              r3 = H.begin(r4);
              r0 = "";
            case 20:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r2) { block = 154; continue; }
              handler = 147;
              r6 = r7;
              if (!(typeof r7 === "string")) { block = 145; continue; }
              r8 = r6;
              r7 = r8.trim;
              r9 = Reflect.apply(r7, r8, []);
              r8 = r9.replace;
              r7 = new RegExp("\\/+$", "");
              r9 = Reflect.apply(r8, r9, [r7, r0]);
              r5 = r9;
              r8 = new RegExp("^https?:\\/\\/", "i");
              r7 = r8.test;
              r7 = Reflect.apply(r7, r8, [r9]);
              if (!r7) { block = 143; continue; }
              r8 = r1.includes;
              r7 = r5;
              r7 = Reflect.apply(r8, r1, [r7]);
              if (r7) { block = 143; continue; }
              r8 = r1.push;
              r7 = r5;
              r7 = Reflect.apply(r8, r1, [r7]);
              block = 20; continue;
            case 143:
              handler = 147;
              block = 20; continue;
            case 145:
              handler = 147;
              block = 20; continue;
            case 147:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 154:
              handler = -1;
              r0 = env;
              r3 = r0[0];
              r0 = r0[1];
              r0 = r0[7];
              r0 = Reflect.apply(r3, r2, [r0]);
              r0 = r0.mergeAddressCandidates;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F10304 · stripRelayFromLan
  function make10304(env) {
    return H.capture(function stripRelayFromLan(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r4 = arg1;
      r6 = globalThis;
      r9 = H.globalValue("Set");
      r5 = r4.relayBaseUrl;
      r10 = [];
      r10[0] = r5;
      r5 = r4.connectedRelayUrl;
      r10[1] = r5;
      r5 = r4.relayConfiguredUrls;
      r3 = null;
      if (!(!(r5 == r3))) {
        r5 = [];
      }
      r15 = 2;
      r17 = r10;
      r16 = r5;
      r0 = H.append(r17, r16, r15);
      r8 = H.globalValue("Array");
      r7 = r8.isArray;
      r5 = r4.relayUrls;
      r5 = Reflect.apply(r7, r8, [r5]);
      if (!(r5)) {
        r7 = [];
      } else {
        r7 = r4.relayUrls;
      }
      r5 = H.scope(env);
      r17 = r10;
      r16 = r7;
      r15 = r0;
      r0 = H.append(r17, r16, r15);
      r8 = r10.filter;
      r2 = void 0;
      r7 = make22568(r2);
      r10 = Reflect.apply(r8, r10, [r7]);
      r8 = r10.map;
      r7 = make22569(r2);
      r17 = Reflect.apply(r8, r10, [r7]);
      r8 = void 0;
      r18 = r8;
      r7 = Reflect.construct(r9, [r17]);
      r9 = H.isObject(r7) ? r7 : r8;
      r5[0] = r9;
      r10 = H.globalValue("Set");
      r7 = r4.lanManualBaseUrl;
      r12 = [];
      r12[0] = r7;
      r7 = r4.ipv6BaseUrl;
      r12[1] = r7;
      r7 = r4.tcpBaseUrl;
      r12[2] = r7;
      r7 = r4.tunnelBaseUrl;
      r12[3] = r7;
      r7 = r4.p2pBaseUrl;
      r12[4] = r7;
      r11 = H.globalValue("Array");
      r8 = r11.isArray;
      r7 = r4.ipv6Candidates;
      r7 = Reflect.apply(r8, r11, [r7]);
      if (!(r7)) {
        r7 = [];
      } else {
        r7 = r4.ipv6Candidates;
      }
      r15 = 5;
      r17 = r12;
      r16 = r7;
      r1 = H.append(r17, r16, r15);
      r8 = r4.tcpTarget;
      r13 = "";
      r7 = r13;
      if (r8) {
        r11 = r4.tcpTarget;
        r8 = H.globalValue("String");
        if (!(!(r11 == r3))) {
          r11 = r13;
        }
        r11 = Reflect.apply(r8, r2, [r11]);
        r8 = r11.trim;
        r14 = Reflect.apply(r8, r11, []);
        r11 = r14.replace;
        r8 = new RegExp("\\/+$", "");
        r14 = Reflect.apply(r11, r14, [r8, r13]);
        r8 = H.globalValue("HermesInternal");
        r11 = r8.concat;
        r8 = "http://";
        r7 = Reflect.apply(r11, r8, [r14]);
      }
      r11 = make22567(r2);
      H.own(r12, r1, r7, true);
      r7 = r4.tcpTarget;
      r0 = 1;
      r0 = r1 + r0;
      H.own(r12, r0, r7, true);
      r8 = r12.filter;
      r7 = make22570(r2);
      r8 = Reflect.apply(r8, r12, [r7]);
      r7 = r8.map;
      r17 = Reflect.apply(r7, r8, [r11]);
      r8 = void 0;
      r18 = r8;
      r7 = Reflect.construct(r10, [r17]);
      r10 = H.isObject(r7) ? r7 : r8;
      r5[1] = r10;
      r7 = make22571(r5);
      r5[2] = r7;
      r7 = make22572(r5);
      r5[3] = r7;
      r7 = r4.lanBaseUrl;
      if (!(!(typeof r7 === "string"))) {
        r11 = r4.lanBaseUrl;
        r8 = H.globalValue("String");
        r7 = r11;
        if (!(!(r11 == r3))) {
          r7 = r13;
        }
        r8 = Reflect.apply(r8, r2, [r7]);
        r7 = r8.trim;
        r12 = Reflect.apply(r7, r8, []);
        r8 = r12.replace;
        r7 = new RegExp("\\/+$", "");
        r8 = Reflect.apply(r8, r12, [r7, r13]);
        r7 = r9.has;
        r7 = Reflect.apply(r7, r9, [r8]);
        if (!(r7)) {
          r9 = r10.has;
          r8 = H.globalValue("String");
          if (!(!(r11 == r3))) {
            r11 = r13;
          }
          r11 = Reflect.apply(r8, r2, [r11]);
          r8 = r11.trim;
          r12 = Reflect.apply(r8, r11, []);
          r11 = r12.replace;
          r8 = new RegExp("\\/+$", "");
          r8 = Reflect.apply(r11, r12, [r8, r13]);
          r7 = Reflect.apply(r9, r10, [r8]);
        }
        if (r7) {
          r7 = "lanBaseUrl";
          r2 = delete r4[r7];
        }
      }
      r8 = H.globalValue("Array");
      r7 = r8.isArray;
      r6 = r4.lanCandidates;
      r6 = Reflect.apply(r7, r8, [r6]);
      if (r6) {
        r7 = r4.lanCandidates;
        r6 = r7.filter;
        r5 = make22573(r5);
        r5 = Reflect.apply(r6, r7, [r5]);
        r7 = r5.length;
        r6 = r4.lanCandidates;
        r6 = r6.length;
        if (!(r7 === r6)) {
          r4.lanCandidates = r5;
        }
      }
      return r4;
    }, env);
  }

  // F10305 · parseSession
  function make10305(env) {
    return H.capture(function parseSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            if (r7) { block = 10; continue; }
            r2 = null;
            return r2;
          case 10:
            r6 = globalThis;
            r5 = H.globalValue("JSON");
            r4 = r5.parse;
            r8 = Reflect.apply(r4, r5, [r7]);
            if (!r8) { block = 2874; continue; }
            r4 = r8.token;
            if (!(typeof r4 === "string")) { block = 2874; continue; }
            r4 = r8.token;
            if (!r4) { block = 2874; continue; }
            r4 = r8.baseUrl;
            if (!(typeof r4 === "string")) { block = 2874; continue; }
            r5 = env;
            r7 = r5[48];
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r4 = r8.relayUrls;
            r4 = Reflect.apply(r9, r10, [r4]);
            if (r4) { block = 111; continue; }
            r4 = [];
            block = 117; continue;
          case 111:
            r4 = r8.relayUrls;
          case 117:
            r2 = void 0;
            r12 = Reflect.apply(r7, r2, [r4]);
            r13 = r12[0];
            r3 = null;
            if (!(r13 == r3)) { block = 161; continue; }
            r7 = r8.relayBaseUrl;
            r4 = "";
            if (!(typeof r7 === "string")) { block = 158; continue; }
            r4 = r8.relayBaseUrl;
          case 158:
            r13 = r4;
          case 161:
            r4 = r8.mode;
            r7 = "relay";
            r9 = "lan";
            r10 = r7;
            if (!(r4 === r9)) { block = 184; continue; }
            r10 = r9;
          case 184:
            r4 = {mode: null};
            r4.mode = r10;
            r10 = r8.channelMode;
            if (r10 === r9) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "direct";
            if (r11 === r10) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "wan";
            if (r11 === r10) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "ipv6";
            if (r11 === r10) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "tunnel";
            if (r11 === r10) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "p2p";
            if (r11 === r10) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "tcp";
            if (r11 === r10) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "cloudflare";
            if (r11 === r10) { block = 320; continue; }
            r11 = r8.channelMode;
            r10 = "custom";
            if (r11 === r10) { block = 320; continue; }
            r10 = {};
            block = 339; continue;
          case 320:
            r11 = {channelMode: null};
            r14 = r8.channelMode;
            r11.channelMode = r14;
            r10 = r11;
          case 339:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.customRouteUrl;
            if (!(typeof r10 === "string")) { block = 381; continue; }
            r11 = r8.customRouteUrl;
            r10 = r11.trim;
            r10 = Reflect.apply(r10, r11, []);
            if (r10) { block = 385; continue; }
          case 381:
            r10 = {};
            block = 413; continue;
          case 385:
            r11 = {customRouteUrl: null};
            r15 = r8.customRouteUrl;
            r14 = r15.trim;
            r14 = Reflect.apply(r14, r15, []);
            r11.customRouteUrl = r14;
            r10 = r11;
          case 413:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.baseUrl;
            H.own(r4, "baseUrl", r10);
            r10 = r8.lanBaseUrl;
            if (!(typeof r10 === "string")) { block = 457; continue; }
            r10 = r8.lanBaseUrl;
            if (r10) { block = 461; continue; }
          case 457:
            r10 = {};
            block = 480; continue;
          case 461:
            r11 = {lanBaseUrl: null};
            r14 = r8.lanBaseUrl;
            r11.lanBaseUrl = r14;
            r10 = r11;
          case 480:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.lanPinnedBaseUrl;
            if (!(typeof r10 === "string")) { block = 537; continue; }
            r14 = new RegExp("^https?:\\/\\/", "i");
            r11 = r14.test;
            r10 = r8.lanPinnedBaseUrl;
            r10 = Reflect.apply(r11, r14, [r10]);
            if (r10) { block = 541; continue; }
          case 537:
            r10 = {};
            block = 598; continue;
          case 541:
            r11 = {lanPinnedBaseUrl: null};
            r15 = r8.lanPinnedBaseUrl;
            r14 = r15.trim;
            r17 = Reflect.apply(r14, r15, []);
            r16 = r17.replace;
            r15 = "";
            r14 = new RegExp("\\/+$", "");
            r14 = Reflect.apply(r16, r17, [r14, r15]);
            r11.lanPinnedBaseUrl = r14;
            r10 = r11;
          case 598:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r14 = H.globalValue("Array");
            r11 = r14.isArray;
            r10 = r8.lanCandidates;
            r10 = Reflect.apply(r11, r14, [r10]);
            if (r10) { block = 637; continue; }
            r10 = {};
            block = 724; continue;
          case 637:
            r11 = {lanCandidates: null};
            r15 = r5[0];
            r14 = r5[1];
            r14 = r14[7];
            r14 = Reflect.apply(r15, r2, [r14]);
            r17 = r14.mergeAddressCandidates;
            r16 = r8.lanCandidates;
            r14 = r8.lanPinnedBaseUrl;
            r15 = [];
            r15[0] = r14;
            r14 = r8.lanBaseUrl;
            r15[1] = r14;
            r14 = r8.lanManualBaseUrl;
            r15[2] = r14;
            r14 = [];
            r14 = Reflect.apply(r17, r2, [r16, r14, r15]);
            r11.lanCandidates = r14;
            r10 = r11;
          case 724:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.ipv6BaseUrl;
            if (!(typeof r10 === "string")) { block = 757; continue; }
            r10 = r8.ipv6BaseUrl;
            if (r10) { block = 761; continue; }
          case 757:
            r10 = {};
            block = 780; continue;
          case 761:
            r11 = {ipv6BaseUrl: null};
            r14 = r8.ipv6BaseUrl;
            r11.ipv6BaseUrl = r14;
            r10 = r11;
          case 780:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.ipv6ManualBaseUrl;
            if (!(typeof r10 === "string")) { block = 837; continue; }
            r14 = new RegExp("^https?:\\/\\/", "i");
            r11 = r14.test;
            r10 = r8.ipv6ManualBaseUrl;
            r10 = Reflect.apply(r11, r14, [r10]);
            if (r10) { block = 841; continue; }
          case 837:
            r10 = {};
            block = 898; continue;
          case 841:
            r11 = {ipv6ManualBaseUrl: null};
            r15 = r8.ipv6ManualBaseUrl;
            r14 = r15.trim;
            r17 = Reflect.apply(r14, r15, []);
            r16 = r17.replace;
            r15 = "";
            r14 = new RegExp("\\/+$", "");
            r14 = Reflect.apply(r16, r17, [r14, r15]);
            r11.ipv6ManualBaseUrl = r14;
            r10 = r11;
          case 898:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.cloudflareBaseUrl;
            if (!(typeof r10 === "string")) { block = 955; continue; }
            r14 = new RegExp("^https?:\\/\\/", "i");
            r11 = r14.test;
            r10 = r8.cloudflareBaseUrl;
            r10 = Reflect.apply(r11, r14, [r10]);
            if (r10) { block = 959; continue; }
          case 955:
            r10 = {};
            block = 1016; continue;
          case 959:
            r11 = {cloudflareBaseUrl: null};
            r15 = r8.cloudflareBaseUrl;
            r14 = r15.trim;
            r17 = Reflect.apply(r14, r15, []);
            r16 = r17.replace;
            r15 = "";
            r14 = new RegExp("\\/+$", "");
            r14 = Reflect.apply(r16, r17, [r14, r15]);
            r11.cloudflareBaseUrl = r14;
            r10 = r11;
          case 1016:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r14 = H.globalValue("Array");
            r11 = r14.isArray;
            r10 = r8.ipv6Candidates;
            r10 = Reflect.apply(r11, r14, [r10]);
            if (r10) { block = 1055; continue; }
            r10 = {};
            block = 1132; continue;
          case 1055:
            r11 = {ipv6Candidates: null};
            r15 = r5[0];
            r14 = r5[1];
            r14 = r14[7];
            r14 = Reflect.apply(r15, r2, [r14]);
            r17 = r14.mergeAddressCandidates;
            r16 = r8.ipv6Candidates;
            r14 = r8.ipv6ManualBaseUrl;
            r15 = [];
            r15[0] = r14;
            r14 = r8.ipv6BaseUrl;
            r15[1] = r14;
            r14 = [];
            r14 = Reflect.apply(r17, r2, [r16, r14, r15]);
            r11.ipv6Candidates = r14;
            r10 = r11;
          case 1132:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            if (r13) { block = 1149; continue; }
            r10 = {};
            block = 1162; continue;
          case 1149:
            r11 = {relayBaseUrl: null};
            r11.relayBaseUrl = r13;
            r10 = r11;
          case 1162:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r12.length;
            if (r10) { block = 1184; continue; }
            r10 = {};
            block = 1197; continue;
          case 1184:
            r11 = {relayUrls: null};
            r11.relayUrls = r12;
            r10 = r11;
          case 1197:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r12 = H.globalValue("Array");
            r11 = r12.isArray;
            r10 = r8.relayConfiguredUrls;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 1236; continue; }
            r10 = {};
            block = 1283; continue;
          case 1236:
            r11 = {relayConfiguredUrls: null};
            r13 = r5[0];
            r12 = r5[1];
            r12 = r12[7];
            r12 = Reflect.apply(r13, r2, [r12]);
            r13 = r12.mergeAddressCandidates;
            r12 = r8.relayConfiguredUrls;
            r12 = Reflect.apply(r13, r2, [r12]);
            r11.relayConfiguredUrls = r12;
            r10 = r11;
          case 1283:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.connectedRelayUrl;
            if (r10 === r3) { block = 1413; continue; }
            r10 = r8.connectedRelayUrl;
            if (!(typeof r10 === "string")) { block = 1350; continue; }
            r12 = new RegExp("^https?:\\/\\/", "i");
            r11 = r12.test;
            r10 = r8.connectedRelayUrl;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 1354; continue; }
          case 1350:
            r10 = {};
            block = 1411; continue;
          case 1354:
            r11 = {connectedRelayUrl: null};
            r13 = r8.connectedRelayUrl;
            r12 = r13.trim;
            r15 = Reflect.apply(r12, r13, []);
            r14 = r15.replace;
            r13 = "";
            r12 = new RegExp("\\/+$", "");
            r12 = Reflect.apply(r14, r15, [r12, r13]);
            r11.connectedRelayUrl = r12;
            r10 = r11;
          case 1411:
            block = 1419; continue;
          case 1413:
            r10 = {connectedRelayUrl: null};
          case 1419:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.lanManualBaseUrl;
            if (!(typeof r10 === "string")) { block = 1476; continue; }
            r12 = new RegExp("^https?:\\/\\/", "i");
            r11 = r12.test;
            r10 = r8.lanManualBaseUrl;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 1480; continue; }
          case 1476:
            r10 = {};
            block = 1499; continue;
          case 1480:
            r11 = {lanManualBaseUrl: null};
            r12 = r8.lanManualBaseUrl;
            r11.lanManualBaseUrl = r12;
            r10 = r11;
          case 1499:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.tcpTarget;
            if (!(typeof r10 === "string")) { block = 1565; continue; }
            r12 = new RegExp("^(\\[[^\\]]+\\]|[^\\s/:]+):\\d+$", "");
            r11 = r12.test;
            r13 = r8.tcpTarget;
            r10 = r13.trim;
            r10 = Reflect.apply(r10, r13, []);
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 1569; continue; }
          case 1565:
            r10 = {};
            block = 1597; continue;
          case 1569:
            r11 = {tcpTarget: null};
            r13 = r8.tcpTarget;
            r12 = r13.trim;
            r12 = Reflect.apply(r12, r13, []);
            r11.tcpTarget = r12;
            r10 = r11;
          case 1597:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.pendingHostAddressPatch;
            r12 = void 0;
            if (!r10) { block = 1818; continue; }
            r12 = void 0;
            if (!(typeof r10 === "object")) { block = 1818; continue; }
            r11 = {};
            r13 = r10.preferredLanAddress;
            r1 = false;
            if (!(typeof r13 === "string")) { block = 1663; continue; }
            r13 = r10.preferredLanAddress;
            r11.preferredLanAddress = r13;
            r1 = true;
          case 1663:
            r13 = r10.manualLanUrl;
            if (!(typeof r13 === "string")) { block = 1691; continue; }
            r13 = r10.manualLanUrl;
            r11.manualLanUrl = r13;
            r1 = true;
          case 1691:
            r13 = r10.manualIpv6Url;
            if (!(typeof r13 === "string")) { block = 1719; continue; }
            r13 = r10.manualIpv6Url;
            r11.manualIpv6Url = r13;
            r1 = true;
          case 1719:
            r13 = r10.manualTcpUrl;
            if (!(typeof r13 === "string")) { block = 1747; continue; }
            r13 = r10.manualTcpUrl;
            r11.manualTcpUrl = r13;
            r1 = true;
          case 1747:
            r13 = r10.lanPort;
            r3 = r1;
            if (!(typeof r13 === "number")) { block = 1807; continue; }
            r15 = H.globalValue("Number");
            r14 = r15.isInteger;
            r13 = r10.lanPort;
            r13 = Reflect.apply(r14, r15, [r13]);
            r3 = r1;
            if (!r13) { block = 1807; continue; }
            r10 = r10.lanPort;
            r11.lanPort = r10;
            r3 = true;
          case 1807:
            r10 = void 0;
            if (!r3) { block = 1815; continue; }
            r10 = r11;
          case 1815:
            r12 = r10;
          case 1818:
            if (r12) { block = 1825; continue; }
            r10 = {};
            block = 1838; continue;
          case 1825:
            r11 = {pendingHostAddressPatch: null};
            r11.pendingHostAddressPatch = r12;
            r10 = r11;
          case 1838:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.relayHoldAddress;
            if (!(typeof r10 === "string")) { block = 1871; continue; }
            r10 = r8.relayHoldAddress;
            if (r10) { block = 1875; continue; }
          case 1871:
            r10 = {};
            block = 1894; continue;
          case 1875:
            r11 = {relayHoldAddress: null};
            r12 = r8.relayHoldAddress;
            r11.relayHoldAddress = r12;
            r10 = r11;
          case 1894:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.relayHoldUntil;
            if (!(typeof r10 === "number")) { block = 1943; continue; }
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r10 = r8.relayHoldUntil;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 1947; continue; }
          case 1943:
            r10 = {};
            block = 1966; continue;
          case 1947:
            r11 = {relayHoldUntil: null};
            r12 = r8.relayHoldUntil;
            r11.relayHoldUntil = r12;
            r10 = r11;
          case 1966:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.relayMigratedAt;
            if (!(typeof r10 === "number")) { block = 2015; continue; }
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r10 = r8.relayMigratedAt;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 2019; continue; }
          case 2015:
            r10 = {};
            block = 2038; continue;
          case 2019:
            r11 = {relayMigratedAt: null};
            r12 = r8.relayMigratedAt;
            r11.relayMigratedAt = r12;
            r10 = r11;
          case 2038:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r11 = H.globalValue("String");
            r10 = r8.instanceId;
            if (r10) { block = 2066; continue; }
            r10 = "";
          case 2066:
            r10 = Reflect.apply(r11, r2, [r10]);
            H.own(r4, "instanceId", r10);
            r10 = r8.token;
            H.own(r4, "token", r10);
            r11 = H.globalValue("String");
            r10 = r8.cookie;
            if (r10) { block = 2108; continue; }
            r10 = "";
          case 2108:
            r10 = Reflect.apply(r11, r2, [r10]);
            H.own(r4, "cookie", r10);
            r11 = r8.name;
            r10 = void 0;
            if (!(typeof r11 === "string")) { block = 2139; continue; }
            r10 = r8.name;
          case 2139:
            H.own(r4, "name", r10);
            r10 = r8.deviceId;
            if (!(typeof r10 === "string")) { block = 2166; continue; }
            r10 = r8.deviceId;
            if (r10) { block = 2170; continue; }
          case 2166:
            r10 = {};
            block = 2188; continue;
          case 2170:
            r11 = {deviceId: null};
            r12 = r8.deviceId;
            r11.deviceId = r12;
            r10 = r11;
          case 2188:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.deviceCredential;
            if (!(typeof r10 === "string")) { block = 2221; continue; }
            r10 = r8.deviceCredential;
            if (r10) { block = 2225; continue; }
          case 2221:
            r10 = {};
            block = 2244; continue;
          case 2225:
            r11 = {deviceCredential: null};
            r12 = r8.deviceCredential;
            r11.deviceCredential = r12;
            r10 = r11;
          case 2244:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.credentialExpiresAt;
            if (typeof r10 === "number") { block = 2272; continue; }
            r10 = {};
            block = 2291; continue;
          case 2272:
            r11 = {credentialExpiresAt: null};
            r12 = r8.credentialExpiresAt;
            r11.credentialExpiresAt = r12;
            r10 = r11;
          case 2291:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r11 = r5[0];
            r10 = r5[1];
            r10 = r10[8];
            r10 = Reflect.apply(r11, r2, [r10]);
            r11 = r10.sanitizePermissions;
            r10 = r8.permissions;
            r12 = Reflect.apply(r11, r2, [r10]);
            if (!(r12 === r2)) { block = 2343; continue; }
            r10 = {};
            block = 2356; continue;
          case 2343:
            r11 = {permissions: null};
            r11.permissions = r12;
            r10 = r11;
          case 2356:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.proto;
            r0 = 2;
            if (!(r10 === r0)) { block = 2449; continue; }
            r10 = r8.deviceKey;
            if (!(typeof r10 === "string")) { block = 2449; continue; }
            r10 = r8.deviceKey;
            if (!r10) { block = 2449; continue; }
            r10 = r8.keyId;
            if (!(typeof r10 === "string")) { block = 2449; continue; }
            r12 = new RegExp("^[0-9a-f]{16}$", "");
            r11 = r12.test;
            r10 = r8.keyId;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 2461; continue; }
          case 2449:
            r10 = {proto: 1};
            block = 2550; continue;
          case 2461:
            r11 = {proto: 2, deviceKey: null, keyId: null};
            r12 = r8.deviceKey;
            r11.deviceKey = r12;
            r12 = r8.keyId;
            r11.keyId = r12;
            r12 = r8.historyKey;
            if (!(typeof r12 === "string")) { block = 2514; continue; }
            r12 = r8.historyKey;
            if (r12) { block = 2518; continue; }
          case 2514:
            r12 = {};
            block = 2537; continue;
          case 2518:
            r13 = {historyKey: null};
            r14 = r8.historyKey;
            r13.historyKey = r14;
            r12 = r13;
          case 2537:
            r20 = r11;
            r19 = r12;
            r12 = H.spread(r20, r19);
            r10 = r11;
          case 2550:
            r20 = r4;
            r19 = r10;
            r10 = H.spread(r20, r19);
            r10 = r8.clockSkewMs;
            if (!(typeof r10 === "number")) { block = 2599; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r6 = r8.clockSkewMs;
            r6 = Reflect.apply(r10, r11, [r6]);
            if (r6) { block = 2603; continue; }
          case 2599:
            r6 = {};
            block = 2622; continue;
          case 2603:
            r10 = {clockSkewMs: null};
            r11 = r8.clockSkewMs;
            r10.clockSkewMs = r11;
            r6 = r10;
          case 2622:
            r20 = r4;
            r19 = r6;
            r6 = H.spread(r20, r19);
            r6 = r8.connectionChannel;
            if (r6 === r9) { block = 2740; continue; }
            r9 = r8.connectionChannel;
            r6 = "ipv6";
            if (r9 === r6) { block = 2740; continue; }
            r6 = r8.connectionChannel;
            if (r6 === r7) { block = 2740; continue; }
            r7 = r8.connectionChannel;
            r6 = "tunnel";
            if (r7 === r6) { block = 2740; continue; }
            r7 = r8.connectionChannel;
            r6 = "p2p";
            if (r7 === r6) { block = 2740; continue; }
            r7 = r8.connectionChannel;
            r6 = "cloudflare";
            if (r7 === r6) { block = 2740; continue; }
            r7 = r8.connectionChannel;
            r6 = "custom";
            if (r7 === r6) { block = 2740; continue; }
            r7 = r8.connectionChannel;
            r6 = "unknown";
            if (r7 === r6) { block = 2740; continue; }
            r6 = {};
            block = 2759; continue;
          case 2740:
            r7 = {connectionChannel: null};
            r9 = r8.connectionChannel;
            r7.connectionChannel = r9;
            r6 = r7;
          case 2759:
            r20 = r4;
            r19 = r6;
            r6 = H.spread(r20, r19);
            r6 = r8.connectionCheckedAt;
            if (typeof r6 === "number") { block = 2787; continue; }
            r6 = {};
            block = 2806; continue;
          case 2787:
            r7 = {connectionCheckedAt: null};
            r9 = r8.connectionCheckedAt;
            r7.connectionCheckedAt = r9;
            r6 = r7;
          case 2806:
            r20 = r4;
            r19 = r6;
            r6 = H.spread(r20, r19);
            r6 = r8.connectionLatencyMs;
            if (typeof r6 === "number") { block = 2834; continue; }
            r6 = {};
            block = 2853; continue;
          case 2834:
            r7 = {connectionLatencyMs: null};
            r8 = r8.connectionLatencyMs;
            r7.connectionLatencyMs = r8;
            r6 = r7;
          case 2853:
            r20 = r4;
            r19 = r6;
            r6 = H.spread(r20, r19);
            r5 = r5[49];
            r5 = Reflect.apply(r5, r2, [r4]);
            return pilotRoutes.normalize(r4);
          case 2874:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F10306 · aggregateInvalidIds
  function make10306(env) {
    return H.capture(function aggregateInvalidIds() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[52];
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

  // F10307 · _aggregateInvalidIds
  function make10307(env) {
    return H.capture(function _aggregateInvalidIds() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22574(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[52] = r2;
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

  // F10308 · setAggregateInvalidIds
  function make10308(env) {
    return H.capture(function setAggregateInvalidIds(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[54];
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

  // F10309 · _setAggregateInvalidIds
  function make10309(env) {
    return H.capture(function _setAggregateInvalidIds() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22575(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[54] = r2;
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

  // F10310 · clearInvalidId
  function make10310(env) {
    return H.capture(function clearInvalidId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[56];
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

  // F10311 · _clearInvalidId
  function make10311(env) {
    return H.capture(function _clearInvalidId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22576(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[56] = r2;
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

  // F10312 · migrateDevices
  function make10312(env) {
    return H.capture(function migrateDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[58];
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

  // F10313 · _migrateDevices
  function make10313(env) {
    return H.capture(function _migrateDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22577(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[58] = r2;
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

  // F10314 · recoverDeviceDirectory
  function make10314(env) {
    return H.capture(function recoverDeviceDirectory(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[60];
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

  // F10315 · _recoverDeviceDirectory
  function make10315(env) {
    return H.capture(function _recoverDeviceDirectory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22578(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[60] = r2;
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

  // F10316 · readDevicesFromKeystore
  function make10316(env) {
    return H.capture(function readDevicesFromKeystore(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[62];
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

  // F10317 · _readDevicesFromKeystore
  function make10317(env) {
    return H.capture(function _readDevicesFromKeystore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22579(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[62] = r2;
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

  // F10318 · readDevices
  function make10318(env) {
    return H.capture(function readDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[64];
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

  // F10319 · _readDevices
  function make10319(env) {
    return H.capture(function _readDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22580(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[64] = r2;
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

  // F10320 · durableSessionKey
  function make10320(env) {
    return H.capture(function durableSessionKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              if (r1) { block = 12; continue; }
              r0 = "";
              return r0;
            case 12:
              handler = -1;
              r0 = env;
              r2 = {};
              r7 = r2;
              r6 = r1;
              r1 = H.spread(r7, r6);
              r0 = r0[65];
              r3 = r0;
              r1 = H.begin(r3);
              r0 = void 0;
            case 39:
              handler = -1;
              r4 = r3;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r0) { block = 67; continue; }
              handler = 60;
              r4 = delete r2[r4];
              block = 39; continue;
            case 60:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 67:
              handler = -1;
              r1 = r2.connectionChannel;
              r0 = "unknown";
              if (!(r1 === r0)) { block = 90; continue; }
              r0 = "connectionChannel";
              r0 = delete r2[r0];
            case 90:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.stringify;
              r0 = Reflect.apply(r0, r1, [r2]);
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

  // F10321 · writeDeviceFallback
  function make10321(env) {
    return H.capture(function writeDeviceFallback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[69];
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

  // F10322 · _writeDeviceFallback
  function make10322(env) {
    return H.capture(function _writeDeviceFallback() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22581(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[69] = r2;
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

  // F10323 · readDeviceFallback
  function make10323(env) {
    return H.capture(function readDeviceFallback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[71];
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

  // F10324 · _readDeviceFallback
  function make10324(env) {
    return H.capture(function _readDeviceFallback() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22582(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[71] = r2;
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

  // F10325 · readCachedDevices
  function make10325(env) {
    return H.capture(function readCachedDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[72];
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

  // F10326 · _readCachedDevices
  function make10326(env) {
    return H.capture(function _readCachedDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22583(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[72] = r2;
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

  // F10327 · isKeychainUnavailable
  function make10327(env) {
    return H.capture(function isKeychainUnavailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[74];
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

  // F10328 · _isKeychainUnavailable
  function make10328(env) {
    return H.capture(function _isKeychainUnavailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22584(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[74] = r2;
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

  // F10329 · markKeychainUnavailable
  function make10329(env) {
    return H.capture(function markKeychainUnavailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[76];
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

  // F10330 · _markKeychainUnavailable
  function make10330(env) {
    return H.capture(function _markKeychainUnavailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22585(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[76] = r2;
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

  // F10331 · clearKeychainUnavailable
  function make10331(env) {
    return H.capture(function clearKeychainUnavailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[78];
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

  // F10332 · _clearKeychainUnavailable
  function make10332(env) {
    return H.capture(function _clearKeychainUnavailable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22586(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[78] = r2;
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

  // F10333 · readTombstones
  function make10333(env) {
    return H.capture(function readTombstones() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[80];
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

  // F10334 · _readTombstones
  function make10334(env) {
    return H.capture(function _readTombstones() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22587(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[80] = r2;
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

  // F10335 · writeTombstones
  function make10335(env) {
    return H.capture(function writeTombstones(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[82];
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

  // F10336 · _writeTombstones
  function make10336(env) {
    return H.capture(function _writeTombstones() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22588(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[82] = r2;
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

  // F10337 · markDeviceDeleted
  function make10337(env) {
    return H.capture(function markDeviceDeleted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[84];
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

  // F10338 · _markDeviceDeleted
  function make10338(env) {
    return H.capture(function _markDeviceDeleted() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22589(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[84] = r2;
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

  // F10339 · clearDeviceDeleted
  function make10339(env) {
    return H.capture(function clearDeviceDeleted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[86];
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

  // F10340 · _clearDeviceDeleted
  function make10340(env) {
    return H.capture(function _clearDeviceDeleted() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22590(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[86] = r2;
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

  // F10341 · probeKeychainAvailability
  function make10341(env) {
    return H.capture(function probeKeychainAvailability() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[87];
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

  // F10342 · _probeKeychainAvailability
  function make10342(env) {
    return H.capture(function _probeKeychainAvailability() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22591(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[87] = r2;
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

  // F10343 · writeDeviceCredential
  function make10343(env) {
    return H.capture(function writeDeviceCredential(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[89];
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

  // F10344 · _writeDeviceCredential
  function make10344(env) {
    return H.capture(function _writeDeviceCredential() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22592(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[89] = r2;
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

  // F10345 · writeDevices
  function make10345(env) {
    return H.capture(function writeDevices(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[91];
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

  // F10346 · _writeDevices
  function make10346(env) {
    return H.capture(function _writeDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22593(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[91] = r2;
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

  // F10347 · loadDevicesWithStatus
  function make10347(env) {
    return H.capture(function loadDevicesWithStatus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[93];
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

  // F10348 · _loadDevicesWithStatus
  function make10348(env) {
    return H.capture(function _loadDevicesWithStatus() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22594(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[93] = r2;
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

  // F10349 · earliestPairedAt
  function make10349(env) {
    return H.capture(function earliestPairedAt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r7 = void 0;
              r5 = null;
              r0 = null;
              r4 = arg1;
              r2 = H.begin(r4);
              r3 = 0;
              r1 = globalThis;
            case 18:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r6) { block = 109; continue; }
              handler = 102;
              r8 = r8.addedAt;
              r7 = r8;
              if (!(typeof r8 === "number")) { block = 100; continue; }
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (!r8) { block = 100; continue; }
              r8 = r7;
              if (r8 <= r3) { block = 100; continue; }
              r8 = r0;
              if (r8 === r5) { block = 95; continue; }
              r9 = r7;
              r8 = r0;
              if (!(r9 < r8)) { block = 98; continue; }
            case 95:
              handler = 102;
              r0 = r7;
            case 98:
              handler = 102;
              block = 18; continue;
            case 100:
              handler = 102;
              block = 18; continue;
            case 102:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 109:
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

  // F10350 · loadDevices
  function make10350(env) {
    return H.capture(function loadDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[95];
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

  // F10351 · _loadDevices
  function make10351(env) {
    return H.capture(function _loadDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22595(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[95] = r2;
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

  // F10352 · getActiveDeviceId
  function make10352(env) {
    return H.capture(function getActiveDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[97];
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

  // F10353 · _getActiveDeviceId
  function make10353(env) {
    return H.capture(function _getActiveDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22596(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[97] = r2;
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

  // F10354 · setActiveDeviceId
  function make10354(env) {
    return H.capture(function setActiveDeviceId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[99];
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

  // F10355 · _setActiveDeviceId
  function make10355(env) {
    return H.capture(function _setActiveDeviceId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22597(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[99] = r2;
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

  // F10356 · isOnboarded
  function make10356(env) {
    return H.capture(function isOnboarded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[100];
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

  // F10357 · _isOnboarded
  function make10357(env) {
    return H.capture(function _isOnboarded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22598(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[100] = r2;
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

  // F10358 · markOnboarded
  function make10358(env) {
    return H.capture(function markOnboarded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[101];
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

  // F10359 · _markOnboarded
  function make10359(env) {
    return H.capture(function _markOnboarded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22599(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[101] = r2;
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

  // F10360 · hasSeenSwipeHint
  function make10360(env) {
    return H.capture(function hasSeenSwipeHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[102];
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

  // F10361 · _hasSeenSwipeHint
  function make10361(env) {
    return H.capture(function _hasSeenSwipeHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22600(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[102] = r2;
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

  // F10362 · markSwipeHintSeen
  function make10362(env) {
    return H.capture(function markSwipeHintSeen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[103];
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

  // F10363 · _markSwipeHintSeen
  function make10363(env) {
    return H.capture(function _markSwipeHintSeen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22601(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[103] = r2;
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

  // F10364 · hasKnownDeviceIds
  function make10364(env) {
    return H.capture(function hasKnownDeviceIds() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[105];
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

  // F10365 · _hasKnownDeviceIds
  function make10365(env) {
    return H.capture(function _hasKnownDeviceIds() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22602(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[105] = r2;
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

  // F10366 · saveDevice
  function make10366(env) {
    return H.capture(function saveDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[107];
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

  // F10367 · _saveDevice
  function make10367(env) {
    return H.capture(function _saveDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22603(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[107] = r2;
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

  // F10368 · saveSession
  function make10368(env) {
    return H.capture(function saveSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[108];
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

  // F10369 · _saveSession
  function make10369(env) {
    return H.capture(function _saveSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22604(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[108] = r2;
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

  // F10370 · removeDevice
  function make10370(env) {
    return H.capture(function removeDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[109];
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

  // F10371 · _removeDevice
  function make10371(env) {
    return H.capture(function _removeDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22605(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[109] = r2;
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

  // F10372 · resetDeviceCredentials
  function make10372(env) {
    return H.capture(function resetDeviceCredentials() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[110];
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

  // F10373 · _resetDeviceCredentials
  function make10373(env) {
    return H.capture(function _resetDeviceCredentials() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22606(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[110] = r2;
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

  // F10374 · noteDeviceUsed
  function make10374(env) {
    return H.capture(function noteDeviceUsed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      if (!(r5)) {
        r1 = void 0;
        return r1;
      }
      r3 = env;
      r4 = globalThis;
      r6 = H.globalValue("Date");
      r4 = r6.now;
      r6 = Reflect.apply(r4, r6, []);
      r2[1] = r6;
      r7 = r3[112];
      r4 = r7.get;
      r4 = Reflect.apply(r4, r7, [r5]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r4 = r6 - r4;
      r1 = r3[111];
      if (!(r4 < r1)) {
        r4 = r7.set;
        r4 = Reflect.apply(r4, r7, [r5, r6]);
        r4 = r3[113];
        r3 = {lastUsedAt: null};
        r3.lastUsedAt = r6;
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r5, r3]);
        r3 = r4.catch;
        r2 = make22607(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F10375 · updateDevice
  function make10375(env) {
    return H.capture(function updateDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[114];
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

  // F10376 · _updateDevice
  function make10376(env) {
    return H.capture(function _updateDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22608(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[114] = r2;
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

  // F10377 · getDeviceHistoryKey
  function make10377(env) {
    return H.capture(function getDeviceHistoryKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[115];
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

  // F10378 · _getDeviceHistoryKey
  function make10378(env) {
    return H.capture(function _getDeviceHistoryKey() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22609(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[115] = r2;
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

  // F10379 · saveDeviceHistoryKey
  function make10379(env) {
    return H.capture(function saveDeviceHistoryKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[116];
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

  // F10380 · _saveDeviceHistoryKey
  function make10380(env) {
    return H.capture(function _saveDeviceHistoryKey() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22610(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[116] = r2;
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

  // F10381 · reorderDevices
  function make10381(env) {
    return H.capture(function reorderDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[118];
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

  // F10382 · _reorderDevices
  function make10382(env) {
    return H.capture(function _reorderDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22611(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[118] = r2;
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

  // F10383 · lanBaseUrl
  function make10383(env) {
    return H.capture(function lanBaseUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r0 = r5.includes;
      r4 = ":";
      r0 = Reflect.apply(r0, r5, [r4]);
      r3 = r5;
      if (r0) {
        r0 = globalThis;
        r0 = H.globalValue("HermesInternal");
        r2 = r0.concat;
        r1 = "]";
        r0 = "[";
        r3 = Reflect.apply(r2, r0, [r5, r1]);
      }
      r2 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r1 = r0.concat;
      r0 = "http://";
      r0 = Reflect.apply(r1, r0, [r3, r4, r2]);
      return r0;
    }, env);
  }

  // F22557
  function make22557(env) {
    return H.capture(function fn22557() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31684(scope));
    }, env);
  }

  // F22558
  function make22558(env) {
    return H.capture(function fn22558(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = arg1;
      if (!(r2)) {
        r0 = null;
        r1[26] = r0;
        r0 = void 0;
        return r0;
      }
      r1[24] = r2;
      r0 = true;
      r1[25] = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22559
  function make22559(env) {
    return H.capture(function fn22559(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31685(scope));
    }, env);
  }

  // F22560
  function make22560(env) {
    return H.capture(function fn22560(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31686(scope));
    }, env);
  }

  // F22561
  function make22561(env) {
    return H.capture(function fn22561() {
      return void 0;
    }, env);
  }

  // F22562
  function make22562(env) {
    return H.capture(function fn22562() {
      return void 0;
    }, env);
  }

  // F22563
  function make22563(env) {
    return H.capture(function fn22563(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make31687(scope));
    }, env);
  }

  // F22564
  function make22564(env) {
    return H.capture(function fn22564(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31688(scope));
    }, env);
  }

  // F22565 · norm
  function make22565(env) {
    return H.capture(function norm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F22566
  function make22566(env) {
    return H.capture(function fn22566() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31689(scope));
    }, env);
  }

  // F22567 · norm
  function make22567(env) {
    return H.capture(function norm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F22568
  function make22568(env) {
    return H.capture(function fn22568(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F22569
  function make22569(env) {
    return H.capture(function fn22569(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_replace = value.replace;
      const value2 = new RegExp("\\/+$", "");
      return Reflect.apply(get_replace, value, [value2, ""]);
    }, env);
  }

  // F22570
  function make22570(env) {
    return H.capture(function fn22570(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F22571 · isRelay
  function make22571(env) {
    return H.capture(function isRelay(arg1) {
    }, env);
  }

  // F22572 · wrongInLan
  function make22572(env) {
    return H.capture(function wrongInLan(arg1) {
    }, env);
  }

  // F22573
  function make22573(env) {
    return H.capture(function fn22573(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r2 = r4[3];
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r2 = r4[2];
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r6 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("String");
      r1 = null;
      r2 = r6;
      if (!(!(r6 == r1))) {
        r2 = "";
      }
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r2]);
      r2 = r5.trim;
      r7 = Reflect.apply(r2, r5, []);
      r5 = r7.replace;
      r8 = "";
      r2 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r5, r7, [r2, r8]);
      r5 = r4[0];
      r2 = r5.has;
      r2 = Reflect.apply(r2, r5, [r7]);
      if (!(r2)) {
        r5 = r4[1];
        r4 = r5.has;
        r3 = H.globalValue("String");
        if (!(!(r6 == r1))) {
          r6 = r8;
        }
        r6 = Reflect.apply(r3, r0, [r6]);
        r3 = r6.trim;
        r7 = Reflect.apply(r3, r6, []);
        r6 = r7.replace;
        r3 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r6, r7, [r3, r8]);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      r0 = !r2;
      return r0;
    }, env);
  }

  // F22574
  function make22574(env) {
    return H.capture(function fn22574() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make31690(scope));
    }, env);
  }

  // F22575
  function make22575(env) {
    return H.capture(function fn22575(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31691(scope));
    }, env);
  }

  // F22576
  function make22576(env) {
    return H.capture(function fn22576(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31692(scope));
    }, env);
  }

  // F22577
  function make22577(env) {
    return H.capture(function fn22577(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      const value3 = H.generator(make31693(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F22578
  function make22578(env) {
    return H.capture(function fn22578(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[12] = 0;
      scope[13] = 0;
      scope[11] = 0;
      const value2 = H.generator(make31694(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22579
  function make22579(env) {
    return H.capture(function fn22579(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[18] = 0;
      scope[19] = 0;
      scope[16] = 0;
      const value2 = H.generator(make31695(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F22580
  function make22580(env) {
    return H.capture(function fn22580(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31696(scope));
    }, env);
  }

  // F22581
  function make22581(env) {
    return H.capture(function fn22581(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31697(scope));
    }, env);
  }

  // F22582
  function make22582(env) {
    return H.capture(function fn22582(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31698(scope));
    }, env);
  }

  // F22583
  function make22583(env) {
    return H.capture(function fn22583() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31699(scope));
    }, env);
  }

  // F22584
  function make22584(env) {
    return H.capture(function fn22584() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31700(scope));
    }, env);
  }

  // F22585
  function make22585(env) {
    return H.capture(function fn22585() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31701(scope));
    }, env);
  }

  // F22586
  function make22586(env) {
    return H.capture(function fn22586() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31702(scope));
    }, env);
  }

  // F22587
  function make22587(env) {
    return H.capture(function fn22587() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[8] = 0;
      scope[7] = 0;
      return H.generator(make31703(scope));
    }, env);
  }

  // F22588
  function make22588(env) {
    return H.capture(function fn22588(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31704(scope));
    }, env);
  }

  // F22589
  function make22589(env) {
    return H.capture(function fn22589(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31705(scope));
    }, env);
  }

  // F22590
  function make22590(env) {
    return H.capture(function fn22590(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31706(scope));
    }, env);
  }

  // F22591
  function make22591(env) {
    return H.capture(function fn22591() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31707(scope));
    }, env);
  }

  // F22592
  function make22592(env) {
    return H.capture(function fn22592(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31708(scope));
    }, env);
  }

  // F22593
  function make22593(env) {
    return H.capture(function fn22593(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[15] = 0;
      scope[16] = 0;
      scope[13] = 0;
      return H.generator(make31709(scope));
    }, env);
  }

  // F22594
  function make22594(env) {
    return H.capture(function fn22594(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31710(scope));
    }, env);
  }

  // F22595
  function make22595(env) {
    return H.capture(function fn22595() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31711(scope));
    }, env);
  }

  // F22596
  function make22596(env) {
    return H.capture(function fn22596() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31712(scope));
    }, env);
  }

  // F22597
  function make22597(env) {
    return H.capture(function fn22597(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31713(scope));
    }, env);
  }

  // F22598
  function make22598(env) {
    return H.capture(function fn22598() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31714(scope));
    }, env);
  }

  // F22599
  function make22599(env) {
    return H.capture(function fn22599() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31715(scope));
    }, env);
  }

  // F22600
  function make22600(env) {
    return H.capture(function fn22600() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31716(scope));
    }, env);
  }

  // F22601
  function make22601(env) {
    return H.capture(function fn22601() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31717(scope));
    }, env);
  }

  // F22602
  function make22602(env) {
    return H.capture(function fn22602() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31718(scope));
    }, env);
  }

  // F22603
  function make22603(env) {
    return H.capture(function fn22603(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31719(scope));
    }, env);
  }

  // F22604
  function make22604(env) {
    return H.capture(function fn22604(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31720(scope));
    }, env);
  }

  // F22605
  function make22605(env) {
    return H.capture(function fn22605(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31721(scope));
    }, env);
  }

  // F22606
  function make22606(env) {
    return H.capture(function fn22606() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31722(scope));
    }, env);
  }

  // F22607
  function make22607(env) {
    return H.capture(function fn22607() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[112];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[1];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22608
  function make22608(env) {
    return H.capture(function fn22608(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31723(scope));
    }, env);
  }

  // F22609
  function make22609(env) {
    return H.capture(function fn22609(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31724(scope));
    }, env);
  }

  // F22610
  function make22610(env) {
    return H.capture(function fn22610(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make31725(scope));
    }, env);
  }

  // F22611
  function make22611(env) {
    return H.capture(function fn22611(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31726(scope));
    }, env);
  }

  // F31684 · ?anon_0_
  function make31684(env) {
    return H.capture(function fn31684() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 520; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 486; continue; }
            case 51:
              handler = 458;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 349; continue; }
              if (r5 === r6) { block = 330; continue; }
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 298; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r12 = r6[0];
              if (r12) { block = 130; continue; }
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r13 = {};
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 130:
              handler = 458;
              r14 = H.globalValue("JSON");
              r13 = r14.parse;
              r12 = r6[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              r6[1] = r12;
              r6 = r6[1];
              if (!r6) { block = 279; continue; }
              r6 = r1[0];
              r12 = r6[1];
              if (!(typeof r12 === "object")) { block = 279; continue; }
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r6 = r6[1];
              r6 = Reflect.apply(r12, r13, [r6]);
              if (r6) { block = 279; continue; }
              r6 = r1[0];
              r13 = H.globalValue("Object");
              r12 = r13.fromEntries;
              r15 = H.globalValue("Object");
              r14 = r15.entries;
              r6 = r6[1];
              r15 = Reflect.apply(r14, r15, [r6]);
              r14 = r15.filter;
              r6 = make36490(r9);
              r6 = Reflect.apply(r14, r15, [r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 279:
              handler = 458;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 298:
              handler = 458;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 321:
              handler = 458;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 330:
              handler = 458;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 349:
              handler = 458;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 430; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r6[1] = r9;
              r1[2] = r5;
              r6 = r10[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[17];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 430:
              handler = 458;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 449:
              handler = 458;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 458:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 477; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 477:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 486:
              handler = -1;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 506; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 506:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 518:
              handler = -1;
              throw r0;
            case 520:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31685 · ?anon_0_
  function make31685(env) {
    return H.capture(function fn31685(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 312; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 275; continue; }
              handler = 264;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 130; continue; }
              r5 = 1;
              if (r3 === r5) { block = 121; continue; }
              if (r3 === r4) { block = 102; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5 = r5[0];
              r7[24] = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 102:
              handler = 264;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 121:
              handler = 264;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 130:
              handler = 264;
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r12 = r1[0];
              r8[0] = r12;
              r8 = r7[3];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[17];
              r7 = globalThis;
              r11 = H.globalValue("JSON");
              r7 = r11.stringify;
              r7 = Reflect.apply(r7, r11, [r12]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 236:
              handler = 264;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 264;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 264:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 275:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 298; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 298:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 310:
              handler = -1;
              throw r0;
            case 312:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31686 · ?anon_0_
  function make31686(env) {
    return H.capture(function fn31686(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 380; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 343; continue; }
              handler = 332;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 222; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 332;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 332;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 332;
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 194; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[36];
              r8 = r8[2];
              r10 = r8.default;
              r8 = void 0;
              r7 = make36491(r7);
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = Reflect.apply(r9, r8, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 194:
              handler = 332;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 213:
              handler = 332;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 222:
              handler = 332;
              r5 = 1;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(r7);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = r7[29];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 304:
              handler = 332;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 323:
              handler = 332;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 332:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 343:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 366; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 366:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 378:
              handler = -1;
              throw r0;
            case 380:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31687 · ?anon_0_
  function make31687(env) {
    return H.capture(function fn31687(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 362; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = false;
              if (r11 === r7) { block = 328; continue; }
            case 49:
              handler = 293;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[2];
              if (r10 === r11) { block = 191; continue; }
              if (r5 === r11) { block = 154; continue; }
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 122; continue; }
              r11 = r1[1];
              H.own(r11, "credentials", r0);
              H.own(r11, "failed", r8);
              r1[4] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = r1[1];
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 122:
              handler = 293;
              r1[4] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 145:
              handler = 293;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 154:
              handler = 293;
              r6 = r1[3];
              r1[4] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {credentials: false, failed: true};
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 191:
              handler = 293;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 265; continue; }
              r14 = r1[0];
              r1[4] = r5;
              r11 = {};
              r1[1] = r11;
              r13 = r9[4];
              r12 = r13.getGenericPassword;
              r11 = {service: null};
              r11.service = r14;
              r12 = Reflect.apply(r12, r13, [r11]);
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 265:
              handler = 293;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 284:
              handler = 293;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 293:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[3] = r11;
              r11 = r1[4];
              if (r10 === r11) { block = 319; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 319:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 328:
              handler = -1;
              if (r3 === r5) { block = 360; continue; }
              if (r3 === r4) { block = 348; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 348:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 360:
              handler = -1;
              throw r0;
            case 362:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F31688 · ?anon_0_
  function make31688(env) {
    return H.capture(function fn31688(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 479; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = globalThis;
              r10 = void 0;
              r9 = "device";
              r8 = env.p;
              if (r13 === r7) { block = 445; continue; }
            case 55:
              handler = 410;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 147; continue; }
              if (r5 === r13) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 88; continue; }
              r1[6] = r12;
              block = 201; continue;
            case 88:
              handler = 410;
              r1[6] = r12;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 118:
              handler = 410;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 127:
              handler = 410;
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r14 = r1[1];
              H.close(r14, true);
              throw r13;
            case 147:
              handler = 410;
              if (r3 === r5) { block = 401; continue; }
              if (r3 === r4) { block = 382; continue; }
              r1[4] = r8;
              r14 = H.scope(null);
              r1[3] = r14;
              r13 = r1[0];
              r14[0] = r10;
              r1[2] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[2] = r14;
              r1[1] = r13;
            case 201:
              handler = 410;
              r13 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r13 = step.value; } else { r14 = r13 = void 0; };
              r1[1] = r14;
              if (r14 === r10) { block = 363; continue; }
              r17 = r1[3];
              r18 = r1[4];
              r1[6] = r5;
              r17[0] = r13;
              r16 = r18[4];
              r15 = r16.setGenericPassword;
              r19 = H.globalValue("JSON");
              r14 = r19.stringify;
              r13 = r17[0];
              r14 = Reflect.apply(r14, r19, [r13]);
              r13 = {service: null, accessible: null};
              r18 = r18[37];
              r17 = r17[0];
              r17 = r17.deviceId;
              r17 = Reflect.apply(r18, r10, [r17]);
              r13.service = r17;
              r17 = r16.ACCESSIBLE;
              r17 = r17.WHEN_UNLOCKED_THIS_DEVICE_ONLY;
              r13.accessible = r17;
              r15 = Reflect.apply(r15, r16, [r9, r14, r13]);
              r14 = r15.catch;
              r13 = make36492(r10);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 363:
              handler = 410;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 382:
              handler = 410;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 401:
              handler = 410;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 410:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 436; continue; }
              r1[7] = r5;
              block = 55; continue;
            case 436:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 445:
              handler = -1;
              if (r3 === r5) { block = 477; continue; }
              if (r3 === r4) { block = 465; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 465:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 477:
              handler = -1;
              throw r0;
            case 479:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31689 · ?anon_0_
  function make31689(env) {
    return H.capture(function fn31689() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 472; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 435; continue; }
              handler = 424;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 307; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[0];
              r8 = r7[1];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 101:
              handler = 424;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 424;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 129:
              handler = 424;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 279; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r8 = r7[0];
              if (!r8) { block = 174; continue; }
              r8 = r7[0];
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              if (r7) { block = 252; continue; }
            case 174:
              handler = 424;
              r7 = r1[0];
              r8 = r1[1];
              r10 = r8[46];
              r9 = void 0;
              r9 = Reflect.apply(r10, r9, []);
              r7[1] = r9;
              r9 = r8[3];
              r10 = r9.default;
              r9 = r10.setItem;
              r8 = r8[7];
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 252:
              handler = 424;
              r5 = r1[0];
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 279:
              handler = 424;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 298:
              handler = 424;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 307:
              handler = 424;
              r5 = 1;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r8 = r7[3];
              r9 = r8.default;
              r8 = r9.getItem;
              r7 = r7[7];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 396:
              handler = 424;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 415:
              handler = 424;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 424:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 435:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 458; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 458:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 470:
              handler = -1;
              throw r0;
            case 472:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31690 · ?anon_0_
  function make31690(env) {
    return H.capture(function fn31690() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 425; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 388; continue; }
              handler = 377;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 264; continue; }
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r5 = r7[0];
              if (r5) { block = 97; continue; }
              r5 = [];
              block = 119; continue;
            case 97:
              handler = 377;
              r8 = globalThis;
              r9 = H.globalValue("JSON");
              r8 = r9.parse;
              r7 = r7[0];
              r5 = Reflect.apply(r8, r9, [r7]);
            case 119:
              handler = 377;
              r7 = r1[0];
              r7[1] = r5;
              r5 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              if (!r7) { block = 207; continue; }
              r7 = r1[0];
              r9 = r7[1];
              r8 = r9.some;
              r7 = void 0;
              r7 = make36493(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 207; continue; }
              r7 = r1[0];
              r8 = r7[1];
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 207:
              handler = 377;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r10 = "invalid-aggregate-state";
              r11 = r7;
              r5 = Reflect.construct(r8, [r10]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 236:
              handler = 377;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 377;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 264:
              handler = 377;
              r5 = 1;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 349; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r8 = r7[3];
              r9 = r8.default;
              r8 = r9.getItem;
              r7 = r7[10];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 349:
              handler = 377;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 368:
              handler = 377;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 377:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 388:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 411; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 411:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 423:
              handler = -1;
              throw r0;
            case 425:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31691 · ?anon_0_
  function make31691(env) {
    return H.capture(function fn31691(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 390; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 353; continue; }
              handler = 342;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r14 = 0;
              if (r14 === r7) { block = 154; continue; }
              r5 = 1;
              if (r5 === r7) { block = 99; continue; }
              if (r3 === r5) { block = 90; continue; }
              if (!(r3 === r4)) { block = 107; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 90:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 99:
              handler = 342;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 107:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 126:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 154:
              handler = 342;
              r5 = 1;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r7 = env.p;
              r13 = r1[0];
              r8 = r13.length;
              r9 = r7[3];
              r10 = r9.default;
              if (r8) { block = 237; continue; }
              r9 = r10.removeItem;
              r8 = r7[10];
              r9 = Reflect.apply(r9, r10, [r8]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 237:
              handler = 342;
              r9 = r10.setItem;
              r8 = r7[10];
              r7 = globalThis;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r7 = [];
              r17 = r7;
              r16 = r13;
              r15 = 0;
              r13 = H.append(r17, r16, r15);
              r7 = Reflect.apply(r11, r12, [r7]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 314:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 333:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 342:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 353:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 376; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 376:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 388:
              handler = -1;
              throw r0;
            case 390:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31692 · ?anon_0_
  function make31692(env) {
    return H.capture(function fn31692(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 441; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 404; continue; }
              handler = 393;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 273; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 393;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 393;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 393;
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 245; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r9 = r7[1];
              r8 = r9.includes;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 180; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 180:
              handler = 393;
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[53];
              r10 = r7[1];
              r8 = r10.filter;
              r7 = make36495(r7);
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 245:
              handler = 393;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 264:
              handler = 393;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 273:
              handler = 393;
              r5 = 1;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 365; continue; }
              r8 = env.p;
              r1[2] = r8;
              r9 = H.scope(null);
              r1[1] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r7 = void 0;
              r9[1] = r7;
              r8 = r8[51];
              r9 = Reflect.apply(r8, r7, []);
              r8 = r9.catch;
              r7 = make36494(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 365:
              handler = 393;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 384:
              handler = 393;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 393:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 404:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 427; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 427:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 439:
              handler = -1;
              throw r0;
            case 441:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31693 · ?anon_0_
  function make31693(env) {
    return H.capture(function fn31693(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1024; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = globalThis;
              r14 = false;
              r13 = env.p;
              r12 = 4;
              r11 = 5;
              r10 = 7;
              r9 = true;
              r8 = 6;
              if (r18 === r7) { block = 990; continue; }
            case 67:
              handler = 942;
              r2 = r4;
              r1[10] = r4;
              r18 = r1[9];
              if (r17 === r18) { block = 795; continue; }
              if (r5 === r18) { block = 512; continue; }
              if (r4 === r18) { block = 389; continue; }
              if (r7 === r18) { block = 369; continue; }
              if (r12 === r18) { block = 254; continue; }
              if (r11 === r18) { block = 200; continue; }
              if (r8 === r18) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (!(r3 === r4)) { block = 416; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 151:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 160:
              handler = 942;
              if (r3 === r5) { block = 191; continue; }
              if (!(r3 === r4)) { block = 273; continue; }
              r1[8] = r17;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 191:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 200:
              handler = 942;
              if (r3 === r5) { block = 245; continue; }
              if (!(r3 === r4)) { block = 666; continue; }
              r1[8] = r5;
              r18 = r1[3];
              H.close(r18, false);
              r1[8] = r17;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 245:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 254:
              handler = 942;
              if (r3 === r5) { block = 360; continue; }
              if (r3 === r4) { block = 337; continue; }
              r18 = r1[5];
              r18 = r18[1];
              if (r18) { block = 282; continue; }
            case 273:
              handler = 942;
              r1[8] = r17;
              block = 405; continue;
            case 282:
              handler = 942;
              r18 = r1[6];
              r19 = r18[3];
              r20 = r19.default;
              r19 = r20.removeItem;
              r18 = r18[5];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 337:
              handler = 942;
              r1[8] = r17;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 360:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 369:
              handler = 942;
              r18 = r1[7];
              r6 = r18;
              r1[8] = r5;
              r19 = r1[3];
              H.close(r19, true);
              throw r18;
            case 389:
              handler = 942;
              r18 = r1[5];
              r6 = r1[7];
              r1[8] = r17;
              r18[3] = r9;
            case 405:
              handler = 942;
              r18 = r1[5];
              r19 = r18[3];
              if (r19) { block = 453; continue; }
            case 416:
              handler = 942;
              r19 = r1[5];
              r20 = {devices: null, ok: true};
              r19 = r19[0];
              r20.devices = r19;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 453:
              handler = 942;
              r19 = r1[6];
              r19 = r19[68];
              r18 = r18[0];
              r20 = Reflect.apply(r19, r16, [r18]);
              r19 = r20.catch;
              r18 = make36497(r16);
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[9] = r10;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 512:
              handler = 942;
              if (r3 === r5) { block = 786; continue; }
              if (r3 === r4) { block = 767; continue; }
              r18 = r1[5];
              r18[3] = r14;
              r1[8] = r5;
              r18 = r18[0];
              r1[4] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[4] = r19;
              r1[3] = r18;
            case 560:
              handler = 942;
              r19 = r1[4];
              r18 = r1[3];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[3] = r18;
              if (r18 === r16) { block = 672; continue; }
              r18 = r1[5];
              r1[8] = r4;
              r18[4] = r19;
              r20 = r18[2];
              r19 = r20.has;
              r18 = r18[4];
              r18 = r18.deviceId;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (r18) { block = 666; continue; }
              r18 = r1[5];
              r19 = r1[6];
              r19 = r19[88];
              r18 = r18[4];
              r19 = Reflect.apply(r19, r16, [r18]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 666:
              handler = 942;
              r1[8] = r5;
              block = 560; continue;
            case 672:
              handler = 942;
              r18 = r1[5];
              r19 = r1[6];
              r20 = r19[3];
              r21 = r20.default;
              r20 = r21.setItem;
              r19 = r19[9];
              r23 = H.globalValue("JSON");
              r22 = r23.stringify;
              r25 = r18[0];
              r24 = r25.map;
              r18 = make36496(r16);
              r18 = Reflect.apply(r24, r25, [r18]);
              r18 = Reflect.apply(r22, r23, [r18]);
              r19 = Reflect.apply(r20, r21, [r19, r18]);
              r1[9] = r12;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 767:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 786:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 795:
              handler = 942;
              if (r3 === r5) { block = 933; continue; }
              if (r3 === r4) { block = 914; continue; }
              r1[6] = r13;
              r18 = H.scope(null);
              r1[5] = r18;
              r18[1] = r16;
              r18[2] = r16;
              r19 = r1[0];
              r18[0] = r19;
              r19 = r1[1];
              if (!(r19 === r16)) { block = 846; continue; }
              r19 = false;
            case 846:
              handler = 942;
              r18[1] = r19;
              r19 = r1[2];
              if (!(r19 === r16)) { block = 879; continue; }
              r20 = H.globalValue("Set");
              r21 = void 0;
              r28 = r21;
              r20 = Reflect.construct(r20, []);
              r19 = H.isObject(r20) ? r20 : r21;
            case 879:
              handler = 942;
              r18[2] = r19;
              r18[3] = r16;
              r18[4] = r16;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: void 0, done: false};
              return r18;
            case 914:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 933:
              handler = 942;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 942:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[7] = r18;
              r18 = r1[8];
              if (r17 === r18) { block = 981; continue; }
              if (r5 === r18) { block = 972; continue; }
              r1[9] = r7;
              block = 67; continue;
            case 972:
              handler = -1;
              r1[9] = r4;
              block = 67; continue;
            case 981:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 990:
              handler = -1;
              if (r3 === r5) { block = 1022; continue; }
              if (r3 === r4) { block = 1010; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1010:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1022:
              handler = -1;
              throw r0;
            case 1024:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31694 · ?anon_0_
  function make31694(env) {
    return H.capture(function fn31694(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1705; continue; }
              r0 = arg2;
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r15 = 4;
              r14 = 6;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r10 = env.p;
              r9 = globalThis;
              r8 = 5;
              if (r16 === r7) { block = 1671; continue; }
            case 60:
              handler = 1623;
              r2 = r4;
              r1[13] = r4;
              r16 = r1[12];
              if (r13 === r16) { block = 1441; continue; }
              if (r5 === r16) { block = 1360; continue; }
              if (r4 === r16) { block = 1118; continue; }
              if (r7 === r16) { block = 616; continue; }
              if (r15 === r16) { block = 607; continue; }
              if (r8 === r16) { block = 130; continue; }
              r16 = r1[10];
              r6 = r16;
              r1[11] = r13;
              r17 = r1[5];
              H.close(r17, true);
              throw r16;
            case 130:
              handler = 1623;
              if (r3 === r5) { block = 598; continue; }
              if (r3 === r4) { block = 579; continue; }
              r16 = r1[8];
              r19 = H.globalValue("Set");
              r18 = r16[8];
              r17 = r18.keys;
              r24 = Reflect.apply(r17, r18, []);
              r18 = void 0;
              r25 = r18;
              r17 = Reflect.construct(r19, [r24]);
              r17 = H.isObject(r17) ? r17 : r18;
              r16[15] = r17;
              r16 = r16[0];
              r1[6] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[6] = r17;
              r1[5] = r16;
            case 208:
              handler = 1623;
              r17 = r1[6];
              r16 = r1[5];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[5] = r16;
              if (r16 === r12) { block = 364; continue; }
              r16 = r1[8];
              r1[11] = r4;
              r16[16] = r17;
              r18 = r16[1];
              r17 = r18.includes;
              r16 = r16[16];
              r16 = r16.deviceId;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 355; continue; }
              r16 = r1[8];
              r17 = r16[2];
              r16 = r16[16];
              r16 = r16.deviceId;
              r16 = r17[r16];
              if (r16) { block = 355; continue; }
              r16 = r1[8];
              r18 = r16[8];
              r17 = r18.has;
              r16 = r16[16];
              r16 = r16.deviceId;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 355; continue; }
              r16 = r1[8];
              r19 = r16[8];
              r18 = r19.set;
              r17 = r16[16];
              r17 = r17.deviceId;
              r16 = r16[16];
              r16 = Reflect.apply(r18, r19, [r17, r16]);
            case 355:
              handler = 1623;
              r1[11] = r13;
              block = 208; continue;
            case 364:
              handler = 1623;
              r16 = r1[8];
              r1[7] = r13;
              r18 = r16[8];
              r17 = r18.values;
              r23 = Reflect.apply(r17, r18, []);
              r17 = [];
              r22 = r1[7];
              r24 = r17;
              r18 = H.append(r24, r23, r22);
              r1[7] = r18;
              r16[17] = r17;
              r18 = r16[10];
              r17 = r18.some;
              r16 = make36499(r16);
              r17 = Reflect.apply(r17, r18, [r16]);
              if (r17) { block = 453; continue; }
              r16 = r1[8];
              r19 = r16[1];
              r18 = r19.some;
              r16 = make36500(r16);
              r17 = Reflect.apply(r18, r19, [r16]);
            case 453:
              handler = 1623;
              r16 = r1[8];
              r16[18] = r17;
              r17 = r16[18];
              r16 = r16[17];
              if (r17) { block = 546; continue; }
              r17 = r16.length;
              if (r17 === r13) { block = 531; continue; }
              r17 = r1[8];
              r18 = r1[9];
              r20 = r18[57];
              r19 = r17[17];
              r18 = r17[3];
              r17 = r17[15];
              r18 = Reflect.apply(r20, r12, [r19, r18, r17]);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 531:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 546:
              handler = 1623;
              r17 = {devices: null, ok: false};
              r17.devices = r16;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 579:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 598:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 607:
              handler = 1623;
              r1[11] = r13;
              block = 870; continue;
            case 616:
              handler = 1623;
              if (r3 === r5) { block = 1109; continue; }
              if (r3 === r4) { block = 1090; continue; }
              r16 = r1[8];
              r16[7] = r0;
              r17 = H.globalValue("Map");
              r18 = void 0;
              r25 = r18;
              r17 = Reflect.construct(r17, []);
              r17 = H.isObject(r17) ? r17 : r18;
              r16[8] = r17;
              r17 = [];
              r16[9] = r17;
              r17 = [];
              r16[10] = r17;
              r16[11] = r13;
              r17 = r16[11];
              r16 = r16[6];
              r16 = r16.length;
              if (!(r17 < r16)) { block = 1042; continue; }
            case 703:
              handler = 1623;
              r16 = r1[8];
              r1[11] = r5;
              r18 = r16[7];
              r17 = r16[11];
              r17 = r18[r17];
              r17 = r17.credentials;
              r16[12] = r17;
              r17 = r16[12];
              r16 = null;
              r18 = null;
              if (!r17) { block = 774; continue; }
              r17 = r1[8];
              r20 = H.globalValue("JSON");
              r19 = r20.parse;
              r17 = r17[12];
              r17 = r17.password;
              r18 = Reflect.apply(r19, r20, [r17]);
            case 774:
              handler = 1623;
              r17 = r1[8];
              r17[13] = r18;
              r17 = r17[13];
              r18 = r17 == r16;
              r16 = void 0;
              if (r18) { block = 800; continue; }
              r16 = r17.session;
            case 800:
              handler = 1623;
              if (!r16) { block = 866; continue; }
              r16 = r1[8];
              r16 = r16[13];
              r16 = r16.deviceId;
              if (!(typeof r16 === "string")) { block = 866; continue; }
              r16 = r1[8];
              r17 = r1[9];
              r18 = r17[37];
              r17 = r16[13];
              r17 = r17.deviceId;
              r17 = Reflect.apply(r18, r12, [r17]);
              r18 = r16[6];
              r16 = r16[11];
              r16 = r18[r16];
              if (r17 === r16) { block = 902; continue; }
            case 866:
              handler = 1623;
              r1[11] = r13;
            case 870:
              handler = 1623;
              r16 = r1[8];
              r18 = r16[10];
              r17 = r18.push;
              r19 = r16[6];
              r16 = r16[11];
              r16 = r19[r16];
              r16 = Reflect.apply(r17, r18, [r16]);
              block = 1006; continue;
            case 902:
              handler = 1623;
              r16 = r1[8];
              r17 = r1[9];
              r18 = r17[41];
              r17 = r16[13];
              r17 = Reflect.apply(r18, r12, [r17]);
              r16[14] = r17;
              r20 = r16[8];
              r19 = r20.set;
              r17 = r16[13];
              r18 = r17.deviceId;
              r17 = r16[14];
              r17 = r17.device;
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              r16 = r16[14];
              r16 = r16.repaired;
              if (!r16) { block = 1002; continue; }
              r16 = r1[8];
              r18 = r16[9];
              r17 = r18.push;
              r16 = r16[14];
              r16 = r16.device;
              r16 = Reflect.apply(r17, r18, [r16]);
            case 1002:
              handler = 1623;
              r1[11] = r13;
            case 1006:
              handler = 1623;
              r16 = r1[8];
              r17 = r16[11];
              r17 = r17 + r5;
              r16[11] = r17;
              r17 = r16[11];
              r16 = r16[6];
              r16 = r16.length;
              if (r17 < r16) { block = 703; continue; }
            case 1042:
              handler = 1623;
              r16 = r1[8];
              r17 = r1[9];
              r17 = r17[42];
              r16 = r16[9];
              r17 = Reflect.apply(r17, r12, [r16]);
              r1[12] = r8;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1090:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1109:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1118:
              handler = 1623;
              if (r3 === r5) { block = 1351; continue; }
              if (r3 === r4) { block = 1332; continue; }
              r19 = r1[8];
              r16 = r1[9];
              r19[4] = r0;
              r20 = H.globalValue("Set");
              r21 = H.globalValue("Object");
              r18 = r21.keys;
              r17 = r19[2];
              r21 = Reflect.apply(r18, r21, [r17]);
              r18 = r21.map;
              r17 = r16[37];
              r24 = Reflect.apply(r18, r21, [r17]);
              r18 = void 0;
              r25 = r18;
              r17 = Reflect.construct(r20, [r24]);
              r17 = H.isObject(r17) ? r17 : r18;
              r19[5] = r17;
              r1[4] = r13;
              r18 = H.globalValue("Set");
              r21 = r19[4];
              r20 = r21.filter;
              r17 = make36498(r19);
              r24 = Reflect.apply(r20, r21, [r17]);
              r21 = void 0;
              r25 = r21;
              r18 = Reflect.construct(r18, [r24]);
              r17 = [];
              r22 = r1[4];
              r23 = H.isObject(r18) ? r18 : r21;
              r24 = r17;
              r18 = H.append(r24, r23, r22);
              r1[4] = r18;
              r19[6] = r17;
              r18 = H.globalValue("Promise");
              r17 = r18.all;
              r20 = r19[6];
              r19 = r20.map;
              r16 = r16[38];
              r16 = Reflect.apply(r19, r20, [r16]);
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1332:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1351:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1360:
              handler = 1623;
              if (r3 === r5) { block = 1432; continue; }
              if (r3 === r4) { block = 1413; continue; }
              r16 = r1[9];
              r17 = r16[4];
              r16 = r17.getAllGenericPasswordServices;
              r17 = Reflect.apply(r16, r17, []);
              r1[12] = r4;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1413:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1432:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1441:
              handler = 1623;
              if (r3 === r5) { block = 1614; continue; }
              if (r3 === r4) { block = 1595; continue; }
              r1[9] = r10;
              r16 = H.scope(r10);
              r1[8] = r16;
              r16[3] = r12;
              r17 = r1[0];
              r16[0] = r17;
              r17 = r1[1];
              r16[1] = r17;
              r17 = r1[2];
              r16[2] = r17;
              r17 = r1[3];
              if (!(r17 === r12)) { block = 1508; continue; }
              r17 = false;
            case 1508:
              handler = 1623;
              r16[3] = r17;
              r16[4] = r12;
              r16[5] = r12;
              r16[6] = r12;
              r16[7] = r12;
              r16[8] = r12;
              r16[9] = r12;
              r16[10] = r12;
              r16[11] = r12;
              r16[12] = r12;
              r16[13] = r12;
              r16[14] = r12;
              r16[15] = r12;
              r16[16] = r12;
              r16[17] = r12;
              r16[18] = r12;
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r16 = {value: void 0, done: false};
              return r16;
            case 1595:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1614:
              handler = 1623;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1623:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[10] = r16;
              r16 = r1[11];
              if (r13 === r16) { block = 1662; continue; }
              if (r5 === r16) { block = 1653; continue; }
              r1[12] = r14;
              block = 60; continue;
            case 1653:
              handler = -1;
              r1[12] = r15;
              block = 60; continue;
            case 1662:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 1671:
              handler = -1;
              if (r3 === r5) { block = 1703; continue; }
              if (r3 === r4) { block = 1691; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1691:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1703:
              handler = -1;
              throw r0;
            case 1705:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31695 · ?anon_0_
  function make31695(env) {
    return H.capture(function fn31695(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[19];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 4648; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r41 = r2;
              r39 = 3;
              r38 = 21;
              r37 = 4;
              r36 = 6;
              r35 = 9;
              r34 = 10;
              r33 = 13;
              r32 = 15;
              r31 = 17;
              r30 = 19;
              r29 = 0;
              r28 = "1";
              r5 = 1;
              r27 = void 0;
              r26 = env.p;
              r25 = globalThis;
              r24 = 7;
              r23 = 8;
              r22 = null;
              r21 = 5;
              r20 = 18;
              r19 = 11;
              r18 = 12;
              r17 = 14;
              r16 = 16;
              r15 = "iterator.next() did not return an object";
              r14 = Symbol;
              r13 = "iterator is not an object";
              r12 = "iterator.return() did not return an object";
              r11 = "return";
              r10 = "iterator.throw() did not return an object";
              r9 = "throw";
              r8 = 20;
              r7 = 22;
              r6 = 23;
              if (r41 === r39) { block = 4614; continue; }
            case 154:
              handler = 4481;
              r2 = r4;
              r1[19] = r4;
              r41 = r1[18];
              switch (r41) {
                case 0: block = 4003; break;
                case 1: block = 3908; break;
                case 2: block = 3867; break;
                case 3: block = 3363; break;
                case 4: block = 3357; break;
                case 5: block = 3231; break;
                case 6: block = 3211; break;
                case 7: block = 2707; break;
                case 8: block = 2287; break;
                case 9: block = 2278; break;
                case 10: block = 2269; break;
                case 11: block = 2123; break;
                case 12: block = 2016; break;
                case 13: block = 2007; break;
                case 14: block = 1708; break;
                case 15: block = 1688; break;
                case 16: block = 1508; break;
                case 17: block = 1393; break;
                case 18: block = 869; break;
                case 19: block = 860; break;
                case 20: block = 280; break;
                case 21: block = 271; break;
                case 22: block = 183; break;
                default: block = 4261;
              }
              continue;
            case 183:
              handler = 4481;
              if (r3 === r5) { block = 262; continue; }
              if (r3 === r4) { block = 243; continue; }
              r41 = r1[14];
              r42 = r1[15];
              r41[39] = r0;
              r42 = r42[42];
              r41 = r41[29];
              r42 = Reflect.apply(r42, r27, [r41]);
              r1[18] = r6;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 243:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 262:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 271:
              handler = 4481;
              r1[16] = r29;
              block = 500; continue;
            case 280:
              handler = 4481;
              if (r3 === r5) { block = 851; continue; }
              if (r3 === r4) { block = 832; continue; }
              r1[10] = r0;
              r41 = r0;
              r43 = H.begin(r41);
              r1[10] = r41;
              r1[11] = r27;
              r42 = r43;
              step = H.next(r42); if (step) { r41 = step.value; } else { r42 = r41 = void 0; };
              r44 = r42;
              r42 = r44 === r27;
              if (r42) { block = 333; continue; }
              r1[11] = r41;
            case 333:
              handler = 4481;
              r43 = r1[14];
              r41 = r1[11];
              r43[33] = r41;
              r1[11] = r27;
              r45 = r44;
              if (r42) { block = 389; continue; }
              r43 = r1[10];
              r41 = r44;
              step = H.next(r41); if (step) { r44 = step.value; } else { r41 = r44 = void 0; };
              r43 = r41 === r27;
              r42 = r43;
              r45 = r41;
              if (r43) { block = 389; continue; }
              r1[11] = r44;
              r42 = r43;
              r45 = r41;
            case 389:
              handler = 4481;
              r43 = r1[14];
              r41 = r1[11];
              r43[34] = r41;
              r1[11] = r27;
              r41 = r45;
              if (r42) { block = 445; continue; }
              r44 = r1[10];
              r43 = r45;
              step = H.next(r43); if (step) { r45 = step.value; } else { r43 = r45 = void 0; };
              r44 = r43 === r27;
              r42 = r44;
              r41 = r43;
              if (r44) { block = 445; continue; }
              r1[11] = r45;
              r42 = r44;
              r41 = r43;
            case 445:
              handler = 4481;
              r44 = r1[14];
              r43 = r1[11];
              r44[35] = r43;
              if (r42) { block = 463; continue; }
              H.close(r41, false);
            case 463:
              handler = 4481;
              r42 = r1[14];
              r42[36] = r22;
              r41 = r1[15];
              r1[16] = r34;
              r43 = r41[50];
              r41 = r42[33];
              r41 = Reflect.apply(r43, r27, [r41]);
              r42[36] = r41;
              r1[16] = r29;
            case 500:
              handler = 4481;
              r41 = r1[14];
              r43 = r41[36];
              r42 = null;
              if (!r43) { block = 530; continue; }
              r43 = r1[15];
              r43 = r43[40];
              r41 = r41[36];
              r42 = Reflect.apply(r43, r27, [r41]);
            case 530:
              handler = 4481;
              r41 = r1[14];
              r41[37] = r42;
              r41 = r41[28];
              r41 = r41.length;
              r41 = r41 === r29;
              if (!r41) { block = 587; continue; }
              r42 = r1[14];
              r43 = r42[37];
              r44 = r43 == r22;
              r42 = void 0;
              if (r44) { block = 581; continue; }
              r43 = r43.session;
              r42 = r43.instanceId;
            case 581:
              handler = 4481;
              r42 = !r42;
              r41 = !r42;
            case 587:
              handler = 4481;
              if (!r41) { block = 607; continue; }
              r42 = r1[14];
              r42 = r42[27];
              r42 = r42.length;
              r41 = r42 === r29;
            case 607:
              handler = 4481;
              if (!r41) { block = 627; continue; }
              r42 = r1[14];
              r42 = r42[25];
              r42 = r42.failed;
              r41 = !r42;
            case 627:
              handler = 4481;
              r42 = r1[14];
              r42[38] = r41;
              r41 = r42[38];
              if (!r41) { block = 748; continue; }
              r41 = r42[37];
              if (!r41) { block = 748; continue; }
              r41 = r1[15];
              r43 = {deviceId: null, session: null, addedAt: null, lastUsedAt: null};
              r44 = r41[45];
              r41 = r42[37];
              r41 = r41.session;
              r41 = Reflect.apply(r44, r27, [r41]);
              r43.deviceId = r41;
              r41 = r42[37];
              r41 = r41.session;
              r43.session = r41;
              r44 = H.globalValue("Date");
              r41 = r44.now;
              r41 = Reflect.apply(r41, r44, []);
              r43.addedAt = r41;
              r44 = H.globalValue("Date");
              r41 = r44.now;
              r41 = Reflect.apply(r41, r44, []);
              r43.lastUsedAt = r41;
              r41 = [];
              r41[0] = r43;
              r42[28] = r41;
            case 748:
              handler = 4481;
              r41 = r1[14];
              r42 = r1[15];
              r45 = r41[28];
              r44 = r45.filter;
              r43 = make36510(r41);
              r43 = Reflect.apply(r44, r45, [r43]);
              r41[28] = r43;
              r45 = r42[59];
              r51 = r41[28];
              r50 = r41[27];
              r49 = r41[1];
              r48 = r41[38];
              r52 = void 0;
              r42 = Reflect.apply(r45, r52, [r51, r50, r49, r48]);
              r1[18] = r7;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 832:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 851:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 860:
              handler = 4481;
              r1[16] = r29;
              block = 1229; continue;
            case 869:
              handler = 4481;
              if (r3 === r5) { block = 1384; continue; }
              if (r3 === r4) { block = 1365; continue; }
              r41 = r1[14];
              r43 = r0.filter;
              r42 = make36507(r41);
              r42 = Reflect.apply(r43, r0, [r42]);
              r41[27] = r42;
              r42 = [];
              r41[28] = r42;
              r42 = [];
              r41[29] = r42;
              r41 = r41[26];
              if (!r41) { block = 1229; continue; }
              r41 = r1[14];
              r1[16] = r35;
              r44 = H.globalValue("JSON");
              r43 = r44.parse;
              r42 = r41[26];
              r42 = Reflect.apply(r43, r44, [r42]);
              r41[30] = r42;
              r43 = H.globalValue("Array");
              r42 = r43.isArray;
              r41 = r41[30];
              r41 = Reflect.apply(r42, r43, [r41]);
              r42 = r1[14];
              if (r41) { block = 1187; continue; }
              r41 = r1[15];
              r43 = r41[50];
              r41 = r42[26];
              r41 = Reflect.apply(r43, r27, [r41]);
              r42[31] = r41;
              r41 = r42[31];
              r43 = null;
              if (!r41) { block = 1045; continue; }
              r41 = r1[14];
              r44 = r1[15];
              r44 = r44[40];
              r41 = r41[31];
              r43 = Reflect.apply(r44, r27, [r41]);
            case 1045:
              handler = 4481;
              r41 = r1[14];
              r41[32] = r43;
              r43 = r41[32];
              r44 = r43 == r22;
              r41 = void 0;
              if (r44) { block = 1076; continue; }
              r43 = r43.session;
              r41 = r43.instanceId;
            case 1076:
              handler = 4481;
              if (!r41) { block = 1225; continue; }
              r43 = r1[14];
              r41 = r1[15];
              r44 = {deviceId: null, session: null, addedAt: null, lastUsedAt: null};
              r45 = r41[45];
              r41 = r43[32];
              r41 = r41.session;
              r41 = Reflect.apply(r45, r27, [r41]);
              r44.deviceId = r41;
              r41 = r43[32];
              r41 = r41.session;
              r44.session = r41;
              r45 = H.globalValue("Date");
              r41 = r45.now;
              r41 = Reflect.apply(r41, r45, []);
              r44.addedAt = r41;
              r45 = H.globalValue("Date");
              r41 = r45.now;
              r41 = Reflect.apply(r41, r45, []);
              r44.lastUsedAt = r41;
              r41 = [];
              r41[0] = r44;
              r43[28] = r41;
              block = 1225; continue;
            case 1187:
              handler = 4481;
              r44 = r42[30];
              r43 = r44.filter;
              r41 = make36508(r42);
              r44 = Reflect.apply(r43, r44, [r41]);
              r43 = r44.map;
              r41 = make36509(r42);
              r41 = Reflect.apply(r43, r44, [r41]);
              r42[28] = r41;
            case 1225:
              handler = 4481;
              r1[16] = r29;
            case 1229:
              handler = 4481;
              r44 = r1[15];
              r43 = H.globalValue("Promise");
              r42 = r43.all;
              r41 = r44[3];
              r46 = r41.default;
              r45 = r46.getItem;
              r41 = r44[5];
              r45 = Reflect.apply(r45, r46, [r41]);
              r41 = [];
              r41[0] = r45;
              r45 = r44[3];
              r47 = r45.default;
              r46 = r47.getItem;
              r45 = r44[8];
              r45 = Reflect.apply(r46, r47, [r45]);
              r41[1] = r45;
              r45 = r44[3];
              r46 = r45.default;
              r45 = r46.getItem;
              r44 = r44[11];
              r44 = Reflect.apply(r45, r46, [r44]);
              r41[2] = r44;
              r42 = Reflect.apply(r42, r43, [r41]);
              r1[18] = r8;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 1365:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 1384:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 1393:
              handler = 4481;
              r51 = r1[13];
              r43 = r1[17];
              r40 = r43;
              r1[16] = r24;
              r50 = r9;
              r42 = H.method(r51, r50);
              if (r42 === r27) { block = 1468; continue; }
              r41 = r1[13];
              r41 = Reflect.apply(r42, r41, [r43]);
              r51 = r41;
              r50 = r10;
              r42 = H.verify(r51, r50);
              r42 = r41.done;
              if (r42) { block = 1459; continue; }
              r1[18] = r16;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r41;
            case 1459:
              handler = 4481;
              r1[9] = r41;
              block = 1948; continue;
            case 1468:
              handler = 4481;
              r51 = r1[13];
              r50 = r11;
              r42 = H.method(r51, r50);
              if (r42 === r27) { block = 1498; continue; }
              r41 = r1[13];
              r51 = Reflect.apply(r42, r41, []);
              r50 = r12;
              r41 = H.verify(r51, r50);
            case 1498:
              handler = 4481;
              r51 = "yield* delegate must have a .throw() method";
              r41 = H.invalid(r51);
            case 1508:
              handler = 4481;
              r1[16] = r23;
              if (r3 === r5) { block = 1679; continue; }
              r1[8] = r0;
              if (r3 === r4) { block = 1539; continue; }
              r1[16] = r24;
              r43 = r0;
              block = 1900; continue;
            case 1539:
              handler = 4481;
              r1[8] = r0;
              r1[16] = r24;
              r51 = r1[13];
              r50 = r11;
              r44 = H.method(r51, r50);
              if (r44 === r27) { block = 1645; continue; }
              r42 = r1[13];
              r41 = r1[8];
              r41 = Reflect.apply(r44, r42, [r41]);
              r51 = r41;
              r50 = r12;
              r42 = H.verify(r51, r50);
              r42 = r41.done;
              if (r42) { block = 1606; continue; }
              r1[18] = r16;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r41;
            case 1606:
              handler = 4481;
              r42 = r41.value;
              r1[16] = r36;
              r41 = r1[6];
              H.close(r41, false);
              r1[16] = r29;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r42;
              return r41;
            case 1645:
              handler = 4481;
              r1[16] = r36;
              r41 = r1[6];
              H.close(r41, false);
              r1[16] = r29;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 1679:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 1688:
              handler = 4481;
              r41 = r1[17];
              r40 = r41;
              r1[16] = r36;
              r42 = r1[6];
              H.close(r42, true);
              throw r41;
            case 1708:
              handler = 4481;
              if (r3 === r5) { block = 1998; continue; }
              if (r3 === r4) { block = 1975; continue; }
              r41 = r1[14];
              r44 = r0.filter;
              r42 = make36504(r41);
              r42 = Reflect.apply(r44, r0, [r42]);
              r41[21] = r42;
              r42 = make36505(r41);
              r41[22] = r42;
              r44 = H.globalValue("Array");
              r42 = r44.isArray;
              r41 = r41[20];
              r41 = Reflect.apply(r42, r44, [r41]);
              if (r41) { block = 1783; continue; }
              r41 = [];
              block = 1791; continue;
            case 1783:
              handler = 4481;
              r42 = r1[14];
              r41 = r42[20];
            case 1791:
              handler = 4481;
              r1[7] = r41;
              r42 = r41;
              r41 = H.begin(r42);
              r1[7] = r42;
              r1[6] = r41;
            case 1809:
              handler = 4481;
              r42 = r1[7];
              r41 = r1[6];
              step = H.next(r41); if (step) { r42 = step.value; } else { r41 = r42 = void 0; };
              r1[6] = r41;
              if (r41 === r27) { block = 1966; continue; }
              r41 = r1[14];
              r1[16] = r24;
              r41[23] = r42;
              r42 = r41[22];
              r41 = r41[23];
              r42 = Reflect.apply(r42, r27, [r41]);
              r41 = r14.iterator;
              r41 = r42[r41];
              r41 = Reflect.apply(r41, r42, []);
              r1[13] = r41;
              r51 = r41;
              r50 = r13;
              r42 = H.verify(r51, r50);
              r41 = r41.next;
              r1[12] = r41;
              r1[8] = r27;
              r43 = void 0;
            case 1900:
              handler = 4481;
              r42 = r1[12];
              r41 = r1[13];
              r41 = Reflect.apply(r42, r41, [r43]);
              r51 = r41;
              r50 = r15;
              r42 = H.verify(r51, r50);
              r1[9] = r41;
              r42 = r41.done;
              if (r42) { block = 1948; continue; }
              r1[18] = r16;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r41;
            case 1948:
              handler = 4481;
              r41 = r1[9];
              r41 = r41.value;
              r1[16] = r36;
              block = 1809; continue;
            case 1966:
              handler = 4481;
              r1[16] = r29;
              block = 3091; continue;
            case 1975:
              handler = 4481;
              r1[16] = r29;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 1998:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 2007:
              handler = 4481;
              r1[16] = r29;
              block = 3091; continue;
            case 2016:
              handler = 4481;
              if (r3 === r5) { block = 2114; continue; }
              if (r3 === r4) { block = 2095; continue; }
              r41 = r1[14];
              r44 = r41[3];
              r43 = r44.some;
              r42 = make36506(r41);
              r42 = Reflect.apply(r43, r44, [r42]);
              r41[24] = r42;
              r42 = {devices: null, ok: null};
              r43 = r41[14];
              r42.devices = r43;
              r41 = r41[24];
              r41 = !r41;
              r42.ok = r41;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r42;
              return r41;
            case 2095:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 2114:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 2123:
              handler = 4481;
              if (r3 === r5) { block = 2260; continue; }
              if (r3 === r4) { block = 2241; continue; }
              r41 = r1[14];
              r41[19] = r0;
              r41 = r41[19];
              r41 = r41.credentials;
              if (!r41) { block = 3091; continue; }
              r43 = r1[14];
              r41 = r1[15];
              r1[16] = r36;
              r45 = H.globalValue("JSON");
              r44 = r45.parse;
              r42 = r43[19];
              r42 = r42.credentials;
              r42 = r42.password;
              r42 = Reflect.apply(r44, r45, [r42]);
              r43[20] = r42;
              r41 = r41[51];
              r42 = Reflect.apply(r41, r27, []);
              r1[18] = r17;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 2241:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 2260:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 2269:
              handler = 4481;
              r1[16] = r29;
              block = 3029; continue;
            case 2278:
              handler = 4481;
              r1[16] = r39;
              block = 2482; continue;
            case 2287:
              handler = 4481;
              if (r3 === r5) { block = 2698; continue; }
              if (r3 === r4) { block = 2668; continue; }
              r41 = r1[14];
              r41[10] = r0;
              r45 = r41[7];
              r44 = r45.set;
              r43 = r41[9];
              r42 = r41[10];
              r42 = Reflect.apply(r44, r45, [r43, r42]);
              r41 = r41[10];
              r41 = r41.failed;
              if (r41) { block = 2652; continue; }
              r41 = r1[14];
              r41 = r41[10];
              r41 = r41.credentials;
              if (!r41) { block = 2652; continue; }
              r41 = r1[14];
              r1[16] = r37;
              r44 = H.globalValue("JSON");
              r43 = r44.parse;
              r42 = r41[10];
              r42 = r42.credentials;
              r42 = r42.password;
              r42 = Reflect.apply(r43, r44, [r42]);
              r41[11] = r42;
              r42 = r41[11];
              r43 = r42 == r22;
              r41 = void 0;
              if (r43) { block = 2430; continue; }
              r41 = r42.session;
            case 2430:
              handler = 4481;
              if (!r41) { block = 2478; continue; }
              r41 = r1[14];
              r42 = r41[11];
              r42 = r42.deviceId;
              r41 = r41[9];
              if (!(r42 === r41)) { block = 2478; continue; }
              r41 = r1[14];
              r42 = r1[15];
              r42 = r42[30];
              r41 = r41[11];
              r41 = Reflect.apply(r42, r27, [r41]);
              if (r41) { block = 2491; continue; }
            case 2478:
              handler = 4481;
              r1[16] = r39;
            case 2482:
              handler = 4481;
              r1[16] = r29;
              block = 3683; continue;
            case 2491:
              handler = 4481;
              r41 = r1[14];
              r42 = r1[15];
              r43 = r42[41];
              r42 = r41[11];
              r42 = Reflect.apply(r43, r27, [r42]);
              r41[12] = r42;
              r45 = r41[8];
              r44 = r45.set;
              r43 = r41[9];
              r42 = r41[12];
              r42 = r42.device;
              r42 = Reflect.apply(r44, r45, [r43, r42]);
              r41 = r41[12];
              r41 = r41.repaired;
              if (!r41) { block = 2586; continue; }
              r41 = r1[14];
              r43 = r41[5];
              r42 = r43.push;
              r41 = r41[12];
              r41 = r41.device;
              r41 = Reflect.apply(r42, r43, [r41]);
            case 2586:
              handler = 4481;
              r41 = r1[14];
              r43 = r41[0];
              if (r43 == r22) { block = 2636; continue; }
              r41 = r1[14];
              r44 = r1[15];
              r42 = r43.onPreferredDevice;
              r44 = r44[31];
              r41 = r41[12];
              r41 = r41.device;
              r41 = Reflect.apply(r44, r27, [r41]);
              r41 = Reflect.apply(r42, r43, [r41]);
            case 2636:
              handler = 4481;
              r1[16] = r29;
              r41 = r1[3];
              H.close(r41, false);
              block = 3768; continue;
            case 2652:
              handler = 4481;
              r1[16] = r29;
              r41 = r1[3];
              H.close(r41, false);
              block = 3768; continue;
            case 2668:
              handler = 4481;
              r1[16] = r29;
              r41 = r1[3];
              H.close(r41, false);
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 2698:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 2707:
              handler = 4481;
              if (r3 === r5) { block = 3202; continue; }
              if (r3 === r4) { block = 3183; continue; }
              r41 = r1[14];
              r41[13] = r0;
              r42 = [];
              r41[14] = r42;
              r41[15] = r29;
              r42 = r41[15];
              r41 = r41[3];
              r41 = r41.length;
              if (!(r42 < r41)) { block = 3065; continue; }
            case 2761:
              handler = 4481;
              r41 = r1[14];
              r43 = r41[13];
              r42 = r41[15];
              r42 = r43[r42];
              r42 = r42.credentials;
              r41[16] = r42;
              r41 = r41[16];
              if (!r41) { block = 3029; continue; }
              r41 = r1[14];
              r1[16] = r21;
              r43 = r41[8];
              r42 = r43.get;
              r44 = r41[3];
              r41 = r41[15];
              r41 = r44[r41];
              r41 = Reflect.apply(r42, r43, [r41]);
              r1[5] = r41;
              if (!(r41 == r22)) { block = 2873; continue; }
              r41 = r1[14];
              r43 = H.globalValue("JSON");
              r42 = r43.parse;
              r41 = r41[16];
              r41 = r41.password;
              r41 = Reflect.apply(r42, r43, [r41]);
              r1[5] = r41;
            case 2873:
              handler = 4481;
              r41 = r1[14];
              r42 = r1[5];
              r41[17] = r42;
              r42 = r41[17];
              r43 = r42 == r22;
              r41 = void 0;
              if (r43) { block = 2903; continue; }
              r41 = r42.session;
            case 2903:
              handler = 4481;
              if (!r41) { block = 3025; continue; }
              r41 = r1[14];
              r42 = r41[17];
              r42 = r42.deviceId;
              r43 = r41[3];
              r41 = r41[15];
              r41 = r43[r41];
              if (!(r42 === r41)) { block = 3025; continue; }
              r41 = r1[14];
              r42 = r1[15];
              r43 = r42[41];
              r42 = r41[17];
              r42 = Reflect.apply(r43, r27, [r42]);
              r41[18] = r42;
              r44 = r41[14];
              r43 = r44.push;
              r42 = r41[18];
              r42 = r42.device;
              r42 = Reflect.apply(r43, r44, [r42]);
              r41 = r41[18];
              r41 = r41.repaired;
              if (!r41) { block = 3025; continue; }
              r41 = r1[14];
              r43 = r41[5];
              r42 = r43.push;
              r41 = r41[18];
              r41 = r41.device;
              r41 = Reflect.apply(r42, r43, [r41]);
            case 3025:
              handler = 4481;
              r1[16] = r29;
            case 3029:
              handler = 4481;
              r41 = r1[14];
              r42 = r41[15];
              r42 = r42 + r5;
              r41[15] = r42;
              r42 = r41[15];
              r41 = r41[3];
              r41 = r41.length;
              if (r42 < r41) { block = 2761; continue; }
            case 3065:
              handler = 4481;
              r41 = r1[14];
              r42 = r41[14];
              r42 = r42.length;
              r41 = r41[3];
              r41 = r41.length;
              if (r42 < r41) { block = 3139; continue; }
            case 3091:
              handler = 4481;
              r41 = r1[14];
              r42 = r1[15];
              r42 = r42[42];
              r41 = r41[5];
              r42 = Reflect.apply(r42, r27, [r41]);
              r1[18] = r18;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3139:
              handler = 4481;
              r41 = r1[15];
              r42 = r41[38];
              r41 = r41[13];
              r42 = Reflect.apply(r42, r27, [r41]);
              r1[18] = r19;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3183:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 3202:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 3211:
              handler = 4481;
              r41 = r1[17];
              r40 = r41;
              r1[16] = r29;
              r42 = r1[3];
              H.close(r42, true);
              throw r41;
            case 3231:
              handler = 4481;
              if (r3 === r5) { block = 3348; continue; }
              if (r3 === r4) { block = 3329; continue; }
              r41 = r1[14];
              r41[25] = r0;
              r41 = r41[25];
              r41 = r41.credentials;
              r43 = null;
              if (!r41) { block = 3282; continue; }
              r41 = r1[14];
              r41 = r41[25];
              r41 = r41.credentials;
              r43 = r41.password;
            case 3282:
              handler = 4481;
              r42 = r1[14];
              r41 = r1[15];
              r42[26] = r43;
              r41 = r41[51];
              r42 = Reflect.apply(r41, r27, []);
              r1[18] = r20;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3329:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 3348:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 3357:
              handler = 4481;
              r1[16] = r29;
              block = 3482; continue;
            case 3363:
              handler = 4481;
              if (r3 === r5) { block = 3858; continue; }
              if (r3 === r4) { block = 3835; continue; }
              r41 = r1[14];
              r41[2] = r0;
              r1[16] = r29;
              r42 = r41[2];
              if (!r42) { block = 3493; continue; }
              r41[3] = r22;
              r1[16] = r4;
              r44 = H.globalValue("JSON");
              r43 = r44.parse;
              r42 = r41[2];
              r42 = Reflect.apply(r43, r44, [r42]);
              r41[4] = r42;
              r43 = H.globalValue("Array");
              r42 = r43.isArray;
              r41 = r41[4];
              r41 = Reflect.apply(r42, r43, [r41]);
              if (!r41) { block = 3478; continue; }
              r42 = r1[14];
              r44 = r42[4];
              r43 = r44.filter;
              r41 = make36501(r42);
              r41 = Reflect.apply(r43, r44, [r41]);
              r42[3] = r41;
            case 3478:
              handler = 4481;
              r1[16] = r29;
            case 3482:
              handler = 4481;
              r41 = r1[14];
              r42 = r41[3];
              if (r42) { block = 3537; continue; }
            case 3493:
              handler = 4481;
              r42 = r1[15];
              r43 = r42[38];
              r42 = r42[13];
              r43 = Reflect.apply(r43, r27, [r42]);
              r1[18] = r21;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r42 = {value: null, done: false};
              r42.value = r43;
              return r42;
            case 3537:
              handler = 4481;
              r42 = [];
              r41[5] = r42;
              r43 = r41[0];
              r42 = r43 == r22;
              r41 = void 0;
              if (r42) { block = 3583; continue; }
              r42 = r1[14];
              r44 = r43.preferredDeviceIds;
              r43 = r44.filter;
              r42 = make36502(r42);
              r41 = Reflect.apply(r43, r44, [r42]);
            case 3583:
              handler = 4481;
              r1[2] = r41;
              if (!(r41 == r22)) { block = 3599; continue; }
              r41 = [];
              r1[2] = r41;
            case 3599:
              handler = 4481;
              r41 = r1[14];
              r42 = r1[2];
              r41[6] = r42;
              r42 = H.globalValue("Map");
              r43 = void 0;
              r52 = r43;
              r42 = Reflect.construct(r42, []);
              r42 = H.isObject(r42) ? r42 : r43;
              r41[7] = r42;
              r42 = H.globalValue("Map");
              r43 = void 0;
              r52 = r43;
              r42 = Reflect.construct(r42, []);
              r42 = H.isObject(r42) ? r42 : r43;
              r41[8] = r42;
              r41 = r41[6];
              r1[4] = r41;
              r42 = r41;
              r41 = H.begin(r42);
              r1[4] = r42;
              r1[3] = r41;
            case 3683:
              handler = 4481;
              r42 = r1[4];
              r41 = r1[3];
              step = H.next(r41); if (step) { r42 = step.value; } else { r41 = r42 = void 0; };
              r1[3] = r41;
              if (r41 === r27) { block = 3768; continue; }
              r41 = r1[14];
              r43 = r1[15];
              r1[16] = r39;
              r41[9] = r42;
              r42 = r43[38];
              r43 = r43[37];
              r41 = r41[9];
              r41 = Reflect.apply(r43, r27, [r41]);
              r42 = Reflect.apply(r42, r27, [r41]);
              r1[18] = r23;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3768:
              handler = 4481;
              r41 = r1[14];
              r43 = H.globalValue("Promise");
              r42 = r43.all;
              r45 = r41[3];
              r44 = r45.map;
              r41 = make36503(r41);
              r41 = Reflect.apply(r44, r45, [r41]);
              r42 = Reflect.apply(r42, r43, [r41]);
              r1[18] = r24;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3835:
              handler = 4481;
              r1[16] = r29;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 3858:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 3867:
              handler = 4481;
              r1[16] = r29;
              r42 = {devices: null, ok: false};
              r41 = [];
              r42.devices = r41;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r42;
              return r41;
            case 3908:
              handler = 4481;
              if (r3 === r5) { block = 3994; continue; }
              if (r3 === r4) { block = 3975; continue; }
              r41 = r1[15];
              r1[16] = r5;
              r42 = r41[3];
              r43 = r42.default;
              r42 = r43.getItem;
              r41 = r41[9];
              r42 = Reflect.apply(r42, r43, [r41]);
              r1[18] = r39;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: null, done: false};
              r41.value = r42;
              return r41;
            case 3975:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 3994:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 4003:
              handler = 4481;
              if (r3 === r5) { block = 4252; continue; }
              if (r3 === r4) { block = 4233; continue; }
              r1[15] = r26;
              r41 = H.scope(r26);
              r1[14] = r41;
              r41[1] = r27;
              r42 = r1[0];
              r41[0] = r42;
              r42 = r1[1];
              if (!(r42 === r27)) { block = 4054; continue; }
              r42 = {};
            case 4054:
              handler = 4481;
              r41[1] = r42;
              r41[2] = r27;
              r41[3] = r27;
              r41[4] = r27;
              r41[5] = r27;
              r41[6] = r27;
              r41[7] = r27;
              r41[8] = r27;
              r41[9] = r27;
              r41[10] = r27;
              r41[11] = r27;
              r41[12] = r27;
              r41[13] = r27;
              r41[14] = r27;
              r41[15] = r27;
              r41[16] = r27;
              r41[17] = r27;
              r41[18] = r27;
              r41[19] = r27;
              r41[20] = r27;
              r41[21] = r27;
              r41[22] = r27;
              r41[23] = r27;
              r41[24] = r27;
              r41[25] = r27;
              r41[26] = r27;
              r41[27] = r27;
              r41[28] = r27;
              r41[29] = r27;
              r41[30] = r27;
              r41[31] = r27;
              r41[32] = r27;
              r41[33] = r27;
              r41[34] = r27;
              r41[35] = r27;
              r41[36] = r27;
              r41[37] = r27;
              r41[38] = r27;
              r41[39] = r27;
              r1[18] = r5;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r41 = {value: void 0, done: false};
              return r41;
            case 4233:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 4252:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 4261:
              handler = 4481;
              if (r3 === r5) { block = 4472; continue; }
              if (r3 === r4) { block = 4453; continue; }
              r41 = r1[14];
              r42 = r41[39];
              if (r42) { block = 4430; continue; }
              r43 = {devices: null, ok: null};
              r42 = [];
              r43.devices = r42;
              r44 = r41[2];
              r42 = !r44;
              if (r44) { block = 4324; continue; }
              r44 = r1[14];
              r44 = r44[26];
              r42 = !r44;
            case 4324:
              handler = 4481;
              if (!r42) { block = 4338; continue; }
              r44 = r1[14];
              r44 = r44[33];
              r42 = !r44;
            case 4338:
              handler = 4481;
              if (!r42) { block = 4352; continue; }
              r44 = r1[14];
              r44 = r44[34];
              r42 = !r44;
            case 4352:
              handler = 4481;
              if (!r42) { block = 4367; continue; }
              r44 = r1[14];
              r44 = r44[35];
              r42 = r44 !== r28;
            case 4367:
              handler = 4481;
              if (!r42) { block = 4387; continue; }
              r44 = r1[14];
              r44 = r44[27];
              r44 = r44.length;
              r42 = r44 === r29;
            case 4387:
              handler = 4481;
              if (!r42) { block = 4407; continue; }
              r44 = r1[14];
              r44 = r44[25];
              r44 = r44.failed;
              r42 = !r44;
            case 4407:
              handler = 4481;
              r43.ok = r42;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r42 = {value: null, done: true};
              r42.value = r43;
              return r42;
            case 4430:
              handler = 4481;
              r42 = r41[39];
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r42;
              return r41;
            case 4453:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              handler = -1;
              r41 = {value: null, done: true};
              r41.value = r0;
              return r41;
            case 4472:
              handler = 4481;
              r2 = r39;
              r1[19] = r39;
              throw r0;
            case 4481:
              handler = -1;
              r41 = caught;
              r40 = r41;
              r1[17] = r41;
              r41 = r1[16];
              switch (r41) {
                case 0: block = 4593; break;
                case 1: block = 4584; break;
                case 2: block = 4575; break;
                case 3: block = 4566; break;
                case 4: block = 4557; break;
                case 5: block = 4548; break;
                case 6: block = 4539; break;
                case 7: block = 4530; break;
                case 8: block = 4521; break;
                case 9: block = 4512; break;
                default: block = 4605;
              }
              continue;
            case 4512:
              handler = -1;
              r1[18] = r30;
              block = 154; continue;
            case 4521:
              handler = -1;
              r1[18] = r31;
              block = 154; continue;
            case 4530:
              handler = -1;
              r1[18] = r32;
              block = 154; continue;
            case 4539:
              handler = -1;
              r1[18] = r33;
              block = 154; continue;
            case 4548:
              handler = -1;
              r1[18] = r34;
              block = 154; continue;
            case 4557:
              handler = -1;
              r1[18] = r35;
              block = 154; continue;
            case 4566:
              handler = -1;
              r1[18] = r36;
              block = 154; continue;
            case 4575:
              handler = -1;
              r1[18] = r37;
              block = 154; continue;
            case 4584:
              handler = -1;
              r1[18] = r4;
              block = 154; continue;
            case 4593:
              handler = -1;
              r2 = r39;
              r1[19] = r39;
              r41 = r40;
              throw r41;
            case 4605:
              handler = -1;
              r1[18] = r38;
              block = 154; continue;
            case 4614:
              handler = -1;
              if (r3 === r5) { block = 4646; continue; }
              if (r3 === r4) { block = 4634; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 4634:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 4646:
              handler = -1;
              throw r0;
            case 4648:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[19] = r0;
              r51 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r51);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31696 · ?anon_0_
  function make31696(env) {
    return H.capture(function fn31696(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1142; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r16 = 4;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r5 = 1;
              r12 = 5;
              r11 = 6;
              r10 = 7;
              r9 = 8;
              r8 = true;
              if (r6 === r7) { block = 1108; continue; }
            case 66:
              handler = 1080;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r15 === r6) { block = 971; continue; }
              if (r5 === r6) { block = 888; continue; }
              if (r4 === r6) { block = 741; continue; }
              if (r7 === r6) { block = 640; continue; }
              if (r16 === r6) { block = 486; continue; }
              if (r12 === r6) { block = 432; continue; }
              if (r11 === r6) { block = 369; continue; }
              if (r10 === r6) { block = 203; continue; }
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 175; continue; }
              r6 = r1[1];
              r17 = {devices: null, ok: true};
              r6 = r6[4];
              r17.devices = r6;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 175:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 194:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 203:
              handler = 1080;
              if (r3 === r5) { block = 360; continue; }
              if (r3 === r4) { block = 341; continue; }
              r6 = r1[1];
              r6[4] = r0;
              r17 = r6[4];
              if (!r17) { block = 245; continue; }
              r6 = r6[4];
              r6 = r6.length;
              if (r6 > r15) { block = 287; continue; }
            case 245:
              handler = 1080;
              r6 = r1[1];
              r17 = {};
              r20 = r6[3];
              r21 = r17;
              r6 = H.spread(r21, r20);
              H.own(r17, "exhausted", r8);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 287:
              handler = 1080;
              r6 = r1[2];
              r6 = r6[75];
              r18 = Reflect.apply(r6, r13, []);
              r17 = r18.catch;
              r6 = make36512(r13);
              r17 = Reflect.apply(r17, r18, [r6]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 341:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 360:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 369:
              handler = 1080;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r6 = r1[1];
              r17 = r6[3];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 404:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 423:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 432:
              handler = 1080;
              if (r3 === r5) { block = 477; continue; }
              if (r3 === r4) { block = 454; continue; }
              r6 = r1[1];
              r6[3] = r0;
              r1[3] = r15;
              block = 519; continue;
            case 454:
              handler = 1080;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 477:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 486:
              handler = 1080;
              r17 = r1[1];
              r1[3] = r15;
              r18 = {devices: null, ok: false};
              r19 = [];
              r18.devices = r19;
              r17[3] = r18;
              r6 = r17;
            case 519:
              handler = 1080;
              r6 = r6[3];
              r18 = r6.ok;
              r6 = r1[1];
              r17 = r1[2];
              if (r18) { block = 579; continue; }
              r19 = r17[70];
              r18 = r6[1];
              r19 = Reflect.apply(r19, r13, [r18]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 579:
              handler = 1080;
              r17 = r17[68];
              r6 = r6[3];
              r6 = r6.devices;
              r18 = Reflect.apply(r17, r13, [r6]);
              r17 = r18.catch;
              r6 = make36511(r13);
              r17 = Reflect.apply(r17, r18, [r6]);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 640:
              handler = 1080;
              if (r3 === r5) { block = 732; continue; }
              if (r3 === r4) { block = 713; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r17 = r6[2];
              if (!r17) { block = 755; continue; }
              r6 = r6[2];
              r6 = r6.length;
              if (!(r6 > r15)) { block = 755; continue; }
              r6 = r1[1];
              r17 = {devices: null, ok: true};
              r6 = r6[2];
              r17.devices = r6;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 713:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 732:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 741:
              handler = 1080;
              if (r3 === r5) { block = 879; continue; }
              if (r3 === r4) { block = 860; continue; }
              if (r0) { block = 812; continue; }
            case 755:
              handler = 1080;
              r6 = r1[1];
              r17 = r1[2];
              r1[3] = r5;
              r18 = r17[61];
              r17 = r6[0];
              r6 = r6[1];
              r17 = Reflect.apply(r18, r13, [r17, r6]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 812:
              handler = 1080;
              r6 = r1[1];
              r17 = r1[2];
              r17 = r17[70];
              r6 = r6[1];
              r17 = Reflect.apply(r17, r13, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 860:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 879:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 888:
              handler = 1080;
              if (r3 === r5) { block = 962; continue; }
              if (r3 === r4) { block = 943; continue; }
              r17 = r1[1];
              r6 = r1[2];
              r17[1] = r0;
              r6 = r6[73];
              r17 = Reflect.apply(r6, r13, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 943:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 962:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 971:
              handler = 1080;
              if (r3 === r5) { block = 1071; continue; }
              if (r3 === r4) { block = 1052; continue; }
              r1[2] = r14;
              r6 = H.scope(null);
              r1[1] = r6;
              r17 = r1[0];
              r6[0] = r17;
              r6[1] = r13;
              r6[2] = r13;
              r6[3] = r13;
              r6[4] = r13;
              r6 = r14[79];
              r17 = Reflect.apply(r6, r13, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 1052:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1071:
              handler = 1080;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1080:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r15 === r17) { block = 1099; continue; }
              r1[4] = r16;
              block = 66; continue;
            case 1099:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1108:
              handler = -1;
              if (r3 === r5) { block = 1140; continue; }
              if (r3 === r4) { block = 1128; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1128:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1140:
              handler = -1;
              throw r0;
            case 1142:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31697 · ?anon_0_
  function make31697(env) {
    return H.capture(function fn31697(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 278; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 241; continue; }
              handler = 230;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 230;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 230;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 230;
              r5 = 1;
              if (r3 === r5) { block = 221; continue; }
              if (r3 === r4) { block = 202; continue; }
              r7 = env.p;
              r12 = r1[0];
              r8 = r7[3];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[14];
              r7 = globalThis;
              r11 = H.globalValue("JSON");
              r7 = r11.stringify;
              r7 = Reflect.apply(r7, r11, [r12]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 202:
              handler = 230;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 221:
              handler = 230;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 230:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 241:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 264; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 264:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 276:
              handler = -1;
              throw r0;
            case 278:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31698 · ?anon_0_
  function make31698(env) {
    return H.capture(function fn31698(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 853; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = env.p;
              r11 = null;
              r10 = 4;
              r9 = globalThis;
              r8 = 5;
              if (r6 === r7) { block = 819; continue; }
            case 59:
              handler = 791;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r14 === r6) { block = 596; continue; }
              if (r5 === r6) { block = 554; continue; }
              if (r4 === r6) { block = 535; continue; }
              if (r7 === r6) { block = 233; continue; }
              if (r10 === r6) { block = 145; continue; }
              if (r3 === r5) { block = 136; continue; }
              if (!(r3 === r4)) { block = 409; continue; }
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 136:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 145:
              handler = 791;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 201; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r15 = r15[42];
              r6 = r6[3];
              r15 = Reflect.apply(r15, r13, [r6]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 201:
              handler = 791;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 224:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 233:
              handler = 791;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 503; continue; }
              r6 = r1[2];
              r6[1] = r0;
              r15 = r6[1];
              if (r15) { block = 281; continue; }
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 281:
              handler = 791;
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r15 = r6[1];
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[2] = r15;
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r6 = r6[2];
              r6 = Reflect.apply(r15, r16, [r6]);
              if (r6) { block = 347; continue; }
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 347:
              handler = 791;
              r6 = r1[2];
              r15 = [];
              r6[3] = r15;
              r17 = r6[2];
              r16 = r17.filter;
              r15 = make36513(r6);
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.map;
              r15 = make36514(r6);
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[4] = r15;
              r6 = r6[3];
              r6 = r6.length;
              if (r6) { block = 440; continue; }
            case 409:
              handler = 791;
              r6 = r1[2];
              r15 = r6[4];
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 440:
              handler = 791;
              r6 = r1[2];
              r15 = r1[3];
              r15 = r15[68];
              r6 = r6[4];
              r16 = Reflect.apply(r15, r13, [r6]);
              r15 = r16.catch;
              r6 = make36515(r13);
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 503:
              handler = 791;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 526:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 535:
              handler = 791;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 554:
              handler = 791;
              if (r3 === r5) { block = 587; continue; }
              if (r3 === r4) { block = 568; continue; }
              r1[1] = r0;
              block = 657; continue;
            case 568:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 587:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 596:
              handler = 791;
              if (r3 === r5) { block = 782; continue; }
              if (r3 === r4) { block = 763; continue; }
              r1[3] = r12;
              r15 = H.scope(r12);
              r1[2] = r15;
              r6 = r1[0];
              r15[0] = r13;
              r15[1] = r13;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r1[1] = r6;
              if (r6 == r11) { block = 728; continue; }
            case 657:
              handler = 791;
              r15 = r1[2];
              r6 = r1[1];
              r15[0] = r6;
              r6 = r1[3];
              r1[4] = r5;
              r15 = r6[3];
              r16 = r15.default;
              r15 = r16.getItem;
              r6 = r6[14];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 728:
              handler = 791;
              r6 = r12[79];
              r15 = Reflect.apply(r6, r13, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 763:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 782:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 791:
              handler = -1;
              r6 = caught;
              r15 = r1[4];
              if (r14 === r15) { block = 810; continue; }
              r1[5] = r4;
              block = 59; continue;
            case 810:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 819:
              handler = -1;
              if (r3 === r5) { block = 851; continue; }
              if (r3 === r4) { block = 839; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 839:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 851:
              handler = -1;
              throw r0;
            case 853:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31699 · ?anon_0_
  function make31699(env) {
    return H.capture(function fn31699() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 422; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 385; continue; }
              handler = 374;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r8 = 0;
              if (r8 === r7) { block = 277; continue; }
              r5 = 1;
              if (r5 === r7) { block = 200; continue; }
              if (r3 === r5) { block = 191; continue; }
              if (r3 === r4) { block = 172; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r9 = r7[0];
              if (!r9) { block = 157; continue; }
              r7 = r7[0];
              r7 = r7.length;
              if (r7 === r8) { block = 157; continue; }
              r7 = r1[0];
              r9 = r1[1];
              r8 = {devices: null, ok: true};
              r10 = r9[32];
              r9 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9]);
              r8.devices = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 157:
              handler = 374;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 172:
              handler = 374;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 191:
              handler = 374;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 200:
              handler = 374;
              if (r3 === r5) { block = 268; continue; }
              if (r3 === r4) { block = 249; continue; }
              r7 = r1[1];
              r8 = r7[70];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 249:
              handler = 374;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 268:
              handler = 374;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 277:
              handler = 374;
              r5 = 1;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 346; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7[29];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 346:
              handler = 374;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 365:
              handler = 374;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 374:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 385:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 408; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 408:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 420:
              handler = -1;
              throw r0;
            case 422:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31700 · ?anon_0_
  function make31700(env) {
    return H.capture(function fn31700() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 315; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 281; continue; }
            case 47:
              handler = 253;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r9 === r6) { block = 162; continue; }
              if (r5 === r6) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 107; continue; }
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = "1";
              r10 = r0 === r6;
              r6 = {value: null, done: true};
              r6.value = r10;
              return r6;
            case 107:
              handler = 253;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 130:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 139:
              handler = 253;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 162:
              handler = 253;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r1[2] = r5;
              r6 = r8[3];
              r11 = r6.default;
              r10 = r11.getItem;
              r6 = r8[15];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 225:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 244:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 253:
              handler = -1;
              r6 = caught;
              r10 = r1[2];
              if (r9 === r10) { block = 272; continue; }
              r1[1] = r5;
              block = 47; continue;
            case 272:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 281:
              handler = -1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 301; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 301:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 313:
              handler = -1;
              throw r0;
            case 315:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31701 · ?anon_0_
  function make31701(env) {
    return H.capture(function fn31701() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 262; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 225; continue; }
              handler = 214;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 214;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 214;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 214;
              r5 = 1;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = env.p;
              r8 = r7[3];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r7[15];
              r7 = "1";
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 214;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 214;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 214:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 225:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 248; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 248:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 260:
              handler = -1;
              throw r0;
            case 262:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31702 · ?anon_0_
  function make31702(env) {
    return H.capture(function fn31702() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 255; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 218; continue; }
              handler = 207;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 207;
              r5 = 1;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r7 = env.p;
              r8 = r7[3];
              r9 = r8.default;
              r8 = r9.removeItem;
              r7 = r7[15];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 179:
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 198:
              handler = 207;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 207:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 218:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 241; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 241:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 253:
              handler = -1;
              throw r0;
            case 255:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31703 · ?anon_0_
  function make31703(env) {
    return H.capture(function fn31703() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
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
              if (r0 === r4) { block = 809; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r12 === r7) { block = 775; continue; }
            case 51:
              handler = 727;
              r2 = r4;
              r1[8] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 606; continue; }
              if (r5 === r12) { block = 581; continue; }
              if (r4 === r12) { block = 100; continue; }
              r12 = r1[6];
              r6 = r12;
              r1[7] = r5;
              r13 = r1[0];
              H.close(r13, true);
              throw r12;
            case 100:
              handler = 727;
              if (r3 === r5) { block = 572; continue; }
              if (r3 === r4) { block = 549; continue; }
              r12 = r1[4];
              r12[0] = r0;
              r13 = r12[0];
              if (r13) { block = 154; continue; }
              r1[7] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {};
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 154:
              handler = 727;
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r13 = r12[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              r12[1] = r13;
              r12 = r12[1];
              if (!r12) { block = 524; continue; }
              r12 = r1[4];
              r13 = r12[1];
              if (!(typeof r13 === "object")) { block = 524; continue; }
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r12 = r12[1];
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 524; continue; }
              r12 = r1[4];
              r13 = {};
              r12[2] = r13;
              r14 = H.globalValue("Object");
              r13 = r14.entries;
              r12 = r12[1];
              r12 = Reflect.apply(r13, r14, [r12]);
              r1[1] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[1] = r13;
              r1[0] = r12;
            case 278:
              handler = 727;
              r13 = r1[1];
              r12 = r1[0];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[0] = r12;
              if (r12 === r9) { block = 493; continue; }
              r1[7] = r4;
              r1[2] = r13;
              r12 = r13;
              r14 = H.begin(r12);
              r1[2] = r12;
              r1[3] = r9;
              r13 = r14;
              step = H.next(r13); if (step) { r12 = step.value; } else { r13 = r12 = void 0; };
              r16 = r13;
              r13 = r16 === r9;
              if (r13) { block = 344; continue; }
              r1[3] = r12;
            case 344:
              handler = 727;
              r14 = r1[4];
              r12 = r1[3];
              r14[3] = r12;
              r1[3] = r9;
              r12 = r16;
              if (r13) { block = 400; continue; }
              r15 = r1[2];
              r14 = r16;
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r15 = r14 === r9;
              r13 = r15;
              r12 = r14;
              if (r15) { block = 400; continue; }
              r1[3] = r16;
              r13 = r15;
              r12 = r14;
            case 400:
              handler = 727;
              r15 = r1[4];
              r14 = r1[3];
              r15[4] = r14;
              if (r13) { block = 418; continue; }
              H.close(r12, false);
            case 418:
              handler = 727;
              r12 = r1[4];
              r13 = r12[3];
              if (!r13) { block = 484; continue; }
              r13 = r12[4];
              if (!(typeof r13 === "number")) { block = 484; continue; }
              r14 = H.globalValue("Number");
              r13 = r14.isFinite;
              r12 = r12[4];
              r12 = Reflect.apply(r13, r14, [r12]);
              if (!r12) { block = 484; continue; }
              r12 = r1[4];
              r14 = r12[2];
              r13 = r12[3];
              r12 = r12[4];
              r14[r13] = r12;
            case 484:
              handler = 727;
              r1[7] = r5;
              block = 278; continue;
            case 493:
              handler = 727;
              r12 = r1[4];
              r13 = r12[2];
              r1[7] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 524:
              handler = 727;
              r1[7] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {};
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 549:
              handler = 727;
              r1[7] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 572:
              handler = 727;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 581:
              handler = 727;
              r1[7] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {};
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 606:
              handler = 727;
              if (r3 === r5) { block = 718; continue; }
              if (r3 === r4) { block = 699; continue; }
              r12 = H.scope(null);
              r1[4] = r12;
              r12[0] = r9;
              r12[1] = r9;
              r12[2] = r9;
              r12[3] = r9;
              r12[4] = r9;
              r1[7] = r5;
              r12 = r10[3];
              r14 = r12.default;
              r13 = r14.getItem;
              r12 = r10[16];
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[5] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 699:
              handler = 727;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 718:
              handler = 727;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 727:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 766; continue; }
              if (r5 === r12) { block = 757; continue; }
              r1[5] = r7;
              block = 51; continue;
            case 757:
              handler = -1;
              r1[5] = r5;
              block = 51; continue;
            case 766:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 775:
              handler = -1;
              if (r3 === r5) { block = 807; continue; }
              if (r3 === r4) { block = 795; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 795:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 807:
              handler = -1;
              throw r0;
            case 809:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31704 · ?anon_0_
  function make31704(env) {
    return H.capture(function fn31704(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 390; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 353; continue; }
              handler = 342;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 154; continue; }
              r5 = 1;
              if (r5 === r7) { block = 99; continue; }
              if (r3 === r5) { block = 90; continue; }
              if (!(r3 === r4)) { block = 107; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 90:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 99:
              handler = 342;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 107:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 126:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 154:
              handler = 342;
              r5 = 1;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r8 = env.p;
              r12 = r1[0];
              r7 = globalThis;
              r10 = H.globalValue("Object");
              r9 = r10.keys;
              r9 = Reflect.apply(r9, r10, [r12]);
              r9 = r9.length;
              r10 = r8[3];
              r10 = r10.default;
              if (r9) { block = 255; continue; }
              r11 = r10.removeItem;
              r9 = r8[16];
              r11 = Reflect.apply(r11, r10, [r9]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r11;
              return r9;
            case 255:
              handler = 342;
              r9 = r10.setItem;
              r8 = r8[16];
              r11 = H.globalValue("JSON");
              r7 = r11.stringify;
              r7 = Reflect.apply(r7, r11, [r12]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 314:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 333:
              handler = 342;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 342:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 353:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 376; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 376:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 388:
              handler = -1;
              throw r0;
            case 390:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31705 · ?anon_0_
  function make31705(env) {
    return H.capture(function fn31705(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 393; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 356; continue; }
              handler = 345;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 240; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 345;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 345;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 345;
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 212; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r11 = r7[1];
              r10 = r7[0];
              r9 = globalThis;
              r12 = H.globalValue("Date");
              r9 = r12.now;
              r9 = Reflect.apply(r9, r12, []);
              r11[r10] = r9;
              r9 = r8[81];
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 212:
              handler = 345;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 231:
              handler = 345;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 240:
              handler = 345;
              r5 = 1;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 317; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r7 = r7[79];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 317:
              handler = 345;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 336:
              handler = 345;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 345:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 356:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 391; continue; }
              if (r3 === r4) { block = 379; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 379:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 391:
              handler = -1;
              throw r0;
            case 393:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31706 · ?anon_0_
  function make31706(env) {
    return H.capture(function fn31706(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 418; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 381; continue; }
              handler = 370;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 265; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 370;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 370;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 370;
              if (r3 === r5) { block = 256; continue; }
              if (r3 === r4) { block = 237; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r8 in r7;
              if (r7) { block = 174; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 174:
              handler = 370;
              r7 = r1[1];
              r8 = r1[2];
              r10 = r7[1];
              r9 = r7[0];
              r9 = delete r10[r9];
              r9 = r8[81];
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 237:
              handler = 370;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 256:
              handler = 370;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 265:
              handler = 370;
              r5 = 1;
              if (r3 === r5) { block = 361; continue; }
              if (r3 === r4) { block = 342; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r7 = r7[79];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 342:
              handler = 370;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 361:
              handler = 370;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 370:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 381:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 404; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 404:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 416:
              handler = -1;
              throw r0;
            case 418:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31707 · ?anon_0_
  function make31707(env) {
    return H.capture(function fn31707() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 494; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              r5 = 1;
              if (r6 === r7) { block = 460; continue; }
            case 49:
              handler = 432;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 338; continue; }
              if (r5 === r6) { block = 245; continue; }
              if (r4 === r6) { block = 222; continue; }
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 190; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r1[2] = r10;
              r6 = r6[1];
              r6 = r6.ok;
              if (r6) { block = 135; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 135:
              handler = 432;
              r6 = r1[0];
              r12 = r1[1];
              r11 = r12[36];
              r12 = r12[2];
              r12 = r12.default;
              r6 = make36516(r6);
              r6 = Reflect.apply(r12, r8, [r6]);
              r11 = Reflect.apply(r11, r8, [r6]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 190:
              handler = 432;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 213:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 222:
              handler = 432;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 245:
              handler = 432;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 310; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r11 = r1[1];
              r1[2] = r5;
              r11 = r11[61];
              r6 = r6[0];
              r11 = Reflect.apply(r11, r8, [r8, r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 310:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 329:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 338:
              handler = 432;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r1[1] = r9;
              r6 = H.scope(r9);
              r1[0] = r6;
              r6[0] = r8;
              r6[1] = r8;
              r6 = r9[79];
              r11 = Reflect.apply(r6, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 404:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 423:
              handler = 432;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 432:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 451; continue; }
              r1[3] = r4;
              block = 49; continue;
            case 451:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 460:
              handler = -1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 480; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 480:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 492:
              handler = -1;
              throw r0;
            case 494:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31708 · ?anon_0_
  function make31708(env) {
    return H.capture(function fn31708(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 392; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 355; continue; }
              handler = 344;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 166; continue; }
              r5 = 1;
              if (r3 === r5) { block = 157; continue; }
              if (r3 === r4) { block = 138; continue; }
              r5 = r1[1];
              r10 = r1[2];
              r9 = r10[67];
              r8 = r9.set;
              r7 = r5[0];
              r7 = r7.deviceId;
              r11 = r10[66];
              r5 = r5[0];
              r10 = r5.session;
              r5 = void 0;
              r5 = Reflect.apply(r11, r5, [r10]);
              r5 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 138:
              handler = 344;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 157:
              handler = 344;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 166:
              handler = 344;
              r5 = 1;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 316; continue; }
              r12 = env.p;
              r1[2] = r12;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r11 = r12[4];
              r10 = r11.setGenericPassword;
              r8 = globalThis;
              r9 = H.globalValue("JSON");
              r8 = r9.stringify;
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = {service: null, accessible: null};
              r13 = r12[37];
              r12 = r7.deviceId;
              r7 = void 0;
              r7 = Reflect.apply(r13, r7, [r12]);
              r8.service = r7;
              r7 = r11.ACCESSIBLE;
              r7 = r7.WHEN_UNLOCKED_THIS_DEVICE_ONLY;
              r8.accessible = r7;
              r7 = "device";
              r7 = Reflect.apply(r10, r11, [r7, r9, r8]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 316:
              handler = 344;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 335:
              handler = 344;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 344:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 355:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 378; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 378:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 390:
              handler = -1;
              throw r0;
            case 392:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31709 · ?anon_0_
  function make31709(env) {
    return H.capture(function fn31709(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[16];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2327; continue; }
              r0 = arg2;
              r3 = arg1;
              r30 = r2;
              r7 = 3;
              r29 = 4;
              r28 = 8;
              r27 = 10;
              r26 = 11;
              r25 = 19;
              r24 = 5;
              r5 = 1;
              r23 = 0;
              r22 = env.p;
              r21 = void 0;
              r20 = globalThis;
              r19 = 6;
              r18 = 7;
              r17 = "devices";
              r16 = 14;
              r15 = 12;
              r14 = 16;
              r13 = 17;
              r12 = true;
              r11 = 9;
              r10 = 13;
              r9 = 15;
              r8 = 18;
              if (r30 === r7) { block = 2293; continue; }
            case 105:
              handler = 2193;
              r2 = r4;
              r1[16] = r4;
              r30 = r1[15];
              switch (r30) {
                case 0: block = 2044; break;
                case 1: block = 1936; break;
                case 2: block = 1585; break;
                case 3: block = 1565; break;
                case 4: block = 1545; break;
                case 5: block = 1470; break;
                case 6: block = 1084; break;
                case 7: block = 951; break;
                case 8: block = 881; break;
                case 9: block = 845; break;
                case 10: block = 825; break;
                case 11: block = 755; break;
                case 12: block = 695; break;
                case 13: block = 646; break;
                case 14: block = 542; break;
                case 15: block = 493; break;
                case 16: block = 362; break;
                case 17: block = 326; break;
                case 18: block = 134; break;
                default: block = 2173;
              }
              continue;
            case 134:
              handler = 2193;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r30 = r1[11];
              r32 = r1[12];
              r33 = r30[0];
              r31 = r33.slice;
              r31 = Reflect.apply(r31, r33, []);
              r32[22] = r31;
              r30 = r30[0];
              r1[9] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[9] = r31;
              r1[8] = r30;
            case 195:
              handler = 2193;
              r31 = r1[9];
              r30 = r1[8];
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r1[8] = r30;
              if (r30 === r21) { block = 279; continue; }
              r30 = r1[11];
              r34 = r1[12];
              r1[13] = r19;
              r30[8] = r31;
              r33 = r34[67];
              r32 = r33.set;
              r31 = r30[8];
              r31 = r31.deviceId;
              r34 = r34[66];
              r30 = r30[8];
              r30 = r30.session;
              r30 = Reflect.apply(r34, r21, [r30]);
              r30 = Reflect.apply(r32, r33, [r31, r30]);
              r1[13] = r23;
              block = 195; continue;
            case 279:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: void 0, done: true};
              return r30;
            case 298:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 317:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 326:
              handler = 2193;
              if (r3 === r5) { block = 353; continue; }
              if (!(r3 === r4)) { block = 370; continue; }
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 353:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 362:
              handler = 2193;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 465; continue; }
            case 370:
              handler = 2193;
              r30 = r1[11];
              r31 = r1[12];
              r32 = r31[3];
              r33 = r32.default;
              r32 = r33.setItem;
              r31 = r31[9];
              r35 = H.globalValue("JSON");
              r34 = r35.stringify;
              r37 = r30[0];
              r36 = r37.map;
              r30 = make36522(r21);
              r30 = Reflect.apply(r36, r37, [r30]);
              r30 = Reflect.apply(r34, r35, [r30]);
              r31 = Reflect.apply(r32, r33, [r31, r30]);
              r1[15] = r8;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 465:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 484:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 493:
              handler = 2193;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 510; continue; }
              r1[13] = r7;
              block = 654; continue;
            case 510:
              handler = 2193;
              r1[13] = r23;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 533:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 542:
              handler = 2193;
              if (r3 === r5) { block = 637; continue; }
              if (r3 === r4) { block = 614; continue; }
              r30 = r1[11];
              r31 = r1[12];
              r31 = r31[53];
              r33 = H.globalValue("Object");
              r32 = r33.keys;
              r30 = r30[2];
              r30 = Reflect.apply(r32, r33, [r30]);
              r31 = Reflect.apply(r31, r21, [r30]);
              r1[15] = r9;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 614:
              handler = 2193;
              r1[13] = r23;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 637:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 646:
              handler = 2193;
              if (r3 === r5) { block = 686; continue; }
              if (r3 === r4) { block = 663; continue; }
            case 654:
              handler = 2193;
              r1[13] = r23;
              block = 959; continue;
            case 663:
              handler = 2193;
              r1[13] = r23;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 686:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 695:
              handler = 2193;
              if (r3 === r5) { block = 746; continue; }
              if (r3 === r4) { block = 712; continue; }
              r1[13] = r7;
              block = 1142; continue;
            case 712:
              handler = 2193;
              r1[13] = r7;
              r30 = r1[6];
              H.close(r30, false);
              r1[13] = r23;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 746:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 755:
              handler = 2193;
              r31 = r1[11];
              r30 = r1[12];
              r6 = r1[14];
              r1[13] = r7;
              r31[6] = r12;
              r30 = r30[75];
              r32 = Reflect.apply(r30, r21, []);
              r31 = r32.catch;
              r30 = make36519(r21);
              r31 = Reflect.apply(r31, r32, [r30]);
              r1[15] = r10;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 825:
              handler = 2193;
              r30 = r1[14];
              r6 = r30;
              r1[13] = r7;
              r31 = r1[6];
              H.close(r31, true);
              throw r30;
            case 845:
              handler = 2193;
              if (r3 === r5) { block = 872; continue; }
              if (!(r3 === r4)) { block = 959; continue; }
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 872:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 881:
              handler = 2193;
              r31 = r1[11];
              r30 = r1[12];
              r6 = r1[14];
              r1[13] = r23;
              r31[6] = r12;
              r30 = r30[75];
              r32 = Reflect.apply(r30, r21, []);
              r31 = r32.catch;
              r30 = make36520(r21);
              r31 = Reflect.apply(r31, r32, [r30]);
              r1[15] = r11;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 951:
              handler = 2193;
              if (r3 === r5) { block = 1075; continue; }
              if (r3 === r4) { block = 1056; continue; }
            case 959:
              handler = 2193;
              r31 = r1[11];
              r30 = r31[6];
              r32 = r1[12];
              r32 = r32[68];
              r31 = r31[0];
              r31 = Reflect.apply(r32, r21, [r31]);
              if (r30) { block = 1029; continue; }
              r32 = r31.catch;
              r30 = make36521(r21);
              r32 = Reflect.apply(r32, r31, [r30]);
              r1[15] = r13;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r32;
              return r30;
            case 1029:
              handler = 2193;
              r1[15] = r14;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1056:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1075:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1084:
              handler = 2193;
              if (r3 === r5) { block = 1461; continue; }
              if (r3 === r4) { block = 1442; continue; }
              r30 = r1[11];
              r30[6] = r0;
              r31 = r30[6];
              if (r31) { block = 1367; continue; }
              r1[13] = r7;
              r31 = r30[0];
              r1[7] = r31;
              r32 = r31;
              r31 = H.begin(r32);
              r1[7] = r32;
              r1[6] = r31;
            case 1142:
              handler = 2193;
              r32 = r1[7];
              r31 = r1[6];
              step = H.next(r31); if (step) { r32 = step.value; } else { r31 = r32 = void 0; };
              r1[6] = r31;
              if (r31 === r21) { block = 1261; continue; }
              r31 = r1[11];
              r1[13] = r29;
              r31[7] = r32;
              r32 = r31[1];
              if (!r32) { block = 1213; continue; }
              r33 = r31[1];
              r32 = r33.has;
              r31 = r31[7];
              r31 = r31.deviceId;
              r31 = Reflect.apply(r32, r33, [r31]);
              if (r31) { block = 1213; continue; }
              r1[13] = r7;
              block = 1142; continue;
            case 1213:
              handler = 2193;
              r31 = r1[11];
              r32 = r1[12];
              r32 = r32[88];
              r31 = r31[7];
              r32 = Reflect.apply(r32, r21, [r31]);
              r1[15] = r15;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1261:
              handler = 2193;
              r31 = r1[11];
              r35 = r1[12];
              r1[13] = r24;
              r34 = r35[4];
              r33 = r34.setGenericPassword;
              r36 = H.globalValue("JSON");
              r32 = r36.stringify;
              r31 = r31[0];
              r32 = Reflect.apply(r32, r36, [r31]);
              r31 = {service: null, accessible: null};
              r35 = r35[13];
              r31.service = r35;
              r35 = r34.ACCESSIBLE;
              r35 = r35.WHEN_UNLOCKED_THIS_DEVICE_ONLY;
              r31.accessible = r35;
              r32 = Reflect.apply(r33, r34, [r17, r32, r31]);
              r1[15] = r16;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r32;
              return r31;
            case 1367:
              handler = 2193;
              r31 = r1[12];
              r31 = r31[53];
              r33 = H.globalValue("Object");
              r32 = r33.keys;
              r30 = r30[2];
              r30 = Reflect.apply(r32, r33, [r30]);
              r32 = Reflect.apply(r31, r21, [r30]);
              r31 = r32.catch;
              r30 = make36518(r21);
              r31 = Reflect.apply(r31, r32, [r30]);
              r1[15] = r18;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1442:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1461:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1470:
              handler = 2193;
              if (r3 === r5) { block = 1536; continue; }
              if (r3 === r4) { block = 1517; continue; }
              r30 = r1[12];
              r30 = r30[73];
              r31 = Reflect.apply(r30, r21, []);
              r1[15] = r19;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1517:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1536:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1545:
              handler = 2193;
              r30 = r1[14];
              r6 = r30;
              r1[13] = r23;
              r31 = r1[4];
              H.close(r31, true);
              throw r30;
            case 1565:
              handler = 2193;
              r30 = r1[14];
              r6 = r30;
              r1[13] = r23;
              r31 = r1[2];
              H.close(r31, true);
              throw r30;
            case 1585:
              handler = 2193;
              if (r3 === r5) { block = 1927; continue; }
              if (r3 === r4) { block = 1908; continue; }
              r31 = r1[10];
              r30 = r1[11];
              r32 = void 0;
              r41 = r32;
              r40 = r0;
              r31 = Reflect.construct(r31, [r40]);
              r31 = H.isObject(r31) ? r31 : r32;
              r30[3] = r31;
              r30 = r30[0];
              r1[3] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[3] = r31;
              r1[2] = r30;
            case 1651:
              handler = 2193;
              r31 = r1[3];
              r30 = r1[2];
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r1[2] = r30;
              if (r30 === r21) { block = 1749; continue; }
              r30 = r1[11];
              r1[13] = r5;
              r30[4] = r31;
              r31 = r30[1];
              if (!r31) { block = 1716; continue; }
              r32 = r30[1];
              r31 = r32.has;
              r30 = r30[4];
              r30 = r30.deviceId;
              r30 = Reflect.apply(r31, r32, [r30]);
              if (!r30) { block = 1743; continue; }
            case 1716:
              handler = 2193;
              r30 = r1[11];
              r32 = r30[3];
              r31 = r32.add;
              r30 = r30[4];
              r30 = r30.deviceId;
              r30 = Reflect.apply(r31, r32, [r30]);
            case 1743:
              handler = 2193;
              r1[13] = r23;
              block = 1651; continue;
            case 1749:
              handler = 2193;
              r30 = r1[11];
              r32 = H.globalValue("Object");
              r31 = r32.keys;
              r30 = r30[2];
              r30 = Reflect.apply(r31, r32, [r30]);
              r1[5] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[5] = r31;
              r1[4] = r30;
            case 1791:
              handler = 2193;
              r31 = r1[5];
              r30 = r1[4];
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r1[4] = r30;
              if (r30 === r21) { block = 1847; continue; }
              r30 = r1[11];
              r1[13] = r4;
              r30[5] = r31;
              r32 = r30[3];
              r31 = r32.add;
              r30 = r30[5];
              r30 = Reflect.apply(r31, r32, [r30]);
              r1[13] = r23;
              block = 1791; continue;
            case 1847:
              handler = 2193;
              r30 = r1[11];
              r31 = r1[12];
              r31 = r31[53];
              r39 = r30[3];
              r30 = [];
              r40 = r30;
              r38 = 0;
              r32 = H.append(r40, r39, r38);
              r31 = Reflect.apply(r31, r21, [r30]);
              r1[15] = r24;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1908:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1927:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1936:
              handler = 2193;
              if (r3 === r5) { block = 2035; continue; }
              if (r3 === r4) { block = 2016; continue; }
              r31 = r1[11];
              r30 = r1[12];
              r31[2] = r0;
              r31 = H.globalValue("Set");
              r1[10] = r31;
              r30 = r30[51];
              r32 = Reflect.apply(r30, r21, []);
              r31 = r32.catch;
              r30 = make36517(r21);
              r31 = Reflect.apply(r31, r32, [r30]);
              r1[15] = r4;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 2016:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 2035:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 2044:
              handler = 2193;
              if (r3 === r5) { block = 2164; continue; }
              if (r3 === r4) { block = 2145; continue; }
              r1[12] = r22;
              r30 = H.scope(null);
              r1[11] = r30;
              r31 = r1[0];
              r30[0] = r31;
              r31 = r1[1];
              r30[1] = r31;
              r30[2] = r21;
              r30[3] = r21;
              r30[4] = r21;
              r30[5] = r21;
              r30[6] = r21;
              r30[7] = r21;
              r30[8] = r21;
              r30 = r22[79];
              r31 = Reflect.apply(r30, r21, []);
              r1[15] = r5;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 2145:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 2164:
              handler = 2193;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 2173:
              handler = 2193;
              r30 = r1[14];
              r6 = r30;
              r1[13] = r23;
              r31 = r1[8];
              H.close(r31, true);
              throw r30;
            case 2193:
              handler = -1;
              r30 = caught;
              r6 = r30;
              r1[14] = r30;
              r30 = r1[13];
              if (r23 === r30) { block = 2284; continue; }
              if (r5 === r30) { block = 2275; continue; }
              if (r4 === r30) { block = 2266; continue; }
              if (r7 === r30) { block = 2257; continue; }
              if (r29 === r30) { block = 2248; continue; }
              if (r24 === r30) { block = 2239; continue; }
              r1[15] = r25;
              block = 105; continue;
            case 2239:
              handler = -1;
              r1[15] = r26;
              block = 105; continue;
            case 2248:
              handler = -1;
              r1[15] = r27;
              block = 105; continue;
            case 2257:
              handler = -1;
              r1[15] = r28;
              block = 105; continue;
            case 2266:
              handler = -1;
              r1[15] = r29;
              block = 105; continue;
            case 2275:
              handler = -1;
              r1[15] = r7;
              block = 105; continue;
            case 2284:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 2293:
              handler = -1;
              if (r3 === r5) { block = 2325; continue; }
              if (r3 === r4) { block = 2313; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2313:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2325:
              handler = -1;
              throw r0;
            case 2327:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
              r40 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r40);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31710 · ?anon_0_
  function make31710(env) {
    return H.capture(function fn31710(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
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
              if (r0 === r4) { block = 995; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 5;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = 4;
              r8 = null;
              if (r14 === r7) { block = 961; continue; }
            case 57:
              handler = 913;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r12 === r14) { block = 803; continue; }
              if (r5 === r14) { block = 583; continue; }
              if (r4 === r14) { block = 482; continue; }
              if (r7 === r14) { block = 445; continue; }
              if (r9 === r14) { block = 120; continue; }
              r14 = r1[5];
              r6 = r14;
              r1[6] = r5;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 120:
              handler = 913;
              if (r3 === r5) { block = 436; continue; }
              if (r3 === r4) { block = 389; continue; }
              r14 = r1[3];
              r14[3] = r0;
              r14 = r14[3];
              r14 = r14.ok;
              if (!r14) { block = 300; continue; }
              r14 = r1[3];
              r16 = r1[4];
              r15 = r14[3];
              r17 = r15.devices;
              r15 = r17.slice;
              r15 = Reflect.apply(r15, r17, []);
              r16[22] = r15;
              r14 = r14[3];
              r14 = r14.devices;
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 216:
              handler = 913;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[1] = r14;
              if (r14 === r10) { block = 300; continue; }
              r14 = r1[3];
              r18 = r1[4];
              r1[6] = r4;
              r14[4] = r15;
              r17 = r18[67];
              r16 = r17.set;
              r15 = r14[4];
              r15 = r15.deviceId;
              r18 = r18[66];
              r14 = r14[4];
              r14 = r14.session;
              r14 = Reflect.apply(r18, r10, [r14]);
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              r1[6] = r5;
              block = 216; continue;
            case 300:
              handler = 913;
              r14 = r1[3];
              r15 = {};
              r19 = r14[3];
              r20 = r15;
              r16 = H.spread(r20, r19);
              r14 = r14[3];
              r16 = r14.devices;
              r14 = r16.slice;
              r14 = Reflect.apply(r14, r16, []);
              H.own(r15, "devices", r14);
              r1[6] = r12;
              r16 = r1[3];
              r14 = r1[4];
              r17 = r14[23];
              r16 = r16[2];
              if (!(r17 === r16)) { block = 370; continue; }
              r14[23] = r8;
            case 370:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 389:
              handler = 913;
              r1[6] = r12;
              r15 = r1[3];
              r14 = r1[4];
              r16 = r14[23];
              r15 = r15[2];
              if (!(r16 === r15)) { block = 417; continue; }
              r14[23] = r8;
            case 417:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 436:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 445:
              handler = 913;
              r16 = r1[3];
              r15 = r1[4];
              r14 = r1[5];
              r6 = r14;
              r1[6] = r12;
              r17 = r15[23];
              r16 = r16[2];
              if (!(r17 === r16)) { block = 480; continue; }
              r15[23] = r8;
            case 480:
              handler = 913;
              throw r14;
            case 482:
              handler = 913;
              if (r3 === r5) { block = 574; continue; }
              if (r3 === r4) { block = 555; continue; }
              r14 = r1[3];
              r14[1] = r0;
              r15 = {};
              r19 = r14[1];
              r20 = r15;
              r16 = H.spread(r20, r19);
              r14 = r14[1];
              r16 = r14.devices;
              r14 = r16.slice;
              r14 = Reflect.apply(r14, r16, []);
              H.own(r15, "devices", r14);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 555:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 574:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 583:
              handler = 913;
              if (r3 === r5) { block = 794; continue; }
              if (r3 === r4) { block = 775; continue; }
              r14 = r1[4];
              r15 = r14[22];
              if (r15) { block = 724; continue; }
              r15 = r14[23];
              if (r15) { block = 693; continue; }
              r15 = r1[3];
              r16 = r14[2];
              r17 = r16.default;
              r16 = make36523(r15);
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = Reflect.apply(r16, r10, []);
              r15[2] = r16;
              r15 = r15[2];
              r14[23] = r15;
              r15 = r1[3];
              r1[6] = r5;
              r16 = r15[2];
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 693:
              handler = 913;
              r16 = r14[23];
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 724:
              handler = 913;
              r15 = {devices: null, ok: true};
              r16 = r14[32];
              r14 = r14[22];
              r16 = Reflect.apply(r16, r10, [r14]);
              r14 = r16.slice;
              r14 = Reflect.apply(r14, r16, []);
              r15.devices = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 775:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 794:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 803:
              handler = 913;
              if (r3 === r5) { block = 904; continue; }
              if (r3 === r4) { block = 885; continue; }
              r1[4] = r11;
              r14 = H.scope(r11);
              r1[3] = r14;
              r15 = r1[0];
              r14[0] = r15;
              r14[1] = r10;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r14 = r11[29];
              r15 = Reflect.apply(r14, r10, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 885:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 904:
              handler = 913;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 913:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r12 === r14) { block = 952; continue; }
              if (r5 === r14) { block = 943; continue; }
              r1[7] = r13;
              block = 57; continue;
            case 943:
              handler = -1;
              r1[7] = r7;
              block = 57; continue;
            case 952:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 961:
              handler = -1;
              if (r3 === r5) { block = 993; continue; }
              if (r3 === r4) { block = 981; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 981:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 993:
              handler = -1;
              throw r0;
            case 995:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31711 · ?anon_0_
  function make31711(env) {
    return H.capture(function fn31711() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 247; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 210; continue; }
              handler = 199;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 120; continue; }
              r5 = 1;
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 92; continue; }
              r7 = r0.devices;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 92:
              handler = 199;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 111:
              handler = 199;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 120:
              handler = 199;
              r5 = 1;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 171; continue; }
              r7 = env.p;
              r8 = r7[92];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 171:
              handler = 199;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 190:
              handler = 199;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 199:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 210:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 233; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 233:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 245:
              handler = -1;
              throw r0;
            case 247:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31712 · ?anon_0_
  function make31712(env) {
    return H.capture(function fn31712() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 363; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              if (r6 === r7) { block = 329; continue; }
            case 49:
              handler = 301;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 196; continue; }
              if (r5 === r6) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 145; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              r12 = null;
              if (!r13) { block = 122; continue; }
              r13 = r6[0];
              r6 = r13.trim;
              r6 = Reflect.apply(r6, r13, []);
              r12 = null;
              if (!r6) { block = 122; continue; }
              r6 = r1[0];
              r12 = r6[0];
            case 122:
              handler = 301;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 145:
              handler = 301;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 168:
              handler = 301;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 177:
              handler = 301;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 196:
              handler = 301;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r1[2] = r5;
              r6 = r10[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[8];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 273:
              handler = 301;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 292:
              handler = 301;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 301:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 320; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 320:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 329:
              handler = -1;
              if (r3 === r5) { block = 361; continue; }
              if (r3 === r4) { block = 349; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 349:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 361:
              handler = -1;
              throw r0;
            case 363:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31713 · ?anon_0_
  function make31713(env) {
    return H.capture(function fn31713(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 402; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 365; continue; }
              handler = 354;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 154; continue; }
              r5 = 1;
              if (r5 === r7) { block = 99; continue; }
              if (r3 === r5) { block = 90; continue; }
              if (!(r3 === r4)) { block = 107; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 90:
              handler = 354;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 99:
              handler = 354;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 107:
              handler = 354;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 126:
              handler = 354;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 354;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 154:
              handler = 354;
              r5 = 1;
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 326; continue; }
              r7 = env.p;
              r10 = r1[0];
              r11 = r7[0];
              r8 = r7[1];
              r8 = r8[9];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.setLedgerActiveDevice;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (!r10) { block = 223; continue; }
              r8 = r10.trim;
              r8 = Reflect.apply(r8, r10, []);
              if (r8) { block = 274; continue; }
            case 223:
              handler = 354;
              r8 = r7[3];
              r11 = r8.default;
              r9 = r11.removeItem;
              r8 = r7[8];
              r9 = Reflect.apply(r9, r11, [r8]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 274:
              handler = 354;
              r8 = r7[3];
              r9 = r8.default;
              r8 = r9.setItem;
              r7 = r7[8];
              r7 = Reflect.apply(r8, r9, [r7, r10]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 326:
              handler = 354;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 345:
              handler = 354;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 354:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 365:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 388; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 388:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 400:
              handler = -1;
              throw r0;
            case 402:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31714 · ?anon_0_
  function make31714(env) {
    return H.capture(function fn31714() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 315; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 281; continue; }
            case 47:
              handler = 253;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r9 === r6) { block = 162; continue; }
              if (r5 === r6) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 107; continue; }
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = "1";
              r10 = r0 === r6;
              r6 = {value: null, done: true};
              r6.value = r10;
              return r6;
            case 107:
              handler = 253;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 130:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 139:
              handler = 253;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 162:
              handler = 253;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r1[2] = r5;
              r6 = r8[3];
              r11 = r6.default;
              r10 = r11.getItem;
              r6 = r8[11];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 225:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 244:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 253:
              handler = -1;
              r6 = caught;
              r10 = r1[2];
              if (r9 === r10) { block = 272; continue; }
              r1[1] = r5;
              block = 47; continue;
            case 272:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 281:
              handler = -1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 301; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 301:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 313:
              handler = -1;
              throw r0;
            case 315:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31715 · ?anon_0_
  function make31715(env) {
    return H.capture(function fn31715() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 295; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = "1";
              if (r6 === r7) { block = 261; continue; }
            case 53:
              handler = 233;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[2] = r10;
              block = 122; continue;
            case 86:
              handler = 233;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 118:
              handler = 233;
              r1[2] = r10;
            case 122:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 233;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r1[2] = r5;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.setItem;
              r6 = r9[11];
              r11 = Reflect.apply(r11, r12, [r6, r8]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 205:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 224:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 233:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 252; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 252:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 261:
              handler = -1;
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 281; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 281:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 293:
              handler = -1;
              throw r0;
            case 295:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31716 · ?anon_0_
  function make31716(env) {
    return H.capture(function fn31716() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 315; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 281; continue; }
            case 47:
              handler = 253;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r9 === r6) { block = 162; continue; }
              if (r5 === r6) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 107; continue; }
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = "1";
              r10 = r0 === r6;
              r6 = {value: null, done: true};
              r6.value = r10;
              return r6;
            case 107:
              handler = 253;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 130:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 139:
              handler = 253;
              r1[2] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 162:
              handler = 253;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r1[2] = r5;
              r6 = r8[3];
              r11 = r6.default;
              r10 = r11.getItem;
              r6 = r8[12];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 225:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 244:
              handler = 253;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 253:
              handler = -1;
              r6 = caught;
              r10 = r1[2];
              if (r9 === r10) { block = 272; continue; }
              r1[1] = r5;
              block = 47; continue;
            case 272:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 281:
              handler = -1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 301; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 301:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 313:
              handler = -1;
              throw r0;
            case 315:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31717 · ?anon_0_
  function make31717(env) {
    return H.capture(function fn31717() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 295; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = "1";
              if (r6 === r7) { block = 261; continue; }
            case 53:
              handler = 233;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[2] = r10;
              block = 122; continue;
            case 86:
              handler = 233;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 118:
              handler = 233;
              r1[2] = r10;
            case 122:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 233;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r1[2] = r5;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.setItem;
              r6 = r9[12];
              r11 = Reflect.apply(r11, r12, [r6, r8]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 205:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 224:
              handler = 233;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 233:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 252; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 252:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 261:
              handler = -1;
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 281; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 281:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 293:
              handler = -1;
              throw r0;
            case 295:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31718 · ?anon_0_
  function make31718(env) {
    return H.capture(function fn31718() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 443; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 409; continue; }
            case 51:
              handler = 381;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 272; continue; }
              if (r5 === r6) { block = 253; continue; }
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 221; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r12 = r6[0];
              if (r12) { block = 128; continue; }
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 128:
              handler = 381;
              r14 = H.globalValue("JSON");
              r13 = r14.parse;
              r12 = r6[0];
              r12 = Reflect.apply(r13, r14, [r12]);
              r6[1] = r12;
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r6 = r6[1];
              r12 = Reflect.apply(r12, r13, [r6]);
              if (!r12) { block = 198; continue; }
              r6 = r1[0];
              r14 = r6[1];
              r13 = r14.some;
              r6 = make36524(r9);
              r12 = Reflect.apply(r13, r14, [r6]);
            case 198:
              handler = 381;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 221:
              handler = 381;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 244:
              handler = 381;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 253:
              handler = 381;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 272:
              handler = 381;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r6[1] = r9;
              r1[2] = r5;
              r6 = r10[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[9];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 353:
              handler = 381;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 372:
              handler = 381;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 381:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 400; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 400:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 409:
              handler = -1;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 429; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 429:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 441:
              handler = -1;
              throw r0;
            case 443:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31719 · ?anon_0_
  function make31719(env) {
    return H.capture(function fn31719(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 294; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 257; continue; }
              handler = 246;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 246;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 246;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 246;
              r5 = 1;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r10 = env.p;
              r7 = H.scope(r10);
              r8 = r1[0];
              r7[0] = r8;
              r11 = r10[19];
              r8 = r8.deviceId;
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r7[1] = r8;
              r8 = r10[36];
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36525(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 246;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 246;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 246:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 257:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 280; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 280:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 292:
              handler = -1;
              throw r0;
            case 294:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31720 · ?anon_0_
  function make31720(env) {
    return H.capture(function fn31720(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 425; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 388; continue; }
              handler = 377;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 216; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 377;
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 188; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[98];
              r10 = r8[45];
              r7 = r7[0];
              r8 = void 0;
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = Reflect.apply(r9, r8, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 188:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 207:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 216:
              handler = 377;
              r5 = 1;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 349; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r11 = r1[0];
              r8[0] = r11;
              r8 = globalThis;
              r9 = H.globalValue("Date");
              r8 = r9.now;
              r10 = Reflect.apply(r8, r9, []);
              r9 = r7[106];
              r8 = {deviceId: null, session: null, addedAt: null, boundAt: null, lastUsedAt: null};
              r12 = r7[45];
              r7 = void 0;
              r12 = Reflect.apply(r12, r7, [r11]);
              r8.deviceId = r12;
              r8.session = r11;
              r8.addedAt = r10;
              r8.boundAt = r10;
              r8.lastUsedAt = r10;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 349:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 368:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 377:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 388:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 411; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 411:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 423:
              handler = -1;
              throw r0;
            case 425:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31721 · ?anon_0_
  function make31721(env) {
    return H.capture(function fn31721(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 500; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 463; continue; }
              handler = 452;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 317; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 145; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 452;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 102:
              handler = 452;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r7 = r1[1];
              r8 = r7[1];
              r7 = null;
              r9 = r8 == r7;
              r10 = void 0;
              r7 = void 0;
              if (r9) { block = 142; continue; }
              r7 = r8.session;
            case 142:
              handler = 452;
              if (r7) { block = 206; continue; }
            case 145:
              handler = 452;
              r7 = r1[1];
              r8 = r1[2];
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.clearTransferLedger;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 206:
              handler = 452;
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[12];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.purgeDeviceCaches;
              r7 = r7[1];
              r8 = r7.session;
              r7 = {skipOutbox: true};
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 289:
              handler = 452;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 308:
              handler = 452;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 317:
              handler = 452;
              r5 = 1;
              if (r3 === r5) { block = 443; continue; }
              if (r3 === r4) { block = 424; continue; }
              r10 = env.p;
              r1[2] = r10;
              r7 = H.scope(r10);
              r1[1] = r7;
              r11 = r1[0];
              r7[0] = r11;
              r9 = void 0;
              r7[1] = r9;
              r8 = r10[20];
              r8 = Reflect.apply(r8, r9, [r11]);
              r8 = r10[36];
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36526(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 424:
              handler = 452;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 443:
              handler = 452;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 452:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 463:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 498; continue; }
              if (r3 === r4) { block = 486; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 486:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 498:
              handler = -1;
              throw r0;
            case 500:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31722 · ?anon_0_
  function make31722(env) {
    return H.capture(function fn31722() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 558; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              r5 = 1;
              if (r12 === r7) { block = 524; continue; }
            case 51:
              handler = 489;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 347; continue; }
              if (r5 === r12) { block = 150; continue; }
              if (r4 === r12) { block = 130; continue; }
              if (r3 === r5) { block = 121; continue; }
              if (r3 === r4) { block = 91; continue; }
              r1[5] = r11;
              block = 190; continue;
            case 91:
              handler = 489;
              r1[5] = r11;
              r12 = r1[0];
              H.close(r12, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 121:
              handler = 489;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 130:
              handler = 489;
              r12 = r1[4];
              r6 = r12;
              r1[5] = r11;
              r13 = r1[0];
              H.close(r13, true);
              throw r12;
            case 150:
              handler = 489;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 319; continue; }
              r12 = r1[2];
              r12 = r12[0];
              r1[1] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[1] = r13;
              r1[0] = r12;
            case 190:
              handler = 489;
              r13 = r1[1];
              r12 = r1[0];
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r1[0] = r12;
              if (r12 === r9) { block = 300; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r1[5] = r5;
              r12[1] = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[13];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.clearDraftsForDevice;
              r12 = r12[1];
              r14 = Reflect.apply(r13, r9, [r12]);
              r13 = r14.catch;
              r12 = make36528(r9);
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 300:
              handler = 489;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 319:
              handler = 489;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 338:
              handler = 489;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 347:
              handler = 489;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 461; continue; }
              r1[3] = r10;
              r12 = H.scope(r10);
              r1[2] = r12;
              r12[0] = r9;
              r12[1] = r9;
              r13 = H.globalValue("Set");
              r14 = void 0;
              r16 = r14;
              r13 = Reflect.construct(r13, []);
              r13 = H.isObject(r13) ? r13 : r14;
              r12[0] = r13;
              r13 = r10[36];
              r14 = r10[2];
              r14 = r14.default;
              r12 = make36527(r12);
              r12 = Reflect.apply(r14, r9, [r12]);
              r13 = Reflect.apply(r13, r9, [r12]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 461:
              handler = 489;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 480:
              handler = 489;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 489:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 515; continue; }
              r1[6] = r4;
              block = 51; continue;
            case 515:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 524:
              handler = -1;
              if (r3 === r5) { block = 556; continue; }
              if (r3 === r4) { block = 544; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 544:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 556:
              handler = -1;
              throw r0;
            case 558:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31723 · ?anon_0_
  function make31723(env) {
    return H.capture(function fn31723(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 297; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 260; continue; }
              handler = 249;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 249;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 249;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 249;
              r5 = 1;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r10 = env.p;
              r7 = H.scope(r10);
              r11 = r1[0];
              r7[0] = r11;
              r8 = r1[1];
              r7[1] = r8;
              r8 = r10[19];
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r11]);
              r7[2] = r8;
              r8 = r10[36];
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36529(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 221:
              handler = 249;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 240:
              handler = 249;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 249:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 260:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 283; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 283:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 295:
              handler = -1;
              throw r0;
            case 297:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31724 · ?anon_0_
  function make31724(env) {
    return H.capture(function fn31724(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 321; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 284; continue; }
              handler = 273;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 172; continue; }
              r5 = 1;
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 144; continue; }
              r5 = r1[1];
              r8 = r0.find;
              r7 = make36530(r5);
              r7 = Reflect.apply(r8, r0, [r7]);
              r5[1] = r7;
              r5 = r5[1];
              r8 = null;
              r10 = r5 == r8;
              r7 = void 0;
              if (r10) { block = 125; continue; }
              r5 = r5.session;
              r8 = r5 == r8;
              r7 = void 0;
              if (r8) { block = 125; continue; }
              r7 = r5.historyKey;
            case 125:
              handler = 273;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 144:
              handler = 273;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 163:
              handler = 273;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 172:
              handler = 273;
              r5 = 1;
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 245; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r8 = r1[0];
              r7[0] = r8;
              r8 = void 0;
              r7[1] = r8;
              r7 = env.p;
              r7 = r7[94];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 245:
              handler = 273;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 264:
              handler = 273;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 273:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 284:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 307; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 307:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 319:
              handler = -1;
              throw r0;
            case 321:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31725 · ?anon_0_
  function make31725(env) {
    return H.capture(function fn31725(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 500; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 463; continue; }
              handler = 452;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 317; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 452;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 452;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 452;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r7 = r1[2];
              r9 = r0.find;
              r8 = make36531(r7);
              r8 = Reflect.apply(r9, r0, [r8]);
              r7[2] = r8;
              r8 = r7[2];
              r7 = null;
              r9 = r8 == r7;
              r10 = void 0;
              r7 = void 0;
              if (r9) { block = 180; continue; }
              r7 = r8.session;
            case 180:
              handler = 452;
              if (r7) { block = 202; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 202:
              handler = 452;
              r12 = r1[2];
              r7 = r1[3];
              r9 = r7[113];
              r8 = r12[0];
              r7 = {session: null};
              r11 = {};
              r13 = r12[2];
              r14 = r13.session;
              r15 = r11;
              r13 = H.spread(r15, r14);
              r12 = r12[1];
              H.own(r11, "historyKey", r12);
              r7.session = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 289:
              handler = 452;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 308:
              handler = 452;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 317:
              handler = 452;
              r5 = 1;
              if (r3 === r5) { block = 443; continue; }
              if (r3 === r4) { block = 424; continue; }
              r7 = env.p;
              r1[3] = r7;
              r10 = H.scope(null);
              r1[2] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r9 = r1[1];
              r10[1] = r9;
              r8 = void 0;
              r10[2] = r8;
              if (r9) { block = 389; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 389:
              handler = 452;
              r7 = r7[94];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 424:
              handler = 452;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 443:
              handler = 452;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 452:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 463:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 498; continue; }
              if (r3 === r4) { block = 486; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 486:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 498:
              handler = -1;
              throw r0;
            case 500:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F31726 · ?anon_0_
  function make31726(env) {
    return H.capture(function fn31726(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 296; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 259; continue; }
              handler = 248;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 122; continue; }
              r5 = 1;
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r5 = r1[1];
              r7 = r5[1];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 94:
              handler = 248;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 113:
              handler = 248;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 122:
              handler = 248;
              r5 = 1;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r8 = env.p;
              r7 = H.scope(r8);
              r1[1] = r7;
              r9 = r1[0];
              r7[0] = r9;
              r9 = [];
              r7[1] = r9;
              r9 = r8[36];
              r8 = r8[2];
              r10 = r8.default;
              r8 = void 0;
              r7 = make36532(r7);
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = Reflect.apply(r9, r8, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 220:
              handler = 248;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 239:
              handler = 248;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 248:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 259:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 294; continue; }
              if (r3 === r4) { block = 282; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 282:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 294:
              handler = -1;
              throw r0;
            case 296:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36490
  function make36490(env) {
    return H.capture(function fn36490(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r5 = H.begin(r6);
      r3 = r6;
      step = H.next(r5); if (step) { r3 = step.value; } else { r5 = r3 = void 0; };
      r4 = r5;
      r1 = void 0;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r3;
      }
      r3 = void 0;
      if (!(r0)) {
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r7 = r5;
        r2 = r7 === r1;
        r3 = void 0;
        r0 = r2;
        if (!(r2)) {
          r3 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r5, false);
      }
      r0 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r0 = typeof r3 === "boolean";
      }
      return r0;
    }, env);
  }

  // F36491
  function make36491(env) {
    return H.capture(function fn36491() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38255(scope));
    }, env);
  }

  // F36492
  function make36492(env) {
    return H.capture(function fn36492() {
      return void 0;
    }, env);
  }

  // F36493
  function make36493(env) {
    return H.capture(function fn36493(arg1) {
      return !(typeof arg1 === "string");
    }, env);
  }

  // F36494
  function make36494(env) {
    return H.capture(function fn36494() {
      return [];
    }, env);
  }

  // F36495
  function make36495(env) {
    return H.capture(function fn36495(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F36496
  function make36496(env) {
    return H.capture(function fn36496(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F36497
  function make36497(env) {
    return H.capture(function fn36497() {
      return void 0;
    }, env);
  }

  // F36498
  function make36498(env) {
    return H.capture(function fn36498(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = r4.startsWith;
      r1 = env.p;
      r6 = r1[6];
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r3 = ".";
      r1 = "";
      r1 = Reflect.apply(r5, r1, [r6, r3]);
      r1 = Reflect.apply(r2, r4, [r1]);
      if (r1) {
        r2 = env;
        r3 = r2[5];
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F36499
  function make36499(env) {
    return H.capture(function fn36499(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env[17];
      const get_some = value.some;
      const value2 = make38256(scope);
      const value3 = Reflect.apply(get_some, value, [value2]);
      return !value3;
    }, env);
  }

  // F36500
  function make36500(env) {
    return H.capture(function fn36500(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r3 = r2[2];
      r3 = r3[r4];
      r0 = !r3;
      if (!(r3)) {
        r3 = r2[15];
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F36501
  function make36501(env) {
    return H.capture(function fn36501(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = env;
        r2 = r2[1];
        r2 = r2[r3];
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F36502
  function make36502(env) {
    return H.capture(function fn36502(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r1 = env;
      r2 = r1[3];
      r1 = r2.includes;
      r1 = Reflect.apply(r1, r2, [r5]);
      if (r1) {
        r3 = arg2;
        r4 = arg3;
        r2 = r4.indexOf;
        r2 = Reflect.apply(r2, r4, [r5]);
        r1 = r2 === r3;
      }
      return r1;
    }, env);
  }

  // F36503
  function make36503(env) {
    return H.capture(function fn36503(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r1 = env;
      r2 = r1[7];
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r5]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env.p;
        r3 = r2[38];
        r7 = r2[6];
        r2 = globalThis;
        r4 = H.globalValue("encodeURIComponent");
        r0 = void 0;
        r8 = Reflect.apply(r4, r0, [r5]);
        r6 = r8.replace;
        r5 = "_";
        r4 = new RegExp("%", "g");
        r6 = Reflect.apply(r6, r8, [r4, r5]);
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r4 = ".";
        r2 = "";
        r2 = Reflect.apply(r5, r2, [r7, r4, r6]);
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F36504
  function make36504(env) {
    return H.capture(function fn36504(arg1) {
      const value = env[1];
      const value2 = value[arg1];
      return !value2;
    }, env);
  }

  // F36505 · _loop
  function make36505(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38257(scope));
    }, env);
  }

  // F36506
  function make36506(env) {
    return H.capture(function fn36506(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[14];
      const get_some = value.some;
      const value2 = make38258(scope);
      const value3 = Reflect.apply(get_some, value, [value2]);
      return !value3;
    }, env);
  }

  // F36507
  function make36507(env) {
    return H.capture(function fn36507(arg1) {
      const value = env[1];
      const value2 = value[arg1];
      return !value2;
    }, env);
  }

  // F36508
  function make36508(env) {
    return H.capture(function fn36508(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.session;
      }
      if (r1) {
        r3 = r2.deviceId;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r3 = env;
        r3 = r3[1];
        r2 = r2.deviceId;
        r2 = r3[r2];
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F36509
  function make36509(env) {
    return H.capture(function fn36509(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = env.p;
      r2 = r1[40];
      r1 = r5.session;
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r1]);
      r1 = r4.repaired;
      if (!(r1)) {
        r1 = {device: null, repaired: false};
        r1.device = r5;
      } else {
        r2 = {device: null, repaired: true};
        r3 = {};
        r7 = r3;
        r6 = r5;
        r5 = H.spread(r7, r6);
        r4 = r4.session;
        H.own(r3, "session", r4);
        r2.device = r3;
        r1 = r2;
      }
      r2 = r1.repaired;
      if (r2) {
        r2 = env;
        r4 = r2[29];
        r3 = r4.push;
        r2 = r1.device;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = r1.device;
      return r1;
    }, env);
  }

  // F36510
  function make36510(env) {
    return H.capture(function fn36510(arg1) {
      const value = env[1];
      const get_deviceId = arg1.deviceId;
      const value2 = value[get_deviceId];
      return !value2;
    }, env);
  }

  // F36511
  function make36511(env) {
    return H.capture(function fn36511() {
      return void 0;
    }, env);
  }

  // F36512
  function make36512(env) {
    return H.capture(function fn36512() {
      return void 0;
    }, env);
  }

  // F36513
  function make36513(env) {
    return H.capture(function fn36513(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = globalThis;
      r2 = H.globalValue("Boolean");
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      if (r2) {
        r5 = r3.deviceId;
        r2 = typeof r5 === "string";
      }
      if (r2) {
        r5 = env;
        r6 = r5[0];
        r5 = r3.deviceId;
        r5 = r6[r5];
        r2 = !r5;
      }
      if (r2) {
        r5 = H.globalValue("Boolean");
        r4 = r3.session;
        r2 = Reflect.apply(r5, r0, [r4]);
      }
      if (r2) {
        r3 = r3.session;
        r2 = typeof r3 === "object";
      }
      return r2;
    }, env);
  }

  // F36514
  function make36514(env) {
    return H.capture(function fn36514(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = env.p;
      r2 = r1[40];
      r1 = r5.session;
      r0 = void 0;
      r4 = Reflect.apply(r2, r0, [r1]);
      r1 = r4.repaired;
      if (!(r1)) {
        r1 = {device: null, repaired: false};
        r1.device = r5;
      } else {
        r2 = {device: null, repaired: true};
        r3 = {};
        r7 = r3;
        r6 = r5;
        r5 = H.spread(r7, r6);
        r4 = r4.session;
        H.own(r3, "session", r4);
        r2.device = r3;
        r1 = r2;
      }
      r2 = r1.repaired;
      if (r2) {
        r2 = env;
        r4 = r2[3];
        r3 = r4.push;
        r2 = r1.device;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = r1.device;
      return r1;
    }, env);
  }

  // F36515
  function make36515(env) {
    return H.capture(function fn36515() {
      return void 0;
    }, env);
  }

  // F36516
  function make36516(env) {
    return H.capture(function fn36516() {
      const scope = H.scope(env);
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make38259(scope));
    }, env);
  }

  // F36517
  function make36517(env) {
    return H.capture(function fn36517() {
      return [];
    }, env);
  }

  // F36518
  function make36518(env) {
    return H.capture(function fn36518() {
      return void 0;
    }, env);
  }

  // F36519
  function make36519(env) {
    return H.capture(function fn36519() {
      return void 0;
    }, env);
  }

  // F36520
  function make36520(env) {
    return H.capture(function fn36520() {
      return void 0;
    }, env);
  }

  // F36521
  function make36521(env) {
    return H.capture(function fn36521() {
      return void 0;
    }, env);
  }

  // F36522
  function make36522(env) {
    return H.capture(function fn36522(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F36523
  function make36523(env) {
    return H.capture(function fn36523() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38260(scope));
    }, env);
  }

  // F36524
  function make36524(env) {
    return H.capture(function fn36524(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F36525
  function make36525(env) {
    return H.capture(function fn36525() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38261(scope));
    }, env);
  }

  // F36526
  function make36526(env) {
    return H.capture(function fn36526() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make38262(scope));
    }, env);
  }

  // F36527
  function make36527(env) {
    return H.capture(function fn36527() {
      const scope = H.scope(env);
      scope[15] = 0;
      scope[16] = 0;
      scope[14] = 0;
      return H.generator(make38263(scope));
    }, env);
  }

  // F36528
  function make36528(env) {
    return H.capture(function fn36528() {
      return void 0;
    }, env);
  }

  // F36529
  function make36529(env) {
    return H.capture(function fn36529() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38264(scope));
    }, env);
  }

  // F36530
  function make36530(env) {
    return H.capture(function fn36530(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F36531
  function make36531(env) {
    return H.capture(function fn36531(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F36532
  function make36532(env) {
    return H.capture(function fn36532() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38265(scope));
    }, env);
  }

  // F38255 · ?anon_0_
  function make38255(env) {
    return H.capture(function fn38255() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 423; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 386; continue; }
              handler = 375;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 274; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 375;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 375;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 375;
              if (r3 === r5) { block = 265; continue; }
              if (r3 === r4) { block = 246; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r8 = r8.p;
              r9 = r8[33];
              r8 = r7[0];
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 182; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[24];
              r1[0] = r7;
            case 182:
              handler = 375;
              r8 = {};
              r7 = r1[2];
              r11 = r1[0];
              r12 = r8;
              r10 = H.spread(r12, r11);
              r10 = r7[0];
              r7 = r7[1];
              H.own(r8, r10, r7, true);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 246:
              handler = 375;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 265:
              handler = 375;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 274:
              handler = 375;
              r5 = 1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 347; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r7 = r7[27];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 347:
              handler = 375;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 366:
              handler = 375;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 375:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 386:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 409; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 409:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 421:
              handler = -1;
              throw r0;
            case 423:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38256
  function make38256(env) {
    return H.capture(function fn38256(arg1) {
      const get_deviceId = arg1.deviceId;
      const get_p = env.p;
      const value = get_p[6];
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value2 = global_encodeURIComponent(get_deviceId);
      const get_replace = value2.replace;
      const value3 = new RegExp("%", "g");
      const value4 = Reflect.apply(get_replace, value2, [value3, "_"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "", [value, ".", value4]);
      const value6 = env[0];
      return value5 === value6;
    }, env);
  }

  // F38257 · _loop
  function make38257(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 327; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 290; continue; }
              handler = 279;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 270; continue; }
              if (r3 === r4) { block = 251; continue; }
              r5 = H.scope(null);
              r9 = r1[0];
              r5[0] = r9;
              r7 = null;
              r10 = r9 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r10) { block = 95; continue; }
              r7 = r9.session;
            case 95:
              handler = 279;
              if (!r7) { block = 232; continue; }
              r7 = env.p;
              r12 = r7[3];
              r11 = r12.includes;
              r10 = r9.deviceId;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (!r10) { block = 232; continue; }
              r12 = r7[21];
              r11 = r12.includes;
              r10 = r9.deviceId;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 232; continue; }
              r11 = r7[14];
              r10 = r11.some;
              r5 = make38871(r5);
              r5 = Reflect.apply(r10, r11, [r5]);
              if (r5) { block = 232; continue; }
              r5 = r7.p;
              r5 = r5[41];
              r5 = Reflect.apply(r5, r8, [r9]);
              r10 = r7[14];
              r9 = r10.push;
              r8 = r5.device;
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = r5.repaired;
              if (!r8) { block = 232; continue; }
              r8 = r7[5];
              r7 = r8.push;
              r5 = r5.device;
              r5 = Reflect.apply(r7, r8, [r5]);
            case 232:
              handler = 279;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 251:
              handler = 279;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 270:
              handler = 279;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 279:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 290:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 313; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 313:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 325:
              handler = -1;
              throw r0;
            case 327:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38258
  function make38258(env) {
    return H.capture(function fn38258(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F38259 · ?anon_0_
  function make38259(env) {
    return H.capture(function fn38259() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1487; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r25 = r2;
              r7 = 3;
              r24 = 4;
              r23 = 8;
              r22 = 10;
              r5 = 1;
              r21 = 0;
              r20 = void 0;
              r19 = 11;
              r18 = globalThis;
              r17 = ".";
              r16 = "";
              r15 = env.p;
              r14 = r15.p;
              r13 = "devices";
              r12 = 5;
              r11 = 6;
              r10 = null;
              r9 = 7;
              r8 = 9;
              if (r25 === r7) { block = 1453; continue; }
            case 95:
              handler = 1379;
              r2 = r4;
              r1[10] = r4;
              r25 = r1[9];
              switch (r25) {
                case 0: block = 952; break;
                case 1: block = 620; break;
                case 2: block = 597; break;
                case 3: block = 546; break;
                case 4: block = 526; break;
                case 5: block = 422; break;
                case 6: block = 368; break;
                case 7: block = 220; break;
                case 8: block = 207; break;
                case 9: block = 144; break;
                case 10: block = 124; break;
                default: block = 1063;
              }
              continue;
            case 124:
              handler = 1379;
              r25 = r1[7];
              r6 = r25;
              r1[8] = r7;
              r26 = r1[3];
              H.close(r26, true);
              throw r25;
            case 144:
              handler = 1379;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 175; continue; }
              r1[4] = r0;
              r26 = r0;
              r25 = H.begin(r26);
              r1[4] = r26;
              r1[3] = r25;
              block = 1081; continue;
            case 175:
              handler = 1379;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 198:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 207:
              handler = 1379;
              r6 = r1[7];
              r1[8] = r5;
              block = 1274; continue;
            case 220:
              handler = 1379;
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 336; continue; }
              r26 = r1[5];
              r28 = H.globalValue("Set");
              r29 = r26[1];
              r27 = r29.map;
              r25 = r26.p;
              r25 = make38872(r25);
              r33 = Reflect.apply(r27, r29, [r25]);
              r27 = void 0;
              r34 = r27;
              r25 = Reflect.construct(r28, [r33]);
              r25 = H.isObject(r25) ? r25 : r27;
              r26[3] = r25;
              r25 = r1[6];
              r1[8] = r7;
              r25 = r25.p;
              r26 = r25[4];
              r25 = r26.getAllGenericPasswordServices;
              r26 = Reflect.apply(r25, r26, []);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 336:
              handler = 1379;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 359:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 368:
              handler = 1379;
              if (r3 === r5) { block = 413; continue; }
              if (!(r3 === r4)) { block = 808; continue; }
              r1[8] = r5;
              r25 = r1[1];
              H.close(r25, false);
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 413:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 422:
              handler = 1379;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 494; continue; }
              r25 = r1[6];
              r26 = r25.p;
              r26 = r26[53];
              r28 = H.globalValue("Object");
              r27 = r28.keys;
              r25 = r25[0];
              r25 = Reflect.apply(r27, r28, [r25]);
              r26 = Reflect.apply(r26, r20, [r25]);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 494:
              handler = 1379;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 517:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 526:
              handler = 1379;
              r25 = r1[7];
              r6 = r25;
              r1[8] = r5;
              r26 = r1[1];
              H.close(r26, true);
              throw r25;
            case 546:
              handler = 1379;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 569; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: true, done: true};
              return r25;
            case 569:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 588:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 597:
              handler = 1379;
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: false, done: true};
              return r25;
            case 620:
              handler = 1379;
              if (r3 === r5) { block = 943; continue; }
              if (r3 === r4) { block = 924; continue; }
              r25 = r1[5];
              r25[0] = r0;
              r25 = r25[0];
              r1[0] = r25;
              if (!(r25 == r10)) { block = 662; continue; }
              r25 = [];
              r1[0] = r25;
            case 662:
              handler = 1379;
              r25 = r1[5];
              r26 = r1[0];
              r25[1] = r26;
              r1[8] = r5;
              r25 = r25[1];
              r1[2] = r25;
              r26 = r25;
              r25 = H.begin(r26);
              r1[2] = r26;
              r1[1] = r25;
            case 700:
              handler = 1379;
              r26 = r1[2];
              r25 = r1[1];
              step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
              r1[1] = r25;
              if (r25 === r20) { block = 814; continue; }
              r25 = r1[5];
              r26 = r1[6];
              r1[8] = r4;
              r25[2] = r27;
              r26 = r26[0];
              r25 = r25[2];
              r25 = r25.deviceId;
              r25 = r26[r25];
              if (r25) { block = 808; continue; }
              r25 = r1[5];
              r26 = r1[6];
              r26 = r26.p;
              r26 = r26[88];
              r25 = r25[2];
              r26 = Reflect.apply(r26, r20, [r25]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 808:
              handler = 1379;
              r1[8] = r5;
              block = 700; continue;
            case 814:
              handler = 1379;
              r25 = r1[5];
              r26 = r1[6];
              r29 = r26.p;
              r28 = r29[4];
              r27 = r28.setGenericPassword;
              r30 = H.globalValue("JSON");
              r26 = r30.stringify;
              r25 = r25[1];
              r26 = Reflect.apply(r26, r30, [r25]);
              r25 = {service: null, accessible: null};
              r30 = r29[13];
              r25.service = r30;
              r29 = r29[4];
              r29 = r29.ACCESSIBLE;
              r29 = r29.WHEN_UNLOCKED_THIS_DEVICE_ONLY;
              r25.accessible = r29;
              r26 = Reflect.apply(r27, r28, [r13, r26, r25]);
              r1[9] = r12;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 924:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 943:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 952:
              handler = 1379;
              if (r3 === r5) { block = 1054; continue; }
              if (r3 === r4) { block = 1035; continue; }
              r1[6] = r15;
              r25 = H.scope(r14);
              r1[5] = r25;
              r25[0] = r20;
              r25[1] = r20;
              r25[2] = r20;
              r25[3] = r20;
              r25[4] = r20;
              r26 = r14[70];
              r25 = r15[0];
              r26 = Reflect.apply(r26, r20, [r25]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1035:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1054:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1063:
              handler = 1379;
              if (r3 === r5) { block = 1370; continue; }
              if (r3 === r4) { block = 1336; continue; }
            case 1077:
              handler = 1379;
              r1[8] = r7;
            case 1081:
              handler = 1379;
              r26 = r1[4];
              r25 = r1[3];
              step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
              r1[3] = r25;
              if (r25 === r20) { block = 1270; continue; }
              r26 = r1[5];
              r25 = r1[6];
              r1[8] = r24;
              r26[4] = r27;
              r27 = r26[4];
              r26 = r27.startsWith;
              r25 = r25.p;
              r28 = r25[6];
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r16, [r28, r17]);
              r25 = Reflect.apply(r26, r27, [r25]);
              if (!r25) { block = 1077; continue; }
              r25 = r1[5];
              r27 = r25[3];
              r26 = r27.has;
              r25 = r25[4];
              r25 = Reflect.apply(r26, r27, [r25]);
              if (r25) { block = 1077; continue; }
              r28 = r1[5];
              r25 = r1[6];
              r25 = r25.p;
              r27 = r25[4];
              r26 = r27.resetGenericPassword;
              r25 = {service: null};
              r28 = r28[4];
              r25.service = r28;
              r27 = Reflect.apply(r26, r27, [r25]);
              r26 = r27.catch;
              r25 = make38873(r20);
              r26 = Reflect.apply(r26, r27, [r25]);
              r1[9] = r19;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1270:
              handler = 1379;
              r1[8] = r5;
            case 1274:
              handler = 1379;
              r1[8] = r21;
              r25 = r1[6];
              r25 = r25.p;
              r25 = r25[77];
              r27 = Reflect.apply(r25, r20, []);
              r26 = r27.catch;
              r25 = make38874(r20);
              r26 = Reflect.apply(r26, r27, [r25]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1336:
              handler = 1379;
              r1[8] = r7;
              r25 = r1[3];
              H.close(r25, false);
              r1[8] = r21;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1370:
              handler = 1379;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1379:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[7] = r25;
              r25 = r1[8];
              if (r21 === r25) { block = 1444; continue; }
              if (r5 === r25) { block = 1435; continue; }
              if (r4 === r25) { block = 1426; continue; }
              if (r7 === r25) { block = 1417; continue; }
              r1[9] = r22;
              block = 95; continue;
            case 1417:
              handler = -1;
              r1[9] = r23;
              block = 95; continue;
            case 1426:
              handler = -1;
              r1[9] = r24;
              block = 95; continue;
            case 1435:
              handler = -1;
              r1[9] = r4;
              block = 95; continue;
            case 1444:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1453:
              handler = -1;
              if (r3 === r5) { block = 1485; continue; }
              if (r3 === r4) { block = 1473; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1473:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1485:
              handler = -1;
              throw r0;
            case 1487:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38260 · ?anon_0_
  function make38260(env) {
    return H.capture(function fn38260() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 393; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = r10.p;
              if (r6 === r7) { block = 359; continue; }
            case 53:
              handler = 331;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 233; continue; }
              if (r5 === r6) { block = 192; continue; }
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 160; continue; }
              r6 = r1[0];
              r13 = r1[1];
              r6[0] = r0;
              r12 = {};
              r15 = r6[0];
              r16 = r12;
              r14 = H.spread(r16, r15);
              r13 = r13.p;
              r13 = r13[32];
              r6 = r6[0];
              r6 = r6.devices;
              r6 = Reflect.apply(r13, r9, [r6]);
              H.own(r12, "devices", r6);
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 160:
              handler = 331;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 183:
              handler = 331;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 192:
              handler = 331;
              r1[2] = r11;
              r12 = {devices: null, ok: false};
              r6 = [];
              r12.devices = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 233:
              handler = 331;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 303; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r1[2] = r5;
              r12 = r8[63];
              r6 = r10[0];
              r12 = Reflect.apply(r12, r9, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 303:
              handler = 331;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 322:
              handler = 331;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 331:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 350; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 350:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 359:
              handler = -1;
              if (r3 === r5) { block = 391; continue; }
              if (r3 === r4) { block = 379; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 379:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 391:
              handler = -1;
              throw r0;
            case 393:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38261 · ?anon_0_
  function make38261(env) {
    return H.capture(function fn38261() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 1487; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1450; continue; }
              handler = 1439;
              r2 = r4;
              r1[4] = r4;
              r9 = r1[3];
              r8 = 0;
              if (r8 === r9) { block = 1262; continue; }
              r5 = 1;
              if (r5 === r9) { block = 981; continue; }
              if (r4 === r9) { block = 934; continue; }
              if (r6 === r9) { block = 840; continue; }
              r7 = 4;
              if (r7 === r9) { block = 191; continue; }
              r7 = 5;
              if (r7 === r9) { block = 152; continue; }
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 124:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 143:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 152:
              handler = 1439;
              if (r3 === r5) { block = 182; continue; }
              if (!(r3 === r4)) { block = 680; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 182:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 191:
              handler = 1439;
              if (r3 === r5) { block = 831; continue; }
              if (r3 === r4) { block = 812; continue; }
              r9 = r1[1];
              r7 = r1[2];
              r10 = r9[0];
              r10 = r10.devices;
              r9[1] = r10;
              r13 = r9[1];
              r12 = r13.find;
              r10 = r9.p;
              r11 = make38875(r10);
              r11 = Reflect.apply(r12, r13, [r11]);
              r9[2] = r11;
              r12 = r9[1];
              r11 = r12.filter;
              r10 = make38876(r10);
              r10 = Reflect.apply(r11, r12, [r10]);
              r9[3] = r10;
              r12 = r9[3];
              r11 = r12.push;
              r10 = {};
              r16 = r7[0];
              r17 = r10;
              r9 = H.spread(r17, r16);
              r7 = r7[0];
              r7 = r7.label;
              r1[0] = r7;
              r9 = null;
              if (!(r7 == r9)) { block = 344; continue; }
              r7 = r1[1];
              r13 = r7[2];
              r14 = r13 == r9;
              r7 = void 0;
              if (r14) { block = 340; continue; }
              r7 = r13.label;
            case 340:
              handler = 1439;
              r1[0] = r7;
            case 344:
              handler = 1439;
              r7 = r1[1];
              r13 = r1[0];
              H.own(r10, "label", r13);
              r13 = r7[2];
              r15 = r13 == r9;
              r7 = void 0;
              r14 = void 0;
              if (r15) { block = 379; continue; }
              r14 = r13.addedAt;
            case 379:
              handler = 1439;
              if (r14) { block = 396; continue; }
              r13 = r1[2];
              r13 = r13[0];
              r14 = r13.addedAt;
            case 396:
              handler = 1439;
              if (r14) { block = 416; continue; }
              r13 = globalThis;
              r15 = H.globalValue("Date");
              r13 = r15.now;
              r14 = Reflect.apply(r13, r15, []);
            case 416:
              handler = 1439;
              r13 = r1[2];
              H.own(r10, "addedAt", r14);
              r13 = r13[0];
              r13 = r13.boundAt;
              if (r13) { block = 465; continue; }
              r14 = r1[1];
              r14 = r14[2];
              r15 = r14 == r9;
              r9 = void 0;
              if (r15) { block = 462; continue; }
              r9 = r14.boundAt;
            case 462:
              handler = 1439;
              r13 = r9;
            case 465:
              handler = 1439;
              if (r13) { block = 485; continue; }
              r9 = globalThis;
              r14 = H.globalValue("Date");
              r9 = r14.now;
              r13 = Reflect.apply(r9, r14, []);
            case 485:
              handler = 1439;
              r9 = r1[2];
              H.own(r10, "boundAt", r13);
              r9 = r9[0];
              r13 = r9.lastUsedAt;
              if (r13) { block = 525; continue; }
              r9 = globalThis;
              r14 = H.globalValue("Date");
              r9 = r14.now;
              r13 = Reflect.apply(r9, r14, []);
            case 525:
              handler = 1439;
              r9 = r1[2];
              H.own(r10, "lastUsedAt", r13);
              r10 = Reflect.apply(r11, r12, [r10]);
              r10 = r9[1];
              r11 = r9.p;
              r11 = r11[19];
              r9 = r9[0];
              r9 = r9.deviceId;
              r9 = Reflect.apply(r11, r7, [r9]);
              if (!(r10 === r9)) { block = 781; continue; }
              r9 = r1[1];
              r9 = r9[2];
              if (r9) { block = 680; continue; }
              r12 = r1[2];
              r13 = r12.p;
              r11 = r13[4];
              r10 = r11.resetGenericPassword;
              r9 = {service: null};
              r13 = r13[37];
              r12 = r12[0];
              r12 = r12.deviceId;
              r12 = Reflect.apply(r13, r7, [r12]);
              r9.service = r12;
              r10 = Reflect.apply(r10, r11, [r9]);
              r9 = r10.catch;
              r7 = make38877(r7);
              r9 = Reflect.apply(r9, r10, [r7]);
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 680:
              handler = 1439;
              r9 = r1[1];
              r7 = r1[2];
              r10 = r7.p;
              r11 = r10[90];
              r10 = r9[3];
              r9 = globalThis;
              r9 = H.globalValue("Set");
              r7 = r7[0];
              r12 = r7.deviceId;
              r7 = [];
              r7[0] = r12;
              r12 = void 0;
              r18 = r12;
              r17 = r7;
              r7 = Reflect.construct(r9, [r17]);
              r9 = void 0;
              r7 = H.isObject(r7) ? r7 : r12;
              r9 = Reflect.apply(r11, r9, [r10, r7]);
              r7 = 6;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 781:
              handler = 1439;
              r7 = globalThis;
              r10 = H.globalValue("Error");
              r9 = void 0;
              r17 = "device-mutation-superseded";
              r18 = r9;
              r7 = Reflect.construct(r10, [r17]);
              r7 = H.isObject(r7) ? r7 : r9;
              throw r7;
            case 812:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 831:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 840:
              handler = 1439;
              if (r3 === r5) { block = 925; continue; }
              if (r3 === r4) { block = 906; continue; }
              r7 = r1[2];
              r9 = r7.p;
              r10 = r9[55];
              r7 = r7[0];
              r9 = r7.deviceId;
              r7 = void 0;
              r9 = Reflect.apply(r10, r7, [r9]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 906:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 925:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 934:
              handler = 1439;
              if (r3 === r5) { block = 972; continue; }
              if (r3 === r4) { block = 953; continue; }
              if (r0) { block = 1083; continue; }
              block = 1114; continue;
            case 953:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 972:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 981:
              handler = 1439;
              if (r3 === r5) { block = 1253; continue; }
              if (r3 === r4) { block = 1234; continue; }
              r7 = r1[1];
              r7[0] = r0;
              r7 = r7[0];
              r7 = r7.ok;
              if (r7) { block = 1114; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r7 = r7.devices;
              r7 = r7.length;
              if (r7 > r8) { block = 1083; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r8 = r7[104];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1083:
              handler = 1439;
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r17 = "device-table-unavailable";
              r18 = r8;
              r7 = Reflect.construct(r9, [r17]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 1114:
              handler = 1439;
              r7 = r1[2];
              r8 = r7[1];
              r9 = r7.p;
              r10 = r9[19];
              r7 = r7[0];
              r7 = r7.deviceId;
              r9 = void 0;
              r7 = Reflect.apply(r10, r9, [r7]);
              if (!(r8 === r7)) { block = 1203; continue; }
              r7 = r1[2];
              r8 = r7.p;
              r8 = r8[85];
              r7 = r7[0];
              r7 = r7.deviceId;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1203:
              handler = 1439;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r17 = "device-mutation-superseded";
              r18 = r7;
              r5 = Reflect.construct(r8, [r17]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 1234:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1253:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1262:
              handler = 1439;
              r5 = 1;
              if (r3 === r5) { block = 1430; continue; }
              if (r3 === r4) { block = 1411; continue; }
              r9 = env.p;
              r1[2] = r9;
              r7 = H.scope(r9);
              r1[1] = r7;
              r8 = void 0;
              r7[0] = r8;
              r7[1] = r8;
              r7[2] = r8;
              r7[3] = r8;
              r10 = r9[1];
              r7 = r9.p;
              r11 = r7[19];
              r9 = r9[0];
              r9 = r9.deviceId;
              r9 = Reflect.apply(r11, r8, [r9]);
              if (!(r10 === r9)) { block = 1380; continue; }
              r7 = r7[92];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1380:
              handler = 1439;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r17 = "device-mutation-superseded";
              r18 = r7;
              r5 = Reflect.construct(r8, [r17]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 1411:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1430:
              handler = 1439;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1439:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1450:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1485; continue; }
              if (r3 === r4) { block = 1473; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1473:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1485:
              handler = -1;
              throw r0;
            case 1487:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38262 · ?anon_0_
  function make38262(env) {
    return H.capture(function fn38262() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 3416; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r38 = r2;
              r7 = 3;
              r37 = 5;
              r36 = 8;
              r35 = 19;
              r34 = 25;
              r5 = 1;
              r33 = 0;
              r32 = env.p;
              r31 = void 0;
              r30 = r32.p;
              r29 = null;
              r28 = 4;
              r27 = 7;
              r26 = 17;
              r25 = 6;
              r24 = 10;
              r23 = globalThis;
              r22 = 16;
              r21 = 23;
              r20 = 11;
              r19 = 12;
              r18 = 9;
              r17 = 13;
              r16 = 14;
              r15 = 15;
              r14 = 20;
              r13 = 18;
              r12 = 21;
              r11 = 22;
              r10 = 24;
              r9 = 27;
              r8 = 26;
              if (r38 === r7) { block = 3382; continue; }
            case 129:
              handler = 3308;
              r2 = r4;
              r1[11] = r4;
              r38 = r1[10];
              switch (r38) {
                case 0: block = 3100; break;
                case 1: block = 3008; break;
                case 2: block = 2810; break;
                case 3: block = 2731; break;
                case 4: block = 2446; break;
                case 5: block = 2440; break;
                case 6: block = 2267; break;
                case 7: block = 2188; break;
                case 8: block = 2112; break;
                case 9: block = 2033; break;
                case 10: block = 1782; break;
                case 11: block = 1746; break;
                case 12: block = 1587; break;
                case 13: block = 1548; break;
                case 14: block = 1372; break;
                case 15: block = 1333; break;
                case 16: block = 1065; break;
                case 17: block = 831; break;
                case 18: block = 791; break;
                case 19: block = 771; break;
                case 20: block = 688; break;
                case 21: block = 597; break;
                case 22: block = 558; break;
                case 23: block = 376; break;
                case 24: block = 263; break;
                case 25: block = 197; break;
                case 26: block = 158; break;
                default: block = 3245;
              }
              continue;
            case 158:
              handler = 3308;
              if (r3 === r5) { block = 188; continue; }
              if (!(r3 === r4)) { block = 3257; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 188:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 197:
              handler = 3308;
              r38 = r1[7];
              r6 = r1[9];
              r1[8] = r33;
              r38 = r38.p;
              r38 = r38[75];
              r40 = Reflect.apply(r38, r31, []);
              r39 = r40.catch;
              r38 = make38889(r31);
              r39 = Reflect.apply(r39, r40, [r38]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 263:
              handler = 3308;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 348; continue; }
              r41 = r1[7];
              r1[8] = r28;
              r42 = r41.p;
              r40 = r42[4];
              r39 = r40.resetGenericPassword;
              r38 = {service: null};
              r42 = r42[37];
              r41 = r41[0];
              r41 = Reflect.apply(r42, r31, [r41]);
              r38.service = r41;
              r39 = Reflect.apply(r39, r40, [r38]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 348:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 367:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 376:
              handler = 3308;
              if (r3 === r5) { block = 549; continue; }
              if (r3 === r4) { block = 530; continue; }
              r38 = r1[6];
              r39 = r1[7];
              r38[13] = r0;
              r39 = r39.p;
              r39 = r39[33];
              r41 = H.globalValue("Object");
              r40 = r41.fromEntries;
              r44 = H.globalValue("Object");
              r43 = r44.entries;
              r38 = r38[13];
              r1[4] = r38;
              if (!(r38 == r29)) { block = 461; continue; }
              r38 = r1[7];
              r38 = r38.p;
              r38 = r38[24];
              r1[4] = r38;
            case 461:
              handler = 3308;
              r38 = r1[6];
              r42 = r1[4];
              r43 = Reflect.apply(r43, r44, [r42]);
              r42 = r43.filter;
              r38 = r38.p;
              r38 = make38888(r38);
              r38 = Reflect.apply(r42, r43, [r38]);
              r38 = Reflect.apply(r40, r41, [r38]);
              r39 = Reflect.apply(r39, r31, [r38]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 530:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 549:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 558:
              handler = 3308;
              if (r3 === r5) { block = 588; continue; }
              if (!(r3 === r4)) { block = 1836; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 588:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 597:
              handler = 3308;
              if (r3 === r5) { block = 679; continue; }
              if (r3 === r4) { block = 660; continue; }
              r38 = r1[7];
              r39 = r38[0];
              if (!(r0 === r39)) { block = 1836; continue; }
              r38 = r38.p;
              r38 = r38[98];
              r39 = Reflect.apply(r38, r31, [r29]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 660:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 679:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 688:
              handler = 3308;
              if (r3 === r5) { block = 762; continue; }
              if (r3 === r4) { block = 743; continue; }
              r38 = r1[7];
              r38 = r38.p;
              r38[22] = r29;
              r38 = r38[96];
              r39 = Reflect.apply(r38, r31, []);
              r1[10] = r12;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 743:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 762:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 771:
              handler = 3308;
              r38 = r1[9];
              r6 = r38;
              r1[8] = r33;
              r39 = r1[2];
              H.close(r39, true);
              throw r38;
            case 791:
              handler = 3308;
              if (r3 === r5) { block = 822; continue; }
              if (!(r3 === r4)) { block = 913; continue; }
              r1[8] = r33;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 822:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 831:
              handler = 3308;
              if (r3 === r5) { block = 1056; continue; }
              if (r3 === r4) { block = 1033; continue; }
              r38 = r1[6];
              r38[8] = r0;
              r40 = r38[8];
              r39 = null;
              if (!r40) { block = 882; continue; }
              r41 = H.globalValue("JSON");
              r40 = r41.parse;
              r38 = r38[8];
              r39 = Reflect.apply(r40, r41, [r38]);
            case 882:
              handler = 3308;
              r38 = r1[6];
              r38[9] = r39;
              r40 = H.globalValue("Array");
              r39 = r40.isArray;
              r38 = r38[9];
              r38 = Reflect.apply(r39, r40, [r38]);
              if (r38) { block = 922; continue; }
            case 913:
              handler = 3308;
              r1[8] = r33;
              block = 2120; continue;
            case 922:
              handler = 3308;
              r38 = r1[6];
              r39 = r1[7];
              r42 = r38[9];
              r41 = r42.filter;
              r40 = r38.p;
              r40 = make38885(r40);
              r40 = Reflect.apply(r41, r42, [r40]);
              r38[10] = r40;
              r39 = r39.p;
              r40 = r39[3];
              r41 = r40.default;
              r40 = r41.setItem;
              r39 = r39[9];
              r43 = H.globalValue("JSON");
              r42 = r43.stringify;
              r38 = r38[10];
              r38 = Reflect.apply(r42, r43, [r38]);
              r39 = Reflect.apply(r40, r41, [r39, r38]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1033:
              handler = 3308;
              r1[8] = r33;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1056:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1065:
              handler = 3308;
              if (r3 === r5) { block = 1324; continue; }
              if (r3 === r4) { block = 1305; continue; }
              r40 = r1[5];
              r38 = r1[6];
              r39 = r1[7];
              r41 = void 0;
              r48 = r41;
              r47 = r0;
              r40 = Reflect.construct(r40, [r47]);
              r40 = H.isObject(r40) ? r40 : r41;
              r38[11] = r40;
              r41 = r38[11];
              r40 = r41.add;
              r39 = r39[0];
              r39 = Reflect.apply(r40, r41, [r39]);
              r40 = H.globalValue("Object");
              r39 = r40.keys;
              r38 = r38[2];
              r38 = Reflect.apply(r39, r40, [r38]);
              r1[3] = r38;
              r39 = r38;
              r38 = H.begin(r39);
              r1[3] = r39;
              r1[2] = r38;
            case 1169:
              handler = 3308;
              r39 = r1[3];
              r38 = r1[2];
              step = H.next(r38); if (step) { r39 = step.value; } else { r38 = r39 = void 0; };
              r1[2] = r38;
              if (r38 === r31) { block = 1225; continue; }
              r38 = r1[6];
              r1[8] = r7;
              r38[12] = r39;
              r40 = r38[11];
              r39 = r40.add;
              r38 = r38[12];
              r38 = Reflect.apply(r39, r40, [r38]);
              r1[8] = r33;
              block = 1169; continue;
            case 1225:
              handler = 3308;
              r38 = r1[6];
              r39 = r1[7];
              r39 = r39.p;
              r39 = r39[53];
              r46 = r38[11];
              r38 = [];
              r47 = r38;
              r45 = 0;
              r40 = H.append(r47, r46, r45);
              r40 = Reflect.apply(r39, r31, [r38]);
              r39 = r40.catch;
              r38 = make38887(r31);
              r39 = Reflect.apply(r39, r40, [r38]);
              r1[10] = r14;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1305:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1324:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1333:
              handler = 3308;
              if (r3 === r5) { block = 1363; continue; }
              if (!(r3 === r4)) { block = 1836; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1363:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1372:
              handler = 3308;
              if (r3 === r5) { block = 1539; continue; }
              if (r3 === r4) { block = 1520; continue; }
              r38 = r1[6];
              r39 = r1[7];
              r39 = r39[1];
              r39 = r39.session;
              r39 = r39.instanceId;
              r38[7] = r39;
              r38 = r38[7];
              if (!r38) { block = 1836; continue; }
              r38 = r1[6];
              r39 = r1[7];
              r40 = r38[7];
              r39 = r39[0];
              if (r40 === r39) { block = 1836; continue; }
              r40 = r38[5];
              r39 = r40.some;
              r38 = make38884(r38);
              r38 = Reflect.apply(r39, r40, [r38]);
              if (r38) { block = 1836; continue; }
              r38 = r1[6];
              r40 = r38[6];
              r39 = r40.forgetOutboxEntriesOfDevice;
              r38 = r38[7];
              r39 = Reflect.apply(r39, r40, [r38]);
              r1[10] = r15;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1520:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1539:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1548:
              handler = 3308;
              if (r3 === r5) { block = 1578; continue; }
              if (!(r3 === r4)) { block = 1836; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1578:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1587:
              handler = 3308;
              if (r3 === r5) { block = 1737; continue; }
              if (r3 === r4) { block = 1718; continue; }
              r38 = r1[6];
              r38[6] = r0;
              r38 = r38[5];
              r38 = r38.length;
              if (r38 === r33) { block = 1673; continue; }
              r39 = r1[6];
              r38 = r1[7];
              r40 = r39[6];
              r39 = r40.forgetOutboxEntriesOfDevice;
              r38 = r38[0];
              r39 = Reflect.apply(r39, r40, [r38]);
              r1[10] = r16;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1673:
              handler = 3308;
              r38 = r1[6];
              r39 = r38[6];
              r38 = r39.clearOutbox;
              r39 = Reflect.apply(r38, r39, []);
              r1[10] = r17;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1718:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1737:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1746:
              handler = 3308;
              if (r3 === r5) { block = 1773; continue; }
              if (!(r3 === r4)) { block = 1811; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 1773:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1782:
              handler = 3308;
              if (r3 === r5) { block = 2024; continue; }
              if (r3 === r4) { block = 2005; continue; }
              r38 = r1[7];
              r39 = r38[0];
              if (r0 === r39) { block = 1965; continue; }
            case 1811:
              handler = 3308;
              r39 = r1[7];
              r40 = r39[1];
              r41 = r40 == r29;
              r39 = void 0;
              if (r41) { block = 1833; continue; }
              r39 = r40.session;
            case 1833:
              handler = 3308;
              if (r39) { block = 1897; continue; }
            case 1836:
              handler = 3308;
              r40 = r1[7];
              r39 = r40.p;
              r42 = r39[67];
              r41 = r42.delete;
              r40 = r40[0];
              r40 = Reflect.apply(r41, r42, [r40]);
              r39 = r39[29];
              r40 = Reflect.apply(r39, r31, []);
              r1[10] = r18;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1897:
              handler = 3308;
              r39 = r1[7];
              r39 = r39.p;
              r41 = r39[0];
              r39 = r39[1];
              r40 = r39[11];
              r41 = Reflect.apply(r41, r31, [r40]);
              r40 = r39[10];
              r39 = r39.paths;
              r40 = Reflect.apply(r41, r31, [r40, r39]);
              r1[10] = r19;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 1965:
              handler = 3308;
              r38 = r38.p;
              r38 = r38[98];
              r39 = Reflect.apply(r38, r31, [r29]);
              r1[10] = r20;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2005:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 2024:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2033:
              handler = 3308;
              if (r3 === r5) { block = 2103; continue; }
              if (r3 === r4) { block = 2084; continue; }
              r38 = r1[7];
              r38 = r38.p;
              r38 = r38[27];
              r39 = Reflect.apply(r38, r31, []);
              r1[10] = r21;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2084:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 2103:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2112:
              handler = 3308;
              r6 = r1[9];
              r1[8] = r33;
            case 2120:
              handler = 3308;
              r38 = r1[7];
              r39 = H.globalValue("Set");
              r1[5] = r39;
              r38 = r38.p;
              r38 = r38[51];
              r40 = Reflect.apply(r38, r31, []);
              r39 = r40.catch;
              r38 = make38886(r31);
              r39 = Reflect.apply(r39, r40, [r38]);
              r1[10] = r22;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2188:
              handler = 3308;
              if (r3 === r5) { block = 2258; continue; }
              if (r3 === r4) { block = 2239; continue; }
              r38 = r1[7];
              r38 = r38.p;
              r38 = r38[96];
              r39 = Reflect.apply(r38, r31, []);
              r1[10] = r24;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2239:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 2258:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2267:
              handler = 3308;
              if (r3 === r5) { block = 2431; continue; }
              if (r3 === r4) { block = 2408; continue; }
              r38 = r1[6];
              r38[4] = r0;
              r38 = r38[4];
              r38 = r38.ok;
              if (!r38) { block = 2399; continue; }
              r38 = r1[7];
              r38 = r38[1];
              r1[1] = r38;
              if (!(r38 == r29)) { block = 2354; continue; }
              r38 = r1[6];
              r39 = r38[4];
              r40 = r39.devices;
              r39 = r40.find;
              r38 = r38.p;
              r38 = make38881(r38);
              r38 = Reflect.apply(r39, r40, [r38]);
              r1[1] = r38;
            case 2354:
              handler = 3308;
              r39 = r1[6];
              r40 = r1[7];
              r38 = r1[1];
              r40[1] = r38;
              r38 = r39[4];
              r41 = r38.devices;
              r40 = r41.filter;
              r38 = make38882(r39);
              r38 = Reflect.apply(r40, r41, [r38]);
              r39[3] = r38;
            case 2399:
              handler = 3308;
              r1[8] = r33;
              block = 2558; continue;
            case 2408:
              handler = 3308;
              r1[8] = r33;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 2431:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2440:
              handler = 3308;
              r1[8] = r33;
              block = 2558; continue;
            case 2446:
              handler = 3308;
              if (r3 === r5) { block = 2722; continue; }
              if (r3 === r4) { block = 2703; continue; }
              r38 = r1[6];
              r38[2] = r0;
              r40 = r38[1];
              r39 = null;
              if (!r40) { block = 2496; continue; }
              r41 = r38[1];
              r40 = r41.filter;
              r38 = make38880(r38);
              r39 = Reflect.apply(r40, r41, [r38]);
            case 2496:
              handler = 3308;
              r38 = r1[6];
              r38[3] = r39;
              r38 = r38[3];
              if (r38) { block = 2558; continue; }
              r38 = r1[7];
              r1[8] = r5;
              r38 = r38.p;
              r38 = r38[92];
              r39 = Reflect.apply(r38, r31, []);
              r1[10] = r25;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2558:
              handler = 3308;
              r38 = r1[6];
              r40 = r38[3];
              r39 = r1[7];
              if (r40) { block = 2632; continue; }
              r1[8] = r4;
              r40 = r39.p;
              r41 = r40[3];
              r42 = r41.default;
              r41 = r42.getItem;
              r40 = r40[9];
              r41 = Reflect.apply(r41, r42, [r40]);
              r1[10] = r26;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r40 = {value: null, done: false};
              r40.value = r41;
              return r40;
            case 2632:
              handler = 3308;
              r42 = r38[3];
              r41 = r42.filter;
              r40 = r38.p;
              r40 = make38883(r40);
              r40 = Reflect.apply(r41, r42, [r40]);
              r38[5] = r40;
              r39 = r39.p;
              r39 = r39[90];
              r38 = r38[5];
              r39 = Reflect.apply(r39, r31, [r38]);
              r1[10] = r27;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2703:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 2722:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2731:
              handler = 3308;
              if (r3 === r5) { block = 2801; continue; }
              if (r3 === r4) { block = 2782; continue; }
              r38 = r1[7];
              r38 = r38.p;
              r38 = r38[79];
              r39 = Reflect.apply(r38, r31, []);
              r1[10] = r28;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2782:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 2801:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 2810:
              handler = 3308;
              if (r3 === r5) { block = 2999; continue; }
              if (r3 === r4) { block = 2980; continue; }
              r38 = r1[6];
              r38[1] = r0;
              r41 = r38[1];
              r39 = r41 == r29;
              r38 = void 0;
              if (r39) { block = 2868; continue; }
              r39 = r1[6];
              r40 = r41.find;
              r39 = r39.p;
              r39 = make38878(r39);
              r38 = Reflect.apply(r40, r41, [r39]);
            case 2868:
              handler = 3308;
              r1[0] = r38;
              if (!(r38 == r29)) { block = 2924; continue; }
              r38 = r1[7];
              r38 = r38.p;
              r41 = r38[22];
              r39 = r41 == r29;
              r38 = void 0;
              if (r39) { block = 2920; continue; }
              r39 = r1[6];
              r40 = r41.find;
              r39 = r39.p;
              r39 = make38879(r39);
              r38 = Reflect.apply(r40, r41, [r39]);
            case 2920:
              handler = 3308;
              r1[0] = r38;
            case 2924:
              handler = 3308;
              r38 = r1[7];
              r39 = r1[0];
              r38[1] = r39;
              r39 = r38.p;
              r39 = r39[83];
              r38 = r38[0];
              r39 = Reflect.apply(r39, r31, [r38]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2980:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 2999:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3008:
              handler = 3308;
              if (r3 === r5) { block = 3091; continue; }
              if (r3 === r4) { block = 3072; continue; }
              r38 = r1[6];
              r39 = r1[7];
              r38[0] = r0;
              r39 = r39.p;
              r39 = r39[70];
              r38 = r38[0];
              r39 = Reflect.apply(r39, r31, [r38]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 3072:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3091:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3100:
              handler = 3308;
              if (r3 === r5) { block = 3236; continue; }
              if (r3 === r4) { block = 3217; continue; }
              r1[7] = r32;
              r38 = H.scope(r32);
              r1[6] = r38;
              r38[0] = r31;
              r38[1] = r31;
              r38[2] = r31;
              r38[3] = r31;
              r38[4] = r31;
              r38[5] = r31;
              r38[6] = r31;
              r38[7] = r31;
              r38[8] = r31;
              r38[9] = r31;
              r38[10] = r31;
              r38[11] = r31;
              r38[12] = r31;
              r38[13] = r31;
              r38 = r30[79];
              r39 = Reflect.apply(r38, r31, []);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 3217:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3236:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3245:
              handler = 3308;
              if (r3 === r5) { block = 3299; continue; }
              if (r3 === r4) { block = 3276; continue; }
              r1[8] = r33;
            case 3257:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 3276:
              handler = 3308;
              r1[8] = r33;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3299:
              handler = 3308;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 3308:
              handler = -1;
              r38 = caught;
              r6 = r38;
              r1[9] = r38;
              r38 = r1[8];
              if (r33 === r38) { block = 3373; continue; }
              if (r5 === r38) { block = 3364; continue; }
              if (r4 === r38) { block = 3355; continue; }
              if (r7 === r38) { block = 3346; continue; }
              r1[10] = r34;
              block = 129; continue;
            case 3346:
              handler = -1;
              r1[10] = r35;
              block = 129; continue;
            case 3355:
              handler = -1;
              r1[10] = r36;
              block = 129; continue;
            case 3364:
              handler = -1;
              r1[10] = r37;
              block = 129; continue;
            case 3373:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 3382:
              handler = -1;
              if (r3 === r5) { block = 3414; continue; }
              if (r3 === r4) { block = 3402; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3402:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3414:
              handler = -1;
              throw r0;
            case 3416:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r47 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r47);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38263 · ?anon_0_
  function make38263(env) {
    return H.capture(function fn38263() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[16];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2559; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r35 = r2;
              r7 = 3;
              r5 = 1;
              r34 = 4;
              r33 = 5;
              r32 = 6;
              r31 = 8;
              r30 = 9;
              r29 = 0;
              r28 = env.p;
              r27 = void 0;
              r26 = r28.p;
              r25 = 7;
              r24 = globalThis;
              r23 = null;
              r22 = "[]";
              r21 = 10;
              r20 = 11;
              r19 = ".";
              r18 = "";
              r17 = 12;
              r16 = 13;
              r15 = 14;
              r14 = 15;
              r13 = 16;
              r12 = 17;
              r11 = true;
              r10 = 18;
              r9 = 19;
              r8 = 20;
              if (r35 === r7) { block = 2525; continue; }
            case 126:
              handler = 2412;
              r2 = r4;
              r1[16] = r4;
              r35 = r1[15];
              switch (r35) {
                case 0: block = 2213; break;
                case 1: block = 1881; break;
                case 2: block = 1656; break;
                case 3: block = 1636; break;
                case 4: block = 1616; break;
                case 5: block = 1596; break;
                case 6: block = 1391; break;
                case 7: block = 1207; break;
                case 8: block = 1187; break;
                case 9: block = 1167; break;
                case 10: block = 1072; break;
                case 11: block = 1016; break;
                case 12: block = 906; break;
                case 13: block = 796; break;
                case 14: block = 686; break;
                case 15: block = 576; break;
                case 16: block = 466; break;
                case 17: block = 362; break;
                case 18: block = 240; break;
                case 19: block = 155; break;
                default: block = 2357;
              }
              continue;
            case 155:
              handler = 2412;
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 212; continue; }
              r35 = r1[11];
              r35[8] = r0;
              r36 = r35[8];
              r35 = r36.clearOutbox;
              r36 = Reflect.apply(r35, r36, []);
              r1[15] = r8;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 212:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 231:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 240:
              handler = 2412;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 334; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r37 = r35[67];
              r36 = r37.clear;
              r36 = Reflect.apply(r36, r37, []);
              r35[22] = r23;
              r37 = r35[0];
              r35 = r35[1];
              r36 = r35[11];
              r37 = Reflect.apply(r37, r27, [r36]);
              r36 = r35[10];
              r35 = r35.paths;
              r36 = Reflect.apply(r37, r27, [r36, r35]);
              r1[15] = r9;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 334:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 353:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 362:
              handler = 2412;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r36 = {};
              r35[24] = r36;
              r35[25] = r11;
              r35 = r35[77];
              r37 = Reflect.apply(r35, r27, []);
              r36 = r37.catch;
              r35 = make38896(r27);
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r10;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 438:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 457:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 466:
              handler = 2412;
              if (r3 === r5) { block = 567; continue; }
              if (r3 === r4) { block = 548; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r36 = r35[3];
              r37 = r36.default;
              r36 = r37.removeItem;
              r35 = r35[17];
              r37 = Reflect.apply(r36, r37, [r35]);
              r36 = r37.catch;
              r35 = make38895(r27);
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r12;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 548:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 567:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 576:
              handler = 2412;
              if (r3 === r5) { block = 677; continue; }
              if (r3 === r4) { block = 658; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r36 = r35[3];
              r37 = r36.default;
              r36 = r37.removeItem;
              r35 = r35[16];
              r37 = Reflect.apply(r36, r37, [r35]);
              r36 = r37.catch;
              r35 = make38894(r27);
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r13;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 658:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 677:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 686:
              handler = 2412;
              if (r3 === r5) { block = 787; continue; }
              if (r3 === r4) { block = 768; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r36 = r35[3];
              r37 = r36.default;
              r36 = r37.removeItem;
              r35 = r35[14];
              r37 = Reflect.apply(r36, r37, [r35]);
              r36 = r37.catch;
              r35 = make38893(r27);
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r14;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 768:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 787:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 796:
              handler = 2412;
              if (r3 === r5) { block = 897; continue; }
              if (r3 === r4) { block = 878; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r36 = r35[3];
              r37 = r36.default;
              r36 = r37.removeItem;
              r35 = r35[5];
              r37 = Reflect.apply(r36, r37, [r35]);
              r36 = r37.catch;
              r35 = make38892(r27);
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r15;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 878:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 897:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 906:
              handler = 2412;
              if (r3 === r5) { block = 1007; continue; }
              if (r3 === r4) { block = 988; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r36 = r35[3];
              r37 = r36.default;
              r36 = r37.removeItem;
              r35 = r35[8];
              r37 = Reflect.apply(r36, r37, [r35]);
              r36 = r37.catch;
              r35 = make38891(r27);
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r16;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 988:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1007:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1016:
              handler = 2412;
              if (r3 === r5) { block = 1063; continue; }
              if (r3 === r4) { block = 1033; continue; }
              r1[14] = r29;
              block = 1425; continue;
            case 1033:
              handler = 2412;
              r1[14] = r29;
              r35 = r1[7];
              H.close(r35, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1063:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1072:
              handler = 2412;
              if (r3 === r5) { block = 1158; continue; }
              if (r3 === r4) { block = 1139; continue; }
              r35 = r1[12];
              r35 = r35.p;
              r36 = r35[3];
              r37 = r36.default;
              r36 = r37.removeItem;
              r35 = r35[10];
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r17;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 1139:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1158:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1167:
              handler = 2412;
              r35 = r1[13];
              r6 = r35;
              r1[14] = r29;
              r36 = r1[7];
              H.close(r36, true);
              throw r35;
            case 1187:
              handler = 2412;
              r35 = r1[13];
              r6 = r35;
              r1[14] = r33;
              r36 = r1[9];
              H.close(r36, true);
              throw r35;
            case 1207:
              handler = 2412;
              if (r3 === r5) { block = 1382; continue; }
              if (r3 === r4) { block = 1359; continue; }
              r1[10] = r0;
              r36 = r0;
              r35 = H.begin(r36);
              r1[10] = r36;
              r1[9] = r35;
            case 1239:
              handler = 2412;
              r36 = r1[10];
              r35 = r1[9];
              step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
              r1[9] = r35;
              if (r35 === r27) { block = 1353; continue; }
              r35 = r1[11];
              r37 = r1[12];
              r1[14] = r32;
              r35[6] = r36;
              r36 = r35[6];
              r37 = r37.p;
              r38 = r37[6];
              if (r36 === r38) { block = 1325; continue; }
              r37 = r35[6];
              r36 = r37.startsWith;
              r35 = H.globalValue("HermesInternal");
              r35 = r35.concat;
              r35 = Reflect.apply(r35, r18, [r38, r19]);
              r35 = Reflect.apply(r36, r37, [r35]);
              if (!r35) { block = 1347; continue; }
            case 1325:
              handler = 2412;
              r35 = r1[11];
              r37 = r35[4];
              r36 = r37.add;
              r35 = r35[6];
              r35 = Reflect.apply(r36, r37, [r35]);
            case 1347:
              handler = 2412;
              r1[14] = r33;
              block = 1239; continue;
            case 1353:
              handler = 2412;
              r1[14] = r29;
              block = 1399; continue;
            case 1359:
              handler = 2412;
              r1[14] = r29;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1382:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1391:
              handler = 2412;
              r6 = r1[13];
              r1[14] = r29;
            case 1399:
              handler = 2412;
              r35 = r1[11];
              r35 = r35[4];
              r1[8] = r35;
              r36 = r35;
              r35 = H.begin(r36);
              r1[8] = r36;
              r1[7] = r35;
            case 1425:
              handler = 2412;
              r36 = r1[8];
              r35 = r1[7];
              step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
              r1[7] = r35;
              if (r35 === r27) { block = 1536; continue; }
              r38 = r1[11];
              r35 = r1[12];
              r1[14] = r25;
              r38[7] = r36;
              r35 = r35.p;
              r37 = r35[4];
              r36 = r37.resetGenericPassword;
              r35 = {service: null};
              r38 = r38[7];
              r35.service = r38;
              r37 = Reflect.apply(r36, r37, [r35]);
              r36 = r37.catch;
              r35 = make38890(r27);
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r20;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 1536:
              handler = 2412;
              r35 = r1[12];
              r35 = r35.p;
              r36 = r35[3];
              r37 = r36.default;
              r36 = r37.setItem;
              r35 = r35[9];
              r36 = Reflect.apply(r36, r37, [r35, r22]);
              r1[15] = r21;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 1596:
              handler = 2412;
              r35 = r1[13];
              r6 = r35;
              r1[14] = r29;
              r36 = r1[3];
              H.close(r36, true);
              throw r35;
            case 1616:
              handler = 2412;
              r35 = r1[13];
              r6 = r35;
              r1[14] = r29;
              r36 = r1[5];
              H.close(r36, true);
              throw r35;
            case 1636:
              handler = 2412;
              r35 = r1[13];
              r6 = r35;
              r1[14] = r5;
              r36 = r1[1];
              H.close(r36, true);
              throw r35;
            case 1656:
              handler = 2412;
              if (r3 === r5) { block = 1872; continue; }
              if (r3 === r4) { block = 1849; continue; }
              r35 = r1[11];
              r35[0] = r0;
              r37 = r35[0];
              r36 = null;
              if (!r37) { block = 1707; continue; }
              r38 = H.globalValue("JSON");
              r37 = r38.parse;
              r35 = r35[0];
              r36 = Reflect.apply(r37, r38, [r35]);
            case 1707:
              handler = 2412;
              r35 = r1[11];
              r35[1] = r36;
              r37 = H.globalValue("Array");
              r36 = r37.isArray;
              r35 = r35[1];
              r35 = Reflect.apply(r36, r37, [r35]);
              if (!r35) { block = 1843; continue; }
              r35 = r1[11];
              r35 = r35[1];
              r1[2] = r35;
              r36 = r35;
              r35 = H.begin(r36);
              r1[2] = r36;
              r1[1] = r35;
            case 1764:
              handler = 2412;
              r36 = r1[2];
              r35 = r1[1];
              step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
              r1[1] = r35;
              if (r35 === r27) { block = 1843; continue; }
              r35 = r1[11];
              r1[14] = r4;
              r35[2] = r36;
              r36 = r35[2];
              if (!(typeof r36 === "string")) { block = 1837; continue; }
              r36 = r35[2];
              if (!r36) { block = 1837; continue; }
              r36 = r1[12];
              r37 = r36[0];
              r36 = r37.add;
              r35 = r35[2];
              r35 = Reflect.apply(r36, r37, [r35]);
            case 1837:
              handler = 2412;
              r1[14] = r5;
              block = 1764; continue;
            case 1843:
              handler = 2412;
              r1[14] = r29;
              block = 1885; continue;
            case 1849:
              handler = 2412;
              r1[14] = r29;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1872:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1881:
              handler = 2412;
              r1[14] = r29;
            case 1885:
              handler = 2412;
              r35 = r1[12];
              r35 = r35.p;
              r35 = r35[22];
              r1[0] = r35;
              if (!(r35 == r23)) { block = 1913; continue; }
              r35 = [];
              r1[0] = r35;
            case 1913:
              handler = 2412;
              r35 = r1[0];
              r1[6] = r35;
              r36 = r35;
              r35 = H.begin(r36);
              r1[6] = r36;
              r1[5] = r35;
            case 1935:
              handler = 2412;
              r36 = r1[6];
              r35 = r1[5];
              step = H.next(r35); if (step) { r37 = step.value; } else { r35 = r37 = void 0; };
              r1[5] = r35;
              if (r35 === r27) { block = 2000; continue; }
              r35 = r1[11];
              r36 = r1[12];
              r1[14] = r7;
              r35[3] = r37;
              r37 = r36[0];
              r36 = r37.add;
              r35 = r35[3];
              r35 = r35.deviceId;
              r35 = Reflect.apply(r36, r37, [r35]);
              r1[14] = r29;
              block = 1935; continue;
            case 2000:
              handler = 2412;
              r37 = r1[11];
              r35 = r1[12];
              r39 = H.globalValue("Set");
              r36 = r35.p;
              r38 = r36[13];
              r36 = [];
              r36[0] = r38;
              r38 = void 0;
              r42 = r38;
              r41 = r36;
              r36 = Reflect.construct(r39, [r41]);
              r36 = H.isObject(r36) ? r36 : r38;
              r37[4] = r36;
              r35 = r35[0];
              r1[4] = r35;
              r36 = r35;
              r35 = H.begin(r36);
              r1[4] = r36;
              r1[3] = r35;
            case 2074:
              handler = 2412;
              r36 = r1[4];
              r35 = r1[3];
              step = H.next(r35); if (step) { r37 = step.value; } else { r35 = r37 = void 0; };
              r1[3] = r35;
              if (r35 === r27) { block = 2160; continue; }
              r35 = r1[11];
              r36 = r1[12];
              r1[14] = r34;
              r35[5] = r37;
              r38 = r36.p;
              r37 = r38[20];
              r36 = r35[5];
              r36 = Reflect.apply(r37, r27, [r36]);
              r37 = r35[4];
              r36 = r37.add;
              r38 = r38[37];
              r35 = r35[5];
              r35 = Reflect.apply(r38, r27, [r35]);
              r35 = Reflect.apply(r36, r37, [r35]);
              r1[14] = r29;
              block = 2074; continue;
            case 2160:
              handler = 2412;
              r35 = r1[12];
              r1[14] = r33;
              r35 = r35.p;
              r36 = r35[4];
              r35 = r36.getAllGenericPasswordServices;
              r36 = Reflect.apply(r35, r36, []);
              r1[15] = r25;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2213:
              handler = 2412;
              if (r3 === r5) { block = 2348; continue; }
              if (r3 === r4) { block = 2329; continue; }
              r1[12] = r28;
              r35 = H.scope(null);
              r1[11] = r35;
              r35[0] = r27;
              r35[1] = r27;
              r35[2] = r27;
              r35[3] = r27;
              r35[4] = r27;
              r35[5] = r27;
              r35[6] = r27;
              r35[7] = r27;
              r35[8] = r27;
              r1[14] = r5;
              r35 = r26[3];
              r37 = r35.default;
              r36 = r37.getItem;
              r35 = r26[9];
              r36 = Reflect.apply(r36, r37, [r35]);
              r1[15] = r4;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2329:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 2348:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 2357:
              handler = 2412;
              if (r3 === r5) { block = 2403; continue; }
              if (r3 === r4) { block = 2384; continue; }
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: void 0, done: true};
              return r35;
            case 2384:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 2403:
              handler = 2412;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 2412:
              handler = -1;
              r35 = caught;
              r6 = r35;
              r1[13] = r35;
              r35 = r1[14];
              if (r29 === r35) { block = 2516; continue; }
              if (r5 === r35) { block = 2507; continue; }
              if (r4 === r35) { block = 2498; continue; }
              if (r7 === r35) { block = 2489; continue; }
              if (r34 === r35) { block = 2480; continue; }
              if (r33 === r35) { block = 2471; continue; }
              if (r32 === r35) { block = 2462; continue; }
              r1[15] = r30;
              block = 126; continue;
            case 2462:
              handler = -1;
              r1[15] = r31;
              block = 126; continue;
            case 2471:
              handler = -1;
              r1[15] = r32;
              block = 126; continue;
            case 2480:
              handler = -1;
              r1[15] = r33;
              block = 126; continue;
            case 2489:
              handler = -1;
              r1[15] = r34;
              block = 126; continue;
            case 2498:
              handler = -1;
              r1[15] = r7;
              block = 126; continue;
            case 2507:
              handler = -1;
              r1[15] = r5;
              block = 126; continue;
            case 2516:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 2525:
              handler = -1;
              if (r3 === r5) { block = 2557; continue; }
              if (r3 === r4) { block = 2545; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2545:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2557:
              handler = -1;
              throw r0;
            case 2559:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
              r41 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r41);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38264 · ?anon_0_
  function make38264(env) {
    return H.capture(function fn38264() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 769; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 732; continue; }
              handler = 721;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 611; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 721;
              if (r3 === r5) { block = 602; continue; }
              if (r3 === r4) { block = 583; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r8 = r7[2];
              r9 = r7.p;
              r9 = r9[19];
              r7 = r7[0];
              r10 = void 0;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (!(r8 === r7)) { block = 564; continue; }
              r7 = r1[0];
              r7 = r7[0];
              r7 = r7.ok;
              if (r7) { block = 212; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 212:
              handler = 721;
              r7 = r1[0];
              r8 = r7[0];
              r8 = r8.devices;
              r7[1] = r8;
              r11 = r7[1];
              r9 = r11.find;
              r8 = r7.p;
              r8 = make38897(r8);
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[2] = r8;
              r7 = r7[2];
              if (r7) { block = 283; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 283:
              handler = 721;
              r7 = r1[1];
              r7 = r7[1];
              r7 = r7.label;
              if (!(r7 === r10)) { block = 435; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r7 = r7.hostName;
              if (r7 === r10) { block = 353; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8[1];
              r8 = r8.hostName;
              r7 = r7[2];
              r7 = r7.hostName;
              if (!(r8 === r7)) { block = 435; continue; }
            case 353:
              handler = 721;
              r7 = r1[1];
              r7 = r7[1];
              r7 = r7.lastUsedAt;
              if (!(r7 === r10)) { block = 435; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r7 = r7.session;
              if (!r7) { block = 435; continue; }
              r7 = r1[1];
              r9 = r7.p;
              r12 = r9[67];
              r11 = r12.get;
              r8 = r7[0];
              r8 = Reflect.apply(r11, r12, [r8]);
              r9 = r9[66];
              r7 = r7[1];
              r7 = r7.session;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r8 === r7) { block = 545; continue; }
            case 435:
              handler = 721;
              r8 = r1[0];
              r7 = r1[1];
              r9 = r7.p;
              r9 = r9[90];
              r12 = r8[1];
              r11 = r12.map;
              r8 = r8.p;
              r8 = make38898(r8);
              r8 = Reflect.apply(r11, r12, [r8]);
              r11 = globalThis;
              r12 = H.globalValue("Set");
              r11 = r7[0];
              r7 = [];
              r7[0] = r11;
              r11 = void 0;
              r15 = r11;
              r14 = r7;
              r7 = Reflect.construct(r12, [r14]);
              r7 = H.isObject(r7) ? r7 : r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 545:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 564:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 583:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 602:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 611:
              handler = 721;
              r5 = 1;
              if (r3 === r5) { block = 712; continue; }
              if (r3 === r4) { block = 693; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(r7);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7.p;
              r7 = r7[92];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 693:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 712:
              handler = 721;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 721:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 732:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 767; continue; }
              if (r3 === r4) { block = 755; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 755:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 767:
              handler = -1;
              throw r0;
            case 769:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38265 · ?anon_0_
  function make38265(env) {
    return H.capture(function fn38265() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 528; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 491; continue; }
              handler = 480;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 371; continue; }
              r5 = 1;
              if (r5 === r7) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 109; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7 = r7[2];
              r8[1] = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 109:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 128:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 137:
              handler = 480;
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 343; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              r7 = r7.ok;
              r9 = globalThis;
              if (r7) { block = 202; continue; }
              r10 = H.globalValue("Error");
              r8 = void 0;
              r15 = "device-table-unavailable";
              r16 = r8;
              r7 = Reflect.construct(r10, [r15]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 202:
              handler = 480;
              r8 = r1[0];
              r7 = r1[1];
              r12 = H.globalValue("Map");
              r13 = r7[0];
              r11 = r13.map;
              r10 = void 0;
              r9 = make38899(r10);
              r15 = Reflect.apply(r11, r13, [r9]);
              r11 = void 0;
              r16 = r11;
              r9 = Reflect.construct(r12, [r15]);
              r9 = H.isObject(r9) ? r9 : r11;
              r8[1] = r9;
              r9 = r8[0];
              r11 = r9.devices;
              r9 = r11.slice;
              r12 = Reflect.apply(r9, r11, []);
              r11 = r12.sort;
              r9 = make38900(r8);
              r9 = Reflect.apply(r11, r12, [r9]);
              r8[2] = r9;
              r7 = r7.p;
              r9 = r7[90];
              r8 = r8[2];
              r7 = r7[117];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 343:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 362:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 371:
              handler = 480;
              r5 = 1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 452; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7.p;
              r7 = r7[92];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 452:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 471:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 480:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 491:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 514; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 514:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 526:
              handler = -1;
              throw r0;
            case 528:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38871
  function make38871(env) {
    return H.capture(function fn38871(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F38872
  function make38872(env) {
    return H.capture(function fn38872(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[6];
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value2 = global_encodeURIComponent(get_deviceId);
      const get_replace = value2.replace;
      const value3 = new RegExp("%", "g");
      const value4 = Reflect.apply(get_replace, value2, [value3, "_"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, ".", value4]);
    }, env);
  }

  // F38873
  function make38873(env) {
    return H.capture(function fn38873() {
      return void 0;
    }, env);
  }

  // F38874
  function make38874(env) {
    return H.capture(function fn38874() {
      return void 0;
    }, env);
  }

  // F38875
  function make38875(env) {
    return H.capture(function fn38875(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F38876
  function make38876(env) {
    return H.capture(function fn38876(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_deviceId2 = value.deviceId;
      return get_deviceId !== get_deviceId2;
    }, env);
  }

  // F38877
  function make38877(env) {
    return H.capture(function fn38877() {
      return void 0;
    }, env);
  }

  // F38878
  function make38878(env) {
    return H.capture(function fn38878(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F38879
  function make38879(env) {
    return H.capture(function fn38879(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F38880
  function make38880(env) {
    return H.capture(function fn38880(arg1) {
      const value = env[2];
      const get_deviceId = arg1.deviceId;
      const value2 = value[get_deviceId];
      return !value2;
    }, env);
  }

  // F38881
  function make38881(env) {
    return H.capture(function fn38881(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F38882
  function make38882(env) {
    return H.capture(function fn38882(arg1) {
      const value = env[2];
      const get_deviceId = arg1.deviceId;
      const value2 = value[get_deviceId];
      return !value2;
    }, env);
  }

  // F38883
  function make38883(env) {
    return H.capture(function fn38883(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId !== value;
    }, env);
  }

  // F38884
  function make38884(env) {
    return H.capture(function fn38884(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.deviceId;
      r4 = r2[7];
      r0 = r5 === r4;
      if (!(r0)) {
        r3 = r3.session;
        r3 = r3.instanceId;
        r2 = r2[7];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F38885
  function make38885(env) {
    return H.capture(function fn38885(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = env;
        r2 = r2[0];
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F38886
  function make38886(env) {
    return H.capture(function fn38886() {
      return [];
    }, env);
  }

  // F38887
  function make38887(env) {
    return H.capture(function fn38887() {
      return void 0;
    }, env);
  }

  // F38888
  function make38888(env) {
    return H.capture(function fn38888(arg1) {
      var r0, r1, r2, r3, r4, step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
      r4 = r1;
      r2 = void 0;
      r0 = r4 === r2;
      if (!(r0)) {
        r2 = r3;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = env;
      r1 = r1[0];
      r0 = r2 !== r1;
      return r0;
    }, env);
  }

  // F38889
  function make38889(env) {
    return H.capture(function fn38889() {
      return void 0;
    }, env);
  }

  // F38890
  function make38890(env) {
    return H.capture(function fn38890() {
      return void 0;
    }, env);
  }

  // F38891
  function make38891(env) {
    return H.capture(function fn38891() {
      return void 0;
    }, env);
  }

  // F38892
  function make38892(env) {
    return H.capture(function fn38892() {
      return void 0;
    }, env);
  }

  // F38893
  function make38893(env) {
    return H.capture(function fn38893() {
      return void 0;
    }, env);
  }

  // F38894
  function make38894(env) {
    return H.capture(function fn38894() {
      return void 0;
    }, env);
  }

  // F38895
  function make38895(env) {
    return H.capture(function fn38895() {
      return void 0;
    }, env);
  }

  // F38896
  function make38896(env) {
    return H.capture(function fn38896() {
      return void 0;
    }, env);
  }

  // F38897
  function make38897(env) {
    return H.capture(function fn38897(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F38898
  function make38898(env) {
    return H.capture(function fn38898(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.deviceId;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r5 = r2[1];
        r6 = r1;
        r2 = H.spread(r6, r5);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38899
  function make38899(env) {
    return H.capture(function fn38899(arg1, arg2) {
      const value = [];
      value[0] = arg1;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F38900
  function make38900(env) {
    return H.capture(function fn38900(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[1];
      r2 = r4.get;
      r1 = arg1;
      r1 = r1.deviceId;
      r2 = Reflect.apply(r2, r4, [r1]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r1 = globalThis;
        r1 = H.globalValue("Number");
        r2 = r1.MAX_SAFE_INTEGER;
      }
      r1 = arg2;
      r4 = r3[1];
      r3 = r4.get;
      r1 = r1.deviceId;
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(!(r1 == r0))) {
        r3 = globalThis;
        r3 = H.globalValue("Number");
        r1 = r3.MAX_SAFE_INTEGER;
      }
      r1 = r2 - r1;
      return r1;
    }, env);
  }

  return make1458(void 0);
};
