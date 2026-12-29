// Metro 1873 · resolveVoiceTarget
module.exports = function(H) {
  // F1874
  function make1874(env) {
    return H.capture(function module1873(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make13015(scope);
      scope[14] = make13016(scope);
      scope[15] = make13017(scope);
      scope[17] = make13018(scope);
      const fn_resolveVoiceTarget = make13019(scope);
      scope[18] = fn_resolveVoiceTarget;
      scope[19] = make13020(scope);
      const fn_voiceProbeReason = make13021(void 0);
      scope[20] = fn_voiceProbeReason;
      scope[21] = make13022(void 0);
      scope[22] = make13023(void 0);
      scope[23] = make13024(void 0);
      scope[24] = make13025(scope);
      scope[25] = make13026(scope);
      scope[26] = make13028(scope);
      const fn_refreshVoiceAvailability = make13029(scope);
      scope[27] = fn_refreshVoiceAvailability;
      scope[28] = make13030(scope);
      const fn_ensureVoiceCapabilities = make13031(scope);
      scope[29] = fn_ensureVoiceCapabilities;
      scope[30] = make13032(scope);
      scope[31] = make13036(scope);
      scope[32] = make13038(scope);
      scope[33] = make13040(scope);
      scope[34] = make13041(scope);
      scope[35] = make13042(scope);
      scope[36] = make13043(void 0);
      scope[37] = make13044(scope);
      scope[38] = make13045(scope);
      scope[39] = make13046(scope);
      scope[40] = make13047(scope);
      scope[41] = make13048(scope);
      scope[42] = make13049(scope);
      const fn_stopVoiceInput = make13050(scope);
      scope[43] = fn_stopVoiceInput;
      scope[44] = make13051(scope);
      scope[45] = make13054(scope);
      scope[46] = make13056(scope);
      scope[47] = make13057(scope);
      scope[48] = make13058(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make13062(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "VOICE_INPUT_DEFAULT_ENABLED", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make13063(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "VOICE_INPUT_ENABLED_KEY", value3]);
      exports.canUseVoiceInput = make13033(scope);
      exports.cancelVoiceInput = make13055(scope);
      exports.ensureVoiceCapabilities = fn_ensureVoiceCapabilities;
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make13064(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "getVoiceInputEnabled", value4]);
      exports.hasRetryableTake = make13052(scope);
      exports.learnVoiceLexicon = make13035(scope);
      exports.probeVoiceDevice = make13027(scope);
      exports.publishVoiceLevel = make13061(scope);
      exports.publishVoicePcm = make13060(scope);
      exports.refreshVoiceAvailability = fn_refreshVoiceAvailability;
      exports.requestVoiceInputPermission = make13037(scope);
      exports.resolveVoiceTarget = fn_resolveVoiceTarget;
      exports.retryLastVoiceTake = make13053(scope);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make13065(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "setVoiceInputEnabled", value5]);
      exports.startVoiceInput = make13039(scope);
      exports.stopVoiceInput = fn_stopVoiceInput;
      exports.subscribeVoiceInputAvailability = make13034(scope);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make13066(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "subscribeVoiceInputEnabled", value6]);
      exports.subscribeVoiceInputEvents = make13059(scope);
      exports.voiceProbeReason = fn_voiceProbeReason;
      const value7 = dependencies[1];
      const imported = metroRequire(value7);
      const get_default = imported.default;
      const value8 = dependencies[2];
      const imported2 = metroRequire(value8);
      const value9 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value9;
      scope[3] = 10000;
      scope[4] = 2;
      scope[5] = 1024;
      scope[6] = "idle";
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[7] = value11;
      scope[8] = 1200;
      scope[9] = null;
      scope[10] = null;
      scope[11] = null;
      const global_Set2 = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[12] = value13;
      const value14 = dependencies[0];
      const imported3 = metroRequire(value14);
      const get_loadVoiceInputEnabled = imported3.loadVoiceInputEnabled;
      get_loadVoiceInputEnabled();
      const value15 = dependencies[0];
      const imported4 = metroRequire(value15);
      const get_loadVoiceDeviceId = imported4.loadVoiceDeviceId;
      get_loadVoiceDeviceId();
      const value16 = dependencies[0];
      const imported5 = metroRequire(value16);
      const get_loadVoiceMode = imported5.loadVoiceMode;
      get_loadVoiceMode();
      const global_Map = H.globalValue("Map");
      const value17 = Reflect.construct(global_Map, []);
      const value18 = H.isObject(value17) ? value17 : void 0;
      scope[16] = value18;
      return void 0;
    }, env);
  }

  // F13015 · emit
  function make13015(env) {
    return H.capture(function emit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r12 = 1;
              r4 = H.rest(arguments, r12);
              r0 = void 0;
              r6 = void 0;
              r1 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.from;
              r1 = env;
              r1 = r1[7];
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
            case 45:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 115; continue; }
              handler = 108;
              r7 = r7[r5];
              r6 = r7;
              if (r7) { block = 71; continue; }
              block = 45; continue;
            case 71:
              handler = 104;
              r8 = r6;
              r7 = [];
              r12 = r7;
              r11 = r4;
              r10 = 0;
              r9 = H.append(r12, r11, r10);
              r12 = r8;
              r11 = r7;
              r10 = void 0;
              r7 = Reflect.apply(r12, r10, r11);
              block = 106; continue;
            case 104:
              handler = 108;
              r7 = caught;
            case 106:
              handler = 108;
              block = 45; continue;
            case 108:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 115:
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

  // F13016 · setState
  function make13016(env) {
    return H.capture(function setState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r3 = r2[6];
      if (!(r3 === r4)) {
        r2[6] = r4;
        r3 = r2[13];
        r2 = "onStateChange";
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r4]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13017 · voiceErrorOf
  function make13017(env) {
    return H.capture(function voiceErrorOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r3 = globalThis;
            r6 = H.globalValue("String");
            r1 = null;
            r2 = r7 == r1;
            r0 = void 0;
            r5 = void 0;
            if (r2) { block = 29; continue; }
            r5 = r7.code;
          case 29:
            if (r5) { block = 36; continue; }
            r5 = "";
          case 36:
            r4 = env;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = "voice-disabled";
            if (r5 === r6) { block = 728; continue; }
            r6 = "voice-provider-missing";
            if (r5 === r6) { block = 728; continue; }
            r6 = "voice-provider-unavailable";
            if (r5 === r6) { block = 728; continue; }
            r6 = "host-unavailable";
            if (r5 === r6) { block = 728; continue; }
            r6 = "voice-invalid-audio";
            if (r5 === r6) { block = 645; continue; }
            r6 = "voice-too-long";
            if (r5 === r6) { block = 645; continue; }
            r6 = "voice-too-large";
            if (r5 === r6) { block = 645; continue; }
            r6 = "voice-quota";
            if (r5 === r6) { block = 562; continue; }
            r6 = "voice-rate-limited";
            if (r5 === r6) { block = 562; continue; }
            r6 = "voice-failed";
            if (r5 === r6) { block = 562; continue; }
            r6 = "voice-timeout";
            if (r5 === r6) { block = 562; continue; }
            r6 = H.globalValue("String");
            r1 = r7 == r1;
            r3 = void 0;
            if (r1) { block = 193; continue; }
            r3 = r7.message;
          case 193:
            if (r3) { block = 200; continue; }
            r3 = "";
          case 200:
            r7 = Reflect.apply(r6, r0, [r3]);
            r3 = "timeout";
            if (r5 === r3) { block = 479; continue; }
            r6 = new RegExp("network|socket|connect|fetch", "i");
            r3 = r6.test;
            r3 = Reflect.apply(r3, r6, [r5]);
            if (r3) { block = 479; continue; }
            r6 = new RegExp("network|socket|connect|fetch", "i");
            r3 = r6.test;
            r3 = Reflect.apply(r3, r6, [r7]);
            if (r3) { block = 479; continue; }
            r6 = new RegExp("permission", "i");
            r3 = r6.test;
            r3 = Reflect.apply(r3, r6, [r7]);
            if (r3) { block = 396; continue; }
            r3 = "voice_permission_denied";
            if (r5 === r3) { block = 396; continue; }
            r3 = {code: "unknown", message: null};
            r6 = r4[0];
            r5 = r4[1];
            r7 = r5[3];
            r7 = Reflect.apply(r6, r0, [r7]);
            r8 = r7.translate;
            r7 = r5[4];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.MESSAGES;
            r5 = r5[5];
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.getLanguage;
            r6 = Reflect.apply(r5, r0, []);
            r5 = "misc.voice.notStarted";
            r5 = Reflect.apply(r8, r0, [r7, r6, r5]);
            r3.message = r5;
            return r3;
          case 396:
            r3 = {code: "permission_denied", message: null};
            r6 = r4[0];
            r5 = r4[1];
            r7 = r5[3];
            r7 = Reflect.apply(r6, r0, [r7]);
            r8 = r7.translate;
            r7 = r5[4];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.MESSAGES;
            r5 = r5[5];
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.getLanguage;
            r6 = Reflect.apply(r5, r0, []);
            r5 = "misc.voice.permissionBody";
            r5 = Reflect.apply(r8, r0, [r7, r6, r5]);
            r3.message = r5;
            return r3;
          case 479:
            r3 = {code: "network", message: null};
            r6 = r4[0];
            r5 = r4[1];
            r7 = r5[3];
            r7 = Reflect.apply(r6, r0, [r7]);
            r8 = r7.translate;
            r7 = r5[4];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.MESSAGES;
            r5 = r5[5];
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.getLanguage;
            r6 = Reflect.apply(r5, r0, []);
            r5 = "misc.voice.networkError";
            r5 = Reflect.apply(r8, r0, [r7, r6, r5]);
            r3.message = r5;
            return r3;
          case 562:
            r3 = {code: "server", message: null};
            r6 = r4[0];
            r5 = r4[1];
            r7 = r5[3];
            r7 = Reflect.apply(r6, r0, [r7]);
            r8 = r7.translate;
            r7 = r5[4];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.MESSAGES;
            r5 = r5[5];
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.getLanguage;
            r6 = Reflect.apply(r5, r0, []);
            r5 = "misc.voice.serverError";
            r5 = Reflect.apply(r8, r0, [r7, r6, r5]);
            r3.message = r5;
            return r3;
          case 645:
            r3 = {code: "audio", message: null};
            r6 = r4[0];
            r5 = r4[1];
            r7 = r5[3];
            r7 = Reflect.apply(r6, r0, [r7]);
            r8 = r7.translate;
            r7 = r5[4];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.MESSAGES;
            r5 = r5[5];
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.getLanguage;
            r6 = Reflect.apply(r5, r0, []);
            r5 = "misc.voice.audioError";
            r5 = Reflect.apply(r8, r0, [r7, r6, r5]);
            r3.message = r5;
            return r3;
          case 728:
            r3 = {code: "unavailable", message: null};
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[3];
            r6 = Reflect.apply(r5, r0, [r6]);
            r7 = r6.translate;
            r6 = r4[4];
            r6 = Reflect.apply(r5, r0, [r6]);
            r6 = r6.MESSAGES;
            r4 = r4[5];
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.getLanguage;
            r5 = Reflect.apply(r4, r0, []);
            r4 = "misc.voice.serverError";
            r4 = Reflect.apply(r7, r0, [r6, r5, r4]);
            r3.message = r4;
            return r3;
        }
      }
    }, env);
  }

  // F13018 · apiForDevice
  function make13018(env) {
    return H.capture(function apiForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r7 = arg1;
            r2[0] = r7;
            r6 = r3[16];
            r4 = r6.get;
            r1 = r7.deviceId;
            r1 = Reflect.apply(r4, r6, [r1]);
            if (!r1) { block = 49; continue; }
            r5 = r1.session;
            r4 = r7.session;
            if (r5 === r4) { block = 136; continue; }
          case 49:
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[6];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r5 = r3.MobileApi;
            r9 = r7.session;
            r3 = void 0;
            r8 = make24157(r2);
            r10 = r3;
            r2 = Reflect.construct(r5, [r9, r8]);
            r2 = H.isObject(r2) ? r2 : r3;
            r5 = r6.set;
            r4 = r7.deviceId;
            r3 = {session: null, api: null};
            r7 = r7.session;
            r3.session = r7;
            r3.api = r2;
            r3 = Reflect.apply(r5, r6, [r4, r3]);
            return r2;
          case 136:
            r1 = r1.api;
            return r1;
        }
      }
    }, env);
  }

  // F13019 · resolveVoiceTarget
  function make13019(env) {
    return H.capture(function resolveVoiceTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F13020 · _resolveVoiceTarget
  function make13020(env) {
    return H.capture(function _resolveVoiceTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24158(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F13021 · voiceProbeReason
  function make13021(env) {
    return H.capture(function voiceProbeReason(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r1 = arg1;
      r5 = r1.kind;
      r1 = "ready";
      if (!(r1 === r5)) {
        r1 = "disabled";
        if (!(r1 === r5)) {
          r2 = "no-provider";
          if (!(r2 === r5)) {
            r3 = "old-plugin";
            if (!(r3 === r5)) {
              r4 = "offline";
              if (!(r4 === r5)) {
                r5 = "error";
                return r5;
              }
              return r4;
            }
            return r3;
          }
          return r2;
        }
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F13022 · outcomeCapabilities
  function make13022(env) {
    return H.capture(function outcomeCapabilities(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = "capabilities";
      r0 = r1 in r2;
      r1 = null;
      if (r0) {
        r1 = r2.capabilities;
      }
      return r1;
    }, env);
  }

  // F13023 · classifyProbeError
  function make13023(env) {
    return H.capture(function classifyProbeError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("String");
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.code;
      }
      if (!(r2)) {
        r2 = "";
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = new RegExp("^http-40[45]$", "");
      r3 = r4.test;
      r3 = Reflect.apply(r3, r4, [r2]);
      if (!(r3)) {
        r3 = "not-found";
        if (!(r2 === r3)) {
          r3 = "route-not-found";
          if (!(r2 === r3)) {
            r4 = new RegExp("^http-5\\d\\d$", "");
            r3 = r4.test;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (!(r3)) {
              r3 = "timeout";
              if (!(r2 === r3)) {
                r3 = "voice-bad-capabilities";
                if (!(r2 === r3)) {
                  if (!(r2)) {
                    r2 = {kind: "offline"};
                    return r2;
                  }
                  r2 = {kind: "error"};
                  return r2;
                }
              }
            }
            r2 = {kind: "error"};
            return r2;
          }
        }
      }
      r2 = {kind: "old-plugin"};
      return r2;
    }, env);
  }

  // F13024 · outcomeFromCache
  function make13024(env) {
    return H.capture(function outcomeFromCache(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (r1) { block = 10; continue; }
            r0 = null;
            return r0;
          case 10:
            r2 = r1.capabilities;
            if (!r2) { block = 64; continue; }
            r3 = r1.reason;
            r0 = null;
            if (r3 === r0) { block = 192; continue; }
            r4 = r1.reason;
            r3 = "disabled";
            if (r4 === r3) { block = 176; continue; }
            r4 = r1.reason;
            r3 = "no-provider";
            if (r4 === r3) { block = 160; continue; }
          case 64:
            r4 = r1.reason;
            r3 = "old-plugin";
            if (r4 === r3) { block = 148; continue; }
            r4 = r1.reason;
            r3 = "offline";
            if (r4 === r3) { block = 136; continue; }
            r4 = r1.reason;
            r3 = "error";
            if (r4 === r3) { block = 124; continue; }
            r3 = r1.reason;
            r1 = "no-device";
            if (r3 === r1) { block = 124; continue; }
            r0 = null;
            return r0;
          case 124:
            r1 = {kind: "error"};
            return r1;
          case 136:
            r1 = {kind: "offline"};
            return r1;
          case 148:
            r1 = {kind: "old-plugin"};
            return r1;
          case 160:
            r1 = {kind: "no-provider", capabilities: null};
            r1.capabilities = r2;
            return r1;
          case 176:
            r1 = {kind: "disabled", capabilities: null};
            r1.capabilities = r2;
            return r1;
          case 192:
            r1 = {kind: "ready", capabilities: null};
            r1.capabilities = r2;
            return r1;
        }
      }
    }, env);
  }

  // F13025 · probeDevice
  function make13025(env) {
    return H.capture(function probeDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F13026 · _probeDevice
  function make13026(env) {
    return H.capture(function _probeDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24159(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F13027 · probeVoiceDevice
  function make13027(env) {
    return H.capture(function probeVoiceDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F13028 · _probeVoiceDevice
  function make13028(env) {
    return H.capture(function _probeVoiceDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24160(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F13029 · refreshVoiceAvailability
  function make13029(env) {
    return H.capture(function refreshVoiceAvailability() {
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

  // F13030 · _refreshVoiceAvailability
  function make13030(env) {
    return H.capture(function _refreshVoiceAvailability() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24161(r4);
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

  // F13031 · ensureVoiceCapabilities
  function make13031(env) {
    return H.capture(function ensureVoiceCapabilities() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F13032 · _ensureVoiceCapabilities
  function make13032(env) {
    return H.capture(function _ensureVoiceCapabilities() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24162(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F13033 · canUseVoiceInput
  function make13033(env) {
    return H.capture(function canUseVoiceInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = false;
      return r0;
    }, env);
  }

  // F13034 · subscribeVoiceInputAvailability
  function make13034(env) {
    return H.capture(function subscribeVoiceInputAvailability(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_subscribeVoiceAvailability = value4.subscribeVoiceAvailability;
      const value5 = get_subscribeVoiceAvailability(arg1);
      scope[1] = value5;
      const value6 = env[12];
      const get_add = value6.add;
      Reflect.apply(get_add, value6, [arg1]);
      return make24163(scope);
    }, env);
  }

  // F13035 · learnVoiceLexicon
  function make13035(env) {
    return H.capture(function learnVoiceLexicon(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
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

  // F13036 · _learnVoiceLexicon
  function make13036(env) {
    return H.capture(function _learnVoiceLexicon() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24164(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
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

  // F13037 · requestVoiceInputPermission
  function make13037(env) {
    return H.capture(function requestVoiceInputPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F13038 · _requestVoiceInputPermission
  function make13038(env) {
    return H.capture(function _requestVoiceInputPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24165(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F13039 · startVoiceInput
  function make13039(env) {
    return H.capture(function startVoiceInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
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

  // F13040 · _startVoiceInput
  function make13040(env) {
    return H.capture(function _startVoiceInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24166(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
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

  // F13041 · attachVad
  function make13041(env) {
    return H.capture(function attachVad(arg1) {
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

  // F13042 · _attachVad
  function make13042(env) {
    return H.capture(function _attachVad() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24167(r4);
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

  // F13043 · trimSilenceBySpeech
  function make13043(env) {
    return H.capture(function trimSilenceBySpeech(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = r8.chunks;
            r9 = r8.speech;
            r8 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r10 = r9.length;
            r8 = r7.length;
            r11 = Reflect.apply(r11, r12, [r10, r8]);
            r3 = 0;
            if (r11 === r3) { block = 195; continue; }
            r6 = r3 < r11;
            r2 = -1;
            r5 = 1;
            r0 = 0;
            r4 = r2;
            if (!r6) { block = 104; continue; }
          case 74:
            r8 = r9[r0];
            r1 = r0;
            r4 = r1;
            if (r8) { block = 104; continue; }
            r1 = r1 + r5;
            r6 = r1 < r11;
            r0 = r1;
            r4 = r2;
            if (r6) { block = 74; continue; }
          case 104:
            if (r4 < r3) { block = 193; continue; }
            r2 = r11 - r5;
            r3 = r2;
            if (!(r4 < r2)) { block = 156; continue; }
            r8 = r9[r2];
            r0 = r2;
            r3 = r0;
            if (r8) { block = 156; continue; }
          case 132:
            r2 = r0 - r5;
            r3 = r2;
            if (!(r4 < r2)) { block = 156; continue; }
            r8 = r9[r2];
            r0 = r2;
            r3 = r0;
            if (!r8) { block = 132; continue; }
          case 156:
            r8 = r7.slice;
            r3 = r3 + r5;
            r10 = Reflect.apply(r8, r7, [r4, r3]);
            r9 = r10.concat;
            r8 = r7.slice;
            r8 = Reflect.apply(r8, r7, [r11]);
            r8 = Reflect.apply(r9, r10, [r8]);
            return r8;
          case 193:
            return r7;
          case 195:
            return r7;
        }
      }
    }, env);
  }

  // F13044 · voiceCipherFactory
  function make13044(env) {
    return H.capture(function voiceCipherFactory(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[38];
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

  // F13045 · _voiceCipherFactory
  function make13045(env) {
    return H.capture(function _voiceCipherFactory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24168(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[38] = r2;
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

  // F13046 · attachStream
  function make13046(env) {
    return H.capture(function attachStream(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[40];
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

  // F13047 · _attachStream
  function make13047(env) {
    return H.capture(function _attachStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24169(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[40] = r2;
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

  // F13048 · reconnectStream
  function make13048(env) {
    return H.capture(function reconnectStream(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[42];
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

  // F13049 · _reconnectStream
  function make13049(env) {
    return H.capture(function _reconnectStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24170(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[42] = r2;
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

  // F13050 · stopVoiceInput
  function make13050(env) {
    return H.capture(function stopVoiceInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[44];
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

  // F13051 · _stopVoiceInput
  function make13051(env) {
    return H.capture(function _stopVoiceInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24171(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[44] = r2;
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

  // F13052 · hasRetryableTake
  function make13052(env) {
    return H.capture(function hasRetryableTake() {
      const value = env[11];
      return value !== null;
    }, env);
  }

  // F13053 · retryLastVoiceTake
  function make13053(env) {
    return H.capture(function retryLastVoiceTake() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[45];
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

  // F13054 · _retryLastVoiceTake
  function make13054(env) {
    return H.capture(function _retryLastVoiceTake() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24172(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[45] = r2;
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

  // F13055 · cancelVoiceInput
  function make13055(env) {
    return H.capture(function cancelVoiceInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[46];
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

  // F13056 · _cancelVoiceInput
  function make13056(env) {
    return H.capture(function _cancelVoiceInput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24173(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[46] = r2;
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

  // F13057 · failVoice
  function make13057(env) {
    return H.capture(function failVoice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[48];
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

  // F13058 · _failVoice
  function make13058(env) {
    return H.capture(function _failVoice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24174(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[48] = r2;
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

  // F13059 · subscribeVoiceInputEvents
  function make13059(env) {
    return H.capture(function subscribeVoiceInputEvents(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24175(scope);
    }, env);
  }

  // F13060 · publishVoicePcm
  function make13060(env) {
    return H.capture(function publishVoicePcm(arg1) {
      const value = env[13];
      value("onPcm", arg1);
      return void 0;
    }, env);
  }

  // F13061 · publishVoiceLevel
  function make13061(env) {
    return H.capture(function publishVoiceLevel(arg1) {
      const value = env[13];
      value("onLevel", arg1);
      return void 0;
    }, env);
  }

  // F13062 · get
  function make13062(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.VOICE_INPUT_DEFAULT_ENABLED;
    }, env);
  }

  // F13063 · get
  function make13063(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.VOICE_INPUT_ENABLED_KEY;
    }, env);
  }

  // F13064 · get
  function make13064(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getVoiceInputEnabled;
    }, env);
  }

  // F13065 · get
  function make13065(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.setVoiceInputEnabled;
    }, env);
  }

  // F13066 · get
  function make13066(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.subscribeVoiceInputEnabled;
    }, env);
  }

  // F24157
  function make24157(env) {
    return H.capture(function fn24157(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_updateDevice = value4.updateDevice;
      const value5 = env[0];
      const get_deviceId = value5.deviceId;
      const value6 = {session: null};
      value6.session = arg1;
      get_updateDevice(get_deviceId, value6);
      return void 0;
    }, env);
  }

  // F24158
  function make24158(env) {
    return H.capture(function fn24158() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32578(scope));
    }, env);
  }

  // F24159
  function make24159(env) {
    return H.capture(function fn24159(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32579(scope));
    }, env);
  }

  // F24160
  function make24160(env) {
    return H.capture(function fn24160(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32580(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24161
  function make24161(env) {
    return H.capture(function fn24161() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      const value2 = H.generator(make32581(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24162
  function make24162(env) {
    return H.capture(function fn24162() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32582(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24163
  function make24163(env) {
    return H.capture(function fn24163() {
      const value = env[1];
      value();
      const get_p = env.p;
      const value2 = get_p[12];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return void 0;
    }, env);
  }

  // F24164
  function make24164(env) {
    return H.capture(function fn24164(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make32583(scope));
    }, env);
  }

  // F24165
  function make24165(env) {
    return H.capture(function fn24165() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make32584(scope));
    }, env);
  }

  // F24166
  function make24166(env) {
    return H.capture(function fn24166() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32585(scope));
    }, env);
  }

  // F24167
  function make24167(env) {
    return H.capture(function fn24167(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32586(scope));
    }, env);
  }

  // F24168
  function make24168(env) {
    return H.capture(function fn24168(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32587(scope));
    }, env);
  }

  // F24169
  function make24169(env) {
    return H.capture(function fn24169(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make32588(scope));
    }, env);
  }

  // F24170
  function make24170(env) {
    return H.capture(function fn24170(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32589(scope));
    }, env);
  }

  // F24171
  function make24171(env) {
    return H.capture(function fn24171() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32590(scope));
    }, env);
  }

  // F24172
  function make24172(env) {
    return H.capture(function fn24172() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32591(scope));
    }, env);
  }

  // F24173
  function make24173(env) {
    return H.capture(function fn24173() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32592(scope));
    }, env);
  }

  // F24174
  function make24174(env) {
    return H.capture(function fn24174(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32593(scope));
    }, env);
  }

  // F24175
  function make24175(env) {
    return H.capture(function fn24175() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F32578 · ?anon_0_
  function make32578(env) {
    return H.capture(function fn32578() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 687; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 650; continue; }
              handler = 639;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r9 = 0;
              if (r9 === r7) { block = 503; continue; }
              r5 = 1;
              if (r5 === r7) { block = 269; continue; }
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r7 = r1[0];
              r7[4] = r0;
              r10 = r7[3];
              r11 = void 0;
              r8 = void 0;
              if (!r10) { block = 121; continue; }
              r12 = r7[2];
              r10 = r12.find;
              r7 = make36917(r7);
              r8 = Reflect.apply(r10, r12, [r7]);
            case 121:
              handler = 639;
              if (r8) { block = 147; continue; }
              r7 = r1[0];
              r12 = r7[2];
              r10 = r12.find;
              r7 = make36918(r7);
              r8 = Reflect.apply(r10, r12, [r7]);
            case 147:
              handler = 639;
              if (r8) { block = 162; continue; }
              r7 = r1[0];
              r7 = r7[2];
              r8 = r7[0];
            case 162:
              handler = 639;
              r7 = r1[0];
              r10 = r1[1];
              r7[5] = r8;
              r8 = {deviceId: null, device: null, api: null};
              r12 = r7[5];
              r12 = r12.deviceId;
              r8.deviceId = r12;
              r12 = r7[5];
              r8.device = r12;
              r10 = r10[17];
              r7 = r7[5];
              r7 = Reflect.apply(r10, r11, [r7]);
              r8.api = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 241:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 260:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 269:
              handler = 639;
              if (r3 === r5) { block = 494; continue; }
              if (r3 === r4) { block = 475; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r12 = r7[0];
              r11 = r12.filter;
              r8 = void 0;
              r10 = make36916(r8);
              r10 = Reflect.apply(r11, r12, [r10]);
              r7[1] = r10;
              r7 = r7[1];
              r7 = r7.length;
              if (r7 > r9) { block = 339; continue; }
              r7 = r1[0];
              r10 = r7[0];
              block = 350; continue;
            case 339:
              handler = 639;
              r11 = r1[0];
              r10 = r11[1];
              r7 = r11;
            case 350:
              handler = 639;
              r7[2] = r10;
              r7 = r7[2];
              r7 = r7.length;
              if (r7 === r9) { block = 460; continue; }
              r10 = r1[0];
              r7 = r1[1];
              r11 = r7[0];
              r9 = r7[1];
              r9 = r9[0];
              r9 = Reflect.apply(r11, r8, [r9]);
              r9 = r9.getVoiceDeviceId;
              r9 = Reflect.apply(r9, r8, []);
              r10[3] = r9;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.getActiveDeviceId;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 460:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 475:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 494:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 503:
              handler = 639;
              r5 = 1;
              if (r3 === r5) { block = 630; continue; }
              if (r3 === r4) { block = 611; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r9[5] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.loadDevices;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 611:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 630:
              handler = 639;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 639:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 650:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 685; continue; }
              if (r3 === r4) { block = 673; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 673:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 685:
              handler = -1;
              throw r0;
            case 687:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32579 · ?anon_0_
  function make32579(env) {
    return H.capture(function fn32579(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 704; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = true;
              if (r12 === r7) { block = 670; continue; }
            case 51:
              handler = 635;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 365; continue; }
              if (r5 === r12) { block = 322; continue; }
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 290; continue; }
              r12 = r1[2];
              r12[0] = r0;
              r1[5] = r11;
              r12 = r12[0];
              r12 = r12.enabled;
              if (!(r12 === r8)) { block = 249; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[8];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.usableProviders;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r10, [r12]);
              r12 = r12.length;
              if (r12 === r11) { block = 208; continue; }
              r12 = r1[2];
              r13 = {kind: "ready", capabilities: null};
              r12 = r12[0];
              r13.capabilities = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 208:
              handler = 635;
              r12 = r1[2];
              r13 = {kind: "no-provider", capabilities: null};
              r12 = r12[0];
              r13.capabilities = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 249:
              handler = 635;
              r12 = r1[2];
              r13 = {kind: "disabled", capabilities: null};
              r12 = r12[0];
              r13.capabilities = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 290:
              handler = 635;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 313:
              handler = 635;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 322:
              handler = 635;
              r12 = r1[3];
              r13 = r1[4];
              r6 = r13;
              r1[5] = r11;
              r12 = r12[22];
              r13 = Reflect.apply(r12, r10, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 365:
              handler = 635;
              if (r3 === r5) { block = 626; continue; }
              if (r3 === r4) { block = 607; continue; }
              r1[3] = r9;
              r13 = H.scope(null);
              r1[2] = r13;
              r14 = r1[0];
              r12 = r1[1];
              r13[0] = r10;
              if (r12) { block = 539; continue; }
              r13 = r9[23];
              r15 = r9[0];
              r12 = r9[1];
              r12 = r12[0];
              r12 = Reflect.apply(r15, r10, [r12]);
              r15 = r12.voiceCapabilityCache;
              r12 = r14.deviceId;
              r12 = Reflect.apply(r15, r10, [r12]);
              r13 = Reflect.apply(r13, r10, [r12]);
              if (!r13) { block = 539; continue; }
              r15 = r9[0];
              r12 = r9[1];
              r12 = r12[0];
              r12 = Reflect.apply(r15, r10, [r12]);
              r15 = r12.voiceCapabilityFresh;
              r16 = r9[0];
              r12 = r9[1];
              r12 = r12[0];
              r12 = Reflect.apply(r16, r10, [r12]);
              r16 = r12.voiceCapabilityCache;
              r12 = r14.deviceId;
              r12 = Reflect.apply(r16, r10, [r12]);
              r12 = Reflect.apply(r15, r10, [r12]);
              if (!r12) { block = 539; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 539:
              handler = 635;
              r1[5] = r5;
              r13 = r9[0];
              r12 = r9[1];
              r12 = r12[8];
              r12 = Reflect.apply(r13, r10, [r12]);
              r13 = r12.fetchVoiceCapabilities;
              r12 = r9[17];
              r12 = Reflect.apply(r12, r10, [r14]);
              r13 = Reflect.apply(r13, r10, [r12]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 607:
              handler = 635;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 626:
              handler = 635;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 635:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 661; continue; }
              r1[6] = r5;
              block = 51; continue;
            case 661:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 670:
              handler = -1;
              if (r3 === r5) { block = 702; continue; }
              if (r3 === r4) { block = 690; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 690:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 702:
              handler = -1;
              throw r0;
            case 704:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F32580 · ?anon_0_
  function make32580(env) {
    return H.capture(function fn32580(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 636; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 599; continue; }
              handler = 588;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 469; continue; }
              r5 = 1;
              if (r5 === r7) { block = 373; continue; }
              if (r4 === r7) { block = 209; continue; }
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[4] = r0;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[0];
              r12 = void 0;
              r9 = Reflect.apply(r10, r12, [r9]);
              r11 = r9.rememberVoiceCapabilities;
              r10 = r7[0];
              r13 = r8[21];
              r9 = r7[4];
              r9 = Reflect.apply(r13, r12, [r9]);
              r13 = r8[20];
              r8 = r7[4];
              r8 = Reflect.apply(r13, r12, [r8]);
              r8 = Reflect.apply(r11, r12, [r10, r9, r8]);
              r8 = r7[4];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 181:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 200:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 209:
              handler = 588;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r7 = r1[2];
              r7[2] = r0;
              r10 = r7[2];
              r9 = r10.find;
              r8 = make36919(r7);
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[3] = r8;
              r7 = r7[3];
              if (r7) { block = 290; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = {kind: "error"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 290:
              handler = 588;
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[24];
              r9 = r7[3];
              r8 = r7[1];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 345:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 364:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 373:
              handler = 588;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 441; continue; }
              r7 = r1[3];
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.loadDevices;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 441:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 460:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 469:
              handler = 588;
              r5 = 1;
              if (r3 === r5) { block = 579; continue; }
              if (r3 === r4) { block = 560; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 521; continue; }
              r9 = false;
            case 521:
              handler = 588;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 560:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 579:
              handler = 588;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 588:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 599:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 634; continue; }
              if (r3 === r4) { block = 622; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 622:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 634:
              handler = -1;
              throw r0;
            case 636:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32581 · ?anon_0_
  function make32581(env) {
    return H.capture(function fn32581() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 666; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r15 = 0;
              r14 = void 0;
              r5 = 1;
              r12 = env.p;
              r11 = null;
              r10 = 4;
              r9 = "no-device";
              r8 = "";
              if (r6 === r7) { block = 632; continue; }
            case 64:
              handler = 604;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r15 === r6) { block = 505; continue; }
              if (r5 === r6) { block = 418; continue; }
              if (r4 === r6) { block = 296; continue; }
              if (r7 === r6) { block = 242; continue; }
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r6 = r1[1];
              r16 = r1[2];
              r6[2] = r0;
              r18 = r16[0];
              r17 = r16[1];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r14, [r17]);
              r19 = r17.noteVoiceCapabilities;
              r17 = r6[1];
              r18 = r17.deviceId;
              r20 = r16[21];
              r17 = r6[2];
              r17 = Reflect.apply(r20, r14, [r17]);
              r20 = r16[20];
              r16 = r6[2];
              r16 = Reflect.apply(r20, r14, [r16]);
              r16 = Reflect.apply(r19, r14, [r18, r17, r16]);
              r16 = r6[2];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 214:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 233:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 242:
              handler = 604;
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 264; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r1[3] = r15;
              block = 311; continue;
            case 264:
              handler = 604;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 287:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 296:
              handler = 604;
              r16 = r1[1];
              r1[3] = r15;
              r16[1] = r11;
              r6 = r16;
            case 311:
              handler = 604;
              r17 = r6[1];
              r16 = r1[2];
              if (r17) { block = 367; continue; }
              r18 = r16[0];
              r17 = r16[1];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.noteVoiceCapabilities;
              r17 = Reflect.apply(r17, r14, [r8, r11, r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 367:
              handler = 604;
              r17 = r16[24];
              r16 = r6[1];
              r16 = r16.device;
              r6 = r6[0];
              r16 = Reflect.apply(r17, r14, [r16, r6]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 418:
              handler = 604;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 477; continue; }
              r6 = r1[1];
              r6[1] = r11;
              r6 = r1[2];
              r1[3] = r5;
              r6 = r6[18];
              r16 = Reflect.apply(r6, r14, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 477:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 496:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 505:
              handler = 604;
              if (r3 === r5) { block = 595; continue; }
              if (r3 === r4) { block = 576; continue; }
              r1[2] = r12;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r14;
              r16 = r1[0];
              if (!(r16 === r14)) { block = 541; continue; }
              r16 = false;
            case 541:
              handler = 604;
              r6[0] = r16;
              r6[1] = r14;
              r6[2] = r14;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 576:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 595:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 604:
              handler = -1;
              r6 = caught;
              r16 = r1[3];
              if (r15 === r16) { block = 623; continue; }
              r1[4] = r4;
              block = 64; continue;
            case 623:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 632:
              handler = -1;
              if (r3 === r5) { block = 664; continue; }
              if (r3 === r4) { block = 652; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 652:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 664:
              handler = -1;
              throw r0;
            case 666:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32582 · ?anon_0_
  function make32582(env) {
    return H.capture(function fn32582() {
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
              if (r0 === r4) { block = 408; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 371; continue; }
              handler = 360;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 257; continue; }
              r5 = 1;
              if (r5 === r7) { block = 171; continue; }
              if (r3 === r5) { block = 162; continue; }
              if (r3 === r4) { block = 143; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r9 = r7[1];
              r8 = null;
              if (!r9) { block = 124; continue; }
              r7 = r7[1];
              r9 = r7.kind;
              r7 = "ready";
              r8 = null;
              if (!(r9 === r7)) { block = 124; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r8 = r7.capabilities;
            case 124:
              handler = 360;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 143:
              handler = 360;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 162:
              handler = 360;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 171:
              handler = 360;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 229; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[27];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 229:
              handler = 360;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 248:
              handler = 360;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 257:
              handler = 360;
              r5 = 1;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 332; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 301; continue; }
              r9 = false;
            case 301:
              handler = 360;
              r8[0] = r9;
              r8[1] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 332:
              handler = 360;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 351:
              handler = 360;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 360:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 371:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 394; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 394:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 406:
              handler = -1;
              throw r0;
            case 408:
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

  // F32583 · ?anon_0_
  function make32583(env) {
    return H.capture(function fn32583(arg1, arg2) {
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
              if (r0 === r4) { block = 603; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = "";
              if (r6 === r7) { block = 569; continue; }
            case 53:
              handler = 541;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r11 === r6) { block = 383; continue; }
              if (r5 === r6) { block = 360; continue; }
              if (r4 === r6) { block = 131; continue; }
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 99; continue; }
              r1[4] = r11;
              block = 364; continue;
            case 99:
              handler = 541;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 122:
              handler = 541;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 131:
              handler = 541;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 328; continue; }
              r14 = r1[2];
              r14[2] = r0;
              r6 = r14[2];
              if (r6) { block = 183; continue; }
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 183:
              handler = 541;
              r6 = r1[3];
              r12 = r6[0];
              r6 = r6[1];
              r6 = r6[8];
              r6 = Reflect.apply(r12, r10, [r6]);
              r13 = r6.reportVoiceLexicon;
              r6 = r14[2];
              r12 = r6.api;
              r6 = {messages: null};
              r16 = r14[1];
              r15 = [];
              r15[0] = r16;
              r6.messages = r15;
              r14 = r14[0];
              if (!(typeof r14 === "string")) { block = 264; continue; }
              r16 = r1[2];
              r14 = r16[0];
              if (r14) { block = 268; continue; }
            case 264:
              handler = 541;
              r14 = {};
              block = 285; continue;
            case 268:
              handler = 541;
              r15 = {sessionId: null};
              r16 = r16[0];
              r15.sessionId = r16;
              r14 = r15;
            case 285:
              handler = 541;
              r18 = r6;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r12 = Reflect.apply(r13, r10, [r12, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 328:
              handler = 541;
              r1[4] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 351:
              handler = 541;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 360:
              handler = 541;
              r1[4] = r11;
            case 364:
              handler = 541;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 383:
              handler = 541;
              if (r3 === r5) { block = 532; continue; }
              if (r3 === r4) { block = 513; continue; }
              r1[3] = r9;
              r12 = H.scope(null);
              r1[2] = r12;
              r14 = r1[0];
              r6 = r1[1];
              r12[0] = r6;
              r12[1] = r10;
              r12[2] = r10;
              r6 = r8;
              if (!(typeof r14 === "string")) { block = 448; continue; }
              r13 = r14.trim;
              r6 = Reflect.apply(r13, r14, []);
            case 448:
              handler = 541;
              r12[1] = r6;
              if (r6) { block = 474; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 474:
              handler = 541;
              r1[4] = r5;
              r6 = r9[18];
              r12 = Reflect.apply(r6, r10, []);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 513:
              handler = 541;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 532:
              handler = 541;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 541:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 560; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 560:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 569:
              handler = -1;
              if (r3 === r5) { block = 601; continue; }
              if (r3 === r4) { block = 589; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 589:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 601:
              handler = -1;
              throw r0;
            case 603:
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

  // F32584 · ?anon_0_
  function make32584(env) {
    return H.capture(function fn32584() {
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
              if (r0 === r4) { block = 181; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 144; continue; }
              handler = 133;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 105; continue; }
              r5 = env.p;
              r8 = r5[0];
              r5 = r5[1];
              r5 = r5[9];
              r7 = void 0;
              r5 = Reflect.apply(r8, r7, [r5]);
              r5 = r5.requestMicrophonePermission;
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 105:
              handler = 133;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 124:
              handler = 133;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 133:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 144:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 167; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 167:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 179:
              handler = -1;
              throw r0;
            case 181:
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

  // F32585 · ?anon_0_
  function make32585(env) {
    return H.capture(function fn32585() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 1392; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r19 = 4;
              r18 = 0;
              r17 = void 0;
              r16 = "misc.voice.notStarted";
              r5 = 1;
              r15 = "idle";
              r14 = env.p;
              r13 = "misc.voice.permissionBody";
              r12 = "granted";
              r11 = null;
              r10 = 6;
              r9 = 5;
              r8 = "listening";
              if (r20 === r7) { block = 1358; continue; }
            case 80:
              handler = 1323;
              r2 = r4;
              r1[5] = r4;
              r20 = r1[4];
              if (r18 === r20) { block = 1130; continue; }
              if (r5 === r20) { block = 909; continue; }
              if (r4 === r20) { block = 509; continue; }
              if (r7 === r20) { block = 470; continue; }
              if (r19 === r20) { block = 395; continue; }
              if (r9 === r20) { block = 349; continue; }
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 317; continue; }
              r1[3] = r18;
              r21 = r1[0];
              r20 = r1[1];
              r21 = r21[3];
              r20[9] = r21;
              r21 = r20[14];
              r21 = Reflect.apply(r21, r17, [r8]);
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.canStreamVoice;
              r21 = Reflect.apply(r20, r17, []);
              if (!r21) { block = 246; continue; }
              r20 = r1[0];
              r22 = r1[1];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.defaultProviderStreams;
              r20 = r20[2];
              r21 = Reflect.apply(r22, r17, [r20]);
            case 246:
              handler = 1323;
              r20 = r1[0];
              r20[5] = r21;
              r22 = r20[5];
              r21 = r1[1];
              if (r22) { block = 280; continue; }
              r23 = r21[34];
              r22 = r20[3];
              r22 = Reflect.apply(r23, r17, [r22]);
              block = 298; continue;
            case 280:
              handler = 1323;
              r22 = r21[39];
              r21 = r20[3];
              r20 = r20[2];
              r20 = Reflect.apply(r22, r17, [r21, r20]);
            case 298:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 317:
              handler = 1323;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 340:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 349:
              handler = 1323;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 367; continue; }
              r20 = r1[0];
              r20 = r20[6];
              throw r20;
            case 367:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 386:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 395:
              handler = 1323;
              r20 = r1[0];
              r21 = r1[2];
              r6 = r21;
              r1[3] = r18;
              r20[6] = r21;
              r21 = r20[4];
              r20 = r21.cancel;
              r22 = Reflect.apply(r20, r21, []);
              r21 = r22.catch;
              r20 = make36924(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 470:
              handler = 1323;
              if (r3 === r5) { block = 500; continue; }
              r20 = r0;
              if (!(r3 === r4)) { block = 543; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 500:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 509:
              handler = 1323;
              if (r3 === r5) { block = 900; continue; }
              if (r3 === r4) { block = 881; continue; }
              r21 = r1[0];
              r21[1] = r0;
              r21 = r21[1];
              r20 = null;
              if (r21) { block = 827; continue; }
            case 543:
              handler = 1323;
              r21 = r1[0];
              r21[2] = r20;
              r20 = r21[1];
              if (!r20) { block = 565; continue; }
              r20 = r21[2];
              if (r20) { block = 612; continue; }
            case 565:
              handler = 1323;
              r20 = r1[1];
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[10];
              r20 = Reflect.apply(r22, r17, [r20]);
              r20 = r20.LocalizedError;
              r22 = void 0;
              r26 = r22;
              r25 = r16;
              r20 = Reflect.construct(r20, [r25]);
              r20 = H.isObject(r20) ? r20 : r22;
              throw r20;
            case 612:
              handler = 1323;
              r20 = r1[1];
              r20[11] = r11;
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r22, r17, [r20]);
              r23 = r20.VoiceCapture;
              r20 = {onPcm: null, onLevel: null, onError: null};
              r22 = make36921(r21);
              r20.onPcm = r22;
              r22 = make36922(r21);
              r20.onLevel = r22;
              r22 = make36923(r21);
              r20.onError = r22;
              r22 = void 0;
              r26 = r22;
              r25 = r20;
              r20 = Reflect.construct(r23, [r25]);
              r20 = H.isObject(r20) ? r20 : r22;
              r21[4] = r20;
              r20 = {capture: null, chunks: null, bytes: 0, providerId: null, stream: null, streamFailed: false, reconnectAttempts: 0, noticed: false, api: null, deviceId: null, vad: null, speech: null, lastSpeechAt: 0, heardSpeech: false};
              r22 = r21[4];
              r20.capture = r22;
              r22 = [];
              r20.chunks = r22;
              r22 = r21[2];
              r22 = r22.default;
              r20.providerId = r22;
              r22 = r21[1];
              r22 = r22.api;
              r20.api = r22;
              r22 = r21[1];
              r22 = r22.deviceId;
              r20.deviceId = r22;
              r22 = [];
              r20.speech = r22;
              r21[3] = r20;
              r20 = r1[0];
              r1[3] = r5;
              r21 = r20[4];
              r20 = r21.start;
              r21 = Reflect.apply(r20, r21, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 827:
              handler = 1323;
              r20 = r1[1];
              r20 = r20[29];
              r22 = Reflect.apply(r20, r17, []);
              r21 = r22.catch;
              r20 = make36920(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 881:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 900:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 909:
              handler = 1323;
              if (r3 === r5) { block = 1121; continue; }
              if (r3 === r4) { block = 1102; continue; }
              r20 = r1[0];
              r20[0] = r0;
              r20 = r20[0];
              if (!(r20 === r12)) { block = 1055; continue; }
              r20 = r1[1];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.canCapture;
              r21 = Reflect.apply(r20, r17, []);
              r20 = r1[1];
              if (r21) { block = 1020; continue; }
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[10];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.LocalizedError;
              r22 = void 0;
              r26 = r22;
              r25 = r16;
              r21 = Reflect.construct(r21, [r25]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 1020:
              handler = 1323;
              r20 = r20[18];
              r21 = Reflect.apply(r20, r17, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1055:
              handler = 1323;
              r20 = r1[1];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[10];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.LocalizedError;
              r21 = void 0;
              r26 = r21;
              r25 = r13;
              r20 = Reflect.construct(r20, [r25]);
              r20 = H.isObject(r20) ? r20 : r21;
              throw r20;
            case 1102:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1121:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1130:
              handler = 1323;
              if (r3 === r5) { block = 1314; continue; }
              if (r3 === r4) { block = 1295; continue; }
              r1[1] = r14;
              r20 = H.scope(r14);
              r1[0] = r20;
              r20[0] = r17;
              r20[1] = r17;
              r20[2] = r17;
              r20[3] = r17;
              r20[4] = r17;
              r20[5] = r17;
              r20 = r14[9];
              if (r20) { block = 1252; continue; }
              r20 = r14[6];
              if (!(r20 === r15)) { block = 1252; continue; }
              r21 = r14[0];
              r20 = r14[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.requestMicrophonePermission;
              r21 = Reflect.apply(r20, r17, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1252:
              handler = 1323;
              r21 = r14[0];
              r20 = r14[1];
              r20 = r20[10];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.LocalizedError;
              r21 = void 0;
              r26 = r21;
              r25 = r16;
              r20 = Reflect.construct(r20, [r25]);
              r20 = H.isObject(r20) ? r20 : r21;
              throw r20;
            case 1295:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1314:
              handler = 1323;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1323:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[2] = r20;
              r20 = r1[3];
              if (r18 === r20) { block = 1349; continue; }
              r1[4] = r19;
              block = 80; continue;
            case 1349:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1358:
              handler = -1;
              if (r3 === r5) { block = 1390; continue; }
              if (r3 === r4) { block = 1378; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1378:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1390:
              handler = -1;
              throw r0;
            case 1392:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32586 · ?anon_0_
  function make32586(env) {
    return H.capture(function fn32586(arg1) {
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
              if (r0 === r4) { block = 481; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 444; continue; }
              handler = 433;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 287; continue; }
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
              handler = 433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 433;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 433;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 169; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 169:
              handler = 433;
              r8 = r1[2];
              r9 = r8[9];
              r8 = r7[0];
              if (!(r9 === r8)) { block = 218; continue; }
              r9 = r7[0];
              r8 = r7[1];
              r9.vad = r8;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 218:
              handler = 433;
              r8 = r7[1];
              r7 = r8.stop;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 259:
              handler = 433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 278:
              handler = 433;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 287:
              handler = 433;
              r5 = 1;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 405; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r10 = r7[11];
              r10 = Reflect.apply(r9, r8, [r10]);
              r10 = r10.prefetchVadModel;
              r10 = Reflect.apply(r10, r8, []);
              r7 = r7[11];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.openVad;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 405:
              handler = 433;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 424:
              handler = 433;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 433:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 444:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 479; continue; }
              if (r3 === r4) { block = 467; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 467:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 479:
              handler = -1;
              throw r0;
            case 481:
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

  // F32587 · ?anon_0_
  function make32587(env) {
    return H.capture(function fn32587(arg1, arg2) {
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
              if (r0 === r4) { block = 424; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 387; continue; }
              handler = 376;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 137; continue; }
              r5 = 1;
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 109; continue; }
              r5 = r1[2];
              r7 = r5[0];
              r7 = r7.deviceKey;
              r5[1] = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = make36925(r5);
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 109:
              handler = 376;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 128:
              handler = 376;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 137:
              handler = 376;
              r5 = 1;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 348; continue; }
              r7 = env.p;
              r10 = H.scope(r7);
              r1[2] = r10;
              r8 = r1[0];
              r11 = r1[1];
              r9 = void 0;
              r10[0] = r9;
              r10[1] = r9;
              r11 = r11.features;
              r12 = r11.streamE2ee;
              r11 = true;
              if (!(r12 === r11)) { block = 333; continue; }
              r12 = r8.api;
              r8 = null;
              r11 = r12 == r8;
              r8 = void 0;
              if (r11) { block = 233; continue; }
              r11 = r12.envelopeContext;
              r8 = Reflect.apply(r11, r12, []);
            case 233:
              handler = 376;
              r10[0] = r8;
              if (!r8) { block = 318; continue; }
              r10 = r8.proto;
              if (!(r10 === r4)) { block = 318; continue; }
              r8 = r8.deviceKey;
              if (!r8) { block = 318; continue; }
              r10 = r7[0];
              r8 = r7[1];
              r8 = r8[12];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.ensureRandom;
              r7 = r7[5];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 318:
              handler = 376;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 333:
              handler = 376;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 348:
              handler = 376;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 367:
              handler = 376;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 376:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 387:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 422; continue; }
              if (r3 === r4) { block = 410; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 410:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 422:
              handler = -1;
              throw r0;
            case 424:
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

  // F32588 · ?anon_0_
  function make32588(env) {
    return H.capture(function fn32588(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 1005; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = true;
              r12 = void 0;
              r5 = 1;
              r11 = env.p;
              r10 = false;
              r9 = null;
              r8 = 4;
              if (r6 === r7) { block = 971; continue; }
            case 58:
              handler = 943;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r14 === r6) { block = 670; continue; }
              if (r5 === r6) { block = 312; continue; }
              if (r4 === r6) { block = 251; continue; }
              if (r7 === r6) { block = 143; continue; }
              if (r3 === r5) { block = 134; continue; }
              if (r3 === r4) { block = 111; continue; }
              r1[4] = r14;
              block = 293; continue;
            case 111:
              handler = 943;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 134:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 143:
              handler = 943;
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 219; continue; }
              r17 = r1[2];
              r16 = r17[6];
              r15 = r16.start;
              r6 = {lang: "auto", provider: null};
              r17 = r17[1];
              r17 = r17.default;
              r6.provider = r17;
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 219:
              handler = 943;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 242:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 251:
              handler = 943;
              r6 = r1[2];
              r1[4] = r14;
              r15 = r6[0];
              r15.streamFailed = r13;
              r15 = r6[0];
              r15.stream = r9;
              r15 = r6[6];
              r6 = r15.close;
              r6 = Reflect.apply(r6, r15, []);
            case 293:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 312:
              handler = 943;
              if (r3 === r5) { block = 661; continue; }
              if (r3 === r4) { block = 642; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r6[4] = r0;
              r17 = r15[9];
              r16 = r6[0];
              if (!(r17 === r16)) { block = 623; continue; }
              r6[5] = r9;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[14];
              r15 = Reflect.apply(r16, r12, [r15]);
              r19 = r15.VoiceStreamClient;
              r18 = {connect: null, sendText: null, sendBinary: null, close: null};
              r15 = make36926(r6);
              r18.connect = r15;
              r15 = make36927(r6);
              r18.sendText = r15;
              r15 = make36928(r6);
              r18.sendBinary = r15;
              r15 = make36929(r6);
              r18.close = r15;
              r17 = {onPartial: null, onFinal: null, onError: null, onDisconnected: null};
              r15 = make36930(r6);
              r17.onPartial = r15;
              r15 = make36931(r12);
              r17.onFinal = r15;
              r15 = make36932(r6);
              r17.onError = r15;
              r15 = make36933(r6);
              r17.onDisconnected = r15;
              r6 = r6[4];
              if (r6) { block = 483; continue; }
              r15 = {};
              block = 504; continue;
            case 483:
              handler = 943;
              r16 = r1[2];
              r6 = {cipher: null};
              r16 = r16[4];
              r6.cipher = r16;
              r15 = r6;
            case 504:
              handler = 943;
              r6 = r1[2];
              r16 = void 0;
              r25 = r16;
              r24 = r18;
              r23 = r17;
              r22 = void 0;
              r21 = void 0;
              r20 = r15;
              r15 = Reflect.construct(r19, [r24, r23, r22, r21, r20]);
              r15 = H.isObject(r15) ? r15 : r16;
              r6[6] = r15;
              r15 = r6[0];
              r6 = r6[6];
              r15.stream = r6;
              r6 = r1[2];
              r1[4] = r5;
              r17 = r6[6];
              r16 = r17.connect;
              r15 = r6[3];
              r18 = r6[2];
              r6 = r18.headers;
              r6 = Reflect.apply(r6, r18, [r10]);
              r15 = Reflect.apply(r16, r17, [r15, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 623:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 642:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 661:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 670:
              handler = 943;
              if (r3 === r5) { block = 934; continue; }
              if (r3 === r4) { block = 915; continue; }
              r1[3] = r11;
              r17 = H.scope(r11);
              r1[2] = r17;
              r6 = r1[0];
              r17[0] = r6;
              r16 = r1[1];
              r17[1] = r16;
              r17[2] = r12;
              r17[3] = r12;
              r17[4] = r12;
              r17[5] = r12;
              r17[6] = r12;
              r15 = r11[9];
              if (!(r15 === r6)) { block = 896; continue; }
              r19 = r6.api;
              r17[2] = r19;
              if (r19) { block = 783; continue; }
              r6.streamFailed = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 783:
              handler = 943;
              r18 = r11[0];
              r15 = r11[1];
              r15 = r15[14];
              r15 = Reflect.apply(r18, r12, [r15]);
              r18 = r15.voiceStreamUrls;
              r15 = r19.connectionBases;
              r15 = Reflect.apply(r15, r19, []);
              r15 = Reflect.apply(r18, r12, [r15]);
              r17[3] = r15;
              r15 = r15.length;
              if (r15 === r14) { block = 871; continue; }
              r15 = r11[37];
              r16 = Reflect.apply(r15, r12, [r6, r16]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 871:
              handler = 943;
              r6.streamFailed = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 896:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 915:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 934:
              handler = 943;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 943:
              handler = -1;
              r6 = caught;
              r15 = r1[4];
              if (r14 === r15) { block = 962; continue; }
              r1[5] = r4;
              block = 58; continue;
            case 962:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 971:
              handler = -1;
              if (r3 === r5) { block = 1003; continue; }
              if (r3 === r4) { block = 991; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 991:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1003:
              handler = -1;
              throw r0;
            case 1005:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32589 · ?anon_0_
  function make32589(env) {
    return H.capture(function fn32589(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 489; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 452; continue; }
              handler = 441;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 243; continue; }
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
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 441;
              if (r3 === r5) { block = 234; continue; }
              if (r3 === r4) { block = 215; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[9];
              r9 = r7[0];
              if (!(r10 === r9)) { block = 196; continue; }
              r10 = r8[39];
              r9 = r7[0];
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 196:
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 215:
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 234:
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 243:
              handler = 441;
              r8 = 1;
              if (r3 === r8) { block = 432; continue; }
              if (r3 === r4) { block = 413; continue; }
              r7 = env.p;
              r1[3] = r7;
              r5 = H.scope(null);
              r1[2] = r5;
              r9 = r1[0];
              r5[0] = r9;
              r10 = r1[1];
              r5[1] = r10;
              r10 = void 0;
              r5[2] = r10;
              r10 = r9.reconnectAttempts;
              r7 = r7[4];
              if (r10 >= r7) { block = 394; continue; }
              r7 = r9.reconnectAttempts;
              r5[2] = r7;
              r7 = r9.reconnectAttempts;
              r7 = r7 + r8;
              r9.reconnectAttempts = r7;
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r7 = void 0;
              r12 = make36934(r5);
              r13 = r7;
              r5 = Reflect.construct(r9, [r12]);
              r1[4] = r8;
              r2 = r8;
              r1[5] = r8;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 394:
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 413:
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 432:
              handler = 441;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 441:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 452:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 487; continue; }
              if (r3 === r4) { block = 475; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 475:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 487:
              handler = -1;
              throw r0;
            case 489:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32590 · ?anon_0_
  function make32590(env) {
    return H.capture(function fn32590() {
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
              if (r0 === r4) { block = 414; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r12 === r7) { block = 380; continue; }
            case 51:
              handler = 345;
              r2 = r4;
              r1[4] = r4;
              r12 = r1[1];
              if (r11 === r12) { block = 170; continue; }
              if (r5 === r12) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[3] = r11;
              r12 = r1[0];
              r12[10] = r8;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 109:
              handler = 345;
              r1[3] = r11;
              r12 = r1[0];
              r12[10] = r8;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 140:
              handler = 345;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 149:
              handler = 345;
              r13 = r1[0];
              r12 = r1[2];
              r6 = r12;
              r1[3] = r11;
              r13[10] = r8;
              throw r12;
            case 170:
              handler = 345;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 317; continue; }
              r1[0] = r9;
              r12 = H.scope(r9);
              r13 = r9[9];
              r12[0] = r13;
              if (r13) { block = 225; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 225:
              handler = 345;
              r13 = r9[10];
              if (r13) { block = 294; continue; }
              r13 = r9[2];
              r13 = r13.default;
              r12 = make36935(r12);
              r12 = Reflect.apply(r13, r10, [r12]);
              r12 = Reflect.apply(r12, r10, []);
              r9[10] = r12;
              r1[3] = r5;
              r13 = r9[10];
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 294:
              handler = 345;
              r13 = r9[10];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 317:
              handler = 345;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 336:
              handler = 345;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 345:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 371; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 371:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 380:
              handler = -1;
              if (r3 === r5) { block = 412; continue; }
              if (r3 === r4) { block = 400; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 400:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 412:
              handler = -1;
              throw r0;
            case 414:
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

  // F32591 · ?anon_0_
  function make32591(env) {
    return H.capture(function fn32591() {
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
              if (r0 === r4) { block = 395; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 358; continue; }
              handler = 347;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 148; continue; }
              r5 = 1;
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 120; continue; }
              r5 = r1[0];
              r8 = r1[1];
              r5[0] = r0;
              r7 = null;
              r8[11] = r7;
              r5 = r5[0];
              r7 = r5.text;
              if (r7) { block = 101; continue; }
              r7 = "";
            case 101:
              handler = 347;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 120:
              handler = 347;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 139:
              handler = 347;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 148:
              handler = 347;
              r5 = 1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 319; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r11 = void 0;
              r8[0] = r11;
              r12 = r7[11];
              r8 = r7[0];
              r7 = r7[1];
              if (r12) { block = 239; continue; }
              r9 = r7[10];
              r9 = Reflect.apply(r8, r11, [r9]);
              r13 = r9.LocalizedError;
              r10 = void 0;
              r16 = "misc.voice.notStarted";
              r17 = r10;
              r9 = Reflect.construct(r13, [r16]);
              r9 = H.isObject(r9) ? r9 : r10;
              throw r9;
            case 239:
              handler = 347;
              r7 = r7[8];
              r7 = Reflect.apply(r8, r11, [r7]);
              r10 = r7.transcribeVoice;
              r9 = r12.api;
              r8 = r12.wav;
              r7 = {lang: "auto", provider: null};
              r12 = r12.providerId;
              r7.provider = r12;
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 319:
              handler = 347;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 338:
              handler = 347;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 347:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 358:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 381; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 381:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 393:
              handler = -1;
              throw r0;
            case 395:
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

  // F32592 · ?anon_0_
  function make32592(env) {
    return H.capture(function fn32592() {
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
              if (r0 === r4) { block = 578; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 541; continue; }
              handler = 530;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 377; continue; }
              r5 = 1;
              if (r5 === r7) { block = 262; continue; }
              if (r4 === r7) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 119; continue; }
              r7 = r1[1];
              r9 = r7[14];
              r8 = "idle";
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 119:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 138:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 147:
              handler = 530;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              r7 = r1[0];
              r7 = r7[0];
              r10 = r7.stream;
              r7 = null;
              r9 = r10 == r7;
              r7 = void 0;
              r8 = void 0;
              if (r9) { block = 207; continue; }
              r9 = r10.close;
              r10 = Reflect.apply(r9, r10, []);
              r9 = r10.catch;
              r7 = make36937(r7);
              r8 = Reflect.apply(r9, r10, [r7]);
            case 207:
              handler = 530;
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 234:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 253:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 262:
              handler = 530;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 349; continue; }
              r7 = r1[0];
              r7 = r7[0];
              r10 = r7.vad;
              r7 = null;
              r9 = r10 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r9) { block = 322; continue; }
              r9 = r10.stop;
              r10 = Reflect.apply(r9, r10, []);
              r9 = r10.catch;
              r8 = make36936(r8);
              r7 = Reflect.apply(r9, r10, [r8]);
            case 322:
              handler = 530;
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 349:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 368:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 377:
              handler = 530;
              r5 = 1;
              if (r3 === r5) { block = 521; continue; }
              if (r3 === r4) { block = 502; continue; }
              r8 = env.p;
              r1[1] = r8;
              r9 = H.scope(null);
              r1[0] = r9;
              r7 = r8[9];
              r9[0] = r7;
              r9 = null;
              r8[9] = r9;
              if (r7) { block = 459; continue; }
              r10 = r8[14];
              r9 = "idle";
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 459:
              handler = 530;
              r8 = r7.capture;
              r7 = r8.cancel;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 502:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 521:
              handler = 530;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 530:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 541:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 576; continue; }
              if (r3 === r4) { block = 564; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 564:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 576:
              handler = -1;
              throw r0;
            case 578:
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

  // F32593 · ?anon_0_
  function make32593(env) {
    return H.capture(function fn32593(arg1) {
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
              if (r0 === r4) { block = 606; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 569; continue; }
              handler = 558;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 342; continue; }
              r5 = 1;
              if (r5 === r7) { block = 227; continue; }
              if (r4 === r7) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (!(r3 === r4)) { block = 401; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 103:
              handler = 558;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 112:
              handler = 558;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 199; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r10 = r7.stream;
              r7 = null;
              r9 = r10 == r7;
              r7 = void 0;
              r8 = void 0;
              if (r9) { block = 172; continue; }
              r9 = r10.close;
              r10 = Reflect.apply(r9, r10, []);
              r9 = r10.catch;
              r7 = make36940(r7);
              r8 = Reflect.apply(r9, r10, [r7]);
            case 172:
              handler = 558;
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 199:
              handler = 558;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 218:
              handler = 558;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 227:
              handler = 558;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r10 = r7.vad;
              r7 = null;
              r9 = r10 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r9) { block = 287; continue; }
              r9 = r10.stop;
              r10 = Reflect.apply(r9, r10, []);
              r9 = r10.catch;
              r8 = make36939(r8);
              r7 = Reflect.apply(r9, r10, [r8]);
            case 287:
              handler = 558;
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 314:
              handler = 558;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 333:
              handler = 558;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 342:
              handler = 558;
              r5 = 1;
              if (r3 === r5) { block = 549; continue; }
              if (r3 === r4) { block = 530; continue; }
              r9 = env.p;
              r1[2] = r9;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r9[9];
              r8[1] = r7;
              r8 = null;
              r9[9] = r8;
              if (r7) { block = 470; continue; }
            case 401:
              handler = 558;
              r9 = r1[1];
              r8 = r1[2];
              r12 = r8[13];
              r11 = r8[15];
              r9 = r9[0];
              r10 = void 0;
              r11 = Reflect.apply(r11, r10, [r9]);
              r9 = "onError";
              r9 = Reflect.apply(r12, r10, [r9, r11]);
              r9 = r8[14];
              r8 = "idle";
              r8 = Reflect.apply(r9, r10, [r8]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 470:
              handler = 558;
              r8 = r7.capture;
              r7 = r8.cancel;
              r9 = Reflect.apply(r7, r8, []);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make36938(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 530:
              handler = 558;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 549:
              handler = 558;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 558:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 569:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 604; continue; }
              if (r3 === r4) { block = 592; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 592:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 604:
              handler = -1;
              throw r0;
            case 606:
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

  // F36916
  function make36916(env) {
    return H.capture(function fn36916(arg1) {
      const get_enabled = arg1.enabled;
      return get_enabled !== false;
    }, env);
  }

  // F36917
  function make36917(env) {
    return H.capture(function fn36917(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[3];
      return get_deviceId === value;
    }, env);
  }

  // F36918
  function make36918(env) {
    return H.capture(function fn36918(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[4];
      return get_deviceId === value;
    }, env);
  }

  // F36919
  function make36919(env) {
    return H.capture(function fn36919(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F36920
  function make36920(env) {
    return H.capture(function fn36920() {
      return null;
    }, env);
  }

  // F36921 · onPcm
  function make36921(env) {
    return H.capture(function onPcm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = env.p;
      r6 = r4[9];
      r5 = r3[3];
      if (!(!(r6 === r5))) {
        r6 = arg1;
        r7 = r5.chunks;
        r5 = r7.push;
        r5 = Reflect.apply(r5, r7, [r6]);
        r7 = r3[3];
        r8 = r7.bytes;
        r5 = r6.byteLength;
        r5 = r8 + r5;
        r7.bytes = r5;
        r5 = r3[3];
        r5 = r5.vad;
        if (r5) {
          r5 = H.scope(env);
          r7 = r3[3];
          r7 = r7.chunks;
          r7 = r7.length;
          r0 = 1;
          r0 = r7 - r0;
          r5[0] = r0;
          r7 = r3[3];
          r8 = r7.vad;
          r7 = r8.feed;
          r8 = Reflect.apply(r7, r8, [r6]);
          r7 = r8.then;
          r5 = make38403(r5);
          r8 = Reflect.apply(r7, r8, [r5]);
          r7 = r8.catch;
          r1 = void 0;
          r5 = make38404(r1);
          r5 = Reflect.apply(r7, r8, [r5]);
        }
        r5 = r4[13];
        r4 = "onPcm";
        r1 = void 0;
        r2 = Reflect.apply(r5, r1, [r4, r6]);
        r4 = r3[3];
        r4 = r4.stream;
        if (r4) {
          r4 = r3[3];
          r5 = r4.stream;
          r4 = r5.sendPcm;
          r5 = Reflect.apply(r4, r5, [r6]);
          r4 = r5.catch;
          r3 = make38405(r3);
          r3 = Reflect.apply(r4, r5, [r3]);
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36922 · onLevel
  function make36922(env) {
    return H.capture(function onLevel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r3 = r1[9];
      r2 = env;
      r2 = r2[3];
      if (!(!(r3 === r2))) {
        r3 = arg1;
        r2 = r1[13];
        r1 = "onLevel";
        r0 = void 0;
        r0 = Reflect.apply(r2, r0, [r1, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36923 · onError
  function make36923(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r3 = r1[9];
      r2 = env;
      r2 = r2[3];
      if (!(!(r3 === r2))) {
        r2 = arg1;
        r1 = r1[47];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36924
  function make36924(env) {
    return H.capture(function fn36924() {
      return void 0;
    }, env);
  }

  // F36925
  function make36925(env) {
    return H.capture(function fn36925(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_createVoiceCipher = value4.createVoiceCipher;
      const value5 = {deviceKey: null, streamId: null, nonceOf: null};
      const value6 = env[1];
      value5.deviceKey = value6;
      value5.streamId = arg1;
      const value7 = value2[12];
      const value8 = value(value7);
      const get_randomNonce = value8.randomNonce;
      value5.nonceOf = get_randomNonce;
      return get_createVoiceCipher(value5);
    }, env);
  }

  // F36926 · connect
  function make36926(env) {
    return H.capture(function connect(arg1, arg2, arg3) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_VoiceSocket = value4.VoiceSocket;
      const value5 = {onText: null, onClose: null, onError: null};
      value5.onText = make38406(env);
      value5.onClose = make38407(env);
      value5.onError = make38408(env);
      const value6 = Reflect.construct(get_VoiceSocket, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      env[5] = value7;
      const get_connect = value7.connect;
      return Reflect.apply(get_connect, value7, [arg1, arg2, arg3]);
    }, env);
  }

  // F36927 · sendText
  function make36927(env) {
    return H.capture(function sendText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r3 = r0[5];
      if (!(r3)) {
        r0 = globalThis;
        r2 = H.globalValue("Promise");
        r1 = r2.reject;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r6 = "voice socket closed";
        r7 = r4;
        r0 = Reflect.construct(r5, [r6]);
        r0 = H.isObject(r0) ? r0 : r4;
        r0 = Reflect.apply(r1, r2, [r0]);
      } else {
        r2 = arg1;
        r1 = r3.sendText;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F36928 · sendBinary
  function make36928(env) {
    return H.capture(function sendBinary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r3 = r0[5];
      if (!(r3)) {
        r0 = globalThis;
        r2 = H.globalValue("Promise");
        r1 = r2.reject;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r6 = "voice socket closed";
        r7 = r4;
        r0 = Reflect.construct(r5, [r6]);
        r0 = H.isObject(r0) ? r0 : r4;
        r0 = Reflect.apply(r1, r2, [r0]);
      } else {
        r2 = arg1;
        r1 = r3.sendBinary;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F36929 · close
  function make36929(env) {
    return H.capture(function close() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r0 = env;
      r2 = r0[5];
      if (!(r2)) {
        r0 = globalThis;
        r1 = H.globalValue("Promise");
        r0 = r1.resolve;
        r0 = Reflect.apply(r0, r1, []);
      } else {
        r1 = r2.close;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F36930 · onPartial
  function make36930(env) {
    return H.capture(function onPartial(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r3 = r1[9];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r3 = arg1;
        r2 = r1[13];
        r1 = "onPartial";
        r0 = void 0;
        r0 = Reflect.apply(r2, r0, [r1, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36931 · onFinal
  function make36931(env) {
    return H.capture(function onFinal() {
      return void 0;
    }, env);
  }

  // F36932 · onError
  function make36932(env) {
    return H.capture(function onError() {
      const value = env[0];
      value.streamFailed = true;
      return void 0;
    }, env);
  }

  // F36933 · onDisconnected
  function make36933(env) {
    return H.capture(function onDisconnected() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = env.p;
      r4 = r2[9];
      r3 = r1[0];
      if (!(!(r4 === r3))) {
        r0 = true;
        r3.streamFailed = r0;
        r4 = r3.noticed;
        if (!(r4)) {
          r3.noticed = r0;
          r5 = r2[13];
          r4 = "onNotice";
          r0 = void 0;
          r0 = Reflect.apply(r5, r0, [r4]);
        }
        r2 = r2[41];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36934
  function make36934(env) {
    return H.capture(function fn36934(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[2];
      const value2 = value * 400;
      const value3 = value2 + 200;
      return global_setTimeout(arg1, value3);
    }, env);
  }

  // F36935
  function make36935(env) {
    return H.capture(function fn36935() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38409(scope));
    }, env);
  }

  // F36936
  function make36936(env) {
    return H.capture(function fn36936() {
      return void 0;
    }, env);
  }

  // F36937
  function make36937(env) {
    return H.capture(function fn36937() {
      return void 0;
    }, env);
  }

  // F36938
  function make36938(env) {
    return H.capture(function fn36938() {
      return void 0;
    }, env);
  }

  // F36939
  function make36939(env) {
    return H.capture(function fn36939() {
      return void 0;
    }, env);
  }

  // F36940
  function make36940(env) {
    return H.capture(function fn36940() {
      return void 0;
    }, env);
  }

  // F38403
  function make38403(env) {
    return H.capture(function fn38403(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p.p;
      r3 = r1[9];
      r2 = env.p;
      r5 = r2[3];
      if (!(!(r3 === r5))) {
        r4 = env;
        r3 = arg1;
        r5 = r5.speech;
        r0 = r4[0];
        r4 = r3.speech;
        r5[r0] = r4;
        r3 = r3.speech;
        if (r3) {
          r3 = r2[3];
          r0 = true;
          r3.heardSpeech = r0;
          r4 = r2[3];
          r3 = globalThis;
          r5 = H.globalValue("Date");
          r3 = r5.now;
          r3 = Reflect.apply(r3, r5, []);
          r4.lastSpeechAt = r3;
        }
        r2 = r2[3];
        r3 = r1[9];
        if (!(!(r3 === r2))) {
          r3 = r2.heardSpeech;
          if (r3) {
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r4 = Reflect.apply(r3, r4, []);
            r3 = r2.lastSpeechAt;
            r3 = r4 - r3;
            r0 = r1[8];
            if (!(r3 < r0)) {
              r0 = false;
              r2.heardSpeech = r0;
              r1 = r1[43];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
            }
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38404
  function make38404(env) {
    return H.capture(function fn38404() {
      return void 0;
    }, env);
  }

  // F38405
  function make38405(env) {
    return H.capture(function fn38405() {
      const value = env[3];
      value.streamFailed = true;
      return void 0;
    }, env);
  }

  // F38406 · onText
  function make38406(env) {
    return H.capture(function onText(arg1) {
      const value = env[6];
      const get_handleText = value.handleText;
      return Reflect.apply(get_handleText, value, [arg1]);
    }, env);
  }

  // F38407 · onClose
  function make38407(env) {
    return H.capture(function onClose() {
      const value = env[6];
      const get_handleDisconnected = value.handleDisconnected;
      return Reflect.apply(get_handleDisconnected, value, []);
    }, env);
  }

  // F38408 · onError
  function make38408(env) {
    return H.capture(function onError() {
      const value = env[6];
      const get_handleDisconnected = value.handleDisconnected;
      return Reflect.apply(get_handleDisconnected, value, []);
    }, env);
  }

  // F38409 · ?anon_0_
  function make38409(env) {
    return H.capture(function fn38409() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1548; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r22 = 7;
              r21 = 9;
              r5 = 1;
              r20 = 0;
              r19 = "onResult";
              r18 = void 0;
              r17 = "idle";
              r16 = "";
              r15 = null;
              r14 = env.p;
              r13 = 6;
              r12 = 4;
              r11 = true;
              r10 = 5;
              r9 = 10;
              r8 = 8;
              if (r23 === r7) { block = 1514; continue; }
            case 86:
              handler = 1453;
              r2 = r4;
              r1[5] = r4;
              r23 = r1[4];
              switch (r23) {
                case 0: block = 1207; break;
                case 1: block = 1096; break;
                case 2: block = 867; break;
                case 3: block = 844; break;
                case 4: block = 743; break;
                case 5: block = 626; break;
                case 6: block = 304; break;
                case 7: block = 249; break;
                case 8: block = 210; break;
                case 9: block = 115; break;
                default: block = 1320;
              }
              continue;
            case 115:
              handler = 1453;
              r23 = r1[0];
              r24 = r1[1];
              r25 = r1[2];
              r6 = r25;
              r1[3] = r4;
              r23[4] = r25;
              r25 = {wav: null, api: null, providerId: null, deviceId: null};
              r26 = r23[2];
              r25.wav = r26;
              r26 = r24[0];
              r26 = r26.api;
              r25.api = r26;
              r26 = r24[0];
              r26 = r26.providerId;
              r25.providerId = r26;
              r26 = r24[0];
              r26 = r26.deviceId;
              r25.deviceId = r26;
              r24 = r24.p;
              r24[11] = r25;
              r23 = r23[4];
              throw r23;
            case 210:
              handler = 1453;
              if (r3 === r5) { block = 240; continue; }
              if (!(r3 === r4)) { block = 388; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 240:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 249:
              handler = 1453;
              r23 = r1[1];
              r24 = r1[2];
              r6 = r24;
              r1[3] = r20;
              r23 = r23.p;
              r23 = r23[47];
              r24 = Reflect.apply(r23, r18, [r24]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 304:
              handler = 1453;
              if (r3 === r5) { block = 617; continue; }
              if (r3 === r4) { block = 598; continue; }
              r23 = r1[1];
              r23 = r23[0];
              r23.stream = r15;
              r23 = r1[1];
              r1[3] = r4;
              r23 = r23[0];
              r23 = r23.bytes;
              if (r23 > r20) { block = 407; continue; }
              r23 = r1[1];
              r23 = r23.p;
              r23[9] = r15;
              r24 = r23[13];
              r24 = Reflect.apply(r24, r18, [r19, r16]);
              r23 = r23[14];
              r23 = Reflect.apply(r23, r18, [r17]);
              r1[3] = r20;
            case 388:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 407:
              handler = 1453;
              r24 = r1[0];
              r25 = r1[1];
              r23 = r25.p;
              r27 = r23[0];
              r26 = r23[1];
              r26 = r26[9];
              r26 = Reflect.apply(r27, r18, [r26]);
              r26 = r26.encodeWavFromChunks;
              r27 = r23[36];
              r25 = r25[0];
              r25 = Reflect.apply(r27, r18, [r25]);
              r27 = r23[0];
              r23 = r23[1];
              r23 = r23[9];
              r23 = Reflect.apply(r27, r18, [r23]);
              r23 = r23.VOICE_CAPTURE_FORMAT;
              r23 = Reflect.apply(r26, r18, [r25, r23]);
              r24[2] = r23;
              r23 = r1[0];
              r27 = r1[1];
              r1[3] = r7;
              r24 = r27.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r18, [r24]);
              r26 = r24.transcribeVoice;
              r24 = r27[0];
              r25 = r24.api;
              r24 = r23[2];
              r23 = {lang: "auto", provider: null};
              r27 = r27[0];
              r27 = r27.providerId;
              r23.provider = r27;
              r24 = Reflect.apply(r26, r18, [r25, r24, r23]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 598:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 617:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 626:
              handler = 1453;
              if (r3 === r5) { block = 734; continue; }
              if (r3 === r4) { block = 711; continue; }
              r23 = r1[0];
              r24 = r1[1];
              r24 = r24.p;
              r25 = r24[13];
              r23 = r23[1];
              r24 = r23.text;
              if (r24) { block = 665; continue; }
              r24 = r16;
            case 665:
              handler = 1453;
              r23 = r1[1];
              r24 = Reflect.apply(r25, r18, [r19, r24]);
              r23 = r23.p;
              r23 = r23[14];
              r23 = Reflect.apply(r23, r18, [r17]);
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 711:
              handler = 1453;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 734:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 743:
              handler = 1453;
              if (r3 === r5) { block = 835; continue; }
              if (r3 === r4) { block = 812; continue; }
              r23 = r1[0];
              r24 = r1[1];
              r23[1] = r0;
              r24 = r24.p;
              r24[9] = r15;
              r24 = r23[0];
              r23 = r24.close;
              r24 = Reflect.apply(r23, r24, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 812:
              handler = 1453;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 835:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 844:
              handler = 1453;
              r23 = r1[1];
              r1[3] = r20;
              r23 = r23[0];
              r23.streamFailed = r11;
              block = 999; continue;
            case 867:
              handler = 1453;
              if (r3 === r5) { block = 1087; continue; }
              if (r3 === r4) { block = 1068; continue; }
              r23 = r1[0];
              r24 = r1[1];
              r25 = r24[0];
              r25.vad = r15;
              r24 = r24[0];
              r24 = r24.stream;
              r23[0] = r24;
              r23 = r23[0];
              if (!r23) { block = 999; continue; }
              r23 = r1[1];
              r23 = r23[0];
              r23 = r23.streamFailed;
              if (r23) { block = 999; continue; }
              r24 = r1[0];
              r23 = r1[1];
              r1[3] = r5;
              r25 = r24[0];
              r24 = r25.finish;
              r23 = r23.p;
              r23 = r23[3];
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 999:
              handler = 1453;
              r23 = r1[0];
              r25 = r23[0];
              r23 = r25 == r15;
              r24 = void 0;
              if (r23) { block = 1041; continue; }
              r23 = r25.close;
              r26 = Reflect.apply(r23, r25, []);
              r25 = r26.catch;
              r23 = make38957(r18);
              r24 = Reflect.apply(r25, r26, [r23]);
            case 1041:
              handler = 1453;
              r1[4] = r13;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1068:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1087:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1096:
              handler = 1453;
              if (r3 === r5) { block = 1198; continue; }
              if (r3 === r4) { block = 1179; continue; }
              r23 = r1[1];
              r23 = r23[0];
              r25 = r23.vad;
              r23 = r25 == r15;
              r24 = void 0;
              if (r23) { block = 1152; continue; }
              r23 = r25.stop;
              r26 = Reflect.apply(r23, r25, []);
              r25 = r26.catch;
              r23 = make38956(r18);
              r24 = Reflect.apply(r25, r26, [r23]);
            case 1152:
              handler = 1453;
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1179:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1198:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1207:
              handler = 1453;
              if (r3 === r5) { block = 1311; continue; }
              if (r3 === r4) { block = 1292; continue; }
              r1[1] = r14;
              r23 = H.scope(null);
              r1[0] = r23;
              r23[0] = r18;
              r23[1] = r18;
              r23[2] = r18;
              r23[3] = r18;
              r23 = r14[0];
              r24 = r23.capture;
              r23 = r24.stop;
              r24 = Reflect.apply(r23, r24, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1292:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1311:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1320:
              handler = 1453;
              if (r3 === r5) { block = 1444; continue; }
              if (r3 === r4) { block = 1421; continue; }
              r23 = r1[0];
              r23[3] = r0;
              r1[3] = r4;
              r24 = r1[1];
              r24 = r24.p;
              r24[11] = r15;
              r24[9] = r15;
              r25 = r24[13];
              r23 = r23[3];
              r24 = r23.text;
              if (r24) { block = 1375; continue; }
              r24 = r16;
            case 1375:
              handler = 1453;
              r23 = r1[1];
              r24 = Reflect.apply(r25, r18, [r19, r24]);
              r23 = r23.p;
              r23 = r23[14];
              r23 = Reflect.apply(r23, r18, [r17]);
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1421:
              handler = 1453;
              r1[3] = r20;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1444:
              handler = 1453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1453:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[2] = r23;
              r23 = r1[3];
              if (r20 === r23) { block = 1505; continue; }
              if (r5 === r23) { block = 1496; continue; }
              if (r4 === r23) { block = 1487; continue; }
              r1[4] = r21;
              block = 86; continue;
            case 1487:
              handler = -1;
              r1[4] = r22;
              block = 86; continue;
            case 1496:
              handler = -1;
              r1[4] = r7;
              block = 86; continue;
            case 1505:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1514:
              handler = -1;
              if (r3 === r5) { block = 1546; continue; }
              if (r3 === r4) { block = 1534; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1534:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1546:
              handler = -1;
              throw r0;
            case 1548:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38956
  function make38956(env) {
    return H.capture(function fn38956() {
      return void 0;
    }, env);
  }

  // F38957
  function make38957(env) {
    return H.capture(function fn38957() {
      return void 0;
    }, env);
  }

  return make1874(void 0);
};
